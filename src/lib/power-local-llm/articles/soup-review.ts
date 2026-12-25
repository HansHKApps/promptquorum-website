// Soup Review: soup serve Chat Routes Take No Token
// Slug: soup-review
// Sources (read 2026-12-25, no hands-on testing): trysoup.dev (home, privacy, terms, about), github.com/MakazhanAlpamys/Soup (README,
// docs/serving-and-export.md, docs/performance-and-quantization.md, docs/backends-and-ops.md, releases v0.78.0 and v0.78.1). No prices.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://trysoup.dev",
    "nugget": {
      "angle": "chat routes of soup serve take no token",
      "fact": "The serving docs say /v1/chat/completions, /v1/messages, /v1/models, /health and /metrics take no token on any bind, even when a token is required to start a non-loopback server.",
      "sourceUrl": "https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md",
      "readDate": "2026-12-25"
    },
    "title": "Soup Review: soup serve Chat Routes Take No Token",
    "seoTitle": "Soup Review: soup serve Chat Routes Take No Token",
    "intro": "[Soup](https://trysoup.dev) is an Apache-2.0 command-line tool that fine-tunes language models from a YAML file on your own GPU or Mac. This review rests on the website, the repository, its documentation and the 0.78 release notes, read on 25 December 2026. PromptQuorum has not installed or tested Soup.",
    "metaDescription": "Soup fine-tunes language models on your own GPU or Mac. Its soup serve chat routes accept requests without a token. Requirements and alternatives.",
    "twitterDescription": "Soup review: local fine-tuning from one YAML file. The chat routes of its built-in server take no token, so protect the port.",
    "audience": "Developers who want to fine-tune open language models on a single GPU or an Apple Silicon Mac.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup review",
    "targetKeywords": [
      "soup review",
      "soup cli fine tuning",
      "soup llm training",
      "layer streaming 4gb gpu"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soup trains and fine-tunes open language models on hardware you own, driven by one config file.** **If you use its server, keep it on your own machine: its chat routes answer without any token.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Soup train on my own computer?",
        "answer": "Yes. The command line runs locally and downloads base models or packages that you ask for, for example from Hugging Face or PyPI.",
        "bullets": [
          "Python 3.11, 3.12 or 3.13.",
          "The README lists 8 GB of VRAM or more for 7B models with QLoRA.",
          "CPU training is labelled experimental and very slow."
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
        "label": "What Is Soup?",
        "anchor": "what-is-soup"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Care Points",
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
            "text": "Soup is a command-line fine-tuning toolkit that reads a soup.yaml file and writes a LoRA adapter."
          },
          {
            "type": "plain-terms",
            "text": "You describe the training run in a short settings file, add example data, and your own graphics card adapts the model."
          }
        ],
        "items": [
          "Maintenance: version 0.78.1 was released on 25 November 2026, and the latest commit read is dated 5 December 2026.",
          "Methods: supervised fine-tuning, DPO, GRPO, KTO and other preference methods, with LoRA or QLoRA.",
          "Extras: a local web dashboard, GGUF export and an OpenAI-compatible server.",
          "Company: MePlay, Inc., incorporated in Delaware, according to its website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s website, repository and documentation, read on 25 December 2026. PromptQuorum ran no training job, so speed and model quality are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Do not expose the server.** A non-loopback address requires a tool token, but the chat, models and metrics routes still take none, and the traffic is plain HTTP.",
          "**Read the upgrade notes.** Version 0.78.0 refuses some settings older releases accepted and changes some computed results.",
          "**Treat layer streaming as beta.** It is opt-in and runs as a single process.",
          "**Budget disk and memory.** Base models are downloaded and kept on your machine."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "What Is Soup?",
        "content": [
          "**Soup covers the fine-tuning cycle from data checks to training, export and serving.** `soup init` writes a config, `soup train` runs it and `soup chat` talks to the result.",
          "Its headline feature, layer streaming, feeds a frozen model to the GPU one layer at a time. The maker reports training Llama-3.1-8B on a 4 GB laptop card this way; that figure is their measurement, not ours."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "pipx (with training)",
            "How to get it": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "Option": "pip",
            "How to get it": "`pip install soup-cli` (light command line without PyTorch)"
          },
          {
            "Option": "Docker",
            "How to get it": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "Option": "Website",
            "How to get it": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup), Apache-2.0"
          }
        ],
        "note": "The command-line tool is free. The same company describes a separate paid desktop app, Soup Zero, as in final testing and not on sale yet. Base models have their own licences."
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "items": [
          "**Web dashboard.** `soup ui` opens a local page protected by a generated token.",
          "**Export.** LoRA adapters can be merged and exported to GGUF for Ollama or llama.cpp.",
          "**Apple Silicon.** MLX paths for chat, merging and some training.",
          "**Checks before training.** VRAM estimates and data inspection commands."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Care Points",
        "content": [
          "**Training data and adapters stay on your machine unless you push or upload them.** Downloads from Hugging Face or PyPI reach those services.",
          "Telemetry is opt-in through `SOUP_TELEMETRY=1`; the documentation says the released version sends nothing even then. The privacy page separately lists analytics and an ad tag on the website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These points come from the project’s own documents. PromptQuorum did not inspect network traffic or audit the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers with a CUDA GPU** who prefer a config file to training scripts.",
          "**Owners of small graphics cards** willing to try a beta feature and check results.",
          "**Not for hands-off servers:** add a proxy with authentication first."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Unsloth](/power-local-llm/unsloth-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0 / AGPL-3.0",
            "Key difference": "Fine-tuning tool with a desktop-style Studio interface"
          },
          {
            "App": "[LLaMA Factory](/power-local-llm/llama-factory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Fine-tuning through a web interface or command line"
          },
          {
            "App": "[Axolotl](/power-local-llm/axolotl-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "YAML-driven fine-tuning on your own GPUs; telemetry is on by default"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can it use my Llama-Factory or Axolotl config?",
            "a": "The website says `soup migrate` converts such configs; review the output before training."
          },
          {
            "q": "Does Soup work on a Mac?",
            "a": "The README names Apple Silicon (MPS) as supported, and newer releases added MLX features."
          },
          {
            "q": "Is the web dashboard open to others on my network?",
            "a": "By default it serves on your own machine and asks for a token it prints at startup."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Soup is a fit for people who want many fine-tuning methods behind one config file and accept a fast-changing tool. Pin a version, check the release notes and never put its server on an open network without a proxy."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Soup website](https://trysoup.dev)",
          "[Repository and README](https://github.com/MakazhanAlpamys/Soup)",
          "[Release notes 0.78.1](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[Serving and export documentation](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[Performance documentation (layer streaming)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[Privacy page](https://trysoup.dev/privacy)",
          "[About page](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Unsloth Review](/power-local-llm/unsloth-review): Fine-tuning tool with a desktop-style Studio interface",
          "[LLaMA Factory Review](/power-local-llm/llama-factory-review): Fine-tuning through a web interface or command line",
          "[Axolotl Review](/power-local-llm/axolotl-review): YAML-driven fine-tuning on your own GPUs; telemetry is on by default",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Soup Review: soup serve Chat Routes Take No Token",
      "description": "Soup fine-tunes language models on your own GPU or Mac. Its soup serve chat routes accept requests without a token. Requirements and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/soup-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Soup"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/soup-review"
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
          "name": "Soup Review",
          "item": "https://www.promptquorum.com/power-local-llm/soup-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Soup Rezension: Chat-Routen ohne jede Token-Prüfung",
    "seoTitle": "Soup Rezension: Chat-Routen ohne jede Token-Prüfung",
    "intro": "[Soup](https://trysoup.dev) ist ein Kommandozeilenwerkzeug unter Apache-2.0, das Sprachmodelle aus einer YAML-Datei auf Ihrer eigenen GPU oder Ihrem Mac feinabstimmt. Grundlage sind Website, Repository, Dokumentation und die Release-Notes zu 0.78, gelesen am 25. Dezember 2026. PromptQuorum hat Soup weder installiert noch getestet.",
    "metaDescription": "Soup stimmt Sprachmodelle auf eigener GPU oder dem Mac fein. Die Chat-Routen von soup serve prüfen kein Token. Anforderungen und Alternativen.",
    "twitterDescription": "Soup: lokales Fine-Tuning aus einer YAML-Datei. Die Chat-Routen des Servers verlangen kein Token, schützen Sie also den Port.",
    "audience": "Entwickler, die offene Sprachmodelle auf einer einzelnen GPU oder einem Mac mit Apple Silicon feinabstimmen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup rezension",
    "targetKeywords": [
      "soup rezension",
      "soup cli fine-tuning",
      "soup llm training",
      "layer streaming 4gb gpu"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soup trainiert offene Sprachmodelle auf Ihrer eigenen Hardware, gesteuert über eine einzige Konfigurationsdatei.** **Wenn Sie den Server nutzen, lassen Sie ihn auf dem eigenen Rechner: Seine Chat-Routen antworten ohne Token.**",
    "quickAnswerTop": {
      "de": {
        "question": "Trainiert Soup auf meinem eigenen Computer?",
        "answer": "Ja. Das Kommandozeilenwerkzeug läuft lokal und lädt nur die Basismodelle oder Pakete herunter, die Sie anfordern, etwa von Hugging Face oder PyPI.",
        "bullets": [
          "Python 3.11, 3.12 oder 3.13.",
          "Laut README ab 8 GB VRAM für 7B-Modelle mit QLoRA.",
          "Training auf der CPU gilt als experimentell und sehr langsam."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Soup?",
        "anchor": "what-is-soup"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Vorsichtspunkte",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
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
            "text": "Soup ist ein Werkzeug zum Fine-Tuning per Kommandozeile, das eine soup.yaml liest und einen LoRA-Adapter schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben den Trainingslauf in einer kurzen Einstellungsdatei, geben Beispieldaten dazu, und Ihre Grafikkarte passt das Modell an."
          }
        ],
        "items": [
          "Pflege: Version 0.78.1 erschien am 25. November 2026, der neueste gelesene Commit stammt vom 5. Dezember 2026.",
          "Verfahren: überwachtes Fine-Tuning, DPO, GRPO, KTO und weitere Präferenzmethoden, mit LoRA oder QLoRA.",
          "Zusätze: lokales Web-Dashboard, GGUF-Export und ein OpenAI-kompatibler Server.",
          "Firma: laut Website die MePlay, Inc., eingetragen in Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Repository und Dokumentation, gelesen am 25. Dezember 2026. PromptQuorum hat kein Training gestartet, Tempo und Modellqualität sind daher nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Server nicht offen freigeben.** Eine Adresse außerhalb von localhost verlangt ein Tool-Token, doch Chat-, Modell- und Metrik-Routen prüfen weiterhin keines, und die Übertragung ist reines HTTP.",
          "**Upgrade-Hinweise lesen.** Version 0.78.0 lehnt Einstellungen ab, die ältere Stände akzeptierten, und ändert manche Ergebnisse.",
          "**Layer Streaming als Beta behandeln.** Es muss aktiviert werden und läuft als einzelner Prozess.",
          "**Speicherplatz einplanen.** Basismodelle werden heruntergeladen und auf Ihrem Rechner gehalten."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "Was ist Soup?",
        "content": [
          "**Soup deckt den Ablauf von der Datenprüfung über Training und Export bis zum Bereitstellen ab.** `soup init` erzeugt eine Konfiguration, `soup train` führt sie aus und `soup chat` spricht mit dem Ergebnis.",
          "Die Kernfunktion Layer Streaming reicht ein eingefrorenes Modell Schicht für Schicht an die GPU. Laut Entwickler lässt sich so Llama-3.1-8B auf einer Laptop-Karte mit 4 GB trainieren; das ist seine Messung, nicht unsere."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "pipx (mit Training)",
            "Bezugsweg": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "Option": "pip",
            "Bezugsweg": "`pip install soup-cli` (schlanke Kommandozeile ohne PyTorch)"
          },
          {
            "Option": "Docker",
            "Bezugsweg": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "Option": "Website",
            "Bezugsweg": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsweg": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup), Apache-2.0"
          }
        ],
        "note": "Das Kommandozeilenwerkzeug ist kostenlos. Dieselbe Firma beschreibt eine getrennte, kostenpflichtige Desktop-App namens Soup Zero, die noch in der Testphase ist und nicht verkauft wird. Basismodelle haben eigene Lizenzen."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "items": [
          "**Web-Dashboard.** `soup ui` öffnet eine lokale Seite, die durch ein erzeugtes Token geschützt ist.",
          "**Export.** LoRA-Adapter lassen sich zusammenführen und als GGUF für Ollama oder llama.cpp exportieren.",
          "**Apple Silicon.** MLX-Pfade für Chat, Zusammenführen und einen Teil des Trainings.",
          "**Prüfungen vorab.** VRAM-Schätzungen und Befehle zur Datenkontrolle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Vorsichtspunkte",
        "content": [
          "**Trainingsdaten und Adapter bleiben auf Ihrem Rechner, solange Sie nichts hochladen.** Downloads von Hugging Face oder PyPI erreichen diese Dienste.",
          "Telemetrie ist freiwillig über `SOUP_TELEMETRY=1`; laut Dokumentation sendet die veröffentlichte Version selbst dann nichts. Die Datenschutzseite nennt zusätzlich Statistik und ein Werbe-Tag auf der Website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Angaben stammen aus den Unterlagen des Projekts. PromptQuorum hat weder Netzwerkverkehr untersucht noch den Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Entwickler mit CUDA-GPU**, die eine Konfigurationsdatei Trainingsskripten vorziehen.",
          "**Besitzer kleiner Grafikkarten**, die eine Beta-Funktion ausprobieren und Ergebnisse prüfen.",
          "**Nicht für unbeaufsichtigte Server:** vorher einen Proxy mit Anmeldung davorsetzen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Unsloth](/de/power-local-llm/unsloth-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0 / AGPL-3.0",
            "Wichtigster Unterschied": "Fine-Tuning-Werkzeug mit Desktop-ähnlicher Studio-Oberfläche"
          },
          {
            "App": "[LLaMA Factory](/de/power-local-llm/llama-factory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Fine-Tuning über Weboberfläche oder Kommandozeile"
          },
          {
            "App": "[Axolotl](/de/power-local-llm/axolotl-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "YAML-gesteuertes Fine-Tuning auf eigenen GPUs; Telemetrie ist standardmäßig an"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich meine Llama-Factory- oder Axolotl-Konfiguration nutzen?",
            "a": "Laut Website wandelt `soup migrate` solche Konfigurationen um; prüfen Sie das Ergebnis vor dem Training."
          },
          {
            "q": "Läuft Soup auf dem Mac?",
            "a": "Die README nennt Apple Silicon (MPS) als unterstützt, neuere Versionen ergänzten MLX-Funktionen."
          },
          {
            "q": "Ist das Dashboard für andere im Netz offen?",
            "a": "Standardmäßig läuft es auf dem eigenen Rechner und verlangt ein beim Start ausgegebenes Token."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Soup passt zu allen, die viele Verfahren hinter einer Konfigurationsdatei wollen und mit schnellen Änderungen leben können. Version festhalten, Release-Notes lesen und den Server nie ohne Proxy in ein offenes Netz stellen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Soup-Website](https://trysoup.dev)",
          "[Repository und README](https://github.com/MakazhanAlpamys/Soup)",
          "[Release-Notes 0.78.1](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[Dokumentation zu Serving und Export](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[Leistungsdokumentation (Layer Streaming)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[Datenschutzseite](https://trysoup.dev/privacy)",
          "[Über-uns-Seite](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Unsloth Rezension](/de/power-local-llm/unsloth-review): Fine-Tuning-Werkzeug mit Desktop-ähnlicher Studio-Oberfläche",
          "[LLaMA Factory Rezension](/de/power-local-llm/llama-factory-review): Fine-Tuning über Weboberfläche oder Kommandozeile",
          "[Axolotl Rezension](/de/power-local-llm/axolotl-review): YAML-gesteuertes Fine-Tuning auf eigenen GPUs; Telemetrie ist standardmäßig an",
          "[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Avis sur Soup : les routes de chat sans jeton requis",
    "seoTitle": "Avis sur Soup : les routes de chat sans jeton requis",
    "intro": "[Soup](https://trysoup.dev) est un outil en ligne de commande sous licence Apache-2.0 qui affine des modèles de langage à partir d’un fichier YAML, sur votre GPU ou votre Mac. Cette analyse s’appuie sur le site, le dépôt, la documentation et les notes de la version 0.78, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Soup.",
    "metaDescription": "Soup affine des modèles de langage sur votre GPU ou votre Mac. Les routes de chat de soup serve ne demandent aucun jeton. Prérequis et alternatives.",
    "twitterDescription": "Soup : affinage local depuis un fichier YAML. Les routes de chat du serveur ne demandent aucun jeton, protégez donc le port.",
    "audience": "Les développeurs qui veulent affiner des modèles ouverts sur un seul GPU ou un Mac Apple Silicon.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup avis",
    "targetKeywords": [
      "soup avis",
      "soup cli fine-tuning",
      "entraînement llm soup",
      "layer streaming gpu 4 go"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soup entraîne et affine des modèles de langage ouverts sur votre propre matériel, à partir d’un seul fichier de configuration.** **Si vous utilisez son serveur, gardez-le sur votre machine : ses routes de chat répondent sans jeton.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Soup s’entraîne-t-il sur mon propre ordinateur ?",
        "answer": "Oui. L’outil s’exécute en local et télécharge les modèles de base ou les paquets que vous demandez, par exemple depuis Hugging Face ou PyPI.",
        "bullets": [
          "Python 3.11, 3.12 ou 3.13.",
          "Le README indique 8 Go de VRAM ou plus pour un modèle 7B avec QLoRA.",
          "L’entraînement sur CPU est dit expérimental et très lent."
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
        "label": "Qu’est-ce que Soup ?",
        "anchor": "what-is-soup"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce que confirment les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et précautions",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
            "text": "Soup est une boîte à outils d’affinage en ligne de commande qui lit un fichier soup.yaml et produit un adaptateur LoRA."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez l’entraînement dans un court fichier de réglages, ajoutez des exemples, et votre carte graphique adapte le modèle."
          }
        ],
        "items": [
          "Maintenance : la version 0.78.1 est sortie le 25 novembre 2026 et le dernier commit lu date du 5 décembre 2026.",
          "Méthodes : affinage supervisé, DPO, GRPO, KTO et autres méthodes par préférence, avec LoRA ou QLoRA.",
          "En plus : tableau de bord web local, export GGUF et serveur compatible OpenAI.",
          "Société : MePlay, Inc., immatriculée au Delaware, d’après son site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Analyse fondée sur le site, le dépôt et la documentation, lus le 25 décembre 2026. PromptQuorum n’a lancé aucun entraînement : vitesse et qualité ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**N’exposez pas le serveur.** Une adresse autre que locale exige un jeton d’outils, mais les routes de chat, de modèles et de métriques n’en demandent toujours pas, et le trafic est en HTTP simple.",
          "**Lisez les notes de mise à jour.** La version 0.78.0 refuse des réglages auparavant acceptés et modifie certains résultats.",
          "**Considérez le layer streaming comme bêta.** Il s’active à la demande et tourne en un seul processus.",
          "**Prévoyez du disque.** Les modèles de base sont téléchargés et conservés sur votre machine."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "Qu’est-ce que Soup ?",
        "content": [
          "**Soup couvre le cycle complet : contrôle des données, entraînement, export et mise en service.** `soup init` écrit une configuration, `soup train` l’exécute et `soup chat` dialogue avec le résultat.",
          "Sa fonction phare, le layer streaming, envoie un modèle gelé au GPU couche par couche. Le développeur dit entraîner ainsi Llama-3.1-8B sur une carte portable de 4 Go ; c’est sa mesure, pas la nôtre."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "pipx (avec entraînement)",
            "Comment l’obtenir": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "Option": "pip",
            "Comment l’obtenir": "`pip install soup-cli` (ligne de commande légère sans PyTorch)"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup), Apache-2.0"
          }
        ],
        "note": "L’outil en ligne de commande est gratuit. La même société décrit une application de bureau payante distincte, Soup Zero, en phase finale de test et pas encore en vente. Les modèles de base ont leurs propres licences."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que confirment les sources",
        "items": [
          "**Tableau de bord.** `soup ui` ouvre une page locale protégée par un jeton généré.",
          "**Export.** Les adaptateurs LoRA peuvent être fusionnés et exportés en GGUF pour Ollama ou llama.cpp.",
          "**Apple Silicon.** Des chemins MLX pour le chat, la fusion et une partie de l’entraînement.",
          "**Contrôles préalables.** Estimations de VRAM et commandes d’inspection des données."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et précautions",
        "content": [
          "**Données d’entraînement et adaptateurs restent sur votre machine tant que vous ne les envoyez pas.** Les téléchargements depuis Hugging Face ou PyPI atteignent ces services.",
          "La télémétrie est facultative via `SOUP_TELEMETRY=1` ; selon la documentation, la version publiée n’envoie rien même activée. La page de confidentialité mentionne en plus des statistiques et une balise publicitaire sur le site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ces points viennent des documents du projet. PromptQuorum n’a ni inspecté le trafic ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Développeurs avec un GPU CUDA** préférant un fichier de configuration à des scripts.",
          "**Propriétaires de petites cartes graphiques** prêts à essayer une fonction bêta et à vérifier les résultats.",
          "**Pas pour un serveur laissé seul :** ajoutez d’abord un proxy avec authentification."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Unsloth](/fr/power-local-llm/unsloth-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0 / AGPL-3.0",
            "Différence principale": "Outil d’affinage avec une interface Studio de type bureau"
          },
          {
            "Application": "[LLaMA Factory](/fr/power-local-llm/llama-factory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Affinage via une interface web ou en ligne de commande"
          },
          {
            "Application": "[Axolotl](/fr/power-local-llm/axolotl-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Affinage piloté par YAML sur vos GPU ; télémétrie activée par défaut"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je reprendre ma configuration Llama-Factory ou Axolotl ?",
            "a": "Le site indique que `soup migrate` convertit ces configurations ; relisez le résultat avant d’entraîner."
          },
          {
            "q": "Soup fonctionne-t-il sur Mac ?",
            "a": "Le README cite Apple Silicon (MPS) comme pris en charge, et les versions récentes ont ajouté des fonctions MLX."
          },
          {
            "q": "Le tableau de bord est-il accessible sur le réseau ?",
            "a": "Par défaut il reste sur votre machine et demande un jeton affiché au démarrage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Soup convient à qui veut de nombreuses méthodes derrière un seul fichier et accepte un outil qui évolue vite. Figez une version, lisez les notes et ne placez jamais son serveur sur un réseau ouvert sans proxy."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Soup](https://trysoup.dev)",
          "[Dépôt et README](https://github.com/MakazhanAlpamys/Soup)",
          "[Notes de version 0.78.1](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[Documentation service et export](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[Documentation performance (layer streaming)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[Page confidentialité](https://trysoup.dev/privacy)",
          "[Page À propos](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Unsloth Test](/fr/power-local-llm/unsloth-review): Outil d’affinage avec une interface Studio de type bureau",
          "[LLaMA Factory Test](/fr/power-local-llm/llama-factory-review): Affinage via une interface web ou en ligne de commande",
          "[Axolotl Test](/fr/power-local-llm/axolotl-review): Affinage piloté par YAML sur vos GPU ; télémétrie activée par défaut",
          "[Répertoire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Análisis de Soup: las rutas de chat no piden token",
    "seoTitle": "Análisis de Soup: las rutas de chat no piden token",
    "intro": "[Soup](https://trysoup.dev) es una herramienta de línea de comandos con licencia Apache-2.0 que ajusta modelos de lenguaje desde un archivo YAML en tu propia GPU o Mac. Este análisis se basa en la web, el repositorio, la documentación y las notas de la versión 0.78, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Soup.",
    "metaDescription": "Soup ajusta modelos de lenguaje en tu GPU o Mac. Las rutas de chat de soup serve aceptan peticiones sin token. Requisitos, riesgos y alternativas.",
    "twitterDescription": "Soup: ajuste fino local desde un archivo YAML. Las rutas de chat de su servidor no piden token, así que protege el puerto.",
    "audience": "Desarrolladores que quieren ajustar modelos abiertos en una sola GPU o en un Mac con Apple Silicon.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup análisis",
    "targetKeywords": [
      "soup análisis",
      "soup cli ajuste fino",
      "entrenar llm con soup",
      "layer streaming gpu 4 gb"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soup entrena y ajusta modelos de lenguaje abiertos en tu propio hardware con un solo archivo de configuración.** **Si usas su servidor, mantenlo en tu equipo: sus rutas de chat responden sin ningún token.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Soup entrena en mi propio ordenador?",
        "answer": "Sí. La herramienta se ejecuta en local y descarga los modelos base o paquetes que pidas, por ejemplo de Hugging Face o PyPI.",
        "bullets": [
          "Python 3.11, 3.12 o 3.13.",
          "El README indica 8 GB de VRAM o más para modelos 7B con QLoRA.",
          "El entrenamiento en CPU figura como experimental y muy lento."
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
        "label": "¿Qué es Soup?",
        "anchor": "what-is-soup"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y precauciones",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "Soup es un conjunto de herramientas de ajuste fino por línea de comandos que lee soup.yaml y genera un adaptador LoRA."
          },
          {
            "type": "plain-terms",
            "text": "Describes el entrenamiento en un archivo breve, añades ejemplos y tu tarjeta gráfica adapta el modelo."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.78.1 salió el 25 de noviembre de 2026 y el último commit leído es del 5 de diciembre de 2026.",
          "Métodos: ajuste supervisado, DPO, GRPO, KTO y otros métodos de preferencias, con LoRA o QLoRA.",
          "Extras: panel web local, exportación a GGUF y servidor compatible con OpenAI.",
          "Empresa: MePlay, Inc., constituida en Delaware según su web."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el repositorio y la documentación, leídos el 25 de diciembre de 2026. PromptQuorum no lanzó ningún entrenamiento, así que no evalúa velocidad ni calidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**No expongas el servidor.** Una dirección que no sea local exige un token de herramientas, pero las rutas de chat, modelos y métricas siguen sin pedirlo, y el tráfico es HTTP sin cifrar.",
          "**Lee las notas de actualización.** La versión 0.78.0 rechaza ajustes que antes aceptaba y cambia algunos resultados.",
          "**Considera beta el layer streaming.** Se activa a mano y funciona como un solo proceso.",
          "**Reserva disco.** Los modelos base se descargan y quedan en tu equipo."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "¿Qué es Soup?",
        "content": [
          "**Soup cubre el ciclo completo: revisión de datos, entrenamiento, exportación y servicio.** `soup init` crea una configuración, `soup train` la ejecuta y `soup chat` conversa con el resultado.",
          "Su función principal, el layer streaming, envía a la GPU un modelo congelado capa a capa. El autor afirma entrenar así Llama-3.1-8B en una tarjeta portátil de 4 GB; es su medición, no la nuestra."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "pipx (con entrenamiento)",
            "Cómo conseguirlo": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "Opción": "pip",
            "Cómo conseguirlo": "`pip install soup-cli` (línea de comandos ligera sin PyTorch)"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup), Apache-2.0"
          }
        ],
        "note": "La herramienta de línea de comandos es gratuita. La misma empresa describe una app de escritorio de pago aparte, Soup Zero, en pruebas finales y aún no a la venta. Los modelos base tienen sus propias licencias."
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "items": [
          "**Panel web.** `soup ui` abre una página local protegida con un token generado.",
          "**Exportación.** Los adaptadores LoRA se pueden fusionar y exportar a GGUF para Ollama o llama.cpp.",
          "**Apple Silicon.** Rutas MLX para chat, fusión y parte del entrenamiento.",
          "**Comprobaciones previas.** Estimaciones de VRAM y comandos para revisar datos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y precauciones",
        "content": [
          "**Los datos de entrenamiento y los adaptadores se quedan en tu equipo mientras no los subas.** Las descargas de Hugging Face o PyPI llegan a esos servicios.",
          "La telemetría es opcional con `SOUP_TELEMETRY=1`; según la documentación, la versión publicada no envía nada ni así. La página de privacidad menciona además analítica y una etiqueta publicitaria en la web."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estos puntos salen de los documentos del proyecto. PromptQuorum no inspeccionó el tráfico ni auditó el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores con GPU CUDA** que prefieren un archivo de configuración a los scripts.",
          "**Dueños de tarjetas pequeñas** dispuestos a probar una función beta y revisar resultados.",
          "**No para servidores desatendidos:** pon antes un proxy con autenticación."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Unsloth](/es/power-local-llm/unsloth-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0 / AGPL-3.0",
            "Diferencia clave": "Herramienta de ajuste fino con interfaz Studio de tipo escritorio"
          },
          {
            "App": "[LLaMA Factory](/es/power-local-llm/llama-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Ajuste fino desde interfaz web o línea de comandos"
          },
          {
            "App": "[Axolotl](/es/power-local-llm/axolotl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Ajuste fino con YAML en tus GPU; telemetría activada por defecto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar mi configuración de Llama-Factory o Axolotl?",
            "a": "La web dice que `soup migrate` convierte esas configuraciones; revisa el resultado antes de entrenar."
          },
          {
            "q": "¿Funciona Soup en Mac?",
            "a": "El README cita Apple Silicon (MPS) como compatible y las versiones recientes añadieron funciones MLX."
          },
          {
            "q": "¿El panel está abierto a otros en mi red?",
            "a": "Por defecto se sirve en tu equipo y pide un token que muestra al arrancar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Soup encaja con quien quiere muchos métodos detrás de un solo archivo y acepta una herramienta que cambia deprisa. Fija una versión, lee las notas y no pongas su servidor en una red abierta sin proxy."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Soup](https://trysoup.dev)",
          "[Repositorio y README](https://github.com/MakazhanAlpamys/Soup)",
          "[Notas de la versión 0.78.1](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[Documentación de servicio y exportación](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[Documentación de rendimiento (layer streaming)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[Página de privacidad](https://trysoup.dev/privacy)",
          "[Página Acerca de](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Unsloth Análisis](/es/power-local-llm/unsloth-review): Herramienta de ajuste fino con interfaz Studio de tipo escritorio",
          "[LLaMA Factory Análisis](/es/power-local-llm/llama-factory-review): Ajuste fino desde interfaz web o línea de comandos",
          "[Axolotl Análisis](/es/power-local-llm/axolotl-review): Ajuste fino con YAML en tus GPU; telemetría activada por defecto",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Análise do Soup: rotas de chat não exigem token algum",
    "seoTitle": "Análise do Soup: rotas de chat não exigem token algum",
    "intro": "O [Soup](https://trysoup.dev) é uma ferramenta de linha de comando sob a licença Apache-2.0 que faz fine-tuning de modelos de linguagem a partir de um arquivo YAML, na sua GPU ou no seu Mac. Esta análise se baseia no site, no repositório, na documentação e nas notas da versão 0.78, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Soup.",
    "metaDescription": "O Soup ajusta modelos de linguagem na sua GPU ou no Mac. As rotas de chat do soup serve aceitam pedidos sem token. Requisitos e alternativas.",
    "twitterDescription": "Soup: fine-tuning local a partir de um arquivo YAML. As rotas de chat do servidor não pedem token, então proteja a porta.",
    "audience": "Desenvolvedores que querem ajustar modelos abertos em uma única GPU ou em um Mac com Apple Silicon.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup análise",
    "targetKeywords": [
      "soup análise",
      "soup cli fine-tuning",
      "treinar llm com soup",
      "layer streaming gpu 4 gb"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Soup treina e ajusta modelos de linguagem abertos no seu próprio hardware, com um único arquivo de configuração.** **Se usar o servidor, mantenha-o na sua máquina: as rotas de chat respondem sem nenhum token.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Soup treina no meu próprio computador?",
        "answer": "Sim. A ferramenta roda localmente e baixa os modelos base ou pacotes que você pedir, por exemplo do Hugging Face ou do PyPI.",
        "bullets": [
          "Python 3.11, 3.12 ou 3.13.",
          "O README cita 8 GB de VRAM ou mais para modelos 7B com QLoRA.",
          "O treino em CPU é tratado como experimental e muito lento."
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
        "label": "O que é o Soup?",
        "anchor": "what-is-soup"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e cuidados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O Soup é um conjunto de ferramentas de fine-tuning por linha de comando que lê o soup.yaml e gera um adaptador LoRA."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve o treino em um arquivo curto, adiciona exemplos e sua placa de vídeo adapta o modelo."
          }
        ],
        "items": [
          "Manutenção: a versão 0.78.1 saiu em 25 de novembro de 2026 e o último commit lido é de 5 de dezembro de 2026.",
          "Métodos: fine-tuning supervisionado, DPO, GRPO, KTO e outros métodos de preferência, com LoRA ou QLoRA.",
          "Extras: painel web local, exportação para GGUF e servidor compatível com a OpenAI.",
          "Empresa: MePlay, Inc., registrada em Delaware, segundo o site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório e na documentação, lidos em 25 de dezembro de 2026. A PromptQuorum não rodou nenhum treino, então velocidade e qualidade não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Não exponha o servidor.** Um endereço fora do localhost exige um token de ferramentas, mas as rotas de chat, modelos e métricas continuam sem pedir, e o tráfego é HTTP puro.",
          "**Leia as notas de atualização.** A versão 0.78.0 recusa ajustes que antes aceitava e muda alguns resultados.",
          "**Trate o layer streaming como beta.** Ele é ativado manualmente e roda como um único processo.",
          "**Reserve disco.** Os modelos base são baixados e ficam na sua máquina."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "O que é o Soup?",
        "content": [
          "**O Soup cobre o ciclo completo: checagem de dados, treino, exportação e disponibilização.** `soup init` cria uma configuração, `soup train` a executa e `soup chat` conversa com o resultado.",
          "O principal recurso, o layer streaming, envia um modelo congelado à GPU camada por camada. O autor diz treinar assim o Llama-3.1-8B em uma placa de notebook de 4 GB; é a medição dele, não nossa."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "pipx (com treino)",
            "Como obter": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "Opção": "pip",
            "Como obter": "`pip install soup-cli` (linha de comando leve, sem PyTorch)"
          },
          {
            "Opção": "Docker",
            "Como obter": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "Opção": "Site",
            "Como obter": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup), Apache-2.0"
          }
        ],
        "note": "A ferramenta de linha de comando é gratuita. A mesma empresa descreve um app de desktop pago separado, o Soup Zero, em testes finais e ainda não à venda. Os modelos base têm licenças próprias."
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "items": [
          "**Painel web.** `soup ui` abre uma página local protegida por um token gerado.",
          "**Exportação.** Adaptadores LoRA podem ser mesclados e exportados em GGUF para Ollama ou llama.cpp.",
          "**Apple Silicon.** Caminhos MLX para chat, mesclagem e parte do treino.",
          "**Checagens prévias.** Estimativas de VRAM e comandos de inspeção de dados."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e cuidados",
        "content": [
          "**Dados de treino e adaptadores ficam na sua máquina enquanto você não os enviar.** Downloads do Hugging Face ou do PyPI chegam a esses serviços.",
          "A telemetria é opcional via `SOUP_TELEMETRY=1`; segundo a documentação, a versão lançada não envia nada mesmo assim. A página de privacidade cita ainda análise de acessos e uma tag de anúncios no site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esses pontos vêm dos documentos do projeto. A PromptQuorum não inspecionou o tráfego nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores com GPU CUDA** que preferem um arquivo de configuração a scripts.",
          "**Donos de placas pequenas** dispostos a testar um recurso beta e conferir os resultados.",
          "**Não para servidores sem supervisão:** coloque antes um proxy com autenticação."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Unsloth](/pt/power-local-llm/unsloth-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0 / AGPL-3.0",
            "Principal diferença": "Ferramenta de fine-tuning com interface Studio no estilo desktop"
          },
          {
            "App": "[LLaMA Factory](/pt/power-local-llm/llama-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Fine-tuning por interface web ou linha de comando"
          },
          {
            "App": "[Axolotl](/pt/power-local-llm/axolotl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Fine-tuning por YAML nas suas GPUs; telemetria ligada por padrão"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar minha configuração do Llama-Factory ou do Axolotl?",
            "a": "O site diz que `soup migrate` converte essas configurações; revise o resultado antes de treinar."
          },
          {
            "q": "O Soup funciona no Mac?",
            "a": "O README cita Apple Silicon (MPS) como suportado, e versões recentes trouxeram recursos MLX."
          },
          {
            "q": "O painel fica aberto para outros na rede?",
            "a": "Por padrão ele roda na sua máquina e pede um token exibido na inicialização."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Soup serve a quem quer muitos métodos atrás de um só arquivo e aceita uma ferramenta que muda rápido. Fixe uma versão, leia as notas e nunca coloque o servidor em rede aberta sem proxy."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Soup](https://trysoup.dev)",
          "[Repositório e README](https://github.com/MakazhanAlpamys/Soup)",
          "[Notas da versão 0.78.1](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[Documentação de serving e exportação](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[Documentação de desempenho (layer streaming)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[Página de privacidade](https://trysoup.dev/privacy)",
          "[Página Sobre](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Unsloth Análise](/pt/power-local-llm/unsloth-review): Ferramenta de fine-tuning com interface Studio no estilo desktop",
          "[LLaMA Factory Análise](/pt/power-local-llm/llama-factory-review): Fine-tuning por interface web ou linha de comando",
          "[Axolotl Análise](/pt/power-local-llm/axolotl-review): Fine-tuning por YAML nas suas GPUs; telemetria ligada por padrão",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Soupレビュー：チャット経路はトークン確認なし",
    "seoTitle": "Soupレビュー：チャット経路はトークン確認なし",
    "intro": "[Soup](https://trysoup.dev)は、YAMLファイル1つで言語モデルを自分のGPUやMac上で追加学習するApache-2.0のコマンドラインツールです。本レビューは2026年12月25日に読んだ公式サイト、リポジトリ、ドキュメント、0.78のリリースノートに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Soupは自分のGPUやMacで言語モデルを微調整します。soup serveのチャット経路はトークンなしで応答します。要件と注意点、代替ツールを解説。",
    "twitterDescription": "Soup：YAML1つでローカル微調整。内蔵サーバーのチャット経路はトークンを確認しないため、ポートの保護が必要です。",
    "audience": "単一のGPUやApple Silicon Macでオープンな言語モデルを微調整したい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup レビュー",
    "targetKeywords": [
      "soup レビュー",
      "soup cli ファインチューニング",
      "soup llm 学習",
      "レイヤーストリーミング 4gb gpu"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soupは、1つの設定ファイルで、オープンな言語モデルを自分の機器で学習・微調整します。** **サーバー機能は自分のマシン内で使ってください。チャット経路はトークンなしで応答します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Soupは自分のコンピューターで学習しますか？",
        "answer": "はい。ツールはローカルで動き、Hugging FaceやPyPIなどから、指定したベースモデルやパッケージをダウンロードします。",
        "bullets": [
          "Python 3.11、3.12、3.13に対応。",
          "READMEでは7BモデルのQLoRAにVRAM 8GB以上。",
          "CPUでの学習は実験的で、非常に遅いとされています。"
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
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Soupとは",
        "anchor": "what-is-soup"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できること",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと注意点",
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
            "text": "Soupはsoup.yamlを読み込み、LoRAアダプターを出力するコマンドライン型の微調整ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "短い設定ファイルに学習内容を書き、例データを加えると、手元のグラフィックボードがモデルを調整します。"
          }
        ],
        "items": [
          "メンテナンス：0.78.1は2026年11月25日に公開され、確認した最新コミットは2026年12月5日付です。",
          "手法：教師あり微調整、DPO、GRPO、KTOなどの選好学習。LoRAとQLoRAに対応。",
          "追加機能：ローカルのWebダッシュボード、GGUF書き出し、OpenAI互換サーバー。",
          "会社：公式サイトによれば、デラウェア州で設立されたMePlay, Inc.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に読んだサイト、リポジトリ、ドキュメントに基づきます。学習は実行していないため、速度やモデル品質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**サーバーを公開しないでください。** ローカル以外のアドレスにはツール用トークンが必要ですが、チャット、モデル一覧、メトリクスの経路は確認せず、通信は平文のHTTPです。",
          "**更新内容を読んでください。** 0.78.0は以前は通った設定を拒否し、一部の計算結果も変わります。",
          "**レイヤーストリーミングはベータ版です。** 明示的に有効化し、単一プロセスで動きます。",
          "**空き容量を確保してください。** ベースモデルはダウンロードして手元に保存します。"
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "Soupとは",
        "content": [
          "**Soupはデータ確認から学習、書き出し、配信までを扱います。** `soup init`で設定を作り、`soup train`で実行し、`soup chat`で結果と対話します。",
          "目玉機能のレイヤーストリーミングは、固定したモデルを1層ずつGPUに送ります。開発者は4GBのノートPC用GPUでLlama-3.1-8Bを学習できたと報告していますが、これは開発者の測定で、当サイトのものではありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "pipx（学習機能付き）",
            "入手先": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "方法": "pip",
            "入手先": "`pip install soup-cli`（PyTorchなしの軽量版）"
          },
          {
            "方法": "Docker",
            "入手先": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "方法": "公式サイト",
            "入手先": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手先": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup)（Apache-2.0）"
          }
        ],
        "note": "コマンドラインツールは無料です。同社は別製品の有料デスクトップアプリSoup Zeroを、最終テスト中で未発売と説明しています。ベースモデルには個別のライセンスがあります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できること",
        "items": [
          "**Webダッシュボード。** `soup ui`で、生成されたトークンで保護されたローカル画面を開きます。",
          "**書き出し。** LoRAアダプターを結合し、OllamaやllamaのためのGGUFに変換できます。",
          "**Apple Silicon。** チャット、結合、一部の学習にMLXを使えます。",
          "**事前確認。** VRAMの見積もりやデータ点検のコマンドがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと注意点",
        "content": [
          "**学習データとアダプターは、自分でアップロードしない限り手元に残ります。** Hugging FaceやPyPIからのダウンロードは各サービスに届きます。",
          "テレメトリーは`SOUP_TELEMETRY=1`の任意設定で、ドキュメントによれば公開版は有効にしても何も送りません。プライバシーページにはサイト側の解析と広告タグも記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクト自身の資料に基づきます。PromptQuorumは通信の確認もコード監査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**CUDA対応GPUを持つ開発者**で、スクリプトより設定ファイルを好む人。",
          "**小容量のGPUの利用者**で、ベータ機能を試して結果を自分で確認できる人。",
          "**放置するサーバーには不向き**です。先に認証付きプロキシを置いてください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / Apache-2.0 / AGPL-3.0",
            "主な違い": "デスクトップ風のStudio画面を持つ微調整ツール"
          },
          {
            "アプリ": "[LLaMA Factory](/ja/power-local-llm/llama-factory-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "Web画面かコマンドラインで微調整"
          },
          {
            "アプリ": "[Axolotl](/ja/power-local-llm/axolotl-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "YAMLで自分のGPUを使う微調整。テレメトリーは初期状態で有効"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Llama-FactoryやAxolotlの設定は使えますか？",
            "a": "公式サイトは`soup migrate`で変換できるとしています。学習前に内容を確認してください。"
          },
          {
            "q": "Macで動きますか？",
            "a": "READMEはApple Silicon（MPS）を対応環境に挙げ、最近の版ではMLX機能も追加されています。"
          },
          {
            "q": "ダッシュボードは他の端末から見えますか？",
            "a": "初期状態では自分のマシン内で動き、起動時に表示されるトークンが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Soupは、多くの手法を1つの設定ファイルで扱いたく、変化の速いツールを許容できる人に向きます。版を固定してリリースノートを読み、プロキシなしで開いたネットワークに置かないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Soup公式サイト](https://trysoup.dev)",
          "[リポジトリとREADME](https://github.com/MakazhanAlpamys/Soup)",
          "[0.78.1リリースノート](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[配信と書き出しのドキュメント](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[性能ドキュメント（レイヤーストリーミング）](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[プライバシーページ](https://trysoup.dev/privacy)",
          "[会社概要ページ](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Unsloth レビュー](/ja/power-local-llm/unsloth-review): デスクトップ風のStudio画面を持つ微調整ツール",
          "[LLaMA Factory レビュー](/ja/power-local-llm/llama-factory-review): Web画面かコマンドラインで微調整",
          "[Axolotl レビュー](/ja/power-local-llm/axolotl-review): YAMLで自分のGPUを使う微調整。テレメトリーは初期状態で有効",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Soup 评测：soup serve 聊天接口不验证令牌",
    "seoTitle": "Soup 评测：soup serve 聊天接口不验证令牌",
    "intro": "[Soup](https://trysoup.dev) 是采用 Apache-2.0 许可证的命令行工具，可凭一个 YAML 文件在自己的 GPU 或 Mac 上微调语言模型。本文依据 2026 年 12 月 25 日阅读的官网、代码仓库、文档和 0.78 发布说明。PromptQuorum 未安装也未测试。",
    "metaDescription": "Soup 可在自己的 GPU 或 Mac 上微调语言模型，但 soup serve 的聊天接口无需令牌即可访问。本文介绍系统要求、安全注意事项、数据流向和替代工具。",
    "twitterDescription": "Soup：用一个 YAML 文件在本地微调。内置服务器的聊天接口不检查令牌，请保护好端口。",
    "audience": "希望在单张 GPU 或 Apple Silicon Mac 上微调开源语言模型的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup 评测",
    "targetKeywords": [
      "soup 评测",
      "soup cli 微调",
      "soup 大模型训练",
      "层流式 4gb 显卡"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soup 用一个配置文件，在你自己的硬件上训练和微调开源语言模型。** **如果使用它的服务器功能，请只在本机使用：聊天接口无需任何令牌即可响应。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Soup 是在我自己的电脑上训练吗？",
        "answer": "是的。工具在本地运行，只会下载你指定的基础模型或软件包，例如从 Hugging Face 或 PyPI。",
        "bullets": [
          "支持 Python 3.11、3.12、3.13。",
          "README 称 7B 模型做 QLoRA 需 8 GB 以上显存。",
          "CPU 训练被标注为实验性且很慢。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Soup？",
        "anchor": "what-is-soup"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的内容",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与注意事项",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类与替代工具",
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
            "text": "Soup 是命令行微调工具，读取 soup.yaml 并输出 LoRA 适配器。"
          },
          {
            "type": "plain-terms",
            "text": "在简短的设置文件里描述训练任务，加入示例数据，由你的显卡调整模型。"
          }
        ],
        "items": [
          "维护情况：0.78.1 版本于 2026 年 11 月 25 日发布，所读最新提交日期为 2026 年 12 月 5 日。",
          "方法：监督微调、DPO、GRPO、KTO 等偏好训练，支持 LoRA 和 QLoRA。",
          "附加功能：本地网页面板、GGUF 导出和 OpenAI 兼容服务器。",
          "公司：据官网，为在特拉华州注册的 MePlay, Inc.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026 年 12 月 25 日阅读的官网、仓库和文档。PromptQuorum 未运行训练，因此不评价速度和模型质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**不要对外开放服务器。** 绑定非本机地址需要工具令牌，但聊天、模型列表和指标接口仍不验证，且为明文 HTTP。",
          "**阅读升级说明。** 0.78.0 会拒绝以前接受的部分设置，并改变部分计算结果。",
          "**层流式功能按测试版对待。** 需手动开启，且只能单进程运行。",
          "**预留磁盘空间。** 基础模型会下载并保存在本机。"
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "什么是 Soup？",
        "content": [
          "**Soup 覆盖从数据检查到训练、导出和部署的流程。** `soup init` 生成配置，`soup train` 执行，`soup chat` 与结果对话。",
          "其主打功能层流式把冻结的模型逐层送入 GPU。开发者称借此能在 4 GB 笔记本显卡上训练 Llama-3.1-8B；这是开发者自己的测量，并非本站结果。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "方式",
          "如何获取"
        ],
        "rows": [
          {
            "方式": "pipx（含训练）",
            "如何获取": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "方式": "pip",
            "如何获取": "`pip install soup-cli`（不含 PyTorch 的轻量版）"
          },
          {
            "方式": "Docker",
            "如何获取": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "方式": "官网",
            "如何获取": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "方式": "隐私政策",
            "如何获取": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "方式": "源代码",
            "如何获取": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup)，Apache-2.0"
          }
        ],
        "note": "命令行工具免费。同一公司称另有付费桌面应用 Soup Zero，处于最后测试阶段，尚未发售。基础模型各有自己的许可证。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的内容",
        "items": [
          "**网页面板。** `soup ui` 打开由生成令牌保护的本地页面。",
          "**导出。** LoRA 适配器可合并并导出为 GGUF，供 Ollama 或 llama.cpp 使用。",
          "**Apple Silicon。** 聊天、合并和部分训练支持 MLX。",
          "**训练前检查。** 提供显存估算和数据检查命令。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与注意事项",
        "content": [
          "**只要你不上传，训练数据和适配器就留在本机。** 从 Hugging Face 或 PyPI 下载时，请求会到达这些服务。",
          "遥测需通过 `SOUP_TELEMETRY=1` 主动开启；文档称发布版本即使开启也不发送任何内容。隐私页面另外列出了官网使用的统计工具和广告标签。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上来自项目自身的文档。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有 CUDA 显卡的开发者**，偏好配置文件而非脚本。",
          "**小显存显卡用户**，愿意尝试测试版功能并自行核对结果。",
          "**不适合无人看管的服务器**，请先加带认证的代理。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类与替代工具",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "平台": "Mac, Windows, Linux",
            "价格/许可证": "免费 / Apache-2.0 / AGPL-3.0",
            "主要区别": "带桌面风格 Studio 界面的微调工具"
          },
          {
            "应用": "[LLaMA Factory](/zh/power-local-llm/llama-factory-review)",
            "平台": "Mac, Windows, Linux",
            "价格/许可证": "免费 / Apache-2.0",
            "主要区别": "通过网页界面或命令行微调"
          },
          {
            "应用": "[Axolotl](/zh/power-local-llm/axolotl-review)",
            "平台": "Mac, Windows, Linux",
            "价格/许可证": "免费 / Apache-2.0",
            "主要区别": "用 YAML 在自己的 GPU 上微调，遥测默认开启"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能沿用 Llama-Factory 或 Axolotl 的配置吗？",
            "a": "官网称 `soup migrate` 可转换这类配置；训练前请检查结果。"
          },
          {
            "q": "Soup 支持 Mac 吗？",
            "a": "README 将 Apple Silicon（MPS）列为支持环境，新版本还加入了 MLX 功能。"
          },
          {
            "q": "网页面板会对局域网开放吗？",
            "a": "默认只在本机提供，并需要启动时打印的令牌。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Soup 适合希望用一个配置文件使用多种方法、并能接受工具快速变化的人。请固定版本、阅读发布说明，没有代理时不要把服务器放到开放网络。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Soup 官网](https://trysoup.dev)",
          "[代码仓库与 README](https://github.com/MakazhanAlpamys/Soup)",
          "[0.78.1 发布说明](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[服务与导出文档](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[性能文档（层流式）](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[隐私页面](https://trysoup.dev/privacy)",
          "[关于页面](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Unsloth 评测](/zh/power-local-llm/unsloth-review): 带桌面风格 Studio 界面的微调工具",
          "[LLaMA Factory 评测](/zh/power-local-llm/llama-factory-review): 通过网页界面或命令行微调",
          "[Axolotl 评测](/zh/power-local-llm/axolotl-review): 用 YAML 在自己的 GPU 上微调，遥测默认开启",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具完整目录。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة Soup: مسارات الدردشة في الخادم بلا أي رمز",
    "seoTitle": "مراجعة Soup: مسارات الدردشة في الخادم بلا أي رمز",
    "intro": "[Soup](https://trysoup.dev) أداة سطر أوامر برخصة Apache-2.0 تضبط النماذج اللغوية من ملف YAML على بطاقتك الرسومية أو جهاز Mac. تستند هذه المراجعة إلى الموقع والمستودع والوثائق وملاحظات الإصدار 0.78، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "يضبط Soup النماذج اللغوية على GPU أو Mac لديك، ومسارات الدردشة في soup serve تقبل الطلبات بلا رمز. المتطلبات والمخاطر والبدائل.",
    "twitterDescription": "Soup: ضبط دقيق محلي من ملف YAML واحد. مسارات الدردشة في خادمه لا تطلب رمزاً، فاحمِ المنفذ.",
    "audience": "المطورون الذين يريدون ضبط نماذج مفتوحة على بطاقة GPU واحدة أو جهاز Mac بمعالج Apple Silicon.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة soup",
    "targetKeywords": [
      "مراجعة soup",
      "soup cli ضبط دقيق",
      "تدريب llm باستخدام soup",
      "layer streaming gpu 4 gb"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يدرّب Soup النماذج اللغوية المفتوحة ويضبطها على عتادك بملف إعدادات واحد.** **إن استخدمت خادمه فأبقِه على جهازك، فمسارات الدردشة فيه تجيب من دون أي رمز.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يتدرب Soup على حاسوبي نفسه؟",
        "answer": "نعم. تعمل الأداة محلياً وتنزّل النماذج الأساسية أو الحزم التي تطلبها، مثلاً من Hugging Face أو PyPI.",
        "bullets": [
          "Python 3.11 أو 3.12 أو 3.13.",
          "يذكر ملف README ذاكرة VRAM بسعة 8 GB فأكثر لنماذج 7B مع QLoRA.",
          "التدريب على CPU موصوف بأنه تجريبي وبطيء جداً."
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
        "label": "ما هو Soup؟",
        "anchor": "what-is-soup"
      },
      {
        "label": "طريقة الحصول",
        "anchor": "get-it"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات ونقاط الحذر",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Soup حزمة أدوات للضبط الدقيق من سطر الأوامر تقرأ ملف soup.yaml وتنتج محوّل LoRA."
          },
          {
            "type": "plain-terms",
            "text": "تصف عملية التدريب في ملف إعدادات قصير، وتضيف أمثلة، فتكيّف بطاقتك الرسومية النموذج."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.78.1 في 25 نوفمبر 2026، وتاريخ أحدث التزام قرأناه 5 ديسمبر 2026.",
          "الأساليب: ضبط خاضع للإشراف وDPO وGRPO وKTO وغيرها من أساليب التفضيل، مع LoRA أو QLoRA.",
          "إضافات: لوحة ويب محلية، وتصدير GGUF، وخادم متوافق مع OpenAI.",
          "الشركة: MePlay, Inc. المسجلة في ولاية Delaware بحسب موقعها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الموقع والمستودع والوثائق المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum أي تدريب، لذا لا تقيّم السرعة أو جودة النموذج."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**لا تكشف الخادم.** العنوان غير المحلي يتطلب رمز الأدوات، لكن مسارات الدردشة والنماذج والمقاييس لا تطلبه، والنقل HTTP غير مشفَّر.",
          "**اقرأ ملاحظات الترقية.** يرفض الإصدار 0.78.0 بعض الإعدادات التي كانت مقبولة ويغيّر بعض النتائج.",
          "**تعامل مع بث الطبقات على أنه تجريبي.** يُفعَّل يدوياً ويعمل بعملية واحدة.",
          "**احسب مساحة القرص.** تُنزَّل النماذج الأساسية وتبقى على جهازك."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "ما هو Soup؟",
        "content": [
          "**يغطي Soup الدورة من فحص البيانات إلى التدريب والتصدير والتقديم.** ينشئ `soup init` الإعدادات، وينفذها `soup train`، ويحاور `soup chat` النتيجة.",
          "ميزته الأبرز بث الطبقات الذي يمرر نموذجاً مجمَّداً إلى GPU طبقة بطبقة. ويقول المطور إنه درّب بهذا Llama-3.1-8B على بطاقة حاسوب محمول بسعة 4 GB، وهذا قياسه هو لا قياسنا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول",
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "pipx (مع التدريب)",
            "كيف تحصل عليه": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "الخيار": "pip",
            "كيف تحصل عليه": "`pip install soup-cli` (سطر أوامر خفيف بلا PyTorch)"
          },
          {
            "الخيار": "Docker",
            "كيف تحصل عليه": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup)، Apache-2.0"
          }
        ],
        "note": "أداة سطر الأوامر مجانية. وتصف الشركة نفسها تطبيقاً مكتبياً مدفوعاً منفصلاً هو Soup Zero بأنه في الاختبار النهائي ولم يُطرح للبيع. وللنماذج الأساسية رخصها الخاصة."
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "items": [
          "**لوحة الويب.** يفتح `soup ui` صفحة محلية محمية برمز مولَّد.",
          "**التصدير.** يمكن دمج محوّلات LoRA وتصديرها بصيغة GGUF لـ Ollama أو llama.cpp.",
          "**Apple Silicon.** مسارات MLX للدردشة والدمج وبعض التدريب.",
          "**فحوص مسبقة.** تقديرات VRAM وأوامر فحص البيانات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات ونقاط الحذر",
        "content": [
          "**تبقى بيانات التدريب والمحوّلات على جهازك ما لم ترفعها.** أما التنزيلات من Hugging Face أو PyPI فتصل إلى تلك الخدمات.",
          "القياس عن بُعد اختياري عبر `SOUP_TELEMETRY=1`، وتقول الوثائق إن الإصدار المنشور لا يرسل شيئاً حتى حينها. وتذكر صفحة الخصوصية كذلك أداة تحليلات ووسم إعلانات على الموقع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه النقاط من وثائق المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون أصحاب بطاقات CUDA** الذين يفضلون ملف إعدادات على كتابة السكربتات.",
          "**أصحاب البطاقات الصغيرة** المستعدون لتجربة ميزة تجريبية ومراجعة نتائجها.",
          "**ليس لخادم يُترك دون متابعة:** ضع أمامه وكيلاً بمصادقة أولاً."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0 / AGPL-3.0",
            "الفرق الأساسي": "أداة ضبط دقيق بواجهة Studio تشبه تطبيقات سطح المكتب"
          },
          {
            "التطبيق": "[LLaMA Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "ضبط دقيق عبر واجهة ويب أو سطر الأوامر"
          },
          {
            "التطبيق": "[Axolotl](/ar/power-local-llm/axolotl-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "ضبط دقيق بملف YAML على بطاقاتك، والقياس عن بُعد مفعَّل افتراضياً"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستطيع استخدام إعداد Llama-Factory أو Axolotl؟",
            "a": "يقول الموقع إن `soup migrate` يحوّل هذه الإعدادات؛ راجع الناتج قبل التدريب."
          },
          {
            "q": "هل يعمل Soup على Mac؟",
            "a": "يذكر ملف README دعم Apple Silicon (MPS)، وأضافت الإصدارات الأحدث ميزات MLX."
          },
          {
            "q": "هل اللوحة متاحة لغيري على الشبكة؟",
            "a": "تعمل افتراضياً على جهازك وتطلب رمزاً يُطبع عند التشغيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يناسب Soup من يريد أساليب كثيرة خلف ملف واحد ويتقبّل أداة سريعة التغيّر. ثبّت إصداراً واقرأ الملاحظات، ولا تضع خادمه على شبكة مفتوحة دون وكيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Soup](https://trysoup.dev)",
          "[المستودع وملف README](https://github.com/MakazhanAlpamys/Soup)",
          "[ملاحظات الإصدار 0.78.1](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[وثائق التقديم والتصدير](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[وثائق الأداء (بث الطبقات)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[صفحة الخصوصية](https://trysoup.dev/privacy)",
          "[صفحة التعريف](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Unsloth مراجعة](/ar/power-local-llm/unsloth-review): أداة ضبط دقيق بواجهة Studio تشبه تطبيقات سطح المكتب",
          "[LLaMA Factory مراجعة](/ar/power-local-llm/llama-factory-review): ضبط دقيق عبر واجهة ويب أو سطر الأوامر",
          "[Axolotl مراجعة](/ar/power-local-llm/axolotl-review): ضبط دقيق بملف YAML على بطاقاتك، والقياس عن بُعد مفعَّل افتراضياً",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Soup 리뷰: 채팅 경로는 토큰 확인 없음",
    "seoTitle": "Soup 리뷰: 채팅 경로는 토큰 확인 없음",
    "intro": "[Soup](https://trysoup.dev)은 YAML 파일 하나로 내 GPU나 Mac에서 언어 모델을 파인튜닝하는 Apache-2.0 명령줄 도구입니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 저장소, 문서, 0.78 릴리스 노트를 근거로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Soup은 내 GPU나 Mac에서 언어 모델을 파인튜닝합니다. soup serve의 채팅 경로는 토큰 없이 응답합니다. 요구 사항과 대안.",
    "twitterDescription": "Soup: YAML 파일 하나로 로컬 파인튜닝. 내장 서버의 채팅 경로는 토큰을 확인하지 않으니 포트를 보호하세요.",
    "audience": "GPU 한 장이나 Apple Silicon Mac에서 공개 언어 모델을 파인튜닝하려는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "soup 리뷰",
    "targetKeywords": [
      "soup 리뷰",
      "soup cli 파인튜닝",
      "soup llm 학습",
      "레이어 스트리밍 4gb gpu"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 3050",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Soup은 설정 파일 하나로 내 하드웨어에서 공개 언어 모델을 학습하고 파인튜닝합니다.** **서버 기능은 내 컴퓨터 안에서만 쓰세요. 채팅 경로는 토큰 없이 응답합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Soup은 내 컴퓨터에서 학습하나요?",
        "answer": "네. 도구는 로컬에서 실행되며 Hugging Face나 PyPI 등에서 지정한 베이스 모델과 패키지를 내려받습니다.",
        "bullets": [
          "Python 3.11, 3.12, 3.13 지원.",
          "README는 7B 모델 QLoRA에 VRAM 8 GB 이상을 안내합니다.",
          "CPU 학습은 실험적이며 매우 느리다고 표시합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Soup이란?",
        "anchor": "what-is-soup"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인한 내용",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 주의점",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 및 대안 도구",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Soup은 soup.yaml을 읽어 LoRA 어댑터를 만드는 명령줄 파인튜닝 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "짧은 설정 파일에 학습 내용을 적고 예시 데이터를 넣으면 내 그래픽 카드가 모델을 조정합니다."
          }
        ],
        "items": [
          "유지 관리: 0.78.1 버전은 2026년 11월 25일에 출시되었고, 확인한 최신 커밋은 2026년 12월 5일자입니다.",
          "방법: 지도 파인튜닝, DPO, GRPO, KTO 등 선호 학습. LoRA와 QLoRA 지원.",
          "부가 기능: 로컬 웹 대시보드, GGUF 내보내기, OpenAI 호환 서버.",
          "회사: 웹사이트에 따르면 델라웨어에 설립된 MePlay, Inc.입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 웹사이트, 저장소, 문서에 근거합니다. PromptQuorum은 학습을 실행하지 않았으므로 속도와 모델 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**서버를 외부에 열지 마세요.** 로컬이 아닌 주소에는 도구 토큰이 필요하지만 채팅, 모델, 지표 경로는 여전히 확인하지 않으며 통신은 평문 HTTP입니다.",
          "**업그레이드 안내를 읽으세요.** 0.78.0은 이전에 허용하던 일부 설정을 거부하고 일부 계산 결과를 바꿉니다.",
          "**레이어 스트리밍은 베타입니다.** 직접 켜야 하며 단일 프로세스로 동작합니다.",
          "**디스크 공간을 확보하세요.** 베이스 모델은 내려받아 내 컴퓨터에 보관합니다."
        ]
      },
      "overview": {
        "id": "what-is-soup",
        "title": "Soup이란?",
        "content": [
          "**Soup은 데이터 점검부터 학습, 내보내기, 서비스까지 다룹니다.** `soup init`이 설정을 만들고 `soup train`이 실행하며 `soup chat`으로 결과와 대화합니다.",
          "대표 기능인 레이어 스트리밍은 고정된 모델을 한 층씩 GPU에 보냅니다. 개발자는 이 방식으로 4 GB 노트북 그래픽 카드에서 Llama-3.1-8B를 학습했다고 밝히는데, 이는 개발자의 측정이며 저희 결과가 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "pipx (학습 포함)",
            "받는 곳": "`pipx install \"soup-cli[train]\"`"
          },
          {
            "방법": "pip",
            "받는 곳": "`pip install soup-cli` (PyTorch 없는 경량 명령줄)"
          },
          {
            "방법": "Docker",
            "받는 곳": "`docker pull ghcr.io/makazhanalpamys/soup:latest`"
          },
          {
            "방법": "웹사이트",
            "받는 곳": "[trysoup.dev](https://trysoup.dev)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[trysoup.dev/privacy](https://trysoup.dev/privacy)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[MakazhanAlpamys/Soup](https://github.com/MakazhanAlpamys/Soup), Apache-2.0"
          }
        ],
        "note": "명령줄 도구는 무료입니다. 같은 회사는 별도의 유료 데스크톱 앱 Soup Zero가 최종 테스트 중이며 아직 판매하지 않는다고 설명합니다. 베이스 모델에는 각자의 라이선스가 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 내용",
        "items": [
          "**웹 대시보드.** `soup ui`는 생성된 토큰으로 보호되는 로컬 페이지를 엽니다.",
          "**내보내기.** LoRA 어댑터를 병합해 Ollama나 llama.cpp용 GGUF로 내보낼 수 있습니다.",
          "**Apple Silicon.** 채팅, 병합, 일부 학습에 MLX 경로가 있습니다.",
          "**사전 점검.** VRAM 추정과 데이터 점검 명령을 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 주의점",
        "content": [
          "**직접 업로드하지 않으면 학습 데이터와 어댑터는 내 컴퓨터에 남습니다.** Hugging Face나 PyPI 다운로드는 해당 서비스에 전달됩니다.",
          "원격 측정은 `SOUP_TELEMETRY=1`로 선택해야 하며, 문서에 따르면 배포 버전은 켜도 아무것도 보내지 않습니다. 개인정보 페이지는 웹사이트의 분석 도구와 광고 태그도 따로 안내합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "위 내용은 프로젝트 자체 문서에 근거합니다. PromptQuorum은 통신을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**CUDA GPU를 가진 개발자**로 스크립트보다 설정 파일을 선호하는 경우.",
          "**작은 그래픽 카드 사용자**로 베타 기능을 시험하고 결과를 직접 확인할 수 있는 경우.",
          "**방치하는 서버에는 맞지 않습니다.** 먼저 인증 프록시를 두세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 및 대안 도구",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0 / AGPL-3.0",
            "주요 차이": "데스크톱형 Studio 화면을 갖춘 파인튜닝 도구"
          },
          {
            "앱": "[LLaMA Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "웹 화면이나 명령줄로 파인튜닝"
          },
          {
            "앱": "[Axolotl](/ko/power-local-llm/axolotl-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "YAML로 내 GPU에서 파인튜닝, 원격 측정이 기본으로 켜져 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Llama-Factory나 Axolotl 설정을 쓸 수 있나요?",
            "a": "웹사이트는 `soup migrate`가 이런 설정을 변환한다고 설명합니다. 학습 전에 결과를 확인하세요."
          },
          {
            "q": "Mac에서 동작하나요?",
            "a": "README는 Apple Silicon(MPS)을 지원 환경으로 적고 있으며 최근 버전에 MLX 기능이 추가되었습니다."
          },
          {
            "q": "대시보드가 네트워크의 다른 사람에게 열려 있나요?",
            "a": "기본값은 내 컴퓨터에서만 제공하며 시작할 때 출력되는 토큰이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Soup은 설정 파일 하나로 다양한 방법을 쓰고 싶고 빠르게 바뀌는 도구를 감수할 수 있는 사람에게 맞습니다. 버전을 고정하고 릴리스 노트를 읽으며, 프록시 없이 열린 네트워크에 서버를 두지 마세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Soup 웹사이트](https://trysoup.dev)",
          "[저장소와 README](https://github.com/MakazhanAlpamys/Soup)",
          "[0.78.1 릴리스 노트](https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1)",
          "[서비스 및 내보내기 문서](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md)",
          "[성능 문서 (레이어 스트리밍)](https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md)",
          "[개인정보 페이지](https://trysoup.dev/privacy)",
          "[회사 소개 페이지](https://trysoup.dev/about)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Unsloth 리뷰](/ko/power-local-llm/unsloth-review): 데스크톱형 Studio 화면을 갖춘 파인튜닝 도구",
          "[LLaMA Factory 리뷰](/ko/power-local-llm/llama-factory-review): 웹 화면이나 명령줄로 파인튜닝",
          "[Axolotl 리뷰](/ko/power-local-llm/axolotl-review): YAML로 내 GPU에서 파인튜닝, 원격 측정이 기본으로 켜져 있음",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
