// Laya Review: open-source, local-first AI notification command center for work tools (Slack, Gmail, GitHub, Jira, Linear, Notion, Outlook, Calendar, Bitbucket, Trello); local models via Ollama or LM Studio, or cloud models with your own keys
// Slug: laya-review
// Project: aayushch/laya (laya.aay.sh). Not the other projects named "laya".
// Facts read 2026-12-23 from the aayushch/laya README, the GitHub API and releases, laya.aay.sh, its privacy policy and terms. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest release v3.2.1 and latest commit on 2026-12-22, 1 day before 2026-12-23).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-en.webp",
    "title": "Laya Review: Local-First AI Command Center for Work Notifications",
    "seoTitle": "Laya Review: Local-First AI Work Inbox with Ollama",
    "intro": "Laya is an open-source desktop app that gathers notifications from work tools such as Slack, Gmail, GitHub and Jira, lets AI agents research them and stages replies and actions that you approve or dismiss. It runs on local models through Ollama or LM Studio, or on cloud models with your own API keys. This review covers installation, models, data handling and alternatives.",
    "metaDescription": "Laya is an Apache-2.0 AI command center for Slack, Gmail, GitHub and Jira notifications that stages actions you approve. Ollama, LM Studio or cloud models.",
    "twitterDescription": "Laya review: an open-source, local-first AI command center for work notifications; Ollama, LM Studio or cloud models.",
    "audience": "Professionals who handle many work notifications, want AI to prepare replies and actions that they approve, and are willing to connect work accounts to a desktop app.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "laya review",
      "laya ollama",
      "ai notification command center",
      "local-first ai work inbox",
      "laya lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya is a free, Apache-2.0-licensed desktop app that collects notifications from your work tools, lets AI agents research them and prepares actions that you approve, and it can run on local models through Ollama and LM Studio as well as on cloud models.** The latest release is v3.2.1 from 22 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Laya work with local models?",
        "answer": "Yes, according to the README, which lists Ollama and LM Studio as local LLM options, cloud models from Anthropic, OpenAI and Google with your own API keys, and any OpenAI-compatible endpoint through LiteLLM. The privacy policy says that with fully local models no data leaves your machine via Laya.",
        "bullets": [
          "Free and open source under Apache-2.0.",
          "Desktop installers for macOS, Windows and Linux; the website describes it as a desktop-only app.",
          "It needs connections to your work accounts, and its privacy policy says bundled components may send anonymous telemetry."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Laya",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Setup",
        "anchor": "local-setup"
      },
      {
        "label": "How to Set Up Laya",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "Laya is an open-source desktop app that pulls notifications from work tools into one feed, researches them with AI agents and stages \"Action Cards\" that you approve or dismiss."
          },
          {
            "type": "plain-terms",
            "text": "You install the desktop app, point it at Ollama or LM Studio or add a cloud API key, connect tools such as Slack, Gmail or Jira, and then review the cards it prepares instead of reading every notification yourself."
          }
        ],
        "items": [
          "Install: macOS disk image, Windows .msi or .exe, Linux .deb or AppImage; on first run the app sets up its own Python if it needs one and downloads Node.js 24 for the bundled n8n.",
          "Models: Ollama and LM Studio for local use, or Anthropic, OpenAI and Google models with your own keys; other endpoints through LiteLLM.",
          "Sources: Slack, Gmail, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook and Google Calendar.",
          "Features: AI personas, Action Cards with preview before sending, a daily briefing, chat over your events and documents, and a local document index called Corpus.",
          "Status: version 3.2.1 was released on 22 December 2026; the repository's latest commit is from the same day."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Laya. This review rests on the project’s own published pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Laya",
        "content": [
          "**Download the installer for macOS, Windows or Linux from the GitHub releases page, install it, then add a local Ollama or LM Studio endpoint or a cloud API key in the settings.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Laya: Privacy policy](https://laya.aay.sh/privacy.html)"
          },
          {
            "Item": "Documentation",
            "Link": "[Laya: Documentation](https://laya.aay.sh/docs.html)"
          },
          {
            "Item": "Download (macOS, Windows, Linux)",
            "Link": "[Laya Releases](https://github.com/aayushch/laya/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "The README lists a macOS .dmg, a Windows .msi or .exe and a Linux .deb or .AppImage, and says no Python, Node or Rust is needed to run a release build. On first run Laya uses a compatible Python if it finds one and otherwise sets up its own, and it downloads Node.js 24 into a folder under ~/.laya for the bundled n8n. The Windows .exe installer asks for administrator approval, because it also installs the Microsoft Visual C++ Redistributable when that is missing. The README gives no minimum hardware figures; the model you choose decides."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Laya"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Laya": "3.2.1"
          },
          {
            "Attribute": "Last updated",
            "Laya": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "Laya": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Laya": "macOS, Windows, Linux (desktop only)"
          },
          {
            "Attribute": "Local models",
            "Laya": "Ollama, LM Studio and any OpenAI-compatible endpoint (per the README)"
          },
          {
            "Attribute": "Price",
            "Laya": "Free (model usage billed by your provider)"
          },
          {
            "Attribute": "Company",
            "Laya": "Not stated (the privacy policy says no company stands behind it; maintainer: Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Laya Does",
        "content": [
          "**Laya is a notification command center: a desktop app that gathers events from your work tools, classifies and researches them with AI agents, and presents ready-to-approve Action Cards.** The README calls it an open-source, local-first AI notification command center.",
          "It aggregates Gmail, Slack, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook and Google Calendar. An engine routes events to AI personas such as Engineer, Comms, Ops, Sales, HR and Finance, links related cards across platforms, and writes a daily briefing. Approved actions, such as an email reply or a pull-request comment, run only after you confirm them; the website says nothing is sent or changed on your behalf without your explicit approval.",
          "Further features in the README include a chat sidebar over your events and documents, card workspaces where a coding agent such as Claude Code, Gemini CLI or Codex works through approval steps, a Corpus that indexes dropped PDF, Word, Markdown and other files locally, cost tracking with monthly budget caps, and read tools that are also exposed over MCP."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Add a model in the settings: the README names Ollama and LM Studio for local models and Anthropic, OpenAI and Google models with your own API keys, and any OpenAI-compatible endpoint through LiteLLM.**"
        ],
        "columns": [
          "Provider",
          "What the sources say"
        ],
        "rows": [
          {
            "Provider": "Local engines (Ollama, LM Studio)",
            "What the sources say": "The README lists both as local LLM options; the privacy policy says that with fully local models no data leaves your machine via Laya"
          },
          {
            "Provider": "Cloud providers",
            "What the sources say": "The README lists Claude, GPT and Gemini models with your own API keys, and the privacy policy also names OpenRouter"
          },
          {
            "Provider": "Agent backends",
            "What the sources say": "The README says the classification pipeline can run on an installed CLI agent such as Claude Code, Codex, Gemini or Pi instead of an API key"
          },
          {
            "Provider": "Hardware",
            "What the sources say": "The README gives no minimum hardware figures; local model size decides"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Laya",
        "numberedItems": [
          "Download the installer for your system from the GitHub releases page and install it.",
          "On first run, let the app set up Node.js 24 and, if needed, Python.",
          "In Settings, point Laya at a local Ollama or LM Studio endpoint, or add a cloud API key.",
          "Connect your work tools, then review the first Action Cards before approving any."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "The README gives no minimum RAM or GPU figures; a local model sets the real requirement.",
          "macOS (Apple silicon and Intel), Windows and Linux packages are on the release page.",
          "On Windows, upgrading the bundled n8n can take 15 to 30 minutes, according to the README."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Let Laya draft an email reply or a pull-request comment and approve it from the card.",
          "Read the daily briefing instead of opening each tool.",
          "Drop PDF, Word or Markdown files into the Corpus and ask about them in the chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Installing `pip install laya`: that PyPI package is unrelated (README).",
          "A blank window from the Linux AppImage on newer distributions: the README suggests the `.deb` or `.rpm` package.",
          "User reports: open issues say a retired Gemini router model makes events fail, and OpenAI default models will be shut down on 14 January 2027. Check your model names in Settings.",
          "Choosing a cloud provider for sensitive data: parts of your work data go to that provider."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy says Laya itself collects no personal data, has no Laya-operated servers and stores events, cards, chats and settings on your machine under ~/.laya.** What you connect still sends data out."
        ],
        "items": [
          "The policy says Laya sends parts of your work data, such as email content, messages, issue text and calendar details, to the model providers you configure; with a cloud provider that data is covered by that provider's terms.",
          "The policy says the bundled components ChromaDB, n8n, sentence-transformers and the Hugging Face Hub client may send anonymous telemetry to their own maintainers; it says Laya tries to switch this off at startup but that this cannot be guaranteed for every version.",
          "Laya connects to your work accounts with OAuth tokens or API keys that you supply and can act under your identity once you approve an action; the policy says credentials are kept in the operating system credential store.",
          "The policy says there is no company, hosted service or data controller behind Laya, and the terms name no country or operator address, so PromptQuorum found no company or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya vs. Alternatives",
        "content": [
          "These tools also use AI to deal with email and work messages."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Laya",
            "Pick it when": "You want one desktop feed for Slack, Gmail, GitHub and Jira with actions staged for your approval",
            "Price": "Free"
          },
          {
            "Tool": "[Agentic Inbox](/power-local-llm/agentic-inbox-review)",
            "Pick it when": "You want a self-hosted email client with an AI agent that drafts replies",
            "Price": "Free"
          },
          {
            "Tool": "[Inbox Zero](/power-local-llm/inbox-zero-review)",
            "Pick it when": "You want an AI assistant that sorts Gmail or Outlook and pre-drafts replies",
            "Price": "Free trial, then paid"
          },
          {
            "Tool": "[Rowboat](/power-local-llm/rowboat-review)",
            "Pick it when": "You want an AI coworker for email, meetings and projects with a local knowledge graph",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Laya free?",
            "a": "The software is open source under Apache-2.0 and free to run. Model usage is billed by the provider you connect, and local models cost nothing beyond your hardware."
          },
          {
            "q": "Does Laya send emails or messages on its own?",
            "a": "The website says nothing is sent or changed on your behalf without your explicit approval; actions appear as cards with a preview that you approve or dismiss."
          },
          {
            "q": "Is there a mobile app?",
            "a": "The website describes Laya as a desktop-only app for macOS, Windows and Linux."
          },
          {
            "q": "Is it the same as the \"laya\" package on PyPI?",
            "a": "No. The README warns that the PyPI package called laya is unrelated to this app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Laya suits professionals who want one desktop feed for work notifications with AI-staged replies and actions that they approve, and who want the option of local models through Ollama or LM Studio.",
          "The reservations: it needs access to your work accounts, its privacy policy says bundled components may send anonymous telemetry and that data goes to the cloud models you configure, PromptQuorum found no company or country, the project is young."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — features, installation, models and notices.",
          "[Website](https://laya.aay.sh) — positioning, downloads and platforms.",
          "[Privacy policy](https://laya.aay.sh/privacy.html) — data handling, telemetry and providers.",
          "[Releases](https://github.com/aayushch/laya/releases) — version 3.2.1 and installer files.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Agentic Inbox Review](/power-local-llm/agentic-inbox-review) — a self-hosted email client with an AI agent.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Laya can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://laya.aay.sh",
    "nugget": {
      "angle": "actions you approve, with local models",
      "fact": "Laya stages replies and actions that you approve or dismiss and lists Ollama and LM Studio as local model options.",
      "sourceUrl": "https://github.com/aayushch/laya#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-de.webp",
    "title": "Laya Rezension: Lokal ausgerichtete KI-Zentrale für Arbeitsbenachrichtigungen",
    "seoTitle": "Laya Rezension: KI-Zentrale für Arbeits-Postfach, Ollama",
    "intro": "Laya ist eine quelloffene Desktop-App, die Benachrichtigungen aus Arbeitswerkzeugen wie Slack, Gmail, GitHub und Jira sammelt, von KI-Agenten recherchieren lässt und Antworten und Aktionen vorbereitet, die Sie freigeben oder verwerfen. Sie läuft mit lokalen Modellen über Ollama oder LM Studio oder mit Cloud-Modellen und eigenen API-Schlüsseln. Diese Rezension zeigt Installation, Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "Laya: KI-Zentrale (Apache-2.0) für Slack-, Gmail-, GitHub- und Jira-Meldungen, bereitet Aktionen zur Freigabe vor. Ollama, LM Studio oder Cloud-Modelle.",
    "twitterDescription": "Laya Rezension: quelloffene, lokal ausgerichtete KI-Zentrale für Arbeitsbenachrichtigungen; Ollama, LM Studio oder Cloud-Modelle.",
    "audience": "Berufstätige mit vielen Arbeitsbenachrichtigungen, die sich von KI Antworten und Aktionen vorbereiten lassen und sie selbst freigeben wollen, und die bereit sind, Arbeitskonten mit einer Desktop-App zu verbinden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "laya test",
      "laya ollama",
      "ki benachrichtigungszentrale",
      "lokales ki arbeitspostfach",
      "laya lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya ist eine kostenlose Desktop-App unter Apache-2.0, die Benachrichtigungen aus Ihren Arbeitswerkzeugen sammelt, von KI-Agenten recherchieren lässt und Aktionen zur Freigabe vorbereitet, und sie kann mit lokalen Modellen über Ollama und LM Studio ebenso laufen wie mit Cloud-Modellen.** Das jüngste Release ist v3.2.1 vom 22. Dezember 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Laya mit lokalen Modellen?",
        "answer": "Ja, laut README, das Ollama und LM Studio als lokale Optionen nennt, dazu Cloud-Modelle von Anthropic, OpenAI und Google mit eigenen API-Schlüsseln und über LiteLLM jeden OpenAI-kompatiblen Endpunkt. Laut Datenschutzerklärung verlassen bei vollständig lokalen Modellen keine Daten über Laya Ihren Rechner.",
        "bullets": [
          "Kostenlos und quelloffen unter Apache-2.0.",
          "Desktop-Installer für macOS, Windows und Linux; laut Website ist es eine reine Desktop-App.",
          "Die App braucht Verbindungen zu Ihren Arbeitskonten, und laut Datenschutzerklärung können mitgelieferte Komponenten anonyme Telemetrie senden."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Laya holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
      },
      {
        "label": "Laya einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
            "text": "Laya ist eine quelloffene Desktop-App, die Benachrichtigungen aus Arbeitswerkzeugen in einem Feed bündelt, von KI-Agenten recherchieren lässt und „Action Cards“ vorbereitet, die Sie freigeben oder verwerfen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die Desktop-App, verbinden sie mit Ollama oder LM Studio oder tragen einen Cloud-API-Schlüssel ein, binden Werkzeuge wie Slack, Gmail oder Jira an und prüfen dann die vorbereiteten Karten, statt jede Benachrichtigung selbst zu lesen."
          }
        ],
        "items": [
          "Installation: macOS-Disk-Image, Windows .msi oder .exe, Linux .deb oder AppImage; beim ersten Start richtet die App bei Bedarf ein eigenes Python ein und lädt Node.js 24 für das mitgelieferte n8n herunter.",
          "Modelle: Ollama und LM Studio für den lokalen Betrieb oder Modelle von Anthropic, OpenAI und Google mit eigenen Schlüsseln; weitere Endpunkte über LiteLLM.",
          "Quellen: Slack, Gmail, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook und Google Kalender.",
          "Funktionen: KI-Personas, Action Cards mit Vorschau vor dem Senden, ein tägliches Briefing, Chat über Ihre Ereignisse und Dokumente und ein lokaler Dokumentenindex namens Corpus.",
          "Stand: Version 3.2.1 erschien am 22. Dezember 2026; der jüngste Commit im Repository stammt vom selben Tag."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Laya nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Laya herunterladen",
        "content": [
          "**Laden Sie den Installer für macOS, Windows oder Linux von der GitHub-Release-Seite herunter, installieren Sie ihn und tragen Sie dann in den Einstellungen einen lokalen Ollama- oder LM-Studio-Endpunkt oder einen Cloud-API-Schlüssel ein.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Laya: Datenschutzerklärung](https://laya.aay.sh/privacy.html)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Laya: Dokumentation](https://laya.aay.sh/docs.html)"
          },
          {
            "Angebot": "Download (macOS, Windows, Linux)",
            "Link": "[Laya Releases](https://github.com/aayushch/laya/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "Das README nennt ein macOS-.dmg, ein Windows-.msi oder -.exe und ein Linux-.deb oder -.AppImage und sagt, zum Ausführen eines Release-Builds seien weder Python noch Node oder Rust nötig. Beim ersten Start nutzt Laya ein passendes Python, falls es eines findet, richtet sonst ein eigenes ein und lädt Node.js 24 in einen Ordner unter ~/.laya für das mitgelieferte n8n herunter. Der Windows-.exe-Installer verlangt Administratorrechte, weil er bei Bedarf auch die Microsoft Visual C++ Redistributable installiert. Das README nennt keine Mindest-Hardware; das gewählte Modell bestimmt den Bedarf."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Laya"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Laya": "3.2.1"
          },
          {
            "Merkmal": "Letztes Update",
            "Laya": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Laya": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Laya": "macOS, Windows, Linux (nur Desktop)"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Laya": "Ollama, LM Studio und jeder OpenAI-kompatible Endpunkt (laut README)"
          },
          {
            "Merkmal": "Preis",
            "Laya": "Kostenlos (Modellnutzung beim Anbieter)"
          },
          {
            "Merkmal": "Firma",
            "Laya": "Nicht genannt (laut Datenschutzerklärung steht keine Firma dahinter; Maintainer: Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Laya macht",
        "content": [
          "**Laya ist eine Benachrichtigungszentrale: eine Desktop-App, die Ereignisse aus Ihren Arbeitswerkzeugen sammelt, mit KI-Agenten einordnet und recherchiert und als freigabefertige Action Cards darstellt.** Das README nennt sie eine quelloffene, lokal ausgerichtete KI-Benachrichtigungszentrale.",
          "Sie bündelt Gmail, Slack, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook und Google Kalender. Eine Engine leitet Ereignisse an KI-Personas wie Engineer, Comms, Ops, Sales, HR und Finance weiter, verknüpft zusammengehörige Karten plattformübergreifend und schreibt ein tägliches Briefing. Freigegebene Aktionen, etwa eine E-Mail-Antwort oder ein Pull-Request-Kommentar, laufen erst nach Ihrer Bestätigung; laut Website wird nichts ohne Ihre ausdrückliche Freigabe in Ihrem Namen gesendet oder geändert.",
          "Weitere Funktionen laut README: eine Chat-Seitenleiste über Ereignisse und Dokumente, Karten-Workspaces, in denen ein Coding-Agent wie Claude Code, Gemini CLI oder Codex Freigabeschritte durchläuft, ein Corpus, der abgelegte PDF-, Word-, Markdown- und andere Dateien lokal indexiert, Kostenverfolgung mit monatlichen Budgetgrenzen und Lese-Werkzeuge, die auch über MCP bereitstehen."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Tragen Sie in den Einstellungen ein Modell ein: Das README nennt Ollama und LM Studio für lokale Modelle sowie Modelle von Anthropic, OpenAI und Google mit eigenen API-Schlüsseln und über LiteLLM jeden OpenAI-kompatiblen Endpunkt.**"
        ],
        "columns": [
          "Anbieter",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Anbieter": "Lokale Engines (Ollama, LM Studio)",
            "Das sagen die Quellen": "Das README nennt beide als lokale Optionen; laut Datenschutzerklärung verlassen bei vollständig lokalen Modellen keine Daten über Laya Ihren Rechner"
          },
          {
            "Anbieter": "Cloud-Anbieter",
            "Das sagen die Quellen": "Das README nennt Claude-, GPT- und Gemini-Modelle mit eigenen API-Schlüsseln, die Datenschutzerklärung nennt zusätzlich OpenRouter"
          },
          {
            "Anbieter": "Agent-Backends",
            "Das sagen die Quellen": "Laut README kann die Klassifizierungs-Pipeline statt eines API-Schlüssels über einen installierten CLI-Agenten wie Claude Code, Codex, Gemini oder Pi laufen"
          },
          {
            "Anbieter": "Hardware",
            "Das sagen die Quellen": "Das README nennt keine Mindest-Hardware; die Größe des lokalen Modells bestimmt den Bedarf"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Laya einrichten",
        "numberedItems": [
          "Installer für Ihr System von der GitHub-Releases-Seite laden und installieren.",
          "Beim ersten Start richtet die App Node.js 24 und bei Bedarf Python ein.",
          "In den Settings einen lokalen Ollama- oder LM-Studio-Endpunkt angeben oder einen Cloud-API-Schlüssel hinzufügen.",
          "Arbeitswerkzeuge verbinden und die ersten Action Cards prüfen, bevor Sie etwas freigeben."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Die README nennt keine Mindestwerte für RAM oder GPU; das lokale Modell bestimmt den tatsächlichen Bedarf.",
          "Pakete für macOS (Apple Silicon und Intel), Windows und Linux stehen auf der Release-Seite.",
          "Unter Windows kann laut README ein Update des mitgelieferten n8n 15 bis 30 Minuten dauern."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Laya eine E-Mail-Antwort oder einen Pull-Request-Kommentar entwerfen lassen und über die Karte freigeben.",
          "Das tägliche Briefing lesen, statt jedes Werkzeug zu öffnen.",
          "PDF-, Word- oder Markdown-Dateien in den Corpus legen und im Chat danach fragen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "`pip install laya` ausführen: Das PyPI-Paket hat nichts mit der App zu tun (README).",
          "Leeres Fenster beim Linux-AppImage auf neueren Distributionen: Die README rät zum `.deb`- oder `.rpm`-Paket.",
          "Nutzerberichte: Offene Issues melden, dass ein eingestelltes Gemini-Routermodell Ereignisse scheitern lässt und OpenAI-Standardmodelle am 14. Januar 2027 abgeschaltet werden. Prüfen Sie die Modellnamen in den Settings.",
          "Für sensible Daten einen Cloud-Anbieter wählen: Teile Ihrer Arbeitsdaten gehen an diesen Anbieter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung erhebt Laya selbst keine personenbezogenen Daten, betreibt keine eigenen Server und speichert Ereignisse, Karten, Chats und Einstellungen auf Ihrem Rechner unter ~/.laya.** Was Sie anbinden, sendet weiterhin Daten nach außen."
        ],
        "items": [
          "Laut Erklärung sendet Laya Teile Ihrer Arbeitsdaten, etwa E-Mail-Inhalte, Nachrichten, Ticket-Texte und Kalenderdetails, an die konfigurierten Modellanbieter; bei einem Cloud-Anbieter gelten dessen Bedingungen.",
          "Laut Erklärung können die mitgelieferten Komponenten ChromaDB, n8n, sentence-transformers und der Hugging-Face-Hub-Client anonyme Telemetrie an ihre eigenen Maintainer senden; Laya versuche, das beim Start abzuschalten, könne dies aber nicht für jede Version garantieren.",
          "Laya verbindet sich mit Ihren Arbeitskonten über OAuth-Token oder API-Schlüssel, die Sie angeben, und kann nach Ihrer Freigabe einer Aktion in Ihrem Namen handeln; laut Erklärung liegen die Zugangsdaten im Anmeldedatenspeicher des Betriebssystems.",
          "Laut Erklärung steht keine Firma, kein gehosteter Dienst und kein Verantwortlicher hinter Laya, und die Nutzungsbedingungen nennen weder Land noch Betreiberadresse; PromptQuorum fand daher weder Firma noch Land."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge nutzen KI für E-Mails und Arbeitsnachrichten."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Laya",
            "Sinnvoll, wenn": "Sie wollen einen Desktop-Feed für Slack, Gmail, GitHub und Jira, mit Aktionen zur Freigabe",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Agentic Inbox](/de/power-local-llm/agentic-inbox-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbst gehosteten E-Mail-Client mit KI-Agent, der Antworten entwirft",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Inbox Zero](/de/power-local-llm/inbox-zero-review)",
            "Sinnvoll, wenn": "Sie wollen einen KI-Assistenten, der Gmail oder Outlook sortiert und Antworten vorformuliert",
            "Preis": "Testphase, dann kostenpflichtig"
          },
          {
            "Werkzeug": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Sinnvoll, wenn": "Sie wollen einen KI-Kollegen für E-Mail, Meetings und Projekte mit lokalem Wissensgraphen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Laya kostenlos?",
            "a": "Die Software ist quelloffen unter Apache-2.0 und kostenlos zu betreiben. Die Modellnutzung rechnet der angebundene Anbieter ab, lokale Modelle kosten nichts außer Ihrer Hardware."
          },
          {
            "q": "Sendet Laya E-Mails oder Nachrichten von selbst?",
            "a": "Laut Website wird nichts ohne Ihre ausdrückliche Freigabe in Ihrem Namen gesendet oder geändert; Aktionen erscheinen als Karten mit Vorschau, die Sie freigeben oder verwerfen."
          },
          {
            "q": "Gibt es eine mobile App?",
            "a": "Laut Website ist Laya eine reine Desktop-App für macOS, Windows und Linux."
          },
          {
            "q": "Ist es dasselbe wie das Paket „laya“ auf PyPI?",
            "a": "Nein. Das README warnt, dass das PyPI-Paket namens laya nichts mit dieser App zu tun hat."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Laya eignet sich für Berufstätige, die einen Desktop-Feed für Arbeitsbenachrichtigungen mit KI-vorbereiteten Antworten und Aktionen zur Freigabe wollen und die Möglichkeit schätzen, lokale Modelle über Ollama oder LM Studio zu nutzen.",
          "Die Vorbehalte: Die App braucht Zugriff auf Ihre Arbeitskonten, laut Datenschutzerklärung können mitgelieferte Komponenten anonyme Telemetrie senden und Daten gehen an die konfigurierten Cloud-Modelle, PromptQuorum fand weder Firma noch Land, das Projekt ist jung."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — Funktionen, Installation, Modelle und Hinweise.",
          "[Website](https://laya.aay.sh) — Positionierung, Downloads und Plattformen.",
          "[Datenschutzerklärung](https://laya.aay.sh/privacy.html) — Datenverarbeitung, Telemetrie und Anbieter.",
          "[Releases](https://github.com/aayushch/laya/releases) — Version 3.2.1 und Installationsdateien.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Agentic Inbox Rezension](/de/power-local-llm/agentic-inbox-review) — ein selbst gehosteter E-Mail-Client mit KI-Agent.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — eine Laufzeit, die Laya nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-es.webp",
    "title": "Reseña de Laya: centro de mando de IA con enfoque local para notificaciones de trabajo",
    "seoTitle": "Reseña de Laya: bandeja de trabajo con IA, Ollama",
    "intro": "Laya es una aplicación de escritorio de código abierto que reúne las notificaciones de herramientas de trabajo como Slack, Gmail, GitHub y Jira, hace que agentes de IA las investiguen y prepara respuestas y acciones que usted aprueba o descarta. Funciona con modelos locales mediante Ollama o LM Studio, o con modelos en la nube y sus propias claves de API. Esta reseña cubre la instalación, los modelos, el tratamiento de datos y las alternativas.",
    "metaDescription": "Laya: centro de mando de IA (Apache-2.0) para avisos de Slack, Gmail, GitHub y Jira que prepara acciones para aprobar. Con Ollama, LM Studio o nube.",
    "twitterDescription": "Reseña de Laya: centro de mando de IA de código abierto y con enfoque local para notificaciones de trabajo; Ollama, LM Studio o nube.",
    "audience": "Profesionales con muchas notificaciones de trabajo que quieren que la IA prepare respuestas y acciones para aprobarlas, y que aceptan conectar cuentas de trabajo a una aplicación de escritorio.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "reseña laya",
      "laya ollama",
      "centro de notificaciones con ia",
      "bandeja de trabajo con ia local",
      "laya lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya es una aplicación de escritorio gratuita con licencia Apache-2.0 que reúne las notificaciones de sus herramientas de trabajo, hace que agentes de IA las investiguen y prepara acciones que usted aprueba, y puede funcionar tanto con modelos locales mediante Ollama y LM Studio como con modelos en la nube.** La última versión es la v3.2.1 del 22 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Laya con modelos locales?",
        "answer": "Sí, según el README, que cita Ollama y LM Studio como opciones locales, modelos en la nube de Anthropic, OpenAI y Google con claves de API propias y, mediante LiteLLM, cualquier endpoint compatible con OpenAI. Según la política de privacidad, con modelos totalmente locales ningún dato sale de su equipo a través de Laya.",
        "bullets": [
          "Gratuita y de código abierto con Apache-2.0.",
          "Instaladores de escritorio para macOS, Windows y Linux; el sitio web la describe como una aplicación solo de escritorio.",
          "Necesita conexiones a sus cuentas de trabajo y, según su política de privacidad, los componentes incluidos pueden enviar telemetría anónima."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Laya",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
      },
      {
        "label": "Cómo configurar Laya",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
            "text": "Laya es una aplicación de escritorio de código abierto que reúne en un solo flujo las notificaciones de herramientas de trabajo, hace que agentes de IA las investiguen y prepara «Action Cards» que usted aprueba o descarta."
          },
          {
            "type": "plain-terms",
            "text": "Instala la aplicación de escritorio, la conecta a Ollama o LM Studio o añade una clave de API en la nube, enlaza herramientas como Slack, Gmail o Jira y revisa las tarjetas que prepara en lugar de leer cada notificación."
          }
        ],
        "items": [
          "Instalación: imagen de disco para macOS, .msi o .exe para Windows, .deb o AppImage para Linux; en el primer arranque la aplicación configura su propio Python si hace falta y descarga Node.js 24 para el n8n incluido.",
          "Modelos: Ollama y LM Studio para uso local, o modelos de Anthropic, OpenAI y Google con claves propias; otros endpoints mediante LiteLLM.",
          "Fuentes: Slack, Gmail, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook y Google Calendar.",
          "Funciones: personas de IA, Action Cards con vista previa antes de enviar, un resumen diario, chat sobre sus eventos y documentos y un índice local de documentos llamado Corpus.",
          "Estado: la versión 3.2.1 se publicó el 22 de diciembre de 2026; el último commit del repositorio es del mismo día."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Laya en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Laya",
        "content": [
          "**Descargue el instalador para macOS, Windows o Linux desde la página de releases de GitHub, instálelo y añada en los ajustes un endpoint local de Ollama o LM Studio, o una clave de API en la nube.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Laya: Política de privacidad](https://laya.aay.sh/privacy.html)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Laya: Documentación](https://laya.aay.sh/docs.html)"
          },
          {
            "Elemento": "Descarga (macOS, Windows, Linux)",
            "Enlace": "[Laya Releases](https://github.com/aayushch/laya/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "El README enumera un .dmg para macOS, un .msi o .exe para Windows y un .deb o .AppImage para Linux, y dice que no hace falta Python, Node ni Rust para ejecutar una compilación de release. En el primer arranque, Laya usa un Python compatible si lo encuentra y, si no, configura el suyo, y descarga Node.js 24 en una carpeta bajo ~/.laya para el n8n incluido. El instalador .exe de Windows pide aprobación de administrador porque, si falta, también instala el Microsoft Visual C++ Redistributable. El README no da cifras mínimas de hardware; las determina el modelo que elija."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Laya"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Laya": "3.2.1"
          },
          {
            "Atributo": "Última actualización",
            "Laya": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Laya": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Laya": "macOS, Windows, Linux (solo escritorio)"
          },
          {
            "Atributo": "Modelos locales",
            "Laya": "Ollama, LM Studio y cualquier endpoint compatible con OpenAI (según el README)"
          },
          {
            "Atributo": "Precio",
            "Laya": "Gratis (el uso de modelos lo factura su proveedor)"
          },
          {
            "Atributo": "Empresa",
            "Laya": "No consta (según la política de privacidad no hay empresa detrás; mantenedor: Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Laya",
        "content": [
          "**Laya es un centro de mando de notificaciones: una aplicación de escritorio que reúne eventos de sus herramientas de trabajo, los clasifica e investiga con agentes de IA y los presenta como Action Cards listas para aprobar.** El README la describe como un centro de notificaciones de IA de código abierto y con enfoque local.",
          "Agrega Gmail, Slack, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook y Google Calendar. Un motor deriva los eventos a personas de IA como Engineer, Comms, Ops, Sales, HR y Finance, vincula tarjetas relacionadas entre plataformas y redacta un resumen diario. Las acciones aprobadas, como una respuesta por correo o un comentario en un pull request, solo se ejecutan tras su confirmación; según el sitio web, no se envía ni cambia nada en su nombre sin su aprobación expresa.",
          "Otras funciones del README: una barra lateral de chat sobre sus eventos y documentos, espacios de trabajo por tarjeta en los que un agente de programación como Claude Code, Gemini CLI o Codex avanza por pasos de aprobación, un Corpus que indexa en local archivos PDF, Word, Markdown y otros que usted suelta en la aplicación, control de costes con límites mensuales y herramientas de lectura que también se exponen por MCP."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Añada un modelo en los ajustes: el README cita Ollama y LM Studio para modelos locales, modelos de Anthropic, OpenAI y Google con claves de API propias y, mediante LiteLLM, cualquier endpoint compatible con OpenAI.**"
        ],
        "columns": [
          "Proveedor",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Proveedor": "Motores locales (Ollama, LM Studio)",
            "Qué dicen las fuentes": "El README cita ambos como opciones locales; según la política de privacidad, con modelos totalmente locales ningún dato sale de su equipo a través de Laya"
          },
          {
            "Proveedor": "Proveedores en la nube",
            "Qué dicen las fuentes": "El README cita modelos Claude, GPT y Gemini con claves de API propias, y la política de privacidad nombra además OpenRouter"
          },
          {
            "Proveedor": "Backends de agentes",
            "Qué dicen las fuentes": "Según el README, la canalización de clasificación puede ejecutarse con un agente de línea de comandos instalado, como Claude Code, Codex, Gemini o Pi, en lugar de una clave de API"
          },
          {
            "Proveedor": "Hardware",
            "Qué dicen las fuentes": "El README no da cifras mínimas de hardware; lo determina el tamaño del modelo local"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Laya",
        "numberedItems": [
          "Descarga el instalador de tu sistema desde la página de versiones de GitHub e instálalo.",
          "En el primer arranque, la app instala Node.js 24 y, si hace falta, Python.",
          "En Settings, apunta Laya a un endpoint local de Ollama o LM Studio, o añade una clave de API en la nube.",
          "Conecta tus herramientas de trabajo y revisa las primeras Action Cards antes de aprobar ninguna."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "El README no indica mínimos de RAM ni de GPU; el modelo local fija el requisito real.",
          "La página de versiones ofrece paquetes para macOS (Apple silicon e Intel), Windows y Linux.",
          "En Windows, actualizar el n8n incluido puede tardar de 15 a 30 minutos, según el README."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Deja que Laya redacte una respuesta de correo o un comentario de pull request y apruébalo desde la tarjeta.",
          "Lee el resumen diario en lugar de abrir cada herramienta.",
          "Suelta archivos PDF, Word o Markdown en el Corpus y pregunta por ellos en el chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Ejecutar `pip install laya`: ese paquete de PyPI no tiene relación (README).",
          "Ventana en blanco con el AppImage en distribuciones recientes: el README sugiere el paquete `.deb` o `.rpm`.",
          "Informes de usuarios: incidencias abiertas dicen que un modelo Gemini retirado como router hace fallar los eventos y que modelos predeterminados de OpenAI se cerrarán el 14 de enero de 2027. Revisa los nombres de modelo en Settings.",
          "Elegir un proveedor en la nube para datos sensibles: parte de tus datos de trabajo se envían a ese proveedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según su política de privacidad, Laya no recoge por sí misma datos personales, no tiene servidores propios y guarda eventos, tarjetas, chats y ajustes en su equipo bajo ~/.laya.** Lo que usted conecte sigue enviando datos al exterior."
        ],
        "items": [
          "Según la política, Laya envía partes de sus datos de trabajo, como contenido de correos, mensajes, textos de incidencias y detalles del calendario, a los proveedores de modelos que usted configure; con un proveedor en la nube rigen las condiciones de ese proveedor.",
          "Según la política, los componentes incluidos ChromaDB, n8n, sentence-transformers y el cliente de Hugging Face Hub pueden enviar telemetría anónima a sus propios mantenedores; Laya intenta desactivarla al arrancar, pero no puede garantizarlo en todas las versiones.",
          "Laya se conecta a sus cuentas de trabajo con tokens OAuth o claves de API que usted aporta y, tras su aprobación, puede actuar bajo su identidad; según la política, las credenciales se guardan en el almacén de credenciales del sistema operativo.",
          "Según la política, no hay empresa, servicio alojado ni responsable del tratamiento detrás de Laya, y las condiciones de uso no nombran país ni dirección de un operador, por lo que PromptQuorum no encontró empresa ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya frente a alternativas",
        "content": [
          "Estas herramientas también usan IA para el correo y los mensajes de trabajo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Laya",
            "Elígela si": "Quiere un único flujo de escritorio para Slack, Gmail, GitHub y Jira con acciones preparadas para su aprobación",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Agentic Inbox](/es/power-local-llm/agentic-inbox-review)",
            "Elígela si": "Quiere un cliente de correo autoalojado con un agente de IA que redacta respuestas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Inbox Zero](/es/power-local-llm/inbox-zero-review)",
            "Elígela si": "Quiere un asistente de IA que ordena Gmail u Outlook y prepara borradores de respuesta",
            "Precio": "Prueba gratis, luego de pago"
          },
          {
            "Herramienta": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Elígela si": "Quiere un compañero de IA para correo, reuniones y proyectos con un grafo de conocimiento local",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es Laya gratuita?",
            "a": "El software es de código abierto con Apache-2.0 y gratuito de ejecutar. El uso de modelos lo factura el proveedor que conecte, y los modelos locales no cuestan nada más allá de su hardware."
          },
          {
            "q": "¿Envía Laya correos o mensajes por su cuenta?",
            "a": "Según el sitio web, no se envía ni cambia nada en su nombre sin su aprobación expresa; las acciones aparecen como tarjetas con vista previa que usted aprueba o descarta."
          },
          {
            "q": "¿Hay una aplicación móvil?",
            "a": "El sitio web describe Laya como una aplicación solo de escritorio para macOS, Windows y Linux."
          },
          {
            "q": "¿Es lo mismo que el paquete «laya» de PyPI?",
            "a": "No. El README advierte de que el paquete de PyPI llamado laya no tiene relación con esta aplicación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Laya encaja con profesionales que quieren un único flujo de escritorio para las notificaciones de trabajo, con respuestas y acciones preparadas por la IA para aprobar, y que valoran poder usar modelos locales mediante Ollama o LM Studio.",
          "Las reservas: necesita acceso a sus cuentas de trabajo, según su política de privacidad, los componentes incluidos pueden enviar telemetría anónima y los datos van a los modelos en la nube que configure, PromptQuorum no encontró empresa ni país, el proyecto es joven."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — funciones, instalación, modelos y avisos.",
          "[Sitio web](https://laya.aay.sh) — posicionamiento, descargas y plataformas.",
          "[Política de privacidad](https://laya.aay.sh/privacy.html) — tratamiento de datos, telemetría y proveedores.",
          "[Releases](https://github.com/aayushch/laya/releases) — versión 3.2.1 y archivos de instalación.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Agentic Inbox](/es/power-local-llm/agentic-inbox-review) — un cliente de correo autoalojado con un agente de IA.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un motor que Laya puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-fr.webp",
    "title": "Avis sur Laya : centre de commande d’IA orienté local pour les notifications de travail",
    "seoTitle": "Avis sur Laya : boîte de travail IA locale, Ollama",
    "intro": "Laya est une application de bureau open source qui rassemble les notifications d’outils de travail comme Slack, Gmail, GitHub et Jira, fait faire des recherches par des agents d’IA et prépare des réponses et des actions que vous validez ou écartez. Elle fonctionne avec des modèles locaux via Ollama ou LM Studio, ou avec des modèles cloud et vos propres clés d’API. Cet article couvre l’installation, les modèles, le traitement des données et les alternatives.",
    "metaDescription": "Laya : centre de commande d’IA (Apache-2.0) pour Slack, Gmail, GitHub et Jira, qui prépare des actions à valider. Avec Ollama, LM Studio ou le cloud.",
    "twitterDescription": "Avis sur Laya : centre de commande d’IA open source, orienté local, pour les notifications de travail ; Ollama, LM Studio ou cloud.",
    "audience": "Les professionnels qui reçoivent beaucoup de notifications de travail, veulent que l’IA prépare des réponses et des actions qu’ils valident, et acceptent de connecter des comptes professionnels à une application de bureau.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "test laya",
      "laya ollama",
      "centre de notifications ia",
      "boîte de travail ia locale",
      "laya lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya est une application de bureau gratuite sous licence Apache-2.0 qui rassemble les notifications de vos outils de travail, fait faire des recherches par des agents d’IA et prépare des actions que vous validez ; elle peut fonctionner avec des modèles locaux via Ollama et LM Studio comme avec des modèles cloud.** La dernière version est la v3.2.1 du 22 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Laya fonctionne-t-elle avec des modèles locaux ?",
        "answer": "Oui, d’après le README, qui cite Ollama et LM Studio comme options locales, des modèles cloud d’Anthropic, d’OpenAI et de Google avec vos propres clés d’API et, via LiteLLM, tout point d’accès compatible OpenAI. Selon la politique de confidentialité, avec des modèles entièrement locaux aucune donnée ne quitte votre machine par l’intermédiaire de Laya.",
        "bullets": [
          "Gratuite et open source sous Apache-2.0.",
          "Installateurs de bureau pour macOS, Windows et Linux ; le site la décrit comme une application réservée au bureau.",
          "Elle exige des connexions à vos comptes de travail et, selon sa politique de confidentialité, des composants intégrés peuvent envoyer une télémétrie anonyme."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Laya",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et installation locale",
        "anchor": "local-setup"
      },
      {
        "label": "Installer et configurer Laya",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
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
            "text": "Laya est une application de bureau open source qui rassemble dans un seul flux les notifications d’outils de travail, les fait étudier par des agents d’IA et prépare des « Action Cards » que vous validez ou écartez."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application, la reliez à Ollama ou LM Studio ou ajoutez une clé d’API cloud, connectez des outils comme Slack, Gmail ou Jira, puis vous examinez les cartes préparées au lieu de lire chaque notification."
          }
        ],
        "items": [
          "Installation : image disque pour macOS, .msi ou .exe pour Windows, .deb ou AppImage pour Linux ; au premier lancement, l’application configure son propre Python si nécessaire et télécharge Node.js 24 pour le n8n intégré.",
          "Modèles : Ollama et LM Studio en local, ou des modèles d’Anthropic, d’OpenAI et de Google avec vos clés ; d’autres points d’accès via LiteLLM.",
          "Sources : Slack, Gmail, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook et Google Agenda.",
          "Fonctions : personas d’IA, Action Cards avec aperçu avant envoi, un point quotidien, un chat sur vos événements et documents et un index local de documents appelé Corpus.",
          "État : la version 3.2.1 est sortie le 22 décembre 2026 ; le dernier commit du dépôt date du même jour."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Laya en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Laya",
        "content": [
          "**Téléchargez l’installateur pour macOS, Windows ou Linux depuis la page des releases GitHub, installez-le, puis ajoutez dans les réglages un point d’accès local Ollama ou LM Studio, ou une clé d’API cloud.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Laya: Politique de confidentialité](https://laya.aay.sh/privacy.html)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Laya: Documentation](https://laya.aay.sh/docs.html)"
          },
          {
            "Élément": "Téléchargement (macOS, Windows, Linux)",
            "Lien": "[Laya Releases](https://github.com/aayushch/laya/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "Le README liste un .dmg pour macOS, un .msi ou .exe pour Windows et un .deb ou .AppImage pour Linux, et indique qu’aucun Python, Node ni Rust n’est nécessaire pour exécuter une version compilée. Au premier lancement, Laya utilise un Python compatible s’il en trouve un, sinon elle met en place le sien, et elle télécharge Node.js 24 dans un dossier sous ~/.laya pour le n8n intégré. L’installateur .exe de Windows demande l’approbation d’un administrateur, car il installe aussi le Microsoft Visual C++ Redistributable s’il manque. Le README ne donne aucun minimum matériel ; c’est le modèle choisi qui décide."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Laya"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Laya": "3.2.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Laya": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Laya": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Laya": "macOS, Windows, Linux (bureau uniquement)"
          },
          {
            "Critère": "Modèles locaux",
            "Laya": "Ollama, LM Studio et tout point d’accès compatible OpenAI (selon le README)"
          },
          {
            "Critère": "Prix",
            "Laya": "Gratuit (l’usage des modèles est facturé par votre fournisseur)"
          },
          {
            "Critère": "Société",
            "Laya": "Non indiquée (selon la politique de confidentialité, aucune société derrière le projet ; mainteneur : Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Laya",
        "content": [
          "**Laya est un centre de commande de notifications : une application de bureau qui rassemble les événements de vos outils de travail, les classe et les étudie avec des agents d’IA, puis les présente sous forme d’Action Cards prêtes à valider.** Le README la décrit comme un centre de notifications d’IA open source et orienté local.",
          "Elle agrège Gmail, Slack, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook et Google Agenda. Un moteur oriente les événements vers des personas d’IA comme Engineer, Comms, Ops, Sales, HR et Finance, relie les cartes liées entre plateformes et rédige un point quotidien. Les actions validées, comme une réponse par e-mail ou un commentaire de pull request, ne s’exécutent qu’après votre confirmation ; selon le site, rien n’est envoyé ni modifié en votre nom sans votre accord explicite.",
          "Autres fonctions listées par le README : une barre latérale de chat sur vos événements et documents, des espaces de travail par carte où un agent de code comme Claude Code, Gemini CLI ou Codex franchit des étapes de validation, un Corpus qui indexe en local les fichiers PDF, Word, Markdown et autres que vous déposez, un suivi des coûts avec des plafonds mensuels et des outils de lecture également exposés via MCP."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Ajoutez un modèle dans les réglages : le README cite Ollama et LM Studio pour les modèles locaux, des modèles d’Anthropic, d’OpenAI et de Google avec vos clés d’API et, via LiteLLM, tout point d’accès compatible OpenAI.**"
        ],
        "columns": [
          "Fournisseur",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Fournisseur": "Moteurs locaux (Ollama, LM Studio)",
            "Ce que disent les sources": "Le README cite les deux comme options locales ; selon la politique de confidentialité, avec des modèles entièrement locaux aucune donnée ne quitte votre machine par l’intermédiaire de Laya"
          },
          {
            "Fournisseur": "Fournisseurs cloud",
            "Ce que disent les sources": "Le README cite des modèles Claude, GPT et Gemini avec vos clés d’API, et la politique de confidentialité nomme aussi OpenRouter"
          },
          {
            "Fournisseur": "Backends d’agents",
            "Ce que disent les sources": "Selon le README, le pipeline de classification peut tourner sur un agent en ligne de commande installé, comme Claude Code, Codex, Gemini ou Pi, au lieu d’une clé d’API"
          },
          {
            "Fournisseur": "Matériel",
            "Ce que disent les sources": "Le README ne donne aucun minimum matériel ; la taille du modèle local décide"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Laya",
        "numberedItems": [
          "Téléchargez l’installateur de votre système sur la page des versions GitHub et installez-le.",
          "Au premier lancement, l’application installe Node.js 24 et, si besoin, Python.",
          "Dans Settings, indiquez un point d’accès Ollama ou LM Studio local, ou ajoutez une clé d’API cloud.",
          "Connectez vos outils de travail, puis examinez les premières Action Cards avant d’en approuver."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "Le README ne donne aucun minimum de RAM ou de GPU ; le modèle local fixe le besoin réel.",
          "La page des versions propose des paquets pour macOS (puce Apple et Intel), Windows et Linux.",
          "Sous Windows, la mise à jour du n8n intégré peut prendre 15 à 30 minutes selon le README."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Faites rédiger une réponse par e-mail ou un commentaire de pull request et approuvez-la depuis la carte.",
          "Lisez le briefing quotidien au lieu d’ouvrir chaque outil.",
          "Déposez des fichiers PDF, Word ou Markdown dans le Corpus et interrogez-les dans le chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Lancer `pip install laya` : ce paquet PyPI n’a aucun rapport (README).",
          "Fenêtre vide avec l’AppImage Linux sur des distributions récentes : le README conseille le paquet `.deb` ou `.rpm`.",
          "Signalements d’utilisateurs : des tickets ouverts indiquent qu’un modèle Gemini retiré utilisé comme routeur fait échouer les événements, et que des modèles OpenAI par défaut seront arrêtés le 14 janvier 2027. Vérifiez les noms de modèles dans Settings.",
          "Choisir un fournisseur cloud pour des données sensibles : une partie de vos données de travail lui est envoyée."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon sa politique de confidentialité, Laya ne collecte elle-même aucune donnée personnelle, n’exploite aucun serveur et conserve événements, cartes, chats et réglages sur votre machine sous ~/.laya.** Ce que vous connectez continue d’envoyer des données vers l’extérieur."
        ],
        "items": [
          "Selon la politique, Laya envoie des parties de vos données de travail, comme le contenu d’e-mails, des messages, des textes de tickets et des détails d’agenda, aux fournisseurs de modèles que vous configurez ; avec un fournisseur cloud, ce sont ses conditions qui s’appliquent.",
          "Selon la politique, les composants intégrés ChromaDB, n8n, sentence-transformers et le client Hugging Face Hub peuvent envoyer une télémétrie anonyme à leurs propres mainteneurs ; Laya tente de la désactiver au démarrage, mais ne peut pas le garantir pour toutes les versions.",
          "Laya se connecte à vos comptes de travail avec des jetons OAuth ou des clés d’API que vous fournissez et peut, après votre validation, agir sous votre identité ; selon la politique, les identifiants sont conservés dans le magasin d’identifiants du système d’exploitation.",
          "Selon la politique, aucune société, aucun service hébergé ni aucun responsable de traitement ne se trouve derrière Laya, et les conditions d’utilisation ne nomment ni pays ni adresse d’exploitant ; PromptQuorum n’a donc trouvé ni société ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya face aux alternatives",
        "content": [
          "Ces outils utilisent aussi l’IA pour les e-mails et les messages de travail."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Laya",
            "À choisir si": "Vous voulez un seul flux de bureau pour Slack, Gmail, GitHub et Jira, avec des actions préparées à valider",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review)",
            "À choisir si": "Vous voulez un client e-mail auto-hébergé avec un agent d’IA qui rédige des réponses",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Inbox Zero](/fr/power-local-llm/inbox-zero-review)",
            "À choisir si": "Vous voulez un assistant d’IA qui trie Gmail ou Outlook et pré-rédige des réponses",
            "Prix": "Essai gratuit, puis payant"
          },
          {
            "Outil": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "À choisir si": "Vous voulez un collègue d’IA pour e-mails, réunions et projets avec un graphe de connaissances local",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Laya est-elle gratuite ?",
            "a": "Le logiciel est open source sous Apache-2.0 et gratuit à exécuter. L’usage des modèles est facturé par le fournisseur que vous connectez, et les modèles locaux ne coûtent rien de plus que votre matériel."
          },
          {
            "q": "Laya envoie-t-elle des e-mails ou des messages toute seule ?",
            "a": "Selon le site, rien n’est envoyé ni modifié en votre nom sans votre accord explicite ; les actions apparaissent sous forme de cartes avec aperçu que vous validez ou écartez."
          },
          {
            "q": "Existe-t-il une application mobile ?",
            "a": "Le site décrit Laya comme une application réservée au bureau, pour macOS, Windows et Linux."
          },
          {
            "q": "Est-ce la même chose que le paquet « laya » de PyPI ?",
            "a": "Non. Le README avertit que le paquet PyPI nommé laya n’a aucun rapport avec cette application."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Laya convient aux professionnels qui veulent un seul flux de bureau pour leurs notifications de travail, avec des réponses et des actions préparées par l’IA à valider, et qui apprécient de pouvoir utiliser des modèles locaux via Ollama ou LM Studio.",
          "Les réserves : elle a besoin d’accéder à vos comptes de travail, selon sa politique de confidentialité, des composants intégrés peuvent envoyer une télémétrie anonyme et des données partent vers les modèles cloud que vous configurez, PromptQuorum n’a trouvé ni société ni pays, le projet est jeune."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — fonctions, installation, modèles et avertissements.",
          "[Site web](https://laya.aay.sh) — positionnement, téléchargements et plateformes.",
          "[Politique de confidentialité](https://laya.aay.sh/privacy.html) — traitement des données, télémétrie et fournisseurs.",
          "[Releases](https://github.com/aayushch/laya/releases) — version 3.2.1 et fichiers d’installation.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Agentic Inbox](/fr/power-local-llm/agentic-inbox-review) — un client e-mail auto-hébergé avec un agent d’IA.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un moteur que Laya peut utiliser.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-ja.webp",
    "title": "Layaレビュー：仕事の通知をまとめるローカルファーストのAIコマンドセンター",
    "seoTitle": "Layaレビュー：仕事用AI受信箱とOllama",
    "intro": "Layaは、Slack、Gmail、GitHub、Jiraなどの仕事用ツールの通知を集め、AIエージェントに調べさせ、承認または却下できる返信やアクションを準備するオープンソースのデスクトップアプリです。OllamaやLM Studioによるローカルモデルでも、自分のAPIキーを使うクラウドモデルでも動きます。このレビューでは、導入、モデル、データの扱い、代替候補を扱います。",
    "metaDescription": "LayaはApache-2.0のAIコマンドセンター。Slack・Gmail・GitHub・Jiraの通知から承認用のアクションを準備し、Ollama、LM Studio、クラウドのモデルで動きます。",
    "twitterDescription": "Layaのレビュー：仕事の通知向けのオープンソースでローカルファーストなAIコマンドセンター。Ollama、LM Studio、クラウドに対応。",
    "audience": "仕事の通知が多く、AIに返信やアクションを準備させて自分で承認したい方で、仕事用アカウントをデスクトップアプリにつなぐことを承知している方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "Laya レビュー",
      "Laya Ollama",
      "AI 通知コマンドセンター",
      "ローカルファースト AI 仕事 受信箱",
      "Laya LM Studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Layaは、仕事用ツールの通知を集め、AIエージェントに調べさせて、承認するアクションを準備する、無料でApache-2.0ライセンスのデスクトップアプリで、OllamaやLM Studioによるローカルモデルにもクラウドモデルにも対応します。** 最新リリースは2026年12月22日のv3.2.1です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Layaはローカルモデルで使えますか？",
        "answer": "はい、READMEによれば、ローカルのLLMとしてOllamaとLM Studio、自分のAPIキーを使うAnthropic、OpenAI、Googleのクラウドモデル、LiteLLM経由のOpenAI互換エンドポイントに対応します。プライバシーポリシーによると、完全にローカルのモデルを使う場合、Layaを通じてデータがマシンの外に出ることはありません。",
        "bullets": [
          "Apache-2.0のオープンソースで無料です。",
          "macOS、Windows、Linux向けのデスクトップ用インストーラーがあり、サイトはデスクトップ専用のアプリと説明しています。",
          "仕事用アカウントへの接続が必要で、プライバシーポリシーによると、同梱のコンポーネントが匿名のテレメトリを送る場合があります。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Layaの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "Layaのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "Layaは、仕事用ツールの通知を1つのフィードにまとめ、AIエージェントに調べさせ、承認または却下できる「Action Card」を準備するオープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "デスクトップアプリを導入し、OllamaまたはLM StudioにつなぐかクラウドのAPIキーを追加し、Slack、Gmail、Jiraなどを接続すると、通知を1件ずつ読む代わりに、準備されたカードを確認できます。"
          }
        ],
        "items": [
          "導入：macOSはディスクイメージ、Windowsは.msiまたは.exe、Linuxは.debまたはAppImage。初回起動時に、必要ならアプリが独自のPythonを用意し、同梱のn8n用にNode.js 24をダウンロードします。",
          "モデル：ローカルならOllamaとLM Studio、クラウドなら自分のキーでAnthropic、OpenAI、Googleのモデル。そのほかのエンドポイントはLiteLLM経由です。",
          "連携元：Slack、Gmail、GitHub、Bitbucket、Jira、Linear、Trello、Notion、Outlook、Googleカレンダー。",
          "機能：AIペルソナ、送信前にプレビューできるAction Card、毎日のブリーフィング、イベントやドキュメントについてのチャット、Corpusと呼ばれるローカルのドキュメント索引。",
          "状況：バージョン3.2.1は2026年12月22日に公開され、リポジトリの最新コミットも同じ日のものです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLayaを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Layaの入手",
        "content": [
          "**GitHubのリリースページからmacOS、Windows、Linux向けのインストーラーを入手して導入し、設定でローカルのOllamaまたはLM Studioのエンドポイント、あるいはクラウドのAPIキーを追加します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Laya: プライバシーポリシー](https://laya.aay.sh/privacy.html)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Laya: ドキュメント](https://laya.aay.sh/docs.html)"
          },
          {
            "項目": "ダウンロード（macOS、Windows、Linux）",
            "リンク": "[Laya リリース](https://github.com/aayushch/laya/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "READMEは、macOSの.dmg、Windowsの.msiまたは.exe、Linuxの.debまたは.AppImageを挙げ、リリースビルドの実行にPython、Node、Rustは不要だと述べています。初回起動時、Layaは互換性のあるPythonが見つかればそれを使い、なければ独自のPythonを用意し、同梱のn8n用にNode.js 24を~/.layaの下のフォルダーにダウンロードします。Windowsの.exeインストーラーは、Microsoft Visual C++ Redistributableが無い場合に併せて導入するため、管理者の承認を求めます。READMEには最小ハードウェア要件の記載がなく、選ぶモデルで決まります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Laya"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Laya": "3.2.1"
          },
          {
            "項目": "最終更新",
            "Laya": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "Laya": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Laya": "macOS、Windows、Linux（デスクトップ専用）"
          },
          {
            "項目": "ローカルモデル",
            "Laya": "Ollama、LM Studio、OpenAI互換エンドポイント（READMEによる）"
          },
          {
            "項目": "料金",
            "Laya": "無料（モデルの利用料はプロバイダーが請求）"
          },
          {
            "項目": "運営会社",
            "Laya": "記載なし（プライバシーポリシーによれば背後に会社はない。メンテナー：Aayush Chawla）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Layaができること",
        "content": [
          "**Layaは通知のコマンドセンターです。仕事用ツールのイベントを集め、AIエージェントで分類・調査し、承認できるAction Cardとして提示するデスクトップアプリです。** READMEはこれをオープンソースでローカルファーストなAI通知コマンドセンターと説明しています。",
          "Gmail、Slack、GitHub、Bitbucket、Jira、Linear、Trello、Notion、Outlook、Googleカレンダーを集約します。エンジンがイベントをEngineer、Comms、Ops、Sales、HR、FinanceといったAIペルソナに振り分け、関連するカードをプラットフォームをまたいで結び付け、毎日のブリーフィングを作成します。メールの返信やプルリクエストへのコメントなど、承認したアクションは確認後にのみ実行され、サイトによると、明示的な承認なしに代理で送信や変更が行われることはありません。",
          "READMEにはほかに、イベントやドキュメントに対するチャットのサイドバー、Claude Code、Gemini CLI、Codexなどのコーディングエージェントが承認ステップを進めるカードごとのワークスペース、ドロップしたPDF、Word、Markdownなどのファイルをローカルで索引化するCorpus、月ごとの予算上限付きのコスト追跡、MCP経由でも公開される読み取りツールが挙がっています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**設定でモデルを追加します。READMEにはローカルモデル用のOllamaとLM Studio、自分のAPIキーを使うAnthropic、OpenAI、Googleのモデル、LiteLLM経由のOpenAI互換エンドポイントが挙がっています。**"
        ],
        "columns": [
          "プロバイダー",
          "資料の記載"
        ],
        "rows": [
          {
            "プロバイダー": "ローカルエンジン（Ollama、LM Studio）",
            "資料の記載": "READMEは両方をローカルの選択肢として挙げています。プライバシーポリシーによると、完全にローカルのモデルならLayaを通じてデータがマシンの外に出ることはありません"
          },
          {
            "プロバイダー": "クラウドのプロバイダー",
            "資料の記載": "READMEは自分のAPIキーを使うClaude、GPT、Geminiのモデルを挙げ、プライバシーポリシーにはOpenRouterも記載されています"
          },
          {
            "プロバイダー": "エージェントのバックエンド",
            "資料の記載": "READMEによると、分類パイプラインはAPIキーの代わりに、Claude Code、Codex、Gemini、Piなどインストール済みのCLIエージェントで動かせます"
          },
          {
            "プロバイダー": "ハードウェア",
            "資料の記載": "READMEには最小ハードウェア要件の記載がなく、ローカルモデルの大きさで決まります"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Layaのセットアップ手順",
        "numberedItems": [
          "GitHubのリリースページから対応するインストーラーを入手してインストールします。",
          "初回起動時に、アプリがNode.js 24と必要に応じてPythonを用意します。",
          "Settingsで、ローカルのOllamaまたはLM Studioのエンドポイントを指定するか、クラウドのAPIキーを追加します。",
          "仕事用ツールを接続し、最初のAction Cardは内容を確認してから承認します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "READMEにRAMやGPUの最低要件は記載されていません。実際の要件はローカルモデル次第です。",
          "リリースページにはmacOS（Apple siliconとIntel）、Windows、Linux向けのパッケージがあります。",
          "READMEによると、Windowsでは同梱のn8nの更新に15〜30分かかることがあります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "メールの返信やプルリクエストのコメントを下書きさせ、カードから承認します。",
          "各ツールを開く代わりに、毎日のブリーフィングを読みます。",
          "PDF、Word、MarkdownをCorpusに入れ、チャットで内容を尋ねます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "`pip install laya`を実行する：このPyPIパッケージは無関係です（README）。",
          "新しいディストリビューションでLinuxのAppImageが真っ白になる：READMEは`.deb`か`.rpm`を勧めています。",
          "ユーザー報告：提供終了したGeminiモデルをルーターにするとイベントが失敗する、OpenAIの初期設定モデルが2027年1月14日に停止する、という未解決Issueがあります。Settingsのモデル名を確認してください。",
          "機密データにクラウド事業者を選ぶ：業務データの一部がその事業者に送られます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プライバシーポリシーによると、Laya自体は個人データを収集せず、Layaが運営するサーバーもなく、イベント、カード、チャット、設定は~/.layaの下のマシン内に保存されます。** 接続した先には引き続きデータが送られます。"
        ],
        "items": [
          "ポリシーによると、Layaはメール本文、メッセージ、課題の文章、カレンダーの詳細といった仕事のデータの一部を、設定したモデルのプロバイダーに送ります。クラウドのプロバイダーを使う場合は、そのプロバイダーの規約が適用されます。",
          "ポリシーによると、同梱のChromaDB、n8n、sentence-transformers、Hugging Face Hubクライアントは、それぞれの開発元に匿名のテレメトリを送る場合があります。Layaは起動時にこれを無効にしようとしますが、すべてのバージョンで保証はできないとのことです。",
          "Layaは、利用者が用意したOAuthトークンやAPIキーで仕事用アカウントに接続し、アクションを承認すると利用者の名義で動作できます。ポリシーによると、認証情報はOSの資格情報ストアに保管されます。",
          "ポリシーによると、Layaの背後には会社も、ホスト型サービスも、データ管理者もありません。利用規約にも国や運営者の住所の記載はなく、PromptQuorumは会社も国も確認できませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Layaと代替候補",
        "content": [
          "次のツールも、メールや仕事のメッセージにAIを使います。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Laya",
            "向いている場合": "Slack、Gmail、GitHub、Jiraを1つのデスクトップフィードにまとめ、承認用のアクションを準備してほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review)",
            "向いている場合": "返信の下書きを作るAIエージェント付きのセルフホスト型メールクライアントがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Inbox Zero](/ja/power-local-llm/inbox-zero-review)",
            "向いている場合": "GmailやOutlookを仕分けし、返信を下書きするAIアシスタントがほしい場合",
            "料金": "無料トライアル後は有料"
          },
          {
            "ツール": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "向いている場合": "ローカルのナレッジグラフを持ち、メール、会議、プロジェクトを扱うAI同僚がほしい場合",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Layaは無料ですか？",
            "a": "ソフトウェアはApache-2.0のオープンソースで、無料で動かせます。モデルの利用料は接続したプロバイダーが請求し、ローカルモデルならハードウェア以外の費用はかかりません。"
          },
          {
            "q": "Layaは勝手にメールやメッセージを送りますか？",
            "a": "サイトによると、明示的な承認なしに代理で送信や変更が行われることはありません。アクションはプレビュー付きのカードとして表示され、承認または却下できます。"
          },
          {
            "q": "モバイルアプリはありますか？",
            "a": "サイトはLayaを、macOS、Windows、Linux向けのデスクトップ専用アプリと説明しています。"
          },
          {
            "q": "PyPIの「laya」パッケージと同じものですか？",
            "a": "いいえ。READMEは、laya という名前のPyPIパッケージはこのアプリとは無関係だと警告しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Layaは、仕事の通知を1つのデスクトップフィードにまとめ、AIが準備した返信やアクションを承認する形で使いたい人、そしてOllamaやLM Studioでローカルモデルを使う選択肢を重視する人に向いています。",
          "留意点：仕事用アカウントへのアクセスが必要なこと、プライバシーポリシーによると同梱のコンポーネントが匿名のテレメトリを送る場合があり、データは設定したクラウドモデルにも送られること、会社も国もPromptQuorumは確認できなかったこと、プロジェクトが新しいことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — 機能、導入、モデル、注意書き。",
          "[公式サイト](https://laya.aay.sh) — 位置づけ、ダウンロード、対応環境。",
          "[プライバシーポリシー](https://laya.aay.sh/privacy.html) — データの扱い、テレメトリ、プロバイダー。",
          "[リリース](https://github.com/aayushch/laya/releases) — バージョン3.2.1とインストールファイル。",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Agentic Inboxレビュー](/ja/power-local-llm/agentic-inbox-review) — AIエージェント付きのセルフホスト型メールクライアント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Layaが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-zh.webp",
    "title": "Laya 评测：面向工作通知的本地优先 AI 指挥中心",
    "seoTitle": "Laya 评测：本地优先的 AI 工作收件箱与 Ollama",
    "intro": "Laya 是一款开源桌面应用，它汇总 Slack、Gmail、GitHub、Jira 等工作工具的通知，让 AI 智能体进行调研，并准备好由你批准或忽略的回复和操作。它既可以通过 Ollama 或 LM Studio 使用本地模型，也可以用你自己的 API 密钥使用云端模型。本评测涵盖安装、模型、数据处理和同类工具。",
    "metaDescription": "Laya 是 Apache-2.0 协议的 AI 指挥中心，汇总 Slack、Gmail、GitHub、Jira 通知并准备待批准的操作，可用 Ollama、LM Studio 或云端模型。",
    "twitterDescription": "Laya 评测：面向工作通知的开源、本地优先 AI 指挥中心，支持 Ollama、LM Studio 或云端模型。",
    "audience": "工作通知很多、希望由 AI 准备回复和操作再自己批准，并愿意把工作账号连接到桌面应用的职场人士。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "Laya 评测",
      "Laya Ollama",
      "AI 通知指挥中心",
      "本地优先 AI 工作收件箱",
      "Laya LM Studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya 是一款免费、采用 Apache-2.0 许可证的桌面应用，它汇总你工作工具的通知，让 AI 智能体进行调研并准备待你批准的操作，既可以通过 Ollama 和 LM Studio 使用本地模型，也可以使用云端模型。** 最新版本是2026年12月22日发布的 v3.2.1。",
    "quickAnswerTop": {
      "zh": {
        "question": "Laya 能使用本地模型吗？",
        "answer": "可以，据 README，它列出 Ollama 和 LM Studio 作为本地选项，也支持用自己的 API 密钥使用 Anthropic、OpenAI 和 Google 的云端模型，并通过 LiteLLM 接入任何兼容 OpenAI 的端点。隐私政策称，使用完全本地的模型时，不会有数据通过 Laya 离开你的电脑。",
        "bullets": [
          "免费，采用 Apache-2.0 开源。",
          "提供 macOS、Windows 和 Linux 桌面安装包；网站称其为仅限桌面的应用。",
          "需要连接你的工作账号，且据其隐私政策，随附组件可能发送匿名遥测数据。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Laya",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地设置",
        "anchor": "local-setup"
      },
      {
        "label": "Laya 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "隐私与局限",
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
            "text": "Laya 是一款开源桌面应用，把工作工具的通知汇入同一个信息流，让 AI 智能体进行调研，并准备由你批准或忽略的“Action Card”。"
          },
          {
            "type": "plain-terms",
            "text": "你安装桌面应用，把它连到 Ollama 或 LM Studio，或添加云端 API 密钥，再接入 Slack、Gmail、Jira 等工具，之后只需查看它准备好的卡片，而不必逐条阅读通知。"
          }
        ],
        "items": [
          "安装：macOS 磁盘映像、Windows .msi 或 .exe、Linux .deb 或 AppImage；首次运行时，如有需要，应用会自行配置 Python，并为随附的 n8n 下载 Node.js 24。",
          "模型：本地使用 Ollama 和 LM Studio，或用自己的密钥使用 Anthropic、OpenAI、Google 的模型；其他端点通过 LiteLLM 接入。",
          "来源：Slack、Gmail、GitHub、Bitbucket、Jira、Linear、Trello、Notion、Outlook 和 Google 日历。",
          "功能：AI 角色、发送前可预览的 Action Card、每日简报、针对事件和文档的聊天，以及名为 Corpus 的本地文档索引。",
          "状态：3.2.1 版于2026年12月22日发布；仓库最近一次提交也在同一天。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Laya 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Laya",
        "content": [
          "**从 GitHub 发布页下载适用于 macOS、Windows 或 Linux 的安装包并安装，然后在设置中添加本地 Ollama 或 LM Studio 端点，或云端 API 密钥。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Laya: 隐私政策](https://laya.aay.sh/privacy.html)"
          },
          {
            "项目": "文档",
            "链接": "[Laya: 文档](https://laya.aay.sh/docs.html)"
          },
          {
            "项目": "下载（macOS、Windows、Linux）",
            "链接": "[Laya 发布页](https://github.com/aayushch/laya/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "README 列出了 macOS 的 .dmg、Windows 的 .msi 或 .exe、Linux 的 .deb 或 .AppImage，并称运行发布版无需安装 Python、Node 或 Rust。首次运行时，Laya 会使用找到的兼容 Python，找不到则自行配置，并为随附的 n8n 把 Node.js 24 下载到 ~/.laya 下的文件夹。Windows 的 .exe 安装程序需要管理员批准，因为缺少 Microsoft Visual C++ Redistributable 时它也会一并安装。README 没有给出最低硬件要求，取决于你选择的模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Laya"
        ],
        "rows": [
          {
            "项目": "版本",
            "Laya": "3.2.1"
          },
          {
            "项目": "最后更新",
            "Laya": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "Laya": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Laya": "macOS、Windows、Linux（仅桌面）"
          },
          {
            "项目": "本地模型",
            "Laya": "Ollama、LM Studio 及任何兼容 OpenAI 的端点（据 README）"
          },
          {
            "项目": "价格",
            "Laya": "免费（模型费用由你的提供商收取）"
          },
          {
            "项目": "公司",
            "Laya": "未说明（隐私政策称其背后没有公司；维护者：Aayush Chawla）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Laya 能做什么",
        "content": [
          "**Laya 是一个通知指挥中心：这款桌面应用汇总你工作工具中的事件，用 AI 智能体分类和调研，并以可直接批准的 Action Card 呈现。** README 称它是开源、本地优先的 AI 通知指挥中心。",
          "它汇总 Gmail、Slack、GitHub、Bitbucket、Jira、Linear、Trello、Notion、Outlook 和 Google 日历。引擎会把事件分派给 Engineer、Comms、Ops、Sales、HR、Finance 等 AI 角色，跨平台关联相关卡片，并生成每日简报。已批准的操作，例如回复邮件或在拉取请求下评论，只有在你确认后才会执行；据网站，未经你明确批准，不会代你发送或更改任何内容。",
          "README 还列出：针对事件和文档的聊天侧边栏、让 Claude Code、Gemini CLI 或 Codex 等编程智能体按审批步骤处理任务的卡片工作区、在本地为拖入的 PDF、Word、Markdown 等文件建立索引的 Corpus、带月度预算上限的成本跟踪，以及同样通过 MCP 开放的读取工具。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**在设置中添加模型：README 列出用于本地模型的 Ollama 和 LM Studio、用自己的 API 密钥使用的 Anthropic、OpenAI 和 Google 模型，并可通过 LiteLLM 接入任何兼容 OpenAI 的端点。**"
        ],
        "columns": [
          "提供商",
          "资料中的说法"
        ],
        "rows": [
          {
            "提供商": "本地引擎（Ollama、LM Studio）",
            "资料中的说法": "README 把两者都列为本地选项；隐私政策称，使用完全本地的模型时，不会有数据通过 Laya 离开你的电脑"
          },
          {
            "提供商": "云端提供商",
            "资料中的说法": "README 列出可用自己的 API 密钥使用的 Claude、GPT 和 Gemini 模型，隐私政策还提到 OpenRouter"
          },
          {
            "提供商": "智能体后端",
            "资料中的说法": "据 README，分类流程可以改用已安装的命令行智能体（如 Claude Code、Codex、Gemini 或 Pi）运行，而不用 API 密钥"
          },
          {
            "提供商": "硬件",
            "资料中的说法": "README 没有给出最低硬件要求，取决于本地模型的大小"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Laya 安装与设置步骤",
        "numberedItems": [
          "从 GitHub 版本页下载对应系统的安装包并安装。",
          "首次启动时，应用会准备 Node.js 24，必要时安装 Python。",
          "在 Settings 中指向本地 Ollama 或 LM Studio 端点，或添加云端 API 密钥。",
          "连接你的工作工具，先查看最初的 Action Card 再批准。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "README 没有给出最低内存或显卡要求，实际需求由本地模型决定。",
          "版本页提供 macOS（Apple silicon 和 Intel）、Windows 和 Linux 安装包。",
          "README 称在 Windows 上升级内置 n8n 可能需要 15 到 30 分钟。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "让 Laya 起草邮件回复或 pull request 评论，在卡片上批准。",
          "阅读每日简报，而不是逐个打开工具。",
          "把 PDF、Word 或 Markdown 文件放入 Corpus，在聊天中提问。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "执行 `pip install laya`：该 PyPI 包与本应用无关（README）。",
          "较新发行版上 Linux AppImage 出现空白窗口：README 建议改用 `.deb` 或 `.rpm` 包。",
          "用户反馈：有未关闭的 issue 称，把已下线的 Gemini 模型设为路由会导致事件失败，OpenAI 默认模型将于 2027年1月14日停用。请在 Settings 中检查模型名称。",
          "处理敏感数据时选用云端服务商：部分工作数据会发给该服务商。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**据隐私政策，Laya 本身不收集个人数据，没有 Laya 运营的服务器，事件、卡片、聊天和设置都保存在你电脑上的 ~/.laya 下。** 你连接的服务仍会向外发送数据。"
        ],
        "items": [
          "据该政策，Laya 会把部分工作数据（如邮件内容、消息、工单文字和日历详情）发送给你配置的模型提供商；使用云端提供商时，适用该提供商的条款。",
          "据该政策，随附组件 ChromaDB、n8n、sentence-transformers 和 Hugging Face Hub 客户端可能向各自的维护者发送匿名遥测数据；Laya 会在启动时尝试关闭，但不能保证对所有版本都有效。",
          "Laya 使用你提供的 OAuth 令牌或 API 密钥连接工作账号，你批准某项操作后，它可以以你的身份执行；据该政策，凭据保存在操作系统的凭据存储中。",
          "据该政策，Laya 背后没有公司、托管服务或数据控制者，使用条款也没有写明国家或运营方地址，因此 PromptQuorum 没有找到公司或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya 与同类工具",
        "content": [
          "下面这些工具同样用 AI 处理邮件和工作消息。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Laya",
            "适合场景": "想用一个桌面信息流汇总 Slack、Gmail、GitHub 和 Jira，并让操作先准备好等待批准",
            "价格": "免费"
          },
          {
            "工具": "[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review)",
            "适合场景": "想要带 AI 智能体、能起草回复的自托管邮件客户端",
            "价格": "免费"
          },
          {
            "工具": "[Inbox Zero](/zh/power-local-llm/inbox-zero-review)",
            "适合场景": "想要整理 Gmail 或 Outlook 并预先起草回复的 AI 助手",
            "价格": "免费试用后付费"
          },
          {
            "工具": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "适合场景": "想要处理邮件、会议和项目、带本地知识图谱的 AI 同事",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Laya 免费吗？",
            "a": "软件采用 Apache-2.0 开源，可免费运行。模型费用由你连接的提供商收取，本地模型除硬件外不产生费用。"
          },
          {
            "q": "Laya 会自己发送邮件或消息吗？",
            "a": "据网站，未经你明确批准，不会代你发送或更改任何内容；操作会以带预览的卡片出现，由你批准或忽略。"
          },
          {
            "q": "有手机应用吗？",
            "a": "网站称 Laya 是适用于 macOS、Windows 和 Linux 的仅限桌面应用。"
          },
          {
            "q": "它和 PyPI 上的“laya”包是同一个东西吗？",
            "a": "不是。README 提醒，PyPI 上名为 laya 的包与这款应用无关。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Laya 适合希望用一个桌面信息流处理工作通知、由 AI 准备回复和操作再自己批准的职场人士，也适合看重能通过 Ollama 或 LM Studio 使用本地模型的人。",
          "需要注意：它需要访问你的工作账号；据其隐私政策，随附组件可能发送匿名遥测数据，数据也会发往你配置的云端模型；PromptQuorum 没有找到公司或国家；项目较新。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — 功能、安装、模型和注意事项。",
          "[官网](https://laya.aay.sh) — 定位、下载和平台。",
          "[隐私政策](https://laya.aay.sh/privacy.html) — 数据处理、遥测和提供商。",
          "[发布页](https://github.com/aayushch/laya/releases) — 3.2.1 版和安装文件。",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Agentic Inbox 评测](/zh/power-local-llm/agentic-inbox-review) — 带 AI 智能体的自托管邮件客户端。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Laya 可以使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-pt.webp",
    "title": "Análise do Laya: central de comando de IA com foco local para notificações de trabalho",
    "seoTitle": "Análise do Laya: caixa de trabalho com IA, Ollama",
    "intro": "O Laya é um aplicativo de desktop de código aberto que reúne as notificações de ferramentas de trabalho como Slack, Gmail, GitHub e Jira, faz agentes de IA pesquisarem sobre elas e prepara respostas e ações que você aprova ou descarta. Ele funciona com modelos locais via Ollama ou LM Studio, ou com modelos na nuvem e suas próprias chaves de API. Esta análise cobre instalação, modelos, tratamento de dados e alternativas.",
    "metaDescription": "Laya: central de comando de IA (Apache-2.0) para alertas do Slack, Gmail, GitHub e Jira que prepara ações para aprovar. Com Ollama, LM Studio ou nuvem.",
    "twitterDescription": "Análise do Laya: central de comando de IA de código aberto e com foco local para notificações de trabalho; Ollama, LM Studio ou nuvem.",
    "audience": "Profissionais com muitas notificações de trabalho, que querem que a IA prepare respostas e ações para aprovação e aceitam conectar contas de trabalho a um aplicativo de desktop.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "análise laya",
      "laya ollama",
      "central de notificações com ia",
      "caixa de trabalho com ia local",
      "laya lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Laya é um aplicativo de desktop gratuito, com licença Apache-2.0, que reúne as notificações das suas ferramentas de trabalho, faz agentes de IA pesquisarem sobre elas e prepara ações que você aprova, e pode rodar tanto com modelos locais via Ollama e LM Studio quanto com modelos na nuvem.** A versão mais recente é a v3.2.1, de 22 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Laya funciona com modelos locais?",
        "answer": "Sim, segundo o README, que cita Ollama e LM Studio como opções locais, modelos na nuvem da Anthropic, da OpenAI e do Google com chaves de API próprias e, via LiteLLM, qualquer endpoint compatível com a OpenAI. Segundo a política de privacidade, com modelos totalmente locais nenhum dado sai do seu computador por meio do Laya.",
        "bullets": [
          "Gratuito e de código aberto sob Apache-2.0.",
          "Instaladores de desktop para macOS, Windows e Linux; o site o descreve como um aplicativo somente para desktop.",
          "Ele precisa de conexões com suas contas de trabalho e, segundo a política de privacidade, componentes incluídos podem enviar telemetria anônima."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Laya",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
      },
      {
        "label": "Como configurar o Laya",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
            "text": "O Laya é um aplicativo de desktop de código aberto que reúne em um só fluxo as notificações de ferramentas de trabalho, faz agentes de IA pesquisarem sobre elas e prepara \"Action Cards\" que você aprova ou descarta."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o aplicativo, aponta para o Ollama ou o LM Studio ou adiciona uma chave de API na nuvem, conecta ferramentas como Slack, Gmail ou Jira e passa a revisar os cartões preparados em vez de ler cada notificação."
          }
        ],
        "items": [
          "Instalação: imagem de disco para macOS, .msi ou .exe para Windows, .deb ou AppImage para Linux; na primeira execução, o app configura um Python próprio se precisar e baixa o Node.js 24 para o n8n incluído.",
          "Modelos: Ollama e LM Studio para uso local, ou modelos da Anthropic, da OpenAI e do Google com chaves próprias; outros endpoints via LiteLLM.",
          "Fontes: Slack, Gmail, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook e Google Agenda.",
          "Recursos: personas de IA, Action Cards com prévia antes do envio, um resumo diário, chat sobre seus eventos e documentos e um índice local de documentos chamado Corpus.",
          "Situação: a versão 3.2.1 foi lançada em 22 de dezembro de 2026; o último commit do repositório é do mesmo dia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Laya na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Laya",
        "content": [
          "**Baixe o instalador para macOS, Windows ou Linux na página de releases do GitHub, instale-o e adicione nas configurações um endpoint local do Ollama ou do LM Studio, ou uma chave de API na nuvem.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Laya: Política de privacidade](https://laya.aay.sh/privacy.html)"
          },
          {
            "Item": "Documentação",
            "Link": "[Laya: Documentação](https://laya.aay.sh/docs.html)"
          },
          {
            "Item": "Download (macOS, Windows, Linux)",
            "Link": "[Laya Releases](https://github.com/aayushch/laya/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "O README lista um .dmg para macOS, um .msi ou .exe para Windows e um .deb ou .AppImage para Linux, e diz que não é preciso Python, Node nem Rust para executar uma versão compilada. Na primeira execução, o Laya usa um Python compatível se encontrar um e, caso contrário, configura o seu próprio, e baixa o Node.js 24 para uma pasta em ~/.laya para o n8n incluído. O instalador .exe do Windows pede aprovação de administrador porque também instala o Microsoft Visual C++ Redistributable quando ele falta. O README não informa requisitos mínimos de hardware; o modelo escolhido é que decide."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Laya"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Laya": "3.2.1"
          },
          {
            "Atributo": "Última atualização",
            "Laya": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Laya": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Laya": "macOS, Windows, Linux (somente desktop)"
          },
          {
            "Atributo": "Modelos locais",
            "Laya": "Ollama, LM Studio e qualquer endpoint compatível com a OpenAI (segundo o README)"
          },
          {
            "Atributo": "Preço",
            "Laya": "Grátis (o uso de modelos é cobrado pelo seu provedor)"
          },
          {
            "Atributo": "Empresa",
            "Laya": "Não informada (segundo a política de privacidade, não há empresa por trás; mantenedor: Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Laya faz",
        "content": [
          "**O Laya é uma central de comando de notificações: um aplicativo de desktop que reúne eventos das suas ferramentas de trabalho, os classifica e pesquisa com agentes de IA e os apresenta como Action Cards prontos para aprovação.** O README o descreve como uma central de notificações de IA de código aberto e com foco local.",
          "Ele agrega Gmail, Slack, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook e Google Agenda. Um motor encaminha os eventos para personas de IA como Engineer, Comms, Ops, Sales, HR e Finance, liga cartões relacionados entre plataformas e escreve um resumo diário. As ações aprovadas, como uma resposta por e-mail ou um comentário em um pull request, só são executadas depois da sua confirmação; segundo o site, nada é enviado nem alterado em seu nome sem a sua aprovação explícita.",
          "Outros recursos citados no README: uma barra lateral de chat sobre seus eventos e documentos, espaços de trabalho por cartão em que um agente de programação como Claude Code, Gemini CLI ou Codex avança por etapas de aprovação, um Corpus que indexa localmente arquivos PDF, Word, Markdown e outros que você solta no app, controle de custos com limites mensais e ferramentas de leitura que também são expostas por MCP."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Adicione um modelo nas configurações: o README cita Ollama e LM Studio para modelos locais, modelos da Anthropic, da OpenAI e do Google com chaves de API próprias e, via LiteLLM, qualquer endpoint compatível com a OpenAI.**"
        ],
        "columns": [
          "Provedor",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Provedor": "Motores locais (Ollama, LM Studio)",
            "O que dizem as fontes": "O README cita ambos como opções locais; segundo a política de privacidade, com modelos totalmente locais nenhum dado sai do seu computador por meio do Laya"
          },
          {
            "Provedor": "Provedores na nuvem",
            "O que dizem as fontes": "O README cita modelos Claude, GPT e Gemini com chaves de API próprias, e a política de privacidade menciona também o OpenRouter"
          },
          {
            "Provedor": "Backends de agentes",
            "O que dizem as fontes": "Segundo o README, o pipeline de classificação pode rodar em um agente de linha de comando instalado, como Claude Code, Codex, Gemini ou Pi, em vez de uma chave de API"
          },
          {
            "Provedor": "Hardware",
            "O que dizem as fontes": "O README não informa requisitos mínimos de hardware; o tamanho do modelo local é que decide"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Laya",
        "numberedItems": [
          "Baixe o instalador do seu sistema na página de versões do GitHub e instale.",
          "Na primeira execução, o app instala o Node.js 24 e, se preciso, o Python.",
          "Em Settings, aponte o Laya para um endpoint local do Ollama ou LM Studio, ou adicione uma chave de API na nuvem.",
          "Conecte suas ferramentas de trabalho e revise os primeiros Action Cards antes de aprovar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "O README não informa mínimos de RAM ou GPU; o modelo local define a exigência real.",
          "A página de versões traz pacotes para macOS (Apple silicon e Intel), Windows e Linux.",
          "No Windows, atualizar o n8n incluído pode levar de 15 a 30 minutos, segundo o README."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Deixe o Laya redigir uma resposta de e-mail ou um comentário de pull request e aprove pelo cartão.",
          "Leia o resumo diário em vez de abrir cada ferramenta.",
          "Solte arquivos PDF, Word ou Markdown no Corpus e pergunte sobre eles no chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Rodar `pip install laya`: esse pacote do PyPI não tem relação (README).",
          "Janela em branco no AppImage em distribuições recentes: o README sugere o pacote `.deb` ou `.rpm`.",
          "Relatos de usuários: issues abertas dizem que um modelo Gemini aposentado como roteador faz os eventos falharem e que modelos padrão da OpenAI serão desligados em 14 de janeiro de 2027. Confira os nomes dos modelos em Settings.",
          "Escolher um provedor na nuvem para dados sensíveis: parte dos seus dados de trabalho vai para ele."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, o Laya em si não coleta dados pessoais, não tem servidores operados por ele e guarda eventos, cartões, chats e configurações no seu computador, em ~/.laya.** O que você conecta continua enviando dados para fora."
        ],
        "items": [
          "Segundo a política, o Laya envia partes dos seus dados de trabalho, como conteúdo de e-mails, mensagens, textos de tarefas e detalhes de agenda, aos provedores de modelos que você configurar; com um provedor na nuvem, valem os termos desse provedor.",
          "Segundo a política, os componentes incluídos ChromaDB, n8n, sentence-transformers e o cliente do Hugging Face Hub podem enviar telemetria anônima aos seus próprios mantenedores; o Laya tenta desativá-la na inicialização, mas não pode garantir isso em todas as versões.",
          "O Laya se conecta às suas contas de trabalho com tokens OAuth ou chaves de API que você fornece e, depois da sua aprovação, pode agir em seu nome; segundo a política, as credenciais ficam no armazenamento de credenciais do sistema operacional.",
          "Segundo a política, não há empresa, serviço hospedado nem controlador de dados por trás do Laya, e os termos de uso não citam país nem endereço de operador, de modo que a PromptQuorum não encontrou empresa nem país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya frente às alternativas",
        "content": [
          "Estas ferramentas também usam IA para e-mails e mensagens de trabalho."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Laya",
            "Escolha se": "Você quer um único fluxo de desktop para Slack, Gmail, GitHub e Jira, com ações preparadas para sua aprovação",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review)",
            "Escolha se": "Você quer um cliente de e-mail auto-hospedado com um agente de IA que redige respostas",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Inbox Zero](/pt/power-local-llm/inbox-zero-review)",
            "Escolha se": "Você quer um assistente de IA que organiza o Gmail ou o Outlook e pré-redige respostas",
            "Preço": "Teste grátis, depois pago"
          },
          {
            "Ferramenta": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Escolha se": "Você quer um colega de IA para e-mails, reuniões e projetos com um grafo de conhecimento local",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Laya é gratuito?",
            "a": "O software é de código aberto sob Apache-2.0 e gratuito para executar. O uso de modelos é cobrado pelo provedor que você conectar, e modelos locais não custam nada além do seu hardware."
          },
          {
            "q": "O Laya envia e-mails ou mensagens por conta própria?",
            "a": "Segundo o site, nada é enviado nem alterado em seu nome sem a sua aprovação explícita; as ações aparecem como cartões com prévia que você aprova ou descarta."
          },
          {
            "q": "Existe um aplicativo para celular?",
            "a": "O site descreve o Laya como um aplicativo somente para desktop, para macOS, Windows e Linux."
          },
          {
            "q": "É o mesmo que o pacote \"laya\" do PyPI?",
            "a": "Não. O README avisa que o pacote do PyPI chamado laya não tem relação com este aplicativo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Laya combina com profissionais que querem um único fluxo de desktop para as notificações de trabalho, com respostas e ações preparadas pela IA para aprovação, e que valorizam poder usar modelos locais via Ollama ou LM Studio.",
          "As ressalvas: ele precisa de acesso às suas contas de trabalho, segundo a política de privacidade, componentes incluídos podem enviar telemetria anônima e dados vão para os modelos na nuvem que você configurar, a PromptQuorum não encontrou empresa nem país, o projeto é novo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — recursos, instalação, modelos e avisos.",
          "[Site](https://laya.aay.sh) — posicionamento, downloads e plataformas.",
          "[Política de privacidade](https://laya.aay.sh/privacy.html) — tratamento de dados, telemetria e provedores.",
          "[Releases](https://github.com/aayushch/laya/releases) — versão 3.2.1 e arquivos de instalação.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Agentic Inbox](/pt/power-local-llm/agentic-inbox-review) — um cliente de e-mail auto-hospedado com um agente de IA.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um motor que o Laya pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-ar.webp",
    "title": "مراجعة Laya: مركز قيادة بالذكاء الاصطناعي بتوجه محلي لإشعارات العمل",
    "seoTitle": "مراجعة Laya: صندوق عمل بالذكاء الاصطناعي مع Ollama",
    "intro": "Laya تطبيق مكتبي مفتوح المصدر يجمع إشعارات أدوات العمل مثل Slack وGmail وGitHub وJira، ويدع وكلاء الذكاء الاصطناعي يبحثون فيها، ثم يجهّز ردودًا وإجراءات توافق عليها أو تتجاهلها. يعمل مع نماذج محلية عبر Ollama أو LM Studio، أو مع نماذج سحابية بمفاتيح API الخاصة بك. تغطي هذه المراجعة التثبيت والنماذج ومعالجة البيانات والبدائل.",
    "metaDescription": "Laya مركز قيادة بالذكاء الاصطناعي (Apache-2.0) لإشعارات Slack وGmail وGitHub وJira، يجهّز إجراءات تعتمدها، مع Ollama أو LM Studio أو نماذج سحابية.",
    "twitterDescription": "مراجعة Laya: مركز قيادة مفتوح المصدر بتوجه محلي لإشعارات العمل، مع Ollama أو LM Studio أو نماذج سحابية.",
    "audience": "المهنيون الذين يتلقون إشعارات عمل كثيرة ويريدون أن يجهّز الذكاء الاصطناعي ردودًا وإجراءات يعتمدونها بأنفسهم، ولا مانع لديهم من ربط حسابات العمل بتطبيق مكتبي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "مراجعة laya",
      "laya ollama",
      "مركز إشعارات بالذكاء الاصطناعي",
      "صندوق عمل ذكي محلي",
      "laya lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya تطبيق مكتبي مجاني بترخيص Apache-2.0 يجمع إشعارات أدوات عملك، ويدع وكلاء الذكاء الاصطناعي يبحثون فيها، ويجهّز إجراءات تعتمدها بنفسك، ويمكنه العمل مع نماذج محلية عبر Ollama وLM Studio كما مع نماذج سحابية.** أحدث إصدار هو v3.2.1 بتاريخ 22 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Laya مع النماذج المحلية؟",
        "answer": "نعم، بحسب README الذي يذكر Ollama وLM Studio كخيارين محليين، ونماذج سحابية من Anthropic وOpenAI وGoogle بمفاتيح API الخاصة بك، وأي نقطة نهاية متوافقة مع OpenAI عبر LiteLLM. وبحسب سياسة الخصوصية، لا تغادر أي بيانات جهازك عبر Laya عند استخدام نماذج محلية بالكامل.",
        "bullets": [
          "مجاني ومفتوح المصدر بترخيص Apache-2.0.",
          "مثبّتات مكتبية لأنظمة macOS وWindows وLinux؛ ويصفه الموقع بأنه تطبيق مكتبي فقط.",
          "يحتاج إلى ربط حسابات العمل، وبحسب سياسة الخصوصية قد ترسل مكوّنات مضمّنة بيانات قياس مجهولة."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Laya",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "خطوات إعداد Laya",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
            "text": "Laya تطبيق مكتبي مفتوح المصدر يجمع إشعارات أدوات العمل في موجز واحد، ويدع وكلاء الذكاء الاصطناعي يبحثون فيها، ويجهّز «Action Cards» توافق عليها أو تتجاهلها."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق المكتبي وتربطه بـ Ollama أو LM Studio أو تضيف مفتاح API سحابيًا، ثم تربط أدوات مثل Slack أو Gmail أو Jira، وتراجع البطاقات المجهّزة بدل قراءة كل إشعار بنفسك."
          }
        ],
        "items": [
          "التثبيت: صورة قرص لـ macOS، وملف .msi أو .exe لـ Windows، وملف .deb أو AppImage لـ Linux؛ وفي أول تشغيل يجهّز التطبيق Python خاصًا به عند الحاجة وينزّل Node.js 24 لـ n8n المضمّن.",
          "النماذج: Ollama وLM Studio للاستخدام المحلي، أو نماذج Anthropic وOpenAI وGoogle بمفاتيحك الخاصة؛ ونقاط نهاية أخرى عبر LiteLLM.",
          "المصادر: Slack وGmail وGitHub وBitbucket وJira وLinear وTrello وNotion وOutlook وتقويم Google.",
          "الميزات: شخصيات ذكاء اصطناعي، وبطاقات Action Cards بمعاينة قبل الإرسال، وموجز يومي، ودردشة حول أحداثك ومستنداتك، وفهرس محلي للمستندات اسمه Corpus.",
          "الحالة: صدر الإصدار 3.2.1 في 22 ديسمبر 2026؛ وآخر إيداع في المستودع في اليوم نفسه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏Laya اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Laya",
        "content": [
          "**نزّل المثبّت الخاص بـ macOS أو Windows أو Linux من صفحة الإصدارات على GitHub وثبّته، ثم أضف في الإعدادات نقطة نهاية محلية لـ Ollama أو LM Studio أو مفتاح API سحابيًا.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Laya: سياسة الخصوصية](https://laya.aay.sh/privacy.html)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[Laya: التوثيق](https://laya.aay.sh/docs.html)"
          },
          {
            "البند": "التنزيل (macOS وWindows وLinux)",
            "الرابط": "[Laya الإصدارات](https://github.com/aayushch/laya/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "يذكر README ملف .dmg لنظام macOS وملف .msi أو .exe لنظام Windows وملف .deb أو .AppImage لنظام Linux، ويقول إن تشغيل نسخة الإصدار لا يتطلب Python أو Node أو Rust. في أول تشغيل يستخدم Laya نسخة Python متوافقة إن وجدها وإلا جهّز نسخته الخاصة، وينزّل Node.js 24 إلى مجلد تحت ~/.laya لـ n8n المضمّن. ويطلب مثبّت Windows بصيغة .exe موافقة المسؤول لأنه يثبّت أيضًا Microsoft Visual C++ Redistributable إن كانت مفقودة. لا يذكر README حدًا أدنى للعتاد؛ فالنموذج الذي تختاره هو الذي يحدده."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Laya"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Laya": "3.2.1"
          },
          {
            "البند": "آخر تحديث",
            "Laya": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Laya": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Laya": "macOS وWindows وLinux (مكتبي فقط)"
          },
          {
            "البند": "النماذج المحلية",
            "Laya": "Ollama وLM Studio وأي نقطة نهاية متوافقة مع OpenAI (بحسب README)"
          },
          {
            "البند": "السعر",
            "Laya": "مجاني (يحاسبك مزوّدك على استخدام النماذج)"
          },
          {
            "البند": "الشركة",
            "Laya": "غير مذكورة (بحسب سياسة الخصوصية لا توجد شركة وراءه؛ المشرف: Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Laya",
        "content": [
          "**Laya مركز قيادة للإشعارات: تطبيق مكتبي يجمع أحداث أدوات عملك، ويصنّفها ويبحث فيها بوكلاء الذكاء الاصطناعي، ويعرضها في بطاقات Action Cards جاهزة للموافقة.** يصفه README بأنه مركز إشعارات بالذكاء الاصطناعي مفتوح المصدر بتوجه محلي.",
          "يجمع Gmail وSlack وGitHub وBitbucket وJira وLinear وTrello وNotion وOutlook وتقويم Google. ويوجّه المحرك الأحداث إلى شخصيات ذكاء اصطناعي مثل Engineer وComms وOps وSales وHR وFinance، ويربط البطاقات المتصلة عبر المنصات، ويكتب موجزًا يوميًا. أما الإجراءات المعتمدة، مثل ردّ بالبريد أو تعليق على طلب سحب، فلا تُنفَّذ إلا بعد تأكيدك؛ وبحسب الموقع لا يُرسَل شيء ولا يتغير باسمك دون موافقتك الصريحة.",
          "ومن الميزات الأخرى في README: شريط دردشة جانبي حول أحداثك ومستنداتك، ومساحات عمل لكل بطاقة يمرّ فيها وكيل برمجة مثل Claude Code أو Gemini CLI أو Codex بخطوات موافقة، وCorpus يفهرس محليًا ملفات PDF وWord وMarkdown وغيرها التي تسقطها في التطبيق، وتتبّع للتكاليف بحدود شهرية، وأدوات قراءة تُتاح أيضًا عبر MCP."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**أضف نموذجًا في الإعدادات: يذكر README كلًا من Ollama وLM Studio للنماذج المحلية، ونماذج Anthropic وOpenAI وGoogle بمفاتيح API الخاصة بك، وأي نقطة نهاية متوافقة مع OpenAI عبر LiteLLM.**"
        ],
        "columns": [
          "المزوّد",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "المزوّد": "المحركات المحلية (Ollama وLM Studio)",
            "ما تقوله المصادر": "يذكر README الاثنين كخيارين محليين؛ وبحسب سياسة الخصوصية لا تغادر أي بيانات جهازك عبر Laya عند استخدام نماذج محلية بالكامل"
          },
          {
            "المزوّد": "المزوّدون السحابيون",
            "ما تقوله المصادر": "يذكر README نماذج Claude وGPT وGemini بمفاتيح API الخاصة بك، وتذكر سياسة الخصوصية OpenRouter أيضًا"
          },
          {
            "المزوّد": "واجهات الوكلاء الخلفية",
            "ما تقوله المصادر": "بحسب README يمكن تشغيل مسار التصنيف عبر وكيل سطر أوامر مثبّت مثل Claude Code أو Codex أو Gemini أو Pi بدل مفتاح API"
          },
          {
            "المزوّد": "العتاد",
            "ما تقوله المصادر": "لا يذكر README حدًا أدنى للعتاد؛ ويحدده حجم النموذج المحلي"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Laya",
        "numberedItems": [
          "نزّل المثبّت المناسب لنظامك من صفحة إصدارات GitHub وثبّته.",
          "عند التشغيل الأول يجهّز التطبيق Node.js 24 وPython عند الحاجة.",
          "في Settings وجّه Laya إلى نقطة اتصال محلية لـ Ollama أو LM Studio، أو أضف مفتاح API سحابيًا.",
          "اربط أدوات عملك وراجع أولى بطاقات الإجراءات قبل اعتماد أي منها."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "لا يذكر README حدًّا أدنى للذاكرة أو المعالج الرسومي؛ فالنموذج المحلي هو ما يحدد المتطلب الفعلي.",
          "تتوفر في صفحة الإصدارات حزم لـ macOS ‏(Apple silicon وIntel) وWindows وLinux.",
          "على Windows قد تستغرق ترقية n8n المضمّن من 15 إلى 30 دقيقة بحسب README."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "دع Laya يصوغ ردًّا بريديًا أو تعليقًا على pull request واعتمده من البطاقة.",
          "اقرأ الإحاطة اليومية بدل فتح كل أداة.",
          "أضف ملفات PDF أو Word أو Markdown إلى Corpus واسأل عنها في الدردشة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "تنفيذ `pip install laya`: هذه الحزمة على PyPI لا علاقة لها بالتطبيق (README).",
          "نافذة فارغة مع AppImage على توزيعات Linux الحديثة: يقترح README حزمة `.deb` أو `.rpm`.",
          "بلاغات مستخدمين: مشكلات مفتوحة تذكر أن نموذج Gemini متوقفًا عند استخدامه موجّهًا يُفشل الأحداث، وأن نماذج OpenAI الافتراضية ستتوقف في 14 يناير 2027. تحقق من أسماء النماذج في Settings.",
          "اختيار مزوّد سحابي للبيانات الحساسة: يصل إليه جزء من بيانات عملك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب سياسة الخصوصية، لا يجمع Laya نفسه بيانات شخصية، ولا توجد خوادم يشغّلها، ويحفظ الأحداث والبطاقات والمحادثات والإعدادات على جهازك تحت ~/.laya.** وما تربطه به يظل يرسل بيانات إلى الخارج."
        ],
        "items": [
          "بحسب السياسة، يرسل Laya أجزاءً من بيانات عملك، مثل محتوى البريد والرسائل ونصوص المهام وتفاصيل التقويم، إلى مزوّدي النماذج الذين تضبطهم؛ وعند استخدام مزوّد سحابي تسري شروط ذلك المزوّد.",
          "بحسب السياسة، قد ترسل المكوّنات المضمّنة ChromaDB وn8n وsentence-transformers وعميل Hugging Face Hub بيانات قياس مجهولة إلى مشرفيها؛ ويحاول Laya إيقاف ذلك عند البدء لكنه لا يضمنه في كل الإصدارات.",
          "يتصل Laya بحسابات عملك عبر رموز OAuth أو مفاتيح API التي تقدّمها، ويمكنه التصرف باسمك بعد أن توافق على إجراء ما؛ وبحسب السياسة تُحفظ بيانات الاعتماد في مخزن بيانات الاعتماد في نظام التشغيل.",
          "بحسب السياسة لا توجد شركة ولا خدمة مستضافة ولا مسؤول عن البيانات وراء Laya، ولا تذكر شروط الاستخدام دولة أو عنوان مشغّل، لذلك لم تجد PromptQuorum شركة ولا دولة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya مقابل البدائل",
        "content": [
          "تستخدم هذه الأدوات أيضًا الذكاء الاصطناعي للتعامل مع البريد ورسائل العمل."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Laya",
            "اخترها إذا": "تريد موجزًا مكتبيًا واحدًا لـ Slack وGmail وGitHub وJira مع إجراءات مجهّزة لموافقتك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review)",
            "اخترها إذا": "تريد عميل بريد مستضافًا ذاتيًا مع وكيل ذكاء اصطناعي يكتب مسودات الردود",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Inbox Zero](/ar/power-local-llm/inbox-zero-review)",
            "اخترها إذا": "تريد مساعد ذكاء اصطناعي يرتّب Gmail أو Outlook ويجهّز مسودات الردود",
            "السعر": "تجربة مجانية ثم مدفوعة"
          },
          {
            "الأداة": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "اخترها إذا": "تريد زميل ذكاء اصطناعي للبريد والاجتماعات والمشاريع مع رسم معرفي محلي",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Laya مجاني؟",
            "a": "البرنامج مفتوح المصدر بترخيص Apache-2.0 ومجاني التشغيل. يحاسبك المزوّد الذي تربطه على استخدام النماذج، والنماذج المحلية لا تكلّف شيئًا سوى عتادك."
          },
          {
            "q": "هل يرسل Laya رسائل أو بريدًا من تلقاء نفسه؟",
            "a": "بحسب الموقع لا يُرسَل شيء ولا يتغير باسمك دون موافقتك الصريحة؛ وتظهر الإجراءات كبطاقات بمعاينة توافق عليها أو تتجاهلها."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "يصف الموقع Laya بأنه تطبيق مكتبي فقط لأنظمة macOS وWindows وLinux."
          },
          {
            "q": "هل هو نفسه حزمة «laya» على PyPI؟",
            "a": "لا. يحذّر README من أن حزمة PyPI التي تحمل اسم laya لا علاقة لها بهذا التطبيق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Laya المهنيين الذين يريدون موجزًا مكتبيًا واحدًا لإشعارات العمل مع ردود وإجراءات يجهّزها الذكاء الاصطناعي لاعتمادها، ويقدّرون إمكانية استخدام نماذج محلية عبر Ollama أو LM Studio.",
          "التحفظات: يحتاج إلى الوصول إلى حسابات عملك، وبحسب سياسة الخصوصية قد ترسل مكوّنات مضمّنة بيانات قياس مجهولة وتذهب البيانات إلى النماذج السحابية التي تضبطها، ولم تجد PromptQuorum شركة ولا دولة، والمشروع حديث."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — الميزات والتثبيت والنماذج والتنبيهات.",
          "[الموقع](https://laya.aay.sh) — التموضع والتنزيلات والمنصات.",
          "[سياسة الخصوصية](https://laya.aay.sh/privacy.html) — معالجة البيانات والقياس عن بُعد والمزوّدون.",
          "[الإصدارات](https://github.com/aayushch/laya/releases) — الإصدار 3.2.1 وملفات التثبيت.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Agentic Inbox](/ar/power-local-llm/agentic-inbox-review) — عميل بريد مستضاف ذاتيًا مع وكيل ذكاء اصطناعي.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يمكن لـ Laya استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/laya-review-hero-ko.webp",
    "title": "Laya 리뷰: 업무 알림을 모으는 로컬 우선 AI 커맨드 센터",
    "seoTitle": "Laya 리뷰: 로컬 우선 AI 업무 수신함과 Ollama",
    "intro": "Laya는 Slack, Gmail, GitHub, Jira 같은 업무 도구의 알림을 모아 AI 에이전트가 조사하게 하고, 승인하거나 거절할 수 있는 답장과 작업을 준비해 주는 오픈소스 데스크톱 앱입니다. Ollama나 LM Studio의 로컬 모델로도, 자신의 API 키를 쓰는 클라우드 모델로도 동작합니다. 이 리뷰는 설치, 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "Laya는 Apache-2.0 AI 커맨드 센터로, Slack·Gmail·GitHub·Jira 알림에서 승인용 작업을 준비하며 Ollama, LM Studio 또는 클라우드 모델로 동작합니다.",
    "twitterDescription": "Laya 리뷰: 업무 알림용 오픈소스 로컬 우선 AI 커맨드 센터. Ollama, LM Studio, 클라우드 지원.",
    "audience": "업무 알림이 많고, AI가 준비한 답장과 작업을 직접 승인하고 싶으며, 업무 계정을 데스크톱 앱에 연결해도 괜찮은 직장인.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "laya review",
    "targetKeywords": [
      "Laya 리뷰",
      "Laya Ollama",
      "AI 알림 커맨드 센터",
      "로컬 우선 AI 업무 수신함",
      "Laya LM Studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laya는 업무 도구의 알림을 모아 AI 에이전트가 조사하게 하고 승인할 작업을 준비해 주는 무료 Apache-2.0 라이선스 데스크톱 앱으로, Ollama와 LM Studio의 로컬 모델은 물론 클라우드 모델로도 쓸 수 있습니다.** 최신 릴리스는 2026년 12월 22일의 v3.2.1입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Laya는 로컬 모델에서 작동하나요?",
        "answer": "네, README에 따르면 로컬 옵션으로 Ollama와 LM Studio를, 자신의 API 키를 쓰는 Anthropic·OpenAI·Google 클라우드 모델을, LiteLLM을 통한 OpenAI 호환 엔드포인트를 지원합니다. 개인정보 처리방침에 따르면 완전히 로컬인 모델을 쓸 때는 Laya를 통해 데이터가 컴퓨터 밖으로 나가지 않습니다.",
        "bullets": [
          "Apache-2.0 오픈소스로 무료입니다.",
          "macOS, Windows, Linux용 데스크톱 설치 파일이 있으며, 웹사이트는 데스크톱 전용 앱이라고 설명합니다.",
          "업무 계정 연결이 필요하며, 개인정보 처리방침에 따르면 함께 포함된 구성 요소가 익명 텔레메트리를 보낼 수 있습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Laya 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "Laya 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
            "text": "Laya는 업무 도구의 알림을 하나의 피드로 모으고 AI 에이전트가 조사하게 한 뒤, 승인하거나 거절할 수 있는 \"Action Card\"를 준비하는 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "데스크톱 앱을 설치하고 Ollama나 LM Studio에 연결하거나 클라우드 API 키를 추가한 뒤 Slack, Gmail, Jira 같은 도구를 연결하면, 알림을 하나씩 읽는 대신 준비된 카드를 검토하면 됩니다."
          }
        ],
        "items": [
          "설치: macOS는 디스크 이미지, Windows는 .msi 또는 .exe, Linux는 .deb 또는 AppImage. 첫 실행 시 필요하면 앱이 자체 Python을 준비하고 포함된 n8n용으로 Node.js 24를 내려받습니다.",
          "모델: 로컬은 Ollama와 LM Studio, 클라우드는 자신의 키로 Anthropic, OpenAI, Google 모델. 다른 엔드포인트는 LiteLLM을 통합니다.",
          "연동 대상: Slack, Gmail, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook, Google 캘린더.",
          "기능: AI 페르소나, 보내기 전에 미리 볼 수 있는 Action Card, 일일 브리핑, 이벤트와 문서에 대한 채팅, Corpus라는 로컬 문서 색인.",
          "상태: 버전 3.2.1이 2026년 12월 22일에 공개되었고 저장소의 최근 커밋도 같은 날짜입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Laya를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Laya 받기",
        "content": [
          "**GitHub 릴리스 페이지에서 macOS, Windows, Linux용 설치 파일을 받아 설치한 뒤, 설정에서 로컬 Ollama 또는 LM Studio 엔드포인트나 클라우드 API 키를 추가합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[laya.aay.sh](https://laya.aay.sh)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Laya: 개인정보 처리방침](https://laya.aay.sh/privacy.html)"
          },
          {
            "항목": "문서",
            "링크": "[Laya: 문서](https://laya.aay.sh/docs.html)"
          },
          {
            "항목": "다운로드(macOS, Windows, Linux)",
            "링크": "[Laya 릴리스](https://github.com/aayushch/laya/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Laya GitHub](https://github.com/aayushch/laya)"
          }
        ],
        "note": "README는 macOS용 .dmg, Windows용 .msi 또는 .exe, Linux용 .deb 또는 .AppImage를 제시하며 릴리스 빌드를 실행하는 데 Python, Node, Rust가 필요하지 않다고 말합니다. 첫 실행 시 Laya는 호환되는 Python을 찾으면 그것을 쓰고, 없으면 자체 Python을 준비하며, 포함된 n8n용으로 Node.js 24를 ~/.laya 아래 폴더에 내려받습니다. Windows의 .exe 설치 프로그램은 Microsoft Visual C++ Redistributable이 없을 때 함께 설치하므로 관리자 승인을 요구합니다. README에는 최소 하드웨어 사양이 없으며, 선택한 모델에 따라 달라집니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Laya"
        ],
        "rows": [
          {
            "항목": "버전",
            "Laya": "3.2.1"
          },
          {
            "항목": "최근 업데이트",
            "Laya": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "Laya": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Laya": "macOS, Windows, Linux(데스크톱 전용)"
          },
          {
            "항목": "로컬 모델",
            "Laya": "Ollama, LM Studio, OpenAI 호환 엔드포인트(README 기준)"
          },
          {
            "항목": "가격",
            "Laya": "무료(모델 사용료는 제공업체가 청구)"
          },
          {
            "항목": "회사",
            "Laya": "명시 없음(개인정보 처리방침에 따르면 뒤에 회사가 없음, 메인테이너: Aayush Chawla)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Laya가 하는 일",
        "content": [
          "**Laya는 알림 커맨드 센터입니다. 업무 도구의 이벤트를 모아 AI 에이전트로 분류·조사하고, 바로 승인할 수 있는 Action Card로 보여 주는 데스크톱 앱입니다.** README는 이를 오픈소스 로컬 우선 AI 알림 커맨드 센터라고 설명합니다.",
          "Gmail, Slack, GitHub, Bitbucket, Jira, Linear, Trello, Notion, Outlook, Google 캘린더를 모읍니다. 엔진이 이벤트를 Engineer, Comms, Ops, Sales, HR, Finance 같은 AI 페르소나로 보내고, 플랫폼을 가로질러 관련 카드를 연결하며, 일일 브리핑을 작성합니다. 이메일 답장이나 풀 리퀘스트 댓글 같은 승인된 작업은 확인한 뒤에만 실행되며, 웹사이트에 따르면 명시적 승인 없이는 사용자 대신 아무것도 보내거나 바꾸지 않습니다.",
          "README에는 그 밖에 이벤트와 문서에 대한 채팅 사이드바, Claude Code, Gemini CLI, Codex 같은 코딩 에이전트가 승인 단계를 거치며 작업하는 카드별 워크스페이스, 앱에 끌어다 놓은 PDF·Word·Markdown 등의 파일을 로컬에서 색인하는 Corpus, 월별 예산 한도가 있는 비용 추적, MCP로도 노출되는 읽기 도구가 나옵니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**설정에서 모델을 추가합니다. README는 로컬 모델용 Ollama와 LM Studio, 자신의 API 키를 쓰는 Anthropic·OpenAI·Google 모델, LiteLLM을 통한 OpenAI 호환 엔드포인트를 제시합니다.**"
        ],
        "columns": [
          "제공업체",
          "자료의 설명"
        ],
        "rows": [
          {
            "제공업체": "로컬 엔진(Ollama, LM Studio)",
            "자료의 설명": "README는 둘 다 로컬 옵션으로 제시하며, 개인정보 처리방침에 따르면 완전히 로컬인 모델을 쓸 때는 Laya를 통해 데이터가 컴퓨터 밖으로 나가지 않습니다"
          },
          {
            "제공업체": "클라우드 제공업체",
            "자료의 설명": "README는 자신의 API 키를 쓰는 Claude, GPT, Gemini 모델을 제시하고, 개인정보 처리방침에는 OpenRouter도 나옵니다"
          },
          {
            "제공업체": "에이전트 백엔드",
            "자료의 설명": "README에 따르면 분류 파이프라인은 API 키 대신 Claude Code, Codex, Gemini, Pi 같은 설치된 CLI 에이전트로 실행할 수 있습니다"
          },
          {
            "제공업체": "하드웨어",
            "자료의 설명": "README에는 최소 하드웨어 사양이 없으며, 로컬 모델의 크기에 따라 달라집니다"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Laya 설정 방법",
        "numberedItems": [
          "GitHub 릴리스 페이지에서 시스템에 맞는 설치 파일을 받아 설치합니다.",
          "첫 실행 때 앱이 Node.js 24와 필요하면 Python을 준비합니다.",
          "Settings에서 로컬 Ollama 또는 LM Studio 엔드포인트를 지정하거나 클라우드 API 키를 추가합니다.",
          "업무 도구를 연결하고, 첫 Action Card는 확인한 뒤 승인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "README에는 최소 RAM이나 GPU 수치가 없으며 실제 요구 사양은 로컬 모델이 결정합니다.",
          "릴리스 페이지에 macOS(Apple silicon 및 Intel), Windows, Linux 패키지가 있습니다.",
          "README에 따르면 Windows에서 내장 n8n 업그레이드에 15~30분이 걸릴 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "이메일 답장이나 풀 리퀘스트 댓글 초안을 받아 카드에서 승인합니다.",
          "도구를 하나씩 여는 대신 일일 브리핑을 읽습니다.",
          "PDF, Word, Markdown 파일을 Corpus에 넣고 채팅에서 질문합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "`pip install laya` 실행: 이 PyPI 패키지는 무관합니다(README).",
          "최신 배포판에서 Linux AppImage가 빈 창으로 뜸: README는 `.deb` 또는 `.rpm` 패키지를 권합니다.",
          "사용자 보고: 지원 종료된 Gemini 모델을 라우터로 두면 이벤트가 실패하고, OpenAI 기본 모델이 2027년 1월 14일 종료된다는 이슈가 열려 있습니다. Settings의 모델 이름을 확인하세요.",
          "민감한 데이터에 클라우드 제공업체 선택: 업무 데이터 일부가 해당 업체로 전송됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 Laya 자체는 개인 데이터를 수집하지 않고, Laya가 운영하는 서버도 없으며, 이벤트·카드·채팅·설정은 컴퓨터의 ~/.laya 아래에 저장됩니다.** 연결한 서비스로는 여전히 데이터가 나갑니다."
        ],
        "items": [
          "방침에 따르면 Laya는 이메일 내용, 메시지, 이슈 텍스트, 캘린더 정보 같은 업무 데이터의 일부를 사용자가 설정한 모델 제공업체로 보냅니다. 클라우드 제공업체를 쓰면 그 제공업체의 약관이 적용됩니다.",
          "방침에 따르면 함께 포함된 ChromaDB, n8n, sentence-transformers, Hugging Face Hub 클라이언트는 각 메인테이너에게 익명 텔레메트리를 보낼 수 있습니다. Laya는 시작할 때 이를 끄려고 시도하지만 모든 버전에서 보장할 수는 없다고 합니다.",
          "Laya는 사용자가 제공한 OAuth 토큰이나 API 키로 업무 계정에 연결하며, 사용자가 작업을 승인하면 사용자의 신원으로 동작할 수 있습니다. 방침에 따르면 자격 증명은 운영체제의 자격 증명 저장소에 보관됩니다.",
          "방침에 따르면 Laya 뒤에는 회사도, 호스팅 서비스도, 데이터 관리자도 없으며, 이용약관에도 국가나 운영자 주소가 없어 PromptQuorum은 회사도 국가도 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Laya와 대안 비교",
        "content": [
          "다음 도구들도 이메일과 업무 메시지에 AI를 사용합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Laya",
            "이럴 때 선택": "Slack, Gmail, GitHub, Jira를 하나의 데스크톱 피드로 보고 승인용 작업을 준비받고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review)",
            "이럴 때 선택": "답장 초안을 쓰는 AI 에이전트가 있는 셀프 호스팅 이메일 클라이언트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Inbox Zero](/ko/power-local-llm/inbox-zero-review)",
            "이럴 때 선택": "Gmail이나 Outlook을 정리하고 답장 초안을 미리 써 주는 AI 어시스턴트가 필요할 때",
            "가격": "무료 체험 후 유료"
          },
          {
            "도구": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "이럴 때 선택": "로컬 지식 그래프로 이메일, 회의, 프로젝트를 다루는 AI 동료가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Laya는 무료인가요?",
            "a": "소프트웨어는 Apache-2.0 오픈소스이며 무료로 실행할 수 있습니다. 모델 사용료는 연결한 제공업체가 청구하고, 로컬 모델은 하드웨어 외에 비용이 들지 않습니다."
          },
          {
            "q": "Laya가 알아서 이메일이나 메시지를 보내나요?",
            "a": "웹사이트에 따르면 명시적 승인 없이는 사용자 대신 아무것도 보내거나 바꾸지 않습니다. 작업은 미리 보기가 있는 카드로 나타나며, 승인하거나 거절할 수 있습니다."
          },
          {
            "q": "모바일 앱이 있나요?",
            "a": "웹사이트는 Laya를 macOS, Windows, Linux용 데스크톱 전용 앱이라고 설명합니다."
          },
          {
            "q": "PyPI의 \"laya\" 패키지와 같은 것인가요?",
            "a": "아닙니다. README는 laya라는 이름의 PyPI 패키지가 이 앱과 무관하다고 경고합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Laya는 업무 알림을 하나의 데스크톱 피드로 모으고 AI가 준비한 답장과 작업을 승인하는 방식으로 쓰고 싶은 직장인, 그리고 Ollama나 LM Studio로 로컬 모델을 쓸 선택지를 중요하게 여기는 사람에게 맞습니다.",
          "유의할 점: 업무 계정에 대한 접근이 필요하고, 개인정보 처리방침에 따르면 포함된 구성 요소가 익명 텔레메트리를 보낼 수 있으며 데이터가 설정한 클라우드 모델로도 전달됩니다. 또 PromptQuorum은 회사도 국가도 찾지 못했고, 프로젝트가 아직 새롭다는 점도 있습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/aayushch/laya#readme) — 기능, 설치, 모델, 유의 사항.",
          "[웹사이트](https://laya.aay.sh) — 포지셔닝, 다운로드, 지원 플랫폼.",
          "[개인정보 처리방침](https://laya.aay.sh/privacy.html) — 데이터 처리, 텔레메트리, 제공업체.",
          "[릴리스](https://github.com/aayushch/laya/releases) — 버전 3.2.1과 설치 파일.",
          "[GitHub: issue 25](https://github.com/aayushch/laya/issues/25)",
          "[GitHub: issue 84](https://github.com/aayushch/laya/issues/84)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Agentic Inbox 리뷰](/ko/power-local-llm/agentic-inbox-review) — AI 에이전트가 있는 셀프 호스팅 이메일 클라이언트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Laya가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
