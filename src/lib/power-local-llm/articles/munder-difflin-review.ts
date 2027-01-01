// Munder Difflin Review: desktop office that runs a team of AI coding agents (Claude Code, Codex, OpenCode and more); local models optional
// Slug: munder-difflin-review
// Facts read 2026-12-23 from munderdiffl.in (home, FAQ, contact), harnessmd.com (download page with release notes for 0.6.6, pricing, privacy policy effective 1 December 2026, terms),
// the GitHub repo and API (HarnessMD/munder-difflin, formerly chaitanyagiri/munder-difflin), README.md, TELEMETRY.md and the Releases page (installers up to v0.5.5). Not hands-on tested, no network capture.
// Telemetry/account statements differ between README+TELEMETRY.md, the privacy policy and the download page; the review states each, attributed, and says PromptQuorum did not check which applies to 0.6.6.
// Stale-project warning is OFF (version 0.6.6 published 2026-12-22). HQ US from harnessmd.com/terms (Delaware governing law).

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
    "heroImage": "/images/munder-difflin-review-hero-en.webp",
    "title": "Munder Difflin Review: Your Coding CLIs as One Team",
    "seoTitle": "Munder Difflin Review: Run Coding CLIs as One Team",
    "intro": "Munder Difflin is a desktop app for macOS, Windows and Linux that runs a team of AI agents as an office you can watch. Each agent is a real coding CLI, such as Claude Code, Codex or OpenCode, running in its own terminal on your computer. This review covers what the app does, where local AI models fit in, what is and is not AI, installation, and the privacy statements the project makes.",
    "metaDescription": "Munder Difflin runs Claude Code, Codex, OpenCode and other CLIs as one team you can watch, on your own plans. Setup, local models, privacy.",
    "twitterDescription": "Run the coding CLIs you already pay for as one team you can watch: an orchestrator hands out work and asks when it needs you.",
    "audience": "Developers who already use AI coding CLIs and want one desktop app to run several of them as a team, with optional local models.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "munder difflin review",
      "munder difflin download",
      "munder difflin local models",
      "ai agent office desktop app",
      "multi agent harness claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflin turns the coding CLIs you already use into one team you can watch: an orchestrator hands out the work and asks you only when something needs you, its README says.** Each agent runs on your own plan or key, and local models such as Ollama are an optional path.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Munder Difflin run local AI models?",
        "answer": "Only if you connect them. The README says local models (Ollama, LM Studio, vLLM) are set in Settings, Agents & Models, with OpenCode on Ollama as its example; otherwise each agent's engine talks to its own provider.",
        "bullets": [
          "The Classic edition is free and MIT-licensed; Pro, Max and Teams plans are paid and not open source.",
          "Installers exist for macOS, Windows and Linux; at least one agent CLI is required.",
          "The README and the privacy policy describe telemetry and accounts differently (see Privacy and Limits)."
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
        "label": "Get Munder Difflin",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Munder Difflin",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "Local AI Models and What Is AI",
        "anchor": "local-models"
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
            "text": "Munder Difflin is a free, MIT-licensed desktop app that runs a team of AI coding agents as a pixel-art office you can watch."
          },
          {
            "type": "plain-terms",
            "text": "You hire agents, give each a role and an engine, and hand work to Michael, the orchestrator; every agent is the real command-line tool you already use, running in its own terminal."
          }
        ],
        "items": [
          "Twelve engines are listed, from Claude Code and Codex to OpenCode and Qwen, plus any custom command.",
          "Agents, memory and tasks are plain files in a folder you choose; the shared hive that connects them is a local git repository.",
          "The app adds a task board, shared memory search, schedules, webhooks, Slack threads and MCP servers and skills.",
          "Version 0.6.6 was published on 23 December 2026; the README says releases on GitHub now ship as source code.",
          "A circuit breaker watches agents for loops and runaway spend, according to the README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review is based on the website, documentation and repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Munder Difflin",
        "content": [
          "**Download the installer for your system from harnessmd.com/download, then make sure at least one supported agent CLI is installed and signed in.** The download page lists version 0.6.6, published on 23 December 2026."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Link": "[.dmg for Apple silicon and Intel](https://harnessmd.com/download)"
          },
          {
            "Item": "Windows",
            "Link": "[setup.exe for x64](https://harnessmd.com/download)"
          },
          {
            "Item": "Linux",
            "Link": "[.AppImage for x86_64](https://harnessmd.com/download)"
          },
          {
            "Item": "Website",
            "Link": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "Item": "Source code",
            "Link": "[Munder Difflin on GitHub](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "Item": "Pricing",
            "Link": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Munder Difflin privacy policy](https://harnessmd.com/privacy)"
          }
        ],
        "note": "The download page says the Windows app and installers are signed by HarnessMD Inc. and does not say the same for macOS or Linux. GitHub Releases carries installers up to version 0.5.5 (1 October 2026); the README says later releases ship as source code, and a build from source needs Node 22 and a C/C++ toolchain and is unsigned. At least one agent CLI is required (the download page names Claude Code, Codex, OpenCode and Antigravity), and an in-app guide can install some of them."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Munder Difflin",
        "content": [
          "**The order follows the [download page](https://harnessmd.com/download).**"
        ],
        "numberedItems": [
          "Install at least one agent CLI, such as Claude Code, Codex or OpenCode, and sign in.",
          "Download the installer for your system from the download page and open the app; it looks for CLIs on your path.",
          "No engine yet? The in-app guide can install Claude Code, Codex or Antigravity.",
          "For local models, enter the endpoint in Settings, Agents & Models.",
          "Give the first agent a task and watch the floor, or press V for the console."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Munder Difflin"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Munder Difflin": "0.6.6"
          },
          {
            "Attribute": "Last updated",
            "Munder Difflin": "23 December 2026"
          },
          {
            "Attribute": "License",
            "Munder Difflin": "MIT (Classic); Pro is not open source"
          },
          {
            "Attribute": "Platform",
            "Munder Difflin": "macOS, Windows, Linux"
          },
          {
            "Attribute": "Engines",
            "Munder Difflin": "12 agent CLIs plus a custom command"
          },
          {
            "Attribute": "Local models",
            "Munder Difflin": "Optional: Ollama, LM Studio, vLLM"
          },
          {
            "Attribute": "Price",
            "Munder Difflin": "Free; paid Pro, Max and Teams plans"
          },
          {
            "Attribute": "Company",
            "Munder Difflin": "HarnessMD Inc., a Delaware company"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Systems:** macOS (Apple silicon and Intel), Windows x64, Linux x86_64 (AppImage).",
          "**Installer size:** about 357 MB for macOS, 235 MB for Windows, 290 MB for Linux.",
          "**RAM and disk:** the download page lists no minimum.",
          "**Engines:** at least one supported CLI with your own subscription or key."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "What Munder Difflin Does",
        "content": [
          "**Munder Difflin turns a set of AI coding CLIs into one team you manage from a single window.** The README says you hire agents, give each a role, a face and a model, and hand them work in plain words: research, writing, analysis, planning, support and operations, and code too.",
          "Every agent is a real terminal process with its own folder, memory and mailbox, and agents talk to each other through the hive, a local git repository of plain files. Michael, the orchestrator, takes your request, hands each piece to an agent and asks you only when something needs you, such as spend or deletions.",
          "Around that sit a kanban task board, search of shared memory by exact text or by meaning, schedules, webhooks, Slack threads, MCP servers and skills, and file and git views. The name is a parody; the README says the project is not affiliated with NBC's The Office or Dunder Mifflin.",
          "The MIT-licensed source is called Classic. The site says the free plan includes Pro features up to a monthly allowance of work tokens, that Pro adds a cloud copy of your office memory, webhooks and the Stapler capture tool, that Max adds a Cloud Office and that Teams adds seats."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Local AI Models and What Is AI",
        "content": [
          "**The app brings no model of its own: the AI is whatever each agent's engine uses.** The site says agents run on the plans you already pay for through each engine's own sign-in, and that engines taking an API key, such as OpenCode, Crush and Pi, get it once in Settings and keep it on your computer.",
          "**Local models are an optional path.** The README says local models (Ollama, LM Studio, vLLM) go in Settings, Agents & Models. The download page also says a Whisper model ships inside the app for dictation and meetings, with the audio staying on your computer."
        ],
        "columns": [
          "Part",
          "AI or not"
        ],
        "rows": [
          {
            "Part": "Agents and their models",
            "AI or not": "AI: the CLI engine you connect"
          },
          {
            "Part": "Orchestrator (Michael)",
            "AI or not": "Routes work; README names no model"
          },
          {
            "Part": "Memory search",
            "AI or not": "By text or meaning; method not stated"
          },
          {
            "Part": "Dictation and meetings",
            "AI or not": "AI: Whisper model that ships in the app"
          },
          {
            "Part": "Task board and schedules",
            "AI or not": "Not AI: conventional app features"
          },
          {
            "Part": "Agent files (the hive)",
            "AI or not": "Not AI: plain files in a local git repo"
          },
          {
            "Part": "Circuit breaker",
            "AI or not": "Not AI: guard rail against loops and spend"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Delegate.** Tell Michael what you need, for example a research summary, and he hands pieces to agents.",
          "**Track work.** Use the kanban task board and schedules.",
          "**Send work from Slack.** A thread request comes back in the same thread.",
          "**Search memory.** Look up shared memory by exact text or by meaning."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, your prompts, code and files stay on your computer unless you use one of four features that need some of them, but the sources describe telemetry and accounts differently.**"
        ],
        "items": [
          "Privacy policy (effective 1 December 2026): the app does not send the developer your prompts, code, files or API keys, except for Teams messages (encrypted), a Cloud Office (listed as coming soon), the Pro cloud copy of your knowledge base (sent to Supermemory) and Office Connect (searches and hand-offs through mcp.harnessmd.com).",
          "Each engine talks to its own provider, as it does on its own, according to the site FAQ, so your prompts reach whichever provider an agent uses unless it runs on a local model.",
          "README and TELEMETRY.md: a build from the repository carries no analytics key and sends nothing; builds made with a key send anonymous usage counts to PostHog that can be switched off in Settings or with DO_NOT_TRACK.",
          "Privacy policy: from version 0.5.8, usage events and token counts are required, there is no setting to turn them off and DO_NOT_TRACK is not followed; the policy and TELEMETRY.md both say the events exclude prompts, files and agent output.",
          "Account: the privacy policy says that from version 0.5.2 the app needs an account and a free one is enough, while the download page says there is no account for the solo path.",
          "The privacy policy names the developer's service providers: Clerk for sign-in, Stripe for payments, Supermemory for the Pro knowledge copy and Fly.io for the Cloud Office. Each engine's own terms apply to your plan with that provider."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**No CLI installed or signed in.** A missing CLI shows as a card in the agent’s terminal with an Install button.",
          "**Updating with several offices open.** The release notes say to quit all offices first when coming from 0.6.3 or earlier.",
          "**Old Claude Code.** The release notes require a recent Claude Code version for the newest Claude models.",
          "**Building from source.** The result is unsigned, so macOS and Windows show a warning on first launch."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin vs. Alternatives",
        "content": [
          "These cover parts of the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Munder Difflin",
            "Pick it when": "You want several agent CLIs as one team in a desktop office",
            "Price": "Free; paid plans"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want one terminal coding agent that also supports local models",
            "Price": "Free core"
          },
          {
            "Tool": "[Multica](/power-local-llm/multica-review)",
            "Pick it when": "You want a self-hosted workspace to assign and review agent work",
            "Price": "Free; paid plans"
          },
          {
            "Tool": "[Mission Control](/power-local-llm/mission-control-review)",
            "Pick it when": "You want a self-hosted control plane to dispatch tasks and track spend",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Munder Difflin only for code?",
            "a": "No. The README and the site say agents take on research, writing, analysis, planning, support and operations as well as code, although the engines it runs are coding CLIs."
          },
          {
            "q": "Which website is the official one?",
            "a": "The site lists munderdiffl.in, harnessmd.com and munderdifflin.ai as its official domains; downloads, pricing and the privacy policy are on harnessmd.com. The GitHub repository moved from chaitanyagiri to the HarnessMD organization, and the old address redirects."
          },
          {
            "q": "What limits the free plan?",
            "a": "The pricing page says the free plan includes Pro features for 200 million tokens a month. The privacy policy says the app counts tokens on your computer and, on the free plan, sends the monthly total to the developer's server."
          },
          {
            "q": "Can Claude or ChatGPT in the browser use it?",
            "a": "With Pro, chat apps such as Claude, ChatGPT, Gemini and Grok can search your office memory and hand tasks to it through MCP, per the site; ChatGPT works fully on Business, Enterprise and Edu plans."
          },
          {
            "q": "Is there a phone app?",
            "a": "No. The pricing page lists a mobile app as coming soon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Munder Difflin suits developers who already pay for coding CLIs and want one visual workspace to run several of them as a team, with local models as an optional route through engines that support them.",
          "The reservations: models and billing stay with each engine's provider, the sources describe accounts and usage events differently, and the Pro, Max and Teams features are not open source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README, license and build steps.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — the events the project says it sends.",
          "[Munder Difflin website](https://munderdiffl.in) — editions, engines, FAQ and official domains.",
          "[Download page](https://harnessmd.com/download) — version, installers and release notes.",
          "[Pricing](https://harnessmd.com/pricing) — free plan allowance and paid plans.",
          "[Privacy policy](https://harnessmd.com/privacy) — what stays local, usage events and cloud features.",
          "[Terms](https://harnessmd.com/terms) — company and governing law.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — installers up to version 0.5.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode Review](/power-local-llm/opencode-review) — a terminal coding agent with local model support.",
          "[Multica Review](/power-local-llm/multica-review) — assign and review work from coding agents.",
          "[Mission Control Review](/power-local-llm/mission-control-review) — a self-hosted control plane for agent runtimes.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "your coding CLIs as one team you can watch",
      "fact": "The README says each agent runs the real CLI you already use on your own plan, and that Michael, the orchestrator, takes your request, hands pieces to agents and asks you only when something needs you.",
      "sourceUrl": "https://github.com/HarnessMD/munder-difflin#readme",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://github.com/HarnessMD/munder-difflin"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/munder-difflin-review-hero-de.webp",
    "title": "Munder Difflin Review: Coding-CLIs als ein Team",
    "seoTitle": "Munder Difflin Review: Coding-CLIs als ein Team",
    "intro": "Munder Difflin ist eine Desktop-App für macOS, Windows und Linux, die ein Team aus KI-Agenten als Büro betreibt, dem man bei der Arbeit zusehen kann. Jeder Agent ist ein echtes Coding-CLI wie Claude Code, Codex oder OpenCode und läuft in einem eigenen Terminal auf Ihrem Rechner. Diese Rezension zeigt, was die App leistet, wo lokale KI-Modelle ins Spiel kommen, was KI ist und was nicht, die Installation und die Datenschutzangaben des Projekts.",
    "metaDescription": "Munder Difflin führt Claude Code, Codex, OpenCode und andere CLIs als sichtbares Team auf Ihren Tarifen aus. Einrichtung, lokale Modelle, Datenschutz.",
    "twitterDescription": "Die Coding-CLIs, die Sie schon bezahlen, als ein Team zum Zusehen: ein Orchestrator verteilt Arbeit und fragt bei Bedarf.",
    "audience": "Entwickler, die bereits KI-Coding-CLIs nutzen und mehrere davon als Team in einer Desktop-App betreiben möchten, optional mit lokalen Modellen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "munder difflin test",
      "munder difflin download",
      "munder difflin lokale modelle",
      "ki agenten büro desktop app",
      "multi agent harness claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflin macht aus den Coding-CLIs, die Sie schon nutzen, ein Team zum Zusehen: Laut README verteilt ein Orchestrator die Arbeit und fragt Sie nur, wenn es nötig ist.** Jeder Agent läuft über Ihren eigenen Tarif oder Schlüssel, lokale Modelle wie Ollama sind ein optionaler Weg.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Munder Difflin lokale KI-Modelle aus?",
        "answer": "Nur, wenn Sie sie anbinden. Laut README werden lokale Modelle (Ollama, LM Studio, vLLM) unter Einstellungen, Agents & Models eingetragen, als Beispiel dient OpenCode mit Ollama; sonst spricht die Engine jedes Agenten mit ihrem eigenen Anbieter.",
        "bullets": [
          "Die Classic-Edition ist kostenlos und MIT-lizenziert; Pro, Max und Teams sind kostenpflichtig und nicht Open Source.",
          "Installer gibt es für macOS, Windows und Linux; mindestens ein Agent-CLI ist nötig.",
          "README und Datenschutzerklärung beschreiben Telemetrie und Konten unterschiedlich (siehe Datenschutz und Grenzen)."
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
        "label": "Munder Difflin herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Munder Difflin einrichten",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "Lokale KI-Modelle und was KI ist",
        "anchor": "local-models"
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
            "text": "Munder Difflin ist eine kostenlose, MIT-lizenzierte Desktop-App, die ein Team aus KI-Coding-Agenten als Pixel-Art-Büro betreibt, dem man zusehen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie stellen Agenten ein, geben jedem eine Rolle und eine Engine und übergeben die Arbeit an Michael, den Orchestrator; jeder Agent ist das echte Kommandozeilen-Tool, das Sie schon nutzen, in einem eigenen Terminal."
          }
        ],
        "items": [
          "Zwölf Engines sind aufgeführt, von Claude Code und Codex bis OpenCode und Qwen, plus beliebige eigene Befehle.",
          "Agenten, Gedächtnis und Aufgaben sind einfache Dateien in einem Ordner Ihrer Wahl; der gemeinsame Hive, der sie verbindet, ist ein lokales Git-Repository.",
          "Die App ergänzt Aufgabentafel, Suche im gemeinsamen Gedächtnis, Zeitpläne, Webhooks, Slack-Threads sowie MCP-Server und Skills.",
          "Version 0.6.6 erschien am 23. Dezember 2026; laut README erscheinen Releases auf GitHub inzwischen als Quellcode.",
          "Ein Leistungsschalter überwacht Agenten auf Schleifen und ausufernde Kosten, so das README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst ausprobiert: Diese Rezension stützt sich auf Website, Dokumentation und Repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Munder Difflin herunterladen",
        "content": [
          "**Laden Sie den Installer für Ihr System von harnessmd.com/download herunter und stellen Sie sicher, dass mindestens ein unterstütztes Agent-CLI installiert und angemeldet ist.** Die Download-Seite nennt Version 0.6.6, veröffentlicht am 23. Dezember 2026."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "macOS",
            "Link": "[.dmg für Apple Silicon und Intel](https://harnessmd.com/download)"
          },
          {
            "Angebot": "Windows",
            "Link": "[setup.exe für x64](https://harnessmd.com/download)"
          },
          {
            "Angebot": "Linux",
            "Link": "[.AppImage für x86_64](https://harnessmd.com/download)"
          },
          {
            "Angebot": "Website",
            "Link": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Munder Difflin auf GitHub](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "Angebot": "Preise",
            "Link": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Munder Difflin](https://harnessmd.com/privacy)"
          }
        ],
        "note": "Laut Download-Seite sind die Windows-App und ihre Installer von HarnessMD Inc. signiert; zu macOS und Linux steht dort nichts Entsprechendes. GitHub Releases enthält Installer bis Version 0.5.5 (1. Oktober 2026); laut README erscheinen spätere Releases als Quellcode, und ein Build aus dem Quellcode braucht Node 22 sowie eine C/C++-Toolchain und ist unsigniert. Mindestens ein Agent-CLI ist nötig (die Download-Seite nennt Claude Code, Codex, OpenCode und Antigravity); eine In-App-Anleitung kann einige davon installieren."
      },
      "setup": {
        "id": "setup",
        "title": "Munder Difflin einrichten",
        "content": [
          "**Die Reihenfolge folgt der [Download-Seite](https://harnessmd.com/download).**"
        ],
        "numberedItems": [
          "Mindestens eine Agenten-CLI wie Claude Code, Codex oder OpenCode installieren und anmelden.",
          "Installer für Ihr System von der Download-Seite laden und die App öffnen; sie sucht CLIs in Ihrem Pfad.",
          "Noch keine Engine? Die Anleitung in der App kann Claude Code, Codex oder Antigravity installieren.",
          "Für lokale Modelle den Endpunkt unter Settings, Agents & Models eintragen.",
          "Dem ersten Agenten eine Aufgabe geben und zusehen oder mit V die Konsole öffnen."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Munder Difflin"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Munder Difflin": "0.6.6"
          },
          {
            "Merkmal": "Letztes Update",
            "Munder Difflin": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Munder Difflin": "MIT (Classic); Pro ist nicht Open Source"
          },
          {
            "Merkmal": "Plattform",
            "Munder Difflin": "macOS, Windows, Linux"
          },
          {
            "Merkmal": "Engines",
            "Munder Difflin": "12 Agent-CLIs plus eigener Befehl"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Munder Difflin": "Optional: Ollama, LM Studio, vLLM"
          },
          {
            "Merkmal": "Preis",
            "Munder Difflin": "Kostenlos; Pro, Max und Teams kostenpflichtig"
          },
          {
            "Merkmal": "Firma",
            "Munder Difflin": "HarnessMD Inc., ein Unternehmen aus Delaware"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "items": [
          "**Systeme:** macOS (Apple Silicon und Intel), Windows x64, Linux x86_64 (AppImage).",
          "**Installergröße:** etwa 357 MB für macOS, 235 MB für Windows, 290 MB für Linux.",
          "**RAM und Speicher:** Die Download-Seite nennt kein Minimum.",
          "**Engines:** mindestens eine unterstützte CLI mit eigenem Abo oder Schlüssel."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "Was Munder Difflin macht",
        "content": [
          "**Munder Difflin macht aus mehreren KI-Coding-CLIs ein Team, das Sie in einem Fenster steuern.** Laut README stellen Sie Agenten ein, geben jedem eine Rolle, ein Gesicht und ein Modell und übergeben Aufgaben in einfachen Worten: Recherche, Texte, Analyse, Planung, Support, Betrieb und auch Code.",
          "Jeder Agent ist ein echter Terminalprozess mit eigenem Ordner, Gedächtnis und Postfach, und die Agenten tauschen sich über den Hive aus, ein lokales Git-Repository aus einfachen Dateien. Michael, der Orchestrator, nimmt Ihre Anfrage entgegen, verteilt die Teile an Agenten und fragt Sie nur, wenn etwas Ihre Entscheidung braucht, etwa Ausgaben oder Löschungen.",
          "Dazu kommen eine Kanban-Aufgabentafel, die Suche im gemeinsamen Gedächtnis nach genauem Text oder nach Bedeutung, Zeitpläne, Webhooks, Slack-Threads, MCP-Server und Skills sowie Datei- und Git-Ansichten. Der Name ist eine Parodie; laut README hat das Projekt keine Verbindung zu NBCs The Office oder Dunder Mifflin.",
          "Der MIT-lizenzierte Quellcode heißt Classic. Laut Website enthält der kostenlose Plan Pro-Funktionen bis zu einem monatlichen Kontingent an Arbeits-Tokens; Pro ergänzt eine Cloud-Kopie des Büro-Gedächtnisses, Webhooks und das Aufnahmewerkzeug Stapler, Max ein Cloud-Büro und Teams weitere Plätze."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Lokale KI-Modelle und was KI ist",
        "content": [
          "**Die App bringt kein eigenes Modell mit: KI ist, was die Engine des jeweiligen Agenten nutzt.** Laut Website laufen Agenten auf den Tarifen, die Sie ohnehin bezahlen, über die Anmeldung der jeweiligen Engine; Engines mit API-Schlüssel wie OpenCode, Crush und Pi erhalten ihn einmal in den Einstellungen und speichern ihn auf Ihrem Rechner.",
          "**Lokale Modelle sind ein optionaler Weg.** Laut README gehören lokale Modelle (Ollama, LM Studio, vLLM) unter Einstellungen, Agents & Models. Die Download-Seite nennt außerdem ein Whisper-Modell, das für Diktat und Meetings in der App enthalten ist, wobei das Audio auf Ihrem Rechner bleibt."
        ],
        "columns": [
          "Teil",
          "KI oder nicht"
        ],
        "rows": [
          {
            "Teil": "Agenten und ihre Modelle",
            "KI oder nicht": "KI: die angebundene CLI-Engine"
          },
          {
            "Teil": "Orchestrator (Michael)",
            "KI oder nicht": "Verteilt Arbeit; README nennt kein Modell"
          },
          {
            "Teil": "Gedächtnissuche",
            "KI oder nicht": "Nach Text oder Bedeutung; Methode offen"
          },
          {
            "Teil": "Diktat und Meetings",
            "KI oder nicht": "KI: Whisper-Modell in der App"
          },
          {
            "Teil": "Aufgabentafel und Zeitpläne",
            "KI oder nicht": "Keine KI: übliche App-Funktionen"
          },
          {
            "Teil": "Agentendateien (Hive)",
            "KI oder nicht": "Keine KI: Dateien in lokalem Git-Repo"
          },
          {
            "Teil": "Leistungsschalter",
            "KI oder nicht": "Keine KI: Schutz vor Schleifen und Kosten"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Delegieren.** Michael sagen, was Sie brauchen, etwa eine Recherche; er verteilt die Teile.",
          "**Arbeit verfolgen.** Kanban-Board und Zeitpläne nutzen.",
          "**Aus Slack beauftragen.** Die Antwort kommt im selben Thread.",
          "**Gedächtnis durchsuchen.** Nach exaktem Text oder Bedeutung suchen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Ihre Prompts, Ihr Code und Ihre Dateien auf Ihrem Rechner, außer Sie nutzen eine von vier Funktionen, die einen Teil davon brauchen; die Quellen beschreiben Telemetrie und Konten jedoch unterschiedlich.**"
        ],
        "items": [
          "Datenschutzerklärung (gültig ab 1. Dezember 2026): Die App sendet dem Entwickler weder Prompts, Code, Dateien noch API-Schlüssel, außer bei Teams-Nachrichten (verschlüsselt), einem Cloud-Büro (als „bald verfügbar“ genannt), der Pro-Cloud-Kopie der Wissensbasis (an Supermemory) und Office Connect (Suchen und Übergaben über mcp.harnessmd.com).",
          "Laut FAQ der Website spricht jede Engine mit ihrem eigenen Anbieter, wie sie es allein täte; Ihre Prompts erreichen also den Anbieter, den ein Agent nutzt, es sei denn, er läuft mit einem lokalen Modell.",
          "README und TELEMETRY.md: Ein Build aus dem Repository enthält keinen Analytics-Schlüssel und sendet nichts; Builds mit Schlüssel senden anonyme Nutzungszahlen an PostHog, die sich in den Einstellungen oder mit DO_NOT_TRACK abschalten lassen.",
          "Datenschutzerklärung: Ab Version 0.5.8 sind Nutzungsereignisse und Token-Zähler erforderlich, es gibt keine Abschaltoption und DO_NOT_TRACK wird nicht beachtet; Erklärung und TELEMETRY.md nennen beide, dass die Ereignisse keine Prompts, Dateien oder Agentenausgaben enthalten.",
          "Konto: Laut Datenschutzerklärung braucht die App ab Version 0.5.2 ein Konto, ein kostenloses genügt; die Download-Seite sagt dagegen, für den Solo-Weg gebe es kein Konto.",
          "Die Datenschutzerklärung nennt die Dienstleister des Entwicklers: Clerk für die Anmeldung, Stripe für Zahlungen, Supermemory für die Pro-Wissenskopie und Fly.io für das Cloud-Büro. Für Ihren Tarif beim jeweiligen Anbieter gelten dessen eigene Bedingungen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Keine CLI installiert oder angemeldet.** Eine fehlende CLI erscheint als Karte im Terminal mit Install-Schaltfläche.",
          "**Update bei mehreren offenen Büros.** Laut Release-Notizen ab 0.6.3 oder älter zuerst alle Büros beenden.",
          "**Veraltetes Claude Code.** Für die neuesten Claude-Modelle verlangen die Release-Notizen eine aktuelle Version.",
          "**Aus dem Quellcode bauen.** Das Ergebnis ist unsigniert, macOS und Windows warnen beim ersten Start."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Munder Difflin",
            "Sinnvoll, wenn": "Sie mehrere Agent-CLIs als Team in einem Desktop-Büro betreiben wollen",
            "Preis": "Kostenlos; Bezahlpläne"
          },
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Sinnvoll, wenn": "Sie einen Terminal-Coding-Agenten mit Unterstützung für lokale Modelle suchen",
            "Preis": "Kern kostenlos"
          },
          {
            "Werkzeug": "[Multica](/de/power-local-llm/multica-review)",
            "Sinnvoll, wenn": "Sie einen selbst gehosteten Arbeitsbereich zum Zuweisen und Prüfen von Agentenarbeit wollen",
            "Preis": "Kostenlos; Bezahlpläne"
          },
          {
            "Werkzeug": "[Mission Control](/de/power-local-llm/mission-control-review)",
            "Sinnvoll, wenn": "Sie eine selbst gehostete Steuerzentrale für Aufgaben und Kosten wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Munder Difflin nur für Code gedacht?",
            "a": "Nein. Laut README und Website übernehmen Agenten auch Recherche, Texte, Analyse, Planung, Support und Betrieb, obwohl die ausgeführten Engines Coding-CLIs sind."
          },
          {
            "q": "Welche Website ist die offizielle?",
            "a": "Die Website nennt munderdiffl.in, harnessmd.com und munderdifflin.ai als offizielle Domains; Downloads, Preise und Datenschutzerklärung liegen auf harnessmd.com. Das GitHub-Repository ist von chaitanyagiri in die Organisation HarnessMD umgezogen, die alte Adresse leitet weiter."
          },
          {
            "q": "Was begrenzt den kostenlosen Plan?",
            "a": "Laut Preisseite enthält der kostenlose Plan Pro-Funktionen für 200 Millionen Tokens im Monat. Laut Datenschutzerklärung zählt die App Tokens auf Ihrem Rechner und sendet im kostenlosen Plan die Monatssumme an den Server des Entwicklers."
          },
          {
            "q": "Können Claude oder ChatGPT im Browser es nutzen?",
            "a": "Mit Pro können Chat-Apps wie Claude, ChatGPT, Gemini und Grok laut Website per MCP das Büro-Gedächtnis durchsuchen und Aufgaben übergeben; ChatGPT funktioniert vollständig in Business-, Enterprise- und Edu-Tarifen."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Nein. Die Preisseite nennt eine mobile App als „bald verfügbar“."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Munder Difflin eignet sich für Entwickler, die bereits für Coding-CLIs zahlen und einen visuellen Arbeitsbereich suchen, in dem mehrere davon als Team laufen, mit lokalen Modellen als optionalem Weg über Engines, die sie unterstützen.",
          "Die Vorbehalte: Modelle und Abrechnung bleiben beim Anbieter der jeweiligen Engine, die Quellen beschreiben Konten und Nutzungsereignisse unterschiedlich, und die Funktionen von Pro, Max und Teams sind nicht Open Source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README, Lizenz und Build-Schritte.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — die Ereignisse, die das Projekt nach eigenen Angaben sendet.",
          "[Website von Munder Difflin](https://munderdiffl.in) — Editionen, Engines, FAQ und offizielle Domains.",
          "[Download-Seite](https://harnessmd.com/download) — Version, Installer und Release Notes.",
          "[Preise](https://harnessmd.com/pricing) — Kontingent des kostenlosen Plans und Bezahlpläne.",
          "[Datenschutzerklärung](https://harnessmd.com/privacy) — was lokal bleibt, Nutzungsereignisse und Cloud-Funktionen.",
          "[Nutzungsbedingungen](https://harnessmd.com/terms) — Unternehmen und anwendbares Recht.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — Installer bis Version 0.5.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenCode Review](/de/power-local-llm/opencode-review) — ein Terminal-Coding-Agent mit Unterstützung für lokale Modelle.",
          "[Multica Review](/de/power-local-llm/multica-review) — Arbeit von Coding-Agenten zuweisen und prüfen.",
          "[Mission Control Review](/de/power-local-llm/mission-control-review) — eine selbst gehostete Steuerzentrale für Agent-Runtimes.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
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
    "heroImage": "/images/munder-difflin-review-hero-es.webp",
    "title": "Reseña de Munder Difflin: tus CLI de código en equipo",
    "seoTitle": "Reseña Munder Difflin: tus CLI de código en equipo",
    "intro": "Munder Difflin es una aplicación de escritorio para macOS, Windows y Linux que gestiona un equipo de agentes de IA como una oficina que puedes ver trabajar. Cada agente es una CLI de programación real, como Claude Code, Codex u OpenCode, que se ejecuta en su propio terminal en tu ordenador. Esta reseña explica qué hace la aplicación, dónde encajan los modelos de IA local, qué es IA y qué no, la instalación y lo que el proyecto declara sobre privacidad.",
    "metaDescription": "Munder Difflin ejecuta Claude Code, Codex, OpenCode y otras CLI como un equipo visible, con tus planes. Instalación, modelos locales y privacidad.",
    "twitterDescription": "Las CLI de código que ya pagas, como un equipo visible: un orquestador reparte el trabajo y te pregunta cuando hace falta.",
    "audience": "Desarrolladores que ya usan CLI de programación con IA y quieren una sola app de escritorio para ejecutar varias como equipo, con modelos locales opcionales.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "reseña munder difflin",
      "descargar munder difflin",
      "munder difflin modelos locales",
      "oficina de agentes ia app de escritorio",
      "arnés multiagente claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflin convierte las CLI de programación que ya usas en un equipo que puedes observar: según su README, un orquestador reparte el trabajo y solo te pregunta cuando hace falta.** Cada agente usa tu plan o clave, y los modelos locales como Ollama son una vía opcional.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Munder Difflin ejecuta modelos de IA local?",
        "answer": "Solo si los conectas. Según el README, los modelos locales (Ollama, LM Studio, vLLM) se configuran en Settings, Agents & Models, con OpenCode sobre Ollama como ejemplo; si no, el motor de cada agente habla con su propio proveedor.",
        "bullets": [
          "La edición Classic es gratuita y tiene licencia MIT; Pro, Max y Teams son de pago y no son de código abierto.",
          "Hay instaladores para macOS, Windows y Linux; se necesita al menos una CLI de agente.",
          "El README y la política de privacidad describen de forma distinta la telemetría y las cuentas (ver Privacidad y límites)."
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
        "label": "Obtener Munder Difflin",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Munder Difflin",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "Modelos de IA local y qué es IA",
        "anchor": "local-models"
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
            "text": "Munder Difflin es una app de escritorio gratuita con licencia MIT que gestiona un equipo de agentes de programación con IA como una oficina en pixel art que puedes ver trabajar."
          },
          {
            "type": "plain-terms",
            "text": "Contratas agentes, das a cada uno un rol y un motor y pasas el trabajo a Michael, el orquestador; cada agente es la herramienta de línea de comandos que ya usas, en su propio terminal."
          }
        ],
        "items": [
          "Se listan doce motores, desde Claude Code y Codex hasta OpenCode y Qwen, además de cualquier comando propio.",
          "Agentes, memoria y tareas son archivos simples en una carpeta que eliges; el hive compartido que los conecta es un repositorio git local.",
          "La app añade un tablero de tareas, búsqueda en la memoria compartida, programaciones, webhooks, hilos de Slack y servidores MCP y skills.",
          "La versión 0.6.6 se publicó el 23 de diciembre de 2026; según el README, las versiones en GitHub ahora se publican como código fuente.",
          "Un cortacircuitos vigila a los agentes por bucles y gasto descontrolado, según el README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sin prueba práctica: esta reseña se basa en la web, la documentación y el repositorio."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Munder Difflin",
        "content": [
          "**Descarga el instalador para tu sistema desde harnessmd.com/download y comprueba que haya al menos una CLI de agente compatible instalada y con sesión iniciada.** La página de descargas indica la versión 0.6.6, publicada el 23 de diciembre de 2026."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Enlace": "[.dmg para Apple silicon e Intel](https://harnessmd.com/download)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[setup.exe para x64](https://harnessmd.com/download)"
          },
          {
            "Elemento": "Linux",
            "Enlace": "[.AppImage para x86_64](https://harnessmd.com/download)"
          },
          {
            "Elemento": "Sitio web",
            "Enlace": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Munder Difflin en GitHub](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Munder Difflin](https://harnessmd.com/privacy)"
          }
        ],
        "note": "La página de descargas dice que la app de Windows y sus instaladores están firmados por HarnessMD Inc. y no dice lo mismo de macOS ni de Linux. GitHub Releases incluye instaladores hasta la versión 0.5.5 (1 de octubre de 2026); según el README, las versiones posteriores se publican como código fuente, y compilarlas requiere Node 22 y una cadena de herramientas C/C++ y el resultado no está firmado. Se necesita al menos una CLI de agente (la página nombra Claude Code, Codex, OpenCode y Antigravity); una guía dentro de la app puede instalar algunas."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Munder Difflin",
        "content": [
          "**El orden sigue la [página de descargas](https://harnessmd.com/download).**"
        ],
        "numberedItems": [
          "Instala al menos una CLI de agente, como Claude Code, Codex u OpenCode, e inicia sesión.",
          "Descarga el instalador de tu sistema y abre la app; busca las CLI en tu PATH.",
          "¿Aún sin motor? La guía de la app puede instalar Claude Code, Codex o Antigravity.",
          "Para modelos locales, indica el endpoint en Settings, Agents & Models.",
          "Da la primera tarea a un agente y obsérvalo, o pulsa V para la consola."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Munder Difflin"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Munder Difflin": "0.6.6"
          },
          {
            "Atributo": "Última actualización",
            "Munder Difflin": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Munder Difflin": "MIT (Classic); Pro no es de código abierto"
          },
          {
            "Atributo": "Plataforma",
            "Munder Difflin": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Motores",
            "Munder Difflin": "12 CLI de agentes y un comando propio"
          },
          {
            "Atributo": "Modelos locales",
            "Munder Difflin": "Opcional: Ollama, LM Studio, vLLM"
          },
          {
            "Atributo": "Precio",
            "Munder Difflin": "Gratis; planes Pro, Max y Teams de pago"
          },
          {
            "Atributo": "Empresa",
            "Munder Difflin": "HarnessMD Inc., empresa de Delaware"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Sistemas:** macOS (Apple silicon e Intel), Windows x64, Linux x86_64 (AppImage).",
          "**Tamaño del instalador:** unos 357 MB en macOS, 235 MB en Windows y 290 MB en Linux.",
          "**RAM y disco:** la página de descargas no fija un mínimo.",
          "**Motores:** al menos una CLI compatible con tu suscripción o clave."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "Qué hace Munder Difflin",
        "content": [
          "**Munder Difflin convierte varias CLI de programación con IA en un equipo que gestionas desde una sola ventana.** Según el README, contratas agentes, das a cada uno un rol, una cara y un modelo, y les encargas trabajo con palabras sencillas: investigación, redacción, análisis, planificación, soporte, operaciones y también código.",
          "Cada agente es un proceso de terminal real, con su propia carpeta, memoria y buzón, y los agentes se comunican a través del hive, un repositorio git local de archivos simples. Michael, el orquestador, recibe tu petición, reparte cada parte entre los agentes y solo te consulta cuando hace falta, por ejemplo por un gasto o un borrado.",
          "Alrededor hay un tablero kanban de tareas, búsqueda en la memoria compartida por texto exacto o por significado, programaciones, webhooks, hilos de Slack, servidores MCP y skills, y vistas de archivos y de git. El nombre es una parodia; el README aclara que el proyecto no está afiliado a The Office de NBC ni a Dunder Mifflin.",
          "El código fuente con licencia MIT se llama Classic. Según el sitio, el plan gratuito incluye funciones Pro hasta una cuota mensual de tokens de trabajo; Pro añade una copia en la nube de la memoria de la oficina, webhooks y la herramienta de captura Stapler, Max añade una Cloud Office y Teams añade puestos."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos de IA local y qué es IA",
        "content": [
          "**La app no incluye ningún modelo propio: la IA es lo que use el motor de cada agente.** Según el sitio, los agentes funcionan con los planes que ya pagas, mediante el inicio de sesión de cada motor; los motores que usan clave de API, como OpenCode, Crush y Pi, la reciben una vez en los ajustes y la guardan en tu ordenador.",
          "**Los modelos locales son una vía opcional.** Según el README, los modelos locales (Ollama, LM Studio, vLLM) se indican en Settings, Agents & Models. La página de descargas también dice que la app incluye un modelo Whisper para dictado y reuniones, con el audio en tu ordenador."
        ],
        "columns": [
          "Parte",
          "¿IA o no?"
        ],
        "rows": [
          {
            "Parte": "Agentes y sus modelos",
            "¿IA o no?": "IA: el motor CLI que conectas"
          },
          {
            "Parte": "Orquestador (Michael)",
            "¿IA o no?": "Reparte el trabajo; el README no nombra modelo"
          },
          {
            "Parte": "Búsqueda en memoria",
            "¿IA o no?": "Por texto o significado; método no indicado"
          },
          {
            "Parte": "Dictado y reuniones",
            "¿IA o no?": "IA: modelo Whisper incluido en la app"
          },
          {
            "Parte": "Tablero y programaciones",
            "¿IA o no?": "No es IA: funciones habituales de la app"
          },
          {
            "Parte": "Archivos de agentes (hive)",
            "¿IA o no?": "No es IA: archivos en un repo git local"
          },
          {
            "Parte": "Cortacircuitos",
            "¿IA o no?": "No es IA: freno ante bucles y gasto"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Delegar.** Pide a Michael lo que necesitas, como un resumen; él reparte las partes.",
          "**Seguir el trabajo.** Usa el tablero kanban y las programaciones.",
          "**Pedir desde Slack.** La respuesta vuelve en el mismo hilo.",
          "**Buscar en memoria.** Por texto exacto o por significado."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, tus prompts, tu código y tus archivos se quedan en tu ordenador salvo que uses una de las cuatro funciones que necesitan parte de ellos, pero las fuentes describen de forma distinta la telemetría y las cuentas.**"
        ],
        "items": [
          "Política de privacidad (vigente desde el 1 de diciembre de 2026): la app no envía al desarrollador tus prompts, código, archivos ni claves de API, salvo en los mensajes de Teams (cifrados), una Cloud Office (indicada como próximamente), la copia en la nube de la base de conocimiento de Pro (enviada a Supermemory) y Office Connect (búsquedas y traspasos a través de mcp.harnessmd.com).",
          "Según las preguntas frecuentes del sitio, cada motor habla con su propio proveedor, como lo haría por sí solo; tus prompts llegan, pues, al proveedor que use un agente, salvo que funcione con un modelo local.",
          "README y TELEMETRY.md: una compilación del repositorio no lleva clave de analítica y no envía nada; las compilaciones hechas con clave envían recuentos de uso anónimos a PostHog, que se pueden desactivar en los ajustes o con DO_NOT_TRACK.",
          "Política de privacidad: desde la versión 0.5.8, los eventos de uso y los recuentos de tokens son obligatorios, no hay ajuste para desactivarlos y no se respeta DO_NOT_TRACK; la política y TELEMETRY.md dicen que los eventos excluyen prompts, archivos y salidas de los agentes.",
          "Cuenta: según la política de privacidad, desde la versión 0.5.2 la app requiere una cuenta y basta una gratuita, mientras que la página de descargas dice que no hay cuenta para el uso en solitario.",
          "La política de privacidad nombra los proveedores de servicios del desarrollador: Clerk para el inicio de sesión, Stripe para los pagos, Supermemory para la copia de conocimiento de Pro y Fly.io para la Cloud Office. A tu plan con cada proveedor se aplican las condiciones propias de ese motor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Sin CLI instalada o sin sesión.** Una CLI que falta aparece como tarjeta con el botón Install.",
          "**Actualizar con varias oficinas abiertas.** Desde 0.6.3 o anterior, cierra antes todas las oficinas.",
          "**Claude Code antiguo.** Las notas de versión exigen una versión reciente para los últimos modelos Claude.",
          "**Compilar desde el código.** El resultado no está firmado; macOS y Windows avisan al abrirlo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin frente a las alternativas",
        "content": [
          "Estas herramientas cubren parte del mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Munder Difflin",
            "Elígela si": "Quieres varias CLI de agentes como equipo en una oficina de escritorio",
            "Precio": "Gratis; planes de pago"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela si": "Quieres un agente de programación en terminal que también admite modelos locales",
            "Precio": "Núcleo gratuito"
          },
          {
            "Herramienta": "[Multica](/es/power-local-llm/multica-review)",
            "Elígela si": "Quieres un espacio autoalojado para asignar y revisar el trabajo de los agentes",
            "Precio": "Gratis; planes de pago"
          },
          {
            "Herramienta": "[Mission Control](/es/power-local-llm/mission-control-review)",
            "Elígela si": "Quieres un panel autoalojado para repartir tareas y controlar el gasto",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Munder Difflin es solo para código?",
            "a": "No. Según el README y el sitio, los agentes también asumen investigación, redacción, análisis, planificación, soporte y operaciones, aunque los motores que ejecuta son CLI de programación."
          },
          {
            "q": "¿Cuál es el sitio web oficial?",
            "a": "El sitio indica munderdiffl.in, harnessmd.com y munderdifflin.ai como dominios oficiales; las descargas, los precios y la política de privacidad están en harnessmd.com. El repositorio de GitHub pasó de chaitanyagiri a la organización HarnessMD y la dirección antigua redirige."
          },
          {
            "q": "¿Qué limita el plan gratuito?",
            "a": "La página de precios indica que el plan gratuito incluye funciones Pro durante 200 millones de tokens al mes. Según la política de privacidad, la app cuenta los tokens en tu ordenador y, en el plan gratuito, envía el total mensual al servidor del desarrollador."
          },
          {
            "q": "¿Pueden usarlo Claude o ChatGPT en el navegador?",
            "a": "Con Pro, apps de chat como Claude, ChatGPT, Gemini y Grok pueden, según el sitio, buscar en la memoria de la oficina y encargarle tareas mediante MCP; ChatGPT funciona por completo en los planes Business, Enterprise y Edu."
          },
          {
            "q": "¿Hay una app para el móvil?",
            "a": "No. La página de precios anuncia una app móvil como próximamente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Munder Difflin encaja con desarrolladores que ya pagan por CLI de programación y quieren un espacio visual para ejecutar varias como equipo, con los modelos locales como vía opcional mediante los motores que los admiten.",
          "Las reservas: los modelos y la facturación quedan con el proveedor de cada motor, las fuentes describen de forma distinta las cuentas y los eventos de uso, y las funciones de Pro, Max y Teams no son de código abierto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README, licencia y pasos de compilación.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — los eventos que el proyecto dice enviar.",
          "[Sitio web de Munder Difflin](https://munderdiffl.in) — ediciones, motores, preguntas frecuentes y dominios oficiales.",
          "[Página de descargas](https://harnessmd.com/download) — versión, instaladores y notas de versión.",
          "[Precios](https://harnessmd.com/pricing) — cuota del plan gratuito y planes de pago.",
          "[Política de privacidad](https://harnessmd.com/privacy) — qué se queda en local, eventos de uso y funciones en la nube.",
          "[Términos](https://harnessmd.com/terms) — empresa y ley aplicable.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — instaladores hasta la versión 0.5.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — un agente de programación en terminal con soporte de modelos locales.",
          "[Reseña de Multica](/es/power-local-llm/multica-review) — asignar y revisar el trabajo de agentes de programación.",
          "[Reseña de Mission Control](/es/power-local-llm/mission-control-review) — un panel autoalojado para entornos de agentes.",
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
    "heroImage": "/images/munder-difflin-review-hero-fr.webp",
    "title": "Avis Munder Difflin : vos CLI de code en équipe",
    "seoTitle": "Avis Munder Difflin : vos CLI de code en une équipe",
    "intro": "Munder Difflin est une application de bureau pour macOS, Windows et Linux qui fait travailler une équipe d’agents IA comme dans un bureau que l’on peut observer. Chaque agent est un véritable CLI de code, comme Claude Code, Codex ou OpenCode, exécuté dans son propre terminal sur votre ordinateur. Cet avis présente ce que fait l’application, la place des modèles d’IA locale, ce qui relève de l’IA ou non, l’installation et les déclarations du projet sur la confidentialité.",
    "metaDescription": "Munder Difflin fait travailler Claude Code, Codex, OpenCode et d’autres CLI en équipe visible, sur vos forfaits. Installation, modèles locaux, données.",
    "twitterDescription": "Les CLI de code que vous payez déjà, réunis en une équipe visible : un orchestrateur répartit le travail et vous sollicite au besoin.",
    "audience": "Développeurs qui utilisent déjà des CLI de code IA et veulent une seule application de bureau pour en faire travailler plusieurs en équipe, avec des modèles locaux en option.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "test munder difflin",
      "télécharger munder difflin",
      "munder difflin modèles locaux",
      "bureau agents ia application de bureau",
      "harnais multi-agents claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflin transforme vos CLI de code en une équipe que vous voyez travailler : selon le README, un orchestrateur répartit les tâches et ne vous sollicite que si nécessaire.** Chaque agent utilise votre propre forfait ou clé, et les modèles locaux comme Ollama restent une option.",
    "quickAnswerTop": {
      "fr": {
        "question": "Munder Difflin exécute-t-il des modèles d’IA locale ?",
        "answer": "Seulement si vous les connectez. Selon le README, les modèles locaux (Ollama, LM Studio, vLLM) se configurent dans Settings, Agents & Models, avec OpenCode sur Ollama en exemple ; sinon, le moteur de chaque agent s’adresse à son propre fournisseur.",
        "bullets": [
          "L’édition Classic est gratuite et sous licence MIT ; Pro, Max et Teams sont payantes et non open source.",
          "Des installateurs existent pour macOS, Windows et Linux ; au moins un CLI d’agent est requis.",
          "Le README et la politique de confidentialité décrivent la télémétrie et les comptes de façon différente (voir Confidentialité et limites)."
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
        "label": "Obtenir Munder Difflin",
        "anchor": "get-it"
      },
      {
        "label": "Installer Munder Difflin",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "Modèles d’IA locale et ce qui relève de l’IA",
        "anchor": "local-models"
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
            "text": "Munder Difflin est une application de bureau gratuite, sous licence MIT, qui fait travailler une équipe d’agents de code IA dans un bureau en pixel art que l’on peut observer."
          },
          {
            "type": "plain-terms",
            "text": "Vous engagez des agents, donnez à chacun un rôle et un moteur, puis confiez le travail à Michael, l’orchestrateur ; chaque agent est l’outil en ligne de commande que vous utilisez déjà, dans son propre terminal."
          }
        ],
        "items": [
          "Douze moteurs sont listés, de Claude Code et Codex à OpenCode et Qwen, plus toute commande personnalisée.",
          "Agents, mémoire et tâches sont de simples fichiers dans un dossier de votre choix ; la ruche partagée qui les relie est un dépôt git local.",
          "L’application ajoute un tableau de tâches, la recherche dans la mémoire partagée, des planifications, des webhooks, des fils Slack ainsi que des serveurs MCP et des skills.",
          "La version 0.6.6 a été publiée le 23 décembre 2026 ; selon le README, les versions sur GitHub sont désormais livrées sous forme de code source.",
          "Un coupe-circuit surveille les agents (boucles, dépenses incontrôlées), d’après le README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sans essai pratique : cet avis s’appuie sur le site, la documentation et le dépôt."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Munder Difflin",
        "content": [
          "**Téléchargez l’installateur pour votre système sur harnessmd.com/download, puis vérifiez qu’au moins un CLI d’agent pris en charge est installé et connecté.** La page de téléchargement indique la version 0.6.6, publiée le 23 décembre 2026."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Lien": "[.dmg pour Apple silicon et Intel](https://harnessmd.com/download)"
          },
          {
            "Élément": "Windows",
            "Lien": "[setup.exe pour x64](https://harnessmd.com/download)"
          },
          {
            "Élément": "Linux",
            "Lien": "[.AppImage pour x86_64](https://harnessmd.com/download)"
          },
          {
            "Élément": "Site web",
            "Lien": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Munder Difflin sur GitHub](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Munder Difflin](https://harnessmd.com/privacy)"
          }
        ],
        "note": "La page de téléchargement indique que l’application Windows et ses installateurs sont signés par HarnessMD Inc. ; elle ne dit rien de tel pour macOS ou Linux. GitHub Releases propose des installateurs jusqu’à la version 0.5.5 (1er octobre 2026) ; selon le README, les versions suivantes sont livrées en code source, et une compilation depuis les sources demande Node 22 et une chaîne d’outils C/C++, sans signature. Au moins un CLI d’agent est requis (la page cite Claude Code, Codex, OpenCode et Antigravity) ; un guide intégré peut en installer certains."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Munder Difflin",
        "content": [
          "**L’ordre suit la [page de téléchargement](https://harnessmd.com/download).**"
        ],
        "numberedItems": [
          "Installez au moins un CLI d’agent (Claude Code, Codex ou OpenCode) et connectez-vous.",
          "Téléchargez l’installateur pour votre système et ouvrez l’app ; elle cherche les CLI dans votre PATH.",
          "Pas encore de moteur ? Le guide intégré peut installer Claude Code, Codex ou Antigravity.",
          "Pour les modèles locaux, saisissez le point d’accès dans Settings, Agents & Models.",
          "Confiez une tâche au premier agent et observez, ou appuyez sur V pour la console."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Munder Difflin"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Munder Difflin": "0.6.6"
          },
          {
            "Critère": "Dernière mise à jour",
            "Munder Difflin": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Munder Difflin": "MIT (Classic) ; Pro n’est pas open source"
          },
          {
            "Critère": "Plateforme",
            "Munder Difflin": "macOS, Windows, Linux"
          },
          {
            "Critère": "Moteurs",
            "Munder Difflin": "12 CLI d’agents plus une commande perso"
          },
          {
            "Critère": "Modèles locaux",
            "Munder Difflin": "En option : Ollama, LM Studio, vLLM"
          },
          {
            "Critère": "Prix",
            "Munder Difflin": "Gratuit ; plans Pro, Max et Teams payants"
          },
          {
            "Critère": "Société",
            "Munder Difflin": "HarnessMD Inc., société du Delaware"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Systèmes :** macOS (Apple silicon et Intel), Windows x64, Linux x86_64 (AppImage).",
          "**Taille des installateurs :** environ 357 Mo (macOS), 235 Mo (Windows), 290 Mo (Linux).",
          "**RAM et disque :** la page de téléchargement n’indique aucun minimum.",
          "**Moteurs :** au moins un CLI pris en charge avec votre abonnement ou clé."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "Ce que fait Munder Difflin",
        "content": [
          "**Munder Difflin transforme plusieurs CLI de code IA en une équipe pilotée depuis une seule fenêtre.** Selon le README, vous engagez des agents, donnez à chacun un rôle, un visage et un modèle, puis leur confiez du travail en langage courant : recherche, rédaction, analyse, planification, support, exploitation et aussi du code.",
          "Chaque agent est un vrai processus de terminal, avec son propre dossier, sa mémoire et sa boîte aux lettres ; les agents communiquent via la ruche (hive), un dépôt git local de simples fichiers. Michael, l’orchestrateur, reçoit votre demande, confie chaque partie à un agent et ne vous sollicite que lorsque c’est nécessaire, par exemple pour une dépense ou une suppression.",
          "S’y ajoutent un tableau kanban de tâches, la recherche dans la mémoire partagée par texte exact ou par sens, des planifications, des webhooks, des fils Slack, des serveurs MCP et des skills, ainsi que des vues de fichiers et de git. Le nom est une parodie ; le README précise que le projet n’est pas affilié à The Office de NBC ni à Dunder Mifflin.",
          "Le code source sous licence MIT s’appelle Classic. Selon le site, le plan gratuit inclut les fonctions Pro jusqu’à un quota mensuel de jetons de travail ; Pro ajoute une copie cloud de la mémoire du bureau, des webhooks et l’outil de capture Stapler, Max ajoute un Cloud Office et Teams ajoute des postes."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modèles d’IA locale et ce qui relève de l’IA",
        "content": [
          "**L’application n’apporte aucun modèle : l’IA, c’est ce qu’utilise le moteur de chaque agent.** Selon le site, les agents tournent avec les abonnements que vous payez déjà, via la connexion propre à chaque moteur ; les moteurs qui prennent une clé d’API, comme OpenCode, Crush et Pi, la reçoivent une fois dans les réglages et la conservent sur votre ordinateur.",
          "**Les modèles locaux sont une voie facultative.** Selon le README, les modèles locaux (Ollama, LM Studio, vLLM) se renseignent dans Settings, Agents & Models. La page de téléchargement indique aussi qu’un modèle Whisper est intégré à l’application pour la dictée et les réunions, l’audio restant sur votre ordinateur."
        ],
        "columns": [
          "Élément",
          "IA ou non"
        ],
        "rows": [
          {
            "Élément": "Agents et leurs modèles",
            "IA ou non": "IA : le moteur CLI connecté"
          },
          {
            "Élément": "Orchestrateur (Michael)",
            "IA ou non": "Répartit le travail ; modèle non cité"
          },
          {
            "Élément": "Recherche en mémoire",
            "IA ou non": "Par texte ou par sens ; méthode non citée"
          },
          {
            "Élément": "Dictée et réunions",
            "IA ou non": "IA : modèle Whisper intégré"
          },
          {
            "Élément": "Tableau de tâches, planifications",
            "IA ou non": "Pas d’IA : fonctions d’appli classiques"
          },
          {
            "Élément": "Fichiers des agents (hive)",
            "IA ou non": "Pas d’IA : fichiers dans un dépôt git local"
          },
          {
            "Élément": "Coupe-circuit",
            "IA ou non": "Pas d’IA : garde-fou contre boucles et coûts"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Déléguer.** Dites à Michael ce qu’il vous faut, une synthèse par exemple ; il répartit le travail.",
          "**Suivre.** Utilisez le tableau kanban et les planifications.",
          "**Depuis Slack.** La réponse revient dans le même fil.",
          "**Chercher en mémoire.** Par texte exact ou par sens."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, vos prompts, votre code et vos fichiers restent sur votre ordinateur, sauf si vous utilisez l’une des quatre fonctions qui en ont besoin en partie ; les sources décrivent toutefois la télémétrie et les comptes de façon différente.**"
        ],
        "items": [
          "Politique de confidentialité (en vigueur depuis le 1er décembre 2026) : l’application n’envoie au développeur ni vos prompts, ni votre code, ni vos fichiers, ni vos clés d’API, sauf pour les messages Teams (chiffrés), un Cloud Office (indiqué comme à venir), la copie cloud Pro de la base de connaissances (envoyée à Supermemory) et Office Connect (recherches et transferts via mcp.harnessmd.com).",
          "Selon la FAQ du site, chaque moteur s’adresse à son propre fournisseur, comme il le ferait seul ; vos prompts atteignent donc le fournisseur qu’un agent utilise, sauf s’il tourne avec un modèle local.",
          "README et TELEMETRY.md : une compilation issue du dépôt ne contient aucune clé d’analyse et n’envoie rien ; les versions compilées avec une clé envoient des compteurs d’usage anonymes à PostHog, désactivables dans les réglages ou avec DO_NOT_TRACK.",
          "Politique de confidentialité : à partir de la version 0.5.8, les événements d’usage et les compteurs de jetons sont obligatoires, aucun réglage ne permet de les désactiver et DO_NOT_TRACK n’est pas respecté ; la politique et TELEMETRY.md indiquent toutes deux que les événements excluent prompts, fichiers et sorties des agents.",
          "Compte : selon la politique de confidentialité, l’application exige un compte à partir de la version 0.5.2 (un compte gratuit suffit), alors que la page de téléchargement affirme qu’il n’y en a pas pour l’usage en solo.",
          "La politique de confidentialité nomme les prestataires du développeur : Clerk pour la connexion, Stripe pour les paiements, Supermemory pour la copie de connaissances Pro et Fly.io pour le Cloud Office. Les conditions propres à chaque moteur s’appliquent à votre abonnement chez ce fournisseur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Aucun CLI installé ou connecté.** Un CLI manquant apparaît comme une carte avec un bouton Install.",
          "**Mise à jour avec plusieurs bureaux ouverts.** Depuis 0.6.3 ou plus ancien, fermez d’abord tous les bureaux.",
          "**Claude Code trop ancien.** Les notes de version exigent une version récente pour les derniers modèles Claude.",
          "**Compiler depuis les sources.** Le résultat n’est pas signé ; macOS et Windows affichent un avertissement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin face aux alternatives",
        "content": [
          "Ces outils couvrent une partie du même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Munder Difflin",
            "À choisir si": "Vous voulez plusieurs CLI d’agents en équipe dans un bureau virtuel sur votre ordinateur",
            "Prix": "Gratuit ; plans payants"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez un agent de code en terminal qui gère aussi les modèles locaux",
            "Prix": "Cœur gratuit"
          },
          {
            "Outil": "[Multica](/fr/power-local-llm/multica-review)",
            "À choisir si": "Vous voulez un espace auto-hébergé pour attribuer et relire le travail des agents",
            "Prix": "Gratuit ; plans payants"
          },
          {
            "Outil": "[Mission Control](/fr/power-local-llm/mission-control-review)",
            "À choisir si": "Vous voulez un poste de pilotage auto-hébergé pour tâches et coûts",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Munder Difflin ne sert-il qu’au code ?",
            "a": "Non. Selon le README et le site, les agents prennent aussi en charge la recherche, la rédaction, l’analyse, la planification, le support et l’exploitation, même si les moteurs exécutés sont des CLI de code."
          },
          {
            "q": "Quel est le site officiel ?",
            "a": "Le site cite munderdiffl.in, harnessmd.com et munderdifflin.ai comme domaines officiels ; les téléchargements, les tarifs et la politique de confidentialité se trouvent sur harnessmd.com. Le dépôt GitHub est passé de chaitanyagiri à l’organisation HarnessMD, et l’ancienne adresse redirige."
          },
          {
            "q": "Quelle est la limite du plan gratuit ?",
            "a": "La page des tarifs indique que le plan gratuit inclut les fonctions Pro pour 200 millions de jetons par mois. Selon la politique de confidentialité, l’application compte les jetons sur votre ordinateur et, avec le plan gratuit, envoie le total mensuel au serveur du développeur."
          },
          {
            "q": "Claude ou ChatGPT dans le navigateur peuvent-ils l’utiliser ?",
            "a": "Avec Pro, des applications de chat comme Claude, ChatGPT, Gemini et Grok peuvent, selon le site, chercher dans la mémoire du bureau et lui confier des tâches via MCP ; ChatGPT fonctionne pleinement avec les offres Business, Enterprise et Edu."
          },
          {
            "q": "Existe-t-il une application pour téléphone ?",
            "a": "Non. La page des tarifs annonce une application mobile comme prochainement disponible."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Munder Difflin convient aux développeurs qui paient déjà pour des CLI de code et veulent un espace visuel pour en faire travailler plusieurs en équipe, avec les modèles locaux comme voie facultative via les moteurs qui les prennent en charge.",
          "Les réserves : modèles et facturation restent chez le fournisseur de chaque moteur, les sources décrivent différemment comptes et événements d’usage, et les fonctions de Pro, Max et Teams ne sont pas open source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README, licence et étapes de compilation.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — les événements que le projet dit envoyer.",
          "[Site de Munder Difflin](https://munderdiffl.in) — éditions, moteurs, FAQ et domaines officiels.",
          "[Page de téléchargement](https://harnessmd.com/download) — version, installateurs et notes de version.",
          "[Tarifs](https://harnessmd.com/pricing) — quota du plan gratuit et plans payants.",
          "[Politique de confidentialité](https://harnessmd.com/privacy) — ce qui reste en local, événements d’usage et fonctions cloud.",
          "[Conditions d’utilisation](https://harnessmd.com/terms) — société et droit applicable.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — installateurs jusqu’à la version 0.5.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’OpenCode](/fr/power-local-llm/opencode-review) — un agent de code en terminal avec prise en charge des modèles locaux.",
          "[Avis Multica](/fr/power-local-llm/multica-review) — attribuer et relire le travail d’agents de code.",
          "[Avis Mission Control](/fr/power-local-llm/mission-control-review) — un poste de pilotage auto-hébergé pour environnements d’agents.",
          "[Répertoire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/munder-difflin-review-hero-ja.webp",
    "title": "Munder Difflinレビュー：コーディングCLIを1チームに",
    "seoTitle": "Munder Difflinレビュー：CLIを1チーム化",
    "intro": "Munder Difflinは、AIエージェントのチームを「眺められるオフィス」として動かすmacOS・Windows・Linux向けのデスクトップアプリです。各エージェントはClaude Code、Codex、OpenCodeなど実在のコーディングCLIで、お使いのコンピューター上の専用ターミナルで動きます。このレビューでは、機能、ローカルAIモデルの位置づけ、AIである部分とそうでない部分、導入方法、プロジェクトが示すプライバシーに関する記述を整理します。",
    "metaDescription": "Claude CodeやCodex、OpenCodeなどを、眺められる1つのチームとして自分の契約で動かします。導入、ローカルモデル、プライバシー。",
    "twitterDescription": "使い慣れたコーディングCLIを眺められる1チームに。進行役が仕事を配り、必要な時だけ確認します。",
    "audience": "すでにAIコーディングCLIを使っていて、複数をチームとして1つのデスクトップアプリで動かしたい開発者向けです。ローカルモデルは任意で使えます。",
    "readTime": "読了6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "Munder Difflin レビュー",
      "Munder Difflin ダウンロード",
      "Munder Difflin ローカルモデル",
      "AIエージェント オフィス デスクトップアプリ",
      "マルチエージェント Claude Code Codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflinは、普段使うコーディングCLIを眺められる1つのチームにします。READMEによると、進行役が仕事を割り振り、必要な時だけ確認を求めます。** 各エージェントは自分の契約やキーで動き、Ollamaなどのローカルモデルは任意の選択肢です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Munder DifflinはローカルAIモデルを動かしますか。",
        "answer": "接続した場合のみです。READMEによると、ローカルモデル（Ollama、LM Studio、vLLM）は「Settings」の「Agents & Models」で設定し、例としてOllama上のOpenCodeが挙げられています。それ以外では、各エージェントのエンジンが自分の提供元と通信します。",
        "bullets": [
          "Classic版は無料でMITライセンス。Pro・Max・Teamsは有料で、オープンソースではありません。",
          "macOS・Windows・Linux用のインストーラーがあり、エージェントCLIが少なくとも1つ必要です。",
          "テレメトリとアカウントについて、READMEとプライバシーポリシーの記述が異なります（「プライバシーと制限」参照）。"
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
        "label": "Munder Difflinの入手",
        "anchor": "get-it"
      },
      {
        "label": "Munder Difflinの設定手順",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "できること",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "ローカルAIモデルとAIの範囲",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "よくある間違い",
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
            "text": "Munder Difflinは、AIコーディングエージェントのチームをドット絵のオフィスとして眺めながら動かせる、無料でMITライセンスのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントを雇い、役割とエンジンを決め、オーケストレーターのMichaelに仕事を渡します。各エージェントは、普段使っているコマンドラインツールそのものが専用ターミナルで動く形です。"
          }
        ],
        "items": [
          "Claude CodeやCodexからOpenCodeやQwenまで12のエンジンが挙げられ、独自コマンドも追加できます。",
          "エージェント、メモリ、タスクは選んだフォルダー内の通常のファイルで、それらをつなぐ共有の「ハイブ」はローカルgitリポジトリです。",
          "タスクボード、共有メモリ検索、スケジュール、Webhook、Slackスレッド、MCPサーバーとスキルが加わります。",
          "バージョン0.6.6は2026年12月23日に公開されました。READMEによると、GitHubのリリースはソースコードとして提供されます。",
          "READMEによると、ループや想定外の支出を監視するサーキットブレーカーがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本記事は公式サイト、ドキュメント、リポジトリに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Munder Difflinの入手方法",
        "content": [
          "**harnessmd.com/downloadからお使いのOS用インストーラーをダウンロードし、対応するエージェントCLIが少なくとも1つインストール・サインイン済みであることを確認してください。** ダウンロードページには、2026年12月23日公開のバージョン0.6.6が掲載されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "macOS",
            "リンク": "[Apple silicon・Intel用 .dmg](https://harnessmd.com/download)"
          },
          {
            "項目": "Windows",
            "リンク": "[x64用 setup.exe](https://harnessmd.com/download)"
          },
          {
            "項目": "Linux",
            "リンク": "[x86_64用 .AppImage](https://harnessmd.com/download)"
          },
          {
            "項目": "公式サイト",
            "リンク": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのMunder Difflin](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "項目": "料金",
            "リンク": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Munder Difflinのプライバシーポリシー](https://harnessmd.com/privacy)"
          }
        ],
        "note": "ダウンロードページには、WindowsアプリとインストーラーはHarnessMD Inc.が署名していると書かれていますが、macOSとLinuxについては記載がありません。GitHub Releasesにはバージョン0.5.5（2026年10月1日）までのインストーラーが置かれ、READMEによると以降のリリースはソースコードで提供されます。ソースからのビルドにはNode 22とC/C++ツールチェーンが必要で、署名はありません。エージェントCLIが少なくとも1つ必要です（ダウンロードページにはClaude Code、Codex、OpenCode、Antigravityが挙げられています）。アプリ内ガイドで一部をインストールできます。"
      },
      "setup": {
        "id": "setup",
        "title": "Munder Difflinの設定手順",
        "content": [
          "**順序は[ダウンロードページ](https://harnessmd.com/download)に沿っています。**"
        ],
        "numberedItems": [
          "Claude Code、Codex、OpenCodeなどのCLIを1つ以上入れてサインインします。",
          "お使いのOS向けのインストーラーを入れて起動します。PATH上のCLIが検出されます。",
          "エンジンがなければ、アプリ内ガイドがClaude Code、Codex、Antigravityを導入できます。",
          "ローカルモデルはSettingsのAgents & Modelsに接続先を入力します。",
          "最初のエージェントに作業を渡して眺めるか、Vでコンソールを開きます。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Munder Difflin"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Munder Difflin": "0.6.6"
          },
          {
            "項目": "最終更新",
            "Munder Difflin": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "Munder Difflin": "MIT（Classic）。Proはオープンソースではない"
          },
          {
            "項目": "対応環境",
            "Munder Difflin": "macOS、Windows、Linux"
          },
          {
            "項目": "エンジン",
            "Munder Difflin": "エージェントCLI 12種と独自コマンド"
          },
          {
            "項目": "ローカルモデル",
            "Munder Difflin": "任意：Ollama、LM Studio、vLLM"
          },
          {
            "項目": "料金",
            "Munder Difflin": "無料。Pro・Max・Teamsは有料"
          },
          {
            "項目": "運営会社",
            "Munder Difflin": "HarnessMD Inc.（デラウェア州の法人）"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**対応OS：**macOS（AppleシリコンとIntel）、Windows x64、Linux x86_64（AppImage）。",
          "**容量：**macOS約357MB、Windows約235MB、Linux約290MB。",
          "**RAMとディスク：**ダウンロードページに下限の記載はありません。",
          "**エンジン：**自分の契約やキーを持つ対応CLIが1つ以上必要です。"
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "Munder Difflinでできること",
        "content": [
          "**Munder Difflinは、複数のAIコーディングCLIを1つのウィンドウで管理できるチームにします。** READMEによると、エージェントを雇い、役割・顔・モデルを決め、リサーチ、執筆、分析、計画、サポート、運用、そしてコードまで、普通の言葉で仕事を任せます。",
          "各エージェントは、専用のフォルダー・メモリ・メールボックスを持つ本物のターミナルプロセスで、エージェント同士は通常のファイルを収めたローカルgitリポジトリ「ハイブ」を通じてやり取りします。オーケストレーターのMichaelは依頼を受け、各パートをエージェントに振り分け、支出や削除など判断が必要なときだけユーザーに確認します。",
          "周辺機能として、かんばん式のタスクボード、共有メモリの完全一致検索と意味検索、スケジュール、Webhook、Slackスレッド、MCPサーバーとスキル、ファイルとgitの表示があります。名前はパロディで、READMEはNBCの「The Office」やDunder Mifflinとは無関係だと述べています。",
          "MITライセンスのソースコードはClassicと呼ばれます。サイトによると、無料プランはPro機能を月ごとの作業トークンの上限まで含み、Proはオフィスのメモリのクラウドコピー、Webhook、キャプチャツールStapler、MaxはCloud Office、Teamsは席数を追加します。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "ローカルAIモデルとAIの範囲",
        "content": [
          "**アプリ自体にモデルは含まれません。AIの部分は、各エージェントのエンジンが使うものです。** サイトによると、エージェントはすでに契約中のプランで各エンジンのサインインを通じて動き、OpenCode、Crush、PiのようにAPIキーを使うエンジンには、設定で一度キーを入れ、キーはお使いのコンピューターに保存されます。",
          "**ローカルモデルは任意の選択肢です。** READMEによると、ローカルモデル（Ollama、LM Studio、vLLM）は「Settings」の「Agents & Models」に設定します。ダウンロードページには、ディクテーションと会議用にWhisperモデルがアプリに同梱され、音声はお使いのコンピューターから出ないとも書かれています。"
        ],
        "columns": [
          "要素",
          "AIか否か"
        ],
        "rows": [
          {
            "要素": "エージェントとモデル",
            "AIか否か": "AI：接続したCLIエンジン"
          },
          {
            "要素": "オーケストレーター（Michael）",
            "AIか否か": "仕事を振り分け。モデルはREADMEに記載なし"
          },
          {
            "要素": "メモリ検索",
            "AIか否か": "テキストまたは意味で検索。方式は記載なし"
          },
          {
            "要素": "ディクテーションと会議",
            "AIか否か": "AI：アプリ同梱のWhisperモデル"
          },
          {
            "要素": "タスクボードとスケジュール",
            "AIか否か": "AIではない：一般的なアプリ機能"
          },
          {
            "要素": "エージェントのファイル（ハイブ）",
            "AIか否か": "AIではない：ローカルgitの通常ファイル"
          },
          {
            "要素": "サーキットブレーカー",
            "AIか否か": "AIではない：ループと支出の安全装置"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**任せる。**Michaelに調査のまとめなどを頼むと、分担して割り振ります。",
          "**進み具合の確認。**かんばんボードと定期実行を使います。",
          "**Slackから依頼。**返答は同じスレッドに届きます。",
          "**記憶の検索。**文言一致か意味で探します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、プロンプト、コード、ファイルは、その一部を必要とする4つの機能を使わない限りお使いのコンピューターに留まりますが、テレメトリとアカウントについては情報源ごとに記述が異なります。**"
        ],
        "items": [
          "プライバシーポリシー（2026年12月1日施行）：Teamsのメッセージ（暗号化）、Cloud Office（「近日公開」と記載）、Proのナレッジベースのクラウドコピー（Supermemoryに送信）、Office Connect（mcp.harnessmd.com経由の検索と引き継ぎ）を除き、アプリは開発元にプロンプト、コード、ファイル、APIキーを送らないとしています。",
          "サイトのFAQによると、各エンジンは単体で使う場合と同じく自分の提供元と通信します。そのため、エージェントがローカルモデルで動かない限り、プロンプトはそのエージェントが使う提供元に届きます。",
          "READMEとTELEMETRY.md：リポジトリからのビルドには解析キーがなく何も送信しません。キー付きのビルドは匿名の利用回数をPostHogに送り、設定またはDO_NOT_TRACKで無効にできるとされています。",
          "プライバシーポリシー：バージョン0.5.8以降は利用イベントとトークン数の送信が必須で、無効にする設定はなく、DO_NOT_TRACKにも従わないとあります。ポリシーとTELEMETRY.mdはどちらも、イベントにプロンプト、ファイル、エージェントの出力は含まれないとしています。",
          "アカウント：プライバシーポリシーによると、バージョン0.5.2以降はアカウントが必要で、無料のもので足ります。一方、ダウンロードページでは、1人で使う場合にアカウントはないとされています。",
          "プライバシーポリシーは開発元の委託先として、サインインにClerk、決済にStripe、ProのナレッジコピーにはSupermemory、Cloud OfficeにFly.ioを挙げています。各提供元とのプランには、そのエンジン自身の利用規約が適用されます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**CLIが未導入か未サインイン。**不足するCLIは端末にInstallボタン付きのカードで表示されます。",
          "**複数のオフィスを開いたまま更新。**0.6.3以前からは、先にすべて終了します。",
          "**古いClaude Code。**最新のClaudeモデルには新しい版が必要だとリリースノートにあります。",
          "**ソースからビルド。**署名がないため、macOSとWindowsは初回に警告を出します。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflinと代替候補",
        "content": [
          "次のツールは、同じ領域の一部を扱います。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Munder Difflin",
            "向いている場合": "複数のエージェントCLIをデスクトップのオフィスでチームとして動かしたい",
            "料金": "無料。有料プランあり"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場合": "ローカルモデルにも対応するターミナル型のコーディングエージェントが欲しい",
            "料金": "基本機能は無料"
          },
          {
            "ツール": "[Multica](/ja/power-local-llm/multica-review)",
            "向いている場合": "エージェントの仕事を割り当てて確認できるセルフホストの作業場が欲しい",
            "料金": "無料。有料プランあり"
          },
          {
            "ツール": "[Mission Control](/ja/power-local-llm/mission-control-review)",
            "向いている場合": "タスク配分と支出管理のためのセルフホスト型コントロール基盤が欲しい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Munder Difflinはコード専用ですか。",
            "a": "いいえ。READMEとサイトによると、エージェントはリサーチ、執筆、分析、計画、サポート、運用も担当します。ただし動かすエンジンはコーディングCLIです。"
          },
          {
            "q": "公式サイトはどれですか。",
            "a": "サイトは公式ドメインとしてmunderdiffl.in、harnessmd.com、munderdifflin.aiを挙げています。ダウンロード、料金、プライバシーポリシーはharnessmd.comにあります。GitHubリポジトリはchaitanyagiriからHarnessMD組織に移され、旧アドレスはリダイレクトされます。"
          },
          {
            "q": "無料プランの上限は何ですか。",
            "a": "料金ページによると、無料プランにはPro機能が月2億トークン分含まれます。プライバシーポリシーによると、アプリはトークンをお使いのコンピューター上で数え、無料プランでは月間の合計を開発元のサーバーに送ります。"
          },
          {
            "q": "ブラウザ版のClaudeやChatGPTから使えますか。",
            "a": "サイトによると、Proでは、Claude、ChatGPT、Gemini、Grokなどのチャットアプリが、MCP経由でオフィスのメモリを検索し、タスクを渡せます。ChatGPTはBusiness、Enterprise、Eduプランで完全に動作します。"
          },
          {
            "q": "スマートフォン向けアプリはありますか。",
            "a": "いいえ。料金ページでは、モバイルアプリは近日公開とされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Munder Difflinは、すでにコーディングCLIに料金を払っていて、複数をチームとして動かせる視覚的な作業場が欲しい開発者に向いています。ローカルモデルは、対応するエンジンを通じた任意の選択肢です。",
          "留意点：モデルと課金は各エンジンの提供元に残ること、アカウントと利用イベントについて情報源の記述が異なること、Pro・Max・Teamsの機能はオープンソースではないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README、ライセンス、ビルド手順。",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — プロジェクトが送信するとしているイベント。",
          "[Munder Difflin公式サイト](https://munderdiffl.in) — エディション、エンジン、FAQ、公式ドメイン。",
          "[ダウンロードページ](https://harnessmd.com/download) — バージョン、インストーラー、リリースノート。",
          "[料金](https://harnessmd.com/pricing) — 無料プランの上限と有料プラン。",
          "[プライバシーポリシー](https://harnessmd.com/privacy) — ローカルに残るもの、利用イベント、クラウド機能。",
          "[利用規約](https://harnessmd.com/terms) — 運営会社と準拠法。",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — バージョン0.5.5までのインストーラー。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ローカルモデルに対応するターミナル型コーディングエージェント。",
          "[Multicaレビュー](/ja/power-local-llm/multica-review) — コーディングエージェントの仕事を割り当てて確認する。",
          "[Mission Controlレビュー](/ja/power-local-llm/mission-control-review) — エージェント実行環境向けのセルフホスト型コントロール基盤。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/munder-difflin-review-hero-zh.webp",
    "title": "Munder Difflin 评测：把编程命令行组成一个团队",
    "seoTitle": "Munder Difflin 评测：编程 CLI 组成一支团队",
    "intro": "Munder Difflin 是适用于 macOS、Windows 和 Linux 的桌面应用，把一队 AI 智能体当作一间可以围观的办公室来运行。每个智能体都是真实的编程命令行工具，例如 Claude Code、Codex 或 OpenCode，在你电脑上各自的终端里运行。本评测说明应用的功能、本地 AI 模型的位置、哪些部分是 AI、安装方式，以及项目对隐私的说明。",
    "metaDescription": "把 Claude Code、Codex、OpenCode 等作为可围观的团队运行，使用你自己的订阅。设置、本地模型与隐私。",
    "twitterDescription": "把你已在付费的编程命令行组成可围观的团队：调度者分派任务，需要时才问你。",
    "audience": "已在使用 AI 编程命令行工具、希望用一个桌面应用把多个工具当作团队来运行的开发者，可选接入本地模型。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "Munder Difflin 评测",
      "Munder Difflin 下载",
      "Munder Difflin 本地模型",
      "AI 智能体办公室 桌面应用",
      "多智能体 Claude Code Codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflin 把你常用的编程命令行工具组成一支看得见的团队：README 称由调度者分派任务，只在需要时才询问你。** 每个智能体使用你自己的订阅或密钥，Ollama 等本地模型是可选路径。",
    "quickAnswerTop": {
      "zh": {
        "question": "Munder Difflin 会运行本地 AI 模型吗？",
        "answer": "只有在你接入时才会。README 说，本地模型（Ollama、LM Studio、vLLM）在“Settings”的“Agents & Models”中设置，并以 Ollama 上的 OpenCode 为例；否则每个智能体的引擎都与自己的提供方通信。",
        "bullets": [
          "Classic 版免费，采用 MIT 许可证；Pro、Max 和 Teams 为付费版本，不是开源。",
          "提供 macOS、Windows 和 Linux 安装包；至少需要一个智能体命令行工具。",
          "README 与隐私政策对遥测和账号的描述不同（见“隐私与限制”）。"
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
        "label": "获取 Munder Difflin",
        "anchor": "get-it"
      },
      {
        "label": "Munder Difflin 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "功能",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "本地 AI 模型与 AI 的范围",
        "anchor": "local-models"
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
            "text": "Munder Difflin 是免费、采用 MIT 许可证的桌面应用，把一队 AI 编程智能体当作像素风办公室来运行，你可以围观。"
          },
          {
            "type": "plain-terms",
            "text": "你雇用智能体，为每个设定角色和引擎，再把工作交给协调员 Michael；每个智能体就是你已在使用的命令行工具，在各自的终端里运行。"
          }
        ],
        "items": [
          "列出 12 种引擎，从 Claude Code、Codex 到 OpenCode、Qwen，另可自定义命令。",
          "智能体、记忆和任务都是你所选文件夹中的普通文件；把它们连起来的共享 hive 是一个本地 git 仓库。",
          "应用另有任务看板、共享记忆搜索、定时任务、Webhook、Slack 会话以及 MCP 服务器和技能。",
          "0.6.6 版发布于 2026 年 12 月 23 日；README 称 GitHub 上的发布版本现以源代码形式提供。",
          "据 README，断路器会监控智能体的循环和失控支出。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未做实机测试：本文依据官网、文档和代码仓库。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Munder Difflin",
        "content": [
          "**从 harnessmd.com/download 下载适合你系统的安装包，并确认至少已安装并登录一个受支持的智能体命令行工具。** 下载页列出的是 2026 年 12 月 23 日发布的 0.6.6 版。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "macOS",
            "链接": "[适用于 Apple silicon 和 Intel 的 .dmg](https://harnessmd.com/download)"
          },
          {
            "项目": "Windows",
            "链接": "[x64 版 setup.exe](https://harnessmd.com/download)"
          },
          {
            "项目": "Linux",
            "链接": "[x86_64 版 .AppImage](https://harnessmd.com/download)"
          },
          {
            "项目": "官网",
            "链接": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Munder Difflin](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "项目": "价格",
            "链接": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Munder Difflin 隐私政策](https://harnessmd.com/privacy)"
          }
        ],
        "note": "下载页称 Windows 应用及其安装包由 HarnessMD Inc. 签名，未提及 macOS 和 Linux。GitHub Releases 提供至 0.5.5 版（2026 年 10 月 1 日）的安装包；README 称之后的版本以源代码形式发布，从源码构建需要 Node 22 和 C/C++ 工具链，且未签名。至少需要一个智能体命令行工具（下载页列出 Claude Code、Codex、OpenCode 和 Antigravity），应用内的引导可安装其中一部分。"
      },
      "setup": {
        "id": "setup",
        "title": "Munder Difflin 设置步骤",
        "content": [
          "**步骤顺序依据[下载页](https://harnessmd.com/download)。**"
        ],
        "numberedItems": [
          "至少安装一个智能体命令行工具（如 Claude Code、Codex 或 OpenCode）并登录。",
          "从下载页下载对应系统的安装包并打开应用，它会查找 PATH 中的命令行工具。",
          "还没有引擎？应用内向导可安装 Claude Code、Codex 或 Antigravity。",
          "使用本地模型时，在 Settings 的 Agents & Models 中填写端点。",
          "给第一个智能体布置任务并观察，或按 V 打开控制台。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Munder Difflin"
        ],
        "rows": [
          {
            "项目": "版本",
            "Munder Difflin": "0.6.6"
          },
          {
            "项目": "最后更新",
            "Munder Difflin": "2026 年 12 月 23 日"
          },
          {
            "项目": "许可证",
            "Munder Difflin": "MIT（Classic）；Pro 不是开源"
          },
          {
            "项目": "平台",
            "Munder Difflin": "macOS、Windows、Linux"
          },
          {
            "项目": "引擎",
            "Munder Difflin": "12 种智能体命令行工具及自定义命令"
          },
          {
            "项目": "本地模型",
            "Munder Difflin": "可选：Ollama、LM Studio、vLLM"
          },
          {
            "项目": "价格",
            "Munder Difflin": "免费；Pro、Max、Teams 为付费"
          },
          {
            "项目": "公司",
            "Munder Difflin": "HarnessMD Inc.，特拉华州公司"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**系统：**macOS（Apple 芯片和 Intel）、Windows x64、Linux x86_64（AppImage）。",
          "**安装包大小：**macOS 约 357 MB，Windows 约 235 MB，Linux 约 290 MB。",
          "**内存与磁盘：**下载页未列出下限。",
          "**引擎：**至少一个受支持的命令行工具，使用你自己的订阅或密钥。"
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "Munder Difflin 的功能",
        "content": [
          "**Munder Difflin 把多个 AI 编程命令行工具变成一个团队，在同一个窗口里管理。** 据 README，你可以雇用智能体，为每个设定角色、头像和模型，再用日常语言交给它们工作：调研、写作、分析、规划、客服、运维，也包括代码。",
          "每个智能体都是真实的终端进程，拥有自己的文件夹、记忆和信箱，智能体之间通过 hive 交流，这是一个由普通文件组成的本地 git 仓库。协调员 Michael 接收你的请求，把各部分分派给智能体，只在需要你决定时才询问，例如涉及支出或删除。",
          "此外还有看板式任务板、按原文或按含义搜索共享记忆、定时任务、Webhook、Slack 会话、MCP 服务器和技能，以及文件和 git 视图。名称是一种戏仿；README 称该项目与 NBC 的 The Office 或 Dunder Mifflin 无关联。",
          "MIT 许可证的源代码称为 Classic。据官网，免费计划包含 Pro 功能，但有每月工作令牌额度；Pro 增加办公室记忆的云端副本、Webhook 和采集工具 Stapler，Max 增加云端办公室，Teams 增加席位。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "本地 AI 模型与 AI 的范围",
        "content": [
          "**应用本身不带模型：AI 部分取决于每个智能体所用的引擎。** 据官网，智能体使用你已订阅的方案，通过各引擎自己的登录运行；需要 API 密钥的引擎（如 OpenCode、Crush 和 Pi）只需在设置中输入一次，密钥保存在你的电脑上。",
          "**本地模型是可选路径。** 据 README，本地模型（Ollama、LM Studio、vLLM）在“Settings”的“Agents & Models”中设置。下载页还称，应用内置 Whisper 模型用于听写和会议，音频不会离开你的电脑。"
        ],
        "columns": [
          "部分",
          "是否为 AI"
        ],
        "rows": [
          {
            "部分": "智能体及其模型",
            "是否为 AI": "AI：你接入的命令行引擎"
          },
          {
            "部分": "协调员（Michael）",
            "是否为 AI": "分派工作；README 未提模型"
          },
          {
            "部分": "记忆搜索",
            "是否为 AI": "按文本或含义；方式未说明"
          },
          {
            "部分": "听写与会议",
            "是否为 AI": "AI：应用内置的 Whisper 模型"
          },
          {
            "部分": "任务板与定时任务",
            "是否为 AI": "非 AI：常规应用功能"
          },
          {
            "部分": "智能体文件（hive）",
            "是否为 AI": "非 AI：本地 git 仓库中的普通文件"
          },
          {
            "部分": "断路器",
            "是否为 AI": "非 AI：防止循环与超支的保护"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**分派任务。**告诉 Michael 需要什么，例如一份调研摘要，由他分给各智能体。",
          "**跟踪进度。**使用看板和定时任务。",
          "**从 Slack 派活。**回复会出现在同一线程。",
          "**搜索记忆。**按原文或语义查找。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目所述，你的提示词、代码和文件会留在你的电脑上，除非你使用四项需要其中部分内容的功能；但各来源对遥测和账号的描述并不一致。**"
        ],
        "items": [
          "隐私政策（2026 年 12 月 1 日起生效）：除 Teams 消息（加密）、云端办公室（标注为即将推出）、Pro 知识库的云端副本（发送至 Supermemory）和 Office Connect（通过 mcp.harnessmd.com 的搜索与交接）外，应用不会向开发者发送你的提示词、代码、文件或 API 密钥。",
          "据官网常见问题，每个引擎与自己的提供方通信，与单独使用时相同；因此除非智能体使用本地模型，你的提示词会到达它所用的提供方。",
          "README 与 TELEMETRY.md：从仓库构建的版本没有分析密钥，不发送任何内容；带密钥构建的版本会向 PostHog 发送匿名使用计数，可在设置中或通过 DO_NOT_TRACK 关闭。",
          "隐私政策：自 0.5.8 版起，使用事件和令牌计数为必需项，没有关闭选项，也不遵循 DO_NOT_TRACK；政策和 TELEMETRY.md 都称这些事件不含提示词、文件和智能体输出。",
          "账号：据隐私政策，自 0.5.2 版起应用需要账号，免费账号即可；而下载页称单机使用路径没有账号。",
          "隐私政策列出了开发者的服务提供方：登录用 Clerk，支付用 Stripe，Pro 知识库副本用 Supermemory，云端办公室用 Fly.io。你与各提供方之间的订阅适用该引擎自己的条款。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**未安装或未登录命令行工具。**缺失的工具会在终端显示带 Install 按钮的卡片。",
          "**多个办公室打开时更新。**从 0.6.3 或更早版本更新前先全部退出。",
          "**Claude Code 版本过旧。**发布说明要求新版本才能用最新的 Claude 模型。",
          "**从源码构建。**成品未签名，macOS 和 Windows 首次启动会提示警告。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin 与同类工具",
        "content": [
          "下列工具覆盖了相近领域的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Munder Difflin",
            "适合场景": "想把多个智能体命令行工具作为团队放进桌面办公室",
            "价格": "免费；有付费方案"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "想用同样支持本地模型的终端编程智能体",
            "价格": "核心免费"
          },
          {
            "工具": "[Multica](/zh/power-local-llm/multica-review)",
            "适合场景": "想要自托管工作区来分派和审阅智能体的工作",
            "价格": "免费；有付费方案"
          },
          {
            "工具": "[Mission Control](/zh/power-local-llm/mission-control-review)",
            "适合场景": "想要自托管控制台来分发任务并跟踪支出",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Munder Difflin 只用于写代码吗？",
            "a": "不是。据 README 和官网，智能体也承担调研、写作、分析、规划、客服和运维，不过它运行的引擎是编程命令行工具。"
          },
          {
            "q": "哪个是官方网站？",
            "a": "官网列出 munderdiffl.in、harnessmd.com 和 munderdifflin.ai 为官方域名；下载、价格和隐私政策在 harnessmd.com。GitHub 仓库已从 chaitanyagiri 迁至 HarnessMD 组织，旧地址会重定向。"
          },
          {
            "q": "免费计划有什么限制？",
            "a": "价格页称，免费计划每月包含 2 亿个令牌的 Pro 功能。隐私政策称，应用在你的电脑上统计令牌，在免费计划下会把月度总数发送到开发者的服务器。"
          },
          {
            "q": "浏览器里的 Claude 或 ChatGPT 能使用它吗？",
            "a": "据官网，使用 Pro 时，Claude、ChatGPT、Gemini 和 Grok 等聊天应用可通过 MCP 搜索办公室记忆并向其交办任务；ChatGPT 在 Business、Enterprise 和 Edu 方案中完全可用。"
          },
          {
            "q": "有手机应用吗？",
            "a": "没有。价格页称移动应用即将推出。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Munder Difflin 适合已为编程命令行工具付费、希望用一个可视化工作区把多个工具当作团队来运行的开发者；本地模型是通过支持它的引擎使用的可选路径。",
          "保留意见：模型和计费留在各引擎的提供方，各来源对账号和使用事件的描述不一致，Pro、Max 和 Teams 的功能不是开源。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README、许可证和构建步骤。",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — 项目称会发送的事件。",
          "[Munder Difflin 官网](https://munderdiffl.in) — 版本、引擎、常见问题和官方域名。",
          "[下载页](https://harnessmd.com/download) — 版本、安装包和发布说明。",
          "[价格](https://harnessmd.com/pricing) — 免费计划额度和付费方案。",
          "[隐私政策](https://harnessmd.com/privacy) — 留在本地的内容、使用事件和云功能。",
          "[服务条款](https://harnessmd.com/terms) — 公司和适用法律。",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — 至 0.5.5 版的安装包。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenCode 评测](/zh/power-local-llm/opencode-review) — 支持本地模型的终端编程智能体。",
          "[Multica 评测](/zh/power-local-llm/multica-review) — 分派并审阅编程智能体的工作。",
          "[Mission Control 评测](/zh/power-local-llm/mission-control-review) — 面向智能体运行环境的自托管控制台。",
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
    "heroImage": "/images/munder-difflin-review-hero-pt.webp",
    "title": "Análise do Munder Difflin: suas CLIs de código em equipe",
    "seoTitle": "Análise Munder Difflin: CLIs de código como equipe",
    "intro": "O Munder Difflin é um aplicativo de desktop para macOS, Windows e Linux que coloca uma equipe de agentes de IA para trabalhar como um escritório que você pode acompanhar. Cada agente é uma CLI de programação de verdade, como Claude Code, Codex ou OpenCode, rodando em seu próprio terminal no seu computador. Esta análise mostra o que o aplicativo faz, onde entram os modelos de IA local, o que é IA e o que não é, a instalação e o que o projeto declara sobre privacidade.",
    "metaDescription": "O Munder Difflin roda Claude Code, Codex, OpenCode e outras CLIs como uma equipe visível, nos seus planos. Instalação, modelos locais e privacidade.",
    "twitterDescription": "As CLIs de código que você já paga, como uma equipe visível: um orquestrador distribui o trabalho e pergunta quando precisa.",
    "audience": "Desenvolvedores que já usam CLIs de programação com IA e querem um único app de desktop para rodar várias delas como equipe, com modelos locais opcionais.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "análise munder difflin",
      "baixar munder difflin",
      "munder difflin modelos locais",
      "escritório de agentes ia app de desktop",
      "harness multiagente claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Munder Difflin transforma as CLIs de código que você já usa em uma equipe que dá para acompanhar: segundo o README, um orquestrador distribui o trabalho e só pergunta quando é preciso.** Cada agente usa o seu plano ou chave, e modelos locais como o Ollama são um caminho opcional.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Munder Difflin executa modelos de IA local?",
        "answer": "Somente se você os conectar. Segundo o README, os modelos locais (Ollama, LM Studio, vLLM) são configurados em Settings, Agents & Models, com OpenCode no Ollama como exemplo; caso contrário, a engine de cada agente fala com o próprio provedor.",
        "bullets": [
          "A edição Classic é gratuita e tem licença MIT; Pro, Max e Teams são pagos e não são código aberto.",
          "Há instaladores para macOS, Windows e Linux; é preciso ao menos uma CLI de agente.",
          "O README e a política de privacidade descrevem a telemetria e as contas de forma diferente (veja Privacidade e limites)."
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
        "label": "Obter o Munder Difflin",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Munder Difflin",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "Modelos de IA local e o que é IA",
        "anchor": "local-models"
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
            "text": "O Munder Difflin é um app de desktop gratuito, com licença MIT, que coloca uma equipe de agentes de programação com IA para trabalhar em um escritório em pixel art que você pode acompanhar."
          },
          {
            "type": "plain-terms",
            "text": "Você contrata agentes, dá a cada um um papel e uma engine e passa o trabalho ao Michael, o orquestrador; cada agente é a ferramenta de linha de comando que você já usa, em seu próprio terminal."
          }
        ],
        "items": [
          "São listadas doze engines, do Claude Code e do Codex ao OpenCode e ao Qwen, além de qualquer comando próprio.",
          "Agentes, memória e tarefas são arquivos simples em uma pasta que você escolhe; o hive compartilhado que os conecta é um repositório git local.",
          "O app acrescenta quadro de tarefas, busca na memória compartilhada, agendamentos, webhooks, conversas do Slack e servidores MCP e skills.",
          "A versão 0.6.6 foi publicada em 23 de dezembro de 2026; segundo o README, as versões no GitHub agora saem como código-fonte.",
          "Um disjuntor vigia os agentes contra loops e gastos descontrolados, segundo o README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia no site, na documentação e no repositório."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Munder Difflin",
        "content": [
          "**Baixe o instalador para o seu sistema em harnessmd.com/download e confirme que ao menos uma CLI de agente compatível esteja instalada e conectada.** A página de download indica a versão 0.6.6, publicada em 23 de dezembro de 2026."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Link": "[.dmg para Apple silicon e Intel](https://harnessmd.com/download)"
          },
          {
            "Item": "Windows",
            "Link": "[setup.exe para x64](https://harnessmd.com/download)"
          },
          {
            "Item": "Linux",
            "Link": "[.AppImage para x86_64](https://harnessmd.com/download)"
          },
          {
            "Item": "Site",
            "Link": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Munder Difflin no GitHub](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "Item": "Preços",
            "Link": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Munder Difflin](https://harnessmd.com/privacy)"
          }
        ],
        "note": "A página de download diz que o app para Windows e seus instaladores são assinados pela HarnessMD Inc. e não diz o mesmo sobre macOS ou Linux. O GitHub Releases traz instaladores até a versão 0.5.5 (1 de outubro de 2026); segundo o README, as versões seguintes saem como código-fonte, e compilar exige Node 22 e uma cadeia de ferramentas C/C++, com resultado sem assinatura. É preciso ao menos uma CLI de agente (a página cita Claude Code, Codex, OpenCode e Antigravity); um guia no app pode instalar algumas."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Munder Difflin",
        "content": [
          "**A ordem segue a [página de download](https://harnessmd.com/download).**"
        ],
        "numberedItems": [
          "Instale ao menos uma CLI de agente, como Claude Code, Codex ou OpenCode, e entre na conta.",
          "Baixe o instalador do seu sistema e abra o app; ele procura as CLIs no PATH.",
          "Ainda sem engine? O guia do app pode instalar Claude Code, Codex ou Antigravity.",
          "Para modelos locais, informe o endpoint em Settings, Agents & Models.",
          "Dê a primeira tarefa a um agente e acompanhe, ou pressione V para o console."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Munder Difflin"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Munder Difflin": "0.6.6"
          },
          {
            "Atributo": "Última atualização",
            "Munder Difflin": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Munder Difflin": "MIT (Classic); Pro não é código aberto"
          },
          {
            "Atributo": "Plataforma",
            "Munder Difflin": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Engines",
            "Munder Difflin": "12 CLIs de agentes e um comando próprio"
          },
          {
            "Atributo": "Modelos locais",
            "Munder Difflin": "Opcional: Ollama, LM Studio, vLLM"
          },
          {
            "Atributo": "Preço",
            "Munder Difflin": "Grátis; planos Pro, Max e Teams pagos"
          },
          {
            "Atributo": "Empresa",
            "Munder Difflin": "HarnessMD Inc., empresa de Delaware"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Sistemas:** macOS (Apple silicon e Intel), Windows x64, Linux x86_64 (AppImage).",
          "**Tamanho do instalador:** cerca de 357 MB no macOS, 235 MB no Windows e 290 MB no Linux.",
          "**RAM e disco:** a página de download não informa mínimo.",
          "**Engines:** ao menos uma CLI compatível com sua assinatura ou chave."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "O que o Munder Difflin faz",
        "content": [
          "**O Munder Difflin transforma várias CLIs de programação com IA em uma equipe que você gerencia em uma única janela.** Segundo o README, você contrata agentes, dá a cada um um papel, um rosto e um modelo e passa o trabalho em linguagem simples: pesquisa, redação, análise, planejamento, suporte, operações e também código.",
          "Cada agente é um processo de terminal de verdade, com pasta, memória e caixa de mensagens próprias, e os agentes se comunicam pelo hive, um repositório git local de arquivos simples. O Michael, o orquestrador, recebe o seu pedido, distribui cada parte aos agentes e só consulta você quando é necessário, por exemplo em gastos ou exclusões.",
          "Ao redor ficam um quadro kanban de tarefas, a busca na memória compartilhada por texto exato ou por significado, agendamentos, webhooks, conversas do Slack, servidores MCP e skills, além de visualizações de arquivos e de git. O nome é uma paródia; o README diz que o projeto não tem vínculo com The Office, da NBC, nem com a Dunder Mifflin.",
          "O código-fonte com licença MIT se chama Classic. Segundo o site, o plano gratuito inclui recursos Pro até uma cota mensal de tokens de trabalho; o Pro acrescenta uma cópia na nuvem da memória do escritório, webhooks e a ferramenta de captura Stapler, o Max acrescenta um Cloud Office e o Teams acrescenta assentos."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos de IA local e o que é IA",
        "content": [
          "**O app não traz modelo próprio: a IA é o que a engine de cada agente usa.** Segundo o site, os agentes rodam nos planos que você já paga, pelo login de cada engine; as engines que aceitam chave de API, como OpenCode, Crush e Pi, recebem a chave uma vez nas configurações e a guardam no seu computador.",
          "**Os modelos locais são um caminho opcional.** Segundo o README, os modelos locais (Ollama, LM Studio, vLLM) são indicados em Settings, Agents & Models. A página de download também diz que um modelo Whisper vem dentro do app para ditado e reuniões, com o áudio permanecendo no seu computador."
        ],
        "columns": [
          "Parte",
          "IA ou não"
        ],
        "rows": [
          {
            "Parte": "Agentes e seus modelos",
            "IA ou não": "IA: a engine CLI que você conecta"
          },
          {
            "Parte": "Orquestrador (Michael)",
            "IA ou não": "Distribui o trabalho; README não cita modelo"
          },
          {
            "Parte": "Busca na memória",
            "IA ou não": "Por texto ou significado; método não citado"
          },
          {
            "Parte": "Ditado e reuniões",
            "IA ou não": "IA: modelo Whisper incluído no app"
          },
          {
            "Parte": "Quadro de tarefas e agendamentos",
            "IA ou não": "Não é IA: recursos comuns do app"
          },
          {
            "Parte": "Arquivos dos agentes (hive)",
            "IA ou não": "Não é IA: arquivos em repo git local"
          },
          {
            "Parte": "Disjuntor",
            "IA ou não": "Não é IA: proteção contra loops e gastos"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Delegar.** Diga ao Michael o que precisa, como um resumo; ele distribui as partes.",
          "**Acompanhar.** Use o quadro kanban e os agendamentos.",
          "**Pedir pelo Slack.** A resposta volta no mesmo tópico.",
          "**Buscar na memória.** Por texto exato ou por sentido."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, seus prompts, seu código e seus arquivos ficam no seu computador, a menos que você use uma das quatro funções que precisam de parte deles, mas as fontes descrevem a telemetria e as contas de forma diferente.**"
        ],
        "items": [
          "Política de privacidade (em vigor desde 1 de dezembro de 2026): o app não envia ao desenvolvedor seus prompts, código, arquivos nem chaves de API, exceto nas mensagens do Teams (criptografadas), em um Cloud Office (indicado como em breve), na cópia em nuvem da base de conhecimento do Pro (enviada ao Supermemory) e no Office Connect (buscas e repasses via mcp.harnessmd.com).",
          "Segundo o FAQ do site, cada engine fala com o próprio provedor, como faria sozinha; seus prompts chegam, portanto, ao provedor que um agente usa, a menos que ele rode com um modelo local.",
          "README e TELEMETRY.md: uma compilação do repositório não traz chave de análise e não envia nada; compilações feitas com chave enviam contagens de uso anônimas ao PostHog, que podem ser desativadas nas configurações ou com DO_NOT_TRACK.",
          "Política de privacidade: a partir da versão 0.5.8, eventos de uso e contagens de tokens são obrigatórios, não há opção para desativá-los e DO_NOT_TRACK não é respeitado; a política e o TELEMETRY.md dizem que os eventos excluem prompts, arquivos e saídas dos agentes.",
          "Conta: segundo a política de privacidade, a partir da versão 0.5.2 o app exige uma conta, e uma gratuita basta; já a página de download diz que não há conta para o uso individual.",
          "A política de privacidade nomeia os prestadores de serviços do desenvolvedor: Clerk para o login, Stripe para os pagamentos, Supermemory para a cópia de conhecimento do Pro e Fly.io para o Cloud Office. Aos seus planos com cada provedor se aplicam os termos da respectiva engine."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Sem CLI instalada ou conectada.** Uma CLI ausente aparece como cartão com o botão Install.",
          "**Atualizar com vários escritórios abertos.** Vindo da 0.6.3 ou anterior, feche todos antes.",
          "**Claude Code antigo.** As notas de versão exigem versão recente para os modelos Claude mais novos.",
          "**Compilar do código-fonte.** O resultado não é assinado; macOS e Windows avisam na primeira abertura."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin e as alternativas",
        "content": [
          "Estas ferramentas cobrem parte do mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Munder Difflin",
            "Escolha se": "Você quer várias CLIs de agentes como equipe em um escritório de desktop",
            "Preço": "Grátis; planos pagos"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha se": "Você quer um agente de programação no terminal que também aceita modelos locais",
            "Preço": "Núcleo gratuito"
          },
          {
            "Ferramenta": "[Multica](/pt/power-local-llm/multica-review)",
            "Escolha se": "Você quer um espaço auto-hospedado para atribuir e revisar o trabalho dos agentes",
            "Preço": "Grátis; planos pagos"
          },
          {
            "Ferramenta": "[Mission Control](/pt/power-local-llm/mission-control-review)",
            "Escolha se": "Você quer um painel auto-hospedado para distribuir tarefas e acompanhar gastos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Munder Difflin é só para código?",
            "a": "Não. Segundo o README e o site, os agentes também cuidam de pesquisa, redação, análise, planejamento, suporte e operações, embora as engines que ele executa sejam CLIs de programação."
          },
          {
            "q": "Qual é o site oficial?",
            "a": "O site cita munderdiffl.in, harnessmd.com e munderdifflin.ai como domínios oficiais; downloads, preços e política de privacidade ficam em harnessmd.com. O repositório do GitHub passou de chaitanyagiri para a organização HarnessMD, e o endereço antigo redireciona."
          },
          {
            "q": "O que limita o plano gratuito?",
            "a": "A página de preços diz que o plano gratuito inclui recursos Pro para 200 milhões de tokens por mês. Segundo a política de privacidade, o app conta os tokens no seu computador e, no plano gratuito, envia o total mensal ao servidor do desenvolvedor."
          },
          {
            "q": "Claude ou ChatGPT no navegador podem usá-lo?",
            "a": "Com o Pro, apps de chat como Claude, ChatGPT, Gemini e Grok podem, segundo o site, buscar na memória do escritório e passar tarefas a ele por MCP; o ChatGPT funciona por completo nos planos Business, Enterprise e Edu."
          },
          {
            "q": "Existe app para celular?",
            "a": "Não. A página de preços anuncia um app móvel como em breve."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Munder Difflin serve para desenvolvedores que já pagam por CLIs de programação e querem um espaço visual para rodar várias delas como equipe, com modelos locais como caminho opcional pelas engines que os aceitam.",
          "As ressalvas: modelos e cobrança ficam com o provedor de cada engine, as fontes descrevem contas e eventos de uso de forma diferente, e os recursos de Pro, Max e Teams não são código aberto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README, licença e passos de compilação.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — os eventos que o projeto diz enviar.",
          "[Site do Munder Difflin](https://munderdiffl.in) — edições, engines, FAQ e domínios oficiais.",
          "[Página de download](https://harnessmd.com/download) — versão, instaladores e notas de versão.",
          "[Preços](https://harnessmd.com/pricing) — cota do plano gratuito e planos pagos.",
          "[Política de privacidade](https://harnessmd.com/privacy) — o que fica local, eventos de uso e recursos de nuvem.",
          "[Termos](https://harnessmd.com/terms) — empresa e lei aplicável.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — instaladores até a versão 0.5.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um agente de programação no terminal com suporte a modelos locais.",
          "[Análise do Multica](/pt/power-local-llm/multica-review) — atribuir e revisar o trabalho de agentes de programação.",
          "[Análise do Mission Control](/pt/power-local-llm/mission-control-review) — um painel auto-hospedado para ambientes de agentes.",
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
    "heroImage": "/images/munder-difflin-review-hero-ar.webp",
    "title": "مراجعة Munder Difflin: أدوات البرمجة كفريق واحد",
    "seoTitle": "مراجعة Munder Difflin: أدوات البرمجة كفريق",
    "intro": "Munder Difflin تطبيق لسطح المكتب على macOS وWindows وLinux يشغّل فريقًا من وكلاء الذكاء الاصطناعي كأنه مكتب يمكنك مراقبته. كل وكيل هو أداة برمجة حقيقية بسطر الأوامر، مثل Claude Code أو Codex أو OpenCode، وتعمل في طرفية خاصة بها على حاسوبك. تشرح هذه المراجعة ما يفعله التطبيق، وموقع نماذج الذكاء الاصطناعي المحلي فيه، وما هو ذكاء اصطناعي وما ليس كذلك، والتثبيت، وما يذكره المشروع عن الخصوصية.",
    "metaDescription": "يشغّل Munder Difflin أدوات Claude Code وCodex وOpenCode كفريق واحد تراه، باشتراكاتك. الإعداد والنماذج المحلية والخصوصية.",
    "twitterDescription": "أدوات البرمجة التي تدفع ثمنها كفريق واحد تراه: منسّق يوزّع العمل ويسألك عند الحاجة.",
    "audience": "مطورون يستخدمون أدوات البرمجة بالذكاء الاصطناعي عبر سطر الأوامر ويريدون تطبيق سطح مكتب واحدًا لتشغيل عدة منها كفريق، مع نماذج محلية اختيارية.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "مراجعة Munder Difflin",
      "تنزيل Munder Difflin",
      "Munder Difflin نماذج محلية",
      "مكتب وكلاء ذكاء اصطناعي تطبيق سطح المكتب",
      "وكلاء متعددون Claude Code Codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل Munder Difflin أدوات البرمجة التي تستخدمها إلى فريق واحد تراه، ويقول README إن منسّقاً يوزّع العمل ولا يسألك إلا عند الحاجة.** يعمل كل وكيل باشتراكك أو مفتاحك، والنماذج المحلية مثل Ollama مسار اختياري.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Munder Difflin نماذج ذكاء اصطناعي محلية؟",
        "answer": "فقط إذا ربطتها. يذكر ملف README أن النماذج المحلية (Ollama وLM Studio وvLLM) تُضبط في Settings ثم Agents & Models، مع OpenCode على Ollama مثالًا؛ وإلا يتواصل محرّك كل وكيل مع مزوّده الخاص.",
        "bullets": [
          "إصدار Classic مجاني وبترخيص MIT؛ أما Pro وMax وTeams فمدفوعة وليست مفتوحة المصدر.",
          "تتوفر مثبّتات لأنظمة macOS وWindows وLinux، ويلزم وجود أداة وكيل واحدة على الأقل بسطر الأوامر.",
          "يصف README وسياسة الخصوصية القياس عن بُعد والحسابات بشكل مختلف (انظر الخصوصية والقيود)."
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
        "label": "الحصول على Munder Difflin",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Munder Difflin",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "نماذج الذكاء الاصطناعي المحلي وما هو ذكاء اصطناعي",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "Munder Difflin تطبيق سطح مكتب مجاني بترخيص MIT يشغّل فريقًا من وكلاء البرمجة بالذكاء الاصطناعي كمكتب بنمط البكسل يمكنك مراقبته."
          },
          {
            "type": "plain-terms",
            "text": "توظّف الوكلاء وتمنح كل واحد دورًا ومحرّكًا، ثم تسلّم العمل إلى Michael منسّق الفريق؛ وكل وكيل هو أداة سطر الأوامر التي تستخدمها بالفعل، في طرفيته الخاصة."
          }
        ],
        "items": [
          "يُذكر اثنا عشر محرّكًا، من Claude Code وCodex إلى OpenCode وQwen، إضافة إلى أي أمر مخصص.",
          "الوكلاء والذاكرة والمهام ملفات عادية في مجلد تختاره؛ أما الخلية (hive) المشتركة التي تربطها فهي مستودع git محلي.",
          "يضيف التطبيق لوحة مهام وبحثًا في الذاكرة المشتركة وجداول زمنية وWebhooks ومحادثات Slack وخوادم MCP ومهارات.",
          "نُشر الإصدار 0.6.6 في 23 ديسمبر 2026؛ ويذكر README أن إصدارات GitHub تُوزَّع الآن كشيفرة مصدرية.",
          "بحسب README، يراقب قاطع دائرة الوكلاء بحثًا عن الحلقات المتكررة والإنفاق الجامح."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجرّبه عملياً: تستند هذه المراجعة إلى الموقع والوثائق والمستودع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Munder Difflin",
        "content": [
          "**نزّل المثبّت المناسب لنظامك من harnessmd.com/download، ثم تأكد من تثبيت أداة وكيل واحدة مدعومة على الأقل وتسجيل الدخول إليها.** تعرض صفحة التنزيل الإصدار 0.6.6 المنشور في 23 ديسمبر 2026."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "macOS",
            "الرابط": "[ملف .dmg لمعالجات Apple silicon وIntel](https://harnessmd.com/download)"
          },
          {
            "البند": "Windows",
            "الرابط": "[ملف setup.exe لنظام x64](https://harnessmd.com/download)"
          },
          {
            "البند": "Linux",
            "الرابط": "[ملف .AppImage لنظام x86_64](https://harnessmd.com/download)"
          },
          {
            "البند": "الموقع",
            "الرابط": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Munder Difflin على GitHub](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Munder Difflin](https://harnessmd.com/privacy)"
          }
        ],
        "note": "تذكر صفحة التنزيل أن تطبيق Windows ومثبّتاته موقّعة من HarnessMD Inc.، ولا تذكر شيئًا مماثلًا عن macOS وLinux. يضم GitHub Releases مثبّتات حتى الإصدار 0.5.5 (1 أكتوبر 2026)؛ ويقول README إن الإصدارات اللاحقة تُوزَّع كشيفرة مصدرية، وإن البناء منها يتطلب Node 22 وسلسلة أدوات C/C++ وتكون النتيجة غير موقّعة. يلزم وجود أداة وكيل واحدة على الأقل (تذكر الصفحة Claude Code وCodex وOpenCode وAntigravity)، ويمكن لدليل داخل التطبيق تثبيت بعضها."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Munder Difflin",
        "content": [
          "**الترتيب حسب [صفحة التنزيل](https://harnessmd.com/download).**"
        ],
        "numberedItems": [
          "ثبّت أداة وكيل واحدة على الأقل مثل Claude Code أو Codex أو OpenCode وسجّل الدخول.",
          "نزّل المثبّت المناسب لنظامك وافتح التطبيق، فيبحث عن الأدوات في PATH.",
          "لا يوجد محرّك بعد؟ يستطيع الدليل داخل التطبيق تثبيت Claude Code أو Codex أو Antigravity.",
          "للنماذج المحلية أدخل نقطة الوصول في Settings ثم Agents & Models.",
          "أعطِ الوكيل الأول مهمة وراقبه، أو اضغط V لفتح الطرفية."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Munder Difflin"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Munder Difflin": "0.6.6"
          },
          {
            "البند": "آخر تحديث",
            "Munder Difflin": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Munder Difflin": "MIT (Classic)؛ Pro ليست مفتوحة المصدر"
          },
          {
            "البند": "المنصة",
            "Munder Difflin": "macOS وWindows وLinux"
          },
          {
            "البند": "المحرّكات",
            "Munder Difflin": "12 أداة وكيل وأمر مخصص"
          },
          {
            "البند": "النماذج المحلية",
            "Munder Difflin": "اختيارية: Ollama وLM Studio وvLLM"
          },
          {
            "البند": "السعر",
            "Munder Difflin": "مجاني؛ خطط Pro وMax وTeams مدفوعة"
          },
          {
            "البند": "الشركة",
            "Munder Difflin": "HarnessMD Inc.، شركة في ديلاوير"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الأنظمة:** macOS (Apple silicon وIntel)، وWindows x64، وLinux x86_64 (AppImage).",
          "**حجم المثبّت:** نحو 357 ميغابايت لـ macOS، و235 لـ Windows، و290 لـ Linux.",
          "**الذاكرة والقرص:** لا تذكر صفحة التنزيل حداً أدنى.",
          "**المحرّكات:** أداة مدعومة واحدة على الأقل باشتراكك أو مفتاحك."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "ماذا يفعل Munder Difflin",
        "content": [
          "**يحوّل Munder Difflin عدة أدوات برمجة بالذكاء الاصطناعي عبر سطر الأوامر إلى فريق واحد تديره من نافذة واحدة.** بحسب README، توظّف وكلاء وتمنح كل واحد دورًا ووجهًا ونموذجًا، وتسند إليهم العمل بكلمات بسيطة: بحث وكتابة وتحليل وتخطيط ودعم وتشغيل، وكذلك البرمجة.",
          "كل وكيل عملية طرفية حقيقية لها مجلدها وذاكرتها وصندوق رسائلها، ويتواصل الوكلاء عبر الخلية (hive)، وهي مستودع git محلي من ملفات عادية. يستقبل Michael، منسّق الفريق، طلبك ويوزّع كل جزء على وكيل، ولا يسألك إلا عندما يلزم قرارك، مثل الإنفاق أو الحذف.",
          "وحول ذلك لوحة مهام على طريقة كانبان، وبحث في الذاكرة المشتركة بالنص الحرفي أو بالمعنى، وجداول زمنية وWebhooks ومحادثات Slack وخوادم MCP ومهارات، وعروض للملفات وgit. الاسم محاكاة ساخرة؛ ويذكر README أن المشروع غير تابع لمسلسل The Office من NBC ولا لشركة Dunder Mifflin.",
          "تُسمّى الشيفرة المصدرية بترخيص MIT إصدار Classic. بحسب الموقع، تتضمن الخطة المجانية ميزات Pro ضمن حصة شهرية من رموز العمل؛ وتضيف Pro نسخة سحابية من ذاكرة المكتب وWebhooks وأداة الالتقاط Stapler، وتضيف Max مكتبًا سحابيًا، وتضيف Teams مقاعد."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "نماذج الذكاء الاصطناعي المحلي وما هو ذكاء اصطناعي",
        "content": [
          "**لا يتضمن التطبيق نموذجًا خاصًا به: الذكاء الاصطناعي هو ما يستخدمه محرّك كل وكيل.** بحسب الموقع، يعمل الوكلاء على الخطط التي تدفع ثمنها بالفعل عبر تسجيل الدخول الخاص بكل محرّك؛ أما المحرّكات التي تستخدم مفتاح API، مثل OpenCode وCrush وPi، فتأخذ المفتاح مرة واحدة في الإعدادات ويُحفظ على حاسوبك.",
          "**النماذج المحلية مسار اختياري.** يذكر README أن النماذج المحلية (Ollama وLM Studio وvLLM) تُضبط في Settings ثم Agents & Models. وتذكر صفحة التنزيل أيضًا أن نموذج Whisper مضمّن في التطبيق للإملاء والاجتماعات، وأن الصوت يبقى على حاسوبك."
        ],
        "columns": [
          "الجزء",
          "ذكاء اصطناعي أم لا"
        ],
        "rows": [
          {
            "الجزء": "الوكلاء ونماذجهم",
            "ذكاء اصطناعي أم لا": "ذكاء اصطناعي: محرّك CLI الذي تربطه"
          },
          {
            "الجزء": "المنسّق (Michael)",
            "ذكاء اصطناعي أم لا": "يوزّع العمل؛ README لا يذكر نموذجًا"
          },
          {
            "الجزء": "البحث في الذاكرة",
            "ذكاء اصطناعي أم لا": "بالنص أو بالمعنى؛ الطريقة غير مذكورة"
          },
          {
            "الجزء": "الإملاء والاجتماعات",
            "ذكاء اصطناعي أم لا": "ذكاء اصطناعي: نموذج Whisper المضمّن"
          },
          {
            "الجزء": "لوحة المهام والجداول",
            "ذكاء اصطناعي أم لا": "ليس ذكاءً اصطناعيًا: ميزات تطبيق عادية"
          },
          {
            "الجزء": "ملفات الوكلاء (hive)",
            "ذكاء اصطناعي أم لا": "ليس ذكاءً اصطناعيًا: ملفات في git محلي"
          },
          {
            "الجزء": "قاطع الدائرة",
            "ذكاء اصطناعي أم لا": "ليس ذكاءً اصطناعيًا: حماية من الحلقات والإنفاق"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**التفويض.** اطلب من Michael ما تحتاج، كملخص بحث، فيوزّعه على الوكلاء.",
          "**متابعة العمل.** استخدم لوحة كانبان والجداول الزمنية.",
          "**الطلب من Slack.** يعود الرد في السلسلة نفسها.",
          "**البحث في الذاكرة.** بالنص الحرفي أو بالمعنى."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب المشروع، تبقى مطالباتك وشيفرتك وملفاتك على حاسوبك ما لم تستخدم إحدى أربع ميزات تحتاج إلى جزء منها، لكن المصادر تصف القياس عن بُعد والحسابات بشكل مختلف.**"
        ],
        "items": [
          "سياسة الخصوصية (سارية منذ 1 ديسمبر 2026): لا يرسل التطبيق إلى المطوّر مطالباتك ولا شيفرتك ولا ملفاتك ولا مفاتيح API، إلا في رسائل Teams (مشفّرة) والمكتب السحابي (مذكور على أنه قريبًا) والنسخة السحابية لقاعدة المعرفة في Pro (تُرسل إلى Supermemory) وOffice Connect (عمليات البحث والتسليم عبر mcp.harnessmd.com).",
          "بحسب الأسئلة الشائعة في الموقع، يتواصل كل محرّك مع مزوّده الخاص كما لو كان يعمل وحده؛ لذلك تصل مطالباتك إلى المزوّد الذي يستخدمه الوكيل ما لم يعمل بنموذج محلي.",
          "README وTELEMETRY.md: لا يحمل البناء من المستودع مفتاح تحليلات ولا يرسل شيئًا؛ أما البناءات المصنوعة بمفتاح فترسل أعدادًا مجهولة للاستخدام إلى PostHog يمكن إيقافها من الإعدادات أو عبر DO_NOT_TRACK.",
          "سياسة الخصوصية: اعتبارًا من الإصدار 0.5.8 تُعدّ أحداث الاستخدام وعدّ الرموز إلزامية، ولا يوجد إعداد لإيقافها، ولا يُحترم DO_NOT_TRACK؛ وتذكر السياسة وTELEMETRY.md أن الأحداث لا تتضمن المطالبات ولا الملفات ولا مخرجات الوكلاء.",
          "الحساب: بحسب سياسة الخصوصية، يتطلب التطبيق حسابًا منذ الإصدار 0.5.2 ويكفي حساب مجاني، بينما تذكر صفحة التنزيل أنه لا يوجد حساب لمسار الاستخدام الفردي.",
          "تسمّي سياسة الخصوصية مزوّدي الخدمة لدى المطوّر: Clerk لتسجيل الدخول، وStripe للمدفوعات، وSupermemory لنسخة المعرفة في Pro، وFly.io للمكتب السحابي. وتنطبق شروط كل محرّك على خطتك لدى مزوّده."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لا توجد أداة مثبّتة أو مسجّل دخولها.** تظهر الأداة المفقودة كبطاقة فيها زر Install.",
          "**التحديث ومكاتب عدة مفتوحة.** عند القدوم من 0.6.3 أو أقدم أغلقها كلها أولاً.",
          "**إصدار قديم من Claude Code.** تشترط ملاحظات الإصدار نسخة حديثة لأحدث نماذج Claude.",
          "**البناء من المصدر.** الناتج غير موقّع فيظهر تحذير عند أول تشغيل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin مقارنة بالبدائل",
        "content": [
          "تغطي هذه الأدوات جزءًا من المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Munder Difflin",
            "اخترها إذا": "تريد تشغيل عدة أدوات وكلاء كفريق في مكتب على سطح المكتب",
            "السعر": "مجاني؛ خطط مدفوعة"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اخترها إذا": "تريد وكيل برمجة في الطرفية يدعم النماذج المحلية أيضًا",
            "السعر": "النواة مجانية"
          },
          {
            "الأداة": "[Multica](/ar/power-local-llm/multica-review)",
            "اخترها إذا": "تريد مساحة عمل مستضافة ذاتيًا لإسناد عمل الوكلاء ومراجعته",
            "السعر": "مجاني؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Mission Control](/ar/power-local-llm/mission-control-review)",
            "اخترها إذا": "تريد لوحة تحكم مستضافة ذاتيًا لتوزيع المهام وتتبع الإنفاق",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Munder Difflin مخصص للبرمجة فقط؟",
            "a": "لا. بحسب README والموقع، يتولى الوكلاء أيضًا البحث والكتابة والتحليل والتخطيط والدعم والتشغيل، مع أن المحرّكات التي يشغّلها أدوات برمجة بسطر الأوامر."
          },
          {
            "q": "ما الموقع الرسمي؟",
            "a": "يذكر الموقع munderdiffl.in وharnessmd.com وmunderdifflin.ai نطاقاتٍ رسمية؛ وتوجد التنزيلات والأسعار وسياسة الخصوصية على harnessmd.com. انتقل مستودع GitHub من chaitanyagiri إلى منظمة HarnessMD، ويُعيد العنوان القديم التوجيه."
          },
          {
            "q": "ما حدود الخطة المجانية؟",
            "a": "تذكر صفحة الأسعار أن الخطة المجانية تتضمن ميزات Pro لمدة 200 مليون رمز شهريًا. وتذكر سياسة الخصوصية أن التطبيق يعدّ الرموز على حاسوبك ويرسل في الخطة المجانية المجموع الشهري إلى خادم المطوّر."
          },
          {
            "q": "هل يمكن لـ Claude أو ChatGPT في المتصفح استخدامه؟",
            "a": "بحسب الموقع، مع Pro يمكن لتطبيقات الدردشة مثل Claude وChatGPT وGemini وGrok البحث في ذاكرة المكتب وتسليمه مهام عبر MCP؛ ويعمل ChatGPT بالكامل في خطط Business وEnterprise وEdu."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لا. تذكر صفحة الأسعار أن تطبيق الجوال قادم قريبًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Munder Difflin المطورين الذين يدفعون بالفعل مقابل أدوات برمجة بسطر الأوامر ويريدون مساحة عمل مرئية لتشغيل عدة منها كفريق، مع النماذج المحلية كمسار اختياري عبر المحرّكات التي تدعمها.",
          "التحفظات: تبقى النماذج والفوترة لدى مزوّد كل محرّك، وتصف المصادر الحسابات وأحداث الاستخدام بشكل مختلف، وميزات Pro وMax وTeams ليست مفتوحة المصدر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README والرخصة وخطوات البناء.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — الأحداث التي يقول المشروع إنه يرسلها.",
          "[موقع Munder Difflin](https://munderdiffl.in) — الإصدارات والمحرّكات والأسئلة الشائعة والنطاقات الرسمية.",
          "[صفحة التنزيل](https://harnessmd.com/download) — الإصدار والمثبّتات وملاحظات الإصدار.",
          "[الأسعار](https://harnessmd.com/pricing) — حصة الخطة المجانية والخطط المدفوعة.",
          "[سياسة الخصوصية](https://harnessmd.com/privacy) — ما يبقى محليًا وأحداث الاستخدام والميزات السحابية.",
          "[الشروط](https://harnessmd.com/terms) — الشركة والقانون الحاكم.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — المثبّتات حتى الإصدار 0.5.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة في الطرفية يدعم النماذج المحلية.",
          "[مراجعة Multica](/ar/power-local-llm/multica-review) — إسناد عمل وكلاء البرمجة ومراجعته.",
          "[مراجعة Mission Control](/ar/power-local-llm/mission-control-review) — لوحة تحكم مستضافة ذاتيًا لبيئات تشغيل الوكلاء.",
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
    "heroImage": "/images/munder-difflin-review-hero-ko.webp",
    "title": "Munder Difflin 리뷰: 코딩 CLI를 한 팀으로",
    "seoTitle": "Munder Difflin 리뷰: 코딩 CLI를 한 팀으로 운영",
    "intro": "Munder Difflin은 AI 에이전트 팀을 지켜볼 수 있는 사무실처럼 운영하는 macOS·Windows·Linux용 데스크톱 앱입니다. 각 에이전트는 Claude Code, Codex, OpenCode 같은 실제 코딩 CLI이며, 사용자 컴퓨터의 전용 터미널에서 실행됩니다. 이 리뷰는 앱의 기능, 로컬 AI 모델의 위치, AI인 부분과 아닌 부분, 설치 방법, 프로젝트가 밝힌 개인정보 관련 내용을 정리합니다.",
    "metaDescription": "Claude Code, Codex, OpenCode 등을 내 구독으로 지켜볼 수 있는 한 팀처럼 운영합니다. 설정, 로컬 모델, 개인정보.",
    "twitterDescription": "이미 쓰는 코딩 CLI를 지켜볼 수 있는 한 팀으로: 조정자가 일을 나누고 필요할 때만 묻습니다.",
    "audience": "이미 AI 코딩 CLI를 사용하며 여러 개를 하나의 데스크톱 앱에서 팀으로 운영하고 싶은 개발자를 위한 글입니다. 로컬 모델은 선택 사항입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "munder difflin review",
    "targetKeywords": [
      "Munder Difflin 리뷰",
      "Munder Difflin 다운로드",
      "Munder Difflin 로컬 모델",
      "AI 에이전트 오피스 데스크톱 앱",
      "멀티 에이전트 Claude Code Codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Munder Difflin은 이미 쓰는 코딩 CLI를 지켜볼 수 있는 한 팀으로 만듭니다. README에 따르면 조정자가 일을 나누고 필요할 때만 묻습니다.** 각 에이전트는 내 구독이나 키로 동작하며 Ollama 같은 로컬 모델은 선택 사항입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Munder Difflin은 로컬 AI 모델을 실행합니까?",
        "answer": "연결한 경우에만 실행합니다. README에 따르면 로컬 모델(Ollama, LM Studio, vLLM)은 Settings의 Agents & Models에서 설정하며, Ollama 위의 OpenCode가 예시로 나옵니다. 그 외에는 각 에이전트의 엔진이 자체 제공업체와 통신합니다.",
        "bullets": [
          "Classic 에디션은 무료이며 MIT 라이선스입니다. Pro, Max, Teams는 유료이고 오픈소스가 아닙니다.",
          "macOS, Windows, Linux용 설치 프로그램이 있으며 에이전트 CLI가 하나 이상 필요합니다.",
          "텔레메트리와 계정에 대한 설명이 README와 개인정보 처리방침에서 서로 다릅니다(개인정보와 한계 참조)."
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
        "label": "Munder Difflin 받기",
        "anchor": "get-it"
      },
      {
        "label": "Munder Difflin 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-munder-difflin"
      },
      {
        "label": "로컬 AI 모델과 AI의 범위",
        "anchor": "local-models"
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
        "label": "자주 하는 실수",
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
            "text": "Munder Difflin은 AI 코딩 에이전트 팀을 픽셀 아트 사무실처럼 지켜보며 운영하는 무료 MIT 라이선스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트를 고용해 역할과 엔진을 정하고, 오케스트레이터인 Michael에게 일을 맡깁니다. 각 에이전트는 이미 쓰고 있는 커맨드라인 도구가 전용 터미널에서 실행되는 형태입니다."
          }
        ],
        "items": [
          "Claude Code와 Codex부터 OpenCode와 Qwen까지 12개 엔진이 나열되며, 사용자 지정 명령도 쓸 수 있습니다.",
          "에이전트, 메모리, 작업은 선택한 폴더의 일반 파일이며, 이들을 잇는 공유 hive는 로컬 git 저장소입니다.",
          "앱은 작업 보드, 공유 메모리 검색, 일정, 웹훅, Slack 스레드, MCP 서버와 스킬을 더합니다.",
          "0.6.6 버전은 2026년 12월 23일에 공개되었으며, README에 따르면 GitHub 릴리스는 이제 소스 코드로 제공됩니다.",
          "README에 따르면 서킷 브레이커가 에이전트의 반복과 과도한 지출을 감시합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Munder Difflin 받기",
        "content": [
          "**harnessmd.com/download에서 사용 중인 시스템용 설치 프로그램을 내려받고, 지원되는 에이전트 CLI가 하나 이상 설치되어 로그인되어 있는지 확인하세요.** 다운로드 페이지에는 2026년 12월 23일에 공개된 0.6.6 버전이 표시됩니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "macOS",
            "링크": "[Apple silicon·Intel용 .dmg](https://harnessmd.com/download)"
          },
          {
            "항목": "Windows",
            "링크": "[x64용 setup.exe](https://harnessmd.com/download)"
          },
          {
            "항목": "Linux",
            "링크": "[x86_64용 .AppImage](https://harnessmd.com/download)"
          },
          {
            "항목": "웹사이트",
            "링크": "[munderdiffl.in](https://munderdiffl.in)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Munder Difflin](https://github.com/HarnessMD/munder-difflin)"
          },
          {
            "항목": "가격",
            "링크": "[harnessmd.com/pricing](https://harnessmd.com/pricing)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Munder Difflin 개인정보 처리방침](https://harnessmd.com/privacy)"
          }
        ],
        "note": "다운로드 페이지는 Windows 앱과 설치 프로그램이 HarnessMD Inc.의 서명을 받았다고 밝히며, macOS와 Linux에 대해서는 언급하지 않습니다. GitHub Releases에는 0.5.5 버전(2026년 10월 1일)까지의 설치 프로그램이 있고, README에 따르면 이후 릴리스는 소스 코드로 제공됩니다. 소스에서 빌드하려면 Node 22와 C/C++ 툴체인이 필요하며 결과물은 서명되지 않습니다. 에이전트 CLI가 하나 이상 필요하며(다운로드 페이지는 Claude Code, Codex, OpenCode, Antigravity를 언급), 앱 안의 안내로 일부를 설치할 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Munder Difflin 설정 방법",
        "content": [
          "**순서는 [다운로드 페이지](https://harnessmd.com/download)를 따릅니다.**"
        ],
        "numberedItems": [
          "Claude Code, Codex, OpenCode 같은 CLI를 하나 이상 설치하고 로그인합니다.",
          "운영체제에 맞는 설치 파일을 받아 앱을 열면 PATH의 CLI를 찾습니다.",
          "엔진이 없으면 앱 안내에서 Claude Code, Codex, Antigravity를 설치할 수 있습니다.",
          "로컬 모델은 Settings의 Agents & Models에 엔드포인트를 입력합니다.",
          "첫 에이전트에게 작업을 주고 지켜보거나 V로 콘솔을 엽니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Munder Difflin"
        ],
        "rows": [
          {
            "항목": "버전",
            "Munder Difflin": "0.6.6"
          },
          {
            "항목": "최근 업데이트",
            "Munder Difflin": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "Munder Difflin": "MIT(Classic), Pro는 오픈소스 아님"
          },
          {
            "항목": "플랫폼",
            "Munder Difflin": "macOS, Windows, Linux"
          },
          {
            "항목": "엔진",
            "Munder Difflin": "에이전트 CLI 12종과 사용자 지정 명령"
          },
          {
            "항목": "로컬 모델",
            "Munder Difflin": "선택: Ollama, LM Studio, vLLM"
          },
          {
            "항목": "가격",
            "Munder Difflin": "무료, Pro·Max·Teams는 유료"
          },
          {
            "항목": "회사",
            "Munder Difflin": "HarnessMD Inc., 델라웨어주 법인"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**운영체제:** macOS(Apple 실리콘, Intel), Windows x64, Linux x86_64(AppImage).",
          "**설치 파일 크기:** macOS 약 357MB, Windows 약 235MB, Linux 약 290MB.",
          "**RAM·디스크:** 다운로드 페이지에 최소치가 없습니다.",
          "**엔진:** 내 구독이나 키를 쓰는 지원 CLI가 하나 이상 필요합니다."
        ]
      },
      "whatIs": {
        "id": "what-is-munder-difflin",
        "title": "Munder Difflin의 기능",
        "content": [
          "**Munder Difflin은 여러 AI 코딩 CLI를 하나의 창에서 관리하는 팀으로 만들어 줍니다.** README에 따르면 에이전트를 고용해 역할, 얼굴, 모델을 정하고 평범한 말로 일을 맡깁니다. 조사, 글쓰기, 분석, 계획, 지원, 운영, 그리고 코드까지 해당됩니다.",
          "각 에이전트는 자체 폴더, 메모리, 메일함을 가진 실제 터미널 프로세스이며, 에이전트끼리는 일반 파일로 이루어진 로컬 git 저장소인 hive를 통해 소통합니다. 오케스트레이터 Michael은 요청을 받아 각 부분을 에이전트에게 배정하고, 지출이나 삭제처럼 사용자의 결정이 필요할 때만 묻습니다.",
          "그 밖에 칸반식 작업 보드, 정확한 텍스트 또는 의미로 공유 메모리를 찾는 검색, 일정, 웹훅, Slack 스레드, MCP 서버와 스킬, 파일 및 git 보기가 있습니다. 이름은 패러디이며, README는 이 프로젝트가 NBC의 The Office나 Dunder Mifflin과 무관하다고 밝힙니다.",
          "MIT 라이선스 소스 코드는 Classic이라 불립니다. 사이트에 따르면 무료 플랜은 월 작업 토큰 한도 안에서 Pro 기능을 포함하고, Pro는 오피스 메모리의 클라우드 사본, 웹훅, 캡처 도구 Stapler를, Max는 Cloud Office를, Teams는 좌석을 더합니다."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "로컬 AI 모델과 AI의 범위",
        "content": [
          "**앱 자체에는 모델이 없습니다. AI는 각 에이전트의 엔진이 쓰는 것입니다.** 사이트에 따르면 에이전트는 이미 결제 중인 플랜으로 각 엔진의 로그인을 통해 실행되며, OpenCode, Crush, Pi처럼 API 키를 쓰는 엔진은 설정에서 한 번 키를 입력하고 키는 사용자 컴퓨터에 저장됩니다.",
          "**로컬 모델은 선택 사항입니다.** README에 따르면 로컬 모델(Ollama, LM Studio, vLLM)은 Settings의 Agents & Models에 설정합니다. 다운로드 페이지에는 받아쓰기와 회의용 Whisper 모델이 앱에 포함되어 있고 오디오는 사용자 컴퓨터에 머문다는 설명도 있습니다."
        ],
        "columns": [
          "구성 요소",
          "AI 여부"
        ],
        "rows": [
          {
            "구성 요소": "에이전트와 모델",
            "AI 여부": "AI: 연결한 CLI 엔진"
          },
          {
            "구성 요소": "오케스트레이터(Michael)",
            "AI 여부": "일을 배정, README에 모델 언급 없음"
          },
          {
            "구성 요소": "메모리 검색",
            "AI 여부": "텍스트 또는 의미 검색, 방식은 미언급"
          },
          {
            "구성 요소": "받아쓰기와 회의",
            "AI 여부": "AI: 앱에 포함된 Whisper 모델"
          },
          {
            "구성 요소": "작업 보드와 일정",
            "AI 여부": "AI 아님: 일반적인 앱 기능"
          },
          {
            "구성 요소": "에이전트 파일(hive)",
            "AI 여부": "AI 아님: 로컬 git의 일반 파일"
          },
          {
            "구성 요소": "서킷 브레이커",
            "AI 여부": "AI 아님: 반복과 지출 방지 장치"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**맡기기.** Michael에게 조사 요약 등을 요청하면 에이전트에게 나눕니다.",
          "**진행 확인.** 칸반 보드와 예약 실행을 씁니다.",
          "**Slack에서 요청.** 답은 같은 스레드로 옵니다.",
          "**기억 검색.** 정확한 문구나 의미로 찾습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 프롬프트, 코드, 파일은 그 일부가 필요한 네 가지 기능을 쓰지 않는 한 사용자 컴퓨터에 머뭅니다. 다만 텔레메트리와 계정에 대한 설명은 출처마다 다릅니다.**"
        ],
        "items": [
          "개인정보 처리방침(2026년 12월 1일 시행): Teams 메시지(암호화), Cloud Office(곧 제공 예정으로 표기), Pro 지식 베이스의 클라우드 사본(Supermemory로 전송), Office Connect(mcp.harnessmd.com을 통한 검색과 작업 전달)를 제외하면 앱은 프롬프트, 코드, 파일, API 키를 개발사에 보내지 않는다고 합니다.",
          "사이트 FAQ에 따르면 각 엔진은 단독으로 쓸 때처럼 자체 제공업체와 통신합니다. 따라서 에이전트가 로컬 모델로 실행되지 않는 한 프롬프트는 그 에이전트가 쓰는 제공업체에 도달합니다.",
          "README와 TELEMETRY.md: 저장소에서 빌드한 앱에는 분석 키가 없어 아무것도 보내지 않으며, 키가 포함된 빌드는 익명 사용 횟수를 PostHog로 보내고 설정이나 DO_NOT_TRACK으로 끌 수 있다고 합니다.",
          "개인정보 처리방침: 0.5.8 버전부터 사용 이벤트와 토큰 수 전송은 필수이고 끄는 설정이 없으며 DO_NOT_TRACK도 따르지 않는다고 합니다. 방침과 TELEMETRY.md는 모두 이벤트에 프롬프트, 파일, 에이전트 출력이 포함되지 않는다고 밝힙니다.",
          "계정: 개인정보 처리방침에 따르면 0.5.2 버전부터 앱에 계정이 필요하고 무료 계정이면 충분하지만, 다운로드 페이지는 혼자 쓰는 경로에는 계정이 없다고 밝힙니다.",
          "개인정보 처리방침은 개발사의 서비스 제공업체로 로그인에 Clerk, 결제에 Stripe, Pro 지식 사본에 Supermemory, Cloud Office에 Fly.io를 명시합니다. 각 제공업체와의 플랜에는 해당 엔진 자체의 약관이 적용됩니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**CLI 미설치 또는 미로그인.** 없는 CLI는 터미널에 Install 버튼이 있는 카드로 표시됩니다.",
          "**여러 오피스를 연 채 업데이트.** 0.6.3 이하에서는 먼저 모두 종료합니다.",
          "**오래된 Claude Code.** 릴리스 노트는 최신 Claude 모델에 최신 버전을 요구합니다.",
          "**소스에서 빌드.** 서명이 없어 macOS와 Windows가 첫 실행에 경고합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Munder Difflin과 대안 비교",
        "content": [
          "다음 도구는 같은 영역의 일부를 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Munder Difflin",
            "이럴 때 선택": "여러 에이전트 CLI를 데스크톱 오피스에서 팀으로 운영하고 싶을 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "로컬 모델도 지원하는 터미널 코딩 에이전트가 필요할 때",
            "가격": "핵심 기능 무료"
          },
          {
            "도구": "[Multica](/ko/power-local-llm/multica-review)",
            "이럴 때 선택": "에이전트 작업을 배정하고 검토하는 자체 호스팅 작업 공간이 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[Mission Control](/ko/power-local-llm/mission-control-review)",
            "이럴 때 선택": "작업 분배와 지출 추적을 위한 자체 호스팅 제어판이 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Munder Difflin은 코드 작업 전용입니까?",
            "a": "아닙니다. README와 사이트에 따르면 에이전트는 조사, 글쓰기, 분석, 계획, 지원, 운영도 맡습니다. 다만 실행하는 엔진은 코딩 CLI입니다."
          },
          {
            "q": "공식 웹사이트는 어디입니까?",
            "a": "사이트는 munderdiffl.in, harnessmd.com, munderdifflin.ai를 공식 도메인으로 밝힙니다. 다운로드, 가격, 개인정보 처리방침은 harnessmd.com에 있습니다. GitHub 저장소는 chaitanyagiri에서 HarnessMD 조직으로 옮겨졌고 이전 주소는 리디렉션됩니다."
          },
          {
            "q": "무료 플랜의 한도는 무엇입니까?",
            "a": "가격 페이지에 따르면 무료 플랜은 월 2억 토큰만큼 Pro 기능을 포함합니다. 개인정보 처리방침에 따르면 앱은 사용자 컴퓨터에서 토큰을 세고, 무료 플랜에서는 월 합계를 개발사 서버로 보냅니다."
          },
          {
            "q": "브라우저의 Claude나 ChatGPT에서 사용할 수 있습니까?",
            "a": "사이트에 따르면 Pro에서는 Claude, ChatGPT, Gemini, Grok 같은 채팅 앱이 MCP를 통해 오피스 메모리를 검색하고 작업을 넘길 수 있습니다. ChatGPT는 Business, Enterprise, Edu 플랜에서 완전히 작동합니다."
          },
          {
            "q": "스마트폰 앱이 있습니까?",
            "a": "아니요. 가격 페이지는 모바일 앱을 곧 제공 예정이라고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Munder Difflin은 이미 코딩 CLI에 비용을 내고 있으며, 여러 개를 팀으로 운영할 시각적인 작업 공간을 원하는 개발자에게 맞습니다. 로컬 모델은 이를 지원하는 엔진을 통한 선택 경로입니다.",
          "유의할 점은 모델과 과금이 각 엔진의 제공업체에 남는다는 것, 계정과 사용 이벤트에 대한 출처별 설명이 다르다는 것, Pro·Max·Teams 기능은 오픈소스가 아니라는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/HarnessMD/munder-difflin) — README, 라이선스, 빌드 단계.",
          "[TELEMETRY.md](https://github.com/HarnessMD/munder-difflin/blob/main/TELEMETRY.md) — 프로젝트가 전송한다고 밝힌 이벤트.",
          "[Munder Difflin 웹사이트](https://munderdiffl.in) — 에디션, 엔진, FAQ, 공식 도메인.",
          "[다운로드 페이지](https://harnessmd.com/download) — 버전, 설치 프로그램, 릴리스 노트.",
          "[가격](https://harnessmd.com/pricing) — 무료 플랜 한도와 유료 플랜.",
          "[개인정보 처리방침](https://harnessmd.com/privacy) — 로컬에 남는 것, 사용 이벤트, 클라우드 기능.",
          "[이용약관](https://harnessmd.com/terms) — 회사와 준거법.",
          "[GitHub Releases](https://github.com/HarnessMD/munder-difflin/releases) — 0.5.5 버전까지의 설치 프로그램."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 로컬 모델을 지원하는 터미널 코딩 에이전트.",
          "[Multica 리뷰](/ko/power-local-llm/multica-review) — 코딩 에이전트의 작업을 배정하고 검토.",
          "[Mission Control 리뷰](/ko/power-local-llm/mission-control-review) — 에이전트 런타임을 위한 자체 호스팅 제어판.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
