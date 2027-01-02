// sandboxd review: self-hosted agents and app builder with isolated containers (tastyeffectco/sandboxd)
// Slug: sandboxd-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/sandboxd.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-en.webp",
    "title": "sandboxd Review: Self-Hosted AI Agents That Build Apps on Your Machine",
    "seoTitle": "sandboxd Review: Self-Hosted Agents and App Builder",
    "intro": "sandboxd is a free, MIT-licensed tool that runs AI agents and builds apps on your own computer or server: you ask in plain words and a coding agent produces a working app with its own link. The latest release is [0.3.30](https://github.com/tastyeffectco/sandboxd/releases), dated 23 December 2026. This review rests on the [repository](https://github.com/tastyeffectco/sandboxd) and the [official site](https://sandboxd.io), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "sandboxd review: free MIT tool for self-hosted AI agents and prompt-built apps, each in its own container, with Ollama or LM Studio as model options.",
    "twitterDescription": "sandboxd: self-hosted AI agents and app builder, each job in its own container. Free, MIT.",
    "audience": "People who want agents and small apps running on hardware they control.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd review",
    "targetKeywords": [
      "sandboxd review",
      "sandboxd",
      "self-hosted AI app builder",
      "local AI agents",
      "sandboxd ollama",
      "sandboxd install"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxd gives you a self-hosted crew of agents that builds apps from plain requests, each in its own container.** **The project says your code and apps live on your own machine or server.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can sandboxd use a local model?",
        "answer": "Yes, the project lists Ollama, LM Studio and other compatible endpoints. The free AI that works out of the box is a hosted service, not a model on your computer.",
        "bullets": [
          "Runs on your PC, Mac, Linux box or server with Docker.",
          "Free and open source; optional paid hosting services.",
          "Each app gets a live preview link and an undo point per task.",
          "One-click free apps such as Excalidraw and draw.io."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install sandboxd",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is sandboxd?",
        "anchor": "what-is-sandboxd"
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
        "label": "Data Flow and Privacy",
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
            "text": "sandboxd is a self-hosted engine where AI agents do jobs and build apps inside separate containers."
          },
          {
            "type": "plain-terms",
            "text": "Tell it what you want; it writes the app or runs the task on your own machine and shows you the result."
          }
        ],
        "items": [
          "Maintenance: release 0.3.30 is dated 23 December 2026, so no stale-project warning applies.",
          "Agents: Hermes, OpenClaw or OpenMausBot can run on a schedule and message you on Telegram.",
          "Apps: web and phone apps in separate sandboxes, with files and Git built in.",
          "Voice input: on-device dictation in seven European languages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and website, read on 2 January 2027. Nothing was installed or measured here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install sandboxd",
        "content": "**Read the security notes before you open it to a network, and pick your model route on purpose.**",
        "items": [
          "The engine mounts the Docker socket, which is effectively host-root, so run it on a machine you control.",
          "The README says API authentication is off by default and isolation is by containers, not virtual machines; outbound network access is open by default.",
          "Self-hosted installs send anonymous telemetry unless you set `SANDBOXD_TELEMETRY=off`.",
          "With cloud models or the free built-in AI, your prompts go to that service.",
          "Desktop builds are previews that the project describes as unsigned, so Windows and macOS will warn.",
          "The project labels itself a 0.x beta."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "What Is sandboxd?",
        "content": [
          "**sandboxd is a Go program that drives Docker and gives you a web console and a desktop client.** One lead agent on the Home screen hands jobs to other agents or starts building.",
          "It is maintained by [Abdelouahed El Kasri](https://github.com/tastyeffectco), whose profile names Zürich, Switzerland, with contributors."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**The main route is one command with Docker; desktop preview builds are an alternative.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Linux, macOS, server",
            "Details": "Command in the code box"
          },
          {
            "Item": "Needs",
            "Details": "Docker with Compose, and git"
          },
          {
            "Item": "Windows and macOS preview apps",
            "Details": "[releases](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "Item": "Website",
            "Details": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "Item": "Source code",
            "Details": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "Review the script before running it. The Windows app can set up its own Linux subsystem and engine, according to the documentation.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the project documentation; none has been tested here.**",
        "items": [
          "**Agents:** run jobs on a schedule with their own memory.",
          "**App builder:** coding agents OpenCode, Claude Code, Codex or Pi work inside a sandbox.",
          "**Vault:** keys are stored once and used only by what you tick.",
          "**Free apps:** one-click installs such as Excalidraw and draw.io.",
          "**Engine API:** everything the console does is available over HTTP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the project, your apps, code and data live on your machine.** A proxy adds model credentials outside the sandbox, so keys do not enter a workspace.",
          "Where your words go depends on the model you connect: a local server keeps them with you, a hosted one does not."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the project’s own description. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Dyad](/power-local-llm/dyad-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free + paid plans / Apache-2.0 + FSL",
            "Key difference": "Local app builder with a desktop interface"
          },
          {
            "App": "[bolt.diy](/power-local-llm/bolt-diy-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Browser-based prompt-to-app builder"
          },
          {
            "App": "[OpenHands](/power-local-llm/openhands-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Coding agent platform rather than an app and agent host"
          }
        ],
        "note": "Choose by whether you want a builder only or agents that keep working. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is there a hosted version?",
            "a": "Yes, paid Cloud and Managed services are offered, while self-hosting stays free."
          },
          {
            "q": "Can it build phone apps?",
            "a": "The project says it makes Expo / React Native apps that you open on your phone with Expo Go."
          },
          {
            "q": "Can I keep the code?",
            "a": "Yes, you can push it to your own Git repository."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "sandboxd suits people who want agents and small apps on their own hardware and are comfortable with Docker. Harden it before anyone else can reach it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/tastyeffectco/sandboxd), read 2 January 2027.",
          "[Release 0.3.30](https://github.com/tastyeffectco/sandboxd/releases), read 2 January 2027.",
          "[Official site](https://sandboxd.io), read 2 January 2027.",
          "[Documentation (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md), read 2 January 2027.",
          "[Documentation (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md), read 2 January 2027.",
          "[Documentation (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md), read 2 January 2027.",
          "[Documentation (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md), read 2 January 2027.",
          "[Privacy policy](https://sandboxd.io/privacy), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Dyad Review](/power-local-llm/dyad-review): desktop app builder.",
          "[bolt.diy Review](/power-local-llm/bolt-diy-review): prompt-to-app in the browser.",
          "[OpenHands Review](/power-local-llm/openhands-review): open-source coding agent.",
          "[Local AI Coding and Development Tools Compared](/power-local-llm/local-llm-code-development-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "sandboxd Review: Self-Hosted AI Agents That Build Apps on Your Machine",
      "description": "sandboxd review: free MIT tool for self-hosted AI agents and prompt-built apps, each in its own container, with Ollama or LM Studio as model options.",
      "url": "https://www.promptquorum.com/power-local-llm/sandboxd-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want agents and small apps running on hardware they control."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "sandboxd"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "App builder"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sandboxd-review"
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
          "name": "sandboxd Review",
          "item": "https://www.promptquorum.com/power-local-llm/sandboxd-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-de.webp",
    "title": "sandboxd im Test: Selbst gehostete KI-Agenten, die Apps auf Ihrem Rechner bauen",
    "seoTitle": "sandboxd Test: Eigene KI-Agenten und App-Baukasten",
    "intro": "sandboxd ist ein kostenloses Werkzeug unter MIT-Lizenz, das KI-Agenten auf Ihrem eigenen Rechner oder Server ausführt und Apps baut: Sie formulieren den Wunsch in normaler Sprache, ein Coding-Agent liefert eine lauffähige App mit eigenem Link. Die neueste Version ist [0.3.30](https://github.com/tastyeffectco/sandboxd/releases) vom 23. Dezember 2026. Grundlage sind das [Repository](https://github.com/tastyeffectco/sandboxd) und die [offizielle Website](https://sandboxd.io), gelesen am 2. Januar 2027; PromptQuorum hat es weder installiert noch getestet.",
    "metaDescription": "sandboxd im Überblick: kostenlos unter MIT, eigene KI-Agenten und Apps per Beschreibung, jede im eigenen Container, mit Ollama oder LM Studio als Modellen.",
    "twitterDescription": "sandboxd: selbst gehostete KI-Agenten und App-Baukasten, jede Aufgabe im eigenen Container. Kostenlos, MIT.",
    "audience": "Nutzer, die Agenten und kleine Apps auf eigener Hardware betreiben wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd Test",
    "targetKeywords": [
      "sandboxd Test",
      "sandboxd",
      "selbst gehosteter KI App Builder",
      "lokale KI Agenten",
      "sandboxd ollama",
      "sandboxd installieren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxd stellt Ihnen ein selbst gehostetes Agenten-Team, das aus normalen Anfragen Apps baut, jede in einem eigenen Container.** **Laut Projekt liegen Code und Apps auf Ihrem Rechner oder Server.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann sandboxd ein lokales Modell nutzen?",
        "answer": "Ja, das Projekt nennt Ollama, LM Studio und andere kompatible Endpunkte. Die sofort nutzbare kostenlose KI ist ein gehosteter Dienst und kein Modell auf Ihrem Rechner.",
        "bullets": [
          "Läuft mit Docker auf PC, Mac, Linux-Rechner oder Server.",
          "Kostenlos und quelloffen; optionale bezahlte Hosting-Dienste.",
          "Jede App erhält einen Vorschaulink und pro Aufgabe einen Rückgängig-Punkt.",
          "Kostenlose Apps wie Excalidraw und draw.io per Klick."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von sandboxd",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist sandboxd?",
        "anchor": "what-is-sandboxd"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "sandboxd ist eine selbst gehostete Engine, in der KI-Agenten Aufgaben erledigen und Apps in getrennten Containern bauen."
          },
          {
            "type": "plain-terms",
            "text": "Sie sagen, was Sie brauchen; es schreibt die App oder erledigt die Aufgabe auf Ihrem Rechner und zeigt das Ergebnis."
          }
        ],
        "items": [
          "Pflege: Version 0.3.30 stammt vom 23. Dezember 2026, ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Agenten: Hermes, OpenClaw oder OpenMausBot laufen nach Zeitplan und melden sich per Telegram.",
          "Apps: Web- und Handy-Apps in getrennten Sandboxes, mit Dateien und Git.",
          "Spracheingabe: Diktat direkt auf dem Gerät in sieben europäischen Sprachen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Website, gelesen am 2. Januar 2027. Hier wurde nichts installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von sandboxd",
        "content": "**Lesen Sie die Sicherheitshinweise, bevor Sie es im Netz freigeben, und wählen Sie den Modellweg bewusst.**",
        "items": [
          "Die Engine bindet den Docker-Socket ein, was faktisch Root-Rechte auf dem Host bedeutet; betreiben Sie sie auf einem Rechner, den Sie selbst kontrollieren.",
          "Laut README ist die API-Anmeldung standardmäßig aus, die Trennung erfolgt über Container statt virtueller Maschinen, ausgehender Netzzugriff ist offen.",
          "Selbst gehostete Installationen senden anonyme Telemetrie, sofern Sie nicht `SANDBOXD_TELEMETRY=off` setzen.",
          "Bei Cloud-Modellen oder der kostenlosen eingebauten KI gehen Ihre Eingaben an diesen Dienst.",
          "Die Desktop-Builds sind Vorabversionen, laut Projekt unsigniert, daher warnen Windows und macOS.",
          "Das Projekt bezeichnet sich als 0.x-Beta."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "Was ist sandboxd?",
        "content": [
          "**sandboxd ist ein Go-Programm, das Docker steuert und eine Web-Konsole sowie einen Desktop-Client bietet.** Ein leitender Agent auf der Startseite verteilt Aufgaben an andere Agenten oder beginnt zu bauen.",
          "Gepflegt wird es von [Abdelouahed El Kasri](https://github.com/tastyeffectco), dessen Profil Zürich in der Schweiz nennt, mit Mitwirkenden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Der Hauptweg ist ein einzelner Befehl mit Docker; Desktop-Vorabversionen sind die Alternative.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Linux, macOS, Server",
            "Angaben": "Befehl im Codefeld"
          },
          {
            "Punkt": "Voraussetzung",
            "Angaben": "Docker mit Compose und git"
          },
          {
            "Punkt": "Vorschau-Apps für Windows und macOS",
            "Angaben": "[Releases](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "Punkt": "Quelltext",
            "Angaben": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "Prüfen Sie das Skript vor dem Ausführen. Laut Dokumentation richtet die Windows-App ihr eigenes Linux-Subsystem samt Engine ein.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Projektdokumentation; keine wurde hier getestet.**",
        "items": [
          "**Agenten:** Aufgaben nach Zeitplan, jeweils mit eigenem Gedächtnis.",
          "**App-Baukasten:** die Coding-Agenten OpenCode, Claude Code, Codex oder Pi arbeiten in einer Sandbox.",
          "**Tresor:** Schlüssel einmal speichern, nutzbar nur für Ausgewähltes.",
          "**Kostenlose Apps:** Installation per Klick, etwa Excalidraw und draw.io.",
          "**Engine-API:** alles aus der Konsole ist auch per HTTP erreichbar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt liegen Apps, Code und Daten auf Ihrem Rechner.** Ein Proxy ergänzt Modell-Zugangsdaten außerhalb der Sandbox, sodass Schlüssel nicht in den Arbeitsbereich gelangen.",
          "Wohin Ihre Eingaben gehen, hängt vom verbundenen Modell ab: Ein lokaler Server behält sie bei Ihnen, ein gehosteter nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies ist die Beschreibung des Projekts selbst. PromptQuorum hat weder Netzwerkverkehr noch Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Dyad](/de/power-local-llm/dyad-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / Apache-2.0 + FSL",
            "Wichtigster Unterschied": "Lokaler App-Baukasten mit Desktop-Oberfläche"
          },
          {
            "App": "[bolt.diy](/de/power-local-llm/bolt-diy-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Prompt-zu-App-Baukasten im Browser"
          },
          {
            "App": "[OpenHands](/de/power-local-llm/openhands-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Coding-Agenten-Plattform statt App- und Agenten-Host"
          }
        ],
        "note": "Entscheiden Sie, ob Sie nur bauen oder dauerhaft arbeitende Agenten wollen. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Gibt es eine gehostete Variante?",
            "a": "Ja, bezahlte Cloud- und Managed-Dienste werden angeboten, das Selbsthosting bleibt kostenlos."
          },
          {
            "q": "Kann es Handy-Apps bauen?",
            "a": "Laut Projekt erzeugt es Expo-/React-Native-Apps, die Sie mit Expo Go auf dem Telefon öffnen."
          },
          {
            "q": "Darf ich den Code behalten?",
            "a": "Ja, Sie können ihn in Ihr eigenes Git-Repository übertragen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "sandboxd passt zu Nutzern, die Agenten und kleine Apps auf eigener Hardware wollen und mit Docker umgehen können. Sichern Sie es ab, bevor andere es erreichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/tastyeffectco/sandboxd), gelesen am 2. Januar 2027.",
          "[Version 0.3.30](https://github.com/tastyeffectco/sandboxd/releases), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://sandboxd.io), gelesen am 2. Januar 2027.",
          "[Dokumentation (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md), gelesen am 2. Januar 2027.",
          "[Dokumentation (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md), gelesen am 2. Januar 2027.",
          "[Dokumentation (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md), gelesen am 2. Januar 2027.",
          "[Dokumentation (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md), gelesen am 2. Januar 2027.",
          "[Datenschutzerklärung](https://sandboxd.io/privacy), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Dyad im Test](/de/power-local-llm/dyad-review): App-Baukasten für den Desktop.",
          "[bolt.diy im Test](/de/power-local-llm/bolt-diy-review): Apps per Prompt im Browser.",
          "[OpenHands im Test](/de/power-local-llm/openhands-review): quelloffener Coding-Agent.",
          "[Lokale KI-Werkzeuge für Code und Entwicklung im Vergleich](/de/power-local-llm/local-llm-code-development-compared): die Vergleichstabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-fr.webp",
    "title": "Test de sandboxd : des agents IA auto-hébergés qui créent des apps chez vous",
    "seoTitle": "Test sandboxd : agents IA et créateur d’apps chez soi",
    "intro": "sandboxd est un outil gratuit sous licence MIT qui fait tourner des agents IA et crée des applications sur votre propre ordinateur ou serveur : vous formulez la demande en mots simples et un agent de code livre une application fonctionnelle avec son propre lien. La dernière version est la [0.3.30](https://github.com/tastyeffectco/sandboxd/releases), datée du 23 décembre 2026. Cet article repose sur le [dépôt](https://github.com/tastyeffectco/sandboxd) et le [site officiel](https://sandboxd.io), lus le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "sandboxd : outil MIT gratuit pour agents IA auto-hébergés et apps créées par description, chacune dans son conteneur, avec Ollama ou LM Studio possibles.",
    "twitterDescription": "sandboxd : agents IA et créateur d’apps auto-hébergés, chaque tâche dans son conteneur. Gratuit, MIT.",
    "audience": "Personnes voulant des agents et de petites apps sur leur propre matériel.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test sandboxd",
    "targetKeywords": [
      "test sandboxd",
      "sandboxd",
      "créateur d’apps IA auto-hébergé",
      "agents IA locaux",
      "sandboxd ollama",
      "installer sandboxd"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxd vous donne une équipe d’agents auto-hébergée qui crée des applications à partir de demandes simples, chacune dans son conteneur.** **Selon le projet, code et apps restent sur votre machine ou serveur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "sandboxd peut-il utiliser un modèle local ?",
        "answer": "Oui, le projet cite Ollama, LM Studio et d’autres points d’accès compatibles. L’IA gratuite disponible d’emblée est un service hébergé, pas un modèle sur votre ordinateur.",
        "bullets": [
          "Fonctionne avec Docker sur PC, Mac, Linux ou serveur.",
          "Gratuit et open source ; services d’hébergement payants en option.",
          "Chaque app a un lien d’aperçu et un point d’annulation par tâche.",
          "Apps gratuites comme Excalidraw et draw.io en un clic."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer sandboxd",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que sandboxd ?",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "sandboxd est un moteur auto-hébergé où des agents IA exécutent des tâches et créent des apps dans des conteneurs séparés."
          },
          {
            "type": "plain-terms",
            "text": "Vous dites ce que vous voulez ; il écrit l’application ou exécute la tâche sur votre machine et montre le résultat."
          }
        ],
        "items": [
          "Maintenance : la version 0.3.30 date du 23 décembre 2026, aucun avertissement de projet inactif n’est nécessaire.",
          "Agents : Hermes, OpenClaw ou OpenMausBot tournent selon un calendrier et écrivent sur Telegram.",
          "Apps : web et mobiles dans des bacs à sable séparés, avec fichiers et Git.",
          "Voix : dictée sur l’appareil en sept langues européennes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la documentation et le site, lus le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer sandboxd",
        "content": "**Lisez les notes de sécurité avant de l’ouvrir au réseau et choisissez votre modèle en connaissance de cause.**",
        "items": [
          "Le moteur monte le socket Docker, ce qui équivaut à un accès root sur l’hôte : installez-le sur une machine que vous contrôlez.",
          "Selon le README, l’authentification de l’API est désactivée par défaut, l’isolation repose sur des conteneurs et non des machines virtuelles, et l’accès réseau sortant est ouvert.",
          "Les installations auto-hébergées envoient une télémétrie anonyme sauf si vous réglez `SANDBOXD_TELEMETRY=off`.",
          "Avec un modèle cloud ou l’IA gratuite intégrée, vos demandes partent vers ce service.",
          "Les versions de bureau sont des préversions que le projet dit non signées : Windows et macOS afficheront une alerte.",
          "Le projet se dit en bêta 0.x."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "Qu’est-ce que sandboxd ?",
        "content": [
          "**sandboxd est un programme Go qui pilote Docker, avec une console web et un client de bureau.** Un agent principal sur l’écran d’accueil confie les tâches à d’autres agents ou lance la création.",
          "Le projet est maintenu par [Abdelouahed El Kasri](https://github.com/tastyeffectco), dont le profil indique Zurich, en Suisse, avec des contributeurs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**La voie principale est une commande unique avec Docker ; des préversions de bureau existent aussi.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Linux, macOS, serveur",
            "Détails": "Commande dans le bloc de code"
          },
          {
            "Élément": "Prérequis",
            "Détails": "Docker avec Compose et git"
          },
          {
            "Élément": "Préversions Windows et macOS",
            "Détails": "[versions](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "Élément": "Site web",
            "Détails": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "Élément": "Code source",
            "Détails": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "Relisez le script avant de l’exécuter. D’après la documentation, l’application Windows peut installer son propre sous-système Linux et le moteur.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la documentation du projet ; aucune n’a été testée ici.**",
        "items": [
          "**Agents :** tâches planifiées, chacun avec sa mémoire.",
          "**Créateur d’apps :** les agents de code OpenCode, Claude Code, Codex ou Pi travaillent dans un bac à sable.",
          "**Coffre :** les clés sont stockées une fois et utilisables seulement par ce que vous cochez.",
          "**Apps gratuites :** installation en un clic, par exemple Excalidraw et draw.io.",
          "**API du moteur :** tout ce que fait la console est accessible en HTTP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, vos apps, votre code et vos données restent sur votre machine.** Un proxy ajoute les identifiants des modèles hors du bac à sable : les clés n’entrent pas dans l’espace de travail.",
          "La destination de vos demandes dépend du modèle branché : un serveur local les garde chez vous, un service hébergé non."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Description donnée par le projet. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Dyad](/fr/power-local-llm/dyad-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit + offres payantes / Apache-2.0 + FSL",
            "Différence principale": "Créateur d’apps local avec interface de bureau"
          },
          {
            "Application": "[bolt.diy](/fr/power-local-llm/bolt-diy-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Création d’apps par prompt dans le navigateur"
          },
          {
            "Application": "[OpenHands](/fr/power-local-llm/openhands-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Plateforme d’agents de code plutôt qu’hébergement d’apps et d’agents"
          }
        ],
        "note": "Choisissez selon que vous voulez seulement créer ou des agents qui continuent à travailler. Ces outils n’ont pas été comparés par essai."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Existe-t-il une version hébergée ?",
            "a": "Oui, des offres Cloud et infogérées payantes existent ; l’auto-hébergement reste gratuit."
          },
          {
            "q": "Peut-il créer des apps mobiles ?",
            "a": "Selon le projet, il produit des apps Expo / React Native à ouvrir sur le téléphone avec Expo Go."
          },
          {
            "q": "Puis-je garder le code ?",
            "a": "Oui, vous pouvez le pousser vers votre propre dépôt Git."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "sandboxd convient à ceux qui veulent agents et petites apps sur leur matériel et sont à l’aise avec Docker. Durcissez-le avant que d’autres puissent y accéder."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/tastyeffectco/sandboxd), consulté le 2 janvier 2027.",
          "[Version 0.3.30](https://github.com/tastyeffectco/sandboxd/releases), consulté le 2 janvier 2027.",
          "[Site officiel](https://sandboxd.io), consulté le 2 janvier 2027.",
          "[Documentation (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md), consulté le 2 janvier 2027.",
          "[Documentation (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md), consulté le 2 janvier 2027.",
          "[Documentation (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md), consulté le 2 janvier 2027.",
          "[Documentation (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md), consulté le 2 janvier 2027.",
          "[Politique de confidentialité](https://sandboxd.io/privacy), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Dyad](/fr/power-local-llm/dyad-review): créateur d’apps de bureau.",
          "[Test de bolt.diy](/fr/power-local-llm/bolt-diy-review): apps par prompt dans le navigateur.",
          "[Test de OpenHands](/fr/power-local-llm/openhands-review): agent de code open source.",
          "[Outils d’IA locale pour le code comparés](/fr/power-local-llm/local-llm-code-development-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-es.webp",
    "title": "Análisis de sandboxd: agentes de IA propios que crean apps en tu equipo",
    "seoTitle": "sandboxd análisis: agentes de IA y creador de apps",
    "intro": "sandboxd es una herramienta gratuita con licencia MIT que ejecuta agentes de IA y crea aplicaciones en tu propio ordenador o servidor: pides con palabras sencillas y un agente de código entrega una app que funciona, con su propio enlace. La versión más reciente es la [0.3.30](https://github.com/tastyeffectco/sandboxd/releases), del 23 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/tastyeffectco/sandboxd) y el [sitio oficial](https://sandboxd.io), leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "sandboxd: herramienta MIT gratuita para agentes de IA propios y apps por descripción, cada una en su contenedor, con Ollama o LM Studio como opción.",
    "twitterDescription": "sandboxd: agentes de IA y creador de apps en tu propio equipo, cada tarea en su contenedor. Gratis, MIT.",
    "audience": "Quien quiera agentes y apps pequeñas funcionando en su propio hardware.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd análisis",
    "targetKeywords": [
      "sandboxd análisis",
      "sandboxd",
      "creador de apps con IA autoalojado",
      "agentes de IA locales",
      "sandboxd ollama",
      "instalar sandboxd"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxd te da un equipo de agentes autoalojado que crea apps a partir de peticiones sencillas, cada una en su propio contenedor.** **Según el proyecto, el código y las apps viven en tu máquina o servidor.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede sandboxd usar un modelo local?",
        "answer": "Sí, el proyecto cita Ollama, LM Studio y otros puntos de acceso compatibles. La IA gratuita que funciona de entrada es un servicio alojado, no un modelo en tu equipo.",
        "bullets": [
          "Funciona con Docker en PC, Mac, Linux o servidor.",
          "Gratuito y de código abierto; servicios de alojamiento de pago opcionales.",
          "Cada app tiene enlace de vista previa y punto para deshacer por tarea.",
          "Apps gratuitas como Excalidraw y draw.io en un clic."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar sandboxd",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es sandboxd?",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "sandboxd es un motor autoalojado donde agentes de IA hacen tareas y crean apps en contenedores separados."
          },
          {
            "type": "plain-terms",
            "text": "Dices lo que quieres; escribe la app o ejecuta la tarea en tu equipo y te enseña el resultado."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.3.30 es del 23 de diciembre de 2026, así que no hace falta avisar de proyecto parado.",
          "Agentes: Hermes, OpenClaw u OpenMausBot trabajan según un horario y escriben por Telegram.",
          "Apps: web y móviles en entornos separados, con archivos y Git.",
          "Voz: dictado en el propio dispositivo en siete idiomas europeos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y la web, leídos el 2 de enero de 2027. Aquí no se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar sandboxd",
        "content": "**Lee las notas de seguridad antes de abrirlo a una red y elige a conciencia el modelo.**",
        "items": [
          "El motor monta el socket de Docker, lo que equivale a acceso root al anfitrión: ejecútalo en una máquina que controles.",
          "Según el README, la autenticación de la API está desactivada por defecto, el aislamiento es con contenedores y no con máquinas virtuales, y la salida a la red está abierta.",
          "Las instalaciones propias envían telemetría anónima salvo que definas `SANDBOXD_TELEMETRY=off`.",
          "Con modelos en la nube o la IA gratuita integrada, tus peticiones van a ese servicio.",
          "Las versiones de escritorio son previas y, según el proyecto, sin firma, así que Windows y macOS avisarán.",
          "El proyecto se define como beta 0.x."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "¿Qué es sandboxd?",
        "content": [
          "**sandboxd es un programa en Go que maneja Docker y ofrece consola web y cliente de escritorio.** Un agente principal en la pantalla de inicio reparte tareas a otros agentes o empieza a construir.",
          "Lo mantiene [Abdelouahed El Kasri](https://github.com/tastyeffectco), cuyo perfil indica Zúrich, Suiza, con colaboradores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**La vía principal es un solo comando con Docker; las versiones previas de escritorio son otra opción.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Linux, macOS, servidor",
            "Detalles": "Comando en el bloque de código"
          },
          {
            "Elemento": "Requisitos",
            "Detalles": "Docker con Compose y git"
          },
          {
            "Elemento": "Apps previas para Windows y macOS",
            "Detalles": "[versiones](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "Revisa el script antes de ejecutarlo. Según la documentación, la app de Windows puede preparar su propio subsistema Linux y el motor.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la documentación del proyecto; ninguna se ha probado aquí.**",
        "items": [
          "**Agentes:** tareas programadas, cada uno con su memoria.",
          "**Creador de apps:** los agentes de código OpenCode, Claude Code, Codex o Pi trabajan dentro de un entorno aislado.",
          "**Bóveda:** las claves se guardan una vez y solo las usa lo que marques.",
          "**Apps gratuitas:** instalación en un clic, como Excalidraw y draw.io.",
          "**API del motor:** todo lo de la consola está disponible por HTTP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, tus apps, código y datos viven en tu máquina.** Un proxy añade las credenciales del modelo fuera del entorno aislado, así que las claves no entran en el espacio de trabajo.",
          "Dónde acaban tus peticiones depende del modelo conectado: un servidor local las deja contigo, uno alojado no."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del propio proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Dyad](/es/power-local-llm/dyad-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis + planes de pago / Apache-2.0 + FSL",
            "Diferencia principal": "Creador de apps local con interfaz de escritorio"
          },
          {
            "Aplicación": "[bolt.diy](/es/power-local-llm/bolt-diy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Creador de apps por prompt en el navegador"
          },
          {
            "Aplicación": "[OpenHands](/es/power-local-llm/openhands-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Plataforma de agentes de código, no alojamiento de apps y agentes"
          }
        ],
        "note": "Elige según quieras solo construir o agentes que sigan trabajando. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay versión alojada?",
            "a": "Sí, se ofrecen servicios Cloud y gestionados de pago; el autoalojamiento sigue siendo gratis."
          },
          {
            "q": "¿Crea apps para el móvil?",
            "a": "Según el proyecto, genera apps Expo / React Native que abres en el teléfono con Expo Go."
          },
          {
            "q": "¿Puedo quedarme con el código?",
            "a": "Sí, puedes subirlo a tu propio repositorio Git."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "sandboxd encaja con quien quiera agentes y apps pequeñas en su hardware y se maneje con Docker. Refuérzalo antes de que otros puedan llegar a él."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/tastyeffectco/sandboxd), consultado el 2 de enero de 2027.",
          "[Versión 0.3.30](https://github.com/tastyeffectco/sandboxd/releases), consultado el 2 de enero de 2027.",
          "[Sitio oficial](https://sandboxd.io), consultado el 2 de enero de 2027.",
          "[Documentación (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md), consultado el 2 de enero de 2027.",
          "[Documentación (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md), consultado el 2 de enero de 2027.",
          "[Documentación (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md), consultado el 2 de enero de 2027.",
          "[Documentación (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md), consultado el 2 de enero de 2027.",
          "[Política de privacidad](https://sandboxd.io/privacy), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Dyad](/es/power-local-llm/dyad-review): creador de apps de escritorio.",
          "[Análisis de bolt.diy](/es/power-local-llm/bolt-diy-review): apps por prompt en el navegador.",
          "[Análisis de OpenHands](/es/power-local-llm/openhands-review): agente de código abierto.",
          "[Comparativa de herramientas de código con IA local](/es/power-local-llm/local-llm-code-development-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-pt.webp",
    "title": "Análise do sandboxd: agentes de IA próprios que criam apps na sua máquina",
    "seoTitle": "sandboxd análise: agentes de IA e criador de apps",
    "intro": "O sandboxd é uma ferramenta gratuita com licença MIT que executa agentes de IA e cria aplicativos no seu próprio computador ou servidor: você pede em palavras simples e um agente de código entrega um app funcionando, com link próprio. A versão mais recente é a [0.3.30](https://github.com/tastyeffectco/sandboxd/releases), de 23 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/tastyeffectco/sandboxd) e no [site oficial](https://sandboxd.io), lidos em 2 de janeiro de 2027; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "sandboxd: ferramenta MIT gratuita para agentes de IA próprios e apps criados por descrição, cada um no seu contêiner, com Ollama ou LM Studio como opção.",
    "twitterDescription": "sandboxd: agentes de IA e criador de apps na sua máquina, cada tarefa no seu contêiner. Grátis, MIT.",
    "audience": "Quem quer agentes e pequenos apps rodando no próprio hardware.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd análise",
    "targetKeywords": [
      "sandboxd análise",
      "sandboxd",
      "criador de apps com IA auto-hospedado",
      "agentes de IA locais",
      "sandboxd ollama",
      "instalar sandboxd"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O sandboxd dá a você uma equipe de agentes auto-hospedada que cria apps a partir de pedidos simples, cada um no seu contêiner.** **Segundo o projeto, código e apps ficam na sua máquina ou servidor.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O sandboxd pode usar um modelo local?",
        "answer": "Sim, o projeto cita Ollama, LM Studio e outros endpoints compatíveis. A IA gratuita que já vem funcionando é um serviço hospedado, não um modelo no seu computador.",
        "bullets": [
          "Roda com Docker em PC, Mac, Linux ou servidor.",
          "Gratuito e de código aberto; serviços pagos de hospedagem opcionais.",
          "Cada app tem link de prévia e um ponto de desfazer por tarefa.",
          "Apps gratuitos como Excalidraw e draw.io em um clique."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o sandboxd",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o sandboxd?",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O sandboxd é um motor auto-hospedado em que agentes de IA fazem tarefas e criam apps em contêineres separados."
          },
          {
            "type": "plain-terms",
            "text": "Você diz o que quer; ele escreve o app ou executa a tarefa na sua máquina e mostra o resultado."
          }
        ],
        "items": [
          "Manutenção: a versão 0.3.30 é de 23 de dezembro de 2026, então não há aviso de projeto parado.",
          "Agentes: Hermes, OpenClaw ou OpenMausBot rodam por agenda e avisam pelo Telegram.",
          "Apps: web e de celular em ambientes separados, com arquivos e Git.",
          "Voz: ditado no próprio aparelho em sete idiomas europeus."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, na documentação e no site, lidos em 2 de janeiro de 2027. Nada foi instalado ou medido aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o sandboxd",
        "content": "**Leia as notas de segurança antes de abri-lo para a rede e escolha o modelo com atenção.**",
        "items": [
          "O motor monta o socket do Docker, o que equivale a acesso root ao host: rode-o numa máquina que você controla.",
          "Segundo o README, a autenticação da API vem desligada, o isolamento é por contêineres e não máquinas virtuais, e a saída para a rede fica aberta.",
          "Instalações próprias enviam telemetria anônima, a menos que você defina `SANDBOXD_TELEMETRY=off`.",
          "Com modelos na nuvem ou a IA gratuita embutida, seus pedidos vão para esse serviço.",
          "As versões de desktop são prévias e, segundo o projeto, sem assinatura, então Windows e macOS vão avisar.",
          "O projeto se define como beta 0.x."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "O que é o sandboxd?",
        "content": [
          "**O sandboxd é um programa em Go que controla o Docker e oferece console web e cliente de desktop.** Um agente principal na tela inicial repassa tarefas a outros agentes ou começa a construir.",
          "É mantido por [Abdelouahed El Kasri](https://github.com/tastyeffectco), cujo perfil indica Zurique, na Suíça, com colaboradores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O caminho principal é um único comando com Docker; versões prévias de desktop são outra opção.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Linux, macOS, servidor",
            "Detalhes": "Comando no bloco de código"
          },
          {
            "Item": "Requisitos",
            "Detalhes": "Docker com Compose e git"
          },
          {
            "Item": "Prévias para Windows e macOS",
            "Detalhes": "[versões](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "Item": "Site",
            "Detalhes": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "Revise o script antes de executá-lo. Segundo a documentação, o app para Windows pode preparar o próprio subsistema Linux e o motor.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm da documentação do projeto; nenhum foi testado aqui.**",
        "items": [
          "**Agentes:** tarefas agendadas, cada um com sua memória.",
          "**Criador de apps:** os agentes de código OpenCode, Claude Code, Codex ou Pi trabalham num ambiente isolado.",
          "**Cofre:** as chaves são guardadas uma vez e usadas só pelo que você marcar.",
          "**Apps gratuitos:** instalação em um clique, como Excalidraw e draw.io.",
          "**API do motor:** tudo o que o console faz está disponível por HTTP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, seus apps, código e dados ficam na sua máquina.** Um proxy adiciona as credenciais do modelo fora do ambiente isolado, então as chaves não entram no espaço de trabalho.",
          "O destino dos seus pedidos depende do modelo conectado: um servidor local mantém tudo com você, um hospedado não."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Essa é a descrição do próprio projeto. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Dyad](/pt/power-local-llm/dyad-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis + planos pagos / Apache-2.0 + FSL",
            "Principal diferença": "Criador de apps local com interface de desktop"
          },
          {
            "Aplicativo": "[bolt.diy](/pt/power-local-llm/bolt-diy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Criador de apps por prompt no navegador"
          },
          {
            "Aplicativo": "[OpenHands](/pt/power-local-llm/openhands-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Plataforma de agentes de código, não hospedagem de apps e agentes"
          }
        ],
        "note": "Escolha conforme queira só construir ou agentes que continuam trabalhando. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Existe versão hospedada?",
            "a": "Sim, há serviços Cloud e gerenciados pagos; hospedar por conta própria continua grátis."
          },
          {
            "q": "Ele cria apps de celular?",
            "a": "Segundo o projeto, gera apps Expo / React Native que você abre no telefone com o Expo Go."
          },
          {
            "q": "Posso ficar com o código?",
            "a": "Sim, você pode enviá-lo ao seu próprio repositório Git."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O sandboxd combina com quem quer agentes e pequenos apps no próprio hardware e lida bem com Docker. Reforce a segurança antes que outros possam acessá-lo."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/tastyeffectco/sandboxd), consultado em 2 de janeiro de 2027.",
          "[Versão 0.3.30](https://github.com/tastyeffectco/sandboxd/releases), consultado em 2 de janeiro de 2027.",
          "[Site oficial](https://sandboxd.io), consultado em 2 de janeiro de 2027.",
          "[Documentação (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md), consultado em 2 de janeiro de 2027.",
          "[Documentação (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md), consultado em 2 de janeiro de 2027.",
          "[Documentação (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md), consultado em 2 de janeiro de 2027.",
          "[Documentação (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md), consultado em 2 de janeiro de 2027.",
          "[Política de privacidade](https://sandboxd.io/privacy), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Dyad](/pt/power-local-llm/dyad-review): criador de apps no desktop.",
          "[Análise do bolt.diy](/pt/power-local-llm/bolt-diy-review): apps por prompt no navegador.",
          "[Análise do OpenHands](/pt/power-local-llm/openhands-review): agente de código aberto.",
          "[Ferramentas de código com IA local comparadas](/pt/power-local-llm/local-llm-code-development-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-ja.webp",
    "title": "sandboxdレビュー：手元でアプリを作るセルフホスト型AIエージェント",
    "seoTitle": "sandboxdレビュー：自前で動くAIとアプリ生成",
    "intro": "sandboxdは、自分のパソコンやサーバーでAIエージェントを動かしてアプリを作る、MITライセンスの無料ツールです。普通の言葉で頼むと、コーディングエージェントが専用リンク付きの動くアプリを作ります。最新版は2026年12月23日付の[0.3.30](https://github.com/tastyeffectco/sandboxd/releases)です。本記事は[リポジトリ](https://github.com/tastyeffectco/sandboxd)と[公式サイト](https://sandboxd.io)を2027年1月2日に確認してまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "sandboxdは自分の環境でAIエージェントを動かし、説明からアプリを作れる無料のMITツール。各アプリは専用コンテナで動き、OllamaやLM Studioも接続可能です。",
    "twitterDescription": "sandboxd：自前で動くAIエージェントとアプリ生成。作業ごとに専用コンテナ。無料、MIT。",
    "audience": "自分で管理する機器でエージェントや小さなアプリを動かしたい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd レビュー",
    "targetKeywords": [
      "sandboxd レビュー",
      "sandboxd",
      "セルフホスト AIアプリ生成",
      "ローカルAIエージェント",
      "sandboxd ollama",
      "sandboxd インストール"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxdは、普通の依頼からアプリを作るセルフホスト型のエージェント群で、アプリごとに専用コンテナを使います。** **プロジェクトによると、コードとアプリは自分のマシンやサーバーに置かれます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "sandboxdはローカルモデルを使えますか？",
        "answer": "はい。プロジェクトはOllama、LM Studioなどの互換エンドポイントを挙げています。最初から使える無料AIはホスト型サービスで、手元のモデルではありません。",
        "bullets": [
          "DockerでPC、Mac、Linux機、サーバーに導入。",
          "無料のオープンソース。有料のホスティングは任意。",
          "各アプリにプレビュー用リンクと、作業ごとの巻き戻し点。",
          "ExcalidrawやdrawIOなどの無料アプリをワンクリックで導入。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "sandboxdを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "sandboxdとは",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "sandboxdは、AIエージェントが別々のコンテナで作業しアプリを作る、セルフホスト型のエンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "欲しいものを伝えると、手元の環境でアプリを書いたり作業を実行したりして結果を見せます。"
          }
        ],
        "items": [
          "保守状況：0.3.30は2026年12月23日付で、停滞プロジェクトの警告は不要です。",
          "エージェント：Hermes、OpenClaw、OpenMausBotが予定どおりに動き、Telegramで知らせます。",
          "アプリ：Webとスマホ向けを別々のサンドボックスで作成。ファイル管理とGitも内蔵。",
          "音声入力：欧州7言語を端末内で文字起こし。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ドキュメント、公式サイトを2027年1月2日に確認した内容です。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "sandboxdを導入する前に",
        "content": "**ネットワークに公開する前に安全上の注意を読み、モデルの接続先を意識して選んでください。**",
        "items": [
          "エンジンはDockerソケットを使うため、実質的にホストのroot権限になります。自分で管理する機器で動かしてください。",
          "READMEによると、API認証は初期状態で無効、分離は仮想マシンではなくコンテナで、外向き通信も開いています。",
          "自前の環境では、`SANDBOXD_TELEMETRY=off`を設定しない限り匿名のテレメトリが送られます。",
          "クラウドモデルや内蔵の無料AIを使うと、入力はそのサービスに送られます。",
          "デスクトップ版はプレビューで、プロジェクトは未署名としているため、WindowsやmacOSで警告が出ます。",
          "プロジェクトは0.xのベータ版としています。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "sandboxdとは",
        "content": [
          "**sandboxdはDockerを操作するGo製のプログラムで、Webコンソールとデスクトップクライアントがあります。** ホーム画面の主担当エージェントが、他のエージェントに仕事を振るか、作成を始めます。",
          "保守者は[Abdelouahed El Kasri](https://github.com/tastyeffectco)氏で、プロフィールにはスイスのチューリッヒとあります。他の貢献者もいます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**基本はDockerを使う1コマンドの導入です。デスクトップのプレビュー版も選べます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Linux・macOS・サーバー",
            "内容": "下のコード欄のコマンド"
          },
          {
            "項目": "必要環境",
            "内容": "Compose対応のDockerとgit"
          },
          {
            "項目": "Windows・macOSのプレビュー版",
            "内容": "[リリース一覧](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "項目": "公式サイト",
            "内容": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "項目": "ソースコード",
            "内容": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "スクリプトは実行前に内容を確認してください。ドキュメントによると、Windowsアプリは専用のLinux環境とエンジンを自動で用意できます。",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はプロジェクトのドキュメントに基づく機能で、本記事では検証していません。**",
        "items": [
          "**エージェント：** 予定に沿って作業し、それぞれ記憶を持ちます。",
          "**アプリ生成：** OpenCode、Claude Code、Codex、Piがサンドボックス内で作業。",
          "**保管庫：** キーは一度だけ保存し、許可した対象だけが使用。",
          "**無料アプリ：** ExcalidrawやdrawIOなどをワンクリックで導入。",
          "**エンジンAPI：** コンソールの操作はすべてHTTPからも可能。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによると、アプリ、コード、データは手元のマシンに置かれます。** モデルの認証情報はサンドボックスの外でプロキシが付与するため、キーは作業領域に入りません。",
          "入力の行き先は接続するモデル次第です。ローカルサーバーなら手元に留まり、ホスト型ならそうではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト自身の説明です。PromptQuorumは通信の解析もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Dyad](/ja/power-local-llm/dyad-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料＋有料プラン / Apache-2.0 + FSL",
            "主な違い": "デスクトップ画面を持つローカルのアプリ生成ツール"
          },
          {
            "アプリ": "[bolt.diy](/ja/power-local-llm/bolt-diy-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "ブラウザで使うプロンプトからのアプリ生成"
          },
          {
            "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "アプリやエージェントの常駐ではなくコーディングエージェント基盤"
          }
        ],
        "note": "作るだけか、働き続けるエージェントが欲しいかで選んでください。相互の比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ホスト版はありますか？",
            "a": "有料のCloudと運用代行があり、自分で運用する場合は引き続き無料です。"
          },
          {
            "q": "スマホアプリも作れますか？",
            "a": "プロジェクトによると、Expo／React Nativeのアプリを作り、Expo Goでスマホから開けます。"
          },
          {
            "q": "コードは手元に残せますか？",
            "a": "はい。自分のGitリポジトリに送れます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "sandboxdは、自分の機器でエージェントや小さなアプリを動かしたく、Dockerに慣れている人に向いています。他人が到達できるようにする前に堅牢化してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/tastyeffectco/sandboxd)（2027年1月2日確認）",
          "[リリース 0.3.30](https://github.com/tastyeffectco/sandboxd/releases)（2027年1月2日確認）",
          "[公式サイト](https://sandboxd.io)（2027年1月2日確認）",
          "[ドキュメント (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md)（2027年1月2日確認）",
          "[ドキュメント (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md)（2027年1月2日確認）",
          "[ドキュメント (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md)（2027年1月2日確認）",
          "[ドキュメント (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md)（2027年1月2日確認）",
          "[プライバシーポリシー](https://sandboxd.io/privacy)（2027年1月2日確認）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Dyadレビュー](/ja/power-local-llm/dyad-review)：デスクトップのアプリ生成。",
          "[bolt.diyレビュー](/ja/power-local-llm/bolt-diy-review)：ブラウザでアプリ生成。",
          "[OpenHandsレビュー](/ja/power-local-llm/openhands-review)：オープンソースのコーディングエージェント。",
          "[ローカルAIの開発ツール比較](/ja/power-local-llm/local-llm-code-development-compared)：分野別の比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全掲載リスト。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-zh.webp",
    "title": "sandboxd 评测：在自己电脑上生成应用的自托管 AI 智能体",
    "seoTitle": "sandboxd 评测：自托管智能体与应用生成器",
    "intro": "sandboxd 是一款 MIT 许可的免费工具，在你自己的电脑或服务器上运行 AI 智能体并生成应用：用平常话提出需求，编程智能体就做出带独立链接、可运行的应用。最新版本是 2026 年 12 月 23 日的 [0.3.30](https://github.com/tastyeffectco/sandboxd/releases)。本文依据其[代码仓库](https://github.com/tastyeffectco/sandboxd)和[官方网站](https://sandboxd.io)撰写，查阅日期为 2027 年 1 月 2 日；PromptQuorum 未安装也未测试。",
    "metaDescription": "sandboxd 是免费的 MIT 工具：在自己的机器上运行 AI 智能体，按描述生成应用，每个应用独立容器运行，并可接入 Ollama 或 LM Studio。",
    "twitterDescription": "sandboxd：自托管 AI 智能体与应用生成，每项任务独立容器。免费，MIT。",
    "audience": "希望在自己掌控的硬件上运行智能体和小型应用的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd 评测",
    "targetKeywords": [
      "sandboxd 评测",
      "sandboxd",
      "自托管 AI 应用生成",
      "本地 AI 智能体",
      "sandboxd ollama",
      "sandboxd 安装"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxd 是一套自托管的智能体团队，按普通需求生成应用，每个应用放在独立容器里。** **项目称代码和应用都在你自己的机器或服务器上。**",
    "quickAnswerTop": {
      "zh": {
        "question": "sandboxd 能使用本地模型吗？",
        "answer": "可以，项目列出了 Ollama、LM Studio 及其他兼容接口。开箱即用的免费 AI 是托管服务，并非运行在你电脑上的模型。",
        "bullets": [
          "借助 Docker 运行于 PC、Mac、Linux 主机或服务器。",
          "免费开源；付费托管服务可选。",
          "每个应用有预览链接，每项任务有可撤销节点。",
          "Excalidraw、draw.io 等免费应用一键安装。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 sandboxd 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "sandboxd 是什么？",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类产品与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "sandboxd 是自托管引擎，AI 智能体在彼此隔离的容器里执行任务、生成应用。"
          },
          {
            "type": "plain-terms",
            "text": "说出需求，它就在你的机器上写出应用或完成任务并展示结果。"
          }
        ],
        "items": [
          "维护情况：0.3.30 发布于 2026 年 12 月 23 日，无需提示项目停滞。",
          "智能体：Hermes、OpenClaw 或 OpenMausBot 按计划运行，可通过 Telegram 通知你。",
          "应用：网页和手机应用各在独立沙箱中，内置文件与 Git。",
          "语音输入：本机听写，支持七种欧洲语言。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 2 日查阅的仓库、文档和网站。本文未安装、未实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 sandboxd 之前",
        "content": "**对外开放网络访问前先阅读安全说明，并有意识地选择模型路线。**",
        "items": [
          "引擎挂载 Docker 套接字，实际等同于主机 root 权限，请部署在自己掌控的机器上。",
          "README 称 API 认证默认关闭，隔离依靠容器而非虚拟机，出站网络默认开放。",
          "自托管安装会发送匿名遥测，除非设置 `SANDBOXD_TELEMETRY=off`。",
          "使用云端模型或内置免费 AI 时，你的提示内容会发给相应服务。",
          "桌面版是预览版，项目称未签名，因此 Windows 和 macOS 会弹出警告。",
          "项目自称处于 0.x 测试阶段。"
        ],
        "note": "阅读日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "sandboxd 是什么？",
        "content": [
          "**sandboxd 是一个驱动 Docker 的 Go 程序，提供网页控制台和桌面客户端。** 首页的主智能体把工作分派给其他智能体，或直接开始构建。",
          "维护者是 [Abdelouahed El Kasri](https://github.com/tastyeffectco)，个人主页标注瑞士苏黎世，另有贡献者。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**主要方式是配合 Docker 的一条命令，也可选择桌面预览版。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Linux、macOS、服务器",
            "说明": "见代码框中的命令"
          },
          {
            "项目": "环境要求",
            "说明": "带 Compose 的 Docker 和 git"
          },
          {
            "项目": "Windows 与 macOS 预览版",
            "说明": "[发布页](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "项目": "官网",
            "说明": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "项目": "源码",
            "说明": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "运行前请先查看脚本内容。文档称 Windows 应用可自行配置专用的 Linux 子系统和引擎。",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": "**以下功能来自项目文档，本文未做测试。**",
        "items": [
          "**智能体：** 按计划执行任务，各有记忆。",
          "**应用生成：** OpenCode、Claude Code、Codex 或 Pi 在沙箱内编码。",
          "**密钥库：** 密钥只存一次，仅供勾选的对象使用。",
          "**免费应用：** 一键安装 Excalidraw、draw.io 等。",
          "**引擎接口：** 控制台能做的事都可经 HTTP 调用。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称你的应用、代码和数据都在自己的机器上。** 模型凭据由代理在沙箱外添加，密钥不会进入工作区。",
          "提示内容的去向取决于接入的模型：本地服务器留在你这边，托管服务则不然。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目自身的说明。PromptQuorum 未抓包检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Dyad](/zh/power-local-llm/dyad-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费加付费方案 / Apache-2.0 + FSL",
            "主要区别": "带桌面界面的本地应用生成器"
          },
          {
            "应用": "[bolt.diy](/zh/power-local-llm/bolt-diy-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "浏览器中的提示词生成应用工具"
          },
          {
            "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "偏向编程智能体平台，而非应用与智能体托管"
          }
        ],
        "note": "看你只需要生成应用，还是需要持续工作的智能体。这些工具之间未做对比实测。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "有托管版本吗？",
            "a": "有付费的 Cloud 和代管服务；自行托管仍然免费。"
          },
          {
            "q": "能做手机应用吗？",
            "a": "项目称可生成 Expo / React Native 应用，用 Expo Go 在手机上打开。"
          },
          {
            "q": "代码能带走吗？",
            "a": "可以，推送到你自己的 Git 仓库即可。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "sandboxd 适合想在自有硬件上运行智能体和小应用、且熟悉 Docker 的用户。让他人访问之前请先加固。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/tastyeffectco/sandboxd)，2027年1月2日查阅。",
          "[版本 0.3.30](https://github.com/tastyeffectco/sandboxd/releases)，2027年1月2日查阅。",
          "[官方网站](https://sandboxd.io)，2027年1月2日查阅。",
          "[文档 (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md)，2027年1月2日查阅。",
          "[文档 (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md)，2027年1月2日查阅。",
          "[文档 (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md)，2027年1月2日查阅。",
          "[文档 (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md)，2027年1月2日查阅。",
          "[隐私政策](https://sandboxd.io/privacy)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Dyad 评测](/zh/power-local-llm/dyad-review)：桌面端应用生成。",
          "[bolt.diy 评测](/zh/power-local-llm/bolt-diy-review)：浏览器内按提示生成应用。",
          "[OpenHands 评测](/zh/power-local-llm/openhands-review)：开源编程智能体。",
          "[本地 AI 编码与开发工具对比](/zh/power-local-llm/local-llm-code-development-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-ar.webp",
    "title": "مراجعة sandboxd: وكلاء ذكاء اصطناعي ذاتيو الاستضافة يبنون تطبيقاتك",
    "seoTitle": "مراجعة sandboxd: وكلاء وبنّاء تطبيقات على جهازك أنت",
    "intro": "sandboxd أداة مجانية برخصة MIT تشغّل وكلاء ذكاء اصطناعي وتبني تطبيقات على حاسوبك أو خادمك: تطلب بكلمات عادية فيسلّمك وكيل برمجة تطبيقًا يعمل برابط خاص به. أحدث إصدار هو [0.3.30](https://github.com/tastyeffectco/sandboxd/releases) بتاريخ 23 ديسمبر 2026. تعتمد هذه المراجعة على [المستودع](https://github.com/tastyeffectco/sandboxd) و[الموقع الرسمي](https://sandboxd.io) كما قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum الأداة ولم يختبرها.",
    "metaDescription": "مراجعة sandboxd: أداة مجانية برخصة MIT لوكلاء ذكاء اصطناعي وتطبيقات تُبنى من وصفك، كلٌّ في حاويته، مع إمكانية استخدام Ollama أو LM Studio.",
    "twitterDescription": "sandboxd: وكلاء وبنّاء تطبيقات ذاتي الاستضافة، كل مهمة في حاوية مستقلة. مجاني، MIT.",
    "audience": "من يريد وكلاء وتطبيقات صغيرة تعمل على عتاد يتحكم فيه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة sandboxd",
    "targetKeywords": [
      "مراجعة sandboxd",
      "sandboxd",
      "بناء تطبيقات بالذكاء الاصطناعي ذاتي الاستضافة",
      "وكلاء ذكاء اصطناعي محليون",
      "sandboxd ollama",
      "تثبيت sandboxd"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**يمنحك sandboxd فريق وكلاء ذاتي الاستضافة يبني تطبيقات من طلبات عادية، لكلٍّ حاويته.** **ويقول المشروع إن الشيفرة والتطبيقات تبقى على جهازك أو خادمك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع sandboxd استخدام نموذج محلي؟",
        "answer": "نعم، يذكر المشروع Ollama وLM Studio ونقاط وصول متوافقة أخرى. أما الذكاء المجاني الجاهز فخدمة مستضافة وليس نموذجًا على حاسوبك.",
        "bullets": [
          "يعمل عبر Docker على الحاسوب أو Mac أو Linux أو خادم.",
          "مجاني ومفتوح المصدر؛ خدمات استضافة مدفوعة اختيارية.",
          "لكل تطبيق رابط معاينة ونقطة تراجع لكل مهمة.",
          "تطبيقات مجانية مثل Excalidraw وdraw.io بنقرة واحدة."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت sandboxd",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو sandboxd؟",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "sandboxd محرك ذاتي الاستضافة ينفّذ فيه الوكلاء المهام ويبنون التطبيقات داخل حاويات منفصلة."
          },
          {
            "type": "plain-terms",
            "text": "قل ما تريد، فيكتب التطبيق أو ينفّذ المهمة على جهازك ويعرض النتيجة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.3.30 مؤرَّخ في 23 ديسمبر 2026، فلا حاجة إلى تحذير من مشروع متوقف.",
          "الوكلاء: يعمل Hermes أو OpenClaw أو OpenMausBot وفق جدول ويراسلك عبر Telegram.",
          "التطبيقات: ويب وهاتف في بيئات معزولة منفصلة، مع الملفات وGit.",
          "الصوت: إملاء على الجهاز بسبع لغات أوروبية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والتوثيق والموقع كما قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس شيء هنا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت sandboxd",
        "content": "**اقرأ ملاحظات الأمان قبل إتاحته على الشبكة، واختر مسار النموذج عن وعي.**",
        "items": [
          "يركّب المحرك مقبس Docker، وهذا يعادل صلاحية الجذر على المضيف، فشغّله على جهاز تتحكم فيه.",
          "بحسب README، مصادقة API معطّلة افتراضيًا، والعزل بالحاويات لا بالآلات الافتراضية، والوصول الصادر إلى الشبكة مفتوح.",
          "ترسل التثبيتات الذاتية قياسًا مجهولًا ما لم تضبط `SANDBOXD_TELEMETRY=off`.",
          "مع النماذج السحابية أو الذكاء المجاني المدمج تذهب طلباتك إلى تلك الخدمة.",
          "نسخ سطح المكتب تجريبية ويقول المشروع إنها غير موقّعة، لذا سيحذّرك Windows وmacOS.",
          "يصف المشروع نفسه بأنه إصدار تجريبي 0.x."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "ما هو sandboxd؟",
        "content": [
          "**sandboxd برنامج بلغة Go يقود Docker ويوفّر وحدة تحكم ويب وعميلًا لسطح المكتب.** وكيل رئيسي في الشاشة الأولى يوزّع المهام على وكلاء آخرين أو يبدأ البناء.",
          "يتولّى صيانته [Abdelouahed El Kasri](https://github.com/tastyeffectco) الذي يذكر ملفه زيورخ في سويسرا، مع مساهمين."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**الطريق الأساسي أمر واحد مع Docker، وتوجد نسخ تجريبية لسطح المكتب.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Linux وmacOS والخوادم",
            "التفاصيل": "الأمر في مربع الشيفرة"
          },
          {
            "البند": "المتطلبات",
            "التفاصيل": "Docker مع Compose وgit"
          },
          {
            "البند": "نسخ Windows وmacOS التجريبية",
            "التفاصيل": "[الإصدارات](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "راجع السكربت قبل تشغيله. ويذكر التوثيق أن تطبيق Windows يستطيع تجهيز نظام Linux فرعي ومحرك خاصين به.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من توثيق المشروع، ولم تُختبر هنا.**",
        "items": [
          "**الوكلاء:** مهام مجدولة، ولكلٍّ ذاكرته.",
          "**بناء التطبيقات:** وكلاء البرمجة OpenCode أو Claude Code أو Codex أو Pi يعملون داخل بيئة معزولة.",
          "**الخزنة:** تُحفظ المفاتيح مرة ولا يستخدمها إلا ما تحدده.",
          "**تطبيقات مجانية:** تثبيت بنقرة مثل Excalidraw وdraw.io.",
          "**واجهة المحرك:** كل ما تفعله وحدة التحكم متاح عبر HTTP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**بحسب المشروع، تبقى تطبيقاتك وشيفرتك وبياناتك على جهازك.** يضيف وسيط بيانات اعتماد النموذج خارج البيئة المعزولة فلا تدخل المفاتيح مساحة العمل.",
          "أين تذهب طلباتك يتوقف على النموذج المتصل: الخادم المحلي يبقيها لديك، والخدمة المستضافة لا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المشروع نفسه. لم يفحص PromptQuorum حركة الشبكة ولم يدقّق الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Dyad](/ar/power-local-llm/dyad-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / Apache-2.0 + FSL",
            "الفرق الأساسي": "بنّاء تطبيقات محلي بواجهة سطح مكتب"
          },
          {
            "التطبيق": "[bolt.diy](/ar/power-local-llm/bolt-diy-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "بناء تطبيقات من البرومبت في المتصفح"
          },
          {
            "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "منصة وكلاء برمجة لا استضافة تطبيقات ووكلاء"
          }
        ],
        "note": "اختر بحسب حاجتك إلى البناء فقط أو إلى وكلاء يواصلون العمل. لم تُختبر هذه الأدوات بعضها مقابل بعض."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل توجد نسخة مستضافة؟",
            "a": "نعم، توجد خدمتان مدفوعتان (Cloud والإدارة)، ويبقى التشغيل الذاتي مجانيًا."
          },
          {
            "q": "هل يبني تطبيقات للهاتف؟",
            "a": "بحسب المشروع يُنشئ تطبيقات Expo / React Native تفتحها على هاتفك عبر Expo Go."
          },
          {
            "q": "هل أحتفظ بالشيفرة؟",
            "a": "نعم، يمكنك دفعها إلى مستودع Git الخاص بك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب sandboxd من يريد وكلاء وتطبيقات صغيرة على عتاده ويتقن Docker. حصّنه قبل أن يصل إليه غيرك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/tastyeffectco/sandboxd)، اطُّلع عليه في 2 يناير 2027.",
          "[الإصدار 0.3.30](https://github.com/tastyeffectco/sandboxd/releases)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي](https://sandboxd.io)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md)، اطُّلع عليه في 2 يناير 2027.",
          "[سياسة الخصوصية](https://sandboxd.io/privacy)، اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Dyad](/ar/power-local-llm/dyad-review): بنّاء تطبيقات لسطح المكتب.",
          "[مراجعة bolt.diy](/ar/power-local-llm/bolt-diy-review): تطبيقات من البرومبت في المتصفح.",
          "[مراجعة OpenHands](/ar/power-local-llm/openhands-review): وكيل برمجة مفتوح المصدر.",
          "[مقارنة أدوات البرمجة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-code-development-compared): جدول مقارنة الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://sandboxd.io",
    "nugget": {
      "angle": "agents and apps built on demand, each in its own container on your machine",
      "fact": "sandboxd runs each agent and each app it builds in its own container on the user's computer or server, with a live preview link per app and an undo point per task.",
      "sourceUrl": "https://github.com/tastyeffectco/sandboxd",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/sandboxd-review-hero-ko.webp",
    "title": "sandboxd 리뷰: 내 컴퓨터에서 앱을 만드는 셀프 호스팅 AI 에이전트",
    "seoTitle": "sandboxd 리뷰: 내 컴퓨터의 AI 에이전트와 앱 생성",
    "intro": "sandboxd는 내 컴퓨터나 서버에서 AI 에이전트를 실행하고 앱을 만드는 MIT 라이선스 무료 도구입니다. 평범한 말로 요청하면 코딩 에이전트가 전용 링크가 있는 작동하는 앱을 만듭니다. 최신 버전은 2026년 12월 23일의 [0.3.30](https://github.com/tastyeffectco/sandboxd/releases)입니다. 이 글은 [저장소](https://github.com/tastyeffectco/sandboxd)와 [공식 웹사이트](https://sandboxd.io)를 2027년 1월 2일에 확인해 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "sandboxd 리뷰: 내 장비에서 AI 에이전트를 돌리고 설명으로 앱을 만드는 무료 MIT 도구. 앱마다 별도 컨테이너, Ollama·LM Studio 연결 가능.",
    "twitterDescription": "sandboxd: 셀프 호스팅 AI 에이전트와 앱 생성, 작업마다 별도 컨테이너. 무료, MIT.",
    "audience": "직접 관리하는 장비에서 에이전트와 작은 앱을 돌리고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sandboxd 리뷰",
    "targetKeywords": [
      "sandboxd 리뷰",
      "sandboxd",
      "셀프 호스팅 AI 앱 빌더",
      "로컬 AI 에이전트",
      "sandboxd ollama",
      "sandboxd 설치"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**sandboxd는 평범한 요청으로 앱을 만드는 셀프 호스팅 에이전트 팀이며, 앱마다 별도 컨테이너를 씁니다.** **프로젝트에 따르면 코드와 앱은 내 컴퓨터나 서버에 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "sandboxd는 로컬 모델을 쓸 수 있습니까?",
        "answer": "예. 프로젝트는 Ollama, LM Studio 등 호환 엔드포인트를 안내합니다. 처음부터 쓸 수 있는 무료 AI는 호스팅 서비스이며 내 컴퓨터의 모델이 아닙니다.",
        "bullets": [
          "Docker로 PC, Mac, Linux 컴퓨터, 서버에서 실행합니다.",
          "무료 오픈 소스이며 유료 호스팅은 선택 사항입니다.",
          "앱마다 미리보기 링크와 작업별 되돌리기 지점이 있습니다.",
          "Excalidraw, draw.io 같은 무료 앱을 클릭 한 번으로 설치합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "sandboxd 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "sandboxd란?",
        "anchor": "what-is-sandboxd"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "sandboxd는 AI 에이전트가 분리된 컨테이너에서 작업하고 앱을 만드는 셀프 호스팅 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "원하는 것을 말하면 내 장비에서 앱을 작성하거나 작업을 실행해 결과를 보여 줍니다."
          }
        ],
        "items": [
          "유지 관리: 0.3.30은 2026년 12월 23일 자이므로 방치 프로젝트 경고는 필요 없습니다.",
          "에이전트: Hermes, OpenClaw, OpenMausBot이 일정에 맞춰 동작하고 Telegram으로 알립니다.",
          "앱: 웹·휴대폰 앱을 분리된 샌드박스에서 만들며 파일과 Git이 포함됩니다.",
          "음성 입력: 유럽 7개 언어를 기기에서 받아씁니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소, 문서, 웹사이트를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "sandboxd 설치 전에 확인할 점",
        "content": "**네트워크에 공개하기 전에 보안 안내를 읽고, 모델 연결 방식을 의식적으로 고르십시오.**",
        "items": [
          "엔진은 Docker 소켓을 마운트하므로 사실상 호스트 root 권한입니다. 직접 통제하는 컴퓨터에서 실행하십시오.",
          "README에 따르면 API 인증은 기본적으로 꺼져 있고, 격리는 가상 머신이 아닌 컨테이너이며, 외부 통신은 열려 있습니다.",
          "셀프 호스팅 설치는 `SANDBOXD_TELEMETRY=off`를 설정하지 않으면 익명 원격 측정을 보냅니다.",
          "클라우드 모델이나 내장 무료 AI를 쓰면 입력이 해당 서비스로 전송됩니다.",
          "데스크톱 빌드는 미리보기이며 프로젝트는 서명되지 않았다고 밝히므로 Windows와 macOS가 경고합니다.",
          "프로젝트는 0.x 베타라고 밝힙니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-sandboxd",
        "title": "sandboxd란?",
        "content": [
          "**sandboxd는 Docker를 제어하는 Go 프로그램으로 웹 콘솔과 데스크톱 클라이언트를 제공합니다.** 홈 화면의 대표 에이전트가 다른 에이전트에게 일을 맡기거나 제작을 시작합니다.",
          "관리자는 [Abdelouahed El Kasri](https://github.com/tastyeffectco)로, 프로필에 스위스 취리히가 적혀 있으며 기여자들이 함께합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**기본 방법은 Docker를 이용한 명령 한 줄이며, 데스크톱 미리보기 버전도 있습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Linux·macOS·서버",
            "내용": "코드 상자의 명령"
          },
          {
            "항목": "요구 사항",
            "내용": "Compose를 포함한 Docker와 git"
          },
          {
            "항목": "Windows·macOS 미리보기 앱",
            "내용": "[릴리스](https://github.com/tastyeffectco/sandboxd/releases)"
          },
          {
            "항목": "웹사이트",
            "내용": "[sandboxd.io](https://sandboxd.io)"
          },
          {
            "항목": "소스 코드",
            "내용": "[tastyeffectco/sandboxd](https://github.com/tastyeffectco/sandboxd), MIT"
          }
        ],
        "note": "실행 전에 스크립트를 확인하십시오. 문서에 따르면 Windows 앱은 전용 Linux 하위 시스템과 엔진을 직접 준비할 수 있습니다.",
        "codeBlock": "curl -fsSL https://raw.githubusercontent.com/tastyeffectco/sandboxd/main/install.sh | bash"
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**다음 기능은 프로젝트 문서에 근거하며, 여기서 시험하지 않았습니다.**",
        "items": [
          "**에이전트:** 일정에 따라 작업하며 각자 기억을 가집니다.",
          "**앱 빌더:** OpenCode, Claude Code, Codex, Pi가 샌드박스 안에서 코드를 작성합니다.",
          "**보관함:** 키는 한 번 저장하고 선택한 대상만 사용합니다.",
          "**무료 앱:** Excalidraw, draw.io 등을 클릭 한 번으로 설치합니다.",
          "**엔진 API:** 콘솔의 모든 기능을 HTTP로도 쓸 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 앱, 코드, 데이터는 내 컴퓨터에 있습니다.** 모델 인증 정보는 샌드박스 밖의 프록시가 붙이므로 키가 작업 공간에 들어가지 않습니다.",
          "입력이 어디로 가는지는 연결한 모델에 달려 있습니다. 로컬 서버는 사용자 측에 두고, 호스팅 서비스는 그렇지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Dyad](/ko/power-local-llm/dyad-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 + 유료 요금제 / Apache-2.0 + FSL",
            "핵심 차이": "데스크톱 화면이 있는 로컬 앱 빌더"
          },
          {
            "앱": "[bolt.diy](/ko/power-local-llm/bolt-diy-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "브라우저에서 쓰는 프롬프트 기반 앱 빌더"
          },
          {
            "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "앱·에이전트 호스팅이 아닌 코딩 에이전트 플랫폼"
          }
        ],
        "note": "앱 제작만 필요한지, 계속 일하는 에이전트가 필요한지에 따라 고르십시오. 도구끼리 시험 비교하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "호스팅 버전이 있습니까?",
            "a": "유료 Cloud와 관리형 서비스가 있으며, 직접 운영하는 것은 계속 무료입니다."
          },
          {
            "q": "휴대폰 앱도 만듭니까?",
            "a": "프로젝트에 따르면 Expo/React Native 앱을 만들며 Expo Go로 휴대폰에서 엽니다."
          },
          {
            "q": "코드는 가져갈 수 있습니까?",
            "a": "예, 내 Git 저장소로 푸시할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "sandboxd는 자체 장비에서 에이전트와 작은 앱을 돌리려 하고 Docker에 익숙한 사람에게 맞습니다. 다른 사람이 접속하기 전에 보안을 강화하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/tastyeffectco/sandboxd), 2027년 1월 2일 확인.",
          "[릴리스 0.3.30](https://github.com/tastyeffectco/sandboxd/releases), 2027년 1월 2일 확인.",
          "[공식 웹사이트](https://sandboxd.io), 2027년 1월 2일 확인.",
          "[문서 (desktop)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/desktop.md), 2027년 1월 2일 확인.",
          "[문서 (model connections)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md), 2027년 1월 2일 확인.",
          "[문서 (telemetry)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/telemetry.md), 2027년 1월 2일 확인.",
          "[문서 (production safety)](https://github.com/tastyeffectco/sandboxd/blob/main/docs/production-safety.md), 2027년 1월 2일 확인.",
          "[개인정보 처리방침](https://sandboxd.io/privacy), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Dyad 리뷰](/ko/power-local-llm/dyad-review): 데스크톱 앱 빌더.",
          "[bolt.diy 리뷰](/ko/power-local-llm/bolt-diy-review): 브라우저에서 프롬프트로 앱 만들기.",
          "[OpenHands 리뷰](/ko/power-local-llm/openhands-review): 오픈 소스 코딩 에이전트.",
          "[로컬 AI 코딩·개발 도구 비교](/ko/power-local-llm/local-llm-code-development-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
