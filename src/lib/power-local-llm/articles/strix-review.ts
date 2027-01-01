// Strix review
// Slug: strix-review
// Sources read 2026-12-25 (no hands-on testing): https://www.strix.ai, https://github.com/usestrix/strix, https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx, https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md, https://github.com/usestrix/strix/releases/tag/v1.8.1, https://github.com/usestrix/strix/issues/1439, https://www.strix.ai/privacy-policy
// No pictures (owner rule 2026-12-25).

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
    "originalSource": "https://www.strix.ai",
    "nugget": {
      "angle": "findings checked with working proofs of concept",
      "fact": "The README says Strix agents run code dynamically, find vulnerabilities and validate them through actual proofs-of-concept.",
      "sourceUrl": "https://github.com/usestrix/strix",
      "readDate": "2027-01-01"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Review: AI Pentesting With Proof-of-Concept Checks",
    "seoTitle": "Strix Review: AI Pentesting With Proof-of-Concept Checks",
    "intro": "[Strix](https://www.strix.ai) is an Apache-2.0 command-line tool in which AI agents run penetration tests against code and web applications. Use it only on systems you own or have explicit written permission to test. This review is based on the official site, the repository and its documentation.",
    "metaDescription": "Strix review: open-source AI pentest agents on GitHub that back findings with proofs of concept. Setup, local models, telemetry and safety rules.",
    "twitterDescription": "Strix agents try to confirm each finding with a working proof of concept. Setup, local models, telemetry and the permission rule.",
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
    "leadAnswerBlock": "**Strix runs teams of AI agents that probe your own application and, according to the project, confirm each finding with a working proof of concept.** It is free and open source, and works with cloud models or local ones through Ollama and LM Studio. For results you rely on, the docs recommend a strong cloud model. Test only systems you are authorised to test.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Strix work with a local model?",
        "answer": "Yes. The [documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) describes Ollama, LM Studio and other OpenAI-compatible servers. It also says most local models, especially under 70B parameters, struggle with the work.",
        "bullets": [
          "Needs Docker running and a language model.",
          "Works with Ollama and LM Studio.",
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
        "label": "Set Up Strix",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-model-support"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
          "Findings are validated with proofs of concept, according to the README.",
          "Local models: supported, including offline use; the docs recommend cloud models for critical assessments.",
          "Setup: a running Docker installation; the first run downloads a sandbox image.",
          "License: Apache-2.0; a paid cloud platform exists alongside it.",
          "Version: 1.8.1 of 11 December 2026; last code update 29 December 2026.",
          "Telemetry: usage data is sent unless `STRIX_TELEMETRY=0` is set."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 1 January 2027. PromptQuorum has not hands-on tested Strix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Strix",
        "content": "**Check your model, your permission and the telemetry setting first.**",
        "items": [
          "Model choice: the [local models guide](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) says most local models, especially under 70B parameters, struggle with these agent tasks.",
          "Permission: the README says to test only systems you own or have explicit written permission to test, within the agreed scope.",
          "Telemetry is on until you set `STRIX_TELEMETRY=0`.",
          "Alternatives: [PentAGI](/power-local-llm/pentagi-review) for a self-hosted web platform, or [garak](/power-local-llm/garak-review) if the target is a language model."
        ],
        "note": "The Python package is classified as alpha."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "What Is Strix?",
        "content": [
          "**Strix is a command-line program from OmniSecure, Inc. that directs AI agents inside a sandbox container.** The README describes agents that run code, probe web applications and APIs, and validate findings with proofs of concept.",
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
            "Details": "29 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (covers the cloud platform)"
          }
        ],
        "note": "Releases also carry standalone builds for macOS, Linux and Windows. Installing through pip or pipx needs Python 3.12 or newer."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Set Up Strix",
        "content": "**The [quick start](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx) needs a running Docker and a model.**",
        "numberedItems": [
          "Start Docker.",
          "Install Strix: `curl -sSL https://strix.ai/install | bash` or `pipx install strix-agent` (Python 3.12 or newer).",
          "Choose a model: `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` and `export LLM_API_KEY=\"your-api-key\"`.",
          "Scan code you own: `strix --target ./app-directory`. The first run pulls the sandbox image.",
          "Review past runs with `strix view`."
        ],
        "note": "Some frontier cloud models listed by the docs need access through the provider's cyber security programme."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": "**With a cloud model, the machine only needs to run Docker and Strix; the heavy work happens at the provider.** No minimum RAM or disk size is stated.",
        "items": [
          "Local models are a different matter: the local models guide lists the setup as complex and GPU-bound.",
          "Releases include standalone builds for macOS, Linux and Windows."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Local Model Support",
        "content": "**Strix can run on Ollama, LM Studio, vLLM and other OpenAI-compatible servers, and the [guide](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) describes this as the route for private or air-gapped testing.** The models it recommends for Ollama are Qwen3 VL, DeepSeek V3.1 and Devstral 2. A local setup uses `export STRIX_LLM=\"ollama/qwen3-vl\"` and `export LLM_API_BASE=\"http://localhost:11434\"`. For an offline run, also switch telemetry off."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": "**These commands come from the README.**",
        "items": [
          "`strix --target https://your-app.com` assesses a running web application.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com` tests the endpoints declared in an API description.",
          "`strix -n --target https://your-app.com` runs without the interactive screen and exits with a non-zero code when it finds vulnerabilities.",
          "`strix -n -t ./ --scan-mode quick` is the README example for a GitHub Actions check."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": "**Most come from the local models guide; one is a user report.**",
        "items": [
          "Leaving Ollama at its small default context: raise `num_ctx` to at least 16k to 32k, or tool definitions are cut off.",
          "Leaving thinking mode on for a reasoning model: tool calls can arrive as plain text, and the scan makes no progress.",
          "Expecting small models to cope: under about 30B they produce broken tool calls far more often than frontier models.",
          "Reading a clean or empty report as proof of security. One user reports in [issue 1439](https://github.com/usestrix/strix/issues/1439), open when read, that a scan with a local 70B model filed no findings although sub-agents had found some.",
          "Running the local viewer for past runs without an email: the dashboard asks for a verified address to unlock them and to send reports."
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
        "note": "The two differ in scope: PentAGI is a web platform, garak tests language models."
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
          },
          {
            "q": "Can Strix run without internet access?",
            "a": "The [local models guide](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) says local models allow offline assessments with data staying on your machine. The first run still needs the sandbox image, and telemetry should be switched off with `STRIX_TELEMETRY=0`."
          },
          {
            "q": "Is Strix safe to run?",
            "a": "It works inside a sandbox container, but it actively attacks the targets you give it. Run it only on systems you own or have written permission to test, preferably not on production data."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Strix is worth trying if you want agent-driven testing from a terminal with findings you can reproduce, and you can give it a capable model. Check local-only results against a target you know, and never run it without permission."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — company details and cloud data handling",
          "[Quick start](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Strix Review: AI Pentesting With Proof-of-Concept Checks",
      "description": "Strix review: open-source AI pentest agents on GitHub that back findings with proofs of concept. Setup, local models, telemetry and safety rules.",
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
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Rezension: KI-Pentests mit Proof-of-Concept-Nachweis",
    "seoTitle": "Strix Rezension: KI-Pentests mit Proof-of-Concept-Nachweis",
    "intro": "[Strix](https://www.strix.ai) ist ein Kommandozeilenwerkzeug unter Apache 2.0, bei dem KI-Agenten Penetrationstests gegen Code und Webanwendungen ausführen. Verwenden Sie es nur für Systeme, die Ihnen gehören oder für die Sie eine ausdrückliche schriftliche Erlaubnis haben. Diese Rezension stützt sich auf die offizielle Website, das Repository und die Dokumentation.",
    "metaDescription": "Strix-Rezension: Open-Source-KI-Agenten von GitHub, die Funde per Proof of Concept belegen. Einrichtung, lokale Modelle, Telemetrie und Regeln.",
    "twitterDescription": "Strix-Agenten versuchen, jeden Fund mit einem Proof of Concept zu bestätigen. Einrichtung, lokale Modelle, Telemetrie und Erlaubnispflicht.",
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
    "leadAnswerBlock": "**Strix lässt Teams von KI-Agenten Ihre eigene Anwendung untersuchen und bestätigt laut Projekt jeden Fund mit einem funktionierenden Proof of Concept.** Es ist kostenlos und quelloffen und arbeitet mit Cloud-Modellen oder lokal über Ollama und LM Studio. Für belastbare Ergebnisse empfiehlt die Doku ein starkes Cloud-Modell. Testen Sie nur Systeme, für die Sie eine Berechtigung haben.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Strix mit einem lokalen Modell?",
        "answer": "Ja. Die [Dokumentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) beschreibt Ollama, LM Studio und andere OpenAI-kompatible Server. Sie sagt aber auch, dass die meisten lokalen Modelle, besonders unter 70B Parametern, an der Arbeit scheitern können.",
        "bullets": [
          "Benötigt ein laufendes Docker und ein Sprachmodell.",
          "Arbeitet mit Ollama und LM Studio.",
          "Nur für Systeme, die Sie prüfen dürfen."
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
        "label": "Strix einrichten",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-model-support"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
          "Funde werden laut README mit Proofs of Concept bestätigt.",
          "Lokale Modelle: unterstützt, auch offline; für kritische Prüfungen empfiehlt die Doku Cloud-Modelle.",
          "Einrichtung: ein laufendes Docker; beim ersten Lauf wird ein Sandbox-Image geladen.",
          "Lizenz: Apache 2.0; daneben gibt es eine kostenpflichtige Cloud-Plattform.",
          "Version: 1.8.1 vom 11. Dezember 2026; letztes Code-Update am 29. Dezember 2026.",
          "Telemetrie: Nutzungsdaten werden gesendet, sofern nicht `STRIX_TELEMETRY=0` gesetzt ist."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 1. Januar 2027. PromptQuorum hat Strix nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Strix",
        "content": "**Prüfen Sie zuerst Modell, Erlaubnis und Telemetrie-Einstellung.**",
        "items": [
          "Modellwahl: Laut [Anleitung für lokale Modelle](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) kommen die meisten lokalen Modelle, besonders unter 70B Parametern, mit diesen Agentenaufgaben schlecht zurecht.",
          "Berechtigung: Laut README nur Systeme testen, die Ihnen gehören oder für die eine ausdrückliche schriftliche Erlaubnis vorliegt, im vereinbarten Umfang.",
          "Die Telemetrie ist aktiv, bis Sie `STRIX_TELEMETRY=0` setzen.",
          "Alternativen: [PentAGI](/de/power-local-llm/pentagi-review) als selbst gehostete Web-Plattform oder [garak](/de/power-local-llm/garak-review), wenn das Ziel ein Sprachmodell ist."
        ],
        "note": "Das Python-Paket ist als Alpha eingestuft."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Was ist Strix?",
        "content": [
          "**Strix ist ein Kommandozeilenprogramm von OmniSecure, Inc., das KI-Agenten in einem Sandbox-Container steuert.** Laut README führen die Agenten Code aus, untersuchen Webanwendungen und APIs und bestätigen Funde mit Proofs of Concept.",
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
            "Details": "29. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (betrifft die Cloud-Plattform)"
          }
        ],
        "note": "Die Releases enthalten auch eigenständige Builds für macOS, Linux und Windows. Die Installation über pip oder pipx benötigt Python 3.12 oder neuer."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Strix einrichten",
        "content": "**Der [Schnellstart](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx) verlangt ein laufendes Docker und ein Modell.**",
        "numberedItems": [
          "Starten Sie Docker.",
          "Installieren Sie Strix: `curl -sSL https://strix.ai/install | bash` oder `pipx install strix-agent` (Python 3.12 oder neuer).",
          "Wählen Sie ein Modell: `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` und `export LLM_API_KEY=\"your-api-key\"`.",
          "Prüfen Sie eigenen Code: `strix --target ./app-directory`. Beim ersten Lauf wird das Sandbox-Image geladen.",
          "Frühere Läufe sehen Sie mit `strix view`."
        ],
        "note": "Für einige Cloud-Spitzenmodelle aus der Doku ist der Zugang über das Cybersicherheitsprogramm des Anbieters nötig."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": "**Mit einem Cloud-Modell muss der Rechner nur Docker und Strix ausführen; die Rechenarbeit liegt beim Anbieter.** Mindest-RAM oder Speicherplatz sind nicht angegeben.",
        "items": [
          "Bei lokalen Modellen sieht das anders aus: Die Anleitung nennt die Einrichtung aufwendig und GPU-pflichtig.",
          "Die Releases enthalten eigenständige Builds für macOS, Linux und Windows."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Unterstützung lokaler Modelle",
        "content": "**Strix läuft mit Ollama, LM Studio, vLLM und anderen OpenAI-kompatiblen Servern; die [Anleitung](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) nennt dies den Weg für private oder abgeschottete Prüfungen.** Für Ollama empfiehlt sie Qwen3 VL, DeepSeek V3.1 und Devstral 2. Lokal setzen Sie `export STRIX_LLM=\"ollama/qwen3-vl\"` und `export LLM_API_BASE=\"http://localhost:11434\"`. Für einen Offline-Lauf schalten Sie zusätzlich die Telemetrie ab."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": "**Diese Befehle stammen aus der README.**",
        "items": [
          "`strix --target https://your-app.com` prüft eine laufende Webanwendung.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com` testet die in einer API-Beschreibung genannten Endpunkte.",
          "`strix -n --target https://your-app.com` läuft ohne interaktive Oberfläche und endet bei gefundenen Lücken mit einem Fehlercode.",
          "`strix -n -t ./ --scan-mode quick` ist das README-Beispiel für eine GitHub-Actions-Prüfung."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": "**Die meisten Punkte stammen aus der Anleitung für lokale Modelle, einer ist ein Nutzerbericht.**",
        "items": [
          "Ollama beim kleinen Standardkontext lassen: Erhöhen Sie `num_ctx` auf mindestens 16k bis 32k, sonst werden Werkzeugdefinitionen abgeschnitten.",
          "Den Denkmodus eines Reasoning-Modells eingeschaltet lassen: Werkzeugaufrufe kommen dann als Text an und der Scan kommt nicht voran.",
          "Von kleinen Modellen zu viel erwarten: Unter etwa 30B erzeugen sie weit häufiger fehlerhafte Werkzeugaufrufe als Spitzenmodelle.",
          "Einen leeren Bericht als Sicherheitsnachweis lesen. Ein Nutzer berichtet in [Issue 1439](https://github.com/usestrix/strix/issues/1439), beim Lesen offen, dass ein Scan mit lokalem 70B-Modell keine Funde ablegte, obwohl Unteragenten welche hatten.",
          "Alte Läufe im lokalen Viewer ohne E-Mail-Adresse erwarten: Zum Freischalten und Versenden von Berichten verlangt er eine bestätigte Adresse."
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
        "note": "Die beiden haben einen anderen Zuschnitt: PentAGI ist eine Web-Plattform, garak testet Sprachmodelle."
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
          },
          {
            "q": "Läuft Strix ohne Internetzugang?",
            "a": "Laut [Anleitung für lokale Modelle](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) sind mit lokalen Modellen Offline-Prüfungen möglich, die Daten bleiben auf Ihrem Rechner. Das Sandbox-Image muss beim ersten Lauf geladen werden, und die Telemetrie sollten Sie mit `STRIX_TELEMETRY=0` abschalten."
          },
          {
            "q": "Ist Strix sicher im Betrieb?",
            "a": "Es arbeitet in einem Sandbox-Container, greift aber die angegebenen Ziele aktiv an. Setzen Sie es nur auf eigenen oder schriftlich freigegebenen Systemen ein, möglichst nicht auf Produktivdaten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Strix lohnt einen Versuch, wenn Sie agentengestützte Tests aus dem Terminal mit nachvollziehbaren Funden wollen und ein fähiges Modell bereitstellen. Prüfen Sie rein lokale Ergebnisse an einem bekannten Ziel und starten Sie es nie ohne Erlaubnis."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — Unternehmensangaben und Umgang mit Cloud-Daten",
          "[Schnellstart](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Avis : tests d’intrusion IA avec preuves de concept",
    "seoTitle": "Strix Avis : tests d’intrusion IA avec preuves de concept",
    "intro": "[Strix](https://www.strix.ai) est un outil en ligne de commande sous licence Apache 2.0 dans lequel des agents IA mènent des tests d’intrusion sur du code et des applications web. N’employez cet outil que sur des systèmes qui vous appartiennent ou pour lesquels vous avez une autorisation écrite explicite. Cet avis repose sur le site officiel, le dépôt et sa documentation.",
    "metaDescription": "Avis Strix : des agents IA open source sur GitHub qui étayent leurs résultats par des preuves de concept. Installation, modèles locaux et télémétrie.",
    "twitterDescription": "Les agents de Strix cherchent à confirmer chaque faille par une preuve de concept. Installation, modèles locaux, télémétrie et autorisation.",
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
    "leadAnswerBlock": "**Strix fait examiner votre propre application par des équipes d’agents IA qui, selon le projet, confirment chaque faille trouvée par une preuve de concept fonctionnelle.** L’outil est gratuit et open source, avec des modèles cloud ou locaux via Ollama et LM Studio. Pour des résultats fiables, la documentation recommande un modèle cloud puissant. Ne testez que des systèmes que vous êtes autorisé à tester.",
    "quickAnswerTop": {
      "fr": {
        "question": "Strix fonctionne-t-il avec un modèle local ?",
        "answer": "Oui. La [documentation](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) décrit Ollama, LM Studio et d’autres serveurs compatibles OpenAI. Elle précise aussi que la plupart des modèles locaux, surtout sous 70B de paramètres, peinent sur ce travail.",
        "bullets": [
          "Nécessite Docker actif et un modèle de langage.",
          "Fonctionne avec Ollama et LM Studio.",
          "Uniquement pour des systèmes que vous êtes autorisé à tester."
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
        "label": "Installer Strix",
        "anchor": "setup-steps"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
          "Les résultats sont validés par des preuves de concept, selon le README.",
          "Modèles locaux : pris en charge, y compris hors ligne ; la documentation recommande le cloud pour les évaluations critiques.",
          "Installation : Docker en fonctionnement ; le premier lancement télécharge une image bac à sable.",
          "Licence : Apache 2.0 ; une plateforme cloud payante existe en parallèle.",
          "Version : 1.8.1 du 11 décembre 2026 ; dernière mise à jour du code le 29 décembre 2026.",
          "Télémétrie : des données d’usage sont envoyées sauf si `STRIX_TELEMETRY=0` est défini."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées plus bas, lues le 1er janvier 2027. PromptQuorum n’a pas testé Strix en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Strix",
        "content": "**Vérifiez d’abord votre modèle, votre autorisation et le réglage de télémétrie.**",
        "items": [
          "Choix du modèle : selon le [guide des modèles locaux](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx), la plupart des modèles locaux, surtout sous 70B de paramètres, peinent sur ces tâches d’agent.",
          "Autorisation : le README demande de ne tester que des systèmes qui vous appartiennent ou avec une autorisation écrite explicite, dans le périmètre convenu.",
          "La télémétrie reste active tant que `STRIX_TELEMETRY=0` n’est pas défini.",
          "Alternatives : [PentAGI](/fr/power-local-llm/pentagi-review) pour une plateforme web auto-hébergée, ou [garak](/fr/power-local-llm/garak-review) si la cible est un modèle de langage."
        ],
        "note": "Le paquet Python est classé en alpha."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Qu’est-ce que Strix ?",
        "content": [
          "**Strix est un programme en ligne de commande d’OmniSecure, Inc. qui dirige des agents IA dans un conteneur isolé.** Selon le README, les agents exécutent du code, sondent des applications web et des API et valident les résultats par des preuves de concept.",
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
            "Détails": "29 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (concerne la plateforme cloud)"
          }
        ],
        "note": "Les versions publiées contiennent aussi des binaires autonomes pour macOS, Linux et Windows. L’installation via pip ou pipx demande Python 3.12 ou plus récent."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Installer Strix",
        "content": "**Le [démarrage rapide](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx) demande un Docker actif et un modèle.**",
        "numberedItems": [
          "Démarrez Docker.",
          "Installez Strix : `curl -sSL https://strix.ai/install | bash` ou `pipx install strix-agent` (Python 3.12 ou plus récent).",
          "Choisissez un modèle : `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` et `export LLM_API_KEY=\"your-api-key\"`.",
          "Analysez un code qui vous appartient : `strix --target ./app-directory`. Le premier lancement télécharge l’image isolée.",
          "Revoyez les analyses avec `strix view`."
        ],
        "note": "Certains modèles cloud de pointe cités par la documentation exigent un accès via le programme de cybersécurité du fournisseur."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "content": "**Avec un modèle cloud, la machine doit seulement faire tourner Docker et Strix ; le calcul lourd se fait chez le fournisseur.** Aucune RAM ni espace disque minimal n’est indiqué.",
        "items": [
          "Les modèles locaux changent la donne : le guide décrit l’installation comme complexe et nécessitant un GPU.",
          "Les versions publiées incluent des binaires autonomes pour macOS, Linux et Windows."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Modèles locaux pris en charge",
        "content": "**Strix fonctionne avec Ollama, LM Studio, vLLM et d’autres serveurs compatibles OpenAI ; le [guide](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) présente cette voie pour des tests privés ou sur réseau isolé.** Pour Ollama, il recommande Qwen3 VL, DeepSeek V3.1 et Devstral 2. En local : `export STRIX_LLM=\"ollama/qwen3-vl\"` et `export LLM_API_BASE=\"http://localhost:11434\"`. Pour travailler hors ligne, coupez aussi la télémétrie."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": "**Ces commandes viennent du README.**",
        "items": [
          "`strix --target https://your-app.com` évalue une application web en service.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com` teste les points d’accès déclarés dans une description d’API.",
          "`strix -n --target https://your-app.com` s’exécute sans interface et sort avec un code non nul en cas de vulnérabilités.",
          "`strix -n -t ./ --scan-mode quick` est l’exemple du README pour GitHub Actions."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": "**La plupart viennent du guide des modèles locaux ; une est un témoignage d’utilisateur.**",
        "items": [
          "Laisser Ollama sur son petit contexte par défaut : portez `num_ctx` à au moins 16k à 32k, sinon les définitions d’outils sont tronquées.",
          "Laisser le mode de réflexion d’un modèle de raisonnement activé : les appels d’outils peuvent arriver en texte et l’analyse n’avance pas.",
          "Trop attendre des petits modèles : sous environ 30B, ils produisent bien plus d’appels d’outils défectueux que les modèles de pointe.",
          "Lire un rapport vide comme une preuve de sécurité. Un utilisateur signale dans l’[issue 1439](https://github.com/usestrix/strix/issues/1439), ouverte à la lecture, qu’une analyse avec un modèle local 70B n’a déposé aucun résultat alors que des sous-agents en avaient.",
          "Vouloir rouvrir d’anciennes analyses sans e-mail : le tableau de bord demande une adresse vérifiée pour les débloquer et envoyer des rapports."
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
        "note": "Les deux n’ont pas le même périmètre : PentAGI est une plateforme web, garak teste des modèles de langage."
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
          },
          {
            "q": "Strix fonctionne-t-il sans accès internet ?",
            "a": "Selon le [guide des modèles locaux](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx), les modèles locaux permettent des évaluations hors ligne, les données restant sur votre machine. Le premier lancement a besoin de l’image isolée, et la télémétrie doit être coupée avec `STRIX_TELEMETRY=0`."
          },
          {
            "q": "Strix est-il sûr à utiliser ?",
            "a": "Il travaille dans un conteneur isolé mais attaque réellement les cibles indiquées. Ne le lancez que sur des systèmes à vous ou avec autorisation écrite, de préférence sans données de production."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Strix mérite un essai si vous voulez des tests pilotés par des agents depuis un terminal, avec des résultats reproductibles, et si vous pouvez lui fournir un modèle capable. Vérifiez les résultats purement locaux sur une cible connue et ne le lancez jamais sans autorisation."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — informations sur l’entreprise et les données cloud",
          "[Démarrage rapide](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Reseña: pentesting con IA y pruebas de concepto",
    "seoTitle": "Strix Reseña: pentesting con IA y pruebas de concepto",
    "intro": "[Strix](https://www.strix.ai) es una herramienta de línea de comandos con licencia Apache 2.0 en la que agentes de IA realizan pruebas de penetración sobre código y aplicaciones web. Úsala solo en sistemas propios o con permiso explícito por escrito. Esta reseña se basa en el sitio oficial, el repositorio y su documentación.",
    "metaDescription": "Reseña de Strix: agentes de IA de código abierto en GitHub que respaldan los hallazgos con pruebas de concepto. Instalación, modelos locales y permisos.",
    "twitterDescription": "Los agentes de Strix intentan confirmar cada fallo con una prueba de concepto. Instalación, modelos locales, telemetría y permiso.",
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
    "leadAnswerBlock": "**Strix pone a equipos de agentes de IA a examinar tu propia aplicación y, según el proyecto, confirman cada hallazgo con una prueba de concepto que funciona.** Es gratuito y de código abierto, con modelos en la nube o locales mediante Ollama y LM Studio. Para resultados fiables, la documentación recomienda un modelo potente en la nube. Prueba solo sistemas que estés autorizado a probar.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Strix con un modelo local?",
        "answer": "Sí. La [documentación](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) describe Ollama, LM Studio y otros servidores compatibles con OpenAI. También dice que la mayoría de los modelos locales, sobre todo por debajo de 70B parámetros, tienen dificultades.",
        "bullets": [
          "Necesita Docker en marcha y un modelo de lenguaje.",
          "Funciona con Ollama y LM Studio.",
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
        "label": "Cómo instalar Strix",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-model-support"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
          "Los hallazgos se validan con pruebas de concepto, según el README.",
          "Modelos locales: compatibles, también sin conexión; la documentación recomienda la nube para evaluaciones críticas.",
          "Instalación: Docker en marcha; la primera ejecución descarga una imagen de entorno aislado.",
          "Licencia: Apache 2.0; además existe una plataforma en la nube de pago.",
          "Versión: 1.8.1 del 11 de diciembre de 2026; último cambio de código el 29 de diciembre de 2026.",
          "Telemetría: se envían datos de uso salvo que se defina `STRIX_TELEMETRY=0`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las fuentes listadas abajo, leídas el 1 de enero de 2027. PromptQuorum no ha probado Strix de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Strix",
        "content": "**Comprueba primero tu modelo, tu permiso y el ajuste de telemetría.**",
        "items": [
          "Elección del modelo: según la [guía de modelos locales](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx), la mayoría de los modelos locales, sobre todo por debajo de 70B parámetros, tienen dificultades con estas tareas de agente.",
          "Permiso: el README pide probar solo sistemas propios o con autorización escrita explícita, dentro del alcance acordado.",
          "La telemetría sigue activa hasta que definas `STRIX_TELEMETRY=0`.",
          "Alternativas: [PentAGI](/es/power-local-llm/pentagi-review) como plataforma web autoalojada, o [garak](/es/power-local-llm/garak-review) si el objetivo es un modelo de lenguaje."
        ],
        "note": "El paquete de Python está clasificado como alfa."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "¿Qué es Strix?",
        "content": [
          "**Strix es un programa de línea de comandos de OmniSecure, Inc. que dirige agentes de IA dentro de un contenedor aislado.** Según el README, los agentes ejecutan código, examinan aplicaciones web y API y validan los hallazgos con pruebas de concepto.",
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
            "Detalles": "29 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (cubre la plataforma en la nube)"
          }
        ],
        "note": "Las versiones publicadas incluyen además ejecutables para macOS, Linux y Windows. La instalación con pip o pipx requiere Python 3.12 o superior."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Cómo instalar Strix",
        "content": "**El [inicio rápido](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx) requiere Docker en marcha y un modelo.**",
        "numberedItems": [
          "Arranca Docker.",
          "Instala Strix: `curl -sSL https://strix.ai/install | bash` o `pipx install strix-agent` (Python 3.12 o superior).",
          "Elige un modelo: `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` y `export LLM_API_KEY=\"your-api-key\"`.",
          "Analiza código tuyo: `strix --target ./app-directory`. La primera ejecución descarga la imagen aislada.",
          "Revisa ejecuciones anteriores con `strix view`."
        ],
        "note": "Algunos modelos punteros en la nube que cita la documentación requieren acceso mediante el programa de ciberseguridad del proveedor."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**Con un modelo en la nube, el equipo solo tiene que ejecutar Docker y Strix; el trabajo pesado lo hace el proveedor.** No se indica RAM ni disco mínimos.",
        "items": [
          "Con modelos locales la cosa cambia: la guía describe la instalación como compleja y dependiente de GPU.",
          "Las versiones incluyen binarios independientes para macOS, Linux y Windows."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Compatibilidad con modelos locales",
        "content": "**Strix funciona con Ollama, LM Studio, vLLM y otros servidores compatibles con OpenAI; la [guía](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) lo presenta como la vía para pruebas privadas o en redes aisladas.** Para Ollama recomienda Qwen3 VL, DeepSeek V3.1 y Devstral 2. En local: `export STRIX_LLM=\"ollama/qwen3-vl\"` y `export LLM_API_BASE=\"http://localhost:11434\"`. Para trabajar sin conexión, desactiva además la telemetría."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": "**Estos comandos proceden del README.**",
        "items": [
          "`strix --target https://your-app.com` evalúa una aplicación web en funcionamiento.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com` prueba los endpoints declarados en una descripción de API.",
          "`strix -n --target https://your-app.com` se ejecuta sin pantalla interactiva y termina con código distinto de cero si encuentra vulnerabilidades.",
          "`strix -n -t ./ --scan-mode quick` es el ejemplo del README para GitHub Actions."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "content": "**La mayoría proceden de la guía de modelos locales; uno es un informe de un usuario.**",
        "items": [
          "Dejar Ollama con su contexto pequeño por defecto: sube `num_ctx` al menos a 16k o 32k o las definiciones de herramientas se cortan.",
          "Dejar activado el modo de pensamiento en un modelo de razonamiento: las llamadas a herramientas pueden llegar como texto y el análisis no avanza.",
          "Esperar demasiado de modelos pequeños: por debajo de unos 30B generan muchas más llamadas defectuosas que los modelos punteros.",
          "Leer un informe vacío como prueba de seguridad. Un usuario cuenta en la [incidencia 1439](https://github.com/usestrix/strix/issues/1439), abierta al leerla, que un análisis con un modelo local de 70B no registró hallazgos aunque los subagentes sí los tenían.",
          "Querer abrir ejecuciones antiguas sin correo: el panel pide una dirección verificada para desbloquearlas y enviar informes."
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
        "note": "Su alcance es distinto: PentAGI es una plataforma web y garak prueba modelos de lenguaje."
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
          },
          {
            "q": "¿Funciona Strix sin conexión a internet?",
            "a": "Según la [guía de modelos locales](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx), con modelos locales se pueden hacer evaluaciones sin conexión y los datos se quedan en tu equipo. La primera ejecución necesita la imagen aislada y conviene desactivar la telemetría con `STRIX_TELEMETRY=0`."
          },
          {
            "q": "¿Es seguro ejecutar Strix?",
            "a": "Trabaja dentro de un contenedor aislado, pero ataca de verdad los objetivos que le des. Úsalo solo en sistemas propios o con permiso escrito, mejor sin datos de producción."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Merece la pena probar Strix si quieres pruebas guiadas por agentes desde el terminal con hallazgos reproducibles y puedes darle un modelo capaz. Verifica los resultados solo locales con un objetivo conocido y nunca lo ejecutes sin permiso."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — datos de la empresa y tratamiento en la nube",
          "[Inicio rápido](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix Avaliação: pentest com IA e provas de conceito",
    "seoTitle": "Strix Avaliação: pentest com IA e provas de conceito",
    "intro": "O [Strix](https://www.strix.ai) é uma ferramenta de linha de comando sob Apache 2.0 em que agentes de IA fazem testes de intrusão em código e aplicações web. Use somente em sistemas seus ou com autorização explícita por escrito. Esta análise se baseia no site oficial, no repositório e na documentação.",
    "metaDescription": "Avaliação do Strix: agentes de IA de código aberto no GitHub que comprovam achados com provas de conceito. Instalação, modelos locais e permissões.",
    "twitterDescription": "Os agentes do Strix tentam confirmar cada falha com uma prova de conceito. Instalação, modelos locais, telemetria e permissão.",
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
    "leadAnswerBlock": "**O Strix coloca equipes de agentes de IA para examinar a sua própria aplicação e, segundo o projeto, confirma cada achado com uma prova de conceito que funciona.** É gratuito e de código aberto, com modelos na nuvem ou locais via Ollama e LM Studio. Para resultados confiáveis, a documentação recomenda um modelo forte na nuvem. Teste apenas sistemas que você tem autorização para testar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Strix funciona com um modelo local?",
        "answer": "Sim. A [documentação](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) descreve Ollama, LM Studio e outros servidores compatíveis com OpenAI. Ela também diz que a maioria dos modelos locais, principalmente abaixo de 70B de parâmetros, tem dificuldade.",
        "bullets": [
          "Precisa do Docker em execução e de um modelo de linguagem.",
          "Funciona com Ollama e LM Studio.",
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
        "label": "Como instalar o Strix",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
          "Os achados são validados com provas de conceito, segundo o README.",
          "Modelos locais: suportados, inclusive offline; a documentação recomenda a nuvem para avaliações críticas.",
          "Instalação: Docker em execução; a primeira execução baixa uma imagem de sandbox.",
          "Licença: Apache 2.0; há também uma plataforma paga na nuvem.",
          "Versão: 1.8.1 de 11 de dezembro de 2026; última atualização do código em 29 de dezembro de 2026.",
          "Telemetria: dados de uso são enviados, a menos que se defina `STRIX_TELEMETRY=0`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta avaliação se baseia nas fontes listadas abaixo, lidas em 1º de janeiro de 2027. A PromptQuorum não testou o Strix na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Strix",
        "content": "**Confira antes o modelo, a autorização e o ajuste de telemetria.**",
        "items": [
          "Escolha do modelo: segundo o [guia de modelos locais](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx), a maioria dos modelos locais, sobretudo abaixo de 70B parâmetros, tem dificuldade com essas tarefas de agente.",
          "Autorização: o README manda testar apenas sistemas seus ou com permissão escrita explícita, dentro do escopo combinado.",
          "A telemetria fica ligada até você definir `STRIX_TELEMETRY=0`.",
          "Alternativas: [PentAGI](/pt/power-local-llm/pentagi-review) como plataforma web auto-hospedada, ou [garak](/pt/power-local-llm/garak-review) se o alvo for um modelo de linguagem."
        ],
        "note": "O pacote Python é classificado como alfa."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "O que é o Strix?",
        "content": [
          "**O Strix é um programa de linha de comando da OmniSecure, Inc. que comanda agentes de IA dentro de um contêiner isolado.** Segundo o README, os agentes executam código, examinam aplicações web e APIs e validam os achados com provas de conceito.",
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
            "Detalhes": "29 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (trata da plataforma na nuvem)"
          }
        ],
        "note": "As versões publicadas também trazem executáveis para macOS, Linux e Windows. A instalação via pip ou pipx exige Python 3.12 ou mais recente."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Como instalar o Strix",
        "content": "**O [início rápido](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx) exige Docker em execução e um modelo.**",
        "numberedItems": [
          "Inicie o Docker.",
          "Instale o Strix: `curl -sSL https://strix.ai/install | bash` ou `pipx install strix-agent` (Python 3.12 ou mais novo).",
          "Escolha um modelo: `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` e `export LLM_API_KEY=\"your-api-key\"`.",
          "Analise um código seu: `strix --target ./app-directory`. A primeira execução baixa a imagem isolada.",
          "Reveja execuções anteriores com `strix view`."
        ],
        "note": "Alguns modelos de ponta na nuvem citados na documentação exigem acesso pelo programa de cibersegurança do provedor."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**Com um modelo na nuvem, o computador só precisa rodar o Docker e o Strix; o trabalho pesado fica com o provedor.** Não há RAM nem disco mínimos informados.",
        "items": [
          "Com modelos locais é diferente: o guia descreve a instalação como complexa e dependente de GPU.",
          "As versões trazem binários independentes para macOS, Linux e Windows."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Suporte a modelos locais",
        "content": "**O Strix roda com Ollama, LM Studio, vLLM e outros servidores compatíveis com a OpenAI; o [guia](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) apresenta esse caminho para testes privados ou em redes isoladas.** Para o Ollama, recomenda Qwen3 VL, DeepSeek V3.1 e Devstral 2. Local: `export STRIX_LLM=\"ollama/qwen3-vl\"` e `export LLM_API_BASE=\"http://localhost:11434\"`. Para trabalhar offline, desligue também a telemetria."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": "**Estes comandos vêm do README.**",
        "items": [
          "`strix --target https://your-app.com` avalia uma aplicação web no ar.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com` testa os endpoints declarados numa descrição de API.",
          "`strix -n --target https://your-app.com` roda sem tela interativa e termina com código diferente de zero quando acha vulnerabilidades.",
          "`strix -n -t ./ --scan-mode quick` é o exemplo do README para GitHub Actions."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": "**A maioria vem do guia de modelos locais; um é relato de usuário.**",
        "items": [
          "Deixar o Ollama com o contexto pequeno padrão: aumente `num_ctx` para pelo menos 16k a 32k, ou as definições de ferramentas são cortadas.",
          "Deixar o modo de raciocínio ligado: as chamadas de ferramenta podem chegar como texto e a análise não avança.",
          "Esperar muito de modelos pequenos: abaixo de uns 30B, eles geram muito mais chamadas defeituosas que os modelos de ponta.",
          "Ler um relatório vazio como prova de segurança. Um usuário relata na [issue 1439](https://github.com/usestrix/strix/issues/1439), aberta na leitura, que uma análise com modelo local de 70B não registrou achados, embora subagentes tivessem encontrado alguns.",
          "Querer abrir execuções antigas sem e-mail: o painel pede um endereço verificado para liberá-las e enviar relatórios."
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
        "note": "O escopo é diferente: o PentAGI é uma plataforma web e o garak testa modelos de linguagem."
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
          },
          {
            "q": "O Strix funciona sem acesso à internet?",
            "a": "Segundo o [guia de modelos locais](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx), com modelos locais é possível fazer avaliações offline e os dados ficam no seu computador. A primeira execução precisa da imagem isolada, e vale desligar a telemetria com `STRIX_TELEMETRY=0`."
          },
          {
            "q": "É seguro executar o Strix?",
            "a": "Ele trabalha dentro de um contêiner isolado, mas ataca de fato os alvos informados. Use somente em sistemas seus ou com permissão escrita, de preferência sem dados de produção."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale testar o Strix se você quer testes conduzidos por agentes no terminal, com achados reproduzíveis, e pode fornecer um modelo capaz. Confira os resultados só locais contra um alvo conhecido e nunca o execute sem permissão."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — dados da empresa e tratamento na nuvem",
          "[Início rápido](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strixレビュー：概念実証で裏付けるAIペンテスト",
    "seoTitle": "Strixレビュー：概念実証で裏付けるAIペンテスト",
    "intro": "[Strix](https://www.strix.ai)は、AIエージェントがコードやWebアプリケーションへのペネトレーションテストを行う、Apache 2.0ライセンスのコマンドラインツールです。自分が所有するシステムか、書面で明確な許可を得たシステムにのみ使ってください。このレビューは公式サイト、リポジトリ、ドキュメントに基づいています。",
    "metaDescription": "Strixレビュー：GitHubで公開のAIペンテストエージェント。発見を概念実証で裏付けます。導入、ローカルモデル、テレメトリ、利用条件を解説。",
    "twitterDescription": "Strixのエージェントは発見ごとに概念実証で確認を試みます。導入、ローカルモデル、テレメトリ、許可の条件。",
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
    "leadAnswerBlock": "**Strixは、AIエージェントのチームに自分のアプリを調べさせるツールで、開発元によると発見した問題は実際に動く概念実証（PoC）で確認されます。** 無料のオープンソースで、クラウドのモデルのほか、OllamaやLM Studioによるローカルモデルにも対応します。確実な結果が必要な場合、ドキュメントは強力なクラウドモデルを推奨しています。検査してよいのは許可を得たシステムだけです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Strixはローカルモデルで動きますか？",
        "answer": "はい。[ドキュメント](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)にはOllama、LM Studio、OpenAI互換サーバーの手順があります。ただし、特に70Bパラメータ未満の多くのローカルモデルは苦戦するとも書かれています。",
        "bullets": [
          "起動中のDockerと言語モデルが必要です。",
          "OllamaとLM Studioに対応します。",
          "検査の許可があるシステム専用です。"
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
        "label": "Strixの導入手順",
        "anchor": "setup-steps"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-model-support"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
          "READMEによると、発見は概念実証で検証されます。",
          "ローカルモデル：オフラインを含めて対応。重要な評価にはクラウドモデルが推奨されています。",
          "導入：Dockerが必要で、初回実行時にサンドボックス用イメージを取得します。",
          "ライセンス：Apache 2.0。別に有料のクラウド版があります。",
          "バージョン：1.8.1（2026年12月11日）。最終コード更新は2026年12月29日。",
          "テレメトリ：`STRIX_TELEMETRY=0`を設定しない限り利用データが送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは下記の情報源（2027年1月1日に確認）に基づきます。PromptQuorumは実機でのテストをしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Strixをインストールする前に",
        "content": "**先にモデル、許可、テレメトリ設定を確認してください。**",
        "items": [
          "モデル選び：[ローカルモデルのガイド](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)によると、多くのローカルモデル（特に70B未満）はこのエージェント作業が苦手です。",
          "許可：READMEは、所有するか書面で明確に許可されたシステムを、合意した範囲内でのみ検査するよう求めています。",
          "`STRIX_TELEMETRY=0`を設定するまでテレメトリは有効です。",
          "代替：自前ホストのWeb基盤なら[PentAGI](/ja/power-local-llm/pentagi-review)、対象が言語モデルなら[garak](/ja/power-local-llm/garak-review)です。"
        ],
        "note": "Pythonパッケージはアルファ版に分類されています。"
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Strixとは",
        "content": [
          "**Strixは、OmniSecure, Inc.のコマンドラインプログラムで、サンドボックスコンテナ内のAIエージェントを指揮します。** READMEによれば、エージェントはコードを実行し、WebアプリやAPIを調べ、発見を概念実証で検証します。",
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
            "内容": "2026年12月29日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy)（クラウド版が対象）"
          }
        ],
        "note": "リリースにはmacOS、Linux、Windows向けの単体ビルドもあります。pipやpipxでの導入にはPython 3.12以降が必要です。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "Strixの導入手順",
        "content": "**[クイックスタート](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)には、起動中のDockerとモデルが必要です。**",
        "numberedItems": [
          "Dockerを起動します。",
          "Strixを入れます：`curl -sSL https://strix.ai/install | bash`、または`pipx install strix-agent`（Python 3.12以降）。",
          "モデルを指定します：`export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"`と`export LLM_API_KEY=\"your-api-key\"`。",
          "自分のコードを検査します：`strix --target ./app-directory`。初回はサンドボックス用イメージを取得します。",
          "過去の実行は`strix view`で確認します。"
        ],
        "note": "ドキュメントに挙がる一部の最新クラウドモデルは、提供元のサイバーセキュリティ向けプログラム経由の利用申請が必要です。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": "**クラウドモデルを使う場合、手元のPCはDockerとStrixが動けばよく、重い処理は提供元で行われます。** 最小RAMやディスク容量は示されていません。",
        "items": [
          "ローカルモデルの場合は別で、ガイドは設定が複雑でGPUが必要としています。",
          "リリースにはmacOS、Linux、Windows向けの単体ビルドがあります。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "ローカルモデル対応",
        "content": "**StrixはOllama、LM Studio、vLLMなどのOpenAI互換サーバーで動き、[ガイド](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)は非公開や隔離ネットワークでの検査にこの方法を挙げています。** Ollama向けの推奨はQwen3 VL、DeepSeek V3.1、Devstral 2です。ローカルでは`export STRIX_LLM=\"ollama/qwen3-vl\"`と`export LLM_API_BASE=\"http://localhost:11434\"`を設定します。オフラインで使うならテレメトリも無効にします。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "content": "**以下のコマンドはREADMEに基づきます。**",
        "items": [
          "`strix --target https://your-app.com`：稼働中のWebアプリを評価します。",
          "`strix --target ./openapi.yaml --target https://api.your-app.com`：API定義にあるエンドポイントを検査します。",
          "`strix -n --target https://your-app.com`：対話画面なしで実行し、脆弱性があると0以外の終了コードを返します。",
          "`strix -n -t ./ --scan-mode quick`：READMEにあるGitHub Actions向けの例です。"
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "content": "**多くはローカルモデルのガイドに基づき、1件は利用者の報告です。**",
        "items": [
          "Ollamaを小さい既定コンテキストのまま使う。`num_ctx`を16k〜32k以上にしないとツール定義が切り落とされます。",
          "推論モデルの思考モードを有効のままにする。ツール呼び出しがテキストで返り、検査が進まないことがあります。",
          "小さなモデルに期待しすぎる。約30B未満は、最新モデルより壊れたツール呼び出しがはるかに多くなります。",
          "空の報告書を安全の証明と受け取る。利用者の[issue 1439](https://github.com/usestrix/strix/issues/1439)（確認時点で未解決）では、ローカル70Bモデルの検査でサブエージェントが発見したのに報告が0件でした。",
          "メールなしで過去の実行を開こうとする。ダッシュボードは解除やレポート送信に確認済みアドレスを求めます。"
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
        "note": "対象範囲が異なります。PentAGIはWeb基盤、garakは言語モデルの検査ツールです。"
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
          },
          {
            "q": "Strixはインターネットなしで使えますか？",
            "a": "[ローカルモデルのガイド](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)は、ローカルモデルならデータを手元に置いたままオフラインで評価できるとしています。初回はサンドボックス用イメージの取得が必要で、`STRIX_TELEMETRY=0`でテレメトリも無効にしてください。"
          },
          {
            "q": "Strixを実行しても安全ですか？",
            "a": "サンドボックスコンテナ内で動きますが、指定した対象を実際に攻撃します。所有するか書面で許可されたシステムに限り、できれば本番データのない環境で使ってください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "端末からエージェント主導の検査を行い、再現できる発見がほしく、十分な性能のモデルを用意できるなら、Strixは試す価値があります。ローカルだけの結果は既知の対象で確かめ、許可なく実行しないでください。"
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — 企業情報とクラウドのデータの扱い",
          "[クイックスタート](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix 评测：用概念验证佐证发现的 AI 渗透测试",
    "seoTitle": "Strix 评测：用概念验证佐证发现的 AI 渗透测试",
    "intro": "[Strix](https://www.strix.ai) 是一款 Apache 2.0 许可的命令行工具，由 AI 智能体对代码和 Web 应用执行渗透测试。请只在自己拥有或已获得明确书面授权的系统上使用。本评测依据官网、代码仓库和官方文档撰写。",
    "metaDescription": "Strix 评测：GitHub 上的开源 AI 渗透测试代理，用概念验证佐证发现。含安装步骤、本地模型、遥测设置与使用授权要求。",
    "twitterDescription": "Strix 代理尝试用可运行的概念验证确认每个发现。含安装、本地模型、遥测与授权要求。",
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
    "leadAnswerBlock": "**Strix 让多个 AI 代理协作检查你自己的应用，项目方称每个发现都会用可运行的概念验证（PoC）确认。** 它免费开源，可用云端模型，也可通过 Ollama 和 LM Studio 使用本地模型。若结果要用于决策，文档建议使用能力强的云端模型。只能测试你获得授权的系统。",
    "quickAnswerTop": {
      "zh": {
        "question": "Strix 能用本地模型吗？",
        "answer": "可以。[官方文档](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)介绍了 Ollama、LM Studio 及其他兼容 OpenAI 的服务器，同时指出多数本地模型（尤其参数量低于 70B 的）在这类工作上表现吃力。",
        "bullets": [
          "需要运行中的 Docker 和一个语言模型。",
          "支持 Ollama 和 LM Studio。",
          "仅用于你获得授权测试的系统。"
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
        "label": "Strix 安装步骤",
        "anchor": "setup-steps"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-model-support"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
          "据 README，发现会用概念验证加以确认。",
          "本地模型：支持，包括离线使用；关键评估文档建议用云端模型。",
          "安装：需要 Docker，首次运行会下载沙箱镜像。",
          "许可：Apache 2.0；另有付费云平台。",
          "版本：1.8.1（2026 年 12 月 11 日）；代码最后更新于 2026 年 12 月 29 日。",
          "遥测：除非设置 `STRIX_TELEMETRY=0`，否则会发送使用数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据下列来源撰写，读取日期为 2027 年 1 月 1 日。PromptQuorum 未对 Strix 做实际上手测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Strix 之前",
        "content": "**请先确认模型、授权和遥测设置。**",
        "items": [
          "模型选择：[本地模型指南](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)称，多数本地模型（尤其 70B 以下）难以胜任这类代理任务。",
          "授权：README 要求只测试你拥有或获得明确书面许可的系统，并限于约定范围。",
          "在设置 `STRIX_TELEMETRY=0` 之前遥测一直开启。",
          "替代方案：需要自托管网页平台可选 [PentAGI](/zh/power-local-llm/pentagi-review)，目标是语言模型可选 [garak](/zh/power-local-llm/garak-review)。"
        ],
        "note": "该 Python 包标记为 alpha 阶段。"
      },
      "overview": {
        "id": "what-is-strix",
        "title": "什么是 Strix？",
        "content": [
          "**Strix 是 OmniSecure, Inc. 的命令行程序，在沙箱容器中指挥 AI 代理。** 据 README，代理会运行代码、探测网页应用和 API，并用概念验证确认发现。",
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
            "说明": "2026 年 12 月 29 日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy)（针对云平台）"
          }
        ],
        "note": "发布页还提供 macOS、Linux 和 Windows 的独立版本。通过 pip 或 pipx 安装需要 Python 3.12 或更高版本。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "Strix 安装步骤",
        "content": "**[快速开始](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)要求 Docker 处于运行状态并配置模型。**",
        "numberedItems": [
          "启动 Docker。",
          "安装 Strix：`curl -sSL https://strix.ai/install | bash`，或 `pipx install strix-agent`（Python 3.12 及以上）。",
          "选择模型：`export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` 和 `export LLM_API_KEY=\"your-api-key\"`。",
          "扫描你自己的代码：`strix --target ./app-directory`。首次运行会拉取沙箱镜像。",
          "用 `strix view` 查看历史记录。"
        ],
        "note": "文档列出的部分前沿云端模型需要通过提供商的网络安全项目获得访问权限。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": "**使用云端模型时，本机只需运行 Docker 和 Strix，繁重计算在服务商端。** 文档未给出最低内存或磁盘要求。",
        "items": [
          "本地模型则不同：指南称配置复杂且需要 GPU。",
          "发布版本提供 macOS、Linux 和 Windows 的独立可执行文件。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "本地模型支持",
        "content": "**Strix 可接入 Ollama、LM Studio、vLLM 等 OpenAI 兼容服务器，[指南](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)将其作为私密或隔离网络测试的途径。** Ollama 推荐模型为 Qwen3 VL、DeepSeek V3.1 和 Devstral 2。本地配置为 `export STRIX_LLM=\"ollama/qwen3-vl\"` 和 `export LLM_API_BASE=\"http://localhost:11434\"`。离线运行还应关闭遥测。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": "**以下命令来自 README。**",
        "items": [
          "`strix --target https://your-app.com`：评估正在运行的网页应用。",
          "`strix --target ./openapi.yaml --target https://api.your-app.com`：测试 API 描述文件中声明的接口。",
          "`strix -n --target https://your-app.com`：无交互界面运行，发现漏洞时返回非零退出码。",
          "`strix -n -t ./ --scan-mode quick`：README 中用于 GitHub Actions 的示例。"
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": "**多数来自本地模型指南，另有一条用户反馈。**",
        "items": [
          "沿用 Ollama 很小的默认上下文：应将 `num_ctx` 提高到至少 16k 至 32k，否则工具定义会被截断。",
          "推理模型保持思考模式开启：工具调用可能以纯文本返回，扫描停滞。",
          "对小模型期望过高：约 30B 以下的模型产生错误工具调用的频率远高于前沿模型。",
          "把空报告当作安全证明。有用户在 [issue 1439](https://github.com/usestrix/strix/issues/1439)（读取时未关闭）中称，用本地 70B 模型扫描时子代理有发现，但最终报告为 0 条。",
          "不填邮箱就想打开历史记录：面板要求验证邮箱才能解锁并发送报告。"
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
        "note": "两者范围不同：PentAGI 是网页平台，garak 测试语言模型。"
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
          },
          {
            "q": "Strix 能在没有网络时使用吗？",
            "a": "[本地模型指南](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)称，本地模型支持离线评估，数据留在本机。首次运行需要拉取沙箱镜像，并应用 `STRIX_TELEMETRY=0` 关闭遥测。"
          },
          {
            "q": "运行 Strix 安全吗？",
            "a": "它在沙箱容器中工作，但会真实攻击你指定的目标。仅用于你拥有或获书面授权的系统，最好不要使用生产数据。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在终端里用代理驱动的方式做测试、获得可复现的发现，并能提供够强的模型，Strix 值得一试。纯本地结果应在已知目标上核对，未经许可切勿运行。"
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — 公司信息与云端数据处理",
          "[快速开始](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Strix: فحص اختراق بالذكاء الاصطناعي مع إثباتات",
    "seoTitle": "مراجعة Strix: فحص اختراق بالذكاء الاصطناعي مع إثباتات",
    "intro": "أداة [Strix](https://www.strix.ai) برنامج سطر أوامر برخصة Apache 2.0 تنفّذ فيه وكلاء ذكاء اصطناعي اختبارات اختراق على الشيفرة وتطبيقات الويب. استخدمها فقط على أنظمة تملكها أو لديك إذن كتابي صريح باختبارها. تعتمد هذه المراجعة على الموقع الرسمي والمستودع ووثائقه.",
    "metaDescription": "مراجعة Strix: وكلاء ذكاء اصطناعي مفتوحة المصدر على GitHub تدعم النتائج بإثبات مفهوم. الإعداد والنماذج المحلية والقياس عن بُعد وشرط الإذن.",
    "twitterDescription": "يحاول وكلاء Strix تأكيد كل نتيجة بإثبات مفهوم عملي. الإعداد والنماذج المحلية والقياس عن بُعد وشرط الإذن.",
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
    "leadAnswerBlock": "**يشغّل Strix فرقاً من وكلاء الذكاء الاصطناعي لفحص تطبيقك أنت، ووفقاً للمشروع تُؤكَّد كل ثغرة بإثبات مفهوم عملي.** وهو مجاني ومفتوح المصدر، ويعمل بنماذج سحابية أو محلية عبر Ollama وLM Studio. للنتائج التي تعتمد عليها توصي الوثائق بنموذج سحابي قوي. لا تختبر إلا الأنظمة المصرح لك باختبارها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Strix مع نموذج محلي؟",
        "answer": "نعم. تصف [الوثائق](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) استخدام Ollama وLM Studio وخوادم متوافقة مع OpenAI، وتقول أيضا إن معظم النماذج المحلية، خصوصا دون 70B من المعاملات، تتعثر في هذا العمل.",
        "bullets": [
          "يتطلب Docker قيد التشغيل ونموذجاً لغوياً.",
          "يعمل مع Ollama وLM Studio.",
          "للأنظمة المصرح لك باختبارها فقط."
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
        "label": "خطوات إعداد Strix",
        "anchor": "setup-steps"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-model-support"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
          "تُتحقَّق النتائج بإثباتات مفهوم، وفق ملف README.",
          "النماذج المحلية: مدعومة حتى دون اتصال، وتوصي الوثائق بالسحابة للتقييمات الحساسة.",
          "الإعداد: يلزم Docker، ويُنزَّل في أول تشغيل ملف صورة بيئة معزولة.",
          "الرخصة: Apache 2.0، وتوجد إلى جانبها منصة سحابية مدفوعة.",
          "الإصدار: 1.8.1 بتاريخ 11 ديسمبر 2026، وآخر تحديث للشيفرة في 29 ديسمبر 2026.",
          "القياس عن بعد: تُرسل بيانات الاستخدام ما لم يُضبط `STRIX_TELEMETRY=0`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المدرجة أدناه، وقد قُرئت في 1 يناير 2027. لم تختبر PromptQuorum أداة Strix عملياً."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Strix",
        "content": "**تحقّق أولا من النموذج والإذن وإعداد القياس عن بعد.**",
        "items": [
          "اختيار النموذج: وفق [دليل النماذج المحلية](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) تتعثر معظم النماذج المحلية، خاصة دون 70B، في مهام الوكلاء هذه.",
          "الإذن: يطلب ملف README اختبار الأنظمة التي تملكها أو المصرّح لك بها كتابيا فقط، ضمن النطاق المتفق عليه.",
          "يبقى القياس عن بُعد مفعّلاً حتى تضبط `STRIX_TELEMETRY=0`.",
          "البدائل: [PentAGI](/ar/power-local-llm/pentagi-review) لمنصة ويب تستضيفها بنفسك، أو [garak](/ar/power-local-llm/garak-review) إذا كان الهدف نموذجا لغويا."
        ],
        "note": "حزمة Python مصنّفة بمرحلة ألفا."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "ما هو Strix؟",
        "content": [
          "**Strix برنامج سطر أوامر من شركة OmniSecure, Inc. يدير وكلاء ذكاء اصطناعي داخل حاوية معزولة.** وفق ملف README يشغّل الوكلاء الشيفرة ويفحصون تطبيقات الويب وواجهات API ويتحققون من النتائج بإثباتات مفهوم.",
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
            "التفاصيل": "29 ديسمبر 2026 (إيداع شيفرة)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "التفاصيل": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (تخص المنصة السحابية)"
          }
        ],
        "note": "تتضمن الإصدارات أيضا نسخا مستقلة لأنظمة macOS وLinux وWindows. ويتطلب التثبيت عبر pip أو pipx إصدار Python 3.12 أو أحدث."
      },
      "setup": {
        "id": "setup-steps",
        "title": "خطوات إعداد Strix",
        "content": "**يتطلب [البدء السريع](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx) تشغيل Docker واختيار نموذج.**",
        "numberedItems": [
          "شغّل Docker.",
          "ثبّت Strix:‏ `curl -sSL https://strix.ai/install | bash` أو `pipx install strix-agent` (مع Python 3.12 أو أحدث).",
          "اختر نموذجاً: `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"` و`export LLM_API_KEY=\"your-api-key\"`.",
          "افحص شيفرة تملكها: `strix --target ./app-directory`. يسحب التشغيل الأول صورة البيئة المعزولة.",
          "راجع عمليات الفحص السابقة بالأمر `strix view`."
        ],
        "note": "تتطلب بعض النماذج السحابية المتقدمة المذكورة في الوثائق وصولاً عبر برنامج الأمن السيبراني لدى المزود."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": "**مع نموذج سحابي يكفي أن يشغّل الجهاز Docker وStrix، أما العمل الثقيل فلدى المزود.** لم تُذكر حدود دنيا للذاكرة أو القرص.",
        "items": [
          "الأمر مختلف مع النماذج المحلية: يصف الدليل الإعداد بأنه معقد ويتطلب GPU.",
          "تتضمن الإصدارات نسخاً مستقلة لأنظمة macOS وLinux وWindows."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "دعم النماذج المحلية",
        "content": "**يعمل Strix مع Ollama وLM Studio وvLLM وخوادم أخرى متوافقة مع OpenAI، ويقدّم [الدليل](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) هذا المسار للاختبارات الخاصة أو المعزولة عن الشبكة.** يوصي مع Ollama بنماذج Qwen3 VL وDeepSeek V3.1 وDevstral 2. للإعداد المحلي: `export STRIX_LLM=\"ollama/qwen3-vl\"` و`export LLM_API_BASE=\"http://localhost:11434\"`. وللعمل دون اتصال أوقف القياس عن بُعد أيضاً."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "content": "**هذه الأوامر مأخوذة من ملف README.**",
        "items": [
          "`strix --target https://your-app.com` يقيّم تطبيق ويب قيد التشغيل.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com` يختبر نقاط الوصول المعلنة في وصف الواجهة.",
          "`strix -n --target https://your-app.com` يعمل دون شاشة تفاعلية ويخرج برمز غير صفري عند وجود ثغرات.",
          "`strix -n -t ./ --scan-mode quick` هو مثال README لفحص في GitHub Actions."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": "**معظمها من دليل النماذج المحلية، وواحدة تقرير من مستخدم.**",
        "items": [
          "ترك Ollama على سياقه الافتراضي الصغير: ارفع `num_ctx` إلى 16k–32k على الأقل وإلا قُطعت تعريفات الأدوات.",
          "ترك وضع التفكير مفعّلاً في نموذج استدلال: قد تصل استدعاءات الأدوات نصاً عادياً فلا يتقدم الفحص.",
          "توقع الكثير من النماذج الصغيرة: دون نحو 30B تنتج استدعاءات أدوات معطوبة أكثر بكثير من النماذج المتقدمة.",
          "قراءة تقرير فارغ على أنه دليل أمان. يذكر مستخدم في [المشكلة 1439](https://github.com/usestrix/strix/issues/1439)، وكانت مفتوحة عند القراءة، أن فحصاً بنموذج محلي 70B لم يسجل نتائج رغم أن الوكلاء الفرعيين وجدوها.",
          "توقع فتح عمليات سابقة دون بريد: تطلب لوحة التحكم عنواناً موثقاً لفتحها وإرسال التقارير."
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
        "note": "يختلف نطاقهما: PentAGI منصة ويب، وgarak يختبر النماذج اللغوية."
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
          },
          {
            "q": "هل يعمل Strix دون اتصال بالإنترنت؟",
            "a": "يقول [دليل النماذج المحلية](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx) إن النماذج المحلية تتيح تقييمات دون اتصال مع بقاء البيانات على جهازك. يحتاج التشغيل الأول إلى صورة البيئة المعزولة، وينبغي إيقاف القياس عن بُعد بضبط `STRIX_TELEMETRY=0`."
          },
          {
            "q": "هل تشغيل Strix آمن؟",
            "a": "يعمل داخل حاوية معزولة، لكنه يهاجم فعلاً الأهداف التي تحددها. استخدمه على أنظمة تملكها أو لديك إذن كتابي بها فقط، ويُفضّل دون بيانات إنتاجية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Strix التجربة إذا أردت اختبارات يقودها وكلاء من الطرفية بنتائج يمكن إعادة إنتاجها، وكان بإمكانك توفير نموذج قادر. تحقق من النتائج المحلية البحتة على هدف معروف ولا تشغّله دون إذن."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — بيانات الشركة والتعامل مع بيانات السحابة",
          "[البدء السريع](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Strix 리뷰: 개념 증명으로 확인하는 AI 모의해킹",
    "seoTitle": "Strix 리뷰: 개념 증명으로 확인하는 AI 모의해킹",
    "intro": "[Strix](https://www.strix.ai)는 AI 에이전트가 코드와 웹 애플리케이션에 침투 테스트를 수행하는 Apache 2.0 명령줄 도구입니다. 본인 소유이거나 명시적인 서면 허가를 받은 시스템에만 사용해야 합니다. 이 리뷰는 공식 사이트, 저장소, 문서를 바탕으로 합니다.",
    "metaDescription": "Strix 리뷰: GitHub의 오픈소스 AI 모의해킹 에이전트로, 발견을 개념 증명으로 뒷받침합니다. 설치, 로컬 모델, 원격 측정, 이용 조건 안내.",
    "twitterDescription": "Strix 에이전트는 발견마다 개념 증명으로 확인을 시도합니다. 설치, 로컬 모델, 원격 측정, 허가 조건.",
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
    "leadAnswerBlock": "**Strix는 여러 AI 에이전트가 사용자의 애플리케이션을 점검하는 도구로, 프로젝트 측에 따르면 발견한 문제는 실제로 동작하는 개념 증명(PoC)으로 확인합니다.** 무료 오픈소스이며 클라우드 모델이나 Ollama·LM Studio의 로컬 모델로 사용할 수 있습니다. 신뢰할 결과가 필요하면 문서는 강력한 클라우드 모델을 권합니다. 허가받은 시스템만 점검하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "Strix는 로컬 모델로 작동합니까?",
        "answer": "그렇습니다. [문서](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)는 Ollama, LM Studio, OpenAI 호환 서버를 설명합니다. 동시에 특히 70B 매개변수 미만의 로컬 모델 대부분이 어려움을 겪는다고 밝힙니다.",
        "bullets": [
          "실행 중인 Docker와 언어 모델이 필요합니다.",
          "Ollama와 LM Studio를 지원합니다.",
          "점검 허가를 받은 시스템 전용입니다."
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
        "label": "Strix 설치 방법",
        "anchor": "setup-steps"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-model-support"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자료에서 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
          "README에 따르면 발견은 개념 증명으로 검증합니다.",
          "로컬 모델: 오프라인 사용을 포함해 지원하며, 중요한 평가에는 문서가 클라우드 모델을 권합니다.",
          "설치: Docker가 필요하며 첫 실행 때 샌드박스 이미지를 내려받습니다.",
          "라이선스: Apache 2.0이며 유료 클라우드 플랫폼이 별도로 있습니다.",
          "버전: 1.8.1(2026년 12월 11일). 마지막 코드 업데이트는 2026년 12월 29일입니다.",
          "원격 측정: `STRIX_TELEMETRY=0`을 설정하지 않으면 사용 데이터가 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처(2027년 1월 1일 확인)를 바탕으로 합니다. PromptQuorum은 Strix를 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Strix 설치 전에",
        "content": "**먼저 모델, 허가, 원격 측정 설정을 확인하십시오.**",
        "items": [
          "모델 선택: [로컬 모델 가이드](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)에 따르면 대부분의 로컬 모델, 특히 70B 미만은 이런 에이전트 작업에 어려움을 겪습니다.",
          "허가: README는 본인 소유이거나 서면으로 명확히 허가받은 시스템만, 합의한 범위에서 점검하라고 안내합니다.",
          "`STRIX_TELEMETRY=0`을 설정하기 전까지 원격 측정이 켜져 있습니다.",
          "대안: 직접 호스팅하는 웹 플랫폼은 [PentAGI](/ko/power-local-llm/pentagi-review), 대상이 언어 모델이면 [garak](/ko/power-local-llm/garak-review)입니다."
        ],
        "note": "Python 패키지는 알파 단계로 분류되어 있습니다."
      },
      "overview": {
        "id": "what-is-strix",
        "title": "Strix 소개",
        "content": [
          "**Strix는 OmniSecure, Inc.의 명령줄 프로그램으로, 샌드박스 컨테이너 안의 AI 에이전트를 지휘합니다.** README에 따르면 에이전트는 코드를 실행하고 웹 애플리케이션과 API를 조사하며 개념 증명으로 발견을 검증합니다.",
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
            "내용": "2026년 12월 29일(코드 커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[strix.ai/privacy-policy](https://www.strix.ai/privacy-policy) (클라우드 플랫폼 대상)"
          }
        ],
        "note": "릴리스에는 macOS, Linux, Windows용 단독 실행 빌드도 있습니다. pip나 pipx 설치에는 Python 3.12 이상이 필요합니다."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Strix 설치 방법",
        "content": "**[빠른 시작](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)에는 실행 중인 Docker와 모델이 필요합니다.**",
        "numberedItems": [
          "Docker를 실행합니다.",
          "Strix를 설치합니다: `curl -sSL https://strix.ai/install | bash` 또는 `pipx install strix-agent`(Python 3.12 이상).",
          "모델을 지정합니다: `export STRIX_LLM=\"openrouter/z-ai/glm-5.3\"`, `export LLM_API_KEY=\"your-api-key\"`.",
          "본인 코드를 점검합니다: `strix --target ./app-directory`. 첫 실행에서 샌드박스 이미지를 내려받습니다.",
          "지난 실행은 `strix view`로 확인합니다."
        ],
        "note": "문서에 나오는 일부 최신 클라우드 모델은 제공업체의 사이버 보안 프로그램을 통해 이용 권한을 받아야 합니다."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": "**클라우드 모델을 쓰면 컴퓨터는 Docker와 Strix만 실행하면 되고, 무거운 연산은 제공업체에서 합니다.** 최소 RAM이나 디스크 용량은 제시되어 있지 않습니다.",
        "items": [
          "로컬 모델은 다릅니다. 가이드는 설정이 복잡하고 GPU가 필요하다고 설명합니다.",
          "릴리스에는 macOS, Linux, Windows용 독립 실행 빌드가 포함됩니다."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "로컬 모델 지원",
        "content": "**Strix는 Ollama, LM Studio, vLLM 등 OpenAI 호환 서버에서 동작하며, [가이드](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)는 비공개 또는 망분리 환경 점검용으로 이 방식을 안내합니다.** Ollama 권장 모델은 Qwen3 VL, DeepSeek V3.1, Devstral 2입니다. 로컬 설정은 `export STRIX_LLM=\"ollama/qwen3-vl\"`, `export LLM_API_BASE=\"http://localhost:11434\"`입니다. 오프라인으로 쓰려면 원격 측정도 끄십시오."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "content": "**아래 명령은 README에 나온 것입니다.**",
        "items": [
          "`strix --target https://your-app.com`: 운영 중인 웹 애플리케이션을 평가합니다.",
          "`strix --target ./openapi.yaml --target https://api.your-app.com`: API 명세에 선언된 엔드포인트를 점검합니다.",
          "`strix -n --target https://your-app.com`: 대화형 화면 없이 실행하며 취약점이 있으면 0이 아닌 종료 코드를 반환합니다.",
          "`strix -n -t ./ --scan-mode quick`: README의 GitHub Actions 예시입니다."
        ]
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": "**대부분 로컬 모델 가이드에 근거하며, 하나는 사용자 보고입니다.**",
        "items": [
          "Ollama의 작은 기본 컨텍스트를 그대로 두기: `num_ctx`를 16k~32k 이상으로 올리지 않으면 도구 정의가 잘립니다.",
          "추론 모델의 사고 모드를 켜 두기: 도구 호출이 일반 텍스트로 와서 점검이 진행되지 않을 수 있습니다.",
          "작은 모델에 과도하게 기대하기: 약 30B 미만은 최신 모델보다 잘못된 도구 호출을 훨씬 자주 만듭니다.",
          "빈 보고서를 안전의 증거로 읽기. 한 사용자는 [issue 1439](https://github.com/usestrix/strix/issues/1439)(확인 당시 열려 있음)에서 로컬 70B 모델 점검 때 하위 에이전트가 발견했는데도 보고가 0건이었다고 전합니다.",
          "이메일 없이 이전 실행을 열려고 하기: 대시보드는 잠금 해제와 보고서 발송에 인증된 주소를 요구합니다."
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
        "note": "두 도구는 범위가 다릅니다. PentAGI는 웹 플랫폼이고 garak은 언어 모델을 점검합니다."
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
          },
          {
            "q": "Strix는 인터넷 없이도 동작합니까?",
            "a": "[로컬 모델 가이드](https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx)는 로컬 모델로 데이터를 내 컴퓨터에 둔 채 오프라인 평가가 가능하다고 설명합니다. 첫 실행에는 샌드박스 이미지가 필요하며, `STRIX_TELEMETRY=0`으로 원격 측정도 끄십시오."
          },
          {
            "q": "Strix를 실행해도 안전합니까?",
            "a": "샌드박스 컨테이너 안에서 작동하지만 지정한 대상을 실제로 공격합니다. 본인 소유이거나 서면 허가를 받은 시스템에서만, 가급적 운영 데이터 없이 사용하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "터미널에서 에이전트 기반 점검을 하고 재현 가능한 발견을 원하며 충분한 모델을 제공할 수 있다면 Strix를 써 볼 만합니다. 로컬 전용 결과는 아는 대상으로 검증하고, 허가 없이는 실행하지 마십시오."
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
          "[Strix privacy policy](https://www.strix.ai/privacy-policy) — 회사 정보와 클라우드 데이터 처리",
          "[빠른 시작](https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx)"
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
  }
}
