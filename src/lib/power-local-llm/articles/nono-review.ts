// nono Review
// Slug: nono-review
// Sources (read 2026-12-25, no hands-on testing): README, LICENSE, SECURITY.md, docs/cli (installation, quickstart, networking, flags, audit, rollback, security model, WSL2),
// crates/nono-cli/src/update_check.rs, releases and commits of nolabs-ai/nono.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "nono: Agent Sandbox Leaves the Network Open by Default",
    "seoTitle": "nono: Agent Sandbox Leaves the Network Open by Default",
    "intro": "nono is an open-source tool that runs AI agents and other commands inside an operating system sandbox, using Landlock on Linux and Seatbelt on macOS. Its documentation says that network access stays unrestricted unless you limit it. This review rests on the GitHub repository and the documentation inside it; PromptQuorum has not installed or tested nono.",
    "metaDescription": "nono review: an Apache 2.0 sandbox for coding agents on macOS, Linux and WSL2. File access is granted by you, but network access is open by default.",
    "twitterDescription": "nono review: an Apache 2.0 sandbox for coding agents on macOS, Linux and WSL2. File access is granted by you, but network access is open by default.",
    "audience": "People who let a coding agent run commands on their own computer and want to limit which files and hosts it can reach.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nono review",
    "targetKeywords": [
      "nono review",
      "nono sandbox",
      "ai agent sandbox",
      "sandbox coding agent locally"
    ],
    "originalSource": "https://nono.sh",
    "nugget": {
      "angle": "Agent Sandbox Leaves the Network Open by Default",
      "fact": "By default the sandboxed process has unrestricted network access; blocking it needs --block-net, a domain allowlist or a profile with network rules.",
      "sourceUrl": "https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx",
      "readDate": "2026-12-25"
    },
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono is an Apache 2.0 command-line sandbox that limits which files, credentials and hosts an AI agent can use.** **Add a network rule yourself: by default the sandboxed process can still connect anywhere.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does nono block an agent’s network access by default?",
        "answer": "No. The networking documentation says the sandboxed process has unrestricted network access by default. `--block-net`, `--allow-domain` or a profile with network rules restricts it.",
        "bullets": [
          "`--block-net` cuts outbound connections.",
          "`--allow-domain` allows named hosts and blocks the rest.",
          "On WSL2, per-port filtering and the credential proxy are limited."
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
        "label": "Before You Install nono",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is nono?",
        "anchor": "what-is-nono"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Licence",
        "anchor": "privacy"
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
            "text": "nono wraps a command in a kernel-enforced sandbox that controls file access, network access, credentials and commands, and records each session."
          },
          {
            "type": "plain-terms",
            "text": "It is a fence around an AI agent: you decide which folders and websites it may touch, and the operating system enforces the rule."
          }
        ],
        "items": [
          "Latest release v0.84.0, dated 16 December 2026; code changes continued on 21 December 2026.",
          "Runs on macOS, Linux with kernel 5.13 or later, and Windows through WSL2; native Windows is not supported.",
          "It is a capability sandbox on the shared kernel, not a virtual machine, as the project states itself.",
          "`--allow-gpu` opens GPU access for local inference on Apple silicon Macs and Linux."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install nono",
        "content": "**Know what the sandbox leaves open before you trust an agent with it.**",
        "items": [
          "Network: open by default. Use `--block-net` or an allowlist of domains.",
          "Local model server: `--open-port` allows one localhost port. The documentation says that on Linux this also permits that port on any IP address.",
          "Update check: once a day nono sends a random installation ID, version, operating system and processor type to update.nono.sh. `NONO_NO_UPDATE_CHECK=1` stops it.",
          "Boundary: the project says nono is not a VM; a kernel flaw is outside what it can stop.",
          "What this page adds: the defaults that stay open, next to agents with built-in isolation."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested nono."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "What Is nono?",
        "content": [
          "**nono is a sandbox you put around an agent you already use, such as Claude Code, Codex, OpenCode or your own program.** The rules are written in profiles that sit outside the agent’s reach, and the same binary runs on a laptop, in CI or in a container.",
          "The README also lists tool sandboxes with their own permissions, a proxy that keeps API keys outside the sandbox, signature checks for skills and instruction files, session audit and rollback of file changes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install the single binary, then start your agent through `nono run`.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Homebrew (macOS, Linux)",
            "How to get it": "`brew install nono`"
          },
          {
            "Option": "Linux packages",
            "How to get it": ".deb and .rpm from GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            "Option": "Restricted run",
            "How to get it": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "Option": "Price",
            "How to get it": "Free, Apache 2.0"
          },
          {
            "Option": "Website",
            "How to get it": "[nono.sh](https://nono.sh)"
          },
          {
            "Option": "Source code",
            "How to get it": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "Release v0.84.0 is dated 16 December 2026 and the repository’s last code change seen here is dated 21 December 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These functions are described in the project’s own documents and were not tested.**"
        ],
        "items": [
          "**File rules:** a process reaches only the paths you grant.",
          "**Network rules:** block all, or allow named domains, paths and methods.",
          "**Credential injection:** the proxy adds the real API key so the key stays outside the sandbox.",
          "**Audit:** every `nono run` session is recorded by default, with an integrity layer.",
          "**Rollback:** `--rollback` snapshots tracked files and lets you restore them."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Licence",
        "content": [
          "**The sandbox runs on your machine and your rules limit what the sandboxed process can send.** The agent’s own model calls go wherever that agent is configured to send them, unless the network rules stop them.",
          "For local inference the flags reference shows `nono run --allow-gpu -- llama-cli -m ./model.gguf`. GPU access covers Metal on Apple silicon, NVIDIA and AMD devices on Linux and DirectX passthrough on WSL2; Intel Macs are not supported.",
          "The update check sends no hardware identifiers or account data, according to the source file. nono is licensed Apache 2.0."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "Licence",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[NanoClaw](/power-local-llm/nanoclaw-review)",
            "Licence": "MIT",
            "Key difference": "A personal agent that runs each session in its own container; a full agent, not a wrapper for yours"
          },
          {
            "Tool": "[Moltis](/power-local-llm/moltis-review)",
            "Licence": "MIT",
            "Key difference": "An agent server with sandboxed commands through Docker, Podman, Apple Container or WASM"
          },
          {
            "Tool": "[Frona](/power-local-llm/frona-review)",
            "Licence": "BSL-1.1",
            "Key difference": "A self-hosted assistant platform whose agents run in sandboxes; source-available, not open source"
          }
        ],
        "note": "These are agents that isolate their own work, not wrappers like nono. Licence and features come from their reviews on this site; none was tested against nono."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does nono work on Windows?",
            "a": "Through WSL2 only. Some network features are unavailable or blocked there, according to the WSL2 page."
          },
          {
            "q": "Can the agent change its own rules?",
            "a": "The documentation says a sandboxed process cannot widen its own kernel policy; only a trusted part outside can grant more."
          },
          {
            "q": "Is it a replacement for a virtual machine?",
            "a": "No. The project says it limits what a process may do on the shared kernel and can be combined with a container or microVM."
          },
          {
            "q": "Is it finished software?",
            "a": "The README says the project is heading to a 1.0 release and that API changes may still occur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "nono fits people who already run a coding agent locally and want file, network and credential limits without setting up a virtual machine. Set a network rule on every run that needs one, and add a VM if you need a hardware boundary."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — features, platforms and installation, read 25 December 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — default network behaviour, localhost ports and GPU access",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — what the update check sends and what is recorded",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — what the sandbox does not do and WSL2 limits",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — version and date"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[NanoClaw Review](/power-local-llm/nanoclaw-review) — A personal agent that runs each session in its own container; a full agent, not a wrapper for yours",
          "[Moltis Review](/power-local-llm/moltis-review) — An agent server with sandboxed commands through Docker, Podman, Apple Container or WASM",
          "[Frona Review](/power-local-llm/frona-review) — A self-hosted assistant platform whose agents run in sandboxes; source-available, not open source",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "nono: Agent Sandbox Leaves the Network Open by Default",
      "description": "nono review: an Apache 2.0 sandbox for coding agents on macOS, Linux and WSL2. File access is granted by you, but network access is open by default.",
      "url": "https://www.promptquorum.com/power-local-llm/nono-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "nono"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nono-review"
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
          "name": "nono Review",
          "item": "https://www.promptquorum.com/power-local-llm/nono-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "nono: Agenten-Sandbox, Netz ist standardmäßig offen",
    "seoTitle": "nono: Agenten-Sandbox, Netz ist standardmäßig offen",
    "intro": "nono ist ein quelloffenes Werkzeug, das KI-Agenten und andere Befehle in einer Sandbox des Betriebssystems ausführt, mit Landlock unter Linux und Seatbelt unter macOS. Laut Dokumentation bleibt der Netzzugriff unbeschränkt, solange Sie ihn nicht einschränken. Grundlage sind das GitHub-Repository und die dortige Dokumentation; PromptQuorum hat nono weder installiert noch getestet.",
    "metaDescription": "nono-Rezension: Apache-2.0-Sandbox für Coding-Agenten auf macOS, Linux und WSL2. Dateizugriff geben Sie frei, der Netzzugriff ist von Haus aus offen.",
    "twitterDescription": "nono-Rezension: Apache-2.0-Sandbox für Coding-Agenten auf macOS, Linux und WSL2. Dateizugriff geben Sie frei, der Netzzugriff ist von Haus aus offen.",
    "audience": "Alle, die einen Coding-Agenten Befehle auf dem eigenen Rechner ausführen lassen und begrenzen wollen, welche Dateien und Server er erreicht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nono Rezension",
    "targetKeywords": [
      "nono rezension",
      "nono sandbox",
      "sandbox für ki-agenten",
      "coding-agent lokal absichern"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono ist eine Apache-2.0-Sandbox für die Kommandozeile, die begrenzt, welche Dateien, Zugangsdaten und Server ein KI-Agent nutzen kann.** **Setzen Sie selbst eine Netzregel: Standardmäßig kann der Prozess in der Sandbox weiterhin überallhin verbinden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sperrt nono den Netzzugriff eines Agenten standardmäßig?",
        "answer": "Nein. Laut Netzwerkdokumentation hat der Prozess in der Sandbox standardmäßig unbeschränkten Netzzugriff. `--block-net`, `--allow-domain` oder ein Profil mit Netzregeln schränkt ihn ein.",
        "bullets": [
          "`--block-net` kappt ausgehende Verbindungen.",
          "`--allow-domain` erlaubt benannte Hosts und sperrt den Rest.",
          "Unter WSL2 sind Portfilter und Zugangsdaten-Proxy eingeschränkt."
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
        "label": "Bevor Sie nono installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist nono?",
        "anchor": "what-is-nono"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Laut den Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Lizenz",
        "anchor": "privacy"
      },
      {
        "label": "Vergleichbare Werkzeuge und Alternativen",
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
            "text": "nono hüllt einen Befehl in eine vom Kernel durchgesetzte Sandbox, die Dateien, Netz, Zugangsdaten und Befehle steuert und jede Sitzung protokolliert."
          },
          {
            "type": "plain-terms",
            "text": "Es ist ein Zaun um einen KI-Agenten: Sie legen fest, welche Ordner und Webseiten er anfassen darf, und das Betriebssystem setzt die Regel durch."
          }
        ],
        "items": [
          "Neuestes Release v0.84.0 vom 16. Dezember 2026; Codeänderungen liefen am 21. Dezember 2026 weiter.",
          "Läuft unter macOS, Linux ab Kernel 5.13 und Windows über WSL2; natives Windows wird nicht unterstützt.",
          "Laut Projekt ist es eine Rechte-Sandbox auf dem gemeinsamen Kernel, keine virtuelle Maschine.",
          "`--allow-gpu` öffnet den GPU-Zugriff für lokale Inferenz auf Macs mit Apple-Chip und unter Linux."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie nono installieren",
        "content": "**Klären Sie, was die Sandbox offen lässt, bevor Sie ihr einen Agenten anvertrauen.**",
        "items": [
          "Netz: standardmäßig offen. Nutzen Sie `--block-net` oder eine Liste erlaubter Domains.",
          "Lokaler Modellserver: `--open-port` gibt einen localhost-Port frei. Laut Dokumentation erlaubt das unter Linux diesen Port auch zu jeder IP-Adresse.",
          "Update-Prüfung: Einmal täglich sendet nono eine zufällige Installationskennung, Version, Betriebssystem und Prozessortyp an update.nono.sh. `NONO_NO_UPDATE_CHECK=1` beendet das.",
          "Grenze: Laut Projekt ist nono keine VM; eine Kernel-Lücke kann es nicht abfangen.",
          "Was diese Seite ergänzt: die offenen Voreinstellungen, neben Agenten mit eingebauter Isolation."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nono weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "Was ist nono?",
        "content": [
          "**nono ist eine Sandbox um einen Agenten, den Sie bereits nutzen, etwa Claude Code, Codex, OpenCode oder ein eigenes Programm.** Die Regeln stehen in Profilen außerhalb der Reichweite des Agenten, und dieselbe Binärdatei läuft auf dem Laptop, in CI oder im Container.",
          "Die README nennt außerdem Tool-Sandboxes mit eigenen Rechten, einen Proxy, der API-Schlüssel außerhalb der Sandbox hält, Signaturprüfungen für Skills und Anweisungsdateien, Sitzungsprotokolle und das Zurücksetzen von Dateiänderungen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie die einzelne Binärdatei und starten Sie den Agenten über `nono run`.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Homebrew (macOS, Linux)",
            "So erhalten Sie es": "`brew install nono`"
          },
          {
            "Option": "Linux-Pakete",
            "So erhalten Sie es": ".deb und .rpm aus GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            "Option": "Eingeschränkter Start",
            "So erhalten Sie es": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos, Apache 2.0"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[nono.sh](https://nono.sh)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "Das Release v0.84.0 trägt das Datum 16. Dezember 2026, die letzte hier gesehene Codeänderung im Repository den 21. Dezember 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Laut den Quellen belegte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt das Projekt selbst; sie wurden nicht getestet.**"
        ],
        "items": [
          "**Dateiregeln:** Ein Prozess erreicht nur die freigegebenen Pfade.",
          "**Netzregeln:** alles sperren oder benannte Domains, Pfade und Methoden erlauben.",
          "**Zugangsdaten:** Der Proxy setzt den echten API-Schlüssel ein, der Schlüssel bleibt außerhalb der Sandbox.",
          "**Protokoll:** Jede `nono run`-Sitzung wird standardmäßig mit Integritätsschutz aufgezeichnet.",
          "**Rollback:** `--rollback` sichert verfolgte Dateien und stellt sie wieder her."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Lizenz",
        "content": [
          "**Die Sandbox läuft auf Ihrem Rechner, und Ihre Regeln begrenzen, was der isolierte Prozess senden kann.** Die Modellaufrufe des Agenten gehen dorthin, wo er konfiguriert ist, sofern die Netzregeln sie nicht stoppen.",
          "Für lokale Inferenz zeigt die Flag-Referenz `nono run --allow-gpu -- llama-cli -m ./model.gguf`. Der GPU-Zugriff umfasst Metal auf Apple-Chips, NVIDIA- und AMD-Geräte unter Linux und DirectX-Durchreichung unter WSL2; Intel-Macs werden nicht unterstützt.",
          "Laut Quelldatei sendet die Update-Prüfung keine Hardwarekennungen oder Kontodaten. nono steht unter Apache 2.0."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Vergleichbare Werkzeuge und Alternativen",
        "itemHeadings": true,
        "columns": [
          "Werkzeug",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[NanoClaw](/de/power-local-llm/nanoclaw-review)",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Ein persönlicher Agent, der jede Sitzung in einem eigenen Container ausführt; ein ganzer Agent, keine Hülle für Ihren"
          },
          {
            "Werkzeug": "[Moltis](/de/power-local-llm/moltis-review)",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Ein Agentenserver mit Befehlen in einer Sandbox über Docker, Podman, Apple Container oder WASM"
          },
          {
            "Werkzeug": "[Frona](/de/power-local-llm/frona-review)",
            "Lizenz": "BSL-1.1",
            "Wichtigster Unterschied": "Eine selbst gehostete Assistenzplattform mit Agenten in Sandboxes; Quellcode einsehbar, aber nicht Open Source"
          }
        ],
        "note": "Dies sind Agenten, die ihre eigene Arbeit isolieren, keine Hüllen wie nono. Lizenz und Funktionen stammen aus ihren Rezensionen auf dieser Website; keiner wurde mit nono verglichen getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft nono unter Windows?",
            "a": "Nur über WSL2. Dort fehlen laut WSL2-Seite einige Netzfunktionen oder sind gesperrt."
          },
          {
            "q": "Kann der Agent seine Regeln ändern?",
            "a": "Laut Dokumentation kann ein Prozess in der Sandbox seine Kernel-Richtlinie nicht erweitern; nur ein vertrauenswürdiger Teil außerhalb kann mehr gewähren."
          },
          {
            "q": "Ersetzt es eine virtuelle Maschine?",
            "a": "Nein. Laut Projekt begrenzt es, was ein Prozess auf dem gemeinsamen Kernel darf, und lässt sich mit Container oder MicroVM kombinieren."
          },
          {
            "q": "Ist die Software fertig?",
            "a": "Laut README ist sie auf dem Weg zur Version 1.0, API-Änderungen sind noch möglich."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "nono passt zu Leuten, die bereits lokal mit einem Coding-Agenten arbeiten und Datei-, Netz- und Zugangsgrenzen ohne virtuelle Maschine wollen. Setzen Sie bei jedem Lauf, der sie braucht, eine Netzregel, und ergänzen Sie eine VM, wenn Sie eine Hardwaregrenze brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — Funktionen, Plattformen und Installation, gelesen am 25. Dezember 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — Netzverhalten, localhost-Ports und GPU-Zugriff",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — Update-Prüfung und Protokollierung",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — Grenzen der Sandbox und von WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — Version und Datum"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[NanoClaw Rezension](/de/power-local-llm/nanoclaw-review) — Ein persönlicher Agent, der jede Sitzung in einem eigenen Container ausführt; ein ganzer Agent, keine Hülle für Ihren",
          "[Moltis Rezension](/de/power-local-llm/moltis-review) — Ein Agentenserver mit Befehlen in einer Sandbox über Docker, Podman, Apple Container oder WASM",
          "[Frona Rezension](/de/power-local-llm/frona-review) — Eine selbst gehostete Assistenzplattform mit Agenten in Sandboxes; Quellcode einsehbar, aber nicht Open Source",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "nono : bac à sable d’agents, réseau ouvert par défaut",
    "seoTitle": "nono : bac à sable d’agents, réseau ouvert par défaut",
    "intro": "nono est un outil open source qui exécute des agents IA et d’autres commandes dans un bac à sable du système, avec Landlock sous Linux et Seatbelt sous macOS. Sa documentation indique que l’accès réseau reste illimité tant que vous ne le restreignez pas. Cet avis repose sur le dépôt GitHub et sa documentation ; PromptQuorum n’a ni installé ni testé nono.",
    "metaDescription": "Avis sur nono : bac à sable Apache 2.0 pour agents de code sous macOS, Linux et WSL2. Vous ouvrez les fichiers, mais le réseau reste ouvert par défaut.",
    "twitterDescription": "Avis sur nono : bac à sable Apache 2.0 pour agents de code sous macOS, Linux et WSL2. Vous ouvrez les fichiers, mais le réseau reste ouvert par défaut.",
    "audience": "Ceux qui laissent un agent de code lancer des commandes sur leur ordinateur et veulent limiter les fichiers et serveurs accessibles.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis nono",
    "targetKeywords": [
      "avis nono",
      "nono sandbox",
      "bac à sable pour agent ia",
      "isoler un agent de code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono est un bac à sable Apache 2.0 en ligne de commande qui limite les fichiers, identifiants et serveurs qu’un agent d’IA peut utiliser.** **Ajoutez vous-même une règle réseau : par défaut, le processus isolé peut toujours se connecter partout.**",
    "quickAnswerTop": {
      "fr": {
        "question": "nono bloque-t-il par défaut l’accès réseau d’un agent ?",
        "answer": "Non. La documentation réseau indique que le processus isolé a par défaut un accès réseau illimité. `--block-net`, `--allow-domain` ou un profil avec règles réseau le restreint.",
        "bullets": [
          "`--block-net` coupe les connexions sortantes.",
          "`--allow-domain` autorise des hôtes nommés et bloque le reste.",
          "Sous WSL2, le filtrage par port et le proxy d’identifiants sont limités."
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
        "label": "Avant d’installer nono",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que nono ?",
        "anchor": "what-is-nono"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et licence",
        "anchor": "privacy"
      },
      {
        "label": "Outils comparables et alternatives",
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
            "text": "nono place une commande dans un bac à sable appliqué par le noyau, qui contrôle fichiers, réseau, identifiants et commandes, et journalise chaque session."
          },
          {
            "type": "plain-terms",
            "text": "C’est une clôture autour d’un agent d’IA : vous choisissez les dossiers et sites qu’il peut toucher, et le système fait respecter la règle."
          }
        ],
        "items": [
          "Dernière version v0.84.0 du 16 décembre 2026 ; le code évoluait encore le 21 décembre 2026.",
          "Fonctionne sous macOS, Linux à partir du noyau 5.13 et Windows via WSL2 ; Windows natif n’est pas pris en charge.",
          "Selon le projet, c’est un bac à sable de droits sur le noyau partagé, pas une machine virtuelle.",
          "`--allow-gpu` ouvre le GPU pour l’inférence locale sur Mac à puce Apple et sous Linux."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer nono",
        "content": "**Sachez ce que le bac à sable laisse ouvert avant de lui confier un agent.**",
        "items": [
          "Réseau : ouvert par défaut. Utilisez `--block-net` ou une liste de domaines autorisés.",
          "Serveur de modèle local : `--open-port` autorise un port localhost. Selon la documentation, sous Linux cela autorise aussi ce port vers n’importe quelle adresse IP.",
          "Vérification des mises à jour : une fois par jour, nono envoie à update.nono.sh un identifiant aléatoire, la version, le système et le type de processeur. `NONO_NO_UPDATE_CHECK=1` l’arrête.",
          "Limite : le projet précise que nono n’est pas une VM ; une faille du noyau dépasse son rôle.",
          "Apport de cette page : les réglages ouverts par défaut, à côté d’agents à isolation intégrée."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé nono."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "Qu’est-ce que nono ?",
        "content": [
          "**nono est un bac à sable à placer autour d’un agent que vous utilisez déjà, comme Claude Code, Codex, OpenCode ou votre programme.** Les règles figurent dans des profils hors de portée de l’agent, et le même binaire tourne sur un portable, en CI ou dans un conteneur.",
          "Le README cite aussi des bacs à sable par outil, un proxy qui garde les clés d’API à l’extérieur, la vérification de signatures des skills et fichiers d’instructions, l’audit de session et l’annulation des modifications."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Installez le binaire unique, puis lancez votre agent avec `nono run`.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Homebrew (macOS, Linux)",
            "Comment l’obtenir": "`brew install nono`"
          },
          {
            "Option": "Paquets Linux",
            "Comment l’obtenir": ".deb et .rpm dans GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            "Option": "Lancement restreint",
            "Comment l’obtenir": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit, Apache 2.0"
          },
          {
            "Option": "Site",
            "Comment l’obtenir": "[nono.sh](https://nono.sh)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "La version v0.84.0 est datée du 16 décembre 2026 et la dernière modification de code vue ici dans le dépôt du 21 décembre 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites par le projet lui-même et n’ont pas été testées.**"
        ],
        "items": [
          "**Règles de fichiers :** le processus n’atteint que les chemins autorisés.",
          "**Règles réseau :** tout bloquer ou autoriser des domaines, chemins et méthodes précis.",
          "**Identifiants :** le proxy ajoute la vraie clé d’API, qui reste hors du bac à sable.",
          "**Audit :** chaque session `nono run` est enregistrée par défaut avec contrôle d’intégrité.",
          "**Retour arrière :** `--rollback` sauvegarde les fichiers suivis et permet de les restaurer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et licence",
        "content": [
          "**Le bac à sable tourne sur votre machine et vos règles limitent ce que le processus isolé peut envoyer.** Les appels de l’agent à son modèle vont là où il est configuré, sauf si les règles réseau les arrêtent.",
          "Pour l’inférence locale, la référence des options montre `nono run --allow-gpu -- llama-cli -m ./model.gguf`. L’accès GPU couvre Metal sur puce Apple, les cartes NVIDIA et AMD sous Linux et la redirection DirectX sous WSL2 ; les Mac Intel ne sont pas pris en charge.",
          "Selon le fichier source, la vérification n’envoie ni identifiant matériel ni donnée de compte. nono est sous Apache 2.0."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Outils comparables et alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[NanoClaw](/fr/power-local-llm/nanoclaw-review)",
            "Licence": "MIT",
            "Différence principale": "Agent personnel qui exécute chaque session dans son conteneur ; un agent complet, pas une enveloppe pour le vôtre"
          },
          {
            "Outil": "[Moltis](/fr/power-local-llm/moltis-review)",
            "Licence": "MIT",
            "Différence principale": "Serveur d’agent avec commandes isolées via Docker, Podman, Apple Container ou WASM"
          },
          {
            "Outil": "[Frona](/fr/power-local-llm/frona-review)",
            "Licence": "BSL-1.1",
            "Différence principale": "Plateforme d’assistants auto-hébergée aux agents isolés ; code consultable mais pas open source"
          }
        ],
        "note": "Ce sont des agents qui isolent leur propre travail, pas des enveloppes comme nono. Licence et fonctions viennent de leur avis sur ce site ; aucun n’a été testé face à nono."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "nono fonctionne-t-il sous Windows ?",
            "a": "Uniquement via WSL2. Selon la page WSL2, certaines fonctions réseau y manquent ou sont bloquées."
          },
          {
            "q": "L’agent peut-il modifier ses règles ?",
            "a": "Selon la documentation, un processus isolé ne peut pas élargir sa politique noyau ; seule une partie de confiance à l’extérieur peut accorder davantage."
          },
          {
            "q": "Remplace-t-il une machine virtuelle ?",
            "a": "Non. Le projet dit limiter ce qu’un processus peut faire sur le noyau partagé, et pouvoir se combiner à un conteneur ou une microVM."
          },
          {
            "q": "Le logiciel est-il terminé ?",
            "a": "Le README indique qu’il avance vers la version 1.0 et que l’API peut encore changer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "nono convient à ceux qui font déjà tourner un agent de code en local et veulent limiter fichiers, réseau et identifiants sans machine virtuelle. Fixez une règle réseau à chaque exécution qui en a besoin, et ajoutez une VM s’il faut une barrière matérielle."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — fonctions, plateformes et installation, lues le 25 décembre 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — comportement réseau, ports localhost et GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — vérification des mises à jour et audit",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — limites du bac à sable et de WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — version et date"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur NanoClaw](/fr/power-local-llm/nanoclaw-review) — Agent personnel qui exécute chaque session dans son conteneur ; un agent complet, pas une enveloppe pour le vôtre",
          "[Avis sur Moltis](/fr/power-local-llm/moltis-review) — Serveur d’agent avec commandes isolées via Docker, Podman, Apple Container ou WASM",
          "[Avis sur Frona](/fr/power-local-llm/frona-review) — Plateforme d’assistants auto-hébergée aux agents isolés ; code consultable mais pas open source",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "nono: aislador de agentes con la red abierta de fábrica",
    "seoTitle": "nono: aislador de agentes con la red abierta de fábrica",
    "intro": "nono es una herramienta de código abierto que ejecuta agentes de IA y otras órdenes dentro de un entorno aislado del sistema operativo, con Landlock en Linux y Seatbelt en macOS. Su documentación indica que el acceso a la red no se restringe mientras no lo limites. Esta reseña se basa en el repositorio de GitHub y su documentación; PromptQuorum no ha instalado ni probado nono.",
    "metaDescription": "Reseña de nono: sandbox Apache 2.0 para agentes de programación en macOS, Linux y WSL2. Tú autorizas los archivos, pero la red está abierta de fábrica.",
    "twitterDescription": "Reseña de nono: sandbox Apache 2.0 para agentes de programación en macOS, Linux y WSL2. Tú autorizas los archivos, pero la red está abierta de fábrica.",
    "audience": "Quienes dejan que un agente de programación ejecute órdenes en su equipo y quieren limitar a qué archivos y servidores llega.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de nono",
    "targetKeywords": [
      "reseña nono",
      "nono sandbox",
      "sandbox para agentes de ia",
      "aislar un agente de código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono es un entorno aislado Apache 2.0 de línea de comandos que limita qué archivos, credenciales y servidores puede usar un agente de IA.** **Añade tú una regla de red: de fábrica, el proceso aislado sigue pudiendo conectarse a cualquier sitio.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Bloquea nono la red de un agente por defecto?",
        "answer": "No. La documentación de red dice que el proceso aislado tiene por defecto acceso sin restricciones. `--block-net`, `--allow-domain` o un perfil con reglas de red lo limita.",
        "bullets": [
          "`--block-net` corta las conexiones salientes.",
          "`--allow-domain` permite hosts concretos y bloquea el resto.",
          "En WSL2 el filtrado por puerto y el proxy de credenciales son limitados."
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
        "label": "Antes de instalar nono",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es nono?",
        "anchor": "what-is-nono"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y licencia",
        "anchor": "privacy"
      },
      {
        "label": "Herramientas comparables y alternativas",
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
            "text": "nono mete una orden en un aislamiento que aplica el núcleo, controla archivos, red, credenciales y órdenes, y registra cada sesión."
          },
          {
            "type": "plain-terms",
            "text": "Es una valla alrededor de un agente de IA: decides qué carpetas y webs puede tocar y el sistema operativo hace cumplir la regla."
          }
        ],
        "items": [
          "Última versión v0.84.0, del 16 de diciembre de 2026; el código seguía cambiando el 21 de diciembre de 2026.",
          "Funciona en macOS, Linux con núcleo 5.13 o posterior y Windows mediante WSL2; no admite Windows nativo.",
          "Según el propio proyecto, es un aislamiento de permisos sobre el núcleo compartido, no una máquina virtual.",
          "`--allow-gpu` abre la GPU para inferencia local en Mac con chip de Apple y en Linux."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar nono",
        "content": "**Conoce lo que el aislamiento deja abierto antes de confiarle un agente.**",
        "items": [
          "Red: abierta por defecto. Usa `--block-net` o una lista de dominios permitidos.",
          "Servidor de modelo local: `--open-port` permite un puerto localhost. Según la documentación, en Linux eso autoriza también ese puerto hacia cualquier dirección IP.",
          "Comprobación de versiones: una vez al día nono envía a update.nono.sh un identificador aleatorio, versión, sistema y tipo de procesador. `NONO_NO_UPDATE_CHECK=1` lo detiene.",
          "Límite: el proyecto aclara que nono no es una VM; un fallo del núcleo queda fuera de su alcance.",
          "Qué aporta esta página: lo que queda abierto de fábrica, junto a agentes con aislamiento propio."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado nono."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "¿Qué es nono?",
        "content": [
          "**nono es un aislamiento que colocas alrededor de un agente que ya usas, como Claude Code, Codex, OpenCode o tu propio programa.** Las reglas están en perfiles fuera del alcance del agente, y el mismo binario corre en un portátil, en CI o en un contenedor.",
          "El README cita además entornos aislados por herramienta, un proxy que mantiene las claves de API fuera, verificación de firmas de skills y archivos de instrucciones, auditoría de sesiones y deshacer cambios."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instala el binario único y arranca tu agente con `nono run`.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Homebrew (macOS, Linux)",
            "Cómo conseguirlo": "`brew install nono`"
          },
          {
            "Opción": "Paquetes Linux",
            "Cómo conseguirlo": ".deb y .rpm en GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            "Opción": "Ejecución restringida",
            "Cómo conseguirlo": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis, Apache 2.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[nono.sh](https://nono.sh)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "La versión v0.84.0 es del 16 de diciembre de 2026 y el último cambio de código visto aquí en el repositorio, del 21 de diciembre de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas funciones las describe el propio proyecto y no se han probado.**"
        ],
        "items": [
          "**Reglas de archivos:** el proceso solo llega a las rutas concedidas.",
          "**Reglas de red:** bloquear todo o permitir dominios, rutas y métodos concretos.",
          "**Credenciales:** el proxy añade la clave real que queda fuera del entorno aislado.",
          "**Auditoría:** cada sesión de `nono run` se registra por defecto con control de integridad.",
          "**Vuelta atrás:** `--rollback` guarda copias de los archivos vigilados y permite restaurarlos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y licencia",
        "content": [
          "**El aislamiento corre en tu equipo y tus reglas limitan lo que el proceso aislado puede enviar.** Las llamadas del agente a su modelo van adonde esté configurado, salvo que las reglas de red las frenen.",
          "Para inferencia local, la referencia de opciones muestra `nono run --allow-gpu -- llama-cli -m ./model.gguf`. El acceso a GPU cubre Metal en chips de Apple, NVIDIA y AMD en Linux y el paso de DirectX en WSL2; no admite Mac con Intel.",
          "Según el archivo fuente, la comprobación no envía identificadores de hardware ni datos de cuenta. nono tiene licencia Apache 2.0."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Herramientas comparables y alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[NanoClaw](/es/power-local-llm/nanoclaw-review)",
            "Licencia": "MIT",
            "Diferencia principal": "Agente personal que ejecuta cada sesión en su contenedor; es un agente completo, no una envoltura para el tuyo"
          },
          {
            "Herramienta": "[Moltis](/es/power-local-llm/moltis-review)",
            "Licencia": "MIT",
            "Diferencia principal": "Servidor de agente con comandos aislados mediante Docker, Podman, Apple Container o WASM"
          },
          {
            "Herramienta": "[Frona](/es/power-local-llm/frona-review)",
            "Licencia": "BSL-1.1",
            "Diferencia principal": "Plataforma de asistentes autoalojada con agentes aislados; código visible, no código abierto"
          }
        ],
        "note": "Son agentes que aíslan su propio trabajo, no envolturas como nono. Licencia y funciones salen de sus reseñas en este sitio; ninguno se ha probado frente a nono."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona nono en Windows?",
            "a": "Solo mediante WSL2. Según la página de WSL2, allí faltan o se bloquean algunas funciones de red."
          },
          {
            "q": "¿Puede el agente cambiar sus reglas?",
            "a": "Según la documentación, un proceso aislado no puede ampliar su política de núcleo; solo una parte de confianza externa puede conceder más."
          },
          {
            "q": "¿Sustituye a una máquina virtual?",
            "a": "No. El proyecto dice que limita lo que un proceso puede hacer en el núcleo compartido y que se puede combinar con un contenedor o una microVM."
          },
          {
            "q": "¿Está terminado el software?",
            "a": "El README dice que avanza hacia la versión 1.0 y que la API aún puede cambiar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "nono encaja con quien ya ejecuta un agente de programación en local y quiere limitar archivos, red y credenciales sin montar una máquina virtual. Pon una regla de red en cada ejecución que la necesite y añade una VM si requieres una barrera de hardware."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — funciones, plataformas e instalación, leídas el 25 de diciembre de 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — comportamiento de red, puertos localhost y GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — comprobación de versiones y auditoría",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — límites del aislamiento y de WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — versión y fecha"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de NanoClaw](/es/power-local-llm/nanoclaw-review) — Agente personal que ejecuta cada sesión en su contenedor; es un agente completo, no una envoltura para el tuyo",
          "[Reseña de Moltis](/es/power-local-llm/moltis-review) — Servidor de agente con comandos aislados mediante Docker, Podman, Apple Container o WASM",
          "[Reseña de Frona](/es/power-local-llm/frona-review) — Plataforma de asistentes autoalojada con agentes aislados; código visible, no código abierto",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "nono: isolamento de agentes com rede aberta por padrão",
    "seoTitle": "nono: isolamento de agentes com rede aberta por padrão",
    "intro": "O nono é uma ferramenta de código aberto que executa agentes de IA e outros comandos dentro de um isolamento do sistema operacional, com Landlock no Linux e Seatbelt no macOS. A documentação informa que o acesso à rede continua irrestrito enquanto você não o limitar. Esta análise se baseia no repositório do GitHub e na documentação dele; a PromptQuorum não instalou nem testou o nono.",
    "metaDescription": "Análise do nono: sandbox Apache 2.0 para agentes de programação no macOS, Linux e WSL2. Você libera os arquivos, mas a rede fica aberta por padrão.",
    "twitterDescription": "Análise do nono: sandbox Apache 2.0 para agentes de programação no macOS, Linux e WSL2. Você libera os arquivos, mas a rede fica aberta por padrão.",
    "audience": "Quem deixa um agente de programação executar comandos no próprio computador e quer limitar os arquivos e servidores que ele alcança.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do nono",
    "targetKeywords": [
      "análise nono",
      "nono sandbox",
      "sandbox para agentes de ia",
      "isolar agente de código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O nono é um isolamento Apache 2.0 de linha de comando que limita quais arquivos, credenciais e servidores um agente de IA pode usar.** **Adicione você uma regra de rede: por padrão, o processo isolado ainda pode se conectar a qualquer lugar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O nono bloqueia a rede de um agente por padrão?",
        "answer": "Não. A documentação de rede diz que o processo isolado tem acesso irrestrito por padrão. `--block-net`, `--allow-domain` ou um perfil com regras de rede o restringe.",
        "bullets": [
          "`--block-net` corta conexões de saída.",
          "`--allow-domain` libera hosts específicos e bloqueia o resto.",
          "No WSL2, o filtro por porta e o proxy de credenciais são limitados."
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
        "label": "Antes de instalar o nono",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o nono?",
        "anchor": "what-is-nono"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e licença",
        "anchor": "privacy"
      },
      {
        "label": "Ferramentas comparáveis e alternativas",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O nono coloca um comando em um isolamento imposto pelo kernel, que controla arquivos, rede, credenciais e comandos e registra cada sessão."
          },
          {
            "type": "plain-terms",
            "text": "É uma cerca em volta de um agente de IA: você decide quais pastas e sites ele pode tocar, e o sistema operacional faz valer a regra."
          }
        ],
        "items": [
          "Versão mais recente v0.84.0, de 16 de dezembro de 2026; o código continuava mudando em 21 de dezembro de 2026.",
          "Roda no macOS, no Linux com kernel 5.13 ou mais novo e no Windows via WSL2; Windows nativo não é suportado.",
          "Segundo o próprio projeto, é um isolamento de permissões no kernel compartilhado, não uma máquina virtual.",
          "`--allow-gpu` libera a GPU para inferência local em Macs com chip Apple e no Linux."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o nono",
        "content": "**Saiba o que o isolamento deixa aberto antes de confiar um agente a ele.**",
        "items": [
          "Rede: aberta por padrão. Use `--block-net` ou uma lista de domínios permitidos.",
          "Servidor de modelo local: `--open-port` libera uma porta localhost. Segundo a documentação, no Linux isso também permite essa porta para qualquer endereço IP.",
          "Verificação de versão: uma vez por dia o nono envia a update.nono.sh um identificador aleatório, versão, sistema e tipo de processador. `NONO_NO_UPDATE_CHECK=1` interrompe isso.",
          "Limite: o projeto afirma que o nono não é uma VM; uma falha de kernel fica fora do que ele pode conter.",
          "O que esta página acrescenta: o que fica aberto de fábrica, ao lado de agentes com isolamento próprio."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o nono."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "O que é o nono?",
        "content": [
          "**O nono é um isolamento que você coloca em volta de um agente que já usa, como Claude Code, Codex, OpenCode ou seu próprio programa.** As regras ficam em perfis fora do alcance do agente, e o mesmo binário roda em um notebook, em CI ou em um contêiner.",
          "O README cita ainda isolamentos por ferramenta, um proxy que mantém chaves de API do lado de fora, verificação de assinaturas de skills e arquivos de instrução, auditoria de sessões e reversão de alterações."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale o binário único e inicie seu agente com `nono run`.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Homebrew (macOS, Linux)",
            "Como obter": "`brew install nono`"
          },
          {
            "Opção": "Pacotes Linux",
            "Como obter": ".deb e .rpm no GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            "Opção": "Execução restrita",
            "Como obter": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito, Apache 2.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[nono.sh](https://nono.sh)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "A versão v0.84.0 é de 16 de dezembro de 2026 e a última mudança de código vista aqui no repositório é de 21 de dezembro de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Essas funções são descritas pelo próprio projeto e não foram testadas.**"
        ],
        "items": [
          "**Regras de arquivos:** o processo só alcança os caminhos liberados.",
          "**Regras de rede:** bloquear tudo ou permitir domínios, caminhos e métodos específicos.",
          "**Credenciais:** o proxy insere a chave real que fica fora do isolamento.",
          "**Auditoria:** cada sessão de `nono run` é registrada por padrão com proteção de integridade.",
          "**Reversão:** `--rollback` guarda cópias dos arquivos acompanhados e permite restaurá-los."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e licença",
        "content": [
          "**O isolamento roda na sua máquina e suas regras limitam o que o processo isolado pode enviar.** As chamadas do agente ao modelo vão para onde ele estiver configurado, a menos que as regras de rede as impeçam.",
          "Para inferência local, a referência de opções mostra `nono run --allow-gpu -- llama-cli -m ./model.gguf`. O acesso à GPU cobre Metal em chips Apple, NVIDIA e AMD no Linux e o repasse DirectX no WSL2; Macs Intel não são suportados.",
          "Segundo o arquivo-fonte, a verificação não envia identificadores de hardware nem dados de conta. O nono tem licença Apache 2.0."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Ferramentas comparáveis e alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[NanoClaw](/pt/power-local-llm/nanoclaw-review)",
            "Licença": "MIT",
            "Principal diferença": "Agente pessoal que executa cada sessão no próprio contêiner; é um agente completo, não um invólucro para o seu"
          },
          {
            "Ferramenta": "[Moltis](/pt/power-local-llm/moltis-review)",
            "Licença": "MIT",
            "Principal diferença": "Servidor de agente com comandos isolados via Docker, Podman, Apple Container ou WASM"
          },
          {
            "Ferramenta": "[Frona](/pt/power-local-llm/frona-review)",
            "Licença": "BSL-1.1",
            "Principal diferença": "Plataforma de assistentes auto-hospedada com agentes isolados; código disponível, não é open source"
          }
        ],
        "note": "São agentes que isolam o próprio trabalho, não invólucros como o nono. Licença e recursos vêm das análises deles neste site; nenhum foi testado em comparação com o nono."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O nono funciona no Windows?",
            "a": "Somente via WSL2. Segundo a página do WSL2, algumas funções de rede não existem ali ou são bloqueadas."
          },
          {
            "q": "O agente pode mudar as próprias regras?",
            "a": "Segundo a documentação, um processo isolado não consegue ampliar sua política de kernel; só uma parte confiável de fora pode conceder mais."
          },
          {
            "q": "Ele substitui uma máquina virtual?",
            "a": "Não. O projeto diz que limita o que um processo pode fazer no kernel compartilhado e que pode ser combinado com contêiner ou microVM."
          },
          {
            "q": "O software está pronto?",
            "a": "O README diz que ele caminha para a versão 1.0 e que a API ainda pode mudar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O nono serve a quem já roda um agente de programação localmente e quer limitar arquivos, rede e credenciais sem montar uma máquina virtual. Defina uma regra de rede em cada execução que precisar e acrescente uma VM se precisar de uma barreira de hardware."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — recursos, plataformas e instalação, lidos em 25 de dezembro de 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — comportamento de rede, portas localhost e GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — verificação de versão e auditoria",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — limites do isolamento e do WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — versão e data"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do NanoClaw](/pt/power-local-llm/nanoclaw-review) — Agente pessoal que executa cada sessão no próprio contêiner; é um agente completo, não um invólucro para o seu",
          "[Análise do Moltis](/pt/power-local-llm/moltis-review) — Servidor de agente com comandos isolados via Docker, Podman, Apple Container ou WASM",
          "[Análise do Frona](/pt/power-local-llm/frona-review) — Plataforma de assistentes auto-hospedada com agentes isolados; código disponível, não é open source",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "nono：初期設定ではネットワークが開いたままになる",
    "seoTitle": "nono：初期設定ではネットワークが開いたままになる",
    "intro": "nonoは、AIエージェントなどのコマンドをOSのサンドボックス内で実行するオープンソースのツールで、LinuxではLandlock、macOSではSeatbeltを使います。文書によると、自分で制限しない限りネットワーク接続は無制限です。本記事はGitHubリポジトリと内部の文書に基づきます。PromptQuorumはnonoを導入も試用もしていません。",
    "metaDescription": "コーディングエージェント用のApache 2.0サンドボックスnonoを整理しました。ファイルは許可制ですが、ネットワーク接続は初期設定では制限されません。",
    "twitterDescription": "コーディングエージェント用のApache 2.0サンドボックスnonoを整理しました。ファイルは許可制ですが、ネットワーク接続は初期設定では制限されません。",
    "audience": "コーディングエージェントに自分のパソコンでコマンドを実行させ、届くファイルやサーバーを限定したい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nono レビュー",
    "targetKeywords": [
      "nono レビュー",
      "nono サンドボックス",
      "AIエージェント サンドボックス",
      "コーディングエージェント 隔離"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nonoは、AIエージェントが使えるファイル、認証情報、接続先を制限するApache 2.0のコマンドライン型サンドボックスです。** **ネットワークの制限は自分で加えてください。初期設定では、隔離されたプロセスもどこにでも接続できます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "nonoは初期設定でエージェントの通信を遮断しますか。",
        "answer": "いいえ。ネットワークの文書では、隔離されたプロセスは初期状態で無制限に接続できるとされています。`--block-net`、`--allow-domain`、通信規則を持つプロファイルで制限します。",
        "bullets": [
          "`--block-net` で外向きの接続を遮断します。",
          "`--allow-domain` で指定ホストだけを許可します。",
          "WSL2ではポート単位の制御と認証情報プロキシに制限があります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "nonoを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "nonoとは",
        "anchor": "what-is-nono"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとライセンス",
        "anchor": "privacy"
      },
      {
        "label": "競合ツールと代替候補",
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
            "text": "nonoは、ファイル、通信、認証情報、コマンドを制御するカーネル強制のサンドボックスでコマンドを包み、各セッションを記録します。"
          },
          {
            "type": "plain-terms",
            "text": "AIエージェントのまわりに柵を立てる道具です。触れてよいフォルダーやサイトを決めると、OSがその規則を守らせます。"
          }
        ],
        "items": [
          "最新版v0.84.0は2026年12月16日付で、2026年12月21日にもコードが更新されています。",
          "macOS、カーネル5.13以降のLinux、WSL2経由のWindowsで動作します。ネイティブWindowsには対応しません。",
          "プロジェクト自身が、共有カーネル上の権限制限型であり仮想マシンではないと述べています。",
          "`--allow-gpu` を指定すると、AppleシリコンのMacとLinuxでローカル推論にGPUを使えます。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "nonoを導入する前に",
        "content": "**エージェントを任せる前に、サンドボックスで開いたままになる部分を把握してください。**",
        "items": [
          "通信：初期設定では開いています。`--block-net` か許可ドメインの指定を使います。",
          "ローカルのモデルサーバー：`--open-port` でlocalhostのポートを許可します。文書では、Linuxではそのポートがどの IP アドレス宛てにも許可されるとされています。",
          "更新確認：nonoは1日1回、ランダムな識別子、版、OS、CPUの種類をupdate.nono.shに送ります。`NONO_NO_UPDATE_CHECK=1` で停止します。",
          "限界：nonoは仮想マシンではないと明記されています。カーネルの欠陥は防げません。",
          "本ページの役割：初期状態で開いている部分を、隔離機能を持つエージェントと並べてまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはnonoを導入も試用もしていません。"
      },
      "overview": {
        "id": "what-is-nono",
        "title": "nonoとは",
        "content": [
          "**nonoは、Claude Code、Codex、OpenCode、自作プログラムなど、いま使っているエージェントの外側にかぶせるサンドボックスです。** 規則はエージェントが触れないプロファイルに書き、同じバイナリがノートPC、CI、コンテナで動きます。",
          "READMEには、ツールごとの隔離、APIキーを外に置くプロキシ、スキルや指示ファイルの署名検証、セッション監査、変更の巻き戻しも挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**単体のバイナリを入れ、`nono run` 経由でエージェントを起動します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Homebrew（macOS、Linux）",
            "入手方法": "`brew install nono`"
          },
          {
            "項目": "Linuxパッケージ",
            "入手方法": "GitHub Releasesの.debと.rpm、Fedora COPR、Arch AUR、Nix"
          },
          {
            "項目": "制限付きの実行",
            "入手方法": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "項目": "料金",
            "入手方法": "無料（Apache 2.0）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[nono.sh](https://nono.sh)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "v0.84.0は2026年12月16日付で、リポジトリで確認できた直近のコード変更は2026年12月21日です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はプロジェクト自身の文書に記載された機能で、当サイトでは試していません。**"
        ],
        "items": [
          "**ファイル規則：** 許可したパスにのみ届きます。",
          "**通信規則：** すべて遮断するか、指定したドメイン、パス、メソッドを許可します。",
          "**認証情報：** プロキシが本物のAPIキーを付加し、キーはサンドボックスの外に置かれます。",
          "**監査：** `nono run` の各セッションは初期状態で完全性保護付きで記録されます。",
          "**巻き戻し：** `--rollback` で追跡ファイルを保存し、復元できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとライセンス",
        "content": [
          "**サンドボックスは手元で動き、隔離されたプロセスが送れる内容は自分の規則で制限します。** エージェントのモデル呼び出しは、通信規則で止めない限り、そのエージェントの設定先に送られます。",
          "ローカル推論の例として、オプション一覧には `nono run --allow-gpu -- llama-cli -m ./model.gguf` が示されています。対象はAppleシリコンのMetal、LinuxのNVIDIAとAMD、WSL2のDirectX経由で、Intel Macは非対応です。",
          "ソースファイルによると、更新確認はハードウェア識別子やアカウント情報を送りません。ライセンスはApache 2.0です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合ツールと代替候補",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[NanoClaw](/ja/power-local-llm/nanoclaw-review)",
            "ライセンス": "MIT",
            "主な違い": "セッションごとに専用コンテナで動く個人向けエージェント。既存エージェントの包み込みではなく本体"
          },
          {
            "ツール": "[Moltis](/ja/power-local-llm/moltis-review)",
            "ライセンス": "MIT",
            "主な違い": "Docker、Podman、Apple Container、WASMで命令を隔離するエージェントサーバー"
          },
          {
            "ツール": "[Frona](/ja/power-local-llm/frona-review)",
            "ライセンス": "BSL-1.1",
            "主な違い": "エージェントをサンドボックスで動かす自前運用の基盤。ソース公開型でオープンソースではない"
          }
        ],
        "note": "以下は自身の作業を隔離するエージェントで、nonoのような外付けではありません。ライセンスと機能は当サイトの各紹介記事に基づき、nonoとの比較試験は行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Windowsで使えますか。",
            "a": "WSL2経由のみです。WSL2の説明ページによると、一部の通信機能は使えないか遮断されます。"
          },
          {
            "q": "エージェントは規則を書き換えられますか。",
            "a": "文書では、隔離されたプロセスは自分のカーネル方針を広げられず、外側の信頼された部分だけが追加できるとされています。"
          },
          {
            "q": "仮想マシンの代わりになりますか。",
            "a": "なりません。共有カーネル上でプロセスの操作を制限するもので、コンテナやmicroVMと併用できるとされています。"
          },
          {
            "q": "完成版ですか。",
            "a": "READMEでは1.0に向けた段階で、APIが変わる可能性があるとされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "nonoは、ローカルでコーディングエージェントを動かしていて、仮想マシンを用意せずにファイル、通信、認証情報を制限したい人に向いています。必要な実行には毎回通信規則を付け、ハードウェア境界が必要ならVMを併用してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — 機能、対応OS、導入手順。2026年12月25日確認",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — 通信の初期動作、localhostのポート、GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — 更新確認の送信内容と監査",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — サンドボックスとWSL2の限界",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — 版と日付"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[NanoClaw レビュー](/ja/power-local-llm/nanoclaw-review) — セッションごとに専用コンテナで動く個人向けエージェント。既存エージェントの包み込みではなく本体",
          "[Moltis レビュー](/ja/power-local-llm/moltis-review) — Docker、Podman、Apple Container、WASMで命令を隔離するエージェントサーバー",
          "[Frona レビュー](/ja/power-local-llm/frona-review) — エージェントをサンドボックスで動かす自前運用の基盤。ソース公開型でオープンソースではない",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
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
    "title": "nono:智能体沙箱默认不限制网络访问,需自行加规则",
    "seoTitle": "nono:智能体沙箱默认不限制网络访问,需自行加规则",
    "intro": "nono 是一款开源工具,在操作系统沙箱中运行 AI 智能体及其他命令,Linux 上使用 Landlock,macOS 上使用 Seatbelt。文档说明,只要你不加限制,网络访问就是不受限的。本文依据 GitHub 仓库及其中的文档,PromptQuorum 没有安装或测试过 nono。",
    "metaDescription": "nono 是面向编程智能体的 Apache 2.0 沙箱,支持 macOS、Linux 和 WSL2。本文整理其公开文档:文件访问需要你授权,但网络访问默认完全开放,需要自行加规则限制。",
    "twitterDescription": "nono 是面向编程智能体的 Apache 2.0 沙箱,支持 macOS、Linux 和 WSL2。本文整理其公开文档:文件访问需要你授权,但网络访问默认完全开放,需要自行加规则限制。",
    "audience": "让编程智能体在自己电脑上执行命令,并希望限制其可访问文件和服务器的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nono 评测",
    "targetKeywords": [
      "nono 评测",
      "nono 沙箱",
      "AI 智能体沙箱",
      "本地隔离编程智能体"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono 是一个 Apache 2.0 命令行沙箱,用于限制 AI 智能体可以使用的文件、凭据和主机。** **网络规则需要你自己添加:默认情况下,沙箱内进程仍可连接任何地址。**",
    "quickAnswerTop": {
      "zh": {
        "question": "nono 默认会阻止智能体访问网络吗?",
        "answer": "不会。网络文档称沙箱内进程默认拥有不受限的网络访问。可用 `--block-net`、`--allow-domain` 或带网络规则的配置文件加以限制。",
        "bullets": [
          "`--block-net` 切断对外连接。",
          "`--allow-domain` 只放行指定主机。",
          "在 WSL2 上,按端口过滤和凭据代理受到限制。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 nono 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "nono 是什么?",
        "anchor": "what-is-nono"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与许可证",
        "anchor": "privacy"
      },
      {
        "label": "同类工具与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "nono 用内核强制的沙箱包裹命令,控制文件、网络、凭据和命令执行,并记录每次会话。"
          },
          {
            "type": "plain-terms",
            "text": "它是套在 AI 智能体外面的围栏:由你决定它能碰哪些文件夹和网站,操作系统负责执行。"
          }
        ],
        "items": [
          "最新版本 v0.84.0 发布于 2026年12月16日,2026年12月21日仍有代码更新。",
          "支持 macOS、内核 5.13 及以上的 Linux,以及通过 WSL2 使用的 Windows;不支持原生 Windows。",
          "项目自身说明:它是共享内核上的权限沙箱,不是虚拟机。",
          "`--allow-gpu` 在 Apple 芯片 Mac 和 Linux 上开放 GPU,用于本地推理。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 nono 之前",
        "content": "**把智能体交给它之前,先弄清沙箱默认放开了什么。**",
        "items": [
          "网络:默认开放。请使用 `--block-net` 或域名白名单。",
          "本地模型服务器:`--open-port` 放行一个 localhost 端口。文档称在 Linux 上这也会允许连接任意 IP 的该端口。",
          "更新检查:nono 每天一次向 update.nono.sh 发送随机安装 ID、版本、操作系统和处理器类型。设置 `NONO_NO_UPDATE_CHECK=1` 可停止。",
          "边界:项目说明 nono 不是虚拟机,内核漏洞不在其防护范围内。",
          "本页的作用:汇总默认开放的部分,并与自带隔离的智能体放在一起。"
        ],
        "note": "资料读取于 2026年12月25日;PromptQuorum 没有安装或测试过 nono。"
      },
      "overview": {
        "id": "what-is-nono",
        "title": "nono 是什么?",
        "content": [
          "**nono 是套在你已有智能体外面的沙箱,例如 Claude Code、Codex、OpenCode 或自己写的程序。** 规则写在智能体无法触及的配置文件中,同一个二进制文件可在笔记本、CI 或容器中运行。",
          "README 还列出了按工具划分的独立沙箱、让 API 密钥留在沙箱外的代理、对技能和指令文件的签名校验、会话审计以及文件改动回滚。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装单个二进制文件,然后用 `nono run` 启动智能体。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Homebrew(macOS、Linux)",
            "获取方式": "`brew install nono`"
          },
          {
            "项目": "Linux 软件包",
            "获取方式": "GitHub Releases 的 .deb 与 .rpm、Fedora COPR、Arch AUR、Nix"
          },
          {
            "项目": "受限运行",
            "获取方式": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "项目": "价格",
            "获取方式": "免费,Apache 2.0"
          },
          {
            "项目": "官网",
            "获取方式": "[nono.sh](https://nono.sh)"
          },
          {
            "项目": "源代码",
            "获取方式": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "v0.84.0 版本日期为 2026年12月16日,本次在仓库中看到的最近代码改动为 2026年12月21日。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下功能来自项目自身的文档,本站未做测试。**"
        ],
        "items": [
          "**文件规则:** 进程只能访问你授权的路径。",
          "**网络规则:** 全部阻断,或只放行指定域名、路径和方法。",
          "**凭据注入:** 由代理添加真实 API 密钥,密钥留在沙箱之外。",
          "**审计:** 每个 `nono run` 会话默认记录,并带完整性保护。",
          "**回滚:** `--rollback` 为受跟踪文件做快照并可恢复。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与许可证",
        "content": [
          "**沙箱在你的机器上运行,沙箱内进程能发送什么由你的规则限制。** 除非网络规则拦截,智能体对模型的调用会发往它自身配置的目标。",
          "关于本地推理,参数文档给出了 `nono run --allow-gpu -- llama-cli -m ./model.gguf`。GPU 访问涵盖 Apple 芯片的 Metal、Linux 上的 NVIDIA 与 AMD 设备以及 WSL2 的 DirectX 直通;不支持 Intel Mac。",
          "源文件说明,更新检查不发送硬件标识或账户数据。nono 采用 Apache 2.0 许可证。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类工具与替代方案",
        "itemHeadings": true,
        "columns": [
          "工具",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[NanoClaw](/zh/power-local-llm/nanoclaw-review)",
            "许可证": "MIT",
            "主要区别": "每个会话运行在独立容器中的个人智能体;它本身是智能体,而非给你的智能体套壳"
          },
          {
            "工具": "[Moltis](/zh/power-local-llm/moltis-review)",
            "许可证": "MIT",
            "主要区别": "通过 Docker、Podman、Apple Container 或 WASM 隔离命令的智能体服务器"
          },
          {
            "工具": "[Frona](/zh/power-local-llm/frona-review)",
            "许可证": "BSL-1.1",
            "主要区别": "自托管助理平台,智能体在沙箱中运行;源码可见但并非开源"
          }
        ],
        "note": "下列是隔离自身工作的智能体,而不是像 nono 这样的外层封装。许可证和功能来自本站对它们的介绍,未与 nono 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "nono 能在 Windows 上用吗?",
            "a": "只能通过 WSL2。WSL2 页面称部分网络功能在其中不可用或被阻止。"
          },
          {
            "q": "智能体能修改自己的规则吗?",
            "a": "文档称沙箱内进程无法扩大自己的内核策略,只有外部受信任部分才能授予更多权限。"
          },
          {
            "q": "它能代替虚拟机吗?",
            "a": "不能。项目称它限制进程在共享内核上能做什么,并可与容器或 microVM 组合使用。"
          },
          {
            "q": "软件已经成熟定型了吗?",
            "a": "README 称项目正迈向 1.0 版本,API 仍可能变化。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "nono 适合已经在本地运行编程智能体、想在不搭建虚拟机的情况下限制文件、网络和凭据的人。需要时请在每次运行中加上网络规则;若需要硬件级边界,再配合虚拟机。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — 功能、平台和安装方法,读取于 2026年12月25日",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — 默认网络行为、localhost 端口和 GPU 访问",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — 更新检查发送的内容和审计",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — 沙箱与 WSL2 的限制",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — 版本与日期"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[NanoClaw 介绍](/zh/power-local-llm/nanoclaw-review) — 每个会话运行在独立容器中的个人智能体;它本身是智能体,而非给你的智能体套壳",
          "[Moltis 介绍](/zh/power-local-llm/moltis-review) — 通过 Docker、Podman、Apple Container 或 WASM 隔离命令的智能体服务器",
          "[Frona 介绍](/zh/power-local-llm/frona-review) — 自托管助理平台,智能体在沙箱中运行;源码可见但并非开源",
          "[本地 LLM 软件目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    "title": "nono: صندوق عزل وكلاء البرمجة والشبكة مفتوحة افتراضياً",
    "seoTitle": "nono: صندوق عزل وكلاء البرمجة والشبكة مفتوحة افتراضياً",
    "intro": "nono أداة مفتوحة المصدر تشغّل وكلاء الذكاء الاصطناعي وغيرهم من الأوامر داخل صندوق عزل يفرضه نظام التشغيل، باستخدام Landlock على Linux وSeatbelt على macOS. تذكر وثائقها أن الوصول إلى الشبكة يبقى بلا قيود ما لم تقيّده. تستند هذه المراجعة إلى مستودع GitHub والوثائق الموجودة فيه؛ ولم يثبّت PromptQuorum أداة nono ولم يختبرها.",
    "metaDescription": "مراجعة nono: صندوق عزل بترخيص Apache 2.0 لوكلاء البرمجة على macOS وLinux وWSL2. أنت تمنح الوصول إلى الملفات، لكن الشبكة مفتوحة افتراضياً.",
    "twitterDescription": "مراجعة nono: صندوق عزل بترخيص Apache 2.0 لوكلاء البرمجة على macOS وLinux وWSL2. أنت تمنح الوصول إلى الملفات، لكن الشبكة مفتوحة افتراضياً.",
    "audience": "من يسمحون لوكيل برمجة بتنفيذ الأوامر على حواسيبهم ويريدون تحديد الملفات والخوادم التي يصل إليها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة nono",
    "targetKeywords": [
      "مراجعة nono",
      "nono sandbox",
      "عزل وكلاء الذكاء الاصطناعي",
      "عزل وكيل البرمجة محلياً"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono صندوق عزل بترخيص Apache 2.0 لسطر الأوامر يحدد الملفات وبيانات الدخول والخوادم التي يستطيع وكيل الذكاء الاصطناعي استخدامها.** **أضف قاعدة الشبكة بنفسك، فالعملية المعزولة تستطيع افتراضياً الاتصال بأي مكان.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحجب nono شبكة الوكيل افتراضياً؟",
        "answer": "لا. تذكر وثيقة الشبكة أن العملية المعزولة لها وصول غير مقيّد افتراضياً. ويقيّده `--block-net` أو `--allow-domain` أو ملف تعريف يحوي قواعد شبكة.",
        "bullets": [
          "يقطع `--block-net` الاتصالات الصادرة.",
          "يسمح `--allow-domain` بمضيفين محددين ويحجب الباقي.",
          "على WSL2 تكون تصفية المنافذ ووكيل بيانات الدخول محدودين."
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
        "label": "قبل تثبيت nono",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو nono؟",
        "anchor": "what-is-nono"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والترخيص",
        "anchor": "privacy"
      },
      {
        "label": "أدوات مشابهة وبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "تغلّف nono الأمر بصندوق عزل تفرضه النواة، يتحكم بالملفات والشبكة وبيانات الدخول والأوامر ويسجل كل جلسة."
          },
          {
            "type": "plain-terms",
            "text": "إنها سياج حول وكيل الذكاء الاصطناعي: تحدد المجلدات والمواقع التي يلمسها ويفرض نظام التشغيل القاعدة."
          }
        ],
        "items": [
          "أحدث إصدار v0.84.0 بتاريخ 16 ديسمبر 2026، واستمر تعديل الشيفرة في 21 ديسمبر 2026.",
          "تعمل على macOS وLinux بنواة 5.13 أو أحدث وWindows عبر WSL2، ولا تدعم Windows الأصلي.",
          "يقول المشروع نفسه إنها عزل صلاحيات على نواة مشتركة وليست آلة افتراضية.",
          "يفتح `--allow-gpu` بطاقة الرسوميات للاستدلال المحلي على أجهزة Mac بمعالجات Apple وعلى Linux."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت nono",
        "content": "**اعرف ما يتركه العزل مفتوحاً قبل أن تأتمنه على وكيل.**",
        "items": [
          "الشبكة: مفتوحة افتراضياً. استخدم `--block-net` أو قائمة نطاقات مسموحة.",
          "خادم النموذج المحلي: يسمح `--open-port` بمنفذ localhost. وتقول الوثائق إن ذلك على Linux يسمح بالمنفذ نفسه نحو أي عنوان IP.",
          "فحص التحديثات: ترسل nono مرة يومياً إلى update.nono.sh معرّف تثبيت عشوائياً والإصدار ونظام التشغيل ونوع المعالج. يوقفه `NONO_NO_UPDATE_CHECK=1`.",
          "الحدود: يوضح المشروع أن nono ليست آلة افتراضية، وثغرة النواة خارج ما تستطيع منعه.",
          "ما تضيفه هذه الصفحة: ما يبقى مفتوحاً افتراضياً، إلى جانب وكلاء بعزل مدمج."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum أداة nono ولم يختبرها."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "ما هو nono؟",
        "content": [
          "**nono صندوق عزل تضعه حول وكيل تستخدمه أصلاً، مثل Claude Code وCodex وOpenCode أو برنامجك الخاص.** تُكتب القواعد في ملفات تعريف خارج متناول الوكيل، ويعمل الملف التنفيذي نفسه على الحاسوب المحمول أو في CI أو داخل حاوية.",
          "يذكر README أيضاً عزلاً مستقلاً لكل أداة، ووكيلاً يبقي مفاتيح API خارج الصندوق، والتحقق من توقيع المهارات وملفات التعليمات، وتدقيق الجلسات، والتراجع عن تغييرات الملفات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**ثبّت الملف التنفيذي الواحد ثم شغّل وكيلك عبر `nono run`.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Homebrew (macOS وLinux)",
            "كيفية الحصول عليه": "`brew install nono`"
          },
          {
            "الخيار": "حزم Linux",
            "كيفية الحصول عليه": "ملفات .deb و.rpm من GitHub Releases وFedora COPR وArch AUR وNix"
          },
          {
            "الخيار": "تشغيل مقيّد",
            "كيفية الحصول عليه": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني بترخيص Apache 2.0"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[nono.sh](https://nono.sh)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "تاريخ الإصدار v0.84.0 هو 16 ديسمبر 2026، وآخر تعديل للشيفرة رُصد هنا في المستودع بتاريخ 21 ديسمبر 2026."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه الوظائف يصفها المشروع في وثائقه ولم تُختبر.**"
        ],
        "items": [
          "**قواعد الملفات:** لا تصل العملية إلا إلى المسارات التي تمنحها.",
          "**قواعد الشبكة:** حجب الكل أو السماح بنطاقات ومسارات وطرق محددة.",
          "**بيانات الدخول:** يضيف الوكيل الوسيط مفتاح API الحقيقي فيبقى المفتاح خارج الصندوق.",
          "**التدقيق:** تُسجل كل جلسة `nono run` افتراضياً مع حماية للسلامة.",
          "**التراجع:** يحفظ `--rollback` نسخاً من الملفات المتتبعة ويتيح استعادتها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والترخيص",
        "content": [
          "**يعمل الصندوق على جهازك وقواعدك تحدّ مما تستطيع العملية المعزولة إرساله.** وتذهب استدعاءات الوكيل لنموذجه حيث ضُبط ما لم توقفها قواعد الشبكة.",
          "للاستدلال المحلي يعرض مرجع الخيارات `nono run --allow-gpu -- llama-cli -m ./model.gguf`. يشمل الوصول إلى GPU واجهة Metal على معالجات Apple وبطاقات NVIDIA وAMD على Linux وتمرير DirectX على WSL2، ولا يدعم أجهزة Mac بمعالجات Intel.",
          "بحسب ملف الشيفرة لا يرسل الفحص معرّفات عتاد أو بيانات حساب. رخصة nono هي Apache 2.0."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "أدوات مشابهة وبدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[NanoClaw](/ar/power-local-llm/nanoclaw-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "وكيل شخصي يشغّل كل جلسة في حاوية خاصة؛ وهو وكيل كامل لا غلاف لوكيلك"
          },
          {
            "الأداة": "[Moltis](/ar/power-local-llm/moltis-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "خادم وكيل ينفّذ الأوامر معزولةً عبر Docker أو Podman أو Apple Container أو WASM"
          },
          {
            "الأداة": "[Frona](/ar/power-local-llm/frona-review)",
            "الترخيص": "BSL-1.1",
            "الفرق الرئيسي": "منصة مساعدين ذاتية الاستضافة يعمل وكلاؤها في بيئات معزولة؛ الشيفرة متاحة لكنها ليست مفتوحة المصدر"
          }
        ],
        "note": "هذه وكلاء تعزل عملها بنفسها، لا أغلفة مثل nono. الترخيص والميزات مأخوذة من مراجعاتها على هذا الموقع، ولم يُختبر أي منها مقارنةً بـ nono."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تعمل nono على Windows؟",
            "a": "عبر WSL2 فقط. وتقول صفحة WSL2 إن بعض وظائف الشبكة غير متاحة أو محجوبة هناك."
          },
          {
            "q": "هل يستطيع الوكيل تغيير قواعده؟",
            "a": "تقول الوثائق إن العملية المعزولة لا تستطيع توسيع سياسة النواة الخاصة بها، ولا يمنح المزيد إلا جزء موثوق خارجها."
          },
          {
            "q": "هل تغني عن آلة افتراضية؟",
            "a": "لا. يقول المشروع إنها تحدد ما تفعله العملية على النواة المشتركة ويمكن جمعها مع حاوية أو microVM."
          },
          {
            "q": "هل اكتمل البرنامج؟",
            "a": "يذكر README أنه في الطريق إلى الإصدار 1.0 وقد تتغير واجهة API."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب nono من يشغّلون وكيل برمجة محلياً ويريدون تقييد الملفات والشبكة وبيانات الدخول دون إعداد آلة افتراضية. ضع قاعدة شبكة في كل تشغيل يحتاجها، وأضف آلة افتراضية إن لزمك حد عتادي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — الوظائف والمنصات والتثبيت، قُرئت في 25 ديسمبر 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — سلوك الشبكة الافتراضي ومنافذ localhost والوصول إلى GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — ما يرسله فحص التحديثات وما يُسجل",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — حدود الصندوق وحدود WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — الإصدار والتاريخ"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة NanoClaw](/ar/power-local-llm/nanoclaw-review) — وكيل شخصي يشغّل كل جلسة في حاوية خاصة؛ وهو وكيل كامل لا غلاف لوكيلك",
          "[مراجعة Moltis](/ar/power-local-llm/moltis-review) — خادم وكيل ينفّذ الأوامر معزولةً عبر Docker أو Podman أو Apple Container أو WASM",
          "[مراجعة Frona](/ar/power-local-llm/frona-review) — منصة مساعدين ذاتية الاستضافة يعمل وكلاؤها في بيئات معزولة؛ الشيفرة متاحة لكنها ليست مفتوحة المصدر",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "nono: 에이전트 샌드박스, 네트워크는 기본 허용",
    "seoTitle": "nono: 에이전트 샌드박스, 네트워크는 기본 허용",
    "intro": "nono는 AI 에이전트와 다른 명령을 운영체제 샌드박스 안에서 실행하는 오픈소스 도구로, Linux에서는 Landlock, macOS에서는 Seatbelt를 사용합니다. 문서에 따르면 직접 제한하지 않으면 네트워크 접근은 제한이 없습니다. 이 리뷰는 GitHub 저장소와 그 안의 문서를 근거로 하며, PromptQuorum은 nono를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "코딩 에이전트용 Apache 2.0 샌드박스 nono를 정리했습니다. macOS, Linux, WSL2에서 동작하며 파일은 허용한 만큼만 접근하지만 네트워크는 기본 개방입니다.",
    "twitterDescription": "코딩 에이전트용 Apache 2.0 샌드박스 nono를 정리했습니다. macOS, Linux, WSL2에서 동작하며 파일은 허용한 만큼만 접근하지만 네트워크는 기본 개방입니다.",
    "audience": "코딩 에이전트가 자기 컴퓨터에서 명령을 실행하게 하면서 접근 가능한 파일과 서버를 제한하고 싶은 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nono 리뷰",
    "targetKeywords": [
      "nono 리뷰",
      "nono 샌드박스",
      "AI 에이전트 샌드박스",
      "코딩 에이전트 격리"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**nono는 AI 에이전트가 사용할 수 있는 파일, 자격 증명, 접속 대상을 제한하는 Apache 2.0 명령줄 샌드박스입니다.** **네트워크 규칙은 직접 추가해야 합니다. 기본 상태에서는 격리된 프로세스도 어디든 접속할 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "nono는 기본으로 에이전트의 네트워크를 차단합니까?",
        "answer": "아니요. 네트워크 문서에 따르면 격리된 프로세스는 기본적으로 제한 없이 접속합니다. `--block-net`, `--allow-domain` 또는 네트워크 규칙이 있는 프로필로 제한합니다.",
        "bullets": [
          "`--block-net`은 외부 연결을 끊습니다.",
          "`--allow-domain`은 지정한 호스트만 허용합니다.",
          "WSL2에서는 포트별 필터와 자격 증명 프록시가 제한됩니다."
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
        "label": "nono 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "nono란?",
        "anchor": "what-is-nono"
      },
      {
        "label": "설치 및 이용",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 라이선스",
        "anchor": "privacy"
      },
      {
        "label": "비슷한 도구와 대안",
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
        "label": "함께 읽기",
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
            "text": "nono는 파일, 네트워크, 자격 증명, 명령을 통제하는 커널 강제 샌드박스로 명령을 감싸고 각 세션을 기록합니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 에이전트 둘레에 치는 울타리입니다. 건드릴 수 있는 폴더와 사이트를 정하면 운영체제가 그 규칙을 지키게 합니다."
          }
        ],
        "items": [
          "최신 버전 v0.84.0은 2026년 12월 16일자이며, 2026년 12월 21일에도 코드가 갱신되었습니다.",
          "macOS, 커널 5.13 이상의 Linux, WSL2를 통한 Windows에서 동작하며 네이티브 Windows는 지원하지 않습니다.",
          "프로젝트 스스로 공유 커널 위의 권한 샌드박스이며 가상 머신이 아니라고 밝힙니다.",
          "`--allow-gpu`는 Apple 실리콘 Mac과 Linux에서 로컬 추론용 GPU 접근을 엽니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "nono 설치 전에 확인할 점",
        "content": "**에이전트를 맡기기 전에 샌드박스가 열어 두는 부분을 확인하세요.**",
        "items": [
          "네트워크: 기본으로 열려 있습니다. `--block-net` 또는 허용 도메인 목록을 사용하세요.",
          "로컬 모델 서버: `--open-port`는 localhost 포트 하나를 허용합니다. 문서에 따르면 Linux에서는 해당 포트가 모든 IP 주소에 대해 허용됩니다.",
          "업데이트 확인: nono는 하루 한 번 임의의 설치 ID, 버전, 운영체제, 프로세서 종류를 update.nono.sh로 보냅니다. `NONO_NO_UPDATE_CHECK=1`로 중지합니다.",
          "한계: 프로젝트는 nono가 VM이 아니라고 밝힙니다. 커널 결함은 막지 못합니다.",
          "이 페이지의 역할: 기본으로 열려 있는 부분을 격리 기능이 있는 에이전트와 함께 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 nono를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-nono",
        "title": "nono란?",
        "content": [
          "**nono는 Claude Code, Codex, OpenCode나 직접 만든 프로그램처럼 이미 쓰는 에이전트 바깥에 씌우는 샌드박스입니다.** 규칙은 에이전트가 손댈 수 없는 프로필에 적고, 같은 실행 파일이 노트북, CI, 컨테이너에서 동작합니다.",
          "README에는 도구별 격리, API 키를 샌드박스 밖에 두는 프록시, 스킬과 지시 파일의 서명 검증, 세션 감사, 파일 변경 되돌리기도 나와 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 및 이용",
        "content": [
          "**단일 실행 파일을 설치한 뒤 `nono run`으로 에이전트를 시작합니다.**"
        ],
        "columns": [
          "항목",
          "이용 방법"
        ],
        "rows": [
          {
            "항목": "Homebrew (macOS, Linux)",
            "이용 방법": "`brew install nono`"
          },
          {
            "항목": "Linux 패키지",
            "이용 방법": "GitHub Releases의 .deb와 .rpm, Fedora COPR, Arch AUR, Nix"
          },
          {
            "항목": "제한 실행",
            "이용 방법": "`nono run --allow . --block-net -- <command>`"
          },
          {
            "항목": "가격",
            "이용 방법": "무료, Apache 2.0"
          },
          {
            "항목": "웹사이트",
            "이용 방법": "[nono.sh](https://nono.sh)"
          },
          {
            "항목": "소스 코드",
            "이용 방법": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ],
        "note": "v0.84.0은 2026년 12월 16일자이며, 저장소에서 확인한 최근 코드 변경일은 2026년 12월 21일입니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인되는 기능",
        "content": [
          "**아래 기능은 프로젝트 문서에 적힌 내용이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**파일 규칙:** 허용한 경로에만 접근합니다.",
          "**네트워크 규칙:** 전부 차단하거나 지정한 도메인, 경로, 메서드만 허용합니다.",
          "**자격 증명:** 프록시가 실제 API 키를 넣으므로 키는 샌드박스 밖에 남습니다.",
          "**감사:** 모든 `nono run` 세션은 기본으로 무결성 보호와 함께 기록됩니다.",
          "**되돌리기:** `--rollback`은 추적 파일의 스냅샷을 만들고 복원하게 해 줍니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 라이선스",
        "content": [
          "**샌드박스는 내 컴퓨터에서 실행되며 격리된 프로세스가 보낼 수 있는 내용은 규칙으로 제한합니다.** 에이전트의 모델 호출은 네트워크 규칙으로 막지 않는 한 에이전트에 설정된 곳으로 갑니다.",
          "로컬 추론 예시로 옵션 문서에는 `nono run --allow-gpu -- llama-cli -m ./model.gguf`가 있습니다. GPU 접근은 Apple 실리콘의 Metal, Linux의 NVIDIA 및 AMD 장치, WSL2의 DirectX 패스스루를 포함하며 Intel Mac은 지원하지 않습니다.",
          "소스 파일에 따르면 업데이트 확인은 하드웨어 식별자나 계정 정보를 보내지 않습니다. 라이선스는 Apache 2.0입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "비슷한 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[NanoClaw](/ko/power-local-llm/nanoclaw-review)",
            "라이선스": "MIT",
            "주요 차이": "세션마다 전용 컨테이너에서 실행되는 개인 에이전트. 기존 에이전트를 감싸는 도구가 아닌 에이전트 자체"
          },
          {
            "도구": "[Moltis](/ko/power-local-llm/moltis-review)",
            "라이선스": "MIT",
            "주요 차이": "Docker, Podman, Apple Container, WASM으로 명령을 격리하는 에이전트 서버"
          },
          {
            "도구": "[Frona](/ko/power-local-llm/frona-review)",
            "라이선스": "BSL-1.1",
            "주요 차이": "에이전트를 샌드박스에서 실행하는 자체 호스팅 플랫폼. 소스 공개형이며 오픈소스는 아님"
          }
        ],
        "note": "아래는 자기 작업을 스스로 격리하는 에이전트로, nono 같은 외부 래퍼가 아닙니다. 라이선스와 기능은 이 사이트의 각 리뷰를 근거로 하며 nono와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Windows에서 쓸 수 있습니까?",
            "a": "WSL2를 통해서만 가능합니다. WSL2 문서에 따르면 일부 네트워크 기능은 사용할 수 없거나 차단됩니다."
          },
          {
            "q": "에이전트가 규칙을 바꿀 수 있습니까?",
            "a": "문서에 따르면 격리된 프로세스는 자신의 커널 정책을 넓힐 수 없고, 바깥의 신뢰된 부분만 권한을 더 줄 수 있습니다."
          },
          {
            "q": "가상 머신을 대신합니까?",
            "a": "아닙니다. 공유 커널에서 프로세스가 할 수 있는 일을 제한하며 컨테이너나 microVM과 함께 쓸 수 있다고 합니다."
          },
          {
            "q": "완성된 소프트웨어입니까?",
            "a": "README에 따르면 1.0 버전을 향하는 중이며 API가 바뀔 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "nono는 로컬에서 코딩 에이전트를 실행하면서 가상 머신 없이 파일, 네트워크, 자격 증명을 제한하려는 사람에게 맞습니다. 필요한 실행마다 네트워크 규칙을 지정하고, 하드웨어 경계가 필요하면 VM을 함께 쓰세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — 기능, 지원 플랫폼, 설치 방법. 2026년 12월 25일 확인",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — 네트워크 기본 동작, localhost 포트, GPU 접근",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — 업데이트 확인 전송 항목과 감사 기록",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — 샌드박스와 WSL2의 한계",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — 버전과 날짜"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[NanoClaw 리뷰](/ko/power-local-llm/nanoclaw-review) — 세션마다 전용 컨테이너에서 실행되는 개인 에이전트. 기존 에이전트를 감싸는 도구가 아닌 에이전트 자체",
          "[Moltis 리뷰](/ko/power-local-llm/moltis-review) — Docker, Podman, Apple Container, WASM으로 명령을 격리하는 에이전트 서버",
          "[Frona 리뷰](/ko/power-local-llm/frona-review) — 에이전트를 샌드박스에서 실행하는 자체 호스팅 플랫폼. 소스 공개형이며 오픈소스는 아님",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
