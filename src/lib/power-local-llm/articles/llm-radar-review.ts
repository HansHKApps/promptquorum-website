// LLM Radar Review: Mac menu bar monitor for local AI models in memory
// Slug: llm-radar-review
// Facts verified 2026-12-17 against llm-radar-eta.vercel.app (features, pricing, changelog, privacy, terms) and the developer's email. Not hands-on tested, no network capture.
// Stale-project warning is OFF (v1.0.14, 2026-12-16).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-en.webp",
    "title": "LLM Radar Review: See Which Local AI Apps Hold Your Mac’s Memory",
    "seoTitle": "LLM Radar Review: Mac Memory Monitor for Local AI",
    "intro": "LLM Radar is a Mac menu bar app that shows which local AI apps are holding a model in memory. It is not a chat app and does not run models itself. This review covers what it shows, what is free, what data it sends and what to use instead.",
    "metaDescription": "LLM Radar is a Mac menu bar monitor for local AI models: memory per model, idle time and unused files. Monitoring is free; Pro is a one-time fee.",
    "twitterDescription": "LLM Radar review: see which local AI apps keep a model in your Mac’s memory. Sources checked, not hands-on tested.",
    "audience": "Mac users who run Ollama, LM Studio, dictation tools or other apps that load AI models on their own machine.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "llm radar review",
    "targetKeywords": [
      "llm radar review",
      "llm radar mac",
      "ollama memory usage mac",
      "local llm memory monitor",
      "unload ollama model mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**LLM Radar is a Mac menu bar monitor that, according to its maker, lists which local AI apps hold a model in memory and how much each one takes.** This review covers version 1.0.14, released on 16 December 2026, and rests on the maker’s website and email, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Is LLM Radar useful if you run local models on a Mac?",
        "answer": "It is worth installing if several apps on your Mac load models and you lose track of which one is using the memory. With Ollama alone, the built-in `ollama ps` command may be enough.",
        "bullets": [
          "The free tier covers monitoring; deleting models from the app needs Pro.",
          "Apple silicon and macOS 14 or later are the target.",
          "Usage statistics and crash reports are on until you switch them off."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get LLM Radar",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Shows",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "Free vs Pro",
        "anchor": "pricing"
      },
      {
        "label": "Data and Limits",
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
            "text": "LLM Radar is a closed-source Mac app that shows the models local AI apps keep in memory."
          },
          {
            "type": "plain-terms",
            "text": "It sits next to the clock and tells you which app is using your memory for AI, so you can free it."
          }
        ],
        "items": [
          "Shows memory per app and model, idle time and model files on disk that were not seen in use.",
          "Monitoring is free with no time limit, per the maker.",
          "Pro is a one-time licence, not a subscription.",
          "One-click unload works for Ollama; other apps get Quit App, per the maker.",
          "No account; model names, file paths and prompts are not sent, per the privacy policy."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get LLM Radar",
        "content": [
          "**The maker offers a notarized Mac download from the project website.** No public source code repository was found."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "Item": "Download",
            "Link": "[Download for Mac (.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[LLM Radar privacy policy](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "Full Disk Access is needed to find model files inside other apps’ folders; without it the app still shows running processes, the maker says."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "LLM Radar"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "LLM Radar": "1.0.14"
          },
          {
            "Attribute": "Last updated",
            "LLM Radar": "16 December 2026 (maker’s changelog)"
          },
          {
            "Attribute": "Licence",
            "LLM Radar": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "LLM Radar": "Mac, Apple silicon, macOS 14 or later"
          },
          {
            "Attribute": "Runs models itself",
            "LLM Radar": "No, it monitors other apps"
          },
          {
            "Attribute": "Price",
            "LLM Radar": "Free monitoring; Pro one-time"
          },
          {
            "Attribute": "Account",
            "LLM Radar": "None"
          },
          {
            "Attribute": "Maker based in",
            "LLM Radar": "Canada (Ontario law)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "What LLM Radar Shows",
        "content": [
          "**It puts the models that different apps have loaded into one list with a running total.** The maker lists Ollama, LM Studio, MLX, llama.cpp, Core ML, whisper.cpp, Jan, GPT4All, Msty, Docker Model Runner, Cotypist, Spokenly, Buzz and Apple Foundation Models, plus a catch-all scan for large weight files.",
          "Besides memory it reports CPU and GPU use, Neural Engine activity and how long a model has been idle. A Reclaim Space view groups models that were not observed in use, and deletions go to the Trash. “Not observed in use” is not the same as safe to delete, as the maker’s own terms point out.",
          "The same maker offers [Pocket AI](/power-local-llm/pocket-ai-review), which runs models on a phone."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Free vs Pro",
        "content": [
          "**Monitoring stays free. Pro costs $9.99 once for one Mac or $14.99 for three Macs.** On 17 December 2026 the website showed a 40% holiday discount ($5.99 and $8.99) with no end date. All Pro features are open for 7 days without a card."
        ],
        "columns": [
          "Feature",
          "Free",
          "Pro"
        ],
        "rows": [
          {
            "Feature": "Live monitoring and model inventory",
            "Free": "Yes",
            "Pro": "Yes"
          },
          {
            "Feature": "Unload, quit app, show in Finder",
            "Free": "Yes",
            "Pro": "Yes"
          },
          {
            "Feature": "Delete model files",
            "Free": "No",
            "Pro": "Yes"
          },
          {
            "Feature": "Runaway memory guard and RAM budget warnings",
            "Free": "No",
            "Pro": "Yes"
          },
          {
            "Feature": "Alerts and history",
            "Free": "Two alerts, 24 hours",
            "Pro": "Not stated"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data and Limits",
        "content": [
          "**The maker says models, prompts and chat content are not uploaded and no account is needed.** The app is not silent on the network, and PromptQuorum did not inspect its traffic:"
        ],
        "items": [
          "Anonymous usage statistics are on by default and can be switched off in Settings. If the app finds models it cannot match to a supported app, it sends that app’s ID.",
          "Crash reports are on by default from version 1.0.12, with a separate switch.",
          "Licence activation and checks contact Lemon Squeezy, the payment provider.",
          "Unloading: the website speaks of unloading idle models in general, while the maker told PromptQuorum that only Ollama offers it and other apps get Quit App. Expect the second for anything but Ollama.",
          "Intel Macs: the maker says it runs, but without Neural Engine figures and most MLX detection.",
          "The terms describe detection as best effort, so a model may be missed or attributed to the wrong app."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar vs. Alternatives",
        "content": [
          "None of these does quite the same job."
        ],
        "columns": [
          "Tool",
          "What it tells you",
          "Price"
        ],
        "rows": [
          {
            "Tool": "LLM Radar",
            "What it tells you": "Models loaded across several apps",
            "Price": "Free + paid Pro"
          },
          {
            "Tool": "macOS Activity Monitor",
            "What it tells you": "Memory per process, not per model",
            "Price": "Included with macOS"
          },
          {
            "Tool": "`ollama ps` in [Ollama](/power-local-llm/ollama-local-ai-review)",
            "What it tells you": "Loaded Ollama models only",
            "Price": "Free"
          },
          {
            "Tool": "[llmfit](/power-local-llm/llmfit-review)",
            "What it tells you": "Which models should fit your hardware, before download",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does LLM Radar run AI models?",
            "a": "No. It watches the apps that do, such as Ollama or LM Studio."
          },
          {
            "q": "Does unloading a model delete it?",
            "a": "No. Unloading frees memory and the app loads the model again when needed. Deleting removes the file and is a Pro feature."
          },
          {
            "q": "How much memory does a model need on a Mac?",
            "a": "That depends on the model and its quantization. A monitor shows what a loaded model takes; it does not add memory."
          },
          {
            "q": "Is it open source?",
            "a": "No public source repository was found, and the terms restrict reverse engineering of the paid parts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LLM Radar fills a narrow gap: on a Mac with 16 GB or less, knowing that a forgotten model is still loaded can matter more than any setting in a chat app.",
          "The reservations: it is a young, closed-source app from a small publisher, statistics and crash reports start switched on, and detection was not tested by PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LLM Radar website](https://llm-radar-eta.vercel.app) — features, supported apps, pricing and FAQ.",
          "[Changelog](https://llm-radar-eta.vercel.app/#changelog) — version 1.0.14, 16 December 2026.",
          "[Privacy policy](https://llm-radar-eta.vercel.app/#privacy) — data collected.",
          "[Terms of service](https://llm-radar-eta.vercel.app/#terms) — publisher and governing law.",
          "Email from the developer to PromptQuorum, December 2026 — unload behaviour."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac) — which app to install, and how much memory you need.",
          "[Ollama Review](/power-local-llm/ollama-local-ai-review) — the runtime with the one-click unload.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-de.webp",
    "title": "LLM Radar Test: Welche lokalen KI-Apps belegen den Speicher Ihres Macs",
    "seoTitle": "LLM Radar: Speichermonitor für lokale KI am Mac",
    "intro": "LLM Radar ist eine Menüleisten-App für den Mac, die zeigt, welche lokalen KI-Apps gerade ein Modell im Speicher halten. Es ist keine Chat-App und führt selbst keine Modelle aus. Diese Übersicht erklärt, was die App anzeigt, was kostenlos ist, welche Daten sie sendet und welche Alternativen es gibt.",
    "metaDescription": "LLM Radar überwacht lokale KI-Modelle in der Mac-Menüleiste: Speicher je Modell, Leerlaufzeit, ungenutzte Dateien. Monitoring gratis, Pro einmalig.",
    "twitterDescription": "LLM Radar: sehen, welche lokalen KI-Apps ein Modell im Mac-Speicher halten. Quellen geprüft, nicht selbst getestet.",
    "audience": "Mac-Nutzer, die Ollama, LM Studio, Diktier-Tools oder andere Apps mit lokalen KI-Modellen verwenden.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "llm radar test",
    "targetKeywords": [
      "llm radar test",
      "llm radar mac",
      "ollama speicherverbrauch mac",
      "lokale ki speicher überwachen",
      "ollama modell entladen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**LLM Radar ist laut Anbieter ein Menüleisten-Monitor für den Mac, der auflistet, welche lokalen KI-Apps ein Modell im Speicher halten und wie viel jedes belegt.** Diese Übersicht bezieht sich auf Version 1.0.14 vom 16. Dezember 2026 und beruht auf der Website und einer E-Mail des Entwicklers, nicht auf einem eigenen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich LLM Radar, wenn Sie lokale Modelle auf dem Mac nutzen?",
        "answer": "Die Installation lohnt sich, wenn mehrere Apps Modelle laden und Sie den Überblick verlieren, welche den Speicher belegt. Nutzen Sie nur Ollama, reicht möglicherweise der eingebaute Befehl `ollama ps`.",
        "bullets": [
          "Die Gratisstufe deckt das Monitoring ab; Modelle aus der App zu löschen erfordert Pro.",
          "Ausgelegt ist die App auf Apple Silicon und macOS 14 oder neuer.",
          "Nutzungsstatistik und Absturzberichte sind aktiv, bis Sie sie abschalten."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "LLM Radar herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App zeigt",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "Gratis oder Pro",
        "anchor": "pricing"
      },
      {
        "label": "Daten und Grenzen",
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
            "text": "LLM Radar ist eine Closed-Source-App für den Mac, die zeigt, welche Modelle lokale KI-Apps im Speicher halten."
          },
          {
            "type": "plain-terms",
            "text": "Sie sitzt neben der Uhr und sagt Ihnen, welche App Speicher für KI belegt, damit Sie ihn freigeben können."
          }
        ],
        "items": [
          "Zeigt Speicher je App und Modell, Leerlaufzeit und Modelldateien, deren Nutzung nicht beobachtet wurde.",
          "Das Monitoring ist laut Anbieter zeitlich unbegrenzt kostenlos.",
          "Pro ist eine einmalige Lizenz, kein Abo.",
          "Entladen per Klick geht bei Ollama; bei anderen Apps wird laut Entwickler „App beenden“ angeboten.",
          "Kein Konto; Modellnamen, Dateipfade und Prompts werden laut Datenschutzerklärung nicht gesendet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LLM Radar herunterladen",
        "content": [
          "**Der Anbieter stellt einen notarisierten Mac-Download auf der Projektwebsite bereit.** Ein öffentliches Quellcode-Repository wurde nicht gefunden."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "Angebot": "Download",
            "Link": "[Für den Mac laden (.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "Angebot": "Datenschutz",
            "Link": "[LLM Radar Datenschutz](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "Für Modelldateien in den Ordnern anderer Apps ist laut Anbieter „Festplattenvollzugriff“ nötig; ohne ihn zeigt die App trotzdem die laufenden Prozesse."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "LLM Radar"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "LLM Radar": "1.0.14"
          },
          {
            "Merkmal": "Letztes Update",
            "LLM Radar": "16. Dezember 2026 (Changelog des Anbieters)"
          },
          {
            "Merkmal": "Lizenz",
            "LLM Radar": "Proprietär, nicht quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "LLM Radar": "Mac mit Apple Silicon, ab macOS 14"
          },
          {
            "Merkmal": "Führt Modelle aus",
            "LLM Radar": "Nein, überwacht andere Apps"
          },
          {
            "Merkmal": "Preis",
            "LLM Radar": "Monitoring gratis; Pro einmalig"
          },
          {
            "Merkmal": "Konto",
            "LLM Radar": "Keines"
          },
          {
            "Merkmal": "Sitz des Anbieters",
            "LLM Radar": "Kanada (Recht von Ontario)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "Was LLM Radar zeigt",
        "content": [
          "**Die App fasst die von verschiedenen Programmen geladenen Modelle in einer Liste mit Gesamtsumme zusammen.** Der Anbieter nennt Ollama, LM Studio, MLX, llama.cpp, Core ML, whisper.cpp, Jan, GPT4All, Msty, Docker Model Runner, Cotypist, Spokenly, Buzz und Apple Foundation Models sowie eine allgemeine Suche nach großen Gewichtsdateien.",
          "Neben dem Speicher zeigt sie CPU- und GPU-Last, Aktivität der Neural Engine und die Leerlaufzeit eines Modells. Die Ansicht „Reclaim Space“ sammelt Modelle ohne beobachtete Nutzung; Gelöschtes landet im Papierkorb. „Keine Nutzung beobachtet“ heißt nicht „gefahrlos löschbar“, worauf auch die Nutzungsbedingungen hinweisen.",
          "Vom selben Entwickler stammt [Pocket AI](/de/power-local-llm/pocket-ai-review), das Modelle auf dem Smartphone ausführt."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Gratis oder Pro",
        "content": [
          "**Das Monitoring bleibt kostenlos. Pro kostet einmalig 9,99 US-Dollar für einen Mac oder 14,99 US-Dollar für drei Macs.** Am 17. Dezember 2026 zeigte die Website einen Feiertagsrabatt von 40 % (5,99 und 8,99 US-Dollar) ohne Enddatum. Alle Pro-Funktionen sind 7 Tage ohne Karte nutzbar."
        ],
        "columns": [
          "Funktion",
          "Gratis",
          "Pro"
        ],
        "rows": [
          {
            "Funktion": "Live-Monitoring und Modellübersicht",
            "Gratis": "Ja",
            "Pro": "Ja"
          },
          {
            "Funktion": "Entladen, App beenden, im Finder zeigen",
            "Gratis": "Ja",
            "Pro": "Ja"
          },
          {
            "Funktion": "Modelldateien löschen",
            "Gratis": "Nein",
            "Pro": "Ja"
          },
          {
            "Funktion": "Speicherwächter und RAM-Budget-Warnungen",
            "Gratis": "Nein",
            "Pro": "Ja"
          },
          {
            "Funktion": "Warnungen und Verlauf",
            "Gratis": "Zwei Warnungen, 24 Stunden",
            "Pro": "Keine Angabe"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten und Grenzen",
        "content": [
          "**Laut Anbieter werden weder Modelle noch Prompts oder Chat-Inhalte hochgeladen, und ein Konto ist nicht nötig.** Ganz ohne Netzwerkzugriff arbeitet die App nicht; PromptQuorum hat den Datenverkehr nicht geprüft:"
        ],
        "items": [
          "Anonyme Nutzungsstatistiken sind voreingestellt aktiv und in den Einstellungen abschaltbar. Findet die App Modelle, die sie keiner unterstützten App zuordnen kann, sendet sie deren App-ID.",
          "Absturzberichte sind seit Version 1.0.12 voreingestellt aktiv und haben einen eigenen Schalter.",
          "Lizenzaktivierung und -prüfung kontaktieren den Zahlungsanbieter Lemon Squeezy.",
          "Entladen: Die Website spricht allgemein vom Entladen inaktiver Modelle, der Entwickler schrieb PromptQuorum dagegen, dass nur Ollama dies anbietet und andere Apps „App beenden“ erhalten. Rechnen Sie außerhalb von Ollama mit Letzterem.",
          "Intel-Macs: Laut Anbieter läuft die App, aber ohne Werte zur Neural Engine und ohne den Großteil der MLX-Erkennung.",
          "Die Bedingungen nennen die Erkennung „best effort“; ein Modell kann übersehen oder falsch zugeordnet werden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar und Alternativen",
        "content": [
          "Keines dieser Werkzeuge erledigt genau dieselbe Aufgabe."
        ],
        "columns": [
          "Werkzeug",
          "Was es zeigt",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "LLM Radar",
            "Was es zeigt": "Geladene Modelle mehrerer Apps",
            "Preis": "Gratis + Pro"
          },
          {
            "Werkzeug": "macOS Aktivitätsanzeige",
            "Was es zeigt": "Speicher je Prozess, nicht je Modell",
            "Preis": "In macOS enthalten"
          },
          {
            "Werkzeug": "`ollama ps` in [Ollama](/de/power-local-llm/ollama-local-ai-review)",
            "Was es zeigt": "Nur geladene Ollama-Modelle",
            "Preis": "Gratis"
          },
          {
            "Werkzeug": "[llmfit](/de/power-local-llm/llmfit-review)",
            "Was es zeigt": "Welche Modelle vor dem Download zur Hardware passen sollten",
            "Preis": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Führt LLM Radar KI-Modelle aus?",
            "a": "Nein. Es beobachtet die Apps, die das tun, etwa Ollama oder LM Studio."
          },
          {
            "q": "Wird ein Modell beim Entladen gelöscht?",
            "a": "Nein. Entladen gibt Speicher frei, und die App lädt das Modell bei Bedarf neu. Löschen entfernt die Datei und ist eine Pro-Funktion."
          },
          {
            "q": "Wie viel Speicher braucht ein Modell auf dem Mac?",
            "a": "Das hängt vom Modell und seiner Quantisierung ab. Ein Monitor zeigt, was ein geladenes Modell belegt; zusätzlichen Speicher schafft er nicht."
          },
          {
            "q": "Ist die App Open Source?",
            "a": "Ein öffentliches Quellcode-Repository wurde nicht gefunden, und die Bedingungen untersagen das Reverse Engineering der kostenpflichtigen Teile."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "LLM Radar schließt eine kleine Lücke: Auf einem Mac mit 16 GB oder weniger kann es wichtiger sein, ein vergessenes geladenes Modell zu bemerken, als jede Einstellung in einer Chat-App.",
          "Die Vorbehalte: Es ist eine junge Closed-Source-App eines kleinen Anbieters, Statistik und Absturzberichte sind anfangs eingeschaltet, und PromptQuorum hat die Erkennung nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von LLM Radar](https://llm-radar-eta.vercel.app) — Funktionen, unterstützte Apps, Preise und FAQ.",
          "[Changelog](https://llm-radar-eta.vercel.app/#changelog) — Version 1.0.14, 16. Dezember 2026.",
          "[Datenschutzerklärung](https://llm-radar-eta.vercel.app/#privacy) — erhobene Daten.",
          "[Nutzungsbedingungen](https://llm-radar-eta.vercel.app/#terms) — Anbieter und anwendbares Recht.",
          "E-Mail des Entwicklers an PromptQuorum, Dezember 2026 — Verhalten beim Entladen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Die besten lokalen LLM-Apps für den Mac](/de/power-local-llm/best-local-llm-apps-mac) — welche App Sie installieren und wie viel Speicher Sie brauchen.",
          "[Ollama im Test](/de/power-local-llm/ollama-local-ai-review) — die Laufzeit mit dem Entladen per Klick.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-fr.webp",
    "title": "LLM Radar : voir quelles apps d’IA locale occupent la mémoire de votre Mac",
    "seoTitle": "LLM Radar : moniteur mémoire Mac pour l’IA locale",
    "intro": "LLM Radar est une application Mac de barre des menus qui montre quelles apps d’IA locale gardent un modèle en mémoire. Ce n’est pas un chat et elle n’exécute aucun modèle. Voici ce qu’elle affiche, ce qui est gratuit, les données envoyées et les alternatives.",
    "metaDescription": "LLM Radar surveille les modèles d’IA locale depuis la barre des menus du Mac : mémoire, inactivité, fichiers inutilisés. Suivi gratuit, Pro unique.",
    "twitterDescription": "LLM Radar : voir quelles apps d’IA locale gardent un modèle dans la mémoire du Mac. Sources vérifiées, non testé par nous.",
    "audience": "Les utilisateurs de Mac qui emploient Ollama, LM Studio, des outils de dictée ou d’autres apps à modèles locaux.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "llm radar avis",
    "targetKeywords": [
      "llm radar avis",
      "llm radar mac",
      "mémoire ollama mac",
      "surveiller ia locale mémoire",
      "décharger modèle ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**Selon son éditeur, LLM Radar est un moniteur Mac en barre des menus qui liste les apps d’IA locale gardant un modèle en mémoire et ce que chacun occupe.** Cet article porte sur la version 1.0.14 du 16 décembre 2026 et s’appuie sur le site et un e-mail du développeur, non sur un test.",
    "quickAnswerTop": {
      "fr": {
        "question": "LLM Radar est-il utile si vous utilisez des modèles locaux sur Mac ?",
        "answer": "Il vaut l’installation si plusieurs apps chargent des modèles et que vous ne savez plus laquelle occupe la mémoire. Avec Ollama seul, la commande intégrée `ollama ps` peut suffire.",
        "bullets": [
          "La version gratuite couvre le suivi ; supprimer des modèles depuis l’app demande Pro.",
          "La cible est Apple Silicon avec macOS 14 ou plus récent.",
          "Statistiques d’usage et rapports de plantage sont actifs tant que vous ne les coupez pas."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir LLM Radar",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il affiche",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "Gratuit ou Pro",
        "anchor": "pricing"
      },
      {
        "label": "Données et limites",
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
            "text": "LLM Radar est une app Mac à code fermé qui montre les modèles gardés en mémoire par les apps d’IA locale."
          },
          {
            "type": "plain-terms",
            "text": "Placée près de l’horloge, elle indique quelle app utilise votre mémoire pour l’IA, afin de la libérer."
          }
        ],
        "items": [
          "Affiche la mémoire par app et par modèle, le temps d’inactivité et les fichiers dont aucun usage n’a été observé.",
          "Le suivi est gratuit sans limite de durée, selon l’éditeur.",
          "Pro est une licence à achat unique, pas un abonnement.",
          "Le déchargement en un clic vaut pour Ollama ; les autres apps proposent « Quitter l’app », selon le développeur.",
          "Pas de compte ; noms de modèles, chemins et prompts ne sont pas envoyés, selon la politique de confidentialité."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir LLM Radar",
        "content": [
          "**L’éditeur propose un téléchargement Mac notarisé sur le site du projet.** Aucun dépôt de code source public n’a été trouvé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Télécharger pour Mac (.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "Élément": "Confidentialité",
            "Lien": "[LLM Radar Confidentialité](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "L’accès complet au disque sert à trouver les modèles dans les dossiers d’autres apps ; sans lui, les processus en cours restent visibles, selon l’éditeur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "LLM Radar"
        ],
        "rows": [
          {
            "Critère": "Version",
            "LLM Radar": "1.0.14"
          },
          {
            "Critère": "Dernière mise à jour",
            "LLM Radar": "16 décembre 2026 (journal de l’éditeur)"
          },
          {
            "Critère": "Licence",
            "LLM Radar": "Propriétaire, code fermé"
          },
          {
            "Critère": "Plateforme",
            "LLM Radar": "Mac Apple Silicon, macOS 14 ou plus"
          },
          {
            "Critère": "Exécute des modèles",
            "LLM Radar": "Non, il surveille d’autres apps"
          },
          {
            "Critère": "Prix",
            "LLM Radar": "Suivi gratuit ; Pro à achat unique"
          },
          {
            "Critère": "Compte",
            "LLM Radar": "Aucun"
          },
          {
            "Critère": "Éditeur basé au",
            "LLM Radar": "Canada (droit de l’Ontario)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "Ce que LLM Radar affiche",
        "content": [
          "**Il réunit dans une seule liste, avec un total, les modèles chargés par différentes apps.** L’éditeur cite Ollama, LM Studio, MLX, llama.cpp, Core ML, whisper.cpp, Jan, GPT4All, Msty, Docker Model Runner, Cotypist, Spokenly, Buzz et Apple Foundation Models, plus une recherche générale des gros fichiers de poids.",
          "Outre la mémoire, il indique la charge CPU et GPU, l’activité du Neural Engine et la durée d’inactivité d’un modèle. La vue « Reclaim Space » regroupe les modèles sans usage observé ; les suppressions vont à la corbeille. « Aucun usage observé » ne veut pas dire « sans risque à supprimer », comme le précisent les conditions de l’éditeur.",
          "Le même développeur propose [Pocket AI](/fr/power-local-llm/pocket-ai-review), qui exécute des modèles sur téléphone."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Gratuit ou Pro",
        "content": [
          "**Le suivi reste gratuit. Pro coûte 9,99 $ US une fois pour un Mac, ou 14,99 $ US pour trois.** Le 17 décembre 2026, le site affichait une remise de fêtes de 40 % (5,99 et 8,99 $ US) sans date de fin. Toutes les fonctions Pro sont ouvertes 7 jours sans carte."
        ],
        "columns": [
          "Fonction",
          "Gratuit",
          "Pro"
        ],
        "rows": [
          {
            "Fonction": "Suivi en direct et inventaire des modèles",
            "Gratuit": "Oui",
            "Pro": "Oui"
          },
          {
            "Fonction": "Décharger, quitter l’app, afficher dans le Finder",
            "Gratuit": "Oui",
            "Pro": "Oui"
          },
          {
            "Fonction": "Supprimer des fichiers de modèles",
            "Gratuit": "Non",
            "Pro": "Oui"
          },
          {
            "Fonction": "Garde-fou mémoire et alertes de budget RAM",
            "Gratuit": "Non",
            "Pro": "Oui"
          },
          {
            "Fonction": "Alertes et historique",
            "Gratuit": "Deux alertes, 24 heures",
            "Pro": "Non précisé"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données et limites",
        "content": [
          "**Selon l’éditeur, ni modèles, ni prompts, ni conversations ne sont envoyés, et aucun compte n’est requis.** L’app n’est pourtant pas muette sur le réseau, et PromptQuorum n’a pas inspecté son trafic :"
        ],
        "items": [
          "Les statistiques d’usage anonymes sont actives par défaut et désactivables dans les réglages. Si l’app trouve des modèles qu’elle ne peut rattacher à une app prise en charge, elle envoie l’identifiant de cette app.",
          "Les rapports de plantage sont actifs par défaut depuis la version 1.0.12, avec un interrupteur distinct.",
          "L’activation et la vérification de licence contactent Lemon Squeezy, le prestataire de paiement.",
          "Déchargement : le site parle de décharger les modèles inactifs en général, mais le développeur a indiqué à PromptQuorum que seul Ollama le permet et que les autres apps ont « Quitter l’app ». Hors Ollama, attendez-vous à la seconde option.",
          "Macs Intel : l’éditeur dit que l’app fonctionne, mais sans les chiffres du Neural Engine ni l’essentiel de la détection MLX.",
          "Les conditions décrivent une détection « au mieux » : un modèle peut être manqué ou mal attribué."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar et ses alternatives",
        "content": [
          "Aucune ne fait exactement le même travail."
        ],
        "columns": [
          "Outil",
          "Ce qu’il montre",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "LLM Radar",
            "Ce qu’il montre": "Modèles chargés par plusieurs apps",
            "Prix": "Gratuit + Pro"
          },
          {
            "Outil": "Moniteur d’activité de macOS",
            "Ce qu’il montre": "Mémoire par processus, pas par modèle",
            "Prix": "Inclus dans macOS"
          },
          {
            "Outil": "`ollama ps` dans [Ollama](/fr/power-local-llm/ollama-local-ai-review)",
            "Ce qu’il montre": "Modèles Ollama chargés uniquement",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[llmfit](/fr/power-local-llm/llmfit-review)",
            "Ce qu’il montre": "Les modèles censés tenir sur votre machine, avant téléchargement",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LLM Radar exécute-t-il des modèles d’IA ?",
            "a": "Non. Il observe les apps qui le font, comme Ollama ou LM Studio."
          },
          {
            "q": "Décharger un modèle le supprime-t-il ?",
            "a": "Non. Cela libère la mémoire et l’app recharge le modèle au besoin. La suppression efface le fichier et relève de Pro."
          },
          {
            "q": "Quelle mémoire faut-il pour un modèle sur Mac ?",
            "a": "Cela dépend du modèle et de sa quantification. Un moniteur montre ce qu’occupe un modèle chargé ; il n’ajoute pas de mémoire."
          },
          {
            "q": "Est-il open source ?",
            "a": "Aucun dépôt public n’a été trouvé, et les conditions restreignent l’ingénierie inverse des parties payantes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LLM Radar comble un manque précis : sur un Mac de 16 Go ou moins, savoir qu’un modèle oublié reste chargé peut compter davantage qu’un réglage dans une app de chat.",
          "Les réserves : app récente et à code fermé d’un petit éditeur, statistiques et rapports de plantage activés au départ, et détection non testée par PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de LLM Radar](https://llm-radar-eta.vercel.app) — fonctions, apps prises en charge, prix et FAQ.",
          "[Journal des versions](https://llm-radar-eta.vercel.app/#changelog) — version 1.0.14, 16 décembre 2026.",
          "[Politique de confidentialité](https://llm-radar-eta.vercel.app/#privacy) — données collectées.",
          "[Conditions d’utilisation](https://llm-radar-eta.vercel.app/#terms) — éditeur et droit applicable.",
          "E-mail du développeur à PromptQuorum, décembre 2026 — comportement du déchargement."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Les meilleures apps LLM locales pour Mac](/fr/power-local-llm/best-local-llm-apps-mac) — quelle app installer et quelle mémoire prévoir.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-local-ai-review) — le moteur avec déchargement en un clic.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-es.webp",
    "title": "LLM Radar: qué apps de IA local ocupan la memoria de tu Mac",
    "seoTitle": "LLM Radar: monitor de memoria para IA local en Mac",
    "intro": "LLM Radar es una app de la barra de menús para Mac que muestra qué apps de IA local tienen un modelo en memoria. No es un chat ni ejecuta modelos. Aquí verás qué muestra, qué es gratis, qué datos envía y qué alternativas hay.",
    "metaDescription": "LLM Radar vigila los modelos de IA local desde la barra de menús del Mac: memoria, inactividad y archivos sin usar. Monitor gratis, Pro de pago único.",
    "twitterDescription": "LLM Radar: mira qué apps de IA local mantienen un modelo en la memoria del Mac. Fuentes revisadas, sin prueba propia.",
    "audience": "Usuarios de Mac que usan Ollama, LM Studio, apps de dictado u otras que cargan modelos de IA en el propio equipo.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "llm radar reseña",
    "targetKeywords": [
      "llm radar reseña",
      "llm radar mac",
      "memoria ollama mac",
      "monitor de memoria ia local",
      "descargar modelo ollama de memoria"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**Según su creador, LLM Radar es un monitor de la barra de menús del Mac que enumera qué apps de IA local tienen un modelo en memoria y cuánto ocupa cada uno.** Este artículo trata la versión 1.0.14, del 16 de diciembre de 2026, y se basa en la web y un correo del desarrollador, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Te sirve LLM Radar si usas modelos locales en un Mac?",
        "answer": "Merece la pena si varias apps cargan modelos y pierdes de vista cuál ocupa la memoria. Si solo usas Ollama, quizá baste el comando integrado `ollama ps`.",
        "bullets": [
          "El nivel gratuito cubre la monitorización; borrar modelos desde la app requiere Pro.",
          "Está pensada para Apple Silicon y macOS 14 o posterior.",
          "Las estadísticas de uso y los informes de fallos vienen activados hasta que los apagues."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar LLM Radar",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué muestra",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "Gratis frente a Pro",
        "anchor": "pricing"
      },
      {
        "label": "Datos y límites",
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
            "text": "LLM Radar es una app de código cerrado para Mac que muestra los modelos que las apps de IA local mantienen en memoria."
          },
          {
            "type": "plain-terms",
            "text": "Se coloca junto al reloj y te dice qué app está usando tu memoria para IA, para que puedas liberarla."
          }
        ],
        "items": [
          "Muestra memoria por app y modelo, tiempo de inactividad y archivos de modelos sin uso observado.",
          "Según el creador, la monitorización es gratuita sin límite de tiempo.",
          "Pro es una licencia de pago único, no una suscripción.",
          "La descarga de memoria con un clic funciona con Ollama; el resto ofrece «Salir de la app», según el desarrollador.",
          "Sin cuenta; según la política de privacidad no se envían nombres de modelos, rutas ni prompts."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar LLM Radar",
        "content": [
          "**El creador ofrece una descarga notarizada para Mac en la web del proyecto.** No se encontró ningún repositorio público de código."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descargar para Mac (.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "Elemento": "Privacidad",
            "Enlace": "[LLM Radar Privacidad](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "El acceso total al disco sirve para encontrar modelos en carpetas de otras apps; sin él, la app sigue mostrando los procesos activos, según el creador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Aspecto",
          "LLM Radar"
        ],
        "rows": [
          {
            "Aspecto": "Versión",
            "LLM Radar": "1.0.14"
          },
          {
            "Aspecto": "Última actualización",
            "LLM Radar": "16 de diciembre de 2026 (registro de cambios)"
          },
          {
            "Aspecto": "Licencia",
            "LLM Radar": "Propietaria, código cerrado"
          },
          {
            "Aspecto": "Plataforma",
            "LLM Radar": "Mac con Apple Silicon, macOS 14 o posterior"
          },
          {
            "Aspecto": "Ejecuta modelos",
            "LLM Radar": "No, vigila otras apps"
          },
          {
            "Aspecto": "Precio",
            "LLM Radar": "Monitor gratis; Pro de pago único"
          },
          {
            "Aspecto": "Cuenta",
            "LLM Radar": "Ninguna"
          },
          {
            "Aspecto": "Sede del creador",
            "LLM Radar": "Canadá (ley de Ontario)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "Qué muestra LLM Radar",
        "content": [
          "**Reúne en una sola lista, con el total, los modelos cargados por distintas apps.** El creador cita Ollama, LM Studio, MLX, llama.cpp, Core ML, whisper.cpp, Jan, GPT4All, Msty, Docker Model Runner, Cotypist, Spokenly, Buzz y Apple Foundation Models, además de una búsqueda general de archivos de pesos grandes.",
          "Aparte de la memoria, indica el uso de CPU y GPU, la actividad del Neural Engine y cuánto lleva inactivo un modelo. La vista «Reclaim Space» agrupa modelos sin uso observado; lo borrado va a la papelera. «Sin uso observado» no equivale a «se puede borrar sin riesgo», como advierten las propias condiciones.",
          "El mismo desarrollador ofrece [Pocket AI](/es/power-local-llm/pocket-ai-review), que ejecuta modelos en el teléfono."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Gratis frente a Pro",
        "content": [
          "**La monitorización sigue siendo gratis. Pro cuesta 9,99 USD una sola vez para un Mac o 14,99 USD para tres.** El 17 de diciembre de 2026 la web mostraba un descuento navideño del 40 % (5,99 y 8,99 USD) sin fecha de fin. Todas las funciones Pro se abren 7 días sin tarjeta."
        ],
        "columns": [
          "Función",
          "Gratis",
          "Pro"
        ],
        "rows": [
          {
            "Función": "Monitor en vivo e inventario de modelos",
            "Gratis": "Sí",
            "Pro": "Sí"
          },
          {
            "Función": "Liberar, salir de la app, ver en Finder",
            "Gratis": "Sí",
            "Pro": "Sí"
          },
          {
            "Función": "Borrar archivos de modelos",
            "Gratis": "No",
            "Pro": "Sí"
          },
          {
            "Función": "Vigilante de memoria y avisos de presupuesto de RAM",
            "Gratis": "No",
            "Pro": "Sí"
          },
          {
            "Función": "Avisos e historial",
            "Gratis": "Dos avisos, 24 horas",
            "Pro": "No indicado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos y límites",
        "content": [
          "**Según el creador no se suben modelos, prompts ni conversaciones, y no hace falta cuenta.** La app sí usa la red, y PromptQuorum no inspeccionó su tráfico:"
        ],
        "items": [
          "Las estadísticas anónimas de uso vienen activadas y se pueden apagar en Ajustes. Si la app halla modelos que no puede asignar a una app compatible, envía el identificador de esa app.",
          "Los informes de fallos vienen activados desde la versión 1.0.12, con su propio interruptor.",
          "La activación y comprobación de la licencia contactan con Lemon Squeezy, el proveedor de pagos.",
          "Liberar modelos: la web habla en general de liberar los inactivos, pero el desarrollador indicó a PromptQuorum que solo Ollama lo permite y que las demás apps ofrecen «Salir de la app». Fuera de Ollama, cuenta con lo segundo.",
          "Macs Intel: el creador dice que funciona, pero sin datos del Neural Engine ni la mayor parte de la detección de MLX.",
          "Las condiciones describen la detección como «lo mejor posible»: un modelo puede pasarse por alto o atribuirse mal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar frente a alternativas",
        "content": [
          "Ninguna hace exactamente lo mismo."
        ],
        "columns": [
          "Herramienta",
          "Qué muestra",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "LLM Radar",
            "Qué muestra": "Modelos cargados en varias apps",
            "Precio": "Gratis + Pro"
          },
          {
            "Herramienta": "Monitor de Actividad de macOS",
            "Qué muestra": "Memoria por proceso, no por modelo",
            "Precio": "Incluido en macOS"
          },
          {
            "Herramienta": "`ollama ps` en [Ollama](/es/power-local-llm/ollama-local-ai-review)",
            "Qué muestra": "Solo modelos cargados de Ollama",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[llmfit](/es/power-local-llm/llmfit-review)",
            "Qué muestra": "Qué modelos deberían caber en tu equipo antes de descargarlos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LLM Radar ejecuta modelos de IA?",
            "a": "No. Observa las apps que lo hacen, como Ollama o LM Studio."
          },
          {
            "q": "¿Liberar un modelo lo borra?",
            "a": "No. Libera memoria y la app lo vuelve a cargar cuando hace falta. Borrar elimina el archivo y es función Pro."
          },
          {
            "q": "¿Cuánta memoria necesita un modelo en Mac?",
            "a": "Depende del modelo y de su cuantización. Un monitor muestra lo que ocupa un modelo cargado; no añade memoria."
          },
          {
            "q": "¿Es de código abierto?",
            "a": "No se encontró repositorio público y las condiciones limitan la ingeniería inversa de las partes de pago."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "LLM Radar cubre un hueco concreto: en un Mac con 16 GB o menos, saber que un modelo olvidado sigue cargado puede pesar más que cualquier ajuste de una app de chat.",
          "Las reservas: es una app reciente, de código cerrado y de un editor pequeño, con estadísticas e informes de fallos activados de inicio, y PromptQuorum no ha probado la detección."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de LLM Radar](https://llm-radar-eta.vercel.app) — funciones, apps compatibles, precios y preguntas.",
          "[Registro de cambios](https://llm-radar-eta.vercel.app/#changelog) — versión 1.0.14, 16 de diciembre de 2026.",
          "[Política de privacidad](https://llm-radar-eta.vercel.app/#privacy) — datos recogidos.",
          "[Condiciones de uso](https://llm-radar-eta.vercel.app/#terms) — editor y ley aplicable.",
          "Correo del desarrollador a PromptQuorum, diciembre de 2026 — funcionamiento de la liberación de memoria."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejores apps de LLM local para Mac](/es/power-local-llm/best-local-llm-apps-mac) — qué app instalar y cuánta memoria necesitas.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-local-ai-review) — el motor con liberación en un clic.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-pt.webp",
    "title": "LLM Radar: quais apps de IA local ocupam a memória do seu Mac",
    "seoTitle": "LLM Radar: monitor de memória de IA local no Mac",
    "intro": "LLM Radar é um app da barra de menus do Mac que mostra quais apps de IA local mantêm um modelo na memória. Não é um chat nem executa modelos. Veja o que ele exibe, o que é grátis, quais dados envia e quais são as alternativas.",
    "metaDescription": "LLM Radar monitora modelos de IA local na barra de menus do Mac: memória, inatividade e arquivos sem uso. Monitoramento grátis, Pro em pagamento único.",
    "twitterDescription": "LLM Radar: veja quais apps de IA local mantêm um modelo na memória do Mac. Fontes conferidas, sem teste próprio.",
    "audience": "Usuários de Mac que usam Ollama, LM Studio, apps de ditado ou outros que carregam modelos de IA no próprio computador.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "llm radar análise",
    "targetKeywords": [
      "llm radar análise",
      "llm radar mac",
      "memória ollama mac",
      "monitor de memória ia local",
      "descarregar modelo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**Segundo o desenvolvedor, o LLM Radar é um monitor na barra de menus do Mac que lista quais apps de IA local mantêm um modelo na memória e quanto cada um ocupa.** Este texto trata da versão 1.0.14, de 16 de dezembro de 2026, e se baseia no site e em um e-mail do desenvolvedor, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LLM Radar é útil se você roda modelos locais no Mac?",
        "answer": "Vale instalar se vários apps carregam modelos e você não sabe qual está usando a memória. Se você usa só o Ollama, o comando nativo `ollama ps` talvez baste.",
        "bullets": [
          "O plano grátis cobre o monitoramento; apagar modelos pelo app exige o Pro.",
          "O foco é Apple Silicon com macOS 14 ou mais recente.",
          "Estatísticas de uso e relatórios de falha ficam ligados até você desligar."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o LLM Radar",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele mostra",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "Grátis ou Pro",
        "anchor": "pricing"
      },
      {
        "label": "Dados e limites",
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
            "text": "O LLM Radar é um app de código fechado para Mac que mostra os modelos que apps de IA local mantêm na memória."
          },
          {
            "type": "plain-terms",
            "text": "Ele fica ao lado do relógio e avisa qual app está usando sua memória com IA, para você liberá-la."
          }
        ],
        "items": [
          "Mostra memória por app e modelo, tempo ocioso e arquivos de modelo sem uso observado.",
          "Segundo o desenvolvedor, o monitoramento é grátis sem prazo.",
          "O Pro é uma licença de pagamento único, não uma assinatura.",
          "Descarregar com um clique funciona no Ollama; os demais têm “Encerrar app”, segundo o desenvolvedor.",
          "Sem conta; pela política de privacidade, nomes de modelos, caminhos e prompts não são enviados."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o LLM Radar",
        "content": [
          "**O desenvolvedor oferece um download notarizado para Mac no site do projeto.** Nenhum repositório público de código foi encontrado."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "Item": "Download",
            "Link": "[Baixar para Mac (.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "Item": "Privacidade",
            "Link": "[LLM Radar Privacidade](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "O Acesso Total ao Disco serve para achar modelos nas pastas de outros apps; sem ele, o app ainda mostra os processos em execução, segundo o desenvolvedor."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item",
          "LLM Radar"
        ],
        "rows": [
          {
            "Item": "Versão",
            "LLM Radar": "1.0.14"
          },
          {
            "Item": "Última atualização",
            "LLM Radar": "16 de dezembro de 2026 (changelog do desenvolvedor)"
          },
          {
            "Item": "Licença",
            "LLM Radar": "Proprietária, código fechado"
          },
          {
            "Item": "Plataforma",
            "LLM Radar": "Mac com Apple Silicon, macOS 14 ou mais recente"
          },
          {
            "Item": "Executa modelos",
            "LLM Radar": "Não, monitora outros apps"
          },
          {
            "Item": "Preço",
            "LLM Radar": "Monitoramento grátis; Pro único"
          },
          {
            "Item": "Conta",
            "LLM Radar": "Nenhuma"
          },
          {
            "Item": "Sede",
            "LLM Radar": "Canadá (lei de Ontário)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "O que o LLM Radar mostra",
        "content": [
          "**Ele reúne em uma lista, com o total, os modelos carregados por apps diferentes.** O desenvolvedor cita Ollama, LM Studio, MLX, llama.cpp, Core ML, whisper.cpp, Jan, GPT4All, Msty, Docker Model Runner, Cotypist, Spokenly, Buzz e Apple Foundation Models, além de uma busca geral por arquivos de pesos grandes.",
          "Além da memória, informa uso de CPU e GPU, atividade do Neural Engine e há quanto tempo um modelo está ocioso. A tela “Reclaim Space” agrupa modelos sem uso observado; o que é apagado vai para o Lixo. “Sem uso observado” não significa “seguro para apagar”, como os próprios termos avisam.",
          "O mesmo desenvolvedor oferece o [Pocket AI](/pt/power-local-llm/pocket-ai-review), que executa modelos no celular."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Grátis ou Pro",
        "content": [
          "**O monitoramento continua grátis. O Pro custa US$ 9,99 uma vez para um Mac ou US$ 14,99 para três.** Em 17 de dezembro de 2026 o site mostrava desconto de fim de ano de 40% (US$ 5,99 e US$ 8,99) sem data final. Todos os recursos Pro ficam liberados por 7 dias sem cartão."
        ],
        "columns": [
          "Recurso",
          "Grátis",
          "Pro"
        ],
        "rows": [
          {
            "Recurso": "Monitoramento ao vivo e inventário de modelos",
            "Grátis": "Sim",
            "Pro": "Sim"
          },
          {
            "Recurso": "Descarregar, encerrar app, mostrar no Finder",
            "Grátis": "Sim",
            "Pro": "Sim"
          },
          {
            "Recurso": "Apagar arquivos de modelo",
            "Grátis": "Não",
            "Pro": "Sim"
          },
          {
            "Recurso": "Proteção de memória e alertas de limite de RAM",
            "Grátis": "Não",
            "Pro": "Sim"
          },
          {
            "Recurso": "Alertas e histórico",
            "Grátis": "Dois alertas, 24 horas",
            "Pro": "Não informado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados e limites",
        "content": [
          "**Segundo o desenvolvedor, modelos, prompts e conversas não são enviados e não é preciso conta.** O app, porém, usa a rede, e o PromptQuorum não inspecionou o tráfego:"
        ],
        "items": [
          "Estatísticas anônimas de uso vêm ligadas e podem ser desligadas nos Ajustes. Se o app encontra modelos que não consegue ligar a um app compatível, envia o identificador desse app.",
          "Relatórios de falha vêm ligados a partir da versão 1.0.12, com chave própria.",
          "A ativação e a verificação da licença contatam a Lemon Squeezy, que processa o pagamento.",
          "Descarregar: o site fala em descarregar modelos ociosos de modo geral, mas o desenvolvedor informou ao PromptQuorum que só o Ollama permite isso e que os demais têm “Encerrar app”. Fora do Ollama, conte com a segunda opção.",
          "Macs Intel: o desenvolvedor diz que funciona, mas sem dados do Neural Engine e sem a maior parte da detecção de MLX.",
          "Os termos descrevem a detecção como “melhor esforço”: um modelo pode passar despercebido ou ser atribuído ao app errado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar e alternativas",
        "content": [
          "Nenhuma faz exatamente o mesmo."
        ],
        "columns": [
          "Ferramenta",
          "O que mostra",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "LLM Radar",
            "O que mostra": "Modelos carregados em vários apps",
            "Preço": "Grátis + Pro"
          },
          {
            "Ferramenta": "Monitor de Atividade do macOS",
            "O que mostra": "Memória por processo, não por modelo",
            "Preço": "Incluído no macOS"
          },
          {
            "Ferramenta": "`ollama ps` no [Ollama](/pt/power-local-llm/ollama-local-ai-review)",
            "O que mostra": "Só modelos carregados do Ollama",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[llmfit](/pt/power-local-llm/llmfit-review)",
            "O que mostra": "Quais modelos devem caber na máquina antes de baixar",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LLM Radar executa modelos de IA?",
            "a": "Não. Ele observa os apps que fazem isso, como Ollama ou LM Studio."
          },
          {
            "q": "Descarregar um modelo apaga o arquivo?",
            "a": "Não. Libera memória e o app carrega o modelo de novo quando precisar. Apagar remove o arquivo e é recurso Pro."
          },
          {
            "q": "Quanta memória um modelo precisa no Mac?",
            "a": "Depende do modelo e da quantização. Um monitor mostra o que um modelo carregado ocupa; não acrescenta memória."
          },
          {
            "q": "É de código aberto?",
            "a": "Não foi encontrado repositório público, e os termos restringem a engenharia reversa das partes pagas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O LLM Radar preenche uma lacuna específica: num Mac com 16 GB ou menos, saber que um modelo esquecido continua carregado pode importar mais que qualquer ajuste num app de chat.",
          "As ressalvas: é um app novo, de código fechado e de um editor pequeno, com estatísticas e relatórios de falha ligados de início, e o PromptQuorum não testou a detecção."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LLM Radar](https://llm-radar-eta.vercel.app) — recursos, apps compatíveis, preços e perguntas.",
          "[Changelog](https://llm-radar-eta.vercel.app/#changelog) — versão 1.0.14, 16 de dezembro de 2026.",
          "[Política de privacidade](https://llm-radar-eta.vercel.app/#privacy) — dados coletados.",
          "[Termos de serviço](https://llm-radar-eta.vercel.app/#terms) — editor e lei aplicável.",
          "E-mail do desenvolvedor ao PromptQuorum, dezembro de 2026 — funcionamento do descarregamento."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Melhores apps de LLM local para Mac](/pt/power-local-llm/best-local-llm-apps-mac) — qual app instalar e quanta memória é preciso.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-local-ai-review) — o motor com descarregamento em um clique.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-ar.webp",
    "title": "مراجعة LLM Radar: أي تطبيقات الذكاء الاصطناعي المحلي تشغل ذاكرة Mac",
    "seoTitle": "LLM Radar: مراقبة ذاكرة Mac للذكاء الاصطناعي المحلي",
    "intro": "‏LLM Radar تطبيق في شريط قوائم Mac يعرض تطبيقات الذكاء الاصطناعي المحلي التي تبقي نموذجًا في الذاكرة. ليس تطبيق محادثة ولا يشغّل النماذج بنفسه. تشرح هذه المراجعة ما يعرضه وما هو مجاني والبيانات التي يرسلها وبدائله.",
    "metaDescription": "يراقب LLM Radar نماذج الذكاء الاصطناعي المحلي من شريط قوائم Mac: الذاكرة ومدة الخمول والملفات غير المستخدمة. المراقبة مجانية وPro بدفعة واحدة.",
    "twitterDescription": "مراجعة LLM Radar: اعرف أي تطبيقات الذكاء الاصطناعي المحلي تبقي نموذجًا في ذاكرة Mac. مصادر مُراجعة دون تجربة عملية.",
    "audience": "مستخدمو Mac الذين يشغّلون Ollama أو LM Studio أو أدوات الإملاء أو غيرها من التطبيقات التي تحمّل نماذج على الجهاز.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة llm radar",
    "targetKeywords": [
      "مراجعة llm radar",
      "llm radar mac",
      "استهلاك ذاكرة ollama",
      "مراقبة ذاكرة الذكاء الاصطناعي المحلي",
      "تفريغ نموذج ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**بحسب مطوّره، LLM Radar مراقب في شريط قوائم Mac يسرد تطبيقات الذكاء الاصطناعي المحلي التي تبقي نموذجًا في الذاكرة وما يشغله كل نموذج.** تتناول هذه المراجعة الإصدار 1.0.14 الصادر في 16 ديسمبر 2026، وتعتمد على موقع المطوّر ورسالة منه، لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يفيدك LLM Radar إن كنت تشغّل نماذج محلية على Mac؟",
        "answer": "يستحق التثبيت إن كانت عدة تطبيقات تحمّل نماذج ولا تعرف أيها يستهلك الذاكرة. أما مع Ollama وحده فقد يكفي الأمر المدمج `ollama ps`.",
        "bullets": [
          "المستوى المجاني يغطي المراقبة، أما حذف النماذج من التطبيق فيتطلب Pro.",
          "التطبيق موجّه لأجهزة Apple Silicon بنظام macOS 14 أو أحدث.",
          "إحصاءات الاستخدام وتقارير الأعطال مفعّلة حتى توقفها."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "تنزيل LLM Radar",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يعرض",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "المجاني مقابل Pro",
        "anchor": "pricing"
      },
      {
        "label": "البيانات والقيود",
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
            "text": "‏LLM Radar تطبيق Mac مغلق المصدر يعرض النماذج التي تبقيها تطبيقات الذكاء الاصطناعي المحلي في الذاكرة."
          },
          {
            "type": "plain-terms",
            "text": "يقبع بجوار الساعة ويخبرك أي تطبيق يستخدم ذاكرتك للذكاء الاصطناعي لتتمكن من تحريرها."
          }
        ],
        "items": [
          "يعرض الذاكرة لكل تطبيق ونموذج ومدة الخمول وملفات النماذج التي لم يُرصد استخدامها.",
          "المراقبة مجانية دون حد زمني بحسب المطوّر.",
          "‏Pro ترخيص بدفعة واحدة وليس اشتراكًا.",
          "التفريغ بنقرة يعمل مع Ollama، أما بقية التطبيقات فتحصل على «إنهاء التطبيق» بحسب المطوّر.",
          "لا حساب، ولا تُرسل أسماء النماذج أو مسارات الملفات أو المطالبات وفق سياسة الخصوصية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل LLM Radar",
        "content": [
          "**يوفّر المطوّر تنزيلًا موثّقًا لنظام Mac من موقع المشروع.** لم يُعثر على مستودع علني للشيفرة المصدرية."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل لنظام Mac ‏(.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "العنصر": "الخصوصية",
            "الرابط": "[LLM Radar الخصوصية](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "يلزم الوصول الكامل إلى القرص للعثور على النماذج داخل مجلدات التطبيقات الأخرى، ومن دونه يعرض التطبيق العمليات الجارية بحسب المطوّر."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "LLM Radar"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "LLM Radar": "1.0.14"
          },
          {
            "البند": "آخر تحديث",
            "LLM Radar": "16 ديسمبر 2026 (سجل تغييرات المطوّر)"
          },
          {
            "البند": "الترخيص",
            "LLM Radar": "مملوك ومغلق المصدر"
          },
          {
            "البند": "المنصة",
            "LLM Radar": "Mac بمعالج Apple Silicon وmacOS 14 أو أحدث"
          },
          {
            "البند": "يشغّل النماذج",
            "LLM Radar": "لا، بل يراقب تطبيقات أخرى"
          },
          {
            "البند": "السعر",
            "LLM Radar": "المراقبة مجانية وPro بدفعة واحدة"
          },
          {
            "البند": "الحساب",
            "LLM Radar": "لا يوجد"
          },
          {
            "البند": "مقر المطوّر",
            "LLM Radar": "كندا (قانون أونتاريو)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "ماذا يعرض LLM Radar",
        "content": [
          "**يجمع النماذج التي حمّلتها تطبيقات مختلفة في قائمة واحدة مع المجموع.** يذكر المطوّر Ollama وLM Studio وMLX وllama.cpp وCore ML وwhisper.cpp وJan وGPT4All وMsty وDocker Model Runner وCotypist وSpokenly وBuzz وApple Foundation Models، إضافة إلى فحص عام لملفات الأوزان الكبيرة.",
          "إلى جانب الذاكرة يعرض استخدام المعالج ووحدة الرسوميات ونشاط Neural Engine ومدة خمول النموذج. وتجمع شاشة «Reclaim Space» النماذج التي لم يُرصد استخدامها، ويذهب المحذوف إلى سلة المهملات. و«لم يُرصد استخدامه» لا تعني «آمن للحذف»، كما تنبّه شروط المطوّر نفسها.",
          "ويقدّم المطوّر نفسه [Pocket AI](/ar/power-local-llm/pocket-ai-review) الذي يشغّل النماذج على الهاتف."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "المجاني مقابل Pro",
        "content": [
          "**تبقى المراقبة مجانية. يكلّف Pro دفعة واحدة 9.99 دولارًا لجهاز Mac واحد أو 14.99 دولارًا لثلاثة.** في 17 ديسمبر 2026 عرض الموقع خصم أعياد بنسبة 40% (5.99 و8.99 دولارًا) دون تاريخ انتهاء. وتُفتح كل ميزات Pro لمدة 7 أيام دون بطاقة."
        ],
        "columns": [
          "الميزة",
          "المجاني",
          "Pro"
        ],
        "rows": [
          {
            "الميزة": "المراقبة الحية وجرد النماذج",
            "المجاني": "نعم",
            "Pro": "نعم"
          },
          {
            "الميزة": "التفريغ وإنهاء التطبيق والإظهار في Finder",
            "المجاني": "نعم",
            "Pro": "نعم"
          },
          {
            "الميزة": "حذف ملفات النماذج",
            "المجاني": "لا",
            "Pro": "نعم"
          },
          {
            "الميزة": "حارس الذاكرة وتنبيهات ميزانية RAM",
            "المجاني": "لا",
            "Pro": "نعم"
          },
          {
            "الميزة": "التنبيهات والسجل",
            "المجاني": "تنبيهان و24 ساعة",
            "Pro": "غير مذكور"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والقيود",
        "content": [
          "**يقول المطوّر إن النماذج والمطالبات والمحادثات لا تُرفع ولا يلزم حساب.** غير أن التطبيق يتصل بالشبكة، ولم تفحص PromptQuorum حركة بياناته:"
        ],
        "items": [
          "إحصاءات الاستخدام المجهولة مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات. وإذا وجد التطبيق نماذج لا يستطيع ربطها بتطبيق مدعوم، أرسل معرّف ذلك التطبيق.",
          "تقارير الأعطال مفعّلة افتراضيًا منذ الإصدار 1.0.12 ولها مفتاح مستقل.",
          "تفعيل الترخيص والتحقق منه يتصلان بمزوّد الدفع Lemon Squeezy.",
          "التفريغ: يتحدث الموقع عن تفريغ النماذج الخاملة عمومًا، لكن المطوّر أبلغ PromptQuorum أن Ollama وحده يتيحه وأن بقية التطبيقات تحصل على «إنهاء التطبيق». توقّع الثاني خارج Ollama.",
          "أجهزة Intel: يقول المطوّر إن التطبيق يعمل لكن دون أرقام Neural Engine ومعظم اكتشاف MLX.",
          "تصف الشروط الاكتشاف بأنه «بأفضل جهد»، فقد يفوت نموذج أو يُنسب إلى تطبيق خاطئ."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar وبدائله",
        "content": [
          "لا تؤدي أي منها المهمة نفسها تمامًا."
        ],
        "columns": [
          "الأداة",
          "ما تعرضه",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "LLM Radar",
            "ما تعرضه": "النماذج المحمّلة في عدة تطبيقات",
            "السعر": "مجاني + Pro"
          },
          {
            "الأداة": "مراقب النشاط في macOS",
            "ما تعرضه": "الذاكرة لكل عملية لا لكل نموذج",
            "السعر": "مدمج في macOS"
          },
          {
            "الأداة": "`ollama ps` في [Ollama](/ar/power-local-llm/ollama-local-ai-review)",
            "ما تعرضه": "نماذج Ollama المحمّلة فقط",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[llmfit](/ar/power-local-llm/llmfit-review)",
            "ما تعرضه": "النماذج التي يُتوقع أن تناسب جهازك قبل التنزيل",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يشغّل LLM Radar نماذج الذكاء الاصطناعي؟",
            "a": "لا. يراقب التطبيقات التي تفعل ذلك مثل Ollama أو LM Studio."
          },
          {
            "q": "هل يؤدي تفريغ النموذج إلى حذفه؟",
            "a": "لا. التفريغ يحرر الذاكرة ويعيد التطبيق تحميل النموذج عند الحاجة. أما الحذف فيزيل الملف وهو ميزة Pro."
          },
          {
            "q": "كم يحتاج النموذج من الذاكرة على Mac؟",
            "a": "يتوقف ذلك على النموذج ودرجة تكميمه. المراقب يعرض ما يشغله النموذج المحمّل ولا يضيف ذاكرة."
          },
          {
            "q": "هل هو مفتوح المصدر؟",
            "a": "لم يُعثر على مستودع علني، وتقيّد الشروط الهندسة العكسية للأجزاء المدفوعة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يسدّ LLM Radar ثغرة محددة: على Mac بذاكرة 16 GB أو أقل قد تكون معرفة أن نموذجًا منسيًا ما زال محمّلًا أهم من أي إعداد في تطبيق محادثة.",
          "التحفظات: تطبيق حديث مغلق المصدر من ناشر صغير، والإحصاءات وتقارير الأعطال مفعّلة منذ البداية، ولم تختبر PromptQuorum دقة الاكتشاف."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LLM Radar](https://llm-radar-eta.vercel.app) — الميزات والتطبيقات المدعومة والأسعار والأسئلة.",
          "[سجل التغييرات](https://llm-radar-eta.vercel.app/#changelog) — الإصدار 1.0.14 في 16 ديسمبر 2026.",
          "[سياسة الخصوصية](https://llm-radar-eta.vercel.app/#privacy) — البيانات المجمّعة.",
          "[شروط الخدمة](https://llm-radar-eta.vercel.app/#terms) — الناشر والقانون الحاكم.",
          "رسالة من المطوّر إلى PromptQuorum، ديسمبر 2026 — سلوك التفريغ."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل تطبيقات LLM المحلية لنظام Mac](/ar/power-local-llm/best-local-llm-apps-mac) — أي تطبيق تثبّت وكم تحتاج من الذاكرة.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-local-ai-review) — المشغّل الذي يتيح التفريغ بنقرة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-ja.webp",
    "title": "LLM Radarレビュー：MacのメモリをどのローカルAIアプリが使っているか",
    "seoTitle": "LLM Radar：MacのローカルAIメモリ監視モニター",
    "intro": "LLM Radarは、どのローカルAIアプリがモデルをメモリに保持しているかを示すMacのメニューバーアプリです。チャットアプリではなく、モデルの実行もしません。表示内容、無料の範囲、送信されるデータ、代替手段をまとめます。",
    "metaDescription": "LLM RadarはMacのメニューバーでローカルAIモデルを監視します。モデルごとのメモリ、待機時間、未使用ファイルを表示。監視は無料、Proは買い切りです。",
    "twitterDescription": "LLM Radar：MacのメモリにモデルをおくローカルAIアプリを確認。公開情報を確認、実機テストはしていません。",
    "audience": "OllamaやLM Studio、音声入力ツールなど、端末上でAIモデルを読み込むアプリを使うMacユーザー。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Radar レビュー",
    "targetKeywords": [
      "LLM Radar レビュー",
      "LLM Radar Mac",
      "Ollama メモリ使用量 Mac",
      "ローカルAI メモリ監視",
      "Ollama モデル アンロード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**開発者によると、LLM RadarはどのローカルAIアプリがモデルをメモリに保持し、それぞれがどれだけ使うかを一覧にするMacのメニューバーモニターです。**本記事は2026年12月16日公開のバージョン1.0.14を対象とし、実機テストではなく公式サイトと開発者のメールに基づきます。",
    "quickAnswerTop": {
      "ja": {
        "question": "MacでローカルモデルをおくならLLM Radarは役立ちますか？",
        "answer": "複数のアプリがモデルを読み込み、どれがメモリを使っているか分からなくなる場合は入れる価値があります。Ollamaだけなら標準コマンド`ollama ps`で足りるかもしれません。",
        "bullets": [
          "監視は無料ですが、アプリからのモデル削除にはProが必要です。",
          "対象はApple SiliconとmacOS 14以降です。",
          "利用統計とクラッシュ報告は、オフにするまで有効です。"
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "LLM Radarを入手",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "表示される内容",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "無料版とPro",
        "anchor": "pricing"
      },
      {
        "label": "データと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替手段",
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
            "text": "LLM Radarは、ローカルAIアプリがメモリに保持するモデルを表示する、ソース非公開のMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "時計の隣に常駐し、どのアプリがAIにメモリを使っているかを教えてくれるので、解放できます。"
          }
        ],
        "items": [
          "アプリとモデルごとのメモリ、待機時間、使用が確認されていないモデルファイルを表示します。",
          "開発者によると監視は期限なく無料です。",
          "Proはサブスクリプションではなく買い切りライセンスです。",
          "開発者によるとワンクリックのアンロードはOllama向けで、他のアプリは「アプリを終了」になります。",
          "アカウント不要。プライバシーポリシーによるとモデル名、ファイルパス、プロンプトは送信されません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LLM Radarを入手",
        "content": [
          "**開発者はプロジェクトのサイトで、公証済みのMac版を配布しています。**公開ソースコードのリポジトリは見つかりませんでした。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Mac版をダウンロード（.dmg）](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "項目": "プライバシー",
            "リンク": "[LLM Radar プライバシー](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "他アプリのフォルダー内のモデルを見つけるにはフルディスクアクセスが必要です。開発者によると、許可しなくても実行中のプロセスは表示されます。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "LLM Radar"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "LLM Radar": "1.0.14"
          },
          {
            "項目": "最終更新",
            "LLM Radar": "2026年12月16日（開発者の更新履歴）"
          },
          {
            "項目": "ライセンス",
            "LLM Radar": "プロプライエタリ（ソース非公開）"
          },
          {
            "項目": "対応環境",
            "LLM Radar": "Apple Silicon搭載Mac、macOS 14以降"
          },
          {
            "項目": "モデルの実行",
            "LLM Radar": "しない（他アプリを監視）"
          },
          {
            "項目": "価格",
            "LLM Radar": "監視は無料、Proは買い切り"
          },
          {
            "項目": "アカウント",
            "LLM Radar": "不要"
          },
          {
            "項目": "開発元の所在地",
            "LLM Radar": "カナダ（オンタリオ州法）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "LLM Radarで見えること",
        "content": [
          "**複数のアプリが読み込んだモデルを、合計値付きの一覧にまとめます。**開発者はOllama、LM Studio、MLX、llama.cpp、Core ML、whisper.cpp、Jan、GPT4All、Msty、Docker Model Runner、Cotypist、Spokenly、Buzz、Apple Foundation Modelsを挙げ、大きな重みファイルを拾う汎用スキャンもあるとしています。",
          "メモリのほか、CPUとGPUの使用率、Neural Engineの動作、モデルの待機時間も表示します。「Reclaim Space」画面は使用が確認されていないモデルをまとめ、削除したものはゴミ箱に移ります。開発者の利用規約も述べるとおり、使用が確認されていないことは削除して安全という意味ではありません。",
          "同じ開発者は、スマートフォンでモデルを動かす[Pocket AI](/ja/power-local-llm/pocket-ai-review)も提供しています。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "無料版とPro",
        "content": [
          "**監視は無料のままです。Proは買い切りで、Mac1台が9.99米ドル、3台が14.99米ドルです。**2026年12月17日時点の公式サイトには終了日の記載がない40%のホリデー割引（5.99米ドルと8.99米ドル）が表示されていました。Proの全機能はカード登録なしで7日間試せます。"
        ],
        "columns": [
          "機能",
          "無料版",
          "Pro"
        ],
        "rows": [
          {
            "機能": "リアルタイム監視とモデル一覧",
            "無料版": "あり",
            "Pro": "あり"
          },
          {
            "機能": "アンロード、アプリ終了、Finderで表示",
            "無料版": "あり",
            "Pro": "あり"
          },
          {
            "機能": "モデルファイルの削除",
            "無料版": "なし",
            "Pro": "あり"
          },
          {
            "機能": "メモリ暴走ガードとRAM予算の警告",
            "無料版": "なし",
            "Pro": "あり"
          },
          {
            "機能": "アラートと履歴",
            "無料版": "アラート2件、24時間",
            "Pro": "記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データと制限",
        "content": [
          "**開発者によると、モデル、プロンプト、会話内容はアップロードされず、アカウントも不要です。**ただし通信はあり、PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "匿名の利用統計は初期状態で有効で、設定からオフにできます。対応アプリに結び付けられないモデルを見つけた場合は、そのアプリのIDを送ります。",
          "クラッシュ報告はバージョン1.0.12から初期状態で有効で、別のスイッチがあります。",
          "ライセンスの認証と確認では決済事業者のLemon Squeezyに接続します。",
          "アンロード：公式サイトは待機中モデルのアンロードを一般的に説明していますが、開発者はPromptQuorumに対し、対応するのはOllamaのみで他のアプリは「アプリを終了」だと回答しました。Ollama以外は後者と考えてください。",
          "Intel Mac：開発者によると動作しますが、Neural Engineの数値とMLX検出の大部分はありません。",
          "利用規約は検出を「ベストエフォート」としており、モデルの見落としや誤った帰属があり得ます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radarと代替手段",
        "content": [
          "まったく同じ役割のものはありません。"
        ],
        "columns": [
          "ツール",
          "分かること",
          "価格"
        ],
        "rows": [
          {
            "ツール": "LLM Radar",
            "分かること": "複数アプリで読み込み中のモデル",
            "価格": "無料＋Pro"
          },
          {
            "ツール": "macOSのアクティビティモニタ",
            "分かること": "モデル別ではなくプロセス別のメモリ",
            "価格": "macOS標準"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-local-ai-review)の`ollama ps`",
            "分かること": "Ollamaで読み込み中のモデルのみ",
            "価格": "無料"
          },
          {
            "ツール": "[llmfit](/ja/power-local-llm/llmfit-review)",
            "分かること": "ダウンロード前に、どのモデルが載りそうか",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LLM RadarはAIモデルを実行しますか？",
            "a": "いいえ。OllamaやLM Studioなど、実行するアプリを監視します。"
          },
          {
            "q": "アンロードするとモデルは削除されますか？",
            "a": "いいえ。メモリが解放され、必要になればアプリが再び読み込みます。削除はファイルを消す操作で、Proの機能です。"
          },
          {
            "q": "Macでモデルに必要なメモリはどれくらいですか？",
            "a": "モデルと量子化の度合いによります。モニターは読み込み中のモデルの使用量を示すもので、メモリは増えません。"
          },
          {
            "q": "オープンソースですか？",
            "a": "公開リポジトリは見つからず、利用規約は有料部分のリバースエンジニアリングを制限しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "LLM Radarは小さな隙間を埋めるアプリです。16 GB以下のMacでは、読み込んだまま忘れたモデルに気づくことが、チャットアプリの設定より重要な場合があります。",
          "留意点：小規模な発行元による新しい非公開ソースのアプリで、統計とクラッシュ報告は初期状態で有効です。PromptQuorumは検出精度を試していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LLM Radar公式サイト](https://llm-radar-eta.vercel.app) — 機能、対応アプリ、価格、FAQ。",
          "[更新履歴](https://llm-radar-eta.vercel.app/#changelog) — バージョン1.0.14、2026年12月16日。",
          "[プライバシーポリシー](https://llm-radar-eta.vercel.app/#privacy) — 収集するデータ。",
          "[利用規約](https://llm-radar-eta.vercel.app/#terms) — 発行元と準拠法。",
          "開発者からPromptQuorumへのメール（2026年12月）— アンロードの動作。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Mac向けローカルLLMアプリのおすすめ](/ja/power-local-llm/best-local-llm-apps-mac) — 入れるアプリと必要なメモリ。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-local-ai-review) — ワンクリックでアンロードできる実行環境。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-zh.webp",
    "title": "LLM Radar评测：哪些本地AI应用占用了你的Mac内存",
    "seoTitle": "LLM Radar评测：Mac本地AI模型内存监控工具",
    "intro": "LLM Radar是一款Mac菜单栏应用，用来查看哪些本地AI应用把模型留在内存中。它不是聊天应用，本身也不运行模型。本文介绍它显示什么、哪些功能免费、会发送哪些数据以及替代方案。",
    "metaDescription": "LLM Radar在Mac菜单栏监控本地AI模型：每个模型占用的内存、闲置时间和未使用的文件。监控免费，Pro版一次性付费。应用不运行模型本身。",
    "twitterDescription": "LLM Radar评测：查看哪些本地AI应用把模型留在Mac内存中。已核对公开资料，未经实机测试。",
    "audience": "在本机使用Ollama、LM Studio、语音输入工具等加载AI模型应用的Mac用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Radar 评测",
    "targetKeywords": [
      "LLM Radar 评测",
      "LLM Radar Mac",
      "Ollama 内存占用 Mac",
      "本地AI内存监控",
      "卸载Ollama模型内存"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**据开发者介绍，LLM Radar是一款Mac菜单栏监控工具，列出哪些本地AI应用把模型保留在内存中以及各占多少。**本文针对2026年12月16日发布的1.0.14版，依据官网和开发者邮件撰写，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "在Mac上运行本地模型，LLM Radar有用吗？",
        "answer": "如果多个应用都在加载模型、你分不清是谁占了内存，值得安装。如果只用Ollama，自带的`ollama ps`命令可能就够了。",
        "bullets": [
          "免费版可完成监控；在应用内删除模型需要Pro。",
          "主要面向Apple Silicon和macOS 14及以上版本。",
          "使用统计和崩溃报告默认开启，需手动关闭。"
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取LLM Radar",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "显示内容",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "免费版与Pro",
        "anchor": "pricing"
      },
      {
        "label": "数据与限制",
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
        "label": "资料来源",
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
            "text": "LLM Radar是一款闭源Mac应用，显示本地AI应用保留在内存中的模型。"
          },
          {
            "type": "plain-terms",
            "text": "它常驻在时钟旁边，告诉你哪个应用在用内存跑AI，方便你释放。"
          }
        ],
        "items": [
          "按应用和模型显示内存占用、闲置时间，以及未观察到使用的模型文件。",
          "开发者表示监控功能永久免费。",
          "Pro是一次性买断授权，不是订阅。",
          "据开发者说，一键卸载适用于Ollama，其他应用提供“退出应用”。",
          "无需账户；隐私政策称不会发送模型名称、文件路径和提示词。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取LLM Radar",
        "content": [
          "**开发者在项目官网提供经过公证的Mac安装包。**未找到公开的源代码仓库。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "项目": "下载",
            "链接": "[下载Mac版（.dmg）](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "项目": "隐私政策",
            "链接": "[LLM Radar 隐私政策](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "查找其他应用文件夹中的模型需要“完全磁盘访问权限”；开发者称不授权也能显示正在运行的进程。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "LLM Radar"
        ],
        "rows": [
          {
            "属性": "版本",
            "LLM Radar": "1.0.14"
          },
          {
            "属性": "最近更新",
            "LLM Radar": "2026年12月16日（开发者更新日志）"
          },
          {
            "属性": "许可",
            "LLM Radar": "专有软件，闭源"
          },
          {
            "属性": "平台",
            "LLM Radar": "Apple Silicon Mac，macOS 14及以上"
          },
          {
            "属性": "是否运行模型",
            "LLM Radar": "否，只监控其他应用"
          },
          {
            "属性": "价格",
            "LLM Radar": "监控免费；Pro一次性付费"
          },
          {
            "属性": "账户",
            "LLM Radar": "无需"
          },
          {
            "属性": "开发方所在地",
            "LLM Radar": "加拿大（适用安大略省法律）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "LLM Radar能看到什么",
        "content": [
          "**它把不同应用加载的模型汇总成一张列表并给出总量。**开发者列出的有Ollama、LM Studio、MLX、llama.cpp、Core ML、whisper.cpp、Jan、GPT4All、Msty、Docker Model Runner、Cotypist、Spokenly、Buzz和Apple Foundation Models，另有扫描大型权重文件的通用检测。",
          "除内存外，它还显示CPU和GPU使用率、神经网络引擎活动以及模型闲置时长。“Reclaim Space”界面归集未观察到使用的模型，删除的文件进入废纸篓。“未观察到使用”不等于可以放心删除，开发者的服务条款也这样提醒。",
          "同一开发者还推出了在手机上运行模型的[Pocket AI](/zh/power-local-llm/pocket-ai-review)。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "免费版与Pro",
        "content": [
          "**监控保持免费。Pro一次性付费，单台Mac 9.99美元，三台14.99美元。**2026年12月17日官网显示节日六折优惠（5.99美元和8.99美元），未写截止日期。所有Pro功能可免绑卡试用7天。"
        ],
        "columns": [
          "功能",
          "免费版",
          "Pro"
        ],
        "rows": [
          {
            "功能": "实时监控与模型清单",
            "免费版": "有",
            "Pro": "有"
          },
          {
            "功能": "卸载、退出应用、在访达中显示",
            "免费版": "有",
            "Pro": "有"
          },
          {
            "功能": "删除模型文件",
            "免费版": "无",
            "Pro": "有"
          },
          {
            "功能": "内存失控防护与RAM预算提醒",
            "免费版": "无",
            "Pro": "有"
          },
          {
            "功能": "提醒与历史记录",
            "免费版": "两条提醒，24小时",
            "Pro": "未说明"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据与限制",
        "content": [
          "**开发者称模型、提示词和对话内容不会上传，也无需账户。**但应用仍会联网，PromptQuorum未检查其流量："
        ],
        "items": [
          "匿名使用统计默认开启，可在设置中关闭。若发现无法对应到受支持应用的模型，会发送该应用的ID。",
          "自1.0.12版起崩溃报告默认开启，有单独开关。",
          "授权激活和校验会连接支付服务商Lemon Squeezy。",
          "卸载：官网笼统地说可以卸载闲置模型，但开发者告知PromptQuorum只有Ollama支持，其他应用是“退出应用”。除Ollama外请按后者预期。",
          "Intel Mac：开发者称可以运行，但没有神经网络引擎数据，也缺少大部分MLX检测。",
          "服务条款称检测为“尽力而为”，可能漏掉模型或归错应用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar与替代方案",
        "content": [
          "以下工具的作用都不完全相同。"
        ],
        "columns": [
          "工具",
          "能告诉你什么",
          "价格"
        ],
        "rows": [
          {
            "工具": "LLM Radar",
            "能告诉你什么": "多个应用中已加载的模型",
            "价格": "免费＋Pro"
          },
          {
            "工具": "macOS活动监视器",
            "能告诉你什么": "按进程而非按模型显示内存",
            "价格": "系统自带"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-local-ai-review)的`ollama ps`",
            "能告诉你什么": "仅Ollama已加载模型",
            "价格": "免费"
          },
          {
            "工具": "[llmfit](/zh/power-local-llm/llmfit-review)",
            "能告诉你什么": "下载前判断哪些模型应能装下",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LLM Radar会运行AI模型吗？",
            "a": "不会。它只监视运行模型的应用，例如Ollama或LM Studio。"
          },
          {
            "q": "卸载模型会删除它吗？",
            "a": "不会。卸载只释放内存，需要时应用会重新加载。删除才会移除文件，属于Pro功能。"
          },
          {
            "q": "在Mac上运行模型需要多少内存？",
            "a": "取决于模型及其量化程度。监控工具只显示已加载模型的占用，不会增加内存。"
          },
          {
            "q": "它开源吗？",
            "a": "未找到公开仓库，服务条款限制对付费部分进行逆向工程。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "LLM Radar填补了一个很具体的空缺：在16 GB及以下的Mac上，发现某个被遗忘的模型仍在占内存，可能比聊天应用里的任何设置都重要。",
          "保留意见：这是小型发行方推出的较新闭源应用，统计和崩溃报告默认开启，检测效果未经PromptQuorum测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[LLM Radar官网](https://llm-radar-eta.vercel.app) — 功能、支持的应用、价格与常见问题。",
          "[更新日志](https://llm-radar-eta.vercel.app/#changelog) — 1.0.14版，2026年12月16日。",
          "[隐私政策](https://llm-radar-eta.vercel.app/#privacy) — 收集的数据。",
          "[服务条款](https://llm-radar-eta.vercel.app/#terms) — 发行方与适用法律。",
          "开发者2026年12月致PromptQuorum的邮件 — 卸载行为。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Mac最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-mac) — 该装哪个应用、需要多少内存。",
          "[Ollama评测](/zh/power-local-llm/ollama-local-ai-review) — 支持一键卸载的运行时。",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-17",
    "dateModified": "2026-12-17",
    "next_refresh_due": "2027-06-17",
    "theme": "Overview & Reference",
    "heroImage": "/images/llm-radar-review-hero-ko.webp",
    "title": "LLM Radar 리뷰: 어떤 로컬 AI 앱이 Mac 메모리를 쓰는지 확인",
    "seoTitle": "LLM Radar: Mac 로컬 AI 메모리 모니터",
    "intro": "LLM Radar는 어떤 로컬 AI 앱이 모델을 메모리에 올려 두었는지 보여주는 Mac 메뉴 막대 앱입니다. 채팅 앱이 아니며 모델을 직접 실행하지도 않습니다. 표시 항목, 무료 범위, 전송 데이터, 대안을 정리했습니다.",
    "metaDescription": "LLM Radar는 Mac 메뉴 막대에서 로컬 AI 모델을 감시합니다. 모델별 메모리, 유휴 시간, 쓰지 않는 파일을 보여줍니다. 모니터링은 무료, Pro는 일회 결제입니다.",
    "twitterDescription": "LLM Radar 리뷰: Mac 메모리에 모델을 올려 둔 로컬 AI 앱을 확인합니다. 공개 자료를 확인했으며 직접 시험하지 않았습니다.",
    "audience": "Ollama, LM Studio, 받아쓰기 도구 등 기기에서 AI 모델을 불러오는 앱을 쓰는 Mac 사용자입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Radar 리뷰",
    "targetKeywords": [
      "LLM Radar 리뷰",
      "LLM Radar Mac",
      "Ollama 메모리 사용량 Mac",
      "로컬 AI 메모리 모니터",
      "Ollama 모델 언로드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**개발사에 따르면 LLM Radar는 어떤 로컬 AI 앱이 모델을 메모리에 올려 두었고 각각 얼마나 쓰는지 보여주는 Mac 메뉴 막대 모니터입니다.** 이 글은 2026년 12월 16일에 나온 1.0.14 버전을 다루며, 직접 시험이 아니라 공식 사이트와 개발자 이메일을 근거로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mac에서 로컬 모델을 쓴다면 LLM Radar가 유용합니까?",
        "answer": "여러 앱이 모델을 불러와 어느 앱이 메모리를 쓰는지 알기 어렵다면 설치할 만합니다. Ollama만 쓴다면 기본 명령 `ollama ps`로 충분할 수 있습니다.",
        "bullets": [
          "무료 버전은 모니터링을 제공하며, 앱에서 모델을 삭제하려면 Pro가 필요합니다.",
          "Apple Silicon과 macOS 14 이상을 대상으로 합니다.",
          "사용 통계와 충돌 보고는 직접 끄기 전까지 켜져 있습니다."
        ],
        "updatedDate": "2026-12-17"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "LLM Radar 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "표시 항목",
        "anchor": "what-is-llm-radar"
      },
      {
        "label": "무료와 Pro",
        "anchor": "pricing"
      },
      {
        "label": "데이터와 한계",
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
            "text": "LLM Radar는 로컬 AI 앱이 메모리에 올려 둔 모델을 보여주는 비공개 소스 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "시계 옆에 상주하며 어떤 앱이 AI에 메모리를 쓰는지 알려주어 비울 수 있게 합니다."
          }
        ],
        "items": [
          "앱과 모델별 메모리, 유휴 시간, 사용이 관찰되지 않은 모델 파일을 보여줍니다.",
          "개발사에 따르면 모니터링은 기간 제한 없이 무료입니다.",
          "Pro는 구독이 아닌 일회 결제 라이선스입니다.",
          "개발자에 따르면 원클릭 언로드는 Ollama에서 되고, 다른 앱은 “앱 종료”를 제공합니다.",
          "계정이 필요 없으며, 개인정보처리방침상 모델 이름, 파일 경로, 프롬프트는 전송되지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LLM Radar 받기",
        "content": [
          "**개발사는 프로젝트 사이트에서 공증된 Mac 설치 파일을 제공합니다.** 공개 소스 코드 저장소는 찾지 못했습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[LLM Radar](https://llm-radar-eta.vercel.app)"
          },
          {
            "항목": "다운로드",
            "링크": "[Mac용 다운로드(.dmg)](https://llm-radar-eta.vercel.app/api/download?target=latest)"
          },
          {
            "항목": "개인정보처리방침",
            "링크": "[LLM Radar 개인정보처리방침](https://llm-radar-eta.vercel.app/#privacy)"
          }
        ],
        "note": "다른 앱 폴더의 모델을 찾으려면 전체 디스크 접근 권한이 필요합니다. 개발사에 따르면 권한이 없어도 실행 중인 프로세스는 표시됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "LLM Radar"
        ],
        "rows": [
          {
            "속성": "버전",
            "LLM Radar": "1.0.14"
          },
          {
            "속성": "최근 업데이트",
            "LLM Radar": "2026년 12월 16일(개발사 변경 기록)"
          },
          {
            "속성": "라이선스",
            "LLM Radar": "독점, 비공개 소스"
          },
          {
            "속성": "플랫폼",
            "LLM Radar": "Apple Silicon Mac, macOS 14 이상"
          },
          {
            "속성": "모델 직접 실행",
            "LLM Radar": "아니요, 다른 앱을 감시"
          },
          {
            "속성": "가격",
            "LLM Radar": "모니터링 무료, Pro 일회 결제"
          },
          {
            "속성": "계정",
            "LLM Radar": "없음"
          },
          {
            "속성": "개발사 소재지",
            "LLM Radar": "캐나다(온타리오주 법)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-llm-radar",
        "title": "LLM Radar가 보여주는 것",
        "content": [
          "**여러 앱이 불러온 모델을 합계와 함께 하나의 목록으로 모읍니다.** 개발사는 Ollama, LM Studio, MLX, llama.cpp, Core ML, whisper.cpp, Jan, GPT4All, Msty, Docker Model Runner, Cotypist, Spokenly, Buzz, Apple Foundation Models를 꼽으며, 큰 가중치 파일을 찾는 범용 검색도 있다고 설명합니다.",
          "메모리 외에 CPU와 GPU 사용량, Neural Engine 활동, 모델의 유휴 시간을 보여줍니다. “Reclaim Space” 화면은 사용이 관찰되지 않은 모델을 모으며, 삭제한 파일은 휴지통으로 갑니다. 개발사 약관도 밝히듯 사용이 관찰되지 않았다고 해서 지워도 안전하다는 뜻은 아닙니다.",
          "같은 개발자는 휴대전화에서 모델을 실행하는 [Pocket AI](/ko/power-local-llm/pocket-ai-review)도 제공합니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "무료와 Pro",
        "content": [
          "**모니터링은 계속 무료입니다. Pro는 일회 결제로 Mac 1대 9.99달러, 3대 14.99달러입니다.** 2026년 12월 17일 사이트에는 종료일 표시가 없는 40% 연말 할인(5.99달러와 8.99달러)이 있었습니다. 모든 Pro 기능은 카드 없이 7일간 쓸 수 있습니다."
        ],
        "columns": [
          "기능",
          "무료",
          "Pro"
        ],
        "rows": [
          {
            "기능": "실시간 모니터링과 모델 목록",
            "무료": "예",
            "Pro": "예"
          },
          {
            "기능": "언로드, 앱 종료, Finder에서 보기",
            "무료": "예",
            "Pro": "예"
          },
          {
            "기능": "모델 파일 삭제",
            "무료": "아니요",
            "Pro": "예"
          },
          {
            "기능": "메모리 폭주 방지와 RAM 예산 경고",
            "무료": "아니요",
            "Pro": "예"
          },
          {
            "기능": "알림과 기록",
            "무료": "알림 2개, 24시간",
            "Pro": "명시 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터와 한계",
        "content": [
          "**개발사에 따르면 모델, 프롬프트, 대화 내용은 업로드되지 않으며 계정도 필요 없습니다.** 다만 앱은 네트워크를 사용하며, PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "익명 사용 통계는 기본으로 켜져 있고 설정에서 끌 수 있습니다. 지원 앱과 연결할 수 없는 모델을 발견하면 해당 앱의 ID를 보냅니다.",
          "충돌 보고는 1.0.12 버전부터 기본으로 켜져 있으며 별도 스위치가 있습니다.",
          "라이선스 활성화와 확인은 결제 업체 Lemon Squeezy에 연결합니다.",
          "언로드: 사이트는 유휴 모델 언로드를 일반적으로 설명하지만, 개발자는 PromptQuorum에 Ollama만 지원하며 다른 앱은 “앱 종료”라고 밝혔습니다. Ollama 외에는 후자를 예상하십시오.",
          "Intel Mac: 개발사에 따르면 실행되지만 Neural Engine 수치와 대부분의 MLX 감지는 없습니다.",
          "약관은 감지를 “최선의 노력” 수준으로 설명하므로 모델을 놓치거나 잘못 귀속할 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LLM Radar와 대안",
        "content": [
          "똑같은 일을 하는 도구는 없습니다."
        ],
        "columns": [
          "도구",
          "알려주는 것",
          "가격"
        ],
        "rows": [
          {
            "도구": "LLM Radar",
            "알려주는 것": "여러 앱에 올라간 모델",
            "가격": "무료 + Pro"
          },
          {
            "도구": "macOS 활성 상태 보기",
            "알려주는 것": "모델이 아닌 프로세스별 메모리",
            "가격": "macOS 기본"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-local-ai-review)의 `ollama ps`",
            "알려주는 것": "Ollama에 올라간 모델만",
            "가격": "무료"
          },
          {
            "도구": "[llmfit](/ko/power-local-llm/llmfit-review)",
            "알려주는 것": "내려받기 전에 어떤 모델이 맞을지",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LLM Radar가 AI 모델을 실행합니까?",
            "a": "아니요. Ollama나 LM Studio처럼 모델을 실행하는 앱을 감시합니다."
          },
          {
            "q": "언로드하면 모델이 삭제됩니까?",
            "a": "아니요. 메모리만 비우며 필요하면 앱이 다시 불러옵니다. 삭제는 파일을 지우는 작업이며 Pro 기능입니다."
          },
          {
            "q": "Mac에서 모델에 메모리가 얼마나 필요합니까?",
            "a": "모델과 양자화 수준에 따라 다릅니다. 모니터는 올라간 모델의 사용량을 보여줄 뿐 메모리를 늘리지 않습니다."
          },
          {
            "q": "오픈 소스입니까?",
            "a": "공개 저장소를 찾지 못했으며, 약관은 유료 부분의 리버스 엔지니어링을 제한합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "LLM Radar는 좁은 빈틈을 메웁니다. 16 GB 이하의 Mac에서는 잊고 올려 둔 모델을 알아차리는 일이 채팅 앱의 어떤 설정보다 중요할 수 있습니다.",
          "유보할 점: 작은 배급사의 신생 비공개 소스 앱이고, 통계와 충돌 보고가 처음부터 켜져 있으며, PromptQuorum은 감지 성능을 시험하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LLM Radar 웹사이트](https://llm-radar-eta.vercel.app) — 기능, 지원 앱, 가격, FAQ.",
          "[변경 기록](https://llm-radar-eta.vercel.app/#changelog) — 1.0.14 버전, 2026년 12월 16일.",
          "[개인정보처리방침](https://llm-radar-eta.vercel.app/#privacy) — 수집 데이터.",
          "[서비스 약관](https://llm-radar-eta.vercel.app/#terms) — 배급사와 준거법.",
          "개발자가 PromptQuorum에 보낸 이메일(2026년 12월) — 언로드 동작."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Mac용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-mac) — 설치할 앱과 필요한 메모리.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-local-ai-review) — 원클릭 언로드가 되는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 도구."
        ]
      }
    }
  },
}
