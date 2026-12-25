// Pi Coding Agent Review (Earendil) — slug pi-coding-agent-review
// Sources read 2026-12-25, no hands-on testing: pi.dev (home, download, changelog, privacy effective 2026-12-21, terms), docs.earendil.com/pi,
// github.com/earendil-works/pi (README, release v1.11.0). No prices. Privacy policy and terms name no country -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
  "originalSource": "https://pi.dev/",
  "nugget": {
    "angle": "no built-in permission system",
    "fact": "Pi does not include a built-in permission system for filesystem, process, network or credential access and does not ask before every tool call.",
    "sourceUrl": "https://docs.earendil.com/pi/latest/security",
    "readDate": "2026-12-25"
  },
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agent Review: No Built-In Permission System",
  "seoTitle": "Pi Coding Agent Review: No Built-In Permission System",
  "intro": "[Pi](https://pi.dev) is a free, MIT-licensed coding agent for the terminal from Earendil. This review covers the Pi CLI and is based on the project site, documentation, privacy policy and [repository](https://github.com/earendil-works/pi), read on 25 December 2026; PromptQuorum has not installed or tested Pi.",
  "metaDescription": "Pi runs coding tasks with your user rights and does not ask before every tool call. Local model setup, install, data flow and limits explained.",
  "twitterDescription": "Pi review: a small, extensible terminal coding agent. The catch: it has no built-in permission system.",
  "audience": "Developers who want a terminal coding agent with local or hosted models and need to know what it can touch.",
  "readTime": "6 min read",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi coding agent",
  "targetKeywords": [
    "pi coding agent",
    "pi agent review",
    "pi.dev",
    "pi cli ollama",
    "pi coding agent local model",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi is a small terminal agent that you extend yourself, and it connects to hosted providers or to a model on your own machine.** **It runs with the rights of the account that starts it, so isolation is your job.**",
  "quickAnswerTop": {
    "en": {
      "question": "Can Pi work with a local model?",
      "answer": "Yes. The documentation describes a [llama.cpp router](https://docs.earendil.com/pi/latest/llama-cpp) for GGUF files, and the [model guide](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) covers Ollama, LM Studio, vLLM and other compatible servers.",
      "bullets": [
        "Runs in the terminal on macOS, Linux and Windows.",
        "The MIT license allows forks and changes.",
        "Sub-agents and plan mode are left to extensions."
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
      "label": "Before You Install Pi",
      "anchor": "before-you-install"
    },
    {
      "label": "What Is Pi?",
      "anchor": "what-is-pi"
    },
    {
      "label": "Get It",
      "anchor": "get-it"
    },
    {
      "label": "Features in the Project’s Documentation",
      "anchor": "key-features"
    },
    {
      "label": "Data Flow and Permissions",
      "anchor": "privacy"
    },
    {
      "label": "What We Could Not Verify",
      "anchor": "who-should-not-use"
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
          "text": "Pi is a minimal, extensible coding agent that reads, edits and runs things in your project folder from the terminal."
        },
        {
          "type": "plain-terms",
          "text": "You type a task, a model decides which files to read and which commands to run, and Pi carries them out with your account."
        }
      ],
      "items": [
        "Current release: 1.11.0, published 21 December 2026, with commits on 25 December 2026, so no stale-project warning applies.",
        "Permissions: no built-in system that restricts files, processes, network or credentials.",
        "Models: subscriptions, API keys or local servers, chosen with `/login` and `/model`.",
        "Privacy: the policy says Pi sends no telemetry about your use."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Based on project sources only. PromptQuorum has not installed, run or benchmarked Pi."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Before You Install Pi",
      "content": "**Decide where Pi is allowed to act before you give it the first task.**",
      "items": [
        "Not on the front page of pi.dev: per the [safety guide](https://docs.earendil.com/pi/latest/security), Pi does not ask for approval before every tool call, and extensions and package installers run with the same rights.",
        "Stronger limits need a container, virtual machine or sandbox; the [README](https://github.com/earendil-works/pi) names a Gondolin extension, plain Docker and OpenShell.",
        "Project trust only controls which project files load at startup; the safety guide says it does not make their content safe.",
        "Web pages, files and command output can steer the model through prompt injection, so give it only the files and credentials a task needs."
      ],
      "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "What Is Pi?",
      "content": [
        "**Pi is an agent harness for the terminal: it gives a language model tools for your files and shell, and you shape the rest.** Customization runs through extensions, skills, prompt templates, themes and packages shared through npm or git.",
        "The pi.dev site also shows Pi Roam, which it labels alpha, and Pi Durable for long-running agents. Those are separate products and are not reviewed here."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Get It",
      "content": [
        "**Pi is installed from the terminal; this is a one-line setup, not a desktop installer.**"
      ],
      "columns": [
        "Option",
        "How to get it"
      ],
      "rows": [
        {
          "Option": "macOS, Linux",
          "How to get it": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "Option": "Windows",
          "How to get it": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "Option": "npm",
          "How to get it": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`, needs Node.js 22.19 or newer"
        },
        {
          "Option": "Website",
          "How to get it": "[pi.dev](https://pi.dev)"
        },
        {
          "Option": "Privacy policy",
          "How to get it": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "Option": "Source code",
          "How to get it": "[earendil-works/pi](https://github.com/earendil-works/pi), MIT"
        }
      ],
      "note": "Per the README, the install scripts pin dependencies while the npm route does not pin transitive ones."
    },
    "features": {
      "id": "key-features",
      "title": "Features in the Project’s Documentation",
      "content": [
        "**Each point comes from the project documentation; none was tested.**"
      ],
      "items": [
        "**Hosted providers.** Sign-in for some subscriptions, or API keys for many services.",
        "**MCP.** Pi connects to [Model Context Protocol servers](https://docs.earendil.com/pi/latest/mcp) over stdio or HTTP.",
        "**Scripting.** Print and JSON modes, an RPC mode and a TypeScript SDK.",
        "**Sessions.** Saved per working folder, so you can continue later.",
        "**Android.** A Termux setup guide is documented."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Data Flow and Permissions",
      "content": [
        "**The [privacy policy](https://pi.dev/privacy), effective 21 December 2026, says sessions, files and credentials stay on the device by default and model requests go straight to the provider you choose.** With a local server, that provider is your own machine.",
        "Pi still contacts Earendil services for version checks, release manifests and the model list, sending app version, operating system, runtime, CPU type and, as with any request, your IP address. The policy says `pi --offline` turns off the automatic startup checks and model list refresh."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "These are the maker’s statements. PromptQuorum did not inspect Pi’s network traffic."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "What We Could Not Verify",
      "items": [
        "**Output quality.** It depends on the model you connect; no tasks were run.",
        "**Offline behaviour.** Use with the network off was not tested.",
        "**Company location.** The pages read name Earendil Inc. but no country."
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
          "App": "[OpenCode](/power-local-llm/opencode-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Freemium / MIT",
          "Key difference": "Terminal and desktop coding agent with its own hosted model option"
        },
        {
          "App": "[goose](/power-local-llm/goose-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / Apache-2.0",
          "Key difference": "General agent with desktop app and command line, not only for code"
        },
        {
          "App": "[little-coder](/power-local-llm/little-coder-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / Apache-2.0",
          "Key difference": "Built on the pi package and tuned for small local models"
        }
      ],
      "note": "Check current license and platforms on each project’s own page; none of these was tested side by side."
    },
    "faq": {
      "id": "faq",
      "title": "Frequently Asked Questions",
      "faqs": [
        {
          "q": "Is Pi free?",
          "a": "The software is MIT-licensed and free. Hosted models and subscriptions you connect are billed by their providers."
        },
        {
          "q": "Does Pi have sub-agents or a plan mode?",
          "a": "Not by default. The README says you can ask Pi to build what you want or install a package that does it."
        },
        {
          "q": "How do I remove stored keys?",
          "a": "Run `/logout` for a provider. The privacy policy says deleting Pi’s folders removes local data."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "Pi suits developers who want a small agent they can reshape and who already know how to isolate a process. The design is open and the local-model routes are documented. The main reason for care is the missing permission system: on a work laptop or a machine with secrets, run it in a container or VM. PromptQuorum has not tested how well it codes."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[pi.dev](https://pi.dev/) — product page and install commands, read 25 December 2026.",
        "[Pi README](https://github.com/earendil-works/pi) — features, containment options and license, read 25 December 2026.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — permissions and project trust, read 25 December 2026.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — data handling, effective 21 December 2026.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — local model router, read 25 December 2026.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — release 1.11.0 of 21 December 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Related Reading",
      "items": [
        "[OpenCode Review](/power-local-llm/opencode-review) — another open-source terminal coding agent.",
        "[goose Review](/power-local-llm/goose-review) — a general local-first agent.",
        "[little-coder Review](/power-local-llm/little-coder-review) — a coding agent built on Pi for small models.",
        "[Local LLM Software Directory](/directory)"
      ]
    }
  },
  "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Pi Coding Agent Review: No Built-In Permission System",
    "description": "Pi runs coding tasks with your user rights and does not ask before every tool call. Local model setup, install, data flow and limits explained.",
    "url": "https://www.promptquorum.com/power-local-llm/pi-coding-agent-review",
    "inLanguage": "en",
    "datePublished": "2026-12-25",
    "dateModified": "2026-12-25",
    "author": authorPerson(),
    "publisher": { "@type": "Organization", "name": "PromptQuorum", "url": "https://www.promptquorum.com" },
    "about": [{ "@type": "Thing", "name": "Pi" }, { "@type": "Thing", "name": "Local AI agents" }],
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.promptquorum.com/power-local-llm/pi-coding-agent-review" }
  },
  "breadcrumbSchema": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.promptquorum.com" },
      { "@type": "ListItem", "position": 2, "name": "Power Local LLM", "item": "https://www.promptquorum.com/power-local-llm" },
      { "@type": "ListItem", "position": 3, "name": "Pi Review", "item": "https://www.promptquorum.com/power-local-llm/pi-coding-agent-review" }
    ]
  }
  },
  de: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agent im Check: kein eingebautes Rechtesystem",
  "seoTitle": "Pi Coding Agent: kein eingebautes Berechtigungssystem",
  "intro": "[Pi](https://pi.dev) ist ein kostenloser Coding-Agent für das Terminal von Earendil unter MIT-Lizenz. Dieser Test-Überblick behandelt die Pi CLI und stützt sich auf Website, Dokumentation, Datenschutzerklärung und [Repository](https://github.com/earendil-works/pi), gelesen am 25. Dezember 2026; PromptQuorum hat Pi weder installiert noch getestet.",
  "metaDescription": "Pi arbeitet mit Ihren Benutzerrechten und fragt nicht vor jedem Werkzeugaufruf. Lokale Modelle, Installation, Datenfluss und Grenzen erklärt.",
  "twitterDescription": "Pi im Überblick: ein kleiner, erweiterbarer Coding-Agent im Terminal ohne eingebautes Rechtesystem.",
  "audience": "Entwickler, die einen Terminal-Agenten mit lokalen oder gehosteten Modellen suchen und wissen wollen, worauf er zugreifen kann.",
  "readTime": "6 Min. Lesezeit",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi coding agent deutsch",
  "targetKeywords": [
    "pi coding agent deutsch",
    "pi agent test",
    "pi.dev",
    "pi cli ollama",
    "pi lokales modell",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi ist ein kleiner Terminal-Agent, den Sie selbst erweitern; er verbindet sich mit gehosteten Anbietern oder mit einem Modell auf Ihrem Rechner.** **Er läuft mit den Rechten des Kontos, das ihn startet – die Abschottung ist Ihre Aufgabe.**",
  "quickAnswerTop": {
    "de": {
      "question": "Funktioniert Pi mit einem lokalen Modell?",
      "answer": "Ja. Die Dokumentation beschreibt einen [llama.cpp-Router](https://docs.earendil.com/pi/latest/llama-cpp) für GGUF-Dateien, und die [Modellanleitung](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) nennt Ollama, LM Studio, vLLM und andere kompatible Server.",
      "bullets": [
        "Läuft im Terminal unter macOS, Linux und Windows.",
        "Die MIT-Lizenz erlaubt Forks und Änderungen.",
        "Sub-Agenten und Planmodus bleiben Erweiterungen überlassen."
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
      "label": "Vor der Installation von Pi",
      "anchor": "before-you-install"
    },
    {
      "label": "Was ist Pi?",
      "anchor": "what-is-pi"
    },
    {
      "label": "Bezugsquelle",
      "anchor": "get-it"
    },
    {
      "label": "Funktionen laut Projektdokumentation",
      "anchor": "key-features"
    },
    {
      "label": "Datenfluss und Berechtigungen",
      "anchor": "privacy"
    },
    {
      "label": "Was wir nicht überprüfen konnten",
      "anchor": "who-should-not-use"
    },
    {
      "label": "Wettbewerber und Alternativen",
      "anchor": "vs-alternatives"
    },
    {
      "label": "Häufig gestellte Fragen",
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
      "label": "Weiterführende Artikel",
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
          "text": "Pi ist ein minimaler, erweiterbarer Coding-Agent, der in Ihrem Projektordner vom Terminal aus liest, ändert und ausführt."
        },
        {
          "type": "plain-terms",
          "text": "Sie tippen eine Aufgabe, ein Modell entscheidet, welche Dateien gelesen und welche Befehle ausgeführt werden, und Pi tut das mit Ihrem Konto."
        }
      ],
      "items": [
        "Aktuelle Version: 1.11.0 vom 21. Dezember 2026, Commits noch am 25. Dezember 2026; ein Veraltet-Hinweis entfällt.",
        "Rechte: kein eingebautes System, das Dateien, Prozesse, Netzwerk oder Zugangsdaten beschränkt.",
        "Modelle: Abos, API-Schlüssel oder lokale Server, ausgewählt mit `/login` und `/model`.",
        "Datenschutz: Laut Erklärung sendet Pi keine Telemetrie über Ihre Nutzung."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Nur auf Basis der Projektquellen. PromptQuorum hat Pi weder installiert noch ausgeführt oder gemessen."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Vor der Installation von Pi",
      "content": "**Legen Sie vor der ersten Aufgabe fest, wo Pi handeln darf.**",
      "items": [
        "Nicht auf der Startseite von pi.dev: Laut [Sicherheitsleitfaden](https://docs.earendil.com/pi/latest/security) fragt Pi nicht vor jedem Werkzeugaufruf, und Erweiterungen sowie Paketinstaller laufen mit denselben Rechten.",
        "Strengere Grenzen erfordern Container, virtuelle Maschine oder Sandbox; das [README](https://github.com/earendil-works/pi) nennt eine Gondolin-Erweiterung, Docker und OpenShell.",
        "Das Projektvertrauen steuert nur, welche Projektdateien beim Start geladen werden; laut Leitfaden macht es deren Inhalt nicht sicher.",
        "Webseiten, Dateien und Befehlsausgaben können das Modell per Prompt-Injection lenken; geben Sie nur Dateien und Zugänge frei, die die Aufgabe braucht."
      ],
      "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "Was ist Pi?",
      "content": [
        "**Pi ist ein Agenten-Gerüst für das Terminal: Es gibt einem Sprachmodell Werkzeuge für Ihre Dateien und Shell, den Rest formen Sie selbst.** Angepasst wird über Erweiterungen, Skills, Prompt-Vorlagen, Themes und Pakete, die per npm oder git geteilt werden.",
        "Auf pi.dev stehen außerdem Pi Roam, als Alpha gekennzeichnet, und Pi Durable für lang laufende Agenten. Das sind eigene Produkte, die hier nicht behandelt werden."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Bezugsquelle",
      "content": [
        "**Pi wird im Terminal installiert – ein Einzeiler, kein Desktop-Installer.**"
      ],
      "columns": [
        "Option",
        "Bezug"
      ],
      "rows": [
        {
          "Option": "macOS, Linux",
          "Bezug": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "Option": "Windows",
          "Bezug": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "Option": "npm",
          "Bezug": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`, benötigt Node.js 22.19 oder neuer"
        },
        {
          "Option": "Website",
          "Bezug": "[pi.dev](https://pi.dev)"
        },
        {
          "Option": "Datenschutzerklärung",
          "Bezug": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "Option": "Quellcode",
          "Bezug": "[earendil-works/pi](https://github.com/earendil-works/pi), MIT"
        }
      ],
      "note": "Laut README fixieren die Installationsskripte die Abhängigkeiten, der npm-Weg fixiert die transitiven nicht."
    },
    "features": {
      "id": "key-features",
      "title": "Funktionen laut Projektdokumentation",
      "content": [
        "**Alle Punkte stammen aus der Projektdokumentation; nichts wurde getestet.**"
      ],
      "items": [
        "**Gehostete Anbieter.** Anmeldung mit manchen Abos oder API-Schlüssel für viele Dienste.",
        "**MCP.** Pi verbindet sich mit [Model-Context-Protocol-Servern](https://docs.earendil.com/pi/latest/mcp) über stdio oder HTTP.",
        "**Skripting.** Print- und JSON-Modus, RPC-Modus und ein TypeScript-SDK.",
        "**Sitzungen.** Pro Arbeitsordner gespeichert, sodass Sie später weitermachen können.",
        "**Android.** Für Termux ist eine Anleitung vorhanden."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Datenfluss und Berechtigungen",
      "content": [
        "**Laut [Datenschutzerklärung](https://pi.dev/privacy), gültig ab dem 21. Dezember 2026, bleiben Sitzungen, Dateien und Zugangsdaten standardmäßig auf dem Gerät, und Modellanfragen gehen direkt an den gewählten Anbieter.** Bei einem lokalen Server ist das Ihr eigener Rechner.",
        "Pi kontaktiert dennoch Earendil-Dienste für Versionsprüfung, Release-Manifest und Modellliste und übermittelt dabei App-Version, Betriebssystem, Laufzeit, CPU-Typ und wie jede Anfrage Ihre IP-Adresse. Laut Erklärung schaltet `pi --offline` die automatischen Prüfungen beim Start und die Aktualisierung der Modellliste ab."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Was wir nicht überprüfen konnten",
      "items": [
        "**Ergebnisqualität.** Sie hängt vom angebundenen Modell ab; es wurden keine Aufgaben ausgeführt.",
        "**Offline-Verhalten.** Die Nutzung ohne Netz wurde nicht getestet.",
        "**Firmensitz.** Die gelesenen Seiten nennen Earendil Inc., aber kein Land."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Wettbewerber und Alternativen",
      "columns": [
        "App",
        "Plattformen",
        "Preis / Lizenz",
        "Wichtigster Unterschied"
      ],
      "rows": [
        {
          "App": "[OpenCode](/de/power-local-llm/opencode-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Freemium / MIT",
          "Wichtigster Unterschied": "Coding-Agent für Terminal und Desktop mit eigenem gehostetem Modellangebot"
        },
        {
          "App": "[goose](/de/power-local-llm/goose-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / Apache-2.0",
          "Wichtigster Unterschied": "Allgemeiner Agent mit Desktop-App und Kommandozeile, nicht nur für Code"
        },
        {
          "App": "[little-coder](/de/power-local-llm/little-coder-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / Apache-2.0",
          "Wichtigster Unterschied": "Baut auf dem pi-Paket auf und ist auf kleine lokale Modelle abgestimmt"
        }
      ],
      "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines wurde im direkten Vergleich getestet."
    },
    "faq": {
      "id": "faq",
      "title": "Häufig gestellte Fragen",
      "faqs": [
        {
          "q": "Ist Pi kostenlos?",
          "a": "Die Software ist MIT-lizenziert und kostenlos. Angebundene gehostete Modelle und Abos rechnen die jeweiligen Anbieter ab."
        },
        {
          "q": "Gibt es Sub-Agenten oder einen Planmodus?",
          "a": "Nicht ab Werk. Laut README lässt sich Pi beauftragen, das Gewünschte zu bauen, oder man installiert ein Paket."
        },
        {
          "q": "Wie entferne ich gespeicherte Schlüssel?",
          "a": "Mit `/logout` je Anbieter. Laut Datenschutzerklärung entfernt das Löschen der Pi-Ordner die lokalen Daten."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Fazit",
      "content": "Pi passt zu Entwicklern, die einen kleinen, umbaubaren Agenten wollen und Prozesse abschotten können. Der Code ist offen, die Wege zu lokalen Modellen sind dokumentiert. Vorsicht ist vor allem wegen des fehlenden Rechtesystems geboten: Auf Arbeitsgeräten oder Rechnern mit Geheimnissen gehört Pi in Container oder VM. Wie gut es programmiert, hat PromptQuorum nicht getestet."
    },
    "sources": {
      "id": "sources",
      "title": "Quellen",
      "items": [
        "[pi.dev](https://pi.dev/) — Produktseite und Installationsbefehle, gelesen am 25. Dezember 2026.",
        "[Pi README](https://github.com/earendil-works/pi) — Funktionen, Abschottung und Lizenz, gelesen am 25. Dezember 2026.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — Berechtigungen und Projektvertrauen, gelesen am 25. Dezember 2026.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — Datenverarbeitung, gültig ab 21. Dezember 2026.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — Router für lokale Modelle, gelesen am 25. Dezember 2026.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — Version 1.11.0 vom 21. Dezember 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Weiterführende Artikel",
      "items": [
        "[OpenCode Review](/de/power-local-llm/opencode-review) — ein weiterer quelloffener Terminal-Coding-Agent.",
        "[goose Review](/de/power-local-llm/goose-review) — ein allgemeiner lokal ausgerichteter Agent.",
        "[little-coder Review](/de/power-local-llm/little-coder-review) — ein auf Pi aufbauender Agent für kleine Modelle.",
        "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agent : aucun système d’autorisations intégré",
  "seoTitle": "Pi Coding Agent : pas de système d’autorisations intégré",
  "intro": "[Pi](https://pi.dev) est un agent de code gratuit en terminal, sous licence MIT, édité par Earendil. Cette présentation porte sur Pi CLI et s’appuie sur le site, la documentation, la politique de confidentialité et le [dépôt](https://github.com/earendil-works/pi), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Pi.",
  "metaDescription": "Pi agit avec vos droits utilisateur et ne demande pas d’accord avant chaque action. Modèles locaux, installation, données et limites expliqués.",
  "twitterDescription": "Pi : un petit agent de code extensible en terminal, sans système d’autorisations intégré.",
  "audience": "Les développeurs qui veulent un agent en terminal avec modèles locaux ou hébergés et savoir ce qu’il peut toucher.",
  "readTime": "6 min de lecture",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi coding agent français",
  "targetKeywords": [
    "pi coding agent français",
    "agent pi avis",
    "pi.dev",
    "pi cli ollama",
    "pi modèle local",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi est un petit agent en terminal que vous étendez vous-même ; il se connecte à des fournisseurs hébergés ou à un modèle sur votre machine.** **Il s’exécute avec les droits du compte qui le lance : l’isolation vous incombe.**",
  "quickAnswerTop": {
    "fr": {
      "question": "Pi fonctionne-t-il avec un modèle local ?",
      "answer": "Oui. La documentation décrit un [routeur llama.cpp](https://docs.earendil.com/pi/latest/llama-cpp) pour les fichiers GGUF, et le [guide des modèles](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) couvre Ollama, LM Studio, vLLM et d’autres serveurs compatibles.",
      "bullets": [
        "Fonctionne en terminal sous macOS, Linux et Windows.",
        "La licence MIT permet les forks et les modifications.",
        "Sous-agents et mode plan sont laissés aux extensions."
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
      "label": "Avant d’installer Pi",
      "anchor": "before-you-install"
    },
    {
      "label": "Qu’est-ce que Pi ?",
      "anchor": "what-is-pi"
    },
    {
      "label": "Obtenir",
      "anchor": "get-it"
    },
    {
      "label": "Fonctions décrites dans la documentation",
      "anchor": "key-features"
    },
    {
      "label": "Flux de données et autorisations",
      "anchor": "privacy"
    },
    {
      "label": "Ce que nous n’avons pas pu vérifier",
      "anchor": "who-should-not-use"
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
          "text": "Pi est un agent de code minimal et extensible qui lit, modifie et exécute dans votre dossier de projet depuis le terminal."
        },
        {
          "type": "plain-terms",
          "text": "Vous saisissez une tâche, un modèle décide quels fichiers lire et quelles commandes lancer, et Pi les exécute avec votre compte."
        }
      ],
      "items": [
        "Version actuelle : 1.11.0, publiée le 21 décembre 2026, avec des commits le 25 décembre 2026 ; aucun avertissement d’abandon.",
        "Autorisations : aucun système intégré ne limite fichiers, processus, réseau ou identifiants.",
        "Modèles : abonnements, clés API ou serveurs locaux, choisis avec `/login` et `/model`.",
        "Confidentialité : selon la politique, Pi n’envoie aucune télémétrie sur votre usage."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Fondé uniquement sur les sources du projet. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Pi."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Avant d’installer Pi",
      "content": "**Décidez où Pi peut agir avant de lui confier la première tâche.**",
      "items": [
        "Absent de la page d’accueil de pi.dev : selon le [guide de sécurité](https://docs.earendil.com/pi/latest/security), Pi ne demande pas d’accord avant chaque appel d’outil, et les extensions et installateurs de paquets ont les mêmes droits.",
        "Des limites plus strictes exigent un conteneur, une machine virtuelle ou un bac à sable ; le [README](https://github.com/earendil-works/pi) cite une extension Gondolin, Docker et OpenShell.",
        "La confiance de projet ne contrôle que les fichiers chargés au démarrage ; le guide précise qu’elle ne rend pas leur contenu sûr.",
        "Pages web, fichiers et sorties de commandes peuvent orienter le modèle par injection de prompt : ne donnez que les fichiers et accès nécessaires."
      ],
      "note": "Consulté le 25 décembre 2026 ; rien de cela n’a été testé par PromptQuorum."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "Qu’est-ce que Pi ?",
      "content": [
        "**Pi est un socle d’agent pour le terminal : il donne à un modèle des outils sur vos fichiers et votre shell, et vous façonnez le reste.** La personnalisation passe par des extensions, des skills, des modèles de prompts, des thèmes et des paquets partagés via npm ou git.",
        "Le site pi.dev présente aussi Pi Roam, annoncé en alpha, et Pi Durable pour des agents de longue durée. Ce sont des produits distincts, non traités ici."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Obtenir",
      "content": [
        "**Pi s’installe depuis le terminal : une seule ligne, pas d’installateur graphique.**"
      ],
      "columns": [
        "Option",
        "Accès"
      ],
      "rows": [
        {
          "Option": "macOS, Linux",
          "Accès": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "Option": "Windows",
          "Accès": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "Option": "npm",
          "Accès": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`, Node.js 22.19 ou plus récent requis"
        },
        {
          "Option": "Site web",
          "Accès": "[pi.dev](https://pi.dev)"
        },
        {
          "Option": "Politique de confidentialité",
          "Accès": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "Option": "Code source",
          "Accès": "[earendil-works/pi](https://github.com/earendil-works/pi), MIT"
        }
      ],
      "note": "Selon le README, les scripts d’installation figent les dépendances, tandis que la voie npm ne fige pas les dépendances transitives."
    },
    "features": {
      "id": "key-features",
      "title": "Fonctions décrites dans la documentation",
      "content": [
        "**Chaque point vient de la documentation du projet ; aucun n’a été testé.**"
      ],
      "items": [
        "**Fournisseurs hébergés.** Connexion avec certains abonnements ou clés API pour de nombreux services.",
        "**MCP.** Pi se connecte à des [serveurs Model Context Protocol](https://docs.earendil.com/pi/latest/mcp) via stdio ou HTTP.",
        "**Automatisation.** Modes print et JSON, mode RPC et SDK TypeScript.",
        "**Sessions.** Enregistrées par dossier de travail pour reprendre plus tard.",
        "**Android.** Un guide pour Termux est fourni."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flux de données et autorisations",
      "content": [
        "**Selon la [politique de confidentialité](https://pi.dev/privacy), en vigueur depuis le 21 décembre 2026, sessions, fichiers et identifiants restent par défaut sur l’appareil, et les requêtes vont directement au fournisseur choisi.** Avec un serveur local, ce fournisseur est votre machine.",
        "Pi contacte tout de même les services d’Earendil pour vérifier la version, le manifeste et la liste des modèles, en envoyant version, système, environnement d’exécution, type de CPU et, comme toute requête, votre adresse IP. La politique indique que `pi --offline` désactive les vérifications automatiques au démarrage et le rafraîchissement des modèles."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Ce que nous n’avons pas pu vérifier",
      "items": [
        "**Qualité des résultats.** Elle dépend du modèle branché ; aucune tâche n’a été exécutée.",
        "**Usage hors ligne.** Le fonctionnement sans réseau n’a pas été testé.",
        "**Siège de l’entreprise.** Les pages lues nomment Earendil Inc. mais aucun pays."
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
          "Application": "[OpenCode](/fr/power-local-llm/opencode-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Freemium / MIT",
          "Différence principale": "Agent de code en terminal et sur bureau, avec sa propre offre de modèles hébergés"
        },
        {
          "Application": "[goose](/fr/power-local-llm/goose-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / Apache-2.0",
          "Différence principale": "Agent généraliste avec application de bureau et ligne de commande"
        },
        {
          "Application": "[little-coder](/fr/power-local-llm/little-coder-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / Apache-2.0",
          "Différence principale": "Construit sur le paquet pi et réglé pour les petits modèles locaux"
        }
      ],
      "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun n’a été testé en comparaison directe."
    },
    "faq": {
      "id": "faq",
      "title": "Questions fréquentes",
      "faqs": [
        {
          "q": "Pi est-il gratuit ?",
          "a": "Le logiciel est gratuit sous licence MIT. Les modèles hébergés et abonnements connectés sont facturés par leurs fournisseurs."
        },
        {
          "q": "Y a-t-il des sous-agents ou un mode plan ?",
          "a": "Pas par défaut. Le README indique qu’on peut demander à Pi de les construire ou installer un paquet."
        },
        {
          "q": "Comment supprimer les clés enregistrées ?",
          "a": "Avec `/logout` pour chaque fournisseur. Selon la politique, supprimer les dossiers de Pi efface les données locales."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "Pi convient aux développeurs qui veulent un petit agent remodelable et savent isoler un processus. Le code est ouvert et l’usage de modèles locaux est documenté. La prudence s’impose à cause de l’absence de système d’autorisations : sur un poste professionnel ou contenant des secrets, placez-le dans un conteneur ou une VM. PromptQuorum n’a pas testé ses capacités de programmation."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[pi.dev](https://pi.dev/) — page produit et commandes d’installation, consultée le 25 décembre 2026.",
        "[Pi README](https://github.com/earendil-works/pi) — fonctions, isolation et licence, consulté le 25 décembre 2026.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — autorisations et confiance de projet, consulté le 25 décembre 2026.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — traitement des données, en vigueur depuis le 21 décembre 2026.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — routeur de modèles locaux, consulté le 25 décembre 2026.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — version 1.11.0 du 21 décembre 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "À lire aussi",
      "items": [
        "[OpenCode Review](/fr/power-local-llm/opencode-review) — un autre agent de code open source en terminal.",
        "[goose Review](/fr/power-local-llm/goose-review) — un agent généraliste orienté local.",
        "[little-coder Review](/fr/power-local-llm/little-coder-review) — un agent de code bâti sur Pi pour les petits modèles.",
        "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agent: sin sistema de permisos integrado",
  "seoTitle": "Pi Coding Agent: sin sistema de permisos integrado",
  "intro": "[Pi](https://pi.dev) es un agente de programación gratuito para terminal, con licencia MIT, de Earendil. Esta reseña trata la Pi CLI y se basa en la web, la documentación, la política de privacidad y el [repositorio](https://github.com/earendil-works/pi), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Pi.",
  "metaDescription": "Pi actúa con tus permisos de usuario y no pide aprobación antes de cada acción. Modelos locales, instalación, datos y límites, explicados con fuentes.",
  "twitterDescription": "Pi: un agente de programación pequeño y extensible en terminal, sin sistema de permisos integrado.",
  "audience": "Desarrolladores que quieren un agente en terminal con modelos locales o en la nube y saber qué puede tocar.",
  "readTime": "6 min de lectura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi coding agent español",
  "targetKeywords": [
    "pi coding agent español",
    "pi agente reseña",
    "pi.dev",
    "pi cli ollama",
    "pi modelo local",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi es un agente pequeño de terminal que amplías tú mismo y que se conecta a proveedores en la nube o a un modelo de tu equipo.** **Se ejecuta con los permisos de la cuenta que lo lanza, así que el aislamiento es cosa tuya.**",
  "quickAnswerTop": {
    "es": {
      "question": "¿Funciona Pi con un modelo local?",
      "answer": "Sí. La documentación describe un [router de llama.cpp](https://docs.earendil.com/pi/latest/llama-cpp) para archivos GGUF, y la [guía de modelos](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) cubre Ollama, LM Studio, vLLM y otros servidores compatibles.",
      "bullets": [
        "Funciona en terminal en macOS, Linux y Windows.",
        "La licencia MIT permite bifurcar y modificar.",
        "Los subagentes y el modo plan quedan para extensiones."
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
      "label": "Antes de instalar Pi",
      "anchor": "before-you-install"
    },
    {
      "label": "¿Qué es Pi?",
      "anchor": "what-is-pi"
    },
    {
      "label": "Cómo conseguirlo",
      "anchor": "get-it"
    },
    {
      "label": "Funciones según la documentación",
      "anchor": "key-features"
    },
    {
      "label": "Flujo de datos y permisos",
      "anchor": "privacy"
    },
    {
      "label": "Lo que no pudimos verificar",
      "anchor": "who-should-not-use"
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
          "text": "Pi es un agente de programación mínimo y ampliable que lee, edita y ejecuta en la carpeta de tu proyecto desde el terminal."
        },
        {
          "type": "plain-terms",
          "text": "Escribes una tarea, un modelo decide qué archivos leer y qué comandos ejecutar, y Pi lo hace con tu cuenta."
        }
      ],
      "items": [
        "Versión actual: 1.11.0, publicada el 21 de diciembre de 2026, con commits el 25 de diciembre de 2026; no hay aviso de abandono.",
        "Permisos: no hay un sistema integrado que limite archivos, procesos, red o credenciales.",
        "Modelos: suscripciones, claves de API o servidores locales, con `/login` y `/model`.",
        "Privacidad: según la política, Pi no envía telemetría sobre tu uso."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basado solo en fuentes del proyecto. PromptQuorum no ha instalado, ejecutado ni medido Pi."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar Pi",
      "content": "**Decide dónde puede actuar Pi antes de darle la primera tarea.**",
      "items": [
        "No aparece en la portada de pi.dev: según la [guía de seguridad](https://docs.earendil.com/pi/latest/security), Pi no pide aprobación antes de cada llamada a herramientas, y las extensiones e instaladores de paquetes tienen los mismos permisos.",
        "Para límites más fuertes hace falta un contenedor, máquina virtual o entorno aislado; el [README](https://github.com/earendil-works/pi) cita una extensión Gondolin, Docker y OpenShell.",
        "La confianza de proyecto solo controla qué archivos se cargan al inicio; la guía dice que no vuelve seguro su contenido.",
        "Páginas web, archivos y salidas de comandos pueden dirigir al modelo mediante inyección de prompts: da solo los archivos y credenciales necesarios."
      ],
      "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha probado nada de esto."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "¿Qué es Pi?",
      "content": [
        "**Pi es una base de agente para terminal: da a un modelo herramientas sobre tus archivos y tu shell, y el resto lo moldeas tú.** Se personaliza con extensiones, skills, plantillas de prompts, temas y paquetes compartidos por npm o git.",
        "pi.dev muestra además Pi Roam, marcado como alfa, y Pi Durable para agentes de larga duración. Son productos aparte que no se reseñan aquí."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Cómo conseguirlo",
      "content": [
        "**Pi se instala desde el terminal: una línea, sin instalador de escritorio.**"
      ],
      "columns": [
        "Opción",
        "Cómo obtenerlo"
      ],
      "rows": [
        {
          "Opción": "macOS, Linux",
          "Cómo obtenerlo": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "Opción": "Windows",
          "Cómo obtenerlo": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "Opción": "npm",
          "Cómo obtenerlo": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`, requiere Node.js 22.19 o posterior"
        },
        {
          "Opción": "Sitio web",
          "Cómo obtenerlo": "[pi.dev](https://pi.dev)"
        },
        {
          "Opción": "Política de privacidad",
          "Cómo obtenerlo": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "Opción": "Código fuente",
          "Cómo obtenerlo": "[earendil-works/pi](https://github.com/earendil-works/pi), MIT"
        }
      ],
      "note": "Según el README, los scripts de instalación fijan las dependencias; la vía npm no fija las transitivas."
    },
    "features": {
      "id": "key-features",
      "title": "Funciones según la documentación",
      "content": [
        "**Cada punto procede de la documentación del proyecto; ninguno se ha probado.**"
      ],
      "items": [
        "**Proveedores en la nube.** Acceso con algunas suscripciones o claves de API para muchos servicios.",
        "**MCP.** Pi se conecta a [servidores Model Context Protocol](https://docs.earendil.com/pi/latest/mcp) por stdio o HTTP.",
        "**Automatización.** Modos print y JSON, modo RPC y un SDK de TypeScript.",
        "**Sesiones.** Se guardan por carpeta de trabajo para continuar después.",
        "**Android.** Hay una guía para Termux."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flujo de datos y permisos",
      "content": [
        "**La [política de privacidad](https://pi.dev/privacy), vigente desde el 21 de diciembre de 2026, dice que sesiones, archivos y credenciales se quedan por defecto en el dispositivo y que las peticiones van directamente al proveedor elegido.** Con un servidor local, ese proveedor es tu propio equipo.",
        "Pi sí contacta con servicios de Earendil para comprobar versiones, el manifiesto y la lista de modelos, enviando versión, sistema operativo, entorno de ejecución, tipo de CPU y, como toda petición, tu dirección IP. Según la política, `pi --offline` desactiva las comprobaciones automáticas al arrancar y la actualización de modelos."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Son declaraciones del fabricante. PromptQuorum no ha inspeccionado el tráfico de red."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Lo que no pudimos verificar",
      "items": [
        "**Calidad de los resultados.** Depende del modelo conectado; no se ejecutaron tareas.",
        "**Uso sin conexión.** No se probó con la red desconectada.",
        "**Sede de la empresa.** Las páginas leídas nombran a Earendil Inc., sin indicar país."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Competidores y alternativas",
      "columns": [
        "App",
        "Plataformas",
        "Precio / licencia",
        "Diferencia clave"
      ],
      "rows": [
        {
          "App": "[OpenCode](/es/power-local-llm/opencode-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Freemium / MIT",
          "Diferencia clave": "Agente de código para terminal y escritorio con oferta propia de modelos alojados"
        },
        {
          "App": "[goose](/es/power-local-llm/goose-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / Apache-2.0",
          "Diferencia clave": "Agente general con app de escritorio y línea de comandos"
        },
        {
          "App": "[little-coder](/es/power-local-llm/little-coder-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / Apache-2.0",
          "Diferencia clave": "Construido sobre el paquete pi y ajustado para modelos locales pequeños"
        }
      ],
      "note": "Comprueba licencia y plataformas en la página de cada proyecto; ninguno se ha probado en paralelo."
    },
    "faq": {
      "id": "faq",
      "title": "Preguntas frecuentes",
      "faqs": [
        {
          "q": "¿Pi es gratis?",
          "a": "El software es gratuito con licencia MIT. Los modelos alojados y suscripciones que conectes los cobran sus proveedores."
        },
        {
          "q": "¿Tiene subagentes o modo plan?",
          "a": "No de serie. El README indica que puedes pedir a Pi que los construya o instalar un paquete."
        },
        {
          "q": "¿Cómo borro las claves guardadas?",
          "a": "Con `/logout` en cada proveedor. Según la política, borrar las carpetas de Pi elimina los datos locales."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredicto",
      "content": "Pi encaja con desarrolladores que quieren un agente pequeño y moldeable y saben aislar un proceso. El código es abierto y el uso de modelos locales está documentado. La cautela viene de la falta de permisos integrados: en un portátil de trabajo o con secretos, úsalo en un contenedor o una máquina virtual. PromptQuorum no ha probado cómo programa."
    },
    "sources": {
      "id": "sources",
      "title": "Fuentes",
      "items": [
        "[pi.dev](https://pi.dev/) — página del producto y comandos de instalación, leída el 25 de diciembre de 2026.",
        "[Pi README](https://github.com/earendil-works/pi) — funciones, aislamiento y licencia, leído el 25 de diciembre de 2026.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — permisos y confianza de proyecto, leído el 25 de diciembre de 2026.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — tratamiento de datos, vigente desde el 21 de diciembre de 2026.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — router de modelos locales, leído el 25 de diciembre de 2026.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — versión 1.11.0 del 21 de diciembre de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Lecturas relacionadas",
      "items": [
        "[OpenCode Review](/es/power-local-llm/opencode-review) — otro agente de código abierto para terminal.",
        "[goose Review](/es/power-local-llm/goose-review) — un agente general orientado a lo local.",
        "[little-coder Review](/es/power-local-llm/little-coder-review) — un agente de código basado en Pi para modelos pequeños.",
        "[Directorio de software LLM local](/es/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agent: sem sistema de permissões embutido",
  "seoTitle": "Pi Coding Agent: sem sistema de permissões embutido",
  "intro": "[Pi](https://pi.dev) é um agente de programação gratuito para terminal, sob licença MIT, da Earendil. Esta análise trata da Pi CLI e se baseia no site, na documentação, na política de privacidade e no [repositório](https://github.com/earendil-works/pi), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Pi.",
  "metaDescription": "O Pi age com as suas permissões de usuário e não pede aprovação a cada ação. Modelos locais, instalação, fluxo de dados e limites explicados.",
  "twitterDescription": "Pi: um agente de programação pequeno e extensível no terminal, sem sistema de permissões embutido.",
  "audience": "Desenvolvedores que querem um agente no terminal com modelos locais ou hospedados e saber o que ele pode acessar.",
  "readTime": "6 min de leitura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi coding agent português",
  "targetKeywords": [
    "pi coding agent português",
    "pi agente análise",
    "pi.dev",
    "pi cli ollama",
    "pi modelo local",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**O Pi é um agente pequeno de terminal que você mesmo estende e que se conecta a provedores hospedados ou a um modelo no seu computador.** **Ele roda com as permissões da conta que o inicia, então o isolamento é com você.**",
  "quickAnswerTop": {
    "pt": {
      "question": "O Pi funciona com um modelo local?",
      "answer": "Sim. A documentação descreve um [roteador llama.cpp](https://docs.earendil.com/pi/latest/llama-cpp) para arquivos GGUF, e o [guia de modelos](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) cobre Ollama, LM Studio, vLLM e outros servidores compatíveis.",
      "bullets": [
        "Roda no terminal no macOS, Linux e Windows.",
        "A licença MIT permite forks e modificações.",
        "Subagentes e modo de planejamento ficam para extensões."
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
      "label": "Antes de instalar o Pi",
      "anchor": "before-you-install"
    },
    {
      "label": "O que é o Pi?",
      "anchor": "what-is-pi"
    },
    {
      "label": "Como obter",
      "anchor": "get-it"
    },
    {
      "label": "Recursos segundo a documentação",
      "anchor": "key-features"
    },
    {
      "label": "Fluxo de dados e permissões",
      "anchor": "privacy"
    },
    {
      "label": "O que não conseguimos verificar",
      "anchor": "who-should-not-use"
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
      "label": "Leituras relacionadas",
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
          "text": "O Pi é um agente de programação mínimo e extensível que lê, edita e executa na pasta do seu projeto pelo terminal."
        },
        {
          "type": "plain-terms",
          "text": "Você digita uma tarefa, um modelo decide quais arquivos ler e quais comandos rodar, e o Pi faz isso com a sua conta."
        }
      ],
      "items": [
        "Versão atual: 1.11.0, publicada em 21 de dezembro de 2026, com commits em 25 de dezembro de 2026; sem alerta de abandono.",
        "Permissões: não há sistema embutido que limite arquivos, processos, rede ou credenciais.",
        "Modelos: assinaturas, chaves de API ou servidores locais, com `/login` e `/model`.",
        "Privacidade: segundo a política, o Pi não envia telemetria sobre o seu uso."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Baseado apenas nas fontes do projeto. O PromptQuorum não instalou, executou nem mediu o Pi."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar o Pi",
      "content": "**Decida onde o Pi pode agir antes de dar a primeira tarefa.**",
      "items": [
        "Não aparece na página inicial do pi.dev: segundo o [guia de segurança](https://docs.earendil.com/pi/latest/security), o Pi não pede aprovação antes de cada chamada de ferramenta, e extensões e instaladores de pacotes têm as mesmas permissões.",
        "Limites mais fortes exigem contêiner, máquina virtual ou sandbox; o [README](https://github.com/earendil-works/pi) cita uma extensão Gondolin, Docker e OpenShell.",
        "A confiança no projeto só controla quais arquivos carregam no início; o guia diz que isso não torna o conteúdo seguro.",
        "Páginas, arquivos e saídas de comandos podem conduzir o modelo por injeção de prompt: entregue apenas os arquivos e credenciais necessários."
      ],
      "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não testou nada disso."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "O que é o Pi?",
      "content": [
        "**O Pi é uma base de agente para o terminal: dá a um modelo ferramentas para seus arquivos e shell, e o resto você molda.** A personalização usa extensões, skills, modelos de prompt, temas e pacotes compartilhados por npm ou git.",
        "O pi.dev também mostra o Pi Roam, marcado como alfa, e o Pi Durable para agentes de longa duração. São produtos separados, não analisados aqui."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Como obter",
      "content": [
        "**O Pi é instalado pelo terminal: uma linha, sem instalador gráfico.**"
      ],
      "columns": [
        "Opção",
        "Como obter"
      ],
      "rows": [
        {
          "Opção": "macOS, Linux",
          "Como obter": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "Opção": "Windows",
          "Como obter": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "Opção": "npm",
          "Como obter": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`, requer Node.js 22.19 ou superior"
        },
        {
          "Opção": "Site",
          "Como obter": "[pi.dev](https://pi.dev)"
        },
        {
          "Opção": "Política de privacidade",
          "Como obter": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "Opção": "Código-fonte",
          "Como obter": "[earendil-works/pi](https://github.com/earendil-works/pi), MIT"
        }
      ],
      "note": "Segundo o README, os scripts de instalação fixam as dependências; o caminho npm não fixa as transitivas."
    },
    "features": {
      "id": "key-features",
      "title": "Recursos segundo a documentação",
      "content": [
        "**Cada item vem da documentação do projeto; nenhum foi testado.**"
      ],
      "items": [
        "**Provedores hospedados.** Login com algumas assinaturas ou chaves de API para muitos serviços.",
        "**MCP.** O Pi se conecta a [servidores Model Context Protocol](https://docs.earendil.com/pi/latest/mcp) via stdio ou HTTP.",
        "**Automação.** Modos print e JSON, modo RPC e um SDK TypeScript.",
        "**Sessões.** Salvas por pasta de trabalho para continuar depois.",
        "**Android.** Há um guia para Termux."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Fluxo de dados e permissões",
      "content": [
        "**A [política de privacidade](https://pi.dev/privacy), em vigor desde 21 de dezembro de 2026, diz que sessões, arquivos e credenciais ficam no aparelho por padrão e que as requisições vão direto ao provedor escolhido.** Com um servidor local, esse provedor é o seu computador.",
        "O Pi ainda contata serviços da Earendil para verificar versão, manifesto e lista de modelos, enviando versão, sistema operacional, runtime, tipo de CPU e, como toda requisição, seu endereço IP. Segundo a política, `pi --offline` desativa as verificações automáticas ao iniciar e a atualização de modelos."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "São declarações do fabricante. O PromptQuorum não inspecionou o tráfego de rede."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "O que não conseguimos verificar",
      "items": [
        "**Qualidade dos resultados.** Depende do modelo conectado; nenhuma tarefa foi executada.",
        "**Uso offline.** O funcionamento sem rede não foi testado.",
        "**Sede da empresa.** As páginas lidas citam a Earendil Inc., sem indicar o país."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Concorrentes e alternativas",
      "columns": [
        "App",
        "Plataformas",
        "Preço / licença",
        "Principal diferença"
      ],
      "rows": [
        {
          "App": "[OpenCode](/pt/power-local-llm/opencode-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Freemium / MIT",
          "Principal diferença": "Agente de código para terminal e desktop, com oferta própria de modelos hospedados"
        },
        {
          "App": "[goose](/pt/power-local-llm/goose-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / Apache-2.0",
          "Principal diferença": "Agente geral com app de desktop e linha de comando"
        },
        {
          "App": "[little-coder](/pt/power-local-llm/little-coder-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / Apache-2.0",
          "Principal diferença": "Construído sobre o pacote pi e ajustado para modelos locais pequenos"
        }
      ],
      "note": "Confira licença e plataformas na página de cada projeto; nenhum foi testado lado a lado."
    },
    "faq": {
      "id": "faq",
      "title": "Perguntas frequentes",
      "faqs": [
        {
          "q": "O Pi é gratuito?",
          "a": "O software é gratuito sob licença MIT. Modelos hospedados e assinaturas conectadas são cobrados pelos provedores."
        },
        {
          "q": "Há subagentes ou modo de planejamento?",
          "a": "Não por padrão. O README diz que você pode pedir ao Pi que os construa ou instalar um pacote."
        },
        {
          "q": "Como apago chaves salvas?",
          "a": "Com `/logout` em cada provedor. Segundo a política, apagar as pastas do Pi remove os dados locais."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredito",
      "content": "O Pi serve a desenvolvedores que querem um agente pequeno e moldável e sabem isolar um processo. O código é aberto e o uso de modelos locais está documentado. O cuidado vem da falta de permissões embutidas: em um notebook de trabalho ou com segredos, rode-o em contêiner ou máquina virtual. O PromptQuorum não testou a qualidade da programação."
    },
    "sources": {
      "id": "sources",
      "title": "Fontes",
      "items": [
        "[pi.dev](https://pi.dev/) — página do produto e comandos de instalação, lida em 25 de dezembro de 2026.",
        "[Pi README](https://github.com/earendil-works/pi) — recursos, isolamento e licença, lido em 25 de dezembro de 2026.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — permissões e confiança no projeto, lido em 25 de dezembro de 2026.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — tratamento de dados, em vigor desde 21 de dezembro de 2026.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — roteador de modelos locais, lido em 25 de dezembro de 2026.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — versão 1.11.0 de 21 de dezembro de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Leituras relacionadas",
      "items": [
        "[OpenCode Review](/pt/power-local-llm/opencode-review) — outro agente de código aberto para terminal.",
        "[goose Review](/pt/power-local-llm/goose-review) — um agente geral com foco local.",
        "[little-coder Review](/pt/power-local-llm/little-coder-review) — um agente de código baseado no Pi para modelos pequenos.",
        "[Diretório de software LLM local](/pt/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agentレビュー:権限管理は内蔵されていません",
  "seoTitle": "Pi Coding Agent：権限管理の内蔵なし",
  "intro": "[Pi](https://pi.dev)はEarendilが公開する、ターミナル向けの無料コーディングエージェント(MITライセンス)です。本記事はPi CLIを対象に、公式サイト、ドキュメント、プライバシーポリシー、[リポジトリ](https://github.com/earendil-works/pi)を2026年12月25日に確認して作成しました。PromptQuorumはインストールもテストもしていません。",
  "metaDescription": "Piは利用者の権限で動作し、ツール実行のたびに確認を求めません。ローカルモデルの接続、導入方法、データの流れ、制限を公式資料から解説します。",
  "twitterDescription": "Pi:拡張できる小さなターミナル型コーディングエージェント。権限管理は内蔵されていません。",
  "audience": "ローカルまたはホスト型モデルで使うターミナル型エージェントを探し、何にアクセスできるか知りたい開発者。",
  "readTime": "6分で読める",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi coding agent 使い方",
  "targetKeywords": [
    "pi coding agent 使い方",
    "pi エージェント レビュー",
    "pi.dev",
    "pi ollama",
    "pi ローカルLLM",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Piは自分で拡張する小さなターミナル型エージェントで、ホスト型の提供元にも手元のモデルにも接続できます。** **起動したアカウントの権限で動くため、隔離は利用者側の対策です。**",
  "quickAnswerTop": {
    "ja": {
      "question": "Piはローカルモデルで使えますか?",
      "answer": "はい。GGUF向けの[llama.cppルーター](https://docs.earendil.com/pi/latest/llama-cpp)がドキュメントにあり、[モデルの手引き](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)はOllama、LM Studio、vLLMなどの互換サーバーを扱っています。",
      "bullets": [
        "macOS、Linux、Windowsのターミナルで動作。",
        "MITライセンスのためフォークや改変が可能。",
        "サブエージェントや計画モードは拡張機能で追加。"
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "簡単な回答",
      "anchor": "quick-answer"
    },
    {
      "label": "Piを導入する前に",
      "anchor": "before-you-install"
    },
    {
      "label": "Piとは",
      "anchor": "what-is-pi"
    },
    {
      "label": "入手方法",
      "anchor": "get-it"
    },
    {
      "label": "公式ドキュメントに記載の機能",
      "anchor": "key-features"
    },
    {
      "label": "データの流れと権限",
      "anchor": "privacy"
    },
    {
      "label": "確認できなかった点",
      "anchor": "who-should-not-use"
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
          "text": "Piは、ターミナルからプロジェクトフォルダ内の読み取り、編集、実行を行う最小構成の拡張型コーディングエージェントです。"
        },
        {
          "type": "plain-terms",
          "text": "依頼を入力すると、モデルが読むファイルと実行するコマンドを決め、Piがあなたのアカウントで実行します。"
        }
      ],
      "items": [
        "現行版は2026年12月21日公開の1.11.0で、12月25日にもコミットがあり、更新停止の警告はありません。",
        "権限:ファイル、プロセス、ネットワーク、認証情報を制限する仕組みは内蔵されていません。",
        "モデル:サブスクリプション、APIキー、ローカルサーバーを`/login`と`/model`で選びます。",
        "プライバシー:ポリシーによると、利用状況のテレメトリーは送信しません。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "公式資料のみに基づきます。PromptQuorumはPiをインストール、実行、計測していません。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Piを導入する前に",
      "content": "**最初の依頼の前に、Piに操作を許す範囲を決めてください。**",
      "items": [
        "pi.devのトップには出ていない点:[安全ガイド](https://docs.earendil.com/pi/latest/security)によると、Piはツール実行のたびに承認を求めず、拡張機能やパッケージのインストーラーも同じ権限で動きます。",
        "強い制限にはコンテナ、仮想マシン、サンドボックスが必要です。[README](https://github.com/earendil-works/pi)はGondolin拡張、Docker、OpenShellを挙げています。",
        "プロジェクトの信頼設定は起動時に読み込むものを制御するだけで、内容を安全にするものではないとされています。",
        "Webページやファイル、コマンド出力はプロンプトインジェクションでモデルを誘導し得ます。必要なファイルと認証情報だけを渡してください。"
      ],
      "note": "2026年12月25日に確認。PromptQuorumはいずれもテストしていません。"
    },
    "overview": {
      "id": "what-is-pi",
      "title": "Piとは",
      "content": [
        "**Piはターミナル向けのエージェント基盤で、モデルにファイルとシェルの操作手段を与え、残りは利用者が形づくります。** 拡張機能、スキル、プロンプトテンプレート、テーマ、npmやgitで共有するパッケージで調整します。",
        "pi.devにはアルファ版と表示されたPi Roamと、長時間動作するエージェント向けのPi Durableもあります。別製品のため本記事では扱いません。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "入手方法",
      "content": [
        "**Piはターミナルから導入します。1行で済みますが、GUIのインストーラーはありません。**"
      ],
      "columns": [
        "項目",
        "入手先"
      ],
      "rows": [
        {
          "項目": "macOS、Linux",
          "入手先": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "項目": "Windows",
          "入手先": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "項目": "npm",
          "入手先": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`(Node.js 22.19以降が必要)"
        },
        {
          "項目": "公式サイト",
          "入手先": "[pi.dev](https://pi.dev)"
        },
        {
          "項目": "プライバシーポリシー",
          "入手先": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "項目": "ソースコード",
          "入手先": "[earendil-works/pi](https://github.com/earendil-works/pi)、MIT"
        }
      ],
      "note": "READMEによると、インストールスクリプトは依存関係を固定しますが、npmでの導入は間接的な依存を固定しません。"
    },
    "features": {
      "id": "key-features",
      "title": "公式ドキュメントに記載の機能",
      "content": [
        "**以下はすべて公式ドキュメントの記載で、テストはしていません。**"
      ],
      "items": [
        "**ホスト型の提供元。** 一部のサブスクリプションでのログインや、多くのサービスのAPIキーに対応。",
        "**MCP。** stdioまたはHTTPで[Model Context Protocolサーバー](https://docs.earendil.com/pi/latest/mcp)に接続。",
        "**自動化。** print/JSONモード、RPCモード、TypeScript SDK。",
        "**セッション。** 作業フォルダごとに保存され、後で再開できます。",
        "**Android。** Termux向けの手順があります。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "データの流れと権限",
      "content": [
        "**2026年12月21日発効の[プライバシーポリシー](https://pi.dev/privacy)は、セッション、ファイル、認証情報は既定で端末内に保存され、モデルへの要求は選んだ提供元に直接送られるとしています。** ローカルサーバーなら、その提供元はご自身のマシンです。",
        "一方で、版の確認、リリース情報、モデル一覧の取得のためEarendilのサービスに接続し、アプリの版、OS、ランタイム、CPUの種類と、通常の通信と同様にIPアドレスが送られます。`pi --offline`で起動時の自動確認とモデル一覧の更新を止められるとされています。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "これらは開発元の説明です。PromptQuorumは通信内容を調べていません。"
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "確認できなかった点",
      "items": [
        "**出力品質。** 接続するモデル次第で、タスクは実行していません。",
        "**オフライン動作。** ネットワークを切った状態は試していません。",
        "**所在国。** 確認したページにはEarendil Inc.の名称はあるものの、国の記載はありません。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "競合と代替候補",
      "columns": [
        "アプリ",
        "対応OS",
        "価格 / ライセンス",
        "主な違い"
      ],
      "rows": [
        {
          "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "フリーミアム / MIT",
          "主な違い": "ターミナルとデスクトップで使え、独自のホスト型モデル提供もある"
        },
        {
          "アプリ": "[goose](/ja/power-local-llm/goose-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / Apache-2.0",
          "主な違い": "コードに限らない汎用エージェントで、デスクトップアプリとCLIがある"
        },
        {
          "アプリ": "[little-coder](/ja/power-local-llm/little-coder-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / Apache-2.0",
          "主な違い": "piパッケージを基盤に小型ローカルモデル向けに調整"
        }
      ],
      "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
    },
    "faq": {
      "id": "faq",
      "title": "よくある質問",
      "faqs": [
        {
          "q": "Piは無料ですか?",
          "a": "ソフトウェアはMITライセンスで無料です。接続するホスト型モデルやサブスクリプションは各提供元が課金します。"
        },
        {
          "q": "サブエージェントや計画モードはありますか?",
          "a": "標準ではありません。READMEは、Piに作らせるかパッケージを導入する方法を示しています。"
        },
        {
          "q": "保存したキーを消すには?",
          "a": "提供元ごとに`/logout`を実行します。ポリシーによると、Piのフォルダを削除するとローカルデータが消えます。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "結論",
      "content": "Piは、作り変えられる小さなエージェントを求め、プロセスの隔離ができる開発者に向きます。コードは公開され、ローカルモデルの接続方法も文書化されています。注意点は権限管理がないことで、業務端末や機密情報のあるマシンではコンテナかVM内で使うのが適切です。プログラミング性能は検証していません。"
    },
    "sources": {
      "id": "sources",
      "title": "出典",
      "items": [
        "[pi.dev](https://pi.dev/) — 製品ページと導入コマンド、2026年12月25日確認。",
        "[Pi README](https://github.com/earendil-works/pi) — 機能、隔離方法、ライセンス、2026年12月25日確認。",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — 権限とプロジェクト信頼、2026年12月25日確認。",
        "[Pi Privacy Policy](https://pi.dev/privacy) — データの扱い、2026年12月21日発効。",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — ローカルモデル用ルーター、2026年12月25日確認。",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — 2026年12月21日公開の1.11.0。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "関連記事",
      "items": [
        "[OpenCode Review](/ja/power-local-llm/opencode-review) — ターミナル型のオープンソースコーディングエージェント。",
        "[goose Review](/ja/power-local-llm/goose-review) — ローカル重視の汎用エージェント。",
        "[little-coder Review](/ja/power-local-llm/little-coder-review) — Piを基盤にした小型モデル向けエージェント。",
        "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi Coding Agent 评测：没有内置权限系统",
  "seoTitle": "Pi Coding Agent 评测：没有内置权限系统",
  "intro": "[Pi](https://pi.dev) 是 Earendil 推出的免费终端编程智能体，采用 MIT 许可证。本文针对 Pi CLI，依据官网、文档、隐私政策和[代码仓库](https://github.com/earendil-works/pi)撰写，查阅日期为 2026年12月25日；PromptQuorum 未安装也未测试过 Pi。",
  "metaDescription": "Pi 以你的用户权限运行，并不会在每次调用工具前请求确认。本文依据官方文档与隐私政策，说明如何接入本地模型、安装方式、数据流向，以及使用前应了解的主要限制。",
  "twitterDescription": "Pi：可扩展的小型终端编程智能体，没有内置权限系统。",
  "audience": "想在终端中使用本地或云端模型的智能体，并希望了解它能访问什么的开发者。",
  "readTime": "阅读约6分钟",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi 编程智能体",
  "targetKeywords": [
    "pi 编程智能体",
    "pi agent 评测",
    "pi.dev",
    "pi ollama",
    "pi 本地模型",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi 是一个可自行扩展的小型终端智能体，既能连接云端服务商，也能连接你本机的模型。** **它以启动它的账户权限运行，隔离措施需要你自己做。**",
  "quickAnswerTop": {
    "zh": {
      "question": "Pi 能用本地模型吗？",
      "answer": "可以。文档介绍了用于 GGUF 文件的 [llama.cpp 路由器](https://docs.earendil.com/pi/latest/llama-cpp)，[模型指南](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)还涵盖 Ollama、LM Studio、vLLM 等兼容服务器。",
      "bullets": [
        "在 macOS、Linux 和 Windows 终端中运行。",
        "MIT 许可证允许分叉和修改。",
        "子智能体和计划模式由扩展实现。"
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
      "label": "安装 Pi 之前",
      "anchor": "before-you-install"
    },
    {
      "label": "Pi 是什么？",
      "anchor": "what-is-pi"
    },
    {
      "label": "获取方式",
      "anchor": "get-it"
    },
    {
      "label": "官方文档列出的功能",
      "anchor": "key-features"
    },
    {
      "label": "数据流与权限",
      "anchor": "privacy"
    },
    {
      "label": "我们无法核实的内容",
      "anchor": "who-should-not-use"
    },
    {
      "label": "竞品与替代方案",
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
          "text": "Pi 是一个精简、可扩展的编程智能体，在终端中读取、修改并运行你项目文件夹里的内容。"
        },
        {
          "type": "plain-terms",
          "text": "你输入任务，由模型决定读哪些文件、运行哪些命令，Pi 用你的账户执行。"
        }
      ],
      "items": [
        "当前版本为 2026年12月21日发布的 1.11.0，12月25日仍有提交，因此没有停更提醒。",
        "权限：没有限制文件、进程、网络或凭据的内置系统。",
        "模型：订阅、API 密钥或本地服务器，通过 `/login` 和 `/model` 选择。",
        "隐私：政策称 Pi 不发送有关你使用情况的遥测数据。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "仅依据项目资料。PromptQuorum 未安装、运行或测量过 Pi。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "安装 Pi 之前",
      "content": "**在布置第一个任务之前，先决定 Pi 可以在哪里操作。**",
      "items": [
        "pi.dev 首页没有突出说明：据[安全指南](https://docs.earendil.com/pi/latest/security)，Pi 不会在每次工具调用前请求批准，扩展和软件包安装程序也拥有相同权限。",
        "更严格的限制需要容器、虚拟机或沙箱；[README](https://github.com/earendil-works/pi) 提到 Gondolin 扩展、Docker 和 OpenShell。",
        "项目信任只控制启动时加载哪些项目内容，指南说明它并不能让这些内容变得安全。",
        "网页、文件和命令输出可能通过提示注入操纵模型，请只提供任务所需的文件和凭据。"
      ],
      "note": "查阅于 2026年12月25日；以上内容 PromptQuorum 均未测试。"
    },
    "overview": {
      "id": "what-is-pi",
      "title": "Pi 是什么？",
      "content": [
        "**Pi 是终端里的智能体框架：给语言模型提供操作文件和 shell 的工具，其余由你塑造。** 可通过扩展、技能、提示模板、主题以及经 npm 或 git 分享的软件包进行定制。",
        "pi.dev 还展示了标注为 alpha 的 Pi Roam，以及用于长时间运行智能体的 Pi Durable。它们是独立产品，本文不作评述。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "获取方式",
      "content": [
        "**Pi 通过终端安装，一行命令即可，没有图形安装程序。**"
      ],
      "columns": [
        "项目",
        "获取途径"
      ],
      "rows": [
        {
          "项目": "macOS、Linux",
          "获取途径": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "项目": "Windows",
          "获取途径": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "项目": "npm",
          "获取途径": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`，需要 Node.js 22.19 或更高版本"
        },
        {
          "项目": "官网",
          "获取途径": "[pi.dev](https://pi.dev)"
        },
        {
          "项目": "隐私政策",
          "获取途径": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "项目": "源代码",
          "获取途径": "[earendil-works/pi](https://github.com/earendil-works/pi)，MIT"
        }
      ],
      "note": "据 README，安装脚本会锁定依赖版本，而 npm 方式不锁定间接依赖。"
    },
    "features": {
      "id": "key-features",
      "title": "官方文档列出的功能",
      "content": [
        "**以下各项均来自项目文档，均未经测试。**"
      ],
      "items": [
        "**云端服务商。** 支持部分订阅登录，也支持多种服务的 API 密钥。",
        "**MCP。** 通过 stdio 或 HTTP 连接 [Model Context Protocol 服务器](https://docs.earendil.com/pi/latest/mcp)。",
        "**脚本化。** 提供 print 与 JSON 模式、RPC 模式和 TypeScript SDK。",
        "**会话。** 按工作目录保存，可稍后继续。",
        "**Android。** 文档提供 Termux 安装指南。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "数据流与权限",
      "content": [
        "**2026年12月21日生效的[隐私政策](https://pi.dev/privacy)称，会话、文件和凭据默认保存在本机，模型请求直接发送给你选择的服务商。** 使用本地服务器时，该服务商就是你自己的机器。",
        "不过 Pi 仍会连接 Earendil 的服务以检查版本、获取发布清单和模型列表，并发送应用版本、操作系统、运行时、CPU 类型，以及像任何网络请求一样的 IP 地址。政策称 `pi --offline` 可关闭启动时的自动检查和模型列表刷新。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "以上是开发方的说明。PromptQuorum 未检查其网络流量。"
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "我们无法核实的内容",
      "items": [
        "**输出质量。** 取决于所接模型；我们没有运行任务。",
        "**离线表现。** 未在断网状态下测试。",
        "**公司所在地。** 所读页面写明公司为 Earendil Inc.，但未写国家。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "竞品与替代方案",
      "columns": [
        "应用",
        "平台",
        "价格 / 许可证",
        "主要区别"
      ],
      "rows": [
        {
          "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费增值 / MIT",
          "主要区别": "支持终端和桌面，并有自家的托管模型服务"
        },
        {
          "应用": "[goose](/zh/power-local-llm/goose-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / Apache-2.0",
          "主要区别": "不限于代码的通用智能体，提供桌面应用和命令行"
        },
        {
          "应用": "[little-coder](/zh/power-local-llm/little-coder-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / Apache-2.0",
          "主要区别": "基于 pi 软件包，针对小型本地模型调优"
        }
      ],
      "note": "请在各项目页面核对许可证和平台；我们没有做过并排测试。"
    },
    "faq": {
      "id": "faq",
      "title": "常见问题",
      "faqs": [
        {
          "q": "Pi 免费吗？",
          "a": "软件以 MIT 许可证免费提供。所接入的云端模型和订阅由各服务商收费。"
        },
        {
          "q": "有子智能体或计划模式吗？",
          "a": "默认没有。README 称可以让 Pi 自己实现，或安装相应软件包。"
        },
        {
          "q": "如何删除已保存的密钥？",
          "a": "对每个服务商执行 `/logout`。政策称删除 Pi 的文件夹即可移除本地数据。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "结论",
      "content": "Pi 适合想要一个可随意改造的小型智能体、并且懂得隔离进程的开发者。代码开放，接入本地模型的方式有文档可查。主要顾虑是缺少权限系统：在工作电脑或存有机密的机器上，应放在容器或虚拟机中使用。PromptQuorum 未测试其编程能力。"
    },
    "sources": {
      "id": "sources",
      "title": "来源",
      "items": [
        "[pi.dev](https://pi.dev/) — 产品页面与安装命令，查阅于 2026年12月25日。",
        "[Pi README](https://github.com/earendil-works/pi) — 功能、隔离方案与许可证，查阅于 2026年12月25日。",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — 权限与项目信任，查阅于 2026年12月25日。",
        "[Pi Privacy Policy](https://pi.dev/privacy) — 数据处理方式，2026年12月21日生效。",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — 本地模型路由器，查阅于 2026年12月25日。",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — 2026年12月21日发布的 1.11.0。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "相关阅读",
      "items": [
        "[OpenCode Review](/zh/power-local-llm/opencode-review) — 另一款开源终端编程智能体。",
        "[goose Review](/zh/power-local-llm/goose-review) — 偏重本地的通用智能体。",
        "[little-coder Review](/zh/power-local-llm/little-coder-review) — 基于 Pi、面向小模型的编程智能体。",
        "[本地 LLM 软件目录](/zh/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "مراجعة Pi Coding Agent: لا نظام أذونات مدمج",
  "seoTitle": "مراجعة Pi Coding Agent: دون أي نظام أذونات مدمج فيه",
  "intro": "[Pi](https://pi.dev) وكيل برمجة مجاني للطرفية من Earendil برخصة MIT. تتناول هذه المراجعة Pi CLI وتستند إلى الموقع والتوثيق وسياسة الخصوصية و[المستودع](https://github.com/earendil-works/pi)، وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Pi ولم تختبرها.",
  "metaDescription": "يعمل Pi بصلاحيات حسابك ولا يطلب موافقة قبل كل استدعاء أداة. نشرح ربط النماذج المحلية وطرق التثبيت وتدفق البيانات وأبرز القيود.",
  "twitterDescription": "Pi: وكيل برمجة صغير وقابل للتوسعة في الطرفية، بلا نظام أذونات مدمج.",
  "audience": "المطورون الذين يريدون وكيلًا في الطرفية بنماذج محلية أو مستضافة ويريدون معرفة ما يمكنه الوصول إليه.",
  "readTime": "6 دقائق للقراءة",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "وكيل البرمجة pi",
  "targetKeywords": [
    "وكيل البرمجة pi",
    "مراجعة pi agent",
    "pi.dev",
    "pi مع ollama",
    "pi نموذج محلي",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi وكيل طرفية صغير توسّعه بنفسك، ويتصل بمزوّدين مستضافين أو بنموذج على جهازك.** **ويعمل بصلاحيات الحساب الذي يشغّله، لذا فالعزل مسؤوليتك.**",
  "quickAnswerTop": {
    "ar": {
      "question": "هل يعمل Pi مع نموذج محلي؟",
      "answer": "نعم. يصف التوثيق [موجّه llama.cpp](https://docs.earendil.com/pi/latest/llama-cpp) لملفات GGUF، ويشمل [دليل النماذج](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) كلًا من Ollama وLM Studio وvLLM وخوادم متوافقة أخرى.",
      "bullets": [
        "يعمل في الطرفية على macOS وLinux وWindows.",
        "تسمح رخصة MIT بالتفرّع والتعديل.",
        "الوكلاء الفرعيون ووضع التخطيط متروكة للإضافات."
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
      "label": "قبل تثبيت Pi",
      "anchor": "before-you-install"
    },
    {
      "label": "ما هو Pi؟",
      "anchor": "what-is-pi"
    },
    {
      "label": "طريقة الحصول عليه",
      "anchor": "get-it"
    },
    {
      "label": "الميزات بحسب توثيق المشروع",
      "anchor": "key-features"
    },
    {
      "label": "تدفق البيانات والأذونات",
      "anchor": "privacy"
    },
    {
      "label": "ما لم نتمكن من التحقق منه",
      "anchor": "who-should-not-use"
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
      "label": "مقالات ذات صلة",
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
          "text": "Pi وكيل برمجة مصغّر وقابل للتوسعة يقرأ ويعدّل وينفّذ داخل مجلد مشروعك من الطرفية."
        },
        {
          "type": "plain-terms",
          "text": "تكتب مهمة، فيقرر النموذج الملفات التي يقرؤها والأوامر التي ينفّذها، ويقوم Pi بذلك بحسابك."
        }
      ],
      "items": [
        "الإصدار الحالي 1.11.0 المنشور في 21 ديسمبر 2026، مع إيداعات في 25 ديسمبر 2026، فلا تحذير من توقف المشروع.",
        "الأذونات: لا نظام مدمج يقيّد الملفات أو العمليات أو الشبكة أو بيانات الاعتماد.",
        "النماذج: اشتراكات أو مفاتيح API أو خوادم محلية عبر `/login` و`/model`.",
        "الخصوصية: تقول السياسة إن Pi لا يرسل بيانات قياس عن استخدامك."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "المعلومات من مصادر المشروع فقط. لم تثبّت PromptQuorum أداة Pi ولم تشغّلها أو تقِس أداءها."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "قبل تثبيت Pi",
      "content": "**حدّد أين يُسمح لـ Pi بالعمل قبل أن تعطيه أول مهمة.**",
      "items": [
        "لا يظهر هذا في واجهة pi.dev: بحسب [دليل الأمان](https://docs.earendil.com/pi/latest/security) لا يطلب Pi موافقة قبل كل استدعاء أداة، وتعمل الإضافات ومثبّتات الحزم بالصلاحيات نفسها.",
        "تتطلب القيود الأقوى حاوية أو آلة افتراضية أو بيئة معزولة؛ ويذكر [ملف README](https://github.com/earendil-works/pi) إضافة Gondolin وDocker وOpenShell.",
        "ثقة المشروع تتحكم فقط بما يُحمَّل عند البدء، ويقول الدليل إنها لا تجعل المحتوى آمنًا.",
        "يمكن لصفحات الويب والملفات ومخرجات الأوامر توجيه النموذج عبر حقن التعليمات، فامنحه الملفات والاعتمادات اللازمة فقط."
      ],
      "note": "قُرئت في 25 ديسمبر 2026؛ ولم تختبر PromptQuorum أيًا من ذلك."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "ما هو Pi؟",
      "content": [
        "**Pi هيكل وكيل للطرفية: يمنح النموذج أدوات على ملفاتك وسطر الأوامر، وأنت تشكّل الباقي.** ويتم التخصيص عبر الإضافات والمهارات وقوالب التعليمات والسمات وحزم تُشارَك عبر npm أو git.",
        "يعرض pi.dev كذلك Pi Roam الموسوم بمرحلة ألفا، وPi Durable للوكلاء طويلة التشغيل. وهما منتجان منفصلان لا تشملهما هذه المراجعة."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "طريقة الحصول عليه",
      "content": [
        "**يُثبَّت Pi من الطرفية بسطر واحد، ولا يوجد مثبّت رسومي.**"
      ],
      "columns": [
        "الخيار",
        "طريقة الحصول"
      ],
      "rows": [
        {
          "الخيار": "macOS وLinux",
          "طريقة الحصول": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "الخيار": "Windows",
          "طريقة الحصول": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "الخيار": "npm",
          "طريقة الحصول": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`، ويتطلب Node.js 22.19 أو أحدث"
        },
        {
          "الخيار": "الموقع الرسمي",
          "طريقة الحصول": "[pi.dev](https://pi.dev)"
        },
        {
          "الخيار": "سياسة الخصوصية",
          "طريقة الحصول": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "الخيار": "الشيفرة المصدرية",
          "طريقة الحصول": "[earendil-works/pi](https://github.com/earendil-works/pi)، MIT"
        }
      ],
      "note": "بحسب README تثبّت سكربتات التثبيت إصدارات الاعتماديات، أما طريق npm فلا يثبّت الاعتماديات غير المباشرة."
    },
    "features": {
      "id": "key-features",
      "title": "الميزات بحسب توثيق المشروع",
      "content": [
        "**كل بند مأخوذ من توثيق المشروع، ولم يُختبر أي منها.**"
      ],
      "items": [
        "**المزوّدون المستضافون.** تسجيل الدخول ببعض الاشتراكات أو مفاتيح API لخدمات كثيرة.",
        "**MCP.** يتصل Pi بـ[خوادم Model Context Protocol](https://docs.earendil.com/pi/latest/mcp) عبر stdio أو HTTP.",
        "**الأتمتة.** وضعا print وJSON ووضع RPC وحزمة تطوير TypeScript.",
        "**الجلسات.** تُحفظ لكل مجلد عمل لمتابعتها لاحقًا.",
        "**Android.** يوجد دليل لـ Termux."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "تدفق البيانات والأذونات",
      "content": [
        "**تنص [سياسة الخصوصية](https://pi.dev/privacy) السارية من 21 ديسمبر 2026 على أن الجلسات والملفات والاعتمادات تبقى على الجهاز افتراضيًا، وأن طلبات النموذج تذهب مباشرة إلى المزوّد الذي تختاره.** ومع خادم محلي يكون المزوّد جهازك.",
        "ومع ذلك يتصل Pi بخدمات Earendil للتحقق من الإصدار وبيان الإصدارات وقائمة النماذج، مرسلًا إصدار التطبيق ونظام التشغيل وبيئة التشغيل ونوع المعالج، وعنوان IP كأي طلب شبكة. وتقول السياسة إن `pi --offline` يوقف الفحوص التلقائية عند البدء وتحديث قائمة النماذج."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "هذه تصريحات المطوّر. لم تفحص PromptQuorum حركة الشبكة."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "ما لم نتمكن من التحقق منه",
      "items": [
        "**جودة النتائج.** تعتمد على النموذج المتصل؛ ولم تُنفَّذ مهام.",
        "**العمل دون اتصال.** لم يُختبر والشبكة مفصولة.",
        "**مقر الشركة.** تذكر الصفحات المقروءة Earendil Inc. دون ذكر دولة."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "المنافسون والبدائل",
      "columns": [
        "التطبيق",
        "المنصات",
        "السعر / الرخصة",
        "الفرق الرئيسي"
      ],
      "rows": [
        {
          "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني مع خطط مدفوعة / MIT",
          "الفرق الرئيسي": "وكيل برمجة للطرفية وسطح المكتب مع عرض خاص لنماذج مستضافة"
        },
        {
          "التطبيق": "[goose](/ar/power-local-llm/goose-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / Apache-2.0",
          "الفرق الرئيسي": "وكيل عام بتطبيق مكتبي وسطر أوامر، لا للبرمجة فقط"
        },
        {
          "التطبيق": "[little-coder](/ar/power-local-llm/little-coder-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / Apache-2.0",
          "الفرق الرئيسي": "مبني على حزمة pi ومضبوط للنماذج المحلية الصغيرة"
        }
      ],
      "note": "تحقق من الرخصة والمنصات في صفحة كل مشروع؛ لم نختبر أيًا منها جنبًا إلى جنب."
    },
    "faq": {
      "id": "faq",
      "title": "الأسئلة الشائعة",
      "faqs": [
        {
          "q": "هل Pi مجاني؟",
          "a": "البرنامج مجاني برخصة MIT. أما النماذج المستضافة والاشتراكات المتصلة فيحاسب عليها مزوّدوها."
        },
        {
          "q": "هل فيه وكلاء فرعيون أو وضع تخطيط؟",
          "a": "ليس افتراضيًا. يقول README إنه يمكنك أن تطلب من Pi بناءها أو تثبيت حزمة لذلك."
        },
        {
          "q": "كيف أحذف المفاتيح المحفوظة؟",
          "a": "نفّذ `/logout` لكل مزوّد. وتقول السياسة إن حذف مجلدات Pi يزيل البيانات المحلية."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "الخلاصة",
      "content": "يناسب Pi المطورين الذين يريدون وكيلًا صغيرًا قابلًا لإعادة التشكيل ويعرفون كيف يعزلون العمليات. الشيفرة مفتوحة وطرق ربط النماذج المحلية موثّقة. وسبب الحذر الأبرز غياب نظام الأذونات: فعلى حاسوب العمل أو جهاز فيه أسرار شغّله داخل حاوية أو آلة افتراضية. لم تختبر PromptQuorum قدرته على البرمجة."
    },
    "sources": {
      "id": "sources",
      "title": "المصادر",
      "items": [
        "[pi.dev](https://pi.dev/) — صفحة المنتج وأوامر التثبيت، قُرئت في 25 ديسمبر 2026.",
        "[Pi README](https://github.com/earendil-works/pi) — الميزات وخيارات العزل والرخصة، قُرئ في 25 ديسمبر 2026.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — الأذونات وثقة المشروع، قُرئ في 25 ديسمبر 2026.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — معالجة البيانات، سارية من 21 ديسمبر 2026.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — موجّه النماذج المحلية، قُرئ في 25 ديسمبر 2026.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — الإصدار 1.11.0 بتاريخ 21 ديسمبر 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "مقالات ذات صلة",
      "items": [
        "[OpenCode Review](/ar/power-local-llm/opencode-review) — وكيل برمجة مفتوح المصدر آخر للطرفية.",
        "[goose Review](/ar/power-local-llm/goose-review) — وكيل عام يركّز على التشغيل المحلي.",
        "[little-coder Review](/ar/power-local-llm/little-coder-review) — وكيل برمجة مبني على Pi للنماذج الصغيرة.",
        "[دليل برمجيات LLM المحلية](/ar/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "Pi 코딩 에이전트 리뷰: 내장 권한 시스템이 없습니다",
  "seoTitle": "Pi 코딩 에이전트 리뷰: 권한 시스템 미내장",
  "intro": "[Pi](https://pi.dev)는 Earendil이 MIT 라이선스로 공개한 터미널용 무료 코딩 에이전트입니다. 이 글은 Pi CLI를 대상으로 공식 사이트, 문서, 개인정보 처리방침, [저장소](https://github.com/earendil-works/pi)를 2026년 12월 25일에 확인해 작성했습니다. PromptQuorum은 Pi를 설치하거나 테스트하지 않았습니다.",
  "metaDescription": "Pi는 사용자 계정 권한으로 동작하며 도구를 실행할 때마다 승인을 묻지 않습니다. 로컬 모델 연결, 설치 방법, 데이터 흐름과 한계를 정리했습니다.",
  "twitterDescription": "Pi: 확장 가능한 작은 터미널 코딩 에이전트. 내장 권한 시스템은 없습니다.",
  "audience": "로컬 또는 호스팅 모델을 쓰는 터미널 에이전트를 찾고, 접근 범위를 알고 싶은 개발자.",
  "readTime": "6분 읽기",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "pi 코딩 에이전트",
  "targetKeywords": [
    "pi 코딩 에이전트",
    "pi agent 리뷰",
    "pi.dev",
    "pi ollama",
    "pi 로컬 모델",
    "earendil pi",
    "pi llama.cpp"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**Pi는 직접 확장해 쓰는 작은 터미널 에이전트로, 호스팅 제공사나 내 컴퓨터의 모델에 연결할 수 있습니다.** **실행한 계정의 권한으로 동작하므로 격리는 사용자의 몫입니다.**",
  "quickAnswerTop": {
    "ko": {
      "question": "Pi는 로컬 모델과 함께 쓸 수 있습니까?",
      "answer": "그렇습니다. 문서에는 GGUF 파일용 [llama.cpp 라우터](https://docs.earendil.com/pi/latest/llama-cpp)가 설명되어 있고, [모델 안내](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)는 Ollama, LM Studio, vLLM 등 호환 서버를 다룹니다.",
      "bullets": [
        "macOS, Linux, Windows 터미널에서 실행됩니다.",
        "MIT 라이선스로 포크와 수정이 가능합니다.",
        "서브 에이전트와 계획 모드는 확장으로 추가합니다."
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
      "label": "Pi 설치 전에",
      "anchor": "before-you-install"
    },
    {
      "label": "Pi란?",
      "anchor": "what-is-pi"
    },
    {
      "label": "받는 방법",
      "anchor": "get-it"
    },
    {
      "label": "공식 문서에 나온 기능",
      "anchor": "key-features"
    },
    {
      "label": "데이터 흐름과 권한",
      "anchor": "privacy"
    },
    {
      "label": "확인하지 못한 사항",
      "anchor": "who-should-not-use"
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
          "text": "Pi는 터미널에서 프로젝트 폴더의 파일을 읽고 고치고 명령을 실행하는 최소 구성의 확장형 코딩 에이전트입니다."
        },
        {
          "type": "plain-terms",
          "text": "작업을 입력하면 모델이 읽을 파일과 실행할 명령을 정하고, Pi가 사용자 계정으로 실행합니다."
        }
      ],
      "items": [
        "최신 버전은 2026년 12월 21일 공개된 1.11.0이며 12월 25일에도 커밋이 있어 업데이트 중단 경고는 없습니다.",
        "권한: 파일, 프로세스, 네트워크, 인증 정보를 제한하는 내장 시스템이 없습니다.",
        "모델: 구독, API 키, 로컬 서버를 `/login`과 `/model`로 선택합니다.",
        "개인정보: 방침에 따르면 Pi는 사용 내역 텔레메트리를 보내지 않습니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "프로젝트 자료만을 근거로 합니다. PromptQuorum은 Pi를 설치, 실행, 측정하지 않았습니다."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Pi 설치 전에",
      "content": "**첫 작업을 맡기기 전에 Pi가 어디까지 움직여도 되는지 정하십시오.**",
      "items": [
        "pi.dev 첫 화면에는 드러나지 않는 점: [안전 안내서](https://docs.earendil.com/pi/latest/security)에 따르면 Pi는 도구 호출마다 승인을 묻지 않으며, 확장과 패키지 설치 프로그램도 같은 권한으로 실행됩니다.",
        "더 강한 제한에는 컨테이너, 가상 머신, 샌드박스가 필요합니다. [README](https://github.com/earendil-works/pi)는 Gondolin 확장, Docker, OpenShell을 안내합니다.",
        "프로젝트 신뢰 설정은 시작할 때 불러올 항목만 통제하며, 그 내용을 안전하게 만들지는 않는다고 안내합니다.",
        "웹페이지, 파일, 명령 출력은 프롬프트 인젝션으로 모델을 유도할 수 있으니 필요한 파일과 인증 정보만 제공하십시오."
      ],
      "note": "2026년 12월 25일 확인. PromptQuorum은 어느 것도 테스트하지 않았습니다."
    },
    "overview": {
      "id": "what-is-pi",
      "title": "Pi란?",
      "content": [
        "**Pi는 터미널용 에이전트 뼈대입니다. 모델에 파일과 셸을 다루는 도구를 주고, 나머지는 사용자가 만들어 갑니다.** 확장, 스킬, 프롬프트 템플릿, 테마, npm이나 git으로 공유하는 패키지로 맞춤 설정합니다.",
        "pi.dev에는 알파로 표시된 Pi Roam과 장시간 실행 에이전트용 Pi Durable도 있습니다. 별도 제품이므로 이 글에서는 다루지 않습니다."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "받는 방법",
      "content": [
        "**Pi는 터미널에서 설치합니다. 한 줄이면 되지만 그래픽 설치 프로그램은 없습니다.**"
      ],
      "columns": [
        "항목",
        "방법"
      ],
      "rows": [
        {
          "항목": "macOS, Linux",
          "방법": "`curl -fsSL https://pi.dev/install.sh | sh`"
        },
        {
          "항목": "Windows",
          "방법": "`powershell -c \"irm https://pi.dev/install.ps1 | iex\"`"
        },
        {
          "항목": "npm",
          "방법": "`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`, Node.js 22.19 이상 필요"
        },
        {
          "항목": "공식 웹사이트",
          "방법": "[pi.dev](https://pi.dev)"
        },
        {
          "항목": "개인정보 처리방침",
          "방법": "[pi.dev/privacy](https://pi.dev/privacy)"
        },
        {
          "항목": "소스 코드",
          "방법": "[earendil-works/pi](https://github.com/earendil-works/pi), MIT"
        }
      ],
      "note": "README에 따르면 설치 스크립트는 의존성 버전을 고정하지만 npm 방식은 간접 의존성을 고정하지 않습니다."
    },
    "features": {
      "id": "key-features",
      "title": "공식 문서에 나온 기능",
      "content": [
        "**아래 항목은 모두 프로젝트 문서의 내용이며 테스트하지 않았습니다.**"
      ],
      "items": [
        "**호스팅 제공사.** 일부 구독 로그인이나 여러 서비스의 API 키를 지원합니다.",
        "**MCP.** stdio 또는 HTTP로 [Model Context Protocol 서버](https://docs.earendil.com/pi/latest/mcp)에 연결합니다.",
        "**자동화.** print·JSON 모드, RPC 모드, TypeScript SDK.",
        "**세션.** 작업 폴더별로 저장되어 나중에 이어서 쓸 수 있습니다.",
        "**Android.** Termux 설치 안내가 있습니다."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "데이터 흐름과 권한",
      "content": [
        "**2026년 12월 21일부터 적용되는 [개인정보 처리방침](https://pi.dev/privacy)은 세션, 파일, 인증 정보가 기본적으로 기기에 남고 모델 요청은 선택한 제공사로 직접 전송된다고 밝힙니다.** 로컬 서버를 쓰면 그 제공사는 내 컴퓨터입니다.",
        "다만 버전 확인, 릴리스 정보, 모델 목록을 위해 Earendil 서비스에 접속하며 앱 버전, 운영체제, 런타임, CPU 종류와 일반 웹 요청처럼 IP 주소가 전달됩니다. `pi --offline`을 쓰면 시작 시 자동 확인과 모델 목록 갱신이 꺼진다고 안내합니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "개발사의 설명입니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "확인하지 못한 사항",
      "items": [
        "**결과 품질.** 연결하는 모델에 따라 다르며 작업을 실행해 보지 않았습니다.",
        "**오프라인 동작.** 네트워크를 끊은 상태는 시험하지 않았습니다.",
        "**회사 소재지.** 확인한 페이지에는 Earendil Inc.만 있고 국가는 없습니다."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "경쟁 제품과 대안",
      "columns": [
        "앱",
        "플랫폼",
        "가격 / 라이선스",
        "주요 차이"
      ],
      "rows": [
        {
          "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "부분 유료 / MIT",
          "주요 차이": "터미널과 데스크톱을 지원하며 자체 호스팅 모델 상품이 있음"
        },
        {
          "앱": "[goose](/ko/power-local-llm/goose-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / Apache-2.0",
          "주요 차이": "코드에 국한되지 않는 범용 에이전트로 데스크톱 앱과 CLI 제공"
        },
        {
          "앱": "[little-coder](/ko/power-local-llm/little-coder-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / Apache-2.0",
          "주요 차이": "pi 패키지를 기반으로 소형 로컬 모델에 맞춰 조정"
        }
      ],
      "note": "라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 없습니다."
    },
    "faq": {
      "id": "faq",
      "title": "자주 묻는 질문",
      "faqs": [
        {
          "q": "Pi는 무료입니까?",
          "a": "소프트웨어는 MIT 라이선스로 무료입니다. 연결하는 호스팅 모델과 구독은 각 제공사가 청구합니다."
        },
        {
          "q": "서브 에이전트나 계획 모드가 있습니까?",
          "a": "기본으로는 없습니다. README는 Pi에게 만들게 하거나 패키지를 설치하라고 안내합니다."
        },
        {
          "q": "저장된 키는 어떻게 지웁니까?",
          "a": "제공사별로 `/logout`을 실행합니다. 방침에 따르면 Pi 폴더를 삭제하면 로컬 데이터가 지워집니다."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "결론",
      "content": "Pi는 마음대로 고칠 수 있는 작은 에이전트를 원하고 프로세스 격리를 할 줄 아는 개발자에게 맞습니다. 코드가 공개되어 있고 로컬 모델 연결 방법도 문서화되어 있습니다. 권한 시스템이 없다는 점은 주의해야 하므로 업무용 PC나 비밀 정보가 있는 장비에서는 컨테이너나 가상 머신 안에서 쓰십시오. 코딩 성능은 확인하지 않았습니다."
    },
    "sources": {
      "id": "sources",
      "title": "출처",
      "items": [
        "[pi.dev](https://pi.dev/) — 제품 페이지와 설치 명령, 2026년 12월 25일 확인.",
        "[Pi README](https://github.com/earendil-works/pi) — 기능, 격리 방법, 라이선스, 2026년 12월 25일 확인.",
        "[Run Pi safely](https://docs.earendil.com/pi/latest/security) — 권한과 프로젝트 신뢰, 2026년 12월 25일 확인.",
        "[Pi Privacy Policy](https://pi.dev/privacy) — 데이터 처리, 2026년 12월 21일 시행.",
        "[llama.cpp guide](https://docs.earendil.com/pi/latest/llama-cpp) — 로컬 모델 라우터, 2026년 12월 25일 확인.",
        "[Release v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) — 2026년 12월 21일 공개 1.11.0."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "관련 글",
      "items": [
        "[OpenCode Review](/ko/power-local-llm/opencode-review) — 또 다른 오픈 소스 터미널 코딩 에이전트.",
        "[goose Review](/ko/power-local-llm/goose-review) — 로컬 중심의 범용 에이전트.",
        "[little-coder Review](/ko/power-local-llm/little-coder-review) — Pi 기반의 소형 모델용 코딩 에이전트.",
        "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
      ]
    }
  }
  },
}
