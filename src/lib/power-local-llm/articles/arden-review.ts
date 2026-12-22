// Arden Review: open-source personal assistant for Apple silicon Macs; agent server, chats and memory on the Mac, models via ChatGPT sign-in by default, local llama.cpp documented
// Slug: arden-review
// Facts read 2026-12-22 from github.com/arden-hq/arden (README, SECURITY.md, apps/server README and docs/providers.md, LICENSE, GitHub API, tags, commits), fromarden.com (home, FAQ, privacy policy effective 2026-09-25, terms effective 2026-12-01)
// and the update feed downloads.fromarden.com/mac/latest/latest-mac.yml (2.8.2, released 2026-12-15). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-18, release 2.8.2 on 2026-12-15). No HQ flag: privacy policy and terms name Timur Ganiev as provider with an email address only (no address, registered office or governing law).
// Locality 'hybrid': local agent server and storage; default model route is OpenAI through the user's ChatGPT account; README lists local llama.cpp, website FAQ says models on the user's own Mac are "on the way". Both statements are in the text.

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
    "heroImage": "/images/arden-review-hero-en.webp",
    "title": "Arden Review: Open-Source Personal AI Assistant for Apple Silicon Macs",
    "seoTitle": "Arden Review: Open-Source AI Assistant for Mac",
    "intro": "Arden is a free, Apache-2.0-licensed personal assistant for Apple silicon Macs. You give it a goal and it works in your files, apps and connected accounts, including between conversations. According to the project, the agent server, chats and memory stay on your Mac, while the model is reached through your own ChatGPT plan by default. This review covers what runs where, privacy, approvals and limits.",
    "metaDescription": "Arden is a free Apache-2.0 Mac assistant. Per the project, chats and memory stay on the Mac; models come via your ChatGPT plan, local llama.cpp is documented. Sources checked.",
    "twitterDescription": "Arden review: free Apache-2.0 personal assistant for Apple silicon Macs; data stays on the Mac according to the project, models via ChatGPT plan, local llama.cpp documented. Not hands-on tested.",
    "audience": "Mac users and developers who want an open-source assistant that works in their files, mail and calendar, and need to know what stays on the computer, which model it uses and what it can do without asking.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "arden review",
      "arden personal assistant mac",
      "open source ai assistant mac",
      "arden chatgpt plan",
      "arden llama.cpp local model"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden is a free, Apache-2.0-licensed personal assistant for Apple silicon Macs that works on goals in your files, apps and connected accounts; according to the project, the agent server, chats, memory and files stay on your Mac, while model requests go to OpenAI through your own ChatGPT account by default.** The README also lists local llama.cpp among connectable models, while the website FAQ says support for models on your own Mac is on the way. This review rests on the repository and the website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Arden run its AI model locally?",
        "answer": "Only partly, according to the project. The agent server, chats and memory run and are stored on your Mac, but by default model requests go to OpenAI through your own ChatGPT account. The README lists local llama.cpp and any OpenAI-compatible endpoint among connectable models, while the website FAQ says models that run on your own Mac are still on the way.",
        "bullets": [
          "Free and open source under Apache-2.0; the website says it uses the ChatGPT plan you already have.",
          "Apple silicon Mac with macOS 14 or later; the project says Windows and Linux are not available yet.",
          "Latest release read: 2.8.2, published on 15 December 2026."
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
        "label": "Get Arden",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-arden"
      },
      {
        "label": "Models and Data",
        "anchor": "models-and-data"
      },
      {
        "label": "Privacy, Approvals and Limits",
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
            "text": "Arden is a free open-source personal assistant for Apple silicon Macs that works in your files, apps and accounts and keeps going on tasks while you are away."
          },
          {
            "type": "plain-terms",
            "text": "You give Arden a goal in a chat. It can read files, use a browser and terminal, and work in mail and calendar, while a model answers and decides the steps. By default the model is reached through your ChatGPT account; the project says your chats and memory stay on the Mac."
          }
        ],
        "items": [
          "Free Apache-2.0 desktop app for Apple silicon Macs with macOS 14 or later; the project says Windows and Linux are not available yet.",
          "According to the privacy policy, chats, memory and files are stored on your Mac and there is no Arden account; the agent server listens on 127.0.0.1.",
          "Model requests and the context a task needs go to OpenAI through your ChatGPT account by default; the README lists local llama.cpp, while the FAQ says models on your own Mac are on the way.",
          "Arden can send email, change files and run commands; according to the project, how often it asks first depends on an approval mode you pick per chat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Arden",
        "content": [
          "**Download Arden from the project website.** The site offers a disk image of about 164 MB for Apple silicon Macs with macOS 14 or later; the README also describes building from source with Bun, just and Node.js."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[fromarden.com](https://fromarden.com)"
          },
          {
            "Item": "Mac download",
            "Link": "[Mac download](https://fromarden.com/download)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/arden-hq/arden#readme)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/arden-hq/arden)"
          },
          {
            "Item": "Version feed",
            "Link": "[Version feed](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "The website says Arden is free and uses the ChatGPT plan you already have, and that any plan works. The terms say OpenAI may change or end that kind of access at any time. The project mentions an optional paid Arden cloud as a future plan."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Arden"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Arden": "2.8.2"
          },
          {
            "Attribute": "Released",
            "Arden": "15 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Arden": "Last commit 18 December 2026"
          },
          {
            "Attribute": "Licence",
            "Arden": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Arden": "macOS 14 or later, Apple silicon"
          },
          {
            "Attribute": "Price",
            "Arden": "Free; uses your ChatGPT plan"
          },
          {
            "Attribute": "Maker",
            "Arden": "Timur Ganiev (per privacy policy)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "What Arden Does",
        "content": [
          "**Arden is a Mac app, an agent server and an iPhone companion for handing work to an assistant that keeps going between conversations.** According to the README, each project or area lives in a Space with its own memory and instructions, Tasks keep running across restarts until their completion criteria are met, and Automations run on a schedule or when mail, calendar or notifications change.",
          "The README also describes Aside, a hotkey overlay that transcribes your microphone and Mac audio on macOS 14.2 or later and can see your screen when attached, plus a built-in browser, a live terminal, native Mac apps, Google Workspace and MCP. According to the README, memory is a local Markdown wiki."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "Models and Where Data Goes",
        "content": [
          "**By default the model is not local: according to the privacy policy, your messages and the context a task needs go to OpenAI through your own ChatGPT account.** The same policy says chats, memory, files and settings stay on your Mac. The README lists local llama.cpp among connectable models, and the server documentation shows a llama.cpp settings example and advises at least 32,768 tokens of context for a local model.",
          "The website FAQ says that for now the app uses the models in your ChatGPT plan and that support for models on your own Mac is on the way. PromptQuorum did not install Arden or run a model with it."
        ],
        "columns": [
          "Part",
          "What the project says"
        ],
        "rows": [
          {
            "Part": "Agent server",
            "What the project says": "Listens on 127.0.0.1; state in SQLite"
          },
          {
            "Part": "Memory",
            "What the project says": "Local Markdown wiki on your Mac"
          },
          {
            "Part": "Default model",
            "What the project says": "ChatGPT sign-in, via OpenAI"
          },
          {
            "Part": "Other providers",
            "What the project says": "OpenAI, Anthropic, Gemini, OpenRouter"
          },
          {
            "Part": "Local model",
            "What the project says": "llama.cpp in README; app: on the way"
          },
          {
            "Part": "Google access",
            "What the project says": "Through your own Google Cloud project"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Approvals and Limits",
        "content": [
          "**According to the project, chats, memory, files, settings and sign-in tokens are stored on your Mac, with no Arden account and no Arden server holding them.** The privacy policy then lists what leaves the Mac."
        ],
        "items": [
          "Your messages and task context go to OpenAI through your ChatGPT account; connected services such as Google receive what a task needs, directly from your Mac.",
          "Web searches and pages Arden visits are seen by the search provider and those sites; update checks go to the project’s software distribution provider.",
          "According to the policy, bug reports are optional and sent only when you press send; it lists what they contain, including screenshots of the Arden window.",
          "Arden can send email, change files, run commands and browse the web; according to the terms, how often it asks first depends on the approval mode you choose, and you are responsible for the actions you allow.",
          "PromptQuorum did not inspect network traffic or verify these statements."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden vs. Alternatives",
        "content": [
          "These Mac assistants and agents are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Arden",
            "Pick it when": "You want a free Apache-2.0 Mac assistant that works through your ChatGPT plan",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Sentient OS](/power-local-llm/sentient-os-review)",
            "Pick it when": "You want a Mac assistant with a built-in on-device model",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[Rowboat](/power-local-llm/rowboat-review)",
            "Pick it when": "You want a Markdown memory of mail and meetings, local or hosted model",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Atomic Bot](/power-local-llm/atomic-bot-review)",
            "Pick it when": "You want a desktop agent that runs locally or in the cloud",
            "Price": "Freemium; PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Arden free?",
            "a": "Yes, according to the project: the app is free and open source under Apache-2.0. It uses the ChatGPT plan you already have, and your requests count against that plan’s limits; the terms say OpenAI may change or end that access at any time."
          },
          {
            "q": "Which models can Arden use?",
            "a": "According to the README, ChatGPT sign-in, OpenAI, Anthropic, Google Gemini, OpenRouter, local llama.cpp or any OpenAI-compatible endpoint. The website FAQ says that for now the app uses the models in your ChatGPT plan and that models on your own Mac are on the way, so check the current app before relying on a local model."
          },
          {
            "q": "Will Arden act without asking?",
            "a": "The FAQ says only as much as you allow: each chat can ask every time, ask only when unsure, or never ask. The terms add that Arden can take real actions such as sending email and running commands and that you are responsible for the actions you allow."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Arden suits Mac users on Apple silicon who want a free, open-source assistant that works in their files, mail and calendar, are happy to use their ChatGPT plan as the model, and want the agent server and memory on their own computer.",
          "The reservations: the default model route sends your messages and task context to OpenAI, local models are documented in the README but described as on the way on the website, it is Mac-only, the project is young (the repository was created in November 2026), the assistant can take real actions, and PromptQuorum did not test it hands-on."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Arden website](https://fromarden.com) — product page and download.",
          "[FAQ](https://fromarden.com/faq) — models, cost, platforms, data.",
          "[Privacy policy](https://fromarden.com/privacy) — what stays on the Mac and what leaves it.",
          "[Terms of service](https://fromarden.com/terms) — licence, actions Arden takes, approval modes.",
          "[GitHub repository and README](https://github.com/arden-hq/arden) — features, model providers, build from source.",
          "[Model provider documentation](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — llama.cpp and OpenRouter settings.",
          "[Version feed](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — version 2.8.2 and release date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Sentient OS review](/power-local-llm/sentient-os-review) — an on-device Mac assistant.",
          "[Rowboat review](/power-local-llm/rowboat-review) — an open-source AI coworker with Markdown memory.",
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
    "heroImage": "/images/arden-review-hero-de.webp",
    "title": "Arden im Test: Open-Source-KI-Assistent für Macs mit Apple Silicon",
    "seoTitle": "Arden im Test: Open-Source-KI-Assistent für Mac",
    "intro": "Arden ist ein kostenloser, Apache-2.0-lizenzierter persönlicher Assistent für Macs mit Apple Silicon. Sie geben ein Ziel vor, und Arden arbeitet in Ihren Dateien, Apps und verbundenen Konten, auch zwischen den Gesprächen. Laut Projekt bleiben Agentenserver, Chats und Gedächtnis auf Ihrem Mac, während das Modell standardmäßig über Ihren eigenen ChatGPT-Tarif angesprochen wird. Der Test behandelt, was wo läuft, Datenschutz, Freigaben und Grenzen.",
    "metaDescription": "Arden ist ein kostenloser Apache-2.0-Assistent für den Mac. Laut Projekt bleiben Chats und Gedächtnis auf dem Mac; Modelle über Ihren ChatGPT-Tarif, lokales llama.cpp dokumentiert.",
    "twitterDescription": "Arden im Test: kostenloser Apache-2.0-Assistent für Macs mit Apple Silicon; Daten laut Projekt auf dem Mac, Modelle über ChatGPT-Tarif, lokales llama.cpp dokumentiert. Nicht praktisch getestet.",
    "audience": "Mac-Nutzer und Entwickler, die einen Open-Source-Assistenten für ihre Dateien, Mails und Kalender suchen und wissen müssen, was auf dem Rechner bleibt, welches Modell läuft und was Arden ohne Rückfrage tun kann.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "arden test",
      "arden persönlicher assistent mac",
      "open source ki assistent mac",
      "arden chatgpt tarif",
      "arden llama.cpp lokales modell"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden ist ein kostenloser, Apache-2.0-lizenzierter persönlicher Assistent für Macs mit Apple Silicon, der Ziele in Ihren Dateien, Apps und verbundenen Konten bearbeitet; laut Projekt bleiben Agentenserver, Chats, Gedächtnis und Dateien auf Ihrem Mac, während Modellanfragen standardmäßig über Ihr eigenes ChatGPT-Konto an OpenAI gehen.** Die README nennt außerdem lokales llama.cpp als anbindbares Modell, die FAQ der Website sagt dagegen, Unterstützung für Modelle auf dem eigenen Mac sei unterwegs. Der Test beruht auf Repository und Website, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft das KI-Modell von Arden lokal?",
        "answer": "Laut Projekt nur teilweise. Agentenserver, Chats und Gedächtnis laufen und liegen auf Ihrem Mac, aber Modellanfragen gehen standardmäßig über Ihr eigenes ChatGPT-Konto an OpenAI. Die README nennt lokales llama.cpp und jeden OpenAI-kompatiblen Endpunkt als anbindbare Modelle, die FAQ der Website sagt dagegen, Modelle auf dem eigenen Mac seien noch unterwegs.",
        "bullets": [
          "Kostenlos und Open Source unter Apache-2.0; laut Website nutzt die App den ChatGPT-Tarif, den Sie schon haben.",
          "Mac mit Apple Silicon und macOS 14 oder neuer; Windows und Linux gibt es laut Projekt noch nicht.",
          "Zuletzt gelesenes Release: 2.8.2 vom 15. Dezember 2026."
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
        "label": "Arden holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Arden kann",
        "anchor": "what-is-arden"
      },
      {
        "label": "Modelle und Daten",
        "anchor": "models-and-data"
      },
      {
        "label": "Datenschutz, Freigaben und Grenzen",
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
            "text": "Arden ist ein kostenloser Open-Source-Assistent für Macs mit Apple Silicon, der in Ihren Dateien, Apps und Konten arbeitet und Aufgaben weiterführt, während Sie weg sind."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben Arden in einem Chat ein Ziel. Die App kann Dateien lesen, Browser und Terminal nutzen und in Mail und Kalender arbeiten, während ein Modell antwortet und die Schritte festlegt. Standardmäßig wird das Modell über Ihr ChatGPT-Konto angesprochen; laut Projekt bleiben Chats und Gedächtnis auf dem Mac."
          }
        ],
        "items": [
          "Kostenlose Apache-2.0-Desktop-App für Macs mit Apple Silicon und macOS 14 oder neuer; Windows und Linux gibt es laut Projekt noch nicht.",
          "Laut Datenschutzerklärung liegen Chats, Gedächtnis und Dateien auf Ihrem Mac, ein Arden-Konto gibt es nicht; der Agentenserver lauscht auf 127.0.0.1.",
          "Modellanfragen und der nötige Aufgabenkontext gehen standardmäßig über Ihr ChatGPT-Konto an OpenAI; die README nennt lokales llama.cpp, die FAQ sagt, Modelle auf dem eigenen Mac seien unterwegs.",
          "Arden kann E-Mails senden, Dateien ändern und Befehle ausführen; laut Projekt hängt es von einem Freigabemodus pro Chat ab, wie oft vorher gefragt wird."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Arden holen",
        "content": [
          "**Laden Sie Arden von der Projekt-Website.** Die Seite bietet ein Disk-Image von etwa 164 MB für Macs mit Apple Silicon und macOS 14 oder neuer; die README beschreibt außerdem den Bau aus dem Quellcode mit Bun, just und Node.js."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[fromarden.com](https://fromarden.com)"
          },
          {
            "Angebot": "Mac-Download",
            "Link": "[Mac-Download](https://fromarden.com/download)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/arden-hq/arden#readme)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/arden-hq/arden)"
          },
          {
            "Angebot": "Versions-Feed",
            "Link": "[Versions-Feed](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "Laut Website ist Arden kostenlos und nutzt den ChatGPT-Tarif, den Sie schon haben; jeder Tarif funktioniere. Die Nutzungsbedingungen sagen, OpenAI könne diesen Zugang jederzeit ändern oder beenden. Als Zukunftsplan nennt das Projekt eine optionale kostenpflichtige Arden-Cloud."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Arden"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Arden": "2.8.2"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Arden": "15. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Arden": "Letzter Commit 18. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Arden": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Arden": "macOS 14 oder neuer, Apple Silicon"
          },
          {
            "Merkmal": "Preis",
            "Arden": "Kostenlos; nutzt Ihren ChatGPT-Tarif"
          },
          {
            "Merkmal": "Hersteller",
            "Arden": "Timur Ganiev (laut Datenschutzerklärung)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "Was Arden kann",
        "content": [
          "**Arden besteht aus einer Mac-App, einem Agentenserver und einer iPhone-Begleit-App, um einem Assistenten Arbeit zu übergeben, die zwischen den Gesprächen weiterläuft.** Laut README lebt jedes Projekt oder Thema in einem Space mit eigenem Gedächtnis und eigenen Anweisungen, Tasks laufen über Neustarts hinweg weiter, bis ihre Abschlusskriterien erfüllt sind, und Automations starten nach Zeitplan oder wenn sich Mails, Kalender oder Benachrichtigungen ändern.",
          "Die README beschreibt außerdem Aside, ein Overlay per Tastenkürzel, das Mikrofon und Mac-Audio ab macOS 14.2 transkribiert und bei Bedarf den Bildschirm sieht, dazu einen integrierten Browser, ein Live-Terminal, native Mac-Apps, Google Workspace und MCP. Laut README ist das Gedächtnis ein lokales Markdown-Wiki."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "Modelle und wohin Daten gehen",
        "content": [
          "**Standardmäßig ist das Modell nicht lokal: Laut Datenschutzerklärung gehen Ihre Nachrichten und der nötige Aufgabenkontext über Ihr eigenes ChatGPT-Konto an OpenAI.** Dieselbe Erklärung sagt, Chats, Gedächtnis, Dateien und Einstellungen blieben auf Ihrem Mac. Die README nennt lokales llama.cpp als anbindbares Modell, die Server-Dokumentation zeigt ein llama.cpp-Beispiel und empfiehlt für ein lokales Modell mindestens 32.768 Token Kontext.",
          "Die FAQ der Website sagt, die App nutze vorerst die Modelle Ihres ChatGPT-Tarifs, und Unterstützung für Modelle auf dem eigenen Mac sei unterwegs. PromptQuorum hat Arden nicht installiert und kein Modell damit ausgeführt."
        ],
        "columns": [
          "Teil",
          "Was das Projekt sagt"
        ],
        "rows": [
          {
            "Teil": "Agentenserver",
            "Was das Projekt sagt": "Lauscht auf 127.0.0.1; Zustand in SQLite"
          },
          {
            "Teil": "Gedächtnis",
            "Was das Projekt sagt": "Lokales Markdown-Wiki auf Ihrem Mac"
          },
          {
            "Teil": "Standardmodell",
            "Was das Projekt sagt": "ChatGPT-Anmeldung, über OpenAI"
          },
          {
            "Teil": "Andere Anbieter",
            "Was das Projekt sagt": "OpenAI, Anthropic, Gemini, OpenRouter"
          },
          {
            "Teil": "Lokales Modell",
            "Was das Projekt sagt": "llama.cpp in README; App: unterwegs"
          },
          {
            "Teil": "Google-Zugriff",
            "Was das Projekt sagt": "Über Ihr eigenes Google-Cloud-Projekt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Freigaben und Grenzen",
        "content": [
          "**Laut Projekt liegen Chats, Gedächtnis, Dateien, Einstellungen und Anmelde-Token auf Ihrem Mac, ohne Arden-Konto und ohne Arden-Server, der sie hält.** Die Datenschutzerklärung listet dann auf, was den Mac verlässt."
        ],
        "items": [
          "Ihre Nachrichten und der Aufgabenkontext gehen über Ihr ChatGPT-Konto an OpenAI; verbundene Dienste wie Google erhalten, was eine Aufgabe braucht, direkt von Ihrem Mac.",
          "Websuchen und von Arden besuchte Seiten sehen der Suchanbieter und diese Seiten; Update-Prüfungen gehen an den Software-Verteilungsdienst des Projekts.",
          "Laut Datenschutzerklärung sind Fehlerberichte optional und werden erst mit Ihrem Klick auf Senden verschickt; sie listet den Inhalt auf, darunter Screenshots des Arden-Fensters.",
          "Arden kann E-Mails senden, Dateien ändern, Befehle ausführen und im Web surfen; laut Nutzungsbedingungen hängt es vom gewählten Freigabemodus ab, wie oft vorher gefragt wird, und Sie sind für die erlaubten Aktionen verantwortlich.",
          "PromptQuorum hat den Netzwerkverkehr nicht untersucht und diese Aussagen nicht überprüft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden im Vergleich zu Alternativen",
        "content": [
          "Diese Mac-Assistenten und Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Arden",
            "Wählen, wenn": "Sie einen kostenlosen Apache-2.0-Mac-Assistenten über Ihren ChatGPT-Tarif wollen",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Sentient OS](/de/power-local-llm/sentient-os-review)",
            "Wählen, wenn": "Sie einen Mac-Assistenten mit eingebautem On-Device-Modell wollen",
            "Preis": "Kostenlos; AGPL-3.0"
          },
          {
            "Tool": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Wählen, wenn": "Sie ein Markdown-Gedächtnis aus Mails und Meetings wollen, lokal oder gehostet",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Atomic Bot](/de/power-local-llm/atomic-bot-review)",
            "Wählen, wenn": "Sie einen Desktop-Agenten wollen, lokal oder in der Cloud",
            "Preis": "Freemium; PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Arden kostenlos?",
            "a": "Ja, laut Projekt: Die App ist kostenlos und Open Source unter Apache-2.0. Sie nutzt den ChatGPT-Tarif, den Sie schon haben, und Ihre Anfragen zählen auf dessen Limits; laut Nutzungsbedingungen kann OpenAI diesen Zugang jederzeit ändern oder beenden."
          },
          {
            "q": "Welche Modelle kann Arden nutzen?",
            "a": "Laut README ChatGPT-Anmeldung, OpenAI, Anthropic, Google Gemini, OpenRouter, lokales llama.cpp oder jeden OpenAI-kompatiblen Endpunkt. Die FAQ der Website sagt, die App nutze vorerst die Modelle Ihres ChatGPT-Tarifs und Modelle auf dem eigenen Mac seien unterwegs; prüfen Sie daher die aktuelle App, bevor Sie sich auf ein lokales Modell verlassen."
          },
          {
            "q": "Handelt Arden ohne Rückfrage?",
            "a": "Laut FAQ nur so weit, wie Sie es erlauben: Jeder Chat kann jedes Mal fragen, nur bei Unsicherheit fragen oder nie fragen. Die Nutzungsbedingungen ergänzen, dass Arden echte Aktionen wie E-Mail-Versand und Befehle ausführen kann und Sie für erlaubte Aktionen verantwortlich sind."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Arden eignet sich für Mac-Nutzer mit Apple Silicon, die einen kostenlosen Open-Source-Assistenten für ihre Dateien, Mails und Kalender wollen, ihren ChatGPT-Tarif als Modell nutzen mögen und Agentenserver und Gedächtnis auf dem eigenen Rechner haben möchten.",
          "Die Vorbehalte: Der Standardweg zum Modell schickt Ihre Nachrichten und den Aufgabenkontext an OpenAI, lokale Modelle stehen in der README, werden auf der Website aber als unterwegs beschrieben, es gibt nur den Mac, das Projekt ist jung (das Repository entstand im November 2026), der Assistent kann echte Aktionen ausführen, und PromptQuorum hat ihn nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Arden-Website](https://fromarden.com) — Produktseite und Download.",
          "[FAQ](https://fromarden.com/faq) — Modelle, Kosten, Plattformen, Daten.",
          "[Datenschutzerklärung](https://fromarden.com/privacy) — was auf dem Mac bleibt und was ihn verlässt.",
          "[Nutzungsbedingungen](https://fromarden.com/terms) — Lizenz, Aktionen von Arden, Freigabemodi.",
          "[GitHub-Repository und README](https://github.com/arden-hq/arden) — Funktionen, Modellanbieter, Bau aus dem Quellcode.",
          "[Dokumentation der Modellanbieter](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — Einstellungen für llama.cpp und OpenRouter.",
          "[Versions-Feed](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — Version 2.8.2 und Veröffentlichungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Sentient OS im Test](/de/power-local-llm/sentient-os-review) — ein On-Device-Assistent für den Mac.",
          "[Rowboat im Test](/de/power-local-llm/rowboat-review) — ein Open-Source-KI-Kollege mit Markdown-Gedächtnis.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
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
    "heroImage": "/images/arden-review-hero-es.webp",
    "title": "Reseña de Arden: asistente personal de IA de código abierto para Mac con Apple silicon",
    "seoTitle": "Reseña de Arden: asistente de IA abierto para Mac",
    "intro": "Arden es un asistente personal gratuito con licencia Apache-2.0 para Mac con Apple silicon. Le das un objetivo y trabaja en tus archivos, apps y cuentas conectadas, también entre conversaciones. Según el proyecto, el servidor del agente, los chats y la memoria se quedan en tu Mac, mientras que el modelo se usa por defecto a través de tu propio plan de ChatGPT. Esta reseña cubre qué se ejecuta dónde, privacidad, aprobaciones y límites.",
    "metaDescription": "Arden es un asistente gratuito Apache-2.0 para Mac. Según el proyecto, chats y memoria se quedan en el Mac; modelos con tu plan de ChatGPT, llama.cpp local documentado.",
    "twitterDescription": "Reseña de Arden: asistente personal gratuito Apache-2.0 para Mac con Apple silicon; datos en el Mac según el proyecto, modelos con plan de ChatGPT, llama.cpp local documentado. Sin pruebas prácticas.",
    "audience": "Usuarios de Mac y desarrolladores que quieren un asistente de código abierto que trabaje en sus archivos, correo y calendario, y necesitan saber qué se queda en el equipo, qué modelo usa y qué puede hacer sin preguntar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "reseña arden",
      "arden asistente personal mac",
      "asistente ia código abierto mac",
      "arden plan chatgpt",
      "arden llama.cpp modelo local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden es un asistente personal gratuito con licencia Apache-2.0 para Mac con Apple silicon que trabaja en objetivos dentro de tus archivos, apps y cuentas conectadas; según el proyecto, el servidor del agente, los chats, la memoria y los archivos se quedan en tu Mac, mientras que las solicitudes al modelo van por defecto a OpenAI a través de tu propia cuenta de ChatGPT.** El README también menciona llama.cpp local entre los modelos conectables, pero las preguntas frecuentes del sitio dicen que la compatibilidad con modelos en tu propio Mac está en camino. Esta reseña se basa en el repositorio y el sitio web, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Arden ejecuta su modelo de IA en local?",
        "answer": "Solo en parte, según el proyecto. El servidor del agente, los chats y la memoria se ejecutan y guardan en tu Mac, pero por defecto las solicitudes al modelo van a OpenAI a través de tu propia cuenta de ChatGPT. El README menciona llama.cpp local y cualquier endpoint compatible con OpenAI entre los modelos conectables, mientras que las preguntas frecuentes del sitio dicen que los modelos que se ejecutan en tu propio Mac aún están en camino.",
        "bullets": [
          "Gratuito y de código abierto con licencia Apache-2.0; según el sitio, usa el plan de ChatGPT que ya tienes.",
          "Mac con Apple silicon y macOS 14 o posterior; según el proyecto, Windows y Linux aún no están disponibles.",
          "Última versión leída: 2.8.2, publicada el 15 de diciembre de 2026."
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
        "label": "Conseguir Arden",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-arden"
      },
      {
        "label": "Modelos y datos",
        "anchor": "models-and-data"
      },
      {
        "label": "Privacidad, aprobaciones y límites",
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
            "text": "Arden es un asistente personal de código abierto y gratuito para Mac con Apple silicon que trabaja en tus archivos, apps y cuentas y sigue con las tareas mientras estás fuera."
          },
          {
            "type": "plain-terms",
            "text": "Le das un objetivo a Arden en un chat. Puede leer archivos, usar un navegador y una terminal y trabajar en el correo y el calendario, mientras un modelo responde y decide los pasos. Por defecto el modelo se usa a través de tu cuenta de ChatGPT; según el proyecto, tus chats y tu memoria se quedan en el Mac."
          }
        ],
        "items": [
          "App de escritorio gratuita Apache-2.0 para Mac con Apple silicon y macOS 14 o posterior; según el proyecto, Windows y Linux aún no están disponibles.",
          "Según la política de privacidad, los chats, la memoria y los archivos se guardan en tu Mac y no hay cuenta de Arden; el servidor del agente escucha en 127.0.0.1.",
          "Las solicitudes al modelo y el contexto que necesita una tarea van por defecto a OpenAI a través de tu cuenta de ChatGPT; el README menciona llama.cpp local y las preguntas frecuentes dicen que los modelos en tu propio Mac están en camino.",
          "Arden puede enviar correos, cambiar archivos y ejecutar comandos; según el proyecto, la frecuencia con que pregunta antes depende de un modo de aprobación que eliges por chat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Arden",
        "content": [
          "**Descarga Arden desde el sitio web del proyecto.** El sitio ofrece una imagen de disco de unos 164 MB para Mac con Apple silicon y macOS 14 o posterior; el README también describe cómo compilarlo desde el código fuente con Bun, just y Node.js."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[fromarden.com](https://fromarden.com)"
          },
          {
            "Elemento": "Descarga para Mac",
            "Enlace": "[Descarga para Mac](https://fromarden.com/download)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/arden-hq/arden#readme)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/arden-hq/arden)"
          },
          {
            "Elemento": "Feed de versiones",
            "Enlace": "[Feed de versiones](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "Según el sitio, Arden es gratuito y usa el plan de ChatGPT que ya tienes, y sirve cualquier plan. Los términos dicen que OpenAI puede cambiar o terminar ese acceso en cualquier momento. El proyecto menciona una nube de Arden opcional y de pago como plan futuro."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Arden"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Arden": "2.8.2"
          },
          {
            "Atributo": "Publicada",
            "Arden": "15 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Arden": "Último commit 18 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Arden": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Arden": "macOS 14 o posterior, Apple silicon"
          },
          {
            "Atributo": "Precio",
            "Arden": "Gratis; usa tu plan de ChatGPT"
          },
          {
            "Atributo": "Creador",
            "Arden": "Timur Ganiev (según la política de privacidad)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "Qué hace Arden",
        "content": [
          "**Arden es una app para Mac, un servidor de agente y una app complementaria para iPhone con las que encargas trabajo a un asistente que sigue entre conversaciones.** Según el README, cada proyecto o área vive en un Space con su propia memoria e instrucciones, las Tasks siguen ejecutándose tras reinicios hasta cumplir sus criterios de finalización, y las Automations se ejecutan según un horario o cuando cambian el correo, el calendario o las notificaciones.",
          "El README también describe Aside, una superposición con atajo de teclado que transcribe tu micrófono y el audio del Mac desde macOS 14.2 y puede ver tu pantalla si la adjuntas, además de un navegador integrado, una terminal en vivo, apps nativas de Mac, Google Workspace y MCP. Según el README, la memoria es una wiki local en Markdown."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "Modelos y adónde van los datos",
        "content": [
          "**Por defecto el modelo no es local: según la política de privacidad, tus mensajes y el contexto que necesita una tarea van a OpenAI a través de tu propia cuenta de ChatGPT.** La misma política dice que los chats, la memoria, los archivos y los ajustes se quedan en tu Mac. El README menciona llama.cpp local entre los modelos conectables, y la documentación del servidor muestra un ejemplo de ajustes con llama.cpp y recomienda al menos 32 768 tokens de contexto para un modelo local.",
          "Las preguntas frecuentes del sitio dicen que por ahora la app usa los modelos de tu plan de ChatGPT y que la compatibilidad con modelos en tu propio Mac está en camino. PromptQuorum no instaló Arden ni ejecutó un modelo con él."
        ],
        "columns": [
          "Parte",
          "Lo que dice el proyecto"
        ],
        "rows": [
          {
            "Parte": "Servidor del agente",
            "Lo que dice el proyecto": "Escucha en 127.0.0.1; estado en SQLite"
          },
          {
            "Parte": "Memoria",
            "Lo que dice el proyecto": "Wiki local en Markdown en tu Mac"
          },
          {
            "Parte": "Modelo por defecto",
            "Lo que dice el proyecto": "Inicio de sesión ChatGPT, vía OpenAI"
          },
          {
            "Parte": "Otros proveedores",
            "Lo que dice el proyecto": "OpenAI, Anthropic, Gemini, OpenRouter"
          },
          {
            "Parte": "Modelo local",
            "Lo que dice el proyecto": "llama.cpp en el README; app: en camino"
          },
          {
            "Parte": "Acceso a Google",
            "Lo que dice el proyecto": "Con tu propio proyecto de Google Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, aprobaciones y límites",
        "content": [
          "**Según el proyecto, los chats, la memoria, los archivos, los ajustes y los tokens de acceso se guardan en tu Mac, sin cuenta de Arden y sin un servidor de Arden que los almacene.** La política de privacidad enumera después lo que sale del Mac."
        ],
        "items": [
          "Tus mensajes y el contexto de la tarea van a OpenAI a través de tu cuenta de ChatGPT; los servicios conectados, como Google, reciben lo que necesita una tarea directamente desde tu Mac.",
          "El proveedor de búsqueda y los sitios visitados ven las búsquedas web y las páginas que visita Arden; las comprobaciones de actualización van al proveedor de distribución de software del proyecto.",
          "Según la política, los informes de errores son opcionales y solo se envían al pulsar enviar; enumera su contenido, incluidas capturas de la ventana de Arden.",
          "Arden puede enviar correos, cambiar archivos, ejecutar comandos y navegar por la web; según los términos, la frecuencia con que pregunta antes depende del modo de aprobación que elijas, y eres responsable de las acciones que permitas.",
          "PromptQuorum no inspeccionó el tráfico de red ni verificó estas afirmaciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden frente a alternativas",
        "content": [
          "Estos asistentes y agentes para Mac también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Arden",
            "Elígela si": "Quieres un asistente gratuito Apache-2.0 para Mac con tu plan de ChatGPT",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Sentient OS](/es/power-local-llm/sentient-os-review)",
            "Elígela si": "Quieres un asistente para Mac con modelo integrado en el dispositivo",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Elígela si": "Quieres memoria en Markdown de correo y reuniones, modelo local o alojado",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Atomic Bot](/es/power-local-llm/atomic-bot-review)",
            "Elígela si": "Quieres un agente de escritorio local o en la nube",
            "Precio": "Freemium; PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Arden es gratuito?",
            "a": "Sí, según el proyecto: la app es gratuita y de código abierto con licencia Apache-2.0. Usa el plan de ChatGPT que ya tienes y tus solicitudes cuentan para los límites de ese plan; según los términos, OpenAI puede cambiar o terminar ese acceso en cualquier momento."
          },
          {
            "q": "¿Qué modelos puede usar Arden?",
            "a": "Según el README, inicio de sesión de ChatGPT, OpenAI, Anthropic, Google Gemini, OpenRouter, llama.cpp local o cualquier endpoint compatible con OpenAI. Las preguntas frecuentes del sitio dicen que por ahora la app usa los modelos de tu plan de ChatGPT y que los modelos en tu propio Mac están en camino, así que comprueba la app actual antes de depender de un modelo local."
          },
          {
            "q": "¿Arden actúa sin preguntar?",
            "a": "Según las preguntas frecuentes, solo hasta donde tú lo permitas: cada chat puede preguntar siempre, preguntar solo si duda o no preguntar nunca. Los términos añaden que Arden puede realizar acciones reales, como enviar correos y ejecutar comandos, y que eres responsable de las acciones que permitas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Arden encaja con usuarios de Mac con Apple silicon que quieren un asistente gratuito y de código abierto que trabaje en sus archivos, correo y calendario, que usan con gusto su plan de ChatGPT como modelo y que quieren el servidor del agente y la memoria en su propio equipo.",
          "Las reservas: la ruta por defecto al modelo envía tus mensajes y el contexto de la tarea a OpenAI, los modelos locales figuran en el README pero el sitio los describe como en camino, solo funciona en Mac, el proyecto es joven (el repositorio se creó en noviembre de 2026), el asistente puede realizar acciones reales y PromptQuorum no lo probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Arden](https://fromarden.com) — página del producto y descarga.",
          "[Preguntas frecuentes](https://fromarden.com/faq) — modelos, coste, plataformas, datos.",
          "[Política de privacidad](https://fromarden.com/privacy) — qué se queda en el Mac y qué sale de él.",
          "[Términos del servicio](https://fromarden.com/terms) — licencia, acciones de Arden, modos de aprobación.",
          "[Repositorio de GitHub y README](https://github.com/arden-hq/arden) — funciones, proveedores de modelos, compilación desde el código fuente.",
          "[Documentación de proveedores de modelos](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — ajustes de llama.cpp y OpenRouter.",
          "[Feed de versiones](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — versión 2.8.2 y fecha de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Sentient OS](/es/power-local-llm/sentient-os-review) — un asistente en el dispositivo para Mac.",
          "[Reseña de Rowboat](/es/power-local-llm/rowboat-review) — un compañero de IA de código abierto con memoria en Markdown.",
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
    "heroImage": "/images/arden-review-hero-fr.webp",
    "title": "Test d’Arden : assistant personnel IA open source pour Mac Apple silicon",
    "seoTitle": "Test d’Arden : assistant IA open source pour Mac",
    "intro": "Arden est un assistant personnel gratuit sous licence Apache-2.0 pour les Mac Apple silicon. Vous lui donnez un objectif et il travaille dans vos fichiers, applis et comptes connectés, y compris entre deux conversations. Selon le projet, le serveur d’agent, les discussions et la mémoire restent sur votre Mac, tandis que le modèle est joint par défaut via votre propre offre ChatGPT. Ce test couvre ce qui tourne où, la confidentialité, les validations et les limites.",
    "metaDescription": "Arden est un assistant gratuit Apache-2.0 pour Mac. Selon le projet, discussions et mémoire restent sur le Mac ; modèles via votre offre ChatGPT, llama.cpp local documenté.",
    "twitterDescription": "Test d’Arden : assistant personnel gratuit Apache-2.0 pour Mac Apple silicon ; données sur le Mac selon le projet, modèles via offre ChatGPT, llama.cpp local documenté. Non testé en pratique.",
    "audience": "Utilisateurs de Mac et développeurs qui veulent un assistant open source travaillant dans leurs fichiers, mails et agenda, et qui doivent savoir ce qui reste sur l’ordinateur, quel modèle est utilisé et ce qu’il peut faire sans demander.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "test arden",
      "arden assistant personnel mac",
      "assistant ia open source mac",
      "arden offre chatgpt",
      "arden llama.cpp modèle local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden est un assistant personnel gratuit sous licence Apache-2.0 pour Mac Apple silicon qui traite des objectifs dans vos fichiers, applis et comptes connectés ; selon le projet, le serveur d’agent, les discussions, la mémoire et les fichiers restent sur votre Mac, tandis que les requêtes au modèle vont par défaut à OpenAI via votre propre compte ChatGPT.** Le README cite aussi llama.cpp en local parmi les modèles connectables, mais la FAQ du site indique que la prise en charge de modèles sur votre propre Mac est à venir. Ce test s’appuie sur le dépôt et le site, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Arden exécute-t-il son modèle d’IA en local ?",
        "answer": "En partie seulement, selon le projet. Le serveur d’agent, les discussions et la mémoire tournent et sont stockés sur votre Mac, mais par défaut les requêtes au modèle partent chez OpenAI via votre propre compte ChatGPT. Le README cite llama.cpp en local et tout point d’accès compatible OpenAI parmi les modèles connectables, tandis que la FAQ du site indique que les modèles exécutés sur votre propre Mac sont encore à venir.",
        "bullets": [
          "Gratuit et open source sous licence Apache-2.0 ; selon le site, il utilise l’offre ChatGPT que vous avez déjà.",
          "Mac Apple silicon avec macOS 14 ou ultérieur ; selon le projet, Windows et Linux ne sont pas encore disponibles.",
          "Dernière version lue : 2.8.2, publiée le 15 décembre 2026."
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
        "label": "Obtenir Arden",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-arden"
      },
      {
        "label": "Modèles et données",
        "anchor": "models-and-data"
      },
      {
        "label": "Confidentialité, validations et limites",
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
            "text": "Arden est un assistant personnel open source gratuit pour Mac Apple silicon qui travaille dans vos fichiers, applis et comptes et poursuit des tâches pendant votre absence."
          },
          {
            "type": "plain-terms",
            "text": "Vous donnez un objectif à Arden dans une discussion. Il peut lire des fichiers, utiliser un navigateur et un terminal et travailler dans le courrier et l’agenda, tandis qu’un modèle répond et décide des étapes. Par défaut, le modèle est joint via votre compte ChatGPT ; selon le projet, vos discussions et votre mémoire restent sur le Mac."
          }
        ],
        "items": [
          "Appli de bureau gratuite Apache-2.0 pour Mac Apple silicon avec macOS 14 ou ultérieur ; selon le projet, Windows et Linux ne sont pas encore disponibles.",
          "Selon la politique de confidentialité, discussions, mémoire et fichiers sont stockés sur votre Mac et il n’y a pas de compte Arden ; le serveur d’agent écoute sur 127.0.0.1.",
          "Les requêtes au modèle et le contexte nécessaire à une tâche partent par défaut chez OpenAI via votre compte ChatGPT ; le README cite llama.cpp en local, la FAQ indique que les modèles sur votre Mac sont à venir.",
          "Arden peut envoyer des e-mails, modifier des fichiers et exécuter des commandes ; selon le projet, la fréquence des demandes de confirmation dépend d’un mode d’approbation choisi par discussion."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Arden",
        "content": [
          "**Téléchargez Arden depuis le site du projet.** Le site propose une image disque d’environ 164 Mo pour les Mac Apple silicon avec macOS 14 ou ultérieur ; le README décrit aussi la compilation depuis les sources avec Bun, just et Node.js."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[fromarden.com](https://fromarden.com)"
          },
          {
            "Élément": "Téléchargement Mac",
            "Lien": "[Téléchargement Mac](https://fromarden.com/download)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/arden-hq/arden#readme)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/arden-hq/arden)"
          },
          {
            "Élément": "Flux des versions",
            "Lien": "[Flux des versions](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "Selon le site, Arden est gratuit et utilise l’offre ChatGPT que vous avez déjà, quelle qu’elle soit. Les conditions indiquent qu’OpenAI peut modifier ou arrêter cet accès à tout moment. Le projet mentionne un cloud Arden payant et facultatif comme projet futur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Arden"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Arden": "2.8.2"
          },
          {
            "Attribut": "Publiée le",
            "Arden": "15 décembre 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Arden": "Dernier commit 18 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Arden": "Apache-2.0"
          },
          {
            "Attribut": "Plateforme",
            "Arden": "macOS 14 ou ultérieur, Apple silicon"
          },
          {
            "Attribut": "Prix",
            "Arden": "Gratuit ; utilise votre offre ChatGPT"
          },
          {
            "Attribut": "Éditeur",
            "Arden": "Timur Ganiev (selon la politique de confidentialité)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "Ce que fait Arden",
        "content": [
          "**Arden se compose d’une appli Mac, d’un serveur d’agent et d’une appli compagnon pour iPhone qui permettent de confier du travail à un assistant qui continue entre deux conversations.** Selon le README, chaque projet ou domaine vit dans un Space avec sa propre mémoire et ses propres consignes, les Tasks continuent après un redémarrage jusqu’à ce que leurs critères de fin soient remplis, et les Automations s’exécutent selon un calendrier ou quand le courrier, l’agenda ou les notifications changent.",
          "Le README décrit aussi Aside, une surcouche à raccourci clavier qui transcrit votre micro et l’audio du Mac à partir de macOS 14.2 et peut voir votre écran s’il est joint, ainsi qu’un navigateur intégré, un terminal en direct, des applis Mac natives, Google Workspace et MCP. Selon le README, la mémoire est un wiki Markdown local."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "Modèles et destination des données",
        "content": [
          "**Par défaut, le modèle n’est pas local : selon la politique de confidentialité, vos messages et le contexte nécessaire à une tâche partent chez OpenAI via votre propre compte ChatGPT.** La même politique indique que discussions, mémoire, fichiers et réglages restent sur votre Mac. Le README cite llama.cpp en local parmi les modèles connectables, et la documentation du serveur montre un exemple de réglages llama.cpp et conseille au moins 32 768 jetons de contexte pour un modèle local.",
          "La FAQ du site indique que, pour l’instant, l’appli utilise les modèles de votre offre ChatGPT et que la prise en charge de modèles sur votre propre Mac est à venir. PromptQuorum n’a pas installé Arden ni exécuté de modèle avec."
        ],
        "columns": [
          "Élément",
          "Ce que dit le projet"
        ],
        "rows": [
          {
            "Élément": "Serveur d’agent",
            "Ce que dit le projet": "Écoute sur 127.0.0.1 ; état dans SQLite"
          },
          {
            "Élément": "Mémoire",
            "Ce que dit le projet": "Wiki Markdown local sur votre Mac"
          },
          {
            "Élément": "Modèle par défaut",
            "Ce que dit le projet": "Connexion ChatGPT, via OpenAI"
          },
          {
            "Élément": "Autres fournisseurs",
            "Ce que dit le projet": "OpenAI, Anthropic, Gemini, OpenRouter"
          },
          {
            "Élément": "Modèle local",
            "Ce que dit le projet": "llama.cpp dans le README ; appli : à venir"
          },
          {
            "Élément": "Accès Google",
            "Ce que dit le projet": "Via votre propre projet Google Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, validations et limites",
        "content": [
          "**Selon le projet, discussions, mémoire, fichiers, réglages et jetons de connexion sont stockés sur votre Mac, sans compte Arden ni serveur Arden qui les détiendrait.** La politique de confidentialité énumère ensuite ce qui quitte le Mac."
        ],
        "items": [
          "Vos messages et le contexte de la tâche partent chez OpenAI via votre compte ChatGPT ; les services connectés, comme Google, reçoivent ce dont une tâche a besoin, directement depuis votre Mac.",
          "Le moteur de recherche et les sites visités voient les recherches web et les pages que consulte Arden ; les vérifications de mise à jour vont au prestataire de distribution logicielle du projet.",
          "Selon la politique, les rapports de bogue sont facultatifs et envoyés seulement quand vous appuyez sur envoyer ; elle en énumère le contenu, dont des captures de la fenêtre d’Arden.",
          "Arden peut envoyer des e-mails, modifier des fichiers, exécuter des commandes et naviguer sur le web ; selon les conditions, la fréquence des demandes de confirmation dépend du mode d’approbation choisi, et vous êtes responsable des actions que vous autorisez.",
          "PromptQuorum n’a pas inspecté le trafic réseau ni vérifié ces déclarations."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden face aux alternatives",
        "content": [
          "Ces assistants et agents pour Mac figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Arden",
            "À choisir si": "Vous voulez un assistant Mac gratuit Apache-2.0 via votre offre ChatGPT",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Sentient OS](/fr/power-local-llm/sentient-os-review)",
            "À choisir si": "Vous voulez un assistant Mac avec modèle intégré sur l’appareil",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "À choisir si": "Vous voulez une mémoire Markdown du courrier et des réunions, modèle local ou hébergé",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Atomic Bot](/fr/power-local-llm/atomic-bot-review)",
            "À choisir si": "Vous voulez un agent de bureau local ou dans le cloud",
            "Prix": "Freemium ; PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Arden est-il gratuit ?",
            "a": "Oui, selon le projet : l’appli est gratuite et open source sous licence Apache-2.0. Elle utilise l’offre ChatGPT que vous avez déjà et vos requêtes comptent dans les limites de cette offre ; selon les conditions, OpenAI peut modifier ou arrêter cet accès à tout moment."
          },
          {
            "q": "Quels modèles Arden peut-il utiliser ?",
            "a": "Selon le README : connexion ChatGPT, OpenAI, Anthropic, Google Gemini, OpenRouter, llama.cpp en local ou tout point d’accès compatible OpenAI. La FAQ du site indique que, pour l’instant, l’appli utilise les modèles de votre offre ChatGPT et que les modèles sur votre propre Mac sont à venir ; vérifiez donc l’appli actuelle avant de compter sur un modèle local."
          },
          {
            "q": "Arden agit-il sans demander ?",
            "a": "Selon la FAQ, seulement dans la mesure où vous l’autorisez : chaque discussion peut demander à chaque fois, seulement en cas de doute, ou jamais. Les conditions ajoutent qu’Arden peut effectuer de vraies actions, comme envoyer des e-mails et exécuter des commandes, et que vous êtes responsable des actions que vous autorisez."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Arden convient aux utilisateurs de Mac Apple silicon qui veulent un assistant open source gratuit travaillant dans leurs fichiers, mails et agenda, qui acceptent d’utiliser leur offre ChatGPT comme modèle et qui souhaitent garder le serveur d’agent et la mémoire sur leur propre ordinateur.",
          "Les réserves : la voie par défaut vers le modèle envoie vos messages et le contexte de la tâche à OpenAI, les modèles locaux figurent dans le README mais le site les décrit comme à venir, il ne fonctionne que sur Mac, le projet est jeune (le dépôt a été créé en novembre 2026), l’assistant peut effectuer de vraies actions, et PromptQuorum ne l’a pas testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Arden](https://fromarden.com) — page produit et téléchargement.",
          "[FAQ](https://fromarden.com/faq) — modèles, coût, plateformes, données.",
          "[Politique de confidentialité](https://fromarden.com/privacy) — ce qui reste sur le Mac et ce qui le quitte.",
          "[Conditions d’utilisation](https://fromarden.com/terms) — licence, actions d’Arden, modes d’approbation.",
          "[Dépôt GitHub et README](https://github.com/arden-hq/arden) — fonctions, fournisseurs de modèles, compilation depuis les sources.",
          "[Documentation des fournisseurs de modèles](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — réglages llama.cpp et OpenRouter.",
          "[Flux des versions](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — version 2.8.2 et date de publication."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Sentient OS](/fr/power-local-llm/sentient-os-review) — un assistant sur l’appareil pour Mac.",
          "[Test de Rowboat](/fr/power-local-llm/rowboat-review) — un collègue IA open source avec mémoire Markdown.",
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
    "heroImage": "/images/arden-review-hero-ja.webp",
    "title": "Ardenレビュー：Apple silicon搭載Mac向けオープンソースのAIパーソナルアシスタント",
    "seoTitle": "Ardenレビュー：Mac向けオープンソースAIアシスタント",
    "intro": "ArdenはApple silicon搭載Mac向けの無料のApache-2.0ライセンスのパーソナルアシスタントです。目標を伝えると、会話の合間も含めて、ファイル、アプリ、連携したアカウントで作業します。プロジェクトによると、エージェントサーバー、チャット、メモリはMacに残り、モデルは既定では自分のChatGPTプラン経由で利用されます。本レビューでは、何がどこで動くか、プライバシー、承認、制限を扱います。",
    "metaDescription": "ArdenはMac向けの無料Apache-2.0アシスタント。プロジェクトによるとチャットとメモリはMacに残り、モデルはChatGPTプラン経由、ローカルllama.cppも文書化。情報源を確認済み。",
    "twitterDescription": "Ardenレビュー：Apple silicon Mac向け無料Apache-2.0アシスタント。プロジェクトによるとデータはMacに残り、モデルはChatGPTプラン経由、ローカルllama.cppは文書化。実機検証なし。",
    "audience": "ファイル、メール、カレンダーで作業するオープンソースのアシスタントを探すMacユーザーと開発者で、何がPCに残るか、どのモデルを使うか、確認なしで何ができるかを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "arden レビュー",
      "arden パーソナルアシスタント mac",
      "オープンソース ai アシスタント mac",
      "arden chatgpt プラン",
      "arden llama.cpp ローカルモデル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ArdenはApple silicon搭載Mac向けの無料のApache-2.0ライセンスのパーソナルアシスタントで、ファイル、アプリ、連携アカウントで目標に沿って作業します。プロジェクトによると、エージェントサーバー、チャット、メモリ、ファイルはMacに残り、モデルへのリクエストは既定では自分のChatGPTアカウント経由でOpenAIに送られます。** READMEは接続できるモデルとしてローカルのllama.cppも挙げていますが、公式サイトのFAQは自分のMac上で動くモデルへの対応は準備中としています。本レビューはリポジトリとWebサイトに基づき、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ArdenのAIモデルはローカルで動きますか？",
        "answer": "プロジェクトによると、一部のみです。エージェントサーバー、チャット、メモリはMac上で動作・保存されますが、モデルへのリクエストは既定では自分のChatGPTアカウント経由でOpenAIに送られます。READMEは接続可能なモデルとしてローカルのllama.cppとOpenAI互換エンドポイントを挙げていますが、サイトのFAQは自分のMac上で動くモデルはまだ準備中としています。",
        "bullets": [
          "Apache-2.0の無料オープンソース。サイトによると、すでにお持ちのChatGPTプランを使います。",
          "macOS 14以降のApple silicon搭載Mac。プロジェクトによるとWindowsとLinuxは未対応です。",
          "確認した最新リリース：2.8.2（2026年12月15日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Ardenの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-arden"
      },
      {
        "label": "モデルとデータ",
        "anchor": "models-and-data"
      },
      {
        "label": "プライバシー、承認、制限",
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
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "ArdenはApple silicon搭載Mac向けの無料オープンソースのパーソナルアシスタントで、ファイル、アプリ、アカウントで作業し、不在の間もタスクを続けます。"
          },
          {
            "type": "plain-terms",
            "text": "チャットでArdenに目標を伝えます。ファイルの読み取り、ブラウザやターミナルの利用、メールやカレンダーでの作業ができ、モデルが応答して手順を決めます。既定ではモデルはChatGPTアカウント経由で利用され、プロジェクトによるとチャットとメモリはMacに残ります。"
          }
        ],
        "items": [
          "macOS 14以降のApple silicon搭載Mac向けの無料Apache-2.0デスクトップアプリ。プロジェクトによるとWindowsとLinuxは未対応です。",
          "プライバシーポリシーによると、チャット、メモリ、ファイルはMacに保存され、Ardenアカウントはありません。エージェントサーバーは127.0.0.1で待ち受けます。",
          "モデルへのリクエストとタスクに必要なコンテキストは、既定ではChatGPTアカウント経由でOpenAIに送られます。READMEはローカルのllama.cppを挙げ、FAQは自分のMac上のモデルは準備中としています。",
          "Ardenはメール送信、ファイル変更、コマンド実行ができます。プロジェクトによると、事前に確認する頻度はチャットごとに選ぶ承認モードで決まります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Ardenの入手",
        "content": [
          "**Ardenはプロジェクトの公式サイトからダウンロードできます。** サイトでは、macOS 14以降のApple silicon搭載Mac向けに約164 MBのディスクイメージを提供しています。READMEにはBun、just、Node.jsを使ったソースからのビルド方法もあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "Webサイト",
            "リンク": "[fromarden.com](https://fromarden.com)"
          },
          {
            "項目": "Macダウンロード",
            "リンク": "[Macダウンロード](https://fromarden.com/download)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/arden-hq/arden#readme)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/arden-hq/arden)"
          },
          {
            "項目": "バージョンフィード",
            "リンク": "[バージョンフィード](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "サイトによるとArdenは無料で、すでにお持ちのChatGPTプラン（どのプランでも可）を使います。利用規約には、OpenAIがこの種のアクセスをいつでも変更または終了できるとあります。プロジェクトは将来の計画として、任意の有料Arden cloudに言及しています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Arden"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Arden": "2.8.2"
          },
          {
            "項目": "公開日",
            "Arden": "2026年12月15日"
          },
          {
            "項目": "最終更新",
            "Arden": "最新コミット 2026年12月18日"
          },
          {
            "項目": "ライセンス",
            "Arden": "Apache-2.0"
          },
          {
            "項目": "対応",
            "Arden": "macOS 14以降、Apple silicon"
          },
          {
            "項目": "料金",
            "Arden": "無料（ChatGPTプランを使用）"
          },
          {
            "項目": "開発元",
            "Arden": "Timur Ganiev（プライバシーポリシーより）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "Ardenでできること",
        "content": [
          "**Ardenは、会話の合間も作業を続けるアシスタントに仕事を任せるための、Macアプリ、エージェントサーバー、iPhoneコンパニオンです。** READMEによると、プロジェクトや分野ごとに独自のメモリと指示を持つSpaceを作り、Tasksは再起動をまたいで完了条件を満たすまで続き、Automationsはスケジュールやメール、カレンダー、通知の変化で実行されます。",
          "READMEにはAsideも記載されています。ショートカットで開くオーバーレイで、macOS 14.2以降でマイクとMacの音声を文字起こしし、添付すれば画面も見られます。ほかに内蔵ブラウザ、ライブターミナル、ネイティブMacアプリ、Google Workspace、MCPがあります。READMEによると、メモリはローカルのMarkdown wikiです。"
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "モデルとデータの行き先",
        "content": [
          "**既定ではモデルはローカルではありません。プライバシーポリシーによると、メッセージとタスクに必要なコンテキストは自分のChatGPTアカウント経由でOpenAIに送られます。** 同じポリシーは、チャット、メモリ、ファイル、設定はMacに残るとしています。READMEは接続可能なモデルとしてローカルのllama.cppを挙げ、サーバーのドキュメントにはllama.cppの設定例があり、ローカルモデルには少なくとも32,768トークンのコンテキストを勧めています。",
          "サイトのFAQは、現時点ではChatGPTプランのモデルを使い、自分のMac上のモデルへの対応は準備中としています。PromptQuorumはArdenをインストールしておらず、モデルも実行していません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "エージェントサーバー",
            "プロジェクトの説明": "127.0.0.1で待受、状態はSQLite"
          },
          {
            "項目": "メモリ",
            "プロジェクトの説明": "Mac上のローカルMarkdown wiki"
          },
          {
            "項目": "既定のモデル",
            "プロジェクトの説明": "ChatGPTサインイン（OpenAI経由）"
          },
          {
            "項目": "他のプロバイダー",
            "プロジェクトの説明": "OpenAI、Anthropic、Gemini、OpenRouter"
          },
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "READMEにllama.cpp、アプリは準備中"
          },
          {
            "項目": "Googleアクセス",
            "プロジェクトの説明": "自分のGoogle Cloudプロジェクト経由"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、承認、制限",
        "content": [
          "**プロジェクトによると、チャット、メモリ、ファイル、設定、サインイントークンはMacに保存され、Ardenアカウントも、それらを保持するArdenのサーバーもありません。** プライバシーポリシーはそのうえでMacの外に出るものを列挙しています。"
        ],
        "items": [
          "メッセージとタスクのコンテキストは、ChatGPTアカウント経由でOpenAIに送られます。Googleなどの連携サービスには、タスクに必要な内容がMacから直接送られます。",
          "Webの検索とArdenが開くページは、検索プロバイダーと該当サイトに見えます。アップデート確認はプロジェクトのソフトウェア配信プロバイダーに送られます。",
          "ポリシーによると、バグ報告は任意で、送信を押したときだけ送られます。内容として、Ardenのウィンドウのスクリーンショットなどが列挙されています。",
          "Ardenはメール送信、ファイル変更、コマンド実行、Web閲覧ができます。利用規約によると、事前に確認する頻度は選んだ承認モードで決まり、許可した操作の責任は利用者にあります。",
          "PromptQuorumはネットワーク通信を調べておらず、これらの記述も検証していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ardenと代替アプリの比較",
        "content": [
          "次のMac向けアシスタントとエージェントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている人",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Arden",
            "向いている人": "ChatGPTプランで使う無料Apache-2.0のMacアシスタントが欲しい",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Sentient OS](/ja/power-local-llm/sentient-os-review)",
            "向いている人": "端末内モデルを内蔵したMacアシスタントが欲しい",
            "料金": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "向いている人": "メールと会議のMarkdownメモリが欲しい（ローカル／クラウド）",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Atomic Bot](/ja/power-local-llm/atomic-bot-review)",
            "向いている人": "ローカルでもクラウドでも動くデスクトップエージェントが欲しい",
            "料金": "フリーミアム、PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Ardenは無料ですか？",
            "a": "はい、プロジェクトによるとアプリは無料で、Apache-2.0のオープンソースです。すでにお持ちのChatGPTプランを使い、リクエストはそのプランの上限に数えられます。利用規約によると、OpenAIはこのアクセスをいつでも変更または終了できます。"
          },
          {
            "q": "Ardenはどのモデルを使えますか？",
            "a": "READMEによると、ChatGPTサインイン、OpenAI、Anthropic、Google Gemini、OpenRouter、ローカルのllama.cpp、OpenAI互換のエンドポイントです。サイトのFAQは、現時点ではChatGPTプランのモデルを使い、自分のMac上のモデルは準備中としています。ローカルモデルを当てにする前に、最新のアプリで確認してください。"
          },
          {
            "q": "Ardenは確認なしで動きますか？",
            "a": "FAQによると、許可した範囲だけです。チャットごとに、毎回確認、迷うときだけ確認、確認なしを選べます。利用規約には、Ardenがメール送信やコマンド実行などの実際の操作を行えること、許可した操作の責任は利用者にあることが追記されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Ardenは、ファイル、メール、カレンダーで作業する無料のオープンソースアシスタントを求め、ChatGPTプランをモデルとして使うことに抵抗がなく、エージェントサーバーとメモリを自分のPCに置きたいApple silicon搭載Macユーザーに向いています。",
          "留意点：既定のモデル経路ではメッセージとタスクのコンテキストがOpenAIに送られます。ローカルモデルはREADMEに記載がある一方、サイトでは準備中とされています。Mac専用です。プロジェクトは新しく（リポジトリは2026年11月作成）、アシスタントは実際の操作を行え、PromptQuorumは実機検証をしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Arden公式サイト](https://fromarden.com) — 製品ページとダウンロード。",
          "[FAQ](https://fromarden.com/faq) — モデル、費用、対応環境、データ。",
          "[プライバシーポリシー](https://fromarden.com/privacy) — Macに残るものと外に出るもの。",
          "[利用規約](https://fromarden.com/terms) — ライセンス、Ardenの操作、承認モード。",
          "[GitHubリポジトリとREADME](https://github.com/arden-hq/arden) — 機能、モデルプロバイダー、ソースからのビルド。",
          "[モデルプロバイダーのドキュメント](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — llama.cppとOpenRouterの設定。",
          "[バージョンフィード](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — バージョン2.8.2と公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Sentient OSレビュー](/ja/power-local-llm/sentient-os-review) — Mac向けのオンデバイスアシスタント。",
          "[Rowboatレビュー](/ja/power-local-llm/rowboat-review) — Markdownメモリを持つオープンソースのAI同僚。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/arden-review-hero-zh.webp",
    "title": "Arden 评测：面向 Apple silicon Mac 的开源个人 AI 助理",
    "seoTitle": "Arden 评测：Mac 开源 AI 助理",
    "intro": "Arden 是面向 Apple silicon Mac 的免费 Apache-2.0 许可个人助理。你给它一个目标，它会在你的文件、应用和已连接账号中工作，对话之间也不中断。据项目介绍，智能体服务器、对话和记忆保存在你的 Mac 上，而模型默认通过你自己的 ChatGPT 套餐调用。本评测介绍什么在哪里运行、隐私、审批与限制。",
    "metaDescription": "Arden 是免费的 Apache-2.0 Mac 助理。据项目介绍，对话和记忆保存在 Mac 上，模型通过 ChatGPT 套餐调用，并记载了本地 llama.cpp。已核对资料来源。",
    "twitterDescription": "Arden 评测：面向 Apple silicon Mac 的免费 Apache-2.0 个人助理；据项目介绍数据留在 Mac，模型经 ChatGPT 套餐，记载了本地 llama.cpp。未做实机测试。",
    "audience": "想要在文件、邮件和日历中工作的开源助理的 Mac 用户和开发者，需要了解哪些数据留在电脑上、使用哪个模型以及无需询问就能做什么。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "arden 评测",
      "arden 个人助理 mac",
      "开源 ai 助理 mac",
      "arden chatgpt 套餐",
      "arden llama.cpp 本地模型"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden 是面向 Apple silicon Mac 的免费 Apache-2.0 许可个人助理，可围绕目标在你的文件、应用和已连接账号中工作；据项目介绍，智能体服务器、对话、记忆和文件保存在你的 Mac 上，而模型请求默认通过你自己的 ChatGPT 账号发送给 OpenAI。** README 还把本地 llama.cpp 列为可连接的模型，但网站 FAQ 称对在你自己 Mac 上运行的模型的支持即将推出。本评测基于代码仓库和网站，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Arden 的 AI 模型在本地运行吗？",
        "answer": "据项目介绍，只有一部分。智能体服务器、对话和记忆在你的 Mac 上运行并保存，但模型请求默认通过你自己的 ChatGPT 账号发送给 OpenAI。README 把本地 llama.cpp 和任何兼容 OpenAI 的端点列为可连接的模型，而网站 FAQ 称在你自己 Mac 上运行的模型仍在筹备中。",
        "bullets": [
          "免费开源，采用 Apache-2.0 许可；据网站介绍，它使用你已有的 ChatGPT 套餐。",
          "需要 macOS 14 或更高版本的 Apple silicon Mac；据项目介绍，暂不支持 Windows 和 Linux。",
          "已查阅的最新版本：2.8.2，发布于 2026 年 12 月 15 日。"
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
        "label": "获取 Arden",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-arden"
      },
      {
        "label": "模型与数据",
        "anchor": "models-and-data"
      },
      {
        "label": "隐私、审批与限制",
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
            "text": "Arden 是面向 Apple silicon Mac 的免费开源个人助理，可在你的文件、应用和账号中工作，并在你离开时继续推进任务。"
          },
          {
            "type": "plain-terms",
            "text": "你在对话中给 Arden 一个目标。它可以读取文件、使用浏览器和终端，并在邮件和日历中工作，由模型作答并决定步骤。默认通过你的 ChatGPT 账号调用模型；据项目介绍，对话和记忆保存在 Mac 上。"
          }
        ],
        "items": [
          "免费的 Apache-2.0 桌面应用，适用于 macOS 14 或更高版本的 Apple silicon Mac；据项目介绍，暂不支持 Windows 和 Linux。",
          "据隐私政策，对话、记忆和文件保存在你的 Mac 上，没有 Arden 账号；智能体服务器监听 127.0.0.1。",
          "模型请求和任务所需的上下文默认通过你的 ChatGPT 账号发送给 OpenAI；README 列出了本地 llama.cpp，FAQ 则称在自己 Mac 上运行的模型即将推出。",
          "Arden 可以发送邮件、修改文件和运行命令；据项目介绍，它事先询问的频率取决于你为每个对话选择的审批模式。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Arden",
        "content": [
          "**请从项目网站下载 Arden。** 网站提供约 164 MB 的磁盘映像，适用于 macOS 14 或更高版本的 Apple silicon Mac；README 还介绍了使用 Bun、just 和 Node.js 从源码构建的方法。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[fromarden.com](https://fromarden.com)"
          },
          {
            "项目": "Mac 下载",
            "链接": "[Mac 下载](https://fromarden.com/download)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/arden-hq/arden#readme)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/arden-hq/arden)"
          },
          {
            "项目": "版本信息源",
            "链接": "[版本信息源](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "据网站介绍，Arden 免费，使用你已有的 ChatGPT 套餐，任何套餐均可。条款称 OpenAI 可随时更改或终止这类访问。项目还提到将来可能推出可选的付费 Arden 云服务。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Arden"
        ],
        "rows": [
          {
            "属性": "版本",
            "Arden": "2.8.2"
          },
          {
            "属性": "发布日期",
            "Arden": "2026 年 12 月 15 日"
          },
          {
            "属性": "最近更新",
            "Arden": "最新提交 2026 年 12 月 18 日"
          },
          {
            "属性": "许可证",
            "Arden": "Apache-2.0"
          },
          {
            "属性": "平台",
            "Arden": "macOS 14 或更高版本，Apple silicon"
          },
          {
            "属性": "价格",
            "Arden": "免费；使用你的 ChatGPT 套餐"
          },
          {
            "属性": "开发者",
            "Arden": "Timur Ganiev（据隐私政策）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "Arden 的功能",
        "content": [
          "**Arden 由 Mac 应用、智能体服务器和 iPhone 配套应用组成，用来把工作交给一个在对话之间也持续推进的助理。** 据 README，每个项目或领域都在各自的 Space 中，拥有独立的记忆和指令；Tasks 在重启后继续运行，直到满足完成条件；Automations 按计划运行，或在邮件、日历或通知变化时运行。",
          "README 还介绍了 Aside：一个用快捷键唤出的浮层，在 macOS 14.2 及以上版本可转写麦克风和 Mac 音频，附加后还能看到你的屏幕；此外有内置浏览器、实时终端、原生 Mac 应用、Google Workspace 和 MCP。据 README，记忆是本地的 Markdown wiki。"
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "模型与数据去向",
        "content": [
          "**默认情况下模型并非本地运行：据隐私政策，你的消息和任务所需的上下文会通过你自己的 ChatGPT 账号发送给 OpenAI。** 同一政策称对话、记忆、文件和设置保存在你的 Mac 上。README 把本地 llama.cpp 列为可连接的模型，服务器文档给出了 llama.cpp 设置示例，并建议本地模型至少使用 32,768 个 token 的上下文。",
          "网站 FAQ 称，目前应用使用你 ChatGPT 套餐中的模型，对在自己 Mac 上运行的模型的支持即将推出。PromptQuorum 没有安装 Arden，也没有用它运行模型。"
        ],
        "columns": [
          "部分",
          "项目的说法"
        ],
        "rows": [
          {
            "部分": "智能体服务器",
            "项目的说法": "监听 127.0.0.1；状态存于 SQLite"
          },
          {
            "部分": "记忆",
            "项目的说法": "Mac 上的本地 Markdown wiki"
          },
          {
            "部分": "默认模型",
            "项目的说法": "ChatGPT 登录，经 OpenAI"
          },
          {
            "部分": "其他提供方",
            "项目的说法": "OpenAI、Anthropic、Gemini、OpenRouter"
          },
          {
            "部分": "本地模型",
            "项目的说法": "README 有 llama.cpp；应用称即将推出"
          },
          {
            "部分": "Google 访问",
            "项目的说法": "通过你自己的 Google Cloud 项目"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、审批与限制",
        "content": [
          "**据项目介绍，对话、记忆、文件、设置和登录令牌保存在你的 Mac 上，没有 Arden 账号，也没有保存这些数据的 Arden 服务器。** 隐私政策随后列出了会离开 Mac 的内容。"
        ],
        "items": [
          "你的消息和任务上下文通过 ChatGPT 账号发送给 OpenAI；Google 等已连接服务直接从你的 Mac 获得任务所需的内容。",
          "搜索服务商和所访问的网站能看到 Arden 的网页搜索和访问的页面；更新检查发送给项目的软件分发服务商。",
          "据政策，错误报告是可选的，只有按下发送才会发出；政策列出了其内容，包括 Arden 窗口的截图。",
          "Arden 可以发送邮件、修改文件、运行命令和浏览网页；据条款，它事先询问的频率取决于你选择的审批模式，你需对自己允许的操作负责。",
          "PromptQuorum 没有检查网络流量，也没有验证这些说法。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden 与替代方案",
        "content": [
          "以下 Mac 助理和智能体同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "Arden",
            "适合在以下情况选择": "想用 ChatGPT 套餐驱动免费 Apache-2.0 的 Mac 助理",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Sentient OS](/zh/power-local-llm/sentient-os-review)",
            "适合在以下情况选择": "想要内置设备端模型的 Mac 助理",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "适合在以下情况选择": "想要邮件和会议的 Markdown 记忆，本地或托管模型",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Atomic Bot](/zh/power-local-llm/atomic-bot-review)",
            "适合在以下情况选择": "想要本地或云端运行的桌面智能体",
            "价格": "免费增值；PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Arden 免费吗？",
            "a": "是的，据项目介绍，该应用免费并以 Apache-2.0 开源。它使用你已有的 ChatGPT 套餐，你的请求计入该套餐的额度；据条款，OpenAI 可随时更改或终止这种访问。"
          },
          {
            "q": "Arden 可以使用哪些模型？",
            "a": "据 README，可使用 ChatGPT 登录、OpenAI、Anthropic、Google Gemini、OpenRouter、本地 llama.cpp 或任何兼容 OpenAI 的端点。网站 FAQ 称目前应用使用你 ChatGPT 套餐中的模型，在自己 Mac 上运行的模型即将推出，因此在依赖本地模型之前请先确认当前版本的应用。"
          },
          {
            "q": "Arden 会不经询问就行动吗？",
            "a": "据 FAQ，只在你允许的范围内：每个对话可以选择每次都询问、仅在不确定时询问或从不询问。条款补充说，Arden 可以执行发送邮件、运行命令等真实操作，你需对自己允许的操作负责。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Arden 适合使用 Apple silicon Mac、想要在文件、邮件和日历中工作的免费开源助理、愿意用 ChatGPT 套餐作为模型、并希望智能体服务器和记忆留在自己电脑上的用户。",
          "需要注意：默认的模型路径会把你的消息和任务上下文发送给 OpenAI；本地模型在 README 中有记载，网站却称即将推出；仅支持 Mac；项目较新（仓库创建于 2026 年 11 月）；助理可以执行真实操作；PromptQuorum 未做实机测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Arden 网站](https://fromarden.com) — 产品页面和下载。",
          "[FAQ](https://fromarden.com/faq) — 模型、费用、平台、数据。",
          "[隐私政策](https://fromarden.com/privacy) — 哪些内容留在 Mac 上，哪些会离开。",
          "[服务条款](https://fromarden.com/terms) — 许可、Arden 的操作、审批模式。",
          "[GitHub 仓库与 README](https://github.com/arden-hq/arden) — 功能、模型提供方、从源码构建。",
          "[模型提供方文档](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — llama.cpp 和 OpenRouter 设置。",
          "[版本信息源](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — 2.8.2 版本和发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Sentient OS 评测](/zh/power-local-llm/sentient-os-review) — 一款设备端 Mac 助理。",
          "[Rowboat 评测](/zh/power-local-llm/rowboat-review) — 带 Markdown 记忆的开源 AI 同事。",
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
    "heroImage": "/images/arden-review-hero-pt.webp",
    "title": "Análise do Arden: assistente pessoal de IA open source para Macs com Apple silicon",
    "seoTitle": "Análise do Arden: assistente de IA open source para Mac",
    "intro": "O Arden é um assistente pessoal gratuito com licença Apache-2.0 para Macs com Apple silicon. Você dá um objetivo e ele trabalha em seus arquivos, apps e contas conectadas, inclusive entre conversas. Segundo o projeto, o servidor do agente, os chats e a memória ficam no seu Mac, enquanto o modelo é acessado por padrão pelo seu próprio plano do ChatGPT. Esta análise cobre o que roda onde, privacidade, aprovações e limites.",
    "metaDescription": "O Arden é um assistente gratuito Apache-2.0 para Mac. Segundo o projeto, chats e memória ficam no Mac; modelos pelo plano do ChatGPT, llama.cpp local documentado.",
    "twitterDescription": "Análise do Arden: assistente pessoal gratuito Apache-2.0 para Macs com Apple silicon; dados no Mac segundo o projeto, modelos pelo plano do ChatGPT, llama.cpp local documentado. Sem teste prático.",
    "audience": "Usuários de Mac e desenvolvedores que querem um assistente open source que trabalhe em seus arquivos, e-mails e agenda, e precisam saber o que fica no computador, qual modelo ele usa e o que pode fazer sem perguntar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "análise arden",
      "arden assistente pessoal mac",
      "assistente ia open source mac",
      "arden plano chatgpt",
      "arden llama.cpp modelo local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Arden é um assistente pessoal gratuito com licença Apache-2.0 para Macs com Apple silicon que trabalha em objetivos dentro de seus arquivos, apps e contas conectadas; segundo o projeto, o servidor do agente, os chats, a memória e os arquivos ficam no seu Mac, enquanto as solicitações ao modelo vão por padrão para a OpenAI pela sua própria conta do ChatGPT.** O README também cita o llama.cpp local entre os modelos conectáveis, mas o FAQ do site diz que o suporte a modelos rodando no seu próprio Mac está a caminho. Esta análise se baseia no repositório e no site, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Arden roda o modelo de IA localmente?",
        "answer": "Só em parte, segundo o projeto. O servidor do agente, os chats e a memória rodam e ficam armazenados no seu Mac, mas por padrão as solicitações ao modelo vão para a OpenAI pela sua própria conta do ChatGPT. O README cita o llama.cpp local e qualquer endpoint compatível com a OpenAI entre os modelos conectáveis, enquanto o FAQ do site diz que modelos rodando no seu próprio Mac ainda estão a caminho.",
        "bullets": [
          "Gratuito e open source com licença Apache-2.0; segundo o site, usa o plano do ChatGPT que você já tem.",
          "Mac com Apple silicon e macOS 14 ou superior; segundo o projeto, Windows e Linux ainda não estão disponíveis.",
          "Última versão lida: 2.8.2, publicada em 15 de dezembro de 2026."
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
        "label": "Obter o Arden",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-arden"
      },
      {
        "label": "Modelos e dados",
        "anchor": "models-and-data"
      },
      {
        "label": "Privacidade, aprovações e limites",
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
            "text": "O Arden é um assistente pessoal open source e gratuito para Macs com Apple silicon que trabalha em seus arquivos, apps e contas e continua as tarefas enquanto você está fora."
          },
          {
            "type": "plain-terms",
            "text": "Você dá um objetivo ao Arden em um chat. Ele pode ler arquivos, usar um navegador e um terminal e trabalhar no e-mail e na agenda, enquanto um modelo responde e decide os passos. Por padrão o modelo é acessado pela sua conta do ChatGPT; segundo o projeto, seus chats e sua memória ficam no Mac."
          }
        ],
        "items": [
          "App de desktop gratuito Apache-2.0 para Macs com Apple silicon e macOS 14 ou superior; segundo o projeto, Windows e Linux ainda não estão disponíveis.",
          "Segundo a política de privacidade, chats, memória e arquivos ficam no seu Mac e não há conta do Arden; o servidor do agente escuta em 127.0.0.1.",
          "As solicitações ao modelo e o contexto que uma tarefa precisa vão por padrão para a OpenAI pela sua conta do ChatGPT; o README cita o llama.cpp local, e o FAQ diz que modelos no seu Mac estão a caminho.",
          "O Arden pode enviar e-mails, alterar arquivos e executar comandos; segundo o projeto, a frequência com que ele pergunta antes depende de um modo de aprovação que você escolhe por chat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Arden",
        "content": [
          "**Baixe o Arden no site do projeto.** O site oferece uma imagem de disco de cerca de 164 MB para Macs com Apple silicon e macOS 14 ou superior; o README também descreve a compilação a partir do código-fonte com Bun, just e Node.js."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[fromarden.com](https://fromarden.com)"
          },
          {
            "Item": "Download para Mac",
            "Link": "[Download para Mac](https://fromarden.com/download)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/arden-hq/arden#readme)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/arden-hq/arden)"
          },
          {
            "Item": "Feed de versões",
            "Link": "[Feed de versões](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "Segundo o site, o Arden é gratuito e usa o plano do ChatGPT que você já tem, qualquer plano serve. Os termos dizem que a OpenAI pode alterar ou encerrar esse tipo de acesso a qualquer momento. O projeto menciona uma nuvem Arden opcional e paga como plano futuro."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Arden"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Arden": "2.8.2"
          },
          {
            "Atributo": "Publicada em",
            "Arden": "15 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Arden": "Último commit em 18 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Arden": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Arden": "macOS 14 ou superior, Apple silicon"
          },
          {
            "Atributo": "Preço",
            "Arden": "Grátis; usa seu plano do ChatGPT"
          },
          {
            "Atributo": "Criador",
            "Arden": "Timur Ganiev (segundo a política de privacidade)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "O que o Arden faz",
        "content": [
          "**O Arden é um app para Mac, um servidor de agente e um app complementar para iPhone para entregar trabalho a um assistente que continua entre as conversas.** Segundo o README, cada projeto ou área vive em um Space com memória e instruções próprias, as Tasks continuam rodando após reinicializações até cumprirem seus critérios de conclusão, e as Automations rodam em um horário ou quando e-mail, agenda ou notificações mudam.",
          "O README também descreve o Aside, uma sobreposição acionada por atalho que transcreve seu microfone e o áudio do Mac a partir do macOS 14.2 e pode ver sua tela quando anexada, além de um navegador integrado, um terminal ao vivo, apps nativos do Mac, Google Workspace e MCP. Segundo o README, a memória é uma wiki local em Markdown."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "Modelos e para onde vão os dados",
        "content": [
          "**Por padrão o modelo não é local: segundo a política de privacidade, suas mensagens e o contexto que uma tarefa precisa vão para a OpenAI pela sua própria conta do ChatGPT.** A mesma política diz que chats, memória, arquivos e configurações ficam no seu Mac. O README cita o llama.cpp local entre os modelos conectáveis, e a documentação do servidor mostra um exemplo de configuração com llama.cpp e recomenda pelo menos 32.768 tokens de contexto para um modelo local.",
          "O FAQ do site diz que, por enquanto, o app usa os modelos do seu plano do ChatGPT e que o suporte a modelos no seu próprio Mac está a caminho. A PromptQuorum não instalou o Arden nem executou um modelo com ele."
        ],
        "columns": [
          "Parte",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Parte": "Servidor do agente",
            "O que o projeto diz": "Escuta em 127.0.0.1; estado em SQLite"
          },
          {
            "Parte": "Memória",
            "O que o projeto diz": "Wiki local em Markdown no seu Mac"
          },
          {
            "Parte": "Modelo padrão",
            "O que o projeto diz": "Login do ChatGPT, via OpenAI"
          },
          {
            "Parte": "Outros provedores",
            "O que o projeto diz": "OpenAI, Anthropic, Gemini, OpenRouter"
          },
          {
            "Parte": "Modelo local",
            "O que o projeto diz": "llama.cpp no README; app: a caminho"
          },
          {
            "Parte": "Acesso ao Google",
            "O que o projeto diz": "Pelo seu próprio projeto do Google Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, aprovações e limites",
        "content": [
          "**Segundo o projeto, chats, memória, arquivos, configurações e tokens de login ficam armazenados no seu Mac, sem conta do Arden e sem um servidor do Arden que os guarde.** A política de privacidade então lista o que sai do Mac."
        ],
        "items": [
          "Suas mensagens e o contexto da tarefa vão para a OpenAI pela sua conta do ChatGPT; serviços conectados, como o Google, recebem o que a tarefa precisa, diretamente do seu Mac.",
          "O provedor de busca e os sites visitados veem as buscas na web e as páginas que o Arden acessa; as verificações de atualização vão para o provedor de distribuição de software do projeto.",
          "Segundo a política, os relatórios de erro são opcionais e só são enviados quando você aperta enviar; ela lista o conteúdo, incluindo capturas de tela da janela do Arden.",
          "O Arden pode enviar e-mails, alterar arquivos, executar comandos e navegar na web; segundo os termos, a frequência com que ele pergunta antes depende do modo de aprovação escolhido, e você é responsável pelas ações que permitir.",
          "A PromptQuorum não inspecionou o tráfego de rede nem verificou essas afirmações."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden e alternativas",
        "content": [
          "Estes assistentes e agentes para Mac também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Arden",
            "Escolha se": "Você quer um assistente gratuito Apache-2.0 para Mac com seu plano do ChatGPT",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Sentient OS](/pt/power-local-llm/sentient-os-review)",
            "Escolha se": "Você quer um assistente para Mac com modelo embutido no dispositivo",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Escolha se": "Você quer memória em Markdown de e-mails e reuniões, modelo local ou hospedado",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Atomic Bot](/pt/power-local-llm/atomic-bot-review)",
            "Escolha se": "Você quer um agente de desktop local ou na nuvem",
            "Preço": "Freemium; PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Arden é gratuito?",
            "a": "Sim, segundo o projeto: o app é gratuito e open source com licença Apache-2.0. Ele usa o plano do ChatGPT que você já tem e suas solicitações contam para os limites desse plano; segundo os termos, a OpenAI pode alterar ou encerrar esse acesso a qualquer momento."
          },
          {
            "q": "Quais modelos o Arden pode usar?",
            "a": "Segundo o README, login do ChatGPT, OpenAI, Anthropic, Google Gemini, OpenRouter, llama.cpp local ou qualquer endpoint compatível com a OpenAI. O FAQ do site diz que, por enquanto, o app usa os modelos do seu plano do ChatGPT e que modelos no seu próprio Mac estão a caminho; por isso, confira o app atual antes de contar com um modelo local."
          },
          {
            "q": "O Arden age sem perguntar?",
            "a": "Segundo o FAQ, só até onde você permitir: cada chat pode perguntar sempre, perguntar apenas na dúvida ou nunca perguntar. Os termos acrescentam que o Arden pode realizar ações reais, como enviar e-mails e executar comandos, e que você é responsável pelas ações que permitir."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Arden serve para usuários de Mac com Apple silicon que querem um assistente gratuito e open source que trabalhe em seus arquivos, e-mails e agenda, que aceitam usar o plano do ChatGPT como modelo e que querem o servidor do agente e a memória no próprio computador.",
          "As ressalvas: o caminho padrão até o modelo envia suas mensagens e o contexto da tarefa para a OpenAI, os modelos locais constam no README mas o site os descreve como a caminho, só funciona no Mac, o projeto é jovem (o repositório foi criado em novembro de 2026), o assistente pode realizar ações reais e a PromptQuorum não o testou na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Arden](https://fromarden.com) — página do produto e download.",
          "[FAQ](https://fromarden.com/faq) — modelos, custo, plataformas, dados.",
          "[Política de privacidade](https://fromarden.com/privacy) — o que fica no Mac e o que sai dele.",
          "[Termos de serviço](https://fromarden.com/terms) — licença, ações do Arden, modos de aprovação.",
          "[Repositório do GitHub e README](https://github.com/arden-hq/arden) — funções, provedores de modelos, compilação a partir do código-fonte.",
          "[Documentação dos provedores de modelos](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — configurações do llama.cpp e do OpenRouter.",
          "[Feed de versões](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — versão 2.8.2 e data de publicação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Sentient OS](/pt/power-local-llm/sentient-os-review) — um assistente no dispositivo para Mac.",
          "[Análise do Rowboat](/pt/power-local-llm/rowboat-review) — um colega de IA open source com memória em Markdown.",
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
    "heroImage": "/images/arden-review-hero-ar.webp",
    "title": "مراجعة Arden: مساعد شخصي بالذكاء الاصطناعي مفتوح المصدر لأجهزة Mac بمعالج Apple silicon",
    "seoTitle": "مراجعة Arden: مساعد ذكاء اصطناعي مفتوح المصدر لـ Mac",
    "intro": "Arden مساعد شخصي مجاني برخصة Apache-2.0 لأجهزة Mac بمعالج Apple silicon. تعطيه هدفًا فيعمل في ملفاتك وتطبيقاتك وحساباتك المتصلة، حتى بين المحادثات. بحسب المشروع، يبقى خادم الوكيل والمحادثات والذاكرة على جهاز Mac الخاص بك، بينما يُستدعى النموذج افتراضيًا عبر خطة ChatGPT الخاصة بك. تتناول هذه المراجعة ما يعمل وأين، والخصوصية، والموافقات، والحدود.",
    "metaDescription": "Arden مساعد مجاني برخصة Apache-2.0 لـ Mac. بحسب المشروع تبقى المحادثات والذاكرة على الجهاز، والنماذج عبر خطة ChatGPT، وllama.cpp المحلي موثَّق.",
    "twitterDescription": "مراجعة Arden: مساعد شخصي مجاني برخصة Apache-2.0 لأجهزة Mac بمعالج Apple silicon؛ البيانات على الجهاز بحسب المشروع، والنماذج عبر خطة ChatGPT، وllama.cpp المحلي موثَّق. دون اختبار عملي.",
    "audience": "مستخدمو Mac والمطورون الذين يريدون مساعدًا مفتوح المصدر يعمل في ملفاتهم وبريدهم وتقويمهم، ويحتاجون إلى معرفة ما يبقى على الجهاز وأي نموذج يستخدم وما يستطيع فعله دون سؤال.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "مراجعة arden",
      "arden مساعد شخصي mac",
      "مساعد ذكاء اصطناعي مفتوح المصدر mac",
      "arden خطة chatgpt",
      "arden llama.cpp نموذج محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden مساعد شخصي مجاني برخصة Apache-2.0 لأجهزة Mac بمعالج Apple silicon يعمل على الأهداف في ملفاتك وتطبيقاتك وحساباتك المتصلة؛ بحسب المشروع يبقى خادم الوكيل والمحادثات والذاكرة والملفات على جهاز Mac الخاص بك، بينما تذهب طلبات النموذج افتراضيًا إلى OpenAI عبر حساب ChatGPT الخاص بك.** كما يذكر README نموذج llama.cpp المحلي ضمن النماذج القابلة للربط، لكن الأسئلة الشائعة في الموقع تقول إن دعم النماذج التي تعمل على جهاز Mac الخاص بك قادم. تعتمد هذه المراجعة على المستودع والموقع، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Arden نموذج الذكاء الاصطناعي محليًا؟",
        "answer": "جزئيًا فقط، بحسب المشروع. يعمل خادم الوكيل والمحادثات والذاكرة ويُخزَّن كل ذلك على جهاز Mac الخاص بك، لكن طلبات النموذج تذهب افتراضيًا إلى OpenAI عبر حساب ChatGPT الخاص بك. يذكر README نموذج llama.cpp المحلي وأي نقطة اتصال متوافقة مع OpenAI ضمن النماذج القابلة للربط، بينما تقول الأسئلة الشائعة في الموقع إن النماذج التي تعمل على جهاز Mac الخاص بك لا تزال قادمة.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة Apache-2.0؛ بحسب الموقع يستخدم خطة ChatGPT التي لديك بالفعل.",
          "جهاز Mac بمعالج Apple silicon ونظام macOS 14 أو أحدث؛ بحسب المشروع لا يتوفر Windows وLinux بعد.",
          "آخر إصدار اطلعنا عليه: 2.8.2، نُشر في 15 ديسمبر 2026."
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
        "label": "الحصول على Arden",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-arden"
      },
      {
        "label": "النماذج والبيانات",
        "anchor": "models-and-data"
      },
      {
        "label": "الخصوصية والموافقات والحدود",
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
            "text": "Arden مساعد شخصي مجاني ومفتوح المصدر لأجهزة Mac بمعالج Apple silicon يعمل في ملفاتك وتطبيقاتك وحساباتك ويواصل المهام أثناء غيابك."
          },
          {
            "type": "plain-terms",
            "text": "تعطي Arden هدفًا في محادثة. يستطيع قراءة الملفات واستخدام متصفح وطرفية والعمل في البريد والتقويم، بينما يجيب نموذج ويقرر الخطوات. يُستدعى النموذج افتراضيًا عبر حساب ChatGPT الخاص بك؛ وبحسب المشروع تبقى محادثاتك وذاكرتك على الـ Mac."
          }
        ],
        "items": [
          "تطبيق سطح مكتب مجاني برخصة Apache-2.0 لأجهزة Mac بمعالج Apple silicon ونظام macOS 14 أو أحدث؛ بحسب المشروع لا يتوفر Windows وLinux بعد.",
          "بحسب سياسة الخصوصية، تُخزَّن المحادثات والذاكرة والملفات على جهاز Mac الخاص بك ولا يوجد حساب Arden؛ ويستمع خادم الوكيل على 127.0.0.1.",
          "تذهب طلبات النموذج والسياق الذي تحتاجه المهمة افتراضيًا إلى OpenAI عبر حساب ChatGPT الخاص بك؛ يذكر README نموذج llama.cpp المحلي، بينما تقول الأسئلة الشائعة إن النماذج على جهاز Mac الخاص بك قادمة.",
          "يستطيع Arden إرسال البريد وتغيير الملفات وتنفيذ الأوامر؛ وبحسب المشروع يعتمد عدد مرات سؤاله مسبقًا على وضع موافقة تختاره لكل محادثة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Arden",
        "content": [
          "**نزّل Arden من موقع المشروع.** يقدّم الموقع صورة قرص بحجم نحو 164 ميغابايت لأجهزة Mac بمعالج Apple silicon ونظام macOS 14 أو أحدث؛ كما يشرح README البناء من الشيفرة المصدرية باستخدام Bun وjust وNode.js."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[fromarden.com](https://fromarden.com)"
          },
          {
            "العنصر": "تنزيل Mac",
            "الرابط": "[تنزيل Mac](https://fromarden.com/download)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://github.com/arden-hq/arden#readme)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/arden-hq/arden)"
          },
          {
            "العنصر": "خلاصة الإصدارات",
            "الرابط": "[خلاصة الإصدارات](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "بحسب الموقع، Arden مجاني ويستخدم خطة ChatGPT التي لديك بالفعل، وأي خطة تصلح. تقول الشروط إن OpenAI قد تغيّر هذا النوع من الوصول أو تنهيه في أي وقت. ويذكر المشروع سحابة Arden اختيارية مدفوعة كخطة مستقبلية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Arden"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Arden": "2.8.2"
          },
          {
            "الخاصية": "تاريخ النشر",
            "Arden": "15 ديسمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "Arden": "آخر commit في 18 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Arden": "Apache-2.0"
          },
          {
            "الخاصية": "المنصة",
            "Arden": "macOS 14 أو أحدث، Apple silicon"
          },
          {
            "الخاصية": "السعر",
            "Arden": "مجاني؛ يستخدم خطة ChatGPT الخاصة بك"
          },
          {
            "الخاصية": "الجهة المطوِّرة",
            "Arden": "Timur Ganiev (بحسب سياسة الخصوصية)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "ما الذي يفعله Arden",
        "content": [
          "**Arden تطبيق Mac وخادم وكيل وتطبيق مرافق لـ iPhone لتسليم العمل إلى مساعد يواصل العمل بين المحادثات.** بحسب README، يعيش كل مشروع أو مجال في Space بذاكرة وتعليمات خاصة به، وتستمر Tasks في العمل عبر إعادة التشغيل حتى تتحقق معايير اكتمالها، وتعمل Automations وفق جدول أو عند تغيّر البريد أو التقويم أو الإشعارات.",
          "ويصف README أيضًا Aside، وهي طبقة تُفتح باختصار لوحة المفاتيح تنسخ نصيًا الميكروفون وصوت الـ Mac اعتبارًا من macOS 14.2 ويمكنها رؤية شاشتك عند إرفاقها، إضافة إلى متصفح مدمج وطرفية مباشرة وتطبيقات Mac الأصلية وGoogle Workspace وMCP. وبحسب README الذاكرة عبارة عن wiki محلي بصيغة Markdown."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "النماذج ووجهة البيانات",
        "content": [
          "**افتراضيًا لا يكون النموذج محليًا: بحسب سياسة الخصوصية، تذهب رسائلك والسياق الذي تحتاجه المهمة إلى OpenAI عبر حساب ChatGPT الخاص بك.** وتقول السياسة نفسها إن المحادثات والذاكرة والملفات والإعدادات تبقى على جهاز Mac الخاص بك. يذكر README نموذج llama.cpp المحلي ضمن النماذج القابلة للربط، ويعرض توثيق الخادم مثال إعدادات لـ llama.cpp وينصح بسياق لا يقل عن 32,768 رمزًا للنموذج المحلي.",
          "تقول الأسئلة الشائعة في الموقع إن التطبيق يستخدم حاليًا نماذج خطة ChatGPT الخاصة بك وإن دعم النماذج على جهاز Mac الخاص بك قادم. لم تثبّت PromptQuorum تطبيق Arden ولم تشغّل نموذجًا به."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "الجزء": "خادم الوكيل",
            "ما يقوله المشروع": "يستمع على 127.0.0.1؛ الحالة في SQLite"
          },
          {
            "الجزء": "الذاكرة",
            "ما يقوله المشروع": "wiki محلي بصيغة Markdown على الـ Mac"
          },
          {
            "الجزء": "النموذج الافتراضي",
            "ما يقوله المشروع": "تسجيل دخول ChatGPT عبر OpenAI"
          },
          {
            "الجزء": "مزودون آخرون",
            "ما يقوله المشروع": "OpenAI وAnthropic وGemini وOpenRouter"
          },
          {
            "الجزء": "نموذج محلي",
            "ما يقوله المشروع": "llama.cpp في README؛ التطبيق: قادم"
          },
          {
            "الجزء": "الوصول إلى Google",
            "ما يقوله المشروع": "عبر مشروع Google Cloud الخاص بك"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والموافقات والحدود",
        "content": [
          "**بحسب المشروع، تُخزَّن المحادثات والذاكرة والملفات والإعدادات ورموز الدخول على جهاز Mac الخاص بك، دون حساب Arden ودون خادم تابع لـ Arden يحتفظ بها.** ثم تسرد سياسة الخصوصية ما يغادر الـ Mac."
        ],
        "items": [
          "تذهب رسائلك وسياق المهمة إلى OpenAI عبر حساب ChatGPT الخاص بك؛ أما الخدمات المتصلة مثل Google فتتلقى ما تحتاجه المهمة مباشرة من جهاز Mac الخاص بك.",
          "يرى مزوّد البحث والمواقع التي يزورها Arden عمليات البحث على الويب والصفحات التي يفتحها؛ وتذهب فحوصات التحديث إلى مزوّد توزيع البرمجيات التابع للمشروع.",
          "بحسب السياسة، تقارير الأخطاء اختيارية ولا تُرسل إلا عند الضغط على إرسال؛ وتسرد محتواها، بما في ذلك لقطات شاشة لنافذة Arden.",
          "يستطيع Arden إرسال البريد وتغيير الملفات وتنفيذ الأوامر وتصفح الويب؛ وبحسب الشروط يعتمد عدد مرات سؤاله مسبقًا على وضع الموافقة الذي تختاره، وأنت مسؤول عن الإجراءات التي تسمح بها.",
          "لم تفحص PromptQuorum حركة الشبكة ولم تتحقق من هذه الأقوال."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden مقابل البدائل",
        "content": [
          "هذه المساعدات والوكلاء لأجهزة Mac موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Arden",
            "اخترها عندما": "تريد مساعد Mac مجانيًا برخصة Apache-2.0 عبر خطة ChatGPT",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Sentient OS](/ar/power-local-llm/sentient-os-review)",
            "اخترها عندما": "تريد مساعد Mac بنموذج مدمج على الجهاز",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "اخترها عندما": "تريد ذاكرة Markdown للبريد والاجتماعات بنموذج محلي أو مستضاف",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Atomic Bot](/ar/power-local-llm/atomic-bot-review)",
            "اخترها عندما": "تريد وكيل سطح مكتب محليًا أو سحابيًا",
            "السعر": "فريميوم؛ PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Arden مجاني؟",
            "a": "نعم، بحسب المشروع: التطبيق مجاني ومفتوح المصدر برخصة Apache-2.0. يستخدم خطة ChatGPT التي لديك بالفعل وتُحتسب طلباتك ضمن حدود تلك الخطة؛ وبحسب الشروط قد تغيّر OpenAI هذا الوصول أو تنهيه في أي وقت."
          },
          {
            "q": "ما النماذج التي يستطيع Arden استخدامها؟",
            "a": "بحسب README: تسجيل دخول ChatGPT وOpenAI وAnthropic وGoogle Gemini وOpenRouter وllama.cpp المحلي أو أي نقطة اتصال متوافقة مع OpenAI. وتقول الأسئلة الشائعة في الموقع إن التطبيق يستخدم حاليًا نماذج خطة ChatGPT الخاصة بك وإن النماذج على جهاز Mac الخاص بك قادمة، لذا تحقق من التطبيق الحالي قبل الاعتماد على نموذج محلي."
          },
          {
            "q": "هل يتصرف Arden دون سؤال؟",
            "a": "بحسب الأسئلة الشائعة، بالقدر الذي تسمح به فقط: يمكن لكل محادثة أن تسأل في كل مرة أو عند الشك فقط أو ألا تسأل أبدًا. وتضيف الشروط أن Arden يستطيع تنفيذ إجراءات حقيقية مثل إرسال البريد وتنفيذ الأوامر، وأنك مسؤول عن الإجراءات التي تسمح بها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Arden مستخدمي Mac بمعالج Apple silicon الذين يريدون مساعدًا مجانيًا ومفتوح المصدر يعمل في ملفاتهم وبريدهم وتقويمهم، ولا يمانعون استخدام خطة ChatGPT نموذجًا، ويريدون بقاء خادم الوكيل والذاكرة على حاسوبهم.",
          "التحفظات: المسار الافتراضي إلى النموذج يرسل رسائلك وسياق المهمة إلى OpenAI، والنماذج المحلية مذكورة في README لكن الموقع يصفها بأنها قادمة، ويعمل على Mac فقط، والمشروع حديث (أُنشئ المستودع في نوفمبر 2026)، ويستطيع المساعد تنفيذ إجراءات حقيقية، ولم تختبره PromptQuorum عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Arden](https://fromarden.com) — صفحة المنتج والتنزيل.",
          "[الأسئلة الشائعة](https://fromarden.com/faq) — النماذج والتكلفة والمنصات والبيانات.",
          "[سياسة الخصوصية](https://fromarden.com/privacy) — ما يبقى على الـ Mac وما يغادره.",
          "[شروط الخدمة](https://fromarden.com/terms) — الرخصة وإجراءات Arden وأوضاع الموافقة.",
          "[مستودع GitHub وREADME](https://github.com/arden-hq/arden) — الميزات ومزودو النماذج والبناء من المصدر.",
          "[توثيق مزودي النماذج](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — إعدادات llama.cpp وOpenRouter.",
          "[خلاصة الإصدارات](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — الإصدار 2.8.2 وتاريخ النشر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Sentient OS](/ar/power-local-llm/sentient-os-review) — مساعد على الجهاز لأجهزة Mac.",
          "[مراجعة Rowboat](/ar/power-local-llm/rowboat-review) — زميل ذكاء اصطناعي مفتوح المصدر بذاكرة Markdown.",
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
    "heroImage": "/images/arden-review-hero-ko.webp",
    "title": "Arden 리뷰: Apple silicon Mac용 오픈소스 AI 개인 비서",
    "seoTitle": "Arden 리뷰: Mac용 오픈소스 AI 비서",
    "intro": "Arden은 Apple silicon Mac용 무료 Apache-2.0 라이선스 개인 비서입니다. 목표를 주면 대화 사이에도 파일, 앱, 연결된 계정에서 작업합니다. 프로젝트에 따르면 에이전트 서버, 대화, 메모리는 Mac에 남고, 모델은 기본적으로 본인의 ChatGPT 요금제를 통해 호출됩니다. 이 리뷰는 무엇이 어디서 실행되는지, 개인정보 보호, 승인, 한계를 다룹니다.",
    "metaDescription": "Arden은 Mac용 무료 Apache-2.0 비서입니다. 프로젝트에 따르면 대화와 메모리는 Mac에 남고 모델은 ChatGPT 요금제로 호출되며 로컬 llama.cpp가 문서화되어 있습니다.",
    "twitterDescription": "Arden 리뷰: Apple silicon Mac용 무료 Apache-2.0 개인 비서. 프로젝트에 따르면 데이터는 Mac에 남고 모델은 ChatGPT 요금제로 호출. 로컬 llama.cpp 문서화. 직접 테스트하지 않음.",
    "audience": "파일, 메일, 캘린더에서 작업하는 오픈소스 비서를 찾는 Mac 사용자와 개발자로, 무엇이 컴퓨터에 남는지, 어떤 모델을 쓰는지, 묻지 않고 무엇을 할 수 있는지 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arden review",
    "targetKeywords": [
      "arden 리뷰",
      "arden 개인 비서 mac",
      "오픈소스 ai 비서 mac",
      "arden chatgpt 요금제",
      "arden llama.cpp 로컬 모델"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arden은 Apple silicon Mac용 무료 Apache-2.0 라이선스 개인 비서로, 파일, 앱, 연결된 계정에서 목표에 맞춰 작업합니다. 프로젝트에 따르면 에이전트 서버, 대화, 메모리, 파일은 Mac에 남고, 모델 요청은 기본적으로 본인의 ChatGPT 계정을 통해 OpenAI로 전송됩니다.** README는 연결 가능한 모델로 로컬 llama.cpp도 언급하지만, 웹사이트 FAQ는 본인 Mac에서 실행되는 모델 지원이 준비 중이라고 밝힙니다. 이 리뷰는 저장소와 웹사이트를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Arden의 AI 모델은 로컬에서 실행됩니까?",
        "answer": "프로젝트에 따르면 일부만 그렇습니다. 에이전트 서버, 대화, 메모리는 Mac에서 실행되고 저장되지만, 모델 요청은 기본적으로 본인의 ChatGPT 계정을 통해 OpenAI로 전송됩니다. README는 연결 가능한 모델로 로컬 llama.cpp와 OpenAI 호환 엔드포인트를 언급하지만, 웹사이트 FAQ는 본인 Mac에서 실행되는 모델이 아직 준비 중이라고 밝힙니다.",
        "bullets": [
          "Apache-2.0 무료 오픈소스이며, 웹사이트에 따르면 이미 가지고 있는 ChatGPT 요금제를 사용합니다.",
          "macOS 14 이상의 Apple silicon Mac이 필요하며, 프로젝트에 따르면 Windows와 Linux는 아직 지원하지 않습니다.",
          "확인한 최신 릴리스: 2.8.2(2026년 12월 15일 공개)."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Arden 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-arden"
      },
      {
        "label": "모델과 데이터",
        "anchor": "models-and-data"
      },
      {
        "label": "개인정보, 승인, 한계",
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
            "text": "Arden은 Apple silicon Mac용 무료 오픈소스 개인 비서로, 파일, 앱, 계정에서 작업하며 자리를 비운 동안에도 작업을 이어갑니다."
          },
          {
            "type": "plain-terms",
            "text": "대화에서 Arden에게 목표를 줍니다. 파일을 읽고, 브라우저와 터미널을 사용하며, 메일과 캘린더에서 작업할 수 있고, 모델이 응답하고 단계를 정합니다. 모델은 기본적으로 ChatGPT 계정을 통해 호출되며, 프로젝트에 따르면 대화와 메모리는 Mac에 남습니다."
          }
        ],
        "items": [
          "macOS 14 이상의 Apple silicon Mac용 무료 Apache-2.0 데스크톱 앱이며, 프로젝트에 따르면 Windows와 Linux는 아직 지원하지 않습니다.",
          "개인정보 처리방침에 따르면 대화, 메모리, 파일은 Mac에 저장되고 Arden 계정은 없으며, 에이전트 서버는 127.0.0.1에서 대기합니다.",
          "모델 요청과 작업에 필요한 컨텍스트는 기본적으로 ChatGPT 계정을 통해 OpenAI로 전송됩니다. README는 로컬 llama.cpp를 언급하고, FAQ는 본인 Mac의 모델이 준비 중이라고 밝힙니다.",
          "Arden은 이메일 전송, 파일 변경, 명령 실행을 할 수 있으며, 프로젝트에 따르면 사전에 묻는 빈도는 대화별로 고르는 승인 모드에 따라 달라집니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Arden 받기",
        "content": [
          "**Arden은 프로젝트 웹사이트에서 내려받습니다.** 사이트는 macOS 14 이상의 Apple silicon Mac용으로 약 164 MB 디스크 이미지를 제공하며, README에는 Bun, just, Node.js로 소스에서 빌드하는 방법도 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[fromarden.com](https://fromarden.com)"
          },
          {
            "항목": "Mac 다운로드",
            "링크": "[Mac 다운로드](https://fromarden.com/download)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/arden-hq/arden/blob/main/LICENSE)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/arden-hq/arden#readme)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/arden-hq/arden)"
          },
          {
            "항목": "버전 피드",
            "링크": "[버전 피드](https://downloads.fromarden.com/mac/latest/latest-mac.yml)"
          }
        ],
        "note": "웹사이트에 따르면 Arden은 무료이며 이미 가지고 있는 ChatGPT 요금제를 사용하고, 어떤 요금제든 가능합니다. 이용약관은 OpenAI가 이러한 접근을 언제든 변경하거나 종료할 수 있다고 밝힙니다. 프로젝트는 향후 계획으로 선택형 유료 Arden 클라우드를 언급합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Arden"
        ],
        "rows": [
          {
            "항목": "버전",
            "Arden": "2.8.2"
          },
          {
            "항목": "공개일",
            "Arden": "2026년 12월 15일"
          },
          {
            "항목": "최종 업데이트",
            "Arden": "최신 커밋 2026년 12월 18일"
          },
          {
            "항목": "라이선스",
            "Arden": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Arden": "macOS 14 이상, Apple silicon"
          },
          {
            "항목": "가격",
            "Arden": "무료, ChatGPT 요금제 사용"
          },
          {
            "항목": "개발자",
            "Arden": "Timur Ganiev(개인정보 처리방침 기준)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-arden",
        "title": "Arden의 기능",
        "content": [
          "**Arden은 대화 사이에도 작업을 이어가는 비서에게 일을 맡기기 위한 Mac 앱, 에이전트 서버, iPhone 동반 앱입니다.** README에 따르면 각 프로젝트나 영역은 고유한 메모리와 지침을 가진 Space에 있고, Tasks는 완료 조건이 충족될 때까지 재시작 후에도 계속 실행되며, Automations는 일정에 따라 또는 메일, 캘린더, 알림이 바뀔 때 실행됩니다.",
          "README는 Aside도 설명합니다. 단축키로 여는 오버레이로, macOS 14.2 이상에서 마이크와 Mac 오디오를 받아 적고 첨부하면 화면도 볼 수 있습니다. 그 밖에 내장 브라우저, 실시간 터미널, 네이티브 Mac 앱, Google Workspace, MCP가 있습니다. README에 따르면 메모리는 로컬 Markdown 위키입니다."
        ]
      },
      "details": {
        "id": "models-and-data",
        "title": "모델과 데이터의 이동 경로",
        "content": [
          "**기본적으로 모델은 로컬이 아닙니다. 개인정보 처리방침에 따르면 메시지와 작업에 필요한 컨텍스트는 본인의 ChatGPT 계정을 통해 OpenAI로 전송됩니다.** 같은 방침은 대화, 메모리, 파일, 설정이 Mac에 남는다고 밝힙니다. README는 연결 가능한 모델로 로컬 llama.cpp를 언급하고, 서버 문서에는 llama.cpp 설정 예시가 있으며 로컬 모델에는 최소 32,768 토큰의 컨텍스트를 권장합니다.",
          "웹사이트 FAQ는 현재 앱이 ChatGPT 요금제의 모델을 사용하며 본인 Mac에서 실행되는 모델 지원은 준비 중이라고 밝힙니다. PromptQuorum은 Arden을 설치하지 않았고 모델을 실행해 보지도 않았습니다."
        ],
        "columns": [
          "부분",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "부분": "에이전트 서버",
            "프로젝트의 설명": "127.0.0.1에서 대기, 상태는 SQLite"
          },
          {
            "부분": "메모리",
            "프로젝트의 설명": "Mac의 로컬 Markdown 위키"
          },
          {
            "부분": "기본 모델",
            "프로젝트의 설명": "ChatGPT 로그인(OpenAI 경유)"
          },
          {
            "부분": "다른 제공자",
            "프로젝트의 설명": "OpenAI, Anthropic, Gemini, OpenRouter"
          },
          {
            "부분": "로컬 모델",
            "프로젝트의 설명": "README에 llama.cpp, 앱은 준비 중"
          },
          {
            "부분": "Google 접근",
            "프로젝트의 설명": "본인의 Google Cloud 프로젝트 경유"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 승인, 한계",
        "content": [
          "**프로젝트에 따르면 대화, 메모리, 파일, 설정, 로그인 토큰은 Mac에 저장되며, Arden 계정도 이를 보관하는 Arden 서버도 없습니다.** 개인정보 처리방침은 이어서 Mac을 벗어나는 항목을 나열합니다."
        ],
        "items": [
          "메시지와 작업 컨텍스트는 ChatGPT 계정을 통해 OpenAI로 전송되며, Google 같은 연결 서비스는 작업에 필요한 내용을 Mac에서 직접 받습니다.",
          "Arden의 웹 검색과 방문 페이지는 검색 제공자와 해당 사이트에 보이며, 업데이트 확인은 프로젝트의 소프트웨어 배포 제공자로 전송됩니다.",
          "방침에 따르면 버그 보고는 선택 사항이며 보내기를 눌렀을 때만 전송됩니다. 내용으로는 Arden 창의 스크린샷 등이 나열되어 있습니다.",
          "Arden은 이메일 전송, 파일 변경, 명령 실행, 웹 탐색을 할 수 있으며, 이용약관에 따르면 사전에 묻는 빈도는 선택한 승인 모드에 따라 달라지고 허용한 작업에 대한 책임은 사용자에게 있습니다.",
          "PromptQuorum은 네트워크 트래픽을 검사하지 않았고 이러한 설명을 검증하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Arden과 대안 비교",
        "content": [
          "다음 Mac용 비서와 에이전트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Arden",
            "이럴 때 선택": "ChatGPT 요금제로 쓰는 무료 Apache-2.0 Mac 비서를 원할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Sentient OS](/ko/power-local-llm/sentient-os-review)",
            "이럴 때 선택": "온디바이스 모델이 내장된 Mac 비서를 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "이럴 때 선택": "메일과 회의의 Markdown 메모리(로컬/호스팅 모델)를 원할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Atomic Bot](/ko/power-local-llm/atomic-bot-review)",
            "이럴 때 선택": "로컬 또는 클라우드에서 도는 데스크톱 에이전트를 원할 때",
            "가격": "프리미엄, PolyForm Noncommercial"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Arden은 무료입니까?",
            "a": "네, 프로젝트에 따르면 앱은 무료이며 Apache-2.0 오픈소스입니다. 이미 가지고 있는 ChatGPT 요금제를 사용하고 요청은 해당 요금제의 한도에 포함됩니다. 이용약관에 따르면 OpenAI는 이 접근을 언제든 변경하거나 종료할 수 있습니다."
          },
          {
            "q": "Arden은 어떤 모델을 쓸 수 있습니까?",
            "a": "README에 따르면 ChatGPT 로그인, OpenAI, Anthropic, Google Gemini, OpenRouter, 로컬 llama.cpp 또는 OpenAI 호환 엔드포인트입니다. 웹사이트 FAQ는 현재 앱이 ChatGPT 요금제의 모델을 사용하며 본인 Mac의 모델은 준비 중이라고 밝히므로, 로컬 모델에 의존하기 전에 현재 앱을 확인하십시오."
          },
          {
            "q": "Arden은 묻지 않고 행동합니까?",
            "a": "FAQ에 따르면 허용한 범위에서만 그렇습니다. 각 대화는 매번 묻기, 확실하지 않을 때만 묻기, 묻지 않기 중에서 고를 수 있습니다. 이용약관은 Arden이 이메일 전송이나 명령 실행 같은 실제 작업을 할 수 있으며 허용한 작업에 대한 책임은 사용자에게 있다고 덧붙입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Arden은 파일, 메일, 캘린더에서 작업하는 무료 오픈소스 비서를 원하고, ChatGPT 요금제를 모델로 쓰는 데 거부감이 없으며, 에이전트 서버와 메모리를 자신의 컴퓨터에 두고 싶은 Apple silicon Mac 사용자에게 맞습니다.",
          "유의할 점: 기본 모델 경로는 메시지와 작업 컨텍스트를 OpenAI로 보내고, 로컬 모델은 README에 있지만 웹사이트에서는 준비 중이라고 하며, Mac 전용이고, 프로젝트가 새롭고(저장소는 2026년 11월 생성), 비서가 실제 작업을 할 수 있으며, PromptQuorum은 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Arden 웹사이트](https://fromarden.com) — 제품 페이지와 다운로드.",
          "[FAQ](https://fromarden.com/faq) — 모델, 비용, 플랫폼, 데이터.",
          "[개인정보 처리방침](https://fromarden.com/privacy) — Mac에 남는 것과 벗어나는 것.",
          "[이용약관](https://fromarden.com/terms) — 라이선스, Arden의 작업, 승인 모드.",
          "[GitHub 저장소와 README](https://github.com/arden-hq/arden) — 기능, 모델 제공자, 소스 빌드.",
          "[모델 제공자 문서](https://github.com/arden-hq/arden/blob/main/apps/server/docs/providers.md) — llama.cpp와 OpenRouter 설정.",
          "[버전 피드](https://downloads.fromarden.com/mac/latest/latest-mac.yml) — 버전 2.8.2와 공개일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Sentient OS 리뷰](/ko/power-local-llm/sentient-os-review) — Mac용 온디바이스 비서.",
          "[Rowboat 리뷰](/ko/power-local-llm/rowboat-review) — Markdown 메모리를 가진 오픈소스 AI 동료.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
