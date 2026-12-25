// jcode Review: open-source terminal coding agent, by 1jehuang
// Slug: jcode-review. Sources read 2026-12-25 (no hands-on testing): the GitHub repository only (README, TELEMETRY.md, docs, source files,
// release v1.11.7, issues). jcode.sh is linked as the official website but its robots rules disallow Anthropic agents, so its pages are not used.
// Software is free (MIT); no prices in the text.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://github.com/1jehuang/jcode",
    "nugget": {
      "angle": "telemetry on by default",
      "fact": "TELEMETRY.md says ordinary usage telemetry is opt-out, the receiving server adds a two-letter country code, and jcode telemetry disable, JCODE_NO_TELEMETRY=1 or DO_NOT_TRACK=1 turn it off.",
      "sourceUrl": "https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "jcode Review: Telemetry Is On Until You Turn It Off",
    "seoTitle": "jcode Review: Telemetry Is On Until You Turn It Off",
    "intro": "[jcode](https://jcode.sh/) is a free, MIT-licensed coding agent for the terminal by the developer 1jehuang, built to run several agent sessions through one shared background process. It works with hosted providers and with local servers such as Ollama and LM Studio. This review is based on the GitHub repository, including its documentation and source files; PromptQuorum has not installed or tested jcode.",
    "metaDescription": "jcode is a terminal coding agent with Ollama and LM Studio support. Usage telemetry is on until disabled, and memory recall uses a hosted service.",
    "twitterDescription": "jcode is a free terminal coding agent. Check the telemetry switch, the memory service and the command gate before you use it.",
    "audience": "Developers who want several coding agents side by side in a terminal and want to know what is sent off their computer.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "jcode review",
      "jcode coding agent",
      "jcode ollama",
      "jcode telemetry",
      "jcode install",
      "claude code alternative open source"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode is a free, open-source terminal coding agent that can run many sessions, including with local models.** **The point to check first: usage telemetry is on until you switch it off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does jcode work with local models?",
        "answer": "Yes. The source lists Ollama and LM Studio as local OpenAI-compatible endpoints that need no API key. Hosted providers need their own login or key.",
        "bullets": [
          "Ollama is expected on port 11434.",
          "LM Studio is expected on port 1234.",
          "Memory recall still needs a hosted decision service."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is jcode?",
        "anchor": "what-is-jcode"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode is a coding agent that runs in the terminal and can coordinate several agents in one repository."
          },
          {
            "type": "plain-terms",
            "text": "You ask it to change code, it reads files and runs commands with the model you connect, and you can run more sessions next to each other."
          }
        ],
        "items": [
          "License: MIT; model subscriptions or API use are billed by the provider.",
          "Version 1.11.7, released on 19 December 2026; code commits followed on 24 December 2026.",
          "Installers for macOS, Linux and Windows; release files also include FreeBSD.",
          "Telemetry is opt-out; full transcript sharing is off unless you enable it.",
          "Destructive shell commands are checked, but this is not a sandbox."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the GitHub repository, read on 25 December 2026. PromptQuorum has not installed or tested jcode."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install jcode",
        "content": "**Set telemetry and decide what the agent may touch before your first session.**",
        "items": [
          "Telemetry: [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) describes opt-out usage statistics with a random install ID, plus a country code added by the server. Run jcode telemetry disable or set JCODE_NO_TELEMETRY=1.",
          "Opt-in data: your provider account email and full transcripts are only sent if you enable those choices in the [telemetry settings](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md).",
          "Memory: memory is [enabled by default](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). Recall sends stored memories to a [hosted decision service](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md) when a supported account or key is configured.",
          "Commands: the source code describes a [check for destructive shell commands](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs). Some are refused, others are held until the model gives a justification. Its authors say it is not a sandbox.",
          "Known issue: an open report says the check can [wrongly block a delete command](https://github.com/1jehuang/jcode/issues/932) that redirects error output."
        ],
        "note": "These points come from the repository as read on 25 December 2026 and can change."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "What Is jcode?",
        "content": [
          "**jcode is a coding agent written for the terminal, with a background server that several sessions share.** When two agents edit the same repository, the server can tell one that a file it read has changed.",
          "The project reports 62.02 MiB of memory for ten headless sessions in its own scripted test of 20 December 2026. The code is in [1jehuang/jcode](https://github.com/1jehuang/jcode)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Use the [official website](https://jcode.sh/) or the [latest release](https://github.com/1jehuang/jcode/releases/tag/v1.11.7).**"
        ],
        "columns": [
          "Source",
          "Where"
        ],
        "rows": [
          {
            "Source": "Official website",
            "Where": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "Source": "macOS and Linux",
            "Where": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "Source": "Windows (PowerShell)",
            "Where": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "Source": "Release files",
            "Where": "[GitHub releases](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "Source": "Source code",
            "Where": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "Read an install script before piping it to a shell."
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "**The repository documents these functions.**"
        ],
        "items": [
          "Several sessions through one shared server, with agents that can spawn helpers.",
          "Claude and Codex sign-ins, API keys and many other providers.",
          "Local endpoints: [Ollama and LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) are built in as choices.",
          "MCP servers over stdio, Streamable HTTP and legacy HTTP with server-sent events.",
          "Session resume, inline images in the terminal and video input with certain models."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Interface",
          "License",
          "When it fits better"
        ],
        "rows": [
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Interface": "CLI, Desktop",
            "License": "MIT",
            "When it fits better": "A terminal or desktop agent with a broad choice of model providers."
          },
          {
            "Tool": "[Aider](/power-local-llm/aider-review)",
            "Interface": "CLI",
            "License": "Apache-2.0",
            "When it fits better": "Git-centred pair programming with multi-file diffs."
          },
          {
            "Tool": "[Goose](/power-local-llm/goose-review)",
            "Interface": "Desktop, CLI",
            "License": "Apache-2.0",
            "When it fits better": "A desktop app as well as a CLI, under Linux Foundation governance."
          },
          {
            "Tool": "[Codex CLI](/power-local-llm/codex-cli-review)",
            "Interface": "CLI",
            "License": "Apache-2.0",
            "When it fits better": "OpenAI’s own terminal agent, with a local model mode."
          }
        ],
        "note": "Licences and interfaces as listed in the PromptQuorum directory."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is jcode free?",
            "a": "The software is MIT-licensed. The models you connect are billed by their providers."
          },
          {
            "q": "Can jcode run fully offline?",
            "a": "A local Ollama or LM Studio model can answer requests. Disable telemetry, and note that memory recall relies on a hosted service."
          },
          {
            "q": "How do I turn telemetry off?",
            "a": "Run jcode telemetry disable, or set JCODE_NO_TELEMETRY=1 or DO_NOT_TRACK=1. The documentation says no telemetry requests are then made."
          },
          {
            "q": "Does jcode ask before every command?",
            "a": "We found no statement that it does. The documented check covers destructive commands."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "**jcode suits terminal users who run several agent sessions and want a choice of hosted and local models.** Turn telemetry off first if you do not want it, and use a separate machine or container for work where a wrong command would be costly."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/1jehuang/jcode)",
          "[Telemetry document](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[Command risk check](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[Memory architecture](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[Release v1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[Official website](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI App Directory](/directory)",
          "[OpenCode Review](/power-local-llm/opencode-review)",
          "[Aider Review](/power-local-llm/aider-review)",
          "[Local AI code and development tools compared](/power-local-llm/local-llm-code-development-compared)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "jcode Review: Telemetry Is On Until You Turn It Off",
      "description": "jcode is a terminal coding agent with Ollama and LM Studio support. Usage telemetry is on until disabled, and memory recall uses a hosted service.",
      "url": "https://www.promptquorum.com/power-local-llm/jcode-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who run coding agents in a terminal"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "jcode",
          "url": "https://jcode.sh/",
          "operatingSystem": "macOS, Windows, Linux, FreeBSD",
          "softwareVersion": "1.11.7",
          "license": "https://opensource.org/license/mit"
        },
        {
          "@type": "Thing",
          "name": "AI coding agent"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/jcode-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "jcode Review",
          "item": "https://www.promptquorum.com/power-local-llm/jcode-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "jcode im Check: Telemetrie läuft, bis du sie stoppst",
    "seoTitle": "jcode im Check: Telemetrie läuft, bis du sie stoppst",
    "intro": "[jcode](https://jcode.sh/) ist ein kostenloser Coding-Agent unter MIT-Lizenz für das Terminal vom Entwickler 1jehuang. Mehrere Agentensitzungen laufen über einen gemeinsamen Hintergrundprozess. Er arbeitet mit gehosteten Anbietern und mit lokalen Servern wie Ollama und LM Studio. Grundlage ist das GitHub-Repository mit Dokumentation und Quelltext; PromptQuorum hat jcode nicht installiert oder getestet.",
    "metaDescription": "jcode ist ein Coding-Agent im Terminal mit Ollama und LM Studio. Telemetrie läuft bis zum Abschalten, der Speicherabruf nutzt einen Onlinedienst.",
    "twitterDescription": "jcode ist ein kostenloser Coding-Agent im Terminal. Prüfe vorher Telemetrie, Speicherdienst und Befehlsprüfung.",
    "audience": "Entwickler, die mehrere Coding-Agenten nebeneinander im Terminal wollen und wissen möchten, was ihren Rechner verlässt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "jcode test",
      "jcode coding agent",
      "jcode ollama",
      "jcode telemetrie",
      "jcode installieren",
      "claude code alternative open source"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode ist ein kostenloser Open-Source-Coding-Agent für das Terminal, der viele Sitzungen und lokale Modelle unterstützt.** **Zuerst prüfen: Die Nutzungstelemetrie läuft, bis du sie abschaltest.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert jcode mit lokalen Modellen?",
        "answer": "Ja. Der Quelltext führt Ollama und LM Studio als lokale OpenAI-kompatible Endpunkte ohne API-Schlüssel. Gehostete Anbieter brauchen eigene Anmeldung oder Schlüssel.",
        "bullets": [
          "Ollama wird auf Port 11434 erwartet.",
          "LM Studio wird auf Port 1234 erwartet.",
          "Der Speicherabruf braucht trotzdem einen gehosteten Entscheidungsdienst."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist jcode?",
        "anchor": "what-is-jcode"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode ist ein Coding-Agent im Terminal, der mehrere Agenten in einem Repository koordinieren kann."
          },
          {
            "type": "plain-terms",
            "text": "Du bittest ihn, Code zu ändern, er liest Dateien und führt Befehle mit dem verbundenen Modell aus, und weitere Sitzungen laufen daneben."
          }
        ],
        "items": [
          "Lizenz: MIT; Modellabos oder API-Nutzung rechnet der Anbieter ab.",
          "Version 1.11.7 vom 19. Dezember 2026; Code-Commits folgten am 24. Dezember 2026.",
          "Installer für macOS, Linux und Windows; die Release-Dateien enthalten auch FreeBSD.",
          "Telemetrie ist per Opt-out; vollständige Gesprächsprotokolle werden nur nach Aktivierung geteilt.",
          "Zerstörerische Shell-Befehle werden geprüft, das ist aber keine Sandbox."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage ist das GitHub-Repository, gelesen am 25. Dezember 2026. PromptQuorum hat jcode nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von jcode",
        "content": "**Stelle die Telemetrie ein und lege fest, was der Agent anfassen darf, bevor du die erste Sitzung startest.**",
        "items": [
          "Telemetrie: [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) beschreibt Nutzungsstatistiken per Opt-out mit zufälliger Installations-ID und einen vom Server ergänzten Ländercode. Abschalten mit jcode telemetry disable oder JCODE_NO_TELEMETRY=1.",
          "Opt-in-Daten: Die E-Mail-Adresse deines Anbieterkontos und vollständige Protokolle werden nur gesendet, wenn du das in den [Telemetrie-Einstellungen](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) aktivierst.",
          "Speicher: Die Speicherfunktion ist [ab Werk aktiv](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). Beim Abruf gehen gespeicherte Erinnerungen an einen [gehosteten Entscheidungsdienst](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md), sofern ein passendes Konto oder ein Schlüssel eingerichtet ist.",
          "Befehle: Der Quelltext beschreibt eine [Prüfung zerstörerischer Shell-Befehle](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs). Manche werden abgelehnt, andere zurückgehalten, bis das Modell eine Begründung liefert. Laut den Autoren ist das keine Sandbox.",
          "Bekanntes Problem: Laut einer offenen Meldung kann die Prüfung einen [Löschbefehl fälschlich blockieren](https://github.com/1jehuang/jcode/issues/932), der die Fehlerausgabe umleitet."
        ],
        "note": "Diese Punkte stammen aus dem Repository mit Stand 25. Dezember 2026 und können sich ändern."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "Was ist jcode?",
        "content": [
          "**jcode ist ein Coding-Agent für das Terminal mit einem Hintergrundserver, den mehrere Sitzungen teilen.** Bearbeiten zwei Agenten dasselbe Repository, kann der Server einem melden, dass sich eine gelesene Datei geändert hat.",
          "Laut Projekt belegten zehn Sitzungen ohne Oberfläche in einem eigenen Skripttest vom 20. Dezember 2026 62,02 MiB Arbeitsspeicher. Der Code liegt in [1jehuang/jcode](https://github.com/1jehuang/jcode)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": [
          "**Nutze die [offizielle Website](https://jcode.sh/) oder das [aktuelle Release](https://github.com/1jehuang/jcode/releases/tag/v1.11.7).**"
        ],
        "columns": [
          "Quelle",
          "Wo"
        ],
        "rows": [
          {
            "Quelle": "Offizielle Website",
            "Wo": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "Quelle": "macOS und Linux",
            "Wo": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "Quelle": "Windows (PowerShell)",
            "Wo": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "Quelle": "Release-Dateien",
            "Wo": "[GitHub-Releases](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "Quelle": "Quellcode",
            "Wo": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "Lies ein Installationsskript, bevor du es an eine Shell weitergibst."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "**Diese Funktionen dokumentiert das Repository.**"
        ],
        "items": [
          "Mehrere Sitzungen über einen gemeinsamen Server, Agenten können Helfer starten.",
          "Anmeldung mit Claude und Codex, API-Schlüssel und viele weitere Anbieter.",
          "Lokale Endpunkte: [Ollama und LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) sind als Auswahl eingebaut.",
          "MCP-Server über stdio, Streamable HTTP und älteres HTTP mit Server-Sent Events.",
          "Sitzungen fortsetzen, Bilder direkt im Terminal und Videoeingabe mit bestimmten Modellen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "Werkzeug",
          "Oberfläche",
          "Lizenz",
          "Wann es besser passt"
        ],
        "rows": [
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Oberfläche": "CLI, Desktop",
            "Lizenz": "MIT",
            "Wann es besser passt": "Agent für Terminal oder Desktop mit breiter Anbieterauswahl."
          },
          {
            "Werkzeug": "[Aider](/de/power-local-llm/aider-review)",
            "Oberfläche": "CLI",
            "Lizenz": "Apache-2.0",
            "Wann es besser passt": "Git-zentriertes Pair-Programming mit Diffs über mehrere Dateien."
          },
          {
            "Werkzeug": "[Goose](/de/power-local-llm/goose-review)",
            "Oberfläche": "Desktop, CLI",
            "Lizenz": "Apache-2.0",
            "Wann es besser passt": "Desktop-App und CLI unter Leitung der Linux Foundation."
          },
          {
            "Werkzeug": "[Codex CLI](/de/power-local-llm/codex-cli-review)",
            "Oberfläche": "CLI",
            "Lizenz": "Apache-2.0",
            "Wann es besser passt": "OpenAIs eigener Terminal-Agent mit lokalem Modellmodus."
          }
        ],
        "note": "Lizenzen und Oberflächen wie im PromptQuorum-Verzeichnis angegeben."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist jcode kostenlos?",
            "a": "Die Software steht unter MIT-Lizenz. Die verbundenen Modelle rechnen ihre Anbieter ab."
          },
          {
            "q": "Läuft jcode komplett offline?",
            "a": "Ein lokales Modell in Ollama oder LM Studio kann Anfragen beantworten. Schalte die Telemetrie ab und beachte, dass der Speicherabruf einen Onlinedienst nutzt."
          },
          {
            "q": "Wie schalte ich die Telemetrie ab?",
            "a": "Führe jcode telemetry disable aus oder setze JCODE_NO_TELEMETRY=1 oder DO_NOT_TRACK=1. Laut Dokumentation gehen dann keine Telemetrie-Anfragen mehr raus."
          },
          {
            "q": "Fragt jcode vor jedem Befehl nach?",
            "a": "Wir haben keine solche Angabe gefunden. Die dokumentierte Prüfung betrifft zerstörerische Befehle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "**jcode passt zu Terminal-Nutzern, die mehrere Agentensitzungen fahren und zwischen gehosteten und lokalen Modellen wählen wollen.** Schalte zuerst die Telemetrie ab, falls du sie nicht willst, und nutze für heikle Arbeiten einen separaten Rechner oder Container."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/1jehuang/jcode)",
          "[Telemetrie-Dokument](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[Prüfung riskanter Befehle](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[Speicherarchitektur](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[Release v1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[Offizielle Website](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Verzeichnis für lokale KI-Apps](/de/directory)",
          "[OpenCode im Test](/de/power-local-llm/opencode-review)",
          "[Aider im Test](/de/power-local-llm/aider-review)",
          "[Werkzeuge für Code und Entwicklung mit lokaler KI im Vergleich](/de/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Avis jcode : télémétrie active tant qu’on ne la coupe",
    "seoTitle": "Avis jcode : télémétrie active tant qu’on ne la coupe",
    "intro": "[jcode](https://jcode.sh/) est un agent de code gratuit sous licence MIT pour le terminal, du développeur 1jehuang, conçu pour faire tourner plusieurs sessions via un même processus en arrière-plan. Il fonctionne avec des fournisseurs hébergés et avec des serveurs locaux comme Ollama et LM Studio. Cet avis repose sur le dépôt GitHub, sa documentation et son code ; PromptQuorum n’a ni installé ni testé jcode.",
    "metaDescription": "jcode est un agent de code en terminal compatible Ollama et LM Studio. La télémétrie est active par défaut et la mémoire passe par un service en ligne.",
    "twitterDescription": "jcode est un agent de code gratuit en terminal. Vérifiez la télémétrie, le service de mémoire et le contrôle des commandes.",
    "audience": "Développeurs qui veulent plusieurs agents de code côte à côte dans un terminal et savoir ce qui quitte leur ordinateur.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "avis jcode",
      "jcode agent de code",
      "jcode ollama",
      "jcode télémétrie",
      "installer jcode",
      "alternative claude code open source"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode est un agent de code open source gratuit en terminal, capable de gérer de nombreuses sessions et des modèles locaux.** **À vérifier en premier : la télémétrie d’usage reste active tant que vous ne la coupez pas.**",
    "quickAnswerTop": {
      "fr": {
        "question": "jcode fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui. Le code déclare Ollama et LM Studio comme points d’accès locaux compatibles OpenAI sans clé API. Les fournisseurs hébergés demandent leur propre connexion ou clé.",
        "bullets": [
          "Ollama est attendu sur le port 11434.",
          "LM Studio est attendu sur le port 1234.",
          "Le rappel de mémoire a quand même besoin d’un service de décision hébergé."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que jcode ?",
        "anchor": "what-is-jcode"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode est un agent de code en terminal qui peut coordonner plusieurs agents sur un même dépôt."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui demandez de modifier du code, il lit des fichiers et lance des commandes avec le modèle connecté, et d’autres sessions peuvent tourner à côté."
          }
        ],
        "items": [
          "Licence MIT ; les abonnements ou l’API des modèles sont facturés par le fournisseur.",
          "Version 1.11.7 du 19 décembre 2026 ; des commits de code ont suivi le 24 décembre 2026.",
          "Installateurs pour macOS, Linux et Windows ; les fichiers publiés incluent aussi FreeBSD.",
          "La télémétrie est à désactiver soi-même ; le partage des transcriptions complètes est coupé sauf activation.",
          "Les commandes shell destructrices sont contrôlées, mais ce n’est pas un bac à sable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt GitHub, lu le 25 décembre 2026. PromptQuorum n’a ni installé ni testé jcode."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer jcode",
        "content": "**Réglez la télémétrie et décidez ce que l’agent peut toucher avant la première session.**",
        "items": [
          "Télémétrie : [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) décrit des statistiques d’usage à désactiver soi-même, avec un identifiant d’installation aléatoire et un code pays ajouté par le serveur. Coupez-les avec jcode telemetry disable ou JCODE_NO_TELEMETRY=1.",
          "Données sur activation : l’adresse e-mail de votre compte fournisseur et les transcriptions complètes ne sont envoyées que si vous les activez dans les [réglages de télémétrie](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md).",
          "Mémoire : elle est [activée par défaut](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). Le rappel envoie les souvenirs enregistrés à un [service de décision hébergé](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md) lorsqu’un compte ou une clé compatible est configuré.",
          "Commandes : le code source décrit un [contrôle des commandes destructrices](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs). Certaines sont refusées, d’autres retenues jusqu’à ce que le modèle fournisse une justification. Ses auteurs précisent que ce n’est pas un bac à sable.",
          "Problème connu : un signalement ouvert indique que le contrôle peut [bloquer à tort une suppression](https://github.com/1jehuang/jcode/issues/932) qui redirige la sortie d’erreur."
        ],
        "note": "Ces points viennent du dépôt tel que lu le 25 décembre 2026 et peuvent évoluer."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "Qu’est-ce que jcode ?",
        "content": [
          "**jcode est un agent de code pensé pour le terminal, avec un serveur en arrière-plan partagé par plusieurs sessions.** Si deux agents modifient le même dépôt, le serveur peut avertir l’un qu’un fichier qu’il a lu a changé.",
          "Le projet annonce 62,02 MiB de mémoire pour dix sessions sans interface dans son propre test scripté du 20 décembre 2026. Le code est dans [1jehuang/jcode](https://github.com/1jehuang/jcode)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Passez par le [site officiel](https://jcode.sh/) ou la [dernière version](https://github.com/1jehuang/jcode/releases/tag/v1.11.7).**"
        ],
        "columns": [
          "Source",
          "Où"
        ],
        "rows": [
          {
            "Source": "Site officiel",
            "Où": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "Source": "macOS et Linux",
            "Où": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "Source": "Windows (PowerShell)",
            "Où": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "Source": "Fichiers publiés",
            "Où": "[versions GitHub](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "Source": "Code source",
            "Où": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "Lisez un script d’installation avant de le transmettre à un shell."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "**Le dépôt documente ces fonctions.**"
        ],
        "items": [
          "Plusieurs sessions via un serveur partagé, avec des agents capables de lancer des assistants.",
          "Connexion Claude et Codex, clés API et de nombreux autres fournisseurs.",
          "Points d’accès locaux : [Ollama et LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) sont proposés d’origine.",
          "Serveurs MCP via stdio, Streamable HTTP et l’ancien HTTP avec événements serveur.",
          "Reprise de session, images dans le terminal et entrée vidéo avec certains modèles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Interface",
          "Licence",
          "Quand le préférer"
        ],
        "rows": [
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Interface": "CLI, Desktop",
            "Licence": "MIT",
            "Quand le préférer": "Un agent en terminal ou sur bureau avec un large choix de fournisseurs."
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "Interface": "CLI",
            "Licence": "Apache-2.0",
            "Quand le préférer": "Programmation en binôme centrée sur Git, avec des diffs multi-fichiers."
          },
          {
            "Outil": "[Goose](/fr/power-local-llm/goose-review)",
            "Interface": "Desktop, CLI",
            "Licence": "Apache-2.0",
            "Quand le préférer": "Une application de bureau et une CLI sous la gouvernance de la Linux Foundation."
          },
          {
            "Outil": "[Codex CLI](/fr/power-local-llm/codex-cli-review)",
            "Interface": "CLI",
            "Licence": "Apache-2.0",
            "Quand le préférer": "L’agent terminal d’OpenAI, avec un mode modèle local."
          }
        ],
        "note": "Licences et interfaces telles qu’indiquées dans l’annuaire PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "jcode est-il gratuit ?",
            "a": "Le logiciel est sous licence MIT. Les modèles connectés sont facturés par leurs fournisseurs."
          },
          {
            "q": "jcode peut-il fonctionner hors ligne ?",
            "a": "Un modèle local dans Ollama ou LM Studio peut répondre. Coupez la télémétrie et notez que le rappel de mémoire dépend d’un service en ligne."
          },
          {
            "q": "Comment couper la télémétrie ?",
            "a": "Lancez jcode telemetry disable ou définissez JCODE_NO_TELEMETRY=1 ou DO_NOT_TRACK=1. La documentation indique qu’aucune requête de télémétrie n’est alors émise."
          },
          {
            "q": "jcode demande-t-il avant chaque commande ?",
            "a": "Nous n’avons trouvé aucune mention en ce sens. Le contrôle documenté vise les commandes destructrices."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "**jcode convient aux utilisateurs du terminal qui lancent plusieurs sessions et veulent choisir entre modèles hébergés et locaux.** Coupez d’abord la télémétrie si vous n’en voulez pas, et utilisez une machine séparée ou un conteneur quand une mauvaise commande coûterait cher."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/1jehuang/jcode)",
          "[Document de télémétrie](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[Contrôle des commandes](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[Architecture de la mémoire](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[Version 1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[Site officiel](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Annuaire des applications d’IA locale](/fr/directory)",
          "[Avis OpenCode](/fr/power-local-llm/opencode-review)",
          "[Avis Aider](/fr/power-local-llm/aider-review)",
          "[Comparatif des outils de code et de développement en IA locale](/fr/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Análisis de jcode: la telemetría sigue hasta apagarla",
    "seoTitle": "Análisis de jcode: la telemetría sigue hasta apagarla",
    "intro": "[jcode](https://jcode.sh/) es un agente de código gratuito con licencia MIT para la terminal, del desarrollador 1jehuang, pensado para ejecutar varias sesiones a través de un proceso en segundo plano compartido. Funciona con proveedores alojados y con servidores locales como Ollama y LM Studio. Este análisis se basa en el repositorio de GitHub, su documentación y su código; PromptQuorum no ha instalado ni probado jcode.",
    "metaDescription": "jcode es un agente de código en terminal con Ollama y LM Studio. La telemetría sigue activa hasta apagarla y la memoria usa un servicio en línea.",
    "twitterDescription": "jcode es un agente de código gratuito en terminal. Revisa la telemetría, el servicio de memoria y el control de comandos.",
    "audience": "Desarrolladores que quieren varios agentes de código en paralelo en la terminal y saber qué sale de su equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "análisis jcode",
      "jcode agente de código",
      "jcode ollama",
      "jcode telemetría",
      "instalar jcode",
      "alternativa a claude code código abierto"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode es un agente de código gratuito y abierto para la terminal, capaz de manejar muchas sesiones y modelos locales.** **Lo primero que revisar: la telemetría de uso sigue activa hasta que la desactives.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿jcode funciona con modelos locales?",
        "answer": "Sí. El código incluye Ollama y LM Studio como puntos locales compatibles con OpenAI sin clave API. Los proveedores alojados necesitan su propio inicio de sesión o clave.",
        "bullets": [
          "Ollama se espera en el puerto 11434.",
          "LM Studio se espera en el puerto 1234.",
          "La recuperación de memoria sigue necesitando un servicio de decisión alojado."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es jcode?",
        "anchor": "what-is-jcode"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Competidores y alternativas",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode es un agente de código de terminal que puede coordinar varios agentes en un mismo repositorio."
          },
          {
            "type": "plain-terms",
            "text": "Le pides cambiar código, lee archivos y ejecuta comandos con el modelo que conectes, y pueden correr más sesiones al lado."
          }
        ],
        "items": [
          "Licencia MIT; las suscripciones o el uso de API los factura el proveedor.",
          "Versión 1.11.7 del 19 de diciembre de 2026; hubo commits de código el 24 de diciembre de 2026.",
          "Instaladores para macOS, Linux y Windows; los archivos publicados incluyen también FreeBSD.",
          "La telemetría hay que desactivarla; compartir transcripciones completas está apagado salvo que lo actives.",
          "Los comandos destructivos de shell se revisan, pero no es un entorno aislado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio de GitHub, leído el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado jcode."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar jcode",
        "content": "**Ajusta la telemetría y decide qué puede tocar el agente antes de la primera sesión.**",
        "items": [
          "Telemetría: [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) describe estadísticas de uso que hay que desactivar, con un identificador de instalación aleatorio y un código de país que añade el servidor. Apágalas con jcode telemetry disable o JCODE_NO_TELEMETRY=1.",
          "Datos con consentimiento: el correo de tu cuenta de proveedor y las transcripciones completas solo se envían si activas esas opciones en los [ajustes de telemetría](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md).",
          "Memoria: está [activada por defecto](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). La recuperación envía los recuerdos guardados a un [servicio de decisión alojado](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md) cuando hay configurada una cuenta o clave compatible.",
          "Comandos: el código describe una [revisión de comandos destructivos](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs). Algunos se rechazan y otros se retienen hasta que el modelo da una justificación. Sus autores dicen que no es un entorno aislado.",
          "Problema conocido: un informe abierto indica que la revisión puede [bloquear por error un borrado](https://github.com/1jehuang/jcode/issues/932) que redirige la salida de errores."
        ],
        "note": "Estos puntos proceden del repositorio leído el 25 de diciembre de 2026 y pueden cambiar."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "¿Qué es jcode?",
        "content": [
          "**jcode es un agente de código hecho para la terminal, con un servidor en segundo plano que comparten varias sesiones.** Si dos agentes editan el mismo repositorio, el servidor puede avisar a uno de que cambió un archivo que había leído.",
          "El proyecto informa de 62,02 MiB de memoria para diez sesiones sin interfaz en su propia prueba con guion del 20 de diciembre de 2026. El código está en [1jehuang/jcode](https://github.com/1jehuang/jcode)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Usa la [web oficial](https://jcode.sh/) o la [última versión](https://github.com/1jehuang/jcode/releases/tag/v1.11.7).**"
        ],
        "columns": [
          "Fuente",
          "Dónde"
        ],
        "rows": [
          {
            "Fuente": "Web oficial",
            "Dónde": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "Fuente": "macOS y Linux",
            "Dónde": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "Fuente": "Windows (PowerShell)",
            "Dónde": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "Fuente": "Archivos publicados",
            "Dónde": "[versiones en GitHub](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "Fuente": "Código fuente",
            "Dónde": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "Lee un script de instalación antes de pasarlo a una shell."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "**El repositorio documenta estas funciones.**"
        ],
        "items": [
          "Varias sesiones mediante un servidor compartido, con agentes que pueden lanzar ayudantes.",
          "Inicio de sesión de Claude y Codex, claves API y muchos otros proveedores.",
          "Puntos locales: [Ollama y LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) vienen como opciones integradas.",
          "Servidores MCP por stdio, Streamable HTTP y el HTTP antiguo con eventos del servidor.",
          "Reanudar sesiones, imágenes en la terminal y entrada de vídeo con ciertos modelos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Interfaz",
          "Licencia",
          "Cuándo encaja mejor"
        ],
        "rows": [
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Interfaz": "CLI, Desktop",
            "Licencia": "MIT",
            "Cuándo encaja mejor": "Un agente de terminal o escritorio con amplia elección de proveedores."
          },
          {
            "Herramienta": "[Aider](/es/power-local-llm/aider-review)",
            "Interfaz": "CLI",
            "Licencia": "Apache-2.0",
            "Cuándo encaja mejor": "Programación en pareja centrada en Git con diffs de varios archivos."
          },
          {
            "Herramienta": "[Goose](/es/power-local-llm/goose-review)",
            "Interfaz": "Desktop, CLI",
            "Licencia": "Apache-2.0",
            "Cuándo encaja mejor": "Aplicación de escritorio y CLI bajo la gobernanza de la Linux Foundation."
          },
          {
            "Herramienta": "[Codex CLI](/es/power-local-llm/codex-cli-review)",
            "Interfaz": "CLI",
            "Licencia": "Apache-2.0",
            "Cuándo encaja mejor": "El agente de terminal de OpenAI, con modo de modelo local."
          }
        ],
        "note": "Licencias e interfaces según el directorio de PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿jcode es gratis?",
            "a": "El software tiene licencia MIT. Los modelos que conectes los facturan sus proveedores."
          },
          {
            "q": "¿Puede funcionar jcode sin conexión?",
            "a": "Un modelo local en Ollama o LM Studio puede responder. Desactiva la telemetría y ten en cuenta que la memoria depende de un servicio en línea."
          },
          {
            "q": "¿Cómo desactivo la telemetría?",
            "a": "Ejecuta jcode telemetry disable o define JCODE_NO_TELEMETRY=1 o DO_NOT_TRACK=1. La documentación indica que entonces no se hacen peticiones de telemetría."
          },
          {
            "q": "¿jcode pregunta antes de cada comando?",
            "a": "No encontramos ninguna indicación de que lo haga. La revisión documentada cubre comandos destructivos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "**jcode encaja con usuarios de terminal que manejan varias sesiones y quieren elegir entre modelos alojados y locales.** Desactiva primero la telemetría si no la quieres y usa una máquina aparte o un contenedor cuando un comando erróneo salga caro."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/1jehuang/jcode)",
          "[Documento de telemetría](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[Revisión de comandos](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[Arquitectura de memoria](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[Versión 1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[Web oficial](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Directorio de aplicaciones de IA local](/es/directory)",
          "[Análisis de OpenCode](/es/power-local-llm/opencode-review)",
          "[Análisis de Aider](/es/power-local-llm/aider-review)",
          "[Comparativa de herramientas de código y desarrollo con IA local](/es/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Análise do jcode: telemetria ligada até você desligar",
    "seoTitle": "Análise do jcode: telemetria ligada até você desligar",
    "intro": "O [jcode](https://jcode.sh/) é um agente de código gratuito com licença MIT para o terminal, do desenvolvedor 1jehuang, feito para rodar várias sessões por um único processo em segundo plano. Funciona com provedores hospedados e com servidores locais como Ollama e LM Studio. Esta análise se baseia no repositório do GitHub, na documentação e no código; o PromptQuorum não instalou nem testou o jcode.",
    "metaDescription": "O jcode é um agente de código no terminal com Ollama e LM Studio. A telemetria fica ativa até ser desligada e a memória usa um serviço online.",
    "twitterDescription": "O jcode é um agente de código gratuito no terminal. Verifique a telemetria, o serviço de memória e o controle de comandos.",
    "audience": "Desenvolvedores que querem vários agentes de código lado a lado no terminal e saber o que sai do computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "análise jcode",
      "jcode agente de código",
      "jcode ollama",
      "jcode telemetria",
      "instalar jcode",
      "alternativa ao claude code código aberto"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**O jcode é um agente de código gratuito e aberto para o terminal, que lida com muitas sessões e modelos locais.** **O que verificar primeiro: a telemetria de uso fica ativa até você desligá-la.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O jcode funciona com modelos locais?",
        "answer": "Sim. O código traz Ollama e LM Studio como endpoints locais compatíveis com OpenAI sem chave de API. Provedores hospedados exigem login ou chave próprios.",
        "bullets": [
          "O Ollama é esperado na porta 11434.",
          "O LM Studio é esperado na porta 1234.",
          "A recuperação de memória ainda precisa de um serviço de decisão hospedado."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o jcode?",
        "anchor": "what-is-jcode"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "label": "Leia também",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O jcode é um agente de código de terminal que pode coordenar vários agentes em um mesmo repositório."
          },
          {
            "type": "plain-terms",
            "text": "Você pede uma alteração no código, ele lê arquivos e executa comandos com o modelo conectado, e outras sessões podem rodar ao lado."
          }
        ],
        "items": [
          "Licença MIT; assinaturas ou uso de API são cobrados pelo provedor.",
          "Versão 1.11.7 de 19 de dezembro de 2026; houve commits de código em 24 de dezembro de 2026.",
          "Instaladores para macOS, Linux e Windows; os arquivos publicados incluem também FreeBSD.",
          "A telemetria precisa ser desligada por você; o envio de transcrições completas fica desativado até você habilitar.",
          "Comandos destrutivos de shell são verificados, mas não é um sandbox."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório do GitHub, lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o jcode."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o jcode",
        "content": "**Ajuste a telemetria e decida o que o agente pode tocar antes da primeira sessão.**",
        "items": [
          "Telemetria: o [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) descreve estatísticas de uso que você precisa desligar, com um ID aleatório de instalação e um código de país acrescentado pelo servidor. Desative com jcode telemetry disable ou JCODE_NO_TELEMETRY=1.",
          "Dados com consentimento: o e-mail da sua conta no provedor e as transcrições completas só são enviados se você ativar essas opções nas [configurações de telemetria](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md).",
          "Memória: fica [ativada por padrão](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). A recuperação envia as memórias salvas a um [serviço de decisão hospedado](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md) quando há uma conta ou chave compatível configurada.",
          "Comandos: o código descreve uma [verificação de comandos destrutivos](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs). Alguns são recusados e outros ficam retidos até o modelo apresentar uma justificativa. Os autores dizem que não é um sandbox.",
          "Problema conhecido: um relato aberto diz que a verificação pode [bloquear por engano uma exclusão](https://github.com/1jehuang/jcode/issues/932) que redireciona a saída de erro."
        ],
        "note": "Esses pontos vêm do repositório lido em 25 de dezembro de 2026 e podem mudar."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "O que é o jcode?",
        "content": [
          "**O jcode é um agente de código feito para o terminal, com um servidor em segundo plano compartilhado por várias sessões.** Se dois agentes editam o mesmo repositório, o servidor pode avisar um deles de que um arquivo lido mudou.",
          "O projeto informa 62,02 MiB de memória para dez sessões sem interface em um teste com roteiro próprio de 20 de dezembro de 2026. O código está em [1jehuang/jcode](https://github.com/1jehuang/jcode)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**Use o [site oficial](https://jcode.sh/) ou a [versão mais recente](https://github.com/1jehuang/jcode/releases/tag/v1.11.7).**"
        ],
        "columns": [
          "Fonte",
          "Onde"
        ],
        "rows": [
          {
            "Fonte": "Site oficial",
            "Onde": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "Fonte": "macOS e Linux",
            "Onde": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "Fonte": "Windows (PowerShell)",
            "Onde": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "Fonte": "Arquivos publicados",
            "Onde": "[versões no GitHub](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "Fonte": "Código-fonte",
            "Onde": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "Leia um script de instalação antes de enviá-lo a um shell."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "**O repositório documenta estes recursos.**"
        ],
        "items": [
          "Várias sessões por um servidor compartilhado, com agentes que podem criar ajudantes.",
          "Login do Claude e do Codex, chaves de API e muitos outros provedores.",
          "Endpoints locais: [Ollama e LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) vêm como opções integradas.",
          "Servidores MCP por stdio, Streamable HTTP e o HTTP antigo com eventos do servidor.",
          "Retomada de sessões, imagens no terminal e entrada de vídeo com certos modelos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Interface",
          "Licença",
          "Quando combina mais"
        ],
        "rows": [
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Interface": "CLI, Desktop",
            "Licença": "MIT",
            "Quando combina mais": "Um agente de terminal ou desktop com ampla escolha de provedores."
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Interface": "CLI",
            "Licença": "Apache-2.0",
            "Quando combina mais": "Programação em par centrada em Git, com diffs de vários arquivos."
          },
          {
            "Ferramenta": "[Goose](/pt/power-local-llm/goose-review)",
            "Interface": "Desktop, CLI",
            "Licença": "Apache-2.0",
            "Quando combina mais": "Aplicativo de desktop e CLI sob a governança da Linux Foundation."
          },
          {
            "Ferramenta": "[Codex CLI](/pt/power-local-llm/codex-cli-review)",
            "Interface": "CLI",
            "Licença": "Apache-2.0",
            "Quando combina mais": "O agente de terminal da OpenAI, com modo de modelo local."
          }
        ],
        "note": "Licenças e interfaces conforme o diretório do PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O jcode é gratuito?",
            "a": "O software tem licença MIT. Os modelos conectados são cobrados pelos provedores."
          },
          {
            "q": "O jcode pode rodar offline?",
            "a": "Um modelo local no Ollama ou LM Studio pode responder. Desligue a telemetria e lembre que a memória depende de um serviço online."
          },
          {
            "q": "Como desligo a telemetria?",
            "a": "Execute jcode telemetry disable ou defina JCODE_NO_TELEMETRY=1 ou DO_NOT_TRACK=1. A documentação diz que então nenhuma requisição de telemetria é feita."
          },
          {
            "q": "O jcode pergunta antes de cada comando?",
            "a": "Não encontramos indicação de que pergunte. A verificação documentada cobre comandos destrutivos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "**O jcode combina com quem usa o terminal, roda várias sessões e quer escolher entre modelos hospedados e locais.** Desligue primeiro a telemetria se não a quiser e use máquina separada ou contêiner quando um comando errado sair caro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/1jehuang/jcode)",
          "[Documento de telemetria](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[Verificação de comandos](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[Arquitetura de memória](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[Versão 1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[Site oficial](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Diretório de apps de IA local](/pt/directory)",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review)",
          "[Análise do Aider](/pt/power-local-llm/aider-review)",
          "[Comparativo de ferramentas de código e desenvolvimento com IA local](/pt/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "jcodeレビュー：テレメトリは停止するまで送信",
    "seoTitle": "jcodeレビュー：テレメトリは停止するまで送信",
    "intro": "[jcode](https://jcode.sh/)は、開発者1jehuangによるMITライセンスの無料コーディングエージェントです。ターミナルで動き、共有のバックグラウンドプロセスで複数のセッションを実行します。ホスト型の提供元に加え、OllamaやLM Studioなどのローカルサーバーにも対応します。本レビューはGitHubリポジトリのドキュメントとソースに基づき、PromptQuorumはjcodeをインストールもテストもしていません。",
    "metaDescription": "jcodeはOllamaやLM Studioにも対応するターミナル型コーディングエージェントです。利用データは停止するまで送信され、記憶の呼び出しは外部サービスを使います。",
    "twitterDescription": "jcodeは無料のターミナル型コーディングエージェントです。テレメトリ、記憶サービス、コマンド確認の仕組みを先に確認してください。",
    "audience": "ターミナルで複数のコーディングエージェントを並行して使い、何が外部に送られるかを把握したい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "jcode レビュー",
      "jcode コーディングエージェント",
      "jcode ollama",
      "jcode テレメトリ",
      "jcode インストール",
      "claude code 代替 オープンソース"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcodeは、多数のセッションとローカルモデルに対応する、無料のオープンソースのターミナル型コーディングエージェントです。** **最初に確認したい点は、利用状況のテレメトリが停止するまで送られることです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "jcodeはローカルモデルで使えますか？",
        "answer": "はい。ソースにはOllamaとLM StudioがAPIキー不要のOpenAI互換ローカル接続先として登録されています。ホスト型の提供元は各自のログインかキーが必要です。",
        "bullets": [
          "Ollamaはポート11434を想定しています。",
          "LM Studioはポート1234を想定しています。",
          "記憶の呼び出しには外部の判定サービスが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐに答え",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "jcodeとは",
        "anchor": "what-is-jcode"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "競合と代替",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcodeはターミナルで動くコーディングエージェントで、1つのリポジトリで複数のエージェントを連携できます。"
          },
          {
            "type": "plain-terms",
            "text": "コードの変更を依頼すると、接続したモデルを使ってファイルを読みコマンドを実行します。セッションは並べて増やせます。"
          }
        ],
        "items": [
          "ライセンスはMIT。モデルの契約やAPI利用は提供元に支払います。",
          "バージョン1.11.7は2026年12月19日公開。12月24日にもコードのコミットがあります。",
          "macOS、Linux、Windows向けインストーラーがあり、配布ファイルにはFreeBSDもあります。",
          "テレメトリはオプトアウト方式。会話全文の共有は有効にしない限り無効です。",
          "破壊的なシェルコマンドは確認されますが、サンドボックスではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認したGitHubリポジトリに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "jcodeをインストールする前に",
        "content": "**最初のセッションの前に、テレメトリを設定し、エージェントが触れてよい範囲を決めてください。**",
        "items": [
          "テレメトリ：[TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)によると、利用統計はオプトアウト方式で、ランダムなインストールIDとサーバーが付ける国コードが含まれます。jcode telemetry disableかJCODE_NO_TELEMETRY=1で停止します。",
          "同意が必要なデータ：提供元アカウントのメールアドレスと会話全文は、[テレメトリ設定](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)で有効にした場合のみ送られます。",
          "記憶：記憶機能は[初期状態で有効](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs)です。対応するアカウントやキーがあると、呼び出し時に保存内容が[外部の判定サービス](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)へ送られます。",
          "コマンド：ソースには[破壊的コマンドの確認](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)が記述されています。拒否されるものと、モデルが理由を示すまで保留されるものがあります。作者はサンドボックスではないとしています。",
          "既知の問題：エラー出力をリダイレクトする削除コマンドが[誤って止められる](https://github.com/1jehuang/jcode/issues/932)という未解決の報告があります。"
        ],
        "note": "2026年12月25日に読んだリポジトリの内容で、今後変わる可能性があります。"
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "jcodeとは",
        "content": [
          "**jcodeはターミナル向けのコーディングエージェントで、複数のセッションがバックグラウンドのサーバーを共有します。** 2つのエージェントが同じリポジトリを編集すると、読んだファイルが変わったことをサーバーが知らせます。",
          "プロジェクトは、2026年12月20日の自社スクリプトテストで、画面なしの10セッションのメモリ使用量が62.02 MiBだったとしています。コードは[1jehuang/jcode](https://github.com/1jehuang/jcode)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[公式サイト](https://jcode.sh/)か[最新リリース](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)から入手します。**"
        ],
        "columns": [
          "入手元",
          "場所"
        ],
        "rows": [
          {
            "入手元": "公式サイト",
            "場所": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "入手元": "macOSとLinux",
            "場所": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "入手元": "Windows（PowerShell）",
            "場所": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "入手元": "配布ファイル",
            "場所": "[GitHubリリース](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "入手元": "ソースコード",
            "場所": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "インストールスクリプトはシェルに渡す前に内容を確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "**リポジトリは次の機能を説明しています。**"
        ],
        "items": [
          "共有サーバー経由の複数セッションと、補助エージェントの起動。",
          "ClaudeとCodexのサインイン、APIキー、その他多くの提供元。",
          "ローカル接続先として[OllamaとLM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs)を標準で選択可能。",
          "stdio、Streamable HTTP、旧式のHTTPとSSEのMCPサーバー。",
          "セッションの再開、ターミナル内の画像表示、一部モデルでの動画入力。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "ツール",
          "画面",
          "ライセンス",
          "向いている場面"
        ],
        "rows": [
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "画面": "CLI, Desktop",
            "ライセンス": "MIT",
            "向いている場面": "提供元を幅広く選べるターミナル／デスクトップのエージェント。"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "画面": "CLI",
            "ライセンス": "Apache-2.0",
            "向いている場面": "複数ファイルの差分を扱うGit中心のペアプログラミング。"
          },
          {
            "ツール": "[Goose](/ja/power-local-llm/goose-review)",
            "画面": "Desktop, CLI",
            "ライセンス": "Apache-2.0",
            "向いている場面": "Linux Foundationが運営する、デスクトップ版もあるCLI。"
          },
          {
            "ツール": "[Codex CLI](/ja/power-local-llm/codex-cli-review)",
            "画面": "CLI",
            "ライセンス": "Apache-2.0",
            "向いている場面": "ローカルモデルモードを持つOpenAI公式のターミナルエージェント。"
          }
        ],
        "note": "ライセンスと画面はPromptQuorumのディレクトリ掲載内容です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "jcodeは無料ですか？",
            "a": "ソフトウェアはMITライセンスです。接続するモデルは各提供元が課金します。"
          },
          {
            "q": "完全にオフラインで使えますか？",
            "a": "OllamaやLM Studioのローカルモデルは応答できます。テレメトリを止め、記憶の呼び出しは外部サービス依存である点に注意してください。"
          },
          {
            "q": "テレメトリを止めるには？",
            "a": "jcode telemetry disableを実行するか、JCODE_NO_TELEMETRY=1かDO_NOT_TRACK=1を設定します。文書によると以後テレメトリ通信は行われません。"
          },
          {
            "q": "コマンドのたびに確認されますか？",
            "a": "そのような記述は見つかりませんでした。文書化された確認は破壊的なコマンドが対象です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "**複数のセッションを使い、ホスト型とローカルのモデルを選びたいターミナル利用者に向いています。** 不要ならまずテレメトリを止め、誤ったコマンドの影響が大きい作業は専用機かコンテナで行ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/1jehuang/jcode)",
          "[テレメトリ文書](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[コマンドの危険判定](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[記憶の設計](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[リリースv1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[公式サイト](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIアプリディレクトリ](/ja/directory)",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review)",
          "[Aiderレビュー](/ja/power-local-llm/aider-review)",
          "[ローカルAIのコード・開発ツール比較](/ja/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "jcode 评测：使用遥测默认开启，需要你手动关闭",
    "seoTitle": "jcode 评测：使用遥测默认开启，需要你手动关闭",
    "intro": "[jcode](https://jcode.sh/) 是开发者 1jehuang 发布的免费终端编程代理，采用 MIT 许可证，可通过一个共享后台进程运行多个代理会话。它支持托管模型提供商，也支持 Ollama、LM Studio 等本地服务。本评测依据 GitHub 仓库中的文档和源代码；PromptQuorum 未安装或测试过 jcode。",
    "metaDescription": "jcode 是支持 Ollama 和 LM Studio 的终端编程代理。使用遥测默认开启，需要手动关闭；记忆召回依赖在线判定服务。安装前请先确认这两项，以及危险命令的检查方式。",
    "twitterDescription": "jcode 是免费的终端编程代理。使用前请确认遥测开关、记忆服务和命令检查机制。",
    "audience": "希望在终端中并行使用多个编程代理、并想弄清哪些数据会离开本机的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "jcode 评测",
      "jcode 编程代理",
      "jcode ollama",
      "jcode 遥测",
      "jcode 安装",
      "claude code 开源替代"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode 是一款免费开源的终端编程代理，支持大量并行会话和本地模型。** **首先要确认的一点：使用遥测默认开启，需要你手动关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "jcode 能用本地模型吗？",
        "answer": "可以。源代码将 Ollama 和 LM Studio 列为无需 API 密钥的本地 OpenAI 兼容端点。托管提供商需要各自的登录或密钥。",
        "bullets": [
          "Ollama 默认使用 11434 端口。",
          "LM Studio 默认使用 1234 端口。",
          "记忆召回仍需要在线判定服务。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装之前",
        "anchor": "before-you-install"
      },
      {
        "label": "jcode 是什么",
        "anchor": "what-is-jcode"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "竞品与替代",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode 是在终端中运行的编程代理，可在同一仓库中协调多个代理。"
          },
          {
            "type": "plain-terms",
            "text": "你让它改代码，它用你接入的模型读文件、执行命令，还可以同时开多个会话。"
          }
        ],
        "items": [
          "许可证为 MIT；模型订阅或 API 用量由提供商收费。",
          "1.11.7 版发布于 2026年12月19日，12月24日仍有代码提交。",
          "提供 macOS、Linux、Windows 安装程序，发布文件中还有 FreeBSD 版。",
          "遥测为默认开启、可选择退出；完整对话记录共享默认关闭。",
          "会检查破坏性 Shell 命令，但这并非沙箱。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日读取的 GitHub 仓库。PromptQuorum 未安装或测试过 jcode。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 jcode 之前",
        "content": "**在第一次会话之前设置遥测，并决定代理可以动哪些内容。**",
        "items": [
          "遥测：[TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) 说明使用统计默认开启，包含随机安装 ID，服务器还会附加国家代码。可用 jcode telemetry disable 或 JCODE_NO_TELEMETRY=1 关闭。",
          "需同意的数据：只有在[遥测设置](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)中启用相应选项时，才会发送提供商账号邮箱和完整对话记录。",
          "记忆：记忆功能[默认开启](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs)。配置了受支持的账号或密钥后，召回时会把已保存的记忆发送给[在线判定服务](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)。",
          "命令：源代码描述了对[破坏性命令的检查](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)。部分会被拒绝，部分会暂缓执行，直到模型给出理由。作者说明这不是沙箱。",
          "已知问题：一条未关闭的反馈称，该检查可能[误拦删除命令](https://github.com/1jehuang/jcode/issues/932)（当命令重定向错误输出时）。"
        ],
        "note": "以上内容来自 2026年12月25日读取的仓库，之后可能变化。"
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "jcode 是什么",
        "content": [
          "**jcode 是面向终端的编程代理，多个会话共享一个后台服务器。** 当两个代理编辑同一仓库时，服务器可以提醒其中一个：它读过的文件已经改变。",
          "项目称，在其 2026年12月20日的脚本测试中，10个无界面会话占用内存 62.02 MiB。代码在 [1jehuang/jcode](https://github.com/1jehuang/jcode)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过[官网](https://jcode.sh/)或[最新版本](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)获取。**"
        ],
        "columns": [
          "来源",
          "位置"
        ],
        "rows": [
          {
            "来源": "官网",
            "位置": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "来源": "macOS 和 Linux",
            "位置": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "来源": "Windows（PowerShell）",
            "位置": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "来源": "发布文件",
            "位置": "[GitHub 版本页](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "来源": "源代码",
            "位置": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "把安装脚本交给 Shell 之前请先阅读内容。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "**仓库文档列出了以下功能。**"
        ],
        "items": [
          "通过共享服务器运行多个会话，代理还能派生助手。",
          "支持 Claude 和 Codex 登录、API 密钥以及许多其他提供商。",
          "本地端点：内置 [Ollama 和 LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) 选项。",
          "支持 stdio、Streamable HTTP 以及旧式 HTTP+SSE 的 MCP 服务器。",
          "会话恢复、终端内显示图片，部分模型支持视频输入。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代",
        "columns": [
          "工具",
          "界面",
          "许可证",
          "更适合的场景"
        ],
        "rows": [
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "界面": "CLI, Desktop",
            "许可证": "MIT",
            "更适合的场景": "提供商选择丰富的终端或桌面代理。"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "界面": "CLI",
            "许可证": "Apache-2.0",
            "更适合的场景": "以 Git 为中心、处理多文件差异的结对编程。"
          },
          {
            "工具": "[Goose](/zh/power-local-llm/goose-review)",
            "界面": "Desktop, CLI",
            "许可证": "Apache-2.0",
            "更适合的场景": "由 Linux Foundation 治理、同时提供桌面应用和命令行。"
          },
          {
            "工具": "[Codex CLI](/zh/power-local-llm/codex-cli-review)",
            "界面": "CLI",
            "许可证": "Apache-2.0",
            "更适合的场景": "OpenAI 自家的终端代理，带本地模型模式。"
          }
        ],
        "note": "许可证与界面信息以 PromptQuorum 目录为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "jcode 免费吗？",
            "a": "软件采用 MIT 许可证。接入的模型由各提供商收费。"
          },
          {
            "q": "可以完全离线使用吗？",
            "a": "Ollama 或 LM Studio 中的本地模型可以回答请求。请关闭遥测，并注意记忆召回依赖在线服务。"
          },
          {
            "q": "如何关闭遥测？",
            "a": "运行 jcode telemetry disable，或设置 JCODE_NO_TELEMETRY=1 或 DO_NOT_TRACK=1。文档称此后不再发出遥测请求。"
          },
          {
            "q": "每条命令执行前都会询问吗？",
            "a": "我们没有找到这样的说明。文档中的检查针对破坏性命令。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "**适合经常使用终端、同时开多个会话、并希望在托管与本地模型之间选择的用户。** 不想上报就先关闭遥测；误执行命令代价高的工作，请在独立机器或容器中进行。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[仓库与 README](https://github.com/1jehuang/jcode)",
          "[遥测文档](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[命令风险检查](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[记忆架构](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[v1.11.7 版本](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[官网](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 应用目录](/zh/directory)",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review)",
          "[Aider 评测](/zh/power-local-llm/aider-review)",
          "[本地 AI 代码与开发工具对比](/zh/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "مراجعة jcode: القياس عن بُعد مفعّل إلى أن توقفه بنفسك",
    "seoTitle": "مراجعة jcode: القياس عن بُعد مفعّل إلى أن توقفه بنفسك",
    "intro": "[jcode](https://jcode.sh/) وكيل برمجة مجاني برخصة MIT يعمل في الطرفية من المطوّر 1jehuang، صُمم لتشغيل عدة جلسات عبر عملية خلفية مشتركة. يعمل مع مزوّدين مستضافين ومع خوادم محلية مثل Ollama وLM Studio. تستند هذه المراجعة إلى مستودع GitHub بوثائقه وشيفرته، ولم يثبّت PromptQuorum أداة jcode ولم يختبرها.",
    "metaDescription": "jcode وكيل برمجة في الطرفية يدعم Ollama وLM Studio. القياس عن بُعد مفعّل حتى توقفه، واسترجاع الذاكرة يعتمد على خدمة عبر الإنترنت.",
    "twitterDescription": "jcode وكيل برمجة مجاني في الطرفية. تحقق من القياس عن بُعد وخدمة الذاكرة وفحص الأوامر قبل استخدامه.",
    "audience": "مطورون يريدون عدة وكلاء برمجة جنبًا إلى جنب في الطرفية ويريدون معرفة ما يغادر أجهزتهم.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "مراجعة jcode",
      "jcode وكيل برمجة",
      "jcode ollama",
      "jcode القياس عن بعد",
      "تثبيت jcode",
      "بديل claude code مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode وكيل برمجة مجاني مفتوح المصدر في الطرفية، يدعم جلسات كثيرة ونماذج محلية.** **أول ما يجب التحقق منه: قياس الاستخدام عن بُعد يبقى مفعّلًا حتى توقفه.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل jcode مع النماذج المحلية؟",
        "answer": "نعم. تدرج الشيفرة Ollama وLM Studio كنقاط اتصال محلية متوافقة مع OpenAI دون مفتاح API. أما المزوّدون المستضافون فيحتاجون إلى تسجيل دخول أو مفتاح.",
        "bullets": [
          "يُتوقع Ollama على المنفذ 11434.",
          "يُتوقع LM Studio على المنفذ 1234.",
          "يظل استرجاع الذاكرة بحاجة إلى خدمة قرار مستضافة."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو jcode؟",
        "anchor": "what-is-jcode"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "المنافسون والبدائل",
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
        "label": "قراءة ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode وكيل برمجة في الطرفية يستطيع تنسيق عدة وكلاء داخل مستودع واحد."
          },
          {
            "type": "plain-terms",
            "text": "تطلب منه تعديل الشيفرة فيقرأ الملفات وينفذ الأوامر بالنموذج الذي توصله، ويمكنك تشغيل جلسات أخرى بجانبه."
          }
        ],
        "items": [
          "الرخصة MIT، ويحاسبك المزوّد على اشتراك النموذج أو استخدام API.",
          "الإصدار 1.11.7 بتاريخ 19 ديسمبر 2026، وتلته تعديلات برمجية في 24 ديسمبر 2026.",
          "مثبّتات لأنظمة macOS وLinux وWindows، وتتضمن ملفات الإصدار FreeBSD أيضًا.",
          "القياس عن بُعد يعمل ما لم توقفه، أما مشاركة المحادثات الكاملة فمعطلة ما لم تفعّلها.",
          "تُفحص أوامر الصدفة المدمِّرة، لكن ذلك ليس بيئة معزولة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مستودع GitHub كما قُرئ في 25 ديسمبر 2026. لم يثبّت PromptQuorum الأداة ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت jcode",
        "content": "**اضبط القياس عن بُعد وحدّد ما يُسمح للوكيل بلمسه قبل أول جلسة.**",
        "items": [
          "القياس عن بُعد: يصف ملف [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md) إحصاءات استخدام مفعّلة ما لم توقفها، مع معرّف تثبيت عشوائي ورمز بلد يضيفه الخادم. أوقفها بالأمر jcode telemetry disable أو بضبط JCODE_NO_TELEMETRY=1.",
          "بيانات بموافقة صريحة: لا يُرسل بريد حسابك لدى المزوّد ولا المحادثات الكاملة إلا إذا فعّلت ذلك في [إعدادات القياس](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md).",
          "الذاكرة: [مفعّلة افتراضيًا](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). وعند الاسترجاع تُرسل الذكريات المحفوظة إلى [خدمة قرار مستضافة](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md) إذا كان هناك حساب أو مفتاح مدعوم.",
          "الأوامر: تصف الشيفرة [فحصًا للأوامر المدمِّرة](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)، فيُرفض بعضها ويُعلَّق بعضها حتى يقدّم النموذج تبريرًا. ويقول مؤلفوها إنه ليس بيئة معزولة.",
          "مشكلة معروفة: يذكر بلاغ مفتوح أن الفحص قد [يمنع أمر حذف خطأً](https://github.com/1jehuang/jcode/issues/932) عندما يعيد توجيه مخرجات الخطأ."
        ],
        "note": "هذه النقاط من المستودع كما قُرئ في 25 ديسمبر 2026 وقد تتغير."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "ما هو jcode؟",
        "content": [
          "**jcode وكيل برمجة مصمم للطرفية، مع خادم خلفي تتشاركه عدة جلسات.** وعندما يعدّل وكيلان المستودع نفسه يستطيع الخادم تنبيه أحدهما إلى أن ملفًا قرأه قد تغيّر.",
          "يقول المشروع إن عشر جلسات بلا واجهة استهلكت 62.02 MiB من الذاكرة في اختبار برمجي خاص به بتاريخ 20 ديسمبر 2026. الشيفرة في [1jehuang/jcode](https://github.com/1jehuang/jcode)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**استخدم [الموقع الرسمي](https://jcode.sh/) أو [أحدث إصدار](https://github.com/1jehuang/jcode/releases/tag/v1.11.7).**"
        ],
        "columns": [
          "المصدر",
          "المكان"
        ],
        "rows": [
          {
            "المصدر": "الموقع الرسمي",
            "المكان": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "المصدر": "macOS وLinux",
            "المكان": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "المصدر": "Windows (PowerShell)",
            "المكان": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "المصدر": "ملفات الإصدار",
            "المكان": "[إصدارات GitHub](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "المصدر": "الشيفرة المصدرية",
            "المكان": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "اقرأ سكربت التثبيت قبل تمريره إلى الصدفة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "**يوثّق المستودع هذه الوظائف.**"
        ],
        "items": [
          "عدة جلسات عبر خادم مشترك، مع وكلاء يستطيعون إطلاق مساعدين.",
          "تسجيل الدخول عبر Claude وCodex ومفاتيح API ومزوّدون كثيرون آخرون.",
          "نقاط اتصال محلية: [Ollama وLM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs) خياران مدمجان.",
          "خوادم MCP عبر stdio وStreamable HTTP وHTTP القديم مع أحداث الخادم.",
          "استئناف الجلسات وعرض الصور داخل الطرفية وإدخال الفيديو مع بعض النماذج."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "الواجهة",
          "الرخصة",
          "متى تناسب أكثر"
        ],
        "rows": [
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "الواجهة": "CLI, Desktop",
            "الرخصة": "MIT",
            "متى تناسب أكثر": "وكيل للطرفية أو سطح المكتب مع خيارات واسعة من المزوّدين."
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "الواجهة": "CLI",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "برمجة ثنائية تتمحور حول Git مع فروقات لعدة ملفات."
          },
          {
            "الأداة": "[Goose](/ar/power-local-llm/goose-review)",
            "الواجهة": "Desktop, CLI",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "تطبيق مكتبي وسطر أوامر تحت إشراف Linux Foundation."
          },
          {
            "الأداة": "[Codex CLI](/ar/power-local-llm/codex-cli-review)",
            "الواجهة": "CLI",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "وكيل الطرفية الخاص بـ OpenAI مع وضع النماذج المحلية."
          }
        ],
        "note": "الرخص والواجهات كما هي مدرجة في دليل PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل jcode مجاني؟",
            "a": "البرنامج برخصة MIT، أما النماذج التي توصلها فيحاسبك عليها مزوّدوها."
          },
          {
            "q": "هل يمكنه العمل دون اتصال؟",
            "a": "يمكن لنموذج محلي في Ollama أو LM Studio أن يجيب. أوقف القياس عن بُعد وانتبه إلى أن استرجاع الذاكرة يعتمد على خدمة عبر الإنترنت."
          },
          {
            "q": "كيف أوقف القياس عن بُعد؟",
            "a": "نفّذ jcode telemetry disable أو اضبط JCODE_NO_TELEMETRY=1 أو DO_NOT_TRACK=1. وتقول الوثائق إنه لا تُرسل حينها أي طلبات قياس."
          },
          {
            "q": "هل يسأل قبل كل أمر؟",
            "a": "لم نجد ما يفيد ذلك. الفحص الموثّق يشمل الأوامر المدمِّرة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "**يناسب jcode مستخدمي الطرفية الذين يديرون عدة جلسات ويريدون الاختيار بين نماذج مستضافة ومحلية.** أوقف القياس عن بُعد أولًا إن لم ترغب فيه، واستخدم جهازًا منفصلًا أو حاوية للأعمال التي يكون فيها الأمر الخاطئ مكلفًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/1jehuang/jcode)",
          "[وثيقة القياس عن بُعد](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[فحص مخاطر الأوامر](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[بنية الذاكرة](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[الإصدار v1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[الموقع الرسمي](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review)",
          "[مراجعة Aider](/ar/power-local-llm/aider-review)",
          "[مقارنة أدوات البرمجة والتطوير بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "jcode 리뷰: 텔레메트리는 끄기 전까지 전송됩니다",
    "seoTitle": "jcode 리뷰: 텔레메트리는 끄기 전까지 전송됩니다",
    "intro": "[jcode](https://jcode.sh/)는 개발자 1jehuang이 공개한 MIT 라이선스 무료 터미널 코딩 에이전트로, 하나의 공유 백그라운드 프로세스로 여러 세션을 실행합니다. 호스팅 제공업체와 Ollama, LM Studio 같은 로컬 서버를 모두 지원합니다. 이 리뷰는 GitHub 저장소의 문서와 소스를 바탕으로 하며 PromptQuorum은 jcode를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "jcode는 Ollama와 LM Studio를 지원하는 터미널 코딩 에이전트입니다. 사용 통계는 끄기 전까지 전송되고, 메모리 불러오기는 온라인 판정 서비스를 사용합니다.",
    "twitterDescription": "jcode는 무료 터미널 코딩 에이전트입니다. 텔레메트리, 메모리 서비스, 명령 검사 방식을 먼저 확인하세요.",
    "audience": "터미널에서 여러 코딩 에이전트를 나란히 쓰면서 무엇이 외부로 전송되는지 알고 싶은 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "jcode review",
    "targetKeywords": [
      "jcode 리뷰",
      "jcode 코딩 에이전트",
      "jcode ollama",
      "jcode 텔레메트리",
      "jcode 설치",
      "claude code 대안 오픈소스"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LM Studio",
      "Claude",
      "Codex"
    ],
    "current_hardware_mentioned": [
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**jcode는 많은 세션과 로컬 모델을 지원하는 무료 오픈 소스 터미널 코딩 에이전트입니다.** **먼저 확인할 점은 사용 텔레메트리가 끄기 전까지 전송된다는 것입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "jcode는 로컬 모델을 지원하나요?",
        "answer": "예. 소스에는 Ollama와 LM Studio가 API 키가 필요 없는 OpenAI 호환 로컬 엔드포인트로 등록되어 있습니다. 호스팅 제공업체는 각자의 로그인이나 키가 필요합니다.",
        "bullets": [
          "Ollama는 11434 포트를 사용합니다.",
          "LM Studio는 1234 포트를 사용합니다.",
          "메모리 불러오기에는 여전히 온라인 판정 서비스가 필요합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "jcode란",
        "anchor": "what-is-jcode"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "경쟁 도구와 대안",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "jcode는 터미널에서 실행되며 한 저장소에서 여러 에이전트를 조율할 수 있는 코딩 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "코드 변경을 요청하면 연결한 모델로 파일을 읽고 명령을 실행하며, 세션을 더 나란히 띄울 수 있습니다."
          }
        ],
        "items": [
          "라이선스는 MIT이며 모델 구독이나 API 사용료는 제공업체가 청구합니다.",
          "버전 1.11.7은 2026년 12월 19일 출시, 12월 24일에도 코드 커밋이 있습니다.",
          "macOS, Linux, Windows 설치 프로그램이 있으며 배포 파일에는 FreeBSD도 있습니다.",
          "텔레메트리는 옵트아웃 방식이며 전체 대화 공유는 켜지 않으면 꺼져 있습니다.",
          "파괴적인 셸 명령은 검사하지만 샌드박스는 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 GitHub 저장소 기준입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "jcode 설치 전에",
        "content": "**첫 세션 전에 텔레메트리를 설정하고 에이전트가 건드려도 되는 범위를 정하세요.**",
        "items": [
          "텔레메트리: [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)에 따르면 사용 통계는 옵트아웃 방식이며 무작위 설치 ID와 서버가 붙이는 국가 코드가 포함됩니다. jcode telemetry disable 또는 JCODE_NO_TELEMETRY=1로 끕니다.",
          "동의가 필요한 데이터: 제공업체 계정 이메일과 전체 대화 기록은 [텔레메트리 설정](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)에서 켠 경우에만 전송됩니다.",
          "메모리: 메모리 기능은 [기본으로 켜져 있습니다](https://github.com/1jehuang/jcode/blob/master/crates/jcode-config-types/src/lib.rs). 지원되는 계정이나 키가 설정되어 있으면 불러올 때 저장된 내용이 [온라인 판정 서비스](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)로 전송됩니다.",
          "명령: 소스에는 [파괴적 명령 검사](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)가 설명되어 있습니다. 일부는 거부되고 일부는 모델이 이유를 제시할 때까지 보류됩니다. 작성자는 샌드박스가 아니라고 밝힙니다.",
          "알려진 문제: 오류 출력을 리디렉션하는 삭제 명령이 [잘못 차단될 수 있다](https://github.com/1jehuang/jcode/issues/932)는 미해결 제보가 있습니다."
        ],
        "note": "2026년 12월 25일에 읽은 저장소 기준이며 이후 바뀔 수 있습니다."
      },
      "overview": {
        "id": "what-is-jcode",
        "title": "jcode란",
        "content": [
          "**jcode는 터미널용 코딩 에이전트로, 여러 세션이 백그라운드 서버를 공유합니다.** 두 에이전트가 같은 저장소를 편집하면 서버가 읽었던 파일이 바뀌었다고 알려줄 수 있습니다.",
          "프로젝트는 2026년 12월 20일 자체 스크립트 테스트에서 화면 없는 세션 10개의 메모리 사용량이 62.02 MiB였다고 밝힙니다. 코드는 [1jehuang/jcode](https://github.com/1jehuang/jcode)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[공식 사이트](https://jcode.sh/) 또는 [최신 릴리스](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)를 이용하세요.**"
        ],
        "columns": [
          "출처",
          "위치"
        ],
        "rows": [
          {
            "출처": "공식 사이트",
            "위치": "[jcode.sh](https://jcode.sh/)"
          },
          {
            "출처": "macOS 및 Linux",
            "위치": "curl -fsSL https://jcode.sh/install | bash"
          },
          {
            "출처": "Windows (PowerShell)",
            "위치": "irm https://jcode.sh/install.ps1 | iex"
          },
          {
            "출처": "배포 파일",
            "위치": "[GitHub 릴리스](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)"
          },
          {
            "출처": "소스 코드",
            "위치": "[GitHub](https://github.com/1jehuang/jcode)"
          }
        ],
        "note": "설치 스크립트는 셸에 넘기기 전에 내용을 확인하세요."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "**저장소 문서에 있는 기능입니다.**"
        ],
        "items": [
          "공유 서버를 통한 여러 세션과 보조 에이전트 생성.",
          "Claude와 Codex 로그인, API 키 및 다양한 제공업체.",
          "로컬 엔드포인트: [Ollama와 LM Studio](https://github.com/1jehuang/jcode/blob/master/crates/jcode-provider-metadata/src/catalog.rs)가 기본 선택지로 제공됩니다.",
          "stdio, Streamable HTTP, 기존 HTTP+SSE 방식의 MCP 서버.",
          "세션 이어하기, 터미널 내 이미지 표시, 일부 모델의 비디오 입력."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "인터페이스",
          "라이선스",
          "더 적합한 경우"
        ],
        "rows": [
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "인터페이스": "CLI, Desktop",
            "라이선스": "MIT",
            "더 적합한 경우": "제공업체 선택이 넓은 터미널 또는 데스크톱 에이전트."
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "인터페이스": "CLI",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "여러 파일 차이를 다루는 Git 중심의 페어 프로그래밍."
          },
          {
            "도구": "[Goose](/ko/power-local-llm/goose-review)",
            "인터페이스": "Desktop, CLI",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "Linux Foundation이 관리하며 데스크톱 앱도 있는 CLI."
          },
          {
            "도구": "[Codex CLI](/ko/power-local-llm/codex-cli-review)",
            "인터페이스": "CLI",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "로컬 모델 모드를 갖춘 OpenAI의 터미널 에이전트."
          }
        ],
        "note": "라이선스와 인터페이스는 PromptQuorum 디렉터리 기준입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "jcode는 무료인가요?",
            "a": "소프트웨어는 MIT 라이선스입니다. 연결한 모델 비용은 각 제공업체가 청구합니다."
          },
          {
            "q": "완전히 오프라인으로 쓸 수 있나요?",
            "a": "Ollama나 LM Studio의 로컬 모델이 응답할 수 있습니다. 텔레메트리를 끄고, 메모리 불러오기는 온라인 서비스에 의존한다는 점을 유의하세요."
          },
          {
            "q": "텔레메트리는 어떻게 끄나요?",
            "a": "jcode telemetry disable을 실행하거나 JCODE_NO_TELEMETRY=1 또는 DO_NOT_TRACK=1을 설정하세요. 문서에 따르면 이후 텔레메트리 요청은 없습니다."
          },
          {
            "q": "명령마다 확인을 요청하나요?",
            "a": "그런 설명은 찾지 못했습니다. 문서화된 검사는 파괴적 명령에 적용됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "**여러 세션을 돌리며 호스팅 모델과 로컬 모델 중에서 고르고 싶은 터미널 사용자에게 맞습니다.** 원하지 않으면 먼저 텔레메트리를 끄고, 잘못된 명령의 피해가 큰 작업은 별도 장비나 컨테이너에서 하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/1jehuang/jcode)",
          "[텔레메트리 문서](https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md)",
          "[명령 위험 검사](https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs)",
          "[메모리 구조](https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md)",
          "[릴리스 v1.11.7](https://github.com/1jehuang/jcode/releases/tag/v1.11.7)",
          "[공식 사이트](https://jcode.sh/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 앱 디렉터리](/ko/directory)",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review)",
          "[Aider 리뷰](/ko/power-local-llm/aider-review)",
          "[로컬 AI 코드·개발 도구 비교](/ko/power-local-llm/local-llm-code-development-compared)"
        ]
      }
    }
  },
}
