// PR-Agent Review: open-source AI pull-request reviewer, community-maintained (hybrid: cloud model by default, Ollama / vLLM documented)
// Slug: pr-agent-review
// Facts read 2026-12-21 from github.com/The-PR-Agent/pr-agent (README, SECURITY.md, LICENSE, configuration.toml, docs, Releases v0.51.0, GitHub API). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-19; latest release v0.51.0 on 2026-11-30).
// Keep distinct from the commercial Qodo product.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-en.webp",
    "title": "PR-Agent Review: Open-Source AI Pull Request Reviewer",
    "seoTitle": "PR-Agent Review: Open-Source AI Code Review Tool",
    "intro": "PR-Agent is an MIT-licensed tool that uses a language model to review and describe pull requests. You run it yourself and choose the model, including a local one. This review covers setup, what stays on your machines, the limits the project states and how it differs from Qodo.",
    "metaDescription": "PR-Agent reviews pull requests with the model you choose, including Ollama. MIT licence, setup, data flow, limits and how it differs from Qodo.",
    "twitterDescription": "PR-Agent review: open-source AI pull request reviewer you run yourself. Sources checked, not hands-on tested.",
    "audience": "Developers and teams who want an automated first pass on pull requests and can configure a model and Git platform access.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent review",
      "open source ai code review",
      "ai pull request reviewer",
      "pr-agent ollama",
      "self-hosted code review"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent is an open-source AI reviewer for pull requests that you run yourself, as a GitHub Action, command-line tool or server.** The default configuration uses an OpenAI cloud model; Ollama and vLLM are documented local options. This review rests on the repository and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can PR-Agent run with a local model?",
        "answer": "Yes, the documentation describes Ollama and vLLM. You have to set the model, the server address and the context size yourself; PromptQuorum did not test a local setup.",
        "bullets": [
          "MIT licence; a model provider you connect bills you directly.",
          "Works with GitHub, GitLab, Bitbucket, Azure DevOps and Gitea.",
          "It is not the commercial Qodo product."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get PR-Agent",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "Local Models",
        "anchor": "local-setup"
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
            "text": "PR-Agent is an open-source AI tool that reviews and describes pull requests."
          },
          {
            "type": "plain-terms",
            "text": "It reads the changes in a pull request, asks a language model about them and writes the findings back."
          }
        ],
        "items": [
          "You comment `/review`, `/describe` or `/ask` on a pull request, or call the same commands from the terminal.",
          "It began at Qodo, which donated it to the community; maintenance continues under the PR-Agent organisation.",
          "Version 0.51.0 was released on 30 November 2026.",
          "Pick a local model to keep the code away from model vendors, then check its review quality on your own pull requests."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get PR-Agent",
        "content": [
          "**Install with `pip install \"pr-agent[github]\"` (Python 3.12 or newer), use the Docker image `pragent/pr-agent`, or add the GitHub Action.** You then need two things: access to your Git platform and a model key or local model server."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "Item": "Source code",
            "Link": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "Item": "Command line",
            "Link": "[Local install guide](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "Item": "GitHub Action",
            "Link": "[Setup guide](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "Item": "Documentation",
            "Link": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "This is a developer setup: there is no desktop installer, and releases attach no files. The documentation names no list of supported desktop operating systems. The documentation has a short [data privacy page](https://docs.pr-agent.ai/overview/data_privacy/); no fuller privacy policy or imprint was found."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "PR-Agent"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "PR-Agent": "0.51.0"
          },
          {
            "Attribute": "Last updated",
            "PR-Agent": "19 December 2026"
          },
          {
            "Attribute": "Licence",
            "PR-Agent": "MIT"
          },
          {
            "Attribute": "Runs as",
            "PR-Agent": "GitHub Action, CLI, Docker, webhook server"
          },
          {
            "Attribute": "Git platforms",
            "PR-Agent": "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea"
          },
          {
            "Attribute": "Models",
            "PR-Agent": "Cloud by default; Ollama and vLLM supported"
          },
          {
            "Attribute": "Price",
            "PR-Agent": "Free; your model provider bills you"
          },
          {
            "Attribute": "Maintainer",
            "PR-Agent": "Community project (PR-Agent organisation)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "What PR-Agent Does",
        "content": [
          "**PR-Agent turns a pull request diff into a written review, a description or an answer to your question.** `/review` posts findings inline with suggested fixes; `/describe` drafts the title and summary; `/ask` answers questions about the change. Large diffs are compressed to fit the model's context.",
          "Since the recent releases, `/improve` runs `/review` instead of producing separate code suggestions. Older guides that describe `/improve` on its own are out of date.",
          "**PR-Agent is not Qodo.** Qodo is the company that started it and now sells a separate review platform; the README says this repository is also not Qodo's free offer for open-source projects. Qodo is listed as a sponsor. The README says a donation to an open-source foundation is in progress."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Models",
        "content": [
          "**Point PR-Agent at Ollama or vLLM by setting the model name, the server address and the usable context size.** Ollama's default context can be too small for large diffs, so the documentation tells you to raise it and set `custom_model_max_tokens` to match. Also set `fallback_models=[]`, as the documented example does; the default configuration lists a cloud fallback model.",
          "The documentation warns that the local models in the project's earlier testing (January 2025) suited experiments better than production code analysis. Newer models may differ, so compare findings on pull requests you already know."
        ],
        "columns": [
          "Setup",
          "What leaves your network"
        ],
        "rows": [
          {
            "Setup": "Cloud model (default)",
            "What leaves your network": "Diff and prompts go to the model vendor"
          },
          {
            "Setup": "Ollama or vLLM",
            "What leaves your network": "Model calls stay on your server"
          },
          {
            "Setup": "Hosted Git platform",
            "What leaves your network": "PR data is read and written through its API"
          },
          {
            "Setup": "Local Git mode",
            "What leaves your network": "No hosted PR; compares branches, writes files"
          },
          {
            "Setup": "Diff file or stdin",
            "What leaves your network": "Reads a raw diff; no Git platform token"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**What leaves your machines depends on the model and Git platform you choose.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The security policy states that PR-Agent does not send your code to servers run by the project.",
          "With a cloud key, the relationship is between you and that provider.",
          "Telemetry is disabled by default in the configuration file.",
          "The README says `/help_docs` is temporarily disabled because of a credential-exposure issue (#2445).",
          "Review comments are model output: they can miss defects or report ones that are not there, so keep a human reviewer."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent vs. Alternatives",
        "content": [
          "These are coding tools with local model options, listed for work on the code itself rather than as pull request reviewers."
        ],
        "columns": [
          "Tool",
          "Pick it when"
        ],
        "rows": [
          {
            "Tool": "PR-Agent",
            "Pick it when": "You want automated review comments on pull requests"
          },
          {
            "Tool": "[Aider](/power-local-llm/aider-review)",
            "Pick it when": "You want to edit a Git repository from the terminal"
          },
          {
            "Tool": "[Cline](/power-local-llm/cline-review)",
            "Pick it when": "You want an agent inside VS Code"
          },
          {
            "Tool": "[Continue.dev](/power-local-llm/continue-dev-review) (discontinued)",
            "Pick it when": "You want chat and completion in your editor"
          },
          {
            "Tool": "[OpenHands](/power-local-llm/openhands-review)",
            "Pick it when": "You want an agent that carries out longer tasks"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is PR-Agent free?",
            "a": "The code is MIT-licensed and free. A cloud model is billed by its provider; a local model costs you the hardware it runs on."
          },
          {
            "q": "Is it the same as Qodo?",
            "a": "No. PR-Agent is the community project Qodo donated; Qodo sells a separate platform."
          },
          {
            "q": "Can I review a branch without opening a pull request?",
            "a": "Yes. The local Git mode compares your current commit with a target branch and writes `review.md`."
          },
          {
            "q": "Does it approve or merge pull requests?",
            "a": "Approval can be switched on for GitHub and GitLab and applies only when the review finds no concerns. Check the setting before relying on it."
          },
          {
            "q": "Which Git platform has the most features?",
            "a": "The support table shows differences between platforms, for example issue similarity search on GitHub only."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PR-Agent suits teams that want a first automated reading of every pull request and are ready to run and configure it.",
          "The reservations: the default model is a cloud service, local models need tuning and checking, and PromptQuorum has not tested review quality."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/The-PR-Agent/pr-agent) — project overview, commands and relationship to Qodo.",
          "[Model documentation](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — local model setup.",
          "[Local Git provider](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — branch review without a hosted pull request.",
          "[Security policy](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — data handling statement.",
          "[Release 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — version and release notes.",
          "[Licence file](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — MIT licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM in Your CI/CD](/power-local-llm/local-llm-code-review-ci-cd) — automated code review without cloud",
          "[Local AI App Directory](/directory) — more local AI tools"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-de.webp",
    "title": "PR-Agent Test: Quelloffener KI-Reviewer für Pull Requests",
    "seoTitle": "PR-Agent Test: Open-Source-KI für Code-Reviews prüfen",
    "intro": "PR-Agent ist ein MIT-lizenziertes Werkzeug, das Pull Requests mit einem Sprachmodell prüft und beschreibt. Sie betreiben es selbst und wählen das Modell, auch ein lokales. Dieser Test behandelt Einrichtung, was auf Ihren Rechnern bleibt, die vom Projekt genannten Grenzen und den Unterschied zu Qodo.",
    "metaDescription": "PR-Agent prüft Pull Requests mit dem Modell Ihrer Wahl, auch mit Ollama. MIT-Lizenz, Einrichtung, Datenfluss, Grenzen und Unterschied zu Qodo.",
    "twitterDescription": "PR-Agent im Test: quelloffener KI-Reviewer für Pull Requests zum Selbstbetrieb. Quellen geprüft, nicht selbst getestet.",
    "audience": "Entwickler und Teams, die einen automatischen ersten Durchgang für Pull Requests wollen und Modell sowie Git-Zugang einrichten können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent test",
      "ki code review open source",
      "ki pull request review",
      "pr-agent ollama",
      "code review selbst gehostet"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent ist ein quelloffener KI-Reviewer für Pull Requests, den Sie selbst betreiben: als GitHub Action, Kommandozeilenwerkzeug oder Server.** Die Standardkonfiguration nutzt ein Cloud-Modell von OpenAI; Ollama und vLLM sind dokumentierte lokale Optionen. Dieser Test beruht auf Repository und Dokumentation, nicht auf eigenen Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft PR-Agent mit einem lokalen Modell?",
        "answer": "Ja, die Dokumentation beschreibt Ollama und vLLM. Modell, Serveradresse und Kontextgröße stellen Sie selbst ein; PromptQuorum hat kein lokales Setup getestet.",
        "bullets": [
          "MIT-Lizenz; ein angebundener Modellanbieter rechnet direkt mit Ihnen ab.",
          "Arbeitet mit GitHub, GitLab, Bitbucket, Azure DevOps und Gitea.",
          "Es ist nicht das kommerzielle Produkt von Qodo."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "PR-Agent holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-setup"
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
            "text": "PR-Agent ist ein quelloffenes KI-Werkzeug, das Pull Requests prüft und beschreibt."
          },
          {
            "type": "plain-terms",
            "text": "Es liest die Änderungen eines Pull Requests, befragt dazu ein Sprachmodell und schreibt die Befunde zurück."
          }
        ],
        "items": [
          "Sie kommentieren `/review`, `/describe` oder `/ask` im Pull Request oder rufen dieselben Befehle im Terminal auf.",
          "Es entstand bei Qodo, das es an die Community übergeben hat; gepflegt wird es in der Organisation PR-Agent.",
          "Version 0.51.0 erschien am 30. November 2026.",
          "Mit einem lokalen Modell bleibt der Code vom Modellanbieter fern; prüfen Sie dann die Review-Qualität an eigenen Pull Requests."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PR-Agent holen",
        "content": [
          "**Installieren Sie mit `pip install \"pr-agent[github]\"` (ab Python 3.12), nutzen Sie das Docker-Image `pragent/pr-agent` oder binden Sie die GitHub Action ein.** Danach brauchen Sie zweierlei: Zugang zu Ihrer Git-Plattform und einen Modellschlüssel oder einen lokalen Modellserver."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "Angebot": "Kommandozeile",
            "Link": "[Anleitung zur lokalen Installation](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "Angebot": "GitHub Action",
            "Link": "[Einrichtungsanleitung](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "Angebot": "Versionen",
            "Link": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "Das ist eine Einrichtung für Entwickler: Es gibt keinen Desktop-Installer, und die Releases enthalten keine Dateien. Die Dokumentation nennt keine Liste unterstützter Desktop-Betriebssysteme. Die Dokumentation enthält eine kurze [Seite zum Datenschutz](https://docs.pr-agent.ai/overview/data_privacy/); eine ausführlichere Datenschutzerklärung oder ein Impressum wurde nicht gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "PR-Agent"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "PR-Agent": "0.51.0"
          },
          {
            "Merkmal": "Letztes Update",
            "PR-Agent": "19. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "PR-Agent": "MIT"
          },
          {
            "Merkmal": "Betriebsarten",
            "PR-Agent": "GitHub Action, CLI, Docker, Webhook-Server"
          },
          {
            "Merkmal": "Git-Plattformen",
            "PR-Agent": "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea"
          },
          {
            "Merkmal": "Modelle",
            "PR-Agent": "Standard Cloud; Ollama und vLLM möglich"
          },
          {
            "Merkmal": "Preis",
            "PR-Agent": "Kostenlos; Modellanbieter rechnet ab"
          },
          {
            "Merkmal": "Pflege",
            "PR-Agent": "Community-Projekt (Organisation PR-Agent)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "Was PR-Agent macht",
        "content": [
          "**PR-Agent macht aus dem Diff eines Pull Requests ein schriftliches Review, eine Beschreibung oder eine Antwort auf Ihre Frage.** `/review` setzt Befunde mit Korrekturvorschlägen direkt an die Zeilen; `/describe` entwirft Titel und Zusammenfassung; `/ask` beantwortet Fragen zur Änderung. Große Diffs werden für das Kontextfenster komprimiert.",
          "Seit den jüngsten Versionen führt `/improve` den Befehl `/review` aus, statt eigene Codevorschläge zu erzeugen. Ältere Anleitungen zu `/improve` sind überholt.",
          "**PR-Agent ist nicht Qodo.** Qodo hat das Projekt begonnen und verkauft heute eine eigene Review-Plattform; laut README ist dieses Repository auch nicht Qodos Gratisangebot für Open-Source-Projekte. Qodo wird als Sponsor geführt. Laut README läuft die Übergabe an eine Open-Source-Stiftung."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokale Modelle",
        "content": [
          "**Verbinden Sie PR-Agent mit Ollama oder vLLM, indem Sie Modellname, Serveradresse und nutzbare Kontextgröße setzen.** Der Standardkontext von Ollama kann für große Diffs zu klein sein; laut Dokumentation erhöhen Sie ihn und setzen `custom_model_max_tokens` passend. Setzen Sie außerdem `fallback_models=[]` wie im dokumentierten Beispiel; die Standardkonfiguration nennt ein Cloud-Ersatzmodell.",
          "Die Dokumentation warnt, dass die lokalen Modelle in früheren Tests des Projekts (Januar 2025) eher für Experimente als für produktive Codeanalyse taugten. Neuere Modelle können anders abschneiden; vergleichen Sie die Befunde an bekannten Pull Requests."
        ],
        "columns": [
          "Setup",
          "Was Ihr Netz verlässt"
        ],
        "rows": [
          {
            "Setup": "Cloud-Modell (Standard)",
            "Was Ihr Netz verlässt": "Diff und Prompts gehen an den Anbieter"
          },
          {
            "Setup": "Ollama oder vLLM",
            "Was Ihr Netz verlässt": "Modellaufrufe bleiben auf Ihrem Server"
          },
          {
            "Setup": "Gehostete Git-Plattform",
            "Was Ihr Netz verlässt": "PR-Daten laufen über deren API"
          },
          {
            "Setup": "Lokaler Git-Modus",
            "Was Ihr Netz verlässt": "Kein gehosteter PR; Ergebnis als Datei"
          },
          {
            "Setup": "Diff-Datei oder stdin",
            "Was Ihr Netz verlässt": "Liest rohes Diff; kein Plattform-Token"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Was Ihre Rechner verlässt, hängt von Modell und Git-Plattform ab.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut Sicherheitsrichtlinie sendet PR-Agent Ihren Code nicht an Server des Projekts.",
          "Mit einem Cloud-Schlüssel besteht das Verhältnis zwischen Ihnen und dem Anbieter.",
          "Telemetrie ist in der Konfigurationsdatei standardmäßig deaktiviert.",
          "Laut README ist `/help_docs` wegen eines Problems mit offengelegten Zugangsdaten (#2445) vorübergehend deaktiviert.",
          "Review-Kommentare sind Modellausgaben: Sie können Fehler übersehen oder nicht vorhandene melden; behalten Sie eine menschliche Prüfung bei."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent und Alternativen",
        "content": [
          "Dies sind Coding-Werkzeuge mit Option für lokale Modelle, hier für die Arbeit am Code selbst aufgeführt, nicht als Pull-Request-Reviewer."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "PR-Agent",
            "Passt, wenn": "Sie automatische Review-Kommentare an Pull Requests wollen"
          },
          {
            "Werkzeug": "[Aider](/de/power-local-llm/aider-review)",
            "Passt, wenn": "Sie ein Git-Repository vom Terminal aus bearbeiten wollen"
          },
          {
            "Werkzeug": "[Cline](/de/power-local-llm/cline-review)",
            "Passt, wenn": "Sie einen Agenten in VS Code wollen"
          },
          {
            "Werkzeug": "[Continue.dev](/de/power-local-llm/continue-dev-review) (eingestellt)",
            "Passt, wenn": "Sie Chat und Vervollständigung im Editor wollen"
          },
          {
            "Werkzeug": "[OpenHands](/de/power-local-llm/openhands-review)",
            "Passt, wenn": "Sie einen Agenten für längere Aufgaben wollen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist PR-Agent kostenlos?",
            "a": "Der Code steht unter MIT-Lizenz und ist kostenlos. Ein Cloud-Modell rechnet sein Anbieter ab; ein lokales Modell kostet Sie die Hardware."
          },
          {
            "q": "Ist es dasselbe wie Qodo?",
            "a": "Nein. PR-Agent ist das von Qodo übergebene Community-Projekt; Qodo verkauft eine eigene Plattform."
          },
          {
            "q": "Kann ich einen Branch ohne Pull Request prüfen?",
            "a": "Ja. Der lokale Git-Modus vergleicht Ihren aktuellen Commit mit einem Zielbranch und schreibt `review.md`."
          },
          {
            "q": "Gibt es Pull Requests frei oder merged es sie?",
            "a": "Eine Freigabe lässt sich für GitHub und GitLab einschalten und erfolgt nur, wenn das Review keine Bedenken findet. Prüfen Sie die Einstellung, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Welche Git-Plattform hat die meisten Funktionen?",
            "a": "Die Übersichtstabelle zeigt Unterschiede, etwa die Suche nach ähnlichen Issues nur auf GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "PR-Agent passt zu Teams, die jeden Pull Request automatisch vorprüfen lassen wollen und das Werkzeug selbst betreiben und einrichten.",
          "Die Vorbehalte: Das Standardmodell ist ein Cloud-Dienst, lokale Modelle brauchen Abstimmung und Kontrolle, und PromptQuorum hat die Review-Qualität nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/The-PR-Agent/pr-agent) — Projektüberblick, Befehle und Verhältnis zu Qodo.",
          "[Modell-Dokumentation](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — Einrichtung lokaler Modelle.",
          "[Lokaler Git-Provider](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — Branch-Review ohne gehosteten Pull Request.",
          "[Sicherheitsrichtlinie](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — Aussage zum Umgang mit Daten.",
          "[Release 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — Version und Versionshinweise.",
          "[Lizenzdatei](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — MIT-Lizenz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokales LLM in Ihrer CI/CD](/de/power-local-llm/local-llm-code-review-ci-cd) — automatisches Code-Review ohne Cloud",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-es.webp",
    "title": "PR-Agent: revisor de pull requests con IA y código abierto",
    "seoTitle": "PR-Agent: revisión de código con IA de código abierto",
    "intro": "PR-Agent es una herramienta con licencia MIT que usa un modelo de lenguaje para revisar y describir pull requests. La ejecutas tú y eliges el modelo, también uno local. Este análisis cubre la instalación, qué se queda en tus equipos, los límites que declara el proyecto y en qué se diferencia de Qodo.",
    "metaDescription": "PR-Agent revisa pull requests con el modelo que elijas, también con Ollama. Licencia MIT, instalación, flujo de datos, límites y relación con Qodo.",
    "twitterDescription": "PR-Agent: revisor de pull requests con IA, de código abierto y que ejecutas tú. Fuentes revisadas, sin pruebas propias.",
    "audience": "Desarrolladores y equipos que quieren una primera revisión automática de pull requests y pueden configurar un modelo y el acceso a Git.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent análisis",
      "revisión de código ia código abierto",
      "revisor de pull requests ia",
      "pr-agent ollama",
      "revisión de código autoalojada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent es un revisor de pull requests con IA y código abierto que ejecutas tú, como GitHub Action, herramienta de terminal o servidor.** La configuración por defecto usa un modelo en la nube de OpenAI; Ollama y vLLM son opciones locales documentadas. Este análisis se basa en el repositorio y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede PR-Agent usar un modelo local?",
        "answer": "Sí, la documentación describe Ollama y vLLM. Tienes que configurar el modelo, la dirección del servidor y el tamaño de contexto; PromptQuorum no probó una instalación local.",
        "bullets": [
          "Licencia MIT; el proveedor de modelo que conectes te factura directamente.",
          "Funciona con GitHub, GitLab, Bitbucket, Azure DevOps y Gitea.",
          "No es el producto comercial de Qodo."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener PR-Agent",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-setup"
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
            "text": "PR-Agent es una herramienta de IA de código abierto que revisa y describe pull requests."
          },
          {
            "type": "plain-terms",
            "text": "Lee los cambios de un pull request, consulta a un modelo de lenguaje y escribe los hallazgos."
          }
        ],
        "items": [
          "Comentas `/review`, `/describe` o `/ask` en un pull request, o llamas a los mismos comandos desde la terminal.",
          "Nació en Qodo, que lo donó a la comunidad; se mantiene en la organización PR-Agent.",
          "La versión 0.51.0 se publicó el 30 de noviembre de 2026.",
          "Con un modelo local el código no llega a un proveedor de modelos; comprueba después la calidad con tus propios pull requests."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener PR-Agent",
        "content": [
          "**Instala con `pip install \"pr-agent[github]\"` (Python 3.12 o posterior), usa la imagen Docker `pragent/pr-agent` o añade la GitHub Action.** Después necesitas dos cosas: acceso a tu plataforma Git y una clave de modelo o un servidor de modelos local."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "Elemento": "Línea de comandos",
            "Enlace": "[Guía de instalación local](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "Elemento": "GitHub Action",
            "Enlace": "[Guía de configuración](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "Es una instalación para desarrolladores: no hay instalador de escritorio y las versiones no adjuntan archivos. La documentación no enumera sistemas operativos de escritorio compatibles. La documentación tiene una breve [página de privacidad de datos](https://docs.pr-agent.ai/overview/data_privacy/); no se encontró una política más completa ni un aviso legal."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "PR-Agent"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "PR-Agent": "0.51.0"
          },
          {
            "Atributo": "Última actualización",
            "PR-Agent": "19 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "PR-Agent": "MIT"
          },
          {
            "Atributo": "Formas de uso",
            "PR-Agent": "GitHub Action, CLI, Docker, webhook"
          },
          {
            "Atributo": "Plataformas Git",
            "PR-Agent": "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea"
          },
          {
            "Atributo": "Modelos",
            "PR-Agent": "Nube por defecto; Ollama y vLLM"
          },
          {
            "Atributo": "Precio",
            "PR-Agent": "Gratis; factura el proveedor del modelo"
          },
          {
            "Atributo": "Mantenimiento",
            "PR-Agent": "Proyecto comunitario (organización PR-Agent)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "Qué hace PR-Agent",
        "content": [
          "**PR-Agent convierte el diff de un pull request en una revisión escrita, una descripción o una respuesta a tu pregunta.** `/review` publica hallazgos en las líneas con correcciones sugeridas; `/describe` redacta título y resumen; `/ask` responde preguntas sobre el cambio. Los diffs grandes se comprimen para caber en el contexto.",
          "En las versiones recientes, `/improve` ejecuta `/review` en lugar de generar sugerencias aparte. Las guías antiguas sobre `/improve` están desfasadas.",
          "**PR-Agent no es Qodo.** Qodo inició el proyecto y hoy vende una plataforma de revisión distinta; el README indica que este repositorio tampoco es la oferta gratuita de Qodo para proyectos abiertos. Qodo figura como patrocinador. Según el README, la donación a una fundación de código abierto está en curso."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos locales",
        "content": [
          "**Conecta PR-Agent con Ollama o vLLM indicando el nombre del modelo, la dirección del servidor y el contexto utilizable.** El contexto por defecto de Ollama puede quedarse corto con diffs grandes; la documentación pide aumentarlo y ajustar `custom_model_max_tokens`. Define además `fallback_models=[]`, como en el ejemplo documentado; la configuración por defecto incluye un modelo de respaldo en la nube.",
          "La documentación advierte que los modelos locales de las pruebas anteriores del proyecto (enero de 2025) servían más para experimentar que para analizar código en producción. Los modelos nuevos pueden rendir distinto: compara con pull requests que ya conozcas."
        ],
        "columns": [
          "Configuración",
          "Qué sale de tu red"
        ],
        "rows": [
          {
            "Configuración": "Modelo en la nube (por defecto)",
            "Qué sale de tu red": "Diff y prompts van al proveedor"
          },
          {
            "Configuración": "Ollama o vLLM",
            "Qué sale de tu red": "Las llamadas quedan en tu servidor"
          },
          {
            "Configuración": "Plataforma Git alojada",
            "Qué sale de tu red": "Los datos del PR pasan por su API"
          },
          {
            "Configuración": "Modo Git local",
            "Qué sale de tu red": "Sin PR alojado; escribe archivos"
          },
          {
            "Configuración": "Archivo diff o stdin",
            "Qué sale de tu red": "Lee un diff; sin token de plataforma"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Lo que sale de tus equipos depende del modelo y la plataforma Git que elijas.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de seguridad indica que PR-Agent no envía tu código a servidores del proyecto.",
          "Con una clave en la nube, la relación es entre tú y ese proveedor.",
          "La telemetría está desactivada por defecto en el archivo de configuración.",
          "Según el README, `/help_docs` está desactivado temporalmente por un problema de exposición de credenciales (#2445).",
          "Los comentarios son salida de un modelo: pueden omitir defectos o señalar fallos inexistentes; mantén una revisión humana."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent frente a alternativas",
        "content": [
          "Son herramientas de programación con opción de modelos locales, listadas para trabajar en el propio código y no como revisores de pull requests."
        ],
        "columns": [
          "Herramienta",
          "Elígela si"
        ],
        "rows": [
          {
            "Herramienta": "PR-Agent",
            "Elígela si": "Quieres comentarios automáticos en los pull requests"
          },
          {
            "Herramienta": "[Aider](/es/power-local-llm/aider-review)",
            "Elígela si": "Quieres editar un repositorio Git desde la terminal"
          },
          {
            "Herramienta": "[Cline](/es/power-local-llm/cline-review)",
            "Elígela si": "Quieres un agente dentro de VS Code"
          },
          {
            "Herramienta": "[Continue.dev](/es/power-local-llm/continue-dev-review) (descontinuado)",
            "Elígela si": "Quieres chat y autocompletado en tu editor"
          },
          {
            "Herramienta": "[OpenHands](/es/power-local-llm/openhands-review)",
            "Elígela si": "Quieres un agente para tareas más largas"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿PR-Agent es gratis?",
            "a": "El código tiene licencia MIT y es gratuito. Un modelo en la nube lo factura su proveedor; uno local te cuesta el hardware."
          },
          {
            "q": "¿Es lo mismo que Qodo?",
            "a": "No. PR-Agent es el proyecto comunitario que Qodo donó; Qodo vende otra plataforma."
          },
          {
            "q": "¿Puedo revisar una rama sin abrir un pull request?",
            "a": "Sí. El modo Git local compara tu commit actual con una rama destino y escribe `review.md`."
          },
          {
            "q": "¿Aprueba o fusiona pull requests?",
            "a": "La aprobación se puede activar en GitHub y GitLab y solo actúa si la revisión no encuentra objeciones. Comprueba el ajuste antes de confiar en él."
          },
          {
            "q": "¿Qué plataforma Git tiene más funciones?",
            "a": "La tabla de compatibilidad muestra diferencias; por ejemplo, la búsqueda de issues similares solo está en GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "PR-Agent encaja con equipos que quieren una primera lectura automática de cada pull request y están dispuestos a ejecutarlo y configurarlo.",
          "Las reservas: el modelo por defecto es un servicio en la nube, los modelos locales requieren ajuste y control, y PromptQuorum no ha probado la calidad de las revisiones."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README en GitHub](https://github.com/The-PR-Agent/pr-agent) — visión general, comandos y relación con Qodo.",
          "[Documentación de modelos](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — configuración de modelos locales.",
          "[Proveedor Git local](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — revisión de ramas sin pull request alojado.",
          "[Política de seguridad](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — declaración sobre el tratamiento de datos.",
          "[Versión 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — versión y notas.",
          "[Archivo de licencia](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — licencia MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM local en tu CI/CD](/es/power-local-llm/local-llm-code-review-ci-cd) — revisión de código automática sin nube",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-fr.webp",
    "title": "PR-Agent : relecteur IA libre pour les pull requests",
    "seoTitle": "PR-Agent : revue de code par IA, un outil open source",
    "intro": "PR-Agent est un outil sous licence MIT qui utilise un modèle de langage pour relire et décrire les pull requests. Vous l'exécutez vous-même et choisissez le modèle, y compris local. Au programme : installation, ce qui reste chez vous, limites annoncées par le projet et différence avec Qodo.",
    "metaDescription": "PR-Agent relit les pull requests avec le modèle de votre choix, Ollama compris. Licence MIT, installation, flux de données, limites et lien avec Qodo.",
    "twitterDescription": "PR-Agent : relecteur IA libre de pull requests, à exécuter soi-même. Sources vérifiées, non testé par nous.",
    "audience": "Développeurs et équipes qui veulent une première relecture automatique et savent configurer un modèle et un accès Git.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent avis",
      "revue de code ia open source",
      "relecture pull request ia",
      "pr-agent ollama",
      "revue de code auto-hébergée"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent est un relecteur IA libre de pull requests que vous exécutez vous-même : GitHub Action, ligne de commande ou serveur.** La configuration par défaut utilise un modèle cloud d'OpenAI ; Ollama et vLLM sont des options locales documentées. Cet avis repose sur le dépôt et la documentation, pas sur nos propres essais.",
    "quickAnswerTop": {
      "fr": {
        "question": "PR-Agent peut-il utiliser un modèle local ?",
        "answer": "Oui, la documentation décrit Ollama et vLLM. Vous réglez vous-même le modèle, l'adresse du serveur et la taille du contexte ; PromptQuorum n'a pas testé d'installation locale.",
        "bullets": [
          "Licence MIT ; le fournisseur de modèle connecté vous facture directement.",
          "Compatible GitHub, GitLab, Bitbucket, Azure DevOps et Gitea.",
          "Ce n'est pas le produit commercial de Qodo."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir PR-Agent",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-setup"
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
            "text": "PR-Agent est un outil d'IA libre qui relit et décrit les pull requests."
          },
          {
            "type": "plain-terms",
            "text": "Il lit les changements d'une pull request, interroge un modèle de langage et écrit ses remarques."
          }
        ],
        "items": [
          "Vous commentez `/review`, `/describe` ou `/ask` sur la pull request, ou lancez ces commandes au terminal.",
          "Né chez Qodo, qui l'a donné à la communauté, il est maintenu par l'organisation PR-Agent.",
          "La version 0.51.0 est sortie le 30 novembre 2026.",
          "Un modèle local évite d'envoyer le code à un fournisseur de modèles ; vérifiez alors la qualité sur vos propres pull requests."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir PR-Agent",
        "content": [
          "**Installez avec `pip install \"pr-agent[github]\"` (Python 3.12 ou plus), prenez l'image Docker `pragent/pr-agent` ou ajoutez la GitHub Action.** Il faut ensuite un accès à votre plateforme Git et une clé de modèle ou un serveur de modèle local."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "Élément": "Code source",
            "Lien": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "Élément": "Ligne de commande",
            "Lien": "[Guide d'installation locale](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "Élément": "GitHub Action",
            "Lien": "[Guide de configuration](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "Élément": "Versions",
            "Lien": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "Installation pour développeurs : aucun installateur de bureau, et les versions ne joignent aucun fichier. La documentation ne liste pas de systèmes d'exploitation de bureau pris en charge. La documentation propose une courte [page sur la confidentialité des données](https://docs.pr-agent.ai/overview/data_privacy/) ; aucune politique plus complète ni mention légale n'a été trouvée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "PR-Agent"
        ],
        "rows": [
          {
            "Critère": "Version",
            "PR-Agent": "0.51.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "PR-Agent": "19 décembre 2026"
          },
          {
            "Critère": "Licence",
            "PR-Agent": "MIT"
          },
          {
            "Critère": "Modes",
            "PR-Agent": "GitHub Action, CLI, Docker, webhook"
          },
          {
            "Critère": "Plateformes Git",
            "PR-Agent": "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea"
          },
          {
            "Critère": "Modèles",
            "PR-Agent": "Cloud par défaut ; Ollama, vLLM possibles"
          },
          {
            "Critère": "Prix",
            "PR-Agent": "Gratuit ; le fournisseur du modèle facture"
          },
          {
            "Critère": "Maintenance",
            "PR-Agent": "Projet communautaire (organisation PR-Agent)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "Ce que fait PR-Agent",
        "content": [
          "**PR-Agent transforme le diff d'une pull request en relecture écrite, en description ou en réponse à votre question.** `/review` place les remarques sur les lignes avec des correctifs proposés ; `/describe` rédige titre et résumé ; `/ask` répond sur le changement. Les grands diffs sont compressés pour tenir dans le contexte.",
          "Dans les versions récentes, `/improve` exécute `/review` au lieu de produire des suggestions séparées. Les anciens guides sur `/improve` sont dépassés.",
          "**PR-Agent n'est pas Qodo.** Qodo a lancé le projet et vend aujourd'hui une plateforme distincte ; le README précise que ce dépôt n'est pas non plus l'offre gratuite de Qodo pour l'open source. Qodo figure parmi les sponsors. Selon le README, un transfert à une fondation open source est en cours."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles locaux",
        "content": [
          "**Reliez PR-Agent à Ollama ou vLLM en indiquant le modèle, l'adresse du serveur et le contexte utilisable.** Le contexte par défaut d'Ollama peut être trop petit ; la documentation demande de l'augmenter et d'ajuster `custom_model_max_tokens`. Ajoutez aussi `fallback_models=[]`, comme dans l'exemple documenté ; la configuration par défaut prévoit un modèle cloud de secours.",
          "La documentation avertit que les modèles locaux testés auparavant par le projet (janvier 2025) convenaient mieux à l'expérimentation qu'à l'analyse de code en production. Les modèles récents peuvent différer : comparez sur des pull requests connues."
        ],
        "columns": [
          "Configuration",
          "Ce qui quitte votre réseau"
        ],
        "rows": [
          {
            "Configuration": "Modèle cloud (défaut)",
            "Ce qui quitte votre réseau": "Diff et prompts vont au fournisseur"
          },
          {
            "Configuration": "Ollama ou vLLM",
            "Ce qui quitte votre réseau": "Les appels restent sur votre serveur"
          },
          {
            "Configuration": "Plateforme Git hébergée",
            "Ce qui quitte votre réseau": "Les données de PR passent par son API"
          },
          {
            "Configuration": "Mode Git local",
            "Ce qui quitte votre réseau": "Pas de PR hébergée ; écrit des fichiers"
          },
          {
            "Configuration": "Fichier diff ou stdin",
            "Ce qui quitte votre réseau": "Lit un diff ; aucun jeton de plateforme"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Ce qui quitte vos machines dépend du modèle et de la plateforme Git choisis.** PromptQuorum n'a pas inspecté le trafic."
        ],
        "items": [
          "La politique de sécurité indique que PR-Agent n'envoie pas votre code à des serveurs du projet.",
          "Avec une clé cloud, la relation est entre vous et le fournisseur.",
          "La télémétrie est désactivée par défaut dans le fichier de configuration.",
          "Selon le README, `/help_docs` est temporairement désactivé à cause d'un problème d'exposition d'identifiants (#2445).",
          "Les commentaires sont des sorties de modèle : ils peuvent manquer des défauts ou en signaler à tort ; gardez un relecteur humain."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent face aux alternatives",
        "content": [
          "Ce sont des outils de code acceptant des modèles locaux, cités pour le travail sur le code lui-même et non comme relecteurs de pull requests."
        ],
        "columns": [
          "Outil",
          "À choisir si"
        ],
        "rows": [
          {
            "Outil": "PR-Agent",
            "À choisir si": "Vous voulez des remarques automatiques sur les pull requests"
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "À choisir si": "Vous voulez modifier un dépôt Git au terminal"
          },
          {
            "Outil": "[Cline](/fr/power-local-llm/cline-review)",
            "À choisir si": "Vous voulez un agent dans VS Code"
          },
          {
            "Outil": "[Continue.dev](/fr/power-local-llm/continue-dev-review) (abandonné)",
            "À choisir si": "Vous voulez chat et complétion dans l'éditeur"
          },
          {
            "Outil": "[OpenHands](/fr/power-local-llm/openhands-review)",
            "À choisir si": "Vous voulez un agent pour des tâches plus longues"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PR-Agent est-il gratuit ?",
            "a": "Le code est sous licence MIT et gratuit. Un modèle cloud est facturé par son fournisseur ; un modèle local vous coûte le matériel."
          },
          {
            "q": "Est-ce la même chose que Qodo ?",
            "a": "Non. PR-Agent est le projet communautaire donné par Qodo, qui vend une autre plateforme."
          },
          {
            "q": "Peut-on relire une branche sans pull request ?",
            "a": "Oui. Le mode Git local compare votre commit courant à une branche cible et écrit `review.md`."
          },
          {
            "q": "Approuve-t-il ou fusionne-t-il les pull requests ?",
            "a": "L'approbation peut être activée sur GitHub et GitLab et n'intervient que si la relecture ne relève rien. Vérifiez le réglage avant de vous y fier."
          },
          {
            "q": "Quelle plateforme Git offre le plus ?",
            "a": "Le tableau de compatibilité montre des écarts, par exemple la recherche d'issues similaires réservée à GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PR-Agent convient aux équipes qui veulent une première lecture automatique de chaque pull request et acceptent de l'exploiter et de le configurer.",
          "Réserves : le modèle par défaut est un service cloud, les modèles locaux demandent réglage et contrôle, et PromptQuorum n'a pas testé la qualité des relectures."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/The-PR-Agent/pr-agent) — présentation, commandes et lien avec Qodo.",
          "[Documentation des modèles](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — configuration des modèles locaux.",
          "[Fournisseur Git local](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — relecture de branche sans pull request.",
          "[Politique de sécurité](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — déclaration sur les données.",
          "[Version 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — version et notes.",
          "[Fichier de licence](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — licence MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM local dans votre CI/CD](/fr/power-local-llm/local-llm-code-review-ci-cd) — revue de code automatisée sans cloud",
          "[Annuaire des applis d'IA locale](/fr/directory) — d'autres outils d'IA locale"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-ja.webp",
    "title": "PR-Agentレビュー：オープンソースのAIプルリクエストレビュー",
    "seoTitle": "PR-Agentレビュー：オープンソースのAIコードレビュー",
    "intro": "PR-Agentは、言語モデルでプルリクエストをレビューし説明文を作るMITライセンスのツールです。自分で運用し、ローカルモデルを含めてモデルを選べます。このレビューでは、導入方法、手元に残るデータ、プロジェクトが示す制限、Qodoとの違いを説明します。",
    "metaDescription": "PR-AgentはOllamaなど好きなモデルでプルリクエストをレビューするMITライセンスのツール。導入、データの流れ、制限、Qodoとの違いを解説します。",
    "twitterDescription": "PR-Agent：自分で運用するオープンソースのAIレビューツール。一次情報を確認、実機テストはしていません。",
    "audience": "プルリクエストの一次レビューを自動化したく、モデルとGitの接続を設定できる開発者とチーム。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent レビュー",
      "AIコードレビュー オープンソース",
      "プルリクエスト AIレビュー",
      "pr-agent ollama",
      "セルフホスト コードレビュー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agentは、GitHub Action、コマンドライン、サーバーとして自分で動かすオープンソースのAIレビューツールです。** 初期設定はOpenAIのクラウドモデルを使い、OllamaとvLLMがローカルの選択肢として文書化されています。この記事はリポジトリと公式文書に基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルで使えますか？",
        "answer": "はい。公式文書にOllamaとvLLMの手順があります。モデル、サーバーのアドレス、コンテキスト長は自分で設定します。PromptQuorumはローカル構成をテストしていません。",
        "bullets": [
          "MITライセンス。接続したモデル提供元から直接請求されます。",
          "GitHub、GitLab、Bitbucket、Azure DevOps、Giteaに対応します。",
          "商用のQodo製品ではありません。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "PR-Agentの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-setup"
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
            "text": "PR-Agentはプルリクエストをレビューし説明するオープンソースのAIツールです。"
          },
          {
            "type": "plain-terms",
            "text": "変更内容を読み取り、言語モデルに尋ねて、指摘を書き戻します。"
          }
        ],
        "items": [
          "プルリクエストに`/review`、`/describe`、`/ask`とコメントするか、同じコマンドを端末から実行します。",
          "Qodoで生まれ、コミュニティに寄贈されました。現在はPR-Agent組織で保守されています。",
          "バージョン0.51.0は2026年11月30日に公開されました。",
          "ローカルモデルを使えばコードをモデル提供元に送らずに済みます。その場合は自分のプルリクエストで品質を確かめてください。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PR-Agentの入手",
        "content": [
          "**`pip install \"pr-agent[github]\"`（Python 3.12以降）、Dockerイメージ`pragent/pr-agent`、またはGitHub Actionで導入します。** その後、Gitプラットフォームへのアクセスと、モデルのAPIキーかローカルモデルサーバーが必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "項目": "コマンドライン",
            "リンク": "[ローカル導入ガイド](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "項目": "GitHub Action",
            "リンク": "[設定ガイド](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "開発者向けの導入です。デスクトップ用インストーラーはなく、リリースに添付ファイルもありません。対応デスクトップOSの一覧は文書にありません。文書には短い[データプライバシーのページ](https://docs.pr-agent.ai/overview/data_privacy/)があります。より詳しいプライバシーポリシーや運営者情報は見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "属性",
          "PR-Agent"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "PR-Agent": "0.51.0"
          },
          {
            "属性": "最終更新",
            "PR-Agent": "2026年12月19日"
          },
          {
            "属性": "ライセンス",
            "PR-Agent": "MIT"
          },
          {
            "属性": "実行形態",
            "PR-Agent": "GitHub Action、CLI、Docker、Webhook"
          },
          {
            "属性": "Gitサービス",
            "PR-Agent": "GitHub、GitLab、Bitbucket、Azure DevOps、Gitea"
          },
          {
            "属性": "モデル",
            "PR-Agent": "初期はクラウド。OllamaとvLLMに対応"
          },
          {
            "属性": "料金",
            "PR-Agent": "無料。モデル利用料は提供元が請求"
          },
          {
            "属性": "保守",
            "PR-Agent": "コミュニティ（PR-Agent組織）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "PR-Agentでできること",
        "content": [
          "**プルリクエストの差分から、レビュー文、説明文、質問への回答を作ります。** `/review`は該当行に指摘と修正案を付け、`/describe`はタイトルと要約を下書きし、`/ask`は変更に関する質問に答えます。大きな差分はコンテキストに収まるよう圧縮されます。",
          "最近のバージョンでは、`/improve`は個別のコード提案ではなく`/review`を実行します。`/improve`を単独機能として説明する古い手順は現状と異なります。",
          "**PR-AgentはQodoではありません。** 開発を始めたQodoは現在、別のレビュー基盤を販売しています。READMEによると、このリポジトリはオープンソース向けのQodo無料版でもありません。Qodoはスポンサーとして掲載されています。READMEには、オープンソース財団への寄贈手続き中とあります。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルモデル",
        "content": [
          "**モデル名、サーバーのアドレス、使えるコンテキスト長を設定すれば、OllamaやvLLMに接続できます。** Ollamaの初期コンテキストは大きな差分に足りないことがあり、文書は拡張して`custom_model_max_tokens`を合わせるよう案内しています。また、文書の例と同じく`fallback_models=[]`を指定してください。初期設定にはクラウドの予備モデルが登録されています。",
          "文書は、以前のテスト（2025年1月）で使ったローカルモデルは、本番のコード解析より実験向きだったと注意しています。新しいモデルは異なる可能性があるため、内容を知っているプルリクエストで比較してください。"
        ],
        "columns": [
          "構成",
          "ネットワーク外に出るもの"
        ],
        "rows": [
          {
            "構成": "クラウドモデル（初期）",
            "ネットワーク外に出るもの": "差分とプロンプトが提供元へ"
          },
          {
            "構成": "OllamaかvLLM",
            "ネットワーク外に出るもの": "モデル呼び出しは自前サーバー内"
          },
          {
            "構成": "ホスト型Gitサービス",
            "ネットワーク外に出るもの": "PR情報はそのAPI経由"
          },
          {
            "構成": "ローカルGitモード",
            "ネットワーク外に出るもの": "ホストPR不要、ファイルに出力"
          },
          {
            "構成": "差分ファイルかstdin",
            "ネットワーク外に出るもの": "差分を読むだけでトークン不要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**手元から出るデータは、選ぶモデルとGitサービスで決まります。** PromptQuorumは通信内容を検査していません。"
        ],
        "items": [
          "セキュリティ方針には、PR-Agentはプロジェクト運営のサーバーにコードを送らないとあります。",
          "クラウドのキーを使う場合、データの扱いは利用者と提供元の間の関係です。",
          "テレメトリは設定ファイルで初期状態が無効です。",
          "READMEによると、認証情報が漏れる問題（#2445）のため`/help_docs`は一時的に無効です。",
          "コメントはモデルの出力です。欠陥の見落としや誤った指摘があり得るので、人によるレビューは残してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agentと代替候補",
        "content": [
          "以下はローカルモデルを選べるコーディングツールで、プルリクエストのレビュー担当ではなく、コードを書く作業向けに挙げています。"
        ],
        "columns": [
          "ツール",
          "向いている場面"
        ],
        "rows": [
          {
            "ツール": "PR-Agent",
            "向いている場面": "プルリクエストに自動でコメントがほしい"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "向いている場面": "端末からGitリポジトリを編集したい"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "向いている場面": "VS Code内でエージェントを使いたい"
          },
          {
            "ツール": "[Continue.dev](/ja/power-local-llm/continue-dev-review)（開発終了）",
            "向いている場面": "エディタでチャットと補完を使いたい"
          },
          {
            "ツール": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "向いている場面": "長めの作業をエージェントに任せたい"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか？",
            "a": "コードはMITライセンスで無料です。クラウドモデルは提供元が課金し、ローカルモデルはハードウェア費用がかかります。"
          },
          {
            "q": "Qodoと同じですか？",
            "a": "いいえ。PR-AgentはQodoが寄贈したコミュニティプロジェクトで、Qodoは別の基盤を販売しています。"
          },
          {
            "q": "プルリクエストなしでブランチを確認できますか？",
            "a": "はい。ローカルGitモードは現在のコミットと対象ブランチを比べ、`review.md`を書き出します。"
          },
          {
            "q": "承認やマージもしますか？",
            "a": "GitHubとGitLabでは承認を有効にでき、レビューで懸念がない場合だけ働きます。頼る前に設定を確認してください。"
          },
          {
            "q": "機能が多いGitサービスはどれですか？",
            "a": "対応表に差があります。たとえば類似Issue検索はGitHubのみです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "すべてのプルリクエストに自動の一次確認がほしく、自分で運用と設定ができるチームに向きます。",
          "留意点は、初期モデルがクラウドサービスであること、ローカルモデルには調整と確認が必要なこと、PromptQuorumがレビュー品質をテストしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/The-PR-Agent/pr-agent) — 概要、コマンド、Qodoとの関係。",
          "[モデル設定の文書](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — ローカルモデルの設定。",
          "[ローカルGitプロバイダー](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — ホストされたPRなしのブランチレビュー。",
          "[セキュリティ方針](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — データの扱いに関する記載。",
          "[リリース0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — バージョンと変更点。",
          "[ライセンスファイル](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — MITライセンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[CI/CDでのローカルLLM](/ja/power-local-llm/local-llm-code-review-ci-cd) — クラウドなしの自動コードレビュー",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-zh.webp",
    "title": "PR-Agent 评测：开源 AI 拉取请求评审工具",
    "seoTitle": "PR-Agent 评测：可接本地模型的开源 AI 代码评审工具",
    "intro": "PR-Agent 是一款 MIT 许可的工具，用语言模型评审和描述拉取请求。由你自己运行并选择模型，包括本地模型。本文介绍安装方式、哪些数据留在本地、项目说明的限制，以及它与 Qodo 的区别。",
    "metaDescription": "PR-Agent 用你选择的模型评审拉取请求，支持 Ollama。本文介绍 MIT 许可、安装方式、数据流向、使用限制，以及它与 Qodo 的区别。",
    "twitterDescription": "PR-Agent：自行运行的开源 AI 拉取请求评审工具。已核对原始资料，未做实测。",
    "audience": "希望自动完成拉取请求初审、并能配置模型和 Git 访问权限的开发者与团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent 评测",
      "开源 AI 代码评审",
      "AI 拉取请求评审",
      "pr-agent ollama",
      "自托管代码评审"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent 是开源的 AI 拉取请求评审工具，可作为 GitHub Action、命令行工具或服务器自行运行。** 默认配置使用 OpenAI 云端模型；Ollama 和 vLLM 是文档记载的本地方案。本文依据代码仓库和官方文档，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "PR-Agent 能用本地模型吗？",
        "answer": "可以，官方文档介绍了 Ollama 和 vLLM。模型、服务器地址和上下文长度需要自行设置；PromptQuorum 没有测试本地部署。",
        "bullets": [
          "MIT 许可；接入的模型服务商直接向你收费。",
          "支持 GitHub、GitLab、Bitbucket、Azure DevOps 和 Gitea。",
          "它不是 Qodo 的商业产品。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 PR-Agent",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "本地模型",
        "anchor": "local-setup"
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
            "text": "PR-Agent 是评审并描述拉取请求的开源 AI 工具。"
          },
          {
            "type": "plain-terms",
            "text": "它读取拉取请求中的改动，询问语言模型，再把发现写回去。"
          }
        ],
        "items": [
          "在拉取请求中评论 `/review`、`/describe` 或 `/ask`，也可在终端执行同样的命令。",
          "项目源自 Qodo，后捐给社区，现由 PR-Agent 组织维护。",
          "0.51.0 版本于 2026年11月30日发布。",
          "使用本地模型可不把代码交给模型服务商；随后请用自己的拉取请求检验评审质量。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 PR-Agent",
        "content": [
          "**用 `pip install \"pr-agent[github]\"`（Python 3.12 及以上）安装，或使用 Docker 镜像 `pragent/pr-agent`，或添加 GitHub Action。** 之后还需要两样：Git 平台访问权限，以及模型密钥或本地模型服务器。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "项目": "源代码",
            "链接": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "项目": "命令行",
            "链接": "[本地安装指南](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "项目": "GitHub Action",
            "链接": "[配置指南](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "项目": "文档",
            "链接": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "项目": "版本发布",
            "链接": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "这是面向开发者的安装方式：没有桌面安装程序，版本发布也不附带文件。文档未列出支持的桌面操作系统。文档中有一个简短的[数据隐私页面](https://docs.pr-agent.ai/overview/data_privacy/)；未找到更完整的隐私政策或运营者信息。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "PR-Agent"
        ],
        "rows": [
          {
            "属性": "版本",
            "PR-Agent": "0.51.0"
          },
          {
            "属性": "最近更新",
            "PR-Agent": "2026年12月19日"
          },
          {
            "属性": "许可证",
            "PR-Agent": "MIT"
          },
          {
            "属性": "运行方式",
            "PR-Agent": "GitHub Action、命令行、Docker、Webhook"
          },
          {
            "属性": "Git 平台",
            "PR-Agent": "GitHub、GitLab、Bitbucket、Azure DevOps、Gitea"
          },
          {
            "属性": "模型",
            "PR-Agent": "默认云端；支持 Ollama 和 vLLM"
          },
          {
            "属性": "价格",
            "PR-Agent": "免费；模型费用由服务商收取"
          },
          {
            "属性": "维护方",
            "PR-Agent": "社区项目（PR-Agent 组织）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "PR-Agent 能做什么",
        "content": [
          "**PR-Agent 把拉取请求的 diff 变成书面评审、说明文字或对你问题的回答。** `/review` 在对应代码行给出问题和修改建议；`/describe` 起草标题和摘要；`/ask` 回答关于改动的问题。大型 diff 会先压缩以放进上下文。",
          "在近期版本中，`/improve` 执行的是 `/review`，不再单独生成代码建议。把 `/improve` 当独立功能的旧教程已过时。",
          "**PR-Agent 不是 Qodo。** 项目由 Qodo 发起，Qodo 如今销售另一套评审平台；README 说明本仓库也不是 Qodo 面向开源项目的免费版。Qodo 被列为赞助方。README 称项目正在捐赠给某开源基金会。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "本地模型",
        "content": [
          "**设置模型名称、服务器地址和可用上下文长度，即可让 PR-Agent 连接 Ollama 或 vLLM。** Ollama 默认上下文对大型 diff 可能不够，文档要求调大并让 `custom_model_max_tokens` 与之匹配。同时按文档示例设置 `fallback_models=[]`，因为默认配置里列有云端备用模型。",
          "文档提醒：项目早期测试（2025年1月）中的本地模型更适合试验，而非生产级代码分析。较新的模型可能不同，请用你熟悉的拉取请求做对比。"
        ],
        "columns": [
          "部署方式",
          "离开你网络的内容"
        ],
        "rows": [
          {
            "部署方式": "云端模型（默认）",
            "离开你网络的内容": "diff 和提示词发给模型服务商"
          },
          {
            "部署方式": "Ollama 或 vLLM",
            "离开你网络的内容": "模型调用留在你的服务器"
          },
          {
            "部署方式": "托管 Git 平台",
            "离开你网络的内容": "PR 数据经其 API 读写"
          },
          {
            "部署方式": "本地 Git 模式",
            "离开你网络的内容": "无需托管 PR，结果写入文件"
          },
          {
            "部署方式": "diff 文件或 stdin",
            "离开你网络的内容": "读取原始 diff，无需平台令牌"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**哪些数据离开你的机器，取决于所选模型和 Git 平台。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "安全政策称，PR-Agent 不会把你的代码发送到项目运营的服务器。",
          "使用云端密钥时，数据关系发生在你与该服务商之间。",
          "配置文件中遥测默认关闭。",
          "README 称因凭证泄露问题（#2445），`/help_docs` 暂时停用。",
          "评审意见是模型输出：可能漏掉缺陷，也可能误报，请保留人工评审。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent 与同类工具",
        "content": [
          "以下是支持本地模型的编程工具，这里列出是用于编写代码本身，而非评审拉取请求。"
        ],
        "columns": [
          "工具",
          "适合场景"
        ],
        "rows": [
          {
            "工具": "PR-Agent",
            "适合场景": "想在拉取请求上自动获得评审意见"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "适合场景": "想在终端里修改 Git 仓库"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "适合场景": "想在 VS Code 中使用代理"
          },
          {
            "工具": "[Continue.dev](/zh/power-local-llm/continue-dev-review)（已停止开发）",
            "适合场景": "想在编辑器里聊天和补全代码"
          },
          {
            "工具": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "适合场景": "想让代理执行较长的任务"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "PR-Agent 免费吗？",
            "a": "代码采用 MIT 许可，免费。云端模型由服务商收费；本地模型需要你承担硬件成本。"
          },
          {
            "q": "它和 Qodo 是一回事吗？",
            "a": "不是。PR-Agent 是 Qodo 捐出的社区项目，Qodo 销售另一套平台。"
          },
          {
            "q": "不开拉取请求能评审分支吗？",
            "a": "可以。本地 Git 模式比较当前提交与目标分支，并写出 `review.md`。"
          },
          {
            "q": "它会批准或合并拉取请求吗？",
            "a": "GitHub 和 GitLab 上可开启批准功能，仅在评审未发现问题时生效。依赖它之前请检查设置。"
          },
          {
            "q": "哪个 Git 平台功能最多？",
            "a": "支持表显示各平台有差异，例如相似 Issue 搜索仅限 GitHub。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "适合希望每个拉取请求都先经过自动检查、并愿意自行运行和配置的团队。",
          "需要注意：默认模型是云服务，本地模型需要调试和复核，PromptQuorum 也未测试评审质量。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/The-PR-Agent/pr-agent) — 项目概况、命令及与 Qodo 的关系。",
          "[模型配置文档](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — 本地模型配置。",
          "[本地 Git 提供方](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — 无托管 PR 的分支评审。",
          "[安全政策](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — 数据处理说明。",
          "[0.51.0 版本](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — 版本与发布说明。",
          "[许可证文件](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — MIT 许可。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[CI/CD 中的本地 LLM](/zh/power-local-llm/local-llm-code-review-ci-cd) — 无需云端的自动代码评审",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-pt.webp",
    "title": "PR-Agent: revisor de pull requests com IA e código aberto",
    "seoTitle": "PR-Agent: revisão de código com IA de código aberto",
    "intro": "O PR-Agent é uma ferramenta com licença MIT que usa um modelo de linguagem para revisar e descrever pull requests. Você mesmo o executa e escolhe o modelo, inclusive um local. Esta análise cobre a instalação, o que fica nas suas máquinas, os limites informados pelo projeto e a diferença para o Qodo.",
    "metaDescription": "O PR-Agent revisa pull requests com o modelo que você escolher, inclusive Ollama. Licença MIT, instalação, fluxo de dados, limites e o Qodo.",
    "twitterDescription": "PR-Agent: revisor de pull requests com IA, de código aberto, executado por você. Fontes conferidas, sem teste próprio.",
    "audience": "Desenvolvedores e equipes que querem uma primeira revisão automática e conseguem configurar um modelo e o acesso ao Git.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent análise",
      "revisão de código ia código aberto",
      "revisor de pull request ia",
      "pr-agent ollama",
      "revisão de código auto-hospedada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O PR-Agent é um revisor de pull requests com IA e código aberto que você mesmo executa, como GitHub Action, ferramenta de terminal ou servidor.** A configuração padrão usa um modelo em nuvem da OpenAI; Ollama e vLLM são opções locais documentadas. Esta análise se baseia no repositório e na documentação, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O PR-Agent funciona com um modelo local?",
        "answer": "Sim, a documentação descreve Ollama e vLLM. Você configura o modelo, o endereço do servidor e o tamanho do contexto; a PromptQuorum não testou uma instalação local.",
        "bullets": [
          "Licença MIT; o provedor de modelo conectado cobra você diretamente.",
          "Funciona com GitHub, GitLab, Bitbucket, Azure DevOps e Gitea.",
          "Não é o produto comercial da Qodo."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o PR-Agent",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-setup"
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
            "text": "O PR-Agent é uma ferramenta de IA de código aberto que revisa e descreve pull requests."
          },
          {
            "type": "plain-terms",
            "text": "Ele lê as mudanças de um pull request, consulta um modelo de linguagem e escreve os achados."
          }
        ],
        "items": [
          "Você comenta `/review`, `/describe` ou `/ask` no pull request, ou usa os mesmos comandos no terminal.",
          "Nasceu na Qodo, que o doou à comunidade; a manutenção segue na organização PR-Agent.",
          "A versão 0.51.0 foi lançada em 30 de novembro de 2026.",
          "Com um modelo local o código não vai para um provedor de modelos; depois confira a qualidade nos seus próprios pull requests."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o PR-Agent",
        "content": [
          "**Instale com `pip install \"pr-agent[github]\"` (Python 3.12 ou mais recente), use a imagem Docker `pragent/pr-agent` ou adicione a GitHub Action.** Depois você precisa de acesso à plataforma Git e de uma chave de modelo ou um servidor de modelo local."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "Item": "Linha de comando",
            "Link": "[Guia de instalação local](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "Item": "GitHub Action",
            "Link": "[Guia de configuração](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "Item": "Documentação",
            "Link": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "É uma instalação para desenvolvedores: não há instalador de desktop e as versões não trazem arquivos. A documentação não lista sistemas operacionais de desktop compatíveis. A documentação tem uma breve [página de privacidade de dados](https://docs.pr-agent.ai/overview/data_privacy/); não foi encontrada uma política mais completa nem um aviso legal."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "PR-Agent"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "PR-Agent": "0.51.0"
          },
          {
            "Atributo": "Última atualização",
            "PR-Agent": "19 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "PR-Agent": "MIT"
          },
          {
            "Atributo": "Formas de uso",
            "PR-Agent": "GitHub Action, CLI, Docker, webhook"
          },
          {
            "Atributo": "Plataformas Git",
            "PR-Agent": "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea"
          },
          {
            "Atributo": "Modelos",
            "PR-Agent": "Nuvem por padrão; Ollama e vLLM"
          },
          {
            "Atributo": "Preço",
            "PR-Agent": "Grátis; o provedor do modelo cobra"
          },
          {
            "Atributo": "Manutenção",
            "PR-Agent": "Projeto comunitário (organização PR-Agent)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "O que o PR-Agent faz",
        "content": [
          "**O PR-Agent transforma o diff de um pull request em revisão escrita, descrição ou resposta à sua pergunta.** `/review` coloca os achados nas linhas com correções sugeridas; `/describe` redige título e resumo; `/ask` responde sobre a mudança. Diffs grandes são comprimidos para caber no contexto.",
          "Nas versões recentes, `/improve` executa `/review` em vez de gerar sugestões separadas. Guias antigos sobre `/improve` estão desatualizados.",
          "**O PR-Agent não é o Qodo.** A Qodo iniciou o projeto e hoje vende outra plataforma de revisão; o README diz que este repositório também não é a oferta gratuita da Qodo para código aberto. A Qodo aparece como patrocinadora. Segundo o README, a doação a uma fundação de código aberto está em andamento."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos locais",
        "content": [
          "**Conecte o PR-Agent ao Ollama ou vLLM definindo o nome do modelo, o endereço do servidor e o contexto utilizável.** O contexto padrão do Ollama pode ser pequeno para diffs grandes; a documentação manda aumentá-lo e ajustar `custom_model_max_tokens`. Defina também `fallback_models=[]`, como no exemplo documentado; a configuração padrão traz um modelo reserva em nuvem.",
          "A documentação avisa que os modelos locais dos testes anteriores do projeto (janeiro de 2025) serviam mais para experimentos do que para análise de código em produção. Modelos novos podem ser diferentes: compare em pull requests que você conhece."
        ],
        "columns": [
          "Configuração",
          "O que sai da sua rede"
        ],
        "rows": [
          {
            "Configuração": "Modelo em nuvem (padrão)",
            "O que sai da sua rede": "Diff e prompts vão ao provedor"
          },
          {
            "Configuração": "Ollama ou vLLM",
            "O que sai da sua rede": "Chamadas ficam no seu servidor"
          },
          {
            "Configuração": "Plataforma Git hospedada",
            "O que sai da sua rede": "Dados do PR passam pela API dela"
          },
          {
            "Configuração": "Modo Git local",
            "O que sai da sua rede": "Sem PR hospedado; grava arquivos"
          },
          {
            "Configuração": "Arquivo diff ou stdin",
            "O que sai da sua rede": "Lê o diff; sem token de plataforma"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O que sai das suas máquinas depende do modelo e da plataforma Git escolhidos.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de segurança diz que o PR-Agent não envia seu código a servidores do projeto.",
          "Com chave de nuvem, a relação é entre você e o provedor.",
          "A telemetria vem desativada no arquivo de configuração.",
          "Segundo o README, `/help_docs` está temporariamente desativado por um problema de exposição de credenciais (#2445).",
          "Os comentários são saída de modelo: podem deixar passar defeitos ou apontar falhas inexistentes; mantenha revisão humana."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent e alternativas",
        "content": [
          "São ferramentas de código com opção de modelos locais, listadas para o trabalho no próprio código e não como revisores de pull requests."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando"
        ],
        "rows": [
          {
            "Ferramenta": "PR-Agent",
            "Escolha quando": "Você quer comentários automáticos nos pull requests"
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Escolha quando": "Você quer editar um repositório Git no terminal"
          },
          {
            "Ferramenta": "[Cline](/pt/power-local-llm/cline-review)",
            "Escolha quando": "Você quer um agente dentro do VS Code"
          },
          {
            "Ferramenta": "[Continue.dev](/pt/power-local-llm/continue-dev-review) (descontinuado)",
            "Escolha quando": "Você quer chat e autocompletar no editor"
          },
          {
            "Ferramenta": "[OpenHands](/pt/power-local-llm/openhands-review)",
            "Escolha quando": "Você quer um agente para tarefas mais longas"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O PR-Agent é gratuito?",
            "a": "O código tem licença MIT e é grátis. Um modelo em nuvem é cobrado pelo provedor; um local custa o hardware."
          },
          {
            "q": "É o mesmo que o Qodo?",
            "a": "Não. O PR-Agent é o projeto comunitário doado pela Qodo, que vende outra plataforma."
          },
          {
            "q": "Dá para revisar um branch sem abrir pull request?",
            "a": "Sim. O modo Git local compara o commit atual com um branch de destino e grava `review.md`."
          },
          {
            "q": "Ele aprova ou faz merge de pull requests?",
            "a": "A aprovação pode ser ativada no GitHub e no GitLab e só ocorre se a revisão não encontrar problemas. Confira a opção antes de depender dela."
          },
          {
            "q": "Qual plataforma Git tem mais recursos?",
            "a": "A tabela de suporte mostra diferenças; a busca de issues semelhantes, por exemplo, só existe no GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O PR-Agent atende equipes que querem uma primeira leitura automática de cada pull request e topam executá-lo e configurá-lo.",
          "Ressalvas: o modelo padrão é um serviço em nuvem, modelos locais exigem ajuste e conferência, e a PromptQuorum não testou a qualidade das revisões."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/The-PR-Agent/pr-agent) — visão geral, comandos e relação com a Qodo.",
          "[Documentação de modelos](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — configuração de modelos locais.",
          "[Provedor Git local](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — revisão de branch sem pull request.",
          "[Política de segurança](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — declaração sobre dados.",
          "[Versão 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — versão e notas.",
          "[Arquivo de licença](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — licença MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LLM local no seu CI/CD](/pt/power-local-llm/local-llm-code-review-ci-cd) — revisão de código automática sem nuvem",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-ar.webp",
    "title": "مراجعة PR-Agent: مراجع مفتوح المصدر لطلبات السحب",
    "seoTitle": "مراجعة PR-Agent: مراجعة الكود بأداة ذكاء مفتوحة المصدر",
    "intro": "PR-Agent أداة برخصة MIT تستخدم نموذجًا لغويًا لمراجعة طلبات السحب ووصفها. تشغّلها بنفسك وتختار النموذج، ومنه المحلي. تغطي هذه المراجعة الإعداد، وما يبقى على أجهزتك، والقيود التي يذكرها المشروع، والفرق بينه وبين Qodo.",
    "metaDescription": "يراجع PR-Agent طلبات السحب بالنموذج الذي تختاره، ومنه Ollama. نعرض رخصة MIT وطريقة الإعداد وتدفق البيانات والقيود وعلاقته بمنتج Qodo التجاري.",
    "twitterDescription": "مراجعة PR-Agent: مراجع طلبات سحب مفتوح المصدر تشغّله بنفسك. فحصنا المصادر ولم نختبره عمليًا.",
    "audience": "المطورون والفرق الذين يريدون مراجعة أولى آلية لطلبات السحب ويستطيعون إعداد نموذج ووصول Git.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "مراجعة pr-agent",
      "مراجعة كود بالذكاء الاصطناعي مفتوحة المصدر",
      "مراجعة طلبات السحب",
      "pr-agent ollama",
      "مراجعة كود مستضافة ذاتيًا"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent مراجع مفتوح المصدر لطلبات السحب تشغّله بنفسك، كـ GitHub Action أو أداة طرفية أو خادم.** يستخدم الإعداد الافتراضي نموذجًا سحابيًا من OpenAI، ويوثّق المشروع Ollama وvLLM خيارين محليين. تعتمد هذه المراجعة على المستودع والتوثيق لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل PR-Agent مع نموذج محلي؟",
        "answer": "نعم، يصف التوثيق Ollama وvLLM. عليك ضبط النموذج وعنوان الخادم وحجم السياق بنفسك، ولم تختبر PromptQuorum إعدادًا محليًا.",
        "bullets": [
          "رخصة MIT، ويحاسبك مزود النموذج الذي تربطه مباشرة.",
          "يعمل مع GitHub وGitLab وBitbucket وAzure DevOps وGitea.",
          "ليس منتج Qodo التجاري."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على PR-Agent",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-setup"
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
            "text": "PR-Agent أداة ذكاء اصطناعي مفتوحة المصدر تراجع طلبات السحب وتصفها."
          },
          {
            "type": "plain-terms",
            "text": "يقرأ تغييرات طلب السحب ويسأل عنها نموذجًا لغويًا ثم يكتب الملاحظات."
          }
        ],
        "items": [
          "تكتب `/review` أو `/describe` أو `/ask` تعليقًا على طلب السحب، أو تستدعي الأوامر نفسها من الطرفية.",
          "بدأ لدى Qodo التي تبرعت به للمجتمع، وتستمر صيانته ضمن منظمة PR-Agent.",
          "صدر الإصدار 0.51.0 في 30 نوفمبر 2026.",
          "باختيار نموذج محلي لا يصل الكود إلى مزود نماذج، ثم تحقق من جودة المراجعة على طلبات السحب الخاصة بك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على PR-Agent",
        "content": [
          "**ثبّته بالأمر `pip install \"pr-agent[github]\"` (يتطلب Python 3.12 أو أحدث)، أو استخدم صورة Docker ‏`pragent/pr-agent`، أو أضف GitHub Action.** بعدها تحتاج إلى أمرين: وصول إلى منصة Git ومفتاح نموذج أو خادم نماذج محلي."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "البند": "سطر الأوامر",
            "الرابط": "[دليل التثبيت المحلي](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "البند": "GitHub Action",
            "الرابط": "[دليل الإعداد](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "هذا إعداد للمطورين: لا يوجد مثبّت لسطح المكتب ولا ملفات مرفقة بالإصدارات. لا يسرد التوثيق أنظمة تشغيل مكتبية مدعومة. يتضمن التوثيق [صفحة قصيرة لخصوصية البيانات](https://docs.pr-agent.ai/overview/data_privacy/)، ولم نعثر على سياسة أوفى أو بيانات ناشر."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "PR-Agent"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "PR-Agent": "0.51.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "PR-Agent": "19 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "PR-Agent": "MIT"
          },
          {
            "الخاصية": "طرق التشغيل",
            "PR-Agent": "GitHub Action وCLI وDocker وwebhook"
          },
          {
            "الخاصية": "منصات Git",
            "PR-Agent": "GitHub وGitLab وBitbucket وAzure DevOps وGitea"
          },
          {
            "الخاصية": "النماذج",
            "PR-Agent": "سحابي افتراضيًا، ويدعم Ollama وvLLM"
          },
          {
            "الخاصية": "السعر",
            "PR-Agent": "مجاني، ويحاسبك مزود النموذج"
          },
          {
            "الخاصية": "الصيانة",
            "PR-Agent": "مشروع مجتمعي (منظمة PR-Agent)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "ماذا يفعل PR-Agent",
        "content": [
          "**يحوّل PR-Agent فروقات طلب السحب إلى مراجعة مكتوبة أو وصف أو إجابة عن سؤالك.** يضع `/review` الملاحظات على الأسطر مع إصلاحات مقترحة، ويصوغ `/describe` العنوان والملخص، ويجيب `/ask` عن أسئلة حول التغيير. تُضغط الفروقات الكبيرة لتلائم السياق.",
          "في الإصدارات الأخيرة ينفّذ `/improve` الأمر `/review` بدل إنتاج اقتراحات منفصلة، لذا فالأدلة القديمة عن `/improve` لم تعد دقيقة.",
          "**PR-Agent ليس Qodo.** بدأت Qodo المشروع وهي تبيع اليوم منصة مراجعة منفصلة، ويذكر ملف README أن هذا المستودع ليس أيضًا عرض Qodo المجاني للمشاريع مفتوحة المصدر. وتظهر Qodo ضمن الرعاة. ويقول README إن التبرع لمؤسسة مفتوحة المصدر قيد التنفيذ."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج المحلية",
        "content": [
          "**اربط PR-Agent بـ Ollama أو vLLM بتحديد اسم النموذج وعنوان الخادم وحجم السياق المتاح.** قد يكون سياق Ollama الافتراضي صغيرًا على الفروقات الكبيرة، ويطلب التوثيق رفعه وضبط `custom_model_max_tokens` بما يطابقه. واضبط أيضًا `fallback_models=[]` كما في المثال الموثّق، فالإعداد الافتراضي يتضمن نموذجًا سحابيًا احتياطيًا.",
          "ينبّه التوثيق إلى أن النماذج المحلية في اختبارات المشروع السابقة (يناير 2025) كانت أنسب للتجريب من تحليل الكود في الإنتاج. قد تختلف النماذج الأحدث، فقارن على طلبات سحب تعرفها."
        ],
        "columns": [
          "الإعداد",
          "ما يغادر شبكتك"
        ],
        "rows": [
          {
            "الإعداد": "نموذج سحابي (افتراضي)",
            "ما يغادر شبكتك": "الفروقات والأوامر تذهب إلى المزود"
          },
          {
            "الإعداد": "Ollama أو vLLM",
            "ما يغادر شبكتك": "استدعاءات النموذج تبقى على خادمك"
          },
          {
            "الإعداد": "منصة Git مستضافة",
            "ما يغادر شبكتك": "بيانات الطلب تمر عبر واجهتها"
          },
          {
            "الإعداد": "وضع Git المحلي",
            "ما يغادر شبكتك": "دون طلب مستضاف، ويكتب ملفات"
          },
          {
            "الإعداد": "ملف diff أو stdin",
            "ما يغادر شبكتك": "يقرأ الفروقات دون رمز منصة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**ما يغادر أجهزتك يتوقف على النموذج ومنصة Git اللذين تختارهما.** لم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "تنص سياسة الأمان على أن PR-Agent لا يرسل الكود إلى خوادم يديرها المشروع.",
          "عند استخدام مفتاح سحابي تكون العلاقة بينك وبين المزود.",
          "القياس عن بُعد معطّل افتراضيًا في ملف الإعدادات.",
          "يذكر README أن الأمر `/help_docs` معطّل مؤقتًا بسبب مشكلة كشف بيانات اعتماد (#2445).",
          "التعليقات مخرجات نموذج: قد تفوتها عيوب أو تبلغ عن أخطاء غير موجودة، فأبقِ مراجعًا بشريًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent مقارنة بالبدائل",
        "content": [
          "هذه أدوات برمجة تقبل نماذج محلية، وذكرناها للعمل على الكود نفسه لا بوصفها مراجعين لطلبات السحب."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما"
        ],
        "rows": [
          {
            "الأداة": "PR-Agent",
            "اخترها عندما": "تريد تعليقات مراجعة آلية على طلبات السحب"
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "اخترها عندما": "تريد تعديل مستودع Git من الطرفية"
          },
          {
            "الأداة": "[Cline](/ar/power-local-llm/cline-review)",
            "اخترها عندما": "تريد وكيلًا داخل VS Code"
          },
          {
            "الأداة": "[Continue.dev](/ar/power-local-llm/continue-dev-review) (متوقف)",
            "اخترها عندما": "تريد دردشة وإكمالًا في المحرر"
          },
          {
            "الأداة": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "اخترها عندما": "تريد وكيلًا ينفّذ مهام أطول"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل PR-Agent مجاني؟",
            "a": "الشيفرة برخصة MIT ومجانية. يحاسبك مزود النموذج السحابي، أما النموذج المحلي فتكلفته العتاد."
          },
          {
            "q": "هل هو نفسه Qodo؟",
            "a": "لا. PR-Agent هو المشروع المجتمعي الذي تبرعت به Qodo، وهي تبيع منصة أخرى."
          },
          {
            "q": "هل أراجع فرعًا دون فتح طلب سحب؟",
            "a": "نعم. يقارن وضع Git المحلي التزامك الحالي بالفرع المستهدف ويكتب `review.md`."
          },
          {
            "q": "هل يوافق على الطلبات أو يدمجها؟",
            "a": "يمكن تفعيل الموافقة على GitHub وGitLab ولا تعمل إلا إذا لم تجد المراجعة ملاحظات مقلقة. تحقق من الإعداد قبل الاعتماد عليه."
          },
          {
            "q": "أي منصة Git أغنى بالوظائف؟",
            "a": "يُظهر جدول الدعم فروقًا، فالبحث عن المشكلات المشابهة مثلًا متاح على GitHub فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب PR-Agent الفرق التي تريد قراءة أولى آلية لكل طلب سحب وتقبل تشغيله وإعداده.",
          "التحفظات: النموذج الافتراضي خدمة سحابية، والنماذج المحلية تحتاج ضبطًا وتحققًا، ولم تختبر PromptQuorum جودة المراجعة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README على GitHub](https://github.com/The-PR-Agent/pr-agent) — نظرة عامة على المشروع والأوامر والعلاقة مع Qodo.",
          "[توثيق النماذج](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — إعداد النماذج المحلية.",
          "[مزود Git المحلي](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — مراجعة فرع دون طلب سحب مستضاف.",
          "[سياسة الأمان](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — بيان التعامل مع البيانات.",
          "[الإصدار 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — الإصدار وملاحظاته.",
          "[ملف الرخصة](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — رخصة MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[نموذج LLM محلي في CI/CD](/ar/power-local-llm/local-llm-code-review-ci-cd) — مراجعة كود آلية دون سحابة",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من الأدوات المحلية"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/pr-agent-review-hero-ko.webp",
    "title": "PR-Agent 리뷰: 오픈소스 AI 풀 리퀘스트 리뷰 도구",
    "seoTitle": "PR-Agent 리뷰: 오픈소스 AI 코드 리뷰 도구 안내",
    "intro": "PR-Agent는 언어 모델로 풀 리퀘스트를 검토하고 설명하는 MIT 라이선스 도구입니다. 직접 운영하며 로컬 모델을 포함해 모델을 고를 수 있습니다. 이 글에서는 설치 방법, 내 장비에 남는 데이터, 프로젝트가 밝힌 제한, Qodo와의 차이를 다룹니다.",
    "metaDescription": "PR-Agent는 Ollama 등 원하는 모델로 풀 리퀘스트를 검토합니다. MIT 라이선스, 설치, 데이터 흐름, 제한, Qodo와의 차이를 정리했습니다.",
    "twitterDescription": "PR-Agent 리뷰: 직접 운영하는 오픈소스 AI 풀 리퀘스트 리뷰 도구. 원문 자료는 확인했고 직접 시험하지는 않았습니다.",
    "audience": "풀 리퀘스트 1차 검토를 자동화하려 하고 모델과 Git 접근 권한을 설정할 수 있는 개발자와 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pr-agent review",
    "targetKeywords": [
      "pr-agent 리뷰",
      "오픈소스 AI 코드 리뷰",
      "AI 풀 리퀘스트 리뷰",
      "pr-agent ollama",
      "자체 호스팅 코드 리뷰"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PR-Agent는 GitHub Action, 명령줄 도구, 서버로 직접 실행하는 오픈소스 AI 풀 리퀘스트 리뷰 도구입니다.** 기본 설정은 OpenAI 클라우드 모델을 사용하며 Ollama와 vLLM이 로컬 선택지로 문서화되어 있습니다. 이 글은 저장소와 문서를 근거로 하며 직접 시험한 결과가 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "PR-Agent를 로컬 모델로 쓸 수 있습니까?",
        "answer": "네, 문서에 Ollama와 vLLM 설정이 있습니다. 모델, 서버 주소, 컨텍스트 크기는 직접 설정해야 하며 PromptQuorum은 로컬 구성을 시험하지 않았습니다.",
        "bullets": [
          "MIT 라이선스이며, 연결한 모델 제공업체가 직접 요금을 청구합니다.",
          "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea를 지원합니다.",
          "Qodo의 상용 제품이 아닙니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "PR-Agent 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-pr-agent"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-setup"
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
            "text": "PR-Agent는 풀 리퀘스트를 검토하고 설명하는 오픈소스 AI 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "풀 리퀘스트의 변경 내용을 읽어 언어 모델에 묻고 발견한 점을 적어 줍니다."
          }
        ],
        "items": [
          "풀 리퀘스트에 `/review`, `/describe`, `/ask` 댓글을 달거나 터미널에서 같은 명령을 실행합니다.",
          "Qodo에서 시작해 커뮤니티에 기증되었고 PR-Agent 조직에서 관리합니다.",
          "0.51.0 버전은 2026년 11월 30일에 출시되었습니다.",
          "로컬 모델을 쓰면 코드가 모델 제공업체로 가지 않습니다. 그 뒤에는 자신의 풀 리퀘스트로 품질을 확인해야 합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PR-Agent 받기",
        "content": [
          "**`pip install \"pr-agent[github]\"`(Python 3.12 이상)로 설치하거나 Docker 이미지 `pragent/pr-agent`를 쓰거나 GitHub Action을 추가합니다.** 그다음 Git 플랫폼 접근 권한과 모델 키 또는 로컬 모델 서버가 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[pr-agent.ai](https://pr-agent.ai)"
          },
          {
            "항목": "소스 코드",
            "링크": "[The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent)"
          },
          {
            "항목": "명령줄",
            "링크": "[로컬 설치 안내](https://docs.pr-agent.ai/installation/locally/)"
          },
          {
            "항목": "GitHub Action",
            "링크": "[설정 안내](https://docs.pr-agent.ai/installation/github/)"
          },
          {
            "항목": "문서",
            "링크": "[docs.pr-agent.ai](https://docs.pr-agent.ai)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub Releases](https://github.com/The-PR-Agent/pr-agent/releases)"
          }
        ],
        "note": "개발자용 설치입니다. 데스크톱 설치 프로그램이 없고 릴리스에 첨부 파일도 없습니다. 문서에는 지원하는 데스크톱 운영체제 목록이 없습니다. 문서에는 짧은 [데이터 개인정보 페이지](https://docs.pr-agent.ai/overview/data_privacy/)가 있습니다. 더 자세한 개인정보 처리방침이나 운영자 정보는 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "PR-Agent"
        ],
        "rows": [
          {
            "속성": "버전",
            "PR-Agent": "0.51.0"
          },
          {
            "속성": "최근 업데이트",
            "PR-Agent": "2026년 12월 19일"
          },
          {
            "속성": "라이선스",
            "PR-Agent": "MIT"
          },
          {
            "속성": "실행 방식",
            "PR-Agent": "GitHub Action, CLI, Docker, 웹훅"
          },
          {
            "속성": "Git 플랫폼",
            "PR-Agent": "GitHub, GitLab, Bitbucket, Azure DevOps, Gitea"
          },
          {
            "속성": "모델",
            "PR-Agent": "기본 클라우드, Ollama와 vLLM 지원"
          },
          {
            "속성": "가격",
            "PR-Agent": "무료, 모델 요금은 제공업체 청구"
          },
          {
            "속성": "관리",
            "PR-Agent": "커뮤니티 프로젝트(PR-Agent 조직)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pr-agent",
        "title": "PR-Agent가 하는 일",
        "content": [
          "**PR-Agent는 풀 리퀘스트의 diff를 서면 리뷰, 설명, 질문에 대한 답으로 바꿉니다.** `/review`는 해당 줄에 지적 사항과 수정안을 달고, `/describe`는 제목과 요약을 작성하며, `/ask`는 변경에 관한 질문에 답합니다. 큰 diff는 컨텍스트에 맞게 압축됩니다.",
          "최근 버전에서 `/improve`는 별도의 코드 제안을 만들지 않고 `/review`를 실행합니다. `/improve`를 따로 설명하는 예전 안내는 지금과 다릅니다.",
          "**PR-Agent는 Qodo가 아닙니다.** 프로젝트를 시작한 Qodo는 현재 별도의 리뷰 플랫폼을 판매합니다. README는 이 저장소가 오픈소스용 Qodo 무료 버전도 아니라고 밝힙니다. Qodo는 후원사로 표시되어 있습니다. README에 따르면 오픈소스 재단 기증이 진행 중입니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬 모델",
        "content": [
          "**모델 이름, 서버 주소, 사용할 컨텍스트 크기를 설정하면 PR-Agent를 Ollama나 vLLM에 연결할 수 있습니다.** Ollama의 기본 컨텍스트는 큰 diff에 부족할 수 있어, 문서는 이를 늘리고 `custom_model_max_tokens`를 맞추라고 안내합니다. 또한 문서의 예시처럼 `fallback_models=[]`를 지정하십시오. 기본 설정에는 클라우드 예비 모델이 들어 있습니다.",
          "문서는 프로젝트의 이전 시험(2025년 1월)에 쓰인 로컬 모델이 운영 환경의 코드 분석보다 실험에 적합했다고 경고합니다. 최신 모델은 다를 수 있으니 내용을 아는 풀 리퀘스트로 비교하십시오."
        ],
        "columns": [
          "구성",
          "네트워크 밖으로 나가는 것"
        ],
        "rows": [
          {
            "구성": "클라우드 모델(기본)",
            "네트워크 밖으로 나가는 것": "diff와 프롬프트가 제공업체로"
          },
          {
            "구성": "Ollama 또는 vLLM",
            "네트워크 밖으로 나가는 것": "모델 호출이 내 서버에 남음"
          },
          {
            "구성": "호스팅 Git 플랫폼",
            "네트워크 밖으로 나가는 것": "PR 데이터가 API를 거침"
          },
          {
            "구성": "로컬 Git 모드",
            "네트워크 밖으로 나가는 것": "호스팅 PR 없이 파일로 출력"
          },
          {
            "구성": "diff 파일 또는 stdin",
            "네트워크 밖으로 나가는 것": "diff만 읽고 토큰 불필요"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**장비 밖으로 나가는 데이터는 선택한 모델과 Git 플랫폼에 따라 달라집니다.** PromptQuorum은 통신 내용을 검사하지 않았습니다."
        ],
        "items": [
          "보안 정책은 PR-Agent가 코드를 프로젝트가 운영하는 서버로 보내지 않는다고 밝힙니다.",
          "클라우드 키를 쓰면 데이터 관계는 사용자와 제공업체 사이의 것입니다.",
          "설정 파일에서 원격 측정은 기본적으로 꺼져 있습니다.",
          "README에 따르면 자격 증명 노출 문제(#2445)로 `/help_docs`는 일시적으로 비활성화되어 있습니다.",
          "리뷰 댓글은 모델의 출력입니다. 결함을 놓치거나 없는 문제를 지적할 수 있으므로 사람의 검토를 유지하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PR-Agent와 대안",
        "content": [
          "아래는 로컬 모델을 선택할 수 있는 코딩 도구로, 풀 리퀘스트 리뷰가 아니라 코드 작업용으로 소개합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택"
        ],
        "rows": [
          {
            "도구": "PR-Agent",
            "이럴 때 선택": "풀 리퀘스트에 자동 리뷰 댓글이 필요할 때"
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "이럴 때 선택": "터미널에서 Git 저장소를 편집하고 싶을 때"
          },
          {
            "도구": "[Cline](/ko/power-local-llm/cline-review)",
            "이럴 때 선택": "VS Code 안에서 에이전트를 쓰고 싶을 때"
          },
          {
            "도구": "[Continue.dev](/ko/power-local-llm/continue-dev-review)(개발 중단)",
            "이럴 때 선택": "편집기에서 채팅과 자동 완성이 필요할 때"
          },
          {
            "도구": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "이럴 때 선택": "긴 작업을 에이전트에게 맡길 때"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "PR-Agent는 무료입니까?",
            "a": "코드는 MIT 라이선스로 무료입니다. 클라우드 모델은 제공업체가 요금을 청구하고, 로컬 모델은 하드웨어 비용이 듭니다."
          },
          {
            "q": "Qodo와 같은 것입니까?",
            "a": "아닙니다. PR-Agent는 Qodo가 기증한 커뮤니티 프로젝트이며 Qodo는 별도의 플랫폼을 판매합니다."
          },
          {
            "q": "풀 리퀘스트 없이 브랜치를 검토할 수 있습니까?",
            "a": "네. 로컬 Git 모드는 현재 커밋을 대상 브랜치와 비교해 `review.md`를 만듭니다."
          },
          {
            "q": "승인이나 병합도 합니까?",
            "a": "GitHub와 GitLab에서는 승인을 켤 수 있으며 리뷰에 우려 사항이 없을 때만 작동합니다. 의존하기 전에 설정을 확인하십시오."
          },
          {
            "q": "기능이 가장 많은 Git 플랫폼은 무엇입니까?",
            "a": "지원 표에는 차이가 있습니다. 예를 들어 유사 이슈 검색은 GitHub에서만 됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "모든 풀 리퀘스트에 자동 1차 검토를 원하고 직접 운영·설정할 수 있는 팀에 맞습니다.",
          "유의할 점은 기본 모델이 클라우드 서비스라는 것, 로컬 모델은 조정과 확인이 필요하다는 것, PromptQuorum이 리뷰 품질을 시험하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/The-PR-Agent/pr-agent) — 프로젝트 개요, 명령, Qodo와의 관계.",
          "[모델 설정 문서](https://docs.pr-agent.ai/usage-guide/changing_a_model/) — 로컬 모델 설정.",
          "[로컬 Git 공급자](https://docs.pr-agent.ai/usage-guide/local_git_provider/) — 호스팅 PR 없는 브랜치 리뷰.",
          "[보안 정책](https://github.com/The-PR-Agent/pr-agent/blob/main/SECURITY.md) — 데이터 처리에 관한 설명.",
          "[릴리스 0.51.0](https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0) — 버전과 변경 사항.",
          "[라이선스 파일](https://github.com/The-PR-Agent/pr-agent/blob/main/LICENSE) — MIT 라이선스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[CI/CD의 로컬 LLM](/ko/power-local-llm/local-llm-code-review-ci-cd) — 클라우드 없는 자동 코드 리뷰",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
