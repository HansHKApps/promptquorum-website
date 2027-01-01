// OpenQodex Review: open-source AI code review (scanners + a separate Claude Code / Codex reviewer; CLI, push gate, GitHub Action)
// Slug: openqodex-review
// Facts read 2026-12-22 from github.com/openqodex/openqodex (README, docs/privacy.md, telemetry.md, config.md, github-action.md, LICENSE, GitHub API, Releases openqodex@0.31.0), npm, openqodex.com and qodex.ai. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-22; latest release openqodex@0.31.0 on 2026-12-17).
// Keep distinct from Qodo (qodo.ai). Maker benchmark numbers are self-run and are not repeated here.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-en.webp",
    "title": "OpenQodex Review: Open-Source AI Code Review Before You Push",
    "seoTitle": "OpenQodex Review: Open-Source AI Code Review Tool",
    "intro": "OpenQodex is an Apache 2.0 command-line tool that checks a code change with scanners and then lets a separate Claude Code or Codex process review it. It has no server or account of its own and also runs in GitHub Actions. This review covers setup, what leaves your machine, the limits the project states and how it differs from Qodo.",
    "metaDescription": "OpenQodex runs scanners and a separate Claude Code or Codex reviewer before you push. Apache 2.0, setup, data flow, limits and the Qodo difference.",
    "twitterDescription": "OpenQodex review: open-source AI code review that runs before you push or in your own CI.",
    "audience": "Developers who already use Claude Code or Codex and want scanners plus a separate AI reviewer on each change, on their laptop or in their own CI.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "openqodex review",
      "open source ai code review",
      "ai code review before push",
      "claude code code review",
      "codex code review"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex is an open-source AI code review tool that runs scanners on your change and then lets a separate Claude Code or Codex process review it, before you push or in your own CI.** It has no server or account of its own, but the reviewer still sends your change to its model service.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenQodex keep my code on my machine?",
        "answer": "Only in part. According to the project, the scanners send no code, but the reviewer sends your change to the model service of its login (Claude Code or Codex) or to a provider address you set up yourself. A script checks every line a reviewer quotes against your code, per the README.",
        "bullets": [
          "Apache 2.0 licence; the login or key you connect is billed by its provider.",
          "Runs on macOS and Linux; version 0.32.0, and the project calls itself pre-1.0.",
          "It is made by Qodex, not by Qodo."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get OpenQodex",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up OpenQodex",
        "anchor": "setup"
      },
      {
        "label": "System Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "Reviewers and Models",
        "anchor": "reviewers"
      },
      {
        "label": "Local and Self-Chosen Models",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "OpenQodex is an open-source tool that reviews a code change with scanners and a separate AI reviewer."
          },
          {
            "type": "plain-terms",
            "text": "Before you push, it checks the lines you changed with ordinary scanners, then starts a fresh Claude Code or Codex session that reads the change and reports problems with a quoted line as evidence."
          }
        ],
        "items": [
          "`npx openqodex init` sets up a repository; `openqodex review` reviews the commits you have not pushed plus everything uncommitted.",
          "The push gate only warns by default; it blocks only when `review.block_on_severity` is set in the project config.",
          "The GitHub Action (`openqodex/openqodex@v0`) reviews pull requests in your own workflow.",
          "Version 0.32.0 was released on 28 December 2026, and the project says it is on the way to 1.0.",
          "Check review quality on your own changes: the benchmark figures on the maker’s pages are reported by the maker."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested OpenQodex. This review rests on the repository and documentation; benchmark figures are the maker’s own."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OpenQodex",
        "content": [
          "**Run `npx openqodex init` inside a repository (Node 22 or newer and git).** `init` asks once before it writes files and then runs a first review. A full review needs Claude Code or Codex installed and logged in, or a model you reach with your own key."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[openqodex.com](https://openqodex.com)"
          },
          {
            "Item": "Source code",
            "Link": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Quickstart](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "Item": "GitHub Action",
            "Link": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "Item": "npm package",
            "Link": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "This is a developer setup: there is no desktop installer, and releases attach no files. It runs on macOS and Linux; the project's tests cover both and none runs on Windows. The project publishes a [privacy page](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) and a [telemetry page](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenQodex",
        "numberedItems": [
          "Check that Node 22 or newer and git are installed.",
          "Log in to Claude Code or Codex, or set up a keyed provider in `~/.openqodex/config.yaml`.",
          "In your repository, run `npx openqodex init` and confirm the file write.",
          "Read the first review it prints and the report files.",
          "Before your next push, run `~/.openqodex/bin/openqodex review`.",
          "Codex users: open Codex, run `/hooks` and trust the OpenQodex hook."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "System Requirements",
        "items": [
          "**Runtime:** Node 22 or newer and git.",
          "**Systems:** macOS and Linux are tested; no test runs on Windows or WSL, per the README.",
          "**Scanners:** brakeman and rubocop need Ruby, golangci-lint needs Go, cargo-deny needs Cargo.",
          "**Hardware:** the project states no RAM or GPU minimum; the review model runs at the provider you choose."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OpenQodex"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OpenQodex": "0.32.0"
          },
          {
            "Attribute": "Last updated",
            "OpenQodex": "31 December 2026"
          },
          {
            "Attribute": "Licence",
            "OpenQodex": "Apache 2.0"
          },
          {
            "Attribute": "Runs as",
            "OpenQodex": "CLI, push gate, GitHub Action, Node library"
          },
          {
            "Attribute": "Reviewer",
            "OpenQodex": "Claude Code or Codex login; or your own API key"
          },
          {
            "Attribute": "Platforms",
            "OpenQodex": "macOS and Linux (Node 22 or newer)"
          },
          {
            "Attribute": "Price",
            "OpenQodex": "Free; your model provider bills you"
          },
          {
            "Attribute": "Maker",
            "OpenQodex": "Qodex (United States); also sells hosted review"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "What OpenQodex Does",
        "content": [
          "**OpenQodex reviews a change in stages: scanners first, then AI reviewers, then checks on what the reviewers claim.** Scanners such as gitleaks and semgrep run on the files you changed, and their findings are kept to the changed lines. Separate reviewer sessions then propose problems, each with a quoted line as evidence. A script checks every quote against the code, and verifier sessions confirm or refute each candidate. The run ends with a verdict and report files (`report.md`, `report.json`, `report.sarif`, `report.html`).",
          "A code graph built on your machine without a model tells the reviewer which callers and callees your change reaches. It covers TypeScript, TSX, JavaScript, Python, Go, Ruby and Java, and your agent can query it through a local MCP server. The README says an answer can be incomplete, and that zero callers never proves code is unused.",
          "**OpenQodex is not Qodo.** The README names Qodex as its maker. Qodo, which our [AI code review guide](/prompt-engineering/ai-code-review) covers, is a separate company with a similar name, so check the spelling before you search or install."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "Reviewers and Models",
        "content": [
          "**By default the reviewer is a fresh Claude Code or Codex process on your own login; you can also list a keyed provider.** A project sets an ordered reviewer list in `.openqodex/config.yaml`, and when one entry hits a usage limit the review restarts on the next. Cursor, Cline and Goose can start a review but cannot be the reviewer.",
          "A keyed provider is set up in `~/.openqodex/config.yaml`, never in the project file. It can be OpenRouter, DeepSeek, a LiteLLM proxy or another address that speaks the OpenAI chat format; the address must use https, except for localhost."
        ],
        "columns": [
          "Setup",
          "What leaves your machine"
        ],
        "rows": [
          {
            "Setup": "Claude Code or Codex login (default)",
            "What leaves your machine": "Change and files read go to that login's model service"
          },
          {
            "Setup": "Keyed provider",
            "What leaves your machine": "Change goes to the address you configure"
          },
          {
            "Setup": "Several reviewers listed",
            "What leaves your machine": "Code can reach every service in the list"
          },
          {
            "Setup": "Built-in scanners",
            "What leaves your machine": "Per the project, no code; names go to osv.dev"
          },
          {
            "Setup": "Usage telemetry (on by default)",
            "What leaves your machine": "Anonymous events; no code, per the project"
          },
          {
            "Setup": "`--offline` flag",
            "What leaves your machine": "Skips network scanners; reviewer still gets the change"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local and Self-Chosen Models",
        "columns": [
          "Reviewer",
          "How it is set",
          "Where the change goes"
        ],
        "rows": [
          {
            "Reviewer": "Claude Code or Codex",
            "How it is set": "Your own login",
            "Where the change goes": "The provider of that login"
          },
          {
            "Reviewer": "LiteLLM proxy",
            "How it is set": "Built-in provider at `http://localhost:4000`",
            "Where the change goes": "Wherever your proxy routes it"
          },
          {
            "Reviewer": "Other OpenAI-compatible address",
            "How it is set": "`base_url` in your machine config; https, except localhost",
            "Where the change goes": "That address"
          }
        ],
        "note": "A local model can review only through such an address. Source: configuration guide."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Check before a push.** Run `openqodex review` on your unpushed commits and uncommitted files.",
          "**Review a pull request.** `openqodex review '#42'` reviews it from your laptop.",
          "**Older defects.** Since 0.32.0, a defect the old code already had never blocks a push; `report.json` lists it under `pre_existing`.",
          "**Ask the code graph.** `npx openqodex graph callers <name>` shows who calls a function."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running without a reviewer.** `review` then prints “Full review unavailable”, exits with code 2 and saves unchecked scanner findings.",
          "**Using Codex as reviewer inside the Codex sandbox.** A second Codex process does not start there.",
          "**Expecting the push gate to block.** It only warns unless `review.block_on_severity` is set.",
          "**Installing through Homebrew or Docker.** There is no formula or image; install through npm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**What leaves your machine depends on the reviewer you pick.**"
        ],
        "items": [
          "The project says OpenQodex and its built-in scanners send no code anywhere; the reviewer sends your change to its model service.",
          "Anonymous usage data is on by default and goes to PostHog in the EU. It holds no code, paths or repository names. Turn it off with `openqodex_telemetry: 0`, `OPENQODEX_TELEMETRY=0` or `DO_NOT_TRACK=1`.",
          "After a push, `openqodex comment` can post a public check comment on your GitHub pull request under your own account; `review.pr_comment: off` stops it.",
          "Without a reviewer that can start, `review` prints \"Full review unavailable\" and saves only the unchecked scanner findings.",
          "The project says commands, flags and the configuration file can change between minor releases.",
          "The benchmark numbers on the maker's pages are reported by the maker.",
          "Review comments are model output: they can miss defects or report ones that are not there, so keep a human reviewer."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex vs. Alternatives",
        "content": [
          "PR-Agent is the closest entry in our directory. The other tools edit code rather than review it, and hosted reviewers are compared in the guide."
        ],
        "columns": [
          "Tool",
          "Pick it when"
        ],
        "rows": [
          {
            "Tool": "OpenQodex",
            "Pick it when": "You want scanners plus a separate reviewer before each push"
          },
          {
            "Tool": "[PR-Agent](/power-local-llm/pr-agent-review)",
            "Pick it when": "You want comments on pull requests with a model you host"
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
            "Tool": "[AI code review guide](/prompt-engineering/ai-code-review)",
            "Pick it when": "You want hosted tools such as CodeRabbit compared"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenQodex free?",
            "a": "The code is Apache 2.0 and free to run. A Claude Code or Codex login or a model API key is billed by its provider. Qodex also sells a separate hosted review; this review covers only the open-source tool."
          },
          {
            "q": "Is it the same as Qodo?",
            "a": "No. Qodex makes OpenQodex; Qodo is a different company with a similar name."
          },
          {
            "q": "Does it work without a Claude Code or Codex login?",
            "a": "The scanners do. A full review needs Claude Code or Codex, Antigravity on macOS, or a keyed provider with your own key. The GitHub Action can also use an `ANTHROPIC_API_KEY`."
          },
          {
            "q": "Does it block my push?",
            "a": "Not by default. The push gate warns and blocks only if `review.block_on_severity` is set. It runs only in repositories that opted in with `.openqodex/config.yaml`."
          },
          {
            "q": "Which coding agents does it work with?",
            "a": "Claude Code, Codex, Cursor, Cline and Goose can start a review. Of these, only Claude Code and Codex can also be the reviewer (Antigravity on macOS and a keyed provider are other options), and the push gate exists for Claude Code and Codex."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenQodex suits developers who already use Claude Code or Codex and want scanners plus an independent reviewer on every change before it reaches a pull request, with the same review available in their own CI.",
          "The reservations: your change still goes to a model service, telemetry is on by default, and the repository dates from October 2026 and is pre-1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/openqodex/openqodex) — overview, install, reviewers, scanners and limits.",
          "[Privacy page](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — every network use and who sees the change.",
          "[Telemetry page](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — fields sent and how to turn it off.",
          "[Configuration](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — reviewer list and keyed providers.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — pull request review in CI.",
          "[Release 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — version and date, 28 December 2026.",
          "[Licence file](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[Qodex privacy policy](https://qodex.ai/privacy) — maker and company address."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM in Your CI/CD](/power-local-llm/local-llm-code-review-ci-cd) — automated code review without cloud",
          "[AI Code Review Guide](/prompt-engineering/ai-code-review) — hosted and self-hosted tools compared",
          "[Local AI App Directory](/directory) — more local AI tools"
        ]
      }
    },
    "nugget": {
      "angle": "AI Code Review Before You Push",
      "fact": "Scanners and a separate reviewer session check the change, and a script checks every quoted line against the code, per the README.",
      "sourceUrl": "https://github.com/openqodex/openqodex",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-de.webp",
    "title": "OpenQodex Review: Quelloffenes KI-Code-Review vor dem Push",
    "seoTitle": "OpenQodex Review: Open-Source-KI für Code-Review",
    "intro": "OpenQodex ist ein Kommandozeilenwerkzeug unter Apache 2.0, das eine Code-Änderung mit Scannern prüft und anschließend von einem separaten Claude-Code- oder Codex-Prozess reviewen lässt. Es hat weder einen eigenen Server noch ein eigenes Konto und läuft auch in GitHub Actions. Diese Rezension behandelt Einrichtung, was Ihren Rechner verlässt, die vom Projekt genannten Grenzen und den Unterschied zu Qodo.",
    "metaDescription": "OpenQodex startet vor dem Push Scanner und einen separaten Claude-Code- oder Codex-Reviewer. Apache 2.0, Einrichtung, Datenfluss, Grenzen, Qodo-Abgrenzung.",
    "twitterDescription": "OpenQodex Rezension: quelloffenes KI-Code-Review vor dem Push oder in der eigenen CI.",
    "audience": "Entwickler, die bereits Claude Code oder Codex nutzen und für jede Änderung Scanner und einen separaten KI-Reviewer wollen, lokal oder in der eigenen CI.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "openqodex test",
      "ki code review open source",
      "ki code review vor dem push",
      "claude code code review",
      "codex code review"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex ist ein quelloffenes KI-Werkzeug für Code-Reviews: Es lässt Scanner über Ihre Änderung laufen und danach einen separaten Claude-Code- oder Codex-Prozess prüfen, vor dem Push oder in Ihrer eigenen CI.** Es hat weder einen eigenen Server noch ein eigenes Konto, doch der Reviewer sendet Ihre Änderung weiterhin an seinen Modelldienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt mein Code bei OpenQodex auf meinem Rechner?",
        "answer": "Nur teilweise. Laut Projekt senden die Scanner keinen Code, der Reviewer aber schickt Ihre Änderung an den Modelldienst seines Logins (Claude Code oder Codex) oder an eine Anbieteradresse, die Sie selbst einrichten. Laut README prüft ein Skript jede vom Reviewer zitierte Zeile gegen Ihren Code.",
        "bullets": [
          "Apache-2.0-Lizenz; der angebundene Login oder Schlüssel wird vom Anbieter abgerechnet.",
          "Läuft unter macOS und Linux; Version 0.32.0, das Projekt nennt sich Pre-1.0.",
          "Hersteller ist Qodex, nicht Qodo."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenQodex holen",
        "anchor": "get-it"
      },
      {
        "label": "OpenQodex einrichten",
        "anchor": "setup"
      },
      {
        "label": "Systemanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "Reviewer und Modelle",
        "anchor": "reviewers"
      },
      {
        "label": "Lokale und selbst gewählte Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "OpenQodex ist ein quelloffenes Werkzeug, das eine Code-Änderung mit Scannern und einem separaten KI-Reviewer prüft."
          },
          {
            "type": "plain-terms",
            "text": "Vor dem Push prüft es die geänderten Zeilen mit gewöhnlichen Scannern und startet dann eine frische Claude-Code- oder Codex-Sitzung, die die Änderung liest und Probleme samt zitierter Zeile als Beleg meldet."
          }
        ],
        "items": [
          "`npx openqodex init` richtet ein Repository ein; `openqodex review` prüft die noch nicht gepushten Commits plus alles Uncommittete.",
          "Das Push-Gate warnt standardmäßig nur; es blockiert erst, wenn `review.block_on_severity` in der Projektkonfiguration gesetzt ist.",
          "Die GitHub Action (`openqodex/openqodex@v0`) prüft Pull Requests in Ihrem eigenen Workflow.",
          "Version 0.32.0 erschien am 28. Dezember 2026; das Projekt sieht sich auf dem Weg zu 1.0.",
          "Prüfen Sie die Review-Qualität an Ihren eigenen Änderungen: Die Benchmark-Zahlen auf den Herstellerseiten stammen vom Hersteller."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat OpenQodex nicht selbst praktisch getestet. Diese Rezension stützt sich auf Repository und Dokumentation; Benchmark-Zahlen stammen vom Hersteller."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenQodex holen",
        "content": [
          "**Führen Sie `npx openqodex init` in einem Repository aus (Node 22 oder neuer und git).** `init` fragt einmal nach, bevor es Dateien schreibt, und startet dann ein erstes Review. Für ein vollständiges Review brauchen Sie ein installiertes, angemeldetes Claude Code oder Codex oder ein Modell, das Sie mit eigenem Schlüssel erreichen."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[openqodex.com](https://openqodex.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Quickstart](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "Angebot": "GitHub Action",
            "Link": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "Angebot": "npm-Paket",
            "Link": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "Angebot": "Releases",
            "Link": "[GitHub Releases](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "Das ist ein Entwickler-Setup: Es gibt keinen Desktop-Installer, und Releases enthalten keine Dateien. Es läuft unter macOS und Linux; die Tests des Projekts decken beides ab, unter Windows läuft keiner. Das Projekt veröffentlicht eine [Datenschutzseite](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) und eine [Telemetrieseite](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)."
      },
      "setup": {
        "id": "setup",
        "title": "OpenQodex einrichten",
        "numberedItems": [
          "Prüfen, dass Node 22 oder neuer und git installiert sind.",
          "Bei Claude Code oder Codex anmelden oder in `~/.openqodex/config.yaml` einen Anbieter mit Schlüssel einrichten.",
          "Im Repository `npx openqodex init` ausführen und das Schreiben der Dateien bestätigen.",
          "Das erste Review und die Berichtsdateien lesen.",
          "Vor dem nächsten Push `~/.openqodex/bin/openqodex review` ausführen.",
          "Codex-Nutzer: in Codex `/hooks` ausführen und dem OpenQodex-Hook vertrauen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Systemanforderungen",
        "items": [
          "**Laufzeit:** Node 22 oder neuer und git.",
          "**Systeme:** macOS und Linux werden getestet; laut README läuft kein Test unter Windows oder WSL.",
          "**Scanner:** brakeman und rubocop brauchen Ruby, golangci-lint Go, cargo-deny Cargo.",
          "**Hardware:** Das Projekt nennt kein Minimum für RAM oder GPU; das Review-Modell läuft beim gewählten Anbieter."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OpenQodex"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OpenQodex": "0.32.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "OpenQodex": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "OpenQodex": "Apache 2.0"
          },
          {
            "Merkmal": "Betrieb",
            "OpenQodex": "CLI, Push-Gate, GitHub Action, Node-Bibliothek"
          },
          {
            "Merkmal": "Reviewer",
            "OpenQodex": "Claude-Code- oder Codex-Login; oder eigener API-Schlüssel"
          },
          {
            "Merkmal": "Plattformen",
            "OpenQodex": "macOS und Linux (Node 22 oder neuer)"
          },
          {
            "Merkmal": "Preis",
            "OpenQodex": "Kostenlos; Ihr Modellanbieter rechnet ab"
          },
          {
            "Merkmal": "Hersteller",
            "OpenQodex": "Qodex (USA); verkauft auch gehostetes Review"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "Was OpenQodex macht",
        "content": [
          "**OpenQodex prüft eine Änderung in Stufen: zuerst Scanner, dann KI-Reviewer, dann Kontrollen dessen, was die Reviewer behaupten.** Scanner wie gitleaks und semgrep laufen über die geänderten Dateien, ihre Funde bleiben auf die geänderten Zeilen beschränkt. Getrennte Reviewer-Sitzungen schlagen dann Probleme vor, jeweils mit einer zitierten Zeile als Beleg. Ein Skript gleicht jedes Zitat mit dem Code ab, und Verifier-Sitzungen bestätigen oder widerlegen jeden Kandidaten. Am Ende stehen ein Urteil und Berichtsdateien (`report.md`, `report.json`, `report.sarif`, `report.html`).",
          "Ein auf Ihrem Rechner ohne Modell gebauter Code-Graph sagt dem Reviewer, welche Aufrufer und Aufgerufenen Ihre Änderung berührt. Er deckt TypeScript, TSX, JavaScript, Python, Go, Ruby und Java ab, und Ihr Agent kann ihn über einen lokalen MCP-Server abfragen. Laut README kann eine Antwort unvollständig sein, und null Aufrufer beweisen nie, dass Code ungenutzt ist.",
          "**OpenQodex ist nicht Qodo.** Das README nennt Qodex als Hersteller. Qodo, das unser [Leitfaden zu KI-Code-Review](/de/prompt-engineering/ai-code-review) behandelt, ist ein anderes Unternehmen mit ähnlichem Namen; prüfen Sie die Schreibweise, bevor Sie suchen oder installieren."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "Reviewer und Modelle",
        "content": [
          "**Standardmäßig ist der Reviewer ein frischer Claude-Code- oder Codex-Prozess mit Ihrem eigenen Login; zusätzlich können Sie einen Anbieter mit Schlüssel eintragen.** Ein Projekt legt in `.openqodex/config.yaml` eine geordnete Reviewer-Liste fest, und erreicht ein Eintrag sein Nutzungslimit, startet das Review mit dem nächsten neu. Cursor, Cline und Goose können ein Review starten, aber nicht der Reviewer sein.",
          "Ein Anbieter mit Schlüssel wird in `~/.openqodex/config.yaml` eingerichtet, nie in der Projektdatei. Das kann OpenRouter, DeepSeek, ein LiteLLM-Proxy oder eine andere Adresse sein, die das OpenAI-Chatformat spricht; die Adresse muss https nutzen, außer bei localhost."
        ],
        "columns": [
          "Setup",
          "Was den Rechner verlässt"
        ],
        "rows": [
          {
            "Setup": "Claude-Code- oder Codex-Login (Standard)",
            "Was den Rechner verlässt": "Änderung und gelesene Dateien gehen an dessen Modelldienst"
          },
          {
            "Setup": "Anbieter mit Schlüssel",
            "Was den Rechner verlässt": "Änderung geht an die von Ihnen gesetzte Adresse"
          },
          {
            "Setup": "Mehrere Reviewer in der Liste",
            "Was den Rechner verlässt": "Code kann jeden Dienst der Liste erreichen"
          },
          {
            "Setup": "Eingebaute Scanner",
            "Was den Rechner verlässt": "Laut Projekt kein Code; Paketnamen an osv.dev"
          },
          {
            "Setup": "Nutzungs-Telemetrie (Standard: an)",
            "Was den Rechner verlässt": "Anonyme Ereignisse; laut Projekt kein Code"
          },
          {
            "Setup": "Option `--offline`",
            "Was den Rechner verlässt": "Überspringt Netz-Scanner; Reviewer erhält die Änderung"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale und selbst gewählte Modelle",
        "columns": [
          "Reviewer",
          "Einstellung",
          "Wohin die Änderung geht"
        ],
        "rows": [
          {
            "Reviewer": "Claude Code oder Codex",
            "Einstellung": "Eigene Anmeldung",
            "Wohin die Änderung geht": "Anbieter dieser Anmeldung"
          },
          {
            "Reviewer": "LiteLLM-Proxy",
            "Einstellung": "Eingebauter Anbieter unter `http://localhost:4000`",
            "Wohin die Änderung geht": "Dorthin, wohin der Proxy leitet"
          },
          {
            "Reviewer": "Andere OpenAI-kompatible Adresse",
            "Einstellung": "`base_url` in der Maschinenkonfiguration; https, außer localhost",
            "Wohin die Änderung geht": "Diese Adresse"
          }
        ],
        "note": "Ein lokales Modell kann nur über eine solche Adresse prüfen. Quelle: Konfigurationsleitfaden."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Vor dem Push prüfen.** `openqodex review` für nicht gepushte Commits und offene Änderungen ausführen.",
          "**Pull Request prüfen.** `openqodex review '#42'` prüft ihn vom eigenen Laptop.",
          "**Ältere Fehler.** Seit 0.32.0 blockiert ein schon vorher vorhandener Fehler nie einen Push; `report.json` führt ihn unter `pre_existing`.",
          "**Code-Graph befragen.** `npx openqodex graph callers <name>` zeigt, wer eine Funktion aufruft."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ohne Reviewer starten.** `review` meldet dann „Full review unavailable“, endet mit Code 2 und speichert ungeprüfte Scannerbefunde.",
          "**Codex als Reviewer in der Codex-Sandbox.** Dort startet kein zweiter Codex-Prozess.",
          "**Erwarten, dass das Push-Gate blockiert.** Es warnt nur, außer `review.block_on_severity` ist gesetzt.",
          "**Über Homebrew oder Docker installieren.** Es gibt keine Formel und kein Image; über npm installieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Was Ihren Rechner verlässt, hängt vom gewählten Reviewer ab.**"
        ],
        "items": [
          "Laut Projekt senden OpenQodex und seine eingebauten Scanner nirgendwohin Code; der Reviewer schickt Ihre Änderung an seinen Modelldienst.",
          "Anonyme Nutzungsdaten sind standardmäßig aktiv und gehen an PostHog in der EU. Sie enthalten keinen Code, keine Pfade und keine Repository-Namen. Abschalten mit `openqodex_telemetry: 0`, `OPENQODEX_TELEMETRY=0` oder `DO_NOT_TRACK=1`.",
          "Nach einem Push kann `openqodex comment` unter Ihrem Konto einen öffentlichen Prüfkommentar an Ihren GitHub-Pull-Request setzen; `review.pr_comment: off` verhindert das.",
          "Startet kein Reviewer, gibt `review` „Full review unavailable“ aus und speichert nur die ungeprüften Scanner-Funde.",
          "Laut Projekt können sich Befehle, Optionen und Konfigurationsdatei zwischen Minor-Versionen ändern.",
          "Die Benchmark-Zahlen auf den Seiten des Herstellers stammen vom Hersteller selbst.",
          "Review-Kommentare sind Modellausgaben: Sie können Fehler übersehen oder melden, die es nicht gibt. Behalten Sie einen menschlichen Reviewer."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex und Alternativen",
        "content": [
          "PR-Agent ist der nächste Eintrag in unserem Verzeichnis. Die übrigen Werkzeuge bearbeiten Code, statt ihn zu prüfen, und gehostete Reviewer vergleicht der Leitfaden."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "OpenQodex",
            "Passt, wenn": "Sie vor jedem Push Scanner plus separaten Reviewer wollen"
          },
          {
            "Werkzeug": "[PR-Agent](/de/power-local-llm/pr-agent-review)",
            "Passt, wenn": "Sie Kommentare an Pull Requests mit eigenem Modell wollen"
          },
          {
            "Werkzeug": "[Aider](/de/power-local-llm/aider-review)",
            "Passt, wenn": "Sie ein Git-Repository im Terminal bearbeiten wollen"
          },
          {
            "Werkzeug": "[Cline](/de/power-local-llm/cline-review)",
            "Passt, wenn": "Sie einen Agenten in VS Code wollen"
          },
          {
            "Werkzeug": "[Leitfaden KI-Code-Review](/de/prompt-engineering/ai-code-review)",
            "Passt, wenn": "Sie gehostete Tools wie CodeRabbit vergleichen wollen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenQodex kostenlos?",
            "a": "Der Code steht unter Apache 2.0 und ist kostenlos nutzbar. Ein Claude-Code- oder Codex-Login oder ein Modell-API-Schlüssel wird vom jeweiligen Anbieter abgerechnet. Qodex verkauft außerdem ein separates gehostetes Review; diese Rezension behandelt nur das quelloffene Werkzeug."
          },
          {
            "q": "Ist es dasselbe wie Qodo?",
            "a": "Nein. Qodex stellt OpenQodex her; Qodo ist ein anderes Unternehmen mit ähnlichem Namen."
          },
          {
            "q": "Funktioniert es ohne Claude-Code- oder Codex-Login?",
            "a": "Die Scanner ja. Ein vollständiges Review braucht Claude Code oder Codex, Antigravity unter macOS oder einen Anbieter mit eigenem Schlüssel. Die GitHub Action kann auch einen `ANTHROPIC_API_KEY` nutzen."
          },
          {
            "q": "Blockiert es meinen Push?",
            "a": "Standardmäßig nicht. Das Push-Gate warnt und blockiert nur, wenn `review.block_on_severity` gesetzt ist. Es läuft nur in Repositories, die sich mit `.openqodex/config.yaml` angemeldet haben."
          },
          {
            "q": "Mit welchen Coding-Agenten funktioniert es?",
            "a": "Claude Code, Codex, Cursor, Cline und Goose können ein Review starten. Davon können nur Claude Code und Codex auch Reviewer sein (Antigravity unter macOS und ein Anbieter mit Schlüssel sind weitere Optionen), und das Push-Gate gibt es für Claude Code und Codex."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OpenQodex passt zu Entwicklern, die bereits Claude Code oder Codex nutzen und bei jeder Änderung Scanner plus einen unabhängigen Reviewer wollen, bevor sie einen Pull Request erreicht, mit demselben Review auch in der eigenen CI.",
          "Die Vorbehalte: Ihre Änderung geht weiterhin an einen Modelldienst, die Telemetrie ist standardmäßig an, und das Repository stammt vom Oktober 2026 und ist Pre-1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/openqodex/openqodex) — Überblick, Installation, Reviewer, Scanner und Grenzen.",
          "[Datenschutzseite](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — jede Netzwerknutzung und wer die Änderung sieht.",
          "[Telemetrieseite](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — gesendete Felder und Abschalten.",
          "[Konfiguration](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — Reviewer-Liste und Anbieter mit Schlüssel.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — Pull-Request-Review in der CI.",
          "[Release 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — Version und Datum, 28. Dezember 2026.",
          "[Lizenzdatei](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[Datenschutzerklärung von Qodex](https://qodex.ai/privacy) — Hersteller und Firmenadresse."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokales LLM in Ihrer CI/CD](/de/power-local-llm/local-llm-code-review-ci-cd) — automatisches Code-Review ohne Cloud",
          "[Leitfaden KI-Code-Review](/de/prompt-engineering/ai-code-review) — gehostete und selbst gehostete Tools im Vergleich",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-es.webp",
    "title": "Reseña de OpenQodex: revisión de código con IA antes del push",
    "seoTitle": "OpenQodex: revisión de código con IA de código abierto",
    "intro": "OpenQodex es una herramienta de línea de comandos con licencia Apache 2.0 que revisa un cambio de código con escáneres y deja que un proceso aparte de Claude Code o Codex lo revise. No tiene servidor ni cuenta propios y también funciona en GitHub Actions. Esta reseña cubre la instalación, qué sale de tu equipo, los límites que indica el proyecto y en qué se diferencia de Qodo.",
    "metaDescription": "OpenQodex ejecuta escáneres y un revisor aparte de Claude Code o Codex antes del push. Apache 2.0, instalación, datos, límites y diferencia con Qodo.",
    "twitterDescription": "Reseña de OpenQodex: revisión de código con IA de código abierto antes del push o en tu propia CI.",
    "audience": "Desarrolladores que ya usan Claude Code o Codex y quieren escáneres y un revisor de IA aparte en cada cambio, en su equipo o en su propia CI.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "reseña openqodex",
      "revisión de código con ia open source",
      "revisión de código ia antes del push",
      "claude code revisión de código",
      "codex revisión de código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex es una herramienta de código abierto para revisar código con IA: ejecuta escáneres sobre tu cambio y deja que un proceso aparte de Claude Code o Codex lo revise, antes del push o en tu propia CI.** No tiene servidor ni cuenta propios, pero el revisor sigue enviando tu cambio a su servicio de modelos.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenQodex deja mi código en mi equipo?",
        "answer": "Solo en parte. Según el proyecto, los escáneres no envían código, pero el revisor manda tu cambio al servicio de modelos de su sesión (Claude Code o Codex) o a una dirección de proveedor que configuras tú. Según el README, un script comprueba en tu código cada línea que cita el revisor.",
        "bullets": [
          "Licencia Apache 2.0; la sesión o la clave que conectes la factura su proveedor.",
          "Funciona en macOS y Linux; versión 0.32.0, el proyecto se considera pre-1.0.",
          "Lo hace Qodex, no Qodo."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener OpenQodex",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar OpenQodex",
        "anchor": "setup"
      },
      {
        "label": "Requisitos del sistema",
        "anchor": "hardware-requirements"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "Revisores y modelos",
        "anchor": "reviewers"
      },
      {
        "label": "Modelos locales o elegidos",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenQodex es una herramienta de código abierto que revisa un cambio de código con escáneres y un revisor de IA aparte."
          },
          {
            "type": "plain-terms",
            "text": "Antes del push, comprueba las líneas que cambiaste con escáneres convencionales y luego inicia una sesión nueva de Claude Code o Codex que lee el cambio e informa de problemas con una línea citada como prueba."
          }
        ],
        "items": [
          "`npx openqodex init` prepara un repositorio; `openqodex review` revisa los commits que aún no has subido más todo lo que no está confirmado.",
          "La puerta del push solo avisa por defecto; bloquea únicamente si `review.block_on_severity` está definido en la configuración del proyecto.",
          "La GitHub Action (`openqodex/openqodex@v0`) revisa pull requests en tu propio flujo de trabajo.",
          "La versión 0.32.0 salió el 28 de diciembre de 2026 y el proyecto dice avanzar hacia la 1.0.",
          "Comprueba la calidad de la revisión en tus propios cambios: las cifras de benchmark vienen del fabricante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado OpenQodex de forma práctica. Esta reseña se basa en el repositorio y la documentación; las cifras de benchmark son del fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener OpenQodex",
        "content": [
          "**Ejecuta `npx openqodex init` dentro de un repositorio (Node 22 o superior y git).** `init` pregunta una vez antes de escribir archivos y después lanza una primera revisión. Para una revisión completa necesitas Claude Code o Codex instalado y con sesión iniciada, o un modelo al que accedas con tu propia clave."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[openqodex.com](https://openqodex.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "Elemento": "Guía rápida",
            "Enlace": "[Guía rápida](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "Elemento": "GitHub Action",
            "Enlace": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "Elemento": "Paquete npm",
            "Enlace": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones en GitHub](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "Es una instalación para desarrolladores: no hay instalador de escritorio y las versiones no adjuntan archivos. Funciona en macOS y Linux; las pruebas del proyecto cubren ambos y ninguna se ejecuta en Windows. El proyecto publica una [página de privacidad](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) y una [página de telemetría](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar OpenQodex",
        "numberedItems": [
          "Comprueba que tienes Node 22 o posterior y git.",
          "Inicia sesión en Claude Code o Codex, o configura un proveedor con clave en `~/.openqodex/config.yaml`.",
          "En tu repositorio ejecuta `npx openqodex init` y confirma la escritura de archivos.",
          "Lee la primera revisión y los informes.",
          "Antes del siguiente push ejecuta `~/.openqodex/bin/openqodex review`.",
          "Si usas Codex: ejecuta `/hooks` y confía en el hook de OpenQodex."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos del sistema",
        "items": [
          "**Entorno:** Node 22 o posterior y git.",
          "**Sistemas:** se prueban macOS y Linux; según el README no hay pruebas en Windows ni WSL.",
          "**Escáneres:** brakeman y rubocop necesitan Ruby, golangci-lint Go, cargo-deny Cargo.",
          "**Hardware:** el proyecto no indica mínimo de RAM ni GPU; el modelo se ejecuta en el proveedor elegido."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "OpenQodex"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "OpenQodex": "0.32.0"
          },
          {
            "Atributo": "Última actualización",
            "OpenQodex": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "OpenQodex": "Apache 2.0"
          },
          {
            "Atributo": "Se ejecuta como",
            "OpenQodex": "CLI, puerta de push, GitHub Action, biblioteca Node"
          },
          {
            "Atributo": "Revisor",
            "OpenQodex": "Sesión de Claude Code o Codex; o tu propia clave API"
          },
          {
            "Atributo": "Plataformas",
            "OpenQodex": "macOS y Linux (Node 22 o superior)"
          },
          {
            "Atributo": "Precio",
            "OpenQodex": "Gratis; te cobra tu proveedor de modelos"
          },
          {
            "Atributo": "Fabricante",
            "OpenQodex": "Qodex (EE. UU.); vende también revisión alojada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "Qué hace OpenQodex",
        "content": [
          "**OpenQodex revisa un cambio por etapas: primero escáneres, luego revisores de IA y después comprobaciones de lo que afirman los revisores.** Escáneres como gitleaks y semgrep analizan los archivos que cambiaste y sus hallazgos se limitan a las líneas modificadas. Sesiones de revisión separadas proponen entonces problemas, cada uno con una línea citada como prueba. Un script contrasta cada cita con el código y sesiones verificadoras confirman o refutan cada candidato. La ejecución termina con un veredicto y archivos de informe (`report.md`, `report.json`, `report.sarif`, `report.html`).",
          "Un grafo de código construido en tu equipo sin modelo indica al revisor qué llamadores y llamados alcanza tu cambio. Cubre TypeScript, TSX, JavaScript, Python, Go, Ruby y Java, y tu agente puede consultarlo mediante un servidor MCP local. El README advierte de que una respuesta puede estar incompleta y de que cero llamadores nunca demuestra que el código no se use.",
          "**OpenQodex no es Qodo.** El README nombra a Qodex como su fabricante. Qodo, del que trata nuestra [guía de revisión de código con IA](/es/prompt-engineering/ai-code-review), es otra empresa con un nombre parecido; comprueba la ortografía antes de buscar o instalar."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "Revisores y modelos",
        "content": [
          "**Por defecto el revisor es un proceso nuevo de Claude Code o Codex con tu propia sesión; también puedes añadir un proveedor con clave.** Cada proyecto fija en `.openqodex/config.yaml` una lista ordenada de revisores y, si una entrada alcanza su límite de uso, la revisión se reinicia con la siguiente. Cursor, Cline y Goose pueden iniciar una revisión, pero no pueden ser el revisor.",
          "Un proveedor con clave se configura en `~/.openqodex/config.yaml`, nunca en el archivo del proyecto. Puede ser OpenRouter, DeepSeek, un proxy LiteLLM u otra dirección que use el formato de chat de OpenAI; la dirección debe usar https, salvo localhost."
        ],
        "columns": [
          "Configuración",
          "Qué sale de tu equipo"
        ],
        "rows": [
          {
            "Configuración": "Sesión de Claude Code o Codex (por defecto)",
            "Qué sale de tu equipo": "Cambio y archivos leídos van al servicio de esa sesión"
          },
          {
            "Configuración": "Proveedor con clave",
            "Qué sale de tu equipo": "El cambio va a la dirección que configuras"
          },
          {
            "Configuración": "Varios revisores en la lista",
            "Qué sale de tu equipo": "El código puede llegar a cada servicio de la lista"
          },
          {
            "Configuración": "Escáneres integrados",
            "Qué sale de tu equipo": "Según el proyecto, sin código; nombres a osv.dev"
          },
          {
            "Configuración": "Telemetría de uso (activa por defecto)",
            "Qué sale de tu equipo": "Eventos anónimos; sin código, según el proyecto"
          },
          {
            "Configuración": "Opción `--offline`",
            "Qué sale de tu equipo": "Omite escáneres de red; el revisor recibe el cambio"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales o elegidos",
        "columns": [
          "Revisor",
          "Cómo se configura",
          "Adónde va el cambio"
        ],
        "rows": [
          {
            "Revisor": "Claude Code o Codex",
            "Cómo se configura": "Tu inicio de sesión",
            "Adónde va el cambio": "El proveedor de esa cuenta"
          },
          {
            "Revisor": "Proxy LiteLLM",
            "Cómo se configura": "Proveedor integrado en `http://localhost:4000`",
            "Adónde va el cambio": "Donde lo envíe tu proxy"
          },
          {
            "Revisor": "Otra dirección compatible con OpenAI",
            "Cómo se configura": "`base_url` en la configuración de la máquina; https salvo localhost",
            "Adónde va el cambio": "Esa dirección"
          }
        ],
        "note": "Un modelo local solo puede revisar mediante una dirección así. Fuente: guía de configuración."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Antes de un push.** Ejecuta `openqodex review` sobre commits sin subir y cambios sin confirmar.",
          "**Revisar un pull request.** `openqodex review '#42'` lo revisa desde tu portátil.",
          "**Defectos antiguos.** Desde 0.32.0, un defecto que ya existía nunca bloquea un push; `report.json` lo lista en `pre_existing`.",
          "**Consultar el grafo.** `npx openqodex graph callers <name>` muestra quién llama a una función."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Ejecutar sin revisor.** `review` muestra «Full review unavailable», termina con código 2 y guarda hallazgos sin verificar.",
          "**Codex como revisor dentro de su sandbox.** Allí no arranca un segundo proceso Codex.",
          "**Esperar que el push se bloquee.** Solo avisa salvo que definas `review.block_on_severity`.",
          "**Instalar con Homebrew o Docker.** No hay fórmula ni imagen; usa npm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Lo que sale de tu equipo depende del revisor que elijas.**"
        ],
        "items": [
          "Según el proyecto, OpenQodex y sus escáneres integrados no envían código a ningún sitio; el revisor manda tu cambio a su servicio de modelos.",
          "Los datos de uso anónimos vienen activados y van a PostHog, en la UE. No contienen código, rutas ni nombres de repositorio. Se desactivan con `openqodex_telemetry: 0`, `OPENQODEX_TELEMETRY=0` o `DO_NOT_TRACK=1`.",
          "Tras un push, `openqodex comment` puede publicar un comentario de comprobación público en tu pull request de GitHub con tu propia cuenta; `review.pr_comment: off` lo evita.",
          "Sin un revisor que pueda iniciarse, `review` muestra «Full review unavailable» y guarda solo los hallazgos de los escáneres sin comprobar.",
          "El proyecto indica que los comandos, las opciones y el archivo de configuración pueden cambiar entre versiones menores.",
          "Las cifras de benchmark de las páginas del fabricante las informa el propio fabricante.",
          "Los comentarios de revisión son salida de un modelo: pueden pasar por alto defectos o señalar otros que no existen, así que mantén a una persona como revisora."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex frente a alternativas",
        "content": [
          "PR-Agent es la entrada más cercana de nuestro directorio. Las demás herramientas editan código en lugar de revisarlo, y la guía compara los revisores alojados."
        ],
        "columns": [
          "Herramienta",
          "Elígela si"
        ],
        "rows": [
          {
            "Herramienta": "OpenQodex",
            "Elígela si": "Quieres escáneres y un revisor aparte antes de cada push"
          },
          {
            "Herramienta": "[PR-Agent](/es/power-local-llm/pr-agent-review)",
            "Elígela si": "Quieres comentarios en pull requests con un modelo propio"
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
            "Herramienta": "[Guía de revisión de código con IA](/es/prompt-engineering/ai-code-review)",
            "Elígela si": "Quieres comparar herramientas alojadas como CodeRabbit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenQodex es gratis?",
            "a": "El código es Apache 2.0 y su uso es gratuito. Una sesión de Claude Code o Codex o una clave de API de un modelo la factura su proveedor. Qodex vende además una revisión alojada aparte; esta reseña trata solo la herramienta de código abierto."
          },
          {
            "q": "¿Es lo mismo que Qodo?",
            "a": "No. Qodex hace OpenQodex; Qodo es otra empresa con un nombre parecido."
          },
          {
            "q": "¿Funciona sin sesión de Claude Code o Codex?",
            "a": "Los escáneres sí. Una revisión completa necesita Claude Code o Codex, Antigravity en macOS o un proveedor con tu propia clave. La GitHub Action también puede usar una `ANTHROPIC_API_KEY`."
          },
          {
            "q": "¿Bloquea mi push?",
            "a": "No por defecto. La puerta del push avisa y bloquea solo si `review.block_on_severity` está definido. Se ejecuta únicamente en repositorios que se han activado con `.openqodex/config.yaml`."
          },
          {
            "q": "¿Con qué agentes de programación funciona?",
            "a": "Claude Code, Codex, Cursor, Cline y Goose pueden iniciar una revisión. De ellos, solo Claude Code y Codex pueden ser también el revisor (Antigravity en macOS y un proveedor con clave son otras opciones), y la puerta del push existe para Claude Code y Codex."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OpenQodex encaja con desarrolladores que ya usan Claude Code o Codex y quieren escáneres más un revisor independiente en cada cambio antes de que llegue a un pull request, con la misma revisión disponible en su propia CI.",
          "Las reservas: tu cambio sigue yendo a un servicio de modelos, la telemetría está activada por defecto y el repositorio es de octubre de 2026 y pre-1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/openqodex/openqodex) — resumen, instalación, revisores, escáneres y límites.",
          "[Página de privacidad](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — cada uso de red y quién ve el cambio.",
          "[Página de telemetría](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — campos enviados y cómo desactivarla.",
          "[Configuración](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — lista de revisores y proveedores con clave.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — revisión de pull requests en CI.",
          "[Versión 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — versión y fecha, 28 de diciembre de 2026.",
          "[Archivo de licencia](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[Política de privacidad de Qodex](https://qodex.ai/privacy) — fabricante y dirección de la empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM local en tu CI/CD](/es/power-local-llm/local-llm-code-review-ci-cd) — revisión de código automática sin nube",
          "[Guía de revisión de código con IA](/es/prompt-engineering/ai-code-review) — herramientas alojadas y autoalojadas comparadas",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local"
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-fr.webp",
    "title": "OpenQodex : avis, revue de code IA libre avant le push",
    "seoTitle": "OpenQodex : avis, revue de code IA libre",
    "intro": "OpenQodex est un outil en ligne de commande sous licence Apache 2.0 : des scanners vérifient une modification de code, puis un processus Claude Code ou Codex distinct la relit. Il n'a ni serveur ni compte propres et fonctionne aussi dans GitHub Actions. Cet article couvre l'installation, ce qui quitte votre machine, les limites annoncées par le projet et la différence avec Qodo.",
    "metaDescription": "OpenQodex lance des scanners et un relecteur Claude Code ou Codex distinct avant le push. Apache 2.0, installation, données, limites, différence avec Qodo.",
    "twitterDescription": "OpenQodex, notre avis : revue de code IA libre avant le push ou dans votre propre CI.",
    "audience": "Développeurs qui utilisent déjà Claude Code ou Codex et veulent des scanners et un relecteur IA distinct pour chaque modification, en local ou dans leur propre CI.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "test openqodex",
      "revue de code ia open source",
      "revue de code ia avant push",
      "claude code revue de code",
      "codex revue de code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex est un outil libre de revue de code par IA : il lance des scanners sur votre modification, puis un processus Claude Code ou Codex distinct la relit, avant le push ou dans votre propre CI.** Il n'a ni serveur ni compte propres, mais le relecteur envoie quand même votre modification à son service de modèles.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenQodex garde-t-il mon code sur ma machine ?",
        "answer": "En partie seulement. Selon le projet, les scanners n'envoient aucun code, mais le relecteur transmet votre modification au service de modèles de sa session (Claude Code ou Codex) ou à une adresse de fournisseur que vous configurez vous-même. Selon le README, un script vérifie dans votre code chaque ligne citée par le relecteur.",
        "bullets": [
          "Licence Apache 2.0 ; la session ou la clé connectée est facturée par son fournisseur.",
          "Fonctionne sur macOS et Linux ; version 0.32.0, le projet se dit pré-1.0.",
          "Il est édité par Qodex, pas par Qodo."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir OpenQodex",
        "anchor": "get-it"
      },
      {
        "label": "Installer OpenQodex",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "En un coup d'œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnement",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "Relecteurs et modèles",
        "anchor": "reviewers"
      },
      {
        "label": "Modèles locaux ou choisis",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
        "label": "À lire aussi",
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
            "text": "OpenQodex est un outil libre qui relit une modification de code avec des scanners et un relecteur IA distinct."
          },
          {
            "type": "plain-terms",
            "text": "Avant le push, il vérifie les lignes modifiées avec des scanners classiques, puis lance une session Claude Code ou Codex neuve qui lit la modification et signale les problèmes avec une ligne citée comme preuve."
          }
        ],
        "items": [
          "`npx openqodex init` prépare un dépôt ; `openqodex review` relit les commits non poussés et tout ce qui n'est pas validé.",
          "La barrière du push se contente d'avertir par défaut ; elle ne bloque que si `review.block_on_severity` figure dans la configuration du projet.",
          "La GitHub Action (`openqodex/openqodex@v0`) relit les pull requests dans votre propre workflow.",
          "La version 0.32.0 est sortie le 28 décembre 2026 et le projet dit avancer vers la 1.0.",
          "Vérifiez la qualité de la revue sur vos modifications : les chiffres de benchmark viennent du fabricant."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris en main OpenQodex. Cet article s’appuie sur le dépôt et la documentation ; les chiffres de benchmark sont ceux du fabricant."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir OpenQodex",
        "content": [
          "**Lancez `npx openqodex init` dans un dépôt (Node 22 ou plus récent et git).** `init` demande une fois avant d'écrire des fichiers, puis lance une première revue. Une revue complète exige Claude Code ou Codex installé et connecté, ou un modèle joint avec votre propre clé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[openqodex.com](https://openqodex.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Démarrage rapide](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "Élément": "GitHub Action",
            "Lien": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "Élément": "Paquet npm",
            "Lien": "[npm : openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions sur GitHub](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "C'est une installation pour développeurs : pas d'installateur de bureau, et les versions ne joignent aucun fichier. Il fonctionne sous macOS et Linux ; les tests du projet couvrent les deux, aucun ne tourne sous Windows. Le projet publie une [page de confidentialité](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) et une [page de télémétrie](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)."
      },
      "setup": {
        "id": "setup",
        "title": "Installer OpenQodex",
        "numberedItems": [
          "Vérifiez que Node 22 ou plus et git sont installés.",
          "Connectez-vous à Claude Code ou Codex, ou configurez un fournisseur avec clé dans `~/.openqodex/config.yaml`.",
          "Dans le dépôt, lancez `npx openqodex init` et confirmez l’écriture des fichiers.",
          "Lisez la première revue et les fichiers de rapport.",
          "Avant le prochain push, lancez `~/.openqodex/bin/openqodex review`.",
          "Avec Codex : lancez `/hooks` dans Codex et approuvez le hook OpenQodex."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Environnement :** Node 22 ou plus et git.",
          "**Systèmes :** macOS et Linux sont testés ; selon le README, aucun test sous Windows ni WSL.",
          "**Scanners :** brakeman et rubocop exigent Ruby, golangci-lint Go, cargo-deny Cargo.",
          "**Matériel :** le projet n’indique aucun minimum de RAM ni de GPU ; le modèle tourne chez le fournisseur choisi."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d'œil",
        "columns": [
          "Attribut",
          "OpenQodex"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "OpenQodex": "0.32.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "OpenQodex": "31 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "OpenQodex": "Apache 2.0"
          },
          {
            "Attribut": "Mode d'exécution",
            "OpenQodex": "CLI, barrière de push, GitHub Action, bibliothèque Node"
          },
          {
            "Attribut": "Relecteur",
            "OpenQodex": "Session Claude Code ou Codex ; ou votre clé API"
          },
          {
            "Attribut": "Plateformes",
            "OpenQodex": "macOS et Linux (Node 22 ou plus récent)"
          },
          {
            "Attribut": "Prix",
            "OpenQodex": "Gratuit ; votre fournisseur de modèle vous facture"
          },
          {
            "Attribut": "Éditeur",
            "OpenQodex": "Qodex (États-Unis) ; vend aussi une revue hébergée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "Ce que fait OpenQodex",
        "content": [
          "**OpenQodex relit une modification par étapes : d'abord des scanners, puis des relecteurs IA, puis des contrôles sur ce qu'affirment les relecteurs.** Des scanners comme gitleaks et semgrep analysent les fichiers modifiés, et leurs résultats sont limités aux lignes modifiées. Des sessions de relecture distinctes proposent ensuite des problèmes, chacun avec une ligne citée comme preuve. Un script compare chaque citation au code, et des sessions de vérification confirment ou réfutent chaque candidat. L'exécution se termine par un verdict et des fichiers de rapport (`report.md`, `report.json`, `report.sarif`, `report.html`).",
          "Un graphe de code construit sur votre machine, sans modèle, indique au relecteur quels appelants et quelles fonctions appelées votre modification touche. Il couvre TypeScript, TSX, JavaScript, Python, Go, Ruby et Java, et votre agent peut l'interroger via un serveur MCP local. Le README précise qu'une réponse peut être incomplète et que zéro appelant ne prouve jamais qu'un code est inutilisé.",
          "**OpenQodex n'est pas Qodo.** Le README désigne Qodex comme son éditeur. Qodo, que traite notre [guide de la revue de code IA](/fr/prompt-engineering/ai-code-review), est une autre entreprise au nom proche ; vérifiez l'orthographe avant de chercher ou d'installer."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "Relecteurs et modèles",
        "content": [
          "**Par défaut, le relecteur est un processus Claude Code ou Codex neuf, sous votre propre session ; vous pouvez aussi lister un fournisseur à clé.** Un projet fixe dans `.openqodex/config.yaml` une liste ordonnée de relecteurs, et quand une entrée atteint sa limite d'usage, la revue repart avec la suivante. Cursor, Cline et Goose peuvent lancer une revue mais ne peuvent pas être le relecteur.",
          "Un fournisseur à clé se configure dans `~/.openqodex/config.yaml`, jamais dans le fichier du projet. Ce peut être OpenRouter, DeepSeek, un proxy LiteLLM ou une autre adresse parlant le format de chat d'OpenAI ; l'adresse doit utiliser https, sauf localhost."
        ],
        "columns": [
          "Configuration",
          "Ce qui quitte la machine"
        ],
        "rows": [
          {
            "Configuration": "Session Claude Code ou Codex (défaut)",
            "Ce qui quitte la machine": "Modification et fichiers lus partent vers son service"
          },
          {
            "Configuration": "Fournisseur à clé",
            "Ce qui quitte la machine": "La modification part vers l'adresse configurée"
          },
          {
            "Configuration": "Plusieurs relecteurs listés",
            "Ce qui quitte la machine": "Le code peut atteindre chaque service de la liste"
          },
          {
            "Configuration": "Scanners intégrés",
            "Ce qui quitte la machine": "Selon le projet, aucun code ; noms à osv.dev"
          },
          {
            "Configuration": "Télémétrie d'usage (active par défaut)",
            "Ce qui quitte la machine": "Événements anonymes ; pas de code, selon le projet"
          },
          {
            "Configuration": "Option `--offline`",
            "Ce qui quitte la machine": "Sans scanners réseau ; le relecteur reçoit la modification"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux ou choisis",
        "columns": [
          "Relecteur",
          "Réglage",
          "Où part la modification"
        ],
        "rows": [
          {
            "Relecteur": "Claude Code ou Codex",
            "Réglage": "Votre identifiant",
            "Où part la modification": "Le fournisseur de ce compte"
          },
          {
            "Relecteur": "Proxy LiteLLM",
            "Réglage": "Fournisseur intégré sur `http://localhost:4000`",
            "Où part la modification": "Là où le proxy l’envoie"
          },
          {
            "Relecteur": "Autre adresse compatible OpenAI",
            "Réglage": "`base_url` dans la configuration machine ; https sauf localhost",
            "Où part la modification": "Cette adresse"
          }
        ],
        "note": "Un modèle local ne peut relire que par une telle adresse. Source : guide de configuration."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Avant un push.** Lancez `openqodex review` sur les commits non poussés et les fichiers non validés.",
          "**Relire une pull request.** `openqodex review '#42'` la relit depuis votre poste.",
          "**Défauts anciens.** Depuis la 0.32.0, un défaut déjà présent ne bloque jamais un push ; `report.json` le liste sous `pre_existing`.",
          "**Interroger le graphe.** `npx openqodex graph callers <name>` montre qui appelle une fonction."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Lancer sans relecteur.** `review` affiche alors « Full review unavailable », sort en code 2 et enregistre les résultats non vérifiés.",
          "**Codex relecteur dans le bac à sable Codex.** Un second processus Codex n’y démarre pas.",
          "**Attendre un blocage au push.** Il avertit seulement sans `review.block_on_severity`.",
          "**Installer via Homebrew ou Docker.** Il n’y a ni formule ni image ; passez par npm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Ce qui quitte votre machine dépend du relecteur choisi.**"
        ],
        "items": [
          "Selon le projet, OpenQodex et ses scanners intégrés n'envoient aucun code nulle part ; le relecteur transmet votre modification à son service de modèles.",
          "Les données d'usage anonymes sont actives par défaut et vont à PostHog, dans l'UE. Elles ne contiennent ni code, ni chemins, ni noms de dépôt. Désactivation : `openqodex_telemetry: 0`, `OPENQODEX_TELEMETRY=0` ou `DO_NOT_TRACK=1`.",
          "Après un push, `openqodex comment` peut publier sous votre compte un commentaire de contrôle public sur votre pull request GitHub ; `review.pr_comment: off` l'empêche.",
          "Sans relecteur capable de démarrer, `review` affiche « Full review unavailable » et enregistre seulement les résultats non vérifiés des scanners.",
          "Le projet indique que les commandes, les options et le fichier de configuration peuvent changer entre versions mineures.",
          "Les chiffres de benchmark des pages du fabricant sont publiés par le fabricant lui-même.",
          "Les commentaires de revue sont des sorties de modèle : ils peuvent manquer des défauts ou en signaler d'inexistants, gardez donc un relecteur humain."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex face aux alternatives",
        "content": [
          "PR-Agent est l'entrée la plus proche de notre annuaire. Les autres outils modifient du code au lieu de le relire, et le guide compare les relecteurs hébergés."
        ],
        "columns": [
          "Outil",
          "À choisir si"
        ],
        "rows": [
          {
            "Outil": "OpenQodex",
            "À choisir si": "Scanners et relecteur distinct avant chaque push"
          },
          {
            "Outil": "[PR-Agent](/fr/power-local-llm/pr-agent-review)",
            "À choisir si": "Commentaires sur pull requests avec votre modèle"
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "À choisir si": "Vous voulez modifier un dépôt Git depuis le terminal"
          },
          {
            "Outil": "[Cline](/fr/power-local-llm/cline-review)",
            "À choisir si": "Vous voulez un agent dans VS Code"
          },
          {
            "Outil": "[Guide de la revue de code IA](/fr/prompt-engineering/ai-code-review)",
            "À choisir si": "Vous voulez comparer des outils hébergés comme CodeRabbit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenQodex est-il gratuit ?",
            "a": "Le code est sous Apache 2.0 et gratuit à exécuter. Une session Claude Code ou Codex ou une clé d'API de modèle est facturée par son fournisseur. Qodex vend aussi une revue hébergée distincte ; cet article ne traite que l'outil libre."
          },
          {
            "q": "Est-ce la même chose que Qodo ?",
            "a": "Non. Qodex édite OpenQodex ; Qodo est une autre entreprise au nom proche."
          },
          {
            "q": "Fonctionne-t-il sans session Claude Code ou Codex ?",
            "a": "Les scanners, oui. Une revue complète exige Claude Code ou Codex, Antigravity sous macOS, ou un fournisseur avec votre propre clé. La GitHub Action peut aussi utiliser une `ANTHROPIC_API_KEY`."
          },
          {
            "q": "Bloque-t-il mon push ?",
            "a": "Pas par défaut. La barrière du push avertit et ne bloque que si `review.block_on_severity` est défini. Elle ne s'exécute que dans les dépôts activés par `.openqodex/config.yaml`."
          },
          {
            "q": "Avec quels agents de code fonctionne-t-il ?",
            "a": "Claude Code, Codex, Cursor, Cline et Goose peuvent lancer une revue. Parmi eux, seuls Claude Code et Codex peuvent aussi être le relecteur (Antigravity sous macOS et un fournisseur à clé sont d'autres options), et la barrière du push existe pour Claude Code et Codex."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenQodex convient aux développeurs qui utilisent déjà Claude Code ou Codex et veulent des scanners et un relecteur indépendant sur chaque modification avant la pull request, avec la même revue disponible dans leur propre CI.",
          "Les réserves : votre modification part toujours vers un service de modèles, la télémétrie est active par défaut, et le dépôt date d’octobre 2026 et précède la 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/openqodex/openqodex) — présentation, installation, relecteurs, scanners et limites.",
          "[Page de confidentialité](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — chaque usage du réseau et qui voit la modification.",
          "[Page de télémétrie](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — champs envoyés et désactivation.",
          "[Configuration](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — liste de relecteurs et fournisseurs à clé.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — revue de pull requests en CI.",
          "[Version 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — version et date, 28 décembre 2026.",
          "[Fichier de licence](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[Politique de confidentialité de Qodex](https://qodex.ai/privacy) — éditeur et adresse de l'entreprise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LLM local dans votre CI/CD](/fr/power-local-llm/local-llm-code-review-ci-cd) — revue de code automatique sans cloud",
          "[Guide de la revue de code IA](/fr/prompt-engineering/ai-code-review) — outils hébergés et auto-hébergés comparés",
          "[Annuaire des applis d'IA locale](/fr/directory) — d'autres outils d'IA locale"
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-ja.webp",
    "title": "OpenQodexレビュー：プッシュ前のオープンソースAIコードレビュー",
    "seoTitle": "OpenQodexレビュー：オープンソースのAIコードレビュー",
    "intro": "OpenQodexは、Apache 2.0のコマンドラインツールです。変更をスキャナーで調べたあと、別のClaude CodeまたはCodexプロセスにレビューさせます。専用のサーバーもアカウントもなく、GitHub Actionsでも動きます。このレビューでは、導入方法、マシンの外に出るもの、プロジェクトが示す制限、Qodoとの違いを説明します。",
    "metaDescription": "OpenQodexはプッシュ前にスキャナーと別のClaude Code／Codexレビュアーを実行します。Apache 2.0、導入、データの流れ、制限、Qodoとの違いを整理しました。",
    "twitterDescription": "OpenQodexレビュー：プッシュ前や自社CIで使えるオープンソースのAIコードレビュー。",
    "audience": "すでにClaude CodeやCodexを使っていて、変更ごとにスキャナーと別のAIレビュアーをノートPCや自社CIで動かしたい開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "openqodex レビュー",
      "オープンソース aiコードレビュー",
      "プッシュ前 aiコードレビュー",
      "claude code コードレビュー",
      "codex コードレビュー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodexは、変更にスキャナーをかけたあと、別のClaude CodeまたはCodexプロセスにレビューさせるオープンソースのAIコードレビューツールです。プッシュ前でも自社CIでも使えます。** 専用のサーバーやアカウントはありませんが、レビュアーは変更を自らのモデルサービスへ送ります。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenQodexではコードは手元のマシンに残りますか。",
        "answer": "一部だけです。プロジェクトによると、スキャナーはコードを送りませんが、レビュアーは変更を、ログインしているモデルサービス（Claude CodeまたはCodex）か、ご自身で設定したプロバイダーのアドレスへ送ります。README によると、レビュアーが引用した行はスクリプトがコードと照合します。",
        "bullets": [
          "ライセンスはApache 2.0。接続したログインやキーの料金は提供元が請求します。",
          "macOS と Linux で動作。バージョン 0.32.0、プロジェクトは1.0前としています。",
          "開発元はQodexで、Qodoではありません。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenQodexの入手",
        "anchor": "get-it"
      },
      {
        "label": "OpenQodex の設定手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "レビュアーとモデル",
        "anchor": "reviewers"
      },
      {
        "label": "ローカル・任意のモデル",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "OpenQodexは、スキャナーと別のAIレビュアーでコードの変更を調べるオープンソースのツールです。"
          },
          {
            "type": "plain-terms",
            "text": "プッシュ前に、変更した行を通常のスキャナーで調べ、そのあと新しいClaude CodeまたはCodexのセッションが変更を読み、引用した行を根拠に問題を報告します。"
          }
        ],
        "items": [
          "`npx openqodex init`でリポジトリを設定します。`openqodex review`は未プッシュのコミットと未コミットの変更をまとめてレビューします。",
          "プッシュゲートは初期設定では警告だけです。プロジェクト設定に`review.block_on_severity`がある場合にのみ止めます。",
          "GitHub Action（`openqodex/openqodex@v0`）は、自社のワークフローでプルリクエストをレビューします。",
          "バージョン 0.32.0 は2026年12月28日に公開され、プロジェクトは 1.0 に向けた段階としています。",
          "レビューの質は自分の変更で確かめてください。ベンチマークの数値は開発元が公表したものです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum は OpenQodex を実機で試していません。本記事はリポジトリと文書に基づきます。ベンチマークの数値は開発元のものです。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenQodexの入手",
        "content": [
          "**リポジトリ内で`npx openqodex init`を実行します（Node 22以降とgitが必要）。** `init`はファイルを書き込む前に一度だけ確認し、そのあと最初のレビューを実行します。完全なレビューには、インストールしてログイン済みのClaude CodeまたはCodex、または自分のキーで使うモデルが必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[openqodex.com](https://openqodex.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[クイックスタート](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "項目": "GitHub Action",
            "リンク": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "項目": "npmパッケージ",
            "リンク": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHubリリース](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "開発者向けの導入方法です。デスクトップ用インストーラーはなく、リリースにファイルは添付されていません。macOSとLinuxで動作し、プロジェクトのテストは両方を対象にしていますが、Windowsで走るテストはありません。プロジェクトは[プライバシーのページ](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md)と[テレメトリのページ](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)を公開しています。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenQodex の設定手順",
        "numberedItems": [
          "Node 22 以上と git があることを確認します。",
          "Claude Code か Codex にログインするか、`~/.openqodex/config.yaml` にキー付きプロバイダーを設定します。",
          "リポジトリで `npx openqodex init` を実行し、ファイル書き込みを確認します。",
          "最初のレビューとレポートを読みます。",
          "次のプッシュ前に `~/.openqodex/bin/openqodex review` を実行します。",
          "Codex の場合は `/hooks` を実行し、OpenQodex のフックを信頼します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "**実行環境：** Node 22 以上と git。",
          "**OS：** macOS と Linux はテスト済み。README によると Windows と WSL ではテストしていません。",
          "**スキャナー：** brakeman と rubocop は Ruby、golangci-lint は Go、cargo-deny は Cargo が必要です。",
          "**ハードウェア：** RAM や GPU の最小値は示されていません。レビュー用モデルは選んだプロバイダー側で動きます。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "属性",
          "OpenQodex"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "OpenQodex": "0.32.0"
          },
          {
            "属性": "最終更新",
            "OpenQodex": "2026年12月31日"
          },
          {
            "属性": "ライセンス",
            "OpenQodex": "Apache 2.0"
          },
          {
            "属性": "実行形態",
            "OpenQodex": "CLI、プッシュゲート、GitHub Action、Nodeライブラリ"
          },
          {
            "属性": "レビュアー",
            "OpenQodex": "Claude CodeまたはCodexのログイン、または自分のAPIキー"
          },
          {
            "属性": "対応OS",
            "OpenQodex": "macOSとLinux（Node 22以降）"
          },
          {
            "属性": "料金",
            "OpenQodex": "無料。モデル利用料は提供元が請求"
          },
          {
            "属性": "開発元",
            "OpenQodex": "Qodex（米国）。ホスト型レビューも販売"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "OpenQodexでできること",
        "content": [
          "**変更を段階的にレビューします。まずスキャナー、次にAIレビュアー、最後にレビュアーの主張の検証です。** gitleaksやsemgrepなどのスキャナーが変更したファイルを調べ、結果は変更した行に絞られます。続いて別々のレビュアーセッションが、引用した行を根拠として問題を提案します。スクリプトがすべての引用をコードと照合し、検証セッションが各候補を確認または否定します。最後に判定とレポートファイル（`report.md`、`report.json`、`report.sarif`、`report.html`）が出力されます。",
          "モデルを使わずにマシン上で作るコードグラフが、変更が及ぶ呼び出し元と呼び出し先をレビュアーに伝えます。TypeScript、TSX、JavaScript、Python、Go、Ruby、Javaに対応し、エージェントはローカルのMCPサーバー経由で問い合わせられます。READMEによると、回答が不完全な場合があり、呼び出し元がゼロでも未使用とは限りません。",
          "**OpenQodexはQodoではありません。** READMEは開発元としてQodexを挙げています。当サイトの[AIコードレビューガイド](/ja/prompt-engineering/ai-code-review)で扱うQodoは、名前の似た別の会社です。検索やインストールの前にスペルを確認してください。"
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "レビュアーとモデル",
        "content": [
          "**初期設定のレビュアーは、ご自身のログインで動く新しいClaude CodeまたはCodexのプロセスです。キー付きのプロバイダーも一覧に加えられます。** プロジェクトは`.openqodex/config.yaml`に順序付きのレビュアー一覧を置き、あるエントリが利用上限に達すると、次のエントリでレビューをやり直します。Cursor、Cline、Gooseはレビューを開始できますが、レビュアーにはなれません。",
          "キー付きプロバイダーは`~/.openqodex/config.yaml`で設定し、プロジェクトのファイルには書きません。OpenRouter、DeepSeek、LiteLLMプロキシ、またはOpenAIのチャット形式に対応する別のアドレスを指定できます。アドレスはlocalhostを除きhttpsが必要です。"
        ],
        "columns": [
          "構成",
          "マシンの外に出るもの"
        ],
        "rows": [
          {
            "構成": "Claude CodeまたはCodexのログイン（初期設定）",
            "マシンの外に出るもの": "変更と読んだファイルがそのモデルサービスへ"
          },
          {
            "構成": "キー付きプロバイダー",
            "マシンの外に出るもの": "変更は設定したアドレスへ"
          },
          {
            "構成": "複数のレビュアーを一覧に指定",
            "マシンの外に出るもの": "一覧のすべてのサービスにコードが届きうる"
          },
          {
            "構成": "内蔵スキャナー",
            "マシンの外に出るもの": "プロジェクトによるとコードなし。名前はosv.devへ"
          },
          {
            "構成": "利用状況テレメトリ（初期設定でオン）",
            "マシンの外に出るもの": "匿名イベント。プロジェクトによればコードなし"
          },
          {
            "構成": "`--offline`オプション",
            "マシンの外に出るもの": "ネットワーク型スキャナーを省略。変更はレビュアーへ"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカル・任意のモデル",
        "columns": [
          "レビュアー",
          "設定方法",
          "変更の送り先"
        ],
        "rows": [
          {
            "レビュアー": "Claude Code または Codex",
            "設定方法": "自分のログイン",
            "変更の送り先": "そのログインの提供元"
          },
          {
            "レビュアー": "LiteLLM プロキシ",
            "設定方法": "内蔵プロバイダー `http://localhost:4000`",
            "変更の送り先": "プロキシの転送先"
          },
          {
            "レビュアー": "その他の OpenAI 互換アドレス",
            "設定方法": "マシン設定の `base_url`。localhost 以外は https",
            "変更の送り先": "そのアドレス"
          }
        ],
        "note": "ローカルモデルはこうしたアドレス経由でのみレビューできます。出典：設定ガイド。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**プッシュ前の確認。** 未プッシュのコミットと未コミットの変更に `openqodex review` を実行します。",
          "**プルリクエストの確認。** `openqodex review '#42'` で手元からレビューします。",
          "**以前からの不具合。** 0.32.0 以降、元からあった欠陥はプッシュを止めず、`report.json` の `pre_existing` に載ります。",
          "**コードグラフに質問。** `npx openqodex graph callers <name>` で呼び出し元を確認します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**レビュアーなしで実行。** 「Full review unavailable」と表示して終了コード2となり、未確認の指摘を保存します。",
          "**Codex サンドボックス内で Codex をレビュアーにする。** 2つ目のプロセスは起動しません。",
          "**プッシュ停止を期待する。** `review.block_on_severity` がなければ警告のみです。",
          "**Homebrew や Docker で導入する。** 配布はなく npm で導入します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**マシンの外に出るものは、選んだレビュアーで決まります。**"
        ],
        "items": [
          "プロジェクトによると、OpenQodexと内蔵スキャナーはコードをどこにも送りません。レビュアーは変更を自らのモデルサービスへ送ります。",
          "匿名の利用データは初期設定でオンで、EUのPostHogに送られます。コード、パス、リポジトリ名は含まれません。`openqodex_telemetry: 0`、`OPENQODEX_TELEMETRY=0`、`DO_NOT_TRACK=1`のいずれかで止められます。",
          "プッシュ後、`openqodex comment`はあなたのアカウントで、GitHubのプルリクエストに公開のチェックコメントを投稿することがあります。`review.pr_comment: off`で止められます。",
          "起動できるレビュアーがない場合、`review`は「Full review unavailable」と表示し、未検証のスキャナー結果だけを保存します。",
          "プロジェクトによると、コマンド、フラグ、設定ファイルはマイナーリリースの間で変わることがあります。",
          "開発元のページにあるベンチマークの数値は開発元が公表したものです。",
          "レビューコメントはモデルの出力です。欠陥を見逃したり、存在しない問題を報告したりすることがあるため、人間のレビュアーも残してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodexと代替候補",
        "content": [
          "当ディレクトリで最も近いのはPR-Agentです。ほかのツールはコードをレビューするのではなく編集するもので、ホスト型のレビューツールはガイドで比べています。"
        ],
        "columns": [
          "ツール",
          "向いている場面"
        ],
        "rows": [
          {
            "ツール": "OpenQodex",
            "向いている場面": "プッシュのたびにスキャナーと別のレビュアーを使いたい"
          },
          {
            "ツール": "[PR-Agent](/ja/power-local-llm/pr-agent-review)",
            "向いている場面": "自分のモデルでプルリクエストにコメントさせたい"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "向いている場面": "ターミナルからGitリポジトリを編集したい"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "向いている場面": "VS Code内でエージェントを使いたい"
          },
          {
            "ツール": "[AIコードレビューガイド](/ja/prompt-engineering/ai-code-review)",
            "向いている場面": "CodeRabbitなどホスト型ツールを比べたい"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenQodexは無料ですか。",
            "a": "コードはApache 2.0で、無料で実行できます。Claude CodeやCodexのログイン、またはモデルのAPIキーの料金は、それぞれの提供元が請求します。Qodexは別にホスト型レビューも販売していますが、このレビューが扱うのはオープンソースのツールだけです。"
          },
          {
            "q": "Qodoと同じものですか。",
            "a": "いいえ。OpenQodexを作っているのはQodexで、Qodoは名前の似た別の会社です。"
          },
          {
            "q": "Claude CodeやCodexのログインなしで動きますか。",
            "a": "スキャナーは動きます。完全なレビューには、Claude CodeまたはCodex、macOSのAntigravity、または自分のキーを使うプロバイダーが必要です。GitHub Actionは`ANTHROPIC_API_KEY`でも動かせます。"
          },
          {
            "q": "プッシュを止めますか。",
            "a": "初期設定では止めません。プッシュゲートは警告し、`review.block_on_severity`が設定されている場合にのみ止めます。`.openqodex/config.yaml`で有効にしたリポジトリでだけ動きます。"
          },
          {
            "q": "どのコーディングエージェントで使えますか。",
            "a": "Claude Code、Codex、Cursor、Cline、Gooseからレビューを開始できます。このうちレビュアーにもなれるのはClaude CodeとCodexだけで（macOSのAntigravityやキー付きプロバイダーも選べます）、プッシュゲートがあるのもClaude CodeとCodexです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "すでにClaude CodeやCodexを使っていて、プルリクエストの前に、変更のたびにスキャナーと独立したレビュアーを通したい開発者に向いています。同じレビューを自社CIでも動かせます。",
          "留意点は次のとおりです。変更は依然としてモデルサービスへ送られ、テレメトリは初期設定でオン、リポジトリは2026年10月作成の1.0前です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/openqodex/openqodex) — 概要、導入、レビュアー、スキャナー、制限。",
          "[プライバシーのページ](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — ネットワークの利用先と、変更を見る相手。",
          "[テレメトリのページ](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — 送信項目と停止方法。",
          "[設定](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — レビュアー一覧とキー付きプロバイダー。",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — CIでのプルリクエストレビュー。",
          "[リリース 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — 版と日付、2026年12月28日。",
          "[ライセンスファイル](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0。",
          "[Qodexのプライバシーポリシー](https://qodex.ai/privacy) — 開発元と会社の所在地。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[CI/CDでローカルLLMを使う](/ja/power-local-llm/local-llm-code-review-ci-cd) — クラウドなしの自動コードレビュー",
          "[AIコードレビューガイド](/ja/prompt-engineering/ai-code-review) — ホスト型とセルフホスト型の比較",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-zh.webp",
    "title": "OpenQodex 评测：推送前的开源 AI 代码评审",
    "seoTitle": "OpenQodex 评测：开源 AI 代码评审工具",
    "intro": "OpenQodex 是采用 Apache 2.0 许可证的命令行工具：先用扫描器检查代码改动，再由独立的 Claude Code 或 Codex 进程评审。它自身没有服务器或账号，也能在 GitHub Actions 中运行。本文介绍安装方法、哪些内容会离开你的机器、项目自己说明的限制，以及它与 Qodo 的区别。",
    "metaDescription": "OpenQodex 在推送前运行扫描器和独立的 Claude Code 或 Codex 评审者。Apache 2.0，安装、数据流向、限制及与 Qodo 的区别。",
    "twitterDescription": "OpenQodex 评测：推送前或在自有 CI 中运行的开源 AI 代码评审。",
    "audience": "已在使用 Claude Code 或 Codex、希望每次改动都经过扫描器和独立 AI 评审者（在笔记本或自有 CI 中）的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "openqodex 评测",
      "开源 ai 代码评审",
      "推送前 ai 代码评审",
      "claude code 代码评审",
      "codex 代码评审"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex 是一款开源 AI 代码评审工具：先对改动运行扫描器，再由独立的 Claude Code 或 Codex 进程评审，可在推送前或在你自己的 CI 中使用。** 它自身没有服务器或账号，但评审者仍会把你的改动发送到其模型服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenQodex 会把代码留在我的机器上吗？",
        "answer": "只是一部分。据项目称，扫描器不发送代码，但评审者会把你的改动发送到其登录所用的模型服务（Claude Code 或 Codex），或发送到你自己配置的提供商地址。据 README，脚本会把评审者引用的每一行与你的代码核对。",
        "bullets": [
          "采用 Apache 2.0 许可证；所连接的登录或密钥由其提供商计费。",
          "支持 macOS 和 Linux；版本 0.32.0，项目自称 1.0 之前。",
          "开发方是 Qodex，不是 Qodo。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 OpenQodex",
        "anchor": "get-it"
      },
      {
        "label": "OpenQodex 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "评审者与模型",
        "anchor": "reviewers"
      },
      {
        "label": "本地或自选模型",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "OpenQodex 是一款开源工具，用扫描器和独立的 AI 评审者检查代码改动。"
          },
          {
            "type": "plain-terms",
            "text": "推送前，它先用常规扫描器检查你改动的行，再启动一个全新的 Claude Code 或 Codex 会话来阅读改动，并以引用的代码行为证据报告问题。"
          }
        ],
        "items": [
          "`npx openqodex init` 用于设置仓库；`openqodex review` 评审尚未推送的提交以及所有未提交的改动。",
          "推送关卡默认只发出警告；只有在项目配置中设置了 `review.block_on_severity` 才会拦截。",
          "GitHub Action（`openqodex/openqodex@v0`）在你自己的工作流中评审拉取请求。",
          "0.32.0 版于 2026 年 12 月 28 日发布，项目称正朝 1.0 迈进。",
          "请在自己的改动上检验评审质量：基准数据由开发者公布。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实际上手测试 OpenQodex。本文依据代码仓库和文档撰写；基准数据来自开发者。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OpenQodex",
        "content": [
          "**在仓库中运行 `npx openqodex init`（需要 Node 22 或更高版本和 git）。** `init` 在写入文件前只询问一次，然后运行首次评审。完整评审需要已安装并登录的 Claude Code 或 Codex，或使用你自己密钥访问的模型。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[openqodex.com](https://openqodex.com)"
          },
          {
            "项目": "源代码",
            "链接": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "项目": "快速入门",
            "链接": "[快速入门](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "项目": "GitHub Action",
            "链接": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "项目": "npm 包",
            "链接": "[npm：openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "项目": "发布版本",
            "链接": "[GitHub 发布页](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "这是面向开发者的安装方式：没有桌面安装程序，发布版本也不附带文件。它支持 macOS 和 Linux；项目的测试覆盖这两者，没有在 Windows 上运行的测试。项目公布了[隐私页面](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md)和[遥测页面](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenQodex 设置步骤",
        "numberedItems": [
          "确认已安装 Node 22 或更高版本和 git。",
          "登录 Claude Code 或 Codex，或在 `~/.openqodex/config.yaml` 配置带密钥的服务商。",
          "在仓库中运行 `npx openqodex init` 并确认写入文件。",
          "阅读首次评审和报告文件。",
          "下次推送前运行 `~/.openqodex/bin/openqodex review`。",
          "Codex 用户：在 Codex 中运行 `/hooks` 并信任 OpenQodex 钩子。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "系统要求",
        "items": [
          "**运行环境：** Node 22 或更高版本和 git。",
          "**系统：** macOS 和 Linux 经过测试；README 称未在 Windows 或 WSL 上测试。",
          "**扫描器：** brakeman 和 rubocop 需要 Ruby，golangci-lint 需要 Go，cargo-deny 需要 Cargo。",
          "**硬件：** 项目未给出内存或 GPU 下限；评审模型在所选服务商处运行。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "OpenQodex"
        ],
        "rows": [
          {
            "属性": "版本",
            "OpenQodex": "0.32.0"
          },
          {
            "属性": "最近更新",
            "OpenQodex": "2026 年 12 月 31 日"
          },
          {
            "属性": "许可证",
            "OpenQodex": "Apache 2.0"
          },
          {
            "属性": "运行方式",
            "OpenQodex": "CLI、推送关卡、GitHub Action、Node 库"
          },
          {
            "属性": "评审者",
            "OpenQodex": "Claude Code 或 Codex 登录；或自备 API 密钥"
          },
          {
            "属性": "平台",
            "OpenQodex": "macOS 和 Linux（Node 22 或更高）"
          },
          {
            "属性": "价格",
            "OpenQodex": "免费；模型提供商向你收费"
          },
          {
            "属性": "开发方",
            "OpenQodex": "Qodex（美国）；另售托管评审"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "OpenQodex 的功能",
        "content": [
          "**OpenQodex 分阶段评审改动：先扫描器，再 AI 评审者，最后核对评审者的说法。** gitleaks、semgrep 等扫描器检查你改动的文件，结果只保留在改动的行上。随后，独立的评审会话提出问题，每个问题都附一行引用的代码作为证据。脚本会把每条引用与代码核对，验证会话再逐一确认或否定候选问题。最后输出结论和报告文件（`report.md`、`report.json`、`report.sarif`、`report.html`）。",
          "代码图在你的机器上构建，不使用模型，它告诉评审者你的改动涉及哪些调用方和被调用方。它覆盖 TypeScript、TSX、JavaScript、Python、Go、Ruby 和 Java，你的代理可以通过本地 MCP 服务器查询。README 说明，答案可能不完整，调用方为零也不能证明代码未被使用。",
          "**OpenQodex 不是 Qodo。** README 写明开发方是 Qodex。我们的 [AI 代码评审指南](/zh/prompt-engineering/ai-code-review)介绍的 Qodo 是另一家名字相近的公司，搜索或安装前请核对拼写。"
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "评审者与模型",
        "content": [
          "**默认的评审者是使用你自己登录的全新 Claude Code 或 Codex 进程；你也可以在列表中加入带密钥的提供商。** 项目在 `.openqodex/config.yaml` 中设置有序的评审者列表，某一项达到用量上限时，评审会改用下一项重新开始。Cursor、Cline 和 Goose 可以发起评审，但不能充当评审者。",
          "带密钥的提供商在 `~/.openqodex/config.yaml` 中设置，绝不写在项目文件里。它可以是 OpenRouter、DeepSeek、LiteLLM 代理，或其他支持 OpenAI 聊天格式的地址；除 localhost 外，地址必须使用 https。"
        ],
        "columns": [
          "配置",
          "离开你机器的内容"
        ],
        "rows": [
          {
            "配置": "Claude Code 或 Codex 登录（默认）",
            "离开你机器的内容": "改动和读取的文件发往其模型服务"
          },
          {
            "配置": "带密钥的提供商",
            "离开你机器的内容": "改动发往你配置的地址"
          },
          {
            "配置": "列表中有多个评审者",
            "离开你机器的内容": "代码可能到达列表中的每个服务"
          },
          {
            "配置": "内置扫描器",
            "离开你机器的内容": "据项目称不发代码；依赖名称发往 osv.dev"
          },
          {
            "配置": "使用遥测（默认开启）",
            "离开你机器的内容": "匿名事件；据项目称不含代码"
          },
          {
            "配置": "`--offline` 选项",
            "离开你机器的内容": "跳过联网扫描器；评审者仍收到改动"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地或自选模型",
        "columns": [
          "评审者",
          "配置方式",
          "改动发往"
        ],
        "rows": [
          {
            "评审者": "Claude Code 或 Codex",
            "配置方式": "你自己的登录",
            "改动发往": "该账户的服务商"
          },
          {
            "评审者": "LiteLLM 代理",
            "配置方式": "内置服务商 `http://localhost:4000`",
            "改动发往": "由代理决定"
          },
          {
            "评审者": "其他 OpenAI 兼容地址",
            "配置方式": "本机配置中的 `base_url`；除 localhost 外须用 https",
            "改动发往": "该地址"
          }
        ],
        "note": "本地模型只能通过这类地址评审。来源：配置指南。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**推送前检查。** 对未推送的提交和未提交的改动运行 `openqodex review`。",
          "**评审拉取请求。** `openqodex review '#42'` 在本机评审。",
          "**旧有缺陷。** 自 0.32.0 起，旧代码已有的缺陷不会阻止推送，`report.json` 在 `pre_existing` 中列出。",
          "**查询代码图。** `npx openqodex graph callers <name>` 查看谁调用了函数。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**没有评审者就运行。** `review` 显示 “Full review unavailable”，退出码 2，仅保存未核实的扫描结果。",
          "**在 Codex 沙箱里让 Codex 当评审者。** 第二个 Codex 进程无法启动。",
          "**以为推送会被拦下。** 未设置 `review.block_on_severity` 时只警告。",
          "**想用 Homebrew 或 Docker 安装。** 没有公式和镜像，请用 npm。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**哪些内容会离开你的机器，取决于你选择的评审者。**"
        ],
        "items": [
          "项目称 OpenQodex 及其内置扫描器不会向任何地方发送代码；评审者会把你的改动发送到其模型服务。",
          "匿名使用数据默认开启，发送到欧盟的 PostHog，不含代码、路径或仓库名。可用 `openqodex_telemetry: 0`、`OPENQODEX_TELEMETRY=0` 或 `DO_NOT_TRACK=1` 关闭。",
          "推送后，`openqodex comment` 可能以你的账号在 GitHub 拉取请求上发布一条公开的检查评论；`review.pr_comment: off` 可关闭。",
          "没有可启动的评审者时，`review` 会输出“Full review unavailable”，只保存未经核对的扫描器结果。",
          "项目称命令、参数和配置文件在次要版本之间可能变化。",
          "开发方页面上的基准数字由开发方自行公布。",
          "评审评论是模型输出：可能漏掉缺陷，也可能报告并不存在的问题，所以请保留人工评审。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex 与替代方案",
        "content": [
          "本目录中最接近的是 PR-Agent。其他工具是编辑代码而不是评审代码，托管型评审工具请见指南中的对比。"
        ],
        "columns": [
          "工具",
          "适合场景"
        ],
        "rows": [
          {
            "工具": "OpenQodex",
            "适合场景": "每次推送前想用扫描器加独立评审者"
          },
          {
            "工具": "[PR-Agent](/zh/power-local-llm/pr-agent-review)",
            "适合场景": "想用自己的模型给拉取请求加评论"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "适合场景": "想在终端里编辑 Git 仓库"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "适合场景": "想在 VS Code 里用代理"
          },
          {
            "工具": "[AI 代码评审指南](/zh/prompt-engineering/ai-code-review)",
            "适合场景": "想对比 CodeRabbit 等托管工具"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenQodex 免费吗？",
            "a": "代码采用 Apache 2.0，可免费运行。Claude Code 或 Codex 的登录以及模型 API 密钥由各自的提供商计费。Qodex 另售托管评审；本文只介绍开源工具。"
          },
          {
            "q": "它和 Qodo 是一回事吗？",
            "a": "不是。OpenQodex 由 Qodex 开发；Qodo 是另一家名字相近的公司。"
          },
          {
            "q": "没有 Claude Code 或 Codex 登录能用吗？",
            "a": "扫描器可以。完整评审需要 Claude Code 或 Codex、macOS 上的 Antigravity，或使用自己密钥的提供商。GitHub Action 也可以使用 `ANTHROPIC_API_KEY`。"
          },
          {
            "q": "它会拦截我的推送吗？",
            "a": "默认不会。推送关卡只发出警告，只有设置了 `review.block_on_severity` 才会拦截。它只在用 `.openqodex/config.yaml` 启用的仓库中运行。"
          },
          {
            "q": "它支持哪些编码代理？",
            "a": "Claude Code、Codex、Cursor、Cline 和 Goose 都可以发起评审。其中只有 Claude Code 和 Codex 也能充当评审者（macOS 上的 Antigravity 和带密钥的提供商是其他选择），推送关卡则只有 Claude Code 和 Codex 提供。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenQodex 适合已在使用 Claude Code 或 Codex、希望每次改动在进入拉取请求之前都经过扫描器和独立评审者的开发者，同样的评审也可以放进自己的 CI。",
          "保留意见：你的改动仍会发送给模型服务，遥测默认开启，仓库创建于 2026 年 10 月且尚未到 1.0。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/openqodex/openqodex) — 概览、安装、评审者、扫描器和限制。",
          "[隐私页面](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — 每一处网络使用，以及谁能看到改动。",
          "[遥测页面](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — 发送的字段与关闭方法。",
          "[配置](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — 评审者列表和带密钥的提供商。",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — CI 中的拉取请求评审。",
          "[0.32.0 版本](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0)——版本与日期，2026 年 12 月 28 日。",
          "[许可证文件](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0。",
          "[Qodex 隐私政策](https://qodex.ai/privacy) — 开发方与公司地址。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[CI/CD 中的本地 LLM](/zh/power-local-llm/local-llm-code-review-ci-cd) — 无需云端的自动代码评审",
          "[AI 代码评审指南](/zh/prompt-engineering/ai-code-review) — 托管与自托管工具对比",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-pt.webp",
    "title": "Análise do OpenQodex: revisão de código com IA antes do push",
    "seoTitle": "OpenQodex: revisão de código com IA de código aberto",
    "intro": "O OpenQodex é uma ferramenta de linha de comando sob licença Apache 2.0 que verifica uma alteração de código com scanners e depois deixa um processo separado do Claude Code ou do Codex revisá-la. Ele não tem servidor nem conta próprios e também roda no GitHub Actions. Esta análise cobre a instalação, o que sai da sua máquina, os limites que o projeto informa e a diferença em relação à Qodo.",
    "metaDescription": "O OpenQodex roda scanners e um revisor separado do Claude Code ou do Codex antes do push. Apache 2.0, instalação, dados, limites e diferença da Qodo.",
    "twitterDescription": "Análise do OpenQodex: revisão de código com IA de código aberto antes do push ou na sua própria CI.",
    "audience": "Desenvolvedores que já usam Claude Code ou Codex e querem scanners e um revisor de IA separado em cada alteração, no notebook ou na própria CI.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "análise openqodex",
      "revisão de código com ia open source",
      "revisão de código ia antes do push",
      "claude code revisão de código",
      "codex revisão de código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenQodex é uma ferramenta de código aberto para revisão de código com IA: roda scanners na sua alteração e deixa um processo separado do Claude Code ou do Codex revisá-la, antes do push ou na sua própria CI.** Ele não tem servidor nem conta próprios, mas o revisor ainda envia a sua alteração ao serviço de modelos dele.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenQodex mantém meu código na minha máquina?",
        "answer": "Só em parte. Segundo o projeto, os scanners não enviam código, mas o revisor manda a sua alteração ao serviço de modelos do login dele (Claude Code ou Codex) ou a um endereço de provedor que você mesmo configura. Segundo o README, um script confere no seu código cada linha citada pelo revisor.",
        "bullets": [
          "Licença Apache 2.0; o login ou a chave que você conecta é cobrado pelo provedor.",
          "Roda em macOS e Linux; versão 0.32.0, o projeto se diz pré-1.0.",
          "Quem faz é a Qodex, não a Qodo."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o OpenQodex",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o OpenQodex",
        "anchor": "setup"
      },
      {
        "label": "Requisitos do sistema",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "Revisores e modelos",
        "anchor": "reviewers"
      },
      {
        "label": "Modelos locais ou escolhidos",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O OpenQodex é uma ferramenta de código aberto que revisa uma alteração de código com scanners e um revisor de IA separado."
          },
          {
            "type": "plain-terms",
            "text": "Antes do push, ele verifica as linhas alteradas com scanners comuns e então inicia uma sessão nova do Claude Code ou do Codex, que lê a alteração e relata problemas com uma linha citada como evidência."
          }
        ],
        "items": [
          "`npx openqodex init` configura um repositório; `openqodex review` revisa os commits ainda não enviados e tudo que não foi commitado.",
          "O portão do push só avisa por padrão; ele bloqueia apenas quando `review.block_on_severity` está definido na configuração do projeto.",
          "A GitHub Action (`openqodex/openqodex@v0`) revisa pull requests no seu próprio workflow.",
          "A versão 0.32.0 saiu em 28 de dezembro de 2026 e o projeto diz caminhar para a 1.0.",
          "Confira a qualidade da revisão nas suas próprias mudanças: os números de benchmark vêm do fabricante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não fez testes práticos do OpenQodex. Esta análise se baseia no repositório e na documentação; os números de benchmark são do fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o OpenQodex",
        "content": [
          "**Rode `npx openqodex init` dentro de um repositório (Node 22 ou mais recente e git).** O `init` pergunta uma vez antes de gravar arquivos e depois executa uma primeira revisão. Uma revisão completa exige Claude Code ou Codex instalado e com login feito, ou um modelo acessado com a sua própria chave."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[openqodex.com](https://openqodex.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Início rápido](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "Item": "GitHub Action",
            "Link": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "Item": "Pacote npm",
            "Link": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões no GitHub](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "É uma instalação para desenvolvedores: não há instalador de desktop e as versões não anexam arquivos. Roda em macOS e Linux; os testes do projeto cobrem os dois e nenhum roda no Windows. O projeto publica uma [página de privacidade](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) e uma [página de telemetria](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o OpenQodex",
        "numberedItems": [
          "Confira se Node 22 ou mais recente e git estão instalados.",
          "Entre no Claude Code ou Codex, ou configure um provedor com chave em `~/.openqodex/config.yaml`.",
          "No repositório, execute `npx openqodex init` e confirme a gravação dos arquivos.",
          "Leia a primeira revisão e os relatórios.",
          "Antes do próximo push, execute `~/.openqodex/bin/openqodex review`.",
          "No Codex: execute `/hooks` e confie no hook do OpenQodex."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos do sistema",
        "items": [
          "**Ambiente:** Node 22 ou mais recente e git.",
          "**Sistemas:** macOS e Linux são testados; segundo o README não há testes em Windows nem WSL.",
          "**Scanners:** brakeman e rubocop exigem Ruby, golangci-lint Go, cargo-deny Cargo.",
          "**Hardware:** o projeto não informa mínimo de RAM ou GPU; o modelo roda no provedor escolhido."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "OpenQodex"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "OpenQodex": "0.32.0"
          },
          {
            "Atributo": "Última atualização",
            "OpenQodex": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "OpenQodex": "Apache 2.0"
          },
          {
            "Atributo": "Executa como",
            "OpenQodex": "CLI, portão de push, GitHub Action, biblioteca Node"
          },
          {
            "Atributo": "Revisor",
            "OpenQodex": "Login do Claude Code ou Codex; ou sua chave de API"
          },
          {
            "Atributo": "Plataformas",
            "OpenQodex": "macOS e Linux (Node 22 ou mais recente)"
          },
          {
            "Atributo": "Preço",
            "OpenQodex": "Grátis; seu provedor de modelo cobra"
          },
          {
            "Atributo": "Fabricante",
            "OpenQodex": "Qodex (EUA); vende também revisão hospedada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "O que o OpenQodex faz",
        "content": [
          "**O OpenQodex revisa uma alteração em etapas: primeiro scanners, depois revisores de IA e, por fim, verificações do que os revisores afirmam.** Scanners como gitleaks e semgrep analisam os arquivos alterados, e os achados ficam restritos às linhas alteradas. Sessões de revisão separadas propõem então problemas, cada um com uma linha citada como evidência. Um script confere cada citação com o código, e sessões verificadoras confirmam ou refutam cada candidato. A execução termina com um veredito e arquivos de relatório (`report.md`, `report.json`, `report.sarif`, `report.html`).",
          "Um grafo de código construído na sua máquina, sem modelo, diz ao revisor quais chamadores e chamados a sua alteração alcança. Ele cobre TypeScript, TSX, JavaScript, Python, Go, Ruby e Java, e o seu agente pode consultá-lo por um servidor MCP local. O README avisa que uma resposta pode estar incompleta e que zero chamadores nunca prova que o código não é usado.",
          "**O OpenQodex não é a Qodo.** O README cita a Qodex como fabricante. A Qodo, de que trata o nosso [guia de revisão de código com IA](/pt/prompt-engineering/ai-code-review), é outra empresa com nome parecido; confira a grafia antes de pesquisar ou instalar."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "Revisores e modelos",
        "content": [
          "**Por padrão, o revisor é um processo novo do Claude Code ou do Codex com o seu próprio login; você também pode listar um provedor com chave.** Cada projeto define em `.openqodex/config.yaml` uma lista ordenada de revisores e, quando uma entrada atinge o limite de uso, a revisão recomeça com a próxima. Cursor, Cline e Goose podem iniciar uma revisão, mas não podem ser o revisor.",
          "Um provedor com chave é configurado em `~/.openqodex/config.yaml`, nunca no arquivo do projeto. Pode ser OpenRouter, DeepSeek, um proxy LiteLLM ou outro endereço que fale o formato de chat da OpenAI; o endereço deve usar https, exceto localhost."
        ],
        "columns": [
          "Configuração",
          "O que sai da sua máquina"
        ],
        "rows": [
          {
            "Configuração": "Login do Claude Code ou Codex (padrão)",
            "O que sai da sua máquina": "Alteração e arquivos lidos vão ao serviço desse login"
          },
          {
            "Configuração": "Provedor com chave",
            "O que sai da sua máquina": "A alteração vai ao endereço que você configura"
          },
          {
            "Configuração": "Vários revisores na lista",
            "O que sai da sua máquina": "O código pode chegar a cada serviço da lista"
          },
          {
            "Configuração": "Scanners embutidos",
            "O que sai da sua máquina": "Segundo o projeto, sem código; nomes ao osv.dev"
          },
          {
            "Configuração": "Telemetria de uso (ativa por padrão)",
            "O que sai da sua máquina": "Eventos anônimos; sem código, segundo o projeto"
          },
          {
            "Configuração": "Opção `--offline`",
            "O que sai da sua máquina": "Pula scanners de rede; o revisor recebe a alteração"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais ou escolhidos",
        "columns": [
          "Revisor",
          "Como configurar",
          "Para onde vai a mudança"
        ],
        "rows": [
          {
            "Revisor": "Claude Code ou Codex",
            "Como configurar": "Seu login",
            "Para onde vai a mudança": "O provedor desse login"
          },
          {
            "Revisor": "Proxy LiteLLM",
            "Como configurar": "Provedor embutido em `http://localhost:4000`",
            "Para onde vai a mudança": "Para onde o proxy enviar"
          },
          {
            "Revisor": "Outro endereço compatível com OpenAI",
            "Como configurar": "`base_url` na configuração da máquina; https, exceto localhost",
            "Para onde vai a mudança": "Esse endereço"
          }
        ],
        "note": "Um modelo local só revisa por um endereço assim. Fonte: guia de configuração."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Antes do push.** Execute `openqodex review` nos commits não enviados e alterações pendentes.",
          "**Revisar um pull request.** `openqodex review '#42'` revisa do seu notebook.",
          "**Defeitos antigos.** Desde a 0.32.0, um defeito que já existia nunca bloqueia o push; `report.json` o lista em `pre_existing`.",
          "**Consultar o grafo.** `npx openqodex graph callers <name>` mostra quem chama uma função."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Rodar sem revisor.** `review` exibe “Full review unavailable”, sai com código 2 e salva achados não verificados.",
          "**Codex como revisor no sandbox do Codex.** Um segundo processo não inicia ali.",
          "**Esperar que o push seja bloqueado.** Só avisa, a não ser que `review.block_on_severity` esteja definido.",
          "**Instalar por Homebrew ou Docker.** Não há fórmula nem imagem; use o npm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O que sai da sua máquina depende do revisor que você escolher.**"
        ],
        "items": [
          "Segundo o projeto, o OpenQodex e seus scanners embutidos não enviam código a lugar nenhum; o revisor manda a sua alteração ao serviço de modelos dele.",
          "Os dados de uso anônimos vêm ativados e vão para o PostHog, na UE. Não contêm código, caminhos nem nomes de repositório. Desative com `openqodex_telemetry: 0`, `OPENQODEX_TELEMETRY=0` ou `DO_NOT_TRACK=1`.",
          "Depois de um push, `openqodex comment` pode publicar um comentário de verificação público no seu pull request do GitHub, com a sua conta; `review.pr_comment: off` impede isso.",
          "Sem um revisor que consiga iniciar, `review` exibe \"Full review unavailable\" e salva apenas os achados dos scanners sem verificação.",
          "O projeto informa que comandos, opções e o arquivo de configuração podem mudar entre versões menores.",
          "Os números de benchmark nas páginas do fabricante são divulgados pelo próprio fabricante.",
          "Os comentários de revisão são saída de modelo: podem deixar passar defeitos ou apontar problemas que não existem, então mantenha um revisor humano."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex e alternativas",
        "content": [
          "O PR-Agent é a entrada mais próxima do nosso diretório. As demais ferramentas editam código em vez de revisá-lo, e o guia compara os revisores hospedados."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando"
        ],
        "rows": [
          {
            "Ferramenta": "OpenQodex",
            "Escolha quando": "Você quer scanners e um revisor separado antes de cada push"
          },
          {
            "Ferramenta": "[PR-Agent](/pt/power-local-llm/pr-agent-review)",
            "Escolha quando": "Você quer comentários em pull requests com um modelo seu"
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Escolha quando": "Você quer editar um repositório Git pelo terminal"
          },
          {
            "Ferramenta": "[Cline](/pt/power-local-llm/cline-review)",
            "Escolha quando": "Você quer um agente dentro do VS Code"
          },
          {
            "Ferramenta": "[Guia de revisão de código com IA](/pt/prompt-engineering/ai-code-review)",
            "Escolha quando": "Você quer comparar ferramentas hospedadas como o CodeRabbit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenQodex é grátis?",
            "a": "O código é Apache 2.0 e pode ser executado de graça. Um login do Claude Code ou do Codex ou uma chave de API de modelo é cobrado pelo respectivo provedor. A Qodex também vende uma revisão hospedada à parte; esta análise trata só da ferramenta de código aberto."
          },
          {
            "q": "É a mesma coisa que a Qodo?",
            "a": "Não. A Qodex faz o OpenQodex; a Qodo é outra empresa com nome parecido."
          },
          {
            "q": "Funciona sem login do Claude Code ou do Codex?",
            "a": "Os scanners funcionam. Uma revisão completa exige Claude Code ou Codex, Antigravity no macOS ou um provedor com a sua própria chave. A GitHub Action também pode usar uma `ANTHROPIC_API_KEY`."
          },
          {
            "q": "Ele bloqueia o meu push?",
            "a": "Não por padrão. O portão do push avisa e só bloqueia se `review.block_on_severity` estiver definido. Ele roda apenas em repositórios que aderiram com `.openqodex/config.yaml`."
          },
          {
            "q": "Com quais agentes de programação funciona?",
            "a": "Claude Code, Codex, Cursor, Cline e Goose podem iniciar uma revisão. Desses, só Claude Code e Codex também podem ser o revisor (Antigravity no macOS e um provedor com chave são outras opções), e o portão do push existe para Claude Code e Codex."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OpenQodex serve a desenvolvedores que já usam Claude Code ou Codex e querem scanners e um revisor independente em cada alteração antes que ela chegue a um pull request, com a mesma revisão disponível na própria CI.",
          "As ressalvas: sua mudança ainda vai para um serviço de modelos, a telemetria vem ativada e o repositório é de outubro de 2026 e pré-1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/openqodex/openqodex) — visão geral, instalação, revisores, scanners e limites.",
          "[Página de privacidade](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — cada uso de rede e quem vê a alteração.",
          "[Página de telemetria](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — campos enviados e como desativar.",
          "[Configuração](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — lista de revisores e provedores com chave.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — revisão de pull requests na CI.",
          "[Versão 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — versão e data, 28 de dezembro de 2026.",
          "[Arquivo de licença](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[Política de privacidade da Qodex](https://qodex.ai/privacy) — fabricante e endereço da empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[LLM local na sua CI/CD](/pt/power-local-llm/local-llm-code-review-ci-cd) — revisão de código automática sem nuvem",
          "[Guia de revisão de código com IA](/pt/prompt-engineering/ai-code-review) — ferramentas hospedadas e auto-hospedadas comparadas",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-ar.webp",
    "title": "مراجعة OpenQodex: مراجعة كود مفتوحة المصدر بالذكاء الاصطناعي قبل الدفع",
    "seoTitle": "مراجعة OpenQodex: أداة مراجعة كود مفتوحة المصدر",
    "intro": "OpenQodex أداة سطر أوامر مرخّصة بموجب Apache 2.0، تفحص تغيير الكود بماسحات ثم تتيح لعملية منفصلة من Claude Code أو Codex مراجعته. ليس لها خادم أو حساب خاص بها، وتعمل أيضًا في GitHub Actions. تغطي هذه المراجعة طريقة التثبيت وما يغادر جهازك والقيود التي يذكرها المشروع والفرق بينها وبين Qodo.",
    "metaDescription": "يشغّل OpenQodex ماسحات ومراجعًا منفصلًا من Claude Code أو Codex قبل الدفع. ترخيص Apache 2.0 والتثبيت وتدفق البيانات والقيود والفرق عن Qodo.",
    "twitterDescription": "مراجعة OpenQodex: مراجعة كود مفتوحة المصدر بالذكاء الاصطناعي قبل الدفع أو في CI الخاص بك.",
    "audience": "مطوّرون يستخدمون Claude Code أو Codex بالفعل ويريدون ماسحات ومراجعًا منفصلًا بالذكاء الاصطناعي لكل تغيير، على حاسوبهم أو في CI الخاص بهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "مراجعة openqodex",
      "مراجعة الكود بالذكاء الاصطناعي مفتوحة المصدر",
      "مراجعة الكود بالذكاء الاصطناعي قبل الدفع",
      "claude code مراجعة الكود",
      "codex مراجعة الكود"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex أداة مفتوحة المصدر لمراجعة الكود بالذكاء الاصطناعي: تشغّل ماسحات على تغييرك ثم تدع عملية منفصلة من Claude Code أو Codex تراجعه، قبل الدفع أو في CI الخاص بك.** ليس لها خادم أو حساب خاص بها، لكن المراجع يرسل تغييرك مع ذلك إلى خدمة النماذج التابعة له.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبقي OpenQodex الكود على جهازي؟",
        "answer": "جزئيًا فقط. بحسب المشروع، الماسحات لا ترسل كودًا، لكن المراجع يرسل تغييرك إلى خدمة النماذج الخاصة بتسجيل دخوله (Claude Code أو Codex) أو إلى عنوان مزوّد تضبطه بنفسك. وفق README يتحقق سكربت في كودك من كل سطر يقتبسه المراجع.",
        "bullets": [
          "ترخيص Apache 2.0؛ يحاسبك المزوّد على تسجيل الدخول أو المفتاح الذي تربطه.",
          "تعمل على macOS وLinux؛ الإصدار 0.32.0 ويصف المشروع نفسه بأنه قبل 1.0.",
          "الجهة المطوّرة هي Qodex وليست Qodo."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على OpenQodex",
        "anchor": "get-it"
      },
      {
        "label": "إعداد OpenQodex",
        "anchor": "setup"
      },
      {
        "label": "متطلبات النظام",
        "anchor": "hardware-requirements"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "المراجعون والنماذج",
        "anchor": "reviewers"
      },
      {
        "label": "نماذج محلية أو من اختيارك",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "OpenQodex أداة مفتوحة المصدر تراجع تغيير الكود بماسحات ومراجع منفصل بالذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "قبل الدفع تفحص الأسطر التي غيّرتها بماسحات عادية، ثم تبدأ جلسة جديدة من Claude Code أو Codex تقرأ التغيير وتبلّغ عن المشكلات مع سطر مقتبس كدليل."
          }
        ],
        "items": [
          "الأمر `npx openqodex init` يهيّئ مستودعًا؛ والأمر `openqodex review` يراجع الإيداعات التي لم تُدفع بعد مع كل ما لم يُودَع.",
          "بوابة الدفع تكتفي بالتحذير افتراضيًا؛ ولا تمنع إلا إذا ضُبط `review.block_on_severity` في إعدادات المشروع.",
          "إجراء GitHub (`openqodex/openqodex@v0`) يراجع طلبات السحب في سير عملك الخاص.",
          "صدر الإصدار 0.32.0 في 28 ديسمبر 2026 ويقول المشروع إنه في طريقه إلى 1.0.",
          "اختبر جودة المراجعة على تغييراتك: أرقام الاختبار المعياري تنشرها الجهة المطوّرة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum أداة OpenQodex عملياً. تعتمد هذه المراجعة على المستودع والتوثيق؛ وأرقام الاختبار المعياري من الجهة المطوّرة."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OpenQodex",
        "content": [
          "**شغّل `npx openqodex init` داخل مستودع (يتطلب Node 22 أو أحدث وgit).** يسألك `init` مرة واحدة قبل كتابة الملفات ثم يجري أول مراجعة. تحتاج المراجعة الكاملة إلى Claude Code أو Codex مثبّتًا ومسجّلًا دخوله، أو إلى نموذج تصل إليه بمفتاحك الخاص."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[openqodex.com](https://openqodex.com)"
          },
          {
            "البند": "الكود المصدري",
            "الرابط": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[البدء السريع](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "البند": "GitHub Action",
            "الرابط": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "البند": "حزمة npm",
            "الرابط": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات GitHub](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "هذا إعداد للمطوّرين: لا يوجد مثبّت لسطح المكتب ولا ترفق الإصدارات ملفات. يعمل على macOS وLinux؛ تغطي اختبارات المشروع النظامين ولا يعمل أي اختبار على Windows. ينشر المشروع [صفحة خصوصية](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) و[صفحة قياس عن بُعد](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد OpenQodex",
        "numberedItems": [
          "تأكد من وجود Node 22 أو أحدث وgit.",
          "سجّل الدخول في Claude Code أو Codex، أو أعدّ مزوّداً بمفتاح في `~/.openqodex/config.yaml`.",
          "في المستودع نفّذ `npx openqodex init` ووافق على كتابة الملفات.",
          "اقرأ المراجعة الأولى وملفات التقرير.",
          "قبل الدفع التالي نفّذ `~/.openqodex/bin/openqodex review`.",
          "لمستخدمي Codex: نفّذ `/hooks` ووافق على خطاف OpenQodex."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات النظام",
        "items": [
          "**البيئة:** Node 22 أو أحدث وgit.",
          "**الأنظمة:** يُختبر على macOS وLinux؛ ووفق README لا اختبار على Windows أو WSL.",
          "**الماسحات:** brakeman وrubocop يحتاجان Ruby، وgolangci-lint يحتاج Go، وcargo-deny يحتاج Cargo.",
          "**العتاد:** لا يذكر المشروع حداً أدنى للذاكرة أو GPU؛ فالنموذج يعمل لدى المزوّد المختار."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "OpenQodex"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "OpenQodex": "0.32.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "OpenQodex": "31 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "OpenQodex": "Apache 2.0"
          },
          {
            "الخاصية": "طريقة التشغيل",
            "OpenQodex": "CLI وبوابة دفع وGitHub Action ومكتبة Node"
          },
          {
            "الخاصية": "المراجع",
            "OpenQodex": "تسجيل دخول Claude Code أو Codex؛ أو مفتاح API خاص بك"
          },
          {
            "الخاصية": "المنصات",
            "OpenQodex": "macOS وLinux (Node 22 أو أحدث)"
          },
          {
            "الخاصية": "السعر",
            "OpenQodex": "مجاني؛ ويحاسبك مزوّد النموذج"
          },
          {
            "الخاصية": "الجهة المطوّرة",
            "OpenQodex": "Qodex (الولايات المتحدة)؛ وتبيع أيضًا مراجعة مستضافة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "ماذا يفعل OpenQodex",
        "content": [
          "**يراجع OpenQodex التغيير على مراحل: ماسحات أولًا، ثم مراجعون بالذكاء الاصطناعي، ثم فحوص لما يدّعيه المراجعون.** تفحص ماسحات مثل gitleaks وsemgrep الملفات التي غيّرتها، وتبقى نتائجها محصورة في الأسطر المتغيرة. بعد ذلك تقترح جلسات مراجعة منفصلة مشكلات، لكل منها سطر مقتبس كدليل. يطابق سكربت كل اقتباس مع الكود، وتؤكد جلسات التحقق كل مرشّح أو تدحضه. وتنتهي العملية بحكم وملفات تقرير (`report.md` و`report.json` و`report.sarif` و`report.html`).",
          "يبني OpenQodex على جهازك رسمًا بيانيًا للكود دون نموذج، يخبر المراجع بالمستدعِين والمستدعَين الذين يصل إليهم تغييرك. يغطي TypeScript وTSX وJavaScript وPython وGo وRuby وJava، ويمكن لوكيلك الاستعلام عنه عبر خادم MCP محلي. يذكر README أن الإجابة قد تكون ناقصة، وأن غياب المستدعِين لا يثبت أن الكود غير مستخدم.",
          "**OpenQodex ليس Qodo.** يذكر README أن Qodex هي الجهة المطوّرة. أما Qodo التي يغطيها [دليلنا لمراجعة الكود بالذكاء الاصطناعي](/ar/prompt-engineering/ai-code-review) فشركة أخرى باسم مشابه، فتحقق من الكتابة قبل البحث أو التثبيت."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "المراجعون والنماذج",
        "content": [
          "**المراجع الافتراضي عملية جديدة من Claude Code أو Codex بتسجيل دخولك أنت؛ ويمكنك أيضًا إدراج مزوّد بمفتاح.** يحدد المشروع في `.openqodex/config.yaml` قائمة مرتبة بالمراجعين، وإذا بلغ أحدهم حد الاستخدام أعيدت المراجعة بالتالي في القائمة. يمكن لـ Cursor وCline وGoose بدء مراجعة لكنها لا تصلح مراجعًا.",
          "يُضبط المزوّد بمفتاح في `~/.openqodex/config.yaml` ولا يوضع أبدًا في ملف المشروع. يمكن أن يكون OpenRouter أو DeepSeek أو وسيط LiteLLM أو عنوانًا آخر يتكلم صيغة دردشة OpenAI؛ ويجب أن يستخدم العنوان https باستثناء localhost."
        ],
        "columns": [
          "الإعداد",
          "ما يغادر جهازك"
        ],
        "rows": [
          {
            "الإعداد": "تسجيل دخول Claude Code أو Codex (الافتراضي)",
            "ما يغادر جهازك": "التغيير والملفات المقروءة تذهب إلى خدمة نماذجه"
          },
          {
            "الإعداد": "مزوّد بمفتاح",
            "ما يغادر جهازك": "يذهب التغيير إلى العنوان الذي تضبطه"
          },
          {
            "الإعداد": "عدة مراجعين في القائمة",
            "ما يغادر جهازك": "قد يصل الكود إلى كل خدمة في القائمة"
          },
          {
            "الإعداد": "الماسحات المدمجة",
            "ما يغادر جهازك": "بحسب المشروع لا كود؛ والأسماء إلى osv.dev"
          },
          {
            "الإعداد": "قياس الاستخدام (مفعّل افتراضيًا)",
            "ما يغادر جهازك": "أحداث مجهولة؛ بلا كود بحسب المشروع"
          },
          {
            "الإعداد": "الخيار `--offline`",
            "ما يغادر جهازك": "يتخطى ماسحات الشبكة؛ ويتلقى المراجع التغيير"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "نماذج محلية أو من اختيارك",
        "columns": [
          "المراجع",
          "طريقة الإعداد",
          "وجهة التغيير"
        ],
        "rows": [
          {
            "المراجع": "Claude Code أو Codex",
            "طريقة الإعداد": "تسجيل دخولك",
            "وجهة التغيير": "مزوّد ذلك الحساب"
          },
          {
            "المراجع": "وكيل LiteLLM",
            "طريقة الإعداد": "مزوّد مدمج على `http://localhost:4000`",
            "وجهة التغيير": "حيث يوجهه الوكيل"
          },
          {
            "المراجع": "عنوان آخر متوافق مع OpenAI",
            "طريقة الإعداد": "`base_url` في إعداد الجهاز؛ https إلا localhost",
            "وجهة التغيير": "ذلك العنوان"
          }
        ],
        "note": "لا يراجع النموذج المحلي إلا عبر عنوان كهذا. المصدر: دليل الإعداد."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**قبل الدفع.** نفّذ `openqodex review` على الإيداعات غير المدفوعة والتغييرات غير المودعة.",
          "**مراجعة طلب سحب.** يراجعه `openqodex review '#42'` من جهازك.",
          "**العيوب القديمة.** منذ 0.32.0 لا يوقف عيب موجود من قبل الدفع، ويدرجه `report.json` ضمن `pre_existing`.",
          "**سؤال مخطط الكود.** يبيّن `npx openqodex graph callers <name>` من يستدعي الدالة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التشغيل دون مراجع.** يطبع «Full review unavailable» ويخرج بالرمز 2 ويحفظ النتائج غير المتحقق منها.",
          "**Codex مراجعاً داخل صندوق Codex.** لا تبدأ عملية ثانية هناك.",
          "**توقّع إيقاف الدفع.** يحذّر فقط ما لم يُضبط `review.block_on_severity`.",
          "**التثبيت عبر Homebrew أو Docker.** لا توجد صيغة ولا صورة؛ استخدم npm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**ما يغادر جهازك يعتمد على المراجع الذي تختاره.**"
        ],
        "items": [
          "يقول المشروع إن OpenQodex وماسحاته المدمجة لا ترسل كودًا إلى أي مكان؛ أما المراجع فيرسل تغييرك إلى خدمة النماذج التابعة له.",
          "بيانات الاستخدام المجهولة مفعّلة افتراضيًا وتذهب إلى PostHog في الاتحاد الأوروبي، ولا تتضمن كودًا ولا مسارات ولا أسماء مستودعات. يمكن إيقافها بـ `openqodex_telemetry: 0` أو `OPENQODEX_TELEMETRY=0` أو `DO_NOT_TRACK=1`.",
          "بعد الدفع قد ينشر `openqodex comment` تعليق فحص علنيًا على طلب السحب في GitHub باسم حسابك؛ ويمنعه `review.pr_comment: off`.",
          "إذا لم يوجد مراجع يمكنه البدء، يطبع `review` «Full review unavailable» ويحفظ فقط نتائج الماسحات غير المفحوصة.",
          "يقول المشروع إن الأوامر والخيارات وملف الإعدادات قد تتغير بين الإصدارات الفرعية.",
          "أرقام الاختبار المعياري في صفحات الجهة المطوّرة تنشرها الجهة نفسها.",
          "تعليقات المراجعة مخرجات نموذج: قد تفوّت عيوبًا أو تبلّغ عن عيوب غير موجودة، لذا أبقِ مراجعًا بشريًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex مقارنة بالبدائل",
        "content": [
          "PR-Agent هو أقرب مدخل في دليلنا. الأدوات الأخرى تحرّر الكود بدل أن تراجعه، ويقارن الدليل أدوات المراجعة المستضافة."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما"
        ],
        "rows": [
          {
            "الأداة": "OpenQodex",
            "اخترها عندما": "تريد ماسحات ومراجعًا منفصلًا قبل كل دفع"
          },
          {
            "الأداة": "[PR-Agent](/ar/power-local-llm/pr-agent-review)",
            "اخترها عندما": "تريد تعليقات على طلبات السحب بنموذجك"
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
            "الأداة": "[دليل مراجعة الكود بالذكاء الاصطناعي](/ar/prompt-engineering/ai-code-review)",
            "اخترها عندما": "تريد مقارنة أدوات مستضافة مثل CodeRabbit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenQodex مجاني؟",
            "a": "الكود بترخيص Apache 2.0 ويمكن تشغيله مجانًا. أما تسجيل دخول Claude Code أو Codex أو مفتاح API للنموذج فيحاسبك عليه مزوّده. وتبيع Qodex أيضًا مراجعة مستضافة منفصلة؛ وتغطي هذه المراجعة الأداة المفتوحة المصدر فقط."
          },
          {
            "q": "هل هو نفسه Qodo؟",
            "a": "لا. Qodex هي التي تصنع OpenQodex؛ أما Qodo فشركة أخرى باسم مشابه."
          },
          {
            "q": "هل يعمل دون تسجيل دخول Claude Code أو Codex؟",
            "a": "الماسحات تعمل. أما المراجعة الكاملة فتحتاج إلى Claude Code أو Codex، أو Antigravity على macOS، أو مزوّد بمفتاحك الخاص. ويمكن لـ GitHub Action أيضًا استخدام `ANTHROPIC_API_KEY`."
          },
          {
            "q": "هل يمنع الدفع؟",
            "a": "ليس افتراضيًا. بوابة الدفع تحذّر ولا تمنع إلا إذا ضُبط `review.block_on_severity`. وتعمل فقط في المستودعات التي فعّلتها بـ `.openqodex/config.yaml`."
          },
          {
            "q": "مع أي وكلاء برمجة يعمل؟",
            "a": "يمكن لـ Claude Code وCodex وCursor وCline وGoose بدء مراجعة. ومن بين هذه لا يمكن أن يكون مراجعًا إلا Claude Code وCodex (مع خيارين آخرين: Antigravity على macOS ومزوّد بمفتاح)، وبوابة الدفع متاحة لـ Claude Code وCodex."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب OpenQodex المطوّرين الذين يستخدمون Claude Code أو Codex بالفعل ويريدون ماسحات ومراجعًا مستقلًا لكل تغيير قبل وصوله إلى طلب السحب، مع إمكان تشغيل المراجعة نفسها في CI الخاص بهم.",
          "التحفظات: تغييرك يذهب مع ذلك إلى خدمة نماذج، والقياس عن بُعد مفعّل افتراضياً، والمستودع يعود إلى أكتوبر 2026 وهو قبل 1.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/openqodex/openqodex) — نظرة عامة وتثبيت ومراجعون وماسحات وقيود.",
          "[صفحة الخصوصية](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — كل استخدام للشبكة ومن يرى التغيير.",
          "[صفحة القياس عن بُعد](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — الحقول المرسلة وطريقة الإيقاف.",
          "[الإعدادات](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — قائمة المراجعين والمزوّدون بمفتاح.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — مراجعة طلبات السحب في CI.",
          "[الإصدار 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — الإصدار والتاريخ، 28 ديسمبر 2026.",
          "[ملف الترخيص](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[سياسة خصوصية Qodex](https://qodex.ai/privacy) — الجهة المطوّرة وعنوان الشركة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[نموذج لغوي محلي في CI/CD](/ar/power-local-llm/local-llm-code-review-ci-cd) — مراجعة كود آلية دون سحابة",
          "[دليل مراجعة الكود بالذكاء الاصطناعي](/ar/prompt-engineering/ai-code-review) — مقارنة الأدوات المستضافة والمستضافة ذاتيًا",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Coding Assistants",
    "heroImage": "/images/openqodex-review-hero-ko.webp",
    "title": "OpenQodex 리뷰: 푸시 전 오픈소스 AI 코드 리뷰",
    "seoTitle": "OpenQodex 리뷰: 오픈소스 AI 코드 리뷰 도구",
    "intro": "OpenQodex는 Apache 2.0 라이선스의 명령줄 도구입니다. 스캐너로 코드 변경을 검사한 뒤 별도의 Claude Code 또는 Codex 프로세스가 검토합니다. 자체 서버나 계정이 없고 GitHub Actions에서도 실행됩니다. 이 리뷰는 설치 방법, 내 컴퓨터를 벗어나는 데이터, 프로젝트가 밝힌 한계, Qodo와의 차이를 다룹니다.",
    "metaDescription": "OpenQodex는 푸시 전에 스캐너와 별도의 Claude Code 또는 Codex 리뷰어를 실행합니다. Apache 2.0, 설치, 데이터 흐름, 한계, Qodo와의 차이.",
    "twitterDescription": "OpenQodex 리뷰: 푸시 전이나 자체 CI에서 쓰는 오픈소스 AI 코드 리뷰.",
    "audience": "이미 Claude Code나 Codex를 쓰면서 변경마다 스캐너와 별도의 AI 리뷰어를 노트북이나 자체 CI에서 돌리고 싶은 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openqodex review",
    "targetKeywords": [
      "openqodex 리뷰",
      "오픈소스 ai 코드 리뷰",
      "푸시 전 ai 코드 리뷰",
      "claude code 코드 리뷰",
      "codex 코드 리뷰"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenQodex는 변경에 스캐너를 돌린 뒤 별도의 Claude Code 또는 Codex 프로세스가 검토하게 하는 오픈소스 AI 코드 리뷰 도구이며, 푸시 전이나 자체 CI에서 쓸 수 있습니다.** 자체 서버나 계정은 없지만, 리뷰어는 여전히 변경 내용을 자신의 모델 서비스로 보냅니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenQodex를 쓰면 코드가 내 컴퓨터에만 남나요?",
        "answer": "일부만 그렇습니다. 프로젝트에 따르면 스캐너는 코드를 보내지 않지만, 리뷰어는 변경 내용을 로그인한 모델 서비스(Claude Code 또는 Codex)나 직접 설정한 제공업체 주소로 보냅니다. README에 따르면 리뷰어가 인용한 모든 줄을 스크립트가 코드와 대조합니다.",
        "bullets": [
          "Apache 2.0 라이선스이며, 연결한 로그인이나 키의 비용은 해당 제공업체가 청구합니다.",
          "macOS와 Linux에서 실행. 버전 0.32.0, 프로젝트는 1.0 이전이라고 밝힙니다.",
          "만든 곳은 Qodex이며 Qodo가 아닙니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenQodex 받기",
        "anchor": "get-it"
      },
      {
        "label": "OpenQodex 설정하기",
        "anchor": "setup"
      },
      {
        "label": "시스템 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-openqodex"
      },
      {
        "label": "리뷰어와 모델",
        "anchor": "reviewers"
      },
      {
        "label": "로컬·직접 선택 모델",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "OpenQodex는 스캐너와 별도의 AI 리뷰어로 코드 변경을 검토하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "푸시 전에 변경한 줄을 일반 스캐너로 검사한 다음, 새 Claude Code 또는 Codex 세션이 변경을 읽고 인용한 줄을 근거로 문제를 보고합니다."
          }
        ],
        "items": [
          "`npx openqodex init`으로 저장소를 설정합니다. `openqodex review`는 아직 푸시하지 않은 커밋과 커밋하지 않은 변경을 함께 검토합니다.",
          "푸시 게이트는 기본값에서는 경고만 합니다. 프로젝트 설정에 `review.block_on_severity`가 있을 때만 차단합니다.",
          "GitHub Action(`openqodex/openqodex@v0`)은 자체 워크플로에서 풀 리퀘스트를 검토합니다.",
          "버전 0.32.0은 2026년 12월 28일 출시되었고 프로젝트는 1.0을 향해 간다고 밝힙니다.",
          "리뷰 품질은 본인의 변경으로 확인하세요. 벤치마크 수치는 개발사가 공개한 것입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 OpenQodex를 직접 테스트하지 않았습니다. 이 리뷰는 저장소와 문서를 바탕으로 하며 벤치마크 수치는 개발사의 것입니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenQodex 받기",
        "content": [
          "**저장소 안에서 `npx openqodex init`을 실행합니다(Node 22 이상과 git 필요).** `init`은 파일을 쓰기 전에 한 번 확인하고, 이어서 첫 리뷰를 실행합니다. 전체 리뷰에는 설치 후 로그인한 Claude Code 또는 Codex, 또는 직접 키로 접속하는 모델이 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[openqodex.com](https://openqodex.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[openqodex/openqodex](https://github.com/openqodex/openqodex)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[빠른 시작](https://github.com/openqodex/openqodex/blob/main/docs/quickstart.md)"
          },
          {
            "항목": "GitHub Action",
            "링크": "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md)"
          },
          {
            "항목": "npm 패키지",
            "링크": "[npm: openqodex](https://www.npmjs.com/package/openqodex)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub 릴리스](https://github.com/openqodex/openqodex/releases)"
          }
        ],
        "note": "개발자용 설치 방식입니다. 데스크톱 설치 프로그램은 없고 릴리스에도 첨부 파일이 없습니다. macOS와 Linux에서 실행되며 프로젝트의 테스트는 두 환경을 다루지만 Windows에서 도는 테스트는 없습니다. 프로젝트는 [개인정보 페이지](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md)와 [텔레메트리 페이지](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md)를 공개합니다."
      },
      "setup": {
        "id": "setup",
        "title": "OpenQodex 설정하기",
        "numberedItems": [
          "Node 22 이상과 git이 있는지 확인합니다.",
          "Claude Code나 Codex에 로그인하거나 `~/.openqodex/config.yaml`에 키 제공자를 설정합니다.",
          "저장소에서 `npx openqodex init`을 실행하고 파일 쓰기를 확인합니다.",
          "첫 리뷰와 보고서 파일을 읽습니다.",
          "다음 푸시 전에 `~/.openqodex/bin/openqodex review`를 실행합니다.",
          "Codex 사용자는 `/hooks`를 실행해 OpenQodex 훅을 신뢰합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "시스템 요구 사항",
        "items": [
          "**환경:** Node 22 이상과 git.",
          "**시스템:** macOS와 Linux는 테스트되며 README에 따르면 Windows와 WSL은 테스트하지 않습니다.",
          "**스캐너:** brakeman과 rubocop은 Ruby, golangci-lint는 Go, cargo-deny는 Cargo가 필요합니다.",
          "**하드웨어:** RAM·GPU 최소치는 없으며 리뷰 모델은 선택한 제공자에서 실행됩니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "OpenQodex"
        ],
        "rows": [
          {
            "항목": "버전",
            "OpenQodex": "0.32.0"
          },
          {
            "항목": "최근 업데이트",
            "OpenQodex": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "OpenQodex": "Apache 2.0"
          },
          {
            "항목": "실행 방식",
            "OpenQodex": "CLI, 푸시 게이트, GitHub Action, Node 라이브러리"
          },
          {
            "항목": "리뷰어",
            "OpenQodex": "Claude Code 또는 Codex 로그인, 또는 자체 API 키"
          },
          {
            "항목": "플랫폼",
            "OpenQodex": "macOS, Linux(Node 22 이상)"
          },
          {
            "항목": "가격",
            "OpenQodex": "무료. 모델 제공업체가 비용 청구"
          },
          {
            "항목": "개발사",
            "OpenQodex": "Qodex(미국). 호스팅 리뷰도 판매"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openqodex",
        "title": "OpenQodex의 기능",
        "content": [
          "**OpenQodex는 변경을 단계별로 검토합니다. 먼저 스캐너, 다음으로 AI 리뷰어, 마지막으로 리뷰어의 주장에 대한 확인입니다.** gitleaks, semgrep 같은 스캐너가 변경한 파일을 검사하고, 결과는 변경한 줄로 한정됩니다. 이어서 별도의 리뷰어 세션이 인용한 줄을 근거로 문제를 제안합니다. 스크립트가 모든 인용을 코드와 대조하고, 검증 세션이 각 후보를 확인하거나 반박합니다. 마지막에는 판정과 보고서 파일(`report.md`, `report.json`, `report.sarif`, `report.html`)이 나옵니다.",
          "모델 없이 내 컴퓨터에서 만드는 코드 그래프가 변경이 닿는 호출자와 피호출자를 리뷰어에게 알려 줍니다. TypeScript, TSX, JavaScript, Python, Go, Ruby, Java를 지원하며, 에이전트는 로컬 MCP 서버로 질의할 수 있습니다. README는 답이 불완전할 수 있고, 호출자가 0이라고 해서 사용되지 않는 코드라는 뜻은 아니라고 밝힙니다.",
          "**OpenQodex는 Qodo가 아닙니다.** README는 만든 곳으로 Qodex를 밝힙니다. 저희 [AI 코드 리뷰 가이드](/ko/prompt-engineering/ai-code-review)에서 다루는 Qodo는 이름이 비슷한 다른 회사이므로, 검색하거나 설치하기 전에 철자를 확인하십시오."
        ]
      },
      "details": {
        "id": "reviewers",
        "title": "리뷰어와 모델",
        "content": [
          "**기본 리뷰어는 내 로그인으로 실행되는 새 Claude Code 또는 Codex 프로세스이며, 키가 필요한 제공업체를 목록에 추가할 수도 있습니다.** 프로젝트는 `.openqodex/config.yaml`에 순서 있는 리뷰어 목록을 두고, 한 항목이 사용량 한도에 걸리면 다음 항목으로 리뷰를 다시 시작합니다. Cursor, Cline, Goose는 리뷰를 시작할 수 있지만 리뷰어가 될 수는 없습니다.",
          "키가 필요한 제공업체는 `~/.openqodex/config.yaml`에서 설정하며 프로젝트 파일에는 두지 않습니다. OpenRouter, DeepSeek, LiteLLM 프록시, 또는 OpenAI 채팅 형식을 쓰는 다른 주소를 쓸 수 있고, localhost를 제외하면 주소는 https여야 합니다."
        ],
        "columns": [
          "구성",
          "내 컴퓨터를 벗어나는 것"
        ],
        "rows": [
          {
            "구성": "Claude Code 또는 Codex 로그인(기본)",
            "내 컴퓨터를 벗어나는 것": "변경과 읽은 파일이 해당 모델 서비스로 전송"
          },
          {
            "구성": "키가 필요한 제공업체",
            "내 컴퓨터를 벗어나는 것": "변경이 설정한 주소로 전송"
          },
          {
            "구성": "목록에 리뷰어 여럿",
            "내 컴퓨터를 벗어나는 것": "목록의 모든 서비스에 코드가 닿을 수 있음"
          },
          {
            "구성": "내장 스캐너",
            "내 컴퓨터를 벗어나는 것": "프로젝트 설명상 코드 없음. 이름은 osv.dev로"
          },
          {
            "구성": "사용 텔레메트리(기본 켜짐)",
            "내 컴퓨터를 벗어나는 것": "익명 이벤트. 프로젝트 설명상 코드 없음"
          },
          {
            "구성": "`--offline` 옵션",
            "내 컴퓨터를 벗어나는 것": "네트워크 스캐너 생략. 리뷰어는 변경을 받음"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬·직접 선택 모델",
        "columns": [
          "리뷰어",
          "설정 방법",
          "변경이 전송되는 곳"
        ],
        "rows": [
          {
            "리뷰어": "Claude Code 또는 Codex",
            "설정 방법": "본인 로그인",
            "변경이 전송되는 곳": "해당 로그인의 제공자"
          },
          {
            "리뷰어": "LiteLLM 프록시",
            "설정 방법": "내장 제공자 `http://localhost:4000`",
            "변경이 전송되는 곳": "프록시가 보내는 곳"
          },
          {
            "리뷰어": "기타 OpenAI 호환 주소",
            "설정 방법": "머신 설정의 `base_url`; localhost 외에는 https",
            "변경이 전송되는 곳": "해당 주소"
          }
        ],
        "note": "로컬 모델은 이런 주소를 통해서만 리뷰할 수 있습니다. 출처: 설정 가이드."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**푸시 전 확인.** 푸시하지 않은 커밋과 커밋 전 변경에 `openqodex review`를 실행합니다.",
          "**풀 리퀘스트 리뷰.** `openqodex review '#42'`로 내 컴퓨터에서 리뷰합니다.",
          "**기존 결함.** 0.32.0부터 이전 코드에 이미 있던 결함은 푸시를 막지 않으며 `report.json`의 `pre_existing`에 남습니다.",
          "**코드 그래프 질의.** `npx openqodex graph callers <name>`으로 호출처를 확인합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**리뷰어 없이 실행.** “Full review unavailable”을 출력하고 코드 2로 끝나며 미확인 결과를 저장합니다.",
          "**Codex 샌드박스에서 Codex를 리뷰어로.** 두 번째 프로세스가 시작되지 않습니다.",
          "**푸시가 막히길 기대.** `review.block_on_severity`가 없으면 경고만 합니다.",
          "**Homebrew나 Docker로 설치.** 제공되지 않으니 npm을 쓰세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**내 컴퓨터를 벗어나는 데이터는 선택한 리뷰어에 따라 달라집니다.**"
        ],
        "items": [
          "프로젝트에 따르면 OpenQodex와 내장 스캐너는 코드를 어디에도 보내지 않습니다. 리뷰어는 변경을 자신의 모델 서비스로 보냅니다.",
          "익명 사용 데이터는 기본값에서 켜져 있으며 EU의 PostHog로 전송됩니다. 코드, 경로, 저장소 이름은 포함되지 않습니다. `openqodex_telemetry: 0`, `OPENQODEX_TELEMETRY=0`, `DO_NOT_TRACK=1`로 끌 수 있습니다.",
          "푸시 후 `openqodex comment`가 내 계정으로 GitHub 풀 리퀘스트에 공개 점검 댓글을 남길 수 있습니다. `review.pr_comment: off`로 막을 수 있습니다.",
          "시작할 수 있는 리뷰어가 없으면 `review`는 \"Full review unavailable\"을 출력하고 확인되지 않은 스캐너 결과만 저장합니다.",
          "프로젝트에 따르면 명령, 플래그, 설정 파일은 마이너 릴리스 사이에 바뀔 수 있습니다.",
          "제작사 페이지의 벤치마크 수치는 제작사가 발표한 것입니다.",
          "리뷰 댓글은 모델의 출력입니다. 결함을 놓치거나 없는 문제를 보고할 수 있으므로 사람 리뷰어를 남겨 두십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenQodex와 대안",
        "content": [
          "저희 디렉터리에서 가장 가까운 항목은 PR-Agent입니다. 나머지 도구는 코드를 검토하지 않고 편집하며, 호스팅형 리뷰 도구는 가이드에서 비교합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택"
        ],
        "rows": [
          {
            "도구": "OpenQodex",
            "이럴 때 선택": "푸시마다 스캐너와 별도 리뷰어를 쓰고 싶을 때"
          },
          {
            "도구": "[PR-Agent](/ko/power-local-llm/pr-agent-review)",
            "이럴 때 선택": "내 모델로 풀 리퀘스트에 댓글을 달고 싶을 때"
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
            "도구": "[AI 코드 리뷰 가이드](/ko/prompt-engineering/ai-code-review)",
            "이럴 때 선택": "CodeRabbit 같은 호스팅 도구를 비교하고 싶을 때"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenQodex는 무료인가요?",
            "a": "코드는 Apache 2.0이며 무료로 실행할 수 있습니다. Claude Code나 Codex 로그인, 모델 API 키의 비용은 각 제공업체가 청구합니다. Qodex는 별도의 호스팅 리뷰도 판매하지만, 이 리뷰는 오픈소스 도구만 다룹니다."
          },
          {
            "q": "Qodo와 같은 것인가요?",
            "a": "아닙니다. OpenQodex는 Qodex가 만들고, Qodo는 이름이 비슷한 다른 회사입니다."
          },
          {
            "q": "Claude Code나 Codex 로그인 없이 동작하나요?",
            "a": "스캐너는 동작합니다. 전체 리뷰에는 Claude Code 또는 Codex, macOS의 Antigravity, 또는 직접 키를 쓰는 제공업체가 필요합니다. GitHub Action은 `ANTHROPIC_API_KEY`도 쓸 수 있습니다."
          },
          {
            "q": "푸시를 막나요?",
            "a": "기본값에서는 막지 않습니다. 푸시 게이트는 경고하며 `review.block_on_severity`가 설정된 경우에만 차단합니다. `.openqodex/config.yaml`로 사용을 설정한 저장소에서만 동작합니다."
          },
          {
            "q": "어떤 코딩 에이전트와 함께 쓸 수 있나요?",
            "a": "Claude Code, Codex, Cursor, Cline, Goose에서 리뷰를 시작할 수 있습니다. 이 중 리뷰어도 될 수 있는 것은 Claude Code와 Codex뿐이며(macOS의 Antigravity와 키가 필요한 제공업체도 선택지입니다), 푸시 게이트도 Claude Code와 Codex용만 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "이미 Claude Code나 Codex를 쓰면서, 풀 리퀘스트에 오르기 전 모든 변경에 스캐너와 독립된 리뷰어를 거치게 하고 싶은 개발자에게 맞습니다. 같은 리뷰를 자체 CI에서도 돌릴 수 있습니다.",
          "유의점: 변경 내용은 여전히 모델 서비스로 전송되고, 원격 측정은 기본으로 켜져 있으며, 저장소는 2026년 10월에 생긴 1.0 이전 단계입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/openqodex/openqodex) — 개요, 설치, 리뷰어, 스캐너, 한계.",
          "[개인정보 페이지](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — 모든 네트워크 사용과 변경을 보는 주체.",
          "[텔레메트리 페이지](https://github.com/openqodex/openqodex/blob/main/docs/telemetry.md) — 전송 항목과 끄는 방법.",
          "[설정](https://github.com/openqodex/openqodex/blob/main/docs/config.md) — 리뷰어 목록과 키가 필요한 제공업체.",
          "[GitHub Action](https://github.com/openqodex/openqodex/blob/main/docs/github-action.md) — CI에서의 풀 리퀘스트 리뷰.",
          "[릴리스 0.32.0](https://github.com/openqodex/openqodex/releases/tag/openqodex%400.32.0) — 버전과 날짜, 2026년 12월 28일.",
          "[라이선스 파일](https://github.com/openqodex/openqodex/blob/main/LICENSE) — Apache 2.0.",
          "[Qodex 개인정보 처리방침](https://qodex.ai/privacy) — 개발사와 회사 주소."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[CI/CD의 로컬 LLM](/ko/power-local-llm/local-llm-code-review-ci-cd) — 클라우드 없는 자동 코드 리뷰",
          "[AI 코드 리뷰 가이드](/ko/prompt-engineering/ai-code-review) — 호스팅형과 자체 호스팅 도구 비교",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  }
}
