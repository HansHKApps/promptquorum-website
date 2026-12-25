// Sillage Review (slug: sillage-review). Facts read 2026-12-25: usesillage.dev (home, docs, security), github.com/MarlBurroW/sillage (README, docs/OPENCODE.md, docs/accounts.md, releases, commits). Not hands-on tested. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://usesillage.dev/",
    "nugget": {
      "angle": "local models work only through the OpenCode agent",
      "fact": "docs/OPENCODE.md says Ollama, LM Studio and vLLM can be added as custom endpoints for the OpenCode agent. The home page mentions local models in one line and says hosting Sillage yourself does not make the other agents' models local.",
      "sourceUrl": "https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md",
      "readDate": "2026-12-25"
    },
    "title": "Sillage Review: Local Models Work Only Through OpenCode",
    "seoTitle": "Sillage Review: Local Models Only Through OpenCode",
    "intro": "[Sillage](https://usesillage.dev/) is a free, MIT-licensed workspace that runs coding agents such as Claude Code, Codex and OpenCode side by side, as a desktop app or a server you host. Local models work only through the OpenCode agent; the other agents send prompts to their own providers through your accounts or API keys. This review rests on the website, the repository and its documentation, read on 25 December 2026; PromptQuorum has not installed or tested Sillage.",
    "metaDescription": "Sillage is a free MIT workspace for Claude Code, Codex and OpenCode. Local models work only through OpenCode. Install and privacy checked in the docs.",
    "twitterDescription": "Sillage review: a free MIT workspace for coding agents. Local models work only through OpenCode. Sources read, not tested.",
    "audience": "Developers who run several coding agents and want to know what Sillage costs, where prompts go and when a local model is possible.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage is a free, MIT-licensed workspace that runs coding agents such as Claude Code, Codex and OpenCode side by side.** **Local models work only through the OpenCode agent; the other agents send prompts to their own providers.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Sillage use a local model?",
        "answer": "Yes, but only through the OpenCode agent: its documentation says Ollama, LM Studio and vLLM can be added as custom endpoints. The other agents go through their vendors' services, and the website says hosting Sillage yourself does not make those models local.",
        "bullets": [
          "MIT licence; free, with no Sillage subscription.",
          "Latest release read: v0.63.1, published on 22 December 2026.",
          "Desktop for Windows (x64), macOS (Apple Silicon) and Linux; server for Linux and macOS."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Sillage",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Sillage",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Sillage Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "Sillage is a workspace that runs several coding-agent command-line tools side by side and gives them one shared interface."
          },
          {
            "type": "plain-terms",
            "text": "It drives each vendor's own command-line tool, so you keep your own accounts or API keys, and Sillage adds no subscription of its own."
          }
        ],
        "items": [
          "Agents: Claude Code, Codex, OpenCode, Grok Build, Antigravity and GitHub Copilot CLI.",
          "Local models: only through OpenCode, with Ollama, LM Studio or vLLM as custom endpoints.",
          "Telemetry: the security page says Sillage has no analytics, usage tracking or crash reports.",
          "The desktop app is not yet signed on Windows or notarized on macOS, per the README."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Sillage",
        "content": "**Check how local models are wired, how the agents access your files and which installer warnings to expect.**",
        "items": [
          "Local models: the [OpenCode integration document](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) lists Ollama, LM Studio and vLLM as custom endpoints; the [home page](https://usesillage.dev/) says OpenCode can use local models when its providers support them.",
          "Other agents: per the [security page](https://usesillage.dev/security.html), each agent sends prompts and code directly to its provider through your account or API key.",
          "File access: the [README](https://github.com/MarlBurroW/sillage) says agents and terminals run under the host's system account and can access its files, and that Sillage accounts do not isolate users at the operating-system level.",
          "Installer: the desktop app is not yet signed on Windows or notarized on macOS, and the Windows build needs Git for Windows, according to the README.",
          "Release pace: GitHub lists v0.62.0, v0.63.0 and v0.63.1 on 20, 21 and 22 December 2026, so versions change quickly."
        ],
        "note": "Read on 25 December 2026. Check the releases page for the current version."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Sillage",
        "content": [
          "**Download the desktop installer for your system from the project's release page, or install the server with the script, Docker or Kubernetes.** The README lists a Windows x64 installer, a macOS Apple Silicon disk image, and .deb and AppImage packages for Linux (x64 and arm64)."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://usesillage.dev/)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://usesillage.dev/docs.html)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://usesillage.dev/security.html)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/MarlBurroW/sillage)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "The server installer is a shell script fetched with curl; read it before running it. Hardware needs for a local model depend on the model you run. No separate privacy policy was found beyond the security page."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Sillage"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Sillage": "v0.63.1"
          },
          {
            "Attribute": "Last updated",
            "Sillage": "22 December 2026 (release v0.63.1)"
          },
          {
            "Attribute": "Licence",
            "Sillage": "MIT"
          },
          {
            "Attribute": "Platforms",
            "Sillage": "Windows (x64), macOS (Apple Silicon), Linux"
          },
          {
            "Attribute": "Price",
            "Sillage": "Free; agent accounts or API keys are separate"
          },
          {
            "Attribute": "Maker",
            "Sillage": "Independent open-source project (GitHub: MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Sillage Does",
        "content": [
          "**Sillage is a workspace for coding agents that runs each vendor's official command-line tool and puts them in one interface.** The website names Claude Code, Codex, OpenCode, Grok Build, Antigravity and GitHub Copilot CLI, and says Sillage is independent and not affiliated with the agent providers.",
          "It runs as a desktop app that listens only on the loopback interface, or as a server on a machine that stays on; the README says remote access needs a VPN or a protected HTTPS reverse proxy."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Sillage is hybrid: where the model runs depends on the agent you pick.**"
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the project says": "Ollama, LM Studio, vLLM via OpenCode custom endpoints"
          },
          {
            "Item": "Other custom endpoints",
            "What the project says": "OpenAI- or Anthropic-compatible servers"
          },
          {
            "Item": "Agents driven",
            "What the project says": "Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI"
          },
          {
            "Item": "Costs",
            "What the project says": "No Sillage subscription; you bring accounts, subscriptions or API keys"
          },
          {
            "Item": "Server install",
            "What the project says": "Script (Linux with systemd, macOS Apple Silicon), Docker, Kubernetes; Windows via WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The security page says Sillage keeps projects, conversations and settings in a local SQLite database and sends nothing about you or your code to its author.** It lists the services it does contact, such as GitHub for update checks and public price lists for its cost dashboard. We did not inspect network traffic."
        ],
        "items": [
          "Each agent keeps its own transcripts; the security page says deleting a conversation in Sillage leaves those files alone.",
          "The security page lists secrets such as MCP tokens and Git credentials as encrypted with AES-256-GCM, with the key in the data folder, so it protects a copied database, not a readable disk.",
          "The README advises not exposing the port directly to the internet and says remote access needs a VPN or a protected HTTPS reverse proxy."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage vs. Alternatives",
        "content": [
          "These coding agents are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Sillage",
            "Pick it when": "You run several coding agents and want one workspace for them",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want the terminal agent itself, with many model providers including local ones",
            "Price": "Free core; paid hosted models optional"
          },
          {
            "Tool": "[Cline](/power-local-llm/cline-review)",
            "Pick it when": "You want an autonomous coding agent inside VS Code",
            "Price": "Free; Apache 2.0"
          },
          {
            "Tool": "[Goose](/power-local-llm/goose-review)",
            "Pick it when": "You want a local-first agent for coding and automation",
            "Price": "Free; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Sillage free?",
            "a": "Yes. Sillage is MIT-licensed and has no subscription of its own; you bring the accounts, subscriptions or API keys your agents need, which cost what their providers charge."
          },
          {
            "q": "Does Sillage work offline?",
            "a": "The sources do not say. The desktop app stays on your computer, but Claude Code, Codex and the other vendor agents need their providers' services; only OpenCode with a local endpoint can work without them."
          },
          {
            "q": "Who makes Sillage?",
            "a": "The repository belongs to the GitHub user MarlBurroW. The pages read name no company and no country, and the project says it is independent of the agent providers."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Sillage suits developers who already use several coding agents and want one self-hosted or desktop workspace that its security page says has no telemetry, and who accept that most of those agents talk to their vendors' services.",
          "If you need a fully local setup, use OpenCode with a local endpoint; check the installer signing status (unsigned per the README) and the file-access warning first, and note that PromptQuorum did not test any of it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Sillage website](https://usesillage.dev/) — product description, platforms, price",
          "[Security and privacy page](https://usesillage.dev/security.html) — what stays local, what is contacted, telemetry",
          "[OpenCode integration document](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — custom endpoints for Ollama, LM Studio and vLLM",
          "[GitHub repository and releases](https://github.com/MarlBurroW/sillage/releases) — licence, install, release dates"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode](/power-local-llm/opencode-review) — the terminal coding agent that Sillage can drive with local models.",
          "[Cline](/power-local-llm/cline-review) — autonomous coding agent for VS Code.",
          "[Goose](/power-local-llm/goose-review) — local-first agent for coding and automation.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Sillage Test: Lokale Modelle nur über OpenCode",
    "seoTitle": "Sillage Test: Lokale Modelle nur über OpenCode nutzbar",
    "intro": "[Sillage](https://usesillage.dev/) ist ein kostenloser Arbeitsbereich unter MIT-Lizenz, der Coding-Agenten wie Claude Code, Codex und OpenCode nebeneinander ausführt, als Desktop-App oder als Server, den Sie selbst betreiben. Lokale Modelle laufen nur über den Agenten OpenCode; die anderen Agenten senden Prompts über Ihre Konten oder API-Schlüssel an ihre eigenen Anbieter. Dieser Test stützt sich auf Website, Repository und Dokumentation (gelesen am 25. Dezember 2026); PromptQuorum hat Sillage weder installiert noch getestet.",
    "metaDescription": "Sillage ist ein kostenloser MIT-Arbeitsbereich für Claude Code, Codex und OpenCode. Lokale Modelle nur über OpenCode; Installation und Datenschutz geprüft.",
    "twitterDescription": "Sillage: kostenloser MIT-Arbeitsbereich für Coding-Agenten. Lokale Modelle nur über OpenCode. Quellen gelesen, nicht getestet.",
    "audience": "Entwickler, die mehrere Coding-Agenten nutzen und wissen wollen, was Sillage kostet, wohin Prompts gehen und wann ein lokales Modell möglich ist.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage ist ein kostenloser Arbeitsbereich unter MIT-Lizenz, der Coding-Agenten wie Claude Code, Codex und OpenCode nebeneinander ausführt.** **Lokale Modelle laufen nur über den Agenten OpenCode; die anderen Agenten senden Prompts an ihre eigenen Anbieter.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Sillage ein lokales Modell nutzen?",
        "answer": "Ja, aber nur über den Agenten OpenCode: Laut Dokumentation lassen sich Ollama, LM Studio und vLLM als eigene Endpunkte hinzufügen. Die anderen Agenten laufen über die Dienste ihrer Hersteller, und die Website sagt, dass der Selbstbetrieb von Sillage diese Modelle nicht lokal macht.",
        "bullets": [
          "MIT-Lizenz; kostenlos, ohne Sillage-Abonnement.",
          "Zuletzt gelesenes Release: v0.63.1, veröffentlicht am 22. Dezember 2026.",
          "Desktop für Windows (x64), macOS (Apple Silicon) und Linux; Server für Linux und macOS."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Sillage installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Sillage bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Sillage macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "Sillage ist ein Arbeitsbereich, der mehrere Coding-Agenten-Kommandozeilenwerkzeuge nebeneinander ausführt und ihnen eine gemeinsame Oberfläche gibt."
          },
          {
            "type": "plain-terms",
            "text": "Es steuert das jeweils eigene Kommandozeilenwerkzeug der Hersteller; Sie behalten Ihre Konten oder API-Schlüssel, und Sillage verlangt kein eigenes Abonnement."
          }
        ],
        "items": [
          "Agenten: Claude Code, Codex, OpenCode, Grok Build, Antigravity und GitHub Copilot CLI.",
          "Lokale Modelle: nur über OpenCode, mit Ollama, LM Studio oder vLLM als eigene Endpunkte.",
          "Telemetrie: Laut Sicherheitsseite hat Sillage weder Analysen noch Nutzungserfassung oder Absturzberichte.",
          "Die Desktop-App ist laut README unter Windows noch nicht signiert und unter macOS nicht notarisiert."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Sillage installieren",
        "content": "**Prüfen Sie, wie lokale Modelle angebunden sind, wie die Agenten auf Ihre Dateien zugreifen und welche Installer-Warnungen kommen.**",
        "items": [
          "Lokale Modelle: Das [OpenCode-Integrationsdokument](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) nennt Ollama, LM Studio und vLLM als eigene Endpunkte; die [Startseite](https://usesillage.dev/) sagt, OpenCode könne lokale Modelle nutzen, wenn seine Anbieter das unterstützen.",
          "Andere Agenten: Laut [Sicherheitsseite](https://usesillage.dev/security.html) sendet jeder Agent Prompts und Code über Ihr Konto oder Ihren API-Schlüssel direkt an seinen Anbieter.",
          "Dateizugriff: Laut [README](https://github.com/MarlBurroW/sillage) laufen Agenten und Terminals unter dem Systemkonto des Hosts und können auf dessen Dateien zugreifen; Sillage-Konten trennen Nutzer nicht auf Betriebssystemebene.",
          "Installer: Die Desktop-App ist unter Windows noch nicht signiert und unter macOS nicht notarisiert, und der Windows-Build braucht Git for Windows (laut README).",
          "Veröffentlichungstempo: GitHub listet v0.62.0, v0.63.0 und v0.63.1 am 20., 21. und 22. Dezember 2026; Versionen ändern sich also schnell."
        ],
        "note": "Gelesen am 25. Dezember 2026. Die aktuelle Version steht auf der Releases-Seite."
      },
      "getIt": {
        "id": "get-it",
        "title": "Sillage bekommen",
        "content": [
          "**Laden Sie das Desktop-Installationsprogramm für Ihr System von der Release-Seite des Projekts herunter oder installieren Sie den Server per Skript, Docker oder Kubernetes.** Das README nennt ein Windows-x64-Installationsprogramm, ein macOS-Image für Apple Silicon sowie .deb- und AppImage-Pakete für Linux (x64 und arm64)."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://usesillage.dev/)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://usesillage.dev/docs.html)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://usesillage.dev/security.html)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/MarlBurroW/sillage)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "Das Server-Installationsprogramm ist ein per curl geladenes Shell-Skript; lesen Sie es vor der Ausführung. Die Hardware-Anforderungen für ein lokales Modell hängen vom gewählten Modell ab. Außer der Sicherheitsseite wurde keine eigene Datenschutzerklärung gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Sillage"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Sillage": "v0.63.1"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Sillage": "22. Dezember 2026 (Release v0.63.1)"
          },
          {
            "Merkmal": "Lizenz",
            "Sillage": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "Sillage": "Windows (x64), macOS (Apple Silicon), Linux"
          },
          {
            "Merkmal": "Preis",
            "Sillage": "Kostenlos; Konten oder API-Schlüssel der Agenten extra"
          },
          {
            "Merkmal": "Entwickler",
            "Sillage": "Unabhängiges Open-Source-Projekt (GitHub: MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Sillage macht",
        "content": [
          "**Sillage ist ein Arbeitsbereich für Coding-Agenten, der das offizielle Kommandozeilenwerkzeug jedes Herstellers ausführt und alle in einer Oberfläche bündelt.** Die Website nennt Claude Code, Codex, OpenCode, Grok Build, Antigravity und GitHub Copilot CLI und betont, dass Sillage unabhängig und nicht mit den Agentenanbietern verbunden ist.",
          "Es läuft als Desktop-App, die nur auf der Loopback-Schnittstelle lauscht, oder als Server auf einem dauerhaft laufenden Rechner; Fernzugriff erfordert laut README ein VPN oder einen geschützten HTTPS-Reverse-Proxy."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Sillage ist hybrid: Wo das Modell läuft, hängt vom gewählten Agenten ab.**"
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Lokale Modelle",
            "Laut Projekt": "Ollama, LM Studio, vLLM über OpenCode-Endpunkte"
          },
          {
            "Angebot": "Weitere eigene Endpunkte",
            "Laut Projekt": "OpenAI- oder Anthropic-kompatible Server"
          },
          {
            "Angebot": "Gesteuerte Agenten",
            "Laut Projekt": "Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI"
          },
          {
            "Angebot": "Kosten",
            "Laut Projekt": "Kein Sillage-Abonnement; Sie bringen Konten, Abonnements oder API-Schlüssel mit"
          },
          {
            "Angebot": "Server-Installation",
            "Laut Projekt": "Skript (Linux mit systemd, macOS Apple Silicon), Docker, Kubernetes; Windows über WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Sicherheitsseite speichert Sillage Projekte, Unterhaltungen und Einstellungen in einer lokalen SQLite-Datenbank und sendet nichts über Sie oder Ihren Code an den Autor.** Die Seite nennt die Dienste, die es dennoch kontaktiert, etwa GitHub für Update-Prüfungen und öffentliche Preislisten für das Kosten-Dashboard. Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Jeder Agent führt eigene Protokolle; laut Sicherheitsseite lässt das Löschen einer Unterhaltung in Sillage diese Dateien unberührt.",
          "Die Sicherheitsseite nennt Geheimnisse wie MCP-Token und Git-Zugangsdaten als mit AES-256-GCM verschlüsselt, der Schlüssel liegt im Datenordner; das schützt eine kopierte Datenbank, nicht eine lesbare Festplatte.",
          "Das README rät, den Port nicht direkt ins Internet zu stellen; Fernzugriff erfordert ein VPN oder einen geschützten HTTPS-Reverse-Proxy."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage im Vergleich mit Alternativen",
        "content": [
          "Diese Coding-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Sillage",
            "Wählen, wenn": "Sie mehrere Coding-Agenten nutzen und einen gemeinsamen Arbeitsbereich wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Wählen, wenn": "Sie den Terminal-Agenten selbst mit vielen Modellanbietern, auch lokalen, wollen",
            "Preis": "Kostenloser Kern; bezahlte gehostete Modelle optional"
          },
          {
            "Werkzeug": "[Cline](/de/power-local-llm/cline-review)",
            "Wählen, wenn": "Sie einen autonomen Coding-Agenten in VS Code wollen",
            "Preis": "Kostenlos; Apache 2.0"
          },
          {
            "Werkzeug": "[Goose](/de/power-local-llm/goose-review)",
            "Wählen, wenn": "Sie einen lokal ausgerichteten Agenten für Coding und Automatisierung wollen",
            "Preis": "Kostenlos; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Sillage kostenlos?",
            "a": "Ja. Sillage steht unter MIT-Lizenz und hat kein eigenes Abonnement; Sie bringen die Konten, Abonnements oder API-Schlüssel mit, die Ihre Agenten brauchen, und zahlen die Preise der jeweiligen Anbieter."
          },
          {
            "q": "Funktioniert Sillage offline?",
            "a": "Die Quellen sagen dazu nichts. Die Desktop-App bleibt auf Ihrem Rechner, doch Claude Code, Codex und die übrigen Herstelleragenten brauchen die Dienste ihrer Anbieter; nur OpenCode mit lokalem Endpunkt kann ohne sie arbeiten."
          },
          {
            "q": "Wer entwickelt Sillage?",
            "a": "Das Repository gehört dem GitHub-Nutzer MarlBurroW. Die gelesenen Seiten nennen weder ein Unternehmen noch ein Land, und das Projekt sagt, es sei unabhängig von den Agentenanbietern."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Sillage passt zu Entwicklern, die bereits mehrere Coding-Agenten nutzen und einen gemeinsamen Desktop- oder selbst betriebenen Arbeitsbereich wollen, der laut Sicherheitsseite keine Telemetrie hat, und akzeptieren, dass die meisten Agenten mit den Diensten ihrer Hersteller sprechen.",
          "Wenn Sie ein vollständig lokales Setup brauchen, nutzen Sie OpenCode mit lokalem Endpunkt; beachten Sie vorher die laut README nicht signierten Installer und den Hinweis zum Dateizugriff, und bedenken Sie, dass PromptQuorum nichts davon getestet hat."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Sillage-Website](https://usesillage.dev/) — Produktbeschreibung, Plattformen, Preis",
          "[Sicherheits- und Datenschutzseite](https://usesillage.dev/security.html) — was lokal bleibt, was kontaktiert wird, Telemetrie",
          "[OpenCode-Integrationsdokument](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — eigene Endpunkte für Ollama, LM Studio und vLLM",
          "[GitHub-Repository und Releases](https://github.com/MarlBurroW/sillage/releases) — Lizenz, Installation, Veröffentlichungsdaten"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenCode](/de/power-local-llm/opencode-review) — der Terminal-Coding-Agent, den Sillage mit lokalen Modellen ansteuern kann.",
          "[Cline](/de/power-local-llm/cline-review) — autonomer Coding-Agent für VS Code.",
          "[Goose](/de/power-local-llm/goose-review) — lokal ausgerichteter Agent für Coding und Automatisierung.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Sillage: los modelos locales solo funcionan con OpenCode",
    "seoTitle": "Sillage: modelos locales solo a través de OpenCode",
    "intro": "[Sillage](https://usesillage.dev/) es un espacio de trabajo gratuito con licencia MIT que ejecuta agentes de programación como Claude Code, Codex y OpenCode en paralelo, como app de escritorio o como servidor propio. Los modelos locales solo funcionan con el agente OpenCode; los demás agentes envían los prompts a sus propios proveedores con tus cuentas o claves de API. Esta reseña se basa en el sitio web, el repositorio y la documentación, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Sillage.",
    "metaDescription": "Sillage es un espacio MIT gratuito para Claude Code, Codex y OpenCode. Modelos locales solo con OpenCode; instalación y privacidad revisadas.",
    "twitterDescription": "Sillage: espacio de trabajo MIT gratuito para agentes de programación. Modelos locales solo con OpenCode. Fuentes leídas, sin pruebas.",
    "audience": "Desarrolladores que usan varios agentes de programación y quieren saber cuánto cuesta Sillage, adónde van los prompts y cuándo es posible un modelo local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage es un espacio de trabajo gratuito con licencia MIT que ejecuta agentes de programación como Claude Code, Codex y OpenCode en paralelo.** **Los modelos locales solo funcionan con el agente OpenCode; los demás agentes envían los prompts a sus propios proveedores.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Sillage usar un modelo local?",
        "answer": "Sí, pero solo con el agente OpenCode: su documentación indica que Ollama, LM Studio y vLLM se pueden añadir como endpoints personalizados. Los demás agentes pasan por los servicios de sus fabricantes, y el sitio dice que alojar Sillage por tu cuenta no vuelve locales esos modelos.",
        "bullets": [
          "Licencia MIT; gratis, sin suscripción a Sillage.",
          "Última versión leída: v0.63.1, publicada el 22 de diciembre de 2026.",
          "Escritorio para Windows (x64), macOS (Apple Silicon) y Linux; servidor para Linux y macOS."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Sillage",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Sillage",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Sillage",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "Sillage es un espacio de trabajo que ejecuta varias herramientas de agentes de programación de línea de comandos en paralelo y les da una interfaz común."
          },
          {
            "type": "plain-terms",
            "text": "Controla la herramienta de línea de comandos de cada fabricante, así que conservas tus cuentas o claves de API y Sillage no añade suscripción propia."
          }
        ],
        "items": [
          "Agentes: Claude Code, Codex, OpenCode, Grok Build, Antigravity y GitHub Copilot CLI.",
          "Modelos locales: solo con OpenCode, con Ollama, LM Studio o vLLM como endpoints personalizados.",
          "Telemetría: según la página de seguridad, Sillage no tiene analíticas, seguimiento de uso ni informes de fallos.",
          "Según el README, la app de escritorio aún no está firmada en Windows ni notarizada en macOS."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Sillage",
        "content": "**Comprueba cómo se conectan los modelos locales, cómo acceden los agentes a tus archivos y qué avisos del instalador esperar.**",
        "items": [
          "Modelos locales: el [documento de integración de OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) cita Ollama, LM Studio y vLLM como endpoints personalizados; la [página de inicio](https://usesillage.dev/) dice que OpenCode puede usar modelos locales cuando sus proveedores lo admiten.",
          "Otros agentes: según la [página de seguridad](https://usesillage.dev/security.html), cada agente envía prompts y código directamente a su proveedor con tu cuenta o clave de API.",
          "Acceso a archivos: según el [README](https://github.com/MarlBurroW/sillage), los agentes y terminales se ejecutan con la cuenta del sistema del anfitrión y pueden acceder a sus archivos; las cuentas de Sillage no aíslan a los usuarios a nivel del sistema operativo.",
          "Instalador: la app de escritorio aún no está firmada en Windows ni notarizada en macOS, y la versión de Windows necesita Git for Windows, según el README.",
          "Ritmo de versiones: GitHub lista v0.62.0, v0.63.0 y v0.63.1 los días 20, 21 y 22 de diciembre de 2026, así que las versiones cambian rápido."
        ],
        "note": "Leído el 25 de diciembre de 2026. Consulta la página de versiones para la versión actual."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Sillage",
        "content": [
          "**Descarga el instalador de escritorio para tu sistema desde la página de versiones del proyecto, o instala el servidor con el script, Docker o Kubernetes.** El README lista un instalador de Windows x64, una imagen de disco de macOS para Apple Silicon y paquetes .deb y AppImage para Linux (x64 y arm64)."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://usesillage.dev/)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://usesillage.dev/docs.html)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://usesillage.dev/security.html)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/MarlBurroW/sillage)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "El instalador del servidor es un script de shell descargado con curl; léelo antes de ejecutarlo. Los requisitos de hardware de un modelo local dependen del modelo que uses. No se encontró una política de privacidad aparte además de la página de seguridad."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Sillage"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Sillage": "v0.63.1"
          },
          {
            "Atributo": "Última actualización",
            "Sillage": "22 de diciembre de 2026 (versión v0.63.1)"
          },
          {
            "Atributo": "Licencia",
            "Sillage": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Sillage": "Windows (x64), macOS (Apple Silicon), Linux"
          },
          {
            "Atributo": "Precio",
            "Sillage": "Gratis; las cuentas o claves de API de los agentes van aparte"
          },
          {
            "Atributo": "Desarrollador",
            "Sillage": "Proyecto de código abierto independiente (GitHub: MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Sillage",
        "content": [
          "**Sillage es un espacio de trabajo para agentes de programación que ejecuta la herramienta oficial de línea de comandos de cada fabricante y las reúne en una sola interfaz.** El sitio nombra Claude Code, Codex, OpenCode, Grok Build, Antigravity y GitHub Copilot CLI, y aclara que Sillage es independiente y no está afiliado a los proveedores de agentes.",
          "Funciona como app de escritorio que solo escucha en la interfaz de bucle local, o como servidor en una máquina siempre encendida; según el README, el acceso remoto requiere una VPN o un proxy inverso HTTPS protegido."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Sillage es híbrido: dónde se ejecuta el modelo depende del agente que elijas.**"
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Ollama, LM Studio, vLLM con endpoints de OpenCode"
          },
          {
            "Elemento": "Otros endpoints personalizados",
            "Según el proyecto": "Servidores compatibles con OpenAI o Anthropic"
          },
          {
            "Elemento": "Agentes controlados",
            "Según el proyecto": "Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI"
          },
          {
            "Elemento": "Costes",
            "Según el proyecto": "Sin suscripción a Sillage; aportas cuentas, suscripciones o claves de API"
          },
          {
            "Elemento": "Instalación del servidor",
            "Según el proyecto": "Script (Linux con systemd, macOS Apple Silicon), Docker, Kubernetes; Windows con WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la página de seguridad, Sillage guarda proyectos, conversaciones y ajustes en una base de datos SQLite local y no envía nada sobre ti ni tu código a su autor.** Enumera los servicios que sí contacta, como GitHub para comprobar actualizaciones y listas de precios públicas para el panel de costes. No inspeccionamos el tráfico de red."
        ],
        "items": [
          "Cada agente conserva sus propias transcripciones; según la página de seguridad, borrar una conversación en Sillage no toca esos archivos.",
          "La página de seguridad indica que secretos como los tokens MCP y las credenciales de Git se cifran con AES-256-GCM, con la clave en la carpeta de datos, así que protege una base de datos copiada, no un disco legible.",
          "El README aconseja no exponer el puerto directamente a internet y dice que el acceso remoto requiere una VPN o un proxy inverso HTTPS protegido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage frente a las alternativas",
        "content": [
          "Estos agentes de programación también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Sillage",
            "Elígela si": "Usas varios agentes de programación y quieres un espacio común",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela si": "Quieres el propio agente de terminal, con muchos proveedores de modelos, también locales",
            "Precio": "Núcleo gratuito; modelos alojados de pago opcionales"
          },
          {
            "Herramienta": "[Cline](/es/power-local-llm/cline-review)",
            "Elígela si": "Quieres un agente de programación autónomo dentro de VS Code",
            "Precio": "Gratis; Apache 2.0"
          },
          {
            "Herramienta": "[Goose](/es/power-local-llm/goose-review)",
            "Elígela si": "Quieres un agente centrado en lo local para programar y automatizar",
            "Precio": "Gratis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Sillage es gratis?",
            "a": "Sí. Sillage tiene licencia MIT y no tiene suscripción propia; aportas las cuentas, suscripciones o claves de API que necesiten tus agentes, al precio que cobren sus proveedores."
          },
          {
            "q": "¿Sillage funciona sin conexión?",
            "a": "Las fuentes no lo dicen. La app de escritorio se queda en tu equipo, pero Claude Code, Codex y los demás agentes de fabricantes necesitan los servicios de sus proveedores; solo OpenCode con un endpoint local puede prescindir de ellos."
          },
          {
            "q": "¿Quién crea Sillage?",
            "a": "El repositorio pertenece al usuario de GitHub MarlBurroW. Las páginas leídas no nombran ninguna empresa ni país, y el proyecto dice ser independiente de los proveedores de agentes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Sillage encaja con desarrolladores que ya usan varios agentes de programación y quieren un espacio único, de escritorio o autoalojado, que según su página de seguridad no tiene telemetría, y que aceptan que la mayoría de esos agentes hablan con los servicios de sus fabricantes.",
          "Si necesitas una configuración totalmente local, usa OpenCode con un endpoint local; revisa antes los instaladores que según el README no están firmados y el aviso sobre el acceso a archivos, y ten en cuenta que PromptQuorum no probó nada de esto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Sillage](https://usesillage.dev/) — descripción del producto, plataformas, precio",
          "[Página de seguridad y privacidad](https://usesillage.dev/security.html) — qué queda en local, qué se contacta, telemetría",
          "[Documento de integración de OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — endpoints personalizados para Ollama, LM Studio y vLLM",
          "[Repositorio de GitHub y versiones](https://github.com/MarlBurroW/sillage/releases) — licencia, instalación, fechas de publicación"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OpenCode](/es/power-local-llm/opencode-review) — el agente de programación de terminal que Sillage puede controlar con modelos locales.",
          "[Cline](/es/power-local-llm/cline-review) — agente de programación autónomo para VS Code.",
          "[Goose](/es/power-local-llm/goose-review) — agente centrado en lo local para programar y automatizar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Avis Sillage : modèles locaux uniquement via OpenCode",
    "seoTitle": "Sillage : modèles locaux uniquement via OpenCode (avis)",
    "intro": "[Sillage](https://usesillage.dev/) est un espace de travail gratuit sous licence MIT qui exécute côte à côte des agents de code comme Claude Code, Codex et OpenCode, en application de bureau ou en serveur que vous hébergez. Les modèles locaux ne fonctionnent que via l’agent OpenCode ; les autres agents envoient leurs prompts à leurs propres fournisseurs avec vos comptes ou clés API. Cet avis s’appuie sur le site, le dépôt et la documentation, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Sillage.",
    "metaDescription": "Sillage est un espace MIT gratuit pour Claude Code, Codex et OpenCode. Modèles locaux via OpenCode seulement ; installation et confidentialité vérifiées.",
    "twitterDescription": "Sillage : espace de travail MIT gratuit pour agents de code. Modèles locaux uniquement via OpenCode. Sources lues, non testé.",
    "audience": "Développeurs qui utilisent plusieurs agents de code et veulent savoir ce que coûte Sillage, où partent les prompts et quand un modèle local est possible.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage est un espace de travail gratuit sous licence MIT qui exécute côte à côte des agents de code comme Claude Code, Codex et OpenCode.** **Les modèles locaux ne fonctionnent que via l’agent OpenCode ; les autres agents envoient leurs prompts à leurs propres fournisseurs.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Sillage peut-il utiliser un modèle local ?",
        "answer": "Oui, mais seulement via l’agent OpenCode : sa documentation indique qu’Ollama, LM Studio et vLLM peuvent être ajoutés comme points d’accès personnalisés. Les autres agents passent par les services de leurs éditeurs, et le site précise qu’héberger Sillage soi-même ne rend pas ces modèles locaux.",
        "bullets": [
          "Licence MIT ; gratuit, sans abonnement Sillage.",
          "Dernière version lue : v0.63.1, publiée le 22 décembre 2026.",
          "Bureau pour Windows (x64), macOS (Apple Silicon) et Linux ; serveur pour Linux et macOS."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Sillage",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Sillage",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Sillage",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
            "text": "Sillage est un espace de travail qui exécute côte à côte plusieurs outils d’agents de code en ligne de commande et leur donne une interface commune."
          },
          {
            "type": "plain-terms",
            "text": "Il pilote l’outil en ligne de commande propre à chaque éditeur : vous gardez vos comptes ou clés API, et Sillage n’ajoute aucun abonnement."
          }
        ],
        "items": [
          "Agents : Claude Code, Codex, OpenCode, Grok Build, Antigravity et GitHub Copilot CLI.",
          "Modèles locaux : uniquement via OpenCode, avec Ollama, LM Studio ou vLLM comme points d’accès personnalisés.",
          "Télémétrie : selon la page de sécurité, Sillage n’a ni analyses, ni suivi d’usage, ni rapports de plantage.",
          "Selon le README, l’application de bureau n’est pas encore signée sous Windows ni notarisée sous macOS."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Sillage",
        "content": "**Vérifiez comment les modèles locaux sont reliés, comment les agents accèdent à vos fichiers et quels avertissements d’installation attendre.**",
        "items": [
          "Modèles locaux : le [document d’intégration d’OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) cite Ollama, LM Studio et vLLM comme points d’accès personnalisés ; la [page d’accueil](https://usesillage.dev/) indique qu’OpenCode peut utiliser des modèles locaux quand ses fournisseurs le permettent.",
          "Autres agents : selon la [page de sécurité](https://usesillage.dev/security.html), chaque agent envoie prompts et code directement à son fournisseur via votre compte ou votre clé API.",
          "Accès aux fichiers : selon le [README](https://github.com/MarlBurroW/sillage), les agents et terminaux s’exécutent sous le compte système de l’hôte et peuvent accéder à ses fichiers ; les comptes Sillage n’isolent pas les utilisateurs au niveau du système d’exploitation.",
          "Programme d’installation : l’application de bureau n’est pas encore signée sous Windows ni notarisée sous macOS, et la version Windows requiert Git for Windows, selon le README.",
          "Rythme des versions : GitHub liste v0.62.0, v0.63.0 et v0.63.1 les 20, 21 et 22 décembre 2026 ; les versions changent donc vite."
        ],
        "note": "Lu le 25 décembre 2026. Consultez la page des versions pour la version actuelle."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Sillage",
        "content": [
          "**Téléchargez le programme d’installation de bureau pour votre système depuis la page de versions du projet, ou installez le serveur par script, Docker ou Kubernetes.** Le README liste un installeur Windows x64, une image disque macOS pour Apple Silicon et des paquets .deb et AppImage pour Linux (x64 et arm64)."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://usesillage.dev/)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://usesillage.dev/docs.html)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://usesillage.dev/security.html)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/MarlBurroW/sillage)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "Le programme d’installation du serveur est un script shell récupéré avec curl ; lisez-le avant de l’exécuter. Les besoins matériels pour un modèle local dépendent du modèle utilisé. Aucune politique de confidentialité distincte n’a été trouvée en dehors de la page de sécurité."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Sillage"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Sillage": "v0.63.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Sillage": "22 décembre 2026 (version v0.63.1)"
          },
          {
            "Critère": "Licence",
            "Sillage": "MIT"
          },
          {
            "Critère": "Plateformes",
            "Sillage": "Windows (x64), macOS (Apple Silicon), Linux"
          },
          {
            "Critère": "Prix",
            "Sillage": "Gratuit ; comptes ou clés API des agents en sus"
          },
          {
            "Critère": "Éditeur",
            "Sillage": "Projet open source indépendant (GitHub : MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Sillage",
        "content": [
          "**Sillage est un espace de travail pour agents de code qui exécute l’outil officiel en ligne de commande de chaque éditeur et les réunit dans une seule interface.** Le site cite Claude Code, Codex, OpenCode, Grok Build, Antigravity et GitHub Copilot CLI, et précise que Sillage est indépendant et sans lien avec les fournisseurs d’agents.",
          "Il fonctionne comme application de bureau n’écoutant que sur l’interface de bouclage, ou comme serveur sur une machine allumée en permanence ; selon le README, l’accès à distance exige un VPN ou un proxy inverse HTTPS protégé."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Sillage est hybride : l’endroit où tourne le modèle dépend de l’agent choisi.**"
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama, LM Studio, vLLM via les points d’accès OpenCode"
          },
          {
            "Élément": "Autres points d’accès personnalisés",
            "Selon le projet": "Serveurs compatibles OpenAI ou Anthropic"
          },
          {
            "Élément": "Agents pilotés",
            "Selon le projet": "Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI"
          },
          {
            "Élément": "Coûts",
            "Selon le projet": "Aucun abonnement Sillage ; vous apportez comptes, abonnements ou clés API"
          },
          {
            "Élément": "Installation du serveur",
            "Selon le projet": "Script (Linux avec systemd, macOS Apple Silicon), Docker, Kubernetes ; Windows via WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la page de sécurité, Sillage stocke projets, conversations et réglages dans une base SQLite locale et n’envoie rien sur vous ni sur votre code à son auteur.** Elle liste les services contactés, comme GitHub pour les mises à jour et des listes de prix publiques pour le tableau de bord des coûts. Nous n’avons pas inspecté le trafic réseau."
        ],
        "items": [
          "Chaque agent conserve ses propres transcriptions ; selon la page de sécurité, supprimer une conversation dans Sillage ne touche pas à ces fichiers.",
          "La page de sécurité indique que des secrets comme les jetons MCP et les identifiants Git sont chiffrés en AES-256-GCM, la clé se trouvant dans le dossier de données ; cela protège une base copiée, pas un disque lisible.",
          "Le README déconseille d’exposer le port directement sur internet et indique que l’accès à distance exige un VPN ou un proxy inverse HTTPS protégé."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage face aux alternatives",
        "content": [
          "Ces agents de code figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Sillage",
            "À choisir si": "Vous utilisez plusieurs agents de code et voulez un espace de travail commun",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez l’agent en terminal lui-même, avec de nombreux fournisseurs, y compris locaux",
            "Prix": "Noyau gratuit ; modèles hébergés payants en option"
          },
          {
            "Outil": "[Cline](/fr/power-local-llm/cline-review)",
            "À choisir si": "Vous voulez un agent de code autonome dans VS Code",
            "Prix": "Gratuit ; Apache 2.0"
          },
          {
            "Outil": "[Goose](/fr/power-local-llm/goose-review)",
            "À choisir si": "Vous voulez un agent orienté local pour le code et l’automatisation",
            "Prix": "Gratuit ; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Sillage est-il gratuit ?",
            "a": "Oui. Sillage est sous licence MIT et n’a pas d’abonnement propre ; vous apportez les comptes, abonnements ou clés API nécessaires à vos agents, aux tarifs de leurs fournisseurs."
          },
          {
            "q": "Sillage fonctionne-t-il hors ligne ?",
            "a": "Les sources ne le disent pas. L’application de bureau reste sur votre ordinateur, mais Claude Code, Codex et les autres agents d’éditeurs ont besoin des services de leurs fournisseurs ; seul OpenCode avec un point d’accès local peut s’en passer."
          },
          {
            "q": "Qui développe Sillage ?",
            "a": "Le dépôt appartient à l’utilisateur GitHub MarlBurroW. Les pages lues ne nomment ni entreprise ni pays, et le projet se dit indépendant des fournisseurs d’agents."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Sillage convient aux développeurs qui utilisent déjà plusieurs agents de code et veulent un espace de travail unique, de bureau ou auto-hébergé, qui n’a pas de télémétrie selon sa page de sécurité, en acceptant que la plupart de ces agents communiquent avec les services de leurs éditeurs.",
          "Si vous voulez une configuration entièrement locale, utilisez OpenCode avec un point d’accès local ; vérifiez d’abord les installeurs que le README dit non signés et l’avertissement sur l’accès aux fichiers, et notez que PromptQuorum n’a rien testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Sillage](https://usesillage.dev/) — description du produit, plateformes, prix",
          "[Page de sécurité et de confidentialité](https://usesillage.dev/security.html) — ce qui reste local, ce qui est contacté, télémétrie",
          "[Document d’intégration d’OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — points d’accès personnalisés pour Ollama, LM Studio et vLLM",
          "[Dépôt GitHub et versions](https://github.com/MarlBurroW/sillage/releases) — licence, installation, dates de publication"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenCode](/fr/power-local-llm/opencode-review) — l’agent de code en terminal que Sillage peut piloter avec des modèles locaux.",
          "[Cline](/fr/power-local-llm/cline-review) — agent de code autonome pour VS Code.",
          "[Goose](/fr/power-local-llm/goose-review) — agent orienté local pour le code et l’automatisation.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Sillage レビュー：ローカルモデルはOpenCode経由のみ",
    "seoTitle": "Sillage：ローカルモデルはOpenCode経由のみ",
    "intro": "[Sillage](https://usesillage.dev/)は、Claude Code、Codex、OpenCodeなどのコーディングエージェントを並べて動かせる、MITライセンスの無料ワークスペースです。デスクトップアプリとしても、自分でホストするサーバーとしても使えます。ローカルモデルが使えるのはOpenCodeエージェント経由のみで、他のエージェントはお客様のアカウントやAPIキーを通じて各社のサービスにプロンプトを送ります。本レビューは公式サイト、リポジトリ、ドキュメントを2026年12月25日に確認した内容に基づき、PromptQuorumはSillageをインストールもテストもしていません。",
    "metaDescription": "Claude Code・Codex・OpenCodeを並べて動かす無料のMITワークスペースSillage。ローカルモデルはOpenCode経由のみ。導入、プライバシー、制限をドキュメントで確認。",
    "twitterDescription": "Sillage：コーディングエージェント用の無料MITワークスペース。ローカルモデルはOpenCode経由のみ。情報源の確認のみで未テストです。",
    "audience": "複数のコーディングエージェントを使い、Sillageの費用、プロンプトの送信先、ローカルモデルが使える条件を知りたい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillageは、Claude Code、Codex、OpenCodeなどのコーディングエージェントを並べて動かせる、MITライセンスの無料ワークスペースです。** **ローカルモデルが使えるのはOpenCodeエージェント経由のみで、他のエージェントは各社のサービスにプロンプトを送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Sillageはローカルモデルを使えますか？",
        "answer": "はい、ただしOpenCodeエージェント経由のみです。ドキュメントによると、Ollama、LM Studio、vLLMをカスタムエンドポイントとして追加できます。他のエージェントは各社のサービスを通じて動作し、サイトは、Sillageを自分でホストしてもそれらのモデルがローカルになるわけではないと述べています。",
        "bullets": [
          "MITライセンス。無料で、Sillageのサブスクリプションはありません。",
          "確認した最新リリース：v0.63.1（2026年12月22日公開）。",
          "デスクトップ版はWindows（x64）、macOS（Apple Silicon）、Linux。サーバー版はLinuxとmacOS。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Sillageをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Sillageの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Sillageでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
            "text": "Sillageは、複数のコーディングエージェント用コマンドラインツールを並べて動かし、共通の画面を提供するワークスペースです。"
          },
          {
            "type": "plain-terms",
            "text": "各社の公式コマンドラインツールを操作するため、アカウントやAPIキーはご自身のものを使い、Sillage自体のサブスクリプションはありません。"
          }
        ],
        "items": [
          "対応エージェント：Claude Code、Codex、OpenCode、Grok Build、Antigravity、GitHub Copilot CLI。",
          "ローカルモデル：OpenCode経由のみ。Ollama、LM Studio、vLLMをカスタムエンドポイントとして使います。",
          "テレメトリ：セキュリティのページによると、Sillageには分析、利用状況の追跡、クラッシュレポートがありません。",
          "READMEによると、デスクトップアプリはWindowsでは未署名、macOSでは未公証です。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Sillageをインストールする前に",
        "content": "**ローカルモデルの接続方法、エージェントのファイルアクセス、インストーラーの警告を事前に確認してください。**",
        "items": [
          "ローカルモデル：[OpenCode連携ドキュメント](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md)はOllama、LM Studio、vLLMをカスタムエンドポイントとして挙げ、[トップページ](https://usesillage.dev/)は、プロバイダーが対応していればOpenCodeでローカルモデルを使えると述べています。",
          "他のエージェント：[セキュリティのページ](https://usesillage.dev/security.html)によると、各エージェントはお客様のアカウントまたはAPIキーを通じて、プロンプトとコードを直接それぞれの事業者に送ります。",
          "ファイルアクセス：[README](https://github.com/MarlBurroW/sillage)によると、エージェントとターミナルはホストのシステムアカウントで動作してそのファイルにアクセスでき、Sillageのアカウントはユーザーをオペレーティングシステムのレベルでは分離しません。",
          "インストーラー：READMEによると、デスクトップアプリはWindowsでは未署名、macOSでは未公証で、Windows版にはGit for Windowsが必要です。",
          "リリースの頻度：GitHubにはv0.62.0、v0.63.0、v0.63.1が2026年12月20日、21日、22日に載っており、バージョンは頻繁に変わります。"
        ],
        "note": "2026年12月25日に確認。最新版はリリースページで確認してください。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Sillageの入手方法",
        "content": [
          "**お使いのシステム向けのデスクトップ用インストーラーをプロジェクトのリリースページからダウンロードするか、スクリプト、Docker、Kubernetesでサーバーを導入します。** READMEには、Windows x64用インストーラー、Apple Silicon向けmacOSディスクイメージ、Linux（x64とarm64）向けの.debとAppImageが記載されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://usesillage.dev/)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://usesillage.dev/docs.html)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://usesillage.dev/security.html)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/MarlBurroW/sillage)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "サーバー用インストーラーはcurlで取得するシェルスクリプトなので、実行前に内容を確認してください。ローカルモデルに必要なハードウェアは使うモデルによります。セキュリティのページ以外に独立したプライバシーポリシーは見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Sillage"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Sillage": "v0.63.1"
          },
          {
            "項目": "最終更新",
            "Sillage": "2026年12月22日（リリースv0.63.1）"
          },
          {
            "項目": "ライセンス",
            "Sillage": "MIT"
          },
          {
            "項目": "対応環境",
            "Sillage": "Windows（x64）、macOS（Apple Silicon）、Linux"
          },
          {
            "項目": "価格",
            "Sillage": "無料。エージェント用のアカウントやAPIキーは別"
          },
          {
            "項目": "開発元",
            "Sillage": "独立したオープンソースプロジェクト（GitHub：MarlBurroW）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Sillageでできること",
        "content": [
          "**Sillageは、各社公式のコマンドラインツールを実行して1つの画面にまとめる、コーディングエージェント用のワークスペースです。** サイトにはClaude Code、Codex、OpenCode、Grok Build、Antigravity、GitHub Copilot CLIが挙げられ、Sillageは独立したプロジェクトでエージェント提供元とは無関係と記されています。",
          "ループバックインターフェースだけで待ち受けるデスクトップアプリとして、または常時稼働のマシン上のサーバーとして動きます。READMEによると、リモートアクセスにはVPNまたは保護されたHTTPSリバースプロキシが必要です。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Sillageはハイブリッド型で、モデルがどこで動くかは選ぶエージェントによります。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "OpenCodeのカスタムエンドポイント経由でOllama、LM Studio、vLLM"
          },
          {
            "項目": "その他のカスタムエンドポイント",
            "プロジェクトの説明": "OpenAI互換またはAnthropic互換のサーバー"
          },
          {
            "項目": "操作できるエージェント",
            "プロジェクトの説明": "Claude Code、Codex、OpenCode、Grok Build、Antigravity、GitHub Copilot CLI"
          },
          {
            "項目": "費用",
            "プロジェクトの説明": "Sillageのサブスクリプションはなく、アカウント・サブスクリプション・APIキーは各自で用意"
          },
          {
            "項目": "サーバーの導入",
            "プロジェクトの説明": "スクリプト（systemd付きLinux、macOS Apple Silicon）、Docker、Kubernetes。WindowsはWSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**セキュリティのページによると、Sillageはプロジェクト、会話、設定をローカルのSQLiteデータベースに保存し、ユーザーやコードに関する情報を作者に送りません。** 更新確認のためのGitHubや、コストダッシュボード用の公開価格表など、接続するサービスも列挙されています。ネットワーク通信は確認していません。"
        ],
        "items": [
          "各エージェントは独自の会話記録を保持し、セキュリティのページによると、Sillageで会話を削除してもそれらのファイルは残ります。",
          "セキュリティのページによると、MCPトークンやGit認証情報などの秘密情報はAES-256-GCMで暗号化され、鍵はデータフォルダにあります。そのためコピーされたデータベースは守れますが、読み取り可能なディスクは守れません。",
          "READMEはポートを直接インターネットに公開しないよう勧めており、リモートアクセスにはVPNまたは保護されたHTTPSリバースプロキシが必要としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillageと代替ツール",
        "content": [
          "次のコーディングエージェントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Sillage",
            "向いている場合": "複数のコーディングエージェントをまとめて扱うワークスペースが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場合": "ターミナル型エージェントそのものを、ローカルを含む多数のモデル提供元で使いたい",
            "価格": "コアは無料、有料のホスト型モデルは任意"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "向いている場合": "VS Code内で動く自律型コーディングエージェントが欲しい",
            "価格": "無料、Apache 2.0"
          },
          {
            "ツール": "[Goose](/ja/power-local-llm/goose-review)",
            "向いている場合": "コーディングと自動化向けの、ローカル重視のエージェントが欲しい",
            "価格": "無料、Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Sillageは無料ですか？",
            "a": "はい。SillageはMITライセンスで独自のサブスクリプションはなく、エージェントに必要なアカウント、サブスクリプション、APIキーは各自で用意し、料金は各事業者の設定によります。"
          },
          {
            "q": "Sillageはオフラインで動きますか？",
            "a": "情報源には記載がありません。デスクトップアプリは自分のPC内にとどまりますが、Claude Codeやその他のベンダー製エージェントは各社のサービスが必要で、それなしで動くのはローカルエンドポイントを使ったOpenCodeだけです。"
          },
          {
            "q": "Sillageを作っているのは誰ですか？",
            "a": "リポジトリはGitHubユーザーMarlBurroWのものです。確認したページには企業名も国名もなく、プロジェクトはエージェント提供元から独立していると述べています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Sillageは、すでに複数のコーディングエージェントを使っていて、セキュリティのページによるとテレメトリのない1つのデスクトップまたは自己ホストのワークスペースを望み、ほとんどのエージェントがベンダーのサービスと通信することを理解している開発者に向いています。",
          "完全にローカルな環境が必要なら、ローカルエンドポイントを使ったOpenCodeを選び、事前にREADMEで未署名とされているインストーラーとファイルアクセスの注意を確認してください。PromptQuorumはこれらを一切テストしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Sillage公式サイト](https://usesillage.dev/) — 製品説明、対応環境、価格",
          "[セキュリティとプライバシーのページ](https://usesillage.dev/security.html) — ローカルに残るもの、接続先、テレメトリ",
          "[OpenCode連携ドキュメント](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — Ollama、LM Studio、vLLM用のカスタムエンドポイント",
          "[GitHubリポジトリとリリース](https://github.com/MarlBurroW/sillage/releases) — ライセンス、導入、公開日"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCode](/ja/power-local-llm/opencode-review) — Sillageがローカルモデルで操作できるターミナル型コーディングエージェント。",
          "[Cline](/ja/power-local-llm/cline-review) — VS Code向けの自律型コーディングエージェント。",
          "[Goose](/ja/power-local-llm/goose-review) — コーディングと自動化向けのローカル重視エージェント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Sillage: modelos locais só funcionam pelo OpenCode",
    "seoTitle": "Sillage: modelos locais só pelo OpenCode, o que checar",
    "intro": "[Sillage](https://usesillage.dev/) é um espaço de trabalho gratuito com licença MIT que executa agentes de programação como Claude Code, Codex e OpenCode lado a lado, como app de desktop ou como servidor próprio. Os modelos locais só funcionam pelo agente OpenCode; os outros agentes enviam os prompts aos seus próprios provedores com suas contas ou chaves de API. Esta análise se baseia no site, no repositório e na documentação, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Sillage.",
    "metaDescription": "Sillage é um espaço MIT gratuito para Claude Code, Codex e OpenCode. Modelos locais só pelo OpenCode; instalação, privacidade e limites conferidos.",
    "twitterDescription": "Sillage: espaço de trabalho MIT gratuito para agentes de programação. Modelos locais só pelo OpenCode. Fontes lidas, sem testes.",
    "audience": "Desenvolvedores que usam vários agentes de programação e querem saber quanto custa o Sillage, para onde vão os prompts e quando um modelo local é possível.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Sillage é um espaço de trabalho gratuito com licença MIT que executa agentes de programação como Claude Code, Codex e OpenCode lado a lado.** **Os modelos locais só funcionam pelo agente OpenCode; os outros agentes enviam os prompts aos seus próprios provedores.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Sillage consegue usar um modelo local?",
        "answer": "Sim, mas só pelo agente OpenCode: a documentação diz que Ollama, LM Studio e vLLM podem ser adicionados como endpoints personalizados. Os outros agentes passam pelos serviços dos fabricantes, e o site diz que hospedar o Sillage por conta própria não torna esses modelos locais.",
        "bullets": [
          "Licença MIT; gratuito, sem assinatura do Sillage.",
          "Última versão lida: v0.63.1, publicada em 22 de dezembro de 2026.",
          "Desktop para Windows (x64), macOS (Apple Silicon) e Linux; servidor para Linux e macOS."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Sillage",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Sillage",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Sillage faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
            "text": "O Sillage é um espaço de trabalho que executa várias ferramentas de agentes de programação de linha de comando lado a lado e lhes dá uma interface comum."
          },
          {
            "type": "plain-terms",
            "text": "Ele controla a ferramenta de linha de comando de cada fabricante, então você mantém suas contas ou chaves de API e o Sillage não cobra assinatura própria."
          }
        ],
        "items": [
          "Agentes: Claude Code, Codex, OpenCode, Grok Build, Antigravity e GitHub Copilot CLI.",
          "Modelos locais: apenas pelo OpenCode, com Ollama, LM Studio ou vLLM como endpoints personalizados.",
          "Telemetria: segundo a página de segurança, o Sillage não tem análises, rastreamento de uso nem relatórios de falhas.",
          "Segundo o README, o app de desktop ainda não é assinado no Windows nem notarizado no macOS."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Sillage",
        "content": "**Confira como os modelos locais são conectados, como os agentes acessam seus arquivos e quais avisos do instalador esperar.**",
        "items": [
          "Modelos locais: o [documento de integração do OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) cita Ollama, LM Studio e vLLM como endpoints personalizados; a [página inicial](https://usesillage.dev/) diz que o OpenCode pode usar modelos locais quando seus provedores permitem.",
          "Outros agentes: segundo a [página de segurança](https://usesillage.dev/security.html), cada agente envia prompts e código diretamente ao seu provedor com sua conta ou chave de API.",
          "Acesso a arquivos: segundo o [README](https://github.com/MarlBurroW/sillage), agentes e terminais rodam com a conta de sistema do host e podem acessar seus arquivos; as contas do Sillage não isolam usuários no nível do sistema operacional.",
          "Instalador: o app de desktop ainda não é assinado no Windows nem notarizado no macOS, e a versão para Windows precisa do Git for Windows, segundo o README.",
          "Ritmo de versões: o GitHub lista v0.62.0, v0.63.0 e v0.63.1 em 20, 21 e 22 de dezembro de 2026, então as versões mudam rápido."
        ],
        "note": "Lido em 25 de dezembro de 2026. Consulte a página de versões para a versão atual."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Sillage",
        "content": [
          "**Baixe o instalador de desktop para o seu sistema na página de versões do projeto, ou instale o servidor com o script, Docker ou Kubernetes.** O README lista um instalador para Windows x64, uma imagem de disco do macOS para Apple Silicon e pacotes .deb e AppImage para Linux (x64 e arm64)."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://usesillage.dev/)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://usesillage.dev/docs.html)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://usesillage.dev/security.html)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/MarlBurroW/sillage)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "O instalador do servidor é um script de shell baixado com curl; leia-o antes de executar. Os requisitos de hardware de um modelo local dependem do modelo usado. Não foi encontrada uma política de privacidade separada além da página de segurança."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Sillage"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Sillage": "v0.63.1"
          },
          {
            "Atributo": "Última atualização",
            "Sillage": "22 de dezembro de 2026 (versão v0.63.1)"
          },
          {
            "Atributo": "Licença",
            "Sillage": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Sillage": "Windows (x64), macOS (Apple Silicon), Linux"
          },
          {
            "Atributo": "Preço",
            "Sillage": "Gratuito; contas ou chaves de API dos agentes à parte"
          },
          {
            "Atributo": "Desenvolvedor",
            "Sillage": "Projeto de código aberto independente (GitHub: MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Sillage faz",
        "content": [
          "**O Sillage é um espaço de trabalho para agentes de programação que executa a ferramenta oficial de linha de comando de cada fabricante e as reúne em uma só interface.** O site cita Claude Code, Codex, OpenCode, Grok Build, Antigravity e GitHub Copilot CLI, e diz que o Sillage é independente e não é afiliado aos provedores dos agentes.",
          "Funciona como app de desktop que escuta apenas na interface de loopback, ou como servidor em uma máquina sempre ligada; segundo o README, o acesso remoto exige uma VPN ou um proxy reverso HTTPS protegido."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Sillage é híbrido: onde o modelo roda depende do agente escolhido.**"
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Ollama, LM Studio, vLLM via endpoints do OpenCode"
          },
          {
            "Item": "Outros endpoints personalizados",
            "Segundo o projeto": "Servidores compatíveis com OpenAI ou Anthropic"
          },
          {
            "Item": "Agentes controlados",
            "Segundo o projeto": "Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI"
          },
          {
            "Item": "Custos",
            "Segundo o projeto": "Sem assinatura do Sillage; você traz contas, assinaturas ou chaves de API"
          },
          {
            "Item": "Instalação do servidor",
            "Segundo o projeto": "Script (Linux com systemd, macOS Apple Silicon), Docker, Kubernetes; Windows via WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a página de segurança, o Sillage guarda projetos, conversas e configurações em um banco SQLite local e não envia nada sobre você ou seu código ao autor.** Ela lista os serviços que ele contata, como o GitHub para verificar atualizações e listas de preços públicas para o painel de custos. Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "Cada agente mantém suas próprias transcrições; segundo a página de segurança, apagar uma conversa no Sillage não mexe nesses arquivos.",
          "A página de segurança diz que segredos como tokens MCP e credenciais do Git são criptografados com AES-256-GCM, com a chave na pasta de dados, o que protege um banco copiado, não um disco legível.",
          "O README aconselha não expor a porta diretamente à internet e diz que o acesso remoto exige uma VPN ou um proxy reverso HTTPS protegido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage x alternativas",
        "content": [
          "Estes agentes de programação também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Sillage",
            "Escolha quando": "Você usa vários agentes de programação e quer um espaço único",
            "Preço": "Gratuito; MIT"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha quando": "Você quer o próprio agente de terminal, com muitos provedores de modelos, inclusive locais",
            "Preço": "Núcleo gratuito; modelos hospedados pagos opcionais"
          },
          {
            "Ferramenta": "[Cline](/pt/power-local-llm/cline-review)",
            "Escolha quando": "Você quer um agente de programação autônomo dentro do VS Code",
            "Preço": "Gratuito; Apache 2.0"
          },
          {
            "Ferramenta": "[Goose](/pt/power-local-llm/goose-review)",
            "Escolha quando": "Você quer um agente focado em local para programar e automatizar",
            "Preço": "Gratuito; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Sillage é gratuito?",
            "a": "Sim. O Sillage tem licença MIT e não tem assinatura própria; você traz as contas, assinaturas ou chaves de API de que seus agentes precisam, pelo preço que os provedores cobram."
          },
          {
            "q": "O Sillage funciona offline?",
            "a": "As fontes não dizem. O app de desktop fica no seu computador, mas Claude Code, Codex e os demais agentes de fabricantes precisam dos serviços de seus provedores; só o OpenCode com um endpoint local pode dispensá-los."
          },
          {
            "q": "Quem faz o Sillage?",
            "a": "O repositório pertence ao usuário do GitHub MarlBurroW. As páginas lidas não citam empresa nem país, e o projeto diz ser independente dos provedores de agentes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Sillage serve a desenvolvedores que já usam vários agentes de programação e querem um espaço único, de desktop ou auto-hospedado, que segundo a página de segurança não tem telemetria, e aceitam que a maioria desses agentes fale com os serviços dos fabricantes.",
          "Se você precisa de uma configuração totalmente local, use o OpenCode com um endpoint local; confira antes os instaladores que o README diz não serem assinados e o aviso sobre acesso a arquivos, e lembre que o PromptQuorum não testou nada disso."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Sillage](https://usesillage.dev/) — descrição do produto, plataformas, preço",
          "[Página de segurança e privacidade](https://usesillage.dev/security.html) — o que fica local, o que é contatado, telemetria",
          "[Documento de integração do OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — endpoints personalizados para Ollama, LM Studio e vLLM",
          "[Repositório do GitHub e versões](https://github.com/MarlBurroW/sillage/releases) — licença, instalação, datas de publicação"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[OpenCode](/pt/power-local-llm/opencode-review) — o agente de programação de terminal que o Sillage pode controlar com modelos locais.",
          "[Cline](/pt/power-local-llm/cline-review) — agente de programação autônomo para VS Code.",
          "[Goose](/pt/power-local-llm/goose-review) — agente focado em local para programar e automatizar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Sillage: النماذج المحلية عبر OpenCode فقط",
    "seoTitle": "Sillage: النماذج المحلية عبر OpenCode فقط، وما يجب فحصه",
    "intro": "[Sillage](https://usesillage.dev/) مساحة عمل مجانية بترخيص MIT تشغّل وكلاء البرمجة مثل Claude Code وCodex وOpenCode جنبًا إلى جنب، كتطبيق سطح مكتب أو كخادم تستضيفه بنفسك. لا تعمل النماذج المحلية إلا عبر وكيل OpenCode؛ أما الوكلاء الآخرون فيرسلون الأوامر إلى مزوّديهم عبر حساباتك أو مفاتيح API. تعتمد هذه المراجعة على الموقع والمستودع والتوثيق التي قُرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "Sillage مساحة عمل مجانية بترخيص MIT لـ Claude Code وCodex وOpenCode. النماذج المحلية عبر OpenCode فقط. راجعنا التثبيت والخصوصية والقيود.",
    "twitterDescription": "Sillage: مساحة عمل MIT مجانية لوكلاء البرمجة. النماذج المحلية عبر OpenCode فقط. قرأنا المصادر ولم نختبر.",
    "audience": "المطوّرون الذين يشغّلون عدة وكلاء برمجة ويريدون معرفة تكلفة Sillage ووجهة الأوامر ومتى يمكن استخدام نموذج محلي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage مساحة عمل مجانية بترخيص MIT تشغّل وكلاء البرمجة مثل Claude Code وCodex وOpenCode جنبًا إلى جنب.** **لا تعمل النماذج المحلية إلا عبر وكيل OpenCode؛ أما الوكلاء الآخرون فيرسلون الأوامر إلى مزوّديهم.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Sillage استخدام نموذج محلي؟",
        "answer": "نعم، لكن عبر وكيل OpenCode فقط: يذكر توثيقه أنه يمكن إضافة Ollama وLM Studio وvLLM كنقاط وصول مخصّصة. يعمل الوكلاء الآخرون عبر خدمات جهاتهم، ويقول الموقع إن استضافة Sillage بنفسك لا تجعل تلك النماذج محلية.",
        "bullets": [
          "رخصة MIT؛ مجاني دون اشتراك في Sillage.",
          "آخر إصدار قُرئ: v0.63.1 نُشر في 22 ديسمبر 2026.",
          "سطح المكتب لويندوز (x64) وmacOS (Apple Silicon) ولينكس؛ والخادم للينكس وmacOS."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Sillage",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Sillage",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Sillage",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
        "label": "الحكم",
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
            "text": "Sillage مساحة عمل تشغّل عدة أدوات وكلاء برمجة بسطر الأوامر جنبًا إلى جنب وتمنحها واجهة مشتركة."
          },
          {
            "type": "plain-terms",
            "text": "يدير أداة سطر الأوامر الخاصة بكل جهة، فتحتفظ بحساباتك أو مفاتيح API ولا يضيف Sillage اشتراكًا خاصًا به."
          }
        ],
        "items": [
          "الوكلاء: Claude Code وCodex وOpenCode وGrok Build وAntigravity وGitHub Copilot CLI.",
          "النماذج المحلية: عبر OpenCode فقط، مع Ollama أو LM Studio أو vLLM كنقاط وصول مخصّصة.",
          "القياس عن بُعد: تذكر صفحة الأمان أن Sillage بلا تحليلات أو تتبع للاستخدام أو تقارير أعطال.",
          "وفق README لا يزال تطبيق سطح المكتب غير موقّع على ويندوز وغير موثّق (notarized) على macOS."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Sillage",
        "content": "**تحقّق من طريقة ربط النماذج المحلية وكيفية وصول الوكلاء إلى ملفاتك والتحذيرات المتوقعة عند التثبيت.**",
        "items": [
          "النماذج المحلية: يذكر [مستند تكامل OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) كلًّا من Ollama وLM Studio وvLLM كنقاط وصول مخصّصة، وتقول [الصفحة الرئيسية](https://usesillage.dev/) إن OpenCode يستطيع استخدام النماذج المحلية عندما يدعمها مزوّدوه.",
          "الوكلاء الآخرون: وفق [صفحة الأمان](https://usesillage.dev/security.html) يرسل كل وكيل الأوامر والشفرة مباشرة إلى مزوّده عبر حسابك أو مفتاح API.",
          "الوصول إلى الملفات: وفق [README](https://github.com/MarlBurroW/sillage) يعمل الوكلاء والطرفيات بحساب نظام المضيف ويمكنها الوصول إلى ملفاته، ولا تعزل حسابات Sillage المستخدمين على مستوى نظام التشغيل.",
          "المثبّت: وفق README تطبيق سطح المكتب غير موقّع بعد على ويندوز وغير موثّق على macOS، وتحتاج نسخة ويندوز إلى Git for Windows.",
          "وتيرة الإصدارات: يسرد GitHub الإصدارات v0.62.0 وv0.63.0 وv0.63.1 في 20 و21 و22 ديسمبر 2026، لذا تتغير النسخ بسرعة."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. راجع صفحة الإصدارات للنسخة الحالية."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Sillage",
        "content": [
          "**نزّل مثبّت سطح المكتب لنظامك من صفحة إصدارات المشروع، أو ثبّت الخادم بالسكربت أو Docker أو Kubernetes.** يذكر README مثبّت ويندوز x64 وصورة قرص macOS لمعالجات Apple Silicon وحزم .deb وAppImage للينكس (x64 وarm64)."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://usesillage.dev/)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://usesillage.dev/docs.html)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://usesillage.dev/security.html)"
          },
          {
            "العنصر": "الشفرة المصدرية",
            "الرابط": "[الشفرة المصدرية](https://github.com/MarlBurroW/sillage)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "مثبّت الخادم سكربت صدفة يُجلب بـ curl؛ اقرأه قبل تشغيله. تعتمد متطلبات العتاد لنموذج محلي على النموذج الذي تشغّله. لم نجد سياسة خصوصية منفصلة غير صفحة الأمان."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Sillage"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Sillage": "v0.63.1"
          },
          {
            "الخاصية": "آخر تحديث",
            "Sillage": "22 ديسمبر 2026 (الإصدار v0.63.1)"
          },
          {
            "الخاصية": "الرخصة",
            "Sillage": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "Sillage": "ويندوز (x64) وmacOS (Apple Silicon) ولينكس"
          },
          {
            "الخاصية": "السعر",
            "Sillage": "مجاني؛ حسابات الوكلاء أو مفاتيح API منفصلة"
          },
          {
            "الخاصية": "المطوّر",
            "Sillage": "مشروع مفتوح المصدر مستقل (GitHub: MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Sillage",
        "content": [
          "**Sillage مساحة عمل لوكلاء البرمجة تشغّل أداة سطر الأوامر الرسمية لكل جهة وتجمعها في واجهة واحدة.** يذكر الموقع Claude Code وCodex وOpenCode وGrok Build وAntigravity وGitHub Copilot CLI، ويوضح أن Sillage مستقل وغير تابع لمزوّدي الوكلاء.",
          "يعمل كتطبيق سطح مكتب يستمع على واجهة الحلقة المحلية فقط، أو كخادم على جهاز يبقى قيد التشغيل؛ ووفق README يتطلب الوصول عن بُعد شبكة VPN أو وكيلًا عكسيًا محميًا بـ HTTPS."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Sillage هجين: مكان تشغيل النموذج يعتمد على الوكيل الذي تختاره.**"
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "النماذج المحلية",
            "ما يقوله المشروع": "Ollama وLM Studio وvLLM عبر نقاط وصول OpenCode"
          },
          {
            "العنصر": "نقاط وصول مخصّصة أخرى",
            "ما يقوله المشروع": "خوادم متوافقة مع OpenAI أو Anthropic"
          },
          {
            "العنصر": "الوكلاء المُدارون",
            "ما يقوله المشروع": "Claude Code وCodex وOpenCode وGrok Build وAntigravity وGitHub Copilot CLI"
          },
          {
            "العنصر": "التكاليف",
            "ما يقوله المشروع": "لا اشتراك في Sillage؛ تُحضر حساباتك أو اشتراكاتك أو مفاتيح API"
          },
          {
            "العنصر": "تثبيت الخادم",
            "ما يقوله المشروع": "سكربت (لينكس مع systemd وmacOS Apple Silicon) وDocker وKubernetes؛ ويندوز عبر WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تذكر صفحة الأمان أن Sillage يحفظ المشاريع والمحادثات والإعدادات في قاعدة بيانات SQLite محلية ولا يرسل أي شيء عنك أو عن شفرتك إلى مؤلفه.** وتسرد الخدمات التي يتصل بها فعلًا، مثل GitHub لفحص التحديثات وقوائم أسعار عامة للوحة التكاليف. لم نفحص حركة الشبكة."
        ],
        "items": [
          "يحتفظ كل وكيل بسجلاته الخاصة؛ وتذكر صفحة الأمان أن حذف محادثة في Sillage لا يمس تلك الملفات.",
          "تذكر صفحة الأمان أن الأسرار مثل رموز MCP وبيانات اعتماد Git مشفّرة بـ AES-256-GCM والمفتاح في مجلد البيانات، فهي تحمي قاعدة بيانات منسوخة لا قرصًا يمكن قراءته.",
          "ينصح README بعدم كشف المنفذ مباشرة على الإنترنت ويذكر أن الوصول عن بُعد يتطلب VPN أو وكيلًا عكسيًا محميًا بـ HTTPS."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage مقارنةً بالبدائل",
        "content": [
          "وكلاء البرمجة التاليون موجودون أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Sillage",
            "اختره عندما": "تشغّل عدة وكلاء برمجة وتريد مساحة عمل واحدة لها",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اختره عندما": "تريد وكيل الطرفية نفسه مع مزوّدين كثيرين بينهم محليون",
            "السعر": "النواة مجانية؛ نماذج مستضافة مدفوعة اختيارية"
          },
          {
            "الأداة": "[Cline](/ar/power-local-llm/cline-review)",
            "اختره عندما": "تريد وكيل برمجة مستقلًا داخل VS Code",
            "السعر": "مجاني؛ Apache 2.0"
          },
          {
            "الأداة": "[Goose](/ar/power-local-llm/goose-review)",
            "اختره عندما": "تريد وكيلًا يركّز على المحلي للبرمجة والأتمتة",
            "السعر": "مجاني؛ Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Sillage مجاني؟",
            "a": "نعم. Sillage بترخيص MIT وليس له اشتراك خاص؛ تُحضر الحسابات أو الاشتراكات أو مفاتيح API التي يحتاجها وكلاؤك وتدفع ما يطلبه مزوّدوها."
          },
          {
            "q": "هل يعمل Sillage دون اتصال؟",
            "a": "لا تذكر المصادر ذلك. يبقى تطبيق سطح المكتب على جهازك، لكن Claude Code وCodex وبقية وكلاء الجهات يحتاجون خدمات مزوّديهم؛ ولا يعمل بدونها إلا OpenCode مع نقطة وصول محلية."
          },
          {
            "q": "من يطوّر Sillage؟",
            "a": "المستودع يعود لمستخدم GitHub باسم MarlBurroW. لا تذكر الصفحات المقروءة شركة ولا دولة، ويقول المشروع إنه مستقل عن مزوّدي الوكلاء."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Sillage المطوّرين الذين يستخدمون بالفعل عدة وكلاء برمجة ويريدون مساحة عمل واحدة، سطح مكتب أو مستضافة ذاتيًا، بلا قياس عن بُعد وفق صفحة الأمان، ويقبلون أن معظم الوكلاء يتصلون بخدمات جهاتهم.",
          "إذا احتجت إعدادًا محليًا بالكامل فاستخدم OpenCode مع نقطة وصول محلية؛ وراجع أولًا المثبّتات التي يذكر README أنها غير موقّعة وتحذير الوصول إلى الملفات، وتذكّر أن PromptQuorum لم يختبر شيئًا من ذلك."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Sillage](https://usesillage.dev/) — وصف المنتج والمنصات والسعر",
          "[صفحة الأمان والخصوصية](https://usesillage.dev/security.html) — ما يبقى محليًا وما يُتصل به والقياس عن بُعد",
          "[مستند تكامل OpenCode](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — نقاط وصول مخصّصة لـ Ollama وLM Studio وvLLM",
          "[مستودع GitHub والإصدارات](https://github.com/MarlBurroW/sillage/releases) — الرخصة والتثبيت وتواريخ الإصدار"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[OpenCode](/ar/power-local-llm/opencode-review) — وكيل البرمجة في الطرفية الذي يستطيع Sillage تشغيله مع نماذج محلية.",
          "[Cline](/ar/power-local-llm/cline-review) — وكيل برمجة مستقل لـ VS Code.",
          "[Goose](/ar/power-local-llm/goose-review) — وكيل يركّز على المحلي للبرمجة والأتمتة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Sillage 评测：本地模型只能通过 OpenCode",
    "seoTitle": "Sillage：本地模型仅限 OpenCode 使用",
    "intro": "[Sillage](https://usesillage.dev/) 是一个免费的 MIT 许可工作区，可并排运行 Claude Code、Codex 和 OpenCode 等编程智能体，既可作为桌面应用，也可作为自托管服务器。本地模型只能通过 OpenCode 智能体使用；其他智能体会通过你的账号或 API 密钥把提示词发送给各自的服务商。本评测基于官网、代码仓库和文档（2026年12月25日查阅）；PromptQuorum 没有安装或测试 Sillage。",
    "metaDescription": "Sillage 是免费的 MIT 工作区，可并排运行 Claude Code、Codex 和 OpenCode。本地模型仅限 OpenCode。已按文档核对安装、隐私和限制。",
    "twitterDescription": "Sillage：面向编程智能体的免费 MIT 工作区。本地模型仅限 OpenCode。已阅读来源，未做测试。",
    "audience": "同时使用多个编程智能体、想了解 Sillage 的费用、提示词发往何处以及何时可用本地模型的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage 是一个免费的 MIT 许可工作区，可并排运行 Claude Code、Codex 和 OpenCode 等编程智能体。** **本地模型只能通过 OpenCode 智能体使用；其他智能体会把提示词发送给各自的服务商。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Sillage 能使用本地模型吗？",
        "answer": "可以，但仅限 OpenCode 智能体：其文档称可将 Ollama、LM Studio 和 vLLM 添加为自定义端点。其他智能体通过各自厂商的服务运行，官网说明自托管 Sillage 并不会让这些模型变成本地模型。",
        "bullets": [
          "MIT 许可；免费，没有 Sillage 订阅。",
          "查阅到的最新版本：v0.63.1，发布于 2026年12月22日。",
          "桌面版支持 Windows（x64）、macOS（Apple Silicon）和 Linux；服务器版支持 Linux 和 macOS。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Sillage 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Sillage",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Sillage 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "label": "延伸阅读",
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
            "text": "Sillage 是一个并排运行多个编程智能体命令行工具并提供统一界面的工作区。"
          },
          {
            "type": "plain-terms",
            "text": "它驱动各厂商自己的命令行工具，因此你继续使用自己的账号或 API 密钥，Sillage 本身不收订阅费。"
          }
        ],
        "items": [
          "智能体：Claude Code、Codex、OpenCode、Grok Build、Antigravity 和 GitHub Copilot CLI。",
          "本地模型：仅限 OpenCode，可把 Ollama、LM Studio 或 vLLM 设为自定义端点。",
          "遥测：安全页面称 Sillage 没有分析、使用追踪或崩溃报告。",
          "据 README，桌面应用在 Windows 上尚未签名，在 macOS 上尚未公证。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Sillage 之前",
        "content": "**请先确认本地模型如何接入、智能体如何访问你的文件，以及安装时会出现哪些警告。**",
        "items": [
          "本地模型：[OpenCode 集成文档](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md)列出 Ollama、LM Studio 和 vLLM 作为自定义端点；[首页](https://usesillage.dev/)称在其提供方支持时，OpenCode 可使用本地模型。",
          "其他智能体：据[安全页面](https://usesillage.dev/security.html)，各智能体通过你的账号或 API 密钥，把提示词和代码直接发送给各自的服务商。",
          "文件访问：据 [README](https://github.com/MarlBurroW/sillage)，智能体和终端以主机的系统账号运行并可访问其文件，Sillage 账号不会在操作系统层面隔离用户。",
          "安装程序：据 README，桌面应用在 Windows 上尚未签名、在 macOS 上尚未公证，Windows 版需要 Git for Windows。",
          "发布节奏：GitHub 上 v0.62.0、v0.63.0 和 v0.63.1 分别发布于 2026年12月20日、21日和22日，版本更新很快。"
        ],
        "note": "2026年12月25日查阅。当前版本请查看发布页面。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Sillage",
        "content": [
          "**从项目发布页面下载适合你系统的桌面安装包，或用脚本、Docker 或 Kubernetes 安装服务器版。** README 列出了 Windows x64 安装程序、面向 Apple Silicon 的 macOS 磁盘映像，以及 Linux（x64 和 arm64）的 .deb 与 AppImage 包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://usesillage.dev/)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://usesillage.dev/docs.html)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://usesillage.dev/security.html)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/MarlBurroW/sillage)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "服务器安装程序是通过 curl 获取的 shell 脚本，运行前请先阅读。本地模型的硬件需求取决于所运行的模型。除安全页面外，没有找到单独的隐私政策。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Sillage"
        ],
        "rows": [
          {
            "属性": "版本",
            "Sillage": "v0.63.1"
          },
          {
            "属性": "最后更新",
            "Sillage": "2026年12月22日（版本 v0.63.1）"
          },
          {
            "属性": "许可证",
            "Sillage": "MIT"
          },
          {
            "属性": "平台",
            "Sillage": "Windows（x64）、macOS（Apple Silicon）、Linux"
          },
          {
            "属性": "价格",
            "Sillage": "免费；智能体的账号或 API 密钥另计"
          },
          {
            "属性": "开发者",
            "Sillage": "独立开源项目（GitHub：MarlBurroW）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Sillage 能做什么",
        "content": [
          "**Sillage 是面向编程智能体的工作区，运行各厂商官方的命令行工具并把它们放进同一个界面。** 官网列出 Claude Code、Codex、OpenCode、Grok Build、Antigravity 和 GitHub Copilot CLI，并说明 Sillage 是独立项目，与这些智能体的提供方无关联。",
          "它可作为只监听本机回环接口的桌面应用运行，也可作为常开机器上的服务器运行；据 README，远程访问需要 VPN 或受保护的 HTTPS 反向代理。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Sillage 是混合式：模型在哪里运行取决于你选择的智能体。**"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "项目说明": "通过 OpenCode 自定义端点使用 Ollama、LM Studio、vLLM"
          },
          {
            "项目": "其他自定义端点",
            "项目说明": "OpenAI 或 Anthropic 兼容服务器"
          },
          {
            "项目": "可驱动的智能体",
            "项目说明": "Claude Code、Codex、OpenCode、Grok Build、Antigravity、GitHub Copilot CLI"
          },
          {
            "项目": "费用",
            "项目说明": "没有 Sillage 订阅；账号、订阅或 API 密钥由你自备"
          },
          {
            "项目": "服务器安装",
            "项目说明": "脚本（带 systemd 的 Linux、macOS Apple Silicon）、Docker、Kubernetes；Windows 通过 WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据安全页面，Sillage 把项目、对话和设置保存在本地 SQLite 数据库中，不会向作者发送任何关于你或你代码的信息。** 页面列出了它会联系的服务，例如用于检查更新的 GitHub 和用于成本面板的公开价格表。我们没有检查网络流量。"
        ],
        "items": [
          "每个智能体保留自己的对话记录；据安全页面，在 Sillage 中删除对话不会改动这些文件。",
          "安全页面称 MCP 令牌和 Git 凭据等机密以 AES-256-GCM 加密，密钥位于数据文件夹中，因此能保护被复制的数据库，但无法保护可被读取的磁盘。",
          "README 建议不要把端口直接暴露到互联网，并说明远程访问需要 VPN 或受保护的 HTTPS 反向代理。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage 与替代工具",
        "content": [
          "以下编程智能体同样收录于目录。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Sillage",
            "适合场景": "同时使用多个编程智能体并想要统一工作区",
            "价格": "免费；MIT"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "想直接使用终端智能体本身，并支持包括本地在内的多种模型来源",
            "价格": "核心免费；付费托管模型可选"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "适合场景": "想要在 VS Code 内使用自主编程智能体",
            "价格": "免费；Apache 2.0"
          },
          {
            "工具": "[Goose](/zh/power-local-llm/goose-review)",
            "适合场景": "想要面向编程和自动化、以本地为先的智能体",
            "价格": "免费；Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Sillage 免费吗？",
            "a": "免费。Sillage 采用 MIT 许可且没有自己的订阅；你需自备智能体所需的账号、订阅或 API 密钥，费用按各服务商收取。"
          },
          {
            "q": "Sillage 能离线使用吗？",
            "a": "资料中没有说明。桌面应用留在你的电脑上，但 Claude Code、Codex 等厂商智能体需要各自服务商的服务；只有配合本地端点的 OpenCode 才能脱离这些服务。"
          },
          {
            "q": "Sillage 由谁开发？",
            "a": "代码仓库属于 GitHub 用户 MarlBurroW。已阅读的页面没有写明公司或国家，项目称自己独立于智能体提供方。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Sillage 适合已在使用多个编程智能体、想要一个据安全页面无遥测的桌面或自托管统一工作区，并接受多数智能体会连接厂商服务的开发者。",
          "如果需要完全本地的环境，请使用配合本地端点的 OpenCode；请先留意 README 所述未签名的安装程序和文件访问警告，并注意 PromptQuorum 没有测试其中任何内容。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Sillage 官网](https://usesillage.dev/) — 产品说明、平台、价格",
          "[安全与隐私页面](https://usesillage.dev/security.html) — 本地保留的内容、联系的服务、遥测",
          "[OpenCode 集成文档](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — Ollama、LM Studio 和 vLLM 的自定义端点",
          "[GitHub 仓库与发布](https://github.com/MarlBurroW/sillage/releases) — 许可证、安装、发布日期"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[OpenCode](/zh/power-local-llm/opencode-review) — Sillage 可配合本地模型驱动的终端编程智能体。",
          "[Cline](/zh/power-local-llm/cline-review) — 适用于 VS Code 的自主编程智能体。",
          "[Goose](/zh/power-local-llm/goose-review) — 面向编程与自动化、以本地为先的智能体。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Sillage 리뷰: 로컬 모델은 OpenCode로만 가능",
    "seoTitle": "Sillage: 로컬 모델은 OpenCode로만",
    "intro": "[Sillage](https://usesillage.dev/)는 Claude Code, Codex, OpenCode 같은 코딩 에이전트를 나란히 실행하는 MIT 라이선스의 무료 워크스페이스로, 데스크톱 앱 또는 직접 호스팅하는 서버로 쓸 수 있습니다. 로컬 모델은 OpenCode 에이전트를 통해서만 쓸 수 있고, 다른 에이전트는 사용자의 계정이나 API 키로 각자의 제공업체에 프롬프트를 보냅니다. 이 리뷰는 웹사이트, 저장소, 문서를 2026년 12월 25일에 확인한 내용에 근거하며 PromptQuorum은 Sillage를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Sillage는 Claude Code, Codex, OpenCode를 나란히 쓰는 무료 MIT 워크스페이스입니다. 로컬 모델은 OpenCode만 가능하며 설치와 개인정보, 한계를 확인했습니다.",
    "twitterDescription": "Sillage: 코딩 에이전트용 무료 MIT 워크스페이스. 로컬 모델은 OpenCode로만 가능합니다. 출처만 확인했고 테스트하지 않았습니다.",
    "audience": "여러 코딩 에이전트를 쓰며 Sillage의 비용, 프롬프트 전송처, 로컬 모델이 가능한 조건을 알고 싶은 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sillage review",
    "targetKeywords": [
      "sillage review",
      "sillage coding agents workspace",
      "sillage opencode ollama",
      "run claude code and codex side by side",
      "coding agent workspace self-hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sillage는 Claude Code, Codex, OpenCode 같은 코딩 에이전트를 나란히 실행하는 MIT 라이선스의 무료 워크스페이스입니다.** **로컬 모델은 OpenCode 에이전트를 통해서만 쓸 수 있고, 다른 에이전트는 각자의 제공업체로 프롬프트를 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Sillage는 로컬 모델을 사용할 수 있습니까?",
        "answer": "네, 다만 OpenCode 에이전트를 통해서만 가능합니다. 문서에 따르면 Ollama, LM Studio, vLLM을 사용자 지정 엔드포인트로 추가할 수 있습니다. 다른 에이전트는 각 업체의 서비스를 거치며, 웹사이트는 Sillage를 직접 호스팅해도 그 모델이 로컬이 되지는 않는다고 밝힙니다.",
        "bullets": [
          "MIT 라이선스이며 무료이고 Sillage 구독은 없습니다.",
          "확인한 최신 릴리스: v0.63.1 (2026년 12월 22일 게시).",
          "데스크톱은 Windows(x64), macOS(Apple Silicon), Linux, 서버는 Linux와 macOS를 지원합니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Sillage 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Sillage 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Sillage의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
        "label": "FAQ",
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
            "text": "Sillage는 여러 코딩 에이전트 명령줄 도구를 나란히 실행하고 공통 화면을 제공하는 워크스페이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "각 업체의 자체 명령줄 도구를 구동하므로 본인의 계정이나 API 키를 그대로 쓰며 Sillage 자체 구독은 없습니다."
          }
        ],
        "items": [
          "에이전트: Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI.",
          "로컬 모델: OpenCode만 가능하며 Ollama, LM Studio, vLLM을 사용자 지정 엔드포인트로 씁니다.",
          "텔레메트리: 보안 페이지에 따르면 Sillage에는 분석, 사용 추적, 충돌 보고가 없습니다.",
          "README에 따르면 데스크톱 앱은 Windows에서 아직 서명되지 않았고 macOS에서 공증되지 않았습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Sillage 설치 전에",
        "content": "**로컬 모델 연결 방식, 에이전트의 파일 접근 범위, 설치 시 예상되는 경고를 먼저 확인하십시오.**",
        "items": [
          "로컬 모델: [OpenCode 연동 문서](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md)는 Ollama, LM Studio, vLLM을 사용자 지정 엔드포인트로 들고, [홈페이지](https://usesillage.dev/)는 제공 업체가 지원하면 OpenCode가 로컬 모델을 쓸 수 있다고 합니다.",
          "다른 에이전트: [보안 페이지](https://usesillage.dev/security.html)에 따르면 각 에이전트는 사용자의 계정이나 API 키로 프롬프트와 코드를 해당 제공업체에 직접 보냅니다.",
          "파일 접근: [README](https://github.com/MarlBurroW/sillage)에 따르면 에이전트와 터미널은 호스트의 시스템 계정으로 실행되어 해당 파일에 접근할 수 있으며, Sillage 계정은 운영체제 수준에서 사용자를 분리하지 않습니다.",
          "설치 파일: README에 따르면 데스크톱 앱은 Windows에서 아직 서명되지 않았고 macOS에서 공증되지 않았으며, Windows 버전에는 Git for Windows가 필요합니다.",
          "릴리스 속도: GitHub에는 v0.62.0, v0.63.0, v0.63.1이 2026년 12월 20일, 21일, 22일에 올라와 있어 버전이 빠르게 바뀝니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 현재 버전은 릴리스 페이지에서 확인하십시오."
      },
      "getIt": {
        "id": "get-it",
        "title": "Sillage 받기",
        "content": [
          "**프로젝트 릴리스 페이지에서 사용 중인 시스템에 맞는 데스크톱 설치 파일을 받거나, 스크립트·Docker·Kubernetes로 서버를 설치합니다.** README에는 Windows x64 설치 파일, Apple Silicon용 macOS 디스크 이미지, Linux(x64, arm64)용 .deb와 AppImage가 나와 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://usesillage.dev/)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://github.com/MarlBurroW/sillage/releases)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://usesillage.dev/docs.html)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://usesillage.dev/security.html)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/MarlBurroW/sillage)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/MarlBurroW/sillage)"
          }
        ],
        "note": "서버 설치 프로그램은 curl로 받는 셸 스크립트이므로 실행 전에 내용을 읽어 보십시오. 로컬 모델에 필요한 하드웨어는 실행하는 모델에 따라 다릅니다. 보안 페이지 외에 별도의 개인정보 처리방침은 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Sillage"
        ],
        "rows": [
          {
            "속성": "버전",
            "Sillage": "v0.63.1"
          },
          {
            "속성": "마지막 업데이트",
            "Sillage": "2026년 12월 22일 (릴리스 v0.63.1)"
          },
          {
            "속성": "라이선스",
            "Sillage": "MIT"
          },
          {
            "속성": "플랫폼",
            "Sillage": "Windows(x64), macOS(Apple Silicon), Linux"
          },
          {
            "속성": "가격",
            "Sillage": "무료. 에이전트 계정이나 API 키는 별도"
          },
          {
            "속성": "개발사",
            "Sillage": "독립 오픈소스 프로젝트(GitHub: MarlBurroW)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Sillage의 기능",
        "content": [
          "**Sillage는 각 업체의 공식 명령줄 도구를 실행해 하나의 화면으로 묶어 주는 코딩 에이전트용 워크스페이스입니다.** 웹사이트는 Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI를 들며 Sillage가 독립 프로젝트이고 에이전트 제공업체와 무관하다고 밝힙니다.",
          "루프백 인터페이스에서만 수신하는 데스크톱 앱으로, 또는 상시 켜 둔 머신의 서버로 실행됩니다. README에 따르면 원격 접속에는 VPN 또는 보호된 HTTPS 리버스 프록시가 필요합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Sillage는 하이브리드입니다. 모델이 어디서 실행되는지는 선택한 에이전트에 따라 다릅니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "OpenCode 사용자 지정 엔드포인트로 Ollama, LM Studio, vLLM"
          },
          {
            "항목": "기타 사용자 지정 엔드포인트",
            "프로젝트 설명": "OpenAI 또는 Anthropic 호환 서버"
          },
          {
            "항목": "구동하는 에이전트",
            "프로젝트 설명": "Claude Code, Codex, OpenCode, Grok Build, Antigravity, GitHub Copilot CLI"
          },
          {
            "항목": "비용",
            "프로젝트 설명": "Sillage 구독은 없으며 계정·구독·API 키는 직접 준비"
          },
          {
            "항목": "서버 설치",
            "프로젝트 설명": "스크립트(systemd가 있는 Linux, macOS Apple Silicon), Docker, Kubernetes, Windows는 WSL2"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**보안 페이지에 따르면 Sillage는 프로젝트, 대화, 설정을 로컬 SQLite 데이터베이스에 저장하며 사용자나 코드에 관한 어떤 정보도 작성자에게 보내지 않습니다.** 업데이트 확인용 GitHub, 비용 대시보드용 공개 가격표 등 접속하는 서비스도 나열되어 있습니다. 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "각 에이전트는 자체 대화 기록을 보관하며, 보안 페이지에 따르면 Sillage에서 대화를 삭제해도 해당 파일은 그대로 남습니다.",
          "보안 페이지에 따르면 MCP 토큰과 Git 자격 증명 같은 비밀 정보는 AES-256-GCM으로 암호화되며 키는 데이터 폴더에 있어, 복사된 데이터베이스는 보호하지만 읽을 수 있는 디스크는 보호하지 못합니다.",
          "README는 포트를 인터넷에 직접 노출하지 말 것을 권하며 원격 접속에는 VPN 또는 보호된 HTTPS 리버스 프록시가 필요하다고 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sillage와 대안 비교",
        "content": [
          "다음 코딩 에이전트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Sillage",
            "이럴 때 선택": "여러 코딩 에이전트를 한 워크스페이스에서 쓰고 싶을 때",
            "가격": "무료; MIT"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "여러 모델 제공업체(로컬 포함)와 함께 터미널 에이전트 자체를 쓰고 싶을 때",
            "가격": "핵심은 무료; 유료 호스팅 모델은 선택"
          },
          {
            "도구": "[Cline](/ko/power-local-llm/cline-review)",
            "이럴 때 선택": "VS Code 안에서 자율형 코딩 에이전트를 쓰고 싶을 때",
            "가격": "무료; Apache 2.0"
          },
          {
            "도구": "[Goose](/ko/power-local-llm/goose-review)",
            "이럴 때 선택": "코딩과 자동화를 위한 로컬 우선 에이전트가 필요할 때",
            "가격": "무료; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Sillage는 무료입니까?",
            "a": "네. Sillage는 MIT 라이선스이며 자체 구독이 없습니다. 에이전트에 필요한 계정, 구독, API 키는 직접 준비하며 비용은 각 제공업체가 정한 대로입니다."
          },
          {
            "q": "Sillage는 오프라인으로 동작합니까?",
            "a": "자료에는 나와 있지 않습니다. 데스크톱 앱은 내 컴퓨터에 머물지만 Claude Code, Codex 등 업체 에이전트는 각 제공업체의 서비스가 필요하며, 로컬 엔드포인트를 쓰는 OpenCode만 그것 없이 동작할 수 있습니다."
          },
          {
            "q": "Sillage는 누가 만듭니까?",
            "a": "저장소는 GitHub 사용자 MarlBurroW의 것입니다. 확인한 페이지에는 회사나 국가가 나와 있지 않으며 프로젝트는 에이전트 제공업체와 독립적이라고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Sillage는 이미 여러 코딩 에이전트를 쓰고 있으며 보안 페이지에 따르면 텔레메트리 없는 하나의 데스크톱 또는 자체 호스팅 워크스페이스를 원하고, 대부분의 에이전트가 업체 서비스와 통신한다는 점을 받아들이는 개발자에게 맞습니다.",
          "완전한 로컬 환경이 필요하면 로컬 엔드포인트를 쓰는 OpenCode를 사용하고, 먼저 README에서 서명되지 않았다고 밝힌 설치 파일과 파일 접근 경고를 확인하십시오. PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Sillage 웹사이트](https://usesillage.dev/) — 제품 설명, 플랫폼, 가격",
          "[보안 및 개인정보 페이지](https://usesillage.dev/security.html) — 로컬에 남는 것, 접속 대상, 텔레메트리",
          "[OpenCode 연동 문서](https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md) — Ollama, LM Studio, vLLM용 사용자 지정 엔드포인트",
          "[GitHub 저장소와 릴리스](https://github.com/MarlBurroW/sillage/releases) — 라이선스, 설치, 게시일"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenCode](/ko/power-local-llm/opencode-review) — Sillage가 로컬 모델로 구동할 수 있는 터미널 코딩 에이전트.",
          "[Cline](/ko/power-local-llm/cline-review) — VS Code용 자율형 코딩 에이전트.",
          "[Goose](/ko/power-local-llm/goose-review) — 코딩과 자동화를 위한 로컬 우선 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
