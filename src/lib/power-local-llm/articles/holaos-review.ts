// HolaOS Review: desktop app + CLI that runs open models through Ollama and has BenchClub grade the answers; the GitHub project of the same name describes an agent workspace
// Slug: holaos-review
// Facts read 2026-12-23 from holaos.ai (home), the GitHub README, LICENSE and API (holaboss-ai/holaOS, holaboss-ai/holaOS-app: stable v0.2.5 published 2026-12-13, newest pre-release v0.3.0-beta.131 published 2026-12-23), benchclub.ai/methodology. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2026-12-23).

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
    "heroImage": "/images/holaos-review-hero-en.webp",
    "title": "HolaOS Review: Benchmark Local Models and Try an Agent Workspace",
    "seoTitle": "HolaOS Review: Benchmark Local Models with Ollama",
    "intro": "HolaOS is the name of a free desktop app on holaos.ai that runs open models through Ollama and has BenchClub grade the answers, and of an agent workspace on GitHub. This review explains how the sources describe it, how to install it, what the developer says about privacy and what to compare.",
    "metaDescription": "HolaOS is a free desktop app that runs open models through Ollama and scores them on BenchClub benchmarks; its GitHub project describes an agent workspace.",
    "twitterDescription": "HolaOS review: desktop app that runs open models through Ollama and scores them on BenchClub. Sources checked, not hands-on tested.",
    "audience": "People who run open models with Ollama and want to compare them on public benchmarks, or who want to look at an agent workspace.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "holaos review",
    "targetKeywords": [
      "holaos review",
      "holaos benchmark ollama",
      "benchclub local models",
      "local model benchmark app",
      "holaos agent workspace"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS is a free desktop app that runs open models on your computer through Ollama and sends the answers to BenchClub for grading.** The GitHub project of the same name describes a broader local-first agent workspace. This review is based on the websites, README and release pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does HolaOS run local models?",
        "answer": "Yes, according to the developer: the holaos.ai app finds Ollama, runs open models on your computer and sends each answer to BenchClub for grading.",
        "bullets": [
          "Free to download; models run through Ollama.",
          "Apps for macOS, Windows and Linux, plus a command line.",
          "Grading and sharing use the BenchClub service, so it is not an offline tool."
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
        "label": "Get HolaOS",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-holaos"
      },
      {
        "label": "Benchmarks and Local Models",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS is a desktop app and command line that runs open models through Ollama on your computer and has BenchClub grade their answers on public benchmarks."
          },
          {
            "type": "plain-terms",
            "text": "Your computer produces the answers and BenchClub does the grading, so it needs an internet connection and a BenchClub sign-in."
          }
        ],
        "items": [
          "The GitHub README describes HolaOS differently: an open-source agent workspace with apps, MCP, skills, shared local memory and agents such as Claude Code and Codex.",
          "holaos.ai says the models are packed for Ollama and that the app finds and starts Ollama for you.",
          "Version 0.2.5 was released on 13 December 2026; the newest build, a beta, was published on 23 December 2026.",
          "The repository license is a modified Apache 2.0 with extra commercial and branding conditions; GitHub does not detect a standard license.",
          "No privacy policy or terms page was found on holaos.ai or benchclub.ai; see Privacy and Limits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get HolaOS",
        "content": [
          "**Download the app for your system from the holaos.ai download links, or use the command-line install, then sign in to BenchClub to run benchmarks.** Models run through Ollama, which the app can find and start."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "Item": "Source code",
            "Link": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "Item": "Releases",
            "Link": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "Item": "BenchClub methodology",
            "Link": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "Release 0.2.5 lists macOS DMG, PKG and ZIP files, Windows setup EXE files, Linux binaries, command-line binaries and an install script; the release notes also name Homebrew packages. The app downloads come from the holaOS-app repository, not the holaOS source repository."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "HolaOS"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "HolaOS": "0.2.5"
          },
          {
            "Attribute": "Last updated",
            "HolaOS": "23 December 2026 (newest beta build)"
          },
          {
            "Attribute": "License",
            "HolaOS": "Modified Apache 2.0 (extra conditions)"
          },
          {
            "Attribute": "Platform",
            "HolaOS": "macOS, Windows, Linux"
          },
          {
            "Attribute": "Local models",
            "HolaOS": "Ollama (holaos.ai); Ollama or vLLM (BenchClub)"
          },
          {
            "Attribute": "Agents",
            "HolaOS": "Claude Code, Codex, built-in agent (README)"
          },
          {
            "Attribute": "Price",
            "HolaOS": "Free to start; plans for built-in models (README)"
          },
          {
            "Attribute": "Company",
            "HolaOS": "Holaboss (site footer); no address or governing law found"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "What HolaOS Is",
        "content": [
          "**The sources describe HolaOS in two overlapping ways.** On holaos.ai it is a small native app and command line that finds Ollama on your computer, downloads open models packed for it and runs benchmark questions through them.",
          "The README of holaboss-ai/holaOS instead describes an Electron-based agentic workspace with apps beside the agent, integrations, MCP servers, skills, shared memory kept as plain local files, and agents such as Claude Code, Codex and a built-in one.",
          "PromptQuorum found no statement on either site of how the two descriptions relate. The documentation page linked from holaos.ai covers a different product, Holaboss, a platform for running AI employees for companies."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "Benchmarks and Local Models",
        "content": [
          "**On holaos.ai, each run sends benchmark questions to your computer, an Ollama model answers them one by one and BenchClub grades the answers.** The homepage lists model families including Qwen, Gemma, Llama, Mistral, Nemotron, Phi, Granite, DeepSeek, gpt-oss, GLM, LFM and MiniCPM, and says each is packed for Ollama.",
          "BenchClub's methodology page says multiple-choice answers are marked against a key, written answers are graded by a judge model against a rubric, and a score is never taken from the computer itself."
        ],
        "columns": [
          "Area",
          "What the sources say"
        ],
        "rows": [
          {
            "Area": "Local runtime",
            "What the sources say": "Ollama (holaos.ai); Ollama or vLLM (BenchClub)"
          },
          {
            "Area": "Grading",
            "What the sources say": "On BenchClub's servers, not on your computer"
          },
          {
            "Area": "Results",
            "What the sources say": "A run page you can share"
          },
          {
            "Area": "Command line",
            "What the sources say": "holaos list, status, login and run-set"
          },
          {
            "Area": "Agent workspace",
            "What the sources say": "Claude Code, Codex, built-in agent (README)"
          },
          {
            "Area": "Memory",
            "What the sources say": "Shared plain files on disk (README)"
          },
          {
            "Area": "Hosted models",
            "What the sources say": "Built-in models or your own keys (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to BenchClub's methodology page, your computer returns each model reply to BenchClub, which grades it.** PromptQuorum did not inspect the traffic and found no privacy policy or terms page on holaos.ai or benchclub.ai on 23 December 2026."
        ],
        "items": [
          "holaos.ai says you keep each run, with every answer, its mark and its time, on a page you can share.",
          "For agent tests run on a member's computer, BenchClub says holaOS replaces keys, tokens, provider addresses, the home folder and the login name in each step before sending the test record, screenshots and files.",
          "The README says workspace files, memory, embeddings and session history stay on your own disk, that there is no copy of your work on its servers and that the developer cannot see your data. PromptQuorum did not verify this.",
          "The README also describes built-in hosted models behind a holaOS account and bring-your-own-key options; a hosted model receives what you send it.",
          "The README says the agent asks before connecting a tool, reading a thread or editing a file.",
          "The license file bars offering holaOS as a hosted service or embedding it in a commercial product without written permission, and bars removing the logo and copyright notice in the frontend; internal use in one organization needs no commercial license.",
          "The newest builds are pre-release betas published often, while the stable release is 0.2.5."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS vs. Alternatives",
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
            "Tool": "HolaOS",
            "Pick it when": "You want to score open models on your own computer against public benchmarks",
            "Price": "Free to start; plans for built-in models"
          },
          {
            "Tool": "[Kiln](/power-local-llm/kiln-review)",
            "Pick it when": "You want to build your own evals and datasets for local models",
            "Price": "Free app; paid cloud features"
          },
          {
            "Tool": "[LLMfit](/power-local-llm/llmfit-review)",
            "Pick it when": "You want to know which models fit your hardware before downloading",
            "Price": "Free, open source"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Pick it when": "You only need to run models locally and use your own tools",
            "Price": "Free, open source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is HolaOS free?",
            "a": "holaos.ai says it is free and that models run through Ollama. The README says the desktop app is free to start and mentions plans for built-in hosted models; PromptQuorum found no prices."
          },
          {
            "q": "Is HolaOS open source?",
            "a": "The README calls the license modified Apache 2.0 with commercial-distribution and branding conditions, and GitHub detects no standard license. The app downloads come from a separate repository, holaOS-app, which shows no license on GitHub."
          },
          {
            "q": "Does it work offline?",
            "a": "Running benchmarks needs BenchClub, which grades the answers and uses a BenchClub sign-in, so it is not an offline tool according to its methodology page."
          },
          {
            "q": "What hardware does it need?",
            "a": "It depends on the model. The example model list on holaos.ai shows memory needs from 8 GB for small models to 22 GB for a 27B model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "HolaOS suits people who want to score open models on their own hardware against shared public benchmarks without scripting evaluations.",
          "The reservations: BenchClub does the grading, so it is not offline; the sources describe the project differently; no privacy policy or terms page was found; the license adds commercial conditions; the newest builds are betas; and PromptQuorum has not tested it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — product overview, model list and downloads.",
          "[GitHub: holaOS](https://github.com/holaboss-ai/holaOS) — README, license and security notes.",
          "[Release 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — version, date and assets.",
          "[BenchClub methodology](https://www.benchclub.ai/methodology) — grading and what is sent."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Kiln Review](/power-local-llm/kiln-review) — a workbench for evals and fine-tuning.",
          "[LLMfit Review](/power-local-llm/llmfit-review) — a tool that ranks models by hardware fit.",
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
    "heroImage": "/images/holaos-review-hero-de.webp",
    "title": "HolaOS Test: Lokale Modelle benchmarken und einen Agenten-Arbeitsplatz ansehen",
    "seoTitle": "HolaOS Test: Lokale Modelle mit Ollama benchmarken",
    "intro": "HolaOS ist der Name einer kostenlosen Desktop-App auf holaos.ai, die offene Modelle über Ollama ausführt und die Antworten von BenchClub bewerten lässt, und zugleich eines Agenten-Arbeitsplatzes auf GitHub. Dieser Test erklärt, wie die Quellen es beschreiben, wie man es installiert, was der Entwickler zum Datenschutz sagt und was sich zum Vergleich anbietet.",
    "metaDescription": "HolaOS ist eine kostenlose Desktop-App: offene Modelle laufen über Ollama, BenchClub bewertet sie; das GitHub-Projekt ist ein Agenten-Workspace.",
    "twitterDescription": "HolaOS im Test: Desktop-App, die offene Modelle über Ollama ausführt und bei BenchClub bewerten lässt. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die offene Modelle mit Ollama betreiben und auf öffentlichen Benchmarks vergleichen wollen, oder die einen Agenten-Arbeitsplatz ansehen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "holaos test",
    "targetKeywords": [
      "holaos test",
      "holaos benchmark ollama",
      "benchclub lokale modelle",
      "benchmark app lokale modelle",
      "holaos agenten arbeitsplatz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS ist eine kostenlose Desktop-App, die offene Modelle über Ollama auf Ihrem Rechner ausführt und die Antworten zur Bewertung an BenchClub schickt.** Das gleichnamige GitHub-Projekt beschreibt einen breiteren, lokal ausgerichteten Agenten-Arbeitsplatz. Dieser Test beruht auf den Websites, dem README und den Release-Seiten, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt HolaOS lokale Modelle aus?",
        "answer": "Ja, laut Entwickler: Die App von holaos.ai findet Ollama, führt offene Modelle auf Ihrem Rechner aus und schickt jede Antwort zur Bewertung an BenchClub.",
        "bullets": [
          "Kostenloser Download; Modelle laufen über Ollama.",
          "Apps für macOS, Windows und Linux sowie eine Kommandozeile.",
          "Bewertung und Teilen laufen über den Dienst BenchClub, es ist also kein Offline-Werkzeug."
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
        "label": "HolaOS herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es ist",
        "anchor": "what-is-holaos"
      },
      {
        "label": "Benchmarks und lokale Modelle",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS ist eine Desktop-App mit Kommandozeile, die offene Modelle über Ollama auf Ihrem Rechner ausführt und deren Antworten von BenchClub auf öffentlichen Benchmarks bewerten lässt."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Rechner erzeugt die Antworten, BenchClub bewertet sie; dafür braucht es eine Internetverbindung und eine BenchClub-Anmeldung."
          }
        ],
        "items": [
          "Das GitHub-README beschreibt HolaOS anders: als Open-Source-Agenten-Arbeitsplatz mit Apps, MCP, Skills, gemeinsamem lokalem Gedächtnis und Agenten wie Claude Code und Codex.",
          "holaos.ai sagt, die Modelle seien für Ollama gepackt und die App finde und starte Ollama für Sie.",
          "Version 0.2.5 erschien am 13. Dezember 2026; der neueste Build, eine Beta, wurde am 23. Dezember 2026 veröffentlicht.",
          "Die Repository-Lizenz ist eine modifizierte Apache 2.0 mit zusätzlichen kommerziellen und Marken-Bedingungen; GitHub erkennt keine Standardlizenz.",
          "Auf holaos.ai und benchclub.ai wurde weder eine Datenschutzerklärung noch eine Nutzungsbedingungen-Seite gefunden; siehe Datenschutz und Grenzen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "HolaOS herunterladen",
        "content": [
          "**Laden Sie die App für Ihr System über die Download-Links auf holaos.ai herunter oder nutzen Sie die Installation per Kommandozeile und melden Sie sich dann bei BenchClub an, um Benchmarks auszuführen.** Die Modelle laufen über Ollama, das die App finden und starten kann."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "Angebot": "Releases",
            "Link": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "Angebot": "BenchClub methodik",
            "Link": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "Release 0.2.5 nennt macOS-Dateien als DMG, PKG und ZIP, Windows-Setup-EXE-Dateien, Linux-Binärdateien, Kommandozeilen-Binärdateien und ein Installationsskript; die Release-Notizen nennen auch Homebrew-Pakete. Die App-Downloads stammen aus dem Repository holaOS-app, nicht aus dem Quellcode-Repository holaOS."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "HolaOS"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "HolaOS": "0.2.5"
          },
          {
            "Merkmal": "Letztes Update",
            "HolaOS": "23. Dezember 2026 (neuester Beta-Build)"
          },
          {
            "Merkmal": "Lizenz",
            "HolaOS": "Modifizierte Apache 2.0 (Zusatzbedingungen)"
          },
          {
            "Merkmal": "Plattform",
            "HolaOS": "macOS, Windows, Linux"
          },
          {
            "Merkmal": "Lokale Modelle",
            "HolaOS": "Ollama (holaos.ai); Ollama oder vLLM (BenchClub)"
          },
          {
            "Merkmal": "Agenten",
            "HolaOS": "Claude Code, Codex, eigener Agent (README)"
          },
          {
            "Merkmal": "Preis",
            "HolaOS": "Kostenlos zum Start; Tarife für integrierte Modelle (README)"
          },
          {
            "Merkmal": "Firma",
            "HolaOS": "Holaboss (Website-Fußzeile); keine Adresse oder Rechtsordnung gefunden"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "Was HolaOS ist",
        "content": [
          "**Die Quellen beschreiben HolaOS auf zwei sich überschneidende Arten.** Auf holaos.ai ist es eine kleine native App mit Kommandozeile, die Ollama auf Ihrem Rechner findet, dafür gepackte offene Modelle lädt und Benchmark-Fragen durch sie laufen lässt.",
          "Das README von holaboss-ai/holaOS beschreibt dagegen einen Electron-basierten Agenten-Arbeitsplatz mit Apps neben dem Agenten, Integrationen, MCP-Servern, Skills, gemeinsamem Gedächtnis als lokale Klartextdateien und Agenten wie Claude Code, Codex und einem eingebauten.",
          "PromptQuorum fand auf keiner der beiden Seiten eine Aussage dazu, wie die beiden Beschreibungen zusammenhängen. Die von holaos.ai verlinkte Dokumentationsseite behandelt ein anderes Produkt, Holaboss, eine Plattform, mit der Unternehmen KI-Mitarbeiter betreiben."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "Benchmarks und lokale Modelle",
        "content": [
          "**Auf holaos.ai gehen bei jedem Lauf Benchmark-Fragen an Ihren Rechner, ein Ollama-Modell beantwortet sie nacheinander und BenchClub bewertet die Antworten.** Die Startseite nennt Modellfamilien wie Qwen, Gemma, Llama, Mistral, Nemotron, Phi, Granite, DeepSeek, gpt-oss, GLM, LFM und MiniCPM und sagt, jede sei für Ollama gepackt.",
          "Die Methodik-Seite von BenchClub sagt, Multiple-Choice-Antworten würden gegen einen Schlüssel markiert, Freitextantworten von einem Bewertungsmodell nach einem Raster bewertet, und ein Ergebnis werde nie vom Rechner selbst übernommen."
        ],
        "columns": [
          "Bereich",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Bereich": "Lokale Laufzeit",
            "Laut Quellen": "Ollama (holaos.ai); Ollama oder vLLM (BenchClub)"
          },
          {
            "Bereich": "Bewertung",
            "Laut Quellen": "Auf den Servern von BenchClub, nicht auf Ihrem Rechner"
          },
          {
            "Bereich": "Ergebnisse",
            "Laut Quellen": "Eine Lauf-Seite, die Sie teilen können"
          },
          {
            "Bereich": "Kommandozeile",
            "Laut Quellen": "holaos list, status, login und run-set"
          },
          {
            "Bereich": "Agenten-Arbeitsplatz",
            "Laut Quellen": "Claude Code, Codex, eigener Agent (README)"
          },
          {
            "Bereich": "Gedächtnis",
            "Laut Quellen": "Gemeinsame Klartextdateien auf der Platte (README)"
          },
          {
            "Bereich": "Gehostete Modelle",
            "Laut Quellen": "Integrierte Modelle oder eigene Schlüssel (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut der Methodik-Seite von BenchClub schickt Ihr Rechner jede Modellantwort an BenchClub, das sie bewertet.** PromptQuorum hat den Datenverkehr nicht untersucht und am 23. Dezember 2026 weder auf holaos.ai noch auf benchclub.ai eine Datenschutzerklärung oder Nutzungsbedingungen gefunden."
        ],
        "items": [
          "holaos.ai sagt, Sie behalten jeden Lauf mit jeder Antwort, ihrer Note und ihrer Zeit auf einer Seite, die Sie teilen können.",
          "Bei Agententests auf dem Rechner eines Mitglieds ersetzt holaOS laut BenchClub Schlüssel, Token, Anbieteradressen, Home-Ordner und Anmeldenamen in jedem Schritt, bevor Testprotokoll, Screenshots und Dateien gesendet werden.",
          "Das README sagt, Arbeitsdateien, Gedächtnis, Embeddings und Sitzungsverlauf blieben auf Ihrer eigenen Platte, es gebe keine Kopie Ihrer Arbeit auf seinen Servern und der Entwickler könne Ihre Daten nicht sehen. PromptQuorum hat das nicht überprüft.",
          "Das README beschreibt auch integrierte gehostete Modelle hinter einem holaOS-Konto sowie eigene Schlüssel; ein gehostetes Modell erhält, was Sie ihm senden.",
          "Laut README fragt der Agent nach, bevor er ein Werkzeug verbindet, einen Thread liest oder eine Datei ändert.",
          "Die Lizenzdatei verbietet ohne schriftliche Erlaubnis, holaOS als gehosteten Dienst anzubieten oder in ein kommerzielles Produkt einzubetten, und verbietet, Logo und Copyright-Hinweis im Frontend zu entfernen; die interne Nutzung in einer Organisation braucht keine kommerzielle Lizenz.",
          "Die neuesten Builds sind Vorabversionen (Betas), die häufig erscheinen, während die stabile Version 0.2.5 ist."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS im Vergleich mit Alternativen",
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
            "Werkzeug": "HolaOS",
            "Sinnvoll, wenn": "Sie wollen offene Modelle auf Ihrem Rechner an öffentlichen Benchmarks messen",
            "Preis": "Kostenlos zum Start; Tarife für integrierte Modelle"
          },
          {
            "Werkzeug": "[Kiln](/de/power-local-llm/kiln-review)",
            "Sinnvoll, wenn": "Sie wollen eigene Evals und Datensätze für lokale Modelle aufbauen",
            "Preis": "Kostenlose App; bezahlte Cloud-Funktionen"
          },
          {
            "Werkzeug": "[LLMfit](/de/power-local-llm/llmfit-review)",
            "Sinnvoll, wenn": "Sie wollen vor dem Download wissen, welche Modelle zu Ihrer Hardware passen",
            "Preis": "Kostenlos, Open Source"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-review)",
            "Sinnvoll, wenn": "Sie wollen Modelle nur lokal ausführen und eigene Werkzeuge nutzen",
            "Preis": "Kostenlos, Open Source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist HolaOS kostenlos?",
            "a": "holaos.ai sagt, es sei kostenlos und die Modelle liefen über Ollama. Das README nennt die Desktop-App kostenlos zum Start und erwähnt Tarife für integrierte gehostete Modelle; PromptQuorum fand keine Preise."
          },
          {
            "q": "Ist HolaOS Open Source?",
            "a": "Das README nennt die Lizenz modifizierte Apache 2.0 mit Bedingungen für kommerziellen Vertrieb und Marke, und GitHub erkennt keine Standardlizenz. Die App-Downloads stammen aus einem getrennten Repository, holaOS-app, das auf GitHub keine Lizenz zeigt."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Benchmarks brauchen BenchClub, das die Antworten bewertet und eine BenchClub-Anmeldung nutzt; laut Methodik-Seite ist es also kein Offline-Werkzeug."
          },
          {
            "q": "Welche Hardware braucht es?",
            "a": "Das hängt vom Modell ab. Die Beispiel-Modellliste auf holaos.ai zeigt einen Speicherbedarf von 8 GB für kleine Modelle bis 22 GB für ein 27B-Modell."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "HolaOS passt zu Menschen, die offene Modelle auf eigener Hardware an gemeinsamen öffentlichen Benchmarks messen wollen, ohne Auswertungen selbst zu skripten.",
          "Die Vorbehalte: BenchClub übernimmt die Bewertung, es ist also nicht offline; die Quellen beschreiben das Projekt unterschiedlich; es wurde keine Datenschutzerklärung und keine Nutzungsbedingungen-Seite gefunden; die Lizenz enthält kommerzielle Bedingungen; die neuesten Builds sind Betas; und PromptQuorum hat es nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — Produktüberblick, Modellliste und Downloads.",
          "[GitHub: holaOS](https://github.com/holaboss-ai/holaOS) — README, Lizenz und Sicherheitshinweise.",
          "[Release 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — Version, Datum und Dateien.",
          "[BenchClub-Methodik](https://www.benchclub.ai/methodology) — Bewertung und was gesendet wird."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Kiln Test](/de/power-local-llm/kiln-review) — eine Werkbank für Evals und Fine-Tuning.",
          "[LLMfit Test](/de/power-local-llm/llmfit-review) — ein Werkzeug, das Modelle nach Hardware-Passung ordnet.",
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
    "heroImage": "/images/holaos-review-hero-es.webp",
    "title": "Reseña de HolaOS: compara modelos locales y prueba un espacio de agentes",
    "seoTitle": "Reseña de HolaOS: benchmarks de modelos locales con Ollama",
    "intro": "HolaOS es el nombre de una app de escritorio gratuita en holaos.ai que ejecuta modelos abiertos con Ollama y deja que BenchClub califique las respuestas, y también de un espacio de trabajo de agentes en GitHub. Esta reseña explica cómo lo describen las fuentes, cómo instalarlo, qué dice el desarrollador sobre privacidad y con qué compararlo.",
    "metaDescription": "HolaOS es una app gratuita que ejecuta modelos abiertos con Ollama y los puntúa en BenchClub; su proyecto de GitHub describe un espacio de agentes.",
    "twitterDescription": "Reseña de HolaOS: app de escritorio que ejecuta modelos abiertos con Ollama y los puntúa en BenchClub. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas que ejecutan modelos abiertos con Ollama y quieren compararlos en benchmarks públicos, o que quieren conocer un espacio de trabajo de agentes.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña holaos",
    "targetKeywords": [
      "reseña holaos",
      "holaos benchmark ollama",
      "benchclub modelos locales",
      "app benchmark modelos locales",
      "holaos espacio de agentes"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS es una app de escritorio gratuita que ejecuta modelos abiertos en tu equipo con Ollama y envía las respuestas a BenchClub para calificarlas.** El proyecto de GitHub del mismo nombre describe un espacio de trabajo de agentes más amplio y orientado a lo local. Esta reseña se basa en los sitios web, el README y las páginas de releases, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿HolaOS ejecuta modelos locales?",
        "answer": "Sí, según el desarrollador: la app de holaos.ai encuentra Ollama, ejecuta modelos abiertos en tu equipo y envía cada respuesta a BenchClub para calificarla.",
        "bullets": [
          "Descarga gratuita; los modelos se ejecutan con Ollama.",
          "Apps para macOS, Windows y Linux, más una línea de comandos.",
          "La calificación y el uso compartido usan el servicio BenchClub, así que no es una herramienta sin conexión."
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
        "label": "Obtener HolaOS",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-holaos"
      },
      {
        "label": "Benchmarks y modelos locales",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS es una app de escritorio con línea de comandos que ejecuta modelos abiertos con Ollama en tu equipo y hace que BenchClub califique sus respuestas en benchmarks públicos."
          },
          {
            "type": "plain-terms",
            "text": "Tu equipo genera las respuestas y BenchClub las califica, así que hace falta conexión a internet y una cuenta de BenchClub."
          }
        ],
        "items": [
          "El README de GitHub describe HolaOS de otro modo: un espacio de trabajo de agentes de código abierto con apps, MCP, skills, memoria local compartida y agentes como Claude Code y Codex.",
          "holaos.ai dice que los modelos están empaquetados para Ollama y que la app encuentra e inicia Ollama por ti.",
          "La versión 0.2.5 se publicó el 13 de diciembre de 2026; la compilación más reciente, una beta, se publicó el 23 de diciembre de 2026.",
          "La licencia del repositorio es una Apache 2.0 modificada con condiciones comerciales y de marca adicionales; GitHub no detecta una licencia estándar.",
          "No se encontró política de privacidad ni página de términos en holaos.ai ni en benchclub.ai; consulta Privacidad y límites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener HolaOS",
        "content": [
          "**Descarga la app para tu sistema desde los enlaces de descarga de holaos.ai, o usa la instalación por línea de comandos, y luego inicia sesión en BenchClub para ejecutar benchmarks.** Los modelos se ejecutan con Ollama, que la app puede encontrar e iniciar."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "Elemento": "BenchClub metodología",
            "Enlace": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "El release 0.2.5 incluye archivos de macOS en DMG, PKG y ZIP, instaladores EXE para Windows, binarios de Linux, binarios de la línea de comandos y un script de instalación; las notas del release también mencionan paquetes de Homebrew. Las descargas de la app vienen del repositorio holaOS-app, no del repositorio de código holaOS."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "HolaOS"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "HolaOS": "0.2.5"
          },
          {
            "Atributo": "Última actualización",
            "HolaOS": "23 de diciembre de 2026 (última beta)"
          },
          {
            "Atributo": "Licencia",
            "HolaOS": "Apache 2.0 modificada (condiciones extra)"
          },
          {
            "Atributo": "Plataforma",
            "HolaOS": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Modelos locales",
            "HolaOS": "Ollama (holaos.ai); Ollama o vLLM (BenchClub)"
          },
          {
            "Atributo": "Agentes",
            "HolaOS": "Claude Code, Codex, agente propio (README)"
          },
          {
            "Atributo": "Precio",
            "HolaOS": "Gratis al inicio; planes para modelos integrados (README)"
          },
          {
            "Atributo": "Empresa",
            "HolaOS": "Holaboss (pie del sitio); sin dirección ni ley aplicable"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "Qué es HolaOS",
        "content": [
          "**Las fuentes describen HolaOS de dos maneras que se solapan.** En holaos.ai es una pequeña app nativa con línea de comandos que encuentra Ollama en tu equipo, descarga modelos abiertos empaquetados para él y ejecuta preguntas de benchmark con ellos.",
          "El README de holaboss-ai/holaOS describe en cambio un espacio de trabajo de agentes basado en Electron, con apps junto al agente, integraciones, servidores MCP, skills, memoria compartida en archivos locales de texto plano y agentes como Claude Code, Codex y uno integrado.",
          "PromptQuorum no encontró en ninguno de los dos sitios una indicación de cómo se relacionan ambas descripciones. La página de documentación enlazada desde holaos.ai trata otro producto, Holaboss, una plataforma para que las empresas operen empleados de IA."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "Benchmarks y modelos locales",
        "content": [
          "**En holaos.ai, cada ejecución envía preguntas de benchmark a tu equipo, un modelo de Ollama las responde una a una y BenchClub califica las respuestas.** La página de inicio enumera familias de modelos como Qwen, Gemma, Llama, Mistral, Nemotron, Phi, Granite, DeepSeek, gpt-oss, GLM, LFM y MiniCPM, y dice que cada una está empaquetada para Ollama.",
          "La página de metodología de BenchClub dice que las respuestas de opción múltiple se corrigen con una clave, las respuestas escritas las califica un modelo juez según una rúbrica y que nunca se toma una puntuación del propio equipo."
        ],
        "columns": [
          "Área",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Área": "Motor local",
            "Según las fuentes": "Ollama (holaos.ai); Ollama o vLLM (BenchClub)"
          },
          {
            "Área": "Calificación",
            "Según las fuentes": "En los servidores de BenchClub, no en tu equipo"
          },
          {
            "Área": "Resultados",
            "Según las fuentes": "Una página de ejecución que puedes compartir"
          },
          {
            "Área": "Línea de comandos",
            "Según las fuentes": "holaos list, status, login y run-set"
          },
          {
            "Área": "Espacio de agentes",
            "Según las fuentes": "Claude Code, Codex, agente propio (README)"
          },
          {
            "Área": "Memoria",
            "Según las fuentes": "Archivos de texto plano compartidos en disco (README)"
          },
          {
            "Área": "Modelos alojados",
            "Según las fuentes": "Modelos integrados o tus propias claves (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la página de metodología de BenchClub, tu equipo devuelve cada respuesta del modelo a BenchClub, que la califica.** PromptQuorum no inspeccionó el tráfico y el 23 de diciembre de 2026 no encontró política de privacidad ni términos en holaos.ai ni en benchclub.ai."
        ],
        "items": [
          "holaos.ai dice que conservas cada ejecución, con cada respuesta, su nota y su tiempo, en una página que puedes compartir.",
          "En las pruebas de agentes que se ejecutan en el equipo de un miembro, BenchClub dice que holaOS sustituye claves, tokens, direcciones de proveedores, la carpeta personal y el nombre de usuario en cada paso antes de enviar el registro de la prueba, capturas y archivos.",
          "El README dice que los archivos de trabajo, la memoria, los embeddings y el historial de sesiones permanecen en tu propio disco, que no hay copia de tu trabajo en sus servidores y que el desarrollador no puede ver tus datos. PromptQuorum no lo verificó.",
          "El README también describe modelos alojados integrados tras una cuenta de holaOS y la opción de usar tus propias claves; un modelo alojado recibe lo que le envías.",
          "Según el README, el agente pregunta antes de conectar una herramienta, leer un hilo o editar un archivo.",
          "El archivo de licencia prohíbe, sin permiso escrito, ofrecer holaOS como servicio alojado o integrarlo en un producto comercial, y prohíbe quitar el logotipo y el aviso de copyright del frontend; el uso interno en una organización no requiere licencia comercial.",
          "Las compilaciones más recientes son versiones preliminares (betas) que se publican con frecuencia, mientras que la versión estable es la 0.2.5."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS frente a las alternativas",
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
            "Herramienta": "HolaOS",
            "Elígela si": "Quieres puntuar modelos abiertos en tu propio equipo con benchmarks públicos",
            "Precio": "Gratis al inicio; planes para modelos integrados"
          },
          {
            "Herramienta": "[Kiln](/es/power-local-llm/kiln-review)",
            "Elígela si": "Quieres crear tus propias evaluaciones y conjuntos de datos para modelos locales",
            "Precio": "App gratis; funciones de pago en la nube"
          },
          {
            "Herramienta": "[LLMfit](/es/power-local-llm/llmfit-review)",
            "Elígela si": "Quieres saber qué modelos caben en tu hardware antes de descargarlos",
            "Precio": "Gratis, código abierto"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Elígela si": "Solo necesitas ejecutar modelos en local y usar tus propias herramientas",
            "Precio": "Gratis, código abierto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿HolaOS es gratis?",
            "a": "holaos.ai dice que es gratis y que los modelos se ejecutan con Ollama. El README indica que la app de escritorio es gratis al inicio y menciona planes para modelos alojados integrados; PromptQuorum no encontró precios."
          },
          {
            "q": "¿HolaOS es de código abierto?",
            "a": "El README llama a la licencia Apache 2.0 modificada con condiciones de distribución comercial y de marca, y GitHub no detecta una licencia estándar. Las descargas de la app vienen de un repositorio aparte, holaOS-app, que no muestra licencia en GitHub."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Ejecutar benchmarks requiere BenchClub, que califica las respuestas y usa un inicio de sesión de BenchClub, así que según su página de metodología no es una herramienta sin conexión."
          },
          {
            "q": "¿Qué hardware necesita?",
            "a": "Depende del modelo. La lista de modelos de ejemplo en holaos.ai muestra necesidades de memoria desde 8 GB para modelos pequeños hasta 22 GB para un modelo de 27B."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "HolaOS encaja con quienes quieren puntuar modelos abiertos en su propio hardware con benchmarks públicos compartidos, sin programar las evaluaciones.",
          "Las reservas: BenchClub hace la calificación, así que no funciona sin conexión; las fuentes describen el proyecto de forma distinta; no se encontró política de privacidad ni términos; la licencia añade condiciones comerciales; las compilaciones más recientes son betas; y PromptQuorum no lo ha probado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — resumen del producto, lista de modelos y descargas.",
          "[GitHub: holaOS](https://github.com/holaboss-ai/holaOS) — README, licencia y notas de seguridad.",
          "[Release 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — versión, fecha y archivos.",
          "[Metodología de BenchClub](https://www.benchclub.ai/methodology) — calificación y qué se envía."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Kiln](/es/power-local-llm/kiln-review) — un banco de trabajo para evaluaciones y ajuste fino.",
          "[Reseña de LLMfit](/es/power-local-llm/llmfit-review) — una herramienta que ordena modelos según tu hardware.",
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
    "heroImage": "/images/holaos-review-hero-fr.webp",
    "title": "Test de HolaOS : évaluer des modèles locaux et découvrir un espace d’agents",
    "seoTitle": "Test de HolaOS : benchmarks de modèles locaux avec Ollama",
    "intro": "HolaOS est le nom d’une appli de bureau gratuite sur holaos.ai qui exécute des modèles ouverts via Ollama et fait noter les réponses par BenchClub, ainsi que celui d’un espace de travail d’agents sur GitHub. Ce test explique comment les sources le décrivent, comment l’installer, ce que dit le développeur sur la confidentialité et ce qu’il faut comparer.",
    "metaDescription": "HolaOS est une appli gratuite qui exécute des modèles ouverts via Ollama et les note sur BenchClub ; son projet GitHub décrit un espace d’agents.",
    "twitterDescription": "Test de HolaOS : appli de bureau qui exécute des modèles ouverts via Ollama et les note sur BenchClub. Sources vérifiées, non testé en pratique.",
    "audience": "Personnes qui font tourner des modèles ouverts avec Ollama et veulent les comparer sur des benchmarks publics, ou qui veulent découvrir un espace de travail d’agents.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test holaos",
    "targetKeywords": [
      "test holaos",
      "holaos benchmark ollama",
      "benchclub modèles locaux",
      "appli benchmark modèles locaux",
      "holaos espace d’agents"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS est une appli de bureau gratuite qui exécute des modèles ouverts sur votre ordinateur via Ollama et envoie les réponses à BenchClub pour notation.** Le projet GitHub du même nom décrit un espace de travail d’agents plus large, axé sur le local. Ce test repose sur les sites web, le README et les pages de releases, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "HolaOS exécute-t-il des modèles locaux ?",
        "answer": "Oui, selon le développeur : l’appli de holaos.ai trouve Ollama, exécute des modèles ouverts sur votre ordinateur et envoie chaque réponse à BenchClub pour notation.",
        "bullets": [
          "Téléchargement gratuit ; les modèles tournent via Ollama.",
          "Applis pour macOS, Windows et Linux, plus une ligne de commande.",
          "La notation et le partage passent par le service BenchClub : ce n’est pas un outil hors ligne."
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
        "label": "Obtenir HolaOS",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que c’est",
        "anchor": "what-is-holaos"
      },
      {
        "label": "Benchmarks et modèles locaux",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS est une appli de bureau avec ligne de commande qui exécute des modèles ouverts via Ollama sur votre ordinateur et fait noter leurs réponses par BenchClub sur des benchmarks publics."
          },
          {
            "type": "plain-terms",
            "text": "Votre ordinateur produit les réponses et BenchClub les note : il faut une connexion internet et un compte BenchClub."
          }
        ],
        "items": [
          "Le README GitHub décrit HolaOS autrement : un espace de travail d’agents open source avec applis, MCP, skills, mémoire locale partagée et agents comme Claude Code et Codex.",
          "holaos.ai indique que les modèles sont empaquetés pour Ollama et que l’appli trouve et lance Ollama pour vous.",
          "La version 0.2.5 est sortie le 13 décembre 2026 ; le build le plus récent, une bêta, a été publié le 23 décembre 2026.",
          "La licence du dépôt est une Apache 2.0 modifiée avec des conditions commerciales et de marque supplémentaires ; GitHub ne détecte aucune licence standard.",
          "Aucune politique de confidentialité ni page de conditions n’a été trouvée sur holaos.ai ou benchclub.ai ; voir Confidentialité et limites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir HolaOS",
        "content": [
          "**Téléchargez l’appli pour votre système via les liens de téléchargement de holaos.ai, ou utilisez l’installation en ligne de commande, puis connectez-vous à BenchClub pour lancer des benchmarks.** Les modèles tournent via Ollama, que l’appli peut trouver et lancer."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "Élément": "Versions",
            "Lien": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "Élément": "BenchClub méthodologie",
            "Lien": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "La release 0.2.5 propose des fichiers macOS en DMG, PKG et ZIP, des installateurs EXE pour Windows, des binaires Linux, des binaires de ligne de commande et un script d’installation ; les notes de release citent aussi des paquets Homebrew. Les téléchargements de l’appli viennent du dépôt holaOS-app, pas du dépôt de code holaOS."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "HolaOS"
        ],
        "rows": [
          {
            "Critère": "Version",
            "HolaOS": "0.2.5"
          },
          {
            "Critère": "Dernière mise à jour",
            "HolaOS": "23 décembre 2026 (dernière bêta)"
          },
          {
            "Critère": "Licence",
            "HolaOS": "Apache 2.0 modifiée (conditions en plus)"
          },
          {
            "Critère": "Plateforme",
            "HolaOS": "macOS, Windows, Linux"
          },
          {
            "Critère": "Modèles locaux",
            "HolaOS": "Ollama (holaos.ai) ; Ollama ou vLLM (BenchClub)"
          },
          {
            "Critère": "Agents",
            "HolaOS": "Claude Code, Codex, agent intégré (README)"
          },
          {
            "Critère": "Prix",
            "HolaOS": "Gratuit au départ ; offres pour modèles intégrés (README)"
          },
          {
            "Critère": "Société",
            "HolaOS": "Holaboss (pied de page) ; ni adresse ni droit applicable trouvés"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "Ce qu’est HolaOS",
        "content": [
          "**Les sources décrivent HolaOS de deux façons qui se recoupent.** Sur holaos.ai, c’est une petite appli native avec ligne de commande qui trouve Ollama sur votre ordinateur, télécharge des modèles ouverts empaquetés pour lui et leur fait passer des questions de benchmark.",
          "Le README de holaboss-ai/holaOS décrit plutôt un espace de travail d’agents basé sur Electron, avec des applis à côté de l’agent, des intégrations, des serveurs MCP, des skills, une mémoire partagée en fichiers locaux en texte brut et des agents comme Claude Code, Codex et un agent intégré.",
          "PromptQuorum n’a trouvé sur aucun des deux sites d’indication sur le lien entre ces deux descriptions. La page de documentation liée depuis holaos.ai traite d’un autre produit, Holaboss, une plateforme permettant aux entreprises de faire travailler des employés IA."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "Benchmarks et modèles locaux",
        "content": [
          "**Sur holaos.ai, chaque exécution envoie des questions de benchmark à votre ordinateur, un modèle Ollama y répond une à une et BenchClub note les réponses.** La page d’accueil cite des familles de modèles dont Qwen, Gemma, Llama, Mistral, Nemotron, Phi, Granite, DeepSeek, gpt-oss, GLM, LFM et MiniCPM, et dit que chacune est empaquetée pour Ollama.",
          "La page de méthodologie de BenchClub indique que les réponses à choix multiples sont corrigées d’après une clé, que les réponses rédigées sont notées par un modèle juge selon une grille, et qu’un score n’est jamais repris de l’ordinateur lui-même."
        ],
        "columns": [
          "Domaine",
          "Selon les sources"
        ],
        "rows": [
          {
            "Domaine": "Moteur local",
            "Selon les sources": "Ollama (holaos.ai) ; Ollama ou vLLM (BenchClub)"
          },
          {
            "Domaine": "Notation",
            "Selon les sources": "Sur les serveurs de BenchClub, pas sur votre ordinateur"
          },
          {
            "Domaine": "Résultats",
            "Selon les sources": "Une page d’exécution partageable"
          },
          {
            "Domaine": "Ligne de commande",
            "Selon les sources": "holaos list, status, login et run-set"
          },
          {
            "Domaine": "Espace d’agents",
            "Selon les sources": "Claude Code, Codex, agent intégré (README)"
          },
          {
            "Domaine": "Mémoire",
            "Selon les sources": "Fichiers texte partagés sur le disque (README)"
          },
          {
            "Domaine": "Modèles hébergés",
            "Selon les sources": "Modèles intégrés ou vos propres clés (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la page de méthodologie de BenchClub, votre ordinateur renvoie chaque réponse du modèle à BenchClub, qui la note.** PromptQuorum n’a pas inspecté le trafic et n’a trouvé, le 23 décembre 2026, ni politique de confidentialité ni conditions sur holaos.ai ou benchclub.ai."
        ],
        "items": [
          "holaos.ai indique que vous gardez chaque exécution, avec chaque réponse, sa note et son temps, sur une page partageable.",
          "Pour les tests d’agents exécutés sur l’ordinateur d’un membre, BenchClub indique que holaOS remplace clés, jetons, adresses de fournisseurs, dossier personnel et nom de connexion à chaque étape avant l’envoi du journal du test, des captures et des fichiers.",
          "Le README indique que fichiers de travail, mémoire, embeddings et historique de sessions restent sur votre propre disque, qu’aucune copie de votre travail n’existe sur ses serveurs et que le développeur ne peut pas voir vos données. PromptQuorum ne l’a pas vérifié.",
          "Le README décrit aussi des modèles hébergés intégrés derrière un compte holaOS et la possibilité d’utiliser vos propres clés ; un modèle hébergé reçoit ce que vous lui envoyez.",
          "D’après le README, l’agent demande avant de connecter un outil, de lire un fil ou de modifier un fichier.",
          "Le fichier de licence interdit, sans autorisation écrite, de proposer holaOS comme service hébergé ou de l’intégrer dans un produit commercial, et interdit de retirer le logo et la mention de copyright du frontend ; l’usage interne dans une organisation ne demande pas de licence commerciale.",
          "Les builds les plus récents sont des préversions (bêtas) publiées souvent, alors que la version stable est la 0.2.5."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS face aux alternatives",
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
            "Outil": "HolaOS",
            "À choisir si": "Vous voulez noter des modèles ouverts sur votre ordinateur avec des benchmarks publics",
            "Prix": "Gratuit au départ ; offres pour modèles intégrés"
          },
          {
            "Outil": "[Kiln](/fr/power-local-llm/kiln-review)",
            "À choisir si": "Vous voulez créer vos propres évaluations et jeux de données pour modèles locaux",
            "Prix": "Appli gratuite ; fonctions cloud payantes"
          },
          {
            "Outil": "[LLMfit](/fr/power-local-llm/llmfit-review)",
            "À choisir si": "Vous voulez savoir quels modèles conviennent à votre matériel avant de les télécharger",
            "Prix": "Gratuit, open source"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "À choisir si": "Vous voulez seulement exécuter des modèles en local avec vos propres outils",
            "Prix": "Gratuit, open source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "HolaOS est-il gratuit ?",
            "a": "holaos.ai dit qu’il est gratuit et que les modèles tournent via Ollama. Le README indique que l’appli de bureau est gratuite au départ et mentionne des offres pour modèles hébergés intégrés ; PromptQuorum n’a pas trouvé de prix."
          },
          {
            "q": "HolaOS est-il open source ?",
            "a": "Le README parle d’une licence Apache 2.0 modifiée avec des conditions de distribution commerciale et de marque, et GitHub ne détecte aucune licence standard. Les téléchargements de l’appli viennent d’un dépôt distinct, holaOS-app, qui n’affiche aucune licence sur GitHub."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Les benchmarks nécessitent BenchClub, qui note les réponses et utilise une connexion BenchClub ; d’après sa page de méthodologie, ce n’est donc pas un outil hors ligne."
          },
          {
            "q": "De quel matériel a-t-il besoin ?",
            "a": "Cela dépend du modèle. La liste de modèles d’exemple sur holaos.ai indique des besoins en mémoire de 8 Go pour les petits modèles jusqu’à 22 Go pour un modèle de 27B."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "HolaOS convient à ceux qui veulent noter des modèles ouverts sur leur propre matériel avec des benchmarks publics partagés, sans scripter les évaluations.",
          "Les réserves : BenchClub assure la notation, donc ce n’est pas hors ligne ; les sources décrivent le projet différemment ; aucune politique de confidentialité ni page de conditions n’a été trouvée ; la licence ajoute des conditions commerciales ; les builds les plus récents sont des bêtas ; et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — présentation du produit, liste de modèles et téléchargements.",
          "[GitHub : holaOS](https://github.com/holaboss-ai/holaOS) — README, licence et notes de sécurité.",
          "[Release 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — version, date et fichiers.",
          "[Méthodologie de BenchClub](https://www.benchclub.ai/methodology) — notation et données envoyées."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Kiln](/fr/power-local-llm/kiln-review) — un atelier pour évaluations et fine-tuning.",
          "[Test de LLMfit](/fr/power-local-llm/llmfit-review) — un outil qui classe les modèles selon votre matériel.",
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
    "heroImage": "/images/holaos-review-hero-ja.webp",
    "title": "HolaOSレビュー：ローカルモデルのベンチマークとエージェント環境",
    "seoTitle": "HolaOSレビュー：Ollamaでローカルモデルを評価",
    "intro": "HolaOSは、holaos.aiで配布されているOllama経由でオープンモデルを動かしBenchClubに回答を採点させる無料のデスクトップアプリの名前であり、GitHubのエージェントワークスペースの名前でもあります。このレビューでは、情報源による説明の違い、導入方法、開発者が述べるプライバシーの扱い、比較先を取り上げます。",
    "metaDescription": "HolaOSは、Ollama経由でオープンモデルを動かしBenchClubのベンチマークで採点する無料のデスクトップアプリ。GitHubのプロジェクトはエージェント環境を説明しています。",
    "twitterDescription": "HolaOSレビュー：Ollama経由でオープンモデルを動かしBenchClubで採点するデスクトップアプリ。情報源を確認、実機テストは未実施。",
    "audience": "Ollamaでオープンモデルを動かし、公開ベンチマークで比較したい人、またはエージェントワークスペースを見てみたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "holaos レビュー",
    "targetKeywords": [
      "holaos レビュー",
      "holaos ベンチマーク ollama",
      "benchclub ローカルモデル",
      "ローカルモデル ベンチマーク アプリ",
      "holaos エージェント"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOSは、Ollama経由でオープンモデルをお使いのパソコンで動かし、回答を採点のためにBenchClubへ送る無料のデスクトップアプリです。** 同名のGitHubプロジェクトは、より広いローカル重視のエージェントワークスペースを説明しています。このレビューはウェブサイト、README、リリースページに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "HolaOSはローカルモデルを動かせますか？",
        "answer": "はい、開発者によると、holaos.aiのアプリはOllamaを見つけ、オープンモデルをお使いのパソコンで動かし、各回答を採点のためBenchClubへ送ります。",
        "bullets": [
          "無料でダウンロード可能。モデルはOllama経由で動作。",
          "macOS、Windows、Linux向けアプリとコマンドラインがある。",
          "採点と共有はBenchClubのサービスを使うため、オフライン用ツールではない。"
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
        "label": "HolaOSを入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "HolaOSとは",
        "anchor": "what-is-holaos"
      },
      {
        "label": "ベンチマークとローカルモデル",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOSは、Ollama経由でオープンモデルをパソコン上で動かし、その回答を公開ベンチマークでBenchClubに採点させる、コマンドライン付きのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "回答はお使いのパソコンが作り、採点はBenchClubが行うため、インターネット接続とBenchClubのサインインが必要です。"
          }
        ],
        "items": [
          "GitHubのREADMEは別の説明をしています。アプリ、MCP、スキル、共有ローカルメモリ、Claude CodeやCodexなどのエージェントを備えたオープンソースのエージェントワークスペースです。",
          "holaos.aiは、モデルはOllama向けにパッケージされ、アプリがOllamaを見つけて起動すると述べています。",
          "バージョン0.2.5は2026年12月13日に公開され、最新ビルド（ベータ）は2026年12月23日に公開されました。",
          "リポジトリのライセンスは、商用・ブランドに関する追加条件つきの改変Apache 2.0で、GitHubは標準ライセンスとして検出していません。",
          "holaos.aiとbenchclub.aiでは、プライバシーポリシーも利用規約のページも見つかりませんでした。「プライバシーと制限」を参照してください。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "HolaOSを入手",
        "content": [
          "**holaos.aiのダウンロードリンクからお使いのOS向けアプリを入手するか、コマンドラインでインストールし、BenchClubにサインインしてベンチマークを実行します。** モデルはOllama経由で動き、アプリがOllamaを見つけて起動できます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "項目": "リリース",
            "リンク": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "項目": "BenchClub 評価方法",
            "リンク": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "リリース0.2.5には、macOS用のDMG・PKG・ZIP、Windows用のセットアップEXE、Linuxのバイナリ、コマンドライン用バイナリ、インストールスクリプトがあり、リリースノートにはHomebrewのパッケージも挙げられています。アプリのダウンロードは、ソースコードのholaOSではなくholaOS-appリポジトリから提供されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "HolaOS"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "HolaOS": "0.2.5"
          },
          {
            "項目": "最終更新",
            "HolaOS": "2026年12月23日（最新ベータ版）"
          },
          {
            "項目": "ライセンス",
            "HolaOS": "改変Apache 2.0（追加条件あり）"
          },
          {
            "項目": "対応環境",
            "HolaOS": "macOS、Windows、Linux"
          },
          {
            "項目": "ローカルモデル",
            "HolaOS": "Ollama（holaos.ai）、Ollama／vLLM（BenchClub）"
          },
          {
            "項目": "エージェント",
            "HolaOS": "Claude Code、Codex、内蔵エージェント（README）"
          },
          {
            "項目": "料金",
            "HolaOS": "無料で開始。内蔵モデルは有料プラン（README）"
          },
          {
            "項目": "運営会社",
            "HolaOS": "Holaboss（サイトのフッター）。住所・準拠法は見つからず"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "HolaOSとは",
        "content": [
          "**情報源はHolaOSを、重なり合う2通りに説明しています。** holaos.aiでは、パソコン上のOllamaを見つけ、それ向けにパッケージされたオープンモデルをダウンロードし、ベンチマークの問題を解かせる、小さなネイティブアプリとコマンドラインです。",
          "holaboss-ai/holaOSのREADMEは、Electronベースのエージェントワークスペースを説明しています。エージェントの隣に並ぶアプリ、連携、MCPサーバー、スキル、ローカルのプレーンファイルで持つ共有メモリ、Claude CodeやCodex、内蔵エージェントなどを備えます。",
          "PromptQuorumは、どちらのサイトにも2つの説明の関係を示す記述を見つけられませんでした。holaos.aiからリンクされているドキュメントページは、企業がAI従業員を運用するためのプラットフォームHolabossという別の製品を扱っています。"
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "ベンチマークとローカルモデル",
        "content": [
          "**holaos.aiでは、実行のたびにベンチマークの問題がお使いのパソコンに届き、Ollamaのモデルが1問ずつ答え、BenchClubが回答を採点します。** トップページにはQwen、Gemma、Llama、Mistral、Nemotron、Phi、Granite、DeepSeek、gpt-oss、GLM、LFM、MiniCPMなどのモデルファミリーが挙げられ、それぞれOllama向けにパッケージされているとあります。",
          "BenchClubの方法論ページによると、選択式の回答は正解と照合され、記述式の回答は審査用モデルが採点基準に沿って採点し、スコアがパソコン側から採用されることはありません。"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "ローカル実行環境",
            "情報源の記載": "Ollama（holaos.ai）、Ollama／vLLM（BenchClub）"
          },
          {
            "項目": "採点",
            "情報源の記載": "BenchClubのサーバー側。パソコン上ではない"
          },
          {
            "項目": "結果",
            "情報源の記載": "共有できる実行結果ページ"
          },
          {
            "項目": "コマンドライン",
            "情報源の記載": "holaos の list、status、login、run-set"
          },
          {
            "項目": "エージェント環境",
            "情報源の記載": "Claude Code、Codex、内蔵エージェント（README）"
          },
          {
            "項目": "メモリ",
            "情報源の記載": "ディスク上の共有プレーンファイル（README）"
          },
          {
            "項目": "ホスト型モデル",
            "情報源の記載": "内蔵モデルまたは自分のキー（README）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**BenchClubの方法論ページによると、お使いのパソコンは各モデルの回答をBenchClubへ返し、BenchClubが採点します。** PromptQuorumは通信内容を調べておらず、2026年12月23日時点でholaos.aiにもbenchclub.aiにも、プライバシーポリシーや利用規約のページは見つかりませんでした。"
        ],
        "items": [
          "holaos.aiは、各実行を、すべての回答・その採点・所要時間とともに、共有できるページに保存できると述べています。",
          "メンバーのパソコンで実行するエージェントのテストについて、BenchClubは、テスト記録、スクリーンショット、ファイルを送る前に、holaOSが各ステップ内のキー、トークン、プロバイダーのアドレス、ホームフォルダー、ログイン名を置き換えると述べています。",
          "READMEは、作業ファイル、メモリ、埋め込み、セッション履歴はお使いのディスク上に残り、サーバー側に作業のコピーはなく、開発者はデータを見られないと述べています。PromptQuorumはこれを検証していません。",
          "READMEは、holaOSアカウントで使える内蔵のホスト型モデルと、自分のキーを使う方法も説明しています。ホスト型モデルは、送った内容を受け取ります。",
          "READMEによると、エージェントはツールの接続、スレッドの読み取り、ファイルの編集の前に確認を求めます。",
          "ライセンスファイルは、書面による許可なくholaOSをホスト型サービスとして提供することや商用製品に組み込むことを禁じ、フロントエンドのロゴと著作権表示の削除も禁じています。1つの組織内での利用に商用ライセンスは不要です。",
          "最新のビルドは頻繁に公開されるプレリリース（ベータ）で、安定版は0.2.5です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOSと代替候補",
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
            "ツール": "HolaOS",
            "向いている場合": "オープンモデルを自分のパソコンで公開ベンチマークにかけて採点したい",
            "料金": "無料で開始。内蔵モデルは有料プラン"
          },
          {
            "ツール": "[Kiln](/ja/power-local-llm/kiln-review)",
            "向いている場合": "ローカルモデル向けに独自の評価とデータセットを作りたい",
            "料金": "無料アプリ、クラウド機能は有料"
          },
          {
            "ツール": "[LLMfit](/ja/power-local-llm/llmfit-review)",
            "向いている場合": "ダウンロード前に自分のハードウェアに合うモデルを知りたい",
            "料金": "無料・オープンソース"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "向いている場合": "モデルをローカルで動かすだけで、自前のツールを使いたい",
            "料金": "無料・オープンソース"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "HolaOSは無料ですか？",
            "a": "holaos.aiは無料で、モデルはOllama経由で動くと述べています。READMEはデスクトップアプリは無料で始められるとし、内蔵のホスト型モデル向けのプランにも触れています。PromptQuorumは料金を見つけられませんでした。"
          },
          {
            "q": "HolaOSはオープンソースですか？",
            "a": "READMEは、商用配布とブランドに関する条件つきの改変Apache 2.0と説明しており、GitHubは標準ライセンスを検出していません。アプリのダウンロードは別のリポジトリholaOS-appから提供され、GitHub上でライセンスは表示されていません。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "ベンチマークの実行には、回答を採点しBenchClubのサインインを使うBenchClubが必要です。方法論ページによれば、オフライン用ツールではありません。"
          },
          {
            "q": "必要なハードウェアは？",
            "a": "モデルによります。holaos.aiの例のモデル一覧では、必要メモリは小型モデルの8 GBから27Bモデルの22 GBまでです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "HolaOSは、評価スクリプトを自作せずに、自分のハードウェア上のオープンモデルを共有の公開ベンチマークで採点したい人に向いています。",
          "留意点：採点はBenchClubが行うためオフラインでは使えないこと、情報源によってプロジェクトの説明が異なること、プライバシーポリシーや利用規約のページが見つからないこと、ライセンスに商用条件があること、最新ビルドがベータであること、そしてPromptQuorumがテストしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — 製品概要、モデル一覧、ダウンロード。",
          "[GitHub：holaOS](https://github.com/holaboss-ai/holaOS) — README、ライセンス、セキュリティの注記。",
          "[リリース0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — バージョン、日付、ファイル。",
          "[BenchClubの方法論](https://www.benchclub.ai/methodology) — 採点方法と送信される内容。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Kilnレビュー](/ja/power-local-llm/kiln-review) — 評価とファインチューニングのためのワークベンチ。",
          "[LLMfitレビュー](/ja/power-local-llm/llmfit-review) — ハードウェアへの適合度でモデルを並べるツール。",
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
    "heroImage": "/images/holaos-review-hero-zh.webp",
    "title": "HolaOS 评测：本地模型基准测试与智能体工作区",
    "seoTitle": "HolaOS 评测：用 Ollama 评测本地模型与智能体",
    "intro": "HolaOS 既是 holaos.ai 上一款免费桌面应用的名字，它通过 Ollama 运行开放模型并让 BenchClub 给回答打分，也是 GitHub 上一个智能体工作区的名字。本评测说明各来源如何描述它、如何安装、开发者对隐私的说法，以及可比较的选项。",
    "metaDescription": "HolaOS 是免费桌面应用，通过 Ollama 运行开放模型并在 BenchClub 基准上打分；其 GitHub 项目则描述一个智能体工作区。",
    "twitterDescription": "HolaOS 评测：通过 Ollama 运行开放模型并在 BenchClub 上打分的桌面应用。已核对来源，未做实际测试。",
    "audience": "用 Ollama 运行开放模型并想在公开基准上比较它们的人，或想了解智能体工作区的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "holaos 评测",
    "targetKeywords": [
      "holaos 评测",
      "holaos 基准测试 ollama",
      "benchclub 本地模型",
      "本地模型 基准测试 应用",
      "holaos 智能体工作区"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS 是一款免费桌面应用，通过 Ollama 在你的电脑上运行开放模型，并把回答发送到 BenchClub 打分。** 同名的 GitHub 项目则描述了一个更广、以本地为主的智能体工作区。本评测依据网站、README 和发布页，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "HolaOS 会运行本地模型吗？",
        "answer": "会，据开发者介绍：holaos.ai 的应用会找到 Ollama，在你的电脑上运行开放模型，并把每个回答发送到 BenchClub 打分。",
        "bullets": [
          "免费下载；模型通过 Ollama 运行。",
          "提供 macOS、Windows、Linux 应用和命令行。",
          "打分和分享使用 BenchClub 服务，因此不是离线工具。"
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
        "label": "获取 HolaOS",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "它是什么",
        "anchor": "what-is-holaos"
      },
      {
        "label": "基准测试与本地模型",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS 是一款带命令行的桌面应用，通过 Ollama 在你的电脑上运行开放模型，并让 BenchClub 在公开基准上给回答打分。"
          },
          {
            "type": "plain-terms",
            "text": "回答由你的电脑生成，打分由 BenchClub 完成，因此需要联网和 BenchClub 登录。"
          }
        ],
        "items": [
          "GitHub 的 README 描述不同：它是开源智能体工作区，带应用、MCP、技能、共享本地记忆，以及 Claude Code、Codex 等智能体。",
          "holaos.ai 称模型已针对 Ollama 打包，应用会为你找到并启动 Ollama。",
          "0.2.5 版本发布于 2026 年 12 月 13 日；最新构建（测试版）发布于 2026 年 12 月 23 日。",
          "仓库许可证是附加了商业和品牌条件的修改版 Apache 2.0；GitHub 未识别出标准许可证。",
          "在 holaos.ai 和 benchclub.ai 上未找到隐私政策或条款页面；详见“隐私与限制”。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 HolaOS",
        "content": [
          "**通过 holaos.ai 上的下载链接获取适合你系统的应用，或使用命令行安装，然后登录 BenchClub 运行基准测试。** 模型通过 Ollama 运行，应用可以找到并启动它。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "项目": "源代码",
            "链接": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "项目": "发布页",
            "链接": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "项目": "BenchClub 评测方法",
            "链接": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "0.2.5 版本提供 macOS 的 DMG、PKG 和 ZIP 文件、Windows 安装程序 EXE、Linux 二进制文件、命令行二进制文件和一个安装脚本；发布说明还提到 Homebrew 包。应用下载来自 holaOS-app 仓库，而不是源码仓库 holaOS。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "HolaOS"
        ],
        "rows": [
          {
            "项目": "版本",
            "HolaOS": "0.2.5"
          },
          {
            "项目": "最后更新",
            "HolaOS": "2026年12月23日（最新测试版）"
          },
          {
            "项目": "许可证",
            "HolaOS": "修改版 Apache 2.0（附加条件）"
          },
          {
            "项目": "平台",
            "HolaOS": "macOS、Windows、Linux"
          },
          {
            "项目": "本地模型",
            "HolaOS": "Ollama（holaos.ai）；Ollama 或 vLLM（BenchClub）"
          },
          {
            "项目": "智能体",
            "HolaOS": "Claude Code、Codex、内置智能体（README）"
          },
          {
            "项目": "价格",
            "HolaOS": "免费起步；内置模型有付费方案（README）"
          },
          {
            "项目": "公司",
            "HolaOS": "Holaboss（网站页脚）；未找到地址或适用法律"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "HolaOS 是什么",
        "content": [
          "**各来源以两种相互重叠的方式描述 HolaOS。** 在 holaos.ai 上，它是一个带命令行的小型原生应用，会在你的电脑上找到 Ollama，下载为其打包的开放模型，并让这些模型回答基准测试的题目。",
          "holaboss-ai/holaOS 的 README 则描述了一个基于 Electron 的智能体工作区，包含与智能体并排的应用、集成、MCP 服务器、技能、以本地纯文件保存的共享记忆，以及 Claude Code、Codex 和一个内置智能体。",
          "PromptQuorum 在两个网站上都没有找到说明这两种描述之间关系的内容。holaos.ai 链接的文档页讲的是另一个产品 Holaboss，一个让企业运营 AI 员工的平台。"
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "基准测试与本地模型",
        "content": [
          "**在 holaos.ai 上，每次运行都会把基准测试题发到你的电脑，由 Ollama 模型逐题回答，再由 BenchClub 给回答打分。** 首页列出的模型系列包括 Qwen、Gemma、Llama、Mistral、Nemotron、Phi、Granite、DeepSeek、gpt-oss、GLM、LFM 和 MiniCPM，并称每个都已针对 Ollama 打包。",
          "BenchClub 的方法说明页称：选择题按答案键判分，书面回答由评审模型按评分细则打分，分数绝不取自电脑本身。"
        ],
        "columns": [
          "方面",
          "来源说明"
        ],
        "rows": [
          {
            "方面": "本地运行时",
            "来源说明": "Ollama（holaos.ai）；Ollama 或 vLLM（BenchClub）"
          },
          {
            "方面": "打分",
            "来源说明": "在 BenchClub 的服务器上，而非你的电脑"
          },
          {
            "方面": "结果",
            "来源说明": "可分享的运行结果页"
          },
          {
            "方面": "命令行",
            "来源说明": "holaos 的 list、status、login、run-set"
          },
          {
            "方面": "智能体工作区",
            "来源说明": "Claude Code、Codex、内置智能体（README）"
          },
          {
            "方面": "记忆",
            "来源说明": "磁盘上的共享纯文本文件（README）"
          },
          {
            "方面": "托管模型",
            "来源说明": "内置模型或你自己的密钥（README）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据 BenchClub 的方法说明页，你的电脑会把每个模型回答返回给 BenchClub，由其打分。** PromptQuorum 未检查网络流量，且在 2026 年 12 月 23 日未在 holaos.ai 或 benchclub.ai 上找到隐私政策或条款页面。"
        ],
        "items": [
          "holaos.ai 称，每次运行的每个回答、其得分和用时都保存在一个你可以分享的页面上。",
          "对于在成员电脑上运行的智能体测试，BenchClub 称 holaOS 会在发送测试记录、截图和文件之前，替换每一步中的密钥、令牌、提供方地址、主目录和登录名。",
          "README 称，工作文件、记忆、嵌入和会话历史保留在你自己的磁盘上，其服务器上没有你工作的副本，开发者看不到你的数据。PromptQuorum 未对此核实。",
          "README 还描述了需 holaOS 账号使用的内置托管模型，以及自带密钥的选项；托管模型会收到你发给它的内容。",
          "据 README，智能体在连接工具、读取对话或编辑文件之前会先征求你的同意。",
          "许可证文件禁止在未获书面许可的情况下把 holaOS 作为托管服务提供或嵌入商业产品，并禁止移除前端中的徽标和版权信息；在单个组织内部使用无需商业许可证。",
          "最新构建是频繁发布的预发布测试版，稳定版为 0.2.5。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS 与同类工具",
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
            "工具": "HolaOS",
            "适合场景": "你想在自己的电脑上用公开基准给开放模型打分",
            "价格": "免费起步；内置模型有付费方案"
          },
          {
            "工具": "[Kiln](/zh/power-local-llm/kiln-review)",
            "适合场景": "你想为本地模型建立自己的评测和数据集",
            "价格": "应用免费；云端功能付费"
          },
          {
            "工具": "[LLMfit](/zh/power-local-llm/llmfit-review)",
            "适合场景": "你想在下载前知道哪些模型适合你的硬件",
            "价格": "免费，开源"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "适合场景": "你只想在本地运行模型并使用自己的工具",
            "价格": "免费，开源"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "HolaOS 免费吗？",
            "a": "holaos.ai 称它免费，模型通过 Ollama 运行。README 称桌面应用可免费开始使用，并提到内置托管模型的方案；PromptQuorum 未找到价格。"
          },
          {
            "q": "HolaOS 是开源的吗？",
            "a": "README 称许可证为带商业分发和品牌条件的修改版 Apache 2.0，GitHub 未识别出标准许可证。应用下载来自另一个仓库 holaOS-app，该仓库在 GitHub 上未显示许可证。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "运行基准测试需要 BenchClub，它负责给回答打分并使用 BenchClub 登录；据其方法说明页，它不是离线工具。"
          },
          {
            "q": "需要什么硬件？",
            "a": "取决于模型。holaos.ai 的示例模型列表显示内存需求从小模型的 8 GB 到 27B 模型的 22 GB。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "HolaOS 适合想在自己的硬件上用共享的公开基准给开放模型打分、又不想自己编写评测脚本的人。",
          "需要注意的是：打分由 BenchClub 完成，因此不能离线使用；各来源对项目的描述不一致；未找到隐私政策或条款页面；许可证附有商业条件；最新构建是测试版；而且 PromptQuorum 没有测试过它。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — 产品概览、模型列表和下载。",
          "[GitHub：holaOS](https://github.com/holaboss-ai/holaOS) — README、许可证和安全说明。",
          "[0.2.5 版本](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — 版本、日期和文件。",
          "[BenchClub 方法说明](https://www.benchclub.ai/methodology) — 打分方式和发送的内容。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Kiln 评测](/zh/power-local-llm/kiln-review) — 用于评测和微调的工作台。",
          "[LLMfit 评测](/zh/power-local-llm/llmfit-review) — 按硬件适配度给模型排序的工具。",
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
    "heroImage": "/images/holaos-review-hero-pt.webp",
    "title": "Análise do HolaOS: benchmarks de modelos locais e um espaço de agentes",
    "seoTitle": "Análise do HolaOS: benchmarks de modelos locais com Ollama",
    "intro": "HolaOS é o nome de um app de desktop gratuito em holaos.ai que executa modelos abertos pelo Ollama e deixa o BenchClub avaliar as respostas, e também de um espaço de trabalho de agentes no GitHub. Esta análise explica como as fontes o descrevem, como instalar, o que o desenvolvedor diz sobre privacidade e com o que comparar.",
    "metaDescription": "O HolaOS é um app gratuito que executa modelos abertos pelo Ollama e os pontua no BenchClub; o projeto no GitHub descreve um espaço de agentes.",
    "twitterDescription": "Análise do HolaOS: app de desktop que executa modelos abertos pelo Ollama e os pontua no BenchClub. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que executam modelos abertos com o Ollama e querem compará-los em benchmarks públicos, ou que querem conhecer um espaço de trabalho de agentes.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise holaos",
    "targetKeywords": [
      "análise holaos",
      "holaos benchmark ollama",
      "benchclub modelos locais",
      "app benchmark modelos locais",
      "holaos espaço de agentes"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O HolaOS é um app de desktop gratuito que executa modelos abertos no seu computador pelo Ollama e envia as respostas ao BenchClub para avaliação.** O projeto do GitHub com o mesmo nome descreve um espaço de trabalho de agentes mais amplo, voltado ao uso local. Esta análise se baseia nos sites, no README e nas páginas de releases, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O HolaOS executa modelos locais?",
        "answer": "Sim, segundo o desenvolvedor: o app de holaos.ai encontra o Ollama, executa modelos abertos no seu computador e envia cada resposta ao BenchClub para avaliação.",
        "bullets": [
          "Download gratuito; os modelos rodam pelo Ollama.",
          "Apps para macOS, Windows e Linux, além de uma linha de comando.",
          "A avaliação e o compartilhamento usam o serviço BenchClub, então não é uma ferramenta offline."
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
        "label": "Obter o HolaOS",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-holaos"
      },
      {
        "label": "Benchmarks e modelos locais",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "O HolaOS é um app de desktop com linha de comando que executa modelos abertos pelo Ollama no seu computador e faz o BenchClub avaliar as respostas em benchmarks públicos."
          },
          {
            "type": "plain-terms",
            "text": "Seu computador gera as respostas e o BenchClub as avalia, então é preciso conexão com a internet e uma conta do BenchClub."
          }
        ],
        "items": [
          "O README do GitHub descreve o HolaOS de outra forma: um espaço de trabalho de agentes de código aberto com apps, MCP, skills, memória local compartilhada e agentes como Claude Code e Codex.",
          "O holaos.ai diz que os modelos são empacotados para o Ollama e que o app encontra e inicia o Ollama para você.",
          "A versão 0.2.5 foi publicada em 13 de dezembro de 2026; o build mais recente, uma beta, saiu em 23 de dezembro de 2026.",
          "A licença do repositório é uma Apache 2.0 modificada com condições comerciais e de marca adicionais; o GitHub não detecta uma licença padrão.",
          "Não foi encontrada política de privacidade nem página de termos em holaos.ai ou benchclub.ai; veja Privacidade e limites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o HolaOS",
        "content": [
          "**Baixe o app para o seu sistema pelos links de download do holaos.ai, ou use a instalação por linha de comando, e depois entre no BenchClub para executar benchmarks.** Os modelos rodam pelo Ollama, que o app consegue encontrar e iniciar."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "Item": "Versões",
            "Link": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "Item": "BenchClub metodologia",
            "Link": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "O release 0.2.5 lista arquivos de macOS em DMG, PKG e ZIP, instaladores EXE para Windows, binários de Linux, binários da linha de comando e um script de instalação; as notas do release também citam pacotes do Homebrew. Os downloads do app vêm do repositório holaOS-app, não do repositório de código holaOS."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "HolaOS"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "HolaOS": "0.2.5"
          },
          {
            "Atributo": "Última atualização",
            "HolaOS": "23 de dezembro de 2026 (beta mais recente)"
          },
          {
            "Atributo": "Licença",
            "HolaOS": "Apache 2.0 modificada (condições extras)"
          },
          {
            "Atributo": "Plataforma",
            "HolaOS": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Modelos locais",
            "HolaOS": "Ollama (holaos.ai); Ollama ou vLLM (BenchClub)"
          },
          {
            "Atributo": "Agentes",
            "HolaOS": "Claude Code, Codex, agente próprio (README)"
          },
          {
            "Atributo": "Preço",
            "HolaOS": "Grátis para começar; planos para modelos integrados (README)"
          },
          {
            "Atributo": "Empresa",
            "HolaOS": "Holaboss (rodapé do site); sem endereço nem lei aplicável"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "O que é o HolaOS",
        "content": [
          "**As fontes descrevem o HolaOS de duas maneiras que se sobrepõem.** Em holaos.ai, é um pequeno app nativo com linha de comando que encontra o Ollama no seu computador, baixa modelos abertos empacotados para ele e executa perguntas de benchmark com eles.",
          "O README de holaboss-ai/holaOS descreve, em vez disso, um espaço de trabalho de agentes baseado em Electron, com apps ao lado do agente, integrações, servidores MCP, skills, memória compartilhada em arquivos locais de texto simples e agentes como Claude Code, Codex e um embutido.",
          "A PromptQuorum não encontrou em nenhum dos dois sites uma indicação de como as duas descrições se relacionam. A página de documentação ligada a partir de holaos.ai trata de outro produto, o Holaboss, uma plataforma para empresas operarem funcionários de IA."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "Benchmarks e modelos locais",
        "content": [
          "**Em holaos.ai, cada execução envia perguntas de benchmark ao seu computador, um modelo do Ollama as responde uma a uma e o BenchClub avalia as respostas.** A página inicial lista famílias de modelos como Qwen, Gemma, Llama, Mistral, Nemotron, Phi, Granite, DeepSeek, gpt-oss, GLM, LFM e MiniCPM, e diz que cada uma é empacotada para o Ollama.",
          "A página de metodologia do BenchClub diz que respostas de múltipla escolha são corrigidas por um gabarito, respostas escritas são avaliadas por um modelo juiz segundo uma rubrica e que a pontuação nunca é tomada do próprio computador."
        ],
        "columns": [
          "Área",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Área": "Motor local",
            "Segundo as fontes": "Ollama (holaos.ai); Ollama ou vLLM (BenchClub)"
          },
          {
            "Área": "Avaliação",
            "Segundo as fontes": "Nos servidores do BenchClub, não no seu computador"
          },
          {
            "Área": "Resultados",
            "Segundo as fontes": "Uma página de execução que você pode compartilhar"
          },
          {
            "Área": "Linha de comando",
            "Segundo as fontes": "holaos list, status, login e run-set"
          },
          {
            "Área": "Espaço de agentes",
            "Segundo as fontes": "Claude Code, Codex, agente próprio (README)"
          },
          {
            "Área": "Memória",
            "Segundo as fontes": "Arquivos de texto simples compartilhados no disco (README)"
          },
          {
            "Área": "Modelos hospedados",
            "Segundo as fontes": "Modelos integrados ou suas próprias chaves (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a página de metodologia do BenchClub, seu computador devolve cada resposta do modelo ao BenchClub, que a avalia.** A PromptQuorum não inspecionou o tráfego e, em 23 de dezembro de 2026, não encontrou política de privacidade nem termos em holaos.ai ou benchclub.ai."
        ],
        "items": [
          "O holaos.ai diz que você guarda cada execução, com cada resposta, sua nota e seu tempo, em uma página que pode compartilhar.",
          "Nos testes de agentes executados no computador de um membro, o BenchClub diz que o holaOS substitui chaves, tokens, endereços de provedores, a pasta pessoal e o nome de login em cada etapa antes de enviar o registro do teste, capturas e arquivos.",
          "O README diz que arquivos de trabalho, memória, embeddings e histórico de sessões ficam no seu próprio disco, que não há cópia do seu trabalho nos servidores e que o desenvolvedor não consegue ver seus dados. A PromptQuorum não verificou isso.",
          "O README também descreve modelos hospedados integrados atrás de uma conta holaOS e a opção de usar suas próprias chaves; um modelo hospedado recebe o que você envia a ele.",
          "Segundo o README, o agente pergunta antes de conectar uma ferramenta, ler uma conversa ou editar um arquivo.",
          "O arquivo de licença proíbe, sem permissão por escrito, oferecer o holaOS como serviço hospedado ou embuti-lo em um produto comercial, e proíbe remover o logotipo e o aviso de copyright do frontend; o uso interno em uma organização não exige licença comercial.",
          "Os builds mais recentes são versões preliminares (betas) publicadas com frequência, enquanto a versão estável é a 0.2.5."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS e as alternativas",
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
            "Ferramenta": "HolaOS",
            "Escolha se": "Você quer pontuar modelos abertos no seu computador com benchmarks públicos",
            "Preço": "Grátis para começar; planos para modelos integrados"
          },
          {
            "Ferramenta": "[Kiln](/pt/power-local-llm/kiln-review)",
            "Escolha se": "Você quer criar suas próprias avaliações e conjuntos de dados para modelos locais",
            "Preço": "App grátis; recursos pagos na nuvem"
          },
          {
            "Ferramenta": "[LLMfit](/pt/power-local-llm/llmfit-review)",
            "Escolha se": "Você quer saber quais modelos cabem no seu hardware antes de baixá-los",
            "Preço": "Grátis, código aberto"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Escolha se": "Você só precisa executar modelos localmente e usar suas próprias ferramentas",
            "Preço": "Grátis, código aberto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O HolaOS é gratuito?",
            "a": "O holaos.ai diz que é gratuito e que os modelos rodam pelo Ollama. O README diz que o app de desktop é grátis para começar e menciona planos para modelos hospedados integrados; a PromptQuorum não encontrou preços."
          },
          {
            "q": "O HolaOS é de código aberto?",
            "a": "O README chama a licença de Apache 2.0 modificada, com condições de distribuição comercial e de marca, e o GitHub não detecta uma licença padrão. Os downloads do app vêm de um repositório separado, holaOS-app, que não mostra licença no GitHub."
          },
          {
            "q": "Funciona offline?",
            "a": "Executar benchmarks exige o BenchClub, que avalia as respostas e usa um login do BenchClub; segundo sua página de metodologia, não é uma ferramenta offline."
          },
          {
            "q": "De que hardware precisa?",
            "a": "Depende do modelo. A lista de modelos de exemplo em holaos.ai mostra necessidades de memória de 8 GB para modelos pequenos até 22 GB para um modelo de 27B."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O HolaOS combina com quem quer pontuar modelos abertos no próprio hardware em benchmarks públicos compartilhados, sem programar as avaliações.",
          "As ressalvas: o BenchClub faz a avaliação, então não é offline; as fontes descrevem o projeto de formas diferentes; não foi encontrada política de privacidade nem página de termos; a licença traz condições comerciais; os builds mais recentes são betas; e a PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — visão geral do produto, lista de modelos e downloads.",
          "[GitHub: holaOS](https://github.com/holaboss-ai/holaOS) — README, licença e notas de segurança.",
          "[Release 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — versão, data e arquivos.",
          "[Metodologia do BenchClub](https://www.benchclub.ai/methodology) — avaliação e o que é enviado."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Kiln](/pt/power-local-llm/kiln-review) — uma bancada para avaliações e ajuste fino.",
          "[Análise do LLMfit](/pt/power-local-llm/llmfit-review) — uma ferramenta que ordena modelos pelo ajuste ao hardware.",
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
    "heroImage": "/images/holaos-review-hero-ar.webp",
    "title": "مراجعة HolaOS: اختبار النماذج المحلية ومساحة عمل للوكلاء",
    "seoTitle": "مراجعة HolaOS: اختبار النماذج المحلية عبر Ollama",
    "intro": "HolaOS اسم تطبيق مكتبي مجاني على holaos.ai يشغّل نماذج مفتوحة عبر Ollama ويدع BenchClub يقيّم الإجابات، وهو أيضًا اسم مساحة عمل للوكلاء على GitHub. توضح هذه المراجعة كيف تصفه المصادر، وكيفية تثبيته، وما يقوله المطوّر عن الخصوصية، وما يمكن مقارنته به.",
    "metaDescription": "HolaOS تطبيق مكتبي مجاني يشغّل نماذج مفتوحة عبر Ollama ويقيّمها على معايير BenchClub، بينما يصف مشروعه على GitHub مساحة عمل متكاملة للوكلاء.",
    "twitterDescription": "مراجعة HolaOS: تطبيق مكتبي يشغّل نماذج مفتوحة عبر Ollama ويقيّمها على BenchClub. المصادر مراجَعة دون اختبار عملي.",
    "audience": "من يشغّلون نماذج مفتوحة بـ Ollama ويريدون مقارنتها على معايير عامة، أو يريدون الاطلاع على مساحة عمل للوكلاء.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة holaos",
    "targetKeywords": [
      "مراجعة holaos",
      "holaos اختبار ollama",
      "benchclub نماذج محلية",
      "تطبيق اختبار النماذج المحلية",
      "holaos مساحة عمل الوكلاء"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS تطبيق مكتبي مجاني يشغّل نماذج مفتوحة على جهازك عبر Ollama ويرسل الإجابات إلى BenchClub لتقييمها.** ويصف مشروع GitHub بالاسم نفسه مساحة عمل للوكلاء أوسع وتركّز على العمل المحلي. تستند هذه المراجعة إلى المواقع وملف README وصفحات الإصدارات، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل HolaOS نماذج محلية؟",
        "answer": "نعم، بحسب المطوّر: يعثر تطبيق holaos.ai على Ollama ويشغّل نماذج مفتوحة على جهازك ويرسل كل إجابة إلى BenchClub لتقييمها.",
        "bullets": [
          "تنزيل مجاني؛ تعمل النماذج عبر Ollama.",
          "تطبيقات لأنظمة macOS وWindows وLinux مع سطر أوامر.",
          "يستخدم التقييم والمشاركة خدمة BenchClub، فهو ليس أداة تعمل دون اتصال."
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
        "label": "الحصول على HolaOS",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو",
        "anchor": "what-is-holaos"
      },
      {
        "label": "الاختبارات والنماذج المحلية",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS تطبيق مكتبي بسطر أوامر يشغّل نماذج مفتوحة عبر Ollama على جهازك ويجعل BenchClub يقيّم إجاباتها على معايير عامة."
          },
          {
            "type": "plain-terms",
            "text": "جهازك يولّد الإجابات وBenchClub يقيّمها، لذا يلزم اتصال بالإنترنت وتسجيل دخول إلى BenchClub."
          }
        ],
        "items": [
          "يصف README على GitHub المشروع بصورة مختلفة: مساحة عمل مفتوحة المصدر للوكلاء مع تطبيقات وMCP ومهارات وذاكرة محلية مشتركة ووكلاء مثل Claude Code وCodex.",
          "يقول holaos.ai إن النماذج معبّأة لـ Ollama وإن التطبيق يعثر على Ollama ويشغّله لك.",
          "صدر الإصدار 0.2.5 في 13 ديسمبر 2026؛ ونُشر أحدث بناء، وهو تجريبي (بيتا)، في 23 ديسمبر 2026.",
          "ترخيص المستودع هو Apache 2.0 معدَّل بشروط تجارية وشروط علامة إضافية؛ ولا يتعرف GitHub على ترخيص قياسي.",
          "لم تُعثر على سياسة خصوصية ولا صفحة شروط في holaos.ai أو benchclub.ai؛ انظر الخصوصية والحدود."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على HolaOS",
        "content": [
          "**نزّل التطبيق لنظامك من روابط التنزيل في holaos.ai، أو استخدم التثبيت عبر سطر الأوامر، ثم سجّل الدخول إلى BenchClub لتشغيل الاختبارات.** تعمل النماذج عبر Ollama الذي يمكن للتطبيق العثور عليه وتشغيله."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "البند": "BenchClub المنهجية",
            "الرابط": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "يضم الإصدار 0.2.5 ملفات macOS بصيغ DMG وPKG وZIP وملفات تثبيت EXE لنظام Windows وملفات تنفيذية للينكس وملفات تنفيذية لسطر الأوامر ونص تثبيت؛ وتذكر ملاحظات الإصدار أيضًا حزم Homebrew. تأتي تنزيلات التطبيق من مستودع holaOS-app لا من مستودع الشيفرة holaOS."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "HolaOS"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "HolaOS": "0.2.5"
          },
          {
            "البند": "آخر تحديث",
            "HolaOS": "23 ديسمبر 2026 (أحدث بناء تجريبي)"
          },
          {
            "البند": "الرخصة",
            "HolaOS": "Apache 2.0 معدَّل (شروط إضافية)"
          },
          {
            "البند": "المنصة",
            "HolaOS": "macOS وWindows وLinux"
          },
          {
            "البند": "النماذج المحلية",
            "HolaOS": "Ollama (holaos.ai)؛ Ollama أو vLLM (BenchClub)"
          },
          {
            "البند": "الوكلاء",
            "HolaOS": "Claude Code وCodex ووكيل مدمج (README)"
          },
          {
            "البند": "السعر",
            "HolaOS": "مجاني للبدء؛ خطط للنماذج المدمجة (README)"
          },
          {
            "البند": "الشركة",
            "HolaOS": "Holaboss (تذييل الموقع)؛ لا عنوان ولا قانون مطبَّق"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "ما هو HolaOS",
        "content": [
          "**تصف المصادر HolaOS بطريقتين متداخلتين.** في holaos.ai هو تطبيق أصلي صغير بسطر أوامر يعثر على Ollama في جهازك وينزّل نماذج مفتوحة معبّأة له ويجري عبرها أسئلة الاختبار.",
          "أما README في holaboss-ai/holaOS فيصف مساحة عمل للوكلاء مبنية على Electron، فيها تطبيقات إلى جانب الوكيل وتكاملات وخوادم MCP ومهارات وذاكرة مشتركة في ملفات نصية محلية ووكلاء مثل Claude Code وCodex ووكيل مدمج.",
          "لم تجد PromptQuorum في أيٍّ من الموقعين ما يوضّح العلاقة بين الوصفين. وتتناول صفحة التوثيق المرتبطة من holaos.ai منتجًا آخر هو Holaboss، منصة تتيح للشركات تشغيل موظفين من الذكاء الاصطناعي."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "الاختبارات والنماذج المحلية",
        "content": [
          "**في holaos.ai، تُرسل كل جولة أسئلة الاختبار إلى جهازك، ويجيب عنها نموذج Ollama واحدًا بعد الآخر، ثم يقيّم BenchClub الإجابات.** تذكر الصفحة الرئيسية عائلات نماذج منها Qwen وGemma وLlama وMistral وNemotron وPhi وGranite وDeepSeek وgpt-oss وGLM وLFM وMiniCPM، وتقول إن كل عائلة معبّأة لـ Ollama.",
          "تقول صفحة المنهجية في BenchClub إن إجابات الاختيار من متعدد تُصحَّح بمفتاح الإجابة، وإن الإجابات المكتوبة يقيّمها نموذج محكِّم وفق معيار تقييم، وإن الدرجة لا تُؤخذ أبدًا من الجهاز نفسه."
        ],
        "columns": [
          "المجال",
          "بحسب المصادر"
        ],
        "rows": [
          {
            "المجال": "بيئة التشغيل المحلية",
            "بحسب المصادر": "Ollama (holaos.ai)؛ Ollama أو vLLM (BenchClub)"
          },
          {
            "المجال": "التقييم",
            "بحسب المصادر": "على خوادم BenchClub لا على جهازك"
          },
          {
            "المجال": "النتائج",
            "بحسب المصادر": "صفحة جولة يمكنك مشاركتها"
          },
          {
            "المجال": "سطر الأوامر",
            "بحسب المصادر": "holaos list وstatus وlogin وrun-set"
          },
          {
            "المجال": "مساحة عمل الوكلاء",
            "بحسب المصادر": "Claude Code وCodex ووكيل مدمج (README)"
          },
          {
            "المجال": "الذاكرة",
            "بحسب المصادر": "ملفات نصية مشتركة على القرص (README)"
          },
          {
            "المجال": "النماذج المستضافة",
            "بحسب المصادر": "نماذج مدمجة أو مفاتيحك الخاصة (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب صفحة المنهجية في BenchClub، يعيد جهازك كل إجابة من النموذج إلى BenchClub الذي يقيّمها.** لم تفحص PromptQuorum حركة الشبكة، ولم تجد في 23 ديسمبر 2026 سياسة خصوصية ولا شروطًا في holaos.ai أو benchclub.ai."
        ],
        "items": [
          "يقول holaos.ai إنك تحتفظ بكل جولة، مع كل إجابة ودرجتها ووقتها، في صفحة يمكنك مشاركتها.",
          "في اختبارات الوكلاء التي تعمل على جهاز عضو، يقول BenchClub إن holaOS يستبدل المفاتيح والرموز وعناوين المزوّدين والمجلد الرئيسي واسم الدخول في كل خطوة قبل إرسال سجل الاختبار ولقطات الشاشة والملفات.",
          "يقول README إن ملفات العمل والذاكرة والتضمينات وسجل الجلسات تبقى على قرصك، وإنه لا توجد نسخة من عملك على خوادمه، وإن المطوّر لا يستطيع رؤية بياناتك. لم تتحقق PromptQuorum من ذلك.",
          "يصف README أيضًا نماذج مستضافة مدمجة خلف حساب holaOS وخيار استخدام مفاتيحك الخاصة؛ والنموذج المستضاف يتلقى ما ترسله إليه.",
          "بحسب README يسأل الوكيل قبل ربط أداة أو قراءة محادثة أو تعديل ملف.",
          "يمنع ملف الترخيص، دون إذن كتابي، تقديم holaOS كخدمة مستضافة أو تضمينه في منتج تجاري، ويمنع إزالة الشعار وإشعار حقوق النشر في الواجهة؛ ولا يحتاج الاستخدام الداخلي داخل مؤسسة واحدة إلى ترخيص تجاري.",
          "أحدث البنيات إصدارات تجريبية (بيتا) تُنشر باستمرار، بينما الإصدار المستقر هو 0.2.5."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS مقارنة بالبدائل",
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
            "الأداة": "HolaOS",
            "اخترها إذا": "تريد تقييم نماذج مفتوحة على جهازك بمعايير عامة",
            "السعر": "مجاني للبدء؛ خطط للنماذج المدمجة"
          },
          {
            "الأداة": "[Kiln](/ar/power-local-llm/kiln-review)",
            "اخترها إذا": "تريد بناء اختبارات ومجموعات بيانات خاصة بك للنماذج المحلية",
            "السعر": "تطبيق مجاني؛ ميزات سحابية مدفوعة"
          },
          {
            "الأداة": "[LLMfit](/ar/power-local-llm/llmfit-review)",
            "اخترها إذا": "تريد معرفة النماذج التي تناسب عتادك قبل تنزيلها",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "اخترها إذا": "تحتاج فقط إلى تشغيل النماذج محليًا واستخدام أدواتك",
            "السعر": "مجاني، مفتوح المصدر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل HolaOS مجاني؟",
            "a": "يقول holaos.ai إنه مجاني وإن النماذج تعمل عبر Ollama. ويقول README إن تطبيق سطح المكتب مجاني للبدء ويذكر خططًا للنماذج المستضافة المدمجة؛ ولم تجد PromptQuorum أسعارًا."
          },
          {
            "q": "هل HolaOS مفتوح المصدر؟",
            "a": "يصف README الترخيص بأنه Apache 2.0 معدَّل بشروط للتوزيع التجاري والعلامة، ولا يتعرف GitHub على ترخيص قياسي. وتأتي تنزيلات التطبيق من مستودع منفصل هو holaOS-app لا يعرض ترخيصًا على GitHub."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "يتطلب تشغيل الاختبارات BenchClub الذي يقيّم الإجابات ويستخدم تسجيل دخول BenchClub؛ وبحسب صفحة المنهجية فهو ليس أداة تعمل دون اتصال."
          },
          {
            "q": "ما العتاد المطلوب؟",
            "a": "يعتمد على النموذج. تُظهر قائمة النماذج التجريبية في holaos.ai احتياجات ذاكرة من 8 غيغابايت للنماذج الصغيرة إلى 22 غيغابايت لنموذج 27B."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب HolaOS من يريدون تقييم نماذج مفتوحة على عتادهم بمعايير عامة مشتركة دون كتابة سكربتات تقييم.",
          "التحفظات: يتولى BenchClub التقييم فلا يعمل دون اتصال؛ وتصف المصادر المشروع بصور مختلفة؛ ولم تُعثر على سياسة خصوصية ولا صفحة شروط؛ والترخيص يتضمن شروطًا تجارية؛ وأحدث البنيات تجريبية؛ ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — نظرة عامة على المنتج وقائمة النماذج والتنزيلات.",
          "[GitHub: holaOS](https://github.com/holaboss-ai/holaOS) — README والترخيص وملاحظات الأمان.",
          "[الإصدار 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — الإصدار والتاريخ والملفات.",
          "[منهجية BenchClub](https://www.benchclub.ai/methodology) — التقييم وما يُرسل."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Kiln](/ar/power-local-llm/kiln-review) — منصة عمل للتقييم والضبط الدقيق.",
          "[مراجعة LLMfit](/ar/power-local-llm/llmfit-review) — أداة ترتّب النماذج بحسب ملاءمتها للعتاد.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/holaos-review-hero-ko.webp",
    "title": "HolaOS 리뷰: 로컬 모델 벤치마크와 에이전트 워크스페이스",
    "seoTitle": "HolaOS 리뷰: Ollama로 로컬 모델 벤치마크",
    "intro": "HolaOS는 Ollama로 오픈 모델을 실행하고 BenchClub가 답변을 채점하게 하는 holaos.ai의 무료 데스크톱 앱 이름이자, GitHub의 에이전트 워크스페이스 이름입니다. 이 리뷰는 출처별 설명의 차이, 설치 방법, 개발자가 밝히는 개인정보 처리, 비교 대상을 다룹니다.",
    "metaDescription": "HolaOS는 Ollama로 오픈 모델을 실행하고 BenchClub 벤치마크로 점수를 매기는 무료 데스크톱 앱이며, GitHub 프로젝트는 에이전트 워크스페이스를 설명합니다.",
    "twitterDescription": "HolaOS 리뷰: Ollama로 오픈 모델을 실행하고 BenchClub에서 점수를 매기는 데스크톱 앱. 출처 확인, 직접 테스트 안 함.",
    "audience": "Ollama로 오픈 모델을 돌리며 공개 벤치마크로 비교하고 싶은 사람, 또는 에이전트 워크스페이스를 살펴보고 싶은 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "holaos 리뷰",
    "targetKeywords": [
      "holaos 리뷰",
      "holaos 벤치마크 ollama",
      "benchclub 로컬 모델",
      "로컬 모델 벤치마크 앱",
      "holaos 에이전트 워크스페이스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**HolaOS는 Ollama로 오픈 모델을 내 컴퓨터에서 실행하고 답변을 채점하도록 BenchClub로 보내는 무료 데스크톱 앱입니다.** 같은 이름의 GitHub 프로젝트는 더 넓고 로컬 중심인 에이전트 워크스페이스를 설명합니다. 이 리뷰는 웹사이트, README, 릴리스 페이지를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "HolaOS는 로컬 모델을 실행하나요?",
        "answer": "네, 개발자에 따르면 holaos.ai 앱은 Ollama를 찾아 오픈 모델을 내 컴퓨터에서 실행하고 각 답변을 채점하도록 BenchClub로 보냅니다.",
        "bullets": [
          "무료 다운로드, 모델은 Ollama로 실행.",
          "macOS, Windows, Linux 앱과 명령줄 제공.",
          "채점과 공유는 BenchClub 서비스를 쓰므로 오프라인 도구는 아님."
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
        "label": "HolaOS 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "무엇인가",
        "anchor": "what-is-holaos"
      },
      {
        "label": "벤치마크와 로컬 모델",
        "anchor": "benchmarks-ollama-and-local-models"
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
            "text": "HolaOS는 Ollama로 오픈 모델을 내 컴퓨터에서 실행하고 BenchClub가 공개 벤치마크로 답변을 채점하게 하는, 명령줄을 갖춘 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "답변은 내 컴퓨터가 만들고 채점은 BenchClub가 하므로 인터넷 연결과 BenchClub 로그인이 필요합니다."
          }
        ],
        "items": [
          "GitHub README는 다르게 설명합니다. 앱, MCP, 스킬, 공유 로컬 메모리, Claude Code·Codex 같은 에이전트를 갖춘 오픈소스 에이전트 워크스페이스입니다.",
          "holaos.ai는 모델이 Ollama용으로 패키징되어 있고 앱이 Ollama를 찾아 시작해 준다고 밝힙니다.",
          "0.2.5 버전은 2026년 12월 13일에 공개되었고, 최신 빌드(베타)는 2026년 12월 23일에 공개되었습니다.",
          "저장소 라이선스는 상업·브랜드 관련 조건이 추가된 수정 Apache 2.0이며, GitHub는 표준 라이선스로 인식하지 않습니다.",
          "holaos.ai와 benchclub.ai에서는 개인정보 처리방침이나 약관 페이지를 찾지 못했습니다. \"개인정보와 한계\"를 참고하세요."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "HolaOS 받기",
        "content": [
          "**holaos.ai의 다운로드 링크에서 사용 중인 OS용 앱을 받거나 명령줄 설치를 쓴 다음, BenchClub에 로그인해 벤치마크를 실행합니다.** 모델은 Ollama로 실행되며 앱이 Ollama를 찾아 시작할 수 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[holaos.ai](https://www.holaos.ai/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[holaboss-ai/holaOS](https://github.com/holaboss-ai/holaOS)"
          },
          {
            "항목": "릴리스",
            "링크": "[HolaOS 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5)"
          },
          {
            "항목": "BenchClub 방법론",
            "링크": "[benchclub.ai/methodology](https://www.benchclub.ai/methodology)"
          }
        ],
        "note": "릴리스 0.2.5에는 macOS용 DMG·PKG·ZIP, Windows 설치 EXE, Linux 바이너리, 명령줄 바이너리, 설치 스크립트가 있고 릴리스 노트는 Homebrew 패키지도 언급합니다. 앱 다운로드는 소스 저장소 holaOS가 아니라 holaOS-app 저장소에서 제공됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "HolaOS"
        ],
        "rows": [
          {
            "항목": "버전",
            "HolaOS": "0.2.5"
          },
          {
            "항목": "최근 업데이트",
            "HolaOS": "2026년 12월 23일(최신 베타 빌드)"
          },
          {
            "항목": "라이선스",
            "HolaOS": "수정 Apache 2.0(추가 조건)"
          },
          {
            "항목": "플랫폼",
            "HolaOS": "macOS, Windows, Linux"
          },
          {
            "항목": "로컬 모델",
            "HolaOS": "Ollama(holaos.ai), Ollama·vLLM(BenchClub)"
          },
          {
            "항목": "에이전트",
            "HolaOS": "Claude Code, Codex, 내장 에이전트(README)"
          },
          {
            "항목": "가격",
            "HolaOS": "무료로 시작, 내장 모델은 요금제(README)"
          },
          {
            "항목": "회사",
            "HolaOS": "Holaboss(사이트 하단), 주소·준거법은 찾지 못함"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-holaos",
        "title": "HolaOS란",
        "content": [
          "**출처들은 HolaOS를 서로 겹치는 두 가지 방식으로 설명합니다.** holaos.ai에서는 컴퓨터의 Ollama를 찾아 그에 맞게 패키징된 오픈 모델을 내려받고 벤치마크 문제를 풀게 하는 작은 네이티브 앱과 명령줄입니다.",
          "holaboss-ai/holaOS의 README는 Electron 기반 에이전트 워크스페이스를 설명합니다. 에이전트 옆에 놓이는 앱, 연동, MCP 서버, 스킬, 로컬 일반 파일로 저장되는 공유 메모리, Claude Code·Codex·내장 에이전트 등이 있습니다.",
          "PromptQuorum은 두 사이트 어디에서도 이 두 설명의 관계를 밝히는 내용을 찾지 못했습니다. holaos.ai에서 링크된 문서 페이지는 기업이 AI 직원을 운영하는 플랫폼 Holaboss라는 다른 제품을 다룹니다."
        ]
      },
      "details": {
        "id": "benchmarks-ollama-and-local-models",
        "title": "벤치마크와 로컬 모델",
        "content": [
          "**holaos.ai에서는 실행할 때마다 벤치마크 문제가 내 컴퓨터로 오고, Ollama 모델이 하나씩 답하며, BenchClub가 답변을 채점합니다.** 첫 화면에는 Qwen, Gemma, Llama, Mistral, Nemotron, Phi, Granite, DeepSeek, gpt-oss, GLM, LFM, MiniCPM 등의 모델 계열이 나오며, 각각 Ollama용으로 패키징되어 있다고 합니다.",
          "BenchClub 방법론 페이지에 따르면 객관식 답은 정답표로 채점하고, 서술형 답은 심사 모델이 채점 기준에 따라 채점하며, 점수를 컴퓨터 쪽에서 가져오는 일은 없습니다."
        ],
        "columns": [
          "영역",
          "출처 기준"
        ],
        "rows": [
          {
            "영역": "로컬 런타임",
            "출처 기준": "Ollama(holaos.ai), Ollama·vLLM(BenchClub)"
          },
          {
            "영역": "채점",
            "출처 기준": "내 컴퓨터가 아닌 BenchClub 서버에서"
          },
          {
            "영역": "결과",
            "출처 기준": "공유할 수 있는 실행 결과 페이지"
          },
          {
            "영역": "명령줄",
            "출처 기준": "holaos list, status, login, run-set"
          },
          {
            "영역": "에이전트 워크스페이스",
            "출처 기준": "Claude Code, Codex, 내장 에이전트(README)"
          },
          {
            "영역": "메모리",
            "출처 기준": "디스크의 공유 일반 파일(README)"
          },
          {
            "영역": "호스팅 모델",
            "출처 기준": "내장 모델 또는 내 키(README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**BenchClub 방법론 페이지에 따르면 내 컴퓨터는 각 모델 답변을 BenchClub로 돌려보내고, BenchClub가 채점합니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았으며, 2026년 12월 23일 기준 holaos.ai와 benchclub.ai에서 개인정보 처리방침이나 약관 페이지를 찾지 못했습니다."
        ],
        "items": [
          "holaos.ai는 실행 결과를 모든 답변, 점수, 소요 시간과 함께 공유할 수 있는 페이지로 보관한다고 밝힙니다.",
          "회원의 컴퓨터에서 실행하는 에이전트 테스트에 대해 BenchClub는 테스트 기록, 스크린샷, 파일을 보내기 전에 holaOS가 각 단계의 키, 토큰, 제공자 주소, 홈 폴더, 로그인 이름을 바꾼다고 밝힙니다.",
          "README는 작업 파일, 메모리, 임베딩, 세션 기록이 내 디스크에 남고, 서버에 내 작업의 사본이 없으며, 개발자가 내 데이터를 볼 수 없다고 밝힙니다. PromptQuorum은 이를 검증하지 않았습니다.",
          "README는 holaOS 계정을 통한 내장 호스팅 모델과 자신의 키를 쓰는 방법도 설명합니다. 호스팅 모델은 보낸 내용을 받습니다.",
          "README에 따르면 에이전트는 도구를 연결하거나 스레드를 읽거나 파일을 편집하기 전에 먼저 묻습니다.",
          "라이선스 파일은 서면 허가 없이 holaOS를 호스팅 서비스로 제공하거나 상용 제품에 포함하는 것과 프런트엔드의 로고·저작권 표기를 제거하는 것을 금지하며, 한 조직 내부 사용에는 상업 라이선스가 필요 없습니다.",
          "최신 빌드는 자주 공개되는 사전 릴리스(베타)이며 안정 버전은 0.2.5입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "HolaOS와 대안 비교",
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
            "도구": "HolaOS",
            "이럴 때 선택": "오픈 모델을 내 컴퓨터에서 공개 벤치마크로 채점하고 싶다",
            "가격": "무료로 시작, 내장 모델은 요금제"
          },
          {
            "도구": "[Kiln](/ko/power-local-llm/kiln-review)",
            "이럴 때 선택": "로컬 모델용으로 나만의 평가와 데이터셋을 만들고 싶다",
            "가격": "무료 앱, 클라우드 기능은 유료"
          },
          {
            "도구": "[LLMfit](/ko/power-local-llm/llmfit-review)",
            "이럴 때 선택": "다운로드 전에 내 하드웨어에 맞는 모델을 알고 싶다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "이럴 때 선택": "모델을 로컬에서 실행만 하고 내 도구를 쓰고 싶다",
            "가격": "무료, 오픈소스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "HolaOS는 무료인가요?",
            "a": "holaos.ai는 무료이며 모델이 Ollama로 실행된다고 밝힙니다. README는 데스크톱 앱을 무료로 시작할 수 있다고 하고 내장 호스팅 모델용 요금제를 언급합니다. PromptQuorum은 가격을 찾지 못했습니다."
          },
          {
            "q": "HolaOS는 오픈소스인가요?",
            "a": "README는 라이선스를 상업적 배포와 브랜드 조건이 있는 수정 Apache 2.0이라고 설명하며, GitHub는 표준 라이선스를 인식하지 않습니다. 앱 다운로드는 별도 저장소 holaOS-app에서 제공되며 GitHub에 라이선스가 표시되지 않습니다."
          },
          {
            "q": "오프라인에서 되나요?",
            "a": "벤치마크 실행에는 답변을 채점하고 BenchClub 로그인을 쓰는 BenchClub가 필요합니다. 방법론 페이지에 따르면 오프라인 도구가 아닙니다."
          },
          {
            "q": "어떤 하드웨어가 필요한가요?",
            "a": "모델에 따라 다릅니다. holaos.ai의 예시 모델 목록은 작은 모델의 8GB부터 27B 모델의 22GB까지 필요한 메모리를 보여 줍니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "HolaOS는 평가 스크립트를 직접 짜지 않고 내 하드웨어의 오픈 모델을 공유된 공개 벤치마크로 채점하고 싶은 사람에게 맞습니다.",
          "유의할 점은 BenchClub가 채점하므로 오프라인이 아니라는 것, 출처마다 프로젝트 설명이 다르다는 것, 개인정보 처리방침과 약관 페이지를 찾지 못했다는 것, 라이선스에 상업 조건이 있다는 것, 최신 빌드가 베타라는 것, 그리고 PromptQuorum이 직접 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[holaos.ai](https://www.holaos.ai/) — 제품 개요, 모델 목록, 다운로드.",
          "[GitHub: holaOS](https://github.com/holaboss-ai/holaOS) — README, 라이선스, 보안 안내.",
          "[릴리스 0.2.5](https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5) — 버전, 날짜, 파일.",
          "[BenchClub 방법론](https://www.benchclub.ai/methodology) — 채점 방식과 전송되는 내용."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Kiln 리뷰](/ko/power-local-llm/kiln-review) — 평가와 파인튜닝을 위한 워크벤치.",
          "[LLMfit 리뷰](/ko/power-local-llm/llmfit-review) — 하드웨어 적합도로 모델을 정렬하는 도구.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
