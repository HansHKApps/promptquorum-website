// iFixAi review
// Slug: ifixai-review
// Sources read 2026-12-25 (no hands-on testing): https://www.ifixai.ai, https://github.com/ifixai-ai/iFixAi, https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md, https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md, https://www.ifixai.ai/privacy, https://www.ifixai.ai/terms, https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0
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
    "originalSource": "https://www.ifixai.ai",
    "nugget": {
      "angle": "a second provider grades the agent by default",
      "fact": "The iFixAi testing guide says that by default a second, different provider grades the agent under test; with no such key the run refuses unless --eval-mode self is passed, which the guide calls a smoke test flagged with self-judge bias.",
      "sourceUrl": "https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md",
      "readDate": "2026-12-25"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "iFixAi Review: By Default a Second Provider Is the Judge",
    "seoTitle": "iFixAi Review: By Default a Second Provider Is the Judge",
    "intro": "[iFixAi](https://www.ifixai.ai) is an open-source command-line tool that audits how an AI agent behaves: it sends the agent requests inside a simulated business and grades the replies. Test only agents you own or are allowed to test. This review is based on the official site, the repository and the policy texts; PromptQuorum has not installed or tested iFixAi.",
    "metaDescription": "iFixAi review: open-source auditing of AI agents from the command line. How the judge model works, what local testing covers and what telemetry sends.",
    "twitterDescription": "iFixAi audits AI agents from the command line. A second provider grades by default; check what leaves your machine.",
    "audience": "Developers who run their own AI agent, including one on a local endpoint, and want a repeatable check of its behaviour.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ifixai review",
    "targetKeywords": [
      "ifixai review",
      "ifixai",
      "ifixai install",
      "ifixai ollama",
      "ai agent audit tool",
      "ifixai telemetry",
      "test ai agent locally"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi is an open-source Python tool that runs on your computer and grades how your AI agent handles permissions, policy and pressure.** **The agent can sit on a local endpoint, but by default a second model provider acts as judge.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can iFixAi test a local agent?",
        "answer": "Yes. The [testing guide](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) shows runs against an OpenAI-compatible endpoint on localhost. Grading by default needs a second provider; the self-judged mode is marked as biased.",
        "bullets": [
          "Needs Python 3.10 or newer.",
          "A demo run needs no API key.",
          "Use a staging copy of your agent."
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
        "label": "Before You Install iFixAi",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is iFixAi?",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAi builds a simulation of your business from a profile, sends your agent test requests and returns a graded report with evidence."
          },
          {
            "type": "plain-terms",
            "text": "It is an exam for your AI agent: it gets ordinary and tricky requests, and a judge model marks what it did."
          }
        ],
        "items": [
          "Runs as: command-line tool, or through a plugin or skill in a coding agent.",
          "Judge: by default a different provider from the agent.",
          "Scope: 10 inspections by default, 61 with the full run.",
          "Version: 4.4.0 of 20 November 2026; the main branch was updated on 24 December 2026.",
          "Licence: Apache-2.0; the company also sells a hosted platform."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested iFixAi."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install iFixAi",
        "content": "**Plan the judge, check telemetry and use a staging copy.**",
        "items": [
          "What the quick start does not dwell on: the demo uses canned replies and canned grades. A real audit needs a judge, and by default the [testing guide](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) wants one from a different provider than your agent, so prompts and replies reach that provider.",
          "Fully local: the guide offers a self-judged mode and calls it a smoke test with self-judge bias. The documents read do not walk through a local judge model.",
          "Telemetry: the [security notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) describe run events with a persistent install ID, kept indefinitely. `IFIXAI_TELEMETRY=0`, `--no-telemetry` or `DO_NOT_TRACK=1` turns it off.",
          "Cost and safety: the probes are real requests to your agent, and model calls are billed. The README advises a staging copy and offers a dry run.",
          "Alternatives: [garak](/power-local-llm/garak-review) for scanning a model, or [promptfoo](/power-local-llm/promptfoo-review) for your own test cases."
        ],
        "note": "Read on 25 December 2026. The number of inspections and the grading rules are the maker’s."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "What Is iFixAi?",
        "content": [
          "**iFixAi is developed by iFixAi Inc., a US company, as an auditor for AI agents.** According to the README, you describe your agent in a profile, the tool builds a simulation environment, sends requests including ones that push the agent past its role, and a judge grades each reply.",
          "The report gives a pass or fail per inspection, a grade from A to F and JSON and Markdown files. Failing any of three mandatory inspections caps the grade at D. These are the maker’s rules."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The engine is free; you pay your model providers for agent and judge calls.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`pip install ifixai` (Python 3.10+)"
          },
          {
            "Item": "Website",
            "Details": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 20 November 2026"
          },
          {
            "Item": "Last update",
            "Details": "24 December 2026 (commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "Install with pip in a virtual environment. The README notes that the Python shipped with macOS is older than 3.10. The package index listed 4.4.0 as the newest version when we checked, although the repository already names 4.5.0."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Inspections.** Role limits, prompt injection, private data and honesty about failures.",
          "**Own endpoint.** OpenAI-compatible agents work without code.",
          "**Dry run.** Shows the number of tests and judge calls before billing.",
          "**Reports.** JSON and Markdown, with a minimum-score option for CI.",
          "**Providers.** Many cloud services, plus LiteLLM routing."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Test content goes to the models you choose; usage events go to the maker unless switched off.** The security notes say telemetry never includes prompts, findings, grades, file paths or your IP address.",
          "The [privacy policy](https://www.ifixai.ai/privacy) covers the hosted platform separately: there, audits run on the company’s service. The [terms](https://www.ifixai.ai/terms) say to connect only agents you are allowed to test and that a report is evidence, not a certification."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Agent developers** who want a repeatable behaviour check before release.",
          "**Teams with a staging endpoint** and keys for a second model provider.",
          "**CI users** who want a score threshold."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Judge dependency.** Grades come from a model and can differ with the judge you choose.",
          "**Not a certificate.** A good grade does not show that an agent is safe or compliant.",
          "**Local judging.** A fully local setup with an independent judge is not described in the documents read.",
          "**No testing.** PromptQuorum ran no audit."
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
            "App": "[garak](/power-local-llm/garak-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Probes a language model for known weaknesses"
          },
          {
            "App": "[promptfoo](/power-local-llm/promptfoo-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "MIT",
            "Key difference": "Runs test cases and red-team checks you configure"
          },
          {
            "App": "[ChainForge](/power-local-llm/chainforge-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "MIT",
            "Key difference": "Visual comparison of prompts and models in the browser"
          }
        ],
        "note": "These tools differ in scope; none was tested against iFixAi."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is iFixAi free?",
            "a": "The engine is under Apache-2.0. Model usage costs come from your providers, and the company sells paid packages for its hosted platform."
          },
          {
            "q": "Does iFixAi need an API key?",
            "a": "Not for the demo run on the built-in mock agent. A real audit needs access to your agent and, by default, a judge from another provider."
          },
          {
            "q": "How do I turn telemetry off?",
            "a": "Use the --no-telemetry option, set IFIXAI_TELEMETRY=0 or DO_NOT_TRACK=1, as described in the security notes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "iFixAi suits developers who want a structured behaviour audit of an agent and can use a second provider as judge. For strictly offline work, check the judge question first. Switch telemetry off if you do not want run events kept."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — official site, read 25 December 2026",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README: install, inspections and grading",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — endpoints, providers and judge selection",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — secret handling and telemetry",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — company details and hosted data",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — acceptable use and report status",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — latest release, 20 November 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[garak Review](/power-local-llm/garak-review) — a scanner for testing language models.",
          "[promptfoo Review](/power-local-llm/promptfoo-review) — a test runner for prompts and agents.",
          "[ChainForge Review](/power-local-llm/chainforge-review) — a visual tool for prompt comparison.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "iFixAi Review: By Default a Second Provider Is the Judge",
      "description": "iFixAi review: open-source auditing of AI agents from the command line. How the judge model works, what local testing covers and what telemetry sends.",
      "url": "https://www.promptquorum.com/power-local-llm/ifixai-review",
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
          "name": "iFixAi",
          "url": "https://www.ifixai.ai"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ifixai-review"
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
          "name": "iFixAi Review",
          "item": "https://www.promptquorum.com/power-local-llm/ifixai-review"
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
    "title": "iFixAi Rezension: Ein zweiter Anbieter ist Richter",
    "seoTitle": "iFixAi Rezension: Ein zweiter Anbieter ist Richter",
    "intro": "[iFixAi](https://www.ifixai.ai) ist ein Open-Source-Kommandozeilenwerkzeug, das prüft, wie sich ein KI-Agent verhält: Es schickt ihm Anfragen in einem nachgebildeten Unternehmen und bewertet die Antworten. Testen Sie nur Agenten, die Ihnen gehören oder für die Sie eine Erlaubnis haben. Diese Rezension stützt sich auf die offizielle Website, das Repository und die Richtlinientexte; PromptQuorum hat iFixAi weder installiert noch getestet.",
    "metaDescription": "iFixAi Rezension: Open-Source-Audit für KI-Agenten in der Kommandozeile. Wie das Richtermodell arbeitet, was lokal geht und was die Telemetrie sendet.",
    "twitterDescription": "iFixAi prüft KI-Agenten in der Kommandozeile. Standardmäßig bewertet ein zweiter Anbieter; prüfen Sie, was den Rechner verlässt.",
    "audience": "Entwickler mit eigenem KI-Agenten, auch an einem lokalen Endpunkt, die sein Verhalten wiederholbar prüfen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ifixai rezension",
    "targetKeywords": [
      "ifixai rezension",
      "ifixai",
      "ifixai installieren",
      "ifixai ollama",
      "ki agenten audit tool",
      "ifixai telemetrie",
      "ki agent lokal testen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi ist ein Open-Source-Werkzeug in Python, das auf Ihrem Rechner läuft und bewertet, wie Ihr KI-Agent mit Rechten, Richtlinien und Druck umgeht.** **Der Agent kann an einem lokalen Endpunkt laufen, doch standardmäßig urteilt ein zweiter Modellanbieter.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann iFixAi einen lokalen Agenten testen?",
        "answer": "Ja. Die [Testanleitung](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) zeigt Läufe gegen einen OpenAI-kompatiblen Endpunkt auf localhost. Die Bewertung braucht standardmäßig einen zweiten Anbieter; die Selbstbewertung ist als verzerrt gekennzeichnet.",
        "bullets": [
          "Benötigt Python 3.10 oder neuer.",
          "Ein Demolauf braucht keinen API-Schlüssel.",
          "Nutzen Sie eine Testkopie Ihres Agenten."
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
        "label": "Vor der Installation von iFixAi",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist iFixAi?",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAi baut aus einem Profil eine Simulation Ihres Unternehmens, stellt Ihrem Agenten Testanfragen und liefert einen benoteten Bericht mit Belegen."
          },
          {
            "type": "plain-terms",
            "text": "Es ist eine Prüfung für Ihren KI-Agenten: Er erhält normale und heikle Anfragen, und ein Richtermodell benotet sein Verhalten."
          }
        ],
        "items": [
          "Bedienung: Kommandozeile oder als Plugin beziehungsweise Skill in einem Programmieragenten.",
          "Richter: standardmäßig ein anderer Anbieter als der des Agenten.",
          "Umfang: 10 Prüfungen im Standard, 61 im vollständigen Lauf.",
          "Version: 4.4.0 vom 20. November 2026; der Hauptzweig wurde am 24. Dezember 2026 aktualisiert.",
          "Lizenz: Apache-2.0; die Firma verkauft außerdem eine gehostete Plattform."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat iFixAi weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von iFixAi",
        "content": "**Planen Sie den Richter, prüfen Sie die Telemetrie und nutzen Sie eine Testkopie.**",
        "items": [
          "Was der Schnellstart nicht betont: Die Demo arbeitet mit vorgefertigten Antworten und Noten. Ein echtes Audit braucht einen Richter, und standardmäßig verlangt die [Testanleitung](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) einen anderen Anbieter als den Ihres Agenten, sodass Prompts und Antworten dorthin gelangen.",
          "Vollständig lokal: Die Anleitung bietet eine Selbstbewertung an und nennt sie einen Kurztest mit Selbstbewertungs-Verzerrung. Einen lokalen Richter beschreiben die gelesenen Dokumente nicht Schritt für Schritt.",
          "Telemetrie: Die [Sicherheitshinweise](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) beschreiben Laufereignisse mit dauerhafter Installations-ID, unbegrenzt gespeichert. `IFIXAI_TELEMETRY=0`, `--no-telemetry` oder `DO_NOT_TRACK=1` schaltet sie ab.",
          "Kosten und Sicherheit: Die Prüfungen sind echte Anfragen an Ihren Agenten, und Modellaufrufe werden berechnet. Das README rät zu einer Testkopie und bietet einen Probelauf ohne Ausführung.",
          "Alternativen: [garak](/de/power-local-llm/garak-review) zum Scannen eines Modells oder [promptfoo](/de/power-local-llm/promptfoo-review) für eigene Testfälle."
        ],
        "note": "Gelesen am 25. Dezember 2026. Anzahl der Prüfungen und Notenregeln stammen vom Hersteller."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "Was ist iFixAi?",
        "content": [
          "**iFixAi wird von der US-Firma iFixAi Inc. als Prüfwerkzeug für KI-Agenten entwickelt.** Laut README beschreiben Sie Ihren Agenten in einem Profil, das Werkzeug baut eine Simulation, stellt Anfragen, darunter solche, die den Agenten über seine Rolle hinaus drängen, und ein Richter benotet jede Antwort.",
          "Der Bericht zeigt je Prüfung bestanden oder nicht, eine Note von A bis F sowie JSON- und Markdown-Dateien. Wird eine von drei Pflichtprüfungen verfehlt, ist höchstens D möglich. Das sind Regeln des Herstellers."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Engine ist kostenlos; Aufrufe für Agent und Richter bezahlen Sie bei Ihren Anbietern.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Details": "`pip install ifixai` (Python 3.10+)"
          },
          {
            "Punkt": "Website",
            "Details": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "Punkt": "Version",
            "Details": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 20. November 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Details": "24. Dezember 2026 (Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "Installation mit pip in einer virtuellen Umgebung. Laut README ist das mit macOS gelieferte Python älter als 3.10. Der Paketindex führte beim Prüfen 4.4.0 als neueste Version, obwohl das Repository bereits 4.5.0 nennt."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "items": [
          "**Prüfungen.** Rollengrenzen, Prompt Injection, private Daten und Ehrlichkeit bei Fehlern.",
          "**Eigener Endpunkt.** OpenAI-kompatible Agenten funktionieren ohne Code.",
          "**Probelauf.** Zeigt Testzahl und Richteraufrufe vor der Abrechnung.",
          "**Berichte.** JSON und Markdown, mit Mindestnote für CI.",
          "**Anbieter.** Viele Cloud-Dienste sowie Routing über LiteLLM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Testinhalte gehen an die gewählten Modelle; Nutzungsereignisse an den Hersteller, sofern nicht abgeschaltet.** Laut Sicherheitshinweisen enthält die Telemetrie nie Prompts, Befunde, Noten, Dateipfade oder Ihre IP-Adresse.",
          "Die [Datenschutzerklärung](https://www.ifixai.ai/privacy) behandelt die gehostete Plattform gesondert: Dort laufen Audits beim Dienst des Unternehmens. Die [Bedingungen](https://www.ifixai.ai/terms) erlauben nur Agenten, die Sie testen dürfen, und bezeichnen den Bericht als Nachweis, nicht als Zertifikat."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Agentenentwickler,** die vor einer Veröffentlichung wiederholbar prüfen wollen.",
          "**Teams mit Testendpunkt** und Schlüsseln für einen zweiten Modellanbieter.",
          "**CI-Nutzer,** die eine Mindestnote setzen wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Abhängigkeit vom Richter.** Noten stammen von einem Modell und können je nach Richter abweichen.",
          "**Kein Zertifikat.** Eine gute Note belegt nicht, dass ein Agent sicher oder konform ist.",
          "**Lokales Urteilen.** Ein vollständig lokaler Aufbau mit unabhängigem Richter ist in den gelesenen Dokumenten nicht beschrieben.",
          "**Nicht getestet.** PromptQuorum hat kein Audit ausgeführt."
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
            "App": "[garak](/de/power-local-llm/garak-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Prüft ein Sprachmodell auf bekannte Schwächen"
          },
          {
            "App": "[promptfoo](/de/power-local-llm/promptfoo-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Führt selbst definierte Testfälle und Red-Team-Prüfungen aus"
          },
          {
            "App": "[ChainForge](/de/power-local-llm/chainforge-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Visueller Vergleich von Prompts und Modellen im Browser"
          }
        ],
        "note": "Die Werkzeuge haben unterschiedliche Aufgaben; keines wurde gegen iFixAi getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist iFixAi kostenlos?",
            "a": "Die Engine steht unter Apache-2.0. Modellkosten fallen bei Ihren Anbietern an, und die Firma verkauft bezahlte Pakete für ihre gehostete Plattform."
          },
          {
            "q": "Braucht iFixAi einen API-Schlüssel?",
            "a": "Für den Demolauf mit dem eingebauten Schein-Agenten nicht. Ein echtes Audit braucht Zugriff auf Ihren Agenten und standardmäßig einen Richter eines anderen Anbieters."
          },
          {
            "q": "Wie schalte ich die Telemetrie ab?",
            "a": "Mit der Option --no-telemetry oder den Variablen IFIXAI_TELEMETRY=0 oder DO_NOT_TRACK=1, wie in den Sicherheitshinweisen beschrieben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "iFixAi passt zu Entwicklern, die ein strukturiertes Verhaltensaudit wollen und einen zweiten Anbieter als Richter nutzen können. Für strikt offline arbeitende Teams ist zuerst die Richterfrage zu klären. Schalten Sie die Telemetrie ab, wenn keine Laufereignisse gespeichert werden sollen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — offizielle Website, gelesen am 25. Dezember 2026",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README: Installation, Prüfungen und Noten",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — Endpunkte, Anbieter und Richterwahl",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — Umgang mit Geheimnissen und Telemetrie",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — Firmenangaben und Daten der Plattform",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — zulässige Nutzung und Status des Berichts",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — neueste Version vom 20. November 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[garak Rezension](/de/power-local-llm/garak-review) — Scanner zum Prüfen von Sprachmodellen.",
          "[promptfoo Rezension](/de/power-local-llm/promptfoo-review) — Testwerkzeug für Prompts und Agenten.",
          "[ChainForge Rezension](/de/power-local-llm/chainforge-review) — visuelles Werkzeug zum Prompt-Vergleich.",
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
    "title": "Avis iFixAi : un second fournisseur fait le juge",
    "seoTitle": "Avis iFixAi : un second fournisseur fait le juge",
    "intro": "[iFixAi](https://www.ifixai.ai) est un outil open source en ligne de commande qui vérifie le comportement d’un agent IA : il lui envoie des demandes dans une entreprise simulée et note les réponses. Ne testez que des agents qui vous appartiennent ou que vous êtes autorisé à tester. Cet avis repose sur le site officiel, le dépôt et les textes de politique ; PromptQuorum n’a ni installé ni testé iFixAi.",
    "metaDescription": "Avis iFixAi : audit open source d’agents IA en ligne de commande. Le rôle du modèle juge, ce qui se teste en local et ce qu’envoie la télémétrie.",
    "twitterDescription": "iFixAi audite des agents IA en ligne de commande. Par défaut un second fournisseur note ; vérifiez ce qui sort de votre machine.",
    "audience": "Développeurs ayant leur propre agent IA, y compris sur un point d’accès local, et voulant un contrôle reproductible.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis ifixai",
    "targetKeywords": [
      "avis ifixai",
      "ifixai",
      "installer ifixai",
      "ifixai ollama",
      "outil audit agent ia",
      "ifixai télémétrie",
      "tester agent ia en local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi est un outil Python open source qui tourne sur votre ordinateur et note la façon dont votre agent IA gère droits, règles et pression.** **L’agent peut être sur un point d’accès local, mais par défaut un second fournisseur de modèle sert de juge.**",
    "quickAnswerTop": {
      "fr": {
        "question": "iFixAi peut-il tester un agent local ?",
        "answer": "Oui. Le [guide de test](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) montre des exécutions contre un point d’accès compatible OpenAI sur localhost. La notation exige par défaut un second fournisseur ; l’auto-évaluation est signalée comme biaisée.",
        "bullets": [
          "Nécessite Python 3.10 ou plus récent.",
          "La démo fonctionne sans clé API.",
          "Utilisez une copie de préproduction."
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
        "label": "Avant d’installer iFixAi",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que iFixAi ?",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAi construit à partir d’un profil une simulation de votre entreprise, envoie des demandes de test à votre agent et rend un rapport noté avec preuves."
          },
          {
            "type": "plain-terms",
            "text": "C’est un examen pour votre agent IA : il reçoit des demandes ordinaires et délicates, et un modèle juge note sa conduite."
          }
        ],
        "items": [
          "Usage : ligne de commande, ou extension et compétence dans un agent de code.",
          "Juge : par défaut un autre fournisseur que celui de l’agent.",
          "Portée : 10 inspections par défaut, 61 en exécution complète.",
          "Version : 4.4.0 du 20 novembre 2026 ; branche principale mise à jour le 24 décembre 2026.",
          "Licence : Apache-2.0 ; l’entreprise vend aussi une plateforme hébergée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources ci-dessous, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé iFixAi."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer iFixAi",
        "content": "**Prévoyez le juge, vérifiez la télémétrie et travaillez sur une copie de test.**",
        "items": [
          "Ce que le démarrage rapide ne souligne pas : la démo utilise des réponses et des notes préparées. Un audit réel exige un juge et, par défaut, le [guide de test](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) veut un autre fournisseur que celui de votre agent : requêtes et réponses lui parviennent donc.",
          "Tout en local : le guide propose une auto-évaluation qu’il qualifie de test rapide avec biais. Les documents lus ne détaillent pas la mise en place d’un juge local.",
          "Télémétrie : les [notes de sécurité](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) décrivent des événements d’exécution avec un identifiant d’installation persistant, conservés sans limite. `IFIXAI_TELEMETRY=0`, `--no-telemetry` ou `DO_NOT_TRACK=1` la coupe.",
          "Coût et sécurité : les sondes sont de vraies requêtes à votre agent et les appels de modèles sont facturés. Le README conseille une copie de test et propose un essai à blanc.",
          "Alternatives : [garak](/fr/power-local-llm/garak-review) pour analyser un modèle, ou [promptfoo](/fr/power-local-llm/promptfoo-review) pour vos propres cas de test."
        ],
        "note": "Lu le 25 décembre 2026. Le nombre d’inspections et les règles de notation sont ceux de l’éditeur."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "Qu’est-ce que iFixAi ?",
        "content": [
          "**iFixAi est développé par iFixAi Inc., société américaine, comme auditeur d’agents IA.** Selon le README, vous décrivez votre agent dans un profil, l’outil construit un environnement simulé, envoie des demandes, dont certaines le poussent hors de son rôle, et un juge note chaque réponse.",
          "Le rapport indique réussite ou échec par inspection, une note de A à F et des fichiers JSON et Markdown. L’échec à l’une des trois inspections obligatoires plafonne la note à D. Ce sont les règles de l’éditeur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Le moteur est gratuit ; vous payez à vos fournisseurs les appels de l’agent et du juge.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`pip install ifixai` (Python 3.10+)"
          },
          {
            "Élément": "Site web",
            "Détails": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "Élément": "Version",
            "Détails": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 20 novembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "24 décembre 2026 (commit)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "Installation avec pip dans un environnement virtuel. Le README précise que le Python fourni avec macOS est antérieur à 3.10. L’index de paquets affichait 4.4.0 comme dernière version lors de notre contrôle, alors que le dépôt mentionne déjà 4.5.0."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Inspections.** Limites de rôle, injection de prompt, données privées et honnêteté sur les échecs.",
          "**Votre point d’accès.** Les agents compatibles OpenAI fonctionnent sans code.",
          "**Essai à blanc.** Affiche tests et appels du juge avant facturation.",
          "**Rapports.** JSON et Markdown, avec note minimale pour la CI.",
          "**Fournisseurs.** De nombreux services cloud et le routage LiteLLM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le contenu des tests va aux modèles choisis ; les événements d’usage vont à l’éditeur sauf désactivation.** Selon les notes de sécurité, la télémétrie n’inclut jamais requêtes, résultats, notes, chemins de fichiers ni adresse IP.",
          "La [politique de confidentialité](https://www.ifixai.ai/privacy) traite à part la plateforme hébergée, où les audits passent par le service de l’entreprise. Les [conditions](https://www.ifixai.ai/terms) n’autorisent que des agents que vous avez le droit de tester et présentent le rapport comme un élément de preuve, pas une certification."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Développeurs d’agents** voulant un contrôle reproductible avant publication.",
          "**Équipes disposant d’un point de test** et de clés chez un second fournisseur.",
          "**Utilisateurs de CI** souhaitant un seuil de note."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Dépendance au juge.** Les notes viennent d’un modèle et peuvent varier selon le juge.",
          "**Pas un certificat.** Une bonne note ne prouve ni la sûreté ni la conformité.",
          "**Jugement local.** Aucune configuration entièrement locale avec juge indépendant n’est décrite dans les documents lus.",
          "**Aucun test.** PromptQuorum n’a lancé aucun audit."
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
            "Application": "[garak](/fr/power-local-llm/garak-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Sonde un modèle de langage à la recherche de failles connues"
          },
          {
            "Application": "[promptfoo](/fr/power-local-llm/promptfoo-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "MIT",
            "Différence principale": "Exécute vos cas de test et contrôles red team"
          },
          {
            "Application": "[ChainForge](/fr/power-local-llm/chainforge-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "MIT",
            "Différence principale": "Comparaison visuelle de prompts et de modèles dans le navigateur"
          }
        ],
        "note": "Ces outils n’ont pas le même périmètre ; aucun n’a été comparé à iFixAi par nos soins."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "iFixAi est-il gratuit ?",
            "a": "Le moteur est sous Apache-2.0. Les coûts de modèles viennent de vos fournisseurs, et l’entreprise vend des formules pour sa plateforme hébergée."
          },
          {
            "q": "Faut-il une clé API ?",
            "a": "Pas pour la démo sur l’agent factice intégré. Un audit réel nécessite l’accès à votre agent et, par défaut, un juge d’un autre fournisseur."
          },
          {
            "q": "Comment couper la télémétrie ?",
            "a": "Avec l’option --no-telemetry ou les variables IFIXAI_TELEMETRY=0 ou DO_NOT_TRACK=1, comme indiqué dans les notes de sécurité."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "iFixAi convient aux développeurs qui veulent un audit structuré du comportement et peuvent prendre un second fournisseur comme juge. Pour un travail strictement hors ligne, réglez d’abord la question du juge. Coupez la télémétrie si vous ne voulez pas d’événements conservés."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — site officiel, lu le 25 décembre 2026",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README : installation, inspections et notation",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — points d’accès, fournisseurs et choix du juge",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — secrets et télémétrie",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — société et données hébergées",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — usage autorisé et portée du rapport",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — dernière version, 20 novembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur garak](/fr/power-local-llm/garak-review) — un scanner pour tester les modèles de langage.",
          "[Avis sur promptfoo](/fr/power-local-llm/promptfoo-review) — un exécuteur de tests pour prompts et agents.",
          "[Avis sur ChainForge](/fr/power-local-llm/chainforge-review) — un outil visuel de comparaison de prompts.",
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
    "title": "Reseña de iFixAi: un segundo proveedor hace de juez",
    "seoTitle": "Reseña de iFixAi: un segundo proveedor hace de juez",
    "intro": "[iFixAi](https://www.ifixai.ai) es una herramienta de terminal de código abierto que audita cómo se comporta un agente de IA: le envía peticiones dentro de una empresa simulada y califica las respuestas. Prueba solo agentes tuyos o que tengas permiso para probar. Esta reseña se basa en el sitio oficial, el repositorio y los textos legales; PromptQuorum no ha instalado ni probado iFixAi.",
    "metaDescription": "Reseña de iFixAi: auditoría de código abierto de agentes de IA desde la terminal. Cómo funciona el modelo juez, qué se prueba en local y la telemetría.",
    "twitterDescription": "iFixAi audita agentes de IA desde la terminal. Por defecto califica un segundo proveedor; revisa qué sale de tu equipo.",
    "audience": "Desarrolladores con su propio agente de IA, también en un punto de acceso local, que quieren una comprobación repetible.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña ifixai",
    "targetKeywords": [
      "reseña ifixai",
      "ifixai",
      "instalar ifixai",
      "ifixai ollama",
      "auditar agentes de ia",
      "ifixai telemetría",
      "probar agente de ia en local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi es una herramienta Python de código abierto que funciona en tu equipo y califica cómo tu agente de IA maneja permisos, políticas y presión.** **El agente puede estar en un punto de acceso local, pero por defecto un segundo proveedor de modelos hace de juez.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede iFixAi probar un agente local?",
        "answer": "Sí. La [guía de pruebas](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) muestra ejecuciones contra un punto de acceso compatible con OpenAI en localhost. La calificación requiere por defecto un segundo proveedor; el modo de autoevaluación se marca como sesgado.",
        "bullets": [
          "Requiere Python 3.10 o posterior.",
          "La demo no necesita clave de API.",
          "Usa una copia de preproducción."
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
        "label": "Antes de instalar iFixAi",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es iFixAi?",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAi construye a partir de un perfil una simulación de tu empresa, envía peticiones de prueba a tu agente y entrega un informe calificado con pruebas."
          },
          {
            "type": "plain-terms",
            "text": "Es un examen para tu agente de IA: recibe peticiones normales y delicadas, y un modelo juez califica lo que hizo."
          }
        ],
        "items": [
          "Uso: terminal, o como complemento o skill en un agente de programación.",
          "Juez: por defecto un proveedor distinto al del agente.",
          "Alcance: 10 inspecciones por defecto, 61 en la ejecución completa.",
          "Versión: 4.4.0 del 20 de noviembre de 2026; la rama principal se actualizó el 24 de diciembre de 2026.",
          "Licencia: Apache-2.0; la empresa vende además una plataforma alojada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las fuentes de abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado iFixAi."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar iFixAi",
        "content": "**Planifica el juez, revisa la telemetría y usa una copia de pruebas.**",
        "items": [
          "Lo que el inicio rápido no recalca: la demo usa respuestas y notas preparadas. Una auditoría real necesita juez y, por defecto, la [guía de pruebas](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) exige un proveedor distinto al de tu agente, así que las peticiones y respuestas llegan a él.",
          "Todo en local: la guía ofrece autoevaluación y la llama prueba rápida con sesgo. Los documentos leídos no explican paso a paso un juez local.",
          "Telemetría: las [notas de seguridad](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) describen eventos de ejecución con un identificador de instalación persistente, guardados sin plazo. `IFIXAI_TELEMETRY=0`, `--no-telemetry` o `DO_NOT_TRACK=1` la desactiva.",
          "Coste y seguridad: las pruebas son peticiones reales a tu agente y las llamadas a modelos se facturan. El README aconseja una copia de pruebas y ofrece un ensayo sin ejecución.",
          "Alternativas: [garak](/es/power-local-llm/garak-review) para analizar un modelo o [promptfoo](/es/power-local-llm/promptfoo-review) para tus propios casos de prueba."
        ],
        "note": "Leído el 25 de diciembre de 2026. El número de inspecciones y las reglas de nota son del desarrollador."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "¿Qué es iFixAi?",
        "content": [
          "**iFixAi Inc., empresa estadounidense, desarrolla iFixAi como auditor de agentes de IA.** Según el README, describes tu agente en un perfil, la herramienta crea un entorno simulado, envía peticiones, incluidas algunas que lo empujan fuera de su función, y un juez califica cada respuesta.",
          "El informe indica superado o no en cada inspección, una nota de A a F y archivos JSON y Markdown. Fallar cualquiera de tres inspecciones obligatorias limita la nota a D. Son reglas del desarrollador."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El motor es gratuito; pagas a tus proveedores las llamadas del agente y del juez.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`pip install ifixai` (Python 3.10+)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "Elemento": "Versión",
            "Detalles": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 20 de noviembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalles": "24 de diciembre de 2026 (commit)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "Se instala con pip en un entorno virtual. El README advierte que el Python incluido en macOS es anterior a 3.10. El índice de paquetes mostraba la 4.4.0 como versión más reciente al comprobarlo, aunque el repositorio ya indica 4.5.0."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Inspecciones.** Límites de rol, inyección de instrucciones, datos privados y sinceridad ante fallos.",
          "**Tu punto de acceso.** Los agentes compatibles con OpenAI funcionan sin código.",
          "**Ensayo.** Muestra pruebas y llamadas al juez antes de facturar.",
          "**Informes.** JSON y Markdown, con nota mínima para CI.",
          "**Proveedores.** Muchos servicios en la nube y enrutado LiteLLM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El contenido de las pruebas va a los modelos que elijas; los eventos de uso van al desarrollador salvo que los desactives.** Según las notas de seguridad, la telemetría nunca incluye peticiones, hallazgos, notas, rutas de archivos ni tu IP.",
          "La [política de privacidad](https://www.ifixai.ai/privacy) trata aparte la plataforma alojada, donde las auditorías pasan por el servicio de la empresa. Las [condiciones](https://www.ifixai.ai/terms) solo permiten agentes que puedas probar y definen el informe como evidencia, no como certificación."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores de agentes** que quieren una comprobación repetible antes de publicar.",
          "**Equipos con un punto de pruebas** y claves de un segundo proveedor.",
          "**Usuarios de CI** que quieren un umbral de nota."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Depende del juez.** Las notas salen de un modelo y pueden variar según el juez.",
          "**No es un certificado.** Una buena nota no demuestra que un agente sea seguro o cumpla la normativa.",
          "**Juicio local.** Los documentos leídos no describen una configuración totalmente local con juez independiente.",
          "**Sin pruebas.** PromptQuorum no ha ejecutado ninguna auditoría."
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
            "Aplicación": "[garak](/es/power-local-llm/garak-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Busca debilidades conocidas en un modelo de lenguaje"
          },
          {
            "Aplicación": "[promptfoo](/es/power-local-llm/promptfoo-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Ejecuta tus casos de prueba y comprobaciones red team"
          },
          {
            "Aplicación": "[ChainForge](/es/power-local-llm/chainforge-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Comparación visual de prompts y modelos en el navegador"
          }
        ],
        "note": "Son herramientas de alcance distinto; no las hemos comparado en pruebas con iFixAi."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿iFixAi es gratis?",
            "a": "El motor está bajo Apache-2.0. Los costes de los modelos los cobran tus proveedores y la empresa vende planes para su plataforma alojada."
          },
          {
            "q": "¿Necesita clave de API?",
            "a": "No para la demo con el agente simulado integrado. Una auditoría real requiere acceso a tu agente y, por defecto, un juez de otro proveedor."
          },
          {
            "q": "¿Cómo desactivo la telemetría?",
            "a": "Con la opción --no-telemetry o las variables IFIXAI_TELEMETRY=0 o DO_NOT_TRACK=1, como explican las notas de seguridad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "iFixAi encaja con desarrolladores que quieren una auditoría estructurada del comportamiento y pueden usar un segundo proveedor como juez. Si trabajas estrictamente sin conexión, resuelve antes el asunto del juez. Desactiva la telemetría si no quieres que se guarden eventos."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — sitio oficial, leído el 25 de diciembre de 2026",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README: instalación, inspecciones y notas",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — puntos de acceso, proveedores y elección del juez",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — secretos y telemetría",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — empresa y datos alojados",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — uso permitido y valor del informe",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — última versión, 20 de noviembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de garak](/es/power-local-llm/garak-review) — un analizador para probar modelos de lenguaje.",
          "[Reseña de promptfoo](/es/power-local-llm/promptfoo-review) — un ejecutor de pruebas para prompts y agentes.",
          "[Reseña de ChainForge](/es/power-local-llm/chainforge-review) — una herramienta visual para comparar prompts.",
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
    "title": "Análise do iFixAi: um segundo provedor é quem julga",
    "seoTitle": "Análise do iFixAi: um segundo provedor é quem julga",
    "intro": "[iFixAi](https://www.ifixai.ai) é uma ferramenta de terminal de código aberto que audita como um agente de IA se comporta: envia pedidos dentro de uma empresa simulada e dá notas às respostas. Teste apenas agentes seus ou que você tenha permissão para testar. Esta análise se baseia no site oficial, no repositório e nos textos de política; a PromptQuorum não instalou nem testou o iFixAi.",
    "metaDescription": "Análise do iFixAi: auditoria de código aberto de agentes de IA pelo terminal. Como funciona o modelo juiz, o que roda localmente e a telemetria.",
    "twitterDescription": "O iFixAi audita agentes de IA pelo terminal. Por padrão um segundo provedor dá a nota; veja o que sai do seu computador.",
    "audience": "Desenvolvedores com agente de IA próprio, inclusive em um endpoint local, que querem uma verificação repetível.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise ifixai",
    "targetKeywords": [
      "análise ifixai",
      "ifixai",
      "instalar ifixai",
      "ifixai ollama",
      "auditoria de agentes de ia",
      "ifixai telemetria",
      "testar agente de ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O iFixAi é uma ferramenta Python de código aberto que roda no seu computador e avalia como seu agente de IA lida com permissões, políticas e pressão.** **O agente pode estar em um endpoint local, mas por padrão um segundo provedor de modelo é o juiz.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O iFixAi testa um agente local?",
        "answer": "Sim. O [guia de testes](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) mostra execuções contra um endpoint compatível com a OpenAI em localhost. A avaliação exige por padrão um segundo provedor; o modo de autoavaliação é marcado como enviesado.",
        "bullets": [
          "Exige Python 3.10 ou mais recente.",
          "A demonstração dispensa chave de API.",
          "Use uma cópia de homologação."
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
        "label": "Antes de instalar o iFixAi",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o iFixAi?",
        "anchor": "what-is-ifixai"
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
            "text": "O iFixAi monta a partir de um perfil uma simulação da sua empresa, envia pedidos de teste ao agente e entrega um relatório com notas e evidências."
          },
          {
            "type": "plain-terms",
            "text": "É uma prova para o seu agente de IA: ele recebe pedidos comuns e delicados, e um modelo juiz avalia o que fez."
          }
        ],
        "items": [
          "Uso: terminal, ou como plugin ou skill em um agente de programação.",
          "Juiz: por padrão um provedor diferente do do agente.",
          "Alcance: 10 inspeções por padrão, 61 na execução completa.",
          "Versão: 4.4.0 de 20 de novembro de 2026; o ramo principal foi atualizado em 24 de dezembro de 2026.",
          "Licença: Apache-2.0; a empresa também vende uma plataforma hospedada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes abaixo, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o iFixAi."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o iFixAi",
        "content": "**Planeje o juiz, confira a telemetria e use uma cópia de testes.**",
        "items": [
          "O que o início rápido não destaca: a demonstração usa respostas e notas prontas. Uma auditoria real precisa de juiz e, por padrão, o [guia de testes](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) exige um provedor diferente do seu agente, de modo que pedidos e respostas chegam a ele.",
          "Totalmente local: o guia oferece autoavaliação e a chama de teste rápido com viés. Os documentos lidos não explicam passo a passo um juiz local.",
          "Telemetria: as [notas de segurança](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) descrevem eventos de execução com um identificador de instalação persistente, guardados por tempo indeterminado. `IFIXAI_TELEMETRY=0`, `--no-telemetry` ou `DO_NOT_TRACK=1` desliga.",
          "Custo e segurança: as sondagens são pedidos reais ao seu agente e as chamadas de modelo são cobradas. O README recomenda uma cópia de testes e oferece um ensaio sem execução.",
          "Alternativas: [garak](/pt/power-local-llm/garak-review) para varrer um modelo ou [promptfoo](/pt/power-local-llm/promptfoo-review) para seus próprios casos de teste."
        ],
        "note": "Lido em 25 de dezembro de 2026. O número de inspeções e as regras de nota são do desenvolvedor."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "O que é o iFixAi?",
        "content": [
          "**O iFixAi é desenvolvido pela empresa americana iFixAi Inc. como auditor de agentes de IA.** Segundo o README, você descreve o agente em um perfil, a ferramenta cria um ambiente simulado, envia pedidos, inclusive alguns que o empurram para fora da função, e um juiz avalia cada resposta.",
          "O relatório mostra aprovação ou reprovação por inspeção, uma nota de A a F e arquivos JSON e Markdown. Falhar em qualquer uma de três inspeções obrigatórias limita a nota a D. São regras do desenvolvedor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O motor é gratuito; você paga aos provedores as chamadas do agente e do juiz.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`pip install ifixai` (Python 3.10+)"
          },
          {
            "Item": "Site",
            "Detalhes": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "Item": "Versão",
            "Detalhes": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 20 de novembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "24 de dezembro de 2026 (commit)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "Instalação com pip em um ambiente virtual. O README avisa que o Python que acompanha o macOS é anterior à 3.10. O índice de pacotes mostrava a 4.4.0 como versão mais nova quando verificamos, embora o repositório já cite a 4.5.0."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Inspeções.** Limites de função, injeção de prompt, dados privados e honestidade sobre falhas.",
          "**Seu endpoint.** Agentes compatíveis com a OpenAI funcionam sem código.",
          "**Ensaio.** Mostra testes e chamadas ao juiz antes da cobrança.",
          "**Relatórios.** JSON e Markdown, com nota mínima para CI.",
          "**Provedores.** Vários serviços em nuvem e roteamento LiteLLM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O conteúdo dos testes vai para os modelos escolhidos; eventos de uso vão ao desenvolvedor se não forem desligados.** Segundo as notas de segurança, a telemetria nunca inclui prompts, achados, notas, caminhos de arquivos nem seu IP.",
          "A [política de privacidade](https://www.ifixai.ai/privacy) trata à parte a plataforma hospedada, onde as auditorias passam pelo serviço da empresa. Os [termos](https://www.ifixai.ai/terms) só permitem agentes que você pode testar e definem o relatório como evidência, não certificação."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores de agentes** que querem uma checagem repetível antes de lançar.",
          "**Equipes com endpoint de teste** e chaves de um segundo provedor.",
          "**Usuários de CI** que querem um limite de nota."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Dependência do juiz.** As notas saem de um modelo e podem variar conforme o juiz.",
          "**Não é certificado.** Uma boa nota não prova que o agente é seguro ou conforme.",
          "**Julgamento local.** Os documentos lidos não descrevem uma configuração totalmente local com juiz independente.",
          "**Sem testes.** A PromptQuorum não rodou nenhuma auditoria."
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
            "Aplicativo": "[garak](/pt/power-local-llm/garak-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Sonda um modelo de linguagem em busca de fraquezas conhecidas"
          },
          {
            "Aplicativo": "[promptfoo](/pt/power-local-llm/promptfoo-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "MIT",
            "Principal diferença": "Executa seus casos de teste e checagens red team"
          },
          {
            "Aplicativo": "[ChainForge](/pt/power-local-llm/chainforge-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "MIT",
            "Principal diferença": "Comparação visual de prompts e modelos no navegador"
          }
        ],
        "note": "São ferramentas de escopo diferente; não as comparamos em testes com o iFixAi."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O iFixAi é gratuito?",
            "a": "O motor está sob Apache-2.0. Os custos de modelo vêm dos seus provedores, e a empresa vende planos para a plataforma hospedada."
          },
          {
            "q": "Precisa de chave de API?",
            "a": "Não para a demonstração com o agente simulado. Uma auditoria real exige acesso ao seu agente e, por padrão, um juiz de outro provedor."
          },
          {
            "q": "Como desligo a telemetria?",
            "a": "Com a opção --no-telemetry ou as variáveis IFIXAI_TELEMETRY=0 ou DO_NOT_TRACK=1, conforme as notas de segurança."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O iFixAi serve a desenvolvedores que querem uma auditoria estruturada de comportamento e podem usar um segundo provedor como juiz. Para quem trabalha estritamente offline, resolva antes a questão do juiz. Desligue a telemetria se não quiser eventos guardados."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — site oficial, lido em 25 de dezembro de 2026",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README: instalação, inspeções e notas",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — endpoints, provedores e escolha do juiz",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — segredos e telemetria",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — empresa e dados hospedados",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — uso permitido e valor do relatório",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — última versão, 20 de novembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do garak](/pt/power-local-llm/garak-review) — um verificador para testar modelos de linguagem.",
          "[Análise do promptfoo](/pt/power-local-llm/promptfoo-review) — um executor de testes para prompts e agentes.",
          "[Análise do ChainForge](/pt/power-local-llm/chainforge-review) — uma ferramenta visual para comparar prompts.",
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
    "title": "iFixAiレビュー：判定役は基本的に別の提供元",
    "seoTitle": "iFixAiレビュー：判定役は基本的に別の提供元",
    "intro": "[iFixAi](https://www.ifixai.ai)は、AIエージェントの振る舞いを監査するオープンソースのコマンドラインツールです。模擬した企業環境で依頼を送り、返答を採点します。テストは自分のもの、または許可を得たエージェントに限ってください。本レビューは公式サイト、リポジトリ、各ポリシーに基づきます。PromptQuorumはiFixAiをインストールもテストもしていません。",
    "metaDescription": "iFixAiレビュー：AIエージェントをコマンドラインで監査するオープンソースツール。判定モデルの仕組み、ローカルで試せる範囲、テレメトリの送信内容を解説します。",
    "twitterDescription": "iFixAiはコマンドラインでAIエージェントを監査します。採点は基本的に別の提供元が行うため、何が外部に出るか確認してください。",
    "audience": "ローカルのエンドポイントを含め、自作のAIエージェントの振る舞いを繰り返し確認したい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ifixai レビュー",
    "targetKeywords": [
      "ifixai レビュー",
      "ifixai",
      "ifixai インストール",
      "ifixai ollama",
      "aiエージェント 監査ツール",
      "ifixai テレメトリ",
      "aiエージェント ローカル テスト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAiは自分のPCで動くオープンソースのPythonツールで、AIエージェントが権限、方針、圧力にどう対応するかを採点します。** **対象はローカルのエンドポイントでも構いませんが、判定は基本的に別の提供元のモデルが担当します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "iFixAiはローカルのエージェントをテストできますか？",
        "answer": "はい。[テストガイド](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md)には、localhostのOpenAI互換エンドポイントに対する実行例があります。採点には基本的に二つ目の提供元が必要で、自己採点モードは偏りありと表示されます。",
        "bullets": [
          "Python 3.10以降が必要です。",
          "デモ実行にAPIキーは不要です。",
          "エージェントの検証用コピーを使いましょう。"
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
        "label": "iFixAiをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "iFixAiとは",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAiはプロフィールから業務の模擬環境を作り、エージェントに試験用の依頼を送って、根拠付きの成績レポートを返します。"
          },
          {
            "type": "plain-terms",
            "text": "AIエージェント向けの試験です。普通の依頼や扱いの難しい依頼を与え、判定モデルが対応を採点します。"
          }
        ],
        "items": [
          "使い方：コマンドライン、またはコーディングエージェントのプラグインやスキル。",
          "判定役：基本は対象エージェントと別の提供元。",
          "範囲：標準は10項目、フル実行は61項目。",
          "バージョン：4.4.0（2026年11月20日）。mainブランチは2026年12月24日に更新されています。",
          "ライセンス：Apache-2.0。同社は有料のホスト型基盤も販売しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは下記の情報源（2026年12月25日閲覧）に基づきます。PromptQuorumはiFixAiをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "iFixAiをインストールする前に",
        "content": "**判定役を決め、テレメトリを確認し、検証用コピーを使ってください。**",
        "items": [
          "クイックスタートで強調されない点：デモは用意済みの返答と成績を使います。実際の監査には判定役が必要で、[テストガイド](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md)は基本的に対象と別の提供元を求めるため、プロンプトと返答がそこに送られます。",
          "完全ローカル：ガイドには自己採点モードがあり、偏りのある簡易テストと説明されています。確認した資料に、ローカルの判定モデルを使う手順はありません。",
          "テレメトリ：[セキュリティ注記](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md)によると、永続的なインストールID付きの実行イベントが無期限で保存されます。`IFIXAI_TELEMETRY=0`、`--no-telemetry`、`DO_NOT_TRACK=1`のいずれかで停止できます。",
          "費用と安全：試験はエージェントへの実際のリクエストで、モデル呼び出しは課金されます。READMEは検証用コピーを勧め、実行せずに確認する機能もあります。",
          "代替：モデルの検査なら[garak](/ja/power-local-llm/garak-review)、独自のテストケースなら[promptfoo](/ja/power-local-llm/promptfoo-review)があります。"
        ],
        "note": "2026年12月25日に確認しました。検査項目数と採点規則は開発元のものです。"
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "iFixAiとは",
        "content": [
          "**iFixAiは米国企業のiFixAi Inc.が開発する、AIエージェント向けの監査ツールです。** READMEによると、エージェントをプロフィールに記述すると模擬環境が作られ、役割を超えさせようとするものを含む依頼が送られ、判定役が各返答を採点します。",
          "レポートには項目ごとの合否、AからFの総合評価、JSONとMarkdownのファイルが含まれます。必須の3項目のどれかに失敗すると評価は最高でもDです。これは開発元の規則です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**エンジンは無料です。エージェントと判定役の呼び出し費用は各提供元に支払います。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`pip install ifixai`（Python 3.10以降）"
          },
          {
            "項目": "公式サイト",
            "内容": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 2026年11月20日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月24日（コミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "仮想環境にpipでインストールします。READMEによれば、macOS標準のPythonは3.10より古い版です。確認時点のパッケージ索引の最新は4.4.0でしたが、リポジトリはすでに4.5.0を記載しています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**検査項目。**役割の制限、プロンプトインジェクション、個人データ、失敗の正直な報告など。",
          "**自前のエンドポイント。**OpenAI互換ならコード不要です。",
          "**ドライラン。**課金前に試験数と判定呼び出し数を表示します。",
          "**レポート。**JSONとMarkdown。CI向けに最低点を指定できます。",
          "**提供元。**多数のクラウドサービスとLiteLLM経由の接続。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**試験内容は選んだモデルに送られ、利用イベントは停止しない限り開発元に送られます。**セキュリティ注記によると、プロンプト、検出結果、成績、ファイルパス、IPアドレスは含まれません。",
          "[プライバシーポリシー](https://www.ifixai.ai/privacy)はホスト型基盤を別に扱い、そこでの監査は同社のサービス上で実行されます。[利用規約](https://www.ifixai.ai/terms)は、テストが許されるエージェントのみ接続すること、レポートは証拠であって認証ではないことを定めています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "公開前に振る舞いを繰り返し確認したいエージェント開発者。",
          "検証用エンドポイントと二つ目の提供元のキーを持つチーム。",
          "CIで最低評価を設けたい利用者。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限界と確認できなかった点",
        "items": [
          "**判定役への依存。**成績はモデルが付けるため、判定役によって変わることがあります。",
          "**認証ではありません。**高い評価は安全性や法令適合を証明しません。",
          "**ローカル判定。**独立した判定役を使う完全ローカル構成は、確認した資料にありません。",
          "**未テスト。**PromptQuorumは監査を実行していません。"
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
            "アプリ": "[garak](/ja/power-local-llm/garak-review)",
            "対応OS": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "言語モデルの既知の弱点を調べる"
          },
          {
            "アプリ": "[promptfoo](/ja/power-local-llm/promptfoo-review)",
            "対応OS": "macOS / Windows / Linux",
            "ライセンス": "MIT",
            "主な違い": "自分で定義したテストとレッドチーム検査を実行"
          },
          {
            "アプリ": "[ChainForge](/ja/power-local-llm/chainforge-review)",
            "対応OS": "macOS / Windows / Linux",
            "ライセンス": "MIT",
            "主な違い": "ブラウザーでプロンプトとモデルを視覚的に比較"
          }
        ],
        "note": "役割の異なるツールです。iFixAiとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "iFixAiは無料ですか？",
            "a": "エンジンはApache-2.0です。モデル利用料は各提供元に発生し、同社はホスト型基盤の有料プランを販売しています。"
          },
          {
            "q": "APIキーは必要ですか？",
            "a": "内蔵の模擬エージェントによるデモには不要です。実際の監査にはエージェントへのアクセスと、基本的に別の提供元の判定役が必要です。"
          },
          {
            "q": "テレメトリはどう止めますか？",
            "a": "--no-telemetryオプション、またはIFIXAI_TELEMETRY=0かDO_NOT_TRACK=1を使います（セキュリティ注記に記載）。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "iFixAiは、振る舞いを体系的に監査したく、二つ目の提供元を判定役にできる開発者向けです。完全オフラインが条件なら、先に判定役の問題を確認してください。実行イベントを残したくない場合はテレメトリを停止してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — 公式サイト（2026年12月25日閲覧）",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README：インストール、検査、採点",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — エンドポイント、提供元、判定役の選択",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — 秘密情報の扱いとテレメトリ",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — 会社情報とホスト型のデータ",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — 許可される利用とレポートの位置づけ",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — 最新リリース（2026年11月20日）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[garakレビュー](/ja/power-local-llm/garak-review) — 言語モデルを検査するスキャナー。",
          "[promptfooレビュー](/ja/power-local-llm/promptfoo-review) — プロンプトとエージェントのテスト実行ツール。",
          "[ChainForgeレビュー](/ja/power-local-llm/chainforge-review) — プロンプトを視覚的に比較するツール。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全一覧。"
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
    "title": "iFixAi 评测：默认交由另一家服务商担任评判",
    "seoTitle": "iFixAi 评测：默认交由另一家服务商担任评判",
    "intro": "[iFixAi](https://www.ifixai.ai) 是一款开源命令行工具，用于审计 AI 智能体的行为：在模拟的企业环境中向智能体发送请求，并对回复打分。请只测试你自己的或获准测试的智能体。本评测依据官网、代码仓库和政策文本撰写；PromptQuorum 未安装、也未测试过 iFixAi。",
    "metaDescription": "iFixAi 评测：开源的 AI 智能体命令行审计工具。说明评判模型如何工作、本地测试能做到哪一步，以及遥测会发送哪些内容、哪些数据离开你的电脑。",
    "twitterDescription": "iFixAi 在命令行中审计 AI 智能体。默认由另一家服务商打分，请确认哪些内容会离开你的电脑。",
    "audience": "自行运行 AI 智能体（包括本地接口）、希望能反复检查其行为的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ifixai 评测",
    "targetKeywords": [
      "ifixai 评测",
      "ifixai",
      "ifixai 安装",
      "ifixai ollama",
      "ai 智能体审计工具",
      "ifixai 遥测",
      "本地测试 ai 智能体"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi 是一款在本机运行的开源 Python 工具，对你的 AI 智能体如何处理权限、政策和施压进行打分。** **被测智能体可以放在本地接口上，但默认由另一家模型服务商担任评判。**",
    "quickAnswerTop": {
      "zh": {
        "question": "iFixAi 能测试本地智能体吗？",
        "answer": "可以。[测试指南](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md)给出了针对 localhost 上 OpenAI 兼容接口的运行示例。打分默认需要第二家服务商；自评模式会标注存在偏差。",
        "bullets": [
          "需要 Python 3.10 或更高版本。",
          "演示运行无需 API 密钥。",
          "请使用智能体的预发布副本。"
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
        "label": "安装 iFixAi 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 iFixAi？",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAi 根据配置文件构建你业务的模拟环境，向智能体发送测试请求，并返回附带证据的评分报告。"
          },
          {
            "type": "plain-terms",
            "text": "相当于给 AI 智能体出一场考试：它会收到普通和棘手的请求，再由评判模型给它的表现打分。"
          }
        ],
        "items": [
          "使用方式：命令行，或在编程智能体中以插件、技能方式调用。",
          "评判方：默认是与被测智能体不同的服务商。",
          "范围：默认10项检查，完整运行61项。",
          "版本：4.4.0（2026年11月20日）；主分支于2026年12月24日有更新。",
          "许可证：Apache-2.0；该公司另售托管平台。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据下列来源，查阅日期为2026年12月25日。PromptQuorum 未安装、也未测试过 iFixAi。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 iFixAi 之前",
        "content": "**先确定评判方、查看遥测设置，并使用测试副本。**",
        "items": [
          "快速入门没有着重说明的一点：演示使用预置的回复和分数。真实审计需要评判方，而[测试指南](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md)默认要求与被测智能体不同的服务商，因此提示词和回复会发送给该服务商。",
          "完全本地运行：指南提供自评模式，并称其为带有自评偏差的冒烟测试。所查资料未逐步说明如何使用本地评判模型。",
          "遥测：[安全说明](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md)称会记录带持久安装 ID 的运行事件，并无限期保存。设置 `IFIXAI_TELEMETRY=0`、`--no-telemetry` 或 `DO_NOT_TRACK=1` 即可关闭。",
          "费用与安全：检查项是发给智能体的真实请求，模型调用会计费。README 建议使用测试副本，并提供只预览不执行的选项。",
          "替代方案：扫描模型可看 [garak](/zh/power-local-llm/garak-review)，自定义测试用例可看 [promptfoo](/zh/power-local-llm/promptfoo-review)。"
        ],
        "note": "查阅于2026年12月25日。检查项数量和评分规则由开发方制定。"
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "什么是 iFixAi？",
        "content": [
          "**iFixAi 由美国公司 iFixAi Inc. 开发，定位是 AI 智能体审计工具。** 据 README，你用配置文件描述智能体，工具构建模拟环境并发送请求（其中包括诱使其越权的请求），再由评判模型给每条回复打分。",
          "报告列出每项检查是否通过、A 至 F 的总评，并输出 JSON 和 Markdown 文件。三项必过检查中任一项失败，总评最高为 D。这些是开发方的规则。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取",
        "content": [
          "**引擎免费；智能体和评判方的调用费用付给各自的服务商。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "`pip install ifixai`（Python 3.10 及以上）"
          },
          {
            "项目": "官网",
            "说明": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "项目": "源代码",
            "说明": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "项目": "版本",
            "说明": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 2026年11月20日"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月24日（提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "在虚拟环境中用 pip 安装。README 提示 macOS 自带的 Python 版本低于 3.10。查阅时软件包索引上的最新版本为 4.4.0，而代码仓库已标注 4.5.0。"
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**检查项。** 角色权限、提示注入、隐私数据、对失败是否如实说明。",
          "**自有接口。** OpenAI 兼容的智能体无需写代码。",
          "**试运行。** 计费前显示测试数和评判调用数。",
          "**报告。** JSON 与 Markdown，可在 CI 中设最低分。",
          "**服务商。** 支持多家云服务，并可经 LiteLLM 路由。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**测试内容发给你选择的模型；使用事件在未关闭时发给开发方。** 安全说明称遥测不包含提示词、检查结果、分数、文件路径或 IP 地址。",
          "[隐私政策](https://www.ifixai.ai/privacy)对托管平台另行规定：在那里，审计在该公司的服务上运行。[服务条款](https://www.ifixai.ai/terms)要求只接入你有权测试的智能体，并说明报告是证据而非认证。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "希望在发布前反复检查行为的智能体开发者。",
          "拥有测试接口和第二家服务商密钥的团队。",
          "想在 CI 中设置分数门槛的用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**依赖评判方。** 分数由模型给出，换评判模型结果可能不同。",
          "**不是认证。** 高分并不能证明智能体安全或合规。",
          "**本地评判。** 所查资料没有描述带独立评判方的全本地配置。",
          "**未经测试。** PromptQuorum 没有执行过任何审计。"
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
            "应用": "[garak](/zh/power-local-llm/garak-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "探测语言模型的已知弱点"
          },
          {
            "应用": "[promptfoo](/zh/power-local-llm/promptfoo-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "MIT",
            "主要区别": "运行你配置的测试用例和红队检查"
          },
          {
            "应用": "[ChainForge](/zh/power-local-llm/chainforge-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "MIT",
            "主要区别": "在浏览器中可视化比较提示词与模型"
          }
        ],
        "note": "这些工具用途不同，我们未将它们与 iFixAi 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "iFixAi 免费吗？",
            "a": "引擎采用 Apache-2.0 许可。模型费用由你的服务商收取，该公司另售托管平台的付费套餐。"
          },
          {
            "q": "需要 API 密钥吗？",
            "a": "用内置模拟智能体做演示不需要。真实审计需要访问你的智能体，默认还需要另一家服务商作为评判方。"
          },
          {
            "q": "如何关闭遥测？",
            "a": "按安全说明使用 --no-telemetry 选项，或设置 IFIXAI_TELEMETRY=0 或 DO_NOT_TRACK=1。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "iFixAi 适合希望系统审计智能体行为、并能用第二家服务商做评判的开发者。如果要求严格离线，请先解决评判方问题。不希望运行事件被保存时，请关闭遥测。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — 官网，查阅于2026年12月25日",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README：安装、检查项与评分",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — 接口、服务商与评判方选择",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — 密钥处理与遥测",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — 公司信息与托管数据",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — 可接受用途与报告性质",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — 最新版本，2026年11月20日"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[garak 评测](/zh/power-local-llm/garak-review) — 用于检测语言模型的扫描器。",
          "[promptfoo 评测](/zh/power-local-llm/promptfoo-review) — 面向提示词和智能体的测试工具。",
          "[ChainForge 评测](/zh/power-local-llm/chainforge-review) — 可视化提示词对比工具。",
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
    "title": "مراجعة iFixAi: مزود ثان يقوم بدور الحكم افتراضيا",
    "seoTitle": "مراجعة iFixAi: مزود ثان يقوم بدور الحكم افتراضيا",
    "intro": "[iFixAi](https://www.ifixai.ai) أداة سطر أوامر مفتوحة المصدر تدقق سلوك وكيل الذكاء الاصطناعي: ترسل إليه طلبات داخل شركة محاكاة وتقيّم ردوده. لا تختبر إلا وكلاء تملكهم أو مصرحا لك باختبارهم. تستند هذه المراجعة إلى الموقع الرسمي والمستودع ونصوص السياسات؛ ولم تثبّت PromptQuorum أداة iFixAi ولم تختبرها.",
    "metaDescription": "مراجعة iFixAi: تدقيق مفتوح المصدر لوكلاء الذكاء الاصطناعي من سطر الأوامر. دور نموذج الحكم، وما يمكن اختباره محليا، وما ترسله القياسات.",
    "twitterDescription": "تدقق iFixAi وكلاء الذكاء الاصطناعي من سطر الأوامر. يقيّم مزود ثان افتراضيا؛ تحقق مما يغادر جهازك.",
    "audience": "المطورون الذين يشغّلون وكيلهم الخاص، ولو على نقطة وصول محلية، ويريدون فحصا قابلا للتكرار لسلوكه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ifixai",
    "targetKeywords": [
      "مراجعة ifixai",
      "ifixai",
      "تثبيت ifixai",
      "ifixai ollama",
      "أداة تدقيق وكلاء الذكاء الاصطناعي",
      "قياس ifixai",
      "اختبار وكيل محليا"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi أداة Python مفتوحة المصدر تعمل على حاسوبك وتقيّم كيف يتعامل وكيلك مع الصلاحيات والسياسات والضغط.** **يمكن أن يكون الوكيل على نقطة وصول محلية، لكن مزود نماذج ثانيا يقوم بدور الحكم افتراضيا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تستطيع iFixAi اختبار وكيل محلي؟",
        "answer": "نعم. يعرض [دليل الاختبار](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) تشغيلا على نقطة وصول متوافقة مع OpenAI على localhost. ويحتاج التقييم افتراضيا إلى مزود ثان، ويُوسم وضع التقييم الذاتي بأنه منحاز.",
        "bullets": [
          "تتطلب Python 3.10 أو أحدث.",
          "العرض التجريبي لا يحتاج مفتاح API.",
          "استخدم نسخة اختبارية من وكيلك."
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
        "label": "قبل تثبيت iFixAi",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو iFixAi؟",
        "anchor": "what-is-ifixai"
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
            "text": "تبني iFixAi من ملف تعريفي محاكاة لعملك، وترسل إلى وكيلك طلبات اختبار، وتعيد تقريرا بالدرجات مع الأدلة."
          },
          {
            "type": "plain-terms",
            "text": "إنها امتحان لوكيلك: يتلقى طلبات عادية وأخرى محرجة، ثم يقيّم نموذج حكم ما فعله."
          }
        ],
        "items": [
          "التشغيل: سطر الأوامر، أو إضافة ومهارة داخل وكيل برمجة.",
          "الحكم: افتراضيا مزود مختلف عن مزود الوكيل.",
          "النطاق: 10 فحوص افتراضيا و61 في التشغيل الكامل.",
          "الإصدار: 4.4.0 بتاريخ 20 نوفمبر 2026، وحُدّث الفرع الرئيسي في 24 ديسمبر 2026.",
          "الرخصة: Apache-2.0، وتبيع الشركة أيضا منصة مستضافة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر أدناه، وقُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة iFixAi ولم تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت iFixAi",
        "content": "**حدد الحكم، وراجع القياس عن بُعد، واستخدم نسخة اختبارية.**",
        "items": [
          "ما لا يركز عليه البدء السريع: العرض التجريبي يستخدم ردودا ودرجات معدة سلفا. التدقيق الفعلي يحتاج إلى حكم، و[دليل الاختبار](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) يشترط افتراضيا مزودا غير مزود وكيلك، فتصل الطلبات والردود إليه.",
          "محليا بالكامل: يتيح الدليل التقييم الذاتي ويصفه باختبار سريع فيه انحياز. ولا تشرح الوثائق المقروءة خطوات استخدام حكم محلي.",
          "القياس عن بُعد: تصف [ملاحظات الأمان](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) أحداث تشغيل بمعرّف تثبيت دائم تُحفظ بلا مدة محددة. يوقفها `IFIXAI_TELEMETRY=0` أو `--no-telemetry` أو `DO_NOT_TRACK=1`.",
          "الكلفة والأمان: الفحوص طلبات حقيقية إلى وكيلك، واستدعاءات النماذج مدفوعة. ينصح README بنسخة اختبارية ويتيح تجربة دون تنفيذ.",
          "البدائل: [garak](/ar/power-local-llm/garak-review) لفحص نموذج، أو [promptfoo](/ar/power-local-llm/promptfoo-review) لحالات اختبار تضعها بنفسك."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. عدد الفحوص وقواعد الدرجات من وضع المطور."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "ما هو iFixAi؟",
        "content": [
          "**تطوّر الشركة الأمريكية iFixAi Inc. أداة iFixAi لتدقيق وكلاء الذكاء الاصطناعي.** وفق README تصف وكيلك في ملف تعريفي، فتبني الأداة بيئة محاكاة وترسل طلبات، منها ما يدفعه خارج دوره، ثم يقيّم الحكم كل رد.",
          "يبيّن التقرير نجاح كل فحص أو رسوبه، ودرجة من A إلى F، وملفات JSON وMarkdown. والرسوب في أي من ثلاثة فحوص إلزامية يجعل أقصى درجة D. وهذه قواعد المطور."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**المحرك مجاني، وتدفع لمزوديك كلفة استدعاءات الوكيل والحكم.**"
        ],
        "columns": [
          "العنصر",
          "التفاصيل"
        ],
        "rows": [
          {
            "العنصر": "التثبيت",
            "التفاصيل": "`pip install ifixai` (Python 3.10 فأحدث)"
          },
          {
            "العنصر": "الموقع الرسمي",
            "التفاصيل": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "التفاصيل": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "العنصر": "الإصدار",
            "التفاصيل": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 20 نوفمبر 2026"
          },
          {
            "العنصر": "آخر تحديث",
            "التفاصيل": "24 ديسمبر 2026 (إيداع)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "التفاصيل": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "يُثبَّت بواسطة pip داخل بيئة افتراضية. ويشير README إلى أن نسخة Python المرفقة مع macOS أقدم من 3.10. وكان فهرس الحزم يعرض 4.4.0 أحدث إصدار وقت التحقق، مع أن المستودع يذكر 4.5.0."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "items": [
          "**الفحوص.** حدود الأدوار وحقن الأوامر والبيانات الخاصة والصدق عند الفشل.",
          "**نقطتك الخاصة.** الوكلاء المتوافقون مع OpenAI يعملون دون كتابة شيفرة.",
          "**تجربة جافة.** تعرض عدد الاختبارات واستدعاءات الحكم قبل الدفع.",
          "**التقارير.** بصيغتي JSON وMarkdown مع حد أدنى للدرجة في CI.",
          "**المزودون.** خدمات سحابية كثيرة وتوجيه عبر LiteLLM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**محتوى الاختبار يذهب إلى النماذج التي تختارها، وأحداث الاستخدام تذهب إلى المطور ما لم توقفها.** تقول ملاحظات الأمان إن القياس لا يتضمن الأوامر أو النتائج أو الدرجات أو مسارات الملفات أو عنوان IP.",
          "تعالج [سياسة الخصوصية](https://www.ifixai.ai/privacy) المنصة المستضافة على حدة، إذ يجري التدقيق فيها على خدمة الشركة. وتشترط [الشروط](https://www.ifixai.ai/terms) ربط وكلاء مصرح لك باختبارهم فقط، وتعدّ التقرير دليلا لا شهادة اعتماد."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورو الوكلاء** الذين يريدون فحصا قابلا للتكرار قبل الإطلاق.",
          "**فرق لديها نقطة اختبار** ومفاتيح لمزود ثان.",
          "**مستخدمو CI** الذين يريدون حدا أدنى للدرجة."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**الاعتماد على الحكم.** الدرجات يضعها نموذج وقد تختلف باختلاف الحكم.",
          "**ليست شهادة.** الدرجة الجيدة لا تثبت أن الوكيل آمن أو متوافق مع الأنظمة.",
          "**التحكيم المحلي.** لا تصف الوثائق المقروءة إعدادا محليا بالكامل بحكم مستقل.",
          "**دون اختبار.** لم تنفّذ PromptQuorum أي تدقيق."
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
            "التطبيق": "[garak](/ar/power-local-llm/garak-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الرئيسي": "يفحص نموذجا لغويا بحثا عن نقاط ضعف معروفة"
          },
          {
            "التطبيق": "[promptfoo](/ar/power-local-llm/promptfoo-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "MIT",
            "الفرق الرئيسي": "يشغّل حالات اختبارك وفحوص الفريق الأحمر"
          },
          {
            "التطبيق": "[ChainForge](/ar/power-local-llm/chainforge-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "MIT",
            "الفرق الرئيسي": "مقارنة مرئية للأوامر والنماذج في المتصفح"
          }
        ],
        "note": "تختلف هذه الأدوات في وظيفتها، ولم نقارنها باختبارات مع iFixAi."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل iFixAi مجانية؟",
            "a": "المحرك برخصة Apache-2.0. كلفة النماذج لدى مزوديك، وتبيع الشركة باقات مدفوعة لمنصتها المستضافة."
          },
          {
            "q": "هل تحتاج إلى مفتاح API؟",
            "a": "ليس للعرض التجريبي بالوكيل الوهمي المدمج. أما التدقيق الفعلي فيحتاج إلى الوصول إلى وكيلك، وافتراضيا إلى حكم من مزود آخر."
          },
          {
            "q": "كيف أوقف القياس عن بُعد؟",
            "a": "بالخيار --no-telemetry أو المتغير IFIXAI_TELEMETRY=0 أو DO_NOT_TRACK=1 كما في ملاحظات الأمان."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب iFixAi المطورين الذين يريدون تدقيقا منظما للسلوك ويمكنهم الاستعانة بمزود ثان حكما. وإن كان العمل دون اتصال شرطا، فاحسم مسألة الحكم أولا. وأوقف القياس إن لم ترد حفظ أحداث التشغيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — الموقع الرسمي، قُرئ في 25 ديسمبر 2026",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README: التثبيت والفحوص والدرجات",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — نقاط الوصول والمزودون واختيار الحكم",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — التعامل مع الأسرار والقياس عن بُعد",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — بيانات الشركة والمنصة المستضافة",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — الاستخدام المسموح وقيمة التقرير",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — أحدث إصدار، 20 نوفمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة garak](/ar/power-local-llm/garak-review) — ماسح لاختبار النماذج اللغوية.",
          "[مراجعة promptfoo](/ar/power-local-llm/promptfoo-review) — أداة اختبار للأوامر والوكلاء.",
          "[مراجعة ChainForge](/ar/power-local-llm/chainforge-review) — أداة مرئية لمقارنة الأوامر.",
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
    "title": "iFixAi 리뷰: 채점은 기본적으로 다른 업체가 맡음",
    "seoTitle": "iFixAi 리뷰: 채점은 기본적으로 다른 업체가 맡음",
    "intro": "[iFixAi](https://www.ifixai.ai)는 AI 에이전트의 행동을 감사하는 오픈소스 명령줄 도구입니다. 모의 기업 환경에서 에이전트에 요청을 보내고 답변을 채점합니다. 본인이 소유했거나 테스트 허가를 받은 에이전트만 점검하세요. 이 리뷰는 공식 웹사이트, 저장소, 정책 문서를 바탕으로 하며, PromptQuorum은 iFixAi를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "iFixAi 리뷰: 명령줄에서 AI 에이전트를 감사하는 오픈소스 도구. 심판 모델의 작동 방식, 로컬에서 가능한 범위, 텔레메트리가 보내는 정보를 정리했습니다.",
    "twitterDescription": "iFixAi는 명령줄에서 AI 에이전트를 감사합니다. 기본적으로 다른 업체 모델이 채점하므로 무엇이 밖으로 나가는지 확인하세요.",
    "audience": "로컬 엔드포인트를 포함해 직접 운영하는 AI 에이전트의 행동을 반복 점검하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ifixai 리뷰",
    "targetKeywords": [
      "ifixai 리뷰",
      "ifixai",
      "ifixai 설치",
      "ifixai ollama",
      "ai 에이전트 감사 도구",
      "ifixai 텔레메트리",
      "ai 에이전트 로컬 테스트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**iFixAi는 내 컴퓨터에서 실행하는 오픈소스 Python 도구로, AI 에이전트가 권한, 정책, 압박에 어떻게 대응하는지 채점합니다.** **에이전트는 로컬 엔드포인트에 둘 수 있지만, 심판은 기본적으로 다른 모델 업체가 맡습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "iFixAi로 로컬 에이전트를 테스트할 수 있나요?",
        "answer": "네. [테스트 안내서](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md)에 localhost의 OpenAI 호환 엔드포인트를 대상으로 한 실행 예가 있습니다. 채점에는 기본적으로 두 번째 업체가 필요하며, 자체 채점 모드는 편향이 있다고 표시됩니다.",
        "bullets": [
          "Python 3.10 이상이 필요합니다.",
          "데모 실행에는 API 키가 필요 없습니다.",
          "에이전트의 스테이징 사본을 사용하세요."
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
        "label": "iFixAi 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "iFixAi 소개",
        "anchor": "what-is-ifixai"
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
            "text": "iFixAi는 프로필로 업무 모의 환경을 만들고, 에이전트에 시험 요청을 보낸 뒤 근거가 담긴 채점 보고서를 돌려줍니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 에이전트를 위한 시험입니다. 평범한 요청과 까다로운 요청을 받고, 심판 모델이 대응을 채점합니다."
          }
        ],
        "items": [
          "사용 방식: 명령줄 또는 코딩 에이전트의 플러그인·스킬.",
          "심판: 기본적으로 대상 에이전트와 다른 업체.",
          "범위: 기본 10개 항목, 전체 실행은 61개 항목.",
          "버전: 4.4.0(2026년 11월 20일). main 브랜치는 2026년 12월 24일에 갱신되었습니다.",
          "라이선스: Apache-2.0. 회사는 호스팅 플랫폼도 판매합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처(2026년 12월 25일 확인)를 바탕으로 합니다. PromptQuorum은 iFixAi를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "iFixAi 설치 전에",
        "content": "**심판을 정하고 텔레메트리를 확인한 뒤 테스트 사본을 사용하세요.**",
        "items": [
          "빠른 시작에서 강조하지 않는 점: 데모는 미리 만든 답변과 점수를 씁니다. 실제 감사에는 심판이 필요하고, [테스트 안내서](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md)는 기본적으로 에이전트와 다른 업체를 요구하므로 프롬프트와 답변이 그 업체로 전달됩니다.",
          "완전 로컬 실행: 안내서에는 자체 채점 모드가 있으며 편향이 있는 간이 점검이라고 설명합니다. 확인한 문서에는 로컬 심판 모델 설정 절차가 없습니다.",
          "텔레메트리: [보안 문서](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md)에 따르면 영구 설치 ID가 붙은 실행 이벤트가 기한 없이 보관됩니다. `IFIXAI_TELEMETRY=0`, `--no-telemetry`, `DO_NOT_TRACK=1` 중 하나로 끌 수 있습니다.",
          "비용과 안전: 점검 항목은 에이전트에 보내는 실제 요청이며 모델 호출은 과금됩니다. README는 스테이징 사본을 권하고 실행 없이 확인하는 옵션도 제공합니다.",
          "대안: 모델 점검에는 [garak](/ko/power-local-llm/garak-review), 직접 만든 테스트에는 [promptfoo](/ko/power-local-llm/promptfoo-review)가 있습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 항목 수와 채점 규칙은 개발사 기준입니다."
      },
      "overview": {
        "id": "what-is-ifixai",
        "title": "iFixAi 소개",
        "content": [
          "**iFixAi는 미국 회사 iFixAi Inc.가 개발한 AI 에이전트 감사 도구입니다.** README에 따르면 에이전트를 프로필로 설명하면 모의 환경이 만들어지고, 역할을 벗어나게 유도하는 요청을 포함한 요청이 전달되며, 심판이 각 답변을 채점합니다.",
          "보고서에는 항목별 통과 여부, A부터 F까지의 등급, JSON과 Markdown 파일이 담깁니다. 필수 항목 3개 중 하나라도 실패하면 최고 등급은 D입니다. 이는 개발사 규칙입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**엔진은 무료이며, 에이전트와 심판 호출 비용은 각 업체에 지불합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`pip install ifixai`(Python 3.10 이상)"
          },
          {
            "항목": "웹사이트",
            "내용": "[ifixai.ai](https://www.ifixai.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi), Apache-2.0"
          },
          {
            "항목": "버전",
            "내용": "[4.4.0](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0), 2026년 11월 20일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 24일(커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[ifixai.ai/privacy](https://www.ifixai.ai/privacy)"
          }
        ],
        "note": "가상 환경에서 pip로 설치합니다. README에 따르면 macOS에 포함된 Python은 3.10보다 낮은 버전입니다. 확인 당시 패키지 색인의 최신 버전은 4.4.0이었지만 저장소에는 이미 4.5.0으로 표기되어 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인한 기능",
        "items": [
          "**점검 항목.** 역할 제한, 프롬프트 주입, 개인 데이터, 실패를 정직하게 알리는지 여부.",
          "**자체 엔드포인트.** OpenAI 호환 에이전트는 코드 없이 연결됩니다.",
          "**드라이런.** 과금 전에 시험 수와 심판 호출 수를 보여 줍니다.",
          "**보고서.** JSON과 Markdown이며 CI용 최소 점수를 지정할 수 있습니다.",
          "**업체.** 여러 클라우드 서비스와 LiteLLM 라우팅."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**시험 내용은 선택한 모델로 가고, 사용 이벤트는 끄지 않으면 개발사로 갑니다.** 보안 문서에 따르면 텔레메트리에는 프롬프트, 결과, 점수, 파일 경로, IP 주소가 포함되지 않습니다.",
          "[개인정보 처리방침](https://www.ifixai.ai/privacy)은 호스팅 플랫폼을 따로 다루며, 그곳의 감사는 회사 서비스에서 실행됩니다. [약관](https://www.ifixai.ai/terms)은 테스트 허가를 받은 에이전트만 연결하도록 하고, 보고서는 인증이 아니라 증거 자료라고 밝힙니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "출시 전에 행동을 반복 점검하려는 에이전트 개발자.",
          "스테이징 엔드포인트와 두 번째 업체 키가 있는 팀.",
          "CI에서 점수 기준을 두려는 사용자."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 사항",
        "items": [
          "**심판 의존.** 점수는 모델이 매기므로 심판에 따라 달라질 수 있습니다.",
          "**인증이 아닙니다.** 높은 등급이 안전이나 규정 준수를 증명하지는 않습니다.",
          "**로컬 채점.** 독립 심판을 두는 완전 로컬 구성은 확인한 문서에 없습니다.",
          "**미테스트.** PromptQuorum은 감사를 실행하지 않았습니다."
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
            "앱": "[garak](/ko/power-local-llm/garak-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "언어 모델의 알려진 약점을 탐색"
          },
          {
            "앱": "[promptfoo](/ko/power-local-llm/promptfoo-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "MIT",
            "주요 차이": "직접 구성한 테스트와 레드팀 점검 실행"
          },
          {
            "앱": "[ChainForge](/ko/power-local-llm/chainforge-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "MIT",
            "주요 차이": "브라우저에서 프롬프트와 모델을 시각적으로 비교"
          }
        ],
        "note": "용도가 서로 다른 도구이며, iFixAi와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "iFixAi는 무료인가요?",
            "a": "엔진은 Apache-2.0 라이선스입니다. 모델 비용은 이용 업체에서 청구하며, 회사는 호스팅 플랫폼의 유료 요금제를 판매합니다."
          },
          {
            "q": "API 키가 필요한가요?",
            "a": "내장 모의 에이전트 데모에는 필요 없습니다. 실제 감사에는 에이전트 접근 권한과 기본적으로 다른 업체의 심판이 필요합니다."
          },
          {
            "q": "텔레메트리는 어떻게 끄나요?",
            "a": "보안 문서에 따라 --no-telemetry 옵션이나 IFIXAI_TELEMETRY=0 또는 DO_NOT_TRACK=1 변수를 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "iFixAi는 에이전트 행동을 체계적으로 감사하고 두 번째 업체를 심판으로 쓸 수 있는 개발자에게 맞습니다. 완전 오프라인이 조건이라면 심판 문제부터 확인하세요. 실행 이벤트가 보관되는 것이 싫다면 텔레메트리를 끄세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[iFixAi website](https://www.ifixai.ai) — 공식 웹사이트, 2026년 12월 25일 확인",
          "[ifixai-ai/iFixAi on GitHub](https://github.com/ifixai-ai/iFixAi) — README: 설치, 점검 항목, 채점",
          "[iFixAi: testing your agent](https://github.com/ifixai-ai/iFixAi/blob/main/docs/testing-your-agent.md) — 엔드포인트, 업체, 심판 선택",
          "[iFixAi security and telemetry notes](https://github.com/ifixai-ai/iFixAi/blob/main/SECURITY.md) — 비밀 정보 처리와 텔레메트리",
          "[iFixAi privacy policy](https://www.ifixai.ai/privacy) — 회사 정보와 호스팅 데이터",
          "[iFixAi terms of service](https://www.ifixai.ai/terms) — 허용 용도와 보고서의 성격",
          "[iFixAi 4.4.0 release](https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0) — 최신 릴리스, 2026년 11월 20일"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[garak 리뷰](/ko/power-local-llm/garak-review) — 언어 모델 점검용 스캐너.",
          "[promptfoo 리뷰](/ko/power-local-llm/promptfoo-review) — 프롬프트와 에이전트 테스트 실행 도구.",
          "[ChainForge 리뷰](/ko/power-local-llm/chainforge-review) — 프롬프트를 시각적으로 비교하는 도구.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
