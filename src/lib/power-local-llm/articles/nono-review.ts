// nono Review
// Slug: nono-review
// Sources (read 2026-12-25, no hands-on testing): README, LICENSE, SECURITY.md, docs/cli (installation, quickstart, networking, flags, audit, rollback, security model, WSL2),
// crates/nono-cli/src/update_check.rs, releases and commits of nolabs-ai/nono. Re-read 2027-01-01: README, installation, quickstart, networking, security model, rollback, troubleshooting.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono Review: API Keys Stay Outside the Agent Sandbox",
    seoTitle: "nono Review: API Keys Stay Outside the Agent Sandbox",
    intro: "nono runs AI agents and other commands inside an operating system sandbox, using Landlock on Linux and Seatbelt on macOS. This review covers installation, setup, network rules, local inference, common mistakes, limits and three alternatives.",
    metaDescription: "nono is an Apache 2.0 sandbox for coding agents on macOS, Linux and WSL2 that keeps API keys outside the sandbox. Setup, network rules and limits.",
    twitterDescription: "nono review: an Apache 2.0 sandbox for coding agents that keeps API keys outside the sandbox. Setup, network rules and limits.",
    audience: "People who let a coding agent run commands on their own computer and want to limit which files and hosts it can reach.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nono review",
    targetKeywords: [
      "nono review",
      "nono sandbox",
      "ai agent sandbox",
      "sandbox coding agent locally"
    ],
    originalSource: "https://nono.sh",
    nugget: {
      angle: "API keys stay outside the agent sandbox",
      fact: "nono's proxy injects the real API key outside the sandbox so the sandboxed agent does not hold it (README and credential docs).",
      sourceUrl: "https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx",
      readDate: "2027-01-01"
    },
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono is an Apache 2.0 command-line sandbox whose proxy can keep your real API keys outside the AI agent’s sandbox and add them to requests on the way out.** It also limits which files and hosts the agent can use. Add a network rule yourself: by default the sandboxed process can connect anywhere.",
    quickAnswerTop: {
      en: {
        question: "Does nono block an agent’s network access by default?",
        answer: "No. The networking documentation says the sandboxed process has unrestricted network access by default. `--block-net`, `--allow-domain` or a profile with network rules restricts it.",
        bullets: [
          "`--credential` keeps the real API key outside the sandbox.",
          "`--block-net` cuts outbound connections; `--allow-domain` allows only named hosts.",
          "On WSL2, per-port filtering and the credential proxy are limited."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install nono",
        anchor: "before-you-install"
      },
      {
        label: "What Is nono?",
        anchor: "what-is-nono"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What nono Does",
        anchor: "key-features"
      },
      {
        label: "How to Set Up nono",
        anchor: "setup"
      },
      {
        label: "Local Models and GPU",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Licence",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nono wraps a command in a kernel-enforced sandbox that controls file access, network access, credentials and commands, and records each session."
          },
          {
            type: "plain-terms",
            text: "It is a fence around an AI agent: you decide which folders and websites it may touch, and the operating system enforces the rule."
          }
        ],
        items: [
          "Latest release v0.84.0, dated 16 December 2026.",
          "Runs on macOS, Linux with kernel 5.13 or later, and Windows through WSL2; native Windows is not supported.",
          "The credential proxy can keep real API keys out of the agent’s sandbox.",
          "`--allow-gpu` opens GPU access for local inference on Apple silicon Macs and Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the repository and the documentation inside it, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install nono",
        content: "**Know what the sandbox leaves open before you trust an agent with it.**",
        items: [
          "Network: open by default. Use `--block-net` or an allowlist of domains.",
          "Local ports: on Linux, a plain `--open-port` grant permits that port on any destination, according to the [networking docs](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx); use the domain proxy when the destination matters.",
          "Update check: once a day nono sends a random installation ID, version, operating system and processor type to update.nono.sh. `NONO_NO_UPDATE_CHECK=1` stops it.",
          "Boundary: the [security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) says nono is not a VM: there is no separate kernel or hardware boundary."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "What Is nono?",
        content: [
          "**nono is a sandbox you put around an agent you already use, such as Claude Code, Codex, OpenCode or your own program.** The rules are written in profiles that sit outside the agent’s reach, and the same binary runs on a laptop, in CI or in a container.",
          "The README also lists tool sandboxes with their own permissions, a proxy that keeps API keys outside the sandbox, signature checks for skills and instruction files, session audit and rollback of file changes."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install the single binary, then start your agent through `nono run`.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Homebrew (macOS, Linux)",
            "How to get it": "`brew install nono`"
          },
          {
            Option: "Linux packages",
            "How to get it": ".deb and .rpm from GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            Option: "Restricted run",
            "How to get it": "`nono run --allow . --block-net -- <command>`"
          },
          {
            Option: "Price",
            "How to get it": "Free, Apache 2.0"
          },
          {
            Option: "Website",
            "How to get it": "[nono.sh](https://nono.sh)"
          },
          {
            Option: "Source code",
            "How to get it": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "What nono Does",
        content: [
          "**The project describes these functions.**"
        ],
        items: [
          "**File rules:** a process reaches only the paths you grant; paths such as `~/.ssh` and `~/.aws` are blocked by default.",
          "**Network rules:** block all, or allow named domains, paths and methods.",
          "**Credential injection:** the proxy adds the real API key so the key stays outside the sandbox.",
          "**Audit:** every `nono run` session is recorded by default, with an integrity layer.",
          "**Rollback:** `--rollback` snapshots tracked files and lets you restore them."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up nono",
        content: [
          "**The order follows the installation docs and the quickstart.**"
        ],
        numberedItems: [
          "Install: `brew install nono` on macOS or Linux, or use a .deb, .rpm, AUR or Nix package ([installation docs](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). On Windows, install inside WSL2.",
          "Find a profile for your agent: `nono search pi`, then `nono pull nolabs-ai/pi`.",
          "Run it: `nono run --profile nolabs-ai/pi -- pi`; nono shows the file, network and credential access before applying it.",
          "Without a profile, grant one folder: `nono run --allow . -- <command>` ([quickstart](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "Add a network rule: `--block-net` or `--allow-domain api.openai.com`.",
          "For API keys, use `--credential openai` so the agent never sees the real key ([credential docs](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Models and GPU",
        content: [
          "**nono contains no language model; it wraps the program that runs one.**"
        ],
        items: [
          "The flags reference shows `nono run --allow-gpu -- llama-cli -m ./model.gguf`.",
          "GPU access covers Metal on Apple silicon, NVIDIA and AMD devices on Linux and DirectX passthrough on WSL2; Intel Macs are not supported.",
          "A local model server can be reached through an allowed localhost port with `--open-port`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Check a path first.** `nono why --path ~/.ssh/id_rsa --op read` shows whether it is denied and why.",
          "**Offline build.** `nono run --allow . --block-net -- cargo build`.",
          "**Restorable session.** Add `--rollback` to snapshot files before the agent changes them.",
          "**Own rules.** `nono profile init pi-local --extends nolabs-ai/pi` creates an editable profile."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Assuming the network is blocked.** It is allowed until you add a rule.",
          "**Relying on domain rules under WSL2.** The [networking docs](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx) say domain filtering is blocked there by default.",
          "**Expecting every file in a rollback.** Snapshots skip `.gitignore` patterns and folders such as `node_modules` ([rollback docs](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**Expecting `--block-net` to stop local sockets.** Unix-domain sockets are not blocked by it; on Linux they need an extra profile setting."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Licence",
        content: [
          "**The sandbox runs on your machine and your rules limit what the sandboxed process can send.**",
          "The agent’s own model calls go wherever that agent is configured to send them, unless the network rules stop them.",
          "The update check sends no hardware identifiers or account data, according to the source file. nono is licensed Apache 2.0.",
          "The README says the project is heading to 1.0 and API changes may still occur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "Tool",
          "Licence",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[NanoClaw](/power-local-llm/nanoclaw-review)",
            Licence: "MIT",
            "Key difference": "A personal agent that runs each session in its own container; a full agent, not a wrapper for yours"
          },
          {
            Tool: "[Moltis](/power-local-llm/moltis-review)",
            Licence: "MIT",
            "Key difference": "An agent server with sandboxed commands through Docker, Podman, Apple Container or WASM"
          },
          {
            Tool: "[Frona](/power-local-llm/frona-review)",
            Licence: "BSL-1.1",
            "Key difference": "A self-hosted assistant platform whose agents run in sandboxes; source-available, not open source"
          }
        ],
        note: "These are agents that isolate their own work; nono wraps the agent you already use."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does nono work on Windows?",
            a: "Through WSL2 only. Some network features are unavailable or blocked there, according to the WSL2 page."
          },
          {
            q: "Can the agent change its own rules?",
            a: "The documentation says a sandboxed process cannot widen its own kernel policy; only a trusted part outside can grant more."
          },
          {
            q: "Is it a replacement for a virtual machine?",
            a: "No. It limits what a process may do on the shared kernel and can be combined with a container or microVM."
          },
          {
            q: "Does nono see my API keys?",
            a: "With credential injection, the proxy outside the sandbox adds the real key; the agent inside does not hold it ([docs](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "nono fits people who already run a coding agent locally and want file, network and credential limits without setting up a virtual machine. Set a network rule on every run that needs one, and add a VM if you need a hardware boundary."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — features, platforms and installation, read 25 December 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — default network behaviour, localhost ports and GPU access",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — what the update check sends and what is recorded",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — what the sandbox does not do and WSL2 limits",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — version and date",
          "[Quickstart](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Credential injection](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Rollback](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — setup, keys and snapshots, read 1 January 2027",
          "[Quickstart](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Credential injection](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Rollback](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — setup, keys and snapshots, read 1 January 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[NanoClaw Review](/power-local-llm/nanoclaw-review) — A personal agent that runs each session in its own container; a full agent, not a wrapper for yours",
          "[Moltis Review](/power-local-llm/moltis-review) — An agent server with sandboxed commands through Docker, Podman, Apple Container or WASM",
          "[Frona Review](/power-local-llm/frona-review) — A self-hosted assistant platform whose agents run in sandboxes; source-available, not open source",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "nono Review: API Keys Stay Outside the Agent Sandbox",
      description: "nono is an Apache 2.0 sandbox for coding agents on macOS, Linux and WSL2 that keeps API keys outside the sandbox. Setup, network rules and limits.",
      url: "https://www.promptquorum.com/power-local-llm/nono-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "nono"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nono-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "nono Review",
          item: "https://www.promptquorum.com/power-local-llm/nono-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono Review: API-Schlüssel bleiben außerhalb der Sandbox",
    seoTitle: "nono Review: API-Schlüssel bleiben außerhalb der Sandbox",
    intro: "nono führt KI-Agenten und andere Befehle in einer Sandbox des Betriebssystems aus, mit Landlock unter Linux und Seatbelt unter macOS. Dieses Review behandelt Installation, Einrichtung, Netzregeln, lokale Inferenz, häufige Fehler, Grenzen und drei Alternativen.",
    metaDescription: "nono ist eine Apache-2.0-Sandbox für Coding-Agenten unter macOS, Linux und WSL2, die API-Schlüssel außerhalb hält. Einrichtung, Netzregeln, Grenzen.",
    twitterDescription: "nono im Review: Apache-2.0-Sandbox für Coding-Agenten, die API-Schlüssel außerhalb der Sandbox hält. Einrichtung, Netzregeln, Grenzen.",
    audience: "Alle, die einen Coding-Agenten Befehle auf dem eigenen Rechner ausführen lassen und begrenzen wollen, welche Dateien und Server er erreicht.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nono Rezension",
    targetKeywords: [
      "nono rezension",
      "nono sandbox",
      "sandbox für ki-agenten",
      "coding-agent lokal absichern"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono ist eine Kommandozeilen-Sandbox unter Apache 2.0, deren Proxy Ihre echten API-Schlüssel außerhalb der Sandbox des KI-Agenten halten und erst beim Senden einfügen kann.** Sie begrenzt außerdem, welche Dateien und Hosts der Agent nutzen darf. Setzen Sie selbst eine Netzwerkregel: Standardmäßig kann der Prozess überallhin verbinden.",
    quickAnswerTop: {
      de: {
        question: "Sperrt nono den Netzzugriff eines Agenten standardmäßig?",
        answer: "Nein. Laut Netzwerkdokumentation hat der Prozess in der Sandbox standardmäßig uneingeschränkten Netzzugriff. `--block-net`, `--allow-domain` oder ein Profil mit Netzregeln schränkt ihn ein.",
        bullets: [
          "`--credential` hält den echten API-Schlüssel außerhalb der Sandbox.",
          "`--block-net` kappt ausgehende Verbindungen; `--allow-domain` erlaubt nur genannte Hosts.",
          "Unter WSL2 sind Port-Filter und Credential-Proxy eingeschränkt."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie nono installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist nono?",
        anchor: "what-is-nono"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Was nono tut",
        anchor: "key-features"
      },
      {
        label: "nono einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle und GPU",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Lizenz",
        anchor: "privacy"
      },
      {
        label: "Vergleichbare Werkzeuge und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nono packt einen Befehl in eine vom Kernel erzwungene Sandbox, die Dateizugriff, Netz, Zugangsdaten und Befehle regelt und jede Sitzung protokolliert."
          },
          {
            type: "plain-terms",
            text: "Ein Zaun um einen KI-Agenten: Sie bestimmen, welche Ordner und Websites er anfassen darf, und das Betriebssystem setzt die Regel durch."
          }
        ],
        items: [
          "Aktuelle Version v0.84.0 vom 16. Dezember 2026.",
          "Läuft unter macOS, Linux ab Kernel 5.13 und Windows über WSL2; natives Windows wird nicht unterstützt.",
          "Der Credential-Proxy kann echte API-Schlüssel aus der Sandbox des Agenten heraushalten.",
          "`--allow-gpu` öffnet den GPU-Zugriff für lokale Inferenz auf Apple-Silicon-Macs und Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Von PromptQuorum nicht praktisch getestet. Grundlage sind das Repository und die darin enthaltene Dokumentation, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie nono installieren",
        content: "**Wissen Sie, was die Sandbox offen lässt, bevor Sie ihr einen Agenten anvertrauen.**",
        items: [
          "Netz: standardmäßig offen. Nutzen Sie `--block-net` oder eine Domain-Erlaubnisliste.",
          "Lokale Ports: Unter Linux erlaubt eine einfache `--open-port`-Freigabe den Port laut [Netzwerkdoku](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx) zu jedem Ziel; nutzen Sie den Domain-Proxy, wenn das Ziel zählt.",
          "Update-Prüfung: einmal täglich sendet nono eine zufällige Installations-ID, Version, Betriebssystem und Prozessortyp an update.nono.sh. `NONO_NO_UPDATE_CHECK=1` stoppt das.",
          "Grenze: Laut [Sicherheitsmodell](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) ist nono keine VM: kein eigener Kernel und keine Hardwaregrenze."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "Was ist nono?",
        content: [
          "**nono ist eine Sandbox um einen Agenten, den Sie bereits nutzen, etwa Claude Code, Codex, OpenCode oder ein eigenes Programm.** Die Regeln stehen in Profilen außerhalb der Reichweite des Agenten, und dieselbe Binärdatei läuft auf dem Laptop, in CI oder im Container.",
          "Die README nennt außerdem Tool-Sandboxes mit eigenen Rechten, einen Proxy, der API-Schlüssel außerhalb der Sandbox hält, Signaturprüfungen für Skills und Anweisungsdateien, Sitzungsprotokolle und das Zurücksetzen von Dateiänderungen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Installieren Sie die einzelne Binärdatei und starten Sie den Agenten über `nono run`.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Homebrew (macOS, Linux)",
            "So erhalten Sie es": "`brew install nono`"
          },
          {
            Option: "Linux-Pakete",
            "So erhalten Sie es": ".deb und .rpm aus GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            Option: "Eingeschränkter Start",
            "So erhalten Sie es": "`nono run --allow . --block-net -- <command>`"
          },
          {
            Option: "Preis",
            "So erhalten Sie es": "Kostenlos, Apache 2.0"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[nono.sh](https://nono.sh)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Was nono tut",
        content: [
          "**Das Projekt beschreibt diese Funktionen.**"
        ],
        items: [
          "**Dateiregeln:** Ein Prozess erreicht nur freigegebene Pfade; `~/.ssh` und `~/.aws` sind standardmäßig gesperrt.",
          "**Netzregeln:** alles blockieren oder Domains, Pfade und Methoden erlauben.",
          "**Zugangsdaten:** Der Proxy fügt den echten API-Schlüssel ein, der außerhalb der Sandbox bleibt.",
          "**Audit:** Jede `nono run`-Sitzung wird standardmäßig mit Integritätsschutz protokolliert.",
          "**Rollback:** `--rollback` sichert Dateistände und stellt sie wieder her."
        ]
      },
      setup: {
        id: "setup",
        title: "nono einrichten",
        content: [
          "**Die Reihenfolge folgt Installationsdoku und Quickstart.**"
        ],
        numberedItems: [
          "Installieren: `brew install nono` unter macOS oder Linux, oder ein .deb-, .rpm-, AUR- oder Nix-Paket ([Installationsdoku](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). Unter Windows innerhalb von WSL2.",
          "Profil für Ihren Agenten suchen: `nono search pi`, dann `nono pull nolabs-ai/pi`.",
          "Starten: `nono run --profile nolabs-ai/pi -- pi`; nono zeigt Datei-, Netz- und Zugangsrechte, bevor sie gelten.",
          "Ohne Profil einen Ordner freigeben: `nono run --allow . -- <Befehl>` ([Quickstart](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "Netzregel setzen: `--block-net` oder `--allow-domain api.openai.com`.",
          "Für API-Schlüssel `--credential openai` nutzen, dann sieht der Agent den echten Schlüssel nicht ([Doku](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle und GPU",
        content: [
          "**nono enthält kein Sprachmodell; es umschließt das Programm, das eines ausführt.**"
        ],
        items: [
          "Die Flag-Referenz zeigt `nono run --allow-gpu -- llama-cli -m ./model.gguf`.",
          "GPU-Zugriff: Metal auf Apple Silicon, NVIDIA und AMD unter Linux, DirectX-Durchreichung unter WSL2; Intel-Macs werden nicht unterstützt.",
          "Einen lokalen Modellserver erreicht der Prozess über einen mit `--open-port` freigegebenen localhost-Port."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Pfad vorab prüfen.** `nono why --path ~/.ssh/id_rsa --op read` zeigt, ob er gesperrt ist und warum.",
          "**Offline bauen.** `nono run --allow . --block-net -- cargo build`.",
          "**Wiederherstellbare Sitzung.** Mit `--rollback` Dateistände sichern, bevor der Agent ändert.",
          "**Eigene Regeln.** `nono profile init pi-local --extends nolabs-ai/pi` erzeugt ein bearbeitbares Profil."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein gesperrtes Netz annehmen.** Es ist erlaubt, bis Sie eine Regel setzen.",
          "**Unter WSL2 auf Domainregeln verlassen.** Laut [Netzwerkdoku](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx) ist die Domainfilterung dort standardmäßig blockiert.",
          "**Alles im Rollback erwarten.** Snapshots lassen `.gitignore`-Muster und Ordner wie `node_modules` aus ([Rollback-Doku](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**Erwarten, dass `--block-net` lokale Sockets stoppt.** Unix-Domain-Sockets blockiert es nicht; unter Linux braucht es eine Profileinstellung."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Lizenz",
        content: [
          "**Die Sandbox läuft auf Ihrem Rechner, und Ihre Regeln begrenzen, was der Prozess senden kann.**",
          "Die Modellaufrufe des Agenten gehen dorthin, wohin er konfiguriert ist, sofern die Netzregeln sie nicht stoppen.",
          "Die Update-Prüfung sendet laut Quellcode keine Hardware-Kennungen und keine Kontodaten. nono steht unter Apache 2.0.",
          "Laut README steuert das Projekt auf 1.0 zu; API-Änderungen sind noch möglich."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Vergleichbare Werkzeuge und Alternativen",
        itemHeadings: true,
        columns: [
          "Werkzeug",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Werkzeug: "[NanoClaw](/de/power-local-llm/nanoclaw-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Ein persönlicher Agent, der jede Sitzung in einem eigenen Container ausführt; ein ganzer Agent, keine Hülle für Ihren"
          },
          {
            Werkzeug: "[Moltis](/de/power-local-llm/moltis-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Ein Agentenserver mit Befehlen in einer Sandbox über Docker, Podman, Apple Container oder WASM"
          },
          {
            Werkzeug: "[Frona](/de/power-local-llm/frona-review)",
            Lizenz: "BSL-1.1",
            "Wichtigster Unterschied": "Eine selbst gehostete Assistenzplattform mit Agenten in Sandboxes; Quellcode einsehbar, aber nicht Open Source"
          }
        ],
        note: "Das sind Agenten, die ihre eigene Arbeit isolieren; nono umschließt den Agenten, den Sie bereits nutzen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft nono unter Windows?",
            a: "Nur über WSL2. Laut WSL2-Seite sind dort einige Netzfunktionen nicht verfügbar oder blockiert."
          },
          {
            q: "Kann der Agent seine Regeln selbst ändern?",
            a: "Laut Dokumentation kann ein Prozess in der Sandbox seine Kernel-Richtlinie nicht erweitern; mehr Rechte gibt nur ein vertrauenswürdiger Teil außerhalb."
          },
          {
            q: "Ersetzt es eine virtuelle Maschine?",
            a: "Nein. Es begrenzt, was ein Prozess auf dem gemeinsamen Kernel darf, und lässt sich mit Container oder microVM kombinieren."
          },
          {
            q: "Sieht der Agent meine API-Schlüssel?",
            a: "Mit Credential-Injection fügt der Proxy außerhalb der Sandbox den echten Schlüssel ein; der Agent besitzt ihn nicht ([Doku](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "nono passt zu Nutzern, die bereits lokal einen Coding-Agenten betreiben und Datei-, Netz- und Zugriffsgrenzen ohne virtuelle Maschine wollen. Setzen Sie bei jedem Lauf, der sie braucht, eine Netzregel, und nehmen Sie eine VM, wenn Sie eine Hardwaregrenze brauchen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — Funktionen, Plattformen und Installation, gelesen am 25. Dezember 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — Netzverhalten, localhost-Ports und GPU-Zugriff",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — Update-Prüfung und Protokollierung",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — Grenzen der Sandbox und von WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — Version und Datum",
          "[Quickstart](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Credential-Injection](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Rollback](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — Einrichtung, Schlüssel und Snapshots, gelesen am 1. Januar 2027",
          "[Quickstart](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Credential-Injection](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Rollback](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — Einrichtung, Schlüssel und Snapshots, gelesen am 1. Januar 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[NanoClaw Rezension](/de/power-local-llm/nanoclaw-review) — Ein persönlicher Agent, der jede Sitzung in einem eigenen Container ausführt; ein ganzer Agent, keine Hülle für Ihren",
          "[Moltis Rezension](/de/power-local-llm/moltis-review) — Ein Agentenserver mit Befehlen in einer Sandbox über Docker, Podman, Apple Container oder WASM",
          "[Frona Rezension](/de/power-local-llm/frona-review) — Eine selbst gehostete Assistenzplattform mit Agenten in Sandboxes; Quellcode einsehbar, aber nicht Open Source",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono Avis : les clés API restent hors du bac à sable",
    seoTitle: "nono Avis : les clés API restent hors du bac à sable",
    intro: "nono exécute des agents d’IA et d’autres commandes dans un bac à sable du système, avec Landlock sous Linux et Seatbelt sous macOS. Cet avis couvre l’installation, la configuration, les règles réseau, l’inférence locale, les erreurs courantes, les limites et trois alternatives.",
    metaDescription: "nono est un bac à sable Apache 2.0 pour agents de code sous macOS, Linux et WSL2, qui garde les clés API à l’extérieur. Installation, réseau, limites.",
    twitterDescription: "Avis sur nono : bac à sable Apache 2.0 pour agents de code qui garde les clés API à l’extérieur. Installation, réseau, limites.",
    audience: "Ceux qui laissent un agent de code lancer des commandes sur leur ordinateur et veulent limiter les fichiers et serveurs accessibles.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis nono",
    targetKeywords: [
      "avis nono",
      "nono sandbox",
      "bac à sable pour agent ia",
      "isoler un agent de code"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono est un bac à sable en ligne de commande sous Apache 2.0 dont le proxy peut garder vos vraies clés API hors du bac à sable de l’agent et les ajouter à l’envoi.** Il limite aussi les fichiers et les hôtes accessibles à l’agent. Ajoutez vous-même une règle réseau : par défaut, le processus peut se connecter partout.",
    quickAnswerTop: {
      fr: {
        question: "nono bloque-t-il par défaut l’accès réseau d’un agent ?",
        answer: "Non. Selon la documentation réseau, le processus isolé a par défaut un accès réseau sans restriction. `--block-net`, `--allow-domain` ou un profil avec des règles réseau le limite.",
        bullets: [
          "`--credential` garde la vraie clé API hors du bac à sable.",
          "`--block-net` coupe les connexions sortantes ; `--allow-domain` n’autorise que les hôtes nommés.",
          "Sous WSL2, le filtrage par port et le proxy d’identifiants sont limités."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer nono",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que nono ?",
        anchor: "what-is-nono"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Ce que fait nono",
        anchor: "key-features"
      },
      {
        label: "Installer nono",
        anchor: "setup"
      },
      {
        label: "Modèles locaux et GPU",
        anchor: "local-models"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et licence",
        anchor: "privacy"
      },
      {
        label: "Outils comparables et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nono place une commande dans un bac à sable imposé par le noyau, qui contrôle fichiers, réseau, identifiants et commandes, et journalise chaque session."
          },
          {
            type: "plain-terms",
            text: "C’est une clôture autour d’un agent d’IA : vous décidez quels dossiers et sites il peut toucher, et le système applique la règle."
          }
        ],
        items: [
          "Dernière version v0.84.0, datée du 16 décembre 2026.",
          "Fonctionne sous macOS, Linux à partir du noyau 5.13 et Windows via WSL2 ; pas de Windows natif.",
          "Le proxy d’identifiants peut tenir les vraies clés API hors du bac à sable de l’agent.",
          "`--allow-gpu` ouvre l’accès au GPU pour l’inférence locale sur Mac Apple Silicon et Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur le dépôt et la documentation qu’il contient, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer nono",
        content: "**Sachez ce que le bac à sable laisse ouvert avant de lui confier un agent.**",
        items: [
          "Réseau : ouvert par défaut. Utilisez `--block-net` ou une liste de domaines autorisés.",
          "Ports locaux : sous Linux, une autorisation `--open-port` simple permet ce port vers n’importe quelle destination selon la [doc réseau](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx) ; utilisez le proxy de domaines quand la destination compte.",
          "Vérification de mise à jour : une fois par jour, nono envoie à update.nono.sh un identifiant d’installation aléatoire, la version, le système et le type de processeur. `NONO_NO_UPDATE_CHECK=1` l’arrête.",
          "Frontière : selon le [modèle de sécurité](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), nono n’est pas une VM : ni noyau séparé ni frontière matérielle."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "Qu’est-ce que nono ?",
        content: [
          "**nono est un bac à sable à placer autour d’un agent que vous utilisez déjà, comme Claude Code, Codex, OpenCode ou votre programme.** Les règles figurent dans des profils hors de portée de l’agent, et le même binaire tourne sur un portable, en CI ou dans un conteneur.",
          "Le README cite aussi des bacs à sable par outil, un proxy qui garde les clés d’API à l’extérieur, la vérification de signatures des skills et fichiers d’instructions, l’audit de session et l’annulation des modifications."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Installez le binaire unique, puis lancez votre agent avec `nono run`.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Homebrew (macOS, Linux)",
            "Comment l’obtenir": "`brew install nono`"
          },
          {
            Option: "Paquets Linux",
            "Comment l’obtenir": ".deb et .rpm dans GitHub Releases, Fedora COPR, Arch AUR, Nix"
          },
          {
            Option: "Lancement restreint",
            "Comment l’obtenir": "`nono run --allow . --block-net -- <command>`"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit, Apache 2.0"
          },
          {
            Option: "Site",
            "Comment l’obtenir": "[nono.sh](https://nono.sh)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[nolabs-ai/nono](https://github.com/nolabs-ai/nono)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait nono",
        content: [
          "**Le projet décrit ces fonctions.**"
        ],
        items: [
          "**Règles de fichiers :** un processus n’atteint que les chemins accordés ; `~/.ssh` et `~/.aws` sont bloqués par défaut.",
          "**Règles réseau :** tout bloquer, ou autoriser des domaines, chemins et méthodes.",
          "**Injection d’identifiants :** le proxy ajoute la vraie clé API, qui reste hors du bac à sable.",
          "**Audit :** chaque session `nono run` est enregistrée par défaut, avec protection d’intégrité.",
          "**Retour arrière :** `--rollback` photographie les fichiers suivis et permet de les restaurer."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer nono",
        content: [
          "**L’ordre suit la documentation d’installation et le guide rapide.**"
        ],
        numberedItems: [
          "Installez : `brew install nono` sous macOS ou Linux, ou un paquet .deb, .rpm, AUR ou Nix ([doc d’installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). Sous Windows, dans WSL2.",
          "Trouvez un profil pour votre agent : `nono search pi`, puis `nono pull nolabs-ai/pi`.",
          "Lancez : `nono run --profile nolabs-ai/pi -- pi` ; nono affiche les accès fichiers, réseau et identifiants avant de les appliquer.",
          "Sans profil, accordez un dossier : `nono run --allow . -- <commande>` ([guide rapide](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "Ajoutez une règle réseau : `--block-net` ou `--allow-domain api.openai.com`.",
          "Pour les clés API, utilisez `--credential openai` afin que l’agent ne voie jamais la vraie clé ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux et GPU",
        content: [
          "**nono ne contient aucun modèle ; il encadre le programme qui en exécute un.**"
        ],
        items: [
          "La référence des options montre `nono run --allow-gpu -- llama-cli -m ./model.gguf`.",
          "Accès GPU : Metal sur Apple Silicon, NVIDIA et AMD sous Linux, relais DirectX sous WSL2 ; les Mac Intel ne sont pas pris en charge.",
          "Un serveur de modèle local peut être joint par un port localhost autorisé avec `--open-port`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Vérifier un chemin.** `nono why --path ~/.ssh/id_rsa --op read` indique s’il est refusé et pourquoi.",
          "**Compiler hors ligne.** `nono run --allow . --block-net -- cargo build`.",
          "**Session restaurable.** Ajoutez `--rollback` pour photographier les fichiers avant modification.",
          "**Ses propres règles.** `nono profile init pi-local --extends nolabs-ai/pi` crée un profil modifiable."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Croire le réseau bloqué.** Il est autorisé tant qu’aucune règle n’est posée.",
          "**Compter sur les règles de domaine sous WSL2.** Selon la [doc réseau](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), le filtrage de domaines y est bloqué par défaut.",
          "**Attendre tous les fichiers dans un retour arrière.** Les instantanés ignorent les motifs `.gitignore` et des dossiers comme `node_modules` ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**Croire que `--block-net` arrête les sockets locaux.** Les sockets Unix ne sont pas bloqués ; sous Linux il faut un réglage de profil."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et licence",
        content: [
          "**Le bac à sable tourne sur votre machine et vos règles limitent ce que le processus peut envoyer.**",
          "Les appels au modèle de l’agent vont là où il est configuré, sauf si les règles réseau les bloquent.",
          "La vérification de mise à jour n’envoie ni identifiants matériels ni données de compte, d’après le code source. nono est sous licence Apache 2.0.",
          "Selon le README, le projet vise la 1.0 et l’API peut encore changer."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Outils comparables et alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[NanoClaw](/fr/power-local-llm/nanoclaw-review)",
            Licence: "MIT",
            "Différence principale": "Agent personnel qui exécute chaque session dans son conteneur ; un agent complet, pas une enveloppe pour le vôtre"
          },
          {
            Outil: "[Moltis](/fr/power-local-llm/moltis-review)",
            Licence: "MIT",
            "Différence principale": "Serveur d’agent avec commandes isolées via Docker, Podman, Apple Container ou WASM"
          },
          {
            Outil: "[Frona](/fr/power-local-llm/frona-review)",
            Licence: "BSL-1.1",
            "Différence principale": "Plateforme d’assistants auto-hébergée aux agents isolés ; code consultable mais pas open source"
          }
        ],
        note: "Ce sont des agents qui isolent leur propre travail ; nono encadre l’agent que vous utilisez déjà."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "nono fonctionne-t-il sous Windows ?",
            a: "Uniquement via WSL2. Selon la page WSL2, certaines fonctions réseau y sont indisponibles ou bloquées."
          },
          {
            q: "L’agent peut-il modifier ses règles ?",
            a: "Selon la documentation, un processus isolé ne peut pas élargir sa politique noyau ; seule une partie de confiance à l’extérieur peut accorder davantage."
          },
          {
            q: "Remplace-t-il une machine virtuelle ?",
            a: "Non. Il limite ce qu’un processus peut faire sur le noyau partagé et se combine avec un conteneur ou une microVM."
          },
          {
            q: "L’agent voit-il mes clés API ?",
            a: "Avec l’injection d’identifiants, le proxy hors du bac à sable ajoute la vraie clé ; l’agent ne la détient pas ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "nono convient à ceux qui exécutent déjà un agent de code en local et veulent limiter fichiers, réseau et identifiants sans monter de machine virtuelle. Posez une règle réseau à chaque exécution qui l’exige, et ajoutez une VM si vous voulez une frontière matérielle."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — fonctions, plateformes et installation, lues le 25 décembre 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — comportement réseau, ports localhost et GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — vérification des mises à jour et audit",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — limites du bac à sable et de WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — version et date",
          "[Guide rapide](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Injection d’identifiants](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Retour arrière](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — configuration, clés et instantanés, lus le 1er janvier 2027",
          "[Guide rapide](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Injection d’identifiants](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Retour arrière](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — configuration, clés et instantanés, lus le 1er janvier 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur NanoClaw](/fr/power-local-llm/nanoclaw-review) — Agent personnel qui exécute chaque session dans son conteneur ; un agent complet, pas une enveloppe pour le vôtre",
          "[Avis sur Moltis](/fr/power-local-llm/moltis-review) — Serveur d’agent avec commandes isolées via Docker, Podman, Apple Container ou WASM",
          "[Avis sur Frona](/fr/power-local-llm/frona-review) — Plateforme d’assistants auto-hébergée aux agents isolés ; code consultable mais pas open source",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono Reseña: las claves API quedan fuera del sandbox",
    seoTitle: "nono Reseña: las claves API quedan fuera del sandbox",
    intro: "nono ejecuta agentes de IA y otros comandos dentro de un sandbox del sistema operativo, con Landlock en Linux y Seatbelt en macOS. Esta reseña trata la instalación, la configuración, las reglas de red, la inferencia local, los errores comunes, los límites y tres alternativas.",
    metaDescription: "nono es un sandbox Apache 2.0 para agentes de código en macOS, Linux y WSL2 que deja las claves API fuera. Instalación, reglas de red y límites.",
    twitterDescription: "Reseña de nono: sandbox Apache 2.0 para agentes de código que deja las claves API fuera. Instalación, red y límites.",
    audience: "Quienes dejan que un agente de programación ejecute órdenes en su equipo y quieren limitar a qué archivos y servidores llega.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de nono",
    targetKeywords: [
      "reseña nono",
      "nono sandbox",
      "sandbox para agentes de ia",
      "aislar un agente de código"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono es un sandbox de línea de comandos con licencia Apache 2.0 cuyo proxy puede mantener tus claves API reales fuera del sandbox del agente y añadirlas al enviar.** También limita qué archivos y hosts puede usar el agente. Añade tú una regla de red: por defecto el proceso puede conectarse a cualquier sitio.",
    quickAnswerTop: {
      es: {
        question: "¿Bloquea nono la red de un agente por defecto?",
        answer: "No. Según la documentación de red, el proceso aislado tiene por defecto acceso sin restricciones. `--block-net`, `--allow-domain` o un perfil con reglas de red lo limitan.",
        bullets: [
          "`--credential` mantiene la clave API real fuera del sandbox.",
          "`--block-net` corta las conexiones salientes; `--allow-domain` solo permite los hosts indicados.",
          "En WSL2, el filtrado por puerto y el proxy de credenciales son limitados."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar nono",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es nono?",
        anchor: "what-is-nono"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Qué hace nono",
        anchor: "key-features"
      },
      {
        label: "Cómo instalar nono",
        anchor: "setup"
      },
      {
        label: "Modelos locales y GPU",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y licencia",
        anchor: "privacy"
      },
      {
        label: "Herramientas comparables y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nono envuelve un comando en un sandbox impuesto por el núcleo que controla archivos, red, credenciales y comandos, y registra cada sesión."
          },
          {
            type: "plain-terms",
            text: "Es una valla alrededor de un agente de IA: tú decides qué carpetas y webs puede tocar y el sistema operativo aplica la regla."
          }
        ],
        items: [
          "Última versión v0.84.0, fechada el 16 de diciembre de 2026.",
          "Funciona en macOS, Linux con kernel 5.13 o posterior y Windows mediante WSL2; no hay Windows nativo.",
          "El proxy de credenciales puede dejar las claves API reales fuera del sandbox del agente.",
          "`--allow-gpu` abre el acceso a la GPU para inferencia local en Mac con Apple Silicon y Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no lo ha probado en la práctica. Basado en el repositorio y su documentación, leídos el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar nono",
        content: "**Conoce lo que el sandbox deja abierto antes de confiarle un agente.**",
        items: [
          "Red: abierta por defecto. Usa `--block-net` o una lista de dominios permitidos.",
          "Puertos locales: en Linux, un permiso `--open-port` simple autoriza ese puerto hacia cualquier destino, según la [doc de red](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx); usa el proxy de dominios si el destino importa.",
          "Comprobación de actualizaciones: una vez al día nono envía a update.nono.sh un ID de instalación aleatorio, la versión, el sistema y el tipo de procesador. `NONO_NO_UPDATE_CHECK=1` lo detiene.",
          "Frontera: según el [modelo de seguridad](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), nono no es una VM: no hay kernel separado ni frontera de hardware."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "¿Qué es nono?",
        content: [
          "**nono es un aislamiento que colocas alrededor de un agente que ya usas, como Claude Code, Codex, OpenCode o tu propio programa.** Las reglas están en perfiles fuera del alcance del agente, y el mismo binario corre en un portátil, en CI o en un contenedor.",
          "El README cita además entornos aislados por herramienta, un proxy que mantiene las claves de API fuera, verificación de firmas de skills y archivos de instrucciones, auditoría de sesiones y deshacer cambios."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Instala el binario único y arranca tu agente con `nono run`.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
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
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace nono",
        content: [
          "**El proyecto describe estas funciones.**"
        ],
        items: [
          "**Reglas de archivos:** un proceso solo llega a las rutas concedidas; `~/.ssh` y `~/.aws` están bloqueadas por defecto.",
          "**Reglas de red:** bloquear todo o permitir dominios, rutas y métodos.",
          "**Inyección de credenciales:** el proxy añade la clave API real, que queda fuera del sandbox.",
          "**Auditoría:** cada sesión `nono run` se registra por defecto con protección de integridad.",
          "**Reversión:** `--rollback` captura los archivos seguidos y permite restaurarlos."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar nono",
        content: [
          "**El orden sigue la documentación de instalación y el inicio rápido.**"
        ],
        numberedItems: [
          "Instala: `brew install nono` en macOS o Linux, o un paquete .deb, .rpm, AUR o Nix ([doc de instalación](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). En Windows, dentro de WSL2.",
          "Busca un perfil para tu agente: `nono search pi` y luego `nono pull nolabs-ai/pi`.",
          "Ejecuta: `nono run --profile nolabs-ai/pi -- pi`; nono muestra los accesos a archivos, red y credenciales antes de aplicarlos.",
          "Sin perfil, concede una carpeta: `nono run --allow . -- <comando>` ([inicio rápido](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "Añade una regla de red: `--block-net` o `--allow-domain api.openai.com`.",
          "Para claves API, usa `--credential openai` y el agente no verá la clave real ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales y GPU",
        content: [
          "**nono no incluye ningún modelo; envuelve el programa que ejecuta uno.**"
        ],
        items: [
          "La referencia de opciones muestra `nono run --allow-gpu -- llama-cli -m ./model.gguf`.",
          "Acceso GPU: Metal en Apple Silicon, NVIDIA y AMD en Linux y DirectX en WSL2; los Mac con Intel no son compatibles.",
          "A un servidor de modelo local se llega por un puerto localhost permitido con `--open-port`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Comprobar una ruta.** `nono why --path ~/.ssh/id_rsa --op read` muestra si está denegada y por qué.",
          "**Compilar sin red.** `nono run --allow . --block-net -- cargo build`.",
          "**Sesión recuperable.** Añade `--rollback` para capturar archivos antes de que el agente cambie algo.",
          "**Reglas propias.** `nono profile init pi-local --extends nolabs-ai/pi` crea un perfil editable."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Suponer que la red está bloqueada.** Está permitida hasta que añades una regla.",
          "**Confiar en reglas de dominio en WSL2.** Según la [doc de red](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), el filtrado de dominios allí está bloqueado por defecto.",
          "**Esperar todos los archivos en una reversión.** Las capturas omiten patrones de `.gitignore` y carpetas como `node_modules` ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**Creer que `--block-net` corta los sockets locales.** No bloquea los sockets Unix; en Linux hace falta un ajuste de perfil."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y licencia",
        content: [
          "**El sandbox se ejecuta en tu equipo y tus reglas limitan lo que el proceso puede enviar.**",
          "Las llamadas al modelo del agente van donde esté configurado, salvo que las reglas de red las frenen.",
          "La comprobación de actualizaciones no envía identificadores de hardware ni datos de cuenta, según el código fuente. nono tiene licencia Apache 2.0.",
          "Según el README, el proyecto va hacia la 1.0 y la API aún puede cambiar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Herramientas comparables y alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[NanoClaw](/es/power-local-llm/nanoclaw-review)",
            Licencia: "MIT",
            "Diferencia principal": "Agente personal que ejecuta cada sesión en su contenedor; es un agente completo, no una envoltura para el tuyo"
          },
          {
            Herramienta: "[Moltis](/es/power-local-llm/moltis-review)",
            Licencia: "MIT",
            "Diferencia principal": "Servidor de agente con comandos aislados mediante Docker, Podman, Apple Container o WASM"
          },
          {
            Herramienta: "[Frona](/es/power-local-llm/frona-review)",
            Licencia: "BSL-1.1",
            "Diferencia principal": "Plataforma de asistentes autoalojada con agentes aislados; código visible, no código abierto"
          }
        ],
        note: "Son agentes que aíslan su propio trabajo; nono envuelve el agente que ya usas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona nono en Windows?",
            a: "Solo mediante WSL2. Según la página de WSL2, allí algunas funciones de red no están disponibles o se bloquean."
          },
          {
            q: "¿Puede el agente cambiar sus reglas?",
            a: "Según la documentación, un proceso aislado no puede ampliar su política del núcleo; solo una parte de confianza exterior puede conceder más."
          },
          {
            q: "¿Sustituye a una máquina virtual?",
            a: "No. Limita lo que un proceso puede hacer en el kernel compartido y se combina con un contenedor o una microVM."
          },
          {
            q: "¿Ve el agente mis claves API?",
            a: "Con la inyección de credenciales, el proxy fuera del sandbox añade la clave real; el agente no la tiene ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "nono encaja con quien ya usa un agente de código en local y quiere límites de archivos, red y credenciales sin montar una máquina virtual. Pon una regla de red en cada ejecución que la necesite y añade una VM si necesitas una frontera de hardware."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — funciones, plataformas e instalación, leídas el 25 de diciembre de 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — comportamiento de red, puertos localhost y GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — comprobación de versiones y auditoría",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — límites del aislamiento y de WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — versión y fecha",
          "[Inicio rápido](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Inyección de credenciales](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Reversión](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — configuración, claves y capturas, leídos el 1 de enero de 2027",
          "[Inicio rápido](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Inyección de credenciales](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Reversión](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — configuración, claves y capturas, leídos el 1 de enero de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de NanoClaw](/es/power-local-llm/nanoclaw-review) — Agente personal que ejecuta cada sesión en su contenedor; es un agente completo, no una envoltura para el tuyo",
          "[Reseña de Moltis](/es/power-local-llm/moltis-review) — Servidor de agente con comandos aislados mediante Docker, Podman, Apple Container o WASM",
          "[Reseña de Frona](/es/power-local-llm/frona-review) — Plataforma de asistentes autoalojada con agentes aislados; código visible, no código abierto",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono Análise: as chaves de API ficam fora do sandbox",
    seoTitle: "nono Análise: as chaves de API ficam fora do sandbox",
    intro: "O nono executa agentes de IA e outros comandos dentro de um sandbox do sistema operacional, com Landlock no Linux e Seatbelt no macOS. Esta análise aborda instalação, configuração, regras de rede, inferência local, erros comuns, limites e três alternativas.",
    metaDescription: "nono é um sandbox Apache 2.0 para agentes de código no macOS, Linux e WSL2 que mantém as chaves de API fora. Instalação, regras de rede e limites.",
    twitterDescription: "Análise do nono: sandbox Apache 2.0 para agentes de código que mantém as chaves de API fora. Instalação, rede e limites.",
    audience: "Quem deixa um agente de programação executar comandos no próprio computador e quer limitar os arquivos e servidores que ele alcança.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do nono",
    targetKeywords: [
      "análise nono",
      "nono sandbox",
      "sandbox para agentes de ia",
      "isolar agente de código"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono é um sandbox de linha de comando com licença Apache 2.0 cujo proxy pode manter suas chaves de API reais fora do sandbox do agente e adicioná-las no envio.** Ele também limita quais arquivos e hosts o agente pode usar. Adicione você uma regra de rede: por padrão o processo pode se conectar a qualquer lugar.",
    quickAnswerTop: {
      pt: {
        question: "O nono bloqueia a rede de um agente por padrão?",
        answer: "Não. Segundo a documentação de rede, o processo isolado tem por padrão acesso irrestrito. `--block-net`, `--allow-domain` ou um perfil com regras de rede o limitam.",
        bullets: [
          "`--credential` mantém a chave de API real fora do sandbox.",
          "`--block-net` corta conexões de saída; `--allow-domain` permite só os hosts indicados.",
          "No WSL2, o filtro por porta e o proxy de credenciais são limitados."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o nono",
        anchor: "before-you-install"
      },
      {
        label: "O que é o nono?",
        anchor: "what-is-nono"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "O que o nono faz",
        anchor: "key-features"
      },
      {
        label: "Como instalar o nono",
        anchor: "setup"
      },
      {
        label: "Modelos locais e GPU",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e licença",
        anchor: "privacy"
      },
      {
        label: "Ferramentas comparáveis e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O nono coloca um comando em um sandbox imposto pelo kernel que controla arquivos, rede, credenciais e comandos e registra cada sessão."
          },
          {
            type: "plain-terms",
            text: "É uma cerca em volta de um agente de IA: você decide quais pastas e sites ele pode tocar, e o sistema operacional aplica a regra."
          }
        ],
        items: [
          "Versão mais recente v0.84.0, de 16 de dezembro de 2026.",
          "Roda no macOS, no Linux com kernel 5.13 ou superior e no Windows via WSL2; não há Windows nativo.",
          "O proxy de credenciais pode deixar as chaves de API reais fora do sandbox do agente.",
          "`--allow-gpu` libera a GPU para inferência local em Macs com Apple Silicon e no Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pela PromptQuorum. Baseado no repositório e na documentação nele contida, lidos em 1 de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o nono",
        content: "**Saiba o que o sandbox deixa aberto antes de confiar um agente a ele.**",
        items: [
          "Rede: aberta por padrão. Use `--block-net` ou uma lista de domínios permitidos.",
          "Portas locais: no Linux, uma liberação simples com `--open-port` permite essa porta para qualquer destino, segundo a [doc de rede](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx); use o proxy de domínios quando o destino importar.",
          "Verificação de atualização: uma vez por dia o nono envia a update.nono.sh um ID de instalação aleatório, a versão, o sistema e o tipo de processador. `NONO_NO_UPDATE_CHECK=1` interrompe isso.",
          "Fronteira: segundo o [modelo de segurança](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), o nono não é uma VM: não há kernel separado nem fronteira de hardware."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "O que é o nono?",
        content: [
          "**O nono é um isolamento que você coloca em volta de um agente que já usa, como Claude Code, Codex, OpenCode ou seu próprio programa.** As regras ficam em perfis fora do alcance do agente, e o mesmo binário roda em um notebook, em CI ou em um contêiner.",
          "O README cita ainda isolamentos por ferramenta, um proxy que mantém chaves de API do lado de fora, verificação de assinaturas de skills e arquivos de instrução, auditoria de sessões e reversão de alterações."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Instale o binário único e inicie seu agente com `nono run`.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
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
        ]
      },
      features: {
        id: "key-features",
        title: "O que o nono faz",
        content: [
          "**O projeto descreve estas funções.**"
        ],
        items: [
          "**Regras de arquivos:** um processo só acessa os caminhos concedidos; `~/.ssh` e `~/.aws` são bloqueados por padrão.",
          "**Regras de rede:** bloquear tudo ou permitir domínios, caminhos e métodos.",
          "**Injeção de credenciais:** o proxy adiciona a chave de API real, que fica fora do sandbox.",
          "**Auditoria:** cada sessão `nono run` é registrada por padrão, com proteção de integridade.",
          "**Reversão:** `--rollback` copia o estado dos arquivos e permite restaurá-los."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o nono",
        content: [
          "**A ordem segue a documentação de instalação e o guia rápido.**"
        ],
        numberedItems: [
          "Instale: `brew install nono` no macOS ou Linux, ou um pacote .deb, .rpm, AUR ou Nix ([doc de instalação](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). No Windows, dentro do WSL2.",
          "Procure um perfil para seu agente: `nono search pi` e depois `nono pull nolabs-ai/pi`.",
          "Execute: `nono run --profile nolabs-ai/pi -- pi`; o nono mostra os acessos a arquivos, rede e credenciais antes de aplicá-los.",
          "Sem perfil, libere uma pasta: `nono run --allow . -- <comando>` ([guia rápido](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "Adicione uma regra de rede: `--block-net` ou `--allow-domain api.openai.com`.",
          "Para chaves de API, use `--credential openai` e o agente não verá a chave real ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais e GPU",
        content: [
          "**O nono não traz modelo de linguagem; ele envolve o programa que executa um.**"
        ],
        items: [
          "A referência de opções mostra `nono run --allow-gpu -- llama-cli -m ./model.gguf`.",
          "Acesso à GPU: Metal no Apple Silicon, NVIDIA e AMD no Linux e DirectX no WSL2; Macs com Intel não são compatíveis.",
          "Um servidor de modelo local é acessado por uma porta localhost liberada com `--open-port`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Checar um caminho.** `nono why --path ~/.ssh/id_rsa --op read` mostra se está negado e por quê.",
          "**Compilar sem rede.** `nono run --allow . --block-net -- cargo build`.",
          "**Sessão recuperável.** Adicione `--rollback` para salvar os arquivos antes das mudanças do agente.",
          "**Regras próprias.** `nono profile init pi-local --extends nolabs-ai/pi` cria um perfil editável."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Supor que a rede está bloqueada.** Ela fica liberada até você criar uma regra.",
          "**Confiar em regras de domínio no WSL2.** Segundo a [doc de rede](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), o filtro de domínios ali é bloqueado por padrão.",
          "**Esperar todos os arquivos na reversão.** As cópias ignoram padrões do `.gitignore` e pastas como `node_modules` ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**Achar que `--block-net` corta sockets locais.** Ele não bloqueia sockets Unix; no Linux é preciso um ajuste no perfil."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e licença",
        content: [
          "**O sandbox roda na sua máquina e suas regras limitam o que o processo pode enviar.**",
          "As chamadas de modelo do agente vão para onde ele está configurado, a menos que as regras de rede as barrem.",
          "A verificação de atualização não envia identificadores de hardware nem dados de conta, segundo o código-fonte. O nono tem licença Apache 2.0.",
          "Segundo o README, o projeto caminha para a 1.0 e a API ainda pode mudar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Ferramentas comparáveis e alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[NanoClaw](/pt/power-local-llm/nanoclaw-review)",
            "Licença": "MIT",
            "Principal diferença": "Agente pessoal que executa cada sessão no próprio contêiner; é um agente completo, não um invólucro para o seu"
          },
          {
            Ferramenta: "[Moltis](/pt/power-local-llm/moltis-review)",
            "Licença": "MIT",
            "Principal diferença": "Servidor de agente com comandos isolados via Docker, Podman, Apple Container ou WASM"
          },
          {
            Ferramenta: "[Frona](/pt/power-local-llm/frona-review)",
            "Licença": "BSL-1.1",
            "Principal diferença": "Plataforma de assistentes auto-hospedada com agentes isolados; código disponível, não é open source"
          }
        ],
        note: "São agentes que isolam o próprio trabalho; o nono envolve o agente que você já usa."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O nono funciona no Windows?",
            a: "Só via WSL2. Segundo a página de WSL2, algumas funções de rede ficam indisponíveis ou bloqueadas ali."
          },
          {
            q: "O agente pode mudar as próprias regras?",
            a: "Segundo a documentação, um processo isolado não consegue ampliar sua política no kernel; só uma parte confiável de fora pode conceder mais."
          },
          {
            q: "Substitui uma máquina virtual?",
            a: "Não. Ele limita o que um processo faz no kernel compartilhado e pode ser combinado com contêiner ou microVM."
          },
          {
            q: "O agente vê minhas chaves de API?",
            a: "Com injeção de credenciais, o proxy fora do sandbox adiciona a chave real; o agente não a possui ([doc](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O nono serve a quem já roda um agente de código localmente e quer limites de arquivos, rede e credenciais sem montar uma máquina virtual. Defina uma regra de rede em cada execução que precisar e acrescente uma VM se quiser uma fronteira de hardware."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — recursos, plataformas e instalação, lidos em 25 de dezembro de 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — comportamento de rede, portas localhost e GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — verificação de versão e auditoria",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — limites do isolamento e do WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — versão e data",
          "[Guia rápido](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Injeção de credenciais](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Reversão](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — configuração, chaves e cópias, lidos em 1 de janeiro de 2027",
          "[Guia rápido](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [Injeção de credenciais](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [Reversão](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — configuração, chaves e cópias, lidos em 1 de janeiro de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do NanoClaw](/pt/power-local-llm/nanoclaw-review) — Agente pessoal que executa cada sessão no próprio contêiner; é um agente completo, não um invólucro para o seu",
          "[Análise do Moltis](/pt/power-local-llm/moltis-review) — Servidor de agente com comandos isolados via Docker, Podman, Apple Container ou WASM",
          "[Análise do Frona](/pt/power-local-llm/frona-review) — Plataforma de assistentes auto-hospedada com agentes isolados; código disponível, não é open source",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nonoレビュー：APIキーをサンドボックス外に保つ",
    seoTitle: "nonoレビュー：APIキーをサンドボックス外に保つ",
    intro: "nonoはLinuxではLandlock、macOSではSeatbeltを使い、AIエージェントなどのコマンドをOSのサンドボックス内で実行します。このレビューでは導入、設定、通信ルール、ローカル推論、よくある間違い、制限、3つの代替を扱います。",
    metaDescription: "nonoはmacOS・Linux・WSL2でコーディングエージェントを隔離するApache 2.0のサンドボックス。APIキーを外に保つ仕組み、導入手順、通信ルール、制限を解説します。",
    twitterDescription: "nonoレビュー：APIキーをサンドボックス外に保てるApache 2.0のエージェント用サンドボックス。導入手順、通信ルール、制限を解説。",
    audience: "コーディングエージェントに自分のパソコンでコマンドを実行させ、届くファイルやサーバーを限定したい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nono レビュー",
    targetKeywords: [
      "nono レビュー",
      "nono サンドボックス",
      "AIエージェント サンドボックス",
      "コーディングエージェント 隔離"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nonoはApache 2.0のコマンドライン型サンドボックスで、プロキシにより本物のAPIキーをAIエージェントのサンドボックス外に置き、送信時に付加できます。** エージェントが使えるファイルと接続先も制限します。通信ルールは自分で追加してください。既定ではどこへでも接続できます。",
    quickAnswerTop: {
      ja: {
        question: "nonoは初期設定でエージェントの通信を遮断しますか。",
        answer: "いいえ。ネットワークの説明書によると、サンドボックス内のプロセスは既定で通信が無制限です。`--block-net`、`--allow-domain`、または通信ルールを持つプロファイルで制限します。",
        bullets: [
          "`--credential` は本物のAPIキーをサンドボックス外に置きます。",
          "`--block-net` は外向き接続を遮断し、`--allow-domain` は指定ホストだけを許可します。",
          "WSL2ではポート単位の制御と認証情報プロキシに制限があります。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "nonoを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "nonoとは",
        anchor: "what-is-nono"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "nonoの機能",
        anchor: "key-features"
      },
      {
        label: "nonoの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデルとGPU",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとライセンス",
        anchor: "privacy"
      },
      {
        label: "競合ツールと代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nonoはコマンドをカーネルが強制するサンドボックスに入れ、ファイル、通信、認証情報、コマンドを制御し、各セッションを記録します。"
          },
          {
            type: "plain-terms",
            text: "AIエージェントを囲う柵です。触れてよいフォルダーとサイトをあなたが決め、OSがそのルールを守らせます。"
          }
        ],
        items: [
          "最新版はv0.84.0（2026年12月16日）。",
          "macOS、カーネル5.13以降のLinux、WSL2経由のWindowsで動きます。ネイティブWindowsは非対応です。",
          "認証情報プロキシで本物のAPIキーをエージェントのサンドボックス外に置けます。",
          "`--allow-gpu` はApple SiliconのMacとLinuxでローカル推論向けにGPUを開放します。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumによる実機テストは行っていません。2027年1月1日に読んだリポジトリと同梱ドキュメントに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "nonoを導入する前に",
        content: "**エージェントを任せる前に、サンドボックスが開けたままにする点を知ってください。**",
        items: [
          "通信：既定で開いています。`--block-net` か許可ドメインの一覧を使います。",
          "ローカルポート：[ネットワーク説明書](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)によると、Linuxでは単純な `--open-port` の許可はどの宛先でもそのポートを通します。宛先が重要ならドメインプロキシを使ってください。",
          "更新確認：1日1回、ランダムなインストールID、バージョン、OS、CPU種別をupdate.nono.shへ送ります。`NONO_NO_UPDATE_CHECK=1` で停止できます。",
          "境界：[セキュリティモデル](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx)によるとnonoはVMではなく、別のカーネルやハードウェア境界はありません。"
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "nonoとは",
        content: [
          "**nonoは、Claude Code、Codex、OpenCode、自作プログラムなど、いま使っているエージェントの外側にかぶせるサンドボックスです。** 規則はエージェントが触れないプロファイルに書き、同じバイナリがノートPC、CI、コンテナで動きます。",
          "READMEには、ツールごとの隔離、APIキーを外に置くプロキシ、スキルや指示ファイルの署名検証、セッション監査、変更の巻き戻しも挙げられています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**単体のバイナリを入れ、`nono run` 経由でエージェントを起動します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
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
        ]
      },
      features: {
        id: "key-features",
        title: "nonoの機能",
        content: [
          "**プロジェクトが説明している機能です。**"
        ],
        items: [
          "**ファイルルール：** 許可したパスにしか届きません。`~/.ssh` や `~/.aws` は既定で拒否されます。",
          "**通信ルール：** すべて遮断するか、ドメイン、パス、メソッドを指定して許可します。",
          "**認証情報の注入：** プロキシが本物のAPIキーを付加し、キーはサンドボックス外に残ります。",
          "**監査：** `nono run` のセッションは既定で改ざん検知付きで記録されます。",
          "**ロールバック：** `--rollback` でファイルの状態を保存し、復元できます。"
        ]
      },
      setup: {
        id: "setup",
        title: "nonoの導入手順",
        content: [
          "**順番はインストール説明とクイックスタートに従っています。**"
        ],
        numberedItems: [
          "インストール：macOSかLinuxでは `brew install nono`、または.deb、.rpm、AUR、Nixのパッケージ（[インストール説明](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)）。WindowsではWSL2内で行います。",
          "エージェント用プロファイルを探します：`nono search pi` の後 `nono pull nolabs-ai/pi`。",
          "実行：`nono run --profile nolabs-ai/pi -- pi`。適用前にファイル、通信、認証情報の権限が表示されます。",
          "プロファイルなしならフォルダーを許可：`nono run --allow . -- <コマンド>`（[クイックスタート](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)）。",
          "通信ルールを追加：`--block-net` か `--allow-domain api.openai.com`。",
          "APIキーには `--credential openai` を使うと、エージェントは本物のキーを見ません（[説明](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)）。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルとGPU",
        content: [
          "**nonoに言語モデルは含まれず、モデルを実行するプログラムを囲います。**"
        ],
        items: [
          "フラグの説明には `nono run --allow-gpu -- llama-cli -m ./model.gguf` の例があります。",
          "GPU：Apple SiliconのMetal、LinuxのNVIDIAとAMD、WSL2のDirectXパススルー。Intel Macは非対応です。",
          "ローカルのモデルサーバーには `--open-port` で許可したlocalhostポートから接続します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**パスを事前確認。** `nono why --path ~/.ssh/id_rsa --op read` で拒否されるかと理由が分かります。",
          "**オフラインでビルド。** `nono run --allow . --block-net -- cargo build`。",
          "**復元できるセッション。** `--rollback` を付けて変更前の状態を保存します。",
          "**独自ルール。** `nono profile init pi-local --extends nolabs-ai/pi` で編集できるプロファイルを作ります。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**通信が遮断されていると思い込む。** ルールを足すまで許可されています。",
          "**WSL2でドメインルールに頼る。** [ネットワーク説明書](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)によると、WSL2ではドメイン制御が既定でブロックされます。",
          "**ロールバックで全ファイルが戻ると考える。** `.gitignore` の対象や `node_modules` などは保存されません（[説明](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)）。",
          "**`--block-net` でローカルソケットも止まると考える。** Unixドメインソケットは遮断されず、Linuxではプロファイル設定が必要です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとライセンス",
        content: [
          "**サンドボックスは手元のPCで動き、ルールでプロセスが送れる内容を制限します。**",
          "エージェントのモデル呼び出しは、通信ルールで止めない限り、設定先に送られます。",
          "ソースコードによると、更新確認はハードウェア識別子やアカウント情報を送りません。nonoはApache 2.0です。",
          "READMEによると1.0に向けた開発中で、APIは変わる可能性があります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合ツールと代替候補",
        itemHeadings: true,
        columns: [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "これらは自分の作業を隔離するエージェントです。nonoは今使っているエージェントを囲います。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "nonoはWindowsで動きますか？",
            a: "WSL2経由のみです。WSL2の説明によると、一部の通信機能は使えないかブロックされます。"
          },
          {
            q: "エージェントは自分のルールを変えられますか？",
            a: "説明書によると、サンドボックス内のプロセスはカーネルのポリシーを広げられず、追加の権限は外の信頼された側だけが与えられます。"
          },
          {
            q: "仮想マシンの代わりになりますか？",
            a: "いいえ。共有カーネル上でプロセスの権限を制限するもので、コンテナやmicroVMと併用できます。"
          },
          {
            q: "エージェントはAPIキーを見ますか？",
            a: "認証情報の注入を使うと、サンドボックス外のプロキシが本物のキーを付加し、エージェントは持ちません（[説明](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "nonoは、すでにコーディングエージェントを手元で動かしていて、仮想マシンなしでファイル・通信・認証情報を制限したい人向けです。必要な実行ごとに通信ルールを設定し、ハードウェア境界が必要ならVMを足してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — 機能、対応OS、導入手順。2026年12月25日確認",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — 通信の初期動作、localhostのポート、GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — 更新確認の送信内容と監査",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — サンドボックスとWSL2の限界",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — 版と日付",
          "[クイックスタート](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)、[認証情報の注入](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)、[ロールバック](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — 設定、キー、スナップショット。2027年1月1日閲覧",
          "[クイックスタート](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)、[認証情報の注入](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)、[ロールバック](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — 設定、キー、スナップショット。2027年1月1日閲覧"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[NanoClaw レビュー](/ja/power-local-llm/nanoclaw-review) — セッションごとに専用コンテナで動く個人向けエージェント。既存エージェントの包み込みではなく本体",
          "[Moltis レビュー](/ja/power-local-llm/moltis-review) — Docker、Podman、Apple Container、WASMで命令を隔離するエージェントサーバー",
          "[Frona レビュー](/ja/power-local-llm/frona-review) — エージェントをサンドボックスで動かす自前運用の基盤。ソース公開型でオープンソースではない",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono 评测：让 API 密钥留在智能体沙箱之外",
    seoTitle: "nono 评测：让 API 密钥留在智能体沙箱之外",
    intro: "nono 用 Linux 的 Landlock 和 macOS 的 Seatbelt，把 AI 智能体等命令放进操作系统沙箱中运行。本评测涵盖安装、配置、网络规则、本地推理、常见错误、限制和三个替代方案。",
    metaDescription: "nono 是用于 macOS、Linux 和 WSL2 的 Apache 2.0 编程智能体沙箱，可让 API 密钥留在沙箱外。本文介绍安装步骤、网络规则、本地推理与限制。",
    twitterDescription: "nono 评测：可让 API 密钥留在沙箱外的 Apache 2.0 智能体沙箱，附安装、网络规则与限制说明。",
    audience: "让编程智能体在自己电脑上执行命令,并希望限制其可访问文件和服务器的人。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nono 评测",
    targetKeywords: [
      "nono 评测",
      "nono 沙箱",
      "AI 智能体沙箱",
      "本地隔离编程智能体"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono 是 Apache 2.0 许可的命令行沙箱，其代理可让真实 API 密钥留在 AI 智能体的沙箱之外，并在请求发出时注入。** 它还限制智能体可用的文件和主机。请自行添加网络规则：默认情况下沙箱内进程可以连接任何地方。",
    quickAnswerTop: {
      zh: {
        question: "nono 默认会阻止智能体访问网络吗?",
        answer: "不会。网络文档称，沙箱内进程默认拥有不受限的网络访问。用 `--block-net`、`--allow-domain` 或带网络规则的配置文件来限制。",
        bullets: [
          "`--credential` 让真实 API 密钥留在沙箱外。",
          "`--block-net` 切断出站连接；`--allow-domain` 仅放行指定主机。",
          "在 WSL2 上，按端口过滤和凭据代理受限。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 nono 之前",
        anchor: "before-you-install"
      },
      {
        label: "nono 是什么?",
        anchor: "what-is-nono"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "nono 的功能",
        anchor: "key-features"
      },
      {
        label: "安装 nono",
        anchor: "setup"
      },
      {
        label: "本地模型与 GPU",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与许可证",
        anchor: "privacy"
      },
      {
        label: "同类工具与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nono 把命令放进由内核强制执行的沙箱，控制文件、网络、凭据和命令，并记录每次会话。"
          },
          {
            type: "plain-terms",
            text: "相当于给 AI 智能体围一圈栅栏：你决定它能碰哪些文件夹和网站，由操作系统强制执行。"
          }
        ],
        items: [
          "最新版本 v0.84.0，日期为 2026 年 12 月 16 日。",
          "支持 macOS、内核 5.13 及以上的 Linux，以及通过 WSL2 的 Windows；不支持原生 Windows。",
          "凭据代理可让真实 API 密钥不进入智能体的沙箱。",
          "`--allow-gpu` 在 Apple Silicon Mac 和 Linux 上开放 GPU 供本地推理。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未进行实机测试。内容依据 2027 年 1 月 1 日阅读的代码仓库及其中的文档。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 nono 之前",
        content: "**在把智能体交给它之前，先了解沙箱放开了什么。**",
        items: [
          "网络：默认开放。请使用 `--block-net` 或域名白名单。",
          "本地端口：据[网络文档](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)，在 Linux 上单纯的 `--open-port` 授权对任意目的地放行该端口；目的地重要时请用域名代理。",
          "更新检查：nono 每天向 update.nono.sh 发送一次随机安装 ID、版本、操作系统和处理器类型。设置 `NONO_NO_UPDATE_CHECK=1` 可停止。",
          "边界：[安全模型](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx)称 nono 不是虚拟机：没有独立内核或硬件边界。"
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "nono 是什么?",
        content: [
          "**nono 是套在你已有智能体外面的沙箱,例如 Claude Code、Codex、OpenCode 或自己写的程序。** 规则写在智能体无法触及的配置文件中,同一个二进制文件可在笔记本、CI 或容器中运行。",
          "README 还列出了按工具划分的独立沙箱、让 API 密钥留在沙箱外的代理、对技能和指令文件的签名校验、会话审计以及文件改动回滚。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装单个二进制文件,然后用 `nono run` 启动智能体。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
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
        ]
      },
      features: {
        id: "key-features",
        title: "nono 的功能",
        content: [
          "**以下功能来自项目说明。**"
        ],
        items: [
          "**文件规则：** 进程只能访问你授权的路径；`~/.ssh`、`~/.aws` 等默认禁止。",
          "**网络规则：** 全部拦截，或放行指定域名、路径和方法。",
          "**凭据注入：** 代理注入真实 API 密钥，密钥留在沙箱外。",
          "**审计：** 每个 `nono run` 会话默认记录，并有完整性保护。",
          "**回滚：** `--rollback` 为跟踪的文件做快照，可恢复。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装 nono",
        content: [
          "**步骤顺序依据安装文档和快速入门。**"
        ],
        numberedItems: [
          "安装：macOS 或 Linux 用 `brew install nono`，或使用 .deb、.rpm、AUR、Nix 包（[安装文档](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)）。Windows 在 WSL2 内安装。",
          "为你的智能体找配置：`nono search pi`，然后 `nono pull nolabs-ai/pi`。",
          "运行：`nono run --profile nolabs-ai/pi -- pi`；应用前 nono 会显示文件、网络和凭据权限。",
          "没有配置时授权一个文件夹：`nono run --allow . -- <命令>`（[快速入门](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)）。",
          "添加网络规则：`--block-net` 或 `--allow-domain api.openai.com`。",
          "API 密钥用 `--credential openai`，智能体看不到真实密钥（[文档](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)）。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型与 GPU",
        content: [
          "**nono 不含语言模型；它包裹运行模型的程序。**"
        ],
        items: [
          "参数说明给出示例 `nono run --allow-gpu -- llama-cli -m ./model.gguf`。",
          "GPU 支持：Apple Silicon 的 Metal、Linux 上的 NVIDIA 和 AMD、WSL2 的 DirectX 直通；不支持 Intel Mac。",
          "可通过 `--open-port` 放行的 localhost 端口访问本地模型服务器。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**先查路径。** `nono why --path ~/.ssh/id_rsa --op read` 显示是否拒绝及原因。",
          "**离线构建。** `nono run --allow . --block-net -- cargo build`。",
          "**可恢复会话。** 加上 `--rollback`，在智能体改动前保存快照。",
          "**自定义规则。** `nono profile init pi-local --extends nolabs-ai/pi` 生成可编辑配置。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为网络已被拦截。** 添加规则之前一直是放行的。",
          "**在 WSL2 上依赖域名规则。** [网络文档](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)称该处默认禁用域名过滤。",
          "**指望回滚包含所有文件。** 快照跳过 `.gitignore` 匹配项和 `node_modules` 等目录（[文档](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)）。",
          "**以为 `--block-net` 也拦本地套接字。** 它不拦 Unix 域套接字；Linux 上需要额外的配置项。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与许可证",
        content: [
          "**沙箱在你的机器上运行，由你的规则限制进程能发送的内容。**",
          "智能体自身的模型调用会发往其配置的地址，除非网络规则拦截。",
          "据源码，更新检查不发送硬件标识或账户数据。nono 采用 Apache 2.0 许可。",
          "README 称项目正走向 1.0，API 仍可能变化。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类工具与替代方案",
        itemHeadings: true,
        columns: [
          "工具",
          "许可证",
          "主要区别"
        ],
        rows: [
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
        note: "这些是隔离自身工作的智能体；nono 则包裹你已在使用的智能体。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "nono 支持 Windows 吗？",
            a: "仅通过 WSL2。据 WSL2 页面，部分网络功能在那里不可用或被拦截。"
          },
          {
            q: "智能体能改自己的规则吗？",
            a: "文档称沙箱内进程无法扩大自身的内核策略，只有外部受信任部分可授予更多。"
          },
          {
            q: "能代替虚拟机吗？",
            a: "不能。它限制进程在共享内核上的权限，可与容器或 microVM 组合使用。"
          },
          {
            q: "智能体能看到我的 API 密钥吗？",
            a: "使用凭据注入时，沙箱外的代理加入真实密钥，智能体并不持有（[文档](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "nono 适合已在本地运行编程智能体、又不想搭建虚拟机就限制文件、网络和凭据的用户。需要时为每次运行设置网络规则；若需要硬件边界，请加一层虚拟机。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — 功能、平台和安装方法,读取于 2026年12月25日",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — 默认网络行为、localhost 端口和 GPU 访问",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — 更新检查发送的内容和审计",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — 沙箱与 WSL2 的限制",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — 版本与日期",
          "[快速入门](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)、[凭据注入](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)、[回滚](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — 配置、密钥与快照，2027 年 1 月 1 日阅读",
          "[快速入门](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)、[凭据注入](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)、[回滚](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — 配置、密钥与快照，2027 年 1 月 1 日阅读"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[NanoClaw 介绍](/zh/power-local-llm/nanoclaw-review) — 每个会话运行在独立容器中的个人智能体;它本身是智能体,而非给你的智能体套壳",
          "[Moltis 介绍](/zh/power-local-llm/moltis-review) — 通过 Docker、Podman、Apple Container 或 WASM 隔离命令的智能体服务器",
          "[Frona 介绍](/zh/power-local-llm/frona-review) — 自托管助理平台,智能体在沙箱中运行;源码可见但并非开源",
          "[本地 LLM 软件目录](/zh/directory) — 完整的本地 AI 工具清单。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة nono: مفاتيح API تبقى خارج صندوق الوكيل",
    seoTitle: "مراجعة nono: مفاتيح API تبقى خارج صندوق الوكيل",
    intro: "يشغّل nono وكلاء الذكاء الاصطناعي وأوامر أخرى داخل صندوق عزل في نظام التشغيل، باستخدام Landlock على Linux وSeatbelt على macOS. تتناول هذه المراجعة التثبيت والإعداد وقواعد الشبكة والاستدلال المحلي والأخطاء الشائعة والحدود وثلاثة بدائل.",
    metaDescription: "nono صندوق عزل برخصة Apache 2.0 لوكلاء البرمجة على macOS وLinux وWSL2 يُبقي مفاتيح API خارجه. الإعداد وقواعد الشبكة والنماذج المحلية والحدود.",
    twitterDescription: "مراجعة nono: صندوق عزل برخصة Apache 2.0 لوكلاء البرمجة يُبقي مفاتيح API خارجه. الإعداد وقواعد الشبكة والحدود.",
    audience: "من يسمحون لوكيل برمجة بتنفيذ الأوامر على حواسيبهم ويريدون تحديد الملفات والخوادم التي يصل إليها.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة nono",
    targetKeywords: [
      "مراجعة nono",
      "nono sandbox",
      "عزل وكلاء الذكاء الاصطناعي",
      "عزل وكيل البرمجة محلياً"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono صندوق عزل لسطر الأوامر برخصة Apache 2.0، يمكن لوكيله الوسيط إبقاء مفاتيح API الحقيقية خارج صندوق وكيل الذكاء الاصطناعي وإضافتها عند الإرسال.** كما يقيّد الملفات والمضيفين المتاحين للوكيل. أضف قاعدة شبكة بنفسك: فالعملية المعزولة تتصل افتراضيًا بأي مكان.",
    quickAnswerTop: {
      ar: {
        question: "هل يحجب nono شبكة الوكيل افتراضياً؟",
        answer: "لا. يذكر توثيق الشبكة أن العملية المعزولة لها وصول غير مقيّد افتراضيًا. ويقيّده `--block-net` أو `--allow-domain` أو ملف تعريف فيه قواعد شبكة.",
        bullets: [
          "يُبقي `--credential` مفتاح API الحقيقي خارج الصندوق.",
          "يقطع `--block-net` الاتصالات الصادرة؛ ويسمح `--allow-domain` بالمضيفين المحددين فقط.",
          "على WSL2 تكون التصفية حسب المنفذ ووسيط الاعتمادات محدودة."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت nono",
        anchor: "before-you-install"
      },
      {
        label: "ما هو nono؟",
        anchor: "what-is-nono"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "ما يفعله nono",
        anchor: "key-features"
      },
      {
        label: "إعداد nono",
        anchor: "setup"
      },
      {
        label: "النماذج المحلية والمعالج الرسومي",
        anchor: "local-models"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والترخيص",
        anchor: "privacy"
      },
      {
        label: "أدوات مشابهة وبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يضع nono الأمر داخل صندوق عزل تفرضه النواة يتحكم بالملفات والشبكة والاعتمادات والأوامر ويسجّل كل جلسة."
          },
          {
            type: "plain-terms",
            text: "هو سياج حول وكيل ذكاء اصطناعي: أنت تحدد المجلدات والمواقع التي يلمسها، ونظام التشغيل يفرض القاعدة."
          }
        ],
        items: [
          "أحدث إصدار v0.84.0 بتاريخ 16 ديسمبر 2026.",
          "يعمل على macOS وLinux بنواة 5.13 أو أحدث وWindows عبر WSL2؛ ولا يدعم Windows الأصلي.",
          "يمكن لوسيط الاعتمادات إبقاء مفاتيح API الحقيقية خارج صندوق الوكيل.",
          "يفتح `--allow-gpu` الوصول إلى المعالج الرسومي للاستدلال المحلي على Mac بمعالج Apple Silicon وعلى Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبره PromptQuorum عمليًا. يستند إلى المستودع والتوثيق الموجود فيه كما قُرئا في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت nono",
        content: "**اعرف ما يتركه الصندوق مفتوحًا قبل أن تأتمنه على وكيل.**",
        items: [
          "الشبكة: مفتوحة افتراضيًا. استخدم `--block-net` أو قائمة نطاقات مسموحة.",
          "المنافذ المحلية: على Linux يسمح إذن `--open-port` البسيط بذلك المنفذ نحو أي وجهة وفق [توثيق الشبكة](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)؛ استخدم وسيط النطاقات إذا كانت الوجهة مهمة.",
          "التحقق من التحديثات: يرسل nono مرة يوميًا إلى update.nono.sh معرّف تثبيت عشوائيًا والإصدار ونظام التشغيل ونوع المعالج. ويوقفه `NONO_NO_UPDATE_CHECK=1`.",
          "الحدود: وفق [نموذج الأمان](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) ليس nono آلة افتراضية: لا نواة منفصلة ولا حد عتادي."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "ما هو nono؟",
        content: [
          "**nono صندوق عزل تضعه حول وكيل تستخدمه أصلاً، مثل Claude Code وCodex وOpenCode أو برنامجك الخاص.** تُكتب القواعد في ملفات تعريف خارج متناول الوكيل، ويعمل الملف التنفيذي نفسه على الحاسوب المحمول أو في CI أو داخل حاوية.",
          "يذكر README أيضاً عزلاً مستقلاً لكل أداة، ووكيلاً يبقي مفاتيح API خارج الصندوق، والتحقق من توقيع المهارات وملفات التعليمات، وتدقيق الجلسات، والتراجع عن تغييرات الملفات."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**ثبّت الملف التنفيذي الواحد ثم شغّل وكيلك عبر `nono run`.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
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
        ]
      },
      features: {
        id: "key-features",
        title: "ما يفعله nono",
        content: [
          "**يصف المشروع هذه الوظائف.**"
        ],
        items: [
          "**قواعد الملفات:** لا تصل العملية إلا إلى المسارات الممنوحة؛ و`~/.ssh` و`~/.aws` محظوران افتراضيًا.",
          "**قواعد الشبكة:** حظر الكل أو السماح بنطاقات ومسارات وطرق محددة.",
          "**حقن الاعتمادات:** يضيف الوسيط مفتاح API الحقيقي فيبقى خارج الصندوق.",
          "**التدقيق:** تُسجَّل كل جلسة `nono run` افتراضيًا مع حماية للسلامة.",
          "**التراجع:** يلتقط `--rollback` حالة الملفات ويتيح استعادتها."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد nono",
        content: [
          "**الترتيب يتبع توثيق التثبيت والبدء السريع.**"
        ],
        numberedItems: [
          "ثبّت: `brew install nono` على macOS أو Linux، أو حزمة ‎.deb أو ‎.rpm أو AUR أو Nix ([توثيق التثبيت](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). وعلى Windows داخل WSL2.",
          "ابحث عن ملف تعريف لوكيلك: `nono search pi` ثم `nono pull nolabs-ai/pi`.",
          "شغّل: `nono run --profile nolabs-ai/pi -- pi`؛ يعرض nono صلاحيات الملفات والشبكة والاعتمادات قبل تطبيقها.",
          "دون ملف تعريف امنح مجلدًا: `nono run --allow . -- <الأمر>` ([البدء السريع](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "أضف قاعدة شبكة: `--block-net` أو `--allow-domain api.openai.com`.",
          "لمفاتيح API استخدم `--credential openai` فلا يرى الوكيل المفتاح الحقيقي ([التوثيق](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية والمعالج الرسومي",
        content: [
          "**لا يحتوي nono على نموذج لغوي؛ بل يغلّف البرنامج الذي يشغّله.**"
        ],
        items: [
          "يعرض مرجع الخيارات المثال `nono run --allow-gpu -- llama-cli -m ./model.gguf`.",
          "الوصول للمعالج الرسومي: Metal على Apple Silicon وNVIDIA وAMD على Linux وتمرير DirectX على WSL2؛ وأجهزة Mac بمعالج Intel غير مدعومة.",
          "يمكن الوصول إلى خادم نموذج محلي عبر منفذ localhost مسموح بـ `--open-port`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**فحص مسار.** يوضح `nono why --path ~/.ssh/id_rsa --op read` هل هو مرفوض ولماذا.",
          "**بناء دون شبكة.** `nono run --allow . --block-net -- cargo build`.",
          "**جلسة قابلة للاستعادة.** أضف `--rollback` لحفظ الملفات قبل تغيير الوكيل لها.",
          "**قواعد خاصة.** ينشئ `nono profile init pi-local --extends nolabs-ai/pi` ملف تعريف قابلًا للتعديل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**افتراض أن الشبكة محظورة.** هي مسموحة حتى تضيف قاعدة.",
          "**الاعتماد على قواعد النطاق على WSL2.** وفق [توثيق الشبكة](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx) تصفية النطاقات محظورة هناك افتراضيًا.",
          "**توقع كل الملفات في التراجع.** تتخطى اللقطات أنماط `.gitignore` ومجلدات مثل `node_modules` ([التوثيق](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**ظن أن `--block-net` يوقف المقابس المحلية.** لا يحظر مقابس Unix؛ وعلى Linux يلزم إعداد في ملف التعريف."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والترخيص",
        content: [
          "**يعمل الصندوق على جهازك وتقيّد قواعدك ما يمكن للعملية إرساله.**",
          "تذهب استدعاءات النموذج من الوكيل إلى حيث ضُبط، ما لم توقفها قواعد الشبكة.",
          "وفق الشيفرة المصدرية لا يرسل التحقق من التحديثات معرّفات عتاد ولا بيانات حساب. وnono برخصة Apache 2.0.",
          "يذكر README أن المشروع يتجه إلى 1.0 وأن واجهات البرمجة قد تتغير."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "أدوات مشابهة وبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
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
        note: "هذه وكلاء تعزل عملها بنفسها؛ أما nono فيغلّف الوكيل الذي تستخدمه أصلًا."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل nono على Windows؟",
            a: "عبر WSL2 فقط. ووفق صفحة WSL2 بعض وظائف الشبكة غير متاحة أو محظورة هناك."
          },
          {
            q: "هل يمكن للوكيل تغيير قواعده؟",
            a: "وفق التوثيق لا تستطيع العملية المعزولة توسيع سياسة النواة الخاصة بها؛ ولا يمنح المزيد إلا جزء موثوق خارجها."
          },
          {
            q: "هل يغني عن آلة افتراضية؟",
            a: "لا. إنه يقيّد ما تفعله العملية على النواة المشتركة ويمكن دمجه مع حاوية أو microVM."
          },
          {
            q: "هل يرى الوكيل مفاتيح API؟",
            a: "مع حقن الاعتمادات يضيف الوسيط خارج الصندوق المفتاح الحقيقي ولا يحمله الوكيل ([التوثيق](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب nono من يشغّل وكيل برمجة محليًا ويريد حدودًا للملفات والشبكة والاعتمادات دون إعداد آلة افتراضية. ضع قاعدة شبكة في كل تشغيل يحتاجها، وأضف آلة افتراضية إن احتجت حدًا عتاديًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — الوظائف والمنصات والتثبيت، قُرئت في 25 ديسمبر 2026",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — سلوك الشبكة الافتراضي ومنافذ localhost والوصول إلى GPU",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — ما يرسله فحص التحديثات وما يُسجل",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — حدود الصندوق وحدود WSL2",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — الإصدار والتاريخ",
          "[البدء السريع](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)، [حقن الاعتمادات](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)، [التراجع](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — الإعداد والمفاتيح واللقطات، قُرئت في 1 يناير 2027",
          "[البدء السريع](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)، [حقن الاعتمادات](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx)، [التراجع](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — الإعداد والمفاتيح واللقطات، قُرئت في 1 يناير 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة NanoClaw](/ar/power-local-llm/nanoclaw-review) — وكيل شخصي يشغّل كل جلسة في حاوية خاصة؛ وهو وكيل كامل لا غلاف لوكيلك",
          "[مراجعة Moltis](/ar/power-local-llm/moltis-review) — خادم وكيل ينفّذ الأوامر معزولةً عبر Docker أو Podman أو Apple Container أو WASM",
          "[مراجعة Frona](/ar/power-local-llm/frona-review) — منصة مساعدين ذاتية الاستضافة يعمل وكلاؤها في بيئات معزولة؛ الشيفرة متاحة لكنها ليست مفتوحة المصدر",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "nono 리뷰: API 키는 에이전트 샌드박스 밖에",
    seoTitle: "nono 리뷰: API 키는 에이전트 샌드박스 밖에",
    intro: "nono는 Linux의 Landlock, macOS의 Seatbelt를 이용해 AI 에이전트 등의 명령을 운영체제 샌드박스 안에서 실행합니다. 이 리뷰는 설치, 설정, 네트워크 규칙, 로컬 추론, 흔한 실수, 한계, 대안 세 가지를 다룹니다.",
    metaDescription: "nono는 macOS, Linux, WSL2에서 코딩 에이전트를 격리하는 Apache 2.0 샌드박스로, API 키를 밖에 둡니다. 설치, 네트워크 규칙, 로컬 추론, 한계를 정리했습니다.",
    twitterDescription: "nono 리뷰: API 키를 샌드박스 밖에 두는 Apache 2.0 에이전트 샌드박스. 설치, 네트워크 규칙, 한계를 설명합니다.",
    audience: "코딩 에이전트가 자기 컴퓨터에서 명령을 실행하게 하면서 접근 가능한 파일과 서버를 제한하고 싶은 사람.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nono 리뷰",
    targetKeywords: [
      "nono 리뷰",
      "nono 샌드박스",
      "AI 에이전트 샌드박스",
      "코딩 에이전트 격리"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**nono는 Apache 2.0 라이선스의 명령줄 샌드박스로, 프록시가 실제 API 키를 AI 에이전트의 샌드박스 밖에 두고 전송할 때 붙일 수 있습니다.** 에이전트가 쓸 파일과 호스트도 제한합니다. 네트워크 규칙은 직접 추가하십시오. 기본값에서는 어디로든 연결할 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "nono는 기본으로 에이전트의 네트워크를 차단합니까?",
        answer: "아니요. 네트워크 문서에 따르면 샌드박스 안의 프로세스는 기본적으로 네트워크 접근이 제한되지 않습니다. `--block-net`, `--allow-domain` 또는 네트워크 규칙이 있는 프로필로 제한합니다.",
        bullets: [
          "`--credential`은 실제 API 키를 샌드박스 밖에 둡니다.",
          "`--block-net`은 나가는 연결을 끊고, `--allow-domain`은 지정한 호스트만 허용합니다.",
          "WSL2에서는 포트별 필터와 자격 증명 프록시가 제한됩니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "nono 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "nono란?",
        anchor: "what-is-nono"
      },
      {
        label: "설치 및 이용",
        anchor: "get-it"
      },
      {
        label: "nono의 기능",
        anchor: "key-features"
      },
      {
        label: "nono 설치 방법",
        anchor: "setup"
      },
      {
        label: "로컬 모델과 GPU",
        anchor: "local-models"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 라이선스",
        anchor: "privacy"
      },
      {
        label: "비슷한 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "nono는 명령을 커널이 강제하는 샌드박스에 넣어 파일, 네트워크, 자격 증명, 명령을 통제하고 모든 세션을 기록합니다."
          },
          {
            type: "plain-terms",
            text: "AI 에이전트 둘레의 울타리입니다. 어떤 폴더와 웹사이트를 만질지 사용자가 정하고 운영체제가 지킵니다."
          }
        ],
        items: [
          "최신 버전은 2026년 12월 16일자 v0.84.0입니다.",
          "macOS, 커널 5.13 이상의 Linux, WSL2를 통한 Windows에서 동작하며 네이티브 Windows는 지원하지 않습니다.",
          "자격 증명 프록시로 실제 API 키를 에이전트 샌드박스 밖에 둘 수 있습니다.",
          "`--allow-gpu`는 Apple Silicon Mac과 Linux에서 로컬 추론용 GPU를 엽니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 직접 테스트하지 않았습니다. 2027년 1월 1일에 읽은 저장소와 그 안의 문서를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "nono 설치 전에 확인할 점",
        content: "**에이전트를 맡기기 전에 샌드박스가 열어 두는 것을 알아두십시오.**",
        items: [
          "네트워크: 기본적으로 열려 있습니다. `--block-net` 또는 허용 도메인 목록을 쓰십시오.",
          "로컬 포트: [네트워크 문서](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)에 따르면 Linux에서 단순 `--open-port` 허용은 어떤 목적지로든 그 포트를 허용합니다. 목적지가 중요하면 도메인 프록시를 쓰십시오.",
          "업데이트 확인: nono는 하루 한 번 무작위 설치 ID, 버전, 운영체제, 프로세서 종류를 update.nono.sh로 보냅니다. `NONO_NO_UPDATE_CHECK=1`로 끕니다.",
          "경계: [보안 모델](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx)에 따르면 nono는 VM이 아니며 별도 커널이나 하드웨어 경계가 없습니다."
        ]
      },
      overview: {
        id: "what-is-nono",
        title: "nono란?",
        content: [
          "**nono는 Claude Code, Codex, OpenCode나 직접 만든 프로그램처럼 이미 쓰는 에이전트 바깥에 씌우는 샌드박스입니다.** 규칙은 에이전트가 손댈 수 없는 프로필에 적고, 같은 실행 파일이 노트북, CI, 컨테이너에서 동작합니다.",
          "README에는 도구별 격리, API 키를 샌드박스 밖에 두는 프록시, 스킬과 지시 파일의 서명 검증, 세션 감사, 파일 변경 되돌리기도 나와 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 및 이용",
        content: [
          "**단일 실행 파일을 설치한 뒤 `nono run`으로 에이전트를 시작합니다.**"
        ],
        columns: [
          "항목",
          "이용 방법"
        ],
        rows: [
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
        ]
      },
      features: {
        id: "key-features",
        title: "nono의 기능",
        content: [
          "**프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**파일 규칙:** 허용한 경로에만 접근합니다. `~/.ssh`, `~/.aws` 등은 기본 차단입니다.",
          "**네트워크 규칙:** 전부 차단하거나 지정한 도메인, 경로, 메서드만 허용합니다.",
          "**자격 증명 주입:** 프록시가 실제 API 키를 붙여 키가 샌드박스 밖에 남습니다.",
          "**감사:** 모든 `nono run` 세션이 기본적으로 무결성 보호와 함께 기록됩니다.",
          "**롤백:** `--rollback`은 파일 상태를 저장해 복원할 수 있게 합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "nono 설치 방법",
        content: [
          "**순서는 설치 문서와 빠른 시작을 따릅니다.**"
        ],
        numberedItems: [
          "설치: macOS나 Linux에서 `brew install nono`, 또는 .deb, .rpm, AUR, Nix 패키지([설치 문서](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx)). Windows는 WSL2 안에서 설치합니다.",
          "에이전트용 프로필 찾기: `nono search pi` 후 `nono pull nolabs-ai/pi`.",
          "실행: `nono run --profile nolabs-ai/pi -- pi`. 적용 전에 파일, 네트워크, 자격 증명 권한이 표시됩니다.",
          "프로필 없이 폴더 하나만 허용: `nono run --allow . -- <명령>` ([빠른 시작](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx)).",
          "네트워크 규칙 추가: `--block-net` 또는 `--allow-domain api.openai.com`.",
          "API 키는 `--credential openai`를 쓰면 에이전트가 실제 키를 보지 않습니다([문서](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델과 GPU",
        content: [
          "**nono에는 언어 모델이 없으며, 모델을 실행하는 프로그램을 감쌉니다.**"
        ],
        items: [
          "플래그 문서에는 `nono run --allow-gpu -- llama-cli -m ./model.gguf` 예가 있습니다.",
          "GPU: Apple Silicon의 Metal, Linux의 NVIDIA·AMD, WSL2의 DirectX 패스스루. Intel Mac은 지원하지 않습니다.",
          "`--open-port`로 허용한 localhost 포트로 로컬 모델 서버에 접속합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**경로 미리 확인.** `nono why --path ~/.ssh/id_rsa --op read`로 거부 여부와 이유를 봅니다.",
          "**오프라인 빌드.** `nono run --allow . --block-net -- cargo build`.",
          "**복원 가능한 세션.** `--rollback`을 붙여 변경 전 상태를 저장합니다.",
          "**자체 규칙.** `nono profile init pi-local --extends nolabs-ai/pi`로 편집 가능한 프로필을 만듭니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**네트워크가 막혀 있다고 가정하기.** 규칙을 추가하기 전까지는 허용됩니다.",
          "**WSL2에서 도메인 규칙에 의존하기.** [네트워크 문서](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx)에 따르면 그곳에서는 도메인 필터가 기본 차단됩니다.",
          "**롤백에 모든 파일이 있다고 기대하기.** 스냅샷은 `.gitignore` 패턴과 `node_modules` 같은 폴더를 건너뜁니다([문서](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx)).",
          "**`--block-net`이 로컬 소켓도 막는다고 생각하기.** Unix 도메인 소켓은 막지 않으며 Linux에서는 프로필 설정이 필요합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 라이선스",
        content: [
          "**샌드박스는 내 컴퓨터에서 실행되며 규칙이 프로세스가 보낼 수 있는 것을 제한합니다.**",
          "에이전트의 모델 호출은 네트워크 규칙이 막지 않는 한 설정된 곳으로 전송됩니다.",
          "소스에 따르면 업데이트 확인은 하드웨어 식별자나 계정 데이터를 보내지 않습니다. nono는 Apache 2.0 라이선스입니다.",
          "README에 따르면 1.0을 향해 개발 중이며 API가 바뀔 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "비슷한 도구와 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        rows: [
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
        note: "이들은 자기 작업을 스스로 격리하는 에이전트이고, nono는 이미 쓰는 에이전트를 감쌉니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "nono는 Windows에서 동작합니까?",
            a: "WSL2를 통해서만 동작합니다. WSL2 문서에 따르면 일부 네트워크 기능은 사용할 수 없거나 차단됩니다."
          },
          {
            q: "에이전트가 자기 규칙을 바꿀 수 있습니까?",
            a: "문서에 따르면 샌드박스 안의 프로세스는 커널 정책을 넓힐 수 없으며, 밖의 신뢰된 부분만 권한을 더 줄 수 있습니다."
          },
          {
            q: "가상 머신을 대신합니까?",
            a: "아니요. 공유 커널에서 프로세스가 할 수 있는 일을 제한하며 컨테이너나 microVM과 함께 쓸 수 있습니다."
          },
          {
            q: "에이전트가 API 키를 볼 수 있습니까?",
            a: "자격 증명 주입을 쓰면 샌드박스 밖의 프록시가 실제 키를 붙이고 에이전트는 갖지 않습니다([문서](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "nono는 이미 코딩 에이전트를 로컬에서 쓰며 가상 머신 없이 파일, 네트워크, 자격 증명을 제한하려는 분께 맞습니다. 필요한 실행마다 네트워크 규칙을 설정하고, 하드웨어 경계가 필요하면 VM을 더하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/nolabs-ai/nono#readme), [Installation](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/installation.mdx) — 기능, 지원 플랫폼, 설치 방법. 2026년 12월 25일 확인",
          "[Networking](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx), [CLI flags](https://github.com/nolabs-ai/nono/blob/main/docs/cli/usage/flags.mdx) — 네트워크 기본 동작, localhost 포트, GPU 접근",
          "[update_check.rs](https://github.com/nolabs-ai/nono/blob/main/crates/nono-cli/src/update_check.rs), [Audit](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/audit.mdx) — 업데이트 확인 전송 항목과 감사 기록",
          "[Security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx), [WSL2 Support](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/wsl2.mdx) — 샌드박스와 WSL2의 한계",
          "[Release v0.84.0](https://github.com/nolabs-ai/nono/releases/tag/v0.84.0) — 버전과 날짜",
          "[빠른 시작](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [자격 증명 주입](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [롤백](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — 설정, 키, 스냅샷. 2027년 1월 1일 열람",
          "[빠른 시작](https://github.com/nolabs-ai/nono/blob/main/docs/cli/getting_started/quickstart.mdx), [자격 증명 주입](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx), [롤백](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/atomic-rollbacks.mdx) — 설정, 키, 스냅샷. 2027년 1월 1일 열람"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[NanoClaw 리뷰](/ko/power-local-llm/nanoclaw-review) — 세션마다 전용 컨테이너에서 실행되는 개인 에이전트. 기존 에이전트를 감싸는 도구가 아닌 에이전트 자체",
          "[Moltis 리뷰](/ko/power-local-llm/moltis-review) — Docker, Podman, Apple Container, WASM으로 명령을 격리하는 에이전트 서버",
          "[Frona 리뷰](/ko/power-local-llm/frona-review) — 에이전트를 샌드박스에서 실행하는 자체 호스팅 플랫폼. 소스 공개형이며 오픈소스는 아님",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
