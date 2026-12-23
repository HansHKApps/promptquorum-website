// BambooAI Review: verifiable AI data analysis workbench with Ollama and vLLM support
// Slug: bambooai-review
// Facts read 2026-12-23 from github.com/pgalko/BambooAI (README of v2.11.0, MIT; PyPI upload 2026-12-09; last commit 2026-12-21) and bambooai.org (home page text).
// No privacy policy, terms or about page found on bambooai.org or bambooai.io (404); the site footer credits one maintainer. HQ flag unset. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-21). BambooAI 1.x was a Python library; version 2 replaced it.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-en.webp",
    "title": "BambooAI Review: Verifiable Data Analysis Workbench with Local Models",
    "seoTitle": "BambooAI Review: Verifiable AI Data Analysis Workbench",
    "intro": "BambooAI is an open-source data analysis workbench: you upload a table, ask a question, and an AI analyst writes and runs Python step by step, keeps every cell and replays the cited numbers in a fresh session. You pick the models, including Ollama or vLLM on your own hardware. This review covers installation, local model support, where code runs and what leaves your computer.",
    "metaDescription": "BambooAI is an MIT-licensed data analysis workbench: an AI analyst runs Python in Docker, replays its numbers and can use local Ollama or vLLM models.",
    "twitterDescription": "BambooAI review: open-source AI data analysis workbench with code traces, replay checks and Ollama or vLLM support. Sources checked, not hands-on tested.",
    "audience": "Analysts, researchers and developers who want to check how an AI reached its numbers and who can run Python, Docker and a model provider or local model server.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "bambooai review",
      "bambooai",
      "ai data analysis workbench",
      "verifiable ai data analysis",
      "local ai data analysis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI is an open-source workbench where an AI analyst investigates a dataset in Python and keeps the code, outputs and a replay check behind every number.** It runs as a local web app, and according to the README you can serve its models from Ollama or vLLM; with remote models, requests may include dataset descriptions, code and outputs. This review is based on the README and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can BambooAI use a local model?",
        "answer": "Yes, according to the README: each model seat can use Ollama or vLLM, but the default presets use cloud providers.",
        "bullets": [
          "MIT licence; the self-hosted app is free, and model providers charge separately.",
          "Needs Python 3.11 or newer and Docker for the default code executor, or a local-process mode without isolation.",
          "A hosted version at bambooai.org is free to try on open models for 20 queries a month, according to the site."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get BambooAI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "Local Models and Code",
        "anchor": "local-models"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI is an open-source workbench where an AI analyst writes and runs Python on your data, keeps every step and replays the cited results in a fresh session to check that they reproduce."
          },
          {
            "type": "plain-terms",
            "text": "You upload a CSV, Parquet, JSON or Excel file and ask a question; the analyst works cell by cell, and each number in the report links back to the code that produced it."
          }
        ],
        "items": [
          "Version 2.11.0 was released on 9 December 2026; version 2 replaced the earlier Python library.",
          "Quick, Deep and Adaptive modes set the effort; Adaptive adds a separate reviewer model.",
          "Models come from OpenRouter, Anthropic and other providers, or from Ollama and vLLM.",
          "Code runs in a Docker container by default; a local-process mode has no container isolation.",
          "A hosted version exists at bambooai.org."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get BambooAI",
        "content": [
          "**Install it with `pip install bambooai`, run `bambooai serve`, add a model provider key to `~/bambooai/.env` and use the app in your browser.** It needs Python 3.11 or newer and a running Docker (README); the first start builds the code-executor image, which can take several minutes."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[bambooai.org](https://bambooai.org)"
          },
          {
            "Item": "Source code",
            "Link": "[pgalko/BambooAI on GitHub](https://github.com/pgalko/BambooAI)"
          },
          {
            "Item": "Package",
            "Link": "[bambooai on PyPI](https://pypi.org/project/bambooai/)"
          },
          {
            "Item": "Discussions",
            "Link": "[BambooAI GitHub Discussions](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "The app opens at 127.0.0.1:5001 by default. `bambooai serve --compute local` skips Docker but removes container isolation. PromptQuorum found no privacy policy or terms page on bambooai.org or bambooai.io when checking."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "BambooAI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "BambooAI": "2.11.0"
          },
          {
            "Attribute": "Last updated",
            "BambooAI": "21 December 2026"
          },
          {
            "Attribute": "License",
            "BambooAI": "MIT"
          },
          {
            "Attribute": "Platform",
            "BambooAI": "macOS, Windows, Linux (Python 3.11+, Docker)"
          },
          {
            "Attribute": "Hardware",
            "BambooAI": "Not stated; depends on the model (README vLLM example: one 48 GB GPU)"
          },
          {
            "Attribute": "Models",
            "BambooAI": "OpenRouter and other APIs, Ollama, vLLM"
          },
          {
            "Attribute": "Code runs in",
            "BambooAI": "Docker container (default) or local process"
          },
          {
            "Attribute": "Price",
            "BambooAI": "Free (MIT); hosted version pay as you go"
          },
          {
            "Attribute": "Company",
            "BambooAI": "No company named; one maintainer credited"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "What BambooAI Does",
        "content": [
          "**BambooAI turns a question about your data into a recorded Python investigation that you can inspect, challenge and replay.** An analyst model explores the data in a persistent Python session, runs one cell at a time and reads each result before choosing the next step; failed cells are rolled back but stay visible in the record.",
          "According to the README, numbers in the report are linked to the code that produced them, a code trace shows how they were derived, and at the end the supporting code is rerun in a fresh kernel against the original data. The README adds that reproducing a number does not show that the statistical method was appropriate.",
          "Quick, Deep and Adaptive modes set how much effort a question gets. In Adaptive mode a separate reviewer model checks the evidence at intervals, and an optional Pathfinder helps frame the question before any code runs. Finished analyses can become reusable routines.",
          "Version 2 replaced the earlier BambooAI Python library; 1.x stays installable with `pip install \"bambooai<2\"`. The project says it grew out of sports-science data, which is why it integrates Intervals.icu, Endura and SweatStack, but it also works with ordinary tables and attached documents."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Local Models and Where Code Runs",
        "content": [
          "**BambooAI connects to Ollama and vLLM, but its default presets use cloud providers.** In the README, the default `cost` preset needs an OpenRouter key, and the `performance` and `max` presets also need an Anthropic key.",
          "A seat is a model role such as Analyst or Reviewer, and each seat can use a different provider. The README shows an Ollama setup for the Analyst with a context window of at least 32,768 tokens; its tested vLLM setup serves a 27B model at 8-bit on a single 48 GB GPU. Where code runs is a separate setting from where the model runs."
        ],
        "columns": [
          "Part",
          "Where it runs"
        ],
        "rows": [
          {
            "Part": "Models in the default presets",
            "Where it runs": "The cloud provider you configure"
          },
          {
            "Part": "Models on Ollama or vLLM",
            "Where it runs": "Your machine or the server you set"
          },
          {
            "Part": "Ollama cloud models",
            "Where it runs": "Ollama's service, via your account"
          },
          {
            "Part": "Web search seat",
            "Where it runs": "OpenRouter by default; can be turned off"
          },
          {
            "Part": "Generated Python code",
            "Where it runs": "Docker container or local process"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The README states that local execution is not the same as local inference: with remote models, requests may include dataset descriptions, code and outputs.** PromptQuorum did not inspect network traffic or run the app."
        ],
        "items": [
          "Provider keys are read from `~/bambooai/.env`; integration credentials such as Intervals.icu API keys are stored encrypted in the working-folder database (README).",
          "The web server binds to 127.0.0.1 by default; `--host 0.0.0.0` exposes it on all interfaces, and the README says to restrict the executor to trusted hosts.",
          "Model-written code runs on your computer: in a Docker container by default, or in a local subprocess with no container isolation.",
          "Web search is available whenever the search seat's provider has a key; setting `WEB_SEARCH_MODE=off` disables it (README).",
          "The hosted version at bambooai.org runs the analyst as a service; PromptQuorum found no privacy policy or terms page for it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI vs. Alternatives",
        "content": [
          "These cover parts of the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "BambooAI",
            "Pick it when": "You want an AI analyst that records its code and replays its numbers",
            "Price": "Free; hosted pay as you go"
          },
          {
            "Tool": "[TaskWeaver](/power-local-llm/taskweaver-review)",
            "Pick it when": "You want a code-first agent framework that you extend yourself",
            "Price": "Free"
          },
          {
            "Tool": "[Open Interpreter](/power-local-llm/open-interpreter-review)",
            "Pick it when": "You want a chat model that runs code on your own computer",
            "Price": "Free"
          },
          {
            "Tool": "[dux](/power-local-llm/dux-review)",
            "Pick it when": "You want a DuckDB desktop app with a local model for your files",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is BambooAI free?",
            "a": "The software is MIT-licensed and free to self-host, and you pay your model provider. The hosted version is, according to its website, free to try on open models for 20 queries a month, with stronger models and more computing power pay as you go."
          },
          {
            "q": "Does it need Docker?",
            "a": "By default yes: model-written code runs in a Docker executor. `bambooai serve --compute local` runs it in a local subprocess instead, without container isolation."
          },
          {
            "q": "Can it run entirely on my own hardware?",
            "a": "The README supports Ollama and vLLM for the model seats and says that with every seat on a locally hosted model, requests stay on your network. Ollama cloud, web search and external data integrations still contact their own services."
          },
          {
            "q": "What happened to BambooAI 1.x?",
            "a": "Version 2 replaced the Python library. The 1.x releases remain installable with `pip install \"bambooai<2\"`, and their source is on the v1 branch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "BambooAI suits analysts and developers who want to see and rerun every step behind an AI-generated number and who can handle Python, Docker and a model provider or local model server.",
          "The reservations: the default presets send data to cloud providers, setup needs Docker and provider keys, the local-process mode has no container isolation, no privacy policy was found for the hosted version, and PromptQuorum did not run the app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/pgalko/BambooAI) — features, installation, models, code execution and data handling.",
          "[BambooAI website](https://bambooai.org) — product overview and hosted version pricing line.",
          "[BambooAI 2.11.0 on PyPI](https://pypi.org/project/bambooai/2.11.0/) — version and upload date.",
          "[GitHub Discussions](https://github.com/pgalko/BambooAI/discussions) — maintainer contact and community."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[TaskWeaver Review](/power-local-llm/taskweaver-review) — a code-first agent framework.",
          "[dux Review](/power-local-llm/dux-review) — a DuckDB desktop app with a local model.",
          "[AIPOCH Open-Science Review](/power-local-llm/aipoch-open-science-review) — a research workbench that records provenance.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-de.webp",
    "title": "BambooAI im Test: überprüfbare Datenanalyse mit lokalen Modellen",
    "seoTitle": "BambooAI Test: überprüfbare KI-Datenanalyse mit Python",
    "intro": "BambooAI ist eine Open-Source-Umgebung für Datenanalyse: Sie laden eine Tabelle hoch, stellen eine Frage, und ein KI-Analyst schreibt und führt Python Schritt für Schritt aus, behält jede Zelle und wiederholt die genannten Zahlen in einer frischen Sitzung. Die Modelle wählen Sie selbst, auch Ollama oder vLLM auf eigener Hardware. Der Test zeigt Installation, lokale Modelle, Ausführungsort des Codes und Datenabfluss.",
    "metaDescription": "BambooAI ist eine MIT-lizenzierte Umgebung für Datenanalyse: Ein KI-Analyst führt Python in Docker aus, wiederholt seine Zahlen und nutzt lokale Modelle.",
    "twitterDescription": "BambooAI im Test: quelloffene KI-Datenanalyse mit Code-Spur, Wiederholungsprüfung und Ollama- oder vLLM-Anbindung. Quellen geprüft, nicht selbst getestet.",
    "audience": "Analysten, Forschende und Entwickler, die prüfen wollen, wie eine KI zu ihren Zahlen kam, und die Python, Docker sowie einen Modellanbieter oder lokalen Modellserver bedienen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "bambooai test",
      "bambooai",
      "ki datenanalyse",
      "überprüfbare ki datenanalyse",
      "lokale ki datenanalyse"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI ist eine quelloffene Umgebung, in der ein KI-Analyst einen Datensatz in Python untersucht und Code, Ausgaben und eine Wiederholungsprüfung hinter jeder Zahl festhält.** Sie läuft als lokale Web-App, und laut README lassen sich die Modelle über Ollama oder vLLM betreiben; bei entfernten Modellen können Anfragen Datensatzbeschreibungen, Code und Ausgaben enthalten. Dieser Test stützt sich auf README und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann BambooAI ein lokales Modell nutzen?",
        "answer": "Ja, laut README: Jeder Modellplatz kann Ollama oder vLLM verwenden, die Standard-Presets setzen aber auf Cloud-Anbieter.",
        "bullets": [
          "MIT-Lizenz; die selbst gehostete App ist kostenlos, Modellanbieter berechnen gesondert.",
          "Braucht Python 3.11 oder neuer und Docker für den Standard-Code-Executor, oder einen lokalen Prozess ohne Isolation.",
          "Eine gehostete Version unter bambooai.org ist laut Website mit offenen Modellen 20 Anfragen im Monat kostenlos testbar."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "BambooAI holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "Lokale Modelle und Code",
        "anchor": "local-models"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI ist eine Open-Source-Umgebung, in der ein KI-Analyst Python auf Ihren Daten schreibt und ausführt, jeden Schritt festhält und die genannten Ergebnisse in einer frischen Sitzung wiederholt, um ihre Reproduzierbarkeit zu prüfen."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden eine CSV-, Parquet-, JSON- oder Excel-Datei hoch und stellen eine Frage; der Analyst arbeitet Zelle für Zelle, und jede Zahl im Bericht verweist auf den Code, der sie erzeugt hat."
          }
        ],
        "items": [
          "Version 2.11.0 erschien am 9. Dezember 2026; Version 2 ersetzte die frühere Python-Bibliothek.",
          "Die Modi Quick, Deep und Adaptive legen den Aufwand fest; Adaptive ergänzt ein separates Prüfmodell.",
          "Die Modelle kommen von OpenRouter, Anthropic und anderen Anbietern oder von Ollama und vLLM.",
          "Code läuft standardmäßig in einem Docker-Container; der lokale Prozessmodus hat keine Container-Isolation.",
          "Unter bambooai.org gibt es eine gehostete Version."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "BambooAI herunterladen",
        "content": [
          "**Installieren Sie mit `pip install bambooai`, starten Sie `bambooai serve`, tragen Sie einen Schlüssel Ihres Modellanbieters in `~/bambooai/.env` ein und nutzen Sie die App im Browser.** Nötig sind Python 3.11 oder neuer und ein laufendes Docker (README); beim ersten Start wird das Image für den Code-Executor gebaut, was mehrere Minuten dauern kann."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[bambooai.org](https://bambooai.org)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[pgalko/BambooAI auf GitHub](https://github.com/pgalko/BambooAI)"
          },
          {
            "Angebot": "Paket",
            "Link": "[bambooai auf PyPI](https://pypi.org/project/bambooai/)"
          },
          {
            "Angebot": "Diskussionen",
            "Link": "[BambooAI-Diskussionen auf GitHub](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "Die App öffnet standardmäßig unter 127.0.0.1:5001. `bambooai serve --compute local` verzichtet auf Docker, entfernt aber die Container-Isolation. PromptQuorum fand bei der Prüfung weder eine Datenschutzerklärung noch Nutzungsbedingungen auf bambooai.org oder bambooai.io."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "BambooAI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "BambooAI": "2.11.0"
          },
          {
            "Merkmal": "Letztes Update",
            "BambooAI": "21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "BambooAI": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "BambooAI": "macOS, Windows, Linux (Python 3.11+, Docker)"
          },
          {
            "Merkmal": "Hardware",
            "BambooAI": "Nicht angegeben; modellabhängig (README-vLLM-Beispiel: eine 48-GB-GPU)"
          },
          {
            "Merkmal": "Modelle",
            "BambooAI": "OpenRouter und andere APIs, Ollama, vLLM"
          },
          {
            "Merkmal": "Code läuft in",
            "BambooAI": "Docker-Container (Standard) oder lokalem Prozess"
          },
          {
            "Merkmal": "Preis",
            "BambooAI": "Kostenlos (MIT); gehostete Version nach Verbrauch"
          },
          {
            "Merkmal": "Firma",
            "BambooAI": "Keine Firma genannt; ein Maintainer genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "Was BambooAI macht",
        "content": [
          "**BambooAI macht aus einer Frage zu Ihren Daten eine aufgezeichnete Python-Untersuchung, die Sie prüfen, hinterfragen und wiederholen können.** Ein Analyst-Modell erkundet die Daten in einer dauerhaften Python-Sitzung, führt jeweils eine Zelle aus und liest das Ergebnis, bevor es den nächsten Schritt wählt; fehlgeschlagene Zellen werden zurückgerollt, bleiben aber in der Aufzeichnung sichtbar.",
          "Laut README sind Zahlen im Bericht mit dem Code verknüpft, der sie erzeugt hat, eine Code-Spur zeigt ihre Herleitung, und am Ende wird der zugrunde liegende Code in einem frischen Kernel gegen die Originaldaten erneut ausgeführt. Das README ergänzt, dass eine reproduzierte Zahl nicht belegt, dass die statistische Methode geeignet war.",
          "Die Modi Quick, Deep und Adaptive legen fest, wie viel Aufwand eine Frage bekommt. Im Modus Adaptive prüft ein separates Prüfmodell die Belege in Abständen, und ein optionaler Pathfinder hilft, die Frage zu formulieren, bevor Code läuft. Fertige Analysen lassen sich zu wiederverwendbaren Routinen machen.",
          "Version 2 ersetzte die frühere Python-Bibliothek BambooAI; 1.x bleibt mit `pip install \"bambooai<2\"` installierbar. Laut Projekt entstand es aus Daten der Sportwissenschaft, weshalb es Intervals.icu, Endura und SweatStack anbindet, es arbeitet aber auch mit gewöhnlichen Tabellen und angehängten Dokumenten."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Lokale Modelle und Ausführungsort des Codes",
        "content": [
          "**BambooAI verbindet sich mit Ollama und vLLM, setzt in den Standard-Presets aber auf Cloud-Anbieter.** Laut README braucht das Standard-Preset `cost` einen OpenRouter-Schlüssel, die Presets `performance` und `max` zusätzlich einen Anthropic-Schlüssel.",
          "Ein Platz ist eine Modellrolle wie Analyst oder Reviewer, und jeder Platz kann einen anderen Anbieter nutzen. Das README zeigt ein Ollama-Setup für den Analyst mit mindestens 32.768 Token Kontextfenster; das getestete vLLM-Setup betreibt ein 27B-Modell mit 8 Bit auf einer einzelnen 48-GB-GPU. Wo der Code läuft, ist eine andere Einstellung als der Ort des Modells."
        ],
        "columns": [
          "Teil",
          "Wo es läuft"
        ],
        "rows": [
          {
            "Teil": "Modelle der Standard-Presets",
            "Wo es läuft": "Der konfigurierte Cloud-Anbieter"
          },
          {
            "Teil": "Modelle auf Ollama oder vLLM",
            "Wo es läuft": "Ihr Rechner oder der gesetzte Server"
          },
          {
            "Teil": "Ollama-Cloud-Modelle",
            "Wo es läuft": "Dienst von Ollama, über Ihr Konto"
          },
          {
            "Teil": "Websuche-Platz",
            "Wo es läuft": "Standardmäßig OpenRouter; abschaltbar"
          },
          {
            "Teil": "Erzeugter Python-Code",
            "Wo es läuft": "Docker-Container oder lokaler Prozess"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Das README stellt klar, dass lokale Ausführung nicht lokale Inferenz bedeutet: Bei entfernten Modellen können Anfragen Datensatzbeschreibungen, Code und Ausgaben enthalten.** PromptQuorum hat weder den Netzwerkverkehr geprüft noch die App ausgeführt."
        ],
        "items": [
          "Anbieter-Schlüssel werden aus `~/bambooai/.env` gelesen; Zugangsdaten für Integrationen wie Intervals.icu-API-Schlüssel liegen verschlüsselt in der Datenbank des Arbeitsordners (README).",
          "Der Webserver bindet standardmäßig an 127.0.0.1; `--host 0.0.0.0` macht ihn auf allen Schnittstellen erreichbar, und das README rät, den Executor auf vertrauenswürdige Hosts zu beschränken.",
          "Vom Modell geschriebener Code läuft auf Ihrem Computer: standardmäßig in einem Docker-Container, sonst in einem lokalen Unterprozess ohne Container-Isolation.",
          "Websuche ist verfügbar, sobald der Anbieter des Suchplatzes einen Schlüssel hat; `WEB_SEARCH_MODE=off` schaltet sie ab (README).",
          "Die gehostete Version unter bambooai.org betreibt den Analyst als Dienst; PromptQuorum fand dafür keine Datenschutzerklärung und keine Nutzungsbedingungen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "BambooAI",
            "Sinnvoll, wenn": "Sie wollen einen KI-Analysten, der Code festhält und seine Zahlen wiederholt",
            "Preis": "Kostenlos; gehostet nach Verbrauch"
          },
          {
            "Werkzeug": "[TaskWeaver](/de/power-local-llm/taskweaver-review)",
            "Sinnvoll, wenn": "Sie wollen ein Code-first-Agenten-Framework, das Sie selbst erweitern",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
            "Sinnvoll, wenn": "Sie wollen ein Chatmodell, das Code auf Ihrem Rechner ausführt",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[dux](/de/power-local-llm/dux-review)",
            "Sinnvoll, wenn": "Sie wollen eine DuckDB-Desktop-App mit lokalem Modell für Ihre Dateien",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist BambooAI kostenlos?",
            "a": "Die Software steht unter der MIT-Lizenz und lässt sich kostenlos selbst hosten; den Modellanbieter bezahlen Sie. Die gehostete Version ist laut Website mit offenen Modellen 20 Anfragen im Monat kostenlos testbar, stärkere Modelle und mehr Rechenleistung werden nach Verbrauch berechnet."
          },
          {
            "q": "Braucht es Docker?",
            "a": "Standardmäßig ja: Vom Modell geschriebener Code läuft in einem Docker-Executor. `bambooai serve --compute local` führt ihn stattdessen in einem lokalen Unterprozess aus, ohne Container-Isolation."
          },
          {
            "q": "Läuft es komplett auf eigener Hardware?",
            "a": "Das README unterstützt Ollama und vLLM für die Modellplätze und sagt, dass Anfragen im eigenen Netzwerk bleiben, wenn jeder Platz ein lokal gehostetes Modell nutzt. Ollama Cloud, Websuche und externe Datenintegrationen kontaktieren weiterhin ihre eigenen Dienste."
          },
          {
            "q": "Was wurde aus BambooAI 1.x?",
            "a": "Version 2 ersetzte die Python-Bibliothek. Die 1.x-Versionen bleiben mit `pip install \"bambooai<2\"` installierbar, ihr Quellcode liegt im Branch v1."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "BambooAI passt zu Analysten und Entwicklern, die jeden Schritt hinter einer KI-erzeugten Zahl sehen und wiederholen wollen und die Python, Docker sowie einen Modellanbieter oder lokalen Modellserver bedienen können.",
          "Die Vorbehalte: Die Standard-Presets senden Daten an Cloud-Anbieter, die Einrichtung braucht Docker und Anbieter-Schlüssel, der lokale Prozessmodus hat keine Container-Isolation, für die gehostete Version wurde keine Datenschutzerklärung gefunden, und PromptQuorum hat die App nicht ausgeführt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/pgalko/BambooAI) — Funktionen, Installation, Modelle, Code-Ausführung und Datenverarbeitung.",
          "[Website von BambooAI](https://bambooai.org) — Produktüberblick und Preisangabe der gehosteten Version.",
          "[BambooAI 2.11.0 auf PyPI](https://pypi.org/project/bambooai/2.11.0/) — Version und Upload-Datum.",
          "[GitHub-Diskussionen](https://github.com/pgalko/BambooAI/discussions) — Kontakt zum Maintainer und Community."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Test: TaskWeaver](/de/power-local-llm/taskweaver-review) — ein Code-first-Agenten-Framework.",
          "[Test: dux](/de/power-local-llm/dux-review) — eine DuckDB-Desktop-App mit lokalem Modell.",
          "[Test: AIPOCH Open-Science](/de/power-local-llm/aipoch-open-science-review) — eine Forschungsumgebung mit Herkunftsnachweisen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-es.webp",
    "title": "BambooAI: análisis de datos verificable con modelos locales",
    "seoTitle": "BambooAI: análisis de datos con IA verificable y abierto",
    "intro": "BambooAI es un banco de trabajo de código abierto para analizar datos: subes una tabla, haces una pregunta y un analista de IA escribe y ejecuta Python paso a paso, conserva cada celda y repite las cifras citadas en una sesión limpia. Tú eliges los modelos, también Ollama o vLLM en tu propio equipo. Este análisis cubre la instalación, el soporte de modelos locales, dónde se ejecuta el código y qué sale de tu equipo.",
    "metaDescription": "BambooAI es un banco de trabajo con licencia MIT: un analista de IA ejecuta Python en Docker, repite sus cifras y admite modelos locales y en la nube.",
    "twitterDescription": "Análisis de BambooAI: banco de trabajo de código abierto para analizar datos con IA, con rastro de código, repetición de cifras y Ollama o vLLM. Fuentes revisadas, sin pruebas propias.",
    "audience": "Analistas, investigadores y desarrolladores que quieren comprobar cómo llegó una IA a sus cifras y que pueden manejar Python, Docker y un proveedor de modelos o un servidor de modelos local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "análisis bambooai",
      "bambooai",
      "análisis de datos con ia",
      "análisis de datos verificable con ia",
      "ia local análisis de datos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI es un banco de trabajo de código abierto en el que un analista de IA investiga un conjunto de datos con Python y conserva el código, las salidas y una repetición de comprobación detrás de cada cifra.** Se ejecuta como aplicación web local y, según el README, sus modelos pueden servirse con Ollama o vLLM; con modelos remotos, las solicitudes pueden incluir descripciones de los datos, código y salidas. Este análisis se basa en el README y la web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede BambooAI usar un modelo local?",
        "answer": "Sí, según el README: cada puesto de modelo puede usar Ollama o vLLM, pero los preajustes por defecto usan proveedores en la nube.",
        "bullets": [
          "Licencia MIT; la app autoalojada es gratuita y los proveedores de modelos cobran aparte.",
          "Requiere Python 3.11 o superior y Docker para el ejecutor de código por defecto, o un modo de proceso local sin aislamiento.",
          "Una versión alojada en bambooai.org se puede probar gratis con modelos abiertos, 20 consultas al mes, según el sitio."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener BambooAI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "Modelos locales y código",
        "anchor": "local-models"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI es un banco de trabajo de código abierto en el que un analista de IA escribe y ejecuta Python sobre tus datos, conserva cada paso y repite los resultados citados en una sesión limpia para comprobar que se reproducen."
          },
          {
            "type": "plain-terms",
            "text": "Subes un archivo CSV, Parquet, JSON o Excel y haces una pregunta; el analista trabaja celda a celda y cada cifra del informe enlaza con el código que la produjo."
          }
        ],
        "items": [
          "La versión 2.11.0 se publicó el 9 de diciembre de 2026; la versión 2 sustituyó a la biblioteca de Python anterior.",
          "Los modos Quick, Deep y Adaptive fijan el esfuerzo; Adaptive añade un modelo revisor aparte.",
          "Los modelos vienen de OpenRouter, Anthropic y otros proveedores, o de Ollama y vLLM.",
          "El código se ejecuta por defecto en un contenedor Docker; el modo de proceso local no aísla en contenedor.",
          "Existe una versión alojada en bambooai.org."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener BambooAI",
        "content": [
          "**Instálalo con `pip install bambooai`, ejecuta `bambooai serve`, añade la clave de tu proveedor de modelos a `~/bambooai/.env` y usa la app en el navegador.** Necesita Python 3.11 o superior y Docker en marcha (README); el primer arranque construye la imagen del ejecutor de código, que puede tardar varios minutos."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[bambooai.org](https://bambooai.org)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[pgalko/BambooAI en GitHub](https://github.com/pgalko/BambooAI)"
          },
          {
            "Elemento": "Paquete",
            "Enlace": "[bambooai en PyPI](https://pypi.org/project/bambooai/)"
          },
          {
            "Elemento": "Debates",
            "Enlace": "[Debates de BambooAI en GitHub](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "La app se abre por defecto en 127.0.0.1:5001. `bambooai serve --compute local` prescinde de Docker, pero elimina el aislamiento en contenedor. PromptQuorum no encontró política de privacidad ni condiciones de uso en bambooai.org ni en bambooai.io al comprobarlo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "BambooAI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "BambooAI": "2.11.0"
          },
          {
            "Atributo": "Última actualización",
            "BambooAI": "21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "BambooAI": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "BambooAI": "macOS, Windows, Linux (Python 3.11+, Docker)"
          },
          {
            "Atributo": "Hardware",
            "BambooAI": "No indicado; depende del modelo (ejemplo vLLM del README: una GPU de 48 GB)"
          },
          {
            "Atributo": "Modelos",
            "BambooAI": "OpenRouter y otras API, Ollama, vLLM"
          },
          {
            "Atributo": "El código se ejecuta en",
            "BambooAI": "Contenedor Docker (por defecto) o proceso local"
          },
          {
            "Atributo": "Precio",
            "BambooAI": "Gratis (MIT); la versión alojada, pago por uso"
          },
          {
            "Atributo": "Empresa",
            "BambooAI": "No cita empresa; figura un solo mantenedor"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "Qué hace BambooAI",
        "content": [
          "**BambooAI convierte una pregunta sobre tus datos en una investigación en Python registrada que puedes inspeccionar, cuestionar y repetir.** Un modelo analista explora los datos en una sesión de Python persistente, ejecuta una celda cada vez y lee cada resultado antes de elegir el siguiente paso; las celdas fallidas se revierten, pero siguen visibles en el registro.",
          "Según el README, las cifras del informe se enlazan con el código que las produjo, un rastro de código muestra cómo se derivaron y, al final, el código de apoyo se vuelve a ejecutar en un kernel limpio con los datos originales. El README añade que reproducir una cifra no demuestra que el método estadístico fuera adecuado.",
          "Los modos Quick, Deep y Adaptive fijan cuánto esfuerzo recibe una pregunta. En Adaptive, un modelo revisor aparte comprueba la evidencia a intervalos, y un Pathfinder opcional ayuda a formular la pregunta antes de ejecutar código. Los análisis terminados pueden convertirse en rutinas reutilizables.",
          "La versión 2 sustituyó a la biblioteca de Python anterior de BambooAI; la 1.x sigue instalable con `pip install \"bambooai<2\"`. El proyecto dice que nació de datos de ciencias del deporte, por eso integra Intervals.icu, Endura y SweatStack, pero también funciona con tablas corrientes y documentos adjuntos."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos locales y dónde se ejecuta el código",
        "content": [
          "**BambooAI se conecta a Ollama y vLLM, pero sus preajustes por defecto usan proveedores en la nube.** Según el README, el preajuste `cost` por defecto necesita una clave de OpenRouter, y los preajustes `performance` y `max` también una clave de Anthropic.",
          "Un puesto es un rol de modelo, como Analyst o Reviewer, y cada puesto puede usar un proveedor distinto. El README muestra una configuración de Ollama para el Analyst con una ventana de contexto de al menos 32.768 tokens; su configuración de vLLM probada sirve un modelo de 27B en 8 bits en una sola GPU de 48 GB. Dónde se ejecuta el código es un ajuste distinto de dónde corre el modelo."
        ],
        "columns": [
          "Parte",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Parte": "Modelos de los preajustes por defecto",
            "Dónde se ejecuta": "El proveedor en la nube configurado"
          },
          {
            "Parte": "Modelos en Ollama o vLLM",
            "Dónde se ejecuta": "Tu equipo o el servidor que indiques"
          },
          {
            "Parte": "Modelos de Ollama cloud",
            "Dónde se ejecuta": "Servicio de Ollama, con tu cuenta"
          },
          {
            "Parte": "Puesto de búsqueda web",
            "Dónde se ejecuta": "OpenRouter por defecto; se puede desactivar"
          },
          {
            "Parte": "Código Python generado",
            "Dónde se ejecuta": "Contenedor Docker o proceso local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El README afirma que ejecución local no es lo mismo que inferencia local: con modelos remotos, las solicitudes pueden incluir descripciones de los datos, código y salidas.** PromptQuorum no inspeccionó el tráfico de red ni ejecutó la app."
        ],
        "items": [
          "Las claves de los proveedores se leen de `~/bambooai/.env`; las credenciales de integraciones, como las claves de API de Intervals.icu, se guardan cifradas en la base de datos de la carpeta de trabajo (README).",
          "El servidor web escucha por defecto en 127.0.0.1; `--host 0.0.0.0` lo expone en todas las interfaces, y el README indica restringir el ejecutor a hosts de confianza.",
          "El código escrito por el modelo se ejecuta en tu equipo: en un contenedor Docker por defecto, o en un subproceso local sin aislamiento en contenedor.",
          "La búsqueda web está disponible siempre que el proveedor del puesto de búsqueda tenga una clave; `WEB_SEARCH_MODE=off` la desactiva (README).",
          "La versión alojada en bambooai.org ejecuta el analista como servicio; PromptQuorum no encontró política de privacidad ni condiciones de uso para ella."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI frente a las alternativas",
        "content": [
          "Estas opciones cubren parte del mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "BambooAI",
            "Elígela si": "Quieres un analista de IA que conserve su código y repita sus cifras",
            "Precio": "Gratis; alojada, pago por uso"
          },
          {
            "Herramienta": "[TaskWeaver](/es/power-local-llm/taskweaver-review)",
            "Elígela si": "Quieres un framework de agentes basado en código que amplíes tú",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
            "Elígela si": "Quieres un modelo de chat que ejecute código en tu equipo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[dux](/es/power-local-llm/dux-review)",
            "Elígela si": "Quieres una app de escritorio con DuckDB y un modelo local para tus archivos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿BambooAI es gratis?",
            "a": "El software tiene licencia MIT y se puede autoalojar gratis; el proveedor de modelos lo pagas tú. La versión alojada, según su web, se puede probar gratis con modelos abiertos (20 consultas al mes), y los modelos más potentes y más capacidad de cómputo se pagan por uso."
          },
          {
            "q": "¿Necesita Docker?",
            "a": "Por defecto sí: el código escrito por el modelo se ejecuta en un ejecutor Docker. `bambooai serve --compute local` lo ejecuta en un subproceso local, sin aislamiento en contenedor."
          },
          {
            "q": "¿Puede funcionar solo en mi propio equipo?",
            "a": "El README admite Ollama y vLLM en los puestos de modelo y dice que, con todos los puestos en un modelo alojado localmente, las solicitudes se quedan en tu red. Ollama cloud, la búsqueda web y las integraciones de datos externas siguen contactando con sus propios servicios."
          },
          {
            "q": "¿Qué pasó con BambooAI 1.x?",
            "a": "La versión 2 sustituyó a la biblioteca de Python. Las versiones 1.x siguen instalables con `pip install \"bambooai<2\"` y su código está en la rama v1."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "BambooAI encaja con analistas y desarrolladores que quieren ver y repetir cada paso detrás de una cifra generada por IA y que pueden manejar Python, Docker y un proveedor de modelos o un servidor de modelos local.",
          "Las reservas: los preajustes por defecto envían datos a proveedores en la nube, la instalación exige Docker y claves de proveedor, el modo de proceso local no aísla en contenedor, no se encontró política de privacidad para la versión alojada y PromptQuorum no ejecutó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/pgalko/BambooAI) — funciones, instalación, modelos, ejecución del código y tratamiento de datos.",
          "[Sitio web de BambooAI](https://bambooai.org) — descripción del producto y línea de precio de la versión alojada.",
          "[BambooAI 2.11.0 en PyPI](https://pypi.org/project/bambooai/2.11.0/) — versión y fecha de subida.",
          "[Debates de GitHub](https://github.com/pgalko/BambooAI/discussions) — contacto con el mantenedor y comunidad."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de TaskWeaver](/es/power-local-llm/taskweaver-review) — un framework de agentes basado en código.",
          "[Análisis de dux](/es/power-local-llm/dux-review) — una app de escritorio con DuckDB y un modelo local.",
          "[Análisis de AIPOCH Open-Science](/es/power-local-llm/aipoch-open-science-review) — un banco de trabajo que registra la procedencia.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-fr.webp",
    "title": "BambooAI : analyse de données vérifiable avec modèles locaux",
    "seoTitle": "BambooAI : analyse de données IA vérifiable, open source",
    "intro": "BambooAI est un atelier open source d’analyse de données : vous importez un tableau, posez une question, et un analyste IA écrit et exécute du Python pas à pas, conserve chaque cellule et rejoue les chiffres cités dans une session neuve. Vous choisissez les modèles, y compris Ollama ou vLLM sur votre propre matériel. Ce test couvre l’installation, les modèles locaux, l’endroit où le code s’exécute et ce qui quitte votre ordinateur.",
    "metaDescription": "BambooAI est un atelier d’analyse sous licence MIT : un analyste IA exécute Python dans Docker, rejoue ses chiffres et accepte les modèles locaux.",
    "twitterDescription": "Test de BambooAI : atelier open source d’analyse de données par IA avec trace du code, vérification par rejeu et Ollama ou vLLM. Sources vérifiées, non testé en conditions réelles.",
    "audience": "Analystes, chercheurs et développeurs qui veulent vérifier comment une IA est arrivée à ses chiffres et qui savent utiliser Python, Docker et un fournisseur de modèles ou un serveur de modèles local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "test bambooai",
      "bambooai",
      "analyse de données par ia",
      "analyse de données ia vérifiable",
      "ia locale analyse de données"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI est un atelier open source où un analyste IA explore un jeu de données en Python et conserve le code, les sorties et une vérification par rejeu derrière chaque chiffre.** Il fonctionne comme une application web locale et, selon le README, ses modèles peuvent être servis par Ollama ou vLLM ; avec des modèles distants, les requêtes peuvent contenir des descriptions des données, du code et des sorties. Ce test repose sur le README et le site, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "BambooAI peut-il utiliser un modèle local ?",
        "answer": "Oui, selon le README : chaque poste de modèle peut utiliser Ollama ou vLLM, mais les préréglages par défaut passent par des fournisseurs cloud.",
        "bullets": [
          "Licence MIT ; l’application auto-hébergée est gratuite, les fournisseurs de modèles facturent à part.",
          "Exige Python 3.11 ou plus récent et Docker pour l’exécuteur de code par défaut, ou un mode de processus local sans isolation.",
          "Une version hébergée sur bambooai.org est gratuite à l’essai avec des modèles ouverts, 20 requêtes par mois, selon le site."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir BambooAI",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "Modèles locaux et code",
        "anchor": "local-models"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI est un atelier open source où un analyste IA écrit et exécute du Python sur vos données, conserve chaque étape et rejoue les résultats cités dans une session neuve pour vérifier qu’ils se reproduisent."
          },
          {
            "type": "plain-terms",
            "text": "Vous importez un fichier CSV, Parquet, JSON ou Excel et posez une question ; l’analyste travaille cellule par cellule, et chaque chiffre du rapport renvoie au code qui l’a produit."
          }
        ],
        "items": [
          "La version 2.11.0 est sortie le 9 décembre 2026 ; la version 2 a remplacé l’ancienne bibliothèque Python.",
          "Les modes Quick, Deep et Adaptive règlent l’effort ; Adaptive ajoute un modèle relecteur distinct.",
          "Les modèles viennent d’OpenRouter, d’Anthropic et d’autres fournisseurs, ou d’Ollama et de vLLM.",
          "Le code s’exécute par défaut dans un conteneur Docker ; le mode de processus local n’isole pas en conteneur.",
          "Une version hébergée existe sur bambooai.org."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir BambooAI",
        "content": [
          "**Installez-le avec `pip install bambooai`, lancez `bambooai serve`, ajoutez la clé de votre fournisseur de modèles dans `~/bambooai/.env` et utilisez l’application dans le navigateur.** Il faut Python 3.11 ou plus récent et un Docker en marche (README) ; le premier démarrage construit l’image de l’exécuteur de code, ce qui peut prendre plusieurs minutes."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[bambooai.org](https://bambooai.org)"
          },
          {
            "Élément": "Code source",
            "Lien": "[pgalko/BambooAI sur GitHub](https://github.com/pgalko/BambooAI)"
          },
          {
            "Élément": "Paquet",
            "Lien": "[bambooai sur PyPI](https://pypi.org/project/bambooai/)"
          },
          {
            "Élément": "Discussions",
            "Lien": "[Discussions BambooAI sur GitHub](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "L’application s’ouvre par défaut sur 127.0.0.1:5001. `bambooai serve --compute local` se passe de Docker mais supprime l’isolation en conteneur. PromptQuorum n’a trouvé ni politique de confidentialité ni conditions d’utilisation sur bambooai.org ou bambooai.io lors de la vérification."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "BambooAI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "BambooAI": "2.11.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "BambooAI": "21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "BambooAI": "MIT"
          },
          {
            "Critère": "Plateforme",
            "BambooAI": "macOS, Windows, Linux (Python 3.11+, Docker)"
          },
          {
            "Critère": "Matériel",
            "BambooAI": "Non précisé ; dépend du modèle (exemple vLLM du README : un GPU de 48 Go)"
          },
          {
            "Critère": "Modèles",
            "BambooAI": "OpenRouter et autres API, Ollama, vLLM"
          },
          {
            "Critère": "Le code s’exécute dans",
            "BambooAI": "Conteneur Docker (par défaut) ou processus local"
          },
          {
            "Critère": "Prix",
            "BambooAI": "Gratuit (MIT) ; version hébergée à l’usage"
          },
          {
            "Critère": "Société",
            "BambooAI": "Aucune société citée ; un mainteneur crédité"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "Ce que fait BambooAI",
        "content": [
          "**BambooAI transforme une question sur vos données en une enquête Python enregistrée que vous pouvez examiner, contester et rejouer.** Un modèle analyste explore les données dans une session Python persistante, exécute une cellule à la fois et lit chaque résultat avant de choisir l’étape suivante ; les cellules en échec sont annulées mais restent visibles dans la trace.",
          "Selon le README, les chiffres du rapport sont reliés au code qui les a produits, une trace du code montre comment ils ont été obtenus et, à la fin, le code qui les soutient est rejoué dans un noyau neuf sur les données d’origine. Le README ajoute que reproduire un chiffre ne prouve pas que la méthode statistique était adaptée.",
          "Les modes Quick, Deep et Adaptive règlent l’effort accordé à une question. En mode Adaptive, un modèle relecteur distinct examine les preuves à intervalles, et un Pathfinder facultatif aide à formuler la question avant tout code. Les analyses terminées peuvent devenir des routines réutilisables.",
          "La version 2 a remplacé l’ancienne bibliothèque Python BambooAI ; la 1.x reste installable avec `pip install \"bambooai<2\"`. Le projet dit être né de données de science du sport, d’où ses intégrations Intervals.icu, Endura et SweatStack, mais il fonctionne aussi avec des tableaux ordinaires et des documents joints."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modèles locaux et lieu d’exécution du code",
        "content": [
          "**BambooAI se connecte à Ollama et à vLLM, mais ses préréglages par défaut passent par des fournisseurs cloud.** Dans le README, le préréglage `cost` par défaut demande une clé OpenRouter, et les préréglages `performance` et `max` aussi une clé Anthropic.",
          "Un poste est un rôle de modèle comme Analyst ou Reviewer, et chaque poste peut utiliser un autre fournisseur. Le README montre une configuration Ollama pour l’Analyst avec une fenêtre de contexte d’au moins 32 768 jetons ; sa configuration vLLM testée sert un modèle de 27 Md de paramètres en 8 bits sur un seul GPU de 48 Go. L’endroit où le code s’exécute est un réglage distinct de celui du modèle."
        ],
        "columns": [
          "Élément",
          "Où il s’exécute"
        ],
        "rows": [
          {
            "Élément": "Modèles des préréglages par défaut",
            "Où il s’exécute": "Le fournisseur cloud configuré"
          },
          {
            "Élément": "Modèles sur Ollama ou vLLM",
            "Où il s’exécute": "Votre machine ou le serveur indiqué"
          },
          {
            "Élément": "Modèles Ollama cloud",
            "Où il s’exécute": "Service d’Ollama, via votre compte"
          },
          {
            "Élément": "Poste de recherche web",
            "Où il s’exécute": "OpenRouter par défaut ; désactivable"
          },
          {
            "Élément": "Code Python généré",
            "Où il s’exécute": "Conteneur Docker ou processus local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le README précise que l’exécution locale n’est pas l’inférence locale : avec des modèles distants, les requêtes peuvent contenir des descriptions des données, du code et des sorties.** PromptQuorum n’a pas inspecté le trafic réseau ni exécuté l’application."
        ],
        "items": [
          "Les clés des fournisseurs sont lues dans `~/bambooai/.env` ; les identifiants d’intégration, comme les clés d’API d’Intervals.icu, sont stockés chiffrés dans la base du dossier de travail (README).",
          "Le serveur web écoute par défaut sur 127.0.0.1 ; `--host 0.0.0.0` l’expose sur toutes les interfaces, et le README demande de limiter l’exécuteur aux hôtes de confiance.",
          "Le code écrit par le modèle s’exécute sur votre ordinateur : dans un conteneur Docker par défaut, ou dans un sous-processus local sans isolation en conteneur.",
          "La recherche web est disponible dès que le fournisseur du poste de recherche a une clé ; `WEB_SEARCH_MODE=off` la désactive (README).",
          "La version hébergée sur bambooai.org exécute l’analyste comme service ; PromptQuorum n’a trouvé pour elle ni politique de confidentialité ni conditions d’utilisation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI face aux alternatives",
        "content": [
          "Ces outils couvrent une partie du même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "BambooAI",
            "À choisir si": "Vous voulez un analyste IA qui garde son code et rejoue ses chiffres",
            "Prix": "Gratuit ; hébergé à l’usage"
          },
          {
            "Outil": "[TaskWeaver](/fr/power-local-llm/taskweaver-review)",
            "À choisir si": "Vous voulez un framework d’agents orienté code que vous étendez vous-même",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
            "À choisir si": "Vous voulez un modèle de chat qui exécute du code sur votre ordinateur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[dux](/fr/power-local-llm/dux-review)",
            "À choisir si": "Vous voulez une appli de bureau DuckDB avec un modèle local pour vos fichiers",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "BambooAI est-il gratuit ?",
            "a": "Le logiciel est sous licence MIT et s’auto-héberge gratuitement ; vous payez votre fournisseur de modèles. La version hébergée est, selon son site, gratuite à l’essai avec des modèles ouverts (20 requêtes par mois), et les modèles plus puissants et la puissance de calcul supplémentaire sont facturés à l’usage."
          },
          {
            "q": "Faut-il Docker ?",
            "a": "Par défaut oui : le code écrit par le modèle s’exécute dans un exécuteur Docker. `bambooai serve --compute local` l’exécute dans un sous-processus local, sans isolation en conteneur."
          },
          {
            "q": "Peut-il tourner entièrement sur mon propre matériel ?",
            "a": "Le README prend en charge Ollama et vLLM pour les postes de modèle et indique qu’avec tous les postes sur un modèle hébergé localement, les requêtes restent sur votre réseau. Ollama cloud, la recherche web et les intégrations de données externes contactent toujours leurs propres services."
          },
          {
            "q": "Qu’est devenu BambooAI 1.x ?",
            "a": "La version 2 a remplacé la bibliothèque Python. Les versions 1.x restent installables avec `pip install \"bambooai<2\"` et leur code source est sur la branche v1."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "BambooAI convient aux analystes et aux développeurs qui veulent voir et rejouer chaque étape derrière un chiffre produit par une IA et qui savent utiliser Python, Docker et un fournisseur de modèles ou un serveur de modèles local.",
          "Les réserves : les préréglages par défaut envoient des données à des fournisseurs cloud, l’installation demande Docker et des clés de fournisseur, le mode de processus local n’isole pas en conteneur, aucune politique de confidentialité n’a été trouvée pour la version hébergée et PromptQuorum n’a pas exécuté l’application."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/pgalko/BambooAI) — fonctions, installation, modèles, exécution du code et traitement des données.",
          "[Site de BambooAI](https://bambooai.org) — présentation du produit et ligne tarifaire de la version hébergée.",
          "[BambooAI 2.11.0 sur PyPI](https://pypi.org/project/bambooai/2.11.0/) — version et date de mise en ligne.",
          "[Discussions GitHub](https://github.com/pgalko/BambooAI/discussions) — contact du mainteneur et communauté."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de TaskWeaver](/fr/power-local-llm/taskweaver-review) — un framework d’agents orienté code.",
          "[Test de dux](/fr/power-local-llm/dux-review) — une appli de bureau DuckDB avec un modèle local.",
          "[Test d’AIPOCH Open-Science](/fr/power-local-llm/aipoch-open-science-review) — un atelier de recherche qui consigne la provenance.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-ja.webp",
    "title": "BambooAIレビュー：ローカルモデル対応の検証できるデータ分析",
    "seoTitle": "BambooAI：検証できるAIデータ分析ツールのレビュー",
    "intro": "BambooAIはオープンソースのデータ分析ワークベンチです。表をアップロードして質問すると、AIアナリストがPythonを1ステップずつ書いて実行し、各セルを残し、引用した数値を新しいセッションで再実行します。モデルは自分で選べ、自分のマシン上のOllamaやvLLMも使えます。インストール、ローカルモデル、コードの実行場所、外部に出るデータを整理します。",
    "metaDescription": "BambooAIはMITライセンスのデータ分析ワークベンチ。AIアナリストがDocker内でPythonを実行し、数値を再実行で検証し、OllamaやvLLMのローカルモデルも使えます。",
    "twitterDescription": "BambooAIレビュー：コードの追跡、再実行による検証、OllamaやvLLM対応を備えたオープンソースのAIデータ分析ワークベンチ。情報源を確認済みで、実機テストは未実施です。",
    "audience": "AIが出した数値の根拠を確かめたく、Python、Docker、モデル提供元またはローカルのモデルサーバーを扱えるアナリスト、研究者、開発者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "bambooai レビュー",
      "bambooai",
      "AIデータ分析",
      "検証できるAIデータ分析",
      "ローカルAI データ分析"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAIは、AIアナリストがPythonでデータセットを調べ、すべての数値の背後にあるコード、出力、再実行による検証を残すオープンソースのワークベンチです。** ローカルのWebアプリとして動き、READMEによるとモデルはOllamaやvLLMで提供できますが、リモートのモデルではデータの説明、コード、出力がリクエストに含まれることがあります。このレビューはREADMEと公式サイトに基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "BambooAIでローカルモデルは使えますか？",
        "answer": "はい。READMEによると、各モデル枠でOllamaやvLLMを使えますが、既定のプリセットはクラウドの提供元を使います。",
        "bullets": [
          "MITライセンスで、セルフホスト版は無料です。モデル提供元は別料金です。",
          "既定のコード実行環境にはPython 3.11以降とDockerが必要で、分離のないローカルプロセスのモードもあります。",
          "公式サイトによると、bambooai.orgのホスト版はオープンモデルなら月20クエリまで無料で試せます。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "BambooAIの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "ローカルモデルとコード",
        "anchor": "local-models"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAIは、AIアナリストがあなたのデータにPythonを書いて実行し、各ステップを残し、引用した結果を新しいセッションで再実行して再現性を確かめるオープンソースのワークベンチです。"
          },
          {
            "type": "plain-terms",
            "text": "CSV、Parquet、JSON、Excelのファイルをアップロードして質問すると、アナリストがセルごとに作業し、レポートの各数値はそれを生んだコードにたどれます。"
          }
        ],
        "items": [
          "バージョン2.11.0は2026年12月9日に公開され、バージョン2が以前のPythonライブラリに置き換わりました。",
          "Quick、Deep、Adaptiveの各モードで作業量を選べ、Adaptiveでは別のレビュー用モデルが加わります。",
          "モデルはOpenRouter、Anthropicなどの提供元、またはOllamaとvLLMから使います。",
          "コードは既定でDockerコンテナ内で実行され、ローカルプロセスのモードにはコンテナによる分離がありません。",
          "bambooai.orgにホスト版があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "BambooAIの入手方法",
        "content": [
          "**`pip install bambooai`でインストールし、`bambooai serve`を実行し、モデル提供元のキーを`~/bambooai/.env`に追加して、ブラウザで使います。** Python 3.11以降と動作中のDockerが必要です（README）。初回起動ではコード実行用イメージをビルドするため、数分かかることがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[bambooai.org](https://bambooai.org)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのpgalko/BambooAI](https://github.com/pgalko/BambooAI)"
          },
          {
            "項目": "パッケージ",
            "リンク": "[PyPIのbambooai](https://pypi.org/project/bambooai/)"
          },
          {
            "項目": "ディスカッション",
            "リンク": "[GitHubのBambooAIディスカッション](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "アプリは既定で127.0.0.1:5001で開きます。`bambooai serve --compute local`はDockerを使いませんが、コンテナによる分離がなくなります。PromptQuorumが確認した時点では、bambooai.orgとbambooai.ioにプライバシーポリシーも利用規約も見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "BambooAI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "BambooAI": "2.11.0"
          },
          {
            "項目": "最終更新",
            "BambooAI": "2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "BambooAI": "MIT"
          },
          {
            "項目": "対応環境",
            "BambooAI": "macOS、Windows、Linux（Python 3.11以降、Docker）"
          },
          {
            "項目": "必要環境",
            "BambooAI": "記載なし。モデル次第（READMEのvLLM例は48 GBのGPU 1枚）"
          },
          {
            "項目": "モデル",
            "BambooAI": "OpenRouterなどのAPI、Ollama、vLLM"
          },
          {
            "項目": "コードの実行場所",
            "BambooAI": "Dockerコンテナ（既定）またはローカルプロセス"
          },
          {
            "項目": "料金",
            "BambooAI": "無料（MIT）。ホスト版は従量課金"
          },
          {
            "項目": "運営会社",
            "BambooAI": "会社名の記載なし。メンテナー1名を明記"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "BambooAIでできること",
        "content": [
          "**BambooAIは、データについての質問を、確認・検証・再実行できる記録付きのPython調査に変えます。** アナリストのモデルが永続するPythonセッションでデータを調べ、1セルずつ実行して結果を読んでから次の手を選びます。失敗したセルは元に戻されますが、記録には残ります。",
          "READMEによると、レポートの数値はそれを生んだコードと結び付けられ、コードの追跡で導出の過程を確認でき、最後に裏付けのコードが新しいカーネルで元のデータに対して再実行されます。READMEは、数値が再現できても統計手法が適切だったことの証明にはならないとも述べています。",
          "Quick、Deep、Adaptiveの各モードで、質問にかける作業量を選びます。Adaptiveでは別のレビュー用モデルが一定間隔で根拠を点検し、任意のPathfinderがコードを実行する前に質問の整理を手伝います。完了した分析は再利用できるルーチンにできます。",
          "バージョン2は以前のBambooAI Pythonライブラリに置き換わりましたが、1.xは`pip install \"bambooai<2\"`でインストールできます。プロジェクトによるとスポーツ科学のデータから生まれたため、Intervals.icu、Endura、SweatStackと連携しますが、一般的な表や添付文書にも使えます。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "ローカルモデルとコードの実行場所",
        "content": [
          "**BambooAIはOllamaとvLLMに接続できますが、既定のプリセットはクラウドの提供元を使います。** READMEでは、既定の`cost`プリセットにOpenRouterのキー、`performance`と`max`のプリセットにはAnthropicのキーも必要です。",
          "モデル枠はAnalystやReviewerなどの役割で、枠ごとに別の提供元を使えます。READMEにはAnalyst用のOllama設定があり、コンテキストウィンドウは32,768トークン以上を勧めています。動作確認済みのvLLM設定では、27Bのモデルを8ビットで48 GBのGPU 1枚から提供します。コードの実行場所は、モデルの動作場所とは別の設定です。"
        ],
        "columns": [
          "項目",
          "実行される場所"
        ],
        "rows": [
          {
            "項目": "既定プリセットのモデル",
            "実行される場所": "設定したクラウドの提供元"
          },
          {
            "項目": "OllamaやvLLM上のモデル",
            "実行される場所": "自分のマシンまたは指定したサーバー"
          },
          {
            "項目": "Ollamaクラウドのモデル",
            "実行される場所": "Ollamaのサービス（自分のアカウント経由）"
          },
          {
            "項目": "Web検索の枠",
            "実行される場所": "既定はOpenRouter。無効化できる"
          },
          {
            "項目": "生成されたPythonコード",
            "実行される場所": "Dockerコンテナまたはローカルプロセス"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**READMEは、ローカルで実行することとローカルで推論することは別だと述べています。リモートのモデルでは、データの説明、コード、出力がリクエストに含まれることがあります。** PromptQuorumは通信内容を確認しておらず、アプリも実行していません。"
        ],
        "items": [
          "提供元のキーは`~/bambooai/.env`から読み込まれ、Intervals.icuのAPIキーなど連携用の認証情報は作業フォルダーのデータベースに暗号化して保存されます（README）。",
          "Webサーバーは既定で127.0.0.1にバインドされ、`--host 0.0.0.0`ではすべてのインターフェースに公開されます。READMEは、実行環境を信頼できるホストに限るよう勧めています。",
          "モデルが書いたコードは自分のコンピューター上で動きます。既定ではDockerコンテナ内、そうでなければコンテナ分離のないローカルのサブプロセスです。",
          "Web検索は、検索枠の提供元にキーがあれば使え、`WEB_SEARCH_MODE=off`で無効にできます（README）。",
          "bambooai.orgのホスト版はアナリストをサービスとして動かします。PromptQuorumは、そのプライバシーポリシーも利用規約も見つけられませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAIと代替候補",
        "content": [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "BambooAI",
            "向いている場合": "コードを残し、数値を再実行で確かめるAIアナリストが欲しいとき",
            "料金": "無料。ホスト版は従量課金"
          },
          {
            "ツール": "[TaskWeaver](/ja/power-local-llm/taskweaver-review)",
            "向いている場合": "自分で拡張できるコード中心のエージェントフレームワークが欲しいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
            "向いている場合": "自分のPC上でコードを実行するチャットモデルが欲しいとき",
            "料金": "無料"
          },
          {
            "ツール": "[dux](/ja/power-local-llm/dux-review)",
            "向いている場合": "ファイルに使えるローカルモデル付きのDuckDBデスクトップアプリが欲しいとき",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "BambooAIは無料ですか？",
            "a": "ソフトウェアはMITライセンスで、セルフホストは無料です。モデル提供元には自分で支払います。公式サイトによると、ホスト版はオープンモデルなら月20クエリまで無料で試せ、より高性能なモデルや計算資源は従量課金です。"
          },
          {
            "q": "Dockerは必要ですか？",
            "a": "既定では必要です。モデルが書いたコードはDockerの実行環境で動きます。`bambooai serve --compute local`なら、コンテナ分離のないローカルのサブプロセスで実行します。"
          },
          {
            "q": "自分のハードウェアだけで動かせますか？",
            "a": "READMEはモデル枠にOllamaとvLLMを使えるとし、すべての枠をローカルでホストしたモデルにすれば、リクエストは自分のネットワーク内にとどまると述べています。Ollamaクラウド、Web検索、外部のデータ連携は、引き続きそれぞれのサービスに接続します。"
          },
          {
            "q": "BambooAI 1.xはどうなりましたか？",
            "a": "バージョン2がPythonライブラリに置き換わりました。1.xのリリースは`pip install \"bambooai<2\"`でインストールでき、ソースはv1ブランチにあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "BambooAIは、AIが出した数値の背後にある各ステップを見て再実行したく、Python、Docker、モデル提供元またはローカルのモデルサーバーを扱えるアナリストや開発者に向いています。",
          "留意点は、既定のプリセットがクラウドの提供元にデータを送ること、セットアップにDockerと提供元のキーが必要なこと、ローカルプロセスのモードにコンテナ分離がないこと、ホスト版のプライバシーポリシーが見つからなかったこと、そしてPromptQuorumがアプリを実行していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/pgalko/BambooAI) — 機能、インストール、モデル、コード実行、データの扱い。",
          "[BambooAIの公式サイト](https://bambooai.org) — 製品概要とホスト版の料金の記載。",
          "[PyPIのBambooAI 2.11.0](https://pypi.org/project/bambooai/2.11.0/) — バージョンとアップロード日。",
          "[GitHubディスカッション](https://github.com/pgalko/BambooAI/discussions) — メンテナーへの連絡とコミュニティ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[TaskWeaverのレビュー](/ja/power-local-llm/taskweaver-review) — コード中心のエージェントフレームワーク。",
          "[duxのレビュー](/ja/power-local-llm/dux-review) — ローカルモデル付きのDuckDBデスクトップアプリ。",
          "[AIPOCH Open-Scienceのレビュー](/ja/power-local-llm/aipoch-open-science-review) — 来歴を記録する研究ワークベンチ。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-zh.webp",
    "title": "BambooAI 评测：支持本地模型的可验证数据分析",
    "seoTitle": "BambooAI 评测：可验证的 AI 数据分析工作台与本地模型",
    "intro": "BambooAI 是一款开源的数据分析工作台：你上传表格并提出问题，AI 分析师会逐步编写并运行 Python，保留每个单元格，并在全新会话中重放引用的数字。模型由你选择，也可以在自己的硬件上使用 Ollama 或 vLLM。本文介绍安装、本地模型支持、代码在哪里运行，以及哪些数据会离开你的电脑。",
    "metaDescription": "BambooAI 是 MIT 许可的数据分析工作台：AI 分析师在 Docker 中运行 Python，重放结果以验证数字，也可使用 Ollama 或 vLLM 本地模型。",
    "twitterDescription": "BambooAI 评测：开源 AI 数据分析工作台，提供代码追溯、重放验证，支持 Ollama 和 vLLM。已核对来源，未做实机测试。",
    "audience": "想核查 AI 如何得出数字、并能使用 Python、Docker 以及模型服务商或本地模型服务器的分析师、研究人员和开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "bambooai 评测",
      "bambooai",
      "AI 数据分析",
      "可验证 AI 数据分析",
      "本地 AI 数据分析"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI 是一款开源工作台，AI 分析师在其中用 Python 探查数据集，并为每个数字保留代码、输出和重放验证。** 它以本地网页应用的方式运行，据 README，模型可以通过 Ollama 或 vLLM 提供；使用远程模型时，请求可能包含数据集描述、代码和输出。本文基于 README 和官网，没有做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "BambooAI 可以使用本地模型吗？",
        "answer": "可以。据 README，每个模型席位都可使用 Ollama 或 vLLM，但默认预设使用云服务商。",
        "bullets": [
          "MIT 许可；自托管版免费，模型服务商另行收费。",
          "默认的代码执行器需要 Python 3.11 或更高版本和 Docker，也有不做隔离的本地进程模式。",
          "据官网，bambooai.org 的托管版用开放模型每月可免费试用 20 次查询。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 BambooAI",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "本地模型与代码",
        "anchor": "local-models"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI 是一款开源工作台：AI 分析师在你的数据上编写并运行 Python，保留每一步，并在全新会话中重放引用的结果，以检查能否复现。"
          },
          {
            "type": "plain-terms",
            "text": "你上传 CSV、Parquet、JSON 或 Excel 文件并提出问题；分析师逐个单元格工作，报告中的每个数字都能追溯到产生它的代码。"
          }
        ],
        "items": [
          "2.11.0 版于 2026年12月9日 发布；第 2 版取代了早期的 Python 库。",
          "Quick、Deep 和 Adaptive 模式决定投入的力度；Adaptive 会增加一个独立的审阅模型。",
          "模型来自 OpenRouter、Anthropic 等服务商，或 Ollama 和 vLLM。",
          "代码默认在 Docker 容器中运行；本地进程模式没有容器隔离。",
          "bambooai.org 提供托管版。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 BambooAI",
        "content": [
          "**用 `pip install bambooai` 安装，运行 `bambooai serve`，把模型服务商的密钥加入 `~/bambooai/.env`，然后在浏览器中使用。** 需要 Python 3.11 或更高版本和已运行的 Docker（README）；首次启动会构建代码执行器镜像，可能需要几分钟。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[bambooai.org](https://bambooai.org)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 pgalko/BambooAI](https://github.com/pgalko/BambooAI)"
          },
          {
            "项目": "软件包",
            "链接": "[PyPI 上的 bambooai](https://pypi.org/project/bambooai/)"
          },
          {
            "项目": "讨论区",
            "链接": "[BambooAI GitHub 讨论区](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "应用默认在 127.0.0.1:5001 打开。`bambooai serve --compute local` 不使用 Docker，但会失去容器隔离。PromptQuorum 检查时，在 bambooai.org 和 bambooai.io 上都没有找到隐私政策或服务条款页面。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "BambooAI"
        ],
        "rows": [
          {
            "项目": "版本",
            "BambooAI": "2.11.0"
          },
          {
            "项目": "最后更新",
            "BambooAI": "2026年12月21日"
          },
          {
            "项目": "许可证",
            "BambooAI": "MIT"
          },
          {
            "项目": "平台",
            "BambooAI": "macOS、Windows、Linux（Python 3.11+、Docker）"
          },
          {
            "项目": "硬件",
            "BambooAI": "未说明；取决于模型（README 的 vLLM 示例：一块 48 GB GPU）"
          },
          {
            "项目": "模型",
            "BambooAI": "OpenRouter 等 API、Ollama、vLLM"
          },
          {
            "项目": "代码运行位置",
            "BambooAI": "Docker 容器（默认）或本地进程"
          },
          {
            "项目": "价格",
            "BambooAI": "免费（MIT）；托管版按用量付费"
          },
          {
            "项目": "公司",
            "BambooAI": "未提及公司；署名一位维护者"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "BambooAI 的功能",
        "content": [
          "**BambooAI 把关于数据的问题变成一次有记录的 Python 调查，你可以检查、质疑并重放。** 分析师模型在持久的 Python 会话中探查数据，每次运行一个单元格，读完结果再决定下一步；失败的单元格会被回滚，但仍留在记录中。",
          "据 README，报告中的数字与产生它们的代码相关联，代码追溯显示它们是如何得出的，最后支撑结果的代码会在全新内核中针对原始数据重新运行。README 还指出，数字能复现并不能证明统计方法恰当。",
          "Quick、Deep 和 Adaptive 模式决定一个问题获得多大的投入。在 Adaptive 模式下，一个独立的审阅模型会定期检查证据，可选的 Pathfinder 则在运行任何代码前帮助厘清问题。完成的分析可以变成可复用的例程。",
          "第 2 版取代了早期的 BambooAI Python 库；1.x 仍可用 `pip install \"bambooai<2\"` 安装。项目称它源于运动科学数据，因此集成了 Intervals.icu、Endura 和 SweatStack，但也适用于普通表格和附加文档。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "本地模型与代码运行位置",
        "content": [
          "**BambooAI 可连接 Ollama 和 vLLM，但默认预设使用云服务商。** 在 README 中，默认的 `cost` 预设需要 OpenRouter 密钥，`performance` 和 `max` 预设还需要 Anthropic 密钥。",
          "席位是模型的角色，如 Analyst 或 Reviewer，每个席位可使用不同的服务商。README 给出了 Analyst 使用 Ollama 的配置，建议上下文窗口至少 32,768 个 token；其测试过的 vLLM 配置在一块 48 GB GPU 上以 8 位提供一个 27B 模型。代码在哪里运行，与模型在哪里运行是两项独立的设置。"
        ],
        "columns": [
          "部分",
          "运行位置"
        ],
        "rows": [
          {
            "部分": "默认预设中的模型",
            "运行位置": "你配置的云服务商"
          },
          {
            "部分": "Ollama 或 vLLM 上的模型",
            "运行位置": "你的电脑或你设定的服务器"
          },
          {
            "部分": "Ollama 云端模型",
            "运行位置": "Ollama 的服务，通过你的账号"
          },
          {
            "部分": "网页搜索席位",
            "运行位置": "默认 OpenRouter；可关闭"
          },
          {
            "部分": "生成的 Python 代码",
            "运行位置": "Docker 容器或本地进程"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**README 明确说明，本地执行不等于本地推理：使用远程模型时，请求可能包含数据集描述、代码和输出。** PromptQuorum 没有检查网络流量，也没有运行该应用。"
        ],
        "items": [
          "服务商密钥从 `~/bambooai/.env` 读取；Intervals.icu API 密钥等集成凭据加密保存在工作文件夹的数据库中（README）。",
          "Web 服务器默认绑定 127.0.0.1；`--host 0.0.0.0` 会向所有网络接口开放，README 建议把执行器限制在受信任的主机。",
          "模型编写的代码在你的电脑上运行：默认在 Docker 容器中，否则在没有容器隔离的本地子进程中。",
          "只要搜索席位的服务商有密钥，就可以使用网页搜索；设置 `WEB_SEARCH_MODE=off` 可关闭（README）。",
          "bambooai.org 的托管版把分析师作为服务运行；PromptQuorum 没有找到它的隐私政策或服务条款。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI 与同类工具",
        "content": [
          "这些工具覆盖相近领域的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "BambooAI",
            "适合场景": "想要一个保留代码并重放数字的 AI 分析师",
            "价格": "免费；托管版按用量付费"
          },
          {
            "工具": "[TaskWeaver](/zh/power-local-llm/taskweaver-review)",
            "适合场景": "想要可自行扩展的以代码为中心的智能体框架",
            "价格": "免费"
          },
          {
            "工具": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
            "适合场景": "想要在自己电脑上运行代码的聊天模型",
            "价格": "免费"
          },
          {
            "工具": "[dux](/zh/power-local-llm/dux-review)",
            "适合场景": "想要带本地模型、可处理文件的 DuckDB 桌面应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "BambooAI 免费吗？",
            "a": "软件采用 MIT 许可，可免费自托管；模型服务商的费用自行承担。据官网，托管版用开放模型每月可免费试用 20 次查询，更强的模型和更多算力按用量付费。"
          },
          {
            "q": "需要 Docker 吗？",
            "a": "默认需要：模型编写的代码在 Docker 执行器中运行。`bambooai serve --compute local` 则在没有容器隔离的本地子进程中运行。"
          },
          {
            "q": "能完全在自己的硬件上运行吗？",
            "a": "README 支持把 Ollama 和 vLLM 用于模型席位，并称当每个席位都使用本地托管的模型时，请求会留在你的网络内。Ollama 云端、网页搜索和外部数据集成仍会联系各自的服务。"
          },
          {
            "q": "BambooAI 1.x 怎么样了？",
            "a": "第 2 版取代了 Python 库。1.x 版本仍可用 `pip install \"bambooai<2\"` 安装，源码在 v1 分支。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "BambooAI 适合想查看并重放 AI 所得数字背后每一步的分析师和开发者，前提是能使用 Python、Docker 以及模型服务商或本地模型服务器。",
          "需要注意的是：默认预设会把数据发送给云服务商，安装需要 Docker 和服务商密钥，本地进程模式没有容器隔离，托管版没有找到隐私政策，而且 PromptQuorum 没有运行过该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/pgalko/BambooAI) — 功能、安装、模型、代码执行和数据处理。",
          "[BambooAI 官网](https://bambooai.org) — 产品介绍和托管版的价格说明。",
          "[PyPI 上的 BambooAI 2.11.0](https://pypi.org/project/bambooai/2.11.0/) — 版本和上传日期。",
          "[GitHub 讨论区](https://github.com/pgalko/BambooAI/discussions) — 联系维护者和社区。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[TaskWeaver 评测](/zh/power-local-llm/taskweaver-review) — 以代码为中心的智能体框架。",
          "[dux 评测](/zh/power-local-llm/dux-review) — 带本地模型的 DuckDB 桌面应用。",
          "[AIPOCH Open-Science 评测](/zh/power-local-llm/aipoch-open-science-review) — 记录溯源的科研工作台。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-pt.webp",
    "title": "BambooAI: análise de dados verificável com modelos locais",
    "seoTitle": "BambooAI: análise de dados com IA verificável e aberta",
    "intro": "O BambooAI é uma bancada de código aberto para analisar dados: você envia uma tabela, faz uma pergunta e um analista de IA escreve e executa Python passo a passo, guarda cada célula e repete os números citados em uma sessão nova. Você escolhe os modelos, inclusive Ollama ou vLLM no seu próprio hardware. Esta análise cobre a instalação, o suporte a modelos locais, onde o código roda e o que sai do seu computador.",
    "metaDescription": "O BambooAI é uma bancada de análise de dados com licença MIT: um analista de IA executa Python no Docker, repete seus números e aceita modelos locais.",
    "twitterDescription": "Análise do BambooAI: bancada de código aberto para análise de dados com IA, com rastro de código, verificação por repetição e Ollama ou vLLM. Fontes verificadas, sem teste prático.",
    "audience": "Analistas, pesquisadores e desenvolvedores que querem conferir como uma IA chegou aos seus números e que sabem usar Python, Docker e um provedor de modelos ou um servidor de modelos local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "análise bambooai",
      "bambooai",
      "análise de dados com ia",
      "análise de dados verificável com ia",
      "ia local análise de dados"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O BambooAI é uma bancada de código aberto em que um analista de IA investiga um conjunto de dados em Python e guarda o código, as saídas e uma verificação por repetição por trás de cada número.** Ele roda como aplicativo web local e, segundo o README, seus modelos podem ser servidos pelo Ollama ou pelo vLLM; com modelos remotos, as requisições podem incluir descrições dos dados, código e saídas. Esta análise se baseia no README e no site, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O BambooAI pode usar um modelo local?",
        "answer": "Sim, segundo o README: cada posição de modelo pode usar Ollama ou vLLM, mas as predefinições padrão usam provedores na nuvem.",
        "bullets": [
          "Licença MIT; o app auto-hospedado é gratuito e os provedores de modelos cobram à parte.",
          "Exige Python 3.11 ou mais recente e Docker para o executor de código padrão, ou um modo de processo local sem isolamento.",
          "Uma versão hospedada em bambooai.org pode ser testada de graça com modelos abertos, 20 consultas por mês, segundo o site."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o BambooAI",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "Modelos locais e código",
        "anchor": "local-models"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O BambooAI é uma bancada de código aberto em que um analista de IA escreve e executa Python sobre seus dados, guarda cada passo e repete os resultados citados em uma sessão nova para verificar se eles se reproduzem."
          },
          {
            "type": "plain-terms",
            "text": "Você envia um arquivo CSV, Parquet, JSON ou Excel e faz uma pergunta; o analista trabalha célula a célula, e cada número do relatório leva ao código que o produziu."
          }
        ],
        "items": [
          "A versão 2.11.0 saiu em 9 de dezembro de 2026; a versão 2 substituiu a biblioteca Python anterior.",
          "Os modos Quick, Deep e Adaptive definem o esforço; o Adaptive acrescenta um modelo revisor separado.",
          "Os modelos vêm do OpenRouter, da Anthropic e de outros provedores, ou do Ollama e do vLLM.",
          "O código roda por padrão em um contêiner Docker; o modo de processo local não isola em contêiner.",
          "Existe uma versão hospedada em bambooai.org."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o BambooAI",
        "content": [
          "**Instale com `pip install bambooai`, execute `bambooai serve`, adicione a chave do seu provedor de modelos em `~/bambooai/.env` e use o app no navegador.** É preciso Python 3.11 ou mais recente e o Docker em execução (README); a primeira inicialização constrói a imagem do executor de código, o que pode levar vários minutos."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[bambooai.org](https://bambooai.org)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[pgalko/BambooAI no GitHub](https://github.com/pgalko/BambooAI)"
          },
          {
            "Item": "Pacote",
            "Link": "[bambooai no PyPI](https://pypi.org/project/bambooai/)"
          },
          {
            "Item": "Discussões",
            "Link": "[Discussões do BambooAI no GitHub](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "O app abre por padrão em 127.0.0.1:5001. `bambooai serve --compute local` dispensa o Docker, mas remove o isolamento em contêiner. A PromptQuorum não encontrou política de privacidade nem termos de uso em bambooai.org ou bambooai.io na verificação."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "BambooAI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "BambooAI": "2.11.0"
          },
          {
            "Atributo": "Última atualização",
            "BambooAI": "21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "BambooAI": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "BambooAI": "macOS, Windows, Linux (Python 3.11+, Docker)"
          },
          {
            "Atributo": "Hardware",
            "BambooAI": "Não informado; depende do modelo (exemplo vLLM do README: uma GPU de 48 GB)"
          },
          {
            "Atributo": "Modelos",
            "BambooAI": "OpenRouter e outras APIs, Ollama, vLLM"
          },
          {
            "Atributo": "O código roda em",
            "BambooAI": "Contêiner Docker (padrão) ou processo local"
          },
          {
            "Atributo": "Preço",
            "BambooAI": "Grátis (MIT); versão hospedada paga por uso"
          },
          {
            "Atributo": "Empresa",
            "BambooAI": "Nenhuma empresa citada; um mantenedor creditado"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "O que o BambooAI faz",
        "content": [
          "**O BambooAI transforma uma pergunta sobre seus dados em uma investigação em Python registrada, que você pode inspecionar, questionar e repetir.** Um modelo analista explora os dados em uma sessão Python persistente, executa uma célula por vez e lê cada resultado antes de escolher o próximo passo; células com falha são revertidas, mas continuam visíveis no registro.",
          "Segundo o README, os números do relatório são ligados ao código que os produziu, um rastro de código mostra como foram obtidos e, no fim, o código de apoio é executado de novo em um kernel novo sobre os dados originais. O README acrescenta que reproduzir um número não prova que o método estatístico era adequado.",
          "Os modos Quick, Deep e Adaptive definem quanto esforço uma pergunta recebe. No Adaptive, um modelo revisor separado confere as evidências em intervalos, e um Pathfinder opcional ajuda a formular a pergunta antes de qualquer código. Análises concluídas podem virar rotinas reutilizáveis.",
          "A versão 2 substituiu a biblioteca Python anterior do BambooAI; a 1.x continua instalável com `pip install \"bambooai<2\"`. O projeto diz que nasceu de dados de ciência do esporte, por isso integra Intervals.icu, Endura e SweatStack, mas também funciona com tabelas comuns e documentos anexados."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos locais e onde o código roda",
        "content": [
          "**O BambooAI se conecta ao Ollama e ao vLLM, mas suas predefinições padrão usam provedores na nuvem.** No README, a predefinição `cost` padrão precisa de uma chave do OpenRouter, e as predefinições `performance` e `max` também de uma chave da Anthropic.",
          "Uma posição é um papel de modelo, como Analyst ou Reviewer, e cada posição pode usar um provedor diferente. O README mostra uma configuração do Ollama para o Analyst com janela de contexto de pelo menos 32.768 tokens; sua configuração de vLLM testada serve um modelo de 27B em 8 bits em uma única GPU de 48 GB. Onde o código roda é uma configuração separada de onde o modelo roda."
        ],
        "columns": [
          "Parte",
          "Onde roda"
        ],
        "rows": [
          {
            "Parte": "Modelos das predefinições padrão",
            "Onde roda": "O provedor de nuvem configurado"
          },
          {
            "Parte": "Modelos no Ollama ou vLLM",
            "Onde roda": "Seu computador ou o servidor indicado"
          },
          {
            "Parte": "Modelos do Ollama cloud",
            "Onde roda": "Serviço do Ollama, pela sua conta"
          },
          {
            "Parte": "Posição de busca na web",
            "Onde roda": "OpenRouter por padrão; pode ser desativada"
          },
          {
            "Parte": "Código Python gerado",
            "Onde roda": "Contêiner Docker ou processo local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O README afirma que execução local não é o mesmo que inferência local: com modelos remotos, as requisições podem incluir descrições dos dados, código e saídas.** A PromptQuorum não inspecionou o tráfego de rede nem executou o app."
        ],
        "items": [
          "As chaves dos provedores são lidas de `~/bambooai/.env`; credenciais de integrações, como as chaves de API do Intervals.icu, ficam criptografadas no banco de dados da pasta de trabalho (README).",
          "O servidor web escuta por padrão em 127.0.0.1; `--host 0.0.0.0` o expõe em todas as interfaces, e o README orienta restringir o executor a hosts confiáveis.",
          "O código escrito pelo modelo roda no seu computador: em um contêiner Docker por padrão, ou em um subprocesso local sem isolamento em contêiner.",
          "A busca na web fica disponível sempre que o provedor da posição de busca tem uma chave; `WEB_SEARCH_MODE=off` a desativa (README).",
          "A versão hospedada em bambooai.org executa o analista como serviço; a PromptQuorum não encontrou política de privacidade nem termos de uso para ela."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI e as alternativas",
        "content": [
          "Estas opções cobrem parte do mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "BambooAI",
            "Escolha se": "Você quer um analista de IA que guarde seu código e repita seus números",
            "Preço": "Grátis; hospedado, pago por uso"
          },
          {
            "Ferramenta": "[TaskWeaver](/pt/power-local-llm/taskweaver-review)",
            "Escolha se": "Você quer um framework de agentes centrado em código que você mesmo estende",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
            "Escolha se": "Você quer um modelo de chat que execute código no seu computador",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[dux](/pt/power-local-llm/dux-review)",
            "Escolha se": "Você quer um app de desktop com DuckDB e um modelo local para seus arquivos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O BambooAI é gratuito?",
            "a": "O software tem licença MIT e pode ser auto-hospedado de graça; o provedor de modelos você paga. A versão hospedada, segundo o site, pode ser testada de graça com modelos abertos (20 consultas por mês), e modelos mais fortes e mais capacidade de processamento são pagos por uso."
          },
          {
            "q": "Precisa de Docker?",
            "a": "Por padrão, sim: o código escrito pelo modelo roda em um executor Docker. `bambooai serve --compute local` o executa em um subprocesso local, sem isolamento em contêiner."
          },
          {
            "q": "Dá para rodar tudo no meu próprio hardware?",
            "a": "O README aceita Ollama e vLLM nas posições de modelo e diz que, com todas as posições em um modelo hospedado localmente, as requisições ficam na sua rede. O Ollama cloud, a busca na web e as integrações de dados externas continuam contatando seus próprios serviços."
          },
          {
            "q": "O que aconteceu com o BambooAI 1.x?",
            "a": "A versão 2 substituiu a biblioteca Python. As versões 1.x continuam instaláveis com `pip install \"bambooai<2\"` e o código-fonte delas está no branch v1."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O BambooAI combina com analistas e desenvolvedores que querem ver e repetir cada passo por trás de um número gerado por IA e que sabem usar Python, Docker e um provedor de modelos ou um servidor de modelos local.",
          "As ressalvas: as predefinições padrão enviam dados a provedores na nuvem, a instalação exige Docker e chaves de provedor, o modo de processo local não isola em contêiner, não foi encontrada política de privacidade para a versão hospedada e a PromptQuorum não executou o app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/pgalko/BambooAI) — recursos, instalação, modelos, execução do código e tratamento de dados.",
          "[Site do BambooAI](https://bambooai.org) — visão geral do produto e linha de preço da versão hospedada.",
          "[BambooAI 2.11.0 no PyPI](https://pypi.org/project/bambooai/2.11.0/) — versão e data de envio.",
          "[Discussões no GitHub](https://github.com/pgalko/BambooAI/discussions) — contato com o mantenedor e comunidade."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do TaskWeaver](/pt/power-local-llm/taskweaver-review) — um framework de agentes centrado em código.",
          "[Análise do dux](/pt/power-local-llm/dux-review) — um app de desktop com DuckDB e um modelo local.",
          "[Análise do AIPOCH Open-Science](/pt/power-local-llm/aipoch-open-science-review) — uma bancada de pesquisa que registra a proveniência.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-ar.webp",
    "title": "مراجعة BambooAI: تحليل بيانات قابل للتحقق يدعم النماذج المحلية",
    "seoTitle": "مراجعة BambooAI: منصة تحليل بيانات قابلة للتحقق والتتبع",
    "intro": "BambooAI منصة مفتوحة المصدر لتحليل البيانات: ترفع جدولًا وتطرح سؤالًا، فيكتب محلل ذكاء اصطناعي شيفرة Python وينفّذها خطوة بخطوة، ويحتفظ بكل خلية، ويعيد تشغيل الأرقام المذكورة في جلسة جديدة. تختار النماذج بنفسك، ومنها Ollama أو vLLM على جهازك. تغطي هذه المراجعة التثبيت، ودعم النماذج المحلية، ومكان تشغيل الشيفرة، وما يغادر حاسوبك.",
    "metaDescription": "BambooAI منصة تحليل بيانات برخصة MIT: محلل ذكاء اصطناعي ينفّذ Python داخل Docker ويعيد تشغيل أرقامه ويدعم نماذج Ollama وvLLM المحلية على جهازك.",
    "twitterDescription": "مراجعة BambooAI: منصة مفتوحة المصدر لتحليل البيانات بالذكاء الاصطناعي مع تتبّع الشيفرة والتحقق بإعادة التشغيل ودعم Ollama وvLLM. المصادر مراجعة ولم تُجرَّب عمليًا.",
    "audience": "المحللون والباحثون والمطورون الذين يريدون التحقق من كيفية وصول الذكاء الاصطناعي إلى أرقامه، ويمكنهم استخدام Python وDocker ومزوّد نماذج أو خادم نماذج محلي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "مراجعة bambooai",
      "bambooai",
      "تحليل البيانات بالذكاء الاصطناعي",
      "تحليل بيانات قابل للتحقق",
      "الذكاء الاصطناعي المحلي لتحليل البيانات"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI منصة مفتوحة المصدر يفحص فيها محلل ذكاء اصطناعي مجموعة بيانات بلغة Python ويحتفظ بالشيفرة والمخرجات وفحص إعادة التشغيل وراء كل رقم.** تعمل كتطبيق ويب محلي، وبحسب README يمكن تشغيل نماذجها عبر Ollama أو vLLM؛ أما مع النماذج البعيدة فقد تتضمن الطلبات أوصاف البيانات والشيفرة والمخرجات. تستند هذه المراجعة إلى README والموقع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع BambooAI استخدام نموذج محلي؟",
        "answer": "نعم، بحسب README: يمكن لكل مقعد نموذج استخدام Ollama أو vLLM، لكن الإعدادات المسبقة الافتراضية تستخدم مزوّدي السحابة.",
        "bullets": [
          "رخصة MIT؛ النسخة المستضافة ذاتيًا مجانية، ويتقاضى مزوّدو النماذج أجرًا منفصلًا.",
          "يتطلب Python 3.11 أو أحدث وDocker لمنفّذ الشيفرة الافتراضي، أو وضع عملية محلية بلا عزل.",
          "بحسب الموقع، يمكن تجربة النسخة المستضافة على bambooai.org مجانًا مع النماذج المفتوحة بواقع 20 استعلامًا شهريًا."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على BambooAI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "النماذج المحلية والشيفرة",
        "anchor": "local-models"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI منصة مفتوحة المصدر يكتب فيها محلل ذكاء اصطناعي شيفرة Python وينفّذها على بياناتك ويحتفظ بكل خطوة ويعيد تشغيل النتائج المذكورة في جلسة جديدة للتحقق من إمكانية إعادة إنتاجها."
          },
          {
            "type": "plain-terms",
            "text": "ترفع ملف CSV أو Parquet أو JSON أو Excel وتطرح سؤالًا؛ يعمل المحلل خلية بعد خلية، ويرتبط كل رقم في التقرير بالشيفرة التي أنتجته."
          }
        ],
        "items": [
          "صدر الإصدار 2.11.0 في 9 ديسمبر 2026؛ وحلّ الإصدار 2 محل مكتبة Python السابقة.",
          "تحدد أوضاع Quick وDeep وAdaptive حجم الجهد؛ ويضيف Adaptive نموذج مراجعة منفصلًا.",
          "تأتي النماذج من OpenRouter وAnthropic ومزوّدين آخرين، أو من Ollama وvLLM.",
          "تعمل الشيفرة افتراضيًا داخل حاوية Docker؛ ووضع العملية المحلية بلا عزل في حاوية.",
          "توجد نسخة مستضافة على bambooai.org."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على BambooAI",
        "content": [
          "**ثبّته بالأمر `pip install bambooai`، ثم شغّل `bambooai serve`، وأضف مفتاح مزوّد النماذج إلى `~/bambooai/.env`، واستخدم التطبيق في المتصفح.** يتطلب Python 3.11 أو أحدث وDocker قيد التشغيل (README)؛ ويبني التشغيل الأول صورة منفّذ الشيفرة وقد يستغرق عدة دقائق."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[bambooai.org](https://bambooai.org)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[pgalko/BambooAI على GitHub](https://github.com/pgalko/BambooAI)"
          },
          {
            "البند": "الحزمة",
            "الرابط": "[bambooai على PyPI](https://pypi.org/project/bambooai/)"
          },
          {
            "البند": "النقاشات",
            "الرابط": "[نقاشات BambooAI على GitHub](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "يفتح التطبيق افتراضيًا على 127.0.0.1:5001. الأمر `bambooai serve --compute local` يستغني عن Docker لكنه يلغي العزل في حاوية. لم تعثر PromptQuorum أثناء الفحص على سياسة خصوصية أو شروط استخدام في bambooai.org أو bambooai.io."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "BambooAI"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "BambooAI": "2.11.0"
          },
          {
            "البند": "آخر تحديث",
            "BambooAI": "21 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "BambooAI": "MIT"
          },
          {
            "البند": "المنصة",
            "BambooAI": "macOS وWindows وLinux (Python 3.11+ وDocker)"
          },
          {
            "البند": "العتاد",
            "BambooAI": "غير محدد؛ يعتمد على النموذج (مثال vLLM في README: وحدة GPU بسعة 48 GB)"
          },
          {
            "البند": "النماذج",
            "BambooAI": "OpenRouter وواجهات API أخرى وOllama وvLLM"
          },
          {
            "البند": "مكان تشغيل الشيفرة",
            "BambooAI": "حاوية Docker (افتراضيًا) أو عملية محلية"
          },
          {
            "البند": "السعر",
            "BambooAI": "مجاني (MIT)؛ النسخة المستضافة بالدفع حسب الاستخدام"
          },
          {
            "البند": "الشركة",
            "BambooAI": "لا شركة مذكورة؛ يُذكر مشرف واحد"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "ماذا يفعل BambooAI",
        "content": [
          "**يحوّل BambooAI سؤالًا عن بياناتك إلى تحقيق مسجَّل بلغة Python يمكنك فحصه ومساءلته وإعادة تشغيله.** يستكشف نموذج المحلل البيانات في جلسة Python دائمة، وينفّذ خلية واحدة في كل مرة ويقرأ كل نتيجة قبل اختيار الخطوة التالية؛ وتُسترجع الخلايا الفاشلة لكنها تبقى ظاهرة في السجل.",
          "بحسب README، تُربط أرقام التقرير بالشيفرة التي أنتجتها، ويُظهر تتبّع الشيفرة كيف اشتُقّت، وفي النهاية تُعاد الشيفرة الداعمة في نواة جديدة على البيانات الأصلية. ويضيف README أن إعادة إنتاج الرقم لا تثبت أن الطريقة الإحصائية كانت مناسبة.",
          "تحدد أوضاع Quick وDeep وAdaptive حجم الجهد الذي يناله السؤال. في وضع Adaptive يفحص نموذج مراجعة منفصل الأدلة على فترات، ويساعد Pathfinder الاختياري على صياغة السؤال قبل تشغيل أي شيفرة. ويمكن تحويل التحليلات المكتملة إلى روتينات قابلة لإعادة الاستخدام.",
          "حلّ الإصدار 2 محل مكتبة BambooAI السابقة بلغة Python؛ وتبقى 1.x قابلة للتثبيت بالأمر `pip install \"bambooai<2\"`. يقول المشروع إنه نشأ من بيانات علوم الرياضة، ولذلك يتكامل مع Intervals.icu وEndura وSweatStack، لكنه يعمل أيضًا مع الجداول العادية والمستندات المرفقة."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "النماذج المحلية ومكان تشغيل الشيفرة",
        "content": [
          "**يتصل BambooAI بـ Ollama وvLLM، لكن إعداداته المسبقة الافتراضية تستخدم مزوّدي السحابة.** بحسب README، يحتاج الإعداد الافتراضي `cost` إلى مفتاح OpenRouter، ويحتاج `performance` و`max` أيضًا إلى مفتاح Anthropic.",
          "المقعد دور لنموذج، مثل Analyst أو Reviewer، ويمكن لكل مقعد استخدام مزوّد مختلف. يعرض README إعداد Ollama للمحلل بنافذة سياق لا تقل عن 32,768 رمزًا؛ أما إعداد vLLM الذي اختُبر فيقدّم نموذجًا بحجم 27B بدقة 8 بت على وحدة GPU واحدة بسعة 48 GB. مكان تشغيل الشيفرة إعداد منفصل عن مكان تشغيل النموذج."
        ],
        "columns": [
          "الجزء",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "الجزء": "نماذج الإعدادات الافتراضية",
            "مكان التشغيل": "مزوّد السحابة الذي تضبطه"
          },
          {
            "الجزء": "نماذج على Ollama أو vLLM",
            "مكان التشغيل": "جهازك أو الخادم الذي تحدده"
          },
          {
            "الجزء": "نماذج Ollama السحابية",
            "مكان التشغيل": "خدمة Ollama عبر حسابك"
          },
          {
            "الجزء": "مقعد البحث في الويب",
            "مكان التشغيل": "OpenRouter افتراضيًا؛ يمكن إيقافه"
          },
          {
            "الجزء": "شيفرة Python المولّدة",
            "مكان التشغيل": "حاوية Docker أو عملية محلية"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**ينص README على أن التنفيذ المحلي ليس هو الاستدلال المحلي: مع النماذج البعيدة قد تتضمن الطلبات أوصاف البيانات والشيفرة والمخرجات.** لم تفحص PromptQuorum حركة الشبكة ولم تشغّل التطبيق."
        ],
        "items": [
          "تُقرأ مفاتيح المزوّدين من `~/bambooai/.env`؛ وتُخزَّن بيانات اعتماد التكاملات، مثل مفاتيح API الخاصة بـ Intervals.icu، مشفّرة في قاعدة بيانات مجلد العمل (README).",
          "يرتبط خادم الويب افتراضيًا بالعنوان 127.0.0.1؛ والخيار `--host 0.0.0.0` يكشفه على كل الواجهات، وينصح README بحصر المنفّذ في مضيفين موثوقين.",
          "تعمل الشيفرة التي يكتبها النموذج على حاسوبك: داخل حاوية Docker افتراضيًا، أو في عملية فرعية محلية بلا عزل في حاوية.",
          "البحث في الويب متاح متى كان لدى مزوّد مقعد البحث مفتاح؛ ويعطّله الضبط `WEB_SEARCH_MODE=off` (README).",
          "تشغّل النسخة المستضافة على bambooai.org المحلل كخدمة؛ ولم تعثر PromptQuorum على سياسة خصوصية أو شروط استخدام لها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI مقارنة بالبدائل",
        "content": [
          "تغطي هذه الأدوات جزءًا من المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "BambooAI",
            "اخترها إذا": "تريد محلل ذكاء اصطناعي يحتفظ بشيفرته ويعيد تشغيل أرقامه",
            "السعر": "مجاني؛ المستضاف حسب الاستخدام"
          },
          {
            "الأداة": "[TaskWeaver](/ar/power-local-llm/taskweaver-review)",
            "اخترها إذا": "تريد إطار وكلاء يتمحور حول الشيفرة وتوسّعه بنفسك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
            "اخترها إذا": "تريد نموذج محادثة ينفّذ الشيفرة على حاسوبك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[dux](/ar/power-local-llm/dux-review)",
            "اخترها إذا": "تريد تطبيق DuckDB مكتبيًا مع نموذج محلي لملفاتك",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل BambooAI مجاني؟",
            "a": "البرنامج برخصة MIT ويمكن استضافته ذاتيًا مجانًا، وتدفع لمزوّد النماذج بنفسك. وبحسب موقعه، يمكن تجربة النسخة المستضافة مجانًا مع النماذج المفتوحة بواقع 20 استعلامًا شهريًا، أما النماذج الأقوى والمزيد من قدرة الحوسبة فبالدفع حسب الاستخدام."
          },
          {
            "q": "هل يحتاج إلى Docker؟",
            "a": "افتراضيًا نعم: تعمل الشيفرة التي يكتبها النموذج في منفّذ Docker. أما `bambooai serve --compute local` فينفّذها في عملية فرعية محلية بلا عزل في حاوية."
          },
          {
            "q": "هل يعمل كليًا على عتادي؟",
            "a": "يدعم README كلًا من Ollama وvLLM لمقاعد النماذج، ويقول إن الطلبات تبقى في شبكتك عندما يستخدم كل مقعد نموذجًا مستضافًا محليًا. أما Ollama السحابي والبحث في الويب وتكاملات البيانات الخارجية فتظل تتصل بخدماتها الخاصة."
          },
          {
            "q": "ماذا حدث لـ BambooAI 1.x؟",
            "a": "حلّ الإصدار 2 محل مكتبة Python. وتبقى إصدارات 1.x قابلة للتثبيت بالأمر `pip install \"bambooai<2\"`، وشيفرتها المصدرية في الفرع v1."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب BambooAI المحللين والمطورين الذين يريدون رؤية كل خطوة وراء رقم ولّده الذكاء الاصطناعي وإعادة تشغيلها، ويمكنهم استخدام Python وDocker ومزوّد نماذج أو خادم نماذج محلي.",
          "التحفظات: الإعدادات الافتراضية ترسل البيانات إلى مزوّدي السحابة، ويتطلب الإعداد Docker ومفاتيح المزوّدين، ووضع العملية المحلية بلا عزل في حاوية، ولم تُعثر على سياسة خصوصية للنسخة المستضافة، ولم تشغّل PromptQuorum التطبيق."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/pgalko/BambooAI) — الميزات والتثبيت والنماذج وتنفيذ الشيفرة ومعالجة البيانات.",
          "[موقع BambooAI](https://bambooai.org) — نظرة عامة على المنتج وسطر سعر النسخة المستضافة.",
          "[BambooAI 2.11.0 على PyPI](https://pypi.org/project/bambooai/2.11.0/) — الإصدار وتاريخ الرفع.",
          "[نقاشات GitHub](https://github.com/pgalko/BambooAI/discussions) — التواصل مع المشرف والمجتمع."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة TaskWeaver](/ar/power-local-llm/taskweaver-review) — إطار وكلاء يتمحور حول الشيفرة.",
          "[مراجعة dux](/ar/power-local-llm/dux-review) — تطبيق DuckDB مكتبي مع نموذج محلي.",
          "[مراجعة AIPOCH Open-Science](/ar/power-local-llm/aipoch-open-science-review) — منصة بحث تسجّل المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/bambooai-review-hero-ko.webp",
    "title": "BambooAI 리뷰: 로컬 모델을 지원하는 검증 가능한 데이터 분석",
    "seoTitle": "BambooAI 리뷰: 검증 가능한 AI 데이터 분석",
    "intro": "BambooAI는 오픈소스 데이터 분석 워크벤치입니다. 표를 업로드하고 질문하면 AI 분석가가 Python을 한 단계씩 작성해 실행하고, 모든 셀을 보관하며, 인용한 수치를 새 세션에서 다시 실행합니다. 모델은 직접 고를 수 있고 내 하드웨어의 Ollama나 vLLM도 쓸 수 있습니다. 설치, 로컬 모델 지원, 코드가 실행되는 위치, 컴퓨터 밖으로 나가는 데이터를 정리합니다.",
    "metaDescription": "BambooAI는 MIT 라이선스 데이터 분석 워크벤치입니다. AI 분석가가 Docker에서 Python을 실행하고 수치를 재실행으로 검증하며 Ollama·vLLM 로컬 모델도 지원합니다.",
    "twitterDescription": "BambooAI 리뷰: 코드 추적, 재실행 검증, Ollama·vLLM 지원을 갖춘 오픈소스 AI 데이터 분석 워크벤치. 출처를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "AI가 어떻게 수치에 도달했는지 확인하고 싶고 Python, Docker, 모델 제공업체 또는 로컬 모델 서버를 다룰 수 있는 분석가, 연구자, 개발자를 위한 도구입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bambooai review",
    "targetKeywords": [
      "bambooai 리뷰",
      "bambooai",
      "AI 데이터 분석",
      "검증 가능한 AI 데이터 분석",
      "로컬 AI 데이터 분석"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BambooAI는 AI 분석가가 Python으로 데이터셋을 조사하고 모든 수치 뒤의 코드, 출력, 재실행 검증을 남기는 오픈소스 워크벤치입니다.** 로컬 웹 앱으로 실행되며, README에 따르면 모델은 Ollama나 vLLM으로 제공할 수 있지만 원격 모델을 쓰면 요청에 데이터 설명, 코드, 출력이 포함될 수 있습니다. 이 리뷰는 README와 웹사이트를 바탕으로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "BambooAI에서 로컬 모델을 쓸 수 있나요?",
        "answer": "네. README에 따르면 각 모델 좌석에서 Ollama나 vLLM을 쓸 수 있지만, 기본 프리셋은 클라우드 제공업체를 사용합니다.",
        "bullets": [
          "MIT 라이선스이며 자체 호스팅 앱은 무료이고, 모델 제공업체는 별도로 요금을 받습니다.",
          "기본 코드 실행기에는 Python 3.11 이상과 Docker가 필요하며, 격리 없는 로컬 프로세스 모드도 있습니다.",
          "웹사이트에 따르면 bambooai.org의 호스팅 버전은 오픈 모델로 월 20회 쿼리까지 무료로 체험할 수 있습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "BambooAI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is-bambooai"
      },
      {
        "label": "로컬 모델과 코드",
        "anchor": "local-models"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BambooAI는 AI 분석가가 내 데이터에 Python을 작성해 실행하고, 모든 단계를 보관하며, 인용한 결과를 새 세션에서 다시 실행해 재현되는지 확인하는 오픈소스 워크벤치입니다."
          },
          {
            "type": "plain-terms",
            "text": "CSV, Parquet, JSON, Excel 파일을 업로드하고 질문하면 분석가가 셀 단위로 작업하며, 보고서의 각 수치는 그것을 만든 코드로 거슬러 올라갈 수 있습니다."
          }
        ],
        "items": [
          "2.11.0 버전은 2026년 12월 9일에 공개되었고, 버전 2가 이전 Python 라이브러리를 대체했습니다.",
          "Quick, Deep, Adaptive 모드로 작업량을 정하며, Adaptive는 별도의 검토 모델을 추가합니다.",
          "모델은 OpenRouter, Anthropic 등 제공업체 또는 Ollama와 vLLM에서 가져옵니다.",
          "코드는 기본적으로 Docker 컨테이너에서 실행되며, 로컬 프로세스 모드에는 컨테이너 격리가 없습니다.",
          "bambooai.org에 호스팅 버전이 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "BambooAI 받기",
        "content": [
          "**`pip install bambooai`로 설치하고 `bambooai serve`를 실행한 뒤, 모델 제공업체 키를 `~/bambooai/.env`에 추가하고 브라우저에서 앱을 씁니다.** Python 3.11 이상과 실행 중인 Docker가 필요합니다(README). 첫 실행에서는 코드 실행기 이미지를 빌드하므로 몇 분이 걸릴 수 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[bambooai.org](https://bambooai.org)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 pgalko/BambooAI](https://github.com/pgalko/BambooAI)"
          },
          {
            "항목": "패키지",
            "링크": "[PyPI의 bambooai](https://pypi.org/project/bambooai/)"
          },
          {
            "항목": "토론",
            "링크": "[GitHub의 BambooAI 토론](https://github.com/pgalko/BambooAI/discussions)"
          }
        ],
        "note": "앱은 기본적으로 127.0.0.1:5001에서 열립니다. `bambooai serve --compute local`은 Docker 없이 실행하지만 컨테이너 격리가 사라집니다. PromptQuorum이 확인한 시점에는 bambooai.org와 bambooai.io에서 개인정보 처리방침이나 이용약관을 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "BambooAI"
        ],
        "rows": [
          {
            "항목": "버전",
            "BambooAI": "2.11.0"
          },
          {
            "항목": "최근 업데이트",
            "BambooAI": "2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "BambooAI": "MIT"
          },
          {
            "항목": "플랫폼",
            "BambooAI": "macOS, Windows, Linux (Python 3.11+, Docker)"
          },
          {
            "항목": "사양",
            "BambooAI": "명시 없음. 모델에 따라 다름(README의 vLLM 예시: 48 GB GPU 1개)"
          },
          {
            "항목": "모델",
            "BambooAI": "OpenRouter 등 API, Ollama, vLLM"
          },
          {
            "항목": "코드 실행 위치",
            "BambooAI": "Docker 컨테이너(기본) 또는 로컬 프로세스"
          },
          {
            "항목": "가격",
            "BambooAI": "무료(MIT), 호스팅 버전은 사용량 과금"
          },
          {
            "항목": "회사",
            "BambooAI": "회사 언급 없음, 유지관리자 1인 명시"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bambooai",
        "title": "BambooAI의 기능",
        "content": [
          "**BambooAI는 데이터에 대한 질문을 직접 살펴보고, 따져 보고, 다시 실행할 수 있는 기록된 Python 조사로 바꿉니다.** 분석가 모델이 지속되는 Python 세션에서 데이터를 탐색하고, 한 번에 한 셀씩 실행하며, 결과를 읽은 뒤 다음 단계를 고릅니다. 실패한 셀은 되돌려지지만 기록에는 남습니다.",
          "README에 따르면 보고서의 수치는 그것을 만든 코드와 연결되고, 코드 추적으로 도출 과정을 볼 수 있으며, 마지막에 뒷받침하는 코드가 새 커널에서 원본 데이터로 다시 실행됩니다. README는 수치가 재현되더라도 통계 방법이 적절했다는 증거는 아니라고도 덧붙입니다.",
          "Quick, Deep, Adaptive 모드는 질문에 들일 작업량을 정합니다. Adaptive에서는 별도의 검토 모델이 일정 간격으로 근거를 점검하고, 선택 기능인 Pathfinder가 코드를 실행하기 전에 질문을 다듬도록 돕습니다. 완료된 분석은 재사용 가능한 루틴으로 만들 수 있습니다.",
          "버전 2는 이전의 BambooAI Python 라이브러리를 대체했으며, 1.x는 `pip install \"bambooai<2\"`로 계속 설치할 수 있습니다. 프로젝트는 스포츠 과학 데이터에서 출발했다고 밝히며, 그래서 Intervals.icu, Endura, SweatStack과 연동하지만 일반 표와 첨부 문서에도 쓸 수 있습니다."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "로컬 모델과 코드 실행 위치",
        "content": [
          "**BambooAI는 Ollama와 vLLM에 연결할 수 있지만 기본 프리셋은 클라우드 제공업체를 사용합니다.** README에서 기본 `cost` 프리셋에는 OpenRouter 키가, `performance`와 `max` 프리셋에는 Anthropic 키도 필요합니다.",
          "좌석은 Analyst나 Reviewer 같은 모델 역할이며 좌석마다 다른 제공업체를 쓸 수 있습니다. README에는 Analyst용 Ollama 설정이 있고 컨텍스트 창을 32,768 토큰 이상으로 권장하며, 테스트된 vLLM 설정은 27B 모델을 8비트로 48 GB GPU 1개에서 제공합니다. 코드가 실행되는 위치는 모델이 실행되는 위치와 별개의 설정입니다."
        ],
        "columns": [
          "구성 요소",
          "실행 위치"
        ],
        "rows": [
          {
            "구성 요소": "기본 프리셋의 모델",
            "실행 위치": "설정한 클라우드 제공업체"
          },
          {
            "구성 요소": "Ollama 또는 vLLM의 모델",
            "실행 위치": "내 컴퓨터 또는 지정한 서버"
          },
          {
            "구성 요소": "Ollama 클라우드 모델",
            "실행 위치": "Ollama 서비스(내 계정 사용)"
          },
          {
            "구성 요소": "웹 검색 좌석",
            "실행 위치": "기본은 OpenRouter, 끌 수 있음"
          },
          {
            "구성 요소": "생성된 Python 코드",
            "실행 위치": "Docker 컨테이너 또는 로컬 프로세스"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**README는 로컬 실행이 로컬 추론과 같지 않다고 밝힙니다. 원격 모델을 쓰면 요청에 데이터 설명, 코드, 출력이 포함될 수 있습니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았고 앱도 실행하지 않았습니다."
        ],
        "items": [
          "제공업체 키는 `~/bambooai/.env`에서 읽고, Intervals.icu API 키 같은 연동 자격 증명은 작업 폴더의 데이터베이스에 암호화되어 저장됩니다(README).",
          "웹 서버는 기본적으로 127.0.0.1에 바인딩되며 `--host 0.0.0.0`은 모든 인터페이스에 노출합니다. README는 실행기를 신뢰할 수 있는 호스트로 제한하라고 안내합니다.",
          "모델이 작성한 코드는 내 컴퓨터에서 실행됩니다. 기본은 Docker 컨테이너이고, 그렇지 않으면 컨테이너 격리가 없는 로컬 하위 프로세스입니다.",
          "웹 검색은 검색 좌석의 제공업체에 키가 있으면 사용할 수 있고, `WEB_SEARCH_MODE=off`로 끌 수 있습니다(README).",
          "bambooai.org의 호스팅 버전은 분석가를 서비스로 실행합니다. PromptQuorum은 그 개인정보 처리방침이나 이용약관을 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BambooAI와 대안 비교",
        "content": [
          "다음 도구들은 같은 영역의 일부를 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "BambooAI",
            "이럴 때 선택": "코드를 보관하고 수치를 다시 실행해 확인하는 AI 분석가를 원할 때",
            "가격": "무료, 호스팅은 사용량 과금"
          },
          {
            "도구": "[TaskWeaver](/ko/power-local-llm/taskweaver-review)",
            "이럴 때 선택": "직접 확장할 수 있는 코드 중심 에이전트 프레임워크를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
            "이럴 때 선택": "내 컴퓨터에서 코드를 실행하는 채팅 모델을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[dux](/ko/power-local-llm/dux-review)",
            "이럴 때 선택": "파일에 쓸 로컬 모델을 갖춘 DuckDB 데스크톱 앱을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "BambooAI는 무료인가요?",
            "a": "소프트웨어는 MIT 라이선스이며 무료로 자체 호스팅할 수 있고, 모델 제공업체 비용은 직접 부담합니다. 웹사이트에 따르면 호스팅 버전은 오픈 모델로 월 20회 쿼리까지 무료로 체험할 수 있고, 더 강력한 모델과 추가 연산 자원은 사용량 과금입니다."
          },
          {
            "q": "Docker가 필요한가요?",
            "a": "기본적으로 필요합니다. 모델이 작성한 코드는 Docker 실행기에서 동작합니다. `bambooai serve --compute local`은 컨테이너 격리 없이 로컬 하위 프로세스에서 실행합니다."
          },
          {
            "q": "내 하드웨어에서만 실행할 수 있나요?",
            "a": "README는 모델 좌석에 Ollama와 vLLM을 지원하며, 모든 좌석이 로컬에서 호스팅한 모델을 쓰면 요청이 내 네트워크 안에 머문다고 밝힙니다. Ollama 클라우드, 웹 검색, 외부 데이터 연동은 여전히 각자의 서비스에 연결됩니다."
          },
          {
            "q": "BambooAI 1.x는 어떻게 되었나요?",
            "a": "버전 2가 Python 라이브러리를 대체했습니다. 1.x 릴리스는 `pip install \"bambooai<2\"`로 계속 설치할 수 있고 소스는 v1 브랜치에 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "BambooAI는 AI가 만든 수치 뒤의 모든 단계를 보고 다시 실행하고 싶고 Python, Docker, 모델 제공업체 또는 로컬 모델 서버를 다룰 수 있는 분석가와 개발자에게 맞습니다.",
          "유의할 점은 기본 프리셋이 클라우드 제공업체에 데이터를 보낸다는 것, 설치에 Docker와 제공업체 키가 필요하다는 것, 로컬 프로세스 모드에 컨테이너 격리가 없다는 것, 호스팅 버전의 개인정보 처리방침을 찾지 못했다는 것, 그리고 PromptQuorum이 앱을 실행하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/pgalko/BambooAI) — 기능, 설치, 모델, 코드 실행, 데이터 처리.",
          "[BambooAI 웹사이트](https://bambooai.org) — 제품 개요와 호스팅 버전 가격 안내.",
          "[PyPI의 BambooAI 2.11.0](https://pypi.org/project/bambooai/2.11.0/) — 버전과 업로드 날짜.",
          "[GitHub 토론](https://github.com/pgalko/BambooAI/discussions) — 유지관리자 연락처와 커뮤니티."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[TaskWeaver 리뷰](/ko/power-local-llm/taskweaver-review) — 코드 중심 에이전트 프레임워크.",
          "[dux 리뷰](/ko/power-local-llm/dux-review) — 로컬 모델을 갖춘 DuckDB 데스크톱 앱.",
          "[AIPOCH Open-Science 리뷰](/ko/power-local-llm/aipoch-open-science-review) — 출처를 기록하는 연구 워크벤치.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
