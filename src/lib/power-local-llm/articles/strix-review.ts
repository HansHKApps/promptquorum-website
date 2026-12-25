// Strix review
// Slug: strix-review
// Sources read 2026-12-25 (no hands-on testing): https://www.strix.ai, https://github.com/usestrix/strix, https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx, https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md, https://github.com/usestrix/strix/releases/tag/v1.8.1, https://github.com/usestrix/strix/issues/1439, https://www.strix.ai/privacy-policy
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://www.strix.ai",
    "nugget": {
      "angle": "the project docs warn that local models often struggle",
      "fact": "The Strix documentation says most local models, especially those under 70B parameters, struggle with its agent tasks and recommends cloud models for critical assessments.",
      "sourceUrl": "https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx",
      "readDate": "2026-12-25"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Review: Its Docs Warn Local Models Often Struggle",
    "seoTitle": "Strix Review: Its Docs Warn Local Models Often Struggle",
    "intro": "[Strix](https://www.strix.ai) is an Apache-2.0 command-line tool in which AI agents run penetration tests against code and web applications. Use it only on systems you own or have explicit written permission to test. This review is based on the official site, the repository and its documentation; PromptQuorum has not installed or tested Strix.",
    "metaDescription": "Strix review: open-source AI penetration testing agents you can point at a local model. What its own docs say about small models, telemetry and setup.",
    "twitterDescription": "Strix runs AI security agents from your terminal. Its own docs warn that many local models struggle. Setup, telemetry and permission rules.",
    "audience": "Developers and security staff who want to test their own applications and need to know whether a local model is enough.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "strix review",
    "targetKeywords": [
      "strix review",
      "strix ai pentest",
      "strix ollama",
      "strix local model",
      "usestrix strix install",
      "strix telemetry",
      "ai penetration testing open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix is an open-source agent tool that tests applications for security flaws from your own computer.** **It can use a local model, but the project warns that many local models do not cope well with its tasks.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Strix work with a local model?",
        "answer": "Yes. The [documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) describes Ollama, LM Studio and other OpenAI-compatible servers. It also says most local models, especially under 70B parameters, struggle with the work.",
        "bullets": [
          "Needs Docker running and a language model.",
          "Telemetry is on by default and can be switched off.",
          "Only for systems you are authorised to test."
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
        "label": "Before You Install Strix",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Strix?",
        "anchor": "what-is-strix"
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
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
            "text": "Strix lets teams of AI agents probe an application for security flaws and try to confirm each finding with a working proof of concept."
          },
          {
            "type": "plain-terms",
            "text": "It behaves like an automated security tester: you name something you own, it tries to find weak spots and writes up what it could show."
          }
        ],
        "items": [
          "Local models: supported, but the docs recommend cloud models for critical assessments.",
          "Setup: a running Docker installation; the first run downloads a sandbox image.",
          "License: Apache-2.0; a paid cloud platform exists alongside it.",
          "Version: 1.8.1 of 11 December 2026; last code update 24 December 2026.",
          "Telemetry: usage data is sent unless `STRIX_TELEMETRY=0` is set."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested Strix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Strix",
        "content": "**Check your model, your permission and the telemetry setting first.**",
        "items": [
          "What the landing page does not lead with: the [local models guide](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) says most local models struggle, and that models under about 30B produce broken tool calls far more often than frontier models.",
          "Ollama setup: the same guide says to raise the context window to at least 16k to 32k and to turn off thinking mode for reasoning models.",
          "A user report: [issue 1439](https://github.com/usestrix/strix/issues/1439), open when read, describes a scan with a local 70B model that ended with no findings filed although sub-agents had found some.",
          "Authorisation: the README says to test only systems you own or have explicit written permission to test, within the agreed scope.",
          "Alternatives: [PentAGI](/power-local-llm/pentagi-review) for a self-hosted web platform, or [garak](/power-local-llm/garak-review) if the target is a language model."
        ],
        "note": "Read on 25 December 2026. The Python package is classified as alpha."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "What Is Strix?",
        "content": [
          "**Strix is a command-line program from OmniSecure, Inc. that directs AI agents inside a sandbox container.** The README describes agents that run code, probe web applications and APIs, and validate findings with proofs of concept. Those are the maker’s statements; PromptQuorum did not check them.",
          "Targets can be a local code folder, a repository or a running application. The documentation lists three scan depths: quick takes minutes, standard about 30 minutes to an hour, and deep, the default, one to four hours."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The command-line tool is free; it needs Docker and a model that you supply.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "Item": "Website",
            "Details": "[strix.ai](https://www.strix.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "[1.8.1, 11 December 2026](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "Item": "Last update",
            "Details": "24 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (covers the cloud platform)"
          }
        ],
        "note": "Releases also carry standalone builds for macOS, Linux and Windows. Installing through pip or pipx needs Python 3.12 or newer."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Sandbox toolkit.** A Kali Linux-based container with common security tools preinstalled.",
          "**Model choice.** Model names follow the LiteLLM format, including local Ollama models.",
          "**Local viewer.** `strix view` shows past runs in a browser dashboard on your machine.",
          "**CI use.** A headless mode and a GitHub Actions example.",
          "**Reports.** Findings with severity and remediation notes, saved to disk."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where your data goes depends on the model.** With a hosted provider, prompts that may contain your code go to that provider. With a local model, the docs say the data stays on your machine.",
          "Separately, the [telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) say Strix sends anonymised usage data to PostHog and Scarf, such as operating system, scan mode, model name and counts of findings, but no targets, code or prompts. Setting `STRIX_TELEMETRY=0` disables it. The company’s [privacy policy](https://www.strix.ai/privacy-policy) covers its cloud platform and has separate terms for that data."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Development teams** testing their own applications before release.",
          "**Security testers** with written authorisation who want a second pass.",
          "**Users with strong hardware or a cloud model budget,** given the model warning."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Not a guarantee.** A clean run does not show that an application is secure.",
          "**Local quality.** No benchmark for local models was run or verified here.",
          "**Some features need an email.** The local viewer asks for a verified address to unlock past runs and email reports.",
          "**Cloud access rules.** The docs say some frontier cloud models require a cyber access programme."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[PentAGI](/power-local-llm/pentagi-review)",
            "Platforms": "Docker",
            "License": "MIT + EULA",
            "Key difference": "A self-hosted web platform with several services instead of a single command"
          },
          {
            "App": "[garak](/power-local-llm/garak-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Tests a language model for weaknesses rather than an application"
          }
        ],
        "note": "These tools differ in scope; none was tested against Strix."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Strix free?",
            "a": "The open-source tool is Apache-2.0 and free. A cloud model bills you separately, and the company also sells a hosted platform."
          },
          {
            "q": "Do I need an API key for Ollama?",
            "a": "The configuration reference says no key is needed for local models."
          },
          {
            "q": "Who is behind Strix?",
            "a": "The company’s legal pages name OmniSecure, Inc., a Delaware corporation with an address in New York."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Strix is a candidate if you want agent-driven testing from a terminal and can give it a capable model. Treat local-only use as an experiment until you have checked its results against a target you know, and never run it without permission."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Strix website](https://www.strix.ai) — official site, read 25 December 2026",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README, licence and authorised-use warning",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — Ollama and LM Studio setup, model warning",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — what usage data is collected and how to opt out",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — current version, 11 December 2026",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — user report on local model results",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — company details and cloud data handling"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PentAGI Review](/power-local-llm/pentagi-review) — a self-hosted agent platform for authorised testing.",
          "[garak Review](/power-local-llm/garak-review) — a scanner for testing language models.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Strix Review: Its Docs Warn Local Models Often Struggle",
      "description": "Strix review: open-source AI penetration testing agents you can point at a local model. What its own docs say about small models, telemetry and setup.",
      "url": "https://www.promptquorum.com/power-local-llm/strix-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Strix",
          "url": "https://www.strix.ai"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/strix-review"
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
          "name": "Strix Review",
          "item": "https://www.promptquorum.com/power-local-llm/strix-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Rezension: Lokale Modelle sind oft überfordert",
    "seoTitle": "Strix Rezension: Lokale Modelle sind oft überfordert",
    "intro": "[Strix](https://www.strix.ai) ist ein Kommandozeilenwerkzeug unter Apache 2.0, bei dem KI-Agenten Penetrationstests gegen Code und Webanwendungen ausführen. Verwenden Sie es nur für Systeme, die Ihnen gehören oder für die Sie eine ausdrückliche schriftliche Erlaubnis haben. Diese Rezension stützt sich auf die offizielle Website, das Repository und die Dokumentation; PromptQuorum hat Strix weder installiert noch getestet.",
    "metaDescription": "Strix Rezension: Open-Source-Agenten für Penetrationstests, auch mit lokalem Modell. Was die Doku zu kleinen Modellen, Telemetrie und Einrichtung sagt.",
    "twitterDescription": "Strix startet KI-Sicherheitsagenten im Terminal. Die eigene Doku warnt: viele lokale Modelle sind überfordert. Einrichtung, Telemetrie, Erlaubnis.",
    "audience": "Entwickler und Sicherheitsverantwortliche, die eigene Anwendungen testen und wissen wollen, ob ein lokales Modell reicht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "strix rezension",
    "targetKeywords": [
      "strix rezension",
      "strix ki pentest",
      "strix ollama",
      "strix lokales modell",
      "strix installieren",
      "strix telemetrie",
      "ki penetrationstest open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix ist ein Open-Source-Werkzeug, mit dem Agenten von Ihrem Rechner aus Anwendungen auf Sicherheitslücken prüfen.** **Ein lokales Modell ist möglich, doch das Projekt warnt, dass viele lokale Modelle mit den Aufgaben schlecht zurechtkommen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Strix mit einem lokalen Modell?",
        "answer": "Ja. Die [Dokumentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) beschreibt Ollama, LM Studio und andere OpenAI-kompatible Server. Sie sagt aber auch, dass die meisten lokalen Modelle, besonders unter 70B Parametern, an der Arbeit scheitern können.",
        "bullets": [
          "Benötigt laufendes Docker und ein Sprachmodell.",
          "Telemetrie ist voreingestellt aktiv und abschaltbar.",
          "Nur für Systeme, die Sie testen dürfen."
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
        "label": "Vor der Installation von Strix",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Strix?",
        "anchor": "what-is-strix"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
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
            "text": "Strix lässt Teams von KI-Agenten eine Anwendung auf Sicherheitslücken untersuchen und jeden Fund mit einem funktionierenden Nachweis bestätigen."
          },
          {
            "type": "plain-terms",
            "text": "Es arbeitet wie ein automatischer Sicherheitsprüfer: Sie nennen etwas, das Ihnen gehört, er sucht Schwachstellen und beschreibt, was er belegen konnte."
          }
        ],
        "items": [
          "Lokale Modelle: unterstützt, die Doku empfiehlt für kritische Prüfungen jedoch Cloud-Modelle.",
          "Einrichtung: ein laufendes Docker; beim ersten Lauf wird ein Sandbox-Image geladen.",
          "Lizenz: Apache 2.0; daneben gibt es eine kostenpflichtige Cloud-Plattform.",
          "Version: 1.8.1 vom 11. Dezember 2026; letztes Code-Update am 24. Dezember 2026.",
          "Telemetrie: Nutzungsdaten werden gesendet, sofern nicht `STRIX_TELEMETRY=0` gesetzt ist."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat Strix weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Strix",
        "content": "**Prüfen Sie zuerst Modell, Erlaubnis und Telemetrie-Einstellung.**",
        "items": [
          "Was die Startseite nicht in den Vordergrund stellt: Laut [Anleitung für lokale Modelle](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) haben die meisten lokalen Modelle Mühe, und Modelle unter etwa 30B liefern weit häufiger fehlerhafte Werkzeugaufrufe als Spitzenmodelle.",
          "Ollama-Einrichtung: Dieselbe Anleitung rät, das Kontextfenster auf mindestens 16k bis 32k zu erhöhen und bei Reasoning-Modellen den Thinking-Modus abzuschalten.",
          "Ein Nutzerbericht: [Issue 1439](https://github.com/usestrix/strix/issues/1439), beim Lesen offen, schildert einen Scan mit lokalem 70B-Modell ohne gespeicherte Funde, obwohl Unteragenten welche hatten.",
          "Berechtigung: Laut README nur Systeme testen, die Ihnen gehören oder für die eine ausdrückliche schriftliche Erlaubnis vorliegt, im vereinbarten Umfang.",
          "Alternativen: [PentAGI](/de/power-local-llm/pentagi-review) als selbst gehostete Web-Plattform oder [garak](/de/power-local-llm/garak-review), wenn das Ziel ein Sprachmodell ist."
        ],
        "note": "Gelesen am 25. Dezember 2026. Das Python-Paket ist als Alpha eingestuft."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Was ist Strix?",
        "content": [
          "**Strix ist ein Kommandozeilenprogramm von OmniSecure, Inc., das KI-Agenten in einem Sandbox-Container steuert.** Laut README führen die Agenten Code aus, untersuchen Webanwendungen und APIs und bestätigen Funde mit Nachweisen. Das sind Herstellerangaben; PromptQuorum hat sie nicht geprüft.",
          "Ziel kann ein lokaler Codeordner, ein Repository oder eine laufende Anwendung sein. Die Dokumentation nennt drei Tiefen: quick dauert Minuten, standard etwa 30 Minuten bis eine Stunde, deep, die Voreinstellung, ein bis vier Stunden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Das Kommandozeilenwerkzeug ist kostenlos; es braucht Docker und ein Modell, das Sie selbst stellen.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Details": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "Punkt": "Website",
            "Details": "[strix.ai](https://www.strix.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "Punkt": "Version",
            "Details": "[1.8.1, 11. Dezember 2026](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "Punkt": "Letztes Update",
            "Details": "24. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (betrifft die Cloud-Plattform)"
          }
        ],
        "note": "Die Releases enthalten auch eigenständige Builds für macOS, Linux und Windows. Die Installation über pip oder pipx benötigt Python 3.12 oder neuer."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "items": [
          "**Sandbox-Werkzeuge.** Ein Container auf Basis von Kali Linux mit gängigen Sicherheitswerkzeugen.",
          "**Modellwahl.** Modellnamen im LiteLLM-Format, auch lokale Ollama-Modelle.",
          "**Lokaler Viewer.** `strix view` zeigt frühere Läufe in einem Browser-Dashboard auf Ihrem Rechner.",
          "**CI-Einsatz.** Ein Modus ohne Oberfläche und ein Beispiel für GitHub Actions.",
          "**Berichte.** Funde mit Schweregrad und Hinweisen zur Behebung, auf der Festplatte gespeichert."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin Ihre Daten gehen, hängt vom Modell ab.** Bei einem gehosteten Anbieter gehen Prompts, die Ihren Code enthalten können, an diesen Anbieter. Bei einem lokalen Modell bleiben die Daten laut Doku auf Ihrem Rechner.",
          "Davon unabhängig sendet Strix laut den [Telemetrie-Hinweisen](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) anonymisierte Nutzungsdaten an PostHog und Scarf, etwa Betriebssystem, Scan-Modus, Modellname und Fundzahlen, aber keine Ziele, keinen Code und keine Prompts. `STRIX_TELEMETRY=0` schaltet das ab. Die [Datenschutzerklärung](https://www.strix.ai/privacy-policy) des Unternehmens behandelt die Cloud-Plattform mit eigenen Regeln für deren Daten."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Entwicklungsteams,** die eigene Anwendungen vor der Veröffentlichung prüfen.",
          "**Sicherheitstester** mit schriftlicher Erlaubnis, die einen zweiten Durchgang wollen.",
          "**Nutzer mit starker Hardware oder Budget für Cloud-Modelle,** wegen der Modellwarnung."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Keine Garantie.** Ein Lauf ohne Funde belegt nicht, dass eine Anwendung sicher ist.",
          "**Lokale Qualität.** Für lokale Modelle wurde hier kein Benchmark ausgeführt oder geprüft.",
          "**Manche Funktionen verlangen eine E-Mail.** Der lokale Viewer verlangt eine bestätigte Adresse, um frühere Läufe freizuschalten und Berichte zu mailen.",
          "**Zugangsregeln für Cloud-Modelle.** Laut Doku setzen manche Spitzenmodelle ein Cyber-Zugangsprogramm voraus."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[PentAGI](/de/power-local-llm/pentagi-review)",
            "Plattformen": "Docker",
            "Lizenz": "MIT + EULA",
            "Wichtigster Unterschied": "Selbst gehostete Web-Plattform mit mehreren Diensten statt eines einzelnen Befehls"
          },
          {
            "App": "[garak](/de/power-local-llm/garak-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Prüft ein Sprachmodell auf Schwächen statt eine Anwendung"
          }
        ],
        "note": "Die Werkzeuge haben unterschiedliche Aufgaben; keines wurde gegen Strix getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Strix kostenlos?",
            "a": "Das Open-Source-Werkzeug steht unter Apache 2.0 und ist kostenlos. Ein Cloud-Modell wird separat abgerechnet, und das Unternehmen verkauft zusätzlich eine gehostete Plattform."
          },
          {
            "q": "Brauche ich für Ollama einen API-Schlüssel?",
            "a": "Laut Konfigurationsreferenz ist für lokale Modelle kein Schlüssel nötig."
          },
          {
            "q": "Wer steht hinter Strix?",
            "a": "Die Rechtstexte nennen OmniSecure, Inc., eine in Delaware eingetragene Gesellschaft mit Anschrift in New York."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Strix kommt infrage, wenn Sie agentengestützte Tests im Terminal wollen und ein leistungsfähiges Modell bereitstellen können. Betrachten Sie reinen Lokalbetrieb als Versuch, bis Sie die Ergebnisse an einem bekannten Ziel geprüft haben, und starten Sie nie ohne Erlaubnis."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Strix website](https://www.strix.ai) — offizielle Website, gelesen am 25. Dezember 2026",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README, Lizenz und Hinweis zur erlaubten Nutzung",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — Einrichtung mit Ollama und LM Studio, Modellwarnung",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — welche Nutzungsdaten erfasst werden und wie man widerspricht",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — aktuelle Version vom 11. Dezember 2026",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — Nutzerbericht zu Ergebnissen mit lokalem Modell",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — Unternehmensangaben und Umgang mit Cloud-Daten"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PentAGI Rezension](/de/power-local-llm/pentagi-review) — selbst gehostete Agentenplattform für genehmigte Tests.",
          "[garak Rezension](/de/power-local-llm/garak-review) — Scanner zum Prüfen von Sprachmodellen.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — das vollständige Verzeichnis lokaler KI-Werkzeuge."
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
    "title": "Avis Strix : les modèles locaux peinent bien souvent",
    "seoTitle": "Avis Strix : les modèles locaux peinent bien souvent",
    "intro": "[Strix](https://www.strix.ai) est un outil en ligne de commande sous licence Apache 2.0 dans lequel des agents IA mènent des tests d’intrusion sur du code et des applications web. N’employez cet outil que sur des systèmes qui vous appartiennent ou pour lesquels vous avez une autorisation écrite explicite. Cet avis repose sur le site officiel, le dépôt et sa documentation ; PromptQuorum n’a ni installé ni testé Strix.",
    "metaDescription": "Avis Strix : agents IA open source de test d’intrusion, avec modèle local possible. Ce que la documentation dit des petits modèles et de la télémétrie.",
    "twitterDescription": "Strix lance des agents de sécurité depuis le terminal. Sa propre documentation prévient : beaucoup de modèles locaux peinent.",
    "audience": "Développeurs et responsables sécurité qui testent leurs propres applications et veulent savoir si un modèle local suffit.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis strix",
    "targetKeywords": [
      "avis strix",
      "strix pentest ia",
      "strix ollama",
      "strix modèle local",
      "installer strix",
      "strix télémétrie",
      "test d’intrusion ia open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix est un outil open source qui fait tester des applications par des agents depuis votre propre ordinateur.** **Un modèle local est possible, mais le projet prévient que beaucoup de modèles locaux s’en sortent mal.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Strix fonctionne-t-il avec un modèle local ?",
        "answer": "Oui. La [documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) décrit Ollama, LM Studio et d’autres serveurs compatibles OpenAI. Elle précise aussi que la plupart des modèles locaux, surtout sous 70B de paramètres, peinent sur ce travail.",
        "bullets": [
          "Nécessite Docker en cours d’exécution et un modèle de langage.",
          "La télémétrie est active par défaut et désactivable.",
          "Réservé aux systèmes que vous êtes autorisé à tester."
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
        "label": "Avant d’installer Strix",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Strix ?",
        "anchor": "what-is-strix"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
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
        "label": "Lectures associées",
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
            "text": "Strix confie à des équipes d’agents IA la recherche de failles dans une application et cherche à confirmer chaque constat par une preuve de concept."
          },
          {
            "type": "plain-terms",
            "text": "Il agit comme un testeur de sécurité automatisé : vous désignez un système qui vous appartient, il cherche les points faibles et rédige ce qu’il a pu démontrer."
          }
        ],
        "items": [
          "Modèles locaux : pris en charge, mais la documentation recommande des modèles cloud pour les évaluations critiques.",
          "Installation : Docker en fonctionnement ; le premier lancement télécharge une image bac à sable.",
          "Licence : Apache 2.0 ; une plateforme cloud payante existe en parallèle.",
          "Version : 1.8.1 du 11 décembre 2026 ; dernière mise à jour du code le 24 décembre 2026.",
          "Télémétrie : des données d’usage sont envoyées sauf si `STRIX_TELEMETRY=0` est défini."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées ci-dessous, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Strix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Strix",
        "content": "**Vérifiez d’abord votre modèle, votre autorisation et le réglage de télémétrie.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : le [guide des modèles locaux](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) indique que la plupart peinent et que les modèles sous environ 30B produisent bien plus souvent des appels d’outils défectueux que les modèles de pointe.",
          "Avec Ollama : le même guide demande de porter la fenêtre de contexte à au moins 16k à 32k et de couper le mode réflexion des modèles de raisonnement.",
          "Retour d’un utilisateur : le [ticket 1439](https://github.com/usestrix/strix/issues/1439), ouvert à la lecture, décrit une analyse avec un modèle local 70B terminée sans constat enregistré alors que des sous-agents en avaient.",
          "Autorisation : le README demande de ne tester que des systèmes qui vous appartiennent ou couverts par une autorisation écrite explicite, dans le périmètre convenu.",
          "Alternatives : [PentAGI](/fr/power-local-llm/pentagi-review) pour une plateforme web auto-hébergée, ou [garak](/fr/power-local-llm/garak-review) si la cible est un modèle de langage."
        ],
        "note": "Lu le 25 décembre 2026. Le paquet Python est classé en version alpha."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Qu’est-ce que Strix ?",
        "content": [
          "**Strix est un programme en ligne de commande d’OmniSecure, Inc. qui dirige des agents IA dans un conteneur bac à sable.** Selon le README, les agents exécutent du code, sondent applications web et API et valident les constats par des preuves de concept. Ce sont les déclarations de l’éditeur, non vérifiées par PromptQuorum.",
          "La cible peut être un dossier de code local, un dépôt ou une application en service. La documentation cite trois profondeurs : quick prend quelques minutes, standard environ 30 minutes à une heure, deep, par défaut, une à quatre heures."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’outil en ligne de commande est gratuit ; il exige Docker et un modèle que vous fournissez.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "Élément": "Site web",
            "Détails": "[strix.ai](https://www.strix.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "Élément": "Version",
            "Détails": "[1.8.1, 11 décembre 2026](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "24 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (concerne la plateforme cloud)"
          }
        ],
        "note": "Les versions publiées contiennent aussi des binaires autonomes pour macOS, Linux et Windows. L’installation via pip ou pipx demande Python 3.12 ou plus récent."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Boîte à outils en bac à sable.** Un conteneur basé sur Kali Linux avec des outils de sécurité courants.",
          "**Choix du modèle.** Noms de modèles au format LiteLLM, y compris des modèles Ollama locaux.",
          "**Visionneuse locale.** `strix view` affiche les analyses passées dans un tableau de bord sur votre machine.",
          "**Intégration continue.** Un mode sans interface et un exemple GitHub Actions.",
          "**Rapports.** Constats avec gravité et pistes de correction, enregistrés sur le disque."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination de vos données dépend du modèle.** Avec un fournisseur hébergé, les requêtes, qui peuvent contenir votre code, lui sont envoyées. Avec un modèle local, la documentation indique que les données restent sur votre machine.",
          "Par ailleurs, les [notes de télémétrie](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) indiquent que Strix envoie des données d’usage anonymisées à PostHog et Scarf (système, mode d’analyse, nom du modèle, nombre de constats), sans cibles, code ni requêtes. `STRIX_TELEMETRY=0` la désactive. La [politique de confidentialité](https://www.strix.ai/privacy-policy) de l’entreprise porte sur sa plateforme cloud, avec ses propres règles."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Équipes de développement** qui testent leurs applications avant publication.",
          "**Testeurs de sécurité** dûment autorisés qui veulent un second passage.",
          "**Utilisateurs disposant d’un matériel puissant ou d’un budget cloud,** vu l’avertissement sur les modèles."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Aucune garantie.** Une analyse sans constat ne prouve pas qu’une application est sûre.",
          "**Qualité en local.** Aucun banc d’essai de modèles locaux n’a été exécuté ni vérifié ici.",
          "**Certaines fonctions demandent un e-mail.** La visionneuse exige une adresse vérifiée pour les analyses passées et l’envoi de rapports.",
          "**Accès aux modèles cloud.** Selon la documentation, certains modèles de pointe exigent un programme d’accès cyber."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[PentAGI](/fr/power-local-llm/pentagi-review)",
            "Plateformes": "Docker",
            "Licence": "MIT + EULA",
            "Différence principale": "Plateforme web auto-hébergée à plusieurs services plutôt qu’une seule commande"
          },
          {
            "Application": "[garak](/fr/power-local-llm/garak-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Teste les faiblesses d’un modèle de langage et non d’une application"
          }
        ],
        "note": "Ces outils n’ont pas le même périmètre ; aucun n’a été comparé à Strix en test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Strix est-il gratuit ?",
            "a": "L’outil open source est sous Apache 2.0 et gratuit. Un modèle cloud est facturé à part et l’entreprise vend aussi une plateforme hébergée."
          },
          {
            "q": "Faut-il une clé API pour Ollama ?",
            "a": "La référence de configuration indique qu’aucune clé n’est requise pour les modèles locaux."
          },
          {
            "q": "Qui est derrière Strix ?",
            "a": "Les pages juridiques désignent OmniSecure, Inc., société du Delaware avec une adresse à New York."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Strix se défend si vous voulez des tests menés par agents depuis un terminal et pouvez lui fournir un modèle capable. Considérez l’usage purement local comme un essai tant que vous n’avez pas vérifié ses résultats sur une cible connue, et ne le lancez jamais sans autorisation."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Strix website](https://www.strix.ai) — site officiel, lu le 25 décembre 2026",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README, licence et avertissement sur l’usage autorisé",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — configuration Ollama et LM Studio, avertissement sur les modèles",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — données d’usage collectées et désactivation",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — version actuelle du 11 décembre 2026",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — retour d’utilisateur sur les modèles locaux",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — informations sur l’entreprise et les données cloud"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur PentAGI](/fr/power-local-llm/pentagi-review) — une plateforme d’agents auto-hébergée pour des tests autorisés.",
          "[Avis sur garak](/fr/power-local-llm/garak-review) — un scanner pour tester des modèles de langage.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Reseña de Strix: los modelos locales suelen sufrir",
    "seoTitle": "Reseña de Strix: los modelos locales suelen sufrir",
    "intro": "[Strix](https://www.strix.ai) es una herramienta de línea de comandos con licencia Apache 2.0 en la que agentes de IA realizan pruebas de penetración sobre código y aplicaciones web. Úsala solo en sistemas propios o con permiso explícito por escrito. Esta reseña se basa en el sitio oficial, el repositorio y su documentación; PromptQuorum no ha instalado ni probado Strix.",
    "metaDescription": "Reseña de Strix: agentes de IA de código abierto para pruebas de penetración, con modelo local. Qué dice la documentación sobre modelos y telemetría.",
    "twitterDescription": "Strix ejecuta agentes de seguridad desde la terminal. Su propia documentación avisa de que muchos modelos locales sufren.",
    "audience": "Desarrolladores y responsables de seguridad que prueban sus propias aplicaciones y quieren saber si basta un modelo local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña strix",
    "targetKeywords": [
      "reseña strix",
      "strix pentest ia",
      "strix ollama",
      "strix modelo local",
      "instalar strix",
      "strix telemetría",
      "pruebas de penetración ia código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix es una herramienta de código abierto en la que agentes revisan aplicaciones en busca de fallos desde tu propio equipo.** **Admite un modelo local, pero el proyecto advierte de que muchos modelos locales no rinden bien en sus tareas.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Strix con un modelo local?",
        "answer": "Sí. La [documentación](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) describe Ollama, LM Studio y otros servidores compatibles con OpenAI. También dice que la mayoría de los modelos locales, sobre todo por debajo de 70B parámetros, tienen dificultades.",
        "bullets": [
          "Necesita Docker en marcha y un modelo de lenguaje.",
          "La telemetría viene activada y se puede desactivar.",
          "Solo para sistemas que estés autorizado a probar."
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
        "label": "Antes de instalar Strix",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Strix?",
        "anchor": "what-is-strix"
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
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
            "text": "Strix pone equipos de agentes de IA a buscar fallos de seguridad en una aplicación e intenta confirmar cada hallazgo con una prueba de concepto."
          },
          {
            "type": "plain-terms",
            "text": "Funciona como un probador de seguridad automático: indicas algo tuyo, busca puntos débiles y redacta lo que pudo demostrar."
          }
        ],
        "items": [
          "Modelos locales: compatibles, pero la documentación recomienda modelos en la nube para evaluaciones críticas.",
          "Instalación: Docker en marcha; la primera ejecución descarga una imagen de entorno aislado.",
          "Licencia: Apache 2.0; además existe una plataforma en la nube de pago.",
          "Versión: 1.8.1 del 11 de diciembre de 2026; última actualización de código el 24 de diciembre de 2026.",
          "Telemetría: se envían datos de uso salvo que se defina `STRIX_TELEMETRY=0`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las fuentes citadas abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Strix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Strix",
        "content": "**Comprueba primero tu modelo, tu permiso y el ajuste de telemetría.**",
        "items": [
          "Lo que la portada no destaca: la [guía de modelos locales](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) dice que la mayoría tiene dificultades y que los modelos de menos de unos 30B fallan mucho más al llamar herramientas que los modelos punteros.",
          "Con Ollama: la misma guía pide ampliar la ventana de contexto a 16k–32k como mínimo y desactivar el modo de pensamiento en modelos de razonamiento.",
          "Informe de un usuario: la [incidencia 1439](https://github.com/usestrix/strix/issues/1439), abierta al leerla, describe un análisis con un modelo local de 70B que terminó sin hallazgos registrados aunque los subagentes tenían algunos.",
          "Autorización: el README pide probar solo sistemas propios o con permiso explícito por escrito, dentro del alcance acordado.",
          "Alternativas: [PentAGI](/es/power-local-llm/pentagi-review) como plataforma web autoalojada, o [garak](/es/power-local-llm/garak-review) si el objetivo es un modelo de lenguaje."
        ],
        "note": "Leído el 25 de diciembre de 2026. El paquete de Python está clasificado como alfa."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "¿Qué es Strix?",
        "content": [
          "**Strix es un programa de línea de comandos de OmniSecure, Inc. que dirige agentes de IA dentro de un contenedor aislado.** Según el README, los agentes ejecutan código, examinan aplicaciones web y API y validan los hallazgos con pruebas de concepto. Son afirmaciones del fabricante que PromptQuorum no ha comprobado.",
          "El objetivo puede ser una carpeta de código local, un repositorio o una aplicación en funcionamiento. La documentación indica tres niveles: quick tarda minutos, standard entre 30 minutos y una hora, y deep, el predeterminado, de una a cuatro horas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La herramienta de línea de comandos es gratuita; necesita Docker y un modelo que aportas tú.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[strix.ai](https://www.strix.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "Elemento": "Versión",
            "Detalles": "[1.8.1, 11 de diciembre de 2026](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "Elemento": "Última actualización",
            "Detalles": "24 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (cubre la plataforma en la nube)"
          }
        ],
        "note": "Las versiones publicadas incluyen además ejecutables para macOS, Linux y Windows. La instalación con pip o pipx requiere Python 3.12 o superior."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Herramientas aisladas.** Un contenedor basado en Kali Linux con utilidades de seguridad habituales.",
          "**Elección de modelo.** Nombres en formato LiteLLM, incluidos modelos locales de Ollama.",
          "**Visor local.** `strix view` muestra ejecuciones anteriores en un panel en tu equipo.",
          "**Uso en CI.** Un modo sin interfaz y un ejemplo para GitHub Actions.",
          "**Informes.** Hallazgos con gravedad y notas de corrección, guardados en disco."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El destino de tus datos depende del modelo.** Con un proveedor alojado, las peticiones, que pueden contener tu código, van a ese proveedor. Con un modelo local, la documentación dice que los datos se quedan en tu equipo.",
          "Aparte, las [notas de telemetría](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) indican que Strix envía datos de uso anónimos a PostHog y Scarf, como sistema, modo de análisis, nombre del modelo y número de hallazgos, pero no objetivos, código ni peticiones. `STRIX_TELEMETRY=0` lo desactiva. La [política de privacidad](https://www.strix.ai/privacy-policy) de la empresa cubre su plataforma en la nube, con reglas propias."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos de desarrollo** que prueban sus aplicaciones antes de publicarlas.",
          "**Especialistas en seguridad** con autorización escrita que quieren una segunda pasada.",
          "**Usuarios con buen hardware o presupuesto para la nube,** dada la advertencia sobre modelos."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Sin garantías.** Un análisis sin hallazgos no demuestra que una aplicación sea segura.",
          "**Calidad local.** Aquí no se ejecutó ni verificó ninguna comparativa de modelos locales.",
          "**Algunas funciones piden correo.** El visor exige una dirección verificada para ver ejecuciones anteriores y enviar informes.",
          "**Acceso a modelos en la nube.** Según la documentación, algunos modelos punteros exigen un programa de acceso de ciberseguridad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[PentAGI](/es/power-local-llm/pentagi-review)",
            "Plataformas": "Docker",
            "Licencia": "MIT + EULA",
            "Diferencia principal": "Plataforma web autoalojada con varios servicios en lugar de un solo comando"
          },
          {
            "Aplicación": "[garak](/es/power-local-llm/garak-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Prueba las debilidades de un modelo de lenguaje, no de una aplicación"
          }
        ],
        "note": "Estas herramientas tienen alcances distintos; ninguna se probó frente a Strix."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Strix es gratis?",
            "a": "La herramienta de código abierto es Apache 2.0 y gratuita. Un modelo en la nube se factura aparte y la empresa vende además una plataforma alojada."
          },
          {
            "q": "¿Necesito una clave API para Ollama?",
            "a": "La referencia de configuración dice que los modelos locales no requieren clave."
          },
          {
            "q": "¿Quién está detrás de Strix?",
            "a": "Las páginas legales nombran a OmniSecure, Inc., una sociedad de Delaware con dirección en Nueva York."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Strix merece atención si quieres pruebas dirigidas por agentes desde la terminal y puedes darle un modelo capaz. Trata el uso solo local como un experimento hasta comprobar sus resultados en un objetivo conocido, y no lo ejecutes nunca sin permiso."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Strix website](https://www.strix.ai) — sitio oficial, leído el 25 de diciembre de 2026",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README, licencia y aviso de uso autorizado",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — configuración de Ollama y LM Studio, aviso sobre modelos",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — qué datos de uso se recogen y cómo desactivarlo",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — versión actual del 11 de diciembre de 2026",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — informe de usuario sobre modelos locales",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — datos de la empresa y tratamiento en la nube"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de PentAGI](/es/power-local-llm/pentagi-review) — una plataforma de agentes autoalojada para pruebas autorizadas.",
          "[Reseña de garak](/es/power-local-llm/garak-review) — un escáner para probar modelos de lenguaje.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Análise do Strix: modelos locais costumam sofrer",
    "seoTitle": "Análise do Strix: modelos locais costumam sofrer",
    "intro": "O [Strix](https://www.strix.ai) é uma ferramenta de linha de comando sob Apache 2.0 em que agentes de IA fazem testes de intrusão em código e aplicações web. Use somente em sistemas seus ou com autorização explícita por escrito. Esta análise se baseia no site oficial, no repositório e na documentação; a PromptQuorum não instalou nem testou o Strix.",
    "metaDescription": "Análise do Strix: agentes de IA open source para testes de intrusão, com modelo local. O que a documentação diz sobre modelos pequenos e telemetria.",
    "twitterDescription": "O Strix roda agentes de segurança no terminal. A própria documentação avisa que muitos modelos locais sofrem com as tarefas.",
    "audience": "Desenvolvedores e equipes de segurança que testam as próprias aplicações e querem saber se um modelo local basta.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise strix",
    "targetKeywords": [
      "análise strix",
      "strix pentest ia",
      "strix ollama",
      "strix modelo local",
      "instalar strix",
      "strix telemetria",
      "teste de intrusão com ia open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Strix é uma ferramenta open source em que agentes procuram falhas de segurança em aplicações a partir do seu computador.** **Ele aceita um modelo local, mas o projeto avisa que muitos modelos locais não dão conta bem das tarefas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Strix funciona com um modelo local?",
        "answer": "Sim. A [documentação](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) descreve Ollama, LM Studio e outros servidores compatíveis com OpenAI. Ela também diz que a maioria dos modelos locais, principalmente abaixo de 70B de parâmetros, tem dificuldade.",
        "bullets": [
          "Exige Docker em execução e um modelo de linguagem.",
          "A telemetria vem ligada e pode ser desligada.",
          "Apenas para sistemas que você tem autorização para testar."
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
        "label": "Antes de instalar o Strix",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Strix?",
        "anchor": "what-is-strix"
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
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
            "text": "O Strix coloca equipes de agentes de IA para procurar falhas em uma aplicação e tenta confirmar cada achado com uma prova de conceito."
          },
          {
            "type": "plain-terms",
            "text": "Ele age como um testador de segurança automático: você indica algo seu, ele procura pontos fracos e relata o que conseguiu demonstrar."
          }
        ],
        "items": [
          "Modelos locais: compatíveis, mas a documentação recomenda modelos na nuvem para avaliações críticas.",
          "Instalação: Docker em execução; a primeira execução baixa uma imagem de sandbox.",
          "Licença: Apache 2.0; há também uma plataforma paga na nuvem.",
          "Versão: 1.8.1 de 11 de dezembro de 2026; última atualização de código em 24 de dezembro de 2026.",
          "Telemetria: dados de uso são enviados, a menos que se defina `STRIX_TELEMETRY=0`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Strix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Strix",
        "content": "**Confira antes o modelo, a autorização e o ajuste de telemetria.**",
        "items": [
          "O que a página inicial não destaca: o [guia de modelos locais](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) diz que a maioria tem dificuldade e que modelos abaixo de cerca de 30B erram muito mais nas chamadas de ferramentas que os modelos de ponta.",
          "Com Ollama: o mesmo guia pede ampliar a janela de contexto para pelo menos 16k a 32k e desligar o modo de pensamento em modelos de raciocínio.",
          "Relato de usuário: a [issue 1439](https://github.com/usestrix/strix/issues/1439), aberta na leitura, descreve uma varredura com modelo local de 70B que terminou sem achados registrados, embora subagentes tivessem alguns.",
          "Autorização: o README pede que se testem apenas sistemas próprios ou com permissão explícita por escrito, dentro do escopo combinado.",
          "Alternativas: [PentAGI](/pt/power-local-llm/pentagi-review) como plataforma web auto-hospedada, ou [garak](/pt/power-local-llm/garak-review) se o alvo for um modelo de linguagem."
        ],
        "note": "Lido em 25 de dezembro de 2026. O pacote Python está classificado como alfa."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "O que é o Strix?",
        "content": [
          "**O Strix é um programa de linha de comando da OmniSecure, Inc. que dirige agentes de IA dentro de um contêiner isolado.** Segundo o README, os agentes executam código, examinam aplicações web e APIs e validam achados com provas de conceito. São afirmações do fabricante, não verificadas pela PromptQuorum.",
          "O alvo pode ser uma pasta de código local, um repositório ou uma aplicação no ar. A documentação cita três níveis: quick leva minutos, standard cerca de 30 minutos a uma hora, e deep, o padrão, de uma a quatro horas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A ferramenta de linha de comando é gratuita; exige Docker e um modelo fornecido por você.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "Item": "Site",
            "Detalhes": "[strix.ai](https://www.strix.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "Item": "Versão",
            "Detalhes": "[1.8.1, 11 de dezembro de 2026](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "24 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (trata da plataforma na nuvem)"
          }
        ],
        "note": "As versões publicadas também trazem executáveis para macOS, Linux e Windows. A instalação via pip ou pipx exige Python 3.12 ou mais recente."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Ferramentas em sandbox.** Um contêiner baseado em Kali Linux com utilitários de segurança comuns.",
          "**Escolha do modelo.** Nomes no formato LiteLLM, incluindo modelos locais do Ollama.",
          "**Visualizador local.** `strix view` mostra execuções anteriores em um painel na sua máquina.",
          "**Uso em CI.** Um modo sem interface e um exemplo para GitHub Actions.",
          "**Relatórios.** Achados com gravidade e notas de correção, salvos em disco."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O destino dos seus dados depende do modelo.** Com um provedor hospedado, os prompts, que podem conter seu código, vão para ele. Com um modelo local, a documentação diz que os dados ficam na sua máquina.",
          "Além disso, as [notas de telemetria](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) informam que o Strix envia dados de uso anonimizados ao PostHog e ao Scarf, como sistema, modo de varredura, nome do modelo e contagem de achados, mas não alvos, código nem prompts. `STRIX_TELEMETRY=0` desliga o envio. A [política de privacidade](https://www.strix.ai/privacy-policy) da empresa trata da plataforma na nuvem, com regras próprias."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Times de desenvolvimento** que testam as próprias aplicações antes do lançamento.",
          "**Profissionais de segurança** com autorização escrita que querem uma segunda passada.",
          "**Usuários com hardware forte ou orçamento para nuvem,** dado o aviso sobre modelos."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Sem garantia.** Uma execução sem achados não prova que a aplicação é segura.",
          "**Qualidade local.** Nenhum benchmark de modelos locais foi executado ou verificado aqui.",
          "**Alguns recursos pedem e-mail.** O visualizador exige um endereço verificado para liberar execuções antigas e enviar relatórios.",
          "**Acesso a modelos na nuvem.** Segundo a documentação, alguns modelos de ponta exigem um programa de acesso de segurança."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[PentAGI](/pt/power-local-llm/pentagi-review)",
            "Plataformas": "Docker",
            "Licença": "MIT + EULA",
            "Principal diferença": "Plataforma web auto-hospedada com vários serviços em vez de um único comando"
          },
          {
            "Aplicativo": "[garak](/pt/power-local-llm/garak-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Testa fraquezas de um modelo de linguagem, não de uma aplicação"
          }
        ],
        "note": "As ferramentas têm escopos diferentes; nenhuma foi testada contra o Strix."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Strix é gratuito?",
            "a": "A ferramenta open source é Apache 2.0 e gratuita. Um modelo na nuvem é cobrado à parte, e a empresa vende também uma plataforma hospedada."
          },
          {
            "q": "Preciso de chave de API para o Ollama?",
            "a": "A referência de configuração diz que modelos locais não exigem chave."
          },
          {
            "q": "Quem está por trás do Strix?",
            "a": "As páginas legais citam a OmniSecure, Inc., empresa de Delaware com endereço em Nova York."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Strix vale a atenção se você quer testes conduzidos por agentes no terminal e pode oferecer um modelo capaz. Trate o uso apenas local como experimento até conferir os resultados em um alvo conhecido, e nunca o execute sem autorização."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Strix website](https://www.strix.ai) — site oficial, lido em 25 de dezembro de 2026",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README, licença e aviso de uso autorizado",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — configuração com Ollama e LM Studio, aviso sobre modelos",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — quais dados de uso são coletados e como desativar",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — versão atual de 11 de dezembro de 2026",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — relato de usuário sobre modelos locais",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — dados da empresa e tratamento na nuvem"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do PentAGI](/pt/power-local-llm/pentagi-review) — plataforma de agentes auto-hospedada para testes autorizados.",
          "[Análise do garak](/pt/power-local-llm/garak-review) — scanner para testar modelos de linguagem.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Strixレビュー：ローカルモデルは苦戦しがちと公式",
    "seoTitle": "Strixレビュー：ローカルモデルは苦戦しがちと公式",
    "intro": "[Strix](https://www.strix.ai)は、AIエージェントがコードやWebアプリケーションへのペネトレーションテストを行う、Apache 2.0ライセンスのコマンドラインツールです。自分が所有するシステムか、書面で明確な許可を得たシステムにのみ使ってください。このレビューは公式サイト、リポジトリ、ドキュメントに基づくもので、PromptQuorumはStrixのインストールもテストもしていません。",
    "metaDescription": "Strixレビュー：ローカルモデルも使えるオープンソースのAI侵入テストツール。公式ドキュメントが示す小型モデルの注意点、テレメトリ、導入条件を整理します。",
    "twitterDescription": "Strixは端末から動くAIセキュリティエージェント。公式ドキュメントは多くのローカルモデルが苦戦すると注意しています。",
    "audience": "自分のアプリケーションを検査したく、ローカルモデルで足りるかを知りたい開発者とセキュリティ担当者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "strix レビュー",
    "targetKeywords": [
      "strix レビュー",
      "strix ペンテスト",
      "strix ollama",
      "strix ローカルモデル",
      "strix インストール",
      "strix テレメトリ",
      "AI ペネトレーションテスト OSS"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strixは、手元のコンピュータからエージェントにアプリのセキュリティ上の欠陥を調べさせるオープンソースツールです。** **ローカルモデルも使えますが、多くのローカルモデルはこの作業をうまくこなせないとプロジェクト自身が注意しています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Strixはローカルモデルで動きますか？",
        "answer": "はい。[ドキュメント](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)にはOllama、LM Studio、OpenAI互換サーバーの手順があります。ただし、特に70Bパラメータ未満の多くのローカルモデルは苦戦するとも書かれています。",
        "bullets": [
          "起動中のDockerと言語モデルが必要です。",
          "テレメトリは初期状態で有効で、無効化できます。",
          "テストを許可されたシステム専用です。"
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
        "label": "Strixをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Strixとは",
        "anchor": "what-is-strix"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "限界と確認できなかった点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替ツール",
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
        "label": "情報源",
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
            "text": "Strixは複数のAIエージェントにアプリの脆弱性を探させ、見つけた点を実証コードで確認しようとします。"
          },
          {
            "type": "plain-terms",
            "text": "自動のセキュリティ担当者のようなもので、自分の対象を指定すると弱点を探し、実証できた内容をまとめます。"
          }
        ],
        "items": [
          "ローカルモデル：対応しますが、重要な評価にはクラウドモデルが推奨されています。",
          "導入：Dockerが必要で、初回実行時にサンドボックス用イメージを取得します。",
          "ライセンス：Apache 2.0。別に有料のクラウド版があります。",
          "バージョン：1.8.1（2026年12月11日）。最終コード更新は2026年12月24日。",
          "テレメトリ：`STRIX_TELEMETRY=0`を設定しない限り利用データが送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは下記の情報源（2026年12月25日確認）に基づきます。PromptQuorumはStrixをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Strixをインストールする前に",
        "content": "**先にモデル、許可、テレメトリ設定を確認してください。**",
        "items": [
          "トップページが前面に出していない点：[ローカルモデルの手引き](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)は多くのローカルモデルが苦戦し、約30B未満では最先端モデルより壊れたツール呼び出しがずっと多いと述べています。",
          "Ollamaの設定：同じ手引きは、コンテキスト長を16k〜32k以上にし、推論モデルの思考モードを切るよう求めています。",
          "利用者の報告：[issue 1439](https://github.com/usestrix/strix/issues/1439)（確認時点で未解決）では、ローカル70Bモデルの検査が、下位エージェントに発見があったのに記録ゼロで終わったとされています。",
          "許可：READMEは、所有するか書面で明確に許可されたシステムを、合意した範囲内でのみ検査するよう求めています。",
          "代替：自前ホストのWeb基盤なら[PentAGI](/ja/power-local-llm/pentagi-review)、対象が言語モデルなら[garak](/ja/power-local-llm/garak-review)です。"
        ],
        "note": "2026年12月25日に確認。Pythonパッケージはアルファ版に分類されています。"
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Strixとは",
        "content": [
          "**Strixは、OmniSecure, Inc.のコマンドラインプログラムで、サンドボックスコンテナ内のAIエージェントを指揮します。** READMEによれば、エージェントはコードを実行し、WebアプリやAPIを調べ、発見を実証コードで検証します。これは開発元の説明で、PromptQuorumは確認していません。",
          "対象にはローカルのコードフォルダ、リポジトリ、稼働中のアプリを指定できます。ドキュメントの深さは3段階で、quickは数分、standardは約30分〜1時間、初期設定のdeepは1〜4時間です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**コマンドラインツールは無料です。Dockerと、自分で用意するモデルが必要です。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "項目": "公式サイト",
            "内容": "[strix.ai](https://www.strix.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[1.8.1（2026年12月11日）](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月24日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy)（クラウド版が対象）"
          }
        ],
        "note": "リリースにはmacOS、Linux、Windows向けの単体ビルドもあります。pipやpipxでの導入にはPython 3.12以降が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**サンドボックス内の道具。** Kali Linuxベースのコンテナに一般的なセキュリティツールが入っています。",
          "**モデル選択。** LiteLLM形式のモデル名で、ローカルのOllamaモデルも指定できます。",
          "**ローカルビューア。** `strix view`で過去の実行を手元のブラウザ画面に表示します。",
          "**CI利用。** 画面なしモードとGitHub Actionsの例があります。",
          "**レポート。** 深刻度と対処の説明つきの結果がディスクに保存されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**データの行き先はモデル次第です。** クラウド事業者を使うと、コードを含み得るプロンプトがその事業者に送られます。ローカルモデルならデータは手元に残るとドキュメントは述べています。",
          "これとは別に、[テレメトリの説明](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md)によると、StrixはOS、検査モード、モデル名、発見件数などの匿名利用データをPostHogとScarfに送りますが、対象、コード、プロンプトは送りません。`STRIX_TELEMETRY=0`で無効にできます。同社の[プライバシーポリシー](https://www.strix.ai/privacy-policy)はクラウド版を対象とし、そのデータには別の定めがあります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**公開前に自社アプリを検査したい開発チーム。**",
          "**書面の許可を持ち、二次確認をしたいセキュリティ担当者。**",
          "**モデルの注意点を踏まえ、強力なハードかクラウド予算がある人。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限界と確認できなかった点",
        "items": [
          "**保証ではありません。** 何も出なくてもアプリが安全とは言えません。",
          "**ローカル性能。** ここではローカルモデルの比較測定を行っていません。",
          "**メールが必要な機能。** ビューアで過去の実行の閲覧やレポート送信には確認済みアドレスが必要です。",
          "**クラウドモデルの条件。** 一部の最先端モデルはサイバー向けの利用プログラムが必要とされています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[PentAGI](/ja/power-local-llm/pentagi-review)",
            "対応OS": "Docker",
            "ライセンス": "MIT + EULA",
            "主な違い": "単一コマンドではなく、複数サービスからなる自前ホストのWeb基盤"
          },
          {
            "アプリ": "[garak](/ja/power-local-llm/garak-review)",
            "対応OS": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "アプリではなく言語モデルの弱点を検査"
          }
        ],
        "note": "用途が異なり、いずれもStrixと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Strixは無料ですか？",
            "a": "オープンソース版はApache 2.0で無料です。クラウドモデルは別料金で、同社はホスト型の有料サービスも提供しています。"
          },
          {
            "q": "OllamaにAPIキーは必要ですか？",
            "a": "設定リファレンスには、ローカルモデルにキーは不要と書かれています。"
          },
          {
            "q": "運営元はどこですか？",
            "a": "法務ページはOmniSecure, Inc.（デラウェア州法人、ニューヨークの住所）を記載しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "端末からのエージェント型テストを求め、十分な性能のモデルを用意できるなら候補になります。ローカルのみの利用は、既知の対象で結果を確かめるまで試験的と考え、許可なしには実行しないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Strix website](https://www.strix.ai) — 公式サイト、2026年12月25日確認",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README、ライセンス、許可された利用の注意",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — OllamaとLM Studioの設定、モデルの注意",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — 収集される利用データと無効化の方法",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — 現行版（2026年12月11日）",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — ローカルモデルの結果に関する利用者報告",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — 企業情報とクラウドのデータの扱い"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PentAGIレビュー](/ja/power-local-llm/pentagi-review) — 許可されたテスト向けの自前ホスト型エージェント基盤。",
          "[garakレビュー](/ja/power-local-llm/garak-review) — 言語モデルを検査するスキャナー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合一覧。"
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
    "title": "Strix 评测：官方文档提醒本地模型常常难以胜任",
    "seoTitle": "Strix 评测：官方文档提醒本地模型常常难以胜任",
    "intro": "[Strix](https://www.strix.ai) 是一款 Apache 2.0 许可的命令行工具，由 AI 智能体对代码和 Web 应用执行渗透测试。请只在自己拥有或已获得明确书面授权的系统上使用。本评测依据官网、代码仓库和官方文档撰写，PromptQuorum 未安装也未测试 Strix。",
    "metaDescription": "Strix 评测：可接本地模型的开源 AI 渗透测试工具。整理官方文档对小模型的提醒、默认开启的遥测、Docker 环境要求与授权使用条件。",
    "twitterDescription": "Strix 在终端里运行 AI 安全智能体。官方文档提醒：很多本地模型难以胜任。",
    "audience": "想检测自己应用、并想知道本地模型是否够用的开发者和安全人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "strix 评测",
    "targetKeywords": [
      "strix 评测",
      "strix 渗透测试",
      "strix ollama",
      "strix 本地模型",
      "strix 安装",
      "strix 遥测",
      "开源 AI 渗透测试"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix 是一款开源工具，让智能体在你自己的电脑上检查应用的安全漏洞。** **它支持本地模型，但项目方提醒，许多本地模型难以胜任这类任务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Strix 能用本地模型吗？",
        "answer": "可以。[官方文档](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)介绍了 Ollama、LM Studio 及其他兼容 OpenAI 的服务器，同时指出多数本地模型（尤其参数量低于 70B 的）在这类工作上表现吃力。",
        "bullets": [
          "需要运行中的 Docker 和一个语言模型。",
          "遥测默认开启，可以关闭。",
          "仅限用于获授权测试的系统。"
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
        "label": "安装 Strix 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Strix？",
        "anchor": "what-is-strix"
      },
      {
        "label": "如何获取",
        "anchor": "get-it"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未能核实的内容",
        "anchor": "limits"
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
            "text": "Strix 让多个 AI 智能体查找应用中的安全漏洞，并尝试用概念验证确认每项发现。"
          },
          {
            "type": "plain-terms",
            "text": "它像一个自动化安全测试员：你指定自己的目标，它寻找薄弱点并写出能够证实的内容。"
          }
        ],
        "items": [
          "本地模型：支持，但文档建议重要评估使用云端模型。",
          "安装：需要 Docker，首次运行会下载沙箱镜像。",
          "许可：Apache 2.0；另有付费云平台。",
          "版本：1.8.1（2026年12月11日）；最近代码更新为2026年12月24日。",
          "遥测：除非设置 `STRIX_TELEMETRY=0`，否则会发送使用数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据下列资料（2026年12月25日查阅）。PromptQuorum 未安装也未测试 Strix。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Strix 之前",
        "content": "**请先确认模型、授权和遥测设置。**",
        "items": [
          "首页没有重点说明的内容：[本地模型指南](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)称多数本地模型吃力，约 30B 以下的模型出现错误工具调用的情况远多于前沿模型。",
          "Ollama 设置：同一指南要求把上下文窗口提高到至少 16k–32k，并关闭推理模型的思考模式。",
          "用户反馈：[issue 1439](https://github.com/usestrix/strix/issues/1439)（查阅时未关闭）称，使用本地 70B 模型扫描，子智能体有发现，最终却没有记录任何结果。",
          "授权：README 要求仅测试自己拥有或获明确书面许可的系统，且不超出约定范围。",
          "替代方案：想要自托管 Web 平台可看 [PentAGI](/zh/power-local-llm/pentagi-review)；测试对象是语言模型可看 [garak](/zh/power-local-llm/garak-review)。"
        ],
        "note": "2026年12月25日查阅。该 Python 包被标注为 alpha 阶段。"
      },
      "overview": {
        "id": "what-is-strix",
        "title": "什么是 Strix？",
        "content": [
          "**Strix 是 OmniSecure, Inc. 的命令行程序，在沙箱容器中指挥 AI 智能体。** README 称智能体会运行代码、探测 Web 应用和 API，并用概念验证确认发现。这是厂商说法，PromptQuorum 未作核实。",
          "目标可以是本地代码目录、代码仓库或运行中的应用。文档列出三种深度：quick 只需几分钟，standard 约30分钟到1小时，默认的 deep 为1到4小时。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取",
        "content": [
          "**命令行工具免费，需要 Docker 和自行提供的模型。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "项目": "官网",
            "说明": "[strix.ai](https://www.strix.ai)"
          },
          {
            "项目": "源代码",
            "说明": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "项目": "版本",
            "说明": "[1.8.1（2026年12月11日）](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月24日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy)（针对云平台）"
          }
        ],
        "note": "发布页还提供 macOS、Linux 和 Windows 的独立版本。通过 pip 或 pipx 安装需要 Python 3.12 或更高版本。"
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**沙箱工具集。** 基于 Kali Linux 的容器，预装常见安全工具。",
          "**模型选择。** 使用 LiteLLM 格式的模型名，包括本地 Ollama 模型。",
          "**本地查看器。** `strix view` 在本机浏览器面板中显示历史运行。",
          "**CI 使用。** 提供无界面模式和 GitHub Actions 示例。",
          "**报告。** 带严重程度和修复建议的结果保存在磁盘上。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**数据去向取决于模型。** 使用托管服务商时，可能含有你代码的提示词会发送给对方。使用本地模型时，文档称数据留在本机。",
          "另外，[遥测说明](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md)指出，Strix 会向 PostHog 和 Scarf 发送匿名使用数据，如操作系统、扫描模式、模型名称和发现数量，但不含目标、代码或提示词。设置 `STRIX_TELEMETRY=0` 即可关闭。公司的[隐私政策](https://www.strix.ai/privacy-policy)针对其云平台，对云端数据另有规定。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**发布前检测自家应用的开发团队。**",
          "**持有书面授权、想做二次检查的安全测试人员。**",
          "**鉴于模型提醒，拥有较强硬件或云模型预算的用户。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**不是保证。** 没有发现并不代表应用是安全的。",
          "**本地效果。** 本页没有运行或核实任何本地模型基准测试。",
          "**部分功能需要邮箱。** 查看器解锁历史运行和邮件发送报告需验证邮箱。",
          "**云模型门槛。** 文档称部分前沿模型需要加入网络安全访问计划。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[PentAGI](/zh/power-local-llm/pentagi-review)",
            "平台": "Docker",
            "许可证": "MIT + EULA",
            "主要区别": "由多个服务组成的自托管 Web 平台，而非单条命令"
          },
          {
            "应用": "[garak](/zh/power-local-llm/garak-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "检测语言模型的弱点，而非应用"
          }
        ],
        "note": "这些工具定位不同，均未与 Strix 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Strix 免费吗？",
            "a": "开源工具采用 Apache 2.0 并免费。云端模型另行计费，公司还出售托管平台。"
          },
          {
            "q": "用 Ollama 需要 API 密钥吗？",
            "a": "配置参考称本地模型不需要密钥。"
          },
          {
            "q": "Strix 背后是谁？",
            "a": "法律页面写明为 OmniSecure, Inc.，特拉华州公司，地址在纽约。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你希望在终端中由智能体执行测试，并能提供能力足够的模型，可以考虑 Strix。在用已知目标核对结果之前，应把纯本地使用视为试验，且未经授权绝不要运行。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Strix website](https://www.strix.ai) — 官网，2026年12月25日查阅",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README、许可证与授权使用提醒",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — Ollama 与 LM Studio 配置及模型提醒",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — 收集哪些使用数据以及如何关闭",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — 当前版本，2026年12月11日",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — 关于本地模型结果的用户反馈",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — 公司信息与云端数据处理"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PentAGI 评测](/zh/power-local-llm/pentagi-review) — 用于授权测试的自托管智能体平台。",
          "[garak 评测](/zh/power-local-llm/garak-review) — 用于测试语言模型的扫描器。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "مراجعة Strix: وثائقها تقول إن النماذج المحلية تتعثر",
    "seoTitle": "مراجعة Strix: وثائقها تقول إن النماذج المحلية تتعثر",
    "intro": "أداة [Strix](https://www.strix.ai) برنامج سطر أوامر برخصة Apache 2.0 تنفّذ فيه وكلاء ذكاء اصطناعي اختبارات اختراق على الشيفرة وتطبيقات الويب. استخدمها فقط على أنظمة تملكها أو لديك إذن كتابي صريح باختبارها. تعتمد هذه المراجعة على الموقع الرسمي والمستودع ووثائقه، ولم تقم PromptQuorum بتثبيت Strix أو اختباره.",
    "metaDescription": "مراجعة Strix: وكلاء اختبار اختراق مفتوحو المصدر مع نموذج محلي. ما تقوله الوثائق عن النماذج الصغيرة والقياس عن بعد والإعداد.",
    "twitterDescription": "يشغّل Strix وكلاء أمن من الطرفية، وتحذّر وثائقه من أن نماذج محلية كثيرة تتعثر.",
    "audience": "المطورون ومسؤولو الأمن الذين يختبرون تطبيقاتهم ويريدون معرفة ما إذا كان النموذج المحلي كافيا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة strix",
    "targetKeywords": [
      "مراجعة strix",
      "strix اختبار اختراق",
      "strix ollama",
      "strix نموذج محلي",
      "تثبيت strix",
      "strix القياس عن بعد",
      "اختبار اختراق بالذكاء الاصطناعي مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix أداة مفتوحة المصدر تجعل وكلاء يفحصون التطبيقات بحثا عن ثغرات أمنية من حاسوبك.** **تدعم النماذج المحلية، لكن المشروع يحذّر من أن كثيرا منها لا يتعامل جيدا مع مهامها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Strix مع نموذج محلي؟",
        "answer": "نعم. تصف [الوثائق](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) استخدام Ollama وLM Studio وخوادم متوافقة مع OpenAI، وتقول أيضا إن معظم النماذج المحلية، خصوصا دون 70B من المعاملات، تتعثر في هذا العمل.",
        "bullets": [
          "يحتاج إلى Docker يعمل وإلى نموذج لغوي.",
          "القياس عن بعد مفعّل افتراضيا ويمكن إيقافه.",
          "للأنظمة المصرّح لك باختبارها فقط."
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
        "label": "قبل تثبيت Strix",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Strix؟",
        "anchor": "what-is-strix"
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
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
        "anchor": "limits"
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
            "text": "يجعل Strix فرقا من وكلاء الذكاء الاصطناعي تبحث عن ثغرات في تطبيق وتحاول تأكيد كل نتيجة بإثبات عملي."
          },
          {
            "type": "plain-terms",
            "text": "يعمل كمختبر أمني آلي: تحدد ما تملكه فيبحث عن نقاط الضعف ويكتب ما استطاع إثباته."
          }
        ],
        "items": [
          "النماذج المحلية: مدعومة، لكن الوثائق توصي بنماذج سحابية للتقييمات الحساسة.",
          "الإعداد: يلزم Docker، ويُنزَّل في أول تشغيل ملف صورة بيئة معزولة.",
          "الرخصة: Apache 2.0، وتوجد إلى جانبها منصة سحابية مدفوعة.",
          "الإصدار: 1.8.1 بتاريخ 11 ديسمبر 2026، وآخر تحديث للشيفرة في 24 ديسمبر 2026.",
          "القياس عن بعد: تُرسل بيانات الاستخدام ما لم يُضبط `STRIX_TELEMETRY=0`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر أدناه، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Strix ولم تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Strix",
        "content": "**تحقّق أولا من النموذج والإذن وإعداد القياس عن بعد.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: يقول [دليل النماذج المحلية](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) إن معظمها يتعثر، وإن النماذج دون 30B تقريبا تخطئ في استدعاء الأدوات أكثر بكثير من النماذج المتقدمة.",
          "إعداد Ollama: يطلب الدليل نفسه رفع نافذة السياق إلى 16k–32k على الأقل وإيقاف وضع التفكير في نماذج الاستدلال.",
          "بلاغ مستخدم: تصف [المشكلة 1439](https://github.com/usestrix/strix/issues/1439)، وكانت مفتوحة عند القراءة، فحصا بنموذج محلي 70B انتهى دون تسجيل أي نتيجة رغم أن وكلاء فرعيين عثروا على بعضها.",
          "الإذن: يطلب ملف README اختبار الأنظمة التي تملكها أو المصرّح لك بها كتابيا فقط، ضمن النطاق المتفق عليه.",
          "البدائل: [PentAGI](/ar/power-local-llm/pentagi-review) لمنصة ويب تستضيفها بنفسك، أو [garak](/ar/power-local-llm/garak-review) إذا كان الهدف نموذجا لغويا."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. حزمة Python مصنّفة بمرحلة ألفا."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "ما هو Strix؟",
        "content": [
          "**Strix برنامج سطر أوامر من شركة OmniSecure, Inc. يدير وكلاء ذكاء اصطناعي داخل حاوية معزولة.** وفق ملف README يشغّل الوكلاء الشيفرة ويفحصون تطبيقات الويب وواجهات API ويتحققون من النتائج بإثباتات عملية. هذه أقوال الشركة ولم تتحقق منها PromptQuorum.",
          "قد يكون الهدف مجلد شيفرة محليا أو مستودعا أو تطبيقا يعمل. تذكر الوثائق ثلاثة أعماق: quick دقائق، وstandard من نصف ساعة إلى ساعة، وdeep الافتراضي من ساعة إلى أربع ساعات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**أداة سطر الأوامر مجانية، وتحتاج إلى Docker وإلى نموذج توفّره أنت.**"
        ],
        "columns": [
          "العنصر",
          "التفاصيل"
        ],
        "rows": [
          {
            "العنصر": "التثبيت",
            "التفاصيل": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "العنصر": "الموقع الرسمي",
            "التفاصيل": "[strix.ai](https://www.strix.ai)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "التفاصيل": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "العنصر": "الإصدار",
            "التفاصيل": "[1.8.1، 11 ديسمبر 2026](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "العنصر": "آخر تحديث",
            "التفاصيل": "24 ديسمبر 2026 (إيداع شيفرة)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "التفاصيل": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (تخص المنصة السحابية)"
          }
        ],
        "note": "تتضمن الإصدارات أيضا نسخا مستقلة لأنظمة macOS وLinux وWindows. ويتطلب التثبيت عبر pip أو pipx إصدار Python 3.12 أو أحدث."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "items": [
          "**أدوات داخل بيئة معزولة.** حاوية مبنية على Kali Linux تضم أدوات أمنية شائعة.",
          "**اختيار النموذج.** أسماء بصيغة LiteLLM، ومنها نماذج Ollama المحلية.",
          "**عارض محلي.** يعرض `strix view` التشغيلات السابقة في لوحة على جهازك.",
          "**الاستخدام في CI.** وضع دون واجهة ومثال لـ GitHub Actions.",
          "**التقارير.** نتائج مع درجة الخطورة وملاحظات الإصلاح محفوظة على القرص."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وجهة بياناتك تعتمد على النموذج.** مع مزود سحابي تذهب إليه المطالبات التي قد تحتوي شيفرتك. ومع نموذج محلي تقول الوثائق إن البيانات تبقى على جهازك.",
          "وبشكل منفصل تفيد [ملاحظات القياس عن بعد](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) بأن Strix يرسل بيانات استخدام مجهّلة إلى PostHog وScarf مثل نظام التشغيل ووضع الفحص واسم النموذج وعدد النتائج، دون الأهداف أو الشيفرة أو المطالبات. يوقفها `STRIX_TELEMETRY=0`. أما [سياسة الخصوصية](https://www.strix.ai/privacy-policy) فتخص المنصة السحابية ولها أحكامها."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق التطوير** التي تختبر تطبيقاتها قبل الإطلاق.",
          "**مختبرو الأمن** المصرّح لهم كتابيا ويريدون جولة إضافية.",
          "**من لديهم عتاد قوي أو ميزانية للسحابة،** بسبب التحذير الخاص بالنماذج."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**لا ضمان.** خلو الفحص من النتائج لا يثبت أن التطبيق آمن.",
          "**الجودة المحلية.** لم يُجرَ هنا أي قياس مقارن للنماذج المحلية.",
          "**بعض الميزات تتطلب بريدا.** يشترط العارض عنوانا موثّقا لفتح التشغيلات السابقة وإرسال التقارير.",
          "**شروط النماذج السحابية.** تذكر الوثائق أن بعض النماذج المتقدمة تتطلب برنامج وصول أمني."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[PentAGI](/ar/power-local-llm/pentagi-review)",
            "المنصات": "Docker",
            "الرخصة": "MIT + EULA",
            "الفرق الرئيسي": "منصة ويب تستضيفها بنفسك بعدة خدمات بدلا من أمر واحد"
          },
          {
            "التطبيق": "[garak](/ar/power-local-llm/garak-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الرئيسي": "يفحص ضعف نموذج لغوي لا تطبيق"
          }
        ],
        "note": "تختلف هذه الأدوات في النطاق ولم يُختبر أي منها مقابل Strix."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Strix مجاني؟",
            "a": "الأداة مفتوحة المصدر برخصة Apache 2.0 ومجانية. ويُحتسب النموذج السحابي منفصلا، وتبيع الشركة أيضا منصة مستضافة."
          },
          {
            "q": "هل أحتاج مفتاح API مع Ollama؟",
            "a": "يقول مرجع الإعدادات إن النماذج المحلية لا تتطلب مفتاحا."
          },
          {
            "q": "من يقف وراء Strix؟",
            "a": "تذكر الصفحات القانونية شركة OmniSecure, Inc. المسجلة في ديلاوير وعنوانها في نيويورك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تستحق Strix النظر إذا أردت اختبارا يقوده وكلاء من الطرفية وأمكنك تزويدها بنموذج قوي. اعتبر الاستخدام المحلي وحده تجربة حتى تتحقق من نتائجه على هدف تعرفه، ولا تشغّلها دون إذن."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Strix website](https://www.strix.ai) — الموقع الرسمي، قُرئ في 25 ديسمبر 2026",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — ملف README والرخصة وتحذير الاستخدام المصرّح",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — إعداد Ollama وLM Studio وتحذير النماذج",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — بيانات الاستخدام المجموعة وطريقة إيقافها",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — الإصدار الحالي بتاريخ 11 ديسمبر 2026",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — بلاغ مستخدم عن نتائج النماذج المحلية",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — بيانات الشركة والتعامل مع بيانات السحابة"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PentAGI](/ar/power-local-llm/pentagi-review) — منصة وكلاء تستضيفها بنفسك للاختبارات المصرّح بها.",
          "[مراجعة garak](/ar/power-local-llm/garak-review) — أداة لفحص النماذج اللغوية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Strix 리뷰: 로컬 모델은 버거울 수 있음",
    "seoTitle": "Strix 리뷰: 로컬 모델은 버거울 수 있음",
    "intro": "[Strix](https://www.strix.ai)는 AI 에이전트가 코드와 웹 애플리케이션에 침투 테스트를 수행하는 Apache 2.0 명령줄 도구입니다. 본인 소유이거나 명시적인 서면 허가를 받은 시스템에만 사용해야 합니다. 이 리뷰는 공식 사이트, 저장소, 문서를 바탕으로 하며 PromptQuorum은 Strix를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Strix 리뷰: 로컬 모델도 연결하는 오픈소스 AI 침투 테스트 도구. 소형 모델에 대한 공식 문서의 주의, 원격 측정, 설치 조건을 정리합니다.",
    "twitterDescription": "Strix는 터미널에서 AI 보안 에이전트를 실행합니다. 공식 문서는 많은 로컬 모델이 버거워한다고 경고합니다.",
    "audience": "자체 애플리케이션을 점검하며 로컬 모델로 충분한지 알고 싶은 개발자와 보안 담당자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "strix 리뷰",
    "targetKeywords": [
      "strix 리뷰",
      "strix 침투 테스트",
      "strix ollama",
      "strix 로컬 모델",
      "strix 설치",
      "strix 원격 측정",
      "오픈소스 AI 침투 테스트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Strix는 내 컴퓨터에서 에이전트가 애플리케이션의 보안 결함을 점검하는 오픈소스 도구입니다.** **로컬 모델도 지원하지만, 프로젝트는 상당수 로컬 모델이 이 작업을 잘 해내지 못한다고 경고합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Strix는 로컬 모델로 작동합니까?",
        "answer": "그렇습니다. [문서](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)는 Ollama, LM Studio, OpenAI 호환 서버를 설명합니다. 동시에 특히 70B 매개변수 미만의 로컬 모델 대부분이 어려움을 겪는다고 밝힙니다.",
        "bullets": [
          "실행 중인 Docker와 언어 모델이 필요합니다.",
          "원격 측정은 기본으로 켜져 있으며 끌 수 있습니다.",
          "테스트 허가를 받은 시스템에만 사용합니다."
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
        "label": "Strix 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Strix 소개",
        "anchor": "what-is-strix"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 맞습니다",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 사항",
        "anchor": "limits"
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
            "text": "Strix는 여러 AI 에이전트가 애플리케이션의 보안 결함을 찾고 각 결과를 개념 증명으로 확인하도록 합니다."
          },
          {
            "type": "plain-terms",
            "text": "자동 보안 점검자처럼 작동합니다. 본인의 대상을 지정하면 약점을 찾아 입증한 내용을 정리합니다."
          }
        ],
        "items": [
          "로컬 모델: 지원하지만 중요한 평가에는 문서가 클라우드 모델을 권장합니다.",
          "설치: Docker가 필요하며 첫 실행 때 샌드박스 이미지를 내려받습니다.",
          "라이선스: Apache 2.0이며 유료 클라우드 플랫폼이 별도로 있습니다.",
          "버전: 1.8.1(2026년 12월 11일), 최근 코드 업데이트는 2026년 12월 24일입니다.",
          "원격 측정: `STRIX_TELEMETRY=0`을 설정하지 않으면 사용 데이터가 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처(2026년 12월 25일 확인)를 바탕으로 합니다. PromptQuorum은 Strix를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Strix 설치 전에",
        "content": "**먼저 모델, 허가, 원격 측정 설정을 확인하십시오.**",
        "items": [
          "첫 화면이 내세우지 않는 점: [로컬 모델 안내](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)는 대부분의 로컬 모델이 어려워하며, 약 30B 미만 모델은 최상위 모델보다 잘못된 도구 호출이 훨씬 잦다고 합니다.",
          "Ollama 설정: 같은 안내는 컨텍스트 창을 최소 16k~32k로 늘리고 추론 모델의 사고 모드를 끄라고 합니다.",
          "사용자 보고: 확인 시점에 열려 있던 [issue 1439](https://github.com/usestrix/strix/issues/1439)는 로컬 70B 모델 점검에서 하위 에이전트가 결과를 찾았는데도 기록이 0건이었다고 합니다.",
          "허가: README는 본인 소유이거나 명시적 서면 허가를 받은 시스템만, 합의한 범위 안에서 테스트하라고 합니다.",
          "대안: 자체 호스팅 웹 플랫폼은 [PentAGI](/ko/power-local-llm/pentagi-review), 대상이 언어 모델이면 [garak](/ko/power-local-llm/garak-review)입니다."
        ],
        "note": "2026년 12월 25일 확인. Python 패키지는 알파 단계로 분류되어 있습니다."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Strix 소개",
        "content": [
          "**Strix는 OmniSecure, Inc.의 명령줄 프로그램으로, 샌드박스 컨테이너 안에서 AI 에이전트를 지휘합니다.** README에 따르면 에이전트는 코드를 실행하고 웹 앱과 API를 조사하며 개념 증명으로 결과를 검증합니다. 개발사의 설명이며 PromptQuorum은 확인하지 않았습니다.",
          "대상은 로컬 코드 폴더, 저장소, 실행 중인 앱이 될 수 있습니다. 문서의 점검 깊이는 세 가지로 quick은 몇 분, standard는 약 30분~1시간, 기본값 deep은 1~4시간입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**명령줄 도구는 무료이며 Docker와 직접 준비한 모델이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`curl -sSL https://strix.ai/install | bash` / `pipx install strix-agent`"
          },
          {
            "항목": "웹사이트",
            "내용": "[strix.ai](https://www.strix.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[usestrix/strix](https://github.com/usestrix/strix), Apache-2.0"
          },
          {
            "항목": "버전",
            "내용": "[1.8.1, 2026년 12월 11일](https://github.com/usestrix/strix/releases/tag/v1.8.1)"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 24일(코드 커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (클라우드 플랫폼 대상)"
          }
        ],
        "note": "릴리스에는 macOS, Linux, Windows용 단독 실행 빌드도 있습니다. pip나 pipx 설치에는 Python 3.12 이상이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인한 기능",
        "items": [
          "**샌드박스 도구 모음.** Kali Linux 기반 컨테이너에 일반적인 보안 도구가 들어 있습니다.",
          "**모델 선택.** LiteLLM 형식의 모델 이름을 쓰며 로컬 Ollama 모델도 가능합니다.",
          "**로컬 뷰어.** `strix view`는 이전 실행을 내 컴퓨터의 대시보드에 보여 줍니다.",
          "**CI 사용.** 화면 없는 모드와 GitHub Actions 예시가 있습니다.",
          "**보고서.** 심각도와 수정 안내가 담긴 결과가 디스크에 저장됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**데이터가 가는 곳은 모델에 따라 다릅니다.** 호스팅 제공업체를 쓰면 코드가 담길 수 있는 프롬프트가 그 업체로 전송됩니다. 로컬 모델을 쓰면 문서는 데이터가 내 컴퓨터에 남는다고 합니다.",
          "이와 별개로 [원격 측정 안내](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md)에 따르면 Strix는 운영체제, 점검 모드, 모델 이름, 결과 건수 같은 익명 사용 데이터를 PostHog와 Scarf로 보내며 대상, 코드, 프롬프트는 보내지 않습니다. `STRIX_TELEMETRY=0`으로 끕니다. 회사의 [개인정보 처리방침](https://www.strix.ai/privacy-policy)은 클라우드 플랫폼을 다루며 그 데이터에는 별도 규정이 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**출시 전 자체 앱을 점검하려는 개발팀.**",
          "**서면 허가를 받고 추가 점검을 원하는 보안 담당자.**",
          "**모델 경고를 감안해 강력한 하드웨어나 클라우드 예산이 있는 사용자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 사항",
        "items": [
          "**보증이 아닙니다.** 결과가 없다고 앱이 안전하다는 뜻은 아닙니다.",
          "**로컬 성능.** 여기서는 로컬 모델 벤치마크를 실행하거나 확인하지 않았습니다.",
          "**이메일이 필요한 기능.** 뷰어에서 이전 실행 열람과 보고서 발송에는 인증된 주소가 필요합니다.",
          "**클라우드 모델 조건.** 문서는 일부 최상위 모델에 사이버 접근 프로그램이 필요하다고 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[PentAGI](/ko/power-local-llm/pentagi-review)",
            "플랫폼": "Docker",
            "라이선스": "MIT + EULA",
            "주요 차이": "단일 명령 대신 여러 서비스로 구성된 자체 호스팅 웹 플랫폼"
          },
          {
            "앱": "[garak](/ko/power-local-llm/garak-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "애플리케이션이 아닌 언어 모델의 약점을 점검"
          }
        ],
        "note": "도구마다 범위가 다르며 Strix와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Strix는 무료입니까?",
            "a": "오픈소스 도구는 Apache 2.0이며 무료입니다. 클라우드 모델 요금은 별도이고 회사는 호스팅 플랫폼도 판매합니다."
          },
          {
            "q": "Ollama에 API 키가 필요합니까?",
            "a": "설정 문서는 로컬 모델에는 키가 필요 없다고 합니다."
          },
          {
            "q": "Strix는 누가 만듭니까?",
            "a": "법적 고지에는 뉴욕 주소를 둔 델라웨어 법인 OmniSecure, Inc.가 적혀 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "터미널에서 에이전트 방식의 점검을 원하고 충분한 성능의 모델을 제공할 수 있다면 검토할 만합니다. 알고 있는 대상으로 결과를 확인하기 전까지 로컬 전용 사용은 시험 수준으로 보고, 허가 없이는 절대 실행하지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Strix website](https://www.strix.ai) — 공식 사이트, 2026년 12월 25일 확인",
          "[usestrix/strix on GitHub](https://github.com/usestrix/strix) — README, 라이선스, 허가된 사용 경고",
          "[Strix local models documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) — Ollama·LM Studio 설정과 모델 주의",
          "[Strix telemetry notes](https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md) — 수집하는 사용 데이터와 끄는 방법",
          "[Strix 1.8.1 release](https://github.com/usestrix/strix/releases/tag/v1.8.1) — 현재 버전, 2026년 12월 11일",
          "[GitHub issue 1439](https://github.com/usestrix/strix/issues/1439) — 로컬 모델 결과에 대한 사용자 보고",
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — 회사 정보와 클라우드 데이터 처리"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PentAGI 리뷰](/ko/power-local-llm/pentagi-review) — 허가된 테스트용 자체 호스팅 에이전트 플랫폼.",
          "[garak 리뷰](/ko/power-local-llm/garak-review) — 언어 모델을 점검하는 스캐너.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
