// Paca Review: self-hosted, open-source project board where AI agents work as team members (community project)
// Slug: paca-review
// Facts read 2026-12-25: paca-ai.org, github.com/Paca-AI/paca (README, getting-started, deploy README, database-schema doc, ACP bridge README, agent-runner provider.go at v0.24.0, security advisories, releases). No privacy policy found on the website. Not hands-on tested. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://paca-ai.org/",
    "nugget": {
      "angle": "security advisories fixed in v0.24.0",
      "fact": "The maintainers published eight security advisories on 23 December 2026, five rated high, that name 0.24.0 as the fixed version.",
      "sourceUrl": "https://github.com/Paca-AI/paca/security/advisories",
      "readDate": "2026-12-25"
    },
    "title": "Paca Review: Update to v0.24.0 for the Security Fixes",
    "seoTitle": "Paca Review: Update to v0.24.0 for Security Fixes",
    "intro": "[Paca](https://paca-ai.org/) is a free, Apache-2.0, self-hosted project board on which AI agents hold tasks next to people. Run version 0.24.0 or later: the maintainers published eight security advisories on 23 December 2026 that name it as the fixed version. This review rests on the website, repository and documentation; PromptQuorum has not installed or tested Paca.",
    "metaDescription": "Paca is a free self-hosted Scrum board with AI agents. Update to v0.24.0 for security fixes. Docker setup, local model options and limits checked.",
    "twitterDescription": "Paca review: self-hosted Scrum board with AI agents. Run v0.24.0 or later for security fixes. Sources read, not tested.",
    "audience": "Teams that want a self-hosted alternative to Jira or Trello with AI agents and need the security and model facts first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca review",
      "paca project management",
      "self-hosted jira alternative",
      "paca ai agents",
      "paca local llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca is a free, open-source, self-hosted project management platform where AI agents work on the same Scrum board as people.** Install or upgrade to v0.24.0 or later, because the maintainers’ security advisories name it as the version with the fixes.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Paca use a local model?",
        "answer": "Partly documented: agents accept a custom base URL, which the database documentation says can point to a local model, but there is no Ollama preset. Agents can also run through a coding tool on your own computer.",
        "bullets": [
          "Apache-2.0, self-hosted with Docker Compose or Helm; the project says there are no paid tiers.",
          "Latest release read: v0.24.0, published on 23 December 2026.",
          "No Ollama entry in the built-in model picker."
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
        "label": "Before You Install Paca",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Paca",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Paca Does",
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
            "text": "Paca is a self-hosted task board for teams in which AI agents can take on tickets like human members."
          },
          {
            "type": "plain-terms",
            "text": "You run it on your own server, create projects and tasks, and add agents that use a model you connect."
          }
        ],
        "items": [
          "Free and Apache-2.0; community project with sponsors.",
          "Eight security advisories dated 23 December 2026 are fixed in v0.24.0.",
          "The install script targets a Linux server with Docker; Kubernetes is also supported.",
          "Local models need a custom base URL or an agent tool on your machine."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Paca",
        "content": "**Start with v0.24.0 or later and set your own secrets.**",
        "items": [
          "Security: the [advisory list](https://github.com/Paca-AI/paca/security/advisories) shows eight entries published on 23 December 2026, five of them high, all naming 0.24.0 as fixed. Older releases have further advisories.",
          "Secrets: among the fixed issues, the production Compose file accepted known database and storage credentials. Generate your own.",
          "Manual setup: the [deploy guide](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) says that an empty ENCRYPTION_KEY stores agent API keys and plugin secrets in plain text.",
          "Remote access: the README says the Docker installer switches on a remote MCP endpoint by default when the public address allows it; set PACA_REMOTE_MCP=no to turn it off.",
          "Models: the [agent-runner source](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) leaves local Ollama out of the model picker."
        ],
        "note": "Read on 25 December 2026. Check the releases and advisories pages before you install."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Paca",
        "content": [
          "**Run the install script on a Linux server with Docker, or install the Helm chart on Kubernetes.** The commands are in the getting-started guide; a manual Docker Compose setup is also described."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://paca-ai.org)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/Paca-AI/paca)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "You need your own server. The pages we read state no minimum RAM."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Paca"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Paca": "v0.24.0"
          },
          {
            "Attribute": "Last updated",
            "Paca": "23 December 2026 (release v0.24.0); commits up to 25 December 2026"
          },
          {
            "Attribute": "Licence",
            "Paca": "Apache-2.0"
          },
          {
            "Attribute": "Platforms",
            "Paca": "Self-hosted on Linux with Docker, or Kubernetes; used in a browser"
          },
          {
            "Attribute": "Price",
            "Paca": "Free; the project says there are no paid tiers"
          },
          {
            "Attribute": "Maker",
            "Paca": "Paca community (non-profit project, per the maintainers)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Paca Does",
        "content": [
          "**Paca puts people and AI agents on one Scrumban board.** It covers tasks, sprints, documents, automations, plugins and role-based permissions.",
          "Agents can be assigned work, answer mentions and run in isolated containers. An MCP server lets outside assistants read and change the workspace."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Paca has three broad ways to run an agent.** The choice decides where your prompts go."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Built-in agent",
            "What the project says": "Runs in a container on your server with a provider, model, key and base URL you enter"
          },
          {
            "Item": "Local bridge",
            "What the project says": "Connects Claude Code, Codex, Gemini CLI, Goose, OpenCode or another agent tool on your computer"
          },
          {
            "Item": "CLI agent in an environment",
            "What the project says": "Drives a coding CLI you have logged into inside a container"
          },
          {
            "Item": "Local model",
            "What the project says": "Custom base URL, or a tool such as Goose or OpenCode set up with a local model"
          },
          {
            "Item": "Ollama preset",
            "What the project says": "None in the model picker"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The board and its database run on your own server, but agent prompts go to whatever model you connect.** A cloud model receives the task text you send it."
        ],
        "items": [
          "We found no privacy policy on the project website on 25 December 2026.",
          "We did not test a local model connection; the documentation describes it only briefly.",
          "The README feature list still names OpenHands for agents, while its architecture section names Goose.",
          "The project is young and released often, so read the release notes before upgrading."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca vs. Alternatives",
        "content": [
          "These agent tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Paca",
            "Pick it when": "You want a Scrum board where agents hold tasks",
            "Price": "Free; Apache 2.0"
          },
          {
            "Tool": "[Multica](/power-local-llm/multica-review)",
            "Pick it when": "You want to hand issues to several coding agents",
            "Price": "Free and paid options; source-available licence"
          },
          {
            "Tool": "[OpenHands](/power-local-llm/openhands-review)",
            "Pick it when": "You want a software agent rather than a board",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Goose](/power-local-llm/goose-review)",
            "Pick it when": "You want a single agent on your own computer",
            "Price": "Free; Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Paca free?",
            "a": "Yes. It is Apache-2.0 licensed and the project says there are no paid tiers. Server and model costs are yours."
          },
          {
            "q": "Which version should I install?",
            "a": "v0.24.0 or later, which the security advisories of 23 December 2026 name as fixed."
          },
          {
            "q": "Does Paca run on my laptop?",
            "a": "The documented install targets a Linux server with Docker; a local development setup is described separately."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Paca suits teams that want an open-source, self-hosted board with agents as members and can run a server.",
          "Upgrade to v0.24.0 or later, set your own secrets and do not expose it to the internet without checking the advisories."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Paca website](https://paca-ai.org/) — product description.",
          "[GitHub repository](https://github.com/Paca-AI/paca) — README, licence and releases.",
          "[Security advisories](https://github.com/Paca-AI/paca/security/advisories) — fixed versions.",
          "[Getting started](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — install paths.",
          "[Deploy guide](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — secrets and settings.",
          "[Local bridge guide](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — agent tools on your computer.",
          "[Model provider source](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — model picker."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Multica review](/power-local-llm/multica-review) — issue board for coding agents.",
          "[Goose review](/power-local-llm/goose-review) — local agent.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca Review: Sicherheitsfixes ab Version v0.24.0",
    "seoTitle": "Paca Review: Sicherheitsfixes erst ab Version v0.24.0",
    "intro": "[Paca](https://paca-ai.org/) ist ein kostenloses, selbst gehostetes Projektboard unter Apache-2.0, auf dem KI-Agenten neben Menschen Aufgaben übernehmen. Nutzen Sie Version 0.24.0 oder neuer: Die Betreuer veröffentlichten am 23. Dezember 2026 acht Sicherheitshinweise, die diese Version als korrigiert nennen. Grundlage sind Website, Repository und Dokumentation; PromptQuorum hat Paca nicht installiert oder getestet.",
    "metaDescription": "Paca ist ein freies, selbst gehostetes Scrum-Board mit KI-Agenten. Für Sicherheitsfixes auf v0.24.0 aktualisieren. Docker und lokale Modelle geprüft.",
    "twitterDescription": "Paca Review: selbst gehostetes Scrum-Board mit KI-Agenten. Für Sicherheitsfixes v0.24.0 oder neuer. Quellen gelesen, nicht getestet.",
    "audience": "Teams, die eine selbst gehostete Alternative zu Jira oder Trello mit KI-Agenten suchen und zuerst Sicherheit und Modelle klären wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca review",
      "paca projektmanagement",
      "jira alternative selbst hosten",
      "paca ki agenten",
      "paca lokale llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca ist eine freie, selbst gehostete Projektmanagement-Plattform, auf der KI-Agenten am selben Scrum-Board wie Menschen arbeiten.** Installieren oder aktualisieren Sie auf v0.24.0 oder neuer, denn die Sicherheitshinweise der Betreuer nennen diese Version als korrigiert.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Paca ein lokales Modell nutzen?",
        "answer": "Teilweise dokumentiert: Agenten nehmen eine eigene Basis-URL an, die laut Datenbankdokumentation auf ein lokales Modell zeigen kann; eine Ollama-Vorlage gibt es nicht. Agenten können auch über ein Coding-Werkzeug auf Ihrem Rechner laufen.",
        "bullets": [
          "Apache-2.0, selbst gehostet mit Docker Compose oder Helm; laut Projekt ohne Bezahltarife.",
          "Zuletzt gelesene Version: v0.24.0 vom 23. Dezember 2026.",
          "Kein Ollama-Eintrag in der eingebauten Modellauswahl."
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
        "label": "Bevor Sie Paca installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Paca bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Paca macht",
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
            "text": "Paca ist ein selbst gehostetes Aufgabenboard für Teams, in dem KI-Agenten Tickets wie menschliche Mitglieder übernehmen."
          },
          {
            "type": "plain-terms",
            "text": "Sie betreiben es auf Ihrem Server, legen Projekte und Aufgaben an und fügen Agenten mit einem verbundenen Modell hinzu."
          }
        ],
        "items": [
          "Kostenlos unter Apache-2.0; Gemeinschaftsprojekt mit Sponsoren.",
          "Acht Sicherheitshinweise vom 23. Dezember 2026 sind in v0.24.0 behoben.",
          "Das Installationsskript zielt auf einen Linux-Server mit Docker; Kubernetes geht auch.",
          "Lokale Modelle brauchen eine eigene Basis-URL oder ein Agentenwerkzeug auf Ihrem Rechner."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Paca installieren",
        "content": "**Starten Sie mit v0.24.0 oder neuer und setzen Sie eigene Geheimnisse.**",
        "items": [
          "Sicherheit: Die [Liste der Hinweise](https://github.com/Paca-AI/paca/security/advisories) zeigt acht Einträge vom 23. Dezember 2026, fünf davon hoch eingestuft, alle mit 0.24.0 als Korrektur. Für ältere Versionen gibt es weitere Hinweise.",
          "Zugangsdaten: Zu den behobenen Punkten zählt, dass die Produktions-Compose-Datei bekannte Datenbank- und Speicher-Passwörter akzeptierte. Erzeugen Sie eigene.",
          "Manuelle Einrichtung: Laut [Deploy-Anleitung](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) speichert ein leerer ENCRYPTION_KEY Agenten-API-Schlüssel und Plugin-Geheimnisse im Klartext.",
          "Fernzugriff: Laut README schaltet der Docker-Installer einen entfernten MCP-Zugang standardmäßig ein, wenn die öffentliche Adresse das erlaubt; PACA_REMOTE_MCP=no schaltet ihn ab.",
          "Modelle: Der [Quellcode des Agent-Runners](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) lässt lokales Ollama aus der Modellauswahl weg."
        ],
        "note": "Gelesen am 25. Dezember 2026. Prüfen Sie vor der Installation Releases und Sicherheitshinweise."
      },
      "getIt": {
        "id": "get-it",
        "title": "Paca bekommen",
        "content": [
          "**Führen Sie das Installationsskript auf einem Linux-Server mit Docker aus oder installieren Sie das Helm-Chart auf Kubernetes.** Die Befehle stehen im Getting-Started-Leitfaden; auch eine manuelle Docker-Compose-Einrichtung ist beschrieben."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://paca-ai.org)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/Paca-AI/paca)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "Sie brauchen einen eigenen Server. Die gelesenen Seiten nennen keinen Mindest-Arbeitsspeicher."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Paca"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Paca": "v0.24.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Paca": "23. Dezember 2026 (Version v0.24.0); Commits bis 25. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Paca": "Apache-2.0"
          },
          {
            "Merkmal": "Plattformen",
            "Paca": "Selbst gehostet unter Linux mit Docker oder Kubernetes; Nutzung im Browser"
          },
          {
            "Merkmal": "Preis",
            "Paca": "Kostenlos; laut Projekt ohne Bezahltarife"
          },
          {
            "Merkmal": "Entwickler",
            "Paca": "Paca-Community (laut Betreuern gemeinnütziges Projekt)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Paca macht",
        "content": [
          "**Paca bringt Menschen und KI-Agenten auf ein Scrumban-Board.** Dazu gehören Aufgaben, Sprints, Dokumente, Automationen, Plugins und rollenbasierte Rechte.",
          "Agenten erhalten Aufgaben, antworten auf Erwähnungen und laufen in isolierten Containern. Ein MCP-Server lässt externe Assistenten den Arbeitsbereich lesen und ändern."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Paca kennt drei Grundwege, einen Agenten zu betreiben.** Davon hängt ab, wohin Ihre Eingaben gehen."
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Eingebauter Agent",
            "Laut Projekt": "Läuft in einem Container auf Ihrem Server mit Anbieter, Modell, Schlüssel und Basis-URL Ihrer Wahl"
          },
          {
            "Angebot": "Lokale Brücke",
            "Laut Projekt": "Verbindet Claude Code, Codex, Gemini CLI, Goose, OpenCode oder ein anderes Agentenwerkzeug auf Ihrem Rechner"
          },
          {
            "Angebot": "CLI-Agent in einer Umgebung",
            "Laut Projekt": "Steuert ein Coding-CLI, in dem Sie im Container angemeldet sind"
          },
          {
            "Angebot": "Lokales Modell",
            "Laut Projekt": "Eigene Basis-URL oder ein Werkzeug wie Goose oder OpenCode mit lokalem Modell"
          },
          {
            "Angebot": "Ollama-Vorlage",
            "Laut Projekt": "Keine in der Modellauswahl"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Board und Datenbank laufen auf Ihrem Server, aber Agenten-Eingaben gehen an das verbundene Modell.** Ein Cloud-Modell erhält den Aufgabentext, den Sie senden."
        ],
        "items": [
          "Auf der Projektwebsite haben wir am 25. Dezember 2026 keine Datenschutzerklärung gefunden.",
          "Eine lokale Modellanbindung haben wir nicht getestet; die Dokumentation beschreibt sie nur knapp.",
          "Die Funktionsliste im README nennt für Agenten noch OpenHands, der Architekturteil Goose.",
          "Das Projekt ist jung und veröffentlicht häufig; lesen Sie vor Updates die Release-Notizen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca im Vergleich mit Alternativen",
        "content": [
          "Diese Agentenwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Paca",
            "Wählen, wenn": "Sie wollen ein Scrum-Board, auf dem Agenten Aufgaben halten",
            "Preis": "Kostenlos; Apache 2.0"
          },
          {
            "Werkzeug": "[Multica](/de/power-local-llm/multica-review)",
            "Wählen, wenn": "Sie wollen Issues an mehrere Coding-Agenten geben",
            "Preis": "Kostenlose und bezahlte Optionen; quelloffen einsehbare Lizenz"
          },
          {
            "Werkzeug": "[OpenHands](/de/power-local-llm/openhands-review)",
            "Wählen, wenn": "Sie wollen einen Software-Agenten statt eines Boards",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Goose](/de/power-local-llm/goose-review)",
            "Wählen, wenn": "Sie wollen einen einzelnen Agenten auf Ihrem Rechner",
            "Preis": "Kostenlos; Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Paca kostenlos?",
            "a": "Ja. Es steht unter Apache-2.0, und laut Projekt gibt es keine Bezahltarife. Server- und Modellkosten tragen Sie."
          },
          {
            "q": "Welche Version soll ich installieren?",
            "a": "v0.24.0 oder neuer, die die Sicherheitshinweise vom 23. Dezember 2026 als korrigiert nennen."
          },
          {
            "q": "Läuft Paca auf meinem Laptop?",
            "a": "Die dokumentierte Installation zielt auf einen Linux-Server mit Docker; ein lokales Entwicklungssetup ist separat beschrieben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Paca passt zu Teams, die ein quelloffenes, selbst gehostetes Board mit Agenten als Mitgliedern wollen und einen Server betreiben können.",
          "Aktualisieren Sie auf v0.24.0 oder neuer, setzen Sie eigene Geheimnisse und stellen Sie es nicht ohne Prüfung der Hinweise ins Internet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Paca-Website](https://paca-ai.org/) — Produktbeschreibung.",
          "[GitHub-Repository](https://github.com/Paca-AI/paca) — README, Lizenz und Releases.",
          "[Sicherheitshinweise](https://github.com/Paca-AI/paca/security/advisories) — korrigierte Versionen.",
          "[Getting Started](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — Installationswege.",
          "[Deploy-Anleitung](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — Geheimnisse und Einstellungen.",
          "[Anleitung zur lokalen Brücke](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — Agentenwerkzeuge auf Ihrem Rechner.",
          "[Quellcode der Modellanbieter](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — Modellauswahl."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Multica im Überblick](/de/power-local-llm/multica-review) — Issue-Board für Coding-Agenten.",
          "[Goose im Überblick](/de/power-local-llm/goose-review) — lokaler Agent.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca : passez à la v0.24.0 pour les correctifs",
    "seoTitle": "Paca : passez à la v0.24.0 pour les correctifs de sécurité",
    "intro": "[Paca](https://paca-ai.org/) est un tableau de projet gratuit, auto-hébergé, sous Apache-2.0, où des agents d’IA prennent des tâches aux côtés des personnes. Utilisez la version 0.24.0 ou ultérieure : les mainteneurs ont publié le 23 décembre 2026 huit avis de sécurité qui la désignent comme version corrigée. Cette fiche repose sur le site, le dépôt et la documentation ; PromptQuorum n’a ni installé ni testé Paca.",
    "metaDescription": "Paca, tableau Scrum gratuit et auto-hébergé avec agents d’IA. Passez à la v0.24.0 pour la sécurité. Docker, modèles locaux et limites vérifiés.",
    "twitterDescription": "Paca : tableau Scrum auto-hébergé avec agents d’IA. v0.24.0 ou plus pour les correctifs. Sources lues, non testé.",
    "audience": "Les équipes qui veulent une alternative auto-hébergée à Jira ou Trello avec des agents d’IA et les faits de sécurité d’abord.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca avis",
      "paca gestion de projet",
      "alternative jira auto-hébergée",
      "paca agents ia",
      "paca llm local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca est une plateforme de gestion de projet gratuite, open source et auto-hébergée où des agents d’IA travaillent sur le même tableau Scrum que les personnes.** Installez ou mettez à jour en v0.24.0 ou plus, car les avis de sécurité des mainteneurs la désignent comme version corrigée.",
    "quickAnswerTop": {
      "fr": {
        "question": "Paca peut-il utiliser un modèle local ?",
        "answer": "Documenté en partie : les agents acceptent une URL de base personnalisée qui, selon la documentation de la base de données, peut viser un modèle local, mais il n’y a pas de préréglage Ollama. Un agent peut aussi passer par un outil de code sur votre ordinateur.",
        "bullets": [
          "Apache-2.0, auto-hébergé avec Docker Compose ou Helm ; selon le projet, aucune offre payante.",
          "Dernière version lue : v0.24.0, publiée le 23 décembre 2026.",
          "Pas d’entrée Ollama dans le sélecteur de modèles intégré."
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
        "label": "Avant d’installer Paca",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Paca",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Paca",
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
            "text": "Paca est un tableau de tâches auto-hébergé où des agents d’IA prennent des tickets comme des membres humains."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’exécutez sur votre serveur, créez projets et tâches et ajoutez des agents avec un modèle relié."
          }
        ],
        "items": [
          "Gratuit sous Apache-2.0 ; projet communautaire avec des sponsors.",
          "Huit avis de sécurité du 23 décembre 2026 sont corrigés en v0.24.0.",
          "Le script d’installation vise un serveur Linux avec Docker ; Kubernetes est aussi pris en charge.",
          "Les modèles locaux demandent une URL de base ou un outil d’agent sur votre machine."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Paca",
        "content": "**Partez de la v0.24.0 ou plus et définissez vos propres secrets.**",
        "items": [
          "Sécurité : la [liste des avis](https://github.com/Paca-AI/paca/security/advisories) montre huit entrées publiées le 23 décembre 2026, dont cinq élevées, toutes corrigées en 0.24.0. D’autres avis visent des versions plus anciennes.",
          "Identifiants : parmi les points corrigés, le fichier Compose de production acceptait des mots de passe connus de base de données et de stockage. Générez les vôtres.",
          "Installation manuelle : selon le [guide de déploiement](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md), une ENCRYPTION_KEY vide laisse les clés d’API des agents et les secrets des extensions en clair.",
          "Accès à distance : selon le README, l’installateur Docker active par défaut un point MCP distant quand l’adresse publique le permet ; PACA_REMOTE_MCP=no le désactive.",
          "Modèles : le [code de l’agent-runner](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) exclut Ollama local du sélecteur."
        ],
        "note": "Consulté le 25 décembre 2026. Vérifiez versions et avis avant d’installer."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Paca",
        "content": [
          "**Lancez le script d’installation sur un serveur Linux avec Docker, ou installez le chart Helm sur Kubernetes.** Les commandes figurent dans le guide de démarrage ; une installation manuelle avec Docker Compose est aussi décrite."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://paca-ai.org)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/Paca-AI/paca)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "Il faut votre propre serveur. Les pages lues n’indiquent aucune mémoire minimale."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Paca"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Paca": "v0.24.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Paca": "23 décembre 2026 (version v0.24.0) ; commits jusqu’au 25 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Paca": "Apache-2.0"
          },
          {
            "Critère": "Plateformes",
            "Paca": "Auto-hébergé sous Linux avec Docker ou Kubernetes ; usage dans le navigateur"
          },
          {
            "Critère": "Prix",
            "Paca": "Gratuit ; selon le projet, aucune offre payante"
          },
          {
            "Critère": "Éditeur",
            "Paca": "Communauté Paca (projet à but non lucratif selon les mainteneurs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Paca",
        "content": [
          "**Paca réunit personnes et agents d’IA sur un tableau Scrumban.** Il gère tâches, sprints, documents, automatisations, extensions et droits par rôle.",
          "Les agents reçoivent des tâches, répondent aux mentions et s’exécutent dans des conteneurs isolés. Un serveur MCP permet à des assistants externes de lire et modifier l’espace."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Paca propose trois grandes façons de faire tourner un agent.** Ce choix détermine où partent vos demandes."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Agent intégré",
            "Selon le projet": "S’exécute dans un conteneur sur votre serveur avec fournisseur, modèle, clé et URL de base saisis par vous"
          },
          {
            "Élément": "Passerelle locale",
            "Selon le projet": "Relie Claude Code, Codex, Gemini CLI, Goose, OpenCode ou un autre outil sur votre ordinateur"
          },
          {
            "Élément": "Agent CLI en environnement",
            "Selon le projet": "Pilote un CLI de code auquel vous êtes connecté dans un conteneur"
          },
          {
            "Élément": "Modèle local",
            "Selon le projet": "URL de base personnalisée, ou un outil comme Goose ou OpenCode réglé sur un modèle local"
          },
          {
            "Élément": "Préréglage Ollama",
            "Selon le projet": "Aucun dans le sélecteur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le tableau et sa base tournent sur votre serveur, mais les demandes des agents vont au modèle relié.** Un modèle cloud reçoit le texte de la tâche envoyé."
        ],
        "items": [
          "Au 25 décembre 2026, nous n’avons trouvé aucune politique de confidentialité sur le site du projet.",
          "Nous n’avons pas testé de modèle local ; la documentation le décrit brièvement.",
          "La liste des fonctions du README nomme encore OpenHands pour les agents, la partie architecture Goose.",
          "Le projet est jeune et publie souvent ; lisez les notes de version avant de mettre à jour."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca face aux alternatives",
        "content": [
          "Ces outils d’agents figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Paca",
            "À choisir si": "Vous voulez un tableau Scrum où les agents détiennent des tâches",
            "Prix": "Gratuit ; Apache 2.0"
          },
          {
            "Outil": "[Multica](/fr/power-local-llm/multica-review)",
            "À choisir si": "Vous voulez confier des tickets à plusieurs agents de code",
            "Prix": "Options gratuites et payantes ; licence à source disponible"
          },
          {
            "Outil": "[OpenHands](/fr/power-local-llm/openhands-review)",
            "À choisir si": "Vous voulez un agent logiciel plutôt qu’un tableau",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Goose](/fr/power-local-llm/goose-review)",
            "À choisir si": "Vous voulez un seul agent sur votre ordinateur",
            "Prix": "Gratuit ; Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Paca est-il gratuit ?",
            "a": "Oui. Il est sous Apache-2.0 et le projet indique n’avoir aucune offre payante. Serveur et modèle restent à votre charge."
          },
          {
            "q": "Quelle version installer ?",
            "a": "La v0.24.0 ou plus, désignée comme corrigée par les avis du 23 décembre 2026."
          },
          {
            "q": "Paca tourne-t-il sur mon portable ?",
            "a": "L’installation documentée vise un serveur Linux avec Docker ; une mise en place de développement local est décrite à part."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Paca convient aux équipes qui veulent un tableau open source auto-hébergé avec des agents membres et peuvent gérer un serveur.",
          "Passez à la v0.24.0 ou plus, définissez vos secrets et ne l’exposez pas à Internet sans vérifier les avis."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Paca](https://paca-ai.org/) — description du produit.",
          "[Dépôt GitHub](https://github.com/Paca-AI/paca) — README, licence et versions.",
          "[Avis de sécurité](https://github.com/Paca-AI/paca/security/advisories) — versions corrigées.",
          "[Guide de démarrage](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — installation.",
          "[Guide de déploiement](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — secrets et réglages.",
          "[Guide de la passerelle locale](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — outils sur votre ordinateur.",
          "[Code des fournisseurs de modèles](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — sélecteur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Fiche Multica](/fr/power-local-llm/multica-review) — tableau de tickets pour agents de code.",
          "[Fiche Goose](/fr/power-local-llm/goose-review) — agent local.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca: actualiza a v0.24.0 por sus parches de seguridad",
    "seoTitle": "Paca: actualiza a la v0.24.0 por los parches de seguridad",
    "intro": "[Paca](https://paca-ai.org/) es un tablero de proyectos gratuito, autoalojado y con licencia Apache-2.0 en el que agentes de IA asumen tareas junto a personas. Usa la versión 0.24.0 o posterior: el 23 de diciembre de 2026 los responsables publicaron ocho avisos de seguridad que la señalan como versión corregida. Este análisis se basa en la web, el repositorio y la documentación; PromptQuorum no ha instalado ni probado Paca.",
    "metaDescription": "Paca, tablero Scrum gratuito y autoalojado con agentes de IA. Actualiza a v0.24.0 por seguridad. Docker, modelos locales y límites revisados.",
    "twitterDescription": "Paca: tablero Scrum autoalojado con agentes de IA. v0.24.0 o superior por seguridad. Fuentes leídas, sin probar.",
    "audience": "Equipos que buscan una alternativa autoalojada a Jira o Trello con agentes de IA y quieren antes los datos de seguridad.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca análisis",
      "paca gestión de proyectos",
      "alternativa a jira autoalojada",
      "paca agentes ia",
      "paca llm local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca es una plataforma de gestión de proyectos gratuita, de código abierto y autoalojada donde agentes de IA trabajan en el mismo tablero Scrum que las personas.** Instala o actualiza a la v0.24.0 o posterior, porque los avisos de seguridad la señalan como versión corregida.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Paca usar un modelo local?",
        "answer": "Documentado en parte: los agentes aceptan una URL base propia que, según la documentación de la base de datos, puede apuntar a un modelo local, pero no hay ajuste previo de Ollama. También pueden funcionar con una herramienta de código en tu equipo.",
        "bullets": [
          "Apache-2.0, autoalojado con Docker Compose o Helm; según el proyecto, sin planes de pago.",
          "Última versión leída: v0.24.0, publicada el 23 de diciembre de 2026.",
          "No hay entrada de Ollama en el selector de modelos integrado."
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
        "label": "Antes de instalar Paca",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Paca",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Paca",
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
            "text": "Paca es un tablero de tareas autoalojado en el que agentes de IA asumen tickets como miembros humanos."
          },
          {
            "type": "plain-terms",
            "text": "Lo ejecutas en tu servidor, creas proyectos y tareas y añades agentes con un modelo conectado."
          }
        ],
        "items": [
          "Gratis con Apache-2.0; proyecto comunitario con patrocinadores.",
          "Ocho avisos de seguridad del 23 de diciembre de 2026 se corrigen en v0.24.0.",
          "El script de instalación apunta a un servidor Linux con Docker; también hay Kubernetes.",
          "Los modelos locales requieren una URL base propia o una herramienta de agente en tu equipo."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Paca",
        "content": "**Empieza con la v0.24.0 o posterior y define tus propios secretos.**",
        "items": [
          "Seguridad: la [lista de avisos](https://github.com/Paca-AI/paca/security/advisories) muestra ocho entradas del 23 de diciembre de 2026, cinco altas, todas corregidas en 0.24.0. Hay más avisos para versiones anteriores.",
          "Credenciales: entre lo corregido, el archivo Compose de producción aceptaba contraseñas conocidas de base de datos y almacenamiento. Genera las tuyas.",
          "Instalación manual: según la [guía de despliegue](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md), una ENCRYPTION_KEY vacía guarda las claves de API de los agentes y los secretos de complementos en texto plano.",
          "Acceso remoto: según el README, el instalador Docker activa por defecto un punto MCP remoto si la dirección pública lo permite; PACA_REMOTE_MCP=no lo desactiva.",
          "Modelos: el [código del agent-runner](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) deja Ollama local fuera del selector."
        ],
        "note": "Consultado el 25 de diciembre de 2026. Revisa versiones y avisos antes de instalar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Paca",
        "content": [
          "**Ejecuta el script de instalación en un servidor Linux con Docker o instala el chart de Helm en Kubernetes.** Los comandos están en la guía de inicio; también se describe una instalación manual con Docker Compose."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://paca-ai.org)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/Paca-AI/paca)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "Necesitas tu propio servidor. Las páginas leídas no indican memoria mínima."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Paca"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Paca": "v0.24.0"
          },
          {
            "Atributo": "Última actualización",
            "Paca": "23 de diciembre de 2026 (versión v0.24.0); commits hasta el 25 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Paca": "Apache-2.0"
          },
          {
            "Atributo": "Plataformas",
            "Paca": "Autoalojado en Linux con Docker o Kubernetes; se usa en el navegador"
          },
          {
            "Atributo": "Precio",
            "Paca": "Gratis; según el proyecto, sin planes de pago"
          },
          {
            "Atributo": "Desarrollador",
            "Paca": "Comunidad Paca (proyecto sin ánimo de lucro según sus responsables)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Paca",
        "content": [
          "**Paca reúne a personas y agentes de IA en un tablero Scrumban.** Incluye tareas, sprints, documentos, automatizaciones, complementos y permisos por rol.",
          "Los agentes reciben tareas, responden menciones y se ejecutan en contenedores aislados. Un servidor MCP permite a asistentes externos leer y cambiar el espacio de trabajo."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Paca ofrece tres formas principales de ejecutar un agente.** De ello depende adónde van tus peticiones."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Agente integrado",
            "Según el proyecto": "Se ejecuta en un contenedor de tu servidor con proveedor, modelo, clave y URL base que tú indicas"
          },
          {
            "Elemento": "Puente local",
            "Según el proyecto": "Conecta Claude Code, Codex, Gemini CLI, Goose, OpenCode u otra herramienta en tu equipo"
          },
          {
            "Elemento": "Agente CLI en un entorno",
            "Según el proyecto": "Maneja un CLI de código en el que has iniciado sesión dentro de un contenedor"
          },
          {
            "Elemento": "Modelo local",
            "Según el proyecto": "URL base propia, o una herramienta como Goose u OpenCode configurada con un modelo local"
          },
          {
            "Elemento": "Ajuste previo de Ollama",
            "Según el proyecto": "Ninguno en el selector"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El tablero y su base de datos se ejecutan en tu servidor, pero las peticiones de los agentes van al modelo conectado.** Un modelo en la nube recibe el texto de la tarea que envíes."
        ],
        "items": [
          "El 25 de diciembre de 2026 no encontramos política de privacidad en la web del proyecto.",
          "No hemos probado un modelo local; la documentación lo describe brevemente.",
          "La lista de funciones del README aún menciona OpenHands para los agentes; la sección de arquitectura, Goose.",
          "El proyecto es joven y publica a menudo; lee las notas antes de actualizar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca frente a las alternativas",
        "content": [
          "Estas herramientas de agentes también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Paca",
            "Elígela si": "Quieres un tablero Scrum donde los agentes tengan tareas",
            "Precio": "Gratis; Apache 2.0"
          },
          {
            "Herramienta": "[Multica](/es/power-local-llm/multica-review)",
            "Elígela si": "Quieres repartir incidencias entre varios agentes de código",
            "Precio": "Opciones gratis y de pago; licencia de código disponible"
          },
          {
            "Herramienta": "[OpenHands](/es/power-local-llm/openhands-review)",
            "Elígela si": "Quieres un agente de software, no un tablero",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Goose](/es/power-local-llm/goose-review)",
            "Elígela si": "Quieres un solo agente en tu equipo",
            "Precio": "Gratis; Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Paca?",
            "a": "Sí. Tiene licencia Apache-2.0 y el proyecto dice que no hay planes de pago. El servidor y el modelo corren de tu cuenta."
          },
          {
            "q": "¿Qué versión instalo?",
            "a": "La v0.24.0 o posterior, señalada como corregida por los avisos del 23 de diciembre de 2026."
          },
          {
            "q": "¿Funciona Paca en mi portátil?",
            "a": "La instalación documentada apunta a un servidor Linux con Docker; el entorno de desarrollo local se describe aparte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Paca encaja con equipos que quieren un tablero de código abierto autoalojado con agentes como miembros y pueden mantener un servidor.",
          "Actualiza a la v0.24.0 o posterior, define tus secretos y no lo expongas a internet sin revisar los avisos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Paca](https://paca-ai.org/) — descripción del producto.",
          "[Repositorio en GitHub](https://github.com/Paca-AI/paca) — README, licencia y versiones.",
          "[Avisos de seguridad](https://github.com/Paca-AI/paca/security/advisories) — versiones corregidas.",
          "[Guía de inicio](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — instalación.",
          "[Guía de despliegue](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — secretos y ajustes.",
          "[Guía del puente local](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — herramientas en tu equipo.",
          "[Código de proveedores de modelos](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — selector."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Multica](/es/power-local-llm/multica-review) — tablero de incidencias para agentes.",
          "[Análisis de Goose](/es/power-local-llm/goose-review) — agente local.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca: atualize para v0.24.0 pelas correções de segurança",
    "seoTitle": "Paca: atualize para a v0.24.0 pelas correções de segurança",
    "intro": "O [Paca](https://paca-ai.org/) é um quadro de projetos gratuito, auto-hospedado e sob Apache-2.0, em que agentes de IA assumem tarefas ao lado de pessoas. Use a versão 0.24.0 ou mais nova: em 23 de dezembro de 2026 os mantenedores publicaram oito avisos de segurança que a indicam como corrigida. Esta análise usa o site, o repositório e a documentação; a PromptQuorum não instalou nem testou o Paca.",
    "metaDescription": "Paca é um quadro Scrum grátis e auto-hospedado com agentes de IA. Atualize para v0.24.0 por segurança. Docker, modelos locais e limites conferidos.",
    "twitterDescription": "Paca: quadro Scrum auto-hospedado com agentes de IA. v0.24.0 ou superior por segurança. Fontes lidas, sem teste.",
    "audience": "Equipes que querem uma alternativa auto-hospedada ao Jira ou Trello com agentes de IA e precisam antes dos fatos de segurança.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca análise",
      "paca gestão de projetos",
      "alternativa ao jira auto-hospedada",
      "paca agentes de ia",
      "paca llm local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Paca é uma plataforma de gestão de projetos gratuita, de código aberto e auto-hospedada em que agentes de IA trabalham no mesmo quadro Scrum que as pessoas.** Instale ou atualize para a v0.24.0 ou mais nova, pois os avisos de segurança a indicam como corrigida.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Paca usa modelo local?",
        "answer": "Documentado em parte: os agentes aceitam uma URL base própria que, segundo a documentação do banco de dados, pode apontar para um modelo local, mas não há predefinição para Ollama. Eles também podem rodar por uma ferramenta de código no seu computador.",
        "bullets": [
          "Apache-2.0, auto-hospedado com Docker Compose ou Helm; segundo o projeto, sem planos pagos.",
          "Última versão lida: v0.24.0, publicada em 23 de dezembro de 2026.",
          "Sem entrada do Ollama no seletor de modelos embutido."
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
        "label": "Antes de instalar o Paca",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Paca",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Paca faz",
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
            "text": "O Paca é um quadro de tarefas auto-hospedado em que agentes de IA assumem tickets como membros humanos."
          },
          {
            "type": "plain-terms",
            "text": "Você roda no seu servidor, cria projetos e tarefas e adiciona agentes com um modelo conectado."
          }
        ],
        "items": [
          "Grátis sob Apache-2.0; projeto comunitário com patrocinadores.",
          "Oito avisos de segurança de 23 de dezembro de 2026 são corrigidos na v0.24.0.",
          "O script de instalação mira um servidor Linux com Docker; há também Kubernetes.",
          "Modelos locais exigem URL base própria ou uma ferramenta de agente na sua máquina."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Paca",
        "content": "**Comece na v0.24.0 ou mais nova e defina seus próprios segredos.**",
        "items": [
          "Segurança: a [lista de avisos](https://github.com/Paca-AI/paca/security/advisories) mostra oito entradas de 23 de dezembro de 2026, cinco altas, todas corrigidas na 0.24.0. Há outros avisos para versões anteriores.",
          "Credenciais: entre as correções, o arquivo Compose de produção aceitava senhas conhecidas de banco de dados e armazenamento. Gere as suas.",
          "Instalação manual: segundo o [guia de implantação](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md), uma ENCRYPTION_KEY vazia grava chaves de API dos agentes e segredos de plugins em texto puro.",
          "Acesso remoto: segundo o README, o instalador Docker liga por padrão um ponto MCP remoto quando o endereço público permite; PACA_REMOTE_MCP=no desliga.",
          "Modelos: o [código do agent-runner](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) deixa o Ollama local fora do seletor."
        ],
        "note": "Consultado em 25 de dezembro de 2026. Confira releases e avisos antes de instalar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Paca",
        "content": [
          "**Rode o script de instalação em um servidor Linux com Docker ou instale o chart Helm no Kubernetes.** Os comandos estão no guia inicial; há também instalação manual com Docker Compose."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://paca-ai.org)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/Paca-AI/paca)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "Você precisa de um servidor próprio. As páginas lidas não informam memória mínima."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Paca"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Paca": "v0.24.0"
          },
          {
            "Atributo": "Última atualização",
            "Paca": "23 de dezembro de 2026 (versão v0.24.0); commits até 25 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Paca": "Apache-2.0"
          },
          {
            "Atributo": "Plataformas",
            "Paca": "Auto-hospedado em Linux com Docker ou Kubernetes; uso no navegador"
          },
          {
            "Atributo": "Preço",
            "Paca": "Grátis; segundo o projeto, sem planos pagos"
          },
          {
            "Atributo": "Desenvolvedor",
            "Paca": "Comunidade Paca (projeto sem fins lucrativos, segundo os mantenedores)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Paca faz",
        "content": [
          "**O Paca põe pessoas e agentes de IA no mesmo quadro Scrumban.** Há tarefas, sprints, documentos, automações, plugins e permissões por função.",
          "Os agentes recebem tarefas, respondem menções e rodam em contêineres isolados. Um servidor MCP permite que assistentes externos leiam e alterem o espaço."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Paca tem três formas principais de rodar um agente.** A escolha define para onde vão seus pedidos."
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Agente embutido",
            "Segundo o projeto": "Roda em um contêiner no seu servidor com provedor, modelo, chave e URL base informados por você"
          },
          {
            "Item": "Ponte local",
            "Segundo o projeto": "Conecta Claude Code, Codex, Gemini CLI, Goose, OpenCode ou outra ferramenta no seu computador"
          },
          {
            "Item": "Agente CLI em ambiente",
            "Segundo o projeto": "Comanda um CLI de código em que você fez login dentro de um contêiner"
          },
          {
            "Item": "Modelo local",
            "Segundo o projeto": "URL base própria, ou uma ferramenta como Goose ou OpenCode com modelo local"
          },
          {
            "Item": "Predefinição do Ollama",
            "Segundo o projeto": "Nenhuma no seletor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O quadro e o banco de dados rodam no seu servidor, mas os pedidos dos agentes vão para o modelo conectado.** Um modelo em nuvem recebe o texto da tarefa enviado."
        ],
        "items": [
          "Em 25 de dezembro de 2026 não encontramos política de privacidade no site do projeto.",
          "Não testamos um modelo local; a documentação o descreve de forma breve.",
          "A lista de recursos do README ainda cita OpenHands para os agentes; a seção de arquitetura, Goose.",
          "O projeto é novo e publica com frequência; leia as notas antes de atualizar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca x alternativas",
        "content": [
          "Estas ferramentas de agentes também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Paca",
            "Escolha quando": "Você quer um quadro Scrum em que agentes têm tarefas",
            "Preço": "Grátis; Apache 2.0"
          },
          {
            "Ferramenta": "[Multica](/pt/power-local-llm/multica-review)",
            "Escolha quando": "Você quer distribuir issues entre vários agentes de código",
            "Preço": "Opções grátis e pagas; licença de código disponível"
          },
          {
            "Ferramenta": "[OpenHands](/pt/power-local-llm/openhands-review)",
            "Escolha quando": "Você quer um agente de software, não um quadro",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Goose](/pt/power-local-llm/goose-review)",
            "Escolha quando": "Você quer um único agente no seu computador",
            "Preço": "Grátis; Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Paca é grátis?",
            "a": "Sim. É Apache-2.0 e o projeto diz não ter planos pagos. Servidor e modelo ficam por sua conta."
          },
          {
            "q": "Que versão instalar?",
            "a": "A v0.24.0 ou mais nova, indicada como corrigida pelos avisos de 23 de dezembro de 2026."
          },
          {
            "q": "O Paca roda no meu notebook?",
            "a": "A instalação documentada mira um servidor Linux com Docker; o ambiente de desenvolvimento local é descrito à parte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Paca combina com equipes que querem um quadro de código aberto auto-hospedado com agentes como membros e conseguem manter um servidor.",
          "Atualize para a v0.24.0 ou mais nova, defina seus segredos e não o exponha à internet sem conferir os avisos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Paca](https://paca-ai.org/) — descrição do produto.",
          "[Repositório no GitHub](https://github.com/Paca-AI/paca) — README, licença e versões.",
          "[Avisos de segurança](https://github.com/Paca-AI/paca/security/advisories) — versões corrigidas.",
          "[Guia inicial](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — instalação.",
          "[Guia de implantação](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — segredos e ajustes.",
          "[Guia da ponte local](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — ferramentas no seu computador.",
          "[Código dos provedores de modelos](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — seletor."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Multica](/pt/power-local-llm/multica-review) — quadro de issues para agentes.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — agente local.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca：v0.24.0への更新でセキュリティ修正",
    "seoTitle": "Paca：セキュリティ修正のためv0.24.0へ更新",
    "intro": "[Paca](https://paca-ai.org/)は、AIエージェントが人と並んでタスクを持つ、Apache-2.0の無料セルフホスト型プロジェクトボードです。0.24.0以降を使ってください。開発チームは2026年12月23日に8件のセキュリティ勧告を公開し、0.24.0を修正版としています。本ページは公式サイト、リポジトリ、ドキュメントに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "PacaはAIエージェントが参加する無料のセルフホスト型スクラムボードです。安全のためv0.24.0へ更新を。Docker、ローカルモデル、制限を確認。",
    "twitterDescription": "Paca：AIエージェント参加型のセルフホストボード。v0.24.0以降を推奨。出典確認のみ、未テスト。",
    "audience": "JiraやTrelloの代わりにAIエージェント付きのセルフホスト型を探し、まず安全性とモデルを知りたいチーム。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca レビュー",
      "paca プロジェクト管理",
      "jira 代替 セルフホスト",
      "paca aiエージェント",
      "paca ローカルllm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pacaは、AIエージェントが人と同じスクラムボードで働く、無料のオープンソース・セルフホスト型プロジェクト管理基盤です。**開発チームの勧告が修正版としているため、v0.24.0以降を導入または更新してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Pacaはローカルモデルを使えますか？",
        "answer": "一部のみ記載されています。エージェントは独自のベースURLを指定でき、データベース文書はローカルモデルにも使えるとしていますが、Ollamaの項目はありません。自分のPCのコーディングツール経由でも動かせます。",
        "bullets": [
          "Apache-2.0。Docker ComposeかHelmでセルフホストし、有料プランはないとしています。",
          "確認した最新版は2026年12月23日公開のv0.24.0です。",
          "内蔵のモデル選択にOllamaはありません。"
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
        "label": "Pacaをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Pacaの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Pacaでできること",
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
            "text": "Pacaは、AIエージェントが人と同じようにチケットを担当する、セルフホスト型のチーム向けタスクボードです。"
          },
          {
            "type": "plain-terms",
            "text": "自分のサーバーで動かし、プロジェクトとタスクを作り、モデルを接続したエージェントを追加します。"
          }
        ],
        "items": [
          "Apache-2.0で無料の、スポンサー付きコミュニティプロジェクト。",
          "2026年12月23日の勧告8件はv0.24.0で修正されています。",
          "導入スクリプトはDockerのあるLinuxサーバー向けで、Kubernetesにも対応します。",
          "ローカルモデルは独自ベースURLか、手元のエージェントツールが必要です。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Pacaをインストールする前に",
        "content": "**v0.24.0以降から始め、独自の秘密情報を設定してください。**",
        "items": [
          "安全性：[勧告一覧](https://github.com/Paca-AI/paca/security/advisories)には2026年12月23日公開の8件（うち高5件）があり、すべて0.24.0で修正とされます。古い版には他の勧告もあります。",
          "認証情報：修正点には、本番用Composeが既知のデータベース・ストレージのパスワードを受け付けた問題が含まれます。自分で生成してください。",
          "手動導入：[デプロイ手順](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md)によると、ENCRYPTION_KEYが空だとエージェントのAPIキーやプラグインの秘密情報が平文で保存されます。",
          "遠隔アクセス：READMEによると、公開アドレスが条件を満たすとDockerインストーラーは遠隔MCPを標準で有効にします。PACA_REMOTE_MCP=noで無効にできます。",
          "モデル：[agent-runnerのソース](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go)は、ローカルのOllamaをモデル選択から除いています。"
        ],
        "note": "2026年12月25日に確認しました。導入前にリリースと勧告を確認してください。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Pacaの入手方法",
        "content": [
          "**DockerのあるLinuxサーバーで導入スクリプトを実行するか、KubernetesにHelmチャートを入れます。**コマンドは入門ガイドにあり、Docker Composeでの手動手順もあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://paca-ai.org)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Paca-AI/paca)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "自分のサーバーが必要です。確認したページに最低メモリの記載はありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Paca"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Paca": "v0.24.0"
          },
          {
            "項目": "最終更新",
            "Paca": "2026年12月23日（v0.24.0公開）。コミットは2026年12月25日まで"
          },
          {
            "項目": "ライセンス",
            "Paca": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Paca": "DockerのあるLinuxかKubernetesでセルフホスト。ブラウザーで利用"
          },
          {
            "項目": "価格",
            "Paca": "無料。有料プランはないとしています"
          },
          {
            "項目": "開発元",
            "Paca": "Pacaコミュニティ（開発チームによると非営利）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Pacaでできること",
        "content": [
          "**Pacaは人とAIエージェントを1つのスクラムバンボードに並べます。**タスク、スプリント、文書、自動化、プラグイン、役割ベースの権限を備えます。",
          "エージェントは作業を受け、メンションに応答し、隔離コンテナで動きます。MCPサーバーで外部アシスタントが読み書きできます。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**エージェントの動かし方は大きく3つあります。**依頼内容の送り先はこの選択で決まります。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "内蔵エージェント",
            "プロジェクトの説明": "提供元、モデル、キー、ベースURLを指定し、自分のサーバーのコンテナで実行"
          },
          {
            "項目": "ローカルブリッジ",
            "プロジェクトの説明": "手元のClaude Code、Codex、Gemini CLI、Goose、OpenCodeなどを接続"
          },
          {
            "項目": "環境内のCLIエージェント",
            "プロジェクトの説明": "コンテナでログインしたコーディングCLIを操作"
          },
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "独自ベースURL、またはローカルモデルを設定したGooseやOpenCode"
          },
          {
            "項目": "Ollamaの項目",
            "プロジェクトの説明": "モデル選択にはありません"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ボードとデータベースは自分のサーバーで動きますが、エージェントの依頼は接続したモデルに送られます。**クラウドモデルには送ったタスク本文が届きます。"
        ],
        "items": [
          "2026年12月25日時点で、公式サイトにプライバシーポリシーは見つかりませんでした。",
          "ローカルモデル接続は試していません。文書の説明は簡潔です。",
          "READMEの機能一覧はエージェントにOpenHandsを、構成の節はGooseを挙げています。",
          "新しいプロジェクトで更新が頻繁なため、更新前にリリースノートを読んでください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pacaと代替ツール",
        "content": [
          "次のエージェントツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Paca",
            "向いている場合": "エージェントがタスクを持つスクラムボードが欲しい",
            "価格": "無料、Apache 2.0"
          },
          {
            "ツール": "[Multica](/ja/power-local-llm/multica-review)",
            "向いている場合": "複数のコーディングエージェントに課題を渡したい",
            "価格": "無料と有料あり。ソース公開型ライセンス"
          },
          {
            "ツール": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "向いている場合": "ボードではなくソフトウェアエージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Goose](/ja/power-local-llm/goose-review)",
            "向いている場合": "自分のPCで単独のエージェントを使いたい",
            "価格": "無料、Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Pacaは無料ですか？",
            "a": "はい。Apache-2.0で、有料プランはないとしています。サーバーとモデルの費用は利用者負担です。"
          },
          {
            "q": "どの版を入れるべきですか？",
            "a": "2026年12月23日の勧告が修正版とするv0.24.0以降です。"
          },
          {
            "q": "ノートPCで動きますか？",
            "a": "記載の導入手順はDockerのあるLinuxサーバー向けで、ローカル開発環境は別に説明されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Pacaは、エージェントをメンバーにできるオープンソースのセルフホストボードを求め、サーバーを運用できるチームに向きます。",
          "v0.24.0以降に更新し、独自の秘密情報を設定し、勧告を確認せずにインターネットへ公開しないでください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Paca公式サイト](https://paca-ai.org/) — 製品説明。",
          "[GitHubリポジトリ](https://github.com/Paca-AI/paca) — README、ライセンス、リリース。",
          "[セキュリティ勧告](https://github.com/Paca-AI/paca/security/advisories) — 修正版。",
          "[入門ガイド](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — 導入方法。",
          "[デプロイ手順](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — 秘密情報と設定。",
          "[ローカルブリッジの説明](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — 手元のツール。",
          "[モデル提供元のソース](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — モデル選択。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Multicaの紹介](/ja/power-local-llm/multica-review) — コーディングエージェント向け課題ボード。",
          "[Gooseの紹介](/ja/power-local-llm/goose-review) — ローカルエージェント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca：请升级到 v0.24.0 以获得安全修复",
    "seoTitle": "Paca 评测：请升级到 v0.24.0 获得安全修复",
    "intro": "[Paca](https://paca-ai.org/) 是一款免费、自托管、采用 Apache-2.0 许可的项目看板，AI 智能体与成员一起认领任务。请使用 0.24.0 或更高版本：维护者于2026年12月23日发布了八条安全公告，均指明该版本为修复版。本页依据官网、代码仓库和文档编写；PromptQuorum 未安装或测试过 Paca。",
    "metaDescription": "Paca 是带 AI 智能体的免费自托管 Scrum 看板。为获得安全修复，请升级到 v0.24.0。本文核对 Docker 部署、本地模型支持方式和主要限制。",
    "twitterDescription": "Paca：带 AI 智能体的自托管看板，请使用 v0.24.0 或更高版本。仅阅读资料，未实测。",
    "audience": "想用带 AI 智能体的自托管方案替代 Jira 或 Trello、并需先了解安全与模型情况的团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca 评测",
      "paca 项目管理",
      "jira 自托管替代",
      "paca ai 智能体",
      "paca 本地模型"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca 是免费开源的自托管项目管理平台，AI 智能体与人在同一个 Scrum 看板上工作。**请安装或升级到 v0.24.0 或更高版本，维护者的安全公告将其列为修复版。",
    "quickAnswerTop": {
      "zh": {
        "question": "Paca 能用本地模型吗？",
        "answer": "文档仅部分说明：智能体可填写自定义基础 URL，数据库文档称可指向本地模型，但没有 Ollama 预设。智能体也可通过你电脑上的编程工具运行。",
        "bullets": [
          "Apache-2.0，用 Docker Compose 或 Helm 自托管；项目称没有付费版。",
          "读取到的最新版本为2026年12月23日发布的 v0.24.0。",
          "内置模型选择器中没有 Ollama。"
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
        "label": "安装 Paca 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Paca",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Paca 能做什么",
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
            "text": "Paca 是一款自托管团队任务看板，AI 智能体可以像成员一样认领工单。"
          },
          {
            "type": "plain-terms",
            "text": "在自己的服务器上运行，创建项目和任务，再添加接入模型的智能体。"
          }
        ],
        "items": [
          "Apache-2.0 免费开源，是有赞助方的社区项目。",
          "2026年12月23日的八条安全公告已在 v0.24.0 修复。",
          "安装脚本面向装有 Docker 的 Linux 服务器，也支持 Kubernetes。",
          "本地模型需要自定义基础 URL，或你电脑上的智能体工具。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Paca 之前",
        "content": "**请从 v0.24.0 或更高版本开始，并设置自己的密钥。**",
        "items": [
          "安全：[公告列表](https://github.com/Paca-AI/paca/security/advisories)显示2026年12月23日发布八条（其中五条高危），均以 0.24.0 为修复版；更旧版本还有其他公告。",
          "凭据：修复内容包括生产环境 Compose 文件接受已知的数据库和存储密码。请自行生成。",
          "手动安装：[部署指南](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md)称 ENCRYPTION_KEY 为空时，智能体 API 密钥和插件机密会以明文保存。",
          "远程访问：README 称当公开地址符合条件时，Docker 安装脚本默认开启远程 MCP；设置 PACA_REMOTE_MCP=no 可关闭。",
          "模型：[agent-runner 源码](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go)未把本地 Ollama 列入模型选择器。"
        ],
        "note": "读取于2026年12月25日。安装前请查看发布页和安全公告。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Paca",
        "content": [
          "**在装有 Docker 的 Linux 服务器上运行安装脚本，或在 Kubernetes 上安装 Helm chart。**命令见入门指南，也说明了手动使用 Docker Compose 的方式。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://paca-ai.org)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Paca-AI/paca)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "需要自备服务器。已读页面未给出最低内存要求。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Paca"
        ],
        "rows": [
          {
            "属性": "版本",
            "Paca": "v0.24.0"
          },
          {
            "属性": "最后更新",
            "Paca": "2026年12月23日（发布 v0.24.0）；提交记录至2026年12月25日"
          },
          {
            "属性": "许可证",
            "Paca": "Apache-2.0"
          },
          {
            "属性": "平台",
            "Paca": "在装有 Docker 的 Linux 或 Kubernetes 上自托管；浏览器使用"
          },
          {
            "属性": "价格",
            "Paca": "免费；项目称没有付费版"
          },
          {
            "属性": "开发者",
            "Paca": "Paca 社区（维护者称为非营利项目）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Paca 能做什么",
        "content": [
          "**Paca 让成员和 AI 智能体共用一个 Scrumban 看板。**包含任务、冲刺、文档、自动化、插件和基于角色的权限。",
          "智能体可接任务、回应提及，并在隔离容器中运行。MCP 服务器让外部助手读写工作区。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**运行智能体主要有三种方式。**选择决定你的请求发往何处。"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "内置智能体",
            "项目说明": "在你服务器的容器中运行，需填写服务商、模型、密钥和基础 URL"
          },
          {
            "项目": "本地桥接",
            "项目说明": "连接你电脑上的 Claude Code、Codex、Gemini CLI、Goose、OpenCode 等工具"
          },
          {
            "项目": "环境中的 CLI 智能体",
            "项目说明": "驱动你在容器内登录过的编程 CLI"
          },
          {
            "项目": "本地模型",
            "项目说明": "自定义基础 URL，或配置了本地模型的 Goose、OpenCode 等工具"
          },
          {
            "项目": "Ollama 预设",
            "项目说明": "模型选择器中没有"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**看板和数据库运行在你的服务器上，但智能体请求会发给所接入的模型。**云端模型会收到你发送的任务文本。"
        ],
        "items": [
          "截至2026年12月25日，我们未在项目官网找到隐私政策。",
          "我们未测试本地模型连接，文档说明很简略。",
          "README 的功能列表仍写智能体用 OpenHands，架构部分则写 Goose。",
          "项目较新、发布频繁，升级前请阅读版本说明。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca 与替代工具",
        "content": [
          "以下智能体工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Paca",
            "适合场景": "想要智能体认领任务的 Scrum 看板",
            "价格": "免费；Apache 2.0"
          },
          {
            "工具": "[Multica](/zh/power-local-llm/multica-review)",
            "适合场景": "想把议题分给多个编程智能体",
            "价格": "有免费和付费方案；源码可见许可证"
          },
          {
            "工具": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "适合场景": "需要软件智能体而非看板",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Goose](/zh/power-local-llm/goose-review)",
            "适合场景": "只想在自己电脑上用一个智能体",
            "价格": "免费；Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Paca 免费吗？",
            "a": "免费。采用 Apache-2.0，项目称没有付费版。服务器和模型费用自理。"
          },
          {
            "q": "应安装哪个版本？",
            "a": "v0.24.0 或更高版本，2026年12月23日的公告将其列为修复版。"
          },
          {
            "q": "Paca 能在笔记本上运行吗？",
            "a": "文档中的安装方式面向装有 Docker 的 Linux 服务器；本地开发环境另有说明。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Paca 适合想要开源自托管看板、让智能体当成员并能维护服务器的团队。",
          "请升级到 v0.24.0 或更高版本，设置自己的密钥，未核对公告前不要暴露到公网。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Paca 官网](https://paca-ai.org/) — 产品介绍。",
          "[GitHub 仓库](https://github.com/Paca-AI/paca) — README、许可证与版本。",
          "[安全公告](https://github.com/Paca-AI/paca/security/advisories) — 修复版本。",
          "[入门指南](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — 安装方式。",
          "[部署指南](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — 密钥与设置。",
          "[本地桥接说明](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — 电脑上的工具。",
          "[模型服务商源码](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — 模型选择器。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Multica 介绍](/zh/power-local-llm/multica-review) — 编程智能体议题看板。",
          "[Goose 介绍](/zh/power-local-llm/goose-review) — 本地智能体。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca: حدّث إلى v0.24.0 لإصلاحات الأمان",
    "seoTitle": "مراجعة Paca: حدّث إلى v0.24.0 من أجل إصلاحات الأمان",
    "intro": "[Paca](https://paca-ai.org/) لوحة مشاريع مجانية مستضافة ذاتيًا برخصة Apache-2.0، يتولى فيها وكلاء الذكاء الاصطناعي مهامًا إلى جانب البشر. استخدم الإصدار 0.24.0 أو أحدث: فقد نشر القائمون في 23 ديسمبر 2026 ثمانية تنبيهات أمنية تذكره إصدارًا مُصلَحًا. تستند هذه المراجعة إلى الموقع والمستودع والتوثيق؛ ولم تثبّت PromptQuorum الأداة أو تختبرها.",
    "metaDescription": "Paca لوحة سكرم مجانية مستضافة ذاتيًا مع وكلاء ذكاء اصطناعي. حدّث إلى v0.24.0 للأمان. فحص Docker والنماذج المحلية والقيود.",
    "twitterDescription": "Paca: لوحة سكرم مستضافة ذاتيًا مع وكلاء. استخدم v0.24.0 أو أحدث. قراءة للمصادر دون اختبار.",
    "audience": "فرق تريد بديلًا مستضافًا ذاتيًا عن Jira أو Trello مع وكلاء ذكاء اصطناعي وتحتاج أولًا إلى حقائق الأمان والنماذج.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "مراجعة paca",
      "إدارة المشاريع paca",
      "بديل jira مستضاف ذاتيا",
      "وكلاء paca",
      "paca نموذج محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca منصة إدارة مشاريع مجانية مفتوحة المصدر ومستضافة ذاتيًا يعمل فيها وكلاء الذكاء الاصطناعي على لوحة سكرم نفسها مع البشر.** ثبّت أو حدّث إلى v0.24.0 أو أحدث، فالتنبيهات الأمنية تذكره إصدارًا مُصلَحًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Paca استخدام نموذج محلي؟",
        "answer": "موثّق جزئيًا: يقبل الوكيل عنوان URL أساسيًا مخصصًا، ويقول توثيق قاعدة البيانات إنه قد يشير إلى نموذج محلي، لكن لا يوجد إعداد جاهز لـ Ollama. ويمكن تشغيل الوكيل عبر أداة برمجة على حاسوبك.",
        "bullets": [
          "رخصة Apache-2.0 واستضافة ذاتية بـ Docker Compose أو Helm؛ يقول المشروع إنه بلا خطط مدفوعة.",
          "أحدث إصدار قرأناه: v0.24.0، نُشر في 23 ديسمبر 2026.",
          "لا يوجد Ollama في منتقي النماذج المدمج."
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
        "label": "قبل تثبيت Paca",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Paca",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Paca",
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
            "text": "Paca لوحة مهام مستضافة ذاتيًا للفرق يتولى فيها وكلاء الذكاء الاصطناعي التذاكر كأعضاء بشريين."
          },
          {
            "type": "plain-terms",
            "text": "تشغّلها على خادمك، وتنشئ المشاريع والمهام، وتضيف وكلاء مرتبطين بنموذج."
          }
        ],
        "items": [
          "مجانية برخصة Apache-2.0؛ مشروع مجتمعي له رعاة.",
          "أُصلحت في v0.24.0 ثمانية تنبيهات أمنية بتاريخ 23 ديسمبر 2026.",
          "برنامج التثبيت موجّه لخادم Linux مع Docker، وتُدعم Kubernetes أيضًا.",
          "تتطلب النماذج المحلية عنوان URL مخصصًا أو أداة وكيل على جهازك."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Paca",
        "content": "**ابدأ بالإصدار v0.24.0 أو أحدث وعيّن أسرارك الخاصة.**",
        "items": [
          "الأمان: تُظهر [قائمة التنبيهات](https://github.com/Paca-AI/paca/security/advisories) ثمانية بنود نُشرت في 23 ديسمبر 2026، خمسة منها عالية، وكلها تذكر 0.24.0 إصلاحًا. وللإصدارات الأقدم تنبيهات أخرى.",
          "بيانات الدخول: من المشكلات المُصلَحة أن ملف Compose للإنتاج كان يقبل كلمات مرور معروفة لقاعدة البيانات والتخزين. أنشئ كلماتك.",
          "التثبيت اليدوي: يقول [دليل النشر](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) إن ترك ENCRYPTION_KEY فارغًا يحفظ مفاتيح API للوكلاء وأسرار الإضافات نصًا صريحًا.",
          "الوصول عن بُعد: بحسب README يفعّل مثبّت Docker نقطة MCP بعيدة افتراضيًا إذا سمح العنوان العام؛ وتُعطَّل بـ PACA_REMOTE_MCP=no.",
          "النماذج: يستبعد [مصدر agent-runner](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) نموذج Ollama المحلي من منتقي النماذج."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026. راجع صفحتي الإصدارات والتنبيهات قبل التثبيت."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Paca",
        "content": [
          "**شغّل برنامج التثبيت على خادم Linux مع Docker، أو ثبّت مخطط Helm على Kubernetes.** الأوامر في دليل البدء، ويوصف فيه أيضًا إعداد يدوي بـ Docker Compose."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://paca-ai.org)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/Paca-AI/paca)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "تحتاج إلى خادم خاص. لا تذكر الصفحات التي قرأناها حدًا أدنى للذاكرة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Paca"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Paca": "v0.24.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "Paca": "23 ديسمبر 2026 (الإصدار v0.24.0)؛ تعديلات حتى 25 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Paca": "Apache-2.0"
          },
          {
            "الخاصية": "المنصات",
            "Paca": "استضافة ذاتية على Linux مع Docker أو Kubernetes؛ استخدام عبر المتصفح"
          },
          {
            "الخاصية": "السعر",
            "Paca": "مجاني؛ يقول المشروع إنه بلا خطط مدفوعة"
          },
          {
            "الخاصية": "المطوّر",
            "Paca": "مجتمع Paca (مشروع غير ربحي بحسب القائمين عليه)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Paca",
        "content": [
          "**يجمع Paca البشر ووكلاء الذكاء الاصطناعي على لوحة Scrumban واحدة.** ويشمل المهام والسبرنتات والمستندات والأتمتة والإضافات والصلاحيات حسب الدور.",
          "يتلقى الوكلاء المهام ويردّون على الإشارات ويعملون في حاويات معزولة. ويتيح خادم MCP لمساعدين خارجيين القراءة والتعديل."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**هناك ثلاث طرق رئيسية لتشغيل الوكيل.** ويحدد الاختيار وجهة طلباتك."
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "الوكيل المدمج",
            "ما يقوله المشروع": "يعمل في حاوية على خادمك بمزوّد ونموذج ومفتاح وعنوان أساسي تدخلها"
          },
          {
            "العنصر": "الجسر المحلي",
            "ما يقوله المشروع": "يربط Claude Code وCodex وGemini CLI وGoose وOpenCode أو أداة أخرى على حاسوبك"
          },
          {
            "العنصر": "وكيل CLI في بيئة",
            "ما يقوله المشروع": "يقود أداة برمجة سجّلت الدخول إليها داخل حاوية"
          },
          {
            "العنصر": "النموذج المحلي",
            "ما يقوله المشروع": "عنوان أساسي مخصص، أو أداة مثل Goose أو OpenCode مضبوطة على نموذج محلي"
          },
          {
            "العنصر": "إعداد Ollama الجاهز",
            "ما يقوله المشروع": "غير موجود في منتقي النماذج"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تعمل اللوحة وقاعدة البيانات على خادمك، لكن طلبات الوكلاء تذهب إلى النموذج المرتبط.** ويستلم النموذج السحابي نص المهمة الذي ترسله."
        ],
        "items": [
          "لم نجد في 25 ديسمبر 2026 سياسة خصوصية على موقع المشروع.",
          "لم نختبر اتصالًا بنموذج محلي، والتوثيق يصفه باختصار.",
          "لا تزال قائمة الميزات في README تذكر OpenHands للوكلاء، بينما يذكر قسم البنية Goose.",
          "المشروع حديث ويصدر كثيرًا، فاقرأ ملاحظات الإصدار قبل التحديث."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca مقارنةً بالبدائل",
        "content": [
          "أدوات الوكلاء التالية مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Paca",
            "اختره عندما": "تريد لوحة سكرم يتولى فيها الوكلاء المهام",
            "السعر": "مجاني؛ Apache 2.0"
          },
          {
            "الأداة": "[Multica](/ar/power-local-llm/multica-review)",
            "اختره عندما": "تريد توزيع المشكلات على عدة وكلاء برمجة",
            "السعر": "خيارات مجانية ومدفوعة؛ رخصة مصدر متاح"
          },
          {
            "الأداة": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "اختره عندما": "تريد وكيلًا برمجيًا لا لوحة",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Goose](/ar/power-local-llm/goose-review)",
            "اختره عندما": "تريد وكيلًا واحدًا على حاسوبك",
            "السعر": "مجاني؛ Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Paca مجاني؟",
            "a": "نعم. رخصته Apache-2.0 ويقول المشروع إنه بلا خطط مدفوعة. تكلفة الخادم والنموذج عليك."
          },
          {
            "q": "أي إصدار أثبّت؟",
            "a": "v0.24.0 أو أحدث، وتذكره تنبيهات 23 ديسمبر 2026 إصدارًا مُصلَحًا."
          },
          {
            "q": "هل يعمل Paca على حاسوبي المحمول؟",
            "a": "التثبيت الموثّق موجّه لخادم Linux مع Docker، ويوصف إعداد التطوير المحلي منفصلًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Paca الفرق التي تريد لوحة مفتوحة المصدر مستضافة ذاتيًا يكون الوكلاء أعضاء فيها ويمكنها إدارة خادم.",
          "حدّث إلى v0.24.0 أو أحدث، وعيّن أسرارك، ولا تعرضه على الإنترنت دون مراجعة التنبيهات."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Paca](https://paca-ai.org/) — وصف المنتج.",
          "[مستودع GitHub](https://github.com/Paca-AI/paca) — README والرخصة والإصدارات.",
          "[التنبيهات الأمنية](https://github.com/Paca-AI/paca/security/advisories) — الإصدارات المُصلَحة.",
          "[دليل البدء](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — طرق التثبيت.",
          "[دليل النشر](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — الأسرار والإعدادات.",
          "[دليل الجسر المحلي](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — الأدوات على حاسوبك.",
          "[مصدر مزوّدي النماذج](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — منتقي النماذج."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Multica](/ar/power-local-llm/multica-review) — لوحة مشكلات لوكلاء البرمجة.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل محلي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Paca: 보안 수정을 위해 v0.24.0으로 업데이트",
    "seoTitle": "Paca 리뷰: 보안 수정을 위해 v0.24.0으로 업데이트",
    "intro": "[Paca](https://paca-ai.org/)는 AI 에이전트가 사람과 함께 작업을 맡는 Apache-2.0 무료 자체 호스팅 프로젝트 보드입니다. 0.24.0 이상을 사용하세요. 관리자는 2026년 12월 23일에 보안 권고 8건을 게시했고 이 버전을 수정판으로 명시했습니다. 이 글은 웹사이트, 저장소, 문서를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Paca는 AI 에이전트가 참여하는 무료 자체 호스팅 스크럼 보드입니다. 보안 수정을 위해 v0.24.0으로 업데이트하세요. Docker와 로컬 모델 확인.",
    "twitterDescription": "Paca: AI 에이전트가 있는 자체 호스팅 보드. v0.24.0 이상을 쓰세요. 테스트하지 않았습니다.",
    "audience": "Jira나 Trello 대신 AI 에이전트가 있는 자체 호스팅 도구를 찾고 보안과 모델 사실이 먼저 필요한 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "paca review",
    "targetKeywords": [
      "paca 리뷰",
      "paca 프로젝트 관리",
      "jira 자체 호스팅 대안",
      "paca ai 에이전트",
      "paca 로컬 llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paca는 AI 에이전트가 사람과 같은 스크럼 보드에서 일하는 무료 오픈소스 자체 호스팅 프로젝트 관리 플랫폼입니다.** 관리자의 보안 권고가 수정판으로 명시한 v0.24.0 이상을 설치하거나 업데이트하세요.",
    "quickAnswerTop": {
      "ko": {
        "question": "Paca는 로컬 모델을 쓸 수 있나요?",
        "answer": "일부만 문서화되어 있습니다. 에이전트는 사용자 지정 기본 URL을 받으며 데이터베이스 문서는 로컬 모델도 가리킬 수 있다고 하지만 Ollama 프리셋은 없습니다. 내 컴퓨터의 코딩 도구를 통해서도 실행할 수 있습니다.",
        "bullets": [
          "Apache-2.0, Docker Compose나 Helm으로 자체 호스팅. 프로젝트는 유료 요금제가 없다고 합니다.",
          "확인한 최신 버전은 2026년 12월 23일에 공개된 v0.24.0입니다.",
          "내장 모델 선택기에 Ollama 항목이 없습니다."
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
        "label": "Paca 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Paca 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Paca의 기능",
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
            "text": "Paca는 AI 에이전트가 팀원처럼 티켓을 맡는 자체 호스팅 작업 보드입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 서버에서 실행해 프로젝트와 작업을 만들고 모델을 연결한 에이전트를 추가합니다."
          }
        ],
        "items": [
          "Apache-2.0 무료. 후원사가 있는 커뮤니티 프로젝트.",
          "2026년 12월 23일 보안 권고 8건은 v0.24.0에서 수정되었습니다.",
          "설치 스크립트는 Docker가 있는 Linux 서버용이며 Kubernetes도 지원합니다.",
          "로컬 모델은 사용자 지정 기본 URL이나 내 컴퓨터의 에이전트 도구가 필요합니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Paca 설치 전에",
        "content": "**v0.24.0 이상으로 시작하고 자체 비밀값을 설정하세요.**",
        "items": [
          "보안: [권고 목록](https://github.com/Paca-AI/paca/security/advisories)에는 2026년 12월 23일에 게시된 8건(높음 5건)이 있고 모두 0.24.0을 수정판으로 명시합니다. 이전 버전에는 다른 권고도 있습니다.",
          "자격 증명: 수정된 문제 중에는 운영용 Compose 파일이 알려진 데이터베이스·저장소 비밀번호를 받아들인 것이 있습니다. 직접 생성하세요.",
          "수동 설치: [배포 안내](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md)에 따르면 ENCRYPTION_KEY가 비어 있으면 에이전트 API 키와 플러그인 비밀값이 평문으로 저장됩니다.",
          "원격 접속: README에 따르면 공개 주소가 조건을 충족하면 Docker 설치 프로그램이 원격 MCP를 기본으로 켭니다. PACA_REMOTE_MCP=no로 끕니다.",
          "모델: [agent-runner 소스](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go)는 로컬 Ollama를 모델 선택기에서 제외합니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 설치 전에 릴리스와 권고 페이지를 확인하세요."
      },
      "getIt": {
        "id": "get-it",
        "title": "Paca 받기",
        "content": [
          "**Docker가 있는 Linux 서버에서 설치 스크립트를 실행하거나 Kubernetes에 Helm 차트를 설치합니다.** 명령은 시작 안내에 있으며 Docker Compose 수동 설치도 설명되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://paca-ai.org)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Paca-AI/paca)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Paca-AI/paca/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/Paca-AI/paca/blob/master/LICENSE)"
          }
        ],
        "note": "자체 서버가 필요합니다. 확인한 페이지에는 최소 메모리 기준이 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Paca"
        ],
        "rows": [
          {
            "속성": "버전",
            "Paca": "v0.24.0"
          },
          {
            "속성": "마지막 업데이트",
            "Paca": "2026년 12월 23일 (v0.24.0 공개), 커밋은 2026년 12월 25일까지"
          },
          {
            "속성": "라이선스",
            "Paca": "Apache-2.0"
          },
          {
            "속성": "플랫폼",
            "Paca": "Docker가 있는 Linux 또는 Kubernetes에서 자체 호스팅, 브라우저 사용"
          },
          {
            "속성": "가격",
            "Paca": "무료. 프로젝트는 유료 요금제가 없다고 합니다"
          },
          {
            "속성": "개발사",
            "Paca": "Paca 커뮤니티 (관리자에 따르면 비영리 프로젝트)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Paca의 기능",
        "content": [
          "**Paca는 사람과 AI 에이전트를 하나의 스크럼밴 보드에 둡니다.** 작업, 스프린트, 문서, 자동화, 플러그인, 역할 기반 권한을 제공합니다.",
          "에이전트는 작업을 받고 멘션에 답하며 격리된 컨테이너에서 실행됩니다. MCP 서버로 외부 도우미가 작업 공간을 읽고 바꿉니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**에이전트를 실행하는 방식은 크게 세 가지입니다.** 선택에 따라 요청이 가는 곳이 달라집니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "내장 에이전트",
            "프로젝트 설명": "제공업체, 모델, 키, 기본 URL을 입력해 내 서버의 컨테이너에서 실행"
          },
          {
            "항목": "로컬 브리지",
            "프로젝트 설명": "내 컴퓨터의 Claude Code, Codex, Gemini CLI, Goose, OpenCode 등을 연결"
          },
          {
            "항목": "환경 내 CLI 에이전트",
            "프로젝트 설명": "컨테이너에서 로그인한 코딩 CLI를 구동"
          },
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "사용자 지정 기본 URL, 또는 로컬 모델을 설정한 Goose·OpenCode"
          },
          {
            "항목": "Ollama 프리셋",
            "프로젝트 설명": "모델 선택기에 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**보드와 데이터베이스는 내 서버에서 돌지만 에이전트 요청은 연결한 모델로 갑니다.** 클라우드 모델은 보낸 작업 내용을 받습니다."
        ],
        "items": [
          "2026년 12월 25일 기준 프로젝트 웹사이트에서 개인정보 처리방침을 찾지 못했습니다.",
          "로컬 모델 연결은 테스트하지 않았으며 문서 설명이 간략합니다.",
          "README 기능 목록은 에이전트에 OpenHands를, 아키텍처 절은 Goose를 적고 있습니다.",
          "신생 프로젝트로 릴리스가 잦으니 업데이트 전 릴리스 노트를 읽으세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Paca와 대안 비교",
        "content": [
          "다음 에이전트 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Paca",
            "이럴 때 선택": "에이전트가 작업을 맡는 스크럼 보드를 원할 때",
            "가격": "무료, Apache 2.0"
          },
          {
            "도구": "[Multica](/ko/power-local-llm/multica-review)",
            "이럴 때 선택": "여러 코딩 에이전트에 이슈를 나눌 때",
            "가격": "무료·유료 옵션, 소스 공개 라이선스"
          },
          {
            "도구": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "이럴 때 선택": "보드가 아닌 소프트웨어 에이전트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Goose](/ko/power-local-llm/goose-review)",
            "이럴 때 선택": "내 컴퓨터에서 단일 에이전트를 원할 때",
            "가격": "무료, Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Paca는 무료인가요?",
            "a": "네. Apache-2.0이며 프로젝트는 유료 요금제가 없다고 합니다. 서버와 모델 비용은 본인 부담입니다."
          },
          {
            "q": "어떤 버전을 설치해야 하나요?",
            "a": "2026년 12월 23일 권고가 수정판으로 명시한 v0.24.0 이상입니다."
          },
          {
            "q": "노트북에서 실행되나요?",
            "a": "문서의 설치 방식은 Docker가 있는 Linux 서버용이며 로컬 개발 환경은 따로 설명되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Paca는 에이전트를 팀원으로 두는 오픈소스 자체 호스팅 보드를 원하고 서버를 운영할 수 있는 팀에 맞습니다.",
          "v0.24.0 이상으로 업데이트하고 자체 비밀값을 설정하며 권고를 확인하기 전에는 인터넷에 공개하지 마세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Paca 웹사이트](https://paca-ai.org/) — 제품 설명.",
          "[GitHub 저장소](https://github.com/Paca-AI/paca) — README, 라이선스, 릴리스.",
          "[보안 권고](https://github.com/Paca-AI/paca/security/advisories) — 수정 버전.",
          "[시작 안내](https://github.com/Paca-AI/paca/blob/master/docs/guides/getting-started.md) — 설치 방법.",
          "[배포 안내](https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md) — 비밀값과 설정.",
          "[로컬 브리지 안내](https://github.com/Paca-AI/paca/blob/v0.24.0/apps/acp-bridge/README.md) — 내 컴퓨터의 도구.",
          "[모델 제공업체 소스](https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go) — 모델 선택기."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Multica 리뷰](/ko/power-local-llm/multica-review) — 코딩 에이전트 이슈 보드.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — 로컬 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
