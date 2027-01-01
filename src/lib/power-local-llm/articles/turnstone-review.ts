// Turnstone Review: desktop app for persistent AI Agents on your own AI plan, API key or Ollama models, memory stored locally
// Slug: turnstone-review
// Facts read 2026-12-22 from turnstone.bot (home, /facts, /llms.txt, /privacy, /terms, /changelog) and docs.myturnstone.ai (index). Not hands-on tested, no network capture.
// Stale-project warning is OFF (version 0.92.7 on 2026-12-18). HQ flag US (facts page: made by Crow Inc. in San Francisco).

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
    "heroImage": "/images/turnstone-review-hero-en.webp",
    "title": "Turnstone Review: AI Agents With a Memory You Can Edit",
    "seoTitle": "Turnstone Review: AI Agents, Memory You Can Edit",
    "intro": "Turnstone is a desktop app from Crow Inc. for running a team of persistent AI Agents on the AI plan, API key or Ollama models you already have. It is free to use, closed source and still below version 1.0. This review covers models, memory, pricing and privacy limits.",
    "metaDescription": "Turnstone runs AI Agents with one memory you can open and edit, on your own AI plan, API key or Ollama. Setup, requirements, price and limits.",
    "twitterDescription": "Turnstone review: AI Agents with a memory stored as files you can open and edit, on your own AI plan or Ollama.",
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
    "leadAnswerBlock": "**Turnstone gives all your AI Agents one shared memory, kept as plain files on your computer that you can open and correct, according to the vendor.** It is a free desktop app for running persistent Agents on a ChatGPT, Claude or Gemini plan, an API key or Ollama models on your own computer; the app is closed source.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Turnstone?",
        "answer": "You can see and fix what your Agents remember: the vendor stores the shared Brain as plain files on your computer. It also runs on the AI plan you already pay for, with Ollama as a local option.",
        "bullets": [
          "Free with your own AI plan or API key; optional Credits and Cloud cost extra.",
          "Mac and Windows apps available, Linux in beta; iPhone and Android in beta.",
          "Latest version read: 0.93.1, released on 22 December 2026."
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
        "label": "How to Set Up Turnstone",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
          "Latest version read: 0.93.1, released on 22 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Turnstone. This review rests on the vendor’s facts page, changelog, policies and user guide."
          }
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up Turnstone",
        "content": [
          "**From download to a first reviewed task.**"
        ],
        "numberedItems": [
          "Download the app for Mac, Windows or Linux from [turnstone.bot/download](https://turnstone.bot/download).",
          "Connect your ChatGPT, Claude or Gemini account, add an API key, or choose Ollama for a local model.",
          "Open or create an Agent for one topic or responsibility.",
          "Give it context: a working folder, files, Skills or a connected app.",
          "Describe the outcome, then check any approval request before you confirm."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The vendor states these platforms.**"
        ],
        "items": [
          "**Mac:** Apple silicon and Intel builds.",
          "**Windows:** 64-bit (x64).",
          "**Linux:** Ubuntu 24.04 or later, x64, `.deb` package.",
          "**Your own server (optional):** Ubuntu x86-64 with 2 CPUs and 4 GB RAM."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "Attribute": "Released",
            "Turnstone": "22 December 2026"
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
            "Limit": "Pick a model per Agent"
          },
          {
            "Item": "Other endpoints",
            "What the project says": "OpenAI-compatible, such as LM Studio; local CLI agents",
            "Limit": "Set per Agent"
          },
          {
            "Item": "Credits",
            "What the project says": "Optional prepaid usage; top-ups from $10 plus fee",
            "Limit": "Only for Turnstone-managed models"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Weekly summary:** ask for a Routine such as “Every Monday at 9 a.m., summarize last week’s customer feedback.”",
          "**Draft without sending:** “Draft a reply to Sam about Friday’s meeting, but don’t send it.”",
          "**Check the memory:** open Brain from the sidebar and correct what is wrong.",
          "**Switch models:** change an Agent’s model in the middle of a chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Vague requests.** The [guide](https://docs.myturnstone.ai) says Agents can make changes without pausing for review, so name the limits.",
          "**Leaving “Send without review” on.** Check it per Agent under Settings, Connected Apps.",
          "**Assuming Routines follow chat permissions.** Routines use their own saved permissions.",
          "**Switching the computer off.** A Routine needs Turnstone running on the computer that hosts the Agent."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The vendor says Turnstone builds its memory locally and keeps it there, while work sent to a model provider leaves the computer.**"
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
            "a": "The facts page lists Ollama as local models that also work offline, plus OpenAI-compatible endpoints such as LM Studio."
          },
          {
            "q": "Is Turnstone open source?",
            "a": "No source repository was found and the terms name no licence. They state that separate open-source components keep their own licences."
          },
          {
            "q": "Which platforms does Turnstone run on?",
            "a": "The facts page lists Mac and Windows as available, Linux (Ubuntu 24.04 or later) as beta, the iPhone app as a TestFlight beta and the Android app as an invite-only beta. A web app is listed as coming soon."
          },
          {
            "q": "How does Turnstone compare with Hermes Agent?",
            "a": "Turnstone is a desktop app that needs no terminal, according to the vendor. [Hermes Agent](/power-local-llm/hermes-agent-review) is a self-improving personal agent with persistent memory. Turnstone also lists Hermes as a sign-in option when the Hermes command-line tool is installed."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Turnstone suits people who want persistent AI Agents across their apps without a terminal, on an AI plan they already pay for, with Ollama as an option for local models.",
          "The reservations: the app is closed source, most model routes send work to a cloud provider and the version is below 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — platforms, models, pricing and maker.",
          "[Changelog](https://turnstone.bot/changelog) — version 0.93.1 and release dates.",
          "[Privacy policy](https://turnstone.bot/privacy) — data handling and storage.",
          "[Terms](https://turnstone.bot/terms) — use permission and open-source components.",
          "[Home page](https://turnstone.bot) — memory statement and provider list.",
          "[User guide](https://docs.myturnstone.ai) — Agents, Brain and permissions.",
          "[User guide pages](https://docs.myturnstone.ai/getting-started): getting started, Brain, permissions and Routines, read 1 January 2027."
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
    },
    "originalSource": "https://turnstone.bot",
    "nugget": {
      "angle": "a memory you can open and correct",
      "fact": "All Agents share one memory (the Brain) stored as plain files on your computer that you can open and correct (vendor facts page).",
      "sourceUrl": "https://turnstone.bot/facts",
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
    "heroImage": "/images/turnstone-review-hero-de.webp",
    "title": "Turnstone Test: KI-Agenten mit editierbarem Gedächtnis",
    "seoTitle": "Turnstone Test: Agenten mit offenem Gedächtnis",
    "intro": "Turnstone ist eine Desktop-App von Crow Inc., die ein Team dauerhafter KI-Agenten mit dem KI-Abo, API-Schlüssel oder den Ollama-Modellen betreibt, die Sie schon haben. Die App ist kostenlos nutzbar, nicht quelloffen und noch unter Version 1.0. Der Test behandelt Modelle, Gedächtnis, Preise und Datenschutzgrenzen.",
    "metaDescription": "Turnstone betreibt KI-Agenten mit einem Gedächtnis, das Sie öffnen und bearbeiten können, mit eigenem KI-Abo, API-Schlüssel oder Ollama.",
    "twitterDescription": "Turnstone im Test: KI-Agenten mit einem Gedächtnis aus bearbeitbaren Dateien, mit eigenem KI-Abo oder Ollama.",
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
    "leadAnswerBlock": "**Turnstone gibt allen Ihren KI-Agenten ein gemeinsames Gedächtnis aus einfachen Dateien auf Ihrem Rechner, die Sie laut Anbieter öffnen und korrigieren können.** Es ist eine kostenlose Desktop-App für dauerhafte Agenten mit ChatGPT-, Claude- oder Gemini-Abo, API-Schlüssel oder Ollama-Modellen auf dem eigenen Rechner; die App ist nicht quelloffen.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Turnstone ausprobieren?",
        "answer": "Sie sehen und korrigieren, was Ihre Agenten wissen: Der Anbieter speichert das gemeinsame Brain als einfache Dateien auf Ihrem Rechner. Zudem läuft die App mit Ihrem vorhandenen KI-Abo, mit Ollama als lokaler Option.",
        "bullets": [
          "Kostenlos mit eigenem KI-Abo oder API-Schlüssel; Credits und Cloud kosten extra.",
          "Apps für Mac und Windows verfügbar, Linux in der Beta; iPhone und Android in der Beta.",
          "Gelesene aktuelle Version: 0.93.1, veröffentlicht am 22. Dezember 2026."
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
        "label": "Turnstone einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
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
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
          "Gelesene aktuelle Version: 0.93.1, veröffentlicht am 22. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Turnstone nicht selbst getestet. Dieser Test stützt sich auf Faktenseite, Changelog, Richtlinien und Handbuch des Anbieters."
          }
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
      "setup": {
        "id": "setup",
        "title": "Turnstone einrichten",
        "content": [
          "**Vom Download bis zur ersten geprüften Aufgabe.**"
        ],
        "numberedItems": [
          "Die App für Mac, Windows oder Linux von [turnstone.bot/download](https://turnstone.bot/download) laden.",
          "ChatGPT-, Claude- oder Gemini-Konto verbinden, API-Schlüssel eintragen oder Ollama für ein lokales Modell wählen.",
          "Einen Agenten für ein Thema oder eine Aufgabe öffnen oder anlegen.",
          "Kontext geben: Arbeitsordner, Dateien, Skills oder eine verbundene App.",
          "Das Ergebnis beschreiben und Freigabeanfragen vor dem Bestätigen prüfen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Diese Plattformen nennt der Anbieter.**"
        ],
        "items": [
          "**Mac:** Versionen für Apple Silicon und Intel.",
          "**Windows:** 64 Bit (x64).",
          "**Linux:** Ubuntu 24.04 oder neuer, x64, `.deb`-Paket.",
          "**Eigener Server (optional):** Ubuntu x86-64 mit 2 CPUs und 4 GB RAM."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Turnstone": "22. Dezember 2026"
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
            "Grenze": "Modell je Agent wählbar"
          },
          {
            "Punkt": "Weitere Endpunkte",
            "Laut Projekt": "OpenAI-kompatibel, z. B. LM Studio; lokale CLI-Agenten",
            "Grenze": "Je Agent einstellbar"
          },
          {
            "Punkt": "Credits",
            "Laut Projekt": "Optionale Vorauszahlung; Aufladung ab 10 $ plus Gebühr",
            "Grenze": "Nur für von Turnstone verwaltete Modelle"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Wochenüberblick:** eine Routine anfordern, etwa „Fasse jeden Montag um 9 Uhr das Kundenfeedback der letzten Woche zusammen“.",
          "**Entwurf ohne Versand:** „Entwirf eine Antwort an Sam zum Freitagstermin, aber sende sie nicht.“",
          "**Gedächtnis prüfen:** Brain in der Seitenleiste öffnen und Fehler korrigieren.",
          "**Modell wechseln:** das Modell eines Agenten mitten im Chat ändern."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Vage Aufträge.** Laut [Handbuch](https://docs.myturnstone.ai) können Agenten Änderungen ohne Rückfrage vornehmen, also Grenzen benennen.",
          "**„Ohne Prüfung senden“ eingeschaltet lassen.** Je Agent unter Einstellungen, verbundene Apps prüfen.",
          "**Annehmen, dass Routinen den Chat-Rechten folgen.** Routinen haben eigene gespeicherte Rechte.",
          "**Den Rechner ausschalten.** Eine Routine braucht Turnstone auf dem Rechner, der den Agenten hostet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Anbieter baut Turnstone sein Gedächtnis lokal auf und behält es dort, während an einen Modellanbieter gesendete Arbeit den Rechner verlässt.**"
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
            "a": "Die Faktenseite nennt Ollama als lokale Modelle, die auch offline funktionieren, sowie OpenAI-kompatible Endpunkte wie LM Studio."
          },
          {
            "q": "Ist Turnstone quelloffen?",
            "a": "Es wurde kein Repository gefunden, und die Nutzungsbedingungen nennen keine Lizenz. Sie halten fest, dass separate Open-Source-Komponenten ihre eigenen Lizenzen behalten."
          },
          {
            "q": "Auf welchen Plattformen läuft Turnstone?",
            "a": "Die Faktenseite führt Mac und Windows als verfügbar, Linux (Ubuntu 24.04 oder neuer) als Beta, die iPhone-App als TestFlight-Beta und die Android-App als Beta nur auf Einladung. Eine Web-App steht als „bald verfügbar“ aufgeführt."
          },
          {
            "q": "Wie schneidet Turnstone im Vergleich zu Hermes Agent ab?",
            "a": "Turnstone ist laut Anbieter eine Desktop-App, die kein Terminal braucht. [Hermes Agent](/de/power-local-llm/hermes-agent-review) ist ein sich selbst verbessernder persönlicher Agent mit dauerhaftem Gedächtnis. Turnstone führt Hermes zudem als Anmeldeoption, wenn das Hermes-Kommandozeilenwerkzeug installiert ist."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Turnstone passt zu Menschen, die dauerhafte KI-Agenten über ihre Apps hinweg ohne Terminal nutzen wollen, mit einem bereits bezahlten KI-Abo und Ollama als Option für lokale Modelle.",
          "Die Vorbehalte: Die App ist nicht quelloffen, die meisten Modellwege senden Arbeit an einen Cloud-Anbieter und die Version liegt unter 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — Plattformen, Modelle, Preise und Hersteller.",
          "[Changelog](https://turnstone.bot/changelog) — Version 0.93.1 und Veröffentlichungsdaten.",
          "[Datenschutzerklärung](https://turnstone.bot/privacy) — Datenverarbeitung und Speicherung.",
          "[Nutzungsbedingungen](https://turnstone.bot/terms) — Nutzungserlaubnis und Open-Source-Komponenten.",
          "[Startseite](https://turnstone.bot) — Aussage zum Gedächtnis und Anbieterliste.",
          "[Benutzerhandbuch](https://docs.myturnstone.ai) — Agenten, Brain und Berechtigungen.",
          "[Seiten des Handbuchs](https://docs.myturnstone.ai/getting-started): Einstieg, Brain, Rechte und Routinen, gelesen am 1. Januar 2027."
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-es.webp",
    "title": "Turnstone, reseña: agentes de IA con memoria editable",
    "seoTitle": "Reseña de Turnstone: agentes y memoria editable",
    "intro": "Turnstone es una app de escritorio de Crow Inc. que ejecuta un equipo de agentes de IA persistentes con el plan de IA, la clave de API o los modelos de Ollama que ya tienes. Es gratis, de código cerrado y sigue por debajo de la versión 1.0. Esta reseña cubre modelos, memoria, precios y límites de privacidad.",
    "metaDescription": "Turnstone ejecuta agentes de IA con una memoria que puedes abrir y editar, con tu plan de IA, una clave de API u Ollama. Instalación, precio y límites.",
    "twitterDescription": "Reseña de Turnstone: agentes de IA con memoria en archivos editables, con tu plan de IA u Ollama.",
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
    "leadAnswerBlock": "**Turnstone da a todos tus agentes de IA una memoria compartida, guardada como archivos simples en tu equipo que puedes abrir y corregir, según el proveedor.** Es una app de escritorio gratis para agentes persistentes con un plan de ChatGPT, Claude o Gemini, una clave de API o modelos de Ollama en tu equipo; la app es de código cerrado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Turnstone?",
        "answer": "Puedes ver y corregir lo que recuerdan tus agentes: el proveedor guarda el Brain compartido como archivos simples en tu equipo. Además funciona con el plan de IA que ya pagas, con Ollama como opción local.",
        "bullets": [
          "Gratis con tu propio plan de IA o clave de API; los créditos y la nube cuestan aparte.",
          "Apps para Mac y Windows disponibles, Linux en beta; iPhone y Android en beta.",
          "Última versión leída: 0.93.1, publicada el 22 de diciembre de 2026."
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
        "label": "Cómo instalar Turnstone",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
          "Última versión leída: 0.93.1, publicada el 22 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Turnstone en la práctica. Esta reseña se basa en la página de datos, el registro de cambios, las políticas y la guía del proveedor."
          }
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
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Turnstone",
        "content": [
          "**De la descarga a la primera tarea revisada.**"
        ],
        "numberedItems": [
          "Descarga la app para Mac, Windows o Linux en [turnstone.bot/download](https://turnstone.bot/download).",
          "Conecta tu cuenta de ChatGPT, Claude o Gemini, añade una clave de API o elige Ollama para un modelo local.",
          "Abre o crea un agente para un tema o una responsabilidad.",
          "Dale contexto: carpeta de trabajo, archivos, Skills o una app conectada.",
          "Describe el resultado y revisa cada solicitud de aprobación antes de confirmar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estas son las plataformas que indica el proveedor.**"
        ],
        "items": [
          "**Mac:** versiones para Apple Silicon e Intel.",
          "**Windows:** 64 bits (x64).",
          "**Linux:** Ubuntu 24.04 o posterior, x64, paquete `.deb`.",
          "**Servidor propio (opcional):** Ubuntu x86-64 con 2 CPU y 4 GB de RAM."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "Atributo": "Publicada",
            "Turnstone": "22 de diciembre de 2026"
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
            "Límite": "Modelo a elegir por agente"
          },
          {
            "Elemento": "Otros endpoints",
            "Según el proyecto": "Compatibles con OpenAI, p. ej. LM Studio; agentes CLI locales",
            "Límite": "Se fija por agente"
          },
          {
            "Elemento": "Créditos",
            "Según el proyecto": "Uso prepago opcional; recargas desde 10 $ más comisión",
            "Límite": "Solo para modelos gestionados por Turnstone"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Resumen semanal:** pide una rutina como «Cada lunes a las 9, resume los comentarios de clientes de la semana pasada».",
          "**Borrador sin enviar:** «Redacta una respuesta a Sam sobre la reunión del viernes, pero no la envíes».",
          "**Revisar la memoria:** abre Brain en la barra lateral y corrige lo erróneo.",
          "**Cambiar de modelo:** cambia el modelo de un agente en mitad del chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Peticiones vagas.** Según la [guía](https://docs.myturnstone.ai), los agentes pueden hacer cambios sin pedir revisión, así que marca límites.",
          "**Dejar activado «enviar sin revisión».** Compruébalo por agente en Ajustes, apps conectadas.",
          "**Suponer que las rutinas siguen los permisos del chat.** Tienen permisos guardados propios.",
          "**Apagar el equipo.** Una rutina necesita Turnstone en marcha en el equipo que aloja al agente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El proveedor dice que Turnstone construye su memoria en local y la mantiene allí, mientras que el trabajo enviado a un proveedor de modelos sale del equipo.**"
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
            "a": "La página de datos lista Ollama como modelos locales que también funcionan sin conexión, además de endpoints compatibles con OpenAI como LM Studio."
          },
          {
            "q": "¿Turnstone es de código abierto?",
            "a": "No se encontró repositorio y las condiciones no nombran ninguna licencia. Indican que los componentes de código abierto independientes conservan sus propias licencias."
          },
          {
            "q": "¿En qué plataformas funciona Turnstone?",
            "a": "La página de datos lista Mac y Windows como disponibles, Linux (Ubuntu 24.04 o posterior) como beta, la app de iPhone como beta de TestFlight y la de Android como beta solo por invitación. Una app web figura como próximamente."
          },
          {
            "q": "¿En qué se diferencia Turnstone de Hermes Agent?",
            "a": "Turnstone es, según el proveedor, una app de escritorio que no necesita terminal. [Hermes Agent](/es/power-local-llm/hermes-agent-review) es un agente personal que se mejora a sí mismo y tiene memoria persistente. Turnstone también ofrece Hermes como inicio de sesión si la herramienta de línea de comandos de Hermes está instalada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Turnstone encaja con quien quiere agentes de IA persistentes entre sus apps sin terminal, con un plan de IA que ya paga y con Ollama como opción para modelos locales.",
          "Las reservas: la app es de código cerrado, la mayoría de las rutas de modelos envían trabajo a un proveedor en la nube y la versión es inferior a 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — plataformas, modelos, precios y creador.",
          "[Changelog](https://turnstone.bot/changelog) — versión 0.93.1 y fechas de publicación.",
          "[Política de privacidad](https://turnstone.bot/privacy) — tratamiento y almacenamiento de datos.",
          "[Condiciones](https://turnstone.bot/terms) — permiso de uso y componentes de código abierto.",
          "[Página de inicio](https://turnstone.bot) — declaración sobre la memoria y lista de proveedores.",
          "[Guía de usuario](https://docs.myturnstone.ai) — agentes, Brain y permisos.",
          "[Páginas de la guía](https://docs.myturnstone.ai/getting-started): primeros pasos, Brain, permisos y rutinas, leídas el 1 de enero de 2027."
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-fr.webp",
    "title": "Test Turnstone : des agents IA à la mémoire modifiable",
    "seoTitle": "Test Turnstone : agents à mémoire modifiable",
    "intro": "Turnstone est une application de bureau de Crow Inc. qui fait tourner une équipe d’agents IA persistants avec l’abonnement IA, la clé d’API ou les modèles Ollama que vous avez déjà. Elle est gratuite, à code fermé et reste sous la version 1.0. Ce test couvre les modèles, la mémoire, les tarifs et les limites de confidentialité.",
    "metaDescription": "Turnstone fait tourner des agents IA avec une mémoire que vous ouvrez et modifiez, sur votre abonnement IA, une clé d’API ou Ollama.",
    "twitterDescription": "Test de Turnstone : des agents IA à la mémoire en fichiers modifiables, sur votre abonnement IA ou Ollama.",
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
    "leadAnswerBlock": "**Turnstone donne à tous vos agents IA une mémoire commune, conservée en fichiers simples sur votre ordinateur que vous pouvez ouvrir et corriger, selon l’éditeur.** C’est une appli de bureau gratuite pour des agents persistants avec un abonnement ChatGPT, Claude ou Gemini, une clé d’API ou des modèles Ollama sur votre ordinateur ; l’appli est à code fermé.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Turnstone ?",
        "answer": "Vous voyez et corrigez ce que vos agents retiennent : l’éditeur stocke le Brain partagé en fichiers simples sur votre ordinateur. L’appli utilise aussi l’abonnement IA que vous payez déjà, avec Ollama en option locale.",
        "bullets": [
          "Gratuit avec votre propre abonnement IA ou clé d’API ; crédits et cloud en option payante.",
          "Applis Mac et Windows disponibles, Linux en bêta ; iPhone et Android en bêta.",
          "Dernière version lue : 0.93.1, publiée le 22 décembre 2026."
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
        "label": "Installer Turnstone",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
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
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "common-mistakes"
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
          "Dernière version lue : 0.93.1, publiée le 22 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Turnstone en pratique. Cet avis s’appuie sur la page de faits, le journal des versions, les politiques et le guide de l’éditeur."
          }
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
      "setup": {
        "id": "setup",
        "title": "Installer Turnstone",
        "content": [
          "**Du téléchargement à la première tâche vérifiée.**"
        ],
        "numberedItems": [
          "Téléchargez l’appli Mac, Windows ou Linux sur [turnstone.bot/download](https://turnstone.bot/download).",
          "Connectez votre compte ChatGPT, Claude ou Gemini, ajoutez une clé d’API ou choisissez Ollama pour un modèle local.",
          "Ouvrez ou créez un agent pour un sujet ou une responsabilité.",
          "Donnez-lui du contexte : dossier de travail, fichiers, Skills ou appli connectée.",
          "Décrivez le résultat voulu, puis vérifiez toute demande d’approbation avant de confirmer."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Voici les plateformes indiquées par l’éditeur.**"
        ],
        "items": [
          "**Mac :** versions Apple Silicon et Intel.",
          "**Windows :** 64 bits (x64).",
          "**Linux :** Ubuntu 24.04 ou plus récent, x64, paquet `.deb`.",
          "**Votre serveur (facultatif) :** Ubuntu x86-64 avec 2 CPU et 4 Go de RAM."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "Critère": "Publiée le",
            "Turnstone": "22 décembre 2026"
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
            "Limite": "Modèle au choix par agent"
          },
          {
            "Élément": "Autres points d’accès",
            "Selon le projet": "Compatibles OpenAI, p. ex. LM Studio ; agents CLI locaux",
            "Limite": "Réglé par agent"
          },
          {
            "Élément": "Crédits",
            "Selon le projet": "Usage prépayé facultatif ; recharges dès 10 $ plus frais",
            "Limite": "Seulement pour les modèles gérés par Turnstone"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Bilan hebdomadaire :** demandez une routine, par exemple « Chaque lundi à 9 h, résume les retours clients de la semaine passée ».",
          "**Brouillon sans envoi :** « Rédige une réponse à Sam sur la réunion de vendredi, mais ne l’envoie pas. »",
          "**Contrôler la mémoire :** ouvrez Brain dans la barre latérale et corrigez.",
          "**Changer de modèle :** modifiez le modèle d’un agent en pleine conversation."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "items": [
          "**Demandes vagues.** Selon le [guide](https://docs.myturnstone.ai), les agents peuvent modifier sans demander de validation : fixez des limites.",
          "**Laisser « envoyer sans relecture » activé.** Vérifiez-le par agent dans Réglages, applis connectées.",
          "**Croire que les routines suivent les droits du chat.** Elles ont leurs propres autorisations enregistrées.",
          "**Éteindre l’ordinateur.** Une routine exige Turnstone en marche sur la machine qui héberge l’agent."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’éditeur indique que Turnstone construit sa mémoire en local et l’y conserve, tandis que le travail envoyé à un fournisseur de modèles quitte l’ordinateur.**"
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
            "a": "La page de faits liste Ollama comme modèles locaux fonctionnant aussi hors ligne, ainsi que des points d’accès compatibles OpenAI comme LM Studio."
          },
          {
            "q": "Turnstone est-il open source ?",
            "a": "Aucun dépôt n’a été trouvé et les conditions ne nomment aucune licence. Elles précisent que les composants open source distincts conservent leurs propres licences."
          },
          {
            "q": "Sur quelles plateformes Turnstone fonctionne-t-il ?",
            "a": "La page de faits liste Mac et Windows comme disponibles, Linux (Ubuntu 24.04 ou plus récent) en bêta, l’appli iPhone en bêta TestFlight et l’appli Android en bêta sur invitation seulement. Une appli web est annoncée comme à venir."
          },
          {
            "q": "Turnstone ou Hermes Agent : quelle différence ?",
            "a": "Turnstone est, selon l’éditeur, une appli de bureau qui ne demande pas de terminal. [Hermes Agent](/fr/power-local-llm/hermes-agent-review) est un agent personnel auto-améliorant à mémoire persistante. Turnstone propose aussi Hermes comme connexion si l’outil en ligne de commande Hermes est installé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Turnstone convient à ceux qui veulent des agents IA persistants dans leurs applis sans terminal, avec un abonnement IA déjà payé et Ollama en option pour les modèles locaux.",
          "Les réserves : l’appli est à code fermé, la plupart des voies de modèles envoient le travail à un fournisseur cloud et la version est inférieure à 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — plateformes, modèles, tarifs et éditeur.",
          "[Changelog](https://turnstone.bot/changelog) — version 0.93.1 et dates de publication.",
          "[Politique de confidentialité](https://turnstone.bot/privacy) — traitement et stockage des données.",
          "[Conditions](https://turnstone.bot/terms) — autorisation d’usage et composants open source.",
          "[Page d’accueil](https://turnstone.bot) — déclaration sur la mémoire et liste des fournisseurs.",
          "[Guide utilisateur](https://docs.myturnstone.ai) — agents, Brain et autorisations.",
          "[Pages du guide](https://docs.myturnstone.ai/getting-started) : prise en main, Brain, autorisations et routines, lues le 1er janvier 2027."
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-ja.webp",
    "title": "Turnstoneレビュー：記憶を開いて直せるAIエージェント",
    "seoTitle": "Turnstoneレビュー：記憶を直せるAI",
    "intro": "Turnstoneは、Crow Inc.が提供するデスクトップアプリです。すでに契約しているAIプラン、APIキー、Ollamaモデルで、常駐型のAIエージェントのチームを動かします。無料で使え、ソースは非公開で、バージョンは1.0未満です。このレビューでは、モデル、メモリ、料金、プライバシー面の制約を扱います。",
    "metaDescription": "Turnstoneは、開いて編集できる記憶を持つAIエージェントを、自分のAIプラン、APIキー、Ollamaで動かすアプリ。導入、価格、制限を解説。",
    "twitterDescription": "Turnstoneレビュー：編集できるファイルに記憶するAIエージェント。自分のAIプランやOllamaで動作。",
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
    "leadAnswerBlock": "**Turnstoneでは、すべてのAIエージェントが一つの記憶を共有します。提供元によると、その記憶はPC上の通常のファイルで、開いて修正できます。** ChatGPT・Claude・Geminiのプラン、APIキー、PC上のOllamaモデルで常駐エージェントを動かす無料のデスクトップアプリで、ソースは非公開です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Turnstoneを試す理由は？",
        "answer": "エージェントが覚えている内容を確認して直せます。提供元は共有のBrainを通常のファイルとしてPCに保存します。支払い中のAIプランも使え、ローカルの選択肢としてOllamaがあります。",
        "bullets": [
          "自分のAIプランまたはAPIキーがあれば無料。クレジットとクラウドは別料金です。",
          "MacとWindowsのアプリは提供中、Linuxはベータ。iPhoneとAndroidもベータです。",
          "確認した最新バージョン：0.93.1（2026年12月22日公開）。"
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
        "label": "Turnstoneの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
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
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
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
          "確認した最新バージョン：0.93.1（2026年12月22日公開）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはTurnstoneを実際にテストしていません。このレビューは提供元のファクトページ、変更履歴、ポリシー、ガイドに基づきます。"
          }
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
      "setup": {
        "id": "setup",
        "title": "Turnstoneの導入手順",
        "content": [
          "**ダウンロードから最初の確認済みタスクまで。**"
        ],
        "numberedItems": [
          "[turnstone.bot/download](https://turnstone.bot/download)からMac、Windows、Linux版を入手します。",
          "ChatGPT・Claude・Geminiのアカウントを接続するか、APIキーを登録するか、ローカル用にOllamaを選びます。",
          "テーマや担当ごとにエージェントを開くか作ります。",
          "作業フォルダー、ファイル、Skills、接続アプリで文脈を与えます。",
          "欲しい結果を伝え、承認依頼は内容を確認してから許可します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**提供元が示す対応環境です。**"
        ],
        "items": [
          "**Mac：** Apple Silicon版とIntel版。",
          "**Windows：** 64ビット（x64）。",
          "**Linux：** Ubuntu 24.04以降、x64、`.deb`パッケージ。",
          "**自前サーバー（任意）：** Ubuntu x86-64、CPU2基、RAM 4GB。"
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "項目": "公開日",
            "Turnstone": "2026年12月22日"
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
            "制約": "エージェントごとに選択"
          },
          {
            "項目": "その他のエンドポイント",
            "プロジェクトの説明": "OpenAI互換（LM Studioなど）、ローカルCLIエージェント",
            "制約": "エージェント単位で設定"
          },
          {
            "項目": "クレジット",
            "プロジェクトの説明": "任意の前払い利用、10ドルからのチャージと手数料",
            "制約": "Turnstone管理のモデルのみ"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**週次まとめ：** 「毎週月曜9時に先週の顧客の声を要約して」とルーチンを頼みます。",
          "**送らずに下書き：** 「金曜の打ち合わせについてSamへの返信を下書きして。送信はしないで」。",
          "**記憶を確認：** サイドバーのBrainを開き、誤りを直します。",
          "**モデル切替：** チャットの途中でエージェントのモデルを変えます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**指示があいまい。** [ガイド](https://docs.myturnstone.ai)によると、エージェントは確認なしで変更することがあります。範囲を明示します。",
          "**「確認なしで送信」をオンのままにする。** 設定の接続アプリでエージェントごとに確認します。",
          "**ルーチンがチャットの権限に従うと思い込む。** ルーチンは独自に保存した権限を使います。",
          "**PCの電源を切る。** ルーチンには、エージェントを持つPCでTurnstoneが動いている必要があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**提供元によると、Turnstoneはメモリをローカルに作り、そこに保管します。一方、モデルのプロバイダーに送った作業内容はPCの外に出ます。**"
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
            "a": "ファクトページには、オフラインでも動くローカルモデルとしてOllamaが、またLM StudioなどOpenAI互換のエンドポイントが挙げられています。"
          },
          {
            "q": "Turnstoneはオープンソースですか？",
            "a": "リポジトリは見つからず、利用規約にもライセンス名はありません。規約には、別個のオープンソース部品はそれぞれのライセンスを保つとあります。"
          },
          {
            "q": "Turnstoneはどのプラットフォームで動きますか？",
            "a": "ファクトページでは、MacとWindowsが提供中、Linux（Ubuntu 24.04以降）がベータ、iPhoneアプリがTestFlightのベータ、Androidアプリが招待制のベータとされています。Webアプリは近日公開と記載されています。"
          },
          {
            "q": "TurnstoneとHermes Agentの違いは？",
            "a": "提供元によると、Turnstoneはターミナル不要のデスクトップアプリです。[Hermes Agent](/ja/power-local-llm/hermes-agent-review)は自己改善型で永続メモリを持つ個人向けエージェントです。TurnstoneはHermesのコマンドラインツールがあれば、Hermesでのサインインにも対応します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Turnstoneは、ターミナルを使わずに、すでに契約しているAIプランで常駐型のAIエージェントをアプリ横断で使いたい人に向きます。ローカルモデルはOllamaで選べます。",
          "留意点：ソースは非公開で、多くのモデル経路は作業内容をクラウドのプロバイダーに送ります。バージョンは1.0未満です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — 対応環境、モデル、料金、提供元。",
          "[Changelog](https://turnstone.bot/changelog) — バージョン0.93.1と公開日。",
          "[プライバシーポリシー](https://turnstone.bot/privacy) — データの扱いと保存場所。",
          "[利用規約](https://turnstone.bot/terms) — 利用許諾とオープンソース部品。",
          "[ホームページ](https://turnstone.bot) — メモリに関する記載とプロバイダー一覧。",
          "[ユーザーガイド](https://docs.myturnstone.ai) — エージェント、Brain、権限。",
          "[ガイドの各ページ](https://docs.myturnstone.ai/getting-started) — 使い始め、Brain、権限、ルーチン（2027年1月1日閲覧）。"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-zh.webp",
    "title": "Turnstone 评测：记忆可打开修改的 AI 智能体",
    "seoTitle": "Turnstone 评测：记忆可编辑的智能体",
    "intro": "Turnstone 是 Crow Inc. 推出的桌面应用，用你已有的 AI 订阅、API 密钥或 Ollama 模型运行一组常驻 AI 智能体。它可免费使用，闭源，版本仍低于 1.0。本评测涵盖模型、记忆、价格和隐私限制。",
    "metaDescription": "Turnstone 用自己的 AI 订阅、API 密钥或 Ollama 运行 AI 智能体，记忆可打开编辑。附安装步骤、价格与限制。",
    "twitterDescription": "Turnstone 评测：记忆存为可编辑文件的 AI 智能体，使用自己的订阅或 Ollama。",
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
    "leadAnswerBlock": "**据厂商介绍，Turnstone 让所有 AI 智能体共享一份记忆，以普通文件保存在你的电脑上，可打开并修改。** 它是免费桌面应用，可用 ChatGPT、Claude 或 Gemini 订阅、API 密钥或本机 Ollama 模型运行常驻智能体；应用闭源。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 Turnstone？",
        "answer": "你能查看并修正智能体记住的内容：厂商把共享的 Brain 以普通文件保存在你的电脑上。它还能使用你已付费的 AI 订阅，并提供 Ollama 本地选项。",
        "bullets": [
          "有自己的 AI 订阅或 API 密钥即可免费使用；积分和云端另行收费。",
          "Mac 和 Windows 应用已提供，Linux 为测试版；iPhone 和 Android 也是测试版。",
          "已查阅的最新版本：0.93.1，2026 年 12 月 22 日发布。"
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
        "label": "如何安装 Turnstone",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
          "已查阅的最新版本：0.93.1，2026 年 12 月 22 日发布。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际测试过 Turnstone。本文依据厂商的事实页面、更新日志、政策和使用指南。"
          }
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
      "setup": {
        "id": "setup",
        "title": "如何安装 Turnstone",
        "content": [
          "**从下载到第一个经过检查的任务。**"
        ],
        "numberedItems": [
          "从 [turnstone.bot/download](https://turnstone.bot/download) 下载 Mac、Windows 或 Linux 版。",
          "连接 ChatGPT、Claude 或 Gemini 账户，填入 API 密钥，或选 Ollama 使用本地模型。",
          "为某个主题或职责打开或新建智能体。",
          "提供上下文：工作文件夹、文件、Skills 或已连接应用。",
          "描述期望结果，确认前先核对每个授权请求。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**以下为厂商列出的平台。**"
        ],
        "items": [
          "**Mac：** 提供 Apple 芯片版和 Intel 版。",
          "**Windows：** 64 位（x64）。",
          "**Linux：** Ubuntu 24.04 或更高，x64，`.deb` 包。",
          "**自有服务器（可选）：** Ubuntu x86-64，2 核 CPU、4 GB 内存。"
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "项目": "发布日期",
            "Turnstone": "2026 年 12 月 22 日"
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
            "限制": "可按智能体选模型"
          },
          {
            "项目": "其他端点",
            "项目方说明": "兼容 OpenAI（如 LM Studio）；本地命令行智能体",
            "限制": "按智能体设置"
          },
          {
            "项目": "积分",
            "项目方说明": "可选的预付用量；10 美元起充值加手续费",
            "限制": "仅限 Turnstone 管理的模型"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**每周汇总：** 让它建一个例行任务，如“每周一上午 9 点汇总上周客户反馈”。",
          "**只起草不发送：** “给 Sam 起草周五会议的回复，但不要发送。”",
          "**检查记忆：** 从侧栏打开 Brain 并改正错误。",
          "**切换模型：** 在对话中途更换智能体的模型。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**指令含糊。** [指南](https://docs.myturnstone.ai)称智能体可能不经确认就做修改，请写明边界。",
          "**一直开着“免审核发送”。** 在设置的已连接应用中按智能体检查。",
          "**以为例行任务沿用聊天权限。** 例行任务使用单独保存的权限。",
          "**关掉电脑。** 例行任务需要托管该智能体的电脑上运行 Turnstone。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**厂商称 Turnstone 在本地构建记忆并保存在本地，而发送给模型服务商的工作内容会离开你的电脑。**"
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
            "a": "事实页面把 Ollama 列为离线也能工作的本地模型，另有 LM Studio 等兼容 OpenAI 的端点。"
          },
          {
            "q": "Turnstone 是开源的吗？",
            "a": "未找到代码仓库，服务条款也没有写明许可证。条款说明，独立的开源组件保留各自的许可证。"
          },
          {
            "q": "Turnstone 支持哪些平台？",
            "a": "事实页面把 Mac 和 Windows 列为已提供，Linux（Ubuntu 24.04 或更高）为测试版，iPhone 应用为 TestFlight 测试版，Android 应用为仅限邀请的测试版。网页版标注为即将推出。"
          },
          {
            "q": "Turnstone 与 Hermes Agent 有何区别？",
            "a": "据厂商称，Turnstone 是无需终端的桌面应用。[Hermes Agent](/zh/power-local-llm/hermes-agent-review) 是可自我改进、带持久记忆的个人智能体。安装了 Hermes 命令行工具时，Turnstone 也支持用 Hermes 登录。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Turnstone 适合想在不用终端的情况下，借助已付费的 AI 订阅让常驻 AI 智能体跨应用工作，并以 Ollama 作为本地模型选项的用户。",
          "需要保留的几点：应用闭源，多数模型途径会把工作内容发送给云端服务商，版本低于 1.0。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — 平台、模型、价格和开发方。",
          "[Changelog](https://turnstone.bot/changelog) — 版本 0.93.1 和发布日期。",
          "[隐私政策](https://turnstone.bot/privacy) — 数据处理与存储。",
          "[服务条款](https://turnstone.bot/terms) — 使用许可与开源组件。",
          "[首页](https://turnstone.bot) — 关于记忆的说明和服务商列表。",
          "[用户指南](https://docs.myturnstone.ai) — 智能体、Brain 和权限。",
          "[指南页面](https://docs.myturnstone.ai/getting-started) — 入门、Brain、权限与例行任务，2027 年 1 月 1 日阅读。"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-pt.webp",
    "title": "Turnstone, análise: agentes de IA com memória editável",
    "seoTitle": "Análise do Turnstone: memória editável",
    "intro": "O Turnstone é um app de desktop da Crow Inc. que roda uma equipe de agentes de IA persistentes com o plano de IA, a chave de API ou os modelos do Ollama que você já tem. É gratuito, de código fechado e ainda está abaixo da versão 1.0. Esta análise cobre modelos, memória, preços e limites de privacidade.",
    "metaDescription": "O Turnstone roda agentes de IA com uma memória que você abre e edita, com seu plano de IA, chave de API ou Ollama. Instalação, preço e limites.",
    "twitterDescription": "Análise do Turnstone: agentes de IA com memória em arquivos editáveis, com seu plano de IA ou Ollama.",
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
    "leadAnswerBlock": "**O Turnstone dá a todos os seus agentes de IA uma memória compartilhada, guardada como arquivos simples no seu computador que você pode abrir e corrigir, segundo o fornecedor.** É um app de desktop gratuito para agentes persistentes com um plano do ChatGPT, Claude ou Gemini, uma chave de API ou modelos do Ollama no seu computador; o app é de código fechado.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Turnstone?",
        "answer": "Você vê e corrige o que os agentes lembram: o fornecedor guarda o Brain compartilhado como arquivos simples no seu computador. Ele também usa o plano de IA que você já paga, com o Ollama como opção local.",
        "bullets": [
          "Grátis com seu próprio plano de IA ou chave de API; créditos e nuvem custam à parte.",
          "Apps para Mac e Windows disponíveis, Linux em beta; iPhone e Android em beta.",
          "Última versão lida: 0.93.1, publicada em 22 de dezembro de 2026."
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
        "label": "Como instalar o Turnstone",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
          "Última versão lida: 0.93.1, publicada em 22 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Turnstone na prática. Esta análise se baseia na página de fatos, no registro de mudanças, nas políticas e no guia do fornecedor."
          }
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
      "setup": {
        "id": "setup",
        "title": "Como instalar o Turnstone",
        "content": [
          "**Do download à primeira tarefa revisada.**"
        ],
        "numberedItems": [
          "Baixe o app para Mac, Windows ou Linux em [turnstone.bot/download](https://turnstone.bot/download).",
          "Conecte sua conta do ChatGPT, Claude ou Gemini, adicione uma chave de API ou escolha o Ollama para um modelo local.",
          "Abra ou crie um agente para um assunto ou uma responsabilidade.",
          "Dê contexto: pasta de trabalho, arquivos, Skills ou um app conectado.",
          "Descreva o resultado e confira cada pedido de aprovação antes de confirmar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estas são as plataformas informadas pelo fornecedor.**"
        ],
        "items": [
          "**Mac:** versões para Apple Silicon e Intel.",
          "**Windows:** 64 bits (x64).",
          "**Linux:** Ubuntu 24.04 ou mais recente, x64, pacote `.deb`.",
          "**Servidor próprio (opcional):** Ubuntu x86-64 com 2 CPUs e 4 GB de RAM."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "Atributo": "Publicada em",
            "Turnstone": "22 de dezembro de 2026"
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
            "Limite": "Modelo escolhido por agente"
          },
          {
            "Item": "Outros endpoints",
            "Segundo o projeto": "Compatíveis com a OpenAI, como LM Studio; agentes CLI locais",
            "Limite": "Definido por agente"
          },
          {
            "Item": "Créditos",
            "Segundo o projeto": "Uso pré-pago opcional; recargas a partir de US$ 10 mais taxa",
            "Limite": "Só para modelos gerenciados pelo Turnstone"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Resumo semanal:** peça uma rotina como “Toda segunda às 9h, resuma o feedback de clientes da semana passada”.",
          "**Rascunho sem envio:** “Escreva uma resposta ao Sam sobre a reunião de sexta, mas não envie.”",
          "**Conferir a memória:** abra o Brain na barra lateral e corrija o que estiver errado.",
          "**Trocar de modelo:** mude o modelo de um agente no meio do chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Pedidos vagos.** Segundo o [guia](https://docs.myturnstone.ai), os agentes podem fazer mudanças sem pedir revisão, então defina limites.",
          "**Deixar “enviar sem revisão” ligado.** Confira por agente em Ajustes, apps conectados.",
          "**Supor que rotinas seguem as permissões do chat.** Elas têm permissões salvas próprias.",
          "**Desligar o computador.** A rotina precisa do Turnstone rodando no computador que hospeda o agente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O fornecedor diz que o Turnstone constrói a memória localmente e a mantém lá, enquanto o trabalho enviado a um provedor de modelos sai do computador.**"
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
            "a": "A página de fatos lista o Ollama como modelos locais que também funcionam offline, além de endpoints compatíveis com a OpenAI, como o LM Studio."
          },
          {
            "q": "O Turnstone é de código aberto?",
            "a": "Nenhum repositório foi encontrado e os termos não citam licença. Eles afirmam que componentes de código aberto separados mantêm suas próprias licenças."
          },
          {
            "q": "Em quais plataformas o Turnstone funciona?",
            "a": "A página de fatos lista Mac e Windows como disponíveis, Linux (Ubuntu 24.04 ou posterior) como beta, o app de iPhone como beta no TestFlight e o de Android como beta só por convite. Um app web aparece como em breve."
          },
          {
            "q": "Qual a diferença entre o Turnstone e o Hermes Agent?",
            "a": "Segundo o fornecedor, o Turnstone é um app de desktop que não exige terminal. O [Hermes Agent](/pt/power-local-llm/hermes-agent-review) é um agente pessoal que se aprimora sozinho e tem memória persistente. O Turnstone também lista o Hermes como opção de login quando a ferramenta de linha de comando do Hermes está instalada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Turnstone serve a quem quer agentes de IA persistentes entre seus apps sem terminal, com um plano de IA que já paga e o Ollama como opção para modelos locais.",
          "As ressalvas: o app é de código fechado, a maioria dos caminhos de modelos envia trabalho a um provedor na nuvem e a versão está abaixo de 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — plataformas, modelos, preços e criador.",
          "[Changelog](https://turnstone.bot/changelog) — versão 0.93.1 e datas de publicação.",
          "[Política de privacidade](https://turnstone.bot/privacy) — tratamento e armazenamento de dados.",
          "[Termos](https://turnstone.bot/terms) — permissão de uso e componentes de código aberto.",
          "[Página inicial](https://turnstone.bot) — declaração sobre a memória e lista de provedores.",
          "[Guia do usuário](https://docs.myturnstone.ai) — agentes, Brain e permissões.",
          "[Páginas do guia](https://docs.myturnstone.ai/getting-started): primeiros passos, Brain, permissões e rotinas, lidas em 1º de janeiro de 2027."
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-ar.webp",
    "title": "مراجعة Turnstone: وكلاء ذكاء اصطناعي بذاكرة تعدّلها",
    "seoTitle": "مراجعة Turnstone: وكلاء بذاكرة قابلة للتعديل",
    "intro": "Turnstone تطبيق لسطح المكتب من Crow Inc. يشغّل فريقًا من وكلاء الذكاء الاصطناعي الدائمين بخطة الذكاء الاصطناعي أو مفتاح API أو نماذج Ollama التي تملكها. استخدامه مجاني، وهو مغلق المصدر، ولا يزال إصداره دون 1.0. تغطي المراجعة النماذج والذاكرة والأسعار وحدود الخصوصية.",
    "metaDescription": "‏Turnstone يشغّل وكلاء ذكاء اصطناعي بذاكرة تفتحها وتعدّلها، بخطتك أو مفتاح API أو Ollama. خطوات الإعداد والسعر والحدود.",
    "twitterDescription": "مراجعة Turnstone: وكلاء بذاكرة في ملفات قابلة للتعديل، بخطتك أو عبر Ollama.",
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
    "leadAnswerBlock": "**يمنح Turnstone كل وكلائك ذاكرة مشتركة محفوظة كملفات عادية على حاسوبك، ويمكنك فتحها وتصحيحها وفق المطوّر.** وهو تطبيق مجاني لسطح المكتب يشغّل وكلاء دائمين بخطة ChatGPT أو Claude أو Gemini، أو مفتاح API، أو نماذج Ollama على جهازك؛ والتطبيق مغلق المصدر.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Turnstone؟",
        "answer": "ترى ما يتذكره وكلاؤك وتصححه: يحفظ المطوّر ذاكرة Brain المشتركة كملفات عادية على حاسوبك. كما يعمل بخطة الذكاء الاصطناعي التي تدفعها أصلاً، مع Ollama خياراً محلياً.",
        "bullets": [
          "مجاني مع خطة الذكاء الاصطناعي أو مفتاح API الخاص بك؛ الرصيد والسحابة بتكلفة إضافية.",
          "تطبيقا Mac وWindows متاحان، وLinux تجريبي؛ وiPhone وAndroid تجريبيان.",
          "آخر إصدار اطلعنا عليه: 0.93.1، نُشر في 22 ديسمبر 2026."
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
        "label": "طريقة إعداد Turnstone",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
          "آخر إصدار اطلعنا عليه: 0.93.1، نُشر في 22 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Turnstone عملياً. تستند هذه المراجعة إلى صفحة الحقائق وسجل التغييرات والسياسات ودليل المطوّر."
          }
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
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Turnstone",
        "content": [
          "**من التنزيل حتى أول مهمة تراجعها.**"
        ],
        "numberedItems": [
          "نزّل التطبيق لنظام Mac أو Windows أو Linux من [turnstone.bot/download](https://turnstone.bot/download).",
          "اربط حساب ChatGPT أو Claude أو Gemini، أو أضف مفتاح API، أو اختر Ollama لنموذج محلي.",
          "افتح وكيلاً أو أنشئه لموضوع أو مسؤولية.",
          "زوّده بالسياق: مجلد عمل أو ملفات أو Skills أو تطبيق متصل.",
          "صف النتيجة المطلوبة، ثم افحص كل طلب موافقة قبل تأكيده."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**هذه المنصات التي يذكرها المطوّر.**"
        ],
        "items": [
          "**Mac:** نسختان لـ Apple Silicon وIntel.",
          "**Windows:** إصدار 64 بت (x64).",
          "**Linux:** ‏Ubuntu 24.04 أو أحدث، x64، حزمة `.deb`.",
          "**خادم خاص (اختياري):** ‏Ubuntu x86-64 بمعالجين و4 GB من الذاكرة."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "البند": "تاريخ النشر",
            "Turnstone": "22 ديسمبر 2026"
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
            "الحد": "اختر النموذج لكل وكيل"
          },
          {
            "البند": "نقاط وصول أخرى",
            "ما يذكره المشروع": "متوافقة مع OpenAI مثل LM Studio؛ وكلاء CLI محليون",
            "الحد": "يُضبط لكل وكيل"
          },
          {
            "البند": "الرصيد",
            "ما يذكره المشروع": "استخدام مسبق الدفع اختياري؛ شحن من 10 دولارات مع رسوم",
            "الحد": "للنماذج التي يديرها Turnstone فقط"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**ملخص أسبوعي:** اطلب مهمة مجدولة مثل «كل اثنين الساعة 9 لخّص ملاحظات العملاء للأسبوع الماضي».",
          "**مسودة دون إرسال:** «اكتب رداً على Sam بشأن اجتماع الجمعة ولا ترسله».",
          "**مراجعة الذاكرة:** افتح Brain من الشريط الجانبي وصحّح الخطأ.",
          "**تبديل النموذج:** غيّر نموذج الوكيل في منتصف المحادثة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**طلبات غامضة.** يذكر [الدليل](https://docs.myturnstone.ai) أن الوكلاء قد يجرون تغييرات دون توقف للمراجعة، فحدّد الحدود.",
          "**ترك «الإرسال دون مراجعة» مفعّلاً.** افحصه لكل وكيل في الإعدادات ضمن التطبيقات المتصلة.",
          "**افتراض أن المهام المجدولة تتبع أذونات المحادثة.** لها أذونات محفوظة خاصة بها.",
          "**إطفاء الحاسوب.** تحتاج المهمة المجدولة إلى تشغيل Turnstone على الحاسوب المستضيف للوكيل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يقول المطوّر إن Turnstone يبني ذاكرته محليًا ويبقيها هناك، بينما يغادر العملُ المرسَل إلى مزوّد النماذج الحاسوبَ.**"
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
            "a": "تُدرج صفحة الحقائق Ollama كنماذج محلية تعمل أيضًا دون اتصال، إضافة إلى نقاط وصول متوافقة مع OpenAI مثل LM Studio."
          },
          {
            "q": "هل Turnstone مفتوح المصدر؟",
            "a": "لم نجد مستودع شيفرة ولا تذكر الشروط ترخيصًا. وتنص على أن المكوّنات المفتوحة المصدر المنفصلة تحتفظ بتراخيصها."
          },
          {
            "q": "على أي منصات يعمل Turnstone؟",
            "a": "تُدرج صفحة الحقائق Mac وWindows كمتاحين، وLinux (Ubuntu 24.04 أو أحدث) كنسخة تجريبية، وتطبيق iPhone كنسخة تجريبية عبر TestFlight، وتطبيق Android كنسخة تجريبية بدعوة فقط. وتطبيق الويب مدرج بوصفه قادمًا قريبًا."
          },
          {
            "q": "ما الفرق بين Turnstone وHermes Agent؟",
            "a": "يقول المطوّر إن Turnstone تطبيق سطح مكتب لا يحتاج إلى طرفية. أما [Hermes Agent](/ar/power-local-llm/hermes-agent-review) فهو وكيل شخصي يحسّن نفسه وله ذاكرة دائمة. ويتيح Turnstone أيضاً تسجيل الدخول عبر Hermes عند تثبيت أداة سطر الأوامر الخاصة به."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Turnstone من يريد وكلاء ذكاء اصطناعي دائمين عبر تطبيقاته دون طرفية، بخطة ذكاء اصطناعي يدفع ثمنها أصلًا، مع Ollama كخيار للنماذج المحلية.",
          "التحفظات: التطبيق مغلق المصدر، ومعظم مسارات النماذج ترسل العمل إلى مزوّد سحابي، والإصدار دون 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — المنصات والنماذج والأسعار والجهة المطوِّرة.",
          "[Changelog](https://turnstone.bot/changelog) — الإصدار 0.93.1 وتواريخ النشر.",
          "[سياسة الخصوصية](https://turnstone.bot/privacy) — معالجة البيانات وتخزينها.",
          "[الشروط](https://turnstone.bot/terms) — إذن الاستخدام والمكوّنات المفتوحة المصدر.",
          "[الصفحة الرئيسية](https://turnstone.bot) — بيان الذاكرة وقائمة المزوّدين.",
          "[دليل المستخدم](https://docs.myturnstone.ai) — الوكلاء وBrain والصلاحيات.",
          "[صفحات الدليل](https://docs.myturnstone.ai/getting-started): البدء وBrain والأذونات والمهام المجدولة، قُرئت في 1 يناير 2027."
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/turnstone-review-hero-ko.webp",
    "title": "Turnstone 리뷰: 기억을 열어 고치는 AI 에이전트",
    "seoTitle": "Turnstone 리뷰: 기억을 고치는 AI 에이전트",
    "intro": "Turnstone은 Crow Inc.의 데스크톱 앱으로, 이미 가진 AI 요금제, API 키 또는 Ollama 모델로 상시 AI 에이전트 팀을 운영합니다. 무료로 쓸 수 있고, 소스는 비공개이며, 버전은 아직 1.0 미만입니다. 이 리뷰는 모델, 메모리, 가격, 개인정보 한계를 다룹니다.",
    "metaDescription": "Turnstone은 열고 편집할 수 있는 기억을 가진 AI 에이전트를 내 AI 요금제, API 키, Ollama로 운영합니다. 설치, 가격, 한계를 정리했습니다.",
    "twitterDescription": "Turnstone 리뷰: 편집 가능한 파일에 기억을 저장하는 AI 에이전트. 내 요금제나 Ollama로 동작.",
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
    "leadAnswerBlock": "**Turnstone은 모든 AI 에이전트가 하나의 기억을 공유하며, 제공사에 따르면 이 기억은 내 컴퓨터의 일반 파일이라 열어서 고칠 수 있습니다.** ChatGPT, Claude, Gemini 요금제나 API 키, 내 컴퓨터의 Ollama 모델로 상시 에이전트를 운영하는 무료 데스크톱 앱이며 소스는 비공개입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Turnstone을 써볼 이유는?",
        "answer": "에이전트가 기억하는 내용을 확인하고 고칠 수 있습니다. 제공사는 공유 Brain을 내 컴퓨터에 일반 파일로 저장합니다. 이미 결제 중인 AI 요금제도 쓸 수 있고 로컬 선택지로 Ollama가 있습니다.",
        "bullets": [
          "내 AI 요금제나 API 키가 있으면 무료이며, 크레딧과 클라우드는 별도 요금입니다.",
          "Mac과 Windows 앱은 제공 중이고 Linux는 베타이며, iPhone과 Android도 베타입니다.",
          "확인한 최신 버전: 0.93.1, 2026년 12월 22일 공개."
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
        "label": "Turnstone 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구사항",
        "anchor": "hardware-requirements"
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
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
          "확인한 최신 버전: 0.93.1, 2026년 12월 22일 공개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Turnstone을 직접 테스트하지 않았습니다. 이 리뷰는 제공사의 사실 페이지, 변경 기록, 정책, 안내서를 바탕으로 합니다."
          }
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
      "setup": {
        "id": "setup",
        "title": "Turnstone 설치 방법",
        "content": [
          "**내려받기부터 첫 검토 작업까지.**"
        ],
        "numberedItems": [
          "[turnstone.bot/download](https://turnstone.bot/download)에서 Mac, Windows, Linux용 앱을 받습니다.",
          "ChatGPT, Claude, Gemini 계정을 연결하거나 API 키를 넣거나 로컬 모델용 Ollama를 고릅니다.",
          "주제나 담당 업무별로 에이전트를 열거나 만듭니다.",
          "작업 폴더, 파일, Skills, 연결 앱으로 맥락을 줍니다.",
          "원하는 결과를 설명하고, 승인 요청은 확인한 뒤 수락합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구사항",
        "content": [
          "**제공사가 밝힌 플랫폼입니다.**"
        ],
        "items": [
          "**Mac:** Apple Silicon용과 Intel용.",
          "**Windows:** 64비트(x64).",
          "**Linux:** Ubuntu 24.04 이상, x64, `.deb` 패키지.",
          "**자체 서버(선택):** Ubuntu x86-64, CPU 2개, RAM 4GB."
        ]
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
            "Turnstone": "0.93.1"
          },
          {
            "항목": "공개일",
            "Turnstone": "2026년 12월 22일"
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
            "한계": "에이전트별 모델 선택"
          },
          {
            "항목": "기타 엔드포인트",
            "프로젝트 설명": "OpenAI 호환(LM Studio 등), 로컬 CLI 에이전트",
            "한계": "에이전트별 설정"
          },
          {
            "항목": "크레딧",
            "프로젝트 설명": "선택형 선불 사용량, 10달러부터 충전+수수료",
            "한계": "Turnstone 관리 모델 전용"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**주간 요약:** “매주 월요일 9시에 지난주 고객 의견을 요약해 줘”처럼 루틴을 요청합니다.",
          "**보내지 않는 초안:** “금요일 회의에 대한 Sam 답장을 작성하되 보내지는 마.”",
          "**기억 확인:** 사이드바의 Brain을 열어 잘못된 내용을 고칩니다.",
          "**모델 교체:** 대화 중간에 에이전트의 모델을 바꿉니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**모호한 요청.** [안내서](https://docs.myturnstone.ai)에 따르면 에이전트는 검토를 위해 멈추지 않고 변경할 수 있으므로 범위를 밝힙니다.",
          "**‘검토 없이 보내기’를 켜 둔 채 두기.** 설정의 연결 앱에서 에이전트별로 확인합니다.",
          "**루틴이 채팅 권한을 따른다고 생각하기.** 루틴은 따로 저장한 권한을 씁니다.",
          "**컴퓨터 끄기.** 루틴은 에이전트를 호스팅하는 컴퓨터에서 Turnstone이 실행 중이어야 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**제공사는 Turnstone이 메모리를 로컬에서 만들어 그곳에 보관한다고 밝히지만, 모델 제공자에게 보낸 작업 내용은 컴퓨터 밖으로 나갑니다.**"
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
            "a": "사실 페이지는 오프라인에서도 동작하는 로컬 모델로 Ollama를, 그리고 LM Studio 같은 OpenAI 호환 엔드포인트를 나열합니다."
          },
          {
            "q": "Turnstone은 오픈소스인가요?",
            "a": "저장소를 찾지 못했고 약관에도 라이선스가 명시되어 있지 않습니다. 약관은 별도의 오픈소스 구성요소가 각자의 라이선스를 유지한다고 밝힙니다."
          },
          {
            "q": "Turnstone은 어떤 플랫폼에서 실행되나요?",
            "a": "사실 페이지는 Mac과 Windows를 제공 중으로, Linux(Ubuntu 24.04 이상)를 베타로, iPhone 앱을 TestFlight 베타로, Android 앱을 초대 전용 베타로 표시합니다. 웹 앱은 곧 출시 예정으로 되어 있습니다."
          },
          {
            "q": "Turnstone과 Hermes Agent는 어떻게 다른가요?",
            "a": "제공사에 따르면 Turnstone은 터미널이 필요 없는 데스크톱 앱입니다. [Hermes Agent](/ko/power-local-llm/hermes-agent-review)는 스스로 개선하고 지속 기억을 갖춘 개인용 에이전트입니다. Hermes 명령줄 도구가 설치되어 있으면 Turnstone에서 Hermes 로그인도 선택할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Turnstone은 터미널 없이, 이미 결제 중인 AI 요금제로 상시 AI 에이전트를 앱 전반에서 쓰고 싶고 로컬 모델은 Ollama로 선택하고 싶은 분에게 맞습니다.",
          "유의할 점: 앱은 소스가 비공개이고, 대부분의 모델 경로는 작업 내용을 클라우드 제공자에게 보내며, 버전은 1.0 미만입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Turnstone facts](https://turnstone.bot/facts) — 플랫폼, 모델, 가격, 개발사.",
          "[Changelog](https://turnstone.bot/changelog) — 버전 0.93.1과 공개일.",
          "[개인정보 처리방침](https://turnstone.bot/privacy) — 데이터 처리와 저장.",
          "[약관](https://turnstone.bot/terms) — 사용 허가와 오픈소스 구성요소.",
          "[홈페이지](https://turnstone.bot) — 메모리 관련 설명과 제공자 목록.",
          "[사용자 가이드](https://docs.myturnstone.ai) — 에이전트, Brain, 권한.",
          "[안내서 페이지](https://docs.myturnstone.ai/getting-started): 시작하기, Brain, 권한, 루틴, 2027년 1월 1일 확인."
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
  }
}
