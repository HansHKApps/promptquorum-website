// Turnstone Review: desktop app for persistent AI Agents on your own AI plan, API key or Ollama models, memory stored locally
// Slug: turnstone-review
// Facts read 2026-12-22 from turnstone.bot (home, /facts, /llms.txt, /privacy, /terms, /changelog) and docs.myturnstone.ai (index). Not hands-on tested, no network capture.
// Stale-project warning is OFF (version 0.92.7 on 2026-12-18). HQ flag US (facts page: made by Crow Inc. in San Francisco).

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
    "heroImage": "/images/turnstone-review-hero-en.webp",
    "title": "Turnstone Review: Desktop AI Agents on Your Own AI Plan, with Ollama as a Local Option",
    "seoTitle": "Turnstone Review: AI Agents on Your Plan or Ollama",
    "intro": "Turnstone is a desktop app from Crow Inc. for running a team of persistent AI Agents on the AI plan, API key or Ollama models you already have. It is free to use, closed source and still below version 1.0. This review covers models, memory, pricing and privacy limits.",
    "metaDescription": "Turnstone is a free desktop app for persistent AI Agents that runs on your own AI plan, API key or Ollama models. Platforms, pricing and privacy limits checked.",
    "twitterDescription": "Turnstone review: desktop AI Agents on your own AI plan or Ollama, with memory stored as local files. Sources checked, not hands-on tested.",
    "audience": "People who want AI Agents that work across their apps on a plan they already pay for, who care where the memory is stored, and who want to know what the Ollama option covers.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "turnstone review",
      "turnstone ai agents",
      "turnstone ollama",
      "grok bot alternative",
      "turnstone pricing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone is a free desktop app for running persistent AI Agents on models you bring: a ChatGPT, Claude or Gemini plan, an API key, or Ollama models on your own computer.** The app is closed source. This review is based on the vendor's own pages and changelog, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Turnstone run AI models on my own computer?",
        "answer": "Only if you choose Ollama or another local endpoint. By default the Agents use your own ChatGPT, Claude or Gemini plan or an API key, so work context goes to that provider. The vendor says the memory itself is stored locally.",
        "bullets": [
          "Free with your own AI plan or API key; optional Credits and Cloud cost extra.",
          "Mac and Windows apps available, Linux in beta; iPhone and Android in beta.",
          "Latest version read: 0.92.7, released on 18 December 2026."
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
        "label": "Get Turnstone",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone is a free desktop app that runs a team of persistent AI Agents on the AI plan, API key or Ollama models you already use."
          },
          {
            "type": "plain-terms",
            "text": "You create Agents with their own jobs, pick the model each one uses and let them work across apps such as Gmail and Slack. A shared memory called the Brain is kept as plain files on your computer."
          }
        ],
        "items": [
          "Cost: free with your own AI subscription or API key; Credits (top-ups from $10 plus a processing fee) and Cloud (from $49 per month) are optional.",
          "Models: ChatGPT, Claude, Gemini and others through your account; Ollama and OpenAI-compatible endpoints such as LM Studio for local models, according to the vendor.",
          "Platforms: Mac and Windows available, Linux in beta, iPhone through TestFlight and Android by invitation, both in beta.",
          "Closed source: no repository was found and the terms name no licence.",
          "Latest version read: 0.92.7, released on 18 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Turnstone",
        "content": [
          "**Download Turnstone from the vendor's website; the facts page lists the Mac and Windows apps as available and Linux and the phone apps as beta.** No source repository or app store listing was found."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "Item": "Download",
            "Link": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "Item": "Facts page",
            "Link": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "Item": "Changelog",
            "Link": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "Item": "User guide",
            "Link": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "Item": "Pricing",
            "Link": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "The older address [myturnstone.ai](https://myturnstone.ai) redirects to turnstone.bot. The vendor says the app is not affiliated with the open-source project Turnstone Labs or with the aerospace company Turnstone.AI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Turnstone"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Turnstone": "0.92.7"
          },
          {
            "Attribute": "Released",
            "Turnstone": "18 December 2026"
          },
          {
            "Attribute": "Licence",
            "Turnstone": "Proprietary (closed source)"
          },
          {
            "Attribute": "Platform",
            "Turnstone": "Mac, Windows, Linux (beta); iPhone and Android (beta)"
          },
          {
            "Attribute": "Price",
            "Turnstone": "Free with your own AI; Credits and Cloud optional"
          },
          {
            "Attribute": "Local models",
            "Turnstone": "Ollama; OpenAI-compatible endpoints"
          },
          {
            "Attribute": "Maker",
            "Turnstone": "Crow Inc., San Francisco (per the vendor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "What Turnstone Does",
        "content": [
          "**Turnstone runs several named Agents, each with its own job, model and memory.** The facts page says the Agents work across 60+ built-in apps such as Gmail, Outlook, Slack and Notion, through their own browser and through connectors you add.",
          "**Routines let Agents work on a schedule, and one shared memory called the Brain holds what they learn about your people, projects and decisions.** According to the vendor, the Brain is stored as plain files on your computer that you can open and correct.",
          "Another AI can connect to Turnstone's MCP server to create Agents and send them work. Agents can also run on your own Ubuntu server or on Turnstone Cloud, so they keep working when your computer is off."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Turnstone's local-model routes are Ollama and OpenAI-compatible endpoints; the other providers listed are cloud accounts or API keys.** The facts page describes Ollama as local models on your computer that also work offline."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Cloud accounts",
            "What the project says": "ChatGPT, Claude, Gemini and more via your plan or key",
            "Limit": "Usage counts against your plan"
          },
          {
            "Item": "Ollama",
            "What the project says": "Local models on your computer, also offline",
            "Limit": "No setup guide read"
          },
          {
            "Item": "Other endpoints",
            "What the project says": "OpenAI-compatible, such as LM Studio; local CLI agents",
            "Limit": "Not tested by PromptQuorum"
          },
          {
            "Item": "Credits",
            "What the project says": "Optional prepaid usage; top-ups from $10 plus fee",
            "Limit": "Only for Turnstone-managed models"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The vendor says Turnstone builds its memory locally and keeps it there, while work sent to a model provider leaves the computer.** PromptQuorum read the privacy policy on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The home page says: \"Turnstone builds its memory locally and keeps it there. We do not hold a copy.\"",
          "According to the privacy policy, direct model connections send work context from your device straight to that provider.",
          "Turnstone-provided AI and cloud features route content through the vendor's backend; Cloud Agents and Cloud Routines run on hosted infrastructure and are in limited-access beta.",
          "The policy says the production database is in the United States and names no governing law.",
          "Agents can write and send email and Slack messages from your own accounts; the guide has a permissions page on when an Agent may act."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone vs. Alternatives",
        "content": [
          "These agent apps are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Turnstone",
            "Pick it when": "You want a desktop app for Agents on your own AI plan, with Ollama as an option",
            "Price": "Free; Credits and Cloud optional"
          },
          {
            "Tool": "[Rowboat](/power-local-llm/rowboat-review)",
            "Pick it when": "You want an open-source AI coworker with a Markdown knowledge graph on your computer",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving personal agent with persistent memory",
            "Price": "Free"
          },
          {
            "Tool": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You want an orchestration framework for agent workflows",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Turnstone free?",
            "a": "The app is free with your own AI subscription or API key, according to the facts page. Optional Credits start with a $10 top-up plus a processing fee, and Turnstone Cloud starts at $49 per month, with a Pro tier at $99."
          },
          {
            "q": "Can Turnstone use local models?",
            "a": "The facts page lists Ollama as local models that also work offline, plus OpenAI-compatible endpoints such as LM Studio. PromptQuorum read no setup guide and did not test it."
          },
          {
            "q": "Is Turnstone open source?",
            "a": "No source repository was found and the terms name no licence. They state that separate open-source components keep their own licences."
          },
          {
            "q": "Which platforms does Turnstone run on?",
            "a": "The facts page lists Mac and Windows as available, Linux (Ubuntu 24.04 or later) as beta, the iPhone app as a TestFlight beta and the Android app as an invite-only beta. A web app is listed as coming soon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Turnstone suits people who want persistent AI Agents across their apps without a terminal, on an AI plan they already pay for, with Ollama as an option for local models.",
          "The reservations: the app is closed source, most model routes send work to a cloud provider, the version is below 1.0, and PromptQuorum did not test any feature."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — platforms, models, pricing and maker.",
          "[Changelog](https://turnstone.bot/changelog) — version 0.92.7 and release dates.",
          "[Privacy policy](https://turnstone.bot/privacy) — data handling and storage.",
          "[Terms](https://turnstone.bot/terms) — use permission and open-source components.",
          "[Home page](https://turnstone.bot) — memory statement and provider list.",
          "[User guide](https://docs.myturnstone.ai) — Agents, Brain and permissions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat and assistant apps side by side.",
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
    "heroImage": "/images/turnstone-review-hero-de.webp",
    "title": "Turnstone Test: KI-Agenten auf dem Desktop mit eigenem KI-Abo, Ollama als lokale Option",
    "seoTitle": "Turnstone Test: KI-Agenten mit eigenem Abo oder Ollama",
    "intro": "Turnstone ist eine Desktop-App von Crow Inc., die ein Team dauerhafter KI-Agenten mit dem KI-Abo, API-Schlüssel oder den Ollama-Modellen betreibt, die Sie schon haben. Die App ist kostenlos nutzbar, nicht quelloffen und noch unter Version 1.0. Der Test behandelt Modelle, Gedächtnis, Preise und Datenschutzgrenzen.",
    "metaDescription": "Turnstone ist eine kostenlose Desktop-App für dauerhafte KI-Agenten mit eigenem KI-Abo, API-Schlüssel oder Ollama-Modellen. Plattformen, Preise und Datenschutz geprüft.",
    "twitterDescription": "Turnstone im Test: Desktop-KI-Agenten mit eigenem KI-Abo oder Ollama, Gedächtnis als lokale Dateien. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die KI-Agenten über ihre Apps hinweg mit einem bereits bezahlten Abo nutzen wollen, auf den Speicherort des Gedächtnisses achten und wissen möchten, was die Ollama-Option abdeckt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "turnstone test",
      "turnstone ki agenten",
      "turnstone ollama",
      "grok bot alternative",
      "turnstone preise"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone ist eine kostenlose Desktop-App, die dauerhafte KI-Agenten mit mitgebrachten Modellen betreibt: einem ChatGPT-, Claude- oder Gemini-Abo, einem API-Schlüssel oder Ollama-Modellen auf dem eigenen Rechner.** Die App ist nicht quelloffen. Der Test beruht auf den Seiten und dem Changelog des Anbieters, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Turnstone KI-Modelle auf meinem eigenen Rechner aus?",
        "answer": "Nur wenn Sie Ollama oder einen anderen lokalen Endpunkt wählen. Standardmäßig nutzen die Agenten Ihr eigenes ChatGPT-, Claude- oder Gemini-Abo oder einen API-Schlüssel, sodass Arbeitskontext an diesen Anbieter geht. Das Gedächtnis selbst liegt laut Anbieter lokal.",
        "bullets": [
          "Kostenlos mit eigenem KI-Abo oder API-Schlüssel; Credits und Cloud kosten extra.",
          "Apps für Mac und Windows verfügbar, Linux in der Beta; iPhone und Android in der Beta.",
          "Gelesene aktuelle Version: 0.92.7, veröffentlicht am 18. Dezember 2026."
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
        "label": "Turnstone holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone ist eine kostenlose Desktop-App, die ein Team dauerhafter KI-Agenten mit dem KI-Abo, API-Schlüssel oder den Ollama-Modellen betreibt, die Sie schon nutzen."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen Agenten mit eigenen Aufgaben an, wählen das Modell für jeden und lassen sie in Apps wie Gmail und Slack arbeiten. Ein gemeinsames Gedächtnis namens Brain liegt als einfache Dateien auf Ihrem Rechner."
          }
        ],
        "items": [
          "Kosten: kostenlos mit eigenem KI-Abo oder API-Schlüssel; Credits (Aufladung ab 10 $ plus Bearbeitungsgebühr) und Cloud (ab 49 $ pro Monat) sind optional.",
          "Modelle: ChatGPT, Claude, Gemini und weitere über Ihr Konto; für lokale Modelle Ollama und OpenAI-kompatible Endpunkte wie LM Studio, laut Anbieter.",
          "Plattformen: Mac und Windows verfügbar, Linux in der Beta, iPhone über TestFlight und Android auf Einladung, beide in der Beta.",
          "Nicht quelloffen: Es wurde kein Repository gefunden, und die Nutzungsbedingungen nennen keine Lizenz.",
          "Gelesene aktuelle Version: 0.92.7, veröffentlicht am 18. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Turnstone bekommen",
        "content": [
          "**Laden Sie Turnstone von der Website des Anbieters herunter; die Faktenseite führt die Apps für Mac und Windows als verfügbar, Linux und die Handy-Apps als Beta.** Ein Quellcode-Repository oder App-Store-Eintrag wurde nicht gefunden."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "Angebot": "Download",
            "Link": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "Angebot": "Faktenseite",
            "Link": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "Angebot": "Changelog",
            "Link": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "Angebot": "Benutzerhandbuch",
            "Link": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "Die ältere Adresse [myturnstone.ai](https://myturnstone.ai) leitet auf turnstone.bot weiter. Laut Anbieter hat die App nichts mit dem Open-Source-Projekt Turnstone Labs oder dem Luftfahrtunternehmen Turnstone.AI zu tun."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Turnstone"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Turnstone": "0.92.7"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Turnstone": "18. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Turnstone": "Proprietär (nicht quelloffen)"
          },
          {
            "Merkmal": "Plattform",
            "Turnstone": "Mac, Windows, Linux (Beta); iPhone und Android (Beta)"
          },
          {
            "Merkmal": "Preis",
            "Turnstone": "Kostenlos mit eigener KI; Credits und Cloud optional"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Turnstone": "Ollama; OpenAI-kompatible Endpunkte"
          },
          {
            "Merkmal": "Hersteller",
            "Turnstone": "Crow Inc., San Francisco (laut Anbieter)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "Was Turnstone kann",
        "content": [
          "**Turnstone betreibt mehrere benannte Agenten, jeder mit eigener Aufgabe, eigenem Modell und eigenem Gedächtnis.** Laut Faktenseite arbeiten die Agenten über mehr als 60 eingebaute Apps wie Gmail, Outlook, Slack und Notion, über ihren eigenen Browser und über Konnektoren, die Sie ergänzen.",
          "**Routinen lassen Agenten nach Zeitplan arbeiten, und ein gemeinsames Gedächtnis namens Brain hält fest, was sie über Ihre Kontakte, Projekte und Entscheidungen lernen.** Laut Anbieter liegt das Brain als einfache Dateien auf Ihrem Rechner, die Sie öffnen und korrigieren können.",
          "Eine andere KI kann sich mit dem MCP-Server von Turnstone verbinden, um Agenten anzulegen und ihnen Arbeit zu schicken. Agenten können auch auf Ihrem eigenen Ubuntu-Server oder in Turnstone Cloud laufen und arbeiten dann weiter, wenn Ihr Rechner aus ist."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Lokale Modelle laufen bei Turnstone über Ollama und OpenAI-kompatible Endpunkte; die übrigen genannten Anbieter sind Cloud-Konten oder API-Schlüssel.** Die Faktenseite beschreibt Ollama als lokale Modelle auf Ihrem Rechner, die auch offline funktionieren."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Cloud-Konten",
            "Laut Projekt": "ChatGPT, Claude, Gemini u. a. über Abo oder Schlüssel",
            "Grenze": "Nutzung zählt gegen Ihr Abo"
          },
          {
            "Punkt": "Ollama",
            "Laut Projekt": "Lokale Modelle auf Ihrem Rechner, auch offline",
            "Grenze": "Keine Einrichtungsanleitung gelesen"
          },
          {
            "Punkt": "Weitere Endpunkte",
            "Laut Projekt": "OpenAI-kompatibel, z. B. LM Studio; lokale CLI-Agenten",
            "Grenze": "Von PromptQuorum nicht getestet"
          },
          {
            "Punkt": "Credits",
            "Laut Projekt": "Optionale Vorauszahlung; Aufladung ab 10 $ plus Gebühr",
            "Grenze": "Nur für von Turnstone verwaltete Modelle"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Anbieter baut Turnstone sein Gedächtnis lokal auf und behält es dort, während an einen Modellanbieter gesendete Arbeit den Rechner verlässt.** PromptQuorum hat die Datenschutzerklärung am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Die Startseite sagt: „Turnstone builds its memory locally and keeps it there. We do not hold a copy.“",
          "Laut Datenschutzerklärung senden direkte Modellverbindungen den Arbeitskontext von Ihrem Gerät direkt an den jeweiligen Anbieter.",
          "KI- und Cloud-Funktionen von Turnstone leiten Inhalte über das Backend des Anbieters; Cloud-Agenten und Cloud-Routinen laufen auf gehosteter Infrastruktur und sind in einer Beta mit begrenztem Zugang.",
          "Laut Erklärung liegt die Produktionsdatenbank in den USA; ein anwendbares Recht wird nicht genannt.",
          "Agenten können E-Mails und Slack-Nachrichten von Ihren eigenen Konten schreiben und senden; das Handbuch hat eine Seite zu Berechtigungen, wann ein Agent handeln darf."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone im Vergleich",
        "content": [
          "Diese Agenten-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Turnstone",
            "Wählen, wenn": "Sie wollen eine Desktop-App für Agenten mit eigenem KI-Abo und Ollama als Option",
            "Preis": "Kostenlos; Credits und Cloud optional"
          },
          {
            "Tool": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Wählen, wenn": "Sie wollen einen quelloffenen KI-Kollegen mit Markdown-Wissensgraph auf Ihrem Rechner",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Wählen, wenn": "Sie wollen einen selbstlernenden persönlichen Agenten mit dauerhaftem Gedächtnis",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Wählen, wenn": "Sie wollen ein Orchestrierungs-Framework für Agenten-Workflows",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Turnstone kostenlos?",
            "a": "Laut Faktenseite ist die App mit eigenem KI-Abo oder API-Schlüssel kostenlos. Optionale Credits beginnen mit einer Aufladung von 10 $ plus Bearbeitungsgebühr, Turnstone Cloud beginnt bei 49 $ pro Monat, die Pro-Stufe bei 99 $. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            "q": "Kann Turnstone lokale Modelle nutzen?",
            "a": "Die Faktenseite nennt Ollama als lokale Modelle, die auch offline funktionieren, sowie OpenAI-kompatible Endpunkte wie LM Studio. PromptQuorum hat keine Einrichtungsanleitung gelesen und es nicht getestet."
          },
          {
            "q": "Ist Turnstone quelloffen?",
            "a": "Es wurde kein Repository gefunden, und die Nutzungsbedingungen nennen keine Lizenz. Sie halten fest, dass separate Open-Source-Komponenten ihre eigenen Lizenzen behalten."
          },
          {
            "q": "Auf welchen Plattformen läuft Turnstone?",
            "a": "Die Faktenseite führt Mac und Windows als verfügbar, Linux (Ubuntu 24.04 oder neuer) als Beta, die iPhone-App als TestFlight-Beta und die Android-App als Beta nur auf Einladung. Eine Web-App steht als „bald verfügbar“ aufgeführt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Turnstone passt zu Menschen, die dauerhafte KI-Agenten über ihre Apps hinweg ohne Terminal nutzen wollen, mit einem bereits bezahlten KI-Abo und Ollama als Option für lokale Modelle.",
          "Die Vorbehalte: Die App ist nicht quelloffen, die meisten Modellwege senden Arbeit an einen Cloud-Anbieter, die Version liegt unter 1.0, und PromptQuorum hat keine Funktion getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — Plattformen, Modelle, Preise und Hersteller.",
          "[Changelog](https://turnstone.bot/changelog) — Version 0.92.7 und Veröffentlichungsdaten.",
          "[Datenschutzerklärung](https://turnstone.bot/privacy) — Datenverarbeitung und Speicherung.",
          "[Nutzungsbedingungen](https://turnstone.bot/terms) — Nutzungserlaubnis und Open-Source-Komponenten.",
          "[Startseite](https://turnstone.bot) — Aussage zum Gedächtnis und Anbieterliste.",
          "[Benutzerhandbuch](https://docs.myturnstone.ai) — Agenten, Brain und Berechtigungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat- und Assistenten-Apps nebeneinander.",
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
    "heroImage": "/images/turnstone-review-hero-es.webp",
    "title": "Reseña de Turnstone: agentes de IA de escritorio con tu propio plan de IA y Ollama como opción local",
    "seoTitle": "Reseña de Turnstone: agentes de IA con tu plan u Ollama",
    "intro": "Turnstone es una app de escritorio de Crow Inc. que ejecuta un equipo de agentes de IA persistentes con el plan de IA, la clave de API o los modelos de Ollama que ya tienes. Es gratis, de código cerrado y sigue por debajo de la versión 1.0. Esta reseña cubre modelos, memoria, precios y límites de privacidad.",
    "metaDescription": "Turnstone es una app de escritorio gratis para agentes de IA persistentes con tu propio plan de IA, clave de API o modelos de Ollama. Plataformas, precios y privacidad revisados.",
    "twitterDescription": "Reseña de Turnstone: agentes de IA de escritorio con tu plan de IA u Ollama y memoria en archivos locales. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas que quieren agentes de IA que trabajen entre sus apps con un plan que ya pagan, que se fijan en dónde se guarda la memoria y que quieren saber qué cubre la opción de Ollama.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "reseña turnstone",
      "turnstone agentes de ia",
      "turnstone ollama",
      "alternativa a grok bot",
      "precios de turnstone"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone es una app de escritorio gratis para ejecutar agentes de IA persistentes con los modelos que aportas: un plan de ChatGPT, Claude o Gemini, una clave de API o modelos de Ollama en tu propio equipo.** La app es de código cerrado. Esta reseña se basa en las páginas y el registro de cambios del proveedor, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Turnstone ejecuta modelos de IA en mi propio equipo?",
        "answer": "Solo si eliges Ollama u otro endpoint local. Por defecto los agentes usan tu propio plan de ChatGPT, Claude o Gemini o una clave de API, así que el contexto de trabajo va a ese proveedor. Según el proveedor, la memoria se guarda en local.",
        "bullets": [
          "Gratis con tu propio plan de IA o clave de API; los créditos y la nube cuestan aparte.",
          "Apps para Mac y Windows disponibles, Linux en beta; iPhone y Android en beta.",
          "Última versión leída: 0.92.7, publicada el 18 de diciembre de 2026."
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
        "label": "Obtener Turnstone",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone es una app de escritorio gratis que ejecuta un equipo de agentes de IA persistentes con el plan de IA, la clave de API o los modelos de Ollama que ya usas."
          },
          {
            "type": "plain-terms",
            "text": "Creas agentes con sus propias tareas, eliges el modelo de cada uno y los dejas trabajar en apps como Gmail y Slack. Una memoria compartida llamada Brain se guarda como archivos simples en tu equipo."
          }
        ],
        "items": [
          "Coste: gratis con tu propia suscripción de IA o clave de API; los créditos (recargas desde 10 $ más una comisión) y la nube (desde 49 $ al mes) son opcionales.",
          "Modelos: ChatGPT, Claude, Gemini y otros con tu cuenta; para modelos locales, Ollama y endpoints compatibles con OpenAI como LM Studio, según el proveedor.",
          "Plataformas: Mac y Windows disponibles, Linux en beta, iPhone por TestFlight y Android por invitación, ambos en beta.",
          "Código cerrado: no se encontró repositorio y las condiciones no nombran ninguna licencia.",
          "Última versión leída: 0.92.7, publicada el 18 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Turnstone",
        "content": [
          "**Descarga Turnstone desde el sitio web del proveedor; la página de datos lista las apps de Mac y Windows como disponibles y Linux y las apps móviles como beta.** No se encontró un repositorio de código ni una ficha en una tienda de apps."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "Elemento": "Página de datos",
            "Enlace": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "Elemento": "Guía de usuario",
            "Enlace": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "La dirección anterior [myturnstone.ai](https://myturnstone.ai) redirige a turnstone.bot. Según el proveedor, la app no tiene relación con el proyecto de código abierto Turnstone Labs ni con la empresa aeroespacial Turnstone.AI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Turnstone"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Turnstone": "0.92.7"
          },
          {
            "Atributo": "Publicada",
            "Turnstone": "18 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Turnstone": "Propietaria (código cerrado)"
          },
          {
            "Atributo": "Plataforma",
            "Turnstone": "Mac, Windows, Linux (beta); iPhone y Android (beta)"
          },
          {
            "Atributo": "Precio",
            "Turnstone": "Gratis con tu propia IA; créditos y nube opcionales"
          },
          {
            "Atributo": "Modelos locales",
            "Turnstone": "Ollama; endpoints compatibles con OpenAI"
          },
          {
            "Atributo": "Creador",
            "Turnstone": "Crow Inc., San Francisco (según el proveedor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "Qué hace Turnstone",
        "content": [
          "**Turnstone ejecuta varios agentes con nombre, cada uno con su propia tarea, modelo y memoria.** Según la página de datos, los agentes trabajan con más de 60 apps integradas como Gmail, Outlook, Slack y Notion, con su propio navegador y con conectores que añades.",
          "**Las rutinas permiten que los agentes trabajen según un horario, y una memoria compartida llamada Brain guarda lo que aprenden sobre tus contactos, proyectos y decisiones.** Según el proveedor, el Brain se guarda como archivos simples en tu equipo que puedes abrir y corregir.",
          "Otra IA puede conectarse al servidor MCP de Turnstone para crear agentes y enviarles trabajo. Los agentes también pueden ejecutarse en tu propio servidor Ubuntu o en Turnstone Cloud, de modo que siguen trabajando con tu equipo apagado."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Las rutas de modelos locales de Turnstone son Ollama y los endpoints compatibles con OpenAI; los demás proveedores listados son cuentas en la nube o claves de API.** La página de datos describe Ollama como modelos locales en tu equipo que también funcionan sin conexión."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Cuentas en la nube",
            "Según el proyecto": "ChatGPT, Claude, Gemini y más con tu plan o clave",
            "Límite": "El uso cuenta contra tu plan"
          },
          {
            "Elemento": "Ollama",
            "Según el proyecto": "Modelos locales en tu equipo, también sin conexión",
            "Límite": "No se leyó guía de configuración"
          },
          {
            "Elemento": "Otros endpoints",
            "Según el proyecto": "Compatibles con OpenAI, p. ej. LM Studio; agentes CLI locales",
            "Límite": "Sin pruebas de PromptQuorum"
          },
          {
            "Elemento": "Créditos",
            "Según el proyecto": "Uso prepago opcional; recargas desde 10 $ más comisión",
            "Límite": "Solo para modelos gestionados por Turnstone"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El proveedor dice que Turnstone construye su memoria en local y la mantiene allí, mientras que el trabajo enviado a un proveedor de modelos sale del equipo.** PromptQuorum leyó la política de privacidad el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La página de inicio dice: «Turnstone builds its memory locally and keeps it there. We do not hold a copy.»",
          "Según la política de privacidad, las conexiones directas a modelos envían el contexto de trabajo desde tu dispositivo directamente a ese proveedor.",
          "Las funciones de IA y de nube que ofrece Turnstone pasan el contenido por el backend del proveedor; los agentes y rutinas en la nube se ejecutan en infraestructura alojada y están en beta de acceso limitado.",
          "La política indica que la base de datos de producción está en Estados Unidos y no nombra ninguna ley aplicable.",
          "Los agentes pueden redactar y enviar correos y mensajes de Slack desde tus propias cuentas; la guía tiene una página de permisos sobre cuándo puede actuar un agente."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone frente a alternativas",
        "content": [
          "Estas apps de agentes también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Turnstone",
            "Elígela cuando": "Quieres una app de escritorio para agentes con tu propio plan de IA y Ollama como opción",
            "Precio": "Gratis; créditos y nube opcionales"
          },
          {
            "Herramienta": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Elígela cuando": "Quieres un compañero de IA de código abierto con grafo de conocimiento en Markdown en tu equipo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela cuando": "Quieres un agente personal que aprende solo y tiene memoria persistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela cuando": "Quieres un framework de orquestación para flujos de agentes",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Turnstone es gratis?",
            "a": "Según la página de datos, la app es gratis con tu propia suscripción de IA o clave de API. Los créditos opcionales empiezan con una recarga de 10 $ más una comisión, y Turnstone Cloud empieza en 49 $ al mes, con un nivel Pro de 99 $. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Turnstone puede usar modelos locales?",
            "a": "La página de datos lista Ollama como modelos locales que también funcionan sin conexión, además de endpoints compatibles con OpenAI como LM Studio. PromptQuorum no leyó ninguna guía de configuración ni lo probó."
          },
          {
            "q": "¿Turnstone es de código abierto?",
            "a": "No se encontró repositorio y las condiciones no nombran ninguna licencia. Indican que los componentes de código abierto independientes conservan sus propias licencias."
          },
          {
            "q": "¿En qué plataformas funciona Turnstone?",
            "a": "La página de datos lista Mac y Windows como disponibles, Linux (Ubuntu 24.04 o posterior) como beta, la app de iPhone como beta de TestFlight y la de Android como beta solo por invitación. Una app web figura como próximamente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Turnstone encaja con quien quiere agentes de IA persistentes entre sus apps sin terminal, con un plan de IA que ya paga y con Ollama como opción para modelos locales.",
          "Las reservas: la app es de código cerrado, la mayoría de las rutas de modelos envían trabajo a un proveedor en la nube, la versión es inferior a 1.0 y PromptQuorum no probó ninguna función."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — plataformas, modelos, precios y creador.",
          "[Changelog](https://turnstone.bot/changelog) — versión 0.92.7 y fechas de publicación.",
          "[Política de privacidad](https://turnstone.bot/privacy) — tratamiento y almacenamiento de datos.",
          "[Condiciones](https://turnstone.bot/terms) — permiso de uso y componentes de código abierto.",
          "[Página de inicio](https://turnstone.bot) — declaración sobre la memoria y lista de proveedores.",
          "[Guía de usuario](https://docs.myturnstone.ai) — agentes, Brain y permisos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Asistentes de chat con IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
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
    "heroImage": "/images/turnstone-review-hero-fr.webp",
    "title": "Test de Turnstone : agents IA de bureau avec votre propre abonnement IA, Ollama en option locale",
    "seoTitle": "Test de Turnstone : agents IA avec votre abonnement ou Ollama",
    "intro": "Turnstone est une application de bureau de Crow Inc. qui fait tourner une équipe d’agents IA persistants avec l’abonnement IA, la clé d’API ou les modèles Ollama que vous avez déjà. Elle est gratuite, à code fermé et reste sous la version 1.0. Ce test couvre les modèles, la mémoire, les tarifs et les limites de confidentialité.",
    "metaDescription": "Turnstone est une appli de bureau gratuite pour agents IA persistants, avec votre propre abonnement IA, clé d’API ou modèles Ollama. Plateformes, tarifs et confidentialité vérifiés.",
    "twitterDescription": "Test de Turnstone : agents IA de bureau avec votre abonnement IA ou Ollama, mémoire en fichiers locaux. Sources vérifiées, pas de test pratique.",
    "audience": "Personnes qui veulent des agents IA travaillant dans leurs applis avec un abonnement déjà payé, qui regardent où la mémoire est stockée et qui veulent savoir ce que couvre l’option Ollama.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "test turnstone",
      "turnstone agents ia",
      "turnstone ollama",
      "alternative à grok bot",
      "tarifs turnstone"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone est une appli de bureau gratuite qui exécute des agents IA persistants avec les modèles que vous apportez : un abonnement ChatGPT, Claude ou Gemini, une clé d’API ou des modèles Ollama sur votre propre ordinateur.** L’appli est à code fermé. Ce test repose sur les pages et le journal des modifications de l’éditeur, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Turnstone exécute-t-il des modèles d’IA sur mon propre ordinateur ?",
        "answer": "Seulement si vous choisissez Ollama ou un autre point d’accès local. Par défaut, les agents utilisent votre propre abonnement ChatGPT, Claude ou Gemini ou une clé d’API, si bien que le contexte de travail part chez ce fournisseur. Selon l’éditeur, la mémoire elle-même reste en local.",
        "bullets": [
          "Gratuit avec votre propre abonnement IA ou clé d’API ; crédits et cloud en option payante.",
          "Applis Mac et Windows disponibles, Linux en bêta ; iPhone et Android en bêta.",
          "Dernière version lue : 0.92.7, publiée le 18 décembre 2026."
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
        "label": "Obtenir Turnstone",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone est une appli de bureau gratuite qui fait tourner une équipe d’agents IA persistants avec l’abonnement IA, la clé d’API ou les modèles Ollama que vous utilisez déjà."
          },
          {
            "type": "plain-terms",
            "text": "Vous créez des agents avec leurs propres tâches, choisissez le modèle de chacun et les laissez travailler dans des applis comme Gmail et Slack. Une mémoire commune appelée Brain est conservée en fichiers simples sur votre ordinateur."
          }
        ],
        "items": [
          "Coût : gratuit avec votre propre abonnement IA ou clé d’API ; les crédits (recharges dès 10 $ plus des frais de traitement) et le cloud (dès 49 $ par mois) sont facultatifs.",
          "Modèles : ChatGPT, Claude, Gemini et d’autres via votre compte ; pour les modèles locaux, Ollama et les points d’accès compatibles OpenAI comme LM Studio, selon l’éditeur.",
          "Plateformes : Mac et Windows disponibles, Linux en bêta, iPhone via TestFlight et Android sur invitation, tous deux en bêta.",
          "Code fermé : aucun dépôt n’a été trouvé et les conditions ne nomment aucune licence.",
          "Dernière version lue : 0.92.7, publiée le 18 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Turnstone",
        "content": [
          "**Téléchargez Turnstone depuis le site de l’éditeur ; la page de faits indique les applis Mac et Windows comme disponibles, Linux et les applis mobiles comme bêta.** Aucun dépôt de code ni fiche de boutique d’applications n’a été trouvé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "Élément": "Page de faits",
            "Lien": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "Élément": "Guide utilisateur",
            "Lien": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "L’ancienne adresse [myturnstone.ai](https://myturnstone.ai) redirige vers turnstone.bot. Selon l’éditeur, l’appli n’a aucun lien avec le projet open source Turnstone Labs ni avec l’entreprise aérospatiale Turnstone.AI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Turnstone"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Turnstone": "0.92.7"
          },
          {
            "Critère": "Publiée le",
            "Turnstone": "18 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Turnstone": "Propriétaire (code fermé)"
          },
          {
            "Critère": "Plateforme",
            "Turnstone": "Mac, Windows, Linux (bêta) ; iPhone et Android (bêta)"
          },
          {
            "Critère": "Prix",
            "Turnstone": "Gratuit avec votre IA ; crédits et cloud en option"
          },
          {
            "Critère": "Modèles locaux",
            "Turnstone": "Ollama ; points d’accès compatibles OpenAI"
          },
          {
            "Critère": "Éditeur",
            "Turnstone": "Crow Inc., San Francisco (selon l’éditeur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "Ce que fait Turnstone",
        "content": [
          "**Turnstone fait tourner plusieurs agents nommés, chacun avec sa propre tâche, son modèle et sa mémoire.** Selon la page de faits, les agents travaillent dans plus de 60 applis intégrées comme Gmail, Outlook, Slack et Notion, via leur propre navigateur et via des connecteurs que vous ajoutez.",
          "**Les routines font travailler les agents selon un calendrier, et une mémoire commune appelée Brain conserve ce qu’ils apprennent sur vos contacts, projets et décisions.** Selon l’éditeur, le Brain est stocké en fichiers simples sur votre ordinateur, que vous pouvez ouvrir et corriger.",
          "Une autre IA peut se connecter au serveur MCP de Turnstone pour créer des agents et leur envoyer du travail. Les agents peuvent aussi tourner sur votre propre serveur Ubuntu ou sur Turnstone Cloud, et continuent alors de travailler ordinateur éteint."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Pour les modèles locaux, Turnstone passe par Ollama et les points d’accès compatibles OpenAI ; les autres fournisseurs listés sont des comptes cloud ou des clés d’API.** La page de faits décrit Ollama comme des modèles locaux sur votre ordinateur qui fonctionnent aussi hors ligne."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Comptes cloud",
            "Selon le projet": "ChatGPT, Claude, Gemini et plus via votre abonnement ou clé",
            "Limite": "L’usage compte sur votre abonnement"
          },
          {
            "Élément": "Ollama",
            "Selon le projet": "Modèles locaux sur votre ordinateur, aussi hors ligne",
            "Limite": "Pas de guide d’installation lu"
          },
          {
            "Élément": "Autres points d’accès",
            "Selon le projet": "Compatibles OpenAI, p. ex. LM Studio ; agents CLI locaux",
            "Limite": "Non testé par PromptQuorum"
          },
          {
            "Élément": "Crédits",
            "Selon le projet": "Usage prépayé facultatif ; recharges dès 10 $ plus frais",
            "Limite": "Seulement pour les modèles gérés par Turnstone"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’éditeur indique que Turnstone construit sa mémoire en local et l’y conserve, tandis que le travail envoyé à un fournisseur de modèles quitte l’ordinateur.** PromptQuorum a lu la politique de confidentialité le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La page d’accueil indique : « Turnstone builds its memory locally and keeps it there. We do not hold a copy. »",
          "Selon la politique de confidentialité, les connexions directes aux modèles envoient le contexte de travail de votre appareil directement à ce fournisseur.",
          "Les fonctions d’IA et de cloud fournies par Turnstone font transiter le contenu par le serveur de l’éditeur ; les agents et routines cloud tournent sur une infrastructure hébergée et sont en bêta à accès limité.",
          "La politique indique que la base de production est aux États-Unis et ne nomme aucun droit applicable.",
          "Les agents peuvent rédiger et envoyer des e-mails et des messages Slack depuis vos propres comptes ; le guide comporte une page sur les autorisations qui précise quand un agent peut agir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone face aux alternatives",
        "content": [
          "Ces applis d’agents figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Turnstone",
            "À choisir si": "Vous voulez une appli de bureau pour agents avec votre propre abonnement IA et Ollama en option",
            "Prix": "Gratuit ; crédits et cloud en option"
          },
          {
            "Outil": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "À choisir si": "Vous voulez un collègue IA open source avec un graphe de connaissances en Markdown sur votre ordinateur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel auto-améliorant avec mémoire persistante",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous voulez un framework d’orchestration pour des workflows d’agents",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Turnstone est-il gratuit ?",
            "a": "Selon la page de faits, l’appli est gratuite avec votre propre abonnement IA ou clé d’API. Les crédits facultatifs commencent par une recharge de 10 $ plus des frais de traitement, et Turnstone Cloud commence à 49 $ par mois, avec un niveau Pro à 99 $. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Turnstone peut-il utiliser des modèles locaux ?",
            "a": "La page de faits liste Ollama comme modèles locaux fonctionnant aussi hors ligne, ainsi que des points d’accès compatibles OpenAI comme LM Studio. PromptQuorum n’a lu aucun guide d’installation et ne l’a pas testé."
          },
          {
            "q": "Turnstone est-il open source ?",
            "a": "Aucun dépôt n’a été trouvé et les conditions ne nomment aucune licence. Elles précisent que les composants open source distincts conservent leurs propres licences."
          },
          {
            "q": "Sur quelles plateformes Turnstone fonctionne-t-il ?",
            "a": "La page de faits liste Mac et Windows comme disponibles, Linux (Ubuntu 24.04 ou plus récent) en bêta, l’appli iPhone en bêta TestFlight et l’appli Android en bêta sur invitation seulement. Une appli web est annoncée comme à venir."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Turnstone convient à ceux qui veulent des agents IA persistants dans leurs applis sans terminal, avec un abonnement IA déjà payé et Ollama en option pour les modèles locaux.",
          "Les réserves : l’appli est à code fermé, la plupart des voies de modèles envoient le travail à un fournisseur cloud, la version est inférieure à 1.0 et PromptQuorum n’a testé aucune fonction."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — plateformes, modèles, tarifs et éditeur.",
          "[Changelog](https://turnstone.bot/changelog) — version 0.92.7 et dates de publication.",
          "[Politique de confidentialité](https://turnstone.bot/privacy) — traitement et stockage des données.",
          "[Conditions](https://turnstone.bot/terms) — autorisation d’usage et composants open source.",
          "[Page d’accueil](https://turnstone.bot) — déclaration sur la mémoire et liste des fournisseurs.",
          "[Guide utilisateur](https://docs.myturnstone.ai) — agents, Brain et autorisations."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Assistants de chat en IA locale : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — applis de chat et d’assistants côte à côte.",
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
    "heroImage": "/images/turnstone-review-hero-ja.webp",
    "title": "Turnstoneレビュー：手持ちのAIプランで動くデスクトップAIエージェント、ローカルはOllamaで",
    "seoTitle": "Turnstoneレビュー：AIエージェントとOllama対応",
    "intro": "Turnstoneは、Crow Inc.が提供するデスクトップアプリです。すでに契約しているAIプラン、APIキー、Ollamaモデルで、常駐型のAIエージェントのチームを動かします。無料で使え、ソースは非公開で、バージョンは1.0未満です。このレビューでは、モデル、メモリ、料金、プライバシー面の制約を扱います。",
    "metaDescription": "Turnstoneは、手持ちのAIプラン、APIキー、Ollamaモデルで常駐AIエージェントを動かす無料のデスクトップアプリです。対応環境、料金、プライバシーを確認しました。",
    "twitterDescription": "Turnstoneレビュー：手持ちのAIプランやOllamaで動くデスクトップAIエージェント。メモリはローカルファイル。出典を確認、実機テストなし。",
    "audience": "すでに契約しているプランで、アプリをまたいで動くAIエージェントを使いたい方、メモリの保存場所が気になる方、Ollamaの選択肢で何ができるか知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "turnstone レビュー",
      "turnstone aiエージェント",
      "turnstone ollama",
      "grok bot 代替",
      "turnstone 料金"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstoneは、持ち込んだモデルで常駐型のAIエージェントを動かす無料のデスクトップアプリです。ChatGPT・Claude・Geminiのプラン、APIキー、自分のPC上のOllamaモデルが使えます。**アプリのソースは非公開です。このレビューは、提供元の公式ページと変更履歴に基づいており、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "TurnstoneはAIモデルを自分のPCで動かしますか？",
        "answer": "ローカルのエンドポイントとしてOllamaなどを選んだ場合に限ります。標準では、エージェントは自分のChatGPT・Claude・GeminiのプランまたはAPIキーを使うため、作業の文脈はそのプロバイダーに送られます。提供元によると、メモリ自体はローカルに保存されます。",
        "bullets": [
          "自分のAIプランまたはAPIキーがあれば無料。クレジットとクラウドは別料金です。",
          "MacとWindowsのアプリは提供中、Linuxはベータ。iPhoneとAndroidもベータです。",
          "確認した最新バージョン：0.92.7（2026年12月18日公開）。"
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
        "label": "Turnstoneの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstoneは、すでに使っているAIプラン、APIキー、Ollamaモデルで、常駐型AIエージェントのチームを動かす無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "役割を持つエージェントを作り、それぞれのモデルを選んで、GmailやSlackなどのアプリをまたいで働かせます。Brainと呼ぶ共有メモリは、通常のファイルとしてPC上に保存されます。"
          }
        ],
        "items": [
          "料金：自分のAIサブスクリプションまたはAPIキーがあれば無料。クレジット（10ドルからのチャージと手数料）とクラウド（月49ドルから）は任意です。",
          "モデル：自分のアカウント経由でChatGPT・Claude・Geminiなど。提供元によると、ローカルモデルはOllamaと、LM StudioなどOpenAI互換のエンドポイントで使えます。",
          "対応環境：MacとWindowsは提供中、Linuxはベータ、iPhoneはTestFlight、Androidは招待制で、どちらもベータです。",
          "ソース非公開：リポジトリは見つからず、利用規約にもライセンス名はありません。",
          "確認した最新バージョン：0.92.7（2026年12月18日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Turnstoneを入手する",
        "content": [
          "**Turnstoneは提供元のサイトからダウンロードします。ファクトページでは、MacとWindowsのアプリが提供中、Linuxとスマホアプリがベータとされています。**ソースコードのリポジトリやアプリストアの掲載は見つかりませんでした。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "項目": "ファクトページ",
            "リンク": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "項目": "ユーザーガイド",
            "リンク": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "項目": "料金",
            "リンク": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "旧アドレスの[myturnstone.ai](https://myturnstone.ai)はturnstone.botに転送されます。提供元によると、このアプリはオープンソースのTurnstone Labsや、航空宇宙企業のTurnstone.AIとは無関係です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Turnstone"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Turnstone": "0.92.7"
          },
          {
            "項目": "公開日",
            "Turnstone": "2026年12月18日"
          },
          {
            "項目": "ライセンス",
            "Turnstone": "プロプライエタリ（ソース非公開）"
          },
          {
            "項目": "対応環境",
            "Turnstone": "Mac・Windows・Linux（ベータ）、iPhone・Android（ベータ）"
          },
          {
            "項目": "料金",
            "Turnstone": "自分のAIがあれば無料、クレジットとクラウドは任意"
          },
          {
            "項目": "ローカルモデル",
            "Turnstone": "Ollama、OpenAI互換のエンドポイント"
          },
          {
            "項目": "提供元",
            "Turnstone": "Crow Inc.（サンフランシスコ、提供元による）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "Turnstoneでできること",
        "content": [
          "**Turnstoneは名前付きのエージェントを複数動かし、それぞれが自分の役割・モデル・メモリを持ちます。**ファクトページによると、エージェントはGmail、Outlook、Slack、Notionなど60以上の内蔵アプリ、専用ブラウザ、追加したコネクタをまたいで働きます。",
          "**ルーティンでエージェントをスケジュール実行でき、Brainと呼ぶ共有メモリが、人・プロジェクト・決定事項について学んだ内容を保持します。**提供元によると、Brainは通常のファイルとしてPC上に保存され、開いて修正できます。",
          "別のAIからTurnstoneのMCPサーバーに接続し、エージェントを作って仕事を送ることもできます。エージェントは自分のUbuntuサーバーやTurnstone Cloudでも動かせるため、PCの電源を切っても作業が続きます。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Turnstoneでローカルモデルを使う経路は、OllamaとOpenAI互換のエンドポイントです。ほかの対応プロバイダーはクラウドのアカウントかAPIキーです。**ファクトページは、Ollamaを「自分のPC上のローカルモデルで、オフラインでも動く」ものとして説明しています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "クラウドのアカウント",
            "プロジェクトの説明": "自分のプランやキーでChatGPT・Claude・Geminiなど",
            "制約": "利用はプランの上限に計上"
          },
          {
            "項目": "Ollama",
            "プロジェクトの説明": "自分のPC上のローカルモデル、オフラインでも可",
            "制約": "設定ガイドは未確認"
          },
          {
            "項目": "その他のエンドポイント",
            "プロジェクトの説明": "OpenAI互換（LM Studioなど）、ローカルCLIエージェント",
            "制約": "PromptQuorumは未検証"
          },
          {
            "項目": "クレジット",
            "プロジェクトの説明": "任意の前払い利用、10ドルからのチャージと手数料",
            "制約": "Turnstone管理のモデルのみ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**提供元によると、Turnstoneはメモリをローカルに作り、そこに保管します。一方、モデルのプロバイダーに送った作業内容はPCの外に出ます。**PromptQuorumはプライバシーポリシーを2026年12月22日に読み、ネットワーク通信は検査していません。"
        ],
        "items": [
          "ホームページには「Turnstone builds its memory locally and keeps it there. We do not hold a copy.」とあります。",
          "プライバシーポリシーによると、モデルへの直接接続では、作業の文脈がお使いの端末からそのプロバイダーへ直接送られます。",
          "Turnstoneが提供するAIやクラウド機能は、提供元のバックエンドを経由します。クラウドのエージェントとルーティンはホスト型の基盤で動き、限定アクセスのベータです。",
          "ポリシーによると、本番データベースは米国にあります。準拠法は記載されていません。",
          "エージェントは自分のアカウントからメールやSlackメッセージを作成・送信できます。ガイドには、エージェントがいつ動作できるかを説明する権限のページがあります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstoneと他のツールの比較",
        "content": [
          "次のエージェント系アプリもディレクトリに載っています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Turnstone",
            "こんなときに": "自分のAIプランで動くデスクトップのエージェントアプリが欲しく、Ollamaも選びたいとき",
            "価格": "無料、クレジットとクラウドは任意"
          },
          {
            "ツール": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "こんなときに": "PC上にMarkdownの知識グラフを持つ、オープンソースのAI同僚が欲しいとき",
            "価格": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "こんなときに": "自己改善する個人用エージェントと永続メモリが欲しいとき",
            "価格": "無料"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "こんなときに": "エージェントのワークフロー向けオーケストレーション基盤が欲しいとき",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Turnstoneは無料ですか？",
            "a": "ファクトページによると、自分のAIサブスクリプションまたはAPIキーがあればアプリは無料です。任意のクレジットは10ドルのチャージと手数料から、Turnstone Cloudは月49ドルから（Proは99ドル）です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "Turnstoneはローカルモデルを使えますか？",
            "a": "ファクトページには、オフラインでも動くローカルモデルとしてOllamaが、またLM StudioなどOpenAI互換のエンドポイントが挙げられています。PromptQuorumは設定ガイドを読んでおらず、動作も試していません。"
          },
          {
            "q": "Turnstoneはオープンソースですか？",
            "a": "リポジトリは見つからず、利用規約にもライセンス名はありません。規約には、別個のオープンソース部品はそれぞれのライセンスを保つとあります。"
          },
          {
            "q": "Turnstoneはどのプラットフォームで動きますか？",
            "a": "ファクトページでは、MacとWindowsが提供中、Linux（Ubuntu 24.04以降）がベータ、iPhoneアプリがTestFlightのベータ、Androidアプリが招待制のベータとされています。Webアプリは近日公開と記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Turnstoneは、ターミナルを使わずに、すでに契約しているAIプランで常駐型のAIエージェントをアプリ横断で使いたい人に向きます。ローカルモデルはOllamaで選べます。",
          "留意点：ソースは非公開、多くのモデル経路は作業内容をクラウドのプロバイダーに送ります。バージョンは1.0未満で、PromptQuorumはどの機能も試していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — 対応環境、モデル、料金、提供元。",
          "[Changelog](https://turnstone.bot/changelog) — バージョン0.92.7と公開日。",
          "[プライバシーポリシー](https://turnstone.bot/privacy) — データの扱いと保存場所。",
          "[利用規約](https://turnstone.bot/terms) — 利用許諾とオープンソース部品。",
          "[ホームページ](https://turnstone.bot) — メモリに関する記載とプロバイダー一覧。",
          "[ユーザーガイド](https://docs.myturnstone.ai) — エージェント、Brain、権限。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャット・アシスタント系アプリを並べて比較。",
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
    "heroImage": "/images/turnstone-review-hero-zh.webp",
    "title": "Turnstone 评测：用自有 AI 订阅驱动的桌面 AI 智能体，本地选项为 Ollama",
    "seoTitle": "Turnstone 评测：自有订阅或 Ollama 的 AI 智能体",
    "intro": "Turnstone 是 Crow Inc. 推出的桌面应用，用你已有的 AI 订阅、API 密钥或 Ollama 模型运行一组常驻 AI 智能体。它可免费使用，闭源，版本仍低于 1.0。本评测涵盖模型、记忆、价格和隐私限制。",
    "metaDescription": "Turnstone 是免费的桌面应用，用你自己的 AI 订阅、API 密钥或 Ollama 模型运行常驻 AI 智能体。已核对平台、价格和隐私限制。",
    "twitterDescription": "Turnstone 评测：用自有 AI 订阅或 Ollama 的桌面 AI 智能体，记忆保存在本地文件。已核对来源，未实际测试。",
    "audience": "想用已付费订阅让 AI 智能体跨应用工作、关心记忆存放位置、并想了解 Ollama 选项覆盖范围的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "turnstone 评测",
      "turnstone ai 智能体",
      "turnstone ollama",
      "grok bot 替代",
      "turnstone 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone 是一款免费的桌面应用，用你自带的模型运行常驻 AI 智能体：ChatGPT、Claude 或 Gemini 订阅、API 密钥，或你电脑上的 Ollama 模型。**该应用闭源。本评测基于厂商自己的页面和更新日志，没有实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Turnstone 会在我自己的电脑上运行 AI 模型吗？",
        "answer": "只有当你选择 Ollama 或其他本地端点时才会。默认情况下，智能体使用你自己的 ChatGPT、Claude 或 Gemini 订阅或 API 密钥，所以工作上下文会发送给该服务商。据厂商称，记忆本身保存在本地。",
        "bullets": [
          "有自己的 AI 订阅或 API 密钥即可免费使用；积分和云端另行收费。",
          "Mac 和 Windows 应用已提供，Linux 为测试版；iPhone 和 Android 也是测试版。",
          "已查阅的最新版本：0.92.7，2026 年 12 月 18 日发布。"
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
        "label": "获取 Turnstone",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone 是一款免费的桌面应用，用你已在使用的 AI 订阅、API 密钥或 Ollama 模型运行一组常驻 AI 智能体。"
          },
          {
            "type": "plain-terms",
            "text": "你创建各有分工的智能体，为每个选择模型，让它们在 Gmail、Slack 等应用中工作。名为 Brain 的共享记忆以普通文件形式保存在你的电脑上。"
          }
        ],
        "items": [
          "费用：有自己的 AI 订阅或 API 密钥即可免费；积分（10 美元起充值，另加手续费）和云端（每月 49 美元起）均为可选。",
          "模型：通过你的账号使用 ChatGPT、Claude、Gemini 等；据厂商称，本地模型可用 Ollama 和 LM Studio 等兼容 OpenAI 的端点。",
          "平台：Mac 和 Windows 已提供，Linux 为测试版，iPhone 通过 TestFlight、Android 需邀请，均为测试版。",
          "闭源：未找到代码仓库，服务条款也没有写明许可证。",
          "已查阅的最新版本：0.92.7，2026 年 12 月 18 日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Turnstone",
        "content": [
          "**请从厂商网站下载 Turnstone；事实页面把 Mac 和 Windows 应用列为已提供，把 Linux 和手机应用列为测试版。**未找到源代码仓库或应用商店页面。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "项目": "下载",
            "链接": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "项目": "事实页面",
            "链接": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "项目": "更新日志",
            "链接": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "项目": "用户指南",
            "链接": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "项目": "价格",
            "链接": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "旧地址 [myturnstone.ai](https://myturnstone.ai) 会跳转到 turnstone.bot。厂商称该应用与开源项目 Turnstone Labs 以及航空航天公司 Turnstone.AI 无关。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Turnstone"
        ],
        "rows": [
          {
            "项目": "版本",
            "Turnstone": "0.92.7"
          },
          {
            "项目": "发布日期",
            "Turnstone": "2026 年 12 月 18 日"
          },
          {
            "项目": "许可",
            "Turnstone": "专有（闭源）"
          },
          {
            "项目": "平台",
            "Turnstone": "Mac、Windows、Linux（测试版）；iPhone 和 Android（测试版）"
          },
          {
            "项目": "价格",
            "Turnstone": "有自己的 AI 即可免费；积分和云端可选"
          },
          {
            "项目": "本地模型",
            "Turnstone": "Ollama；兼容 OpenAI 的端点"
          },
          {
            "项目": "开发方",
            "Turnstone": "Crow Inc.，旧金山（据厂商称）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "Turnstone 能做什么",
        "content": [
          "**Turnstone 运行多个有名字的智能体，每个都有自己的任务、模型和记忆。**据事实页面，智能体可在 60 多个内置应用（如 Gmail、Outlook、Slack、Notion）、自带浏览器以及你添加的连接器之间工作。",
          "**例行任务让智能体按计划工作，名为 Brain 的共享记忆保存它们了解到的人员、项目和决定。**据厂商称，Brain 以普通文件形式保存在你的电脑上，你可以打开和修改。",
          "其他 AI 可以连接 Turnstone 的 MCP 服务器来创建智能体并给它们派活。智能体也可以运行在你自己的 Ubuntu 服务器或 Turnstone Cloud 上，这样电脑关机后它们仍在工作。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**Turnstone 的本地模型途径是 Ollama 和兼容 OpenAI 的端点；列出的其他服务商都是云端账号或 API 密钥。**事实页面把 Ollama 描述为你电脑上的本地模型，离线也能工作。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "云端账号",
            "项目方说明": "通过你的订阅或密钥使用 ChatGPT、Claude、Gemini 等",
            "限制": "用量计入你的订阅"
          },
          {
            "项目": "Ollama",
            "项目方说明": "你电脑上的本地模型，离线也可用",
            "限制": "未读到设置指南"
          },
          {
            "项目": "其他端点",
            "项目方说明": "兼容 OpenAI（如 LM Studio）；本地命令行智能体",
            "限制": "PromptQuorum 未测试"
          },
          {
            "项目": "积分",
            "项目方说明": "可选的预付用量；10 美元起充值加手续费",
            "限制": "仅限 Turnstone 管理的模型"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**厂商称 Turnstone 在本地构建记忆并保存在本地，而发送给模型服务商的工作内容会离开你的电脑。**PromptQuorum 于 2026 年 12 月 22 日阅读了隐私政策，没有检查网络流量。"
        ],
        "items": [
          "首页写道：“Turnstone builds its memory locally and keeps it there. We do not hold a copy.”",
          "据隐私政策，直接连接模型时，工作上下文会从你的设备直接发送给该服务商。",
          "Turnstone 提供的 AI 和云功能会让内容经过厂商后端；云端智能体和云端例行任务运行在托管基础设施上，处于限量访问测试阶段。",
          "政策称生产数据库位于美国，未写明适用法律。",
          "智能体可以用你自己的账号撰写并发送邮件和 Slack 消息；指南中有一页权限说明，解释智能体何时可以行动。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone 与其他工具对比",
        "content": [
          "下面这些智能体应用同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Turnstone",
            "适合选它的情况": "想要用自有 AI 订阅驱动智能体的桌面应用，并以 Ollama 作为选项",
            "价格": "免费；积分和云端可选"
          },
          {
            "工具": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "适合选它的情况": "想要在电脑上保存 Markdown 知识图谱的开源 AI 同事",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合选它的情况": "想要自我改进、带持久记忆的个人智能体",
            "价格": "免费"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "适合选它的情况": "想要用于智能体工作流的编排框架",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Turnstone 免费吗？",
            "a": "据事实页面，有自己的 AI 订阅或 API 密钥即可免费使用该应用。可选积分从 10 美元充值另加手续费起，Turnstone Cloud 每月 49 美元起，Pro 档为 99 美元。"
          },
          {
            "q": "Turnstone 能使用本地模型吗？",
            "a": "事实页面把 Ollama 列为离线也能工作的本地模型，另有 LM Studio 等兼容 OpenAI 的端点。PromptQuorum 没有读到设置指南，也没有测试。"
          },
          {
            "q": "Turnstone 是开源的吗？",
            "a": "未找到代码仓库，服务条款也没有写明许可证。条款说明，独立的开源组件保留各自的许可证。"
          },
          {
            "q": "Turnstone 支持哪些平台？",
            "a": "事实页面把 Mac 和 Windows 列为已提供，Linux（Ubuntu 24.04 或更高）为测试版，iPhone 应用为 TestFlight 测试版，Android 应用为仅限邀请的测试版。网页版标注为即将推出。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Turnstone 适合想在不用终端的情况下，借助已付费的 AI 订阅让常驻 AI 智能体跨应用工作，并以 Ollama 作为本地模型选项的用户。",
          "需要保留的几点：应用闭源，多数模型途径会把工作内容发送给云端服务商，版本低于 1.0，PromptQuorum 没有测试任何功能。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — 平台、模型、价格和开发方。",
          "[Changelog](https://turnstone.bot/changelog) — 版本 0.92.7 和发布日期。",
          "[隐私政策](https://turnstone.bot/privacy) — 数据处理与存储。",
          "[服务条款](https://turnstone.bot/terms) — 使用许可与开源组件。",
          "[首页](https://turnstone.bot) — 关于记忆的说明和服务商列表。",
          "[用户指南](https://docs.myturnstone.ai) — 智能体、Brain 和权限。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天与助手类应用并排比较。",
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
    "heroImage": "/images/turnstone-review-hero-pt.webp",
    "title": "Análise do Turnstone: agentes de IA no desktop com seu próprio plano de IA e Ollama como opção local",
    "seoTitle": "Análise do Turnstone: agentes de IA com seu plano ou Ollama",
    "intro": "O Turnstone é um app de desktop da Crow Inc. que roda uma equipe de agentes de IA persistentes com o plano de IA, a chave de API ou os modelos do Ollama que você já tem. É gratuito, de código fechado e ainda está abaixo da versão 1.0. Esta análise cobre modelos, memória, preços e limites de privacidade.",
    "metaDescription": "O Turnstone é um app de desktop gratuito para agentes de IA persistentes com seu próprio plano de IA, chave de API ou modelos do Ollama. Plataformas, preços e privacidade conferidos.",
    "twitterDescription": "Análise do Turnstone: agentes de IA no desktop com seu plano de IA ou Ollama e memória em arquivos locais. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que querem agentes de IA que trabalhem entre seus apps com um plano que já pagam, que se importam com onde a memória fica guardada e que querem saber o que a opção do Ollama cobre.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "análise turnstone",
      "turnstone agentes de ia",
      "turnstone ollama",
      "alternativa ao grok bot",
      "preços do turnstone"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Turnstone é um app de desktop gratuito que roda agentes de IA persistentes com os modelos que você traz: um plano do ChatGPT, Claude ou Gemini, uma chave de API ou modelos do Ollama no seu próprio computador.** O app é de código fechado. Esta análise se baseia nas páginas e no registro de mudanças do fornecedor, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Turnstone roda modelos de IA no meu próprio computador?",
        "answer": "Só se você escolher o Ollama ou outro endpoint local. Por padrão, os agentes usam seu próprio plano do ChatGPT, Claude ou Gemini ou uma chave de API, então o contexto de trabalho vai para esse provedor. Segundo o fornecedor, a memória em si fica guardada localmente.",
        "bullets": [
          "Grátis com seu próprio plano de IA ou chave de API; créditos e nuvem custam à parte.",
          "Apps para Mac e Windows disponíveis, Linux em beta; iPhone e Android em beta.",
          "Última versão lida: 0.92.7, publicada em 18 de dezembro de 2026."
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
        "label": "Obter o Turnstone",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-turnstone"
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
            "text": "O Turnstone é um app de desktop gratuito que roda uma equipe de agentes de IA persistentes com o plano de IA, a chave de API ou os modelos do Ollama que você já usa."
          },
          {
            "type": "plain-terms",
            "text": "Você cria agentes com tarefas próprias, escolhe o modelo de cada um e deixa que trabalhem em apps como Gmail e Slack. Uma memória compartilhada chamada Brain fica guardada como arquivos simples no seu computador."
          }
        ],
        "items": [
          "Custo: grátis com sua própria assinatura de IA ou chave de API; créditos (recargas a partir de US$ 10 mais uma taxa) e nuvem (a partir de US$ 49 por mês) são opcionais.",
          "Modelos: ChatGPT, Claude, Gemini e outros pela sua conta; para modelos locais, Ollama e endpoints compatíveis com a OpenAI, como o LM Studio, segundo o fornecedor.",
          "Plataformas: Mac e Windows disponíveis, Linux em beta, iPhone pelo TestFlight e Android por convite, ambos em beta.",
          "Código fechado: nenhum repositório foi encontrado e os termos não citam licença.",
          "Última versão lida: 0.92.7, publicada em 18 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Turnstone",
        "content": [
          "**Baixe o Turnstone no site do fornecedor; a página de fatos lista os apps de Mac e Windows como disponíveis e o Linux e os apps de celular como beta.** Não foi encontrado repositório de código nem página em loja de apps."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "Item": "Download",
            "Link": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "Item": "Página de fatos",
            "Link": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "Item": "Registro de mudanças",
            "Link": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "Item": "Guia do usuário",
            "Link": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "Item": "Preços",
            "Link": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "O endereço antigo [myturnstone.ai](https://myturnstone.ai) redireciona para turnstone.bot. Segundo o fornecedor, o app não tem relação com o projeto de código aberto Turnstone Labs nem com a empresa aeroespacial Turnstone.AI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Turnstone"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Turnstone": "0.92.7"
          },
          {
            "Atributo": "Publicada em",
            "Turnstone": "18 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Turnstone": "Proprietária (código fechado)"
          },
          {
            "Atributo": "Plataforma",
            "Turnstone": "Mac, Windows, Linux (beta); iPhone e Android (beta)"
          },
          {
            "Atributo": "Preço",
            "Turnstone": "Grátis com sua própria IA; créditos e nuvem opcionais"
          },
          {
            "Atributo": "Modelos locais",
            "Turnstone": "Ollama; endpoints compatíveis com a OpenAI"
          },
          {
            "Atributo": "Criador",
            "Turnstone": "Crow Inc., San Francisco (segundo o fornecedor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "O que o Turnstone faz",
        "content": [
          "**O Turnstone roda vários agentes com nome, cada um com tarefa, modelo e memória próprios.** Segundo a página de fatos, os agentes trabalham em mais de 60 apps integrados, como Gmail, Outlook, Slack e Notion, no próprio navegador e por conectores que você adiciona.",
          "**Rotinas fazem os agentes trabalharem em horários definidos, e uma memória compartilhada chamada Brain guarda o que eles aprendem sobre suas pessoas, projetos e decisões.** Segundo o fornecedor, o Brain fica como arquivos simples no seu computador, que você pode abrir e corrigir.",
          "Outra IA pode se conectar ao servidor MCP do Turnstone para criar agentes e enviar trabalho a eles. Os agentes também podem rodar no seu próprio servidor Ubuntu ou no Turnstone Cloud e continuam trabalhando com o computador desligado."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**Os caminhos de modelos locais do Turnstone são o Ollama e endpoints compatíveis com a OpenAI; os demais provedores listados são contas na nuvem ou chaves de API.** A página de fatos descreve o Ollama como modelos locais no seu computador que também funcionam offline."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Contas na nuvem",
            "Segundo o projeto": "ChatGPT, Claude, Gemini e mais pelo seu plano ou chave",
            "Limite": "O uso conta no seu plano"
          },
          {
            "Item": "Ollama",
            "Segundo o projeto": "Modelos locais no seu computador, também offline",
            "Limite": "Guia de configuração não lido"
          },
          {
            "Item": "Outros endpoints",
            "Segundo o projeto": "Compatíveis com a OpenAI, como LM Studio; agentes CLI locais",
            "Limite": "Não testado pela PromptQuorum"
          },
          {
            "Item": "Créditos",
            "Segundo o projeto": "Uso pré-pago opcional; recargas a partir de US$ 10 mais taxa",
            "Limite": "Só para modelos gerenciados pelo Turnstone"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O fornecedor diz que o Turnstone constrói a memória localmente e a mantém lá, enquanto o trabalho enviado a um provedor de modelos sai do computador.** A PromptQuorum leu a política de privacidade em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A página inicial diz: “Turnstone builds its memory locally and keeps it there. We do not hold a copy.”",
          "Segundo a política de privacidade, as conexões diretas com modelos enviam o contexto de trabalho do seu dispositivo direto para esse provedor.",
          "Os recursos de IA e de nuvem fornecidos pelo Turnstone passam o conteúdo pelo backend do fornecedor; agentes e rotinas na nuvem rodam em infraestrutura hospedada e estão em beta de acesso limitado.",
          "A política diz que o banco de dados de produção fica nos Estados Unidos e não cita lei aplicável.",
          "Os agentes podem redigir e enviar e-mails e mensagens do Slack pelas suas próprias contas; o guia tem uma página de permissões sobre quando um agente pode agir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone x alternativas",
        "content": [
          "Estes apps de agentes também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Turnstone",
            "Escolha quando": "Você quer um app de desktop para agentes com seu próprio plano de IA e Ollama como opção",
            "Preço": "Grátis; créditos e nuvem opcionais"
          },
          {
            "Ferramenta": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Escolha quando": "Você quer um colega de IA de código aberto com grafo de conhecimento em Markdown no seu computador",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha quando": "Você quer um agente pessoal que se aprimora sozinho e tem memória persistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha quando": "Você quer um framework de orquestração para fluxos de agentes",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Turnstone é gratuito?",
            "a": "Segundo a página de fatos, o app é gratuito com sua própria assinatura de IA ou chave de API. Os créditos opcionais começam com uma recarga de US$ 10 mais uma taxa de processamento, e o Turnstone Cloud começa em US$ 49 por mês, com um nível Pro de US$ 99. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "O Turnstone pode usar modelos locais?",
            "a": "A página de fatos lista o Ollama como modelos locais que também funcionam offline, além de endpoints compatíveis com a OpenAI, como o LM Studio. A PromptQuorum não leu nenhum guia de configuração nem testou."
          },
          {
            "q": "O Turnstone é de código aberto?",
            "a": "Nenhum repositório foi encontrado e os termos não citam licença. Eles afirmam que componentes de código aberto separados mantêm suas próprias licenças."
          },
          {
            "q": "Em quais plataformas o Turnstone funciona?",
            "a": "A página de fatos lista Mac e Windows como disponíveis, Linux (Ubuntu 24.04 ou posterior) como beta, o app de iPhone como beta no TestFlight e o de Android como beta só por convite. Um app web aparece como em breve."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Turnstone serve a quem quer agentes de IA persistentes entre seus apps sem terminal, com um plano de IA que já paga e o Ollama como opção para modelos locais.",
          "As ressalvas: o app é de código fechado, a maioria dos caminhos de modelos envia trabalho a um provedor na nuvem, a versão está abaixo de 1.0 e a PromptQuorum não testou nenhuma função."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — plataformas, modelos, preços e criador.",
          "[Changelog](https://turnstone.bot/changelog) — versão 0.92.7 e datas de publicação.",
          "[Política de privacidade](https://turnstone.bot/privacy) — tratamento e armazenamento de dados.",
          "[Termos](https://turnstone.bot/terms) — permissão de uso e componentes de código aberto.",
          "[Página inicial](https://turnstone.bot) — declaração sobre a memória e lista de provedores.",
          "[Guia do usuário](https://docs.myturnstone.ai) — agentes, Brain e permissões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Assistentes de chat com IA local, comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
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
    "heroImage": "/images/turnstone-review-hero-ar.webp",
    "title": "مراجعة Turnstone: وكلاء ذكاء اصطناعي لسطح المكتب بخطتك الخاصة، مع Ollama كخيار محلي",
    "seoTitle": "مراجعة Turnstone: وكلاء ذكاء اصطناعي بخطتك أو Ollama",
    "intro": "Turnstone تطبيق لسطح المكتب من Crow Inc. يشغّل فريقًا من وكلاء الذكاء الاصطناعي الدائمين بخطة الذكاء الاصطناعي أو مفتاح API أو نماذج Ollama التي تملكها. استخدامه مجاني، وهو مغلق المصدر، ولا يزال إصداره دون 1.0. تغطي المراجعة النماذج والذاكرة والأسعار وحدود الخصوصية.",
    "metaDescription": "Turnstone تطبيق سطح مكتب مجاني لوكلاء الذكاء الاصطناعي الدائمين بخطتك الخاصة أو مفتاح API أو نماذج Ollama. راجعنا المنصات والأسعار وحدود الخصوصية.",
    "twitterDescription": "مراجعة Turnstone: وكلاء ذكاء اصطناعي لسطح المكتب بخطتك أو Ollama وذاكرة في ملفات محلية. المصادر مراجَعة دون اختبار عملي.",
    "audience": "من يريد وكلاء ذكاء اصطناعي يعملون عبر تطبيقاته بخطة يدفع ثمنها أصلًا، ويهتم بمكان حفظ الذاكرة، ويريد معرفة ما يغطيه خيار Ollama.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "مراجعة turnstone",
      "turnstone وكلاء الذكاء الاصطناعي",
      "turnstone ollama",
      "بديل grok bot",
      "أسعار turnstone"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone تطبيق مجاني لسطح المكتب يشغّل وكلاء ذكاء اصطناعي دائمين بنماذج تجلبها بنفسك: خطة ChatGPT أو Claude أو Gemini، أو مفتاح API، أو نماذج Ollama على حاسوبك.** التطبيق مغلق المصدر. تستند هذه المراجعة إلى صفحات المطوّر وسجل التغييرات، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Turnstone نماذج الذكاء الاصطناعي على حاسوبي؟",
        "answer": "فقط إذا اخترت Ollama أو نقطة وصول محلية أخرى. افتراضيًا يستخدم الوكلاء خطتك الخاصة في ChatGPT أو Claude أو Gemini أو مفتاح API، فيذهب سياق العمل إلى ذلك المزوّد. ويقول المطوّر إن الذاكرة نفسها تُحفظ محليًا.",
        "bullets": [
          "مجاني مع خطة الذكاء الاصطناعي أو مفتاح API الخاص بك؛ الرصيد والسحابة بتكلفة إضافية.",
          "تطبيقا Mac وWindows متاحان، وLinux تجريبي؛ وiPhone وAndroid تجريبيان.",
          "آخر إصدار اطلعنا عليه: 0.92.7، نُشر في 18 ديسمبر 2026."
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
        "label": "الحصول على Turnstone",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone تطبيق مجاني لسطح المكتب يشغّل فريقًا من وكلاء الذكاء الاصطناعي الدائمين بخطة الذكاء الاصطناعي أو مفتاح API أو نماذج Ollama التي تستخدمها أصلًا."
          },
          {
            "type": "plain-terms",
            "text": "تنشئ وكلاء لكل منهم مهمته، وتختار النموذج لكل واحد، وتتركهم يعملون في تطبيقات مثل Gmail وSlack. وتُحفظ ذاكرة مشتركة تسمى Brain كملفات عادية على حاسوبك."
          }
        ],
        "items": [
          "التكلفة: مجاني مع اشتراكك في الذكاء الاصطناعي أو مفتاح API؛ الرصيد (شحن من 10 دولارات مع رسوم معالجة) والسحابة (من 49 دولارًا شهريًا) اختياريان.",
          "النماذج: ChatGPT وClaude وGemini وغيرها عبر حسابك؛ وللنماذج المحلية Ollama ونقاط وصول متوافقة مع OpenAI مثل LM Studio، بحسب المطوّر.",
          "المنصات: Mac وWindows متاحان، وLinux تجريبي، وiPhone عبر TestFlight وAndroid بدعوة، وكلاهما تجريبي.",
          "مغلق المصدر: لم نجد مستودع شيفرة ولا تذكر الشروط ترخيصًا.",
          "آخر إصدار اطلعنا عليه: 0.92.7، نُشر في 18 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Turnstone",
        "content": [
          "**نزّل Turnstone من موقع المطوّر؛ تُدرج صفحة الحقائق تطبيقي Mac وWindows كمتاحين، وLinux وتطبيقات الهاتف كنسخ تجريبية.** لم نجد مستودع شيفرة مصدرية ولا صفحة في متجر تطبيقات."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "البند": "صفحة الحقائق",
            "الرابط": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "البند": "سجل التغييرات",
            "الرابط": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "البند": "دليل المستخدم",
            "الرابط": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "العنوان القديم [myturnstone.ai](https://myturnstone.ai) يعيد التوجيه إلى turnstone.bot. ويقول المطوّر إن التطبيق لا علاقة له بالمشروع المفتوح المصدر Turnstone Labs ولا بشركة الطيران والفضاء Turnstone.AI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Turnstone"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Turnstone": "0.92.7"
          },
          {
            "البند": "تاريخ النشر",
            "Turnstone": "18 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Turnstone": "مملوك (مغلق المصدر)"
          },
          {
            "البند": "المنصات",
            "Turnstone": "Mac وWindows وLinux (تجريبي)؛ iPhone وAndroid (تجريبي)"
          },
          {
            "البند": "السعر",
            "Turnstone": "مجاني مع ذكائك الاصطناعي؛ الرصيد والسحابة اختياريان"
          },
          {
            "البند": "النماذج المحلية",
            "Turnstone": "Ollama؛ نقاط وصول متوافقة مع OpenAI"
          },
          {
            "البند": "الجهة المطوِّرة",
            "Turnstone": "Crow Inc.، سان فرانسيسكو (بحسب المطوّر)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "ما الذي يفعله Turnstone",
        "content": [
          "**يشغّل Turnstone عدة وكلاء بأسماء، لكل منهم مهمته ونموذجه وذاكرته.** وتذكر صفحة الحقائق أن الوكلاء يعملون عبر أكثر من 60 تطبيقًا مدمجًا مثل Gmail وOutlook وSlack وNotion، وعبر متصفحهم الخاص، وعبر موصلات تضيفها.",
          "**تتيح الروتينات للوكلاء العمل وفق جدول، وتحتفظ ذاكرة مشتركة تسمى Brain بما يتعلمونه عن أشخاصك ومشاريعك وقراراتك.** وبحسب المطوّر يُخزَّن Brain كملفات عادية على حاسوبك يمكنك فتحها وتصحيحها.",
          "يمكن لذكاء اصطناعي آخر الاتصال بخادم MCP الخاص بـ Turnstone لإنشاء وكلاء وإرسال العمل إليهم. ويمكن للوكلاء أيضًا العمل على خادم Ubuntu خاص بك أو على Turnstone Cloud، فيواصلون العمل والحاسوب مغلق."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**مسارات النماذج المحلية في Turnstone هي Ollama ونقاط الوصول المتوافقة مع OpenAI؛ أما بقية المزوّدين المدرجين فهم حسابات سحابية أو مفاتيح API.** تصف صفحة الحقائق Ollama بأنه نماذج محلية على حاسوبك تعمل أيضًا دون اتصال."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "حسابات سحابية",
            "ما يذكره المشروع": "ChatGPT وClaude وGemini وغيرها عبر خطتك أو مفتاحك",
            "الحد": "يُحتسب الاستخدام على خطتك"
          },
          {
            "البند": "Ollama",
            "ما يذكره المشروع": "نماذج محلية على حاسوبك، وتعمل دون اتصال",
            "الحد": "لم نقرأ دليل إعداد"
          },
          {
            "البند": "نقاط وصول أخرى",
            "ما يذكره المشروع": "متوافقة مع OpenAI مثل LM Studio؛ وكلاء CLI محليون",
            "الحد": "لم تختبرها PromptQuorum"
          },
          {
            "البند": "الرصيد",
            "ما يذكره المشروع": "استخدام مسبق الدفع اختياري؛ شحن من 10 دولارات مع رسوم",
            "الحد": "للنماذج التي يديرها Turnstone فقط"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يقول المطوّر إن Turnstone يبني ذاكرته محليًا ويبقيها هناك، بينما يغادر العملُ المرسَل إلى مزوّد النماذج الحاسوبَ.** قرأت PromptQuorum سياسة الخصوصية في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول الصفحة الرئيسية: \"Turnstone builds its memory locally and keeps it there. We do not hold a copy.\"",
          "بحسب سياسة الخصوصية، ترسل اتصالات النماذج المباشرة سياق العمل من جهازك مباشرة إلى ذلك المزوّد.",
          "تمرّر ميزات الذكاء الاصطناعي والسحابة التي يوفرها Turnstone المحتوى عبر خادم المطوّر؛ ويعمل الوكلاء والروتينات السحابية على بنية مستضافة وهي في نسخة تجريبية محدودة الوصول.",
          "تذكر السياسة أن قاعدة بيانات الإنتاج في الولايات المتحدة ولا تحدد قانونًا واجب التطبيق.",
          "يستطيع الوكلاء كتابة رسائل البريد ورسائل Slack وإرسالها من حساباتك؛ وفي الدليل صفحة للصلاحيات توضح متى يجوز للوكيل التصرف."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone مقابل البدائل",
        "content": [
          "هذه التطبيقات الخاصة بالوكلاء موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Turnstone",
            "اختَرها عندما": "تريد تطبيق سطح مكتب للوكلاء بخطتك الخاصة مع Ollama كخيار",
            "السعر": "مجاني؛ الرصيد والسحابة اختياريان"
          },
          {
            "الأداة": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "اختَرها عندما": "تريد زميلًا ذكيًا مفتوح المصدر برسم معرفي بصيغة Markdown على حاسوبك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اختَرها عندما": "تريد وكيلًا شخصيًا يحسّن نفسه وله ذاكرة دائمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "اختَرها عندما": "تريد إطار تنسيق لسير عمل الوكلاء",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Turnstone مجاني؟",
            "a": "بحسب صفحة الحقائق، التطبيق مجاني مع اشتراكك في الذكاء الاصطناعي أو مفتاح API. يبدأ الرصيد الاختياري بشحن 10 دولارات مع رسوم معالجة، وتبدأ Turnstone Cloud من 49 دولارًا شهريًا، ومستوى Pro بـ 99 دولارًا."
          },
          {
            "q": "هل يستطيع Turnstone استخدام نماذج محلية؟",
            "a": "تُدرج صفحة الحقائق Ollama كنماذج محلية تعمل أيضًا دون اتصال، إضافة إلى نقاط وصول متوافقة مع OpenAI مثل LM Studio. لم تقرأ PromptQuorum دليل إعداد ولم تختبر ذلك."
          },
          {
            "q": "هل Turnstone مفتوح المصدر؟",
            "a": "لم نجد مستودع شيفرة ولا تذكر الشروط ترخيصًا. وتنص على أن المكوّنات المفتوحة المصدر المنفصلة تحتفظ بتراخيصها."
          },
          {
            "q": "على أي منصات يعمل Turnstone؟",
            "a": "تُدرج صفحة الحقائق Mac وWindows كمتاحين، وLinux (Ubuntu 24.04 أو أحدث) كنسخة تجريبية، وتطبيق iPhone كنسخة تجريبية عبر TestFlight، وتطبيق Android كنسخة تجريبية بدعوة فقط. وتطبيق الويب مدرج بوصفه قادمًا قريبًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Turnstone من يريد وكلاء ذكاء اصطناعي دائمين عبر تطبيقاته دون طرفية، بخطة ذكاء اصطناعي يدفع ثمنها أصلًا، مع Ollama كخيار للنماذج المحلية.",
          "التحفظات: التطبيق مغلق المصدر، ومعظم مسارات النماذج ترسل العمل إلى مزوّد سحابي، والإصدار دون 1.0، ولم تختبر PromptQuorum أي ميزة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — المنصات والنماذج والأسعار والجهة المطوِّرة.",
          "[Changelog](https://turnstone.bot/changelog) — الإصدار 0.92.7 وتواريخ النشر.",
          "[سياسة الخصوصية](https://turnstone.bot/privacy) — معالجة البيانات وتخزينها.",
          "[الشروط](https://turnstone.bot/terms) — إذن الاستخدام والمكوّنات المفتوحة المصدر.",
          "[الصفحة الرئيسية](https://turnstone.bot) — بيان الذاكرة وقائمة المزوّدين.",
          "[دليل المستخدم](https://docs.myturnstone.ai) — الوكلاء وBrain والصلاحيات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدي الدردشة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدين جنبًا إلى جنب.",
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
    "heroImage": "/images/turnstone-review-hero-ko.webp",
    "title": "Turnstone 리뷰: 내 AI 요금제로 돌리는 데스크톱 AI 에이전트, 로컬은 Ollama로",
    "seoTitle": "Turnstone 리뷰: 내 요금제 또는 Ollama로 AI 에이전트",
    "intro": "Turnstone은 Crow Inc.의 데스크톱 앱으로, 이미 가진 AI 요금제, API 키 또는 Ollama 모델로 상시 AI 에이전트 팀을 운영합니다. 무료로 쓸 수 있고, 소스는 비공개이며, 버전은 아직 1.0 미만입니다. 이 리뷰는 모델, 메모리, 가격, 개인정보 한계를 다룹니다.",
    "metaDescription": "Turnstone은 내 AI 요금제, API 키, Ollama 모델로 상시 AI 에이전트를 운영하는 무료 데스크톱 앱입니다. 플랫폼, 가격, 개인정보 한계를 확인했습니다.",
    "twitterDescription": "Turnstone 리뷰: 내 AI 요금제나 Ollama로 돌리는 데스크톱 AI 에이전트, 메모리는 로컬 파일. 출처 확인, 직접 테스트 안 함.",
    "audience": "이미 결제 중인 요금제로 앱 전반에서 일하는 AI 에이전트를 쓰고 싶고, 메모리 저장 위치가 중요하며, Ollama 옵션이 무엇을 다루는지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turnstone review",
    "targetKeywords": [
      "turnstone 리뷰",
      "turnstone ai 에이전트",
      "turnstone ollama",
      "grok bot 대안",
      "turnstone 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Turnstone은 직접 가져온 모델로 상시 AI 에이전트를 운영하는 무료 데스크톱 앱입니다. ChatGPT, Claude, Gemini 요금제나 API 키, 또는 내 컴퓨터의 Ollama 모델을 쓸 수 있습니다.** 앱은 소스가 비공개입니다. 이 리뷰는 제공사의 공식 페이지와 변경 기록에 근거하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Turnstone은 AI 모델을 내 컴퓨터에서 실행하나요?",
        "answer": "Ollama나 다른 로컬 엔드포인트를 선택했을 때만 그렇습니다. 기본적으로 에이전트는 내 ChatGPT, Claude, Gemini 요금제나 API 키를 쓰므로 작업 맥락이 해당 제공자에게 전달됩니다. 제공사에 따르면 메모리 자체는 로컬에 저장됩니다.",
        "bullets": [
          "내 AI 요금제나 API 키가 있으면 무료이며, 크레딧과 클라우드는 별도 요금입니다.",
          "Mac과 Windows 앱은 제공 중이고 Linux는 베타이며, iPhone과 Android도 베타입니다.",
          "확인한 최신 버전: 0.92.7, 2026년 12월 18일 공개."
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
        "label": "Turnstone 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-turnstone"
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
            "text": "Turnstone은 이미 쓰는 AI 요금제, API 키 또는 Ollama 모델로 상시 AI 에이전트 팀을 운영하는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "각자 역할이 있는 에이전트를 만들고 에이전트마다 모델을 골라 Gmail, Slack 같은 앱에서 일하게 합니다. Brain이라는 공유 메모리는 일반 파일로 내 컴퓨터에 저장됩니다."
          }
        ],
        "items": [
          "비용: 내 AI 구독이나 API 키가 있으면 무료이며, 크레딧(10달러부터 충전, 처리 수수료 별도)과 클라우드(월 49달러부터)는 선택 사항입니다.",
          "모델: 내 계정으로 ChatGPT, Claude, Gemini 등을 쓰며, 제공사에 따르면 로컬 모델은 Ollama와 LM Studio 같은 OpenAI 호환 엔드포인트로 씁니다.",
          "플랫폼: Mac과 Windows는 제공 중, Linux는 베타, iPhone은 TestFlight와 Android는 초대제로 모두 베타입니다.",
          "소스 비공개: 저장소를 찾지 못했고 약관에도 라이선스가 명시되어 있지 않습니다.",
          "확인한 최신 버전: 0.92.7, 2026년 12월 18일 공개."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Turnstone 받기",
        "content": [
          "**Turnstone은 제공사 웹사이트에서 내려받습니다. 사실 페이지는 Mac과 Windows 앱을 제공 중으로, Linux와 모바일 앱을 베타로 표시합니다.** 소스 저장소나 앱 스토어 등록은 찾지 못했습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[turnstone.bot](https://turnstone.bot)"
          },
          {
            "항목": "다운로드",
            "링크": "[Turnstone download](https://turnstone.bot/download)"
          },
          {
            "항목": "사실 페이지",
            "링크": "[Turnstone facts](https://turnstone.bot/facts)"
          },
          {
            "항목": "변경 기록",
            "링크": "[Turnstone changelog](https://turnstone.bot/changelog)"
          },
          {
            "항목": "사용자 가이드",
            "링크": "[docs.myturnstone.ai](https://docs.myturnstone.ai)"
          },
          {
            "항목": "가격",
            "링크": "[Turnstone plans](https://turnstone.bot/plan)"
          }
        ],
        "note": "예전 주소 [myturnstone.ai](https://myturnstone.ai)는 turnstone.bot으로 연결됩니다. 제공사는 이 앱이 오픈소스 프로젝트 Turnstone Labs나 항공우주 기업 Turnstone.AI와 무관하다고 밝힙니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Turnstone"
        ],
        "rows": [
          {
            "항목": "버전",
            "Turnstone": "0.92.7"
          },
          {
            "항목": "공개일",
            "Turnstone": "2026년 12월 18일"
          },
          {
            "항목": "라이선스",
            "Turnstone": "독점(소스 비공개)"
          },
          {
            "항목": "플랫폼",
            "Turnstone": "Mac, Windows, Linux(베타); iPhone, Android(베타)"
          },
          {
            "항목": "가격",
            "Turnstone": "내 AI가 있으면 무료, 크레딧·클라우드는 선택"
          },
          {
            "항목": "로컬 모델",
            "Turnstone": "Ollama; OpenAI 호환 엔드포인트"
          },
          {
            "항목": "개발사",
            "Turnstone": "Crow Inc., 샌프란시스코(제공사 기준)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-turnstone",
        "title": "Turnstone가 하는 일",
        "content": [
          "**Turnstone은 이름이 붙은 여러 에이전트를 운영하며, 각 에이전트에는 고유한 역할, 모델, 메모리가 있습니다.** 사실 페이지에 따르면 에이전트는 Gmail, Outlook, Slack, Notion 등 60개 이상의 내장 앱, 자체 브라우저, 추가한 커넥터를 넘나들며 일합니다.",
          "**루틴으로 에이전트를 일정에 맞춰 일하게 하고, Brain이라는 공유 메모리가 사람, 프로젝트, 결정에 대해 배운 내용을 보관합니다.** 제공사에 따르면 Brain은 일반 파일로 내 컴퓨터에 저장되며 직접 열어 고칠 수 있습니다.",
          "다른 AI가 Turnstone의 MCP 서버에 연결해 에이전트를 만들고 일을 보낼 수도 있습니다. 에이전트는 내 Ubuntu 서버나 Turnstone Cloud에서도 실행할 수 있어 컴퓨터가 꺼져 있어도 계속 일합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Turnstone에서 로컬 모델을 쓰는 경로는 Ollama와 OpenAI 호환 엔드포인트이며, 나머지 제공자는 클라우드 계정이나 API 키입니다.** 사실 페이지는 Ollama를 내 컴퓨터의 로컬 모델이며 오프라인에서도 동작한다고 설명합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "클라우드 계정",
            "프로젝트 설명": "내 요금제나 키로 ChatGPT, Claude, Gemini 등",
            "한계": "사용량은 내 요금제에 포함"
          },
          {
            "항목": "Ollama",
            "프로젝트 설명": "내 컴퓨터의 로컬 모델, 오프라인에서도 가능",
            "한계": "설정 가이드 미확인"
          },
          {
            "항목": "기타 엔드포인트",
            "프로젝트 설명": "OpenAI 호환(LM Studio 등), 로컬 CLI 에이전트",
            "한계": "PromptQuorum 미검증"
          },
          {
            "항목": "크레딧",
            "프로젝트 설명": "선택형 선불 사용량, 10달러부터 충전+수수료",
            "한계": "Turnstone 관리 모델 전용"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**제공사는 Turnstone이 메모리를 로컬에서 만들어 그곳에 보관한다고 밝히지만, 모델 제공자에게 보낸 작업 내용은 컴퓨터 밖으로 나갑니다.** PromptQuorum은 2026년 12월 22일에 개인정보 처리방침을 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "홈페이지에는 “Turnstone builds its memory locally and keeps it there. We do not hold a copy.”라고 적혀 있습니다.",
          "개인정보 처리방침에 따르면 모델에 직접 연결할 때는 작업 맥락이 내 기기에서 해당 제공자로 바로 전송됩니다.",
          "Turnstone이 제공하는 AI와 클라우드 기능은 제공사 백엔드를 거치며, 클라우드 에이전트와 클라우드 루틴은 호스팅 인프라에서 실행되고 제한적 접근의 베타입니다.",
          "방침에는 운영 데이터베이스가 미국에 있다고 되어 있으며 준거법은 명시되어 있지 않습니다.",
          "에이전트는 내 계정으로 이메일과 Slack 메시지를 작성하고 보낼 수 있으며, 가이드에는 에이전트가 언제 동작할 수 있는지 설명하는 권한 페이지가 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Turnstone와 대안 비교",
        "content": [
          "디렉터리에는 다음 에이전트 앱도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Turnstone",
            "이럴 때 선택": "내 AI 요금제로 돌리는 데스크톱 에이전트 앱이 필요하고 Ollama도 선택지로 두고 싶을 때",
            "가격": "무료, 크레딧·클라우드는 선택"
          },
          {
            "도구": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "이럴 때 선택": "내 컴퓨터에 Markdown 지식 그래프를 두는 오픈소스 AI 동료가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "스스로 개선하고 영속 메모리를 갖춘 개인 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "이럴 때 선택": "에이전트 워크플로용 오케스트레이션 프레임워크가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Turnstone은 무료인가요?",
            "a": "사실 페이지에 따르면 내 AI 구독이나 API 키가 있으면 앱은 무료입니다. 선택형 크레딧은 10달러 충전과 처리 수수료부터 시작하고, Turnstone Cloud는 월 49달러부터이며 Pro 등급은 99달러입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "Turnstone은 로컬 모델을 쓸 수 있나요?",
            "a": "사실 페이지는 오프라인에서도 동작하는 로컬 모델로 Ollama를, 그리고 LM Studio 같은 OpenAI 호환 엔드포인트를 나열합니다. PromptQuorum은 설정 가이드를 읽지 않았고 테스트도 하지 않았습니다."
          },
          {
            "q": "Turnstone은 오픈소스인가요?",
            "a": "저장소를 찾지 못했고 약관에도 라이선스가 명시되어 있지 않습니다. 약관은 별도의 오픈소스 구성요소가 각자의 라이선스를 유지한다고 밝힙니다."
          },
          {
            "q": "Turnstone은 어떤 플랫폼에서 실행되나요?",
            "a": "사실 페이지는 Mac과 Windows를 제공 중으로, Linux(Ubuntu 24.04 이상)를 베타로, iPhone 앱을 TestFlight 베타로, Android 앱을 초대 전용 베타로 표시합니다. 웹 앱은 곧 출시 예정으로 되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Turnstone은 터미널 없이, 이미 결제 중인 AI 요금제로 상시 AI 에이전트를 앱 전반에서 쓰고 싶고 로컬 모델은 Ollama로 선택하고 싶은 분에게 맞습니다.",
          "유의할 점: 앱은 소스가 비공개이고, 대부분의 모델 경로는 작업 내용을 클라우드 제공자에게 보내며, 버전은 1.0 미만이고, PromptQuorum은 어떤 기능도 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — 플랫폼, 모델, 가격, 개발사.",
          "[Changelog](https://turnstone.bot/changelog) — 버전 0.92.7과 공개일.",
          "[개인정보 처리방침](https://turnstone.bot/privacy) — 데이터 처리와 저장.",
          "[약관](https://turnstone.bot/terms) — 사용 허가와 오픈소스 구성요소.",
          "[홈페이지](https://turnstone.bot) — 메모리 관련 설명과 제공자 목록.",
          "[사용자 가이드](https://docs.myturnstone.ai) — 에이전트, Brain, 권한."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅·어시스턴트 앱을 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
