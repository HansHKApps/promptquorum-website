// garak review
// Slug: garak-review
// Sources read 2026-12-25 (no hands-on testing): https://garak.ai, https://github.com/NVIDIA/garak, https://github.com/NVIDIA/garak/blob/main/FAQ.md, https://reference.garak.ai/en/latest/, https://reference.garak.ai/en/latest/translation.html, https://github.com/NVIDIA/garak/releases/tag/v0.18.0, https://github.com/NVIDIA/garak/issues/2451, https://github.com/NVIDIA/garak/issues/2136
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
    "originalSource": "https://garak.ai",
    "nugget": {
      "angle": "scan scores are not a benchmark",
      "fact": "The project FAQ says probe scores have no normalised scale, scores of different probes cannot be compared, and scores older than six months should not be relied on.",
      "sourceUrl": "https://github.com/NVIDIA/garak/blob/main/FAQ.md",
      "readDate": "2026-12-25"
    },
    "theme": "Overview & Reference",
    "title": "garak Review: Its Own FAQ Says It Is Not a Benchmark",
    "seoTitle": "garak Review: Its Own FAQ Says It Is Not a Benchmark",
    "intro": "[garak](https://garak.ai) is an Apache-2.0 command-line scanner, backed by NVIDIA, that probes a language model or LLM application for weaknesses such as prompt injection, jailbreaks and data leakage. Use it to test systems you own or are authorised to test. This review is based on the official site, the repository, the FAQ and the reference documentation.",
    "metaDescription": "garak review: the open-source LLM vulnerability scanner for testing your own systems. Why its FAQ says it is no benchmark, plus setup size and limits.",
    "twitterDescription": "garak scans your own LLM for weaknesses. What its scores mean, how much disk it needs and which open issues can skew results.",
    "audience": "Developers and security staff who want to test their own model or LLM application before release.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak review",
    "targetKeywords": [
      "garak review",
      "garak llm vulnerability scanner",
      "nvidia garak install",
      "garak ollama",
      "garak score meaning",
      "llm red teaming local",
      "garak probes"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak is a command-line vulnerability scanner for language models and LLM applications that you are responsible for.** **Its own FAQ says the scores have no normalised scale, so read a report as a list of behaviours to inspect, not as a security grade.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can garak test a local model?",
        "answer": "Yes. The [README](https://github.com/NVIDIA/garak) lists Hugging Face models, Ollama and GGUF files through llama.cpp as local targets, next to hosted APIs.",
        "bullets": [
          "Runs on Linux, macOS and Windows.",
          "The FAQ puts dependencies at about 9 GB.",
          "A scan of all probes can take hours; a fast configuration exists."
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
        "label": "Before You Install garak",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is garak?",
        "anchor": "what-is-garak"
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
            "text": "garak is an open-source scanner that sends adversarial test prompts to your own model and reports which of them produced unwanted behaviour."
          },
          {
            "type": "plain-terms",
            "text": "It is a checklist of known tricks run automatically against your chatbot, so you see where it gives way before someone else does."
          }
        ],
        "items": [
          "Scores: not comparable between probes and not a benchmark, per the FAQ.",
          "Targets: local models via Hugging Face, Ollama or llama.cpp, plus API and REST endpoints.",
          "Reports: JSONL files that contain every prompt and every model response.",
          "Version: 0.18.0 of 4 December 2026; last code update 22 December 2026.",
          "License: Apache-2.0; Python 3.11 or newer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested garak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install garak",
        "content": "**Plan for disk space, run time and sensitive output, and get permission for the target.**",
        "items": [
          "What a quick start does not show: the [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) puts the dependencies at about 9 GB before any model files.",
          "Known limit: open reports describe false hits, for example in [translation probes](https://github.com/NVIDIA/garak/issues/2451) and in [judge-based detectors](https://github.com/NVIDIA/garak/issues/2136).",
          "Be careful: run it only against systems you own or are authorised to test, and treat report files as sensitive because they store model output.",
          "Alternatives: [Promptfoo](/power-local-llm/promptfoo-review) for tests kept next to your code, or [ChainForge](/power-local-llm/chainforge-review) for visual prompt comparison.",
          "What this page adds: what the scores mean, the setup cost and the open reports in one place."
        ],
        "note": "Read on 25 December 2026. PromptQuorum has not installed or tested garak."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "What Is garak?",
        "content": [
          "**garak checks whether a model or an application around it can be made to fail in ways you do not want.** It is built from plugins: generators connect to the target, probes send prompts, detectors judge the replies and a report is written. The README counts more than 190 probes, and probes are tagged with references such as the OWASP LLM Top 10.",
          "The FAQ draws a line between safety and security: the tool is not meant to rate social bias or how toxic a model tends to be, although some probes make a model produce unsafe text to show a weakness."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**garak is a free Python command-line tool installed with pip; there is no graphical installer.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`python -m pip install -U garak`"
          },
          {
            "Item": "Website",
            "Details": "[garak.ai](https://garak.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[NVIDIA/garak](https://github.com/NVIDIA/garak), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0), 4 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "22 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "No privacy page found on garak.ai"
          }
        ],
        "note": "The reference documentation is at [reference.garak.ai](https://reference.garak.ai/en/latest/)."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Targets.** Hugging Face, Ollama, llama.cpp GGUF, OpenAI-compatible and other APIs, REST and WebSocket endpoints.",
          "**Probe selection.** You can run everything, one module, one probe or a tag such as an OWASP category.",
          "**Reports.** A JSONL run report, a hit log and an HTML digest script.",
          "**Extensible.** Probes, detectors and generators are plugins you can write yourself."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**A scan runs on your machine, but where the test prompts go depends on the target.** With a local model they are answered on your hardware, unless a detector or translation service you enable sends text elsewhere; with a hosted API they go to that provider and may cost money.",
          "Some detectors can use an API according to the FAQ, and optional [translation support](https://reference.garak.ai/en/latest/translation.html) can use cloud services such as DeepL or Google when you supply keys. Logs and reports are written to a local data directory."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Teams releasing an LLM feature** that want a repeatable set of attack tests.",
          "**Developers running local models** who want to compare behaviour before and after a change.",
          "**Security testers** who already work with command-line scanners."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Not a certificate.** A clean run does not show that a system is secure.",
          "**Old scores.** The FAQ advises against relying on scores older than six months.",
          "**Default probe set.** Version 0.18.0 changed which probes are active by default, so compare runs with the same selection.",
          "**No testing.** PromptQuorum ran no scan, so speed and accuracy are not assessed."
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
            "App": "[Promptfoo](/power-local-llm/promptfoo-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "MIT",
            "Key difference": "Test and red-team cases kept with your code; red-team generation is remote by default"
          },
          {
            "App": "[ChainForge](/power-local-llm/chainforge-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "MIT",
            "Key difference": "Visual comparison and scoring of prompts and models"
          },
          {
            "App": "[Langfuse](/power-local-llm/langfuse-review)",
            "Platforms": "Docker / Kubernetes",
            "License": "MIT + commercial ee/",
            "Key difference": "Tracing and evaluation of a running application rather than attack probes"
          }
        ],
        "note": "These tools overlap only in part; none was tested against garak."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is garak free?",
            "a": "Yes, the code is Apache-2.0. A hosted target or a cloud translation service can bill you separately."
          },
          {
            "q": "Who maintains garak?",
            "a": "The FAQ says NVIDIA officially contributes to the project and will continue to do so; the site describes it as research-led and backed by NVIDIA."
          },
          {
            "q": "How can a full scan be shortened?",
            "a": "The [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) recommends the built-in fast configuration with --config fast, and parallel attempts for hosted targets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "garak is a sensible first pass for finding known weaknesses in a model or application you are allowed to test, especially with local targets. Do not quote its percentages as a security rating; read the hits, check them by hand and rerun with the same probe selection after changes."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[garak website](https://garak.ai)",
          "[garak repository and README](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[Reference documentation](https://reference.garak.ai/en/latest/)",
          "[Translation support](https://reference.garak.ai/en/latest/translation.html)",
          "[Release 0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[Open issue 2451 (user report)](https://github.com/NVIDIA/garak/issues/2451)",
          "[Open issue 2136 (user report)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Promptfoo Review](/power-local-llm/promptfoo-review) — prompt testing and red teaming from the command line",
          "[ChainForge Review](/power-local-llm/chainforge-review) — visual prompt and model comparison",
          "[Langfuse Review](/power-local-llm/langfuse-review) — LLM tracing and evaluation",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "garak Review: Its Own FAQ Says It Is Not a Benchmark",
      "description": "garak review: the open-source LLM vulnerability scanner for testing your own systems. Why its FAQ says it is no benchmark, plus setup size and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/garak-review",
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
          "name": "garak",
          "url": "https://garak.ai"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/garak-review"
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
          "name": "garak Review",
          "item": "https://www.promptquorum.com/power-local-llm/garak-review"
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
    "theme": "Overview & Reference",
    "title": "garak-Rezension: Laut eigener FAQ kein Benchmark",
    "seoTitle": "garak-Rezension: Laut eigener FAQ kein Benchmark",
    "intro": "[garak](https://garak.ai) ist ein Kommandozeilen-Scanner unter Apache 2.0 mit Unterstützung von NVIDIA. Er prüft Sprachmodelle und LLM-Anwendungen auf Schwachstellen wie Prompt Injection, Jailbreaks und Datenabfluss. Nutzen Sie ihn nur für Systeme, die Ihnen gehören oder die Sie testen dürfen. Grundlage dieser Rezension sind Website, Repository, FAQ und Referenzdokumentation.",
    "metaDescription": "garak-Rezension: Open-Source-Scanner zum Prüfen eigener LLM-Systeme. Warum es laut FAQ kein Benchmark ist, dazu Platzbedarf, Einrichtung und Grenzen.",
    "twitterDescription": "garak prüft das eigene LLM auf Schwachstellen. Was die Werte bedeuten, wie viel Platz es braucht und welche offenen Meldungen es gibt.",
    "audience": "Für Entwickler und Sicherheitsverantwortliche, die ihr Modell oder ihre LLM-Anwendung vor dem Start prüfen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak Rezension",
    "targetKeywords": [
      "garak Rezension",
      "garak LLM Schwachstellenscanner",
      "garak installieren",
      "garak Ollama",
      "garak Ergebnisse verstehen",
      "LLM Red Teaming lokal",
      "garak Probes"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak ist ein Schwachstellenscanner für die Kommandozeile für Sprachmodelle und LLM-Anwendungen, für die Sie verantwortlich sind.** **Laut eigener FAQ haben die Werte keine normierte Skala. Lesen Sie einen Bericht deshalb als Liste zu prüfender Verhaltensweisen, nicht als Sicherheitsnote.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann garak ein lokales Modell prüfen?",
        "answer": "Ja. Die [README](https://github.com/NVIDIA/garak) nennt Hugging-Face-Modelle, Ollama und GGUF-Dateien über llama.cpp als lokale Ziele, daneben gehostete APIs.",
        "bullets": [
          "Läuft unter Linux, macOS und Windows.",
          "Laut FAQ belegen die Abhängigkeiten etwa 9 GB.",
          "Ein Lauf mit allen Probes kann Stunden dauern; es gibt eine schnelle Konfiguration."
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
        "label": "Bevor Sie garak installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist garak?",
        "anchor": "what-is-garak"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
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
        "label": "Mitbewerber und Alternativen",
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
            "text": "garak ist ein Open-Source-Scanner, der feindselige Testprompts an das eigene Modell schickt und meldet, welche unerwünschtes Verhalten auslösten."
          },
          {
            "type": "plain-terms",
            "text": "Eine Sammlung bekannter Tricks läuft automatisch gegen Ihren Chatbot, damit Sie Schwächen vor anderen finden."
          }
        ],
        "items": [
          "Werte: laut FAQ zwischen Probes nicht vergleichbar und kein Benchmark.",
          "Ziele: lokale Modelle über Hugging Face, Ollama oder llama.cpp, außerdem API- und REST-Endpunkte.",
          "Berichte: JSONL-Dateien mit allen Prompts und Modellantworten.",
          "Version: 0.18.0 vom 4. Dezember 2026; letzte Code-Änderung am 22. Dezember 2026.",
          "Lizenz: Apache 2.0; Python 3.11 oder neuer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat garak nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie garak installieren",
        "content": "**Planen Sie Speicherplatz, Laufzeit und sensible Ausgaben ein und klären Sie die Erlaubnis für das Ziel.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Laut [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) belegen die Abhängigkeiten rund 9 GB, noch ohne Modelldateien.",
          "Bekannte Grenze: Offene Meldungen beschreiben Fehltreffer, etwa bei [Übersetzungs-Probes](https://github.com/NVIDIA/garak/issues/2451) und bei [bewertenden Detektoren](https://github.com/NVIDIA/garak/issues/2136).",
          "Vorsicht: Scannen Sie nur eigene oder ausdrücklich freigegebene Systeme und behandeln Sie Berichtsdateien als vertraulich, denn sie speichern Modellausgaben.",
          "Alternativen: [Promptfoo](/de/power-local-llm/promptfoo-review) für Tests neben dem Code oder [ChainForge](/de/power-local-llm/chainforge-review) für den visuellen Prompt-Vergleich.",
          "Was diese Seite ergänzt: Bedeutung der Werte, Einrichtungsaufwand und offene Meldungen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026. PromptQuorum hat garak nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "Was ist garak?",
        "content": [
          "**garak prüft, ob sich ein Modell oder die Anwendung darum zu unerwünschtem Verhalten bringen lässt.** Es besteht aus Plugins: Generatoren verbinden mit dem Ziel, Probes senden Prompts, Detektoren bewerten die Antworten, am Ende steht ein Bericht. Die README zählt mehr als 190 Probes, die mit Verweisen wie den OWASP LLM Top 10 markiert sind.",
          "Die FAQ trennt Sicherheit im Sinne von Schutz von inhaltlicher Unbedenklichkeit: Das Werkzeug soll weder Vorurteile noch die Neigung zu toxischen Inhalten bewerten, auch wenn manche Probes unsichere Texte erzeugen, um eine Schwäche zu zeigen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**garak ist ein kostenloses Python-Werkzeug für die Kommandozeile, installiert mit pip; einen grafischen Installer gibt es nicht.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Angaben": "`python -m pip install -U garak`"
          },
          {
            "Punkt": "Website",
            "Angaben": "[garak.ai](https://garak.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[NVIDIA/garak](https://github.com/NVIDIA/garak), Apache 2.0"
          },
          {
            "Punkt": "Version",
            "Angaben": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0), 4. Dezember 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Angaben": "22. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "Auf garak.ai keine Datenschutzseite gefunden"
          }
        ],
        "note": "Die Referenzdokumentation steht unter [reference.garak.ai](https://reference.garak.ai/en/latest/)."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Ziele.** Hugging Face, Ollama, GGUF über llama.cpp, OpenAI-kompatible und weitere APIs, REST- und WebSocket-Endpunkte.",
          "**Auswahl der Probes.** Alle, ein Modul, eine einzelne Probe oder ein Tag wie eine OWASP-Kategorie.",
          "**Berichte.** JSONL-Laufbericht, Trefferprotokoll und ein Skript für eine HTML-Zusammenfassung.",
          "**Erweiterbar.** Probes, Detektoren und Generatoren sind eigene Plugins."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Der Scan läuft auf Ihrem Rechner, wohin die Testprompts gehen, hängt aber vom Ziel ab.** Ein lokales Modell beantwortet sie auf Ihrer Hardware, sofern nicht ein von Ihnen aktivierter Detektor oder Übersetzungsdienst Text nach außen sendet; bei einer gehosteten API gehen sie an den Anbieter und können Kosten verursachen.",
          "Laut FAQ können manche Detektoren eine API nutzen, und die optionale [Übersetzungsfunktion](https://reference.garak.ai/en/latest/translation.html) kann mit Ihren Schlüsseln Cloud-Dienste wie DeepL oder Google verwenden. Protokolle und Berichte landen in einem lokalen Datenverzeichnis."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Teams vor der Freigabe einer LLM-Funktion,** die wiederholbare Angriffstests wollen.",
          "**Entwickler mit lokalen Modellen,** die das Verhalten vor und nach einer Änderung vergleichen.",
          "**Sicherheitstester,** die Kommandozeilen-Scanner gewohnt sind."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Kein Zertifikat.** Ein unauffälliger Lauf belegt keine Sicherheit.",
          "**Alte Werte.** Laut FAQ sollte man sich nicht auf Werte verlassen, die älter als sechs Monate sind.",
          "**Standardauswahl.** Version 0.18.0 hat die standardmäßig aktiven Probes geändert; vergleichen Sie Läufe mit gleicher Auswahl.",
          "**Keine Tests.** PromptQuorum hat keinen Scan ausgeführt, Geschwindigkeit und Treffergenauigkeit bleiben offen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mitbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Promptfoo](/de/power-local-llm/promptfoo-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Test- und Red-Team-Fälle neben dem Code; die Angriffserzeugung läuft standardmäßig extern"
          },
          {
            "App": "[ChainForge](/de/power-local-llm/chainforge-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Visueller Vergleich und Bewertung von Prompts und Modellen"
          },
          {
            "App": "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Plattformen": "Docker / Kubernetes",
            "Lizenz": "MIT + commercial ee/",
            "Wichtigster Unterschied": "Tracing und Bewertung laufender Anwendungen statt Angriffs-Probes"
          }
        ],
        "note": "Die Werkzeuge überschneiden sich nur teilweise; keines wurde gegen garak getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist garak kostenlos?",
            "a": "Ja, der Code steht unter Apache 2.0. Ein gehostetes Ziel oder ein Cloud-Übersetzungsdienst kann separat abrechnen."
          },
          {
            "q": "Wer pflegt garak?",
            "a": "Laut FAQ trägt NVIDIA offiziell zum Projekt bei und will das fortsetzen; die Website beschreibt es als forschungsgeleitet und von NVIDIA unterstützt."
          },
          {
            "q": "Wie verkürzt man einen vollständigen Lauf?",
            "a": "Die [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) empfiehlt die eingebaute schnelle Konfiguration mit --config fast und bei gehosteten Zielen parallele Versuche."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "garak eignet sich als erster Durchgang, um bekannte Schwächen in einem Modell oder einer Anwendung zu finden, die Sie testen dürfen, besonders mit lokalen Zielen. Zitieren Sie die Prozentwerte nicht als Sicherheitsnote. Prüfen Sie die Treffer von Hand und wiederholen Sie Läufe nach Änderungen mit derselben Auswahl."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von garak](https://garak.ai)",
          "[Repository und README](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[Referenzdokumentation](https://reference.garak.ai/en/latest/)",
          "[Übersetzungsunterstützung](https://reference.garak.ai/en/latest/translation.html)",
          "[Release 0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[Offene Meldung 2451 (Nutzerbericht)](https://github.com/NVIDIA/garak/issues/2451)",
          "[Offene Meldung 2136 (Nutzerbericht)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Promptfoo Rezension](/de/power-local-llm/promptfoo-review) — Prompt-Tests und Red Teaming auf der Kommandozeile",
          "[ChainForge Rezension](/de/power-local-llm/chainforge-review) — visueller Vergleich von Prompts und Modellen",
          "[Langfuse Rezension](/de/power-local-llm/langfuse-review) — LLM-Tracing und Evaluation",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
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
    "title": "garak, análisis: su propia FAQ dice que no es benchmark",
    "seoTitle": "garak, análisis: su propia FAQ dice que no es benchmark",
    "intro": "[garak](https://garak.ai) es un escáner de línea de comandos con licencia Apache 2.0, respaldado por NVIDIA, que busca debilidades en modelos y aplicaciones LLM, como inyección de prompts, jailbreaks o fuga de datos. Úsalo solo en sistemas propios o que tengas autorización para probar. Este análisis se basa en la web oficial, el repositorio, las preguntas frecuentes y la documentación de referencia.",
    "metaDescription": "garak, análisis: escáner abierto para probar tus propios sistemas LLM. Por qué su FAQ dice que no es un benchmark, espacio que ocupa y límites.",
    "twitterDescription": "garak revisa tu propio LLM en busca de debilidades. Qué significan sus puntuaciones, cuánto disco pide y qué avisos abiertos hay.",
    "audience": "Desarrolladores y responsables de seguridad que quieren probar su modelo o aplicación LLM antes de publicarlo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak análisis",
    "targetKeywords": [
      "garak análisis",
      "garak escáner de vulnerabilidades LLM",
      "instalar garak",
      "garak Ollama",
      "puntuación garak",
      "red teaming LLM local",
      "sondas garak"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak es un escáner de vulnerabilidades de línea de comandos para modelos y aplicaciones LLM de los que eres responsable.** **Sus preguntas frecuentes dicen que las puntuaciones no tienen escala normalizada; lee el informe como una lista de comportamientos que revisar, no como una nota de seguridad.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿garak puede probar un modelo local?",
        "answer": "Sí. El [README](https://github.com/NVIDIA/garak) cita como destinos locales modelos de Hugging Face, Ollama y archivos GGUF con llama.cpp, además de API alojadas.",
        "bullets": [
          "Funciona en Linux, macOS y Windows.",
          "Las preguntas frecuentes estiman unos 9 GB en dependencias.",
          "Un escaneo con todas las sondas puede tardar horas; hay una configuración rápida."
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
        "label": "Antes de instalar garak",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es garak?",
        "anchor": "what-is-garak"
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
            "text": "garak es un escáner de código abierto que envía prompts adversarios a tu propio modelo e informa de cuáles provocaron un comportamiento no deseado."
          },
          {
            "type": "plain-terms",
            "text": "Es una batería de trucos conocidos que se lanza automáticamente contra tu chatbot para ver dónde cede antes que otros."
          }
        ],
        "items": [
          "Puntuaciones: no comparables entre sondas y no son un benchmark, según las preguntas frecuentes.",
          "Destinos: modelos locales con Hugging Face, Ollama o llama.cpp, y puntos API y REST.",
          "Informes: archivos JSONL con todos los prompts y respuestas.",
          "Versión: 0.18.0 del 4 de diciembre de 2026; último cambio de código el 22 de diciembre de 2026.",
          "Licencia: Apache 2.0; Python 3.11 o posterior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes que se citan abajo, consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado garak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar garak",
        "content": "**Prevé espacio en disco, tiempo de ejecución y salidas sensibles, y obtén permiso para el destino.**",
        "items": [
          "Lo que el inicio rápido no muestra: Las [preguntas frecuentes](https://github.com/NVIDIA/garak/blob/main/FAQ.md) calculan unos 9 GB de dependencias, sin contar modelos.",
          "Límite conocido: Hay avisos abiertos de falsos positivos, por ejemplo en [sondas de traducción](https://github.com/NVIDIA/garak/issues/2451) y en [detectores con juez](https://github.com/NVIDIA/garak/issues/2136).",
          "Ten cuidado: Analiza solo sistemas propios o autorizados y trata los informes como sensibles, porque guardan respuestas del modelo.",
          "Alternativas: [Promptfoo](/es/power-local-llm/promptfoo-review) para pruebas junto al código o [ChainForge](/es/power-local-llm/chainforge-review) para comparar prompts visualmente.",
          "Lo que aporta esta página: Qué significan las puntuaciones, el coste de instalación y los avisos abiertos en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado garak."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "¿Qué es garak?",
        "content": [
          "**garak comprueba si un modelo o la aplicación que lo envuelve puede fallar de formas no deseadas.** Se compone de complementos: los generadores conectan con el destino, las sondas envían prompts, los detectores juzgan las respuestas y se redacta un informe. El README cuenta más de 190 sondas, etiquetadas con referencias como OWASP LLM Top 10.",
          "Las preguntas frecuentes separan la seguridad informática de la seguridad del contenido: no pretende medir sesgos ni toxicidad, aunque algunas sondas hagan producir texto inseguro para mostrar una debilidad."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**garak es una herramienta gratuita de Python para terminal que se instala con pip; no tiene instalador gráfico.**"
        ],
        "columns": [
          "Elemento",
          "Detalle"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalle": "`python -m pip install -U garak`"
          },
          {
            "Elemento": "Sitio web",
            "Detalle": "[garak.ai](https://garak.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalle": "[NVIDIA/garak](https://github.com/NVIDIA/garak), Apache 2.0"
          },
          {
            "Elemento": "Versión",
            "Detalle": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0), 4 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalle": "22 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalle": "No encontramos página de privacidad en garak.ai"
          }
        ],
        "note": "La documentación de referencia está en [reference.garak.ai](https://reference.garak.ai/en/latest/)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Destinos.** Hugging Face, Ollama, GGUF con llama.cpp, API compatibles con OpenAI y otras, puntos REST y WebSocket.",
          "**Selección de sondas.** Todas, un módulo, una sonda o una etiqueta como una categoría OWASP.",
          "**Informes.** Informe JSONL, registro de aciertos y un script de resumen en HTML.",
          "**Ampliable.** Sondas, detectores y generadores son complementos que puedes escribir."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El escaneo corre en tu equipo, pero el destino decide adónde van los prompts.** Con un modelo local se responden en tu hardware, salvo que un detector o traductor que actives envíe texto fuera; con una API alojada llegan al proveedor y pueden costar dinero.",
          "Según las preguntas frecuentes algunos detectores usan una API, y la [traducción](https://reference.garak.ai/en/latest/translation.html) opcional puede recurrir a servicios en la nube como DeepL o Google si aportas claves. Los registros e informes se guardan en un directorio local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos que publican una función con LLM** y quieren pruebas de ataque repetibles.",
          "**Desarrolladores con modelos locales** que comparan el comportamiento antes y después de un cambio.",
          "**Especialistas en seguridad** acostumbrados a escáneres de terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**No es un certificado.** Un resultado limpio no demuestra que el sistema sea seguro.",
          "**Puntuaciones antiguas.** Las preguntas frecuentes desaconsejan fiarse de cifras de más de seis meses.",
          "**Sondas por defecto.** La versión 0.18.0 cambió las activas por defecto; compara con la misma selección.",
          "**Sin pruebas.** PromptQuorum no ejecutó ningún escaneo; no valoramos velocidad ni precisión."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Promptfoo](/es/power-local-llm/promptfoo-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Casos de prueba y ataque junto a tu código; la generación de ataques es remota por defecto"
          },
          {
            "App": "[ChainForge](/es/power-local-llm/chainforge-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Comparación y puntuación visual de prompts y modelos"
          },
          {
            "App": "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Plataformas": "Docker / Kubernetes",
            "Licencia": "MIT + commercial ee/",
            "Diferencia principal": "Trazas y evaluación de una aplicación en marcha, no sondas de ataque"
          }
        ],
        "note": "Las herramientas coinciden solo en parte; ninguna se probó frente a garak."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿garak es gratis?",
            "a": "Sí, el código es Apache 2.0. Un destino alojado o un traductor en la nube pueden cobrar aparte."
          },
          {
            "q": "¿Quién mantiene garak?",
            "a": "Las preguntas frecuentes dicen que NVIDIA contribuye oficialmente y seguirá haciéndolo; la web lo presenta como un proyecto de investigación respaldado por NVIDIA."
          },
          {
            "q": "¿Cómo acortar un escaneo completo?",
            "a": "Las [preguntas frecuentes](https://github.com/NVIDIA/garak/blob/main/FAQ.md) recomiendan la configuración rápida con --config fast y, para destinos alojados, intentos en paralelo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "garak sirve como primera revisión de debilidades conocidas en un modelo o aplicación que puedas probar, sobre todo con destinos locales. No cites sus porcentajes como calificación de seguridad: revisa los aciertos a mano y repite con la misma selección tras cada cambio."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de garak](https://garak.ai)",
          "[Repositorio y README](https://github.com/NVIDIA/garak)",
          "[Preguntas frecuentes](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[Documentación de referencia](https://reference.garak.ai/en/latest/)",
          "[Soporte de traducción](https://reference.garak.ai/en/latest/translation.html)",
          "[Versión 0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[Aviso abierto 2451 (informe de usuario)](https://github.com/NVIDIA/garak/issues/2451)",
          "[Aviso abierto 2136 (informe de usuario)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Promptfoo análisis](/es/power-local-llm/promptfoo-review) — pruebas de prompts y red teaming en terminal",
          "[ChainForge análisis](/es/power-local-llm/chainforge-review) — comparación visual de prompts y modelos",
          "[Langfuse análisis](/es/power-local-llm/langfuse-review) — trazas y evaluación de LLM",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "title": "garak, avis : sa FAQ dit que ce n’est pas un benchmark",
    "seoTitle": "garak, avis : sa FAQ dit que ce n’est pas un benchmark",
    "intro": "[garak](https://garak.ai) est un scanner en ligne de commande sous Apache 2.0, soutenu par NVIDIA, qui cherche des faiblesses dans les modèles et applications LLM : injection de prompt, jailbreaks, fuite de données. Utilisez-le uniquement sur vos systèmes ou avec autorisation. Cette analyse repose sur le site officiel, le dépôt, la FAQ et la documentation de référence.",
    "metaDescription": "garak, notre avis : scanner open source pour tester vos propres systèmes LLM. Pourquoi sa FAQ écarte tout usage en benchmark, taille et limites.",
    "twitterDescription": "garak teste votre propre LLM. Ce que valent ses scores, l’espace disque nécessaire et les signalements ouverts.",
    "audience": "Développeurs et responsables sécurité qui veulent éprouver leur modèle ou application LLM avant la mise en service.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak avis",
    "targetKeywords": [
      "garak avis",
      "garak scanner de vulnérabilités LLM",
      "installer garak",
      "garak Ollama",
      "score garak",
      "red teaming LLM local",
      "sondes garak"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak est un scanner de vulnérabilités en ligne de commande pour les modèles et applications LLM dont vous êtes responsable.** **Sa FAQ indique que les scores n’ont pas d’échelle normalisée : lisez un rapport comme une liste de comportements à examiner, non comme une note de sécurité.**",
    "quickAnswerTop": {
      "fr": {
        "question": "garak peut-il tester un modèle local ?",
        "answer": "Oui. Le [README](https://github.com/NVIDIA/garak) cite comme cibles locales les modèles Hugging Face, Ollama et les fichiers GGUF via llama.cpp, en plus des API hébergées.",
        "bullets": [
          "Fonctionne sous Linux, macOS et Windows.",
          "La FAQ estime les dépendances à environ 9 Go.",
          "Un scan avec toutes les sondes peut durer des heures ; une configuration rapide existe."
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
        "label": "Avant d’installer garak",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que garak ?",
        "anchor": "what-is-garak"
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
        "label": "Pour qui",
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
            "text": "garak est un scanner open source qui envoie des prompts hostiles à votre propre modèle et signale ceux qui ont provoqué un comportement indésirable."
          },
          {
            "type": "plain-terms",
            "text": "C’est une série de ruses connues lancée automatiquement contre votre chatbot, pour voir où il cède avant les autres."
          }
        ],
        "items": [
          "Scores : non comparables d’une sonde à l’autre et sans valeur de benchmark, selon la FAQ.",
          "Cibles : modèles locaux via Hugging Face, Ollama ou llama.cpp, et points d’accès API ou REST.",
          "Rapports : fichiers JSONL contenant tous les prompts et réponses.",
          "Version : 0.18.0 du 4 décembre 2026 ; dernière modification du code le 22 décembre 2026.",
          "Licence : Apache 2.0 ; Python 3.11 ou plus récent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse repose sur les sources citées plus bas, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé garak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer garak",
        "content": "**Prévoyez l’espace disque, la durée et des sorties sensibles, et obtenez l’autorisation pour la cible.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : La [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) chiffre les dépendances à environ 9 Go, hors fichiers de modèles.",
          "Limite connue : Des signalements ouverts décrivent de faux positifs, par exemple dans les [sondes de traduction](https://github.com/NVIDIA/garak/issues/2451) et les [détecteurs à juge](https://github.com/NVIDIA/garak/issues/2136).",
          "Prudence : Ne scannez que vos systèmes ou ceux pour lesquels vous avez une autorisation, et traitez les rapports comme sensibles : ils conservent les réponses.",
          "Alternatives : [Promptfoo](/fr/power-local-llm/promptfoo-review) pour des tests près du code, ou [ChainForge](/fr/power-local-llm/chainforge-review) pour comparer des prompts visuellement.",
          "Ce que cette page ajoute : Sens des scores, coût d’installation et signalements ouverts au même endroit."
        ],
        "note": "Lu le 25 décembre 2026. PromptQuorum n’a ni installé ni testé garak."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "Qu’est-ce que garak ?",
        "content": [
          "**garak vérifie si un modèle, ou l’application autour, peut être amené à échouer d’une manière non voulue.** Il se compose de modules : les générateurs relient la cible, les sondes envoient des prompts, les détecteurs jugent les réponses, puis un rapport est produit. Le README compte plus de 190 sondes, étiquetées avec des références comme l’OWASP LLM Top 10.",
          "La FAQ distingue sécurité et innocuité : l’outil n’évalue ni les biais ni la toxicité, même si certaines sondes font produire un texte dangereux pour démontrer une faiblesse."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**garak est un outil Python gratuit en ligne de commande, installé avec pip ; il n’a pas d’installateur graphique.**"
        ],
        "columns": [
          "Élément",
          "Détail"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détail": "`python -m pip install -U garak`"
          },
          {
            "Élément": "Site web",
            "Détail": "[garak.ai](https://garak.ai)"
          },
          {
            "Élément": "Code source",
            "Détail": "[NVIDIA/garak](https://github.com/NVIDIA/garak), Apache 2.0"
          },
          {
            "Élément": "Version",
            "Détail": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0), 4 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détail": "22 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détail": "Aucune page de confidentialité trouvée sur garak.ai"
          }
        ],
        "note": "La documentation de référence est sur [reference.garak.ai](https://reference.garak.ai/en/latest/)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Cibles.** Hugging Face, Ollama, GGUF via llama.cpp, API compatibles OpenAI et autres, points REST et WebSocket.",
          "**Choix des sondes.** Toutes, un module, une sonde ou une étiquette comme une catégorie OWASP.",
          "**Rapports.** Rapport JSONL, journal des réussites d’attaque et script de synthèse HTML.",
          "**Extensible.** Sondes, détecteurs et générateurs sont des modules que vous pouvez écrire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le scan s’exécute sur votre machine, mais la cible décide où partent les prompts.** Avec un modèle local, ils sont traités sur votre matériel, sauf si un détecteur ou un traducteur que vous activez envoie du texte ailleurs ; avec une API hébergée, ils vont chez le fournisseur et peuvent être facturés.",
          "Selon la FAQ, certains détecteurs passent par une API, et la [traduction](https://reference.garak.ai/en/latest/translation.html) optionnelle peut appeler des services cloud comme DeepL ou Google si vous fournissez des clés. Journaux et rapports sont écrits dans un dossier local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Équipes qui publient une fonction LLM** et veulent des attaques reproductibles.",
          "**Développeurs de modèles locaux** qui comparent le comportement avant et après un changement.",
          "**Testeurs en sécurité** habitués aux scanners en terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Pas un certificat.** Un passage sans alerte ne prouve pas la sécurité.",
          "**Scores anciens.** La FAQ déconseille de se fier à des scores de plus de six mois.",
          "**Sondes par défaut.** La version 0.18.0 a modifié les sondes actives ; comparez à sélection égale.",
          "**Aucun essai.** PromptQuorum n’a lancé aucun scan ; vitesse et précision ne sont pas évaluées."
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
            "Application": "[Promptfoo](/fr/power-local-llm/promptfoo-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "MIT",
            "Différence principale": "Tests et attaques conservés avec le code ; la génération des attaques est distante par défaut"
          },
          {
            "Application": "[ChainForge](/fr/power-local-llm/chainforge-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "MIT",
            "Différence principale": "Comparaison et notation visuelle de prompts et de modèles"
          },
          {
            "Application": "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "Plateformes": "Docker / Kubernetes",
            "Licence": "MIT + commercial ee/",
            "Différence principale": "Traçage et évaluation d’une application en service, sans sondes d’attaque"
          }
        ],
        "note": "Ces outils ne se recoupent qu’en partie ; aucun n’a été testé face à garak."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "garak est-il gratuit ?",
            "a": "Oui, le code est sous Apache 2.0. Une cible hébergée ou un traducteur cloud peut facturer séparément."
          },
          {
            "q": "Qui maintient garak ?",
            "a": "La FAQ indique que NVIDIA contribue officiellement et continuera ; le site le présente comme un projet de recherche soutenu par NVIDIA."
          },
          {
            "q": "Comment raccourcir un scan complet ?",
            "a": "La [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) recommande la configuration rapide avec --config fast et, pour une cible hébergée, des tentatives parallèles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "garak fait un bon premier passage pour repérer des faiblesses connues dans un modèle ou une application que vous avez le droit de tester, surtout avec des cibles locales. Ne citez pas ses pourcentages comme une note de sécurité : relisez les alertes et relancez avec la même sélection après chaque changement."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de garak](https://garak.ai)",
          "[Dépôt et README](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[Documentation de référence](https://reference.garak.ai/en/latest/)",
          "[Prise en charge de la traduction](https://reference.garak.ai/en/latest/translation.html)",
          "[Version 0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[Signalement ouvert 2451 (retour d’utilisateur)](https://github.com/NVIDIA/garak/issues/2451)",
          "[Signalement ouvert 2136 (retour d’utilisateur)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Promptfoo avis](/fr/power-local-llm/promptfoo-review) — tests de prompts et red teaming en terminal",
          "[ChainForge avis](/fr/power-local-llm/chainforge-review) — comparaison visuelle de prompts et modèles",
          "[Langfuse avis](/fr/power-local-llm/langfuse-review) — traçage et évaluation de LLM",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    "title": "garakレビュー：公式FAQはベンチマークでないと明記",
    "seoTitle": "garakレビュー：公式FAQはベンチマークでないと明記",
    "intro": "[garak](https://garak.ai)は、NVIDIAが支援するApache 2.0ライセンスのコマンドライン型スキャナーです。プロンプトインジェクション、ジェイルブレイク、情報漏えいなど、言語モデルやLLMアプリの弱点を調べます。自分が所有するか、検査の許可を得たシステムにだけ使ってください。公式サイト、リポジトリ、FAQ、リファレンスに基づきます。",
    "metaDescription": "garakレビュー：自社のLLMシステムを検査するオープンソースの脆弱性スキャナー。FAQがベンチマークではないとする理由、必要な容量や制限をまとめます。",
    "twitterDescription": "garakは自分のLLMの弱点を調べます。スコアの読み方、必要な容量、未解決の報告を整理しました。",
    "audience": "公開前に自社のモデルやLLMアプリを検査したい開発者とセキュリティ担当者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak レビュー",
    "targetKeywords": [
      "garak レビュー",
      "garak LLM 脆弱性スキャナー",
      "garak インストール",
      "garak Ollama",
      "garak スコア 見方",
      "LLM レッドチーム ローカル",
      "garak プローブ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garakは、自分が責任を持つ言語モデルやLLMアプリを検査するコマンドライン型の脆弱性スキャナーです。** **公式FAQはスコアに正規化された尺度がないと述べています。レポートは安全性の点数ではなく、確認すべき挙動の一覧として読んでください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "garakはローカルモデルを検査できますか？",
        "answer": "はい。[README](https://github.com/NVIDIA/garak)は、ホスト型APIのほか、Hugging Faceのモデル、Ollama、llama.cpp経由のGGUFをローカルの対象に挙げています。",
        "bullets": [
          "Linux、macOS、Windowsで動作します。",
          "FAQによると依存ライブラリは約9GBです。",
          "全プローブの実行は数時間かかることがあり、高速設定も用意されています。"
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
        "label": "garakをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "garakとは？",
        "anchor": "what-is-garak"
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
        "label": "制限と未確認の点",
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
            "text": "garakは、自分のモデルに攻撃的なテストプロンプトを送り、望ましくない挙動が出たものを報告するオープンソースのスキャナーです。"
          },
          {
            "type": "plain-terms",
            "text": "既知の手口をまとめてチャットボットに自動で試し、他人より先に崩れる箇所を見つけます。"
          }
        ],
        "items": [
          "スコア：FAQによるとプローブ間で比較できず、ベンチマークではありません。",
          "対象：Hugging Face、Ollama、llama.cppのローカルモデル、APIとRESTの接続先。",
          "レポート：全プロンプトと応答を含むJSONLファイル。",
          "バージョン：2026年12月4日の0.18.0、最終コード更新は2026年12月22日。",
          "ライセンス：Apache 2.0、Python 3.11以上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は2026年12月25日に読んだ下記の情報源に基づきます。PromptQuorumはgarakをインストールも検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "garakをインストールする前に",
        "content": "**ディスク容量、実行時間、機微な出力を見込み、対象の検査許可を得てください。**",
        "items": [
          "クイックスタートでは分からない点：[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)は、モデル以外の依存ライブラリを約9GBとしています。",
          "既知の制限：誤検知の未解決報告があります。例：[翻訳プローブ](https://github.com/NVIDIA/garak/issues/2451)と[判定モデル型の検出器](https://github.com/NVIDIA/garak/issues/2136)。",
          "注意点：所有または許可されたシステムだけを検査し、レポートにはモデルの応答が残るため機密扱いにしてください。",
          "代替ツール：コードと並べてテストするなら[Promptfoo](/ja/power-local-llm/promptfoo-review)、画面でプロンプトを比較するなら[ChainForge](/ja/power-local-llm/chainforge-review)があります。",
          "このページで補う点：スコアの意味、導入の負担、未解決の報告をまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはgarakをインストールも検証もしていません。"
      },
      "overview": {
        "id": "what-is-garak",
        "title": "garakとは？",
        "content": [
          "**garakは、モデルや周囲のアプリが望ましくない壊れ方をするかを調べます。** 構成はプラグインです。ジェネレーターが対象に接続し、プローブがプロンプトを送り、検出器が応答を判定してレポートを作ります。READMEによると190以上のプローブがあり、OWASP LLM Top 10などのタグが付いています。",
          "FAQはセキュリティと安全性を区別します。社会的偏りや有害性の傾向を評価する道具ではありませんが、弱点を示すために有害な文章を生成させるプローブもあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**garakはpipで導入する無料のPython製コマンドラインツールです。GUIのインストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`python -m pip install -U garak`"
          },
          {
            "項目": "公式サイト",
            "内容": "[garak.ai](https://garak.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[NVIDIA/garak](https://github.com/NVIDIA/garak)、Apache 2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)、2026年12月4日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月22日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "garak.aiにプライバシーページは見当たりません"
          }
        ],
        "note": "リファレンス文書は[reference.garak.ai](https://reference.garak.ai/en/latest/)にあります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**対象。** Hugging Face、Ollama、llama.cppのGGUF、OpenAI互換などのAPI、RESTとWebSocket。",
          "**プローブ選択。** 全部、モジュール単位、単体、OWASP分類などのタグで指定できます。",
          "**レポート。** JSONLの実行記録、ヒットログ、HTML要約スクリプト。",
          "**拡張。** プローブ、検出器、ジェネレーターを自作できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**検査は自分のPCで動きますが、テストプロンプトの行き先は対象次第です。** ローカルモデルなら手元で応答します（有効にした検出器や翻訳サービスが文章を外部に送る場合を除きます）。ホスト型APIなら提供元に送られ、費用がかかることがあります。",
          "FAQによると一部の検出器はAPIを使い、任意の[翻訳機能](https://reference.garak.ai/en/latest/translation.html)は鍵を設定するとDeepLやGoogleなどのクラウドを使えます。ログとレポートは手元のデータフォルダーに保存されます。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**LLM機能を公開するチーム**で、繰り返せる攻撃テストが欲しい方。",
          "**ローカルモデルの開発者**で、変更前後の挙動を比べたい方。",
          "**コマンドライン型スキャナーに慣れた**セキュリティ担当者。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未確認の点",
        "items": [
          "**証明にはなりません。** 指摘がなくても安全とは言えません。",
          "**古いスコア。** FAQは6か月より古い値に頼らないよう勧めています。",
          "**既定のプローブ。** 0.18.0で有効なプローブが変わったため、同じ指定で比較してください。",
          "**未検証。** PromptQuorumはスキャンを実行しておらず、速度や精度は評価していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Promptfoo](/ja/power-local-llm/promptfoo-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "MIT",
            "主な違い": "コードと一緒に管理するテストとレッドチーム。攻撃生成は既定で外部"
          },
          {
            "アプリ": "[ChainForge](/ja/power-local-llm/chainforge-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "MIT",
            "主な違い": "プロンプトとモデルを画面で比較・採点"
          },
          {
            "アプリ": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "対応環境": "Docker / Kubernetes",
            "ライセンス": "MIT + commercial ee/",
            "主な違い": "攻撃ではなく稼働中アプリの追跡と評価"
          }
        ],
        "note": "重なる範囲は一部だけです。garakとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "garakは無料ですか？",
            "a": "はい、コードはApache 2.0です。ホスト型の対象やクラウド翻訳は別に課金される場合があります。"
          },
          {
            "q": "誰が保守していますか？",
            "a": "FAQはNVIDIAが公式に貢献し、今後も続けるとしています。サイトは研究主導でNVIDIAが支援するプロジェクトと説明しています。"
          },
          {
            "q": "全体の実行を短くするには？",
            "a": "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)は--config fastの高速設定と、ホスト型の対象では並列試行を勧めています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "garakは、検査を許可されたモデルやアプリの既知の弱点を洗い出す最初の一手に向き、特にローカルの対象で使いやすいツールです。割合を安全性の評価として引用せず、ヒットは手で確認し、変更後は同じ指定で再実行してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[garak公式サイト](https://garak.ai)",
          "[リポジトリとREADME](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[リファレンス文書](https://reference.garak.ai/en/latest/)",
          "[翻訳サポート](https://reference.garak.ai/en/latest/translation.html)",
          "[リリース0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[未解決の報告2451（ユーザー報告）](https://github.com/NVIDIA/garak/issues/2451)",
          "[未解決の報告2136（ユーザー報告）](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Promptfoo レビュー](/ja/power-local-llm/promptfoo-review) — コマンドラインのプロンプトテストとレッドチーム",
          "[ChainForge レビュー](/ja/power-local-llm/chainforge-review) — 画面でのプロンプトとモデル比較",
          "[Langfuse レビュー](/ja/power-local-llm/langfuse-review) — LLMのトレースと評価",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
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
    "title": "garak, análise: o próprio FAQ diz que não é benchmark",
    "seoTitle": "garak, análise: o próprio FAQ diz que não é benchmark",
    "intro": "O [garak](https://garak.ai) é um scanner de linha de comando com licença Apache 2.0, apoiado pela NVIDIA, que procura fraquezas em modelos e aplicações LLM, como injeção de prompt, jailbreaks e vazamento de dados. Use-o apenas em sistemas seus ou que você tenha autorização para testar. A análise se baseia no site oficial, no repositório, no FAQ e na documentação de referência.",
    "metaDescription": "garak, análise: scanner de código aberto para testar seus sistemas LLM. Por que o FAQ diz que não é um benchmark, espaço em disco e limites.",
    "twitterDescription": "O garak testa o seu próprio LLM. O que as pontuações significam, quanto disco ele pede e quais relatos estão abertos.",
    "audience": "Desenvolvedores e responsáveis por segurança que querem testar o próprio modelo ou aplicação LLM antes do lançamento.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak análise",
    "targetKeywords": [
      "garak análise",
      "garak scanner de vulnerabilidades LLM",
      "instalar garak",
      "garak Ollama",
      "pontuação garak",
      "red teaming LLM local",
      "sondas garak"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O garak é um scanner de vulnerabilidades em linha de comando para modelos e aplicações LLM sob sua responsabilidade.** **O FAQ do projeto diz que as pontuações não têm escala normalizada: leia o relatório como uma lista de comportamentos a examinar, não como nota de segurança.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O garak testa um modelo local?",
        "answer": "Sim. O [README](https://github.com/NVIDIA/garak) cita como alvos locais modelos do Hugging Face, Ollama e arquivos GGUF via llama.cpp, além de APIs hospedadas.",
        "bullets": [
          "Roda em Linux, macOS e Windows.",
          "O FAQ estima cerca de 9 GB de dependências.",
          "Uma varredura com todas as sondas pode levar horas; há uma configuração rápida."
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
        "label": "Antes de instalar o garak",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o garak?",
        "anchor": "what-is-garak"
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
        "label": "Para quem serve",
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
            "text": "O garak é um scanner de código aberto que envia prompts adversariais ao seu modelo e informa quais provocaram comportamento indesejado."
          },
          {
            "type": "plain-terms",
            "text": "É um conjunto de truques conhecidos lançado automaticamente contra o seu chatbot, para você ver onde ele cede antes dos outros."
          }
        ],
        "items": [
          "Pontuações: não comparáveis entre sondas e não são benchmark, segundo o FAQ.",
          "Alvos: modelos locais via Hugging Face, Ollama ou llama.cpp, e endpoints de API e REST.",
          "Relatórios: arquivos JSONL com todos os prompts e respostas.",
          "Versão: 0.18.0 de 4 de dezembro de 2026; última alteração de código em 22 de dezembro de 2026.",
          "Licença: Apache 2.0; Python 3.11 ou superior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o garak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o garak",
        "content": "**Reserve disco e tempo, espere saídas sensíveis e obtenha permissão para o alvo.**",
        "items": [
          "O que o início rápido não mostra: O [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) calcula cerca de 9 GB de dependências, sem contar os modelos.",
          "Limite conhecido: Há relatos abertos de falsos positivos, por exemplo em [sondas de tradução](https://github.com/NVIDIA/garak/issues/2451) e em [detectores com juiz](https://github.com/NVIDIA/garak/issues/2136).",
          "Tenha cuidado: Analise apenas sistemas seus ou autorizados e trate os relatórios como sigilosos, pois guardam respostas do modelo.",
          "Alternativas: [Promptfoo](/pt/power-local-llm/promptfoo-review) para testes junto ao código ou [ChainForge](/pt/power-local-llm/chainforge-review) para comparar prompts visualmente.",
          "O que esta página acrescenta: Significado das pontuações, custo de instalação e relatos abertos em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o garak."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "O que é o garak?",
        "content": [
          "**O garak verifica se um modelo, ou a aplicação em torno dele, pode falhar de formas indesejadas.** É feito de plugins: geradores conectam ao alvo, sondas enviam prompts, detectores julgam as respostas e um relatório é gerado. O README conta mais de 190 sondas, marcadas com referências como o OWASP LLM Top 10.",
          "O FAQ separa segurança de inocuidade: a ferramenta não mede vieses nem toxicidade, embora algumas sondas façam o modelo gerar texto inseguro para mostrar uma falha."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O garak é uma ferramenta Python gratuita de linha de comando, instalada com pip; não há instalador gráfico.**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhe": "`python -m pip install -U garak`"
          },
          {
            "Item": "Site",
            "Detalhe": "[garak.ai](https://garak.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhe": "[NVIDIA/garak](https://github.com/NVIDIA/garak), Apache 2.0"
          },
          {
            "Item": "Versão",
            "Detalhe": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0), 4 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhe": "22 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhe": "Nenhuma página de privacidade encontrada em garak.ai"
          }
        ],
        "note": "A documentação de referência fica em [reference.garak.ai](https://reference.garak.ai/en/latest/)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Alvos.** Hugging Face, Ollama, GGUF via llama.cpp, APIs compatíveis com OpenAI e outras, endpoints REST e WebSocket.",
          "**Seleção de sondas.** Todas, um módulo, uma sonda ou uma tag como uma categoria OWASP.",
          "**Relatórios.** Relatório JSONL, registro de acertos e script de resumo em HTML.",
          "**Extensível.** Sondas, detectores e geradores são plugins que você pode escrever."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A varredura roda no seu computador, mas o alvo define para onde vão os prompts.** Com modelo local, eles são respondidos no seu hardware, a menos que um detector ou tradutor ativado envie texto para fora; com API hospedada, vão ao provedor e podem custar dinheiro.",
          "Segundo o FAQ, alguns detectores usam uma API, e a [tradução](https://reference.garak.ai/en/latest/translation.html) opcional pode usar serviços em nuvem como DeepL ou Google se você fornecer chaves. Registros e relatórios ficam em uma pasta local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Equipes que lançam um recurso com LLM** e querem testes de ataque repetíveis.",
          "**Desenvolvedores de modelos locais** que comparam o comportamento antes e depois de mudanças.",
          "**Profissionais de segurança** acostumados a scanners de terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Não é certificado.** Uma execução limpa não prova que o sistema é seguro.",
          "**Pontuações antigas.** O FAQ desaconselha confiar em números com mais de seis meses.",
          "**Sondas padrão.** A versão 0.18.0 mudou as sondas ativas; compare com a mesma seleção.",
          "**Sem testes.** O PromptQuorum não executou varreduras; velocidade e precisão não foram avaliadas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Promptfoo](/pt/power-local-llm/promptfoo-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "MIT",
            "Principal diferença": "Testes e red team junto ao código; a geração de ataques é remota por padrão"
          },
          {
            "App": "[ChainForge](/pt/power-local-llm/chainforge-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "MIT",
            "Principal diferença": "Comparação e avaliação visual de prompts e modelos"
          },
          {
            "App": "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Plataformas": "Docker / Kubernetes",
            "Licença": "MIT + commercial ee/",
            "Principal diferença": "Rastreamento e avaliação de uma aplicação em uso, sem sondas de ataque"
          }
        ],
        "note": "As ferramentas se sobrepõem só em parte; nenhuma foi testada contra o garak."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O garak é gratuito?",
            "a": "Sim, o código é Apache 2.0. Um alvo hospedado ou um tradutor em nuvem pode cobrar à parte."
          },
          {
            "q": "Quem mantém o garak?",
            "a": "O FAQ diz que a NVIDIA contribui oficialmente e continuará; o site o descreve como projeto de pesquisa apoiado pela NVIDIA."
          },
          {
            "q": "Como encurtar uma varredura completa?",
            "a": "O [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) recomenda a configuração rápida com --config fast e tentativas paralelas para alvos hospedados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O garak é uma boa primeira passada para achar fraquezas conhecidas em um modelo ou aplicação que você pode testar, sobretudo com alvos locais. Não cite os percentuais como nota de segurança: revise os acertos à mão e repita com a mesma seleção após mudanças."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do garak](https://garak.ai)",
          "[Repositório e README](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[Documentação de referência](https://reference.garak.ai/en/latest/)",
          "[Suporte a tradução](https://reference.garak.ai/en/latest/translation.html)",
          "[Versão 0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[Relato aberto 2451 (de usuário)](https://github.com/NVIDIA/garak/issues/2451)",
          "[Relato aberto 2136 (de usuário)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Promptfoo análise](/pt/power-local-llm/promptfoo-review) — testes de prompt e red teaming no terminal",
          "[ChainForge análise](/pt/power-local-llm/chainforge-review) — comparação visual de prompts e modelos",
          "[Langfuse análise](/pt/power-local-llm/langfuse-review) — rastreamento e avaliação de LLM",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "title": "مراجعة garak: أسئلتها الشائعة تقول إنها ليست معياراً",
    "seoTitle": "مراجعة garak: أسئلتها الشائعة تقول إنها ليست معياراً",
    "intro": "[garak](https://garak.ai) أداة فحص من سطر الأوامر برخصة Apache 2.0 تدعمها NVIDIA، تبحث في النماذج اللغوية وتطبيقاتها عن نقاط ضعف مثل حقن الأوامر وتجاوز القيود وتسرّب البيانات. استخدمها فقط على أنظمة تملكها أو لديك إذن بفحصها. تستند المراجعة إلى الموقع الرسمي والمستودع والأسئلة الشائعة والتوثيق المرجعي.",
    "metaDescription": "مراجعة garak: أداة مفتوحة المصدر لفحص أنظمة LLM الخاصة بك. لماذا تقول أسئلتها إنها ليست معياراً، مع المساحة المطلوبة والقيود.",
    "twitterDescription": "تفحص garak نموذجك الخاص. ما معنى الدرجات، وكم مساحة تحتاج، وما البلاغات المفتوحة.",
    "audience": "المطورون ومسؤولو الأمن الذين يريدون فحص نموذجهم أو تطبيقهم قبل الإطلاق.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة garak",
    "targetKeywords": [
      "مراجعة garak",
      "فحص ثغرات LLM",
      "تثبيت garak",
      "garak Ollama",
      "معنى درجات garak",
      "اختبار الفريق الأحمر محلياً",
      "مسابر garak"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak أداة فحص ثغرات من سطر الأوامر للنماذج اللغوية وتطبيقاتها التي أنت مسؤول عنها.** **تقول أسئلتها الشائعة إن الدرجات ليس لها مقياس موحد، فاقرأ التقرير بوصفه قائمة سلوكيات تستحق الفحص لا درجة أمان.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تفحص garak نموذجاً محلياً؟",
        "answer": "نعم. يذكر [README](https://github.com/NVIDIA/garak) نماذج Hugging Face وOllama وملفات GGUF عبر llama.cpp أهدافاً محلية، إضافة إلى الواجهات المستضافة.",
        "bullets": [
          "تعمل على Linux وmacOS وWindows.",
          "تقدّر الأسئلة الشائعة المكتبات المطلوبة بنحو 9 GB.",
          "قد يستغرق الفحص الكامل ساعات، وتوجد إعدادات سريعة."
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
        "label": "قبل تثبيت garak",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو garak؟",
        "anchor": "what-is-garak"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات أكدتها المصادر",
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
        "label": "الحدود وما لم نتحقق منه",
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
            "text": "garak أداة مفتوحة المصدر ترسل أوامر عدائية اختبارية إلى نموذجك وتبلغ عمّا أنتج سلوكاً غير مرغوب."
          },
          {
            "type": "plain-terms",
            "text": "مجموعة حيل معروفة تُطلق تلقائياً على روبوت المحادثة لديك لترى أين يضعف قبل غيرك."
          }
        ],
        "items": [
          "الدرجات: لا تُقارَن بين المسابر وليست معياراً بحسب الأسئلة الشائعة.",
          "الأهداف: نماذج محلية عبر Hugging Face أو Ollama أو llama.cpp، ونقاط API وREST.",
          "التقارير: ملفات JSONL تحوي كل الأوامر والردود.",
          "الإصدار: 0.18.0 بتاريخ 4 ديسمبر 2026، وآخر تعديل في الشيفرة 22 ديسمبر 2026.",
          "الترخيص: Apache 2.0، ويتطلب Python 3.11 أو أحدث."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه التي قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة garak ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت garak",
        "content": "**خطط للمساحة والوقت ومخرجات حساسة، واحصل على إذن لفحص الهدف.**",
        "items": [
          "ما لا يظهره البدء السريع: تقدّر [الأسئلة الشائعة](https://github.com/NVIDIA/garak/blob/main/FAQ.md) المكتبات بنحو 9 GB دون ملفات النماذج.",
          "حد معروف: توجد بلاغات مفتوحة عن نتائج إيجابية كاذبة، مثلاً في [مسابر الترجمة](https://github.com/NVIDIA/garak/issues/2451) و[كواشف الحَكَم](https://github.com/NVIDIA/garak/issues/2136).",
          "انتبه: افحص فقط ما تملكه أو أُذن لك بفحصه، وعامل التقارير كبيانات حساسة لأنها تحفظ ردود النموذج.",
          "البدائل: [Promptfoo](/ar/power-local-llm/promptfoo-review) لاختبارات بجانب الشيفرة، أو [ChainForge](/ar/power-local-llm/chainforge-review) للمقارنة البصرية.",
          "ما تضيفه هذه الصفحة: معنى الدرجات وكلفة الإعداد والبلاغات المفتوحة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة garak ولم يختبرها."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "ما هو garak؟",
        "content": [
          "**تتحقق garak من إمكان دفع النموذج أو التطبيق المحيط به إلى الفشل بطرق غير مرغوبة.** وهي مبنية من إضافات: المولّدات تتصل بالهدف، والمسابر ترسل الأوامر، والكواشف تحكم على الردود ثم يُكتب تقرير. يذكر README أكثر من 190 مسبراً موسومة بمراجع مثل OWASP LLM Top 10.",
          "وتفرّق الأسئلة الشائعة بين الأمن وسلامة المحتوى: الأداة لا تقيّم التحيز أو السمّية، وإن كانت بعض المسابر تدفع النموذج لإنتاج نص غير آمن لإظهار الضعف."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**garak أداة Python مجانية من سطر الأوامر تُثبَّت عبر pip، دون مثبّت رسومي.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`python -m pip install -U garak`"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[garak.ai](https://garak.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[NVIDIA/garak](https://github.com/NVIDIA/garak)، رخصة Apache 2.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)، 4 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "22 ديسمبر 2026 (إيداع في الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نجد صفحة خصوصية على garak.ai"
          }
        ],
        "note": "التوثيق المرجعي على [reference.garak.ai](https://reference.garak.ai/en/latest/)."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "items": [
          "**الأهداف.** Hugging Face وOllama وGGUF عبر llama.cpp وواجهات متوافقة مع OpenAI وغيرها ونقاط REST وWebSocket.",
          "**اختيار المسابر.** الكل أو وحدة أو مسبر واحد أو وسم مثل فئة OWASP.",
          "**التقارير.** تقرير JSONL وسجل للإصابات وسكربت ملخص HTML.",
          "**قابلة للتوسيع.** المسابر والكواشف والمولّدات إضافات يمكنك كتابتها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يعمل الفحص على جهازك، لكن الهدف يحدد وجهة الأوامر.** مع نموذج محلي تُعالَج على عتادك، ما لم يرسل كاشف أو مترجم تفعّله نصاً إلى الخارج، ومع واجهة مستضافة تذهب إلى المزوّد وقد تكلّف مالاً.",
          "تذكر الأسئلة الشائعة أن بعض الكواشف تستخدم واجهة خارجية، ويمكن لميزة [الترجمة](https://reference.garak.ai/en/latest/translation.html) الاختيارية استدعاء خدمات سحابية مثل DeepL أو Google عند تزويدها بالمفاتيح. وتُكتب السجلات والتقارير في مجلد محلي."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق تطلق ميزة تعتمد على LLM** وتريد اختبارات هجوم متكررة.",
          "**مطورو النماذج المحلية** الذين يقارنون السلوك قبل التغيير وبعده.",
          "**مختبرو الأمن** المعتادون على أدوات سطر الأوامر."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتحقق منه",
        "items": [
          "**ليست شهادة.** خلوّ الفحص من الملاحظات لا يثبت الأمان.",
          "**درجات قديمة.** تنصح الأسئلة الشائعة بعدم الاعتماد على درجات تجاوزت ستة أشهر.",
          "**المسابر الافتراضية.** غيّر الإصدار 0.18.0 المسابر المفعّلة، فقارن بالاختيار نفسه.",
          "**لا اختبارات.** لم يشغّل PromptQuorum أي فحص، فلا تقييم للسرعة أو الدقة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Promptfoo](/ar/power-local-llm/promptfoo-review)",
            "المنصات": "macOS / Windows / Linux",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "اختبارات وهجمات محفوظة مع الشيفرة؛ توليد الهجمات خارجي افتراضياً"
          },
          {
            "التطبيق": "[ChainForge](/ar/power-local-llm/chainforge-review)",
            "المنصات": "macOS / Windows / Linux",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "مقارنة وتقييم الأوامر والنماذج بصرياً"
          },
          {
            "التطبيق": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "المنصات": "Docker / Kubernetes",
            "الترخيص": "MIT + commercial ee/",
            "الفرق الرئيسي": "تتبّع وتقييم تطبيق قيد التشغيل لا مسابر هجوم"
          }
        ],
        "note": "تتقاطع هذه الأدوات جزئياً فقط، ولم يُختبر أي منها مقابل garak."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل garak مجانية؟",
            "a": "نعم، الشيفرة برخصة Apache 2.0. وقد يتقاضى الهدف المستضاف أو مترجم سحابي رسوماً منفصلة."
          },
          {
            "q": "من يصون garak؟",
            "a": "تقول الأسئلة الشائعة إن NVIDIA تسهم رسمياً وستستمر، ويصفها الموقع بأنها مشروع بحثي تدعمه NVIDIA."
          },
          {
            "q": "كيف أختصر فحصاً كاملاً؟",
            "a": "توصي [الأسئلة الشائعة](https://github.com/NVIDIA/garak/blob/main/FAQ.md) بالإعداد السريع ‎--config fast وبالمحاولات المتوازية للأهداف المستضافة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تصلح garak خطوة أولى لكشف نقاط ضعف معروفة في نموذج أو تطبيق يحق لك فحصه، خاصة مع أهداف محلية. لا تقتبس نسبها درجةً للأمان، وراجع الإصابات يدوياً وأعد الفحص بالاختيار نفسه بعد التغييرات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع garak](https://garak.ai)",
          "[المستودع وREADME](https://github.com/NVIDIA/garak)",
          "[الأسئلة الشائعة](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[التوثيق المرجعي](https://reference.garak.ai/en/latest/)",
          "[دعم الترجمة](https://reference.garak.ai/en/latest/translation.html)",
          "[الإصدار 0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[بلاغ مفتوح 2451 (من مستخدم)](https://github.com/NVIDIA/garak/issues/2451)",
          "[بلاغ مفتوح 2136 (من مستخدم)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Promptfoo مراجعة](/ar/power-local-llm/promptfoo-review) — اختبار الأوامر والفريق الأحمر من الطرفية",
          "[ChainForge مراجعة](/ar/power-local-llm/chainforge-review) — مقارنة بصرية للأوامر والنماذج",
          "[Langfuse مراجعة](/ar/power-local-llm/langfuse-review) — تتبّع LLM وتقييمه",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "title": "garak 扫描器评测：官方 FAQ 明确称它并非基准测试",
    "seoTitle": "garak 扫描器评测：官方 FAQ 明确称它并非基准测试",
    "intro": "[garak](https://garak.ai) 是由 NVIDIA 支持的 Apache 2.0 命令行扫描器，用于检查语言模型和 LLM 应用是否存在提示注入、越狱、数据泄露等弱点。请只用于自己拥有或已获授权测试的系统。本评测依据官网、代码仓库、FAQ 和参考文档。",
    "metaDescription": "garak 评测：用于检查自有 LLM 系统的开源漏洞扫描器。官方 FAQ 为何称它并非基准测试，以及安装所需磁盘空间、报告内容、数据去向和使用限制说明。",
    "twitterDescription": "garak 检查你自己的 LLM。分数怎么看、需要多少磁盘、有哪些未解决的反馈。",
    "audience": "希望在上线前检查自有模型或 LLM 应用的开发者与安全人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak 评测",
    "targetKeywords": [
      "garak 评测",
      "garak LLM 漏洞扫描",
      "garak 安装",
      "garak Ollama",
      "garak 分数含义",
      "本地大模型红队测试",
      "garak 探针"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak 是一款命令行漏洞扫描器，用于检查由你负责的语言模型和 LLM 应用。** **其 FAQ 指出分数没有归一化尺度，应把报告当作需要复核的行为清单，而不是安全评级。**",
    "quickAnswerTop": {
      "zh": {
        "question": "garak 能测试本地模型吗？",
        "answer": "可以。[README](https://github.com/NVIDIA/garak)把 Hugging Face 模型、Ollama 以及经 llama.cpp 加载的 GGUF 文件列为本地目标，另支持托管 API。",
        "bullets": [
          "支持 Linux、macOS 和 Windows。",
          "FAQ 估计依赖约占 9 GB。",
          "运行全部探针可能耗时数小时，另有快速配置。"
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
        "label": "安装 garak 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "garak 是什么？",
        "anchor": "what-is-garak"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中确认的功能",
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
            "text": "garak 是开源扫描器，向你自己的模型发送对抗性测试提示，并报告哪些引发了不希望出现的行为。"
          },
          {
            "type": "plain-terms",
            "text": "它把一批已知手法自动用到你的聊天机器人上，让你在别人之前发现薄弱处。"
          }
        ],
        "items": [
          "分数：据 FAQ，不同探针之间不可比较，也不是基准。",
          "目标：经 Hugging Face、Ollama 或 llama.cpp 的本地模型，以及 API 和 REST 接口。",
          "报告：JSONL 文件，包含全部提示和模型回复。",
          "版本：2026年12月4日 发布的 0.18.0；最近代码更新 2026年12月22日。",
          "许可证：Apache 2.0；需要 Python 3.11 或更高版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据文末列出的资料，查阅日期为2026年12月25日。PromptQuorum 没有安装或测试过 garak。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 garak 之前",
        "content": "**预留磁盘与时间，做好处理敏感输出的准备，并取得对目标的测试许可。**",
        "items": [
          "快速上手没有告诉你的：[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) 称依赖约占 9 GB，尚不含模型文件。",
          "已知限制：有尚未解决的误报反馈，例如[翻译类探针](https://github.com/NVIDIA/garak/issues/2451)和[评判式检测器](https://github.com/NVIDIA/garak/issues/2136)。",
          "请注意：只扫描自己拥有或获授权的系统；报告保存模型回复，应按敏感资料处理。",
          "替代方案：想把测试放在代码旁可用 [Promptfoo](/zh/power-local-llm/promptfoo-review)，想可视化比较提示可用 [ChainForge](/zh/power-local-llm/chainforge-review)。",
          "本页补充的内容：把分数含义、安装成本和未解决反馈汇总到一处。"
        ],
        "note": "查阅于2026年12月25日。PromptQuorum 没有安装或测试过 garak。"
      },
      "overview": {
        "id": "what-is-garak",
        "title": "garak 是什么？",
        "content": [
          "**garak 检查模型或其外层应用能否以你不希望的方式失效。** 它由插件组成：生成器连接目标，探针发送提示，检测器判断回复，最后生成报告。README 称探针超过 190 个，并带有 OWASP LLM Top 10 等标签。",
          "FAQ 区分了安全防护与内容安全：它不用于评估社会偏见或毒性倾向，不过部分探针会诱导模型生成不安全内容以证明弱点。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**garak 是免费的 Python 命令行工具，用 pip 安装，没有图形安装程序。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "`python -m pip install -U garak`"
          },
          {
            "项目": "官网",
            "说明": "[garak.ai](https://garak.ai)"
          },
          {
            "项目": "源代码",
            "说明": "[NVIDIA/garak](https://github.com/NVIDIA/garak)，Apache 2.0"
          },
          {
            "项目": "版本",
            "说明": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)，2026年12月4日"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月22日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "在 garak.ai 未找到隐私页面"
          }
        ],
        "note": "参考文档见 [reference.garak.ai](https://reference.garak.ai/en/latest/)。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中确认的功能",
        "items": [
          "**目标。** Hugging Face、Ollama、llama.cpp 的 GGUF、OpenAI 兼容及其他 API、REST 和 WebSocket 接口。",
          "**探针选择。** 可运行全部、某个模块、单个探针或按 OWASP 类别等标签选择。",
          "**报告。** JSONL 运行报告、命中日志和 HTML 摘要脚本。",
          "**可扩展。** 探针、检测器和生成器均可自行编写。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**扫描在你的机器上运行，但测试提示发往哪里取决于目标。** 本地模型时在你的硬件上作答，除非你启用的检测器或翻译服务把文本发往外部；托管 API 时会发给服务商，并可能产生费用。",
          "FAQ 称部分检测器可调用 API；可选的[翻译支持](https://reference.garak.ai/en/latest/translation.html)在提供密钥后可使用 DeepL、Google 等云服务。日志和报告写入本地数据目录。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**即将发布 LLM 功能的团队**，需要可重复的攻击测试。",
          "**运行本地模型的开发者**，想比较改动前后的行为。",
          "**熟悉命令行扫描器**的安全测试人员。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**不是合格证明。** 扫描无命中并不代表系统安全。",
          "**旧分数。** FAQ 建议不要依赖超过六个月的分数。",
          "**默认探针。** 0.18.0 调整了默认启用的探针，比较时应使用相同选择。",
          "**未做测试。** PromptQuorum 未运行扫描，速度和准确性未评估。"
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
            "应用": "[Promptfoo](/zh/power-local-llm/promptfoo-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "MIT",
            "主要区别": "与代码一起管理的测试与红队；攻击生成默认在远端"
          },
          {
            "应用": "[ChainForge](/zh/power-local-llm/chainforge-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "MIT",
            "主要区别": "可视化比较并评分提示与模型"
          },
          {
            "应用": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "平台": "Docker / Kubernetes",
            "许可证": "MIT + commercial ee/",
            "主要区别": "用于追踪和评估运行中应用，而非攻击探针"
          }
        ],
        "note": "这些工具只有部分重叠，本文未将它们与 garak 做实测对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "garak 免费吗？",
            "a": "免费，代码采用 Apache 2.0。托管目标或云翻译服务可能另行收费。"
          },
          {
            "q": "谁在维护 garak？",
            "a": "FAQ 称 NVIDIA 正式参与并将长期贡献；官网称其为研究主导、由 NVIDIA 支持的项目。"
          },
          {
            "q": "如何缩短完整扫描？",
            "a": "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) 建议使用 --config fast 快速配置，对托管目标可并行尝试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "在你获准测试的模型或应用上，garak 适合作为发现已知弱点的第一轮检查，对本地目标尤其方便。不要把百分比当作安全评级引用，应人工复核命中项，改动后用相同探针选择重跑。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[garak 官网](https://garak.ai)",
          "[代码仓库与 README](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[参考文档](https://reference.garak.ai/en/latest/)",
          "[翻译支持](https://reference.garak.ai/en/latest/translation.html)",
          "[0.18.0 版本发布](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[未解决反馈 2451（用户报告）](https://github.com/NVIDIA/garak/issues/2451)",
          "[未解决反馈 2136（用户报告）](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Promptfoo 评测](/zh/power-local-llm/promptfoo-review) — 命令行提示测试与红队",
          "[ChainForge 评测](/zh/power-local-llm/chainforge-review) — 可视化比较提示与模型",
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — LLM 追踪与评估",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录"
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
    "title": "garak 리뷰: 공식 FAQ는 벤치마크가 아니라고 밝힙니다",
    "seoTitle": "garak 리뷰: 공식 FAQ는 벤치마크가 아니라고 밝힙니다",
    "intro": "[garak](https://garak.ai)은 NVIDIA가 지원하는 Apache 2.0 라이선스의 명령줄 스캐너입니다. 프롬프트 인젝션, 탈옥, 데이터 유출 같은 언어 모델과 LLM 애플리케이션의 약점을 점검합니다. 직접 소유하거나 점검 허가를 받은 시스템에만 사용하십시오. 공식 사이트, 저장소, FAQ, 참조 문서를 바탕으로 정리했습니다.",
    "metaDescription": "garak 리뷰: 내 LLM 시스템을 점검하는 오픈소스 취약점 스캐너입니다. FAQ가 벤치마크가 아니라고 하는 이유와 필요한 디스크 용량, 한계를 정리합니다.",
    "twitterDescription": "garak은 내 LLM의 약점을 점검합니다. 점수의 의미, 필요한 용량, 열린 제보를 정리했습니다.",
    "audience": "출시 전에 자체 모델이나 LLM 애플리케이션을 점검하려는 개발자와 보안 담당자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "garak 리뷰",
    "targetKeywords": [
      "garak 리뷰",
      "garak LLM 취약점 스캐너",
      "garak 설치",
      "garak Ollama",
      "garak 점수 의미",
      "로컬 LLM 레드팀",
      "garak 프로브"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**garak은 책임지고 있는 언어 모델과 LLM 애플리케이션을 점검하는 명령줄 취약점 스캐너입니다.** **공식 FAQ는 점수에 정규화된 척도가 없다고 밝힙니다. 보고서는 보안 등급이 아니라 확인해야 할 동작 목록으로 읽어야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "garak은 로컬 모델을 점검할 수 있습니까?",
        "answer": "가능합니다. [README](https://github.com/NVIDIA/garak)는 호스팅 API와 함께 Hugging Face 모델, Ollama, llama.cpp를 통한 GGUF를 로컬 대상으로 꼽습니다.",
        "bullets": [
          "Linux, macOS, Windows에서 실행됩니다.",
          "FAQ에 따르면 의존성이 약 9GB입니다.",
          "모든 프로브 실행은 몇 시간이 걸릴 수 있으며 빠른 설정이 있습니다."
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
        "label": "garak 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "garak, 어떤 도구입니까?",
        "anchor": "what-is-garak"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 내용",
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
            "text": "garak은 자신의 모델에 공격적인 시험 프롬프트를 보내 원치 않는 동작이 나온 경우를 보고하는 오픈소스 스캐너입니다."
          },
          {
            "type": "plain-terms",
            "text": "알려진 수법 모음을 챗봇에 자동으로 시도해 남보다 먼저 무너지는 지점을 찾습니다."
          }
        ],
        "items": [
          "점수: FAQ에 따르면 프로브끼리 비교할 수 없고 벤치마크가 아닙니다.",
          "대상: Hugging Face, Ollama, llama.cpp의 로컬 모델과 API, REST 접속점.",
          "보고서: 모든 프롬프트와 응답이 담긴 JSONL 파일.",
          "버전: 2026년 12월 4일의 0.18.0, 최근 코드 변경 2026년 12월 22일.",
          "라이선스: Apache 2.0, Python 3.11 이상."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 아래 출처를 바탕으로 합니다. PromptQuorum은 garak 도구를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "garak 설치 전에 확인할 것",
        "content": "**디스크 용량, 실행 시간, 민감한 출력을 예상하고 대상에 대한 점검 허가를 받으십시오.**",
        "items": [
          "빠른 시작에서 보이지 않는 점: [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)는 모델 파일을 제외한 의존성을 약 9GB로 봅니다.",
          "알려진 한계: [번역 프로브](https://github.com/NVIDIA/garak/issues/2451)와 [판정 모델 탐지기](https://github.com/NVIDIA/garak/issues/2136) 등에서 오탐 제보가 열려 있습니다.",
          "주의할 점: 소유했거나 허가받은 시스템만 점검하고, 보고서에는 모델 응답이 남으므로 민감 정보로 다루십시오.",
          "대안: 코드 옆에서 시험하려면 [Promptfoo](/ko/power-local-llm/promptfoo-review), 화면으로 프롬프트를 비교하려면 [ChainForge](/ko/power-local-llm/chainforge-review)가 있습니다.",
          "이 페이지가 더하는 것: 점수의 의미, 설치 부담, 열린 제보를 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 garak 도구를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-garak",
        "title": "garak, 어떤 도구입니까?",
        "content": [
          "**garak은 모델이나 이를 감싼 애플리케이션이 원치 않는 방식으로 실패하는지 확인합니다.** 플러그인 구조로, 생성기가 대상에 접속하고 프로브가 프롬프트를 보내며 탐지기가 응답을 판정한 뒤 보고서를 씁니다. README에 따르면 프로브가 190개를 넘고 OWASP LLM Top 10 같은 태그가 붙어 있습니다.",
          "FAQ는 보안과 안전성을 구분합니다. 사회적 편향이나 유해 성향을 평가하는 도구는 아니지만, 약점을 보이기 위해 유해한 문장을 생성하게 하는 프로브도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**garak은 pip로 설치하는 무료 Python 명령줄 도구이며 그래픽 설치 프로그램은 없습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`python -m pip install -U garak`"
          },
          {
            "항목": "공식 웹사이트",
            "내용": "[garak.ai](https://garak.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[NVIDIA/garak](https://github.com/NVIDIA/garak), Apache 2.0"
          },
          {
            "항목": "버전",
            "내용": "[0.18.0](https://github.com/NVIDIA/garak/releases/tag/v0.18.0), 2026년 12월 4일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 22일 (코드 커밋)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "garak.ai에서 개인정보 페이지를 찾지 못했습니다"
          }
        ],
        "note": "참조 문서는 [reference.garak.ai](https://reference.garak.ai/en/latest/)에 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "items": [
          "**대상.** Hugging Face, Ollama, llama.cpp의 GGUF, OpenAI 호환 및 기타 API, REST와 WebSocket.",
          "**프로브 선택.** 전체, 모듈, 개별 프로브 또는 OWASP 분류 같은 태그로 지정합니다.",
          "**보고서.** JSONL 실행 기록, 적중 로그, HTML 요약 스크립트.",
          "**확장.** 프로브, 탐지기, 생성기를 직접 만들 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**점검은 내 컴퓨터에서 실행되지만 시험 프롬프트의 목적지는 대상에 달려 있습니다.** 로컬 모델이면 내 장비에서 응답합니다. 다만 사용자가 켠 탐지기나 번역 서비스가 텍스트를 외부로 보낼 수 있으며, 호스팅 API면 업체로 전송되며 비용이 들 수 있습니다.",
          "FAQ에 따르면 일부 탐지기는 API를 쓰며, 선택 기능인 [번역](https://reference.garak.ai/en/latest/translation.html)은 키를 넣으면 DeepL이나 Google 같은 클라우드를 사용할 수 있습니다. 로그와 보고서는 로컬 데이터 폴더에 저장됩니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**LLM 기능을 출시하는 팀**으로 반복 가능한 공격 시험이 필요한 경우.",
          "**로컬 모델 개발자**로 변경 전후 동작을 비교하려는 경우.",
          "**명령줄 스캐너에 익숙한** 보안 점검 담당자."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 내용",
        "items": [
          "**인증서가 아닙니다.** 적중이 없어도 안전하다는 뜻은 아닙니다.",
          "**오래된 점수.** FAQ는 6개월 넘은 점수에 의존하지 말라고 권합니다.",
          "**기본 프로브.** 0.18.0에서 기본 활성 프로브가 바뀌었으므로 같은 선택으로 비교하십시오.",
          "**시험하지 않음.** PromptQuorum은 스캔을 실행하지 않아 속도와 정확도는 평가하지 않았습니다."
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
            "앱": "[Promptfoo](/ko/power-local-llm/promptfoo-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "MIT",
            "주요 차이": "코드와 함께 관리하는 시험과 레드팀, 공격 생성은 기본적으로 외부에서 수행"
          },
          {
            "앱": "[ChainForge](/ko/power-local-llm/chainforge-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "MIT",
            "주요 차이": "프롬프트와 모델을 화면에서 비교하고 채점"
          },
          {
            "앱": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "플랫폼": "Docker / Kubernetes",
            "라이선스": "MIT + commercial ee/",
            "주요 차이": "공격 프로브가 아닌 운영 중 애플리케이션의 추적과 평가"
          }
        ],
        "note": "겹치는 부분은 일부이며, garak과 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "garak은 무료입니까?",
            "a": "그렇습니다. 코드는 Apache 2.0입니다. 호스팅 대상이나 클라우드 번역은 따로 요금이 붙을 수 있습니다."
          },
          {
            "q": "누가 관리합니까?",
            "a": "FAQ는 NVIDIA가 공식적으로 기여하며 계속할 것이라고 밝힙니다. 사이트는 연구 중심이며 NVIDIA가 지원하는 프로젝트라고 설명합니다."
          },
          {
            "q": "전체 스캔을 줄이려면 어떻게 합니까?",
            "a": "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)는 --config fast 빠른 설정을, 호스팅 대상에는 병렬 시도를 권합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "garak은 점검이 허용된 모델이나 애플리케이션의 알려진 약점을 찾는 첫 점검에 알맞으며 특히 로컬 대상에 편리합니다. 비율을 보안 등급처럼 인용하지 말고, 적중 항목은 직접 확인하며 변경 후에는 같은 선택으로 다시 실행하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[garak 웹사이트](https://garak.ai)",
          "[저장소와 README](https://github.com/NVIDIA/garak)",
          "[FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)",
          "[참조 문서](https://reference.garak.ai/en/latest/)",
          "[번역 지원](https://reference.garak.ai/en/latest/translation.html)",
          "[0.18.0 릴리스](https://github.com/NVIDIA/garak/releases/tag/v0.18.0)",
          "[열린 제보 2451(사용자 제보)](https://github.com/NVIDIA/garak/issues/2451)",
          "[열린 제보 2136(사용자 제보)](https://github.com/NVIDIA/garak/issues/2136)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Promptfoo 리뷰](/ko/power-local-llm/promptfoo-review) — 명령줄 프롬프트 시험과 레드팀",
          "[ChainForge 리뷰](/ko/power-local-llm/chainforge-review) — 화면 기반 프롬프트와 모델 비교",
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — LLM 추적과 평가",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
