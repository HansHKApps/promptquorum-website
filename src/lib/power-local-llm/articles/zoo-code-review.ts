// Zoo Code Review: open-source VS Code / JetBrains coding agent continuing Roo Code (Zoo Technologies Inc.)
// Slug: zoo-code-review
// Facts read 2026-12-25: zoocode.dev (home, pricing, privacy, terms), docs.zoocode.dev (installing, local models, Ollama, LM Studio, auto-approve), github.com/Zoo-Code-Org/Zoo-Code (README, PRIVACY.md at v3.104.1 and main, issue 3184, PR 3185, releases). Not hands-on tested. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://www.zoocode.dev/",
    "nugget": {
      "angle": "optional Destructive Command Guard",
      "fact": "When the optional Destructive Command Guard is enabled, commands it allows run automatically and blocked commands require approval, according to the v3.104.1 settings text.",
      "sourceUrl": "https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/webview-ui/src/i18n/locales/en/settings.json",
      "readDate": "2027-01-01"
    },
    "title": "Zoo Code Review: Roo Code Successor With a Command Guard",
    "seoTitle": "Zoo Code Review: Roo Code Successor With a Command Guard",
    "intro": "[Zoo Code](https://www.zoocode.dev/) is an Apache-2.0 coding agent extension for VS Code and JetBrains that continues the Roo Code project, according to its maintainers. It can use local models through Ollama or LM Studio, or cloud providers. Check the telemetry setting before you start, because the latest release read here sends usage data unless you decline.",
    "metaDescription": "Zoo Code review: free Apache-2.0 agent continuing Roo Code, with an optional command guard, Ollama and LM Studio support, setup steps and privacy notes.",
    "twitterDescription": "Zoo Code review: the Roo Code successor with an optional command guard and local models. Setup, limits and telemetry.",
    "audience": "VS Code and JetBrains users, including former Roo Code users, who need the data, local-model and cost facts first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code review",
      "zoo code ollama",
      "roo code alternative",
      "zoo code telemetry",
      "zoo code vs code extension"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Zoo Code, which its maintainers say continues Roo Code, offers an optional Destructive Command Guard: commands it allows run automatically, and blocked ones wait for your approval.** It is a free, open-source coding agent for VS Code and JetBrains with local or cloud models. Telemetry is on in v3.104.1 unless you decline; see Before You Install.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Zoo Code use a local model?",
        "answer": "Yes, and it adds an optional command guard: according to its documentation, Zoo Code supports Ollama and LM Studio, works offline with them once the model is downloaded, and can run allowed commands automatically while blocked ones wait for approval.",
        "bullets": [
          "Apache-2.0; VS Code Marketplace, Open VSX, JetBrains Marketplace and .vsix files.",
          "Latest release read: v3.104.1, published on 21 December 2026.",
          "The extension is free with your own key; team plans and a model gateway are paid."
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
        "label": "Before You Install Zoo Code",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Zoo Code",
        "anchor": "get-it"
      },
      {
        "label": "Set Up Zoo Code With a Local Model",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Zoo Code Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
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
            "text": "Zoo Code is an open-source agent extension for code editors that reads and changes your project with a model you choose."
          },
          {
            "type": "plain-terms",
            "text": "You install it in your editor, connect a model and describe the task. It shows changes for approval unless you switch on auto-approve."
          }
        ],
        "items": [
          "Free and Apache-2.0 licensed; operated by Zoo Technologies Inc. in Canada.",
          "Local models with Ollama or LM Studio, or cloud providers with your own key.",
          "Optional Destructive Command Guard: allowed commands run, blocked ones wait for approval.",
          "Before you start, set telemetry and auto-approve the way you want them."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Zoo Code. This review rests on the project’s website, repository and documentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Zoo Code",
        "content": "**Set your telemetry and auto-approve choices on first start.**",
        "items": [
          "Telemetry: the [privacy file of v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) says telemetry is on by default, sent through PostHog with a hashed machine ID, without code or prompts. Choose Disabled in the first notice or in settings.",
          "Change after release: a [pull request](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) merged on 24 December 2026 makes telemetry opt-in; no newer release than v3.104.1 was listed on 25 December 2026.",
          "Auto-approve: the [docs](https://docs.zoocode.dev/features/auto-approving-actions) warn that it can lead to data loss or damage, and that command access is especially risky.",
          "Local setup: the [Ollama page](https://docs.zoocode.dev/providers/ollama) explains that you should set the model’s context window yourself.",
          "Coming from Roo Code: version 3.104.0 removed the command-line interface and the custom tools experiment, according to the README."
        ],
        "note": "Read on 25 December 2026. Release status can change; check the releases page."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Zoo Code",
        "content": [
          "**Search for Zoo Code in your editor’s extension view and click Install.** The documentation lists the VS Code Marketplace, Open VSX for editors such as VSCodium, and a .vsix file from GitHub Releases; the website also links a [JetBrains plugin](https://plugins.jetbrains.com/plugin/32979)."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://www.zoocode.dev)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.zoocode.dev)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "The documentation requires VS Code 1.84.0 or later. Hardware needs depend on the local model you run."
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Zoo Code With a Local Model",
        "content": [
          "**The steps follow the project’s installation, Ollama and auto-approve docs.**"
        ],
        "numberedItems": [
          {
            "title": "Install the extension",
            "whyItMatters": "Search for Zoo Code in VS Code 1.84.0 or later, or use Open VSX, JetBrains or a .vsix file."
          },
          {
            "title": "Pick the provider",
            "whyItMatters": "Open the settings gear, choose ollama or LM Studio as API Provider and enter your model. Ollama’s default address is http://localhost:11434."
          },
          {
            "title": "Set the context window",
            "whyItMatters": "For Ollama, save a model with a fitting num_ctx; the docs use 32768 as the example."
          },
          {
            "title": "Decide approvals and telemetry",
            "whyItMatters": "Choose which actions may run without asking, and switch telemetry off if you do not want it."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "content": [
          "**The extension itself lists no hardware requirement; the local model decides it.**"
        ],
        "items": [
          "The Ollama page says local models need a powerful computer.",
          "Lowering num_ctx helps against out-of-memory errors on limited hardware, according to the same page."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Zoo Code"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Zoo Code": "v3.104.1"
          },
          {
            "Attribute": "Last updated",
            "Zoo Code": "21 December 2026 (release v3.104.1)"
          },
          {
            "Attribute": "Licence",
            "Zoo Code": "Apache-2.0"
          },
          {
            "Attribute": "Platforms",
            "Zoo Code": "VS Code and JetBrains on macOS, Windows, Linux"
          },
          {
            "Attribute": "Price",
            "Zoo Code": "Free extension; paid gateway credits and team plans"
          },
          {
            "Attribute": "Maker",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Zoo Code Does",
        "content": [
          "**Zoo Code is an AI agent inside your editor that writes, refactors and debugs code.** The README lists Code, Architect, Ask, Debug and custom modes, MCP servers, codebase search and orchestration of subtasks.",
          "The maintainers say they continue the project after the Roo team stopped active work on Roo Code; a migration guide is in the documentation."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Zoo Code is hybrid: you pick where the model runs.** With your own provider key, requests go straight to that provider, according to the privacy policy."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the project says": "Ollama, LM Studio"
          },
          {
            "Item": "Cloud models",
            "What the project says": "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock and others"
          },
          {
            "Item": "Zoo Gateway",
            "What the project says": "Paid credits for models through the maker’s service"
          },
          {
            "Item": "Cloud Agent",
            "What the project says": "Separate browser product that stores chats and files"
          },
          {
            "Item": "Team plan",
            "What the project says": "$25 per seat per month, listed on the pricing page"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "content": [
          "**The README names these everyday tasks.**"
        ],
        "items": [
          "Generate code from a natural-language description or a spec.",
          "Refactor and debug existing code, or write and update documentation.",
          "Ask questions about your codebase, using Code, Architect, Ask, Debug or custom modes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**These come from the documentation.**"
        ],
        "items": [
          "Out of memory on the first Ollama request: Ollama may load a larger context than expected on a cold start. Preload the model with `ollama run` or pin num_ctx.",
          "LM Studio not answering: its local server must be running; for the developer-log error, adjust the context length.",
          "Allowing `*` as a command prefix: the settings text says to use it with caution."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**With local models and telemetry disabled, the documentation says your code stays on your computer.**"
        ],
        "items": [
          "The [website privacy policy](https://www.zoocode.dev/legal/privacy) covers the gateway, the browser Cloud Agent and remote control, which store more data than the plain extension.",
          "Remote control, if you turn it on, stores the task conversation and file contents for 7 days, according to that policy.",
          "Marketplace browsing sends the search query and extension version to Zoo’s servers, according to the privacy file.",
          "Local models can be weaker than large cloud models and may lack some features, as the documentation says."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code vs. Alternatives",
        "content": [
          "These editor and terminal agents are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Zoo Code",
            "Pick it when": "You used Roo Code or want custom modes in the editor",
            "Price": "Free extension; paid add-ons"
          },
          {
            "Tool": "[Cline](/power-local-llm/cline-review)",
            "Pick it when": "You want an autonomous coding agent for VS Code",
            "Price": "Free; Apache 2.0"
          },
          {
            "Tool": "[Kilo Code](/power-local-llm/kilo-code-review)",
            "Pick it when": "You want one agent for VS Code, JetBrains and terminal",
            "Price": "Free for individuals; paid plans"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You prefer a terminal-first agent",
            "Price": "Free core; paid hosted models"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Zoo Code free?",
            "a": "The extension is open source and free with your own provider key. Gateway credits and team plans are paid."
          },
          {
            "q": "Is Zoo Code the same as Roo Code?",
            "a": "No. It is a separate project that its maintainers describe as continuing Roo Code’s development."
          },
          {
            "q": "Does Zoo Code work offline?",
            "a": "With Ollama or LM Studio and a downloaded model, the documentation says it can."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Zoo Code suits editor users who want an open-source agent with custom modes and the choice of local models.",
          "Before relying on it for private code, turn telemetry off, keep approvals on and check whether a newer release has made telemetry opt-in."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Zoo Code website](https://www.zoocode.dev/) — product description and JetBrains link.",
          "[GitHub repository](https://github.com/Zoo-Code-Org/Zoo-Code) — README, licence and releases.",
          "[Privacy file of v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — telemetry default.",
          "[Pull request 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — opt-in change.",
          "[Website privacy policy](https://www.zoocode.dev/legal/privacy) — gateway, cloud and operator.",
          "[Pricing page](https://www.zoocode.dev/pricing) — plans.",
          "[Installation docs](https://docs.zoocode.dev/getting-started/installing) — install paths and editor version.",
          "[Auto-approve docs](https://docs.zoocode.dev/features/auto-approving-actions) — warnings."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Cline review](/power-local-llm/cline-review) — autonomous agent for VS Code.",
          "[Kilo Code review](/power-local-llm/kilo-code-review) — agent for editors and terminal.",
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
    "theme": "Overview & Reference",
    "title": "Zoo Code Review: Roo-Code-Nachfolger mit Befehlsschutz",
    "seoTitle": "Zoo Code Review: Roo-Code-Nachfolger mit Befehlsschutz",
    "intro": "[Zoo Code](https://www.zoocode.dev/) ist eine Coding-Agent-Erweiterung für VS Code und JetBrains unter Apache-2.0, die laut ihren Betreuern das Projekt Roo Code weiterführt. Sie nutzt lokale Modelle über Ollama oder LM Studio oder Cloud-Anbieter. Prüfen Sie vor dem Start die Telemetrie-Einstellung: Die hier gelesene aktuelle Version sendet Nutzungsdaten, solange Sie nicht ablehnen.",
    "metaDescription": "Zoo Code Review: freier Apache-2.0-Agent, der Roo Code fortführt, mit optionalem Befehlsschutz, Ollama und LM Studio, Einrichtung und Datenschutz.",
    "twitterDescription": "Zoo Code Review: der Roo-Code-Nachfolger mit optionalem Befehlsschutz und lokalen Modellen. Einrichtung, Grenzen, Telemetrie.",
    "audience": "Nutzer von VS Code und JetBrains, auch frühere Roo-Code-Nutzer, die zuerst Datenfluss, lokale Modelle und Kosten kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code review",
      "zoo code ollama",
      "roo code alternative",
      "zoo code telemetrie",
      "zoo code erweiterung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Zoo Code führt laut den Betreuern Roo Code fort und bietet optional den Destructive Command Guard: Befehle, die er zulässt, laufen automatisch, blockierte warten auf Ihre Freigabe.** Der kostenlose Open-Source-Agent für VS Code und JetBrains nutzt lokale oder Cloud-Modelle. In v3.104.1 ist die Telemetrie aktiv, solange Sie nicht ablehnen; siehe „Vor der Installation“.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Zoo Code ein lokales Modell nutzen?",
        "answer": "Ja, und dazu kommt ein optionaler Befehlsschutz: Laut Dokumentation unterstützt Zoo Code Ollama und LM Studio, arbeitet nach dem Modell-Download auch offline und kann erlaubte Befehle automatisch ausführen, während blockierte auf Freigabe warten.",
        "bullets": [
          "Apache-2.0; VS Code Marketplace, Open VSX, JetBrains Marketplace und .vsix-Dateien.",
          "Zuletzt gelesene Version: v3.104.1 vom 21. Dezember 2026.",
          "Die Erweiterung ist mit eigenem Schlüssel kostenlos; Teamtarife und ein Modell-Gateway kosten Geld."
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
        "label": "Bevor Sie Zoo Code installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Zoo Code bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Zoo Code mit lokalem Modell einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Zoo Code macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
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
            "text": "Zoo Code ist eine Open-Source-Agenten-Erweiterung für Code-Editoren, die Ihr Projekt mit einem Modell Ihrer Wahl liest und ändert."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie im Editor, verbinden ein Modell und beschreiben die Aufgabe. Änderungen werden zur Freigabe gezeigt, solange Sie keine automatische Freigabe einschalten."
          }
        ],
        "items": [
          "Kostenlos unter Apache-2.0; betrieben von Zoo Technologies Inc. in Kanada.",
          "Lokale Modelle mit Ollama oder LM Studio oder Cloud-Anbieter mit eigenem Schlüssel.",
          "Optionaler Destructive Command Guard: erlaubte Befehle laufen, blockierte warten auf Freigabe.",
          "Legen Sie vor dem Start Telemetrie und automatische Freigabe nach Ihren Wünschen fest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Zoo Code nicht selbst getestet. Diese Rezension stützt sich auf Website, Repository und Dokumentation des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Zoo Code installieren",
        "content": "**Legen Sie beim ersten Start Telemetrie und automatische Freigabe fest.**",
        "items": [
          "Telemetrie: Laut [Datenschutzdatei von v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) ist sie standardmäßig an, läuft über PostHog mit gehashter Geräte-ID und enthält weder Code noch Eingaben. Wählen Sie im ersten Hinweis oder in den Einstellungen Deaktiviert.",
          "Änderung nach der Version: Ein am 24. Dezember 2026 gemergter [Pull Request](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) macht Telemetrie zustimmungspflichtig; am 25. Dezember 2026 war keine neuere Version als v3.104.1 gelistet.",
          "Automatische Freigabe: Die [Doku](https://docs.zoocode.dev/features/auto-approving-actions) warnt vor Datenverlust und Schäden, besonders beim Befehlszugriff.",
          "Lokal einrichten: Die [Ollama-Seite](https://docs.zoocode.dev/providers/ollama) erklärt, dass Sie das Kontextfenster des Modells selbst setzen sollten.",
          "Umsteiger von Roo Code: Laut README hat Version 3.104.0 die Kommandozeile und die experimentellen Custom Tools entfernt."
        ],
        "note": "Gelesen am 25. Dezember 2026. Der Versionsstand kann sich ändern; prüfen Sie die Release-Seite."
      },
      "getIt": {
        "id": "get-it",
        "title": "Zoo Code bekommen",
        "content": [
          "**Suchen Sie in der Erweiterungsansicht Ihres Editors nach Zoo Code und klicken Sie auf Installieren.** Die Doku nennt den VS Code Marketplace, Open VSX für Editoren wie VSCodium und eine .vsix-Datei aus den GitHub-Releases; die Website verlinkt außerdem ein [JetBrains-Plugin](https://plugins.jetbrains.com/plugin/32979)."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://www.zoocode.dev)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.zoocode.dev)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "Die Dokumentation verlangt VS Code 1.84.0 oder neuer. Die Hardware hängt vom lokalen Modell ab."
      },
      "setup": {
        "id": "setup",
        "title": "Zoo Code mit lokalem Modell einrichten",
        "content": [
          "**Die Schritte folgen den Dokumentationsseiten zu Installation, Ollama und automatischer Freigabe.**"
        ],
        "numberedItems": [
          {
            "title": "Erweiterung installieren",
            "whyItMatters": "Zoo Code in VS Code ab 1.84.0 suchen oder Open VSX, JetBrains oder eine .vsix-Datei nutzen."
          },
          {
            "title": "Anbieter wählen",
            "whyItMatters": "Im Zahnrad-Menü ollama oder LM Studio als API Provider wählen und das Modell eintragen. Ollama läuft standardmäßig unter http://localhost:11434."
          },
          {
            "title": "Kontextfenster festlegen",
            "whyItMatters": "Bei Ollama ein Modell mit passendem num_ctx speichern; die Dokumentation nennt 32768 als Beispiel."
          },
          {
            "title": "Freigaben und Telemetrie entscheiden",
            "whyItMatters": "Festlegen, welche Aktionen ohne Rückfrage laufen dürfen, und die Telemetrie abschalten, wenn Sie sie nicht wollen."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Für die Erweiterung selbst sind keine Hardware-Anforderungen genannt; entscheidend ist das lokale Modell.**"
        ],
        "items": [
          "Laut Ollama-Seite brauchen lokale Modelle einen leistungsstarken Rechner.",
          "Ein kleineres num_ctx hilft laut derselben Seite gegen Speicherfehler auf schwächerer Hardware."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Zoo Code"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Zoo Code": "v3.104.1"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Zoo Code": "21. Dezember 2026 (Version v3.104.1)"
          },
          {
            "Merkmal": "Lizenz",
            "Zoo Code": "Apache-2.0"
          },
          {
            "Merkmal": "Plattformen",
            "Zoo Code": "VS Code und JetBrains unter macOS, Windows, Linux"
          },
          {
            "Merkmal": "Preis",
            "Zoo Code": "Erweiterung kostenlos; Gateway-Guthaben und Teamtarife kostenpflichtig"
          },
          {
            "Merkmal": "Entwickler",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Zoo Code macht",
        "content": [
          "**Zoo Code ist ein KI-Agent im Editor, der Code schreibt, umbaut und debuggt.** Das README nennt die Modi Code, Architect, Ask, Debug und eigene Modi, MCP-Server, Codebase-Suche und die Steuerung von Teilaufgaben.",
          "Die Betreuer sagen, sie führen das Projekt weiter, nachdem das Roo-Team die aktive Arbeit an Roo Code eingestellt hat; die Doku enthält eine Migrationsanleitung."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Zoo Code ist hybrid: Sie wählen, wo das Modell läuft.** Mit eigenem Anbieterschlüssel gehen Anfragen laut Datenschutzerklärung direkt an diesen Anbieter."
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Lokale Modelle",
            "Laut Projekt": "Ollama, LM Studio"
          },
          {
            "Angebot": "Cloud-Modelle",
            "Laut Projekt": "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock und weitere"
          },
          {
            "Angebot": "Zoo Gateway",
            "Laut Projekt": "Kostenpflichtiges Guthaben für Modelle über den Dienst des Anbieters"
          },
          {
            "Angebot": "Cloud Agent",
            "Laut Projekt": "Separates Browserprodukt, das Chats und Dateien speichert"
          },
          {
            "Angebot": "Teamtarif",
            "Laut Projekt": "25 US-Dollar pro Platz und Monat laut Preisseite. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Das README nennt diese Alltagsaufgaben.**"
        ],
        "items": [
          "Code aus einer Beschreibung oder Spezifikation in normaler Sprache erzeugen.",
          "Bestehenden Code überarbeiten und debuggen oder Dokumentation schreiben.",
          "Fragen zur Codebasis stellen, in den Modi Code, Architect, Ask, Debug oder eigenen Modi."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Diese Punkte stammen aus der Dokumentation.**"
        ],
        "items": [
          "Speicherfehler beim ersten Ollama-Aufruf: Beim Kaltstart lädt Ollama eventuell einen größeren Kontext. Das Modell mit `ollama run` vorladen oder num_ctx fest setzen.",
          "LM Studio antwortet nicht: Der lokale Server muss laufen; bei der Meldung zu den Entwickler-Logs die Kontextlänge anpassen.",
          "`*` als Befehlspräfix erlauben: Der Einstellungstext rät zur Vorsicht."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Mit lokalen Modellen und abgeschalteter Telemetrie bleibt Ihr Code laut Dokumentation auf Ihrem Rechner.**"
        ],
        "items": [
          "Die [Datenschutzerklärung der Website](https://www.zoocode.dev/legal/privacy) behandelt Gateway, Cloud Agent und Fernsteuerung, die mehr Daten speichern als die reine Erweiterung.",
          "Die Fernsteuerung speichert, wenn Sie sie einschalten, Gesprächsverlauf und Dateiinhalte laut dieser Erklärung 7 Tage.",
          "Beim Stöbern im Marketplace gehen laut Datenschutzdatei Suchanfrage und Erweiterungsversion an Zoo-Server.",
          "Lokale Modelle können schwächer sein als große Cloud-Modelle und manche Funktionen nicht bieten, so die Doku."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code im Vergleich mit Alternativen",
        "content": [
          "Diese Editor- und Terminal-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Zoo Code",
            "Wählen, wenn": "Sie haben Roo Code genutzt oder wollen eigene Modi im Editor",
            "Preis": "Erweiterung kostenlos; Zusatzangebote kostenpflichtig"
          },
          {
            "Werkzeug": "[Cline](/de/power-local-llm/cline-review)",
            "Wählen, wenn": "Sie wollen einen autonomen Coding-Agenten für VS Code",
            "Preis": "Kostenlos; Apache 2.0"
          },
          {
            "Werkzeug": "[Kilo Code](/de/power-local-llm/kilo-code-review)",
            "Wählen, wenn": "Sie wollen einen Agenten für VS Code, JetBrains und Terminal",
            "Preis": "Für Einzelne kostenlos; Bezahltarife"
          },
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Wählen, wenn": "Sie bevorzugen einen Terminal-Agenten",
            "Preis": "Kern kostenlos; bezahlte gehostete Modelle"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Zoo Code kostenlos?",
            "a": "Die Erweiterung ist Open Source und mit eigenem Anbieterschlüssel kostenlos. Gateway-Guthaben und Teamtarife sind kostenpflichtig."
          },
          {
            "q": "Ist Zoo Code dasselbe wie Roo Code?",
            "a": "Nein. Es ist ein eigenes Projekt, das laut seinen Betreuern die Entwicklung von Roo Code fortsetzt."
          },
          {
            "q": "Funktioniert Zoo Code offline?",
            "a": "Mit Ollama oder LM Studio und geladenem Modell laut Dokumentation ja."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Zoo Code passt zu Editor-Nutzern, die einen Open-Source-Agenten mit eigenen Modi und lokalen Modellen wollen.",
          "Für vertraulichen Code: Telemetrie abschalten, Freigaben eingeschaltet lassen und prüfen, ob eine neuere Version Telemetrie zustimmungspflichtig macht."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Zoo-Code-Website](https://www.zoocode.dev/) — Produktbeschreibung und JetBrains-Link.",
          "[GitHub-Repository](https://github.com/Zoo-Code-Org/Zoo-Code) — README, Lizenz und Releases.",
          "[Datenschutzdatei v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — Telemetrie-Voreinstellung.",
          "[Pull Request 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — Umstellung auf Zustimmung.",
          "[Datenschutzerklärung der Website](https://www.zoocode.dev/legal/privacy) — Gateway, Cloud und Betreiber.",
          "[Preisseite](https://www.zoocode.dev/pricing) — Tarife.",
          "[Installationsdoku](https://docs.zoocode.dev/getting-started/installing) — Wege und Editor-Version.",
          "[Doku zur automatischen Freigabe](https://docs.zoocode.dev/features/auto-approving-actions) — Warnungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Cline im Überblick](/de/power-local-llm/cline-review) — autonomer Agent für VS Code.",
          "[Kilo Code im Überblick](/de/power-local-llm/kilo-code-review) — Agent für Editor und Terminal.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "theme": "Overview & Reference",
    "title": "Zoo Code Review : le successeur de Roo Code avec garde-fou",
    "seoTitle": "Zoo Code Review : successeur de Roo Code avec garde-fou",
    "intro": "[Zoo Code](https://www.zoocode.dev/) est une extension d’agent de code pour VS Code et JetBrains, sous licence Apache-2.0, qui poursuit selon ses mainteneurs le projet Roo Code. Elle utilise des modèles locaux via Ollama ou LM Studio, ou des fournisseurs cloud. Vérifiez la télémétrie avant de commencer : la dernière version lue envoie des données d’usage tant que vous ne refusez pas.",
    "metaDescription": "Zoo Code Review : agent gratuit Apache-2.0 qui poursuit Roo Code, garde-fou optionnel, Ollama et LM Studio, installation et confidentialité.",
    "twitterDescription": "Zoo Code Review : le successeur de Roo Code, avec garde-fou optionnel et modèles locaux. Installation, limites, télémétrie.",
    "audience": "Les utilisateurs de VS Code et JetBrains, anciens de Roo Code compris, qui veulent d’abord les faits sur les données, les modèles locaux et le coût.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code avis",
      "zoo code ollama",
      "alternative roo code",
      "zoo code télémétrie",
      "extension zoo code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Zoo Code, qui poursuit Roo Code selon ses mainteneurs, propose un garde-fou optionnel, Destructive Command Guard : les commandes qu’il autorise s’exécutent seules, les commandes bloquées attendent votre accord.** C’est un agent de code gratuit et open source pour VS Code et JetBrains, avec modèles locaux ou cloud. En v3.104.1, la télémétrie reste activée tant que vous ne la refusez pas ; voir « Avant d’installer ».",
    "quickAnswerTop": {
      "fr": {
        "question": "Zoo Code peut-il utiliser un modèle local ?",
        "answer": "Oui, avec en plus une protection des commandes en option : selon sa documentation, Zoo Code prend en charge Ollama et LM Studio, fonctionne hors ligne une fois le modèle téléchargé et peut exécuter les commandes autorisées tandis que les commandes bloquées attendent votre accord.",
        "bullets": [
          "Apache-2.0 ; VS Code Marketplace, Open VSX, JetBrains Marketplace et fichiers .vsix.",
          "Dernière version lue : v3.104.1, publiée le 21 décembre 2026.",
          "L’extension est gratuite avec votre clé ; les offres d’équipe et la passerelle de modèles sont payantes."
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
        "label": "Avant d’installer Zoo Code",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Zoo Code",
        "anchor": "get-it"
      },
      {
        "label": "Configurer Zoo Code avec un modèle local",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Zoo Code",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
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
            "text": "Zoo Code est une extension d’agent open source pour éditeurs de code qui lit et modifie votre projet avec le modèle choisi."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez dans l’éditeur, reliez un modèle et décrivez la tâche. Les changements sont soumis à approbation tant que l’auto-approbation est désactivée."
          }
        ],
        "items": [
          "Gratuit sous Apache-2.0 ; exploité par Zoo Technologies Inc. au Canada.",
          "Modèles locaux avec Ollama ou LM Studio, ou cloud avec votre clé.",
          "Destructive Command Guard en option : les commandes autorisées s’exécutent, les bloquées attendent votre accord.",
          "Avant de commencer, réglez la télémétrie et l’approbation automatique à votre convenance."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Zoo Code en conditions réelles. Cet avis s’appuie sur le site, le dépôt et la documentation du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Zoo Code",
        "content": "**Réglez la télémétrie et l’auto-approbation dès le premier lancement.**",
        "items": [
          "Télémétrie : selon le [fichier de confidentialité de la v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md), elle est activée par défaut, passe par PostHog avec un identifiant haché de machine, sans code ni demandes. Choisissez Désactivé dans le premier message ou dans les réglages.",
          "Changement après la version : une [pull request](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) fusionnée le 24 décembre 2026 rend la télémétrie soumise au consentement ; au 25 décembre 2026, aucune version plus récente que la v3.104.1 n’était listée.",
          "Auto-approbation : la [documentation](https://docs.zoocode.dev/features/auto-approving-actions) prévient d’un risque de perte de données, surtout avec l’accès aux commandes.",
          "Modèles locaux : la [page Ollama](https://docs.zoocode.dev/providers/ollama) explique qu’il faut régler soi-même la fenêtre de contexte du modèle.",
          "Venant de Roo Code : selon le README, la version 3.104.0 a retiré l’interface en ligne de commande et les outils personnalisés expérimentaux."
        ],
        "note": "Consulté le 25 décembre 2026. Les versions évoluent ; vérifiez la page des versions."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Zoo Code",
        "content": [
          "**Cherchez Zoo Code dans la vue des extensions de votre éditeur et cliquez sur Installer.** La documentation cite le VS Code Marketplace, Open VSX pour des éditeurs comme VSCodium et un fichier .vsix des versions GitHub ; le site renvoie aussi vers un [greffon JetBrains](https://plugins.jetbrains.com/plugin/32979)."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://www.zoocode.dev)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.zoocode.dev)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "La documentation exige VS Code 1.84.0 ou plus récent. Le matériel dépend du modèle local."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer Zoo Code avec un modèle local",
        "content": [
          "**Ces étapes suivent la documentation sur l’installation, Ollama et l’approbation automatique.**"
        ],
        "numberedItems": [
          {
            "title": "Installer l’extension",
            "whyItMatters": "Cherchez Zoo Code dans VS Code 1.84.0 ou plus récent, ou utilisez Open VSX, JetBrains ou un fichier .vsix."
          },
          {
            "title": "Choisir le fournisseur",
            "whyItMatters": "Dans les réglages, choisissez ollama ou LM Studio comme API Provider et saisissez votre modèle. L’adresse Ollama par défaut est http://localhost:11434."
          },
          {
            "title": "Régler la fenêtre de contexte",
            "whyItMatters": "Avec Ollama, enregistrez un modèle avec un num_ctx adapté ; la documentation prend 32768 en exemple."
          },
          {
            "title": "Décider des approbations et de la télémétrie",
            "whyItMatters": "Choisissez les actions exécutées sans confirmation et désactivez la télémétrie si vous n’en voulez pas."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration matérielle",
        "content": [
          "**L’extension n’indique aucune exigence matérielle : c’est le modèle local qui décide.**"
        ],
        "items": [
          "Selon la page Ollama, les modèles locaux demandent un ordinateur puissant.",
          "Réduire num_ctx aide contre les erreurs de mémoire sur un matériel limité, d’après la même page."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Zoo Code"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Zoo Code": "v3.104.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Zoo Code": "21 décembre 2026 (version v3.104.1)"
          },
          {
            "Critère": "Licence",
            "Zoo Code": "Apache-2.0"
          },
          {
            "Critère": "Plateformes",
            "Zoo Code": "VS Code et JetBrains sous macOS, Windows, Linux"
          },
          {
            "Critère": "Prix",
            "Zoo Code": "Extension gratuite ; crédits et offres d’équipe payants"
          },
          {
            "Critère": "Éditeur",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Zoo Code",
        "content": [
          "**Zoo Code est un agent d’IA dans l’éditeur qui écrit, restructure et débogue du code.** Le README cite les modes Code, Architect, Ask, Debug et personnalisés, les serveurs MCP, la recherche dans le code et l’orchestration de sous-tâches.",
          "Les mainteneurs disent poursuivre le projet après l’arrêt du travail actif de l’équipe Roo sur Roo Code ; un guide de migration figure dans la documentation."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Zoo Code est hybride : vous choisissez où tourne le modèle.** Avec votre propre clé, les demandes vont directement au fournisseur, selon la politique de confidentialité."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama, LM Studio"
          },
          {
            "Élément": "Modèles cloud",
            "Selon le projet": "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock et d’autres"
          },
          {
            "Élément": "Zoo Gateway",
            "Selon le projet": "Crédits payants pour des modèles via le service de l’éditeur"
          },
          {
            "Élément": "Cloud Agent",
            "Selon le projet": "Produit distinct dans le navigateur qui conserve discussions et fichiers"
          },
          {
            "Élément": "Offre équipe",
            "Selon le projet": "25 $ par poste et par mois selon la page tarifs. Prix en dollars US ; les prix en France peuvent varier."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "content": [
          "**Le README cite ces tâches courantes.**"
        ],
        "items": [
          "Générer du code à partir d’une description ou d’une spécification en langage courant.",
          "Refactoriser et déboguer du code, ou rédiger de la documentation.",
          "Poser des questions sur la base de code, en mode Code, Architect, Ask, Debug ou personnalisé."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**Ces points viennent de la documentation.**"
        ],
        "items": [
          "Mémoire insuffisante au premier appel Ollama : au démarrage à froid, Ollama peut charger un contexte plus grand que prévu. Préchargez le modèle avec `ollama run` ou fixez num_ctx.",
          "LM Studio ne répond pas : son serveur local doit tourner ; pour l’erreur renvoyant aux journaux, ajustez la longueur de contexte.",
          "Autoriser `*` comme préfixe de commande : le texte des réglages invite à la prudence."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Avec des modèles locaux et la télémétrie désactivée, la documentation indique que votre code reste sur votre ordinateur.**"
        ],
        "items": [
          "La [politique de confidentialité du site](https://www.zoocode.dev/legal/privacy) couvre la passerelle, le Cloud Agent et la télécommande, qui conservent davantage que l’extension seule.",
          "La télécommande, si vous l’activez, conserve la conversation et le contenu des fichiers pendant 7 jours, selon cette politique.",
          "La consultation de la place de marché envoie la recherche et la version de l’extension aux serveurs de Zoo, selon le fichier de confidentialité.",
          "Les modèles locaux peuvent être moins performants que les grands modèles cloud et manquer de certaines fonctions, selon la documentation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code face aux alternatives",
        "content": [
          "Ces agents d’éditeur et de terminal figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Zoo Code",
            "À choisir si": "Vous utilisiez Roo Code ou voulez des modes personnalisés",
            "Prix": "Extension gratuite ; options payantes"
          },
          {
            "Outil": "[Cline](/fr/power-local-llm/cline-review)",
            "À choisir si": "Vous voulez un agent autonome pour VS Code",
            "Prix": "Gratuit ; Apache 2.0"
          },
          {
            "Outil": "[Kilo Code](/fr/power-local-llm/kilo-code-review)",
            "À choisir si": "Vous voulez un même agent pour VS Code, JetBrains et terminal",
            "Prix": "Gratuit pour les particuliers ; offres payantes"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous préférez un agent en terminal",
            "Prix": "Cœur gratuit ; modèles hébergés payants"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Zoo Code est-il gratuit ?",
            "a": "L’extension est open source et gratuite avec votre clé. Les crédits et offres d’équipe sont payants."
          },
          {
            "q": "Zoo Code est-il identique à Roo Code ?",
            "a": "Non. C’est un projet distinct qui, selon ses mainteneurs, poursuit le développement de Roo Code."
          },
          {
            "q": "Zoo Code fonctionne-t-il hors ligne ?",
            "a": "Avec Ollama ou LM Studio et un modèle téléchargé, la documentation dit que oui."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Zoo Code convient à qui veut un agent open source dans l’éditeur, avec modes personnalisés et modèles locaux.",
          "Pour du code confidentiel : désactivez la télémétrie, gardez les approbations et vérifiez qu’une version plus récente a bien rendu la télémétrie optionnelle."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Zoo Code](https://www.zoocode.dev/) — description et lien JetBrains.",
          "[Dépôt GitHub](https://github.com/Zoo-Code-Org/Zoo-Code) — README, licence et versions.",
          "[Fichier de confidentialité v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — réglage de télémétrie.",
          "[Pull request 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — passage au consentement.",
          "[Politique de confidentialité du site](https://www.zoocode.dev/legal/privacy) — passerelle, cloud, exploitant.",
          "[Page tarifs](https://www.zoocode.dev/pricing) — offres.",
          "[Documentation d’installation](https://docs.zoocode.dev/getting-started/installing) — méthodes et version requise.",
          "[Documentation de l’auto-approbation](https://docs.zoocode.dev/features/auto-approving-actions) — avertissements."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Fiche Cline](/fr/power-local-llm/cline-review) — agent autonome pour VS Code.",
          "[Fiche Kilo Code](/fr/power-local-llm/kilo-code-review) — agent pour éditeur et terminal.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Overview & Reference",
    "title": "Zoo Code Review: sucesor de Roo Code con guardia de comandos",
    "seoTitle": "Zoo Code Review: sucesor de Roo Code con guardia",
    "intro": "[Zoo Code](https://www.zoocode.dev/) es una extensión de agente de programación para VS Code y JetBrains con licencia Apache-2.0 que, según sus responsables, continúa el proyecto Roo Code. Usa modelos locales con Ollama o LM Studio, o proveedores en la nube. Revisa la telemetría antes de empezar: la última versión leída envía datos de uso mientras no lo rechaces.",
    "metaDescription": "Zoo Code Review: agente gratuito Apache-2.0 que continúa Roo Code, con guardia de comandos opcional, Ollama y LM Studio, instalación y privacidad.",
    "twitterDescription": "Zoo Code Review: el sucesor de Roo Code con guardia de comandos opcional y modelos locales. Instalación, límites y telemetría.",
    "audience": "Usuarios de VS Code y JetBrains, incluidos los de Roo Code, que necesitan antes los datos sobre privacidad, modelos locales y coste.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code análisis",
      "zoo code ollama",
      "alternativa a roo code",
      "zoo code telemetría",
      "extensión zoo code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Zoo Code, que según sus responsables continúa Roo Code, ofrece de forma opcional Destructive Command Guard: los comandos que permite se ejecutan solos y los bloqueados esperan tu aprobación.** Es un agente de programación gratuito y de código abierto para VS Code y JetBrains, con modelos locales o en la nube. En v3.104.1 la telemetría está activa mientras no la rechaces; consulta «Antes de instalar».",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Zoo Code usar un modelo local?",
        "answer": "Sí, y además ofrece una protección de comandos opcional: según su documentación, Zoo Code admite Ollama y LM Studio, funciona sin conexión con el modelo descargado y puede ejecutar los comandos permitidos mientras los bloqueados esperan aprobación.",
        "bullets": [
          "Apache-2.0; VS Code Marketplace, Open VSX, JetBrains Marketplace y archivos .vsix.",
          "Última versión leída: v3.104.1, publicada el 21 de diciembre de 2026.",
          "La extensión es gratis con tu clave; los planes de equipo y la pasarela de modelos son de pago."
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
        "label": "Antes de instalar Zoo Code",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Zoo Code",
        "anchor": "get-it"
      },
      {
        "label": "Configurar Zoo Code con un modelo local",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Zoo Code",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores frecuentes",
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
            "text": "Zoo Code es una extensión de agente de código abierto para editores que lee y cambia tu proyecto con el modelo que elijas."
          },
          {
            "type": "plain-terms",
            "text": "La instalas en el editor, conectas un modelo y describes la tarea. Los cambios se muestran para aprobar mientras no actives la aprobación automática."
          }
        ],
        "items": [
          "Gratis con licencia Apache-2.0; la opera Zoo Technologies Inc. en Canadá.",
          "Modelos locales con Ollama o LM Studio, o en la nube con tu clave.",
          "Destructive Command Guard opcional: los comandos permitidos se ejecutan y los bloqueados esperan aprobación.",
          "Antes de empezar, ajusta la telemetría y la aprobación automática a tu gusto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Zoo Code en la práctica. Esta reseña se basa en la web, el repositorio y la documentación del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Zoo Code",
        "content": "**Configura la telemetría y la aprobación automática en el primer arranque.**",
        "items": [
          "Telemetría: según el [archivo de privacidad de la v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md), viene activada, pasa por PostHog con un identificador de equipo cifrado con hash y no incluye código ni peticiones. Elige Desactivada en el primer aviso o en ajustes.",
          "Cambio tras la versión: una [pull request](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) fusionada el 24 de diciembre de 2026 hace la telemetría opcional con consentimiento; el 25 de diciembre de 2026 no había ninguna versión posterior a v3.104.1.",
          "Aprobación automática: la [documentación](https://docs.zoocode.dev/features/auto-approving-actions) advierte de pérdida de datos o daños, sobre todo con acceso a comandos.",
          "Modelos locales: la [página de Ollama](https://docs.zoocode.dev/providers/ollama) explica que debes fijar tú la ventana de contexto del modelo.",
          "Si vienes de Roo Code: según el README, la versión 3.104.0 eliminó la interfaz de línea de comandos y las herramientas personalizadas experimentales."
        ],
        "note": "Consultado el 25 de diciembre de 2026. El estado de las versiones puede cambiar; revisa la página de versiones."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Zoo Code",
        "content": [
          "**Busca Zoo Code en la vista de extensiones de tu editor y pulsa Instalar.** La documentación cita VS Code Marketplace, Open VSX para editores como VSCodium y un archivo .vsix de GitHub; la web enlaza además un [plugin para JetBrains](https://plugins.jetbrains.com/plugin/32979)."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://www.zoocode.dev)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.zoocode.dev)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "La documentación exige VS Code 1.84.0 o posterior. El hardware depende del modelo local."
      },
      "setup": {
        "id": "setup",
        "title": "Configurar Zoo Code con un modelo local",
        "content": [
          "**Los pasos siguen la documentación de instalación, Ollama y aprobación automática.**"
        ],
        "numberedItems": [
          {
            "title": "Instala la extensión",
            "whyItMatters": "Busca Zoo Code en VS Code 1.84.0 o posterior, o usa Open VSX, JetBrains o un archivo .vsix."
          },
          {
            "title": "Elige el proveedor",
            "whyItMatters": "En los ajustes, elige ollama o LM Studio como API Provider e indica el modelo. La dirección predeterminada de Ollama es http://localhost:11434."
          },
          {
            "title": "Ajusta la ventana de contexto",
            "whyItMatters": "Con Ollama, guarda un modelo con un num_ctx adecuado; la documentación usa 32768 como ejemplo."
          },
          {
            "title": "Decide aprobaciones y telemetría",
            "whyItMatters": "Elige qué acciones pueden ejecutarse sin preguntar y desactiva la telemetría si no la quieres."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**La extensión no indica requisitos de hardware propios; los marca el modelo local.**"
        ],
        "items": [
          "Según la página de Ollama, los modelos locales necesitan un equipo potente.",
          "Reducir num_ctx ayuda contra los errores de memoria en equipos limitados, según la misma página."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Zoo Code"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Zoo Code": "v3.104.1"
          },
          {
            "Atributo": "Última actualización",
            "Zoo Code": "21 de diciembre de 2026 (versión v3.104.1)"
          },
          {
            "Atributo": "Licencia",
            "Zoo Code": "Apache-2.0"
          },
          {
            "Atributo": "Plataformas",
            "Zoo Code": "VS Code y JetBrains en macOS, Windows, Linux"
          },
          {
            "Atributo": "Precio",
            "Zoo Code": "Extensión gratis; créditos y planes de equipo de pago"
          },
          {
            "Atributo": "Desarrollador",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Zoo Code",
        "content": [
          "**Zoo Code es un agente de IA dentro del editor que escribe, refactoriza y depura código.** El README cita los modos Code, Architect, Ask, Debug y personalizados, servidores MCP, búsqueda en el código y coordinación de subtareas.",
          "Los responsables dicen que continúan el proyecto tras el fin del trabajo activo del equipo Roo en Roo Code; la documentación incluye una guía de migración."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Zoo Code es híbrido: tú eliges dónde se ejecuta el modelo.** Con tu propia clave, las peticiones van directamente al proveedor, según la política de privacidad."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Ollama, LM Studio"
          },
          {
            "Elemento": "Modelos en la nube",
            "Según el proyecto": "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock y otros"
          },
          {
            "Elemento": "Zoo Gateway",
            "Según el proyecto": "Créditos de pago para modelos a través del servicio del fabricante"
          },
          {
            "Elemento": "Cloud Agent",
            "Según el proyecto": "Producto aparte en el navegador que guarda chats y archivos"
          },
          {
            "Elemento": "Plan de equipo",
            "Según el proyecto": "25 USD por puesto y mes según la página de precios. Los precios en tu país pueden variar según impuestos locales."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "content": [
          "**El README nombra estas tareas habituales.**"
        ],
        "items": [
          "Generar código a partir de una descripción o especificación en lenguaje natural.",
          "Refactorizar y depurar código, o escribir y actualizar documentación.",
          "Hacer preguntas sobre tu código con los modos Code, Architect, Ask, Debug o personalizados."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**Estos puntos proceden de la documentación.**"
        ],
        "items": [
          "Falta de memoria en la primera petición a Ollama: en el arranque en frío puede cargar un contexto mayor del esperado. Precarga el modelo con `ollama run` o fija num_ctx.",
          "LM Studio no responde: su servidor local debe estar en marcha; ante el error de los registros, ajusta la longitud de contexto.",
          "Permitir `*` como prefijo de comando: el texto de los ajustes pide precaución."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Con modelos locales y la telemetría desactivada, la documentación indica que tu código no sale de tu equipo.**"
        ],
        "items": [
          "La [política de privacidad de la web](https://www.zoocode.dev/legal/privacy) cubre la pasarela, el Cloud Agent y el control remoto, que guardan más datos que la extensión sola.",
          "El control remoto, si lo activas, guarda la conversación y el contenido de archivos durante 7 días, según esa política.",
          "Al explorar el marketplace se envían la búsqueda y la versión de la extensión a los servidores de Zoo, según el archivo de privacidad.",
          "Los modelos locales pueden rendir menos que los grandes modelos en la nube y carecer de funciones, como indica la documentación."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code frente a las alternativas",
        "content": [
          "Estos agentes de editor y terminal también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Zoo Code",
            "Elígela si": "Usabas Roo Code o quieres modos personalizados en el editor",
            "Precio": "Extensión gratis; extras de pago"
          },
          {
            "Herramienta": "[Cline](/es/power-local-llm/cline-review)",
            "Elígela si": "Quieres un agente autónomo para VS Code",
            "Precio": "Gratis; Apache 2.0"
          },
          {
            "Herramienta": "[Kilo Code](/es/power-local-llm/kilo-code-review)",
            "Elígela si": "Quieres un mismo agente para VS Code, JetBrains y terminal",
            "Precio": "Gratis para particulares; planes de pago"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela si": "Prefieres un agente de terminal",
            "Precio": "Núcleo gratis; modelos alojados de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Zoo Code?",
            "a": "La extensión es de código abierto y gratuita con tu clave. Los créditos y planes de equipo son de pago."
          },
          {
            "q": "¿Es Zoo Code lo mismo que Roo Code?",
            "a": "No. Es un proyecto distinto que, según sus responsables, continúa el desarrollo de Roo Code."
          },
          {
            "q": "¿Funciona Zoo Code sin conexión?",
            "a": "Con Ollama o LM Studio y un modelo descargado, según la documentación, sí."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Zoo Code encaja con quien quiera un agente de código abierto en el editor con modos propios y modelos locales.",
          "Con código privado: desactiva la telemetría, mantén las aprobaciones y comprueba si una versión posterior ya pide consentimiento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Zoo Code](https://www.zoocode.dev/) — descripción y enlace a JetBrains.",
          "[Repositorio en GitHub](https://github.com/Zoo-Code-Org/Zoo-Code) — README, licencia y versiones.",
          "[Archivo de privacidad v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — ajuste de telemetría.",
          "[Pull request 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — cambio a consentimiento.",
          "[Política de privacidad de la web](https://www.zoocode.dev/legal/privacy) — pasarela, nube y operador.",
          "[Página de precios](https://www.zoocode.dev/pricing) — planes.",
          "[Documentación de instalación](https://docs.zoocode.dev/getting-started/installing) — vías y versión requerida.",
          "[Documentación de aprobación automática](https://docs.zoocode.dev/features/auto-approving-actions) — advertencias."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Cline](/es/power-local-llm/cline-review) — agente autónomo para VS Code.",
          "[Análisis de Kilo Code](/es/power-local-llm/kilo-code-review) — agente para editor y terminal.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Zoo Code Review: sucessor do Roo Code com guarda de comandos",
    "seoTitle": "Zoo Code Review: sucessor do Roo Code com guarda",
    "intro": "O [Zoo Code](https://www.zoocode.dev/) é uma extensão de agente de programação para VS Code e JetBrains, com licença Apache-2.0, que segundo seus mantenedores continua o projeto Roo Code. Usa modelos locais via Ollama ou LM Studio, ou provedores em nuvem. Confira a telemetria antes de começar: a última versão lida envia dados de uso enquanto você não recusar.",
    "metaDescription": "Zoo Code Review: agente gratuito Apache-2.0 que continua o Roo Code, com guarda de comandos opcional, Ollama e LM Studio, instalação e privacidade.",
    "twitterDescription": "Zoo Code Review: o sucessor do Roo Code com guarda de comandos opcional e modelos locais. Instalação, limites e telemetria.",
    "audience": "Usuários de VS Code e JetBrains, inclusive do Roo Code, que precisam antes dos fatos sobre dados, modelos locais e custo.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code análise",
      "zoo code ollama",
      "alternativa ao roo code",
      "zoo code telemetria",
      "extensão zoo code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Zoo Code, que segundo seus mantenedores continua o Roo Code, oferece como opção o Destructive Command Guard: os comandos que ele permite rodam sozinhos e os bloqueados aguardam sua aprovação.** É um agente de programação gratuito e de código aberto para VS Code e JetBrains, com modelos locais ou em nuvem. Na v3.104.1 a telemetria fica ligada até você recusar; veja “Antes de instalar”.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Zoo Code usa modelo local?",
        "answer": "Sim, e ainda oferece uma proteção de comandos opcional: segundo a documentação, o Zoo Code suporta Ollama e LM Studio, funciona offline com o modelo baixado e pode executar os comandos permitidos enquanto os bloqueados aguardam aprovação.",
        "bullets": [
          "Apache-2.0; VS Code Marketplace, Open VSX, JetBrains Marketplace e arquivos .vsix.",
          "Última versão lida: v3.104.1, publicada em 21 de dezembro de 2026.",
          "A extensão é grátis com sua chave; os planos de equipe e o gateway de modelos são pagos."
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
        "label": "Antes de instalar o Zoo Code",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Zoo Code",
        "anchor": "get-it"
      },
      {
        "label": "Configurar o Zoo Code com um modelo local",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Zoo Code faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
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
            "text": "O Zoo Code é uma extensão de agente de código aberto para editores que lê e altera seu projeto com o modelo escolhido."
          },
          {
            "type": "plain-terms",
            "text": "Você instala no editor, conecta um modelo e descreve a tarefa. As mudanças aparecem para aprovação enquanto a aprovação automática estiver desligada."
          }
        ],
        "items": [
          "Grátis sob Apache-2.0; operado pela Zoo Technologies Inc., do Canadá.",
          "Modelos locais com Ollama ou LM Studio, ou em nuvem com sua chave.",
          "Destructive Command Guard opcional: comandos permitidos rodam e os bloqueados aguardam aprovação.",
          "Antes de começar, ajuste a telemetria e a aprovação automática como preferir."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Zoo Code na prática. Esta análise se baseia no site, no repositório e na documentação do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Zoo Code",
        "content": "**Defina telemetria e aprovação automática no primeiro uso.**",
        "items": [
          "Telemetria: segundo o [arquivo de privacidade da v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md), ela vem ligada, passa pelo PostHog com um ID de máquina em hash e não inclui código nem pedidos. Escolha Desativada no primeiro aviso ou nas configurações.",
          "Mudança após a versão: um [pull request](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) integrado em 24 de dezembro de 2026 torna a telemetria dependente de consentimento; em 25 de dezembro de 2026 não havia versão mais nova que a v3.104.1.",
          "Aprovação automática: a [documentação](https://docs.zoocode.dev/features/auto-approving-actions) alerta para perda de dados ou danos, sobretudo no acesso a comandos.",
          "Modelos locais: a [página do Ollama](https://docs.zoocode.dev/providers/ollama) explica que você deve definir a janela de contexto do modelo.",
          "Vindo do Roo Code: segundo o README, a versão 3.104.0 removeu a interface de linha de comando e as ferramentas personalizadas experimentais."
        ],
        "note": "Consultado em 25 de dezembro de 2026. O status das versões pode mudar; confira a página de releases."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Zoo Code",
        "content": [
          "**Procure Zoo Code na área de extensões do editor e clique em Instalar.** A documentação cita o VS Code Marketplace, o Open VSX para editores como o VSCodium e um arquivo .vsix do GitHub; o site também aponta um [plugin para JetBrains](https://plugins.jetbrains.com/plugin/32979)."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://www.zoocode.dev)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.zoocode.dev)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "A documentação exige VS Code 1.84.0 ou mais recente. O hardware depende do modelo local."
      },
      "setup": {
        "id": "setup",
        "title": "Configurar o Zoo Code com um modelo local",
        "content": [
          "**Os passos seguem a documentação de instalação, Ollama e aprovação automática.**"
        ],
        "numberedItems": [
          {
            "title": "Instale a extensão",
            "whyItMatters": "Procure Zoo Code no VS Code 1.84.0 ou superior, ou use Open VSX, JetBrains ou um arquivo .vsix."
          },
          {
            "title": "Escolha o provedor",
            "whyItMatters": "Nas configurações, escolha ollama ou LM Studio como API Provider e informe o modelo. O endereço padrão do Ollama é http://localhost:11434."
          },
          {
            "title": "Defina a janela de contexto",
            "whyItMatters": "No Ollama, salve um modelo com num_ctx adequado; a documentação usa 32768 como exemplo."
          },
          {
            "title": "Decida aprovações e telemetria",
            "whyItMatters": "Escolha o que pode rodar sem perguntar e desligue a telemetria se não quiser enviá-la."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**A extensão não informa requisitos próprios de hardware; quem define é o modelo local.**"
        ],
        "items": [
          "Segundo a página do Ollama, modelos locais exigem um computador potente.",
          "Reduzir num_ctx ajuda contra erros de memória em máquinas limitadas, segundo a mesma página."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Zoo Code"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Zoo Code": "v3.104.1"
          },
          {
            "Atributo": "Última atualização",
            "Zoo Code": "21 de dezembro de 2026 (versão v3.104.1)"
          },
          {
            "Atributo": "Licença",
            "Zoo Code": "Apache-2.0"
          },
          {
            "Atributo": "Plataformas",
            "Zoo Code": "VS Code e JetBrains em macOS, Windows, Linux"
          },
          {
            "Atributo": "Preço",
            "Zoo Code": "Extensão grátis; créditos e planos de equipe pagos"
          },
          {
            "Atributo": "Desenvolvedor",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Zoo Code faz",
        "content": [
          "**O Zoo Code é um agente de IA dentro do editor que escreve, refatora e depura código.** O README cita os modos Code, Architect, Ask, Debug e personalizados, servidores MCP, busca no código e orquestração de subtarefas.",
          "Os mantenedores dizem continuar o projeto depois que a equipe do Roo parou o trabalho ativo no Roo Code; há um guia de migração na documentação."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Zoo Code é híbrido: você escolhe onde o modelo roda.** Com sua própria chave, os pedidos vão direto ao provedor, segundo a política de privacidade."
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Ollama, LM Studio"
          },
          {
            "Item": "Modelos em nuvem",
            "Segundo o projeto": "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock e outros"
          },
          {
            "Item": "Zoo Gateway",
            "Segundo o projeto": "Créditos pagos para modelos pelo serviço do fabricante"
          },
          {
            "Item": "Cloud Agent",
            "Segundo o projeto": "Produto separado no navegador que guarda conversas e arquivos"
          },
          {
            "Item": "Plano de equipe",
            "Segundo o projeto": "US$ 25 por assento ao mês, segundo a página de preços. Os preços no Brasil podem variar bastante devido a impostos de importação."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "content": [
          "**O README cita estas tarefas do dia a dia.**"
        ],
        "items": [
          "Gerar código a partir de uma descrição ou especificação em linguagem natural.",
          "Refatorar e depurar código, ou escrever e atualizar documentação.",
          "Fazer perguntas sobre o código nos modos Code, Architect, Ask, Debug ou personalizados."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Estes pontos vêm da documentação.**"
        ],
        "items": [
          "Falta de memória no primeiro pedido ao Ollama: na partida a frio ele pode carregar um contexto maior que o esperado. Pré-carregue o modelo com `ollama run` ou fixe o num_ctx.",
          "LM Studio não responde: o servidor local precisa estar ativo; no erro sobre os logs, ajuste o tamanho do contexto.",
          "Permitir `*` como prefixo de comando: o texto das configurações pede cautela."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Com modelos locais e telemetria desligada, a documentação diz que seu código fica no seu computador.**"
        ],
        "items": [
          "A [política de privacidade do site](https://www.zoocode.dev/legal/privacy) cobre o gateway, o Cloud Agent e o controle remoto, que guardam mais dados que a extensão sozinha.",
          "O controle remoto, se ativado, guarda a conversa e o conteúdo dos arquivos por 7 dias, segundo essa política.",
          "Navegar no marketplace envia a busca e a versão da extensão aos servidores da Zoo, segundo o arquivo de privacidade.",
          "Modelos locais podem ser mais fracos que grandes modelos em nuvem e não ter certos recursos, como diz a documentação."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code x alternativas",
        "content": [
          "Estes agentes de editor e terminal também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Zoo Code",
            "Escolha quando": "Você usava o Roo Code ou quer modos personalizados no editor",
            "Preço": "Extensão grátis; extras pagos"
          },
          {
            "Ferramenta": "[Cline](/pt/power-local-llm/cline-review)",
            "Escolha quando": "Você quer um agente autônomo para VS Code",
            "Preço": "Grátis; Apache 2.0"
          },
          {
            "Ferramenta": "[Kilo Code](/pt/power-local-llm/kilo-code-review)",
            "Escolha quando": "Você quer o mesmo agente em VS Code, JetBrains e terminal",
            "Preço": "Grátis para indivíduos; planos pagos"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha quando": "Você prefere um agente de terminal",
            "Preço": "Núcleo grátis; modelos hospedados pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Zoo Code é grátis?",
            "a": "A extensão é de código aberto e gratuita com sua chave. Créditos e planos de equipe são pagos."
          },
          {
            "q": "O Zoo Code é o mesmo que o Roo Code?",
            "a": "Não. É um projeto separado que, segundo os mantenedores, continua o desenvolvimento do Roo Code."
          },
          {
            "q": "O Zoo Code funciona offline?",
            "a": "Com Ollama ou LM Studio e um modelo baixado, segundo a documentação, sim."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Zoo Code combina com quem quer um agente de código aberto no editor, com modos próprios e modelos locais.",
          "Para código privado: desligue a telemetria, mantenha as aprovações e veja se uma versão nova já pede consentimento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Zoo Code](https://www.zoocode.dev/) — descrição e link para JetBrains.",
          "[Repositório no GitHub](https://github.com/Zoo-Code-Org/Zoo-Code) — README, licença e versões.",
          "[Arquivo de privacidade v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — ajuste de telemetria.",
          "[Pull request 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — mudança para consentimento.",
          "[Política de privacidade do site](https://www.zoocode.dev/legal/privacy) — gateway, nuvem e operador.",
          "[Página de preços](https://www.zoocode.dev/pricing) — planos.",
          "[Documentação de instalação](https://docs.zoocode.dev/getting-started/installing) — caminhos e versão exigida.",
          "[Documentação de aprovação automática](https://docs.zoocode.dev/features/auto-approving-actions) — alertas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Cline](/pt/power-local-llm/cline-review) — agente autônomo para VS Code.",
          "[Análise do Kilo Code](/pt/power-local-llm/kilo-code-review) — agente para editor e terminal.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Zoo Codeレビュー：コマンド保護付きRoo Code後継",
    "seoTitle": "Zoo Codeレビュー：コマンド保護付きRoo Code後継",
    "intro": "[Zoo Code](https://www.zoocode.dev/)は、VS CodeとJetBrains向けのApache-2.0のコーディングエージェント拡張機能です。開発チームによるとRoo Codeの開発を引き継いでいます。OllamaやLM Studioのローカルモデル、またはクラウド提供元を使えます。始める前にテレメトリー設定を確認してください。確認した最新版は拒否しない限り利用データを送ります。",
    "metaDescription": "Zoo Codeレビュー：Roo Codeを引き継ぐ無料のApache-2.0エージェント。任意のコマンド保護、OllamaとLM Studio対応、設定手順とプライバシー。",
    "twitterDescription": "Zoo Codeレビュー：任意のコマンド保護とローカルモデルに対応したRoo Codeの後継。設定手順と注意点。",
    "audience": "VS CodeやJetBrainsの利用者（Roo Codeの元利用者を含む）で、データ、ローカルモデル、費用を先に知りたい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code レビュー",
      "zoo code ollama",
      "roo code 代替",
      "zoo code テレメトリー",
      "zoo code 拡張機能"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**開発チームがRoo Codeを引き継ぐとするZoo Codeは、任意で使えるDestructive Command Guardを備えます。ガードが許可したコマンドは自動実行され、ブロックしたものは承認待ちになります。**VS CodeとJetBrains向けの無料オープンソースのコーディングエージェントで、ローカルとクラウドのモデルに対応します。v3.104.1では拒否しない限りテレメトリーが有効です。「インストール前に」を確認してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Zoo Codeはローカルモデルを使えますか？",
        "answer": "はい。任意のコマンド保護機能もあります。ドキュメントによるとOllamaとLM Studioに対応し、モデル取得後はオフラインでも使え、許可されたコマンドは自動実行、ブロックされたコマンドは承認待ちにできます。",
        "bullets": [
          "Apache-2.0。VS Code Marketplace、Open VSX、JetBrains Marketplace、.vsixで入手できます。",
          "確認した最新版は2026年12月21日公開のv3.104.1です。",
          "自分のキーなら拡張機能は無料で、チーム向けプランとモデルゲートウェイは有料です。"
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
        "label": "Zoo Codeをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Zoo Codeの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルモデルでの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Zoo Codeでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "使用例",
        "anchor": "usage"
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
            "text": "Zoo Codeは、選んだモデルでプロジェクトを読み書きするオープンソースのエディター向けエージェント拡張機能です。"
          },
          {
            "type": "plain-terms",
            "text": "エディターに導入し、モデルを接続して作業を説明します。自動承認を有効にしない限り、変更は承認を求められます。"
          }
        ],
        "items": [
          "Apache-2.0で無料。運営はカナダのZoo Technologies Inc.です。",
          "OllamaやLM Studioのローカルモデル、または自分のキーのクラウド提供元。",
          "任意のDestructive Command Guard：許可されたコマンドは実行し、ブロックしたものは承認待ちにします。",
          "使い始める前に、テレメトリーと自動承認を希望どおりに設定してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはZoo Codeを実機で試していません。本レビューはプロジェクトの公式サイト、リポジトリ、ドキュメントに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Zoo Codeをインストールする前に",
        "content": "**初回起動時にテレメトリーと自動承認を設定してください。**",
        "items": [
          "テレメトリー：[v3.104.1のプライバシー文書](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md)によると初期状態でオンで、ハッシュ化した端末IDとともにPostHogに送られ、コードや依頼内容は含みません。最初の通知か設定で無効にできます。",
          "リリース後の変更：2026年12月24日にマージされた[プルリクエスト](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185)で同意制になります。2026年12月25日時点でv3.104.1より新しいリリースはありませんでした。",
          "自動承認：[ドキュメント](https://docs.zoocode.dev/features/auto-approving-actions)は、データ消失や損害の恐れ、特にコマンド実行の危険を警告しています。",
          "ローカル設定：[Ollamaのページ](https://docs.zoocode.dev/providers/ollama)は、モデルのコンテキスト長を自分で設定するよう案内しています。",
          "Roo Codeから移る場合：READMEによると3.104.0でコマンドライン版と実験的なカスタムツールが削除されました。"
        ],
        "note": "2026年12月25日に確認しました。リリース状況は変わるため、リリースページを確認してください。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Zoo Codeの入手方法",
        "content": [
          "**エディターの拡張機能ビューでZoo Codeを検索してインストールします。**ドキュメントはVS Code Marketplace、VSCodiumなど向けのOpen VSX、GitHubの.vsixを挙げ、公式サイトは[JetBrainsプラグイン](https://plugins.jetbrains.com/plugin/32979)にもリンクしています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://www.zoocode.dev)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.zoocode.dev)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "ドキュメントはVS Code 1.84.0以降を求めています。必要な性能はローカルモデル次第です。"
      },
      "setup": {
        "id": "setup",
        "title": "ローカルモデルでの設定手順",
        "content": [
          "**手順は導入、Ollama、自動承認の各ドキュメントに沿っています。**"
        ],
        "numberedItems": [
          {
            "title": "拡張機能を導入する",
            "whyItMatters": "VS Code 1.84.0以降でZoo Codeを検索するか、Open VSX、JetBrains、.vsixファイルを使います。"
          },
          {
            "title": "提供元を選ぶ",
            "whyItMatters": "設定でAPI Providerにollamaまたは LM Studioを選び、モデルを指定します。Ollamaの既定アドレスは http://localhost:11434 です。"
          },
          {
            "title": "コンテキスト長を設定する",
            "whyItMatters": "Ollamaでは適切なnum_ctxを指定したモデルを保存します。ドキュメントの例は32768です。"
          },
          {
            "title": "承認とテレメトリーを決める",
            "whyItMatters": "確認なしで実行してよい操作を選び、テレメトリーが不要ならオフにします。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "必要なハードウェア",
        "content": [
          "**拡張機能自体の要件は記載がなく、ローカルモデル次第です。**"
        ],
        "items": [
          "Ollamaのページは、ローカルモデルには高性能なコンピューターが必要だとしています。",
          "同ページによると、num_ctxを下げると非力な環境のメモリ不足を避けやすくなります。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Zoo Code"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Zoo Code": "v3.104.1"
          },
          {
            "項目": "最終更新",
            "Zoo Code": "2026年12月21日（v3.104.1公開）"
          },
          {
            "項目": "ライセンス",
            "Zoo Code": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Zoo Code": "macOS、Windows、LinuxのVS CodeとJetBrains"
          },
          {
            "項目": "価格",
            "Zoo Code": "拡張機能は無料。クレジットとチームプランは有料"
          },
          {
            "項目": "開発元",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Zoo Codeでできること",
        "content": [
          "**Zoo Codeはエディター内でコードを書き、整理し、デバッグするAIエージェントです。**READMEにはCode、Architect、Ask、Debugと独自モード、MCPサーバー、コードベース検索、サブタスクの調整が挙げられています。",
          "開発チームは、RooチームがRoo Codeの開発を終えた後も継続するとしており、ドキュメントに移行ガイドがあります。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Zoo Codeはハイブリッド型で、モデルの実行場所は利用者が選びます。**プライバシーポリシーによると、自分のキーを使う場合、依頼はその提供元に直接送られます。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Ollama、LM Studio"
          },
          {
            "項目": "クラウドモデル",
            "プロジェクトの説明": "Anthropic、OpenAI、Gemini、OpenRouter、Bedrockなど"
          },
          {
            "項目": "Zoo Gateway",
            "プロジェクトの説明": "開発元サービス経由でモデルを使う有料クレジット"
          },
          {
            "項目": "Cloud Agent",
            "プロジェクトの説明": "会話とファイルを保存するブラウザー版の別製品"
          },
          {
            "項目": "チームプラン",
            "プロジェクトの説明": "料金ページでは1席月25米ドル。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "content": [
          "**READMEが挙げる日常的な作業です。**"
        ],
        "items": [
          "自然言語の説明や仕様からコードを生成する。",
          "既存コードのリファクタリングとデバッグ、ドキュメントの作成と更新。",
          "Code、Architect、Ask、Debug、独自モードでコードベースについて質問する。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**以下はドキュメントに基づきます。**"
        ],
        "items": [
          "Ollamaへの最初のリクエストでメモリ不足になる：起動直後は想定より大きいコンテキストを確保することがあります。`ollama run`で事前に読み込むか、num_ctxを固定します。",
          "LM Studioが応答しない：ローカルサーバーを起動しておく必要があります。開発者ログを案内するエラーはコンテキスト長を調整します。",
          "コマンドの接頭辞に`*`を許可する：設定画面の説明は注意を促しています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ローカルモデルを使いテレメトリーを無効にすれば、コードは端末から出ないとドキュメントは説明しています。**"
        ],
        "items": [
          "[公式サイトのプライバシーポリシー](https://www.zoocode.dev/legal/privacy)はゲートウェイ、Cloud Agent、遠隔操作を扱い、拡張機能単体より多くのデータを保存します。",
          "遠隔操作を有効にすると、会話とファイル内容が7日間保存されると同ポリシーは記しています。",
          "プライバシー文書によると、マーケットの閲覧では検索語と拡張機能の版がZooのサーバーに送られます。",
          "ドキュメントは、ローカルモデルは大型クラウドモデルより弱い場合があり、一部機能がないことを挙げています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Codeと代替ツール",
        "content": [
          "次のエディター／ターミナル向けエージェントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Zoo Code",
            "向いている場合": "Roo Codeを使っていた、または独自モードをエディターで使いたい",
            "価格": "拡張機能は無料、追加は有料"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "向いている場合": "VS Code向けの自律型エージェントが欲しい",
            "価格": "無料、Apache 2.0"
          },
          {
            "ツール": "[Kilo Code](/ja/power-local-llm/kilo-code-review)",
            "向いている場合": "VS Code、JetBrains、ターミナルで同じエージェントを使いたい",
            "価格": "個人は無料、有料プランあり"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場合": "ターミナル中心のエージェントが好み",
            "価格": "本体は無料、ホスト型モデルは有料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Zoo Codeは無料ですか？",
            "a": "拡張機能はオープンソースで、自分のキーなら無料です。クレジットとチームプランは有料です。"
          },
          {
            "q": "Roo Codeと同じものですか？",
            "a": "いいえ。開発チームがRoo Codeの開発を引き継ぐと説明する別のプロジェクトです。"
          },
          {
            "q": "オフラインで動きますか？",
            "a": "OllamaかLM Studioと取得済みモデルがあれば、ドキュメントによると可能です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Zoo Codeは、独自モードとローカルモデルを使えるオープンソースのエディター内エージェントを求める人に向きます。",
          "非公開コードを扱う場合は、テレメトリーを無効にし、承認を残し、新版が同意制になったか確認してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Zoo Code公式サイト](https://www.zoocode.dev/) — 製品説明とJetBrainsへのリンク。",
          "[GitHubリポジトリ](https://github.com/Zoo-Code-Org/Zoo-Code) — README、ライセンス、リリース。",
          "[v3.104.1のプライバシー文書](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — テレメトリーの既定値。",
          "[プルリクエスト3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — 同意制への変更。",
          "[公式サイトのプライバシーポリシー](https://www.zoocode.dev/legal/privacy) — ゲートウェイ、クラウド、運営者。",
          "[料金ページ](https://www.zoocode.dev/pricing) — プラン。",
          "[インストール手順](https://docs.zoocode.dev/getting-started/installing) — 方法と必要な版。",
          "[自動承認の説明](https://docs.zoocode.dev/features/auto-approving-actions) — 警告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Clineの紹介](/ja/power-local-llm/cline-review) — VS Code向けの自律型エージェント。",
          "[Kilo Codeの紹介](/ja/power-local-llm/kilo-code-review) — エディターとターミナル向け。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "theme": "Overview & Reference",
    "title": "Zoo Code 评测：带命令防护的 Roo Code 继任者",
    "seoTitle": "Zoo Code 评测：带命令防护的 Roo Code 继任者",
    "intro": "[Zoo Code](https://www.zoocode.dev/) 是面向 VS Code 和 JetBrains 的 Apache-2.0 编程智能体扩展，维护者称其延续了 Roo Code 项目。它可通过 Ollama 或 LM Studio 使用本地模型，也可使用云端服务商。开始前请检查遥测设置：本页读取的最新版本在你拒绝之前会发送使用数据。",
    "metaDescription": "Zoo Code 评测：延续 Roo Code 的免费 Apache-2.0 编程智能体，提供可选命令防护，支持 Ollama 与 LM Studio，附设置步骤和隐私提示。",
    "twitterDescription": "Zoo Code 评测：带可选命令防护、支持本地模型的 Roo Code 继任者。设置、限制与遥测。",
    "audience": "VS Code 和 JetBrains 用户（含原 Roo Code 用户），需要先了解数据、本地模型和费用情况。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code 评测",
      "zoo code ollama",
      "roo code 替代",
      "zoo code 遥测",
      "zoo code 扩展"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**维护者称 Zoo Code 延续了 Roo Code，它提供可选的 Destructive Command Guard：防护放行的命令自动运行，被拦截的命令等待你批准。**它是面向 VS Code 和 JetBrains 的免费开源编程智能体，可用本地或云端模型。在 v3.104.1 中，除非你拒绝，遥测处于开启状态，详见“安装前须知”。",
    "quickAnswerTop": {
      "zh": {
        "question": "Zoo Code 能用本地模型吗？",
        "answer": "可以，并且还有可选的命令防护：文档显示 Zoo Code 支持 Ollama 和 LM Studio，下载模型后可离线使用，允许的命令可自动执行，被拦截的命令等待批准。",
        "bullets": [
          "Apache-2.0；可从 VS Code Marketplace、Open VSX、JetBrains Marketplace 或 .vsix 文件安装。",
          "读取到的最新版本为2026年12月21日发布的 v3.104.1。",
          "使用自己的密钥时扩展免费；团队方案和模型网关收费。"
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
        "label": "安装 Zoo Code 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Zoo Code",
        "anchor": "get-it"
      },
      {
        "label": "用本地模型设置 Zoo Code",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Zoo Code 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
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
            "text": "Zoo Code 是代码编辑器中的开源智能体扩展，用你选择的模型读写项目。"
          },
          {
            "type": "plain-terms",
            "text": "在编辑器中安装、连接模型并描述任务。未开启自动批准时，改动会请你确认。"
          }
        ],
        "items": [
          "Apache-2.0 免费开源；运营方为加拿大的 Zoo Technologies Inc.。",
          "通过 Ollama 或 LM Studio 使用本地模型，或用自己的密钥使用云端服务商。",
          "可选的 Destructive Command Guard：放行的命令直接运行，被拦截的等待批准。",
          "开始前请按需设置遥测和自动批准。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Zoo Code 进行实测。本评测依据该项目的官网、代码仓库和文档。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Zoo Code 之前",
        "content": "**首次启动时请设置好遥测和自动批准。**",
        "items": [
          "遥测：[v3.104.1 的隐私文件](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md)称默认开启，通过 PostHog 发送，包含经哈希处理的设备 ID，不含代码或提示词。可在首次提示或设置中选择关闭。",
          "版本之后的改动：2026年12月24日合并的[拉取请求](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185)将遥测改为需同意；截至2026年12月25日未见比 v3.104.1 更新的版本。",
          "自动批准：[文档](https://docs.zoocode.dev/features/auto-approving-actions)警告可能导致数据丢失或损坏，命令执行权限尤其危险。",
          "本地设置：[Ollama 页面](https://docs.zoocode.dev/providers/ollama)说明应自行设置模型的上下文窗口。",
          "从 Roo Code 迁移：README 称 3.104.0 版移除了命令行界面和实验性自定义工具。"
        ],
        "note": "读取于2026年12月25日。版本状态可能变化，请查看发布页。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Zoo Code",
        "content": [
          "**在编辑器的扩展视图中搜索 Zoo Code 并点击安装。**文档列出 VS Code Marketplace、供 VSCodium 等使用的 Open VSX，以及 GitHub 上的 .vsix 文件；官网还链接了 [JetBrains 插件](https://plugins.jetbrains.com/plugin/32979)。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://www.zoocode.dev)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.zoocode.dev)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "文档要求 VS Code 1.84.0 或更高版本。硬件需求取决于所用本地模型。"
      },
      "setup": {
        "id": "setup",
        "title": "用本地模型设置 Zoo Code",
        "content": [
          "**以下步骤依据安装、Ollama 和自动批准的官方文档。**"
        ],
        "numberedItems": [
          {
            "title": "安装扩展",
            "whyItMatters": "在 VS Code 1.84.0 及以上版本搜索 Zoo Code，或使用 Open VSX、JetBrains 或 .vsix 文件。"
          },
          {
            "title": "选择服务商",
            "whyItMatters": "在设置中把 API Provider 设为 ollama 或 LM Studio 并填写模型。Ollama 默认地址是 http://localhost:11434。"
          },
          {
            "title": "设置上下文窗口",
            "whyItMatters": "使用 Ollama 时，保存一个 num_ctx 合适的模型；文档以 32768 为例。"
          },
          {
            "title": "决定批准与遥测",
            "whyItMatters": "选择哪些操作可以不经询问执行；如不想发送数据，请关闭遥测。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "content": [
          "**扩展本身没有列出硬件要求，取决于本地模型。**"
        ],
        "items": [
          "Ollama 页面指出本地模型需要性能较强的电脑。",
          "同一页面称，调低 num_ctx 有助于在硬件有限时避免内存不足。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Zoo Code"
        ],
        "rows": [
          {
            "属性": "版本",
            "Zoo Code": "v3.104.1"
          },
          {
            "属性": "最后更新",
            "Zoo Code": "2026年12月21日（发布 v3.104.1）"
          },
          {
            "属性": "许可证",
            "Zoo Code": "Apache-2.0"
          },
          {
            "属性": "平台",
            "Zoo Code": "macOS、Windows、Linux 上的 VS Code 与 JetBrains"
          },
          {
            "属性": "价格",
            "Zoo Code": "扩展免费；网关额度与团队方案收费"
          },
          {
            "属性": "开发者",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Zoo Code 能做什么",
        "content": [
          "**Zoo Code 是编辑器内的 AI 智能体，可编写、重构和调试代码。**README 列出 Code、Architect、Ask、Debug 及自定义模式、MCP 服务器、代码库搜索和子任务编排。",
          "维护者称在 Roo 团队停止积极开发 Roo Code 后继续推进，文档中有迁移指南。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Zoo Code 是混合型：模型在哪里运行由你决定。**隐私政策称，使用自己的密钥时，请求直接发给该服务商。"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "项目说明": "Ollama、LM Studio"
          },
          {
            "项目": "云端模型",
            "项目说明": "Anthropic、OpenAI、Gemini、OpenRouter、Bedrock 等"
          },
          {
            "项目": "Zoo Gateway",
            "项目说明": "通过开发方服务使用模型的付费额度"
          },
          {
            "项目": "Cloud Agent",
            "项目说明": "浏览器中的独立产品，会存储聊天和文件"
          },
          {
            "项目": "团队方案",
            "项目说明": "价格页标明每席位每月 25 美元"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "content": [
          "**README 列出以下日常任务。**"
        ],
        "items": [
          "根据自然语言描述或规格生成代码。",
          "重构、调试现有代码，或编写和更新文档。",
          "用 Code、Architect、Ask、Debug 或自定义模式就代码库提问。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**以下内容来自官方文档。**"
        ],
        "items": [
          "首次向 Ollama 发请求时内存不足：冷启动时可能分配比预期更大的上下文。请先用 `ollama run` 预加载，或固定 num_ctx。",
          "LM Studio 无响应：本地服务器必须运行；遇到提示查看开发者日志的错误时，调整上下文长度。",
          "把 `*` 设为允许的命令前缀：设置说明提醒应谨慎使用。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**文档称，使用本地模型并关闭遥测时，代码不会离开你的电脑。**"
        ],
        "items": [
          "[官网隐私政策](https://www.zoocode.dev/legal/privacy)涵盖网关、Cloud Agent 和远程控制，它们存储的数据多于单纯的扩展。",
          "该政策称，开启远程控制后，任务对话和文件内容会保存 7 天。",
          "隐私文件称，浏览市场时会把搜索词和扩展版本发送到 Zoo 服务器。",
          "文档指出，本地模型可能弱于大型云端模型，部分功能缺失。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code 与替代工具",
        "content": [
          "以下编辑器和终端智能体也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Zoo Code",
            "适合场景": "曾用 Roo Code，或想在编辑器里用自定义模式",
            "价格": "扩展免费；增值服务收费"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "适合场景": "想要 VS Code 的自主编程智能体",
            "价格": "免费；Apache 2.0"
          },
          {
            "工具": "[Kilo Code](/zh/power-local-llm/kilo-code-review)",
            "适合场景": "想在 VS Code、JetBrains 和终端用同一智能体",
            "价格": "个人免费；另有付费方案"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "偏好终端智能体",
            "价格": "核心免费；托管模型收费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Zoo Code 免费吗？",
            "a": "扩展开源，使用自己的密钥时免费。网关额度和团队方案收费。"
          },
          {
            "q": "Zoo Code 就是 Roo Code 吗？",
            "a": "不是。它是一个独立项目，维护者称其延续 Roo Code 的开发。"
          },
          {
            "q": "Zoo Code 能离线使用吗？",
            "a": "配合 Ollama 或 LM Studio 和已下载的模型，文档称可以。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Zoo Code 适合想要带自定义模式、可用本地模型的开源编辑器智能体用户。",
          "处理私有代码时，请关闭遥测、保留批准步骤，并确认更新版本是否已改为需同意。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Zoo Code 官网](https://www.zoocode.dev/) — 产品介绍与 JetBrains 链接。",
          "[GitHub 仓库](https://github.com/Zoo-Code-Org/Zoo-Code) — README、许可证与版本。",
          "[v3.104.1 隐私文件](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — 遥测默认值。",
          "[拉取请求 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — 改为需同意。",
          "[官网隐私政策](https://www.zoocode.dev/legal/privacy) — 网关、云端与运营方。",
          "[价格页](https://www.zoocode.dev/pricing) — 方案。",
          "[安装文档](https://docs.zoocode.dev/getting-started/installing) — 安装方式与版本要求。",
          "[自动批准文档](https://docs.zoocode.dev/features/auto-approving-actions) — 风险提示。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Cline 介绍](/zh/power-local-llm/cline-review) — VS Code 自主智能体。",
          "[Kilo Code 介绍](/zh/power-local-llm/kilo-code-review) — 编辑器与终端智能体。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Overview & Reference",
    "title": "مراجعة Zoo Code: خليفة Roo Code مع حارس للأوامر",
    "seoTitle": "مراجعة Zoo Code: خليفة Roo Code مع حارس للأوامر",
    "intro": "[Zoo Code](https://www.zoocode.dev/) إضافة لوكيل برمجة في VS Code وJetBrains برخصة Apache-2.0، ويقول القائمون عليها إنها تواصل مشروع Roo Code. تستخدم نماذج محلية عبر Ollama أو LM Studio، أو مزوّدين سحابيين. تحقّق من إعداد القياس عن بُعد قبل البدء: فأحدث إصدار قرأناه يرسل بيانات الاستخدام ما لم ترفض.",
    "metaDescription": "مراجعة Zoo Code: وكيل مجاني برخصة Apache-2.0 يواصل Roo Code، مع حارس أوامر اختياري ودعم Ollama وLM Studio وخطوات الإعداد والخصوصية.",
    "twitterDescription": "مراجعة Zoo Code: خليفة Roo Code مع حارس أوامر اختياري ونماذج محلية. الإعداد والحدود والقياس عن بُعد.",
    "audience": "مستخدمو VS Code وJetBrains، ومنهم مستخدمو Roo Code السابقون، الذين يحتاجون أولًا إلى معرفة البيانات والنماذج المحلية والتكلفة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "مراجعة zoo code",
      "zoo code ollama",
      "بديل roo code",
      "zoo code telemetry",
      "إضافة zoo code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يقول القائمون على Zoo Code إنه يواصل Roo Code، وهو يوفّر خيارًا باسم Destructive Command Guard: الأوامر التي يسمح بها تُنفَّذ تلقائيًا، والمحظورة تنتظر موافقتك.** إنه وكيل برمجة مجاني مفتوح المصدر لـ VS Code وJetBrains بنماذج محلية أو سحابية. في الإصدار v3.104.1 يبقى القياس عن بُعد مفعّلًا ما لم ترفضه؛ انظر «قبل التثبيت».",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Zoo Code استخدام نموذج محلي؟",
        "answer": "نعم، ويضيف حماية اختيارية للأوامر: بحسب توثيقه يدعم Zoo Code برنامجي Ollama وLM Studio، ويعمل دون اتصال بعد تنزيل النموذج، ويمكنه تنفيذ الأوامر المسموحة تلقائيًا بينما تنتظر المحظورة موافقتك.",
        "bullets": [
          "رخصة Apache-2.0؛ متاح في VS Code Marketplace وOpen VSX وJetBrains Marketplace وملفات ‎.vsix.",
          "أحدث إصدار قرأناه: v3.104.1، نُشر في 21 ديسمبر 2026.",
          "الإضافة مجانية بمفتاحك الخاص؛ أما خطط الفرق وبوابة النماذج فمدفوعة."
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
        "label": "قبل تثبيت Zoo Code",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Zoo Code",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Zoo Code بنموذج محلي",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Zoo Code",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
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
            "text": "Zoo Code إضافة وكيل مفتوحة المصدر لمحرّرات الشيفرة تقرأ مشروعك وتعدّله بالنموذج الذي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "تثبّتها في المحرّر وتربط نموذجًا وتصف المهمة. تُعرض التغييرات للموافقة ما لم تفعّل الموافقة التلقائية."
          }
        ],
        "items": [
          "مجانية برخصة Apache-2.0؛ تديرها Zoo Technologies Inc. في كندا.",
          "نماذج محلية عبر Ollama أو LM Studio، أو سحابية بمفتاحك.",
          "حارس اختياري Destructive Command Guard: الأوامر المسموحة تُنفَّذ والمحظورة تنتظر الموافقة.",
          "قبل البدء اضبط القياس عن بُعد والموافقة التلقائية كما تريد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum إضافة Zoo Code عمليًا. تستند هذه المراجعة إلى موقع المشروع ومستودعه وتوثيقه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Zoo Code",
        "content": "**اضبط القياس عن بُعد والموافقة التلقائية عند أول تشغيل.**",
        "items": [
          "القياس عن بُعد: يقول [ملف خصوصية v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) إنه مفعّل افتراضيًا، ويُرسل عبر PostHog بمعرّف جهاز مجزّأ دون الشيفرة أو الطلبات. اختر التعطيل في الإشعار الأول أو الإعدادات.",
          "تغيير بعد الإصدار: [طلب دمج](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) دُمج في 24 ديسمبر 2026 يجعل القياس مشروطًا بالموافقة؛ وفي 25 ديسمبر 2026 لم يكن هناك إصدار أحدث من v3.104.1.",
          "الموافقة التلقائية: يحذّر [التوثيق](https://docs.zoocode.dev/features/auto-approving-actions) من فقدان البيانات أو الضرر، خاصة عند السماح بالأوامر.",
          "الإعداد المحلي: توضّح [صفحة Ollama](https://docs.zoocode.dev/providers/ollama) أنه ينبغي ضبط نافذة سياق النموذج بنفسك.",
          "للقادمين من Roo Code: بحسب README أزال الإصدار 3.104.0 واجهة سطر الأوامر والأدوات المخصّصة التجريبية."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026. قد تتغير حالة الإصدارات؛ راجع صفحة الإصدارات."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Zoo Code",
        "content": [
          "**ابحث عن Zoo Code في قسم الإضافات بمحرّرك واضغط تثبيت.** يذكر التوثيق VS Code Marketplace وOpen VSX لمحرّرات مثل VSCodium وملف ‎.vsix من GitHub؛ ويربط الموقع أيضًا بـ[إضافة JetBrains](https://plugins.jetbrains.com/plugin/32979)."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://www.zoocode.dev)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://docs.zoocode.dev)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "يشترط التوثيق VS Code 1.84.0 أو أحدث. متطلبات العتاد تعتمد على النموذج المحلي."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Zoo Code بنموذج محلي",
        "content": [
          "**تتبع الخطوات توثيق التثبيت وOllama والموافقة التلقائية.**"
        ],
        "numberedItems": [
          {
            "title": "ثبّت الإضافة",
            "whyItMatters": "ابحث عن Zoo Code في VS Code 1.84.0 أو أحدث، أو استخدم Open VSX أو JetBrains أو ملف ‎.vsix."
          },
          {
            "title": "اختر المزوّد",
            "whyItMatters": "من الإعدادات اختر ollama أو LM Studio في API Provider وأدخل النموذج. عنوان Ollama الافتراضي http://localhost:11434."
          },
          {
            "title": "اضبط نافذة السياق",
            "whyItMatters": "مع Ollama احفظ نموذجًا بقيمة num_ctx مناسبة؛ ومثال التوثيق 32768."
          },
          {
            "title": "حدّد الموافقات والقياس عن بُعد",
            "whyItMatters": "اختر ما يُنفَّذ دون سؤال، وعطّل القياس عن بُعد إن كنت لا تريده."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "content": [
          "**لا تذكر الإضافة متطلبات عتاد خاصة بها؛ النموذج المحلي هو ما يحدّدها.**"
        ],
        "items": [
          "تقول صفحة Ollama إن النماذج المحلية تحتاج إلى حاسوب قوي.",
          "وتقول الصفحة نفسها إن خفض num_ctx يساعد على تجنّب نفاد الذاكرة على العتاد المحدود."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Zoo Code"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Zoo Code": "v3.104.1"
          },
          {
            "الخاصية": "آخر تحديث",
            "Zoo Code": "21 ديسمبر 2026 (الإصدار v3.104.1)"
          },
          {
            "الخاصية": "الرخصة",
            "Zoo Code": "Apache-2.0"
          },
          {
            "الخاصية": "المنصات",
            "Zoo Code": "VS Code وJetBrains على macOS وWindows وLinux"
          },
          {
            "الخاصية": "السعر",
            "Zoo Code": "الإضافة مجانية؛ الرصيد وخطط الفرق مدفوعة"
          },
          {
            "الخاصية": "المطوّر",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Zoo Code",
        "content": [
          "**Zoo Code وكيل ذكاء اصطناعي داخل المحرّر يكتب الشيفرة ويعيد هيكلتها ويصحّحها.** يذكر README أوضاع Code وArchitect وAsk وDebug والأوضاع المخصّصة وخوادم MCP والبحث في الشيفرة وتنسيق المهام الفرعية.",
          "يقول القائمون عليه إنهم يواصلون المشروع بعد توقف فريق Roo عن العمل النشط على Roo Code، وفي التوثيق دليل للانتقال."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Zoo Code أداة هجينة: أنت تختار أين يعمل النموذج.** بحسب سياسة الخصوصية، تذهب الطلبات بمفتاحك مباشرة إلى المزوّد."
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "النماذج المحلية",
            "ما يقوله المشروع": "Ollama وLM Studio"
          },
          {
            "العنصر": "النماذج السحابية",
            "ما يقوله المشروع": "Anthropic وOpenAI وGemini وOpenRouter وBedrock وغيرها"
          },
          {
            "العنصر": "Zoo Gateway",
            "ما يقوله المشروع": "رصيد مدفوع للنماذج عبر خدمة الشركة"
          },
          {
            "العنصر": "Cloud Agent",
            "ما يقوله المشروع": "منتج منفصل في المتصفح يخزّن المحادثات والملفات"
          },
          {
            "العنصر": "خطة الفريق",
            "ما يقوله المشروع": "25 دولارًا للمقعد شهريًا بحسب صفحة الأسعار"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "content": [
          "**يذكر ملف README هذه المهام اليومية.**"
        ],
        "items": [
          "توليد الشيفرة من وصف أو مواصفة بلغة طبيعية.",
          "إعادة هيكلة الشيفرة وتصحيحها، أو كتابة التوثيق وتحديثه.",
          "طرح أسئلة عن قاعدة الشيفرة بأوضاع Code وArchitect وAsk وDebug أو أوضاع مخصصة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**هذه النقاط من التوثيق.**"
        ],
        "items": [
          "نفاد الذاكرة في أول طلب إلى Ollama: قد يخصّص عند التشغيل البارد سياقًا أكبر من المتوقع. حمّل النموذج مسبقًا بالأمر `ollama run` أو ثبّت num_ctx.",
          "عدم استجابة LM Studio: يجب أن يعمل خادمه المحلي؛ وعند الخطأ الذي يحيل إلى سجلات المطوّر عدّل طول السياق.",
          "السماح بـ `*` بادئةً للأوامر: ينصح نص الإعدادات بالحذر."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**مع النماذج المحلية وتعطيل القياس عن بُعد، يقول التوثيق إن شيفرتك تبقى على حاسوبك.**"
        ],
        "items": [
          "تغطي [سياسة خصوصية الموقع](https://www.zoocode.dev/legal/privacy) البوابة وCloud Agent والتحكم عن بُعد، وهي تخزّن بيانات أكثر من الإضافة وحدها.",
          "تقول تلك السياسة إن التحكم عن بُعد، إن فعّلته، يحفظ المحادثة ومحتوى الملفات 7 أيام.",
          "بحسب ملف الخصوصية، يرسل تصفّح السوق عبارة البحث وإصدار الإضافة إلى خوادم Zoo.",
          "قد تكون النماذج المحلية أضعف من النماذج السحابية الكبيرة وتفتقر إلى بعض الميزات، كما يذكر التوثيق."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code مقارنةً بالبدائل",
        "content": [
          "وكلاء المحرّرات والطرفية التالية مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Zoo Code",
            "اختره عندما": "كنت تستخدم Roo Code أو تريد أوضاعًا مخصّصة",
            "السعر": "الإضافة مجانية؛ إضافات مدفوعة"
          },
          {
            "الأداة": "[Cline](/ar/power-local-llm/cline-review)",
            "اختره عندما": "تريد وكيلًا مستقلًا لـ VS Code",
            "السعر": "مجاني؛ Apache 2.0"
          },
          {
            "الأداة": "[Kilo Code](/ar/power-local-llm/kilo-code-review)",
            "اختره عندما": "تريد وكيلًا واحدًا لـ VS Code وJetBrains والطرفية",
            "السعر": "مجاني للأفراد؛ خطط مدفوعة"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اختره عندما": "تفضّل وكيلًا للطرفية",
            "السعر": "النواة مجانية؛ نماذج مستضافة مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Zoo Code مجاني؟",
            "a": "الإضافة مفتوحة المصدر ومجانية بمفتاحك. الرصيد وخطط الفرق مدفوعة."
          },
          {
            "q": "هل Zoo Code هو Roo Code نفسه؟",
            "a": "لا. هو مشروع منفصل يقول القائمون عليه إنه يواصل تطوير Roo Code."
          },
          {
            "q": "هل يعمل Zoo Code دون اتصال؟",
            "a": "مع Ollama أو LM Studio ونموذج منزّل، يقول التوثيق إن ذلك ممكن."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Zoo Code من يريد وكيلًا مفتوح المصدر داخل المحرّر بأوضاع مخصّصة ونماذج محلية.",
          "مع الشيفرة الخاصة: عطّل القياس عن بُعد وأبقِ الموافقات وتحقّق مما إذا كان إصدار أحدث يشترط الموافقة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Zoo Code](https://www.zoocode.dev/) — وصف المنتج ورابط JetBrains.",
          "[مستودع GitHub](https://github.com/Zoo-Code-Org/Zoo-Code) — README والرخصة والإصدارات.",
          "[ملف خصوصية v3.104.1](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — الإعداد الافتراضي للقياس.",
          "[طلب الدمج 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — التحويل إلى الموافقة.",
          "[سياسة خصوصية الموقع](https://www.zoocode.dev/legal/privacy) — البوابة والسحابة والمشغّل.",
          "[صفحة الأسعار](https://www.zoocode.dev/pricing) — الخطط.",
          "[توثيق التثبيت](https://docs.zoocode.dev/getting-started/installing) — الطرق والإصدار المطلوب.",
          "[توثيق الموافقة التلقائية](https://docs.zoocode.dev/features/auto-approving-actions) — التحذيرات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Cline](/ar/power-local-llm/cline-review) — وكيل مستقل لـ VS Code.",
          "[مراجعة Kilo Code](/ar/power-local-llm/kilo-code-review) — وكيل للمحرّر والطرفية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "Zoo Code 리뷰: 명령 보호를 갖춘 Roo Code 후속작",
    "seoTitle": "Zoo Code 리뷰: 명령 보호를 갖춘 Roo Code 후속작",
    "intro": "[Zoo Code](https://www.zoocode.dev/)는 VS Code와 JetBrains용 Apache-2.0 코딩 에이전트 확장입니다. 관리자에 따르면 Roo Code 프로젝트를 이어갑니다. Ollama나 LM Studio의 로컬 모델 또는 클라우드 제공업체를 씁니다. 시작 전에 원격 측정 설정을 확인하세요. 여기서 확인한 최신 버전은 거부하지 않으면 사용 데이터를 보냅니다.",
    "metaDescription": "Zoo Code 리뷰: Roo Code를 잇는 무료 Apache-2.0 에이전트. 선택형 명령 보호, Ollama·LM Studio 지원, 설정 단계와 개인정보를 정리했습니다.",
    "twitterDescription": "Zoo Code 리뷰: 선택형 명령 보호와 로컬 모델을 지원하는 Roo Code 후속작. 설정, 한계, 원격 측정.",
    "audience": "VS Code와 JetBrains 사용자(기존 Roo Code 사용자 포함)로 데이터, 로컬 모델, 비용을 먼저 확인하려는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zoo code review",
    "targetKeywords": [
      "zoo code 리뷰",
      "zoo code ollama",
      "roo code 대안",
      "zoo code 원격 측정",
      "zoo code 확장"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**관리자가 Roo Code를 잇는다고 밝힌 Zoo Code는 선택 기능인 Destructive Command Guard를 제공합니다. 가드가 허용한 명령은 자동 실행되고, 차단한 명령은 승인을 기다립니다.** VS Code와 JetBrains용 무료 오픈소스 코딩 에이전트이며 로컬·클라우드 모델을 씁니다. v3.104.1에서는 거부하지 않으면 원격 측정이 켜져 있으니 ‘설치 전 확인’을 보세요.",
    "quickAnswerTop": {
      "ko": {
        "question": "Zoo Code는 로컬 모델을 쓸 수 있나요?",
        "answer": "네, 선택형 명령 보호 기능도 있습니다. 문서에 따르면 Zoo Code는 Ollama와 LM Studio를 지원하고 모델을 받으면 오프라인에서도 작동하며, 허용된 명령은 자동 실행하고 차단된 명령은 승인을 기다리게 할 수 있습니다.",
        "bullets": [
          "Apache-2.0. VS Code Marketplace, Open VSX, JetBrains Marketplace, .vsix 파일로 제공합니다.",
          "확인한 최신 버전은 2026년 12월 21일에 공개된 v3.104.1입니다.",
          "본인 키를 쓰면 확장은 무료이며 팀 요금제와 모델 게이트웨이는 유료입니다."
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
        "label": "Zoo Code 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Zoo Code 받기",
        "anchor": "get-it"
      },
      {
        "label": "로컬 모델로 Zoo Code 설정하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Zoo Code의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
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
            "text": "Zoo Code는 선택한 모델로 프로젝트를 읽고 바꾸는 오픈소스 에디터 에이전트 확장입니다."
          },
          {
            "type": "plain-terms",
            "text": "에디터에 설치하고 모델을 연결해 작업을 설명합니다. 자동 승인을 켜지 않으면 변경 전에 승인을 요청합니다."
          }
        ],
        "items": [
          "Apache-2.0 무료. 운영사는 캐나다의 Zoo Technologies Inc.입니다.",
          "Ollama·LM Studio 로컬 모델 또는 본인 키의 클라우드 제공업체.",
          "선택 기능 Destructive Command Guard: 허용된 명령은 실행하고 차단된 명령은 승인을 기다립니다.",
          "시작 전에 원격 측정과 자동 승인을 원하는 대로 설정하세요."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Zoo Code를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 웹사이트, 저장소, 문서를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Zoo Code 설치 전에",
        "content": "**처음 실행할 때 원격 측정과 자동 승인을 정하세요.**",
        "items": [
          "원격 측정: [v3.104.1 개인정보 파일](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md)에 따르면 기본 켜짐이며 해시된 기기 ID와 함께 PostHog로 전송되고 코드나 요청은 포함하지 않습니다. 첫 안내나 설정에서 끌 수 있습니다.",
          "릴리스 이후 변경: 2026년 12월 24일에 병합된 [풀 리퀘스트](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185)가 동의 방식으로 바꿉니다. 2026년 12월 25일 기준 v3.104.1보다 새 릴리스는 없었습니다.",
          "자동 승인: [문서](https://docs.zoocode.dev/features/auto-approving-actions)는 데이터 손실이나 손상 위험, 특히 명령 실행 권한을 경고합니다.",
          "로컬 설정: [Ollama 페이지](https://docs.zoocode.dev/providers/ollama)는 모델의 컨텍스트 창을 직접 설정하라고 안내합니다.",
          "Roo Code에서 옮긴다면: README에 따르면 3.104.0에서 명령줄 인터페이스와 실험적 사용자 도구가 제거되었습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 릴리스 상황은 바뀔 수 있으니 릴리스 페이지를 확인하세요."
      },
      "getIt": {
        "id": "get-it",
        "title": "Zoo Code 받기",
        "content": [
          "**에디터의 확장 화면에서 Zoo Code를 검색해 설치합니다.** 문서는 VS Code Marketplace, VSCodium 같은 에디터용 Open VSX, GitHub의 .vsix 파일을 안내하며 웹사이트는 [JetBrains 플러그인](https://plugins.jetbrains.com/plugin/32979)도 연결합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://www.zoocode.dev)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://marketplace.visualstudio.com/items?itemName=ZooCodeOrganization.zoo-code)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.zoocode.dev)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://www.zoocode.dev/legal/privacy)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Zoo-Code-Org/Zoo-Code)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Zoo-Code-Org/Zoo-Code/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/Zoo-Code-Org/Zoo-Code/blob/main/LICENSE)"
          }
        ],
        "note": "문서는 VS Code 1.84.0 이상을 요구합니다. 하드웨어는 로컬 모델에 따라 다릅니다."
      },
      "setup": {
        "id": "setup",
        "title": "로컬 모델로 Zoo Code 설정하기",
        "content": [
          "**설치, Ollama, 자동 승인 문서를 따른 단계입니다.**"
        ],
        "numberedItems": [
          {
            "title": "확장 설치",
            "whyItMatters": "VS Code 1.84.0 이상에서 Zoo Code를 검색하거나 Open VSX, JetBrains, .vsix 파일을 사용합니다."
          },
          {
            "title": "제공업체 선택",
            "whyItMatters": "설정에서 API Provider를 ollama 또는 LM Studio로 고르고 모델을 입력합니다. Ollama 기본 주소는 http://localhost:11434 입니다."
          },
          {
            "title": "컨텍스트 창 설정",
            "whyItMatters": "Ollama에서는 알맞은 num_ctx를 지정한 모델을 저장합니다. 문서의 예는 32768입니다."
          },
          {
            "title": "승인과 원격 측정 결정",
            "whyItMatters": "묻지 않고 실행할 작업을 고르고, 원하지 않으면 원격 측정을 끕니다."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요구 사항",
        "content": [
          "**확장 자체의 하드웨어 요구 사항은 없으며 로컬 모델에 따라 정해집니다.**"
        ],
        "items": [
          "Ollama 문서는 로컬 모델에 고성능 컴퓨터가 필요하다고 설명합니다.",
          "같은 문서에 따르면 num_ctx를 낮추면 사양이 낮은 기기의 메모리 부족을 줄일 수 있습니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Zoo Code"
        ],
        "rows": [
          {
            "속성": "버전",
            "Zoo Code": "v3.104.1"
          },
          {
            "속성": "마지막 업데이트",
            "Zoo Code": "2026년 12월 21일 (v3.104.1 공개)"
          },
          {
            "속성": "라이선스",
            "Zoo Code": "Apache-2.0"
          },
          {
            "속성": "플랫폼",
            "Zoo Code": "macOS, Windows, Linux의 VS Code와 JetBrains"
          },
          {
            "속성": "가격",
            "Zoo Code": "확장 무료, 크레딧과 팀 요금제 유료"
          },
          {
            "속성": "개발사",
            "Zoo Code": "Zoo Technologies Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Zoo Code의 기능",
        "content": [
          "**Zoo Code는 에디터 안에서 코드를 작성, 리팩터링, 디버그하는 AI 에이전트입니다.** README에는 Code, Architect, Ask, Debug와 사용자 모드, MCP 서버, 코드베이스 검색, 하위 작업 조율이 있습니다.",
          "관리자는 Roo 팀이 Roo Code의 활발한 개발을 중단한 뒤에도 이어간다고 밝히며 문서에 이전 안내가 있습니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Zoo Code는 하이브리드 도구로, 모델 실행 위치를 사용자가 정합니다.** 개인정보 처리방침에 따르면 본인 키를 쓰면 요청은 해당 제공업체로 바로 전달됩니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Ollama, LM Studio"
          },
          {
            "항목": "클라우드 모델",
            "프로젝트 설명": "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock 등"
          },
          {
            "항목": "Zoo Gateway",
            "프로젝트 설명": "개발사 서비스로 모델을 쓰는 유료 크레딧"
          },
          {
            "항목": "Cloud Agent",
            "프로젝트 설명": "대화와 파일을 저장하는 별도의 브라우저 제품"
          },
          {
            "항목": "팀 요금제",
            "프로젝트 설명": "요금 페이지 기준 좌석당 월 25달러. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "content": [
          "**README가 꼽는 일상 작업입니다.**"
        ],
        "items": [
          "자연어 설명이나 명세로 코드를 생성합니다.",
          "기존 코드를 리팩터링·디버깅하거나 문서를 작성합니다.",
          "Code, Architect, Ask, Debug, 사용자 지정 모드로 코드베이스에 대해 묻습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**다음은 문서에 나온 내용입니다.**"
        ],
        "items": [
          "첫 Ollama 요청의 메모리 부족: 콜드 스타트 때 예상보다 큰 컨텍스트를 잡을 수 있습니다. `ollama run`으로 미리 불러오거나 num_ctx를 고정하세요.",
          "LM Studio 무응답: 로컬 서버가 실행 중이어야 합니다. 개발자 로그를 안내하는 오류는 컨텍스트 길이를 조정하세요.",
          "명령 접두사로 `*` 허용: 설정 설명은 주의해서 쓰라고 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 모델을 쓰고 원격 측정을 끄면 코드는 컴퓨터를 벗어나지 않는다고 문서는 설명합니다.**"
        ],
        "items": [
          "[웹사이트 개인정보 처리방침](https://www.zoocode.dev/legal/privacy)은 게이트웨이, Cloud Agent, 원격 제어를 다루며 확장 단독보다 많은 데이터를 저장합니다.",
          "원격 제어를 켜면 작업 대화와 파일 내용이 7일간 저장된다고 해당 방침에 나옵니다.",
          "개인정보 파일에 따르면 마켓플레이스를 둘러보면 검색어와 확장 버전이 Zoo 서버로 전송됩니다.",
          "문서에 따르면 로컬 모델은 대형 클라우드 모델보다 약하거나 일부 기능이 없을 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Zoo Code와 대안 비교",
        "content": [
          "다음 에디터·터미널 에이전트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Zoo Code",
            "이럴 때 선택": "Roo Code를 썼거나 에디터에서 사용자 모드를 원할 때",
            "가격": "확장 무료, 추가 서비스 유료"
          },
          {
            "도구": "[Cline](/ko/power-local-llm/cline-review)",
            "이럴 때 선택": "VS Code용 자율 코딩 에이전트를 원할 때",
            "가격": "무료, Apache 2.0"
          },
          {
            "도구": "[Kilo Code](/ko/power-local-llm/kilo-code-review)",
            "이럴 때 선택": "VS Code, JetBrains, 터미널에서 같은 에이전트를 원할 때",
            "가격": "개인 무료, 유료 요금제"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "터미널 중심 에이전트를 선호할 때",
            "가격": "코어 무료, 호스팅 모델 유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Zoo Code는 무료인가요?",
            "a": "확장은 오픈소스이며 본인 키를 쓰면 무료입니다. 크레딧과 팀 요금제는 유료입니다."
          },
          {
            "q": "Zoo Code는 Roo Code와 같은 것인가요?",
            "a": "아닙니다. 관리자가 Roo Code 개발을 이어간다고 설명하는 별도 프로젝트입니다."
          },
          {
            "q": "오프라인에서 작동하나요?",
            "a": "Ollama나 LM Studio와 받아 둔 모델이 있으면 문서에 따르면 가능합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Zoo Code는 사용자 모드와 로컬 모델을 쓸 수 있는 오픈소스 에디터 에이전트를 원하는 사용자에게 맞습니다.",
          "비공개 코드를 다룬다면 원격 측정을 끄고 승인을 유지하며, 새 버전이 동의 방식인지 확인하세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Zoo Code 웹사이트](https://www.zoocode.dev/) — 제품 설명과 JetBrains 링크.",
          "[GitHub 저장소](https://github.com/Zoo-Code-Org/Zoo-Code) — README, 라이선스, 릴리스.",
          "[v3.104.1 개인정보 파일](https://github.com/Zoo-Code-Org/Zoo-Code/blob/v3.104.1/PRIVACY.md) — 원격 측정 기본값.",
          "[풀 리퀘스트 3185](https://github.com/Zoo-Code-Org/Zoo-Code/pull/3185) — 동의 방식 변경.",
          "[웹사이트 개인정보 처리방침](https://www.zoocode.dev/legal/privacy) — 게이트웨이, 클라우드, 운영사.",
          "[요금 페이지](https://www.zoocode.dev/pricing) — 요금제.",
          "[설치 문서](https://docs.zoocode.dev/getting-started/installing) — 설치 방법과 요구 버전.",
          "[자동 승인 문서](https://docs.zoocode.dev/features/auto-approving-actions) — 경고."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Cline 리뷰](/ko/power-local-llm/cline-review) — VS Code 자율 에이전트.",
          "[Kilo Code 리뷰](/ko/power-local-llm/kilo-code-review) — 에디터·터미널 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
