// Songe Review: free open-source continual-learning engine for local models (Sous Labs)
// Slug: songe-review
// Sources read 2026-12-25 (no hands-on testing): souslabs.ai/songe (robots.txt allows all), github.com/sous-labs/songe (README, docs/FAQ.md, docs/HARDWARE.md,
// ROADMAP.md, pyproject.toml, commits on main: latest 2026-12-25), pypi.org/project/songe (0.1.0a17 uploaded 2026-12-01). No GitHub releases; tags v0.1.0a15-a17.
// No privacy-policy, terms, imprint or contact page on souslabs.ai (all 404; footer says Sous Labs, Inc., no country) -> no HQ flag. No pictures (owner rule 2026-12-25).
// Free, no price figures, so no currency localisation.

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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://souslabs.ai/songe",
    "nugget": {
      "angle": "its own check refused five of six measured Deep Dreams",
      "fact": "Songe's HARDWARE page lists six full Deep Dream runs on rented machines, each taking roughly 2 to 4.5 hours; the page records the new version as refused by the built-in check in five of them and adopted in one.",
      "sourceUrl": "https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md",
      "readDate": "2026-12-25"
    },
    "title": "Songe: Its Own Check Refused 5 of 6 Measured Dreams",
    "seoTitle": "Songe: Its Own Check Refused 5 of 6 Measured Dreams",
    "intro": "Songe is a free, Apache-2.0 engine from Sous Labs that sits between your coding agent and your local model server, records what happened and fine-tunes a LoRA adapter for the model while your agent is idle. The [Songe page](https://souslabs.ai/songe) leads with continual learning on your own machine. It says less about how the maker's own [hardware page](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) records the results: in five of six full Deep Dream runs listed, the built-in check refused the new version, and one was adopted. This review is based on the Songe page, the README, the FAQ, the hardware page and the PyPI listing, read on 25 December 2026; PromptQuorum has not installed or tested Songe.",
    "metaDescription": "Songe review: free Apache-2.0 engine that tunes your local model while idle. Its hardware page shows the check refused five of six full Deep Dreams. Alpha.",
    "twitterDescription": "Songe review: free engine that fine-tunes a local model from your agent conversations. Hardware needs, what it records, alpha status and open points.",
    "audience": "Developers who run coding agents on local models and want to know what Songe records, what hardware it needs, how long a Deep Dream takes and what its own documents leave unproven.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Songe review",
    "targetKeywords": [
      "songe review",
      "songe sous labs",
      "continual learning local llm",
      "lora fine-tuning local agent",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe (alpha, version 0.1.0a17 on PyPI, code on main updated 25 December 2026) is a free open-source proxy that records your agent conversations and fine-tunes a LoRA adapter for your local model while the agent is idle.** **Per its own hardware page, the built-in check refused the new version in five of six full Deep Dream runs, so treat it as an experiment.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Songe really improve my local model?",
        "answer": "The maker says a new version is used only if it beats the one in use on moments from your own conversations. The hardware page lists six full Deep Dream runs: the check refused the new version in five and adopted it in one. When a version is refused, nothing changes. Songe is labelled alpha, so results will vary.",
        "bullets": [
          "Free under the Apache-2.0 licence; no account and no telemetry, per the maker.",
          "Training needs Apple silicon or an NVIDIA or AMD GPU; without one, Songe only proxies and records.",
          "It records your agent conversations by default; a chat can opt out with the header or #nolearn."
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
        "label": "What Is Songe?",
        "anchor": "what-is-songe"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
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
            "text": "Songe is a free open-source engine that learns from your conversations with a local model and fine-tunes that model while your agent is idle."
          },
          {
            "type": "plain-terms",
            "text": "It works as an OpenAI-compatible proxy between your agent and your model server, turns corrections into lessons, trains a small LoRA adapter and uses it only if a check says it is better."
          }
        ],
        "items": [
          "Status: alpha; version 0.1.0a17 was uploaded to PyPI on 1 December 2026, and the code on main was updated on 25 December 2026.",
          "Licence and price: Apache-2.0, free; the optional Frontier distillation uses a cloud model you choose.",
          "Hardware: training on Apple silicon, NVIDIA or AMD GPUs; the README lists end-to-end tests on Apple silicon and NVIDIA only.",
          "Data: conversations are recorded locally by default; the maker states there is no account or telemetry.",
          "Maker: Sous Labs, Inc.; no privacy-policy or imprint page was found on the website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the Songe page, README, FAQ, hardware page and PyPI listing. PromptQuorum has not installed, run or benchmarked Songe, so whether it improves a model is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Songe",
        "content": "**Read the hardware page and the recording behaviour before you install, because Songe changes agent settings and starts a background service.**",
        "items": [
          "Not led with on the Songe page: the maker's [hardware page](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) lists six full Deep Dream runs of about 2 to 4.5 hours each; the check refused the new version in five and adopted it in one.",
          "Known limit: the [README](https://github.com/sous-labs/songe#readme) says training needs Apple silicon or an NVIDIA or AMD GPU, and lists end-to-end tests on Apple silicon and NVIDIA only; without a supported GPU Songe proxies and records only.",
          "Be careful: per the [README](https://github.com/sous-labs/songe#readme), `songe init` adds a background service that starts at login, a provider entry in opencode and pi (with a backup) and a songe folder in LM Studio's models folder.",
          "Alternatives: [Unsloth](/power-local-llm/unsloth-review), [Axolotl](/power-local-llm/axolotl-review) and [LLaMA-Factory](/power-local-llm/llama-factory-review) fine-tune models you point them at, rather than learning from agent conversations.",
          "What this page adds: the measured outcomes, hardware limits and what is recorded, in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Songe."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "What Is Songe?",
        "content": [
          "**Songe is a proxy and training engine for the model you already run locally: your agent talks to Songe, Songe talks to your model server.** Per the [README](https://github.com/sous-labs/songe#readme), it records the conversation, reads it for lessons such as corrections and tool errors, writes practice scenes, trains a LoRA adapter by self-distillation and serves the result only if it wins a check on your own conversations.",
          "It is published under the Apache-2.0 licence at [sous-labs/songe](https://github.com/sous-labs/songe) by Sous Labs, Inc. The README and [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) call it alpha; the repository was created in November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Songe installs with Homebrew, uv or pipx; the [Songe page](https://souslabs.ai/songe) and the [PyPI listing](https://pypi.org/project/songe/) give the commands.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS (Homebrew)",
            "How to get it": "brew tap sous-labs/tap, then brew install songe, then songe init"
          },
          {
            "Option": "Any OS (uv or pipx)",
            "How to get it": "uv tool install songe or pipx install songe, Python 3.11 or later, then songe init"
          },
          {
            "Option": "Model servers",
            "How to get it": "LM Studio, vLLM, Ollama, llama.cpp or mlx-lm; llama-server must be installed separately"
          },
          {
            "Option": "Training hardware",
            "How to get it": "Apple silicon (MLX), NVIDIA (CUDA) or AMD (ROCm on Linux); otherwise record and proxy only"
          },
          {
            "Option": "Website",
            "How to get it": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "Option": "Package",
            "How to get it": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "Version reviewed: 0.1.0a17, uploaded to PyPI on 1 December 2026; the code on main was updated on 25 December 2026, which is the latest upstream update at the time of checking. GitHub lists no releases, only tags. On a machine without a supported accelerator, Songe only proxies and records."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Every item below comes from the [README](https://github.com/sous-labs/songe#readme) or the [FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md); none has been tested.**"
        ],
        "items": [
          "**Quick Dream.** Adds your stated preferences to the model's instructions in a few minutes; each preference can be removed.",
          "**Deep Dream.** Trains a LoRA adapter on practice scenes written from your lessons; takes an hour or more.",
          "**A check before use.** The new version is used only if it wins more of your own conversation moments than it loses.",
          "**Undo and control.** Roll back one version, pause, forget recorded conversations, or open a dashboard in the browser.",
          "**Runs when idle.** Starts only when the agent is quiet, memory is free and the battery is fine.",
          "**Optional Frontier distillation.** Off by default; lets a cloud model you choose write reference answers and judge, with redaction and a nightly budget."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the README, conversations and training stay on your machine, with no account and no telemetry, unless you turn on Frontier distillation.** Songe records your agent conversations by default; a chat can opt out with the X-Songe-Learn: off header or #nolearn, and songe forget deletes recorded conversations and the preferences read from them while learned versions stay. With Frontier distillation on, a cloud model you choose, or your Claude Code or Codex login, processes material; the FAQ says that plan's terms on automated use and on training another model apply, and that Codex can read files and what it reads goes to OpenAI without redaction."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected network traffic. No privacy-policy or imprint page was found on souslabs.ai, so the README and FAQ are the only privacy statements read."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers running opencode, pi or another OpenAI-compatible agent** on a local model who want to experiment with learning from their own corrections.",
          "**Owners of Apple silicon or an NVIDIA GPU** with enough memory to train beside a model server.",
          "**People comfortable with alpha software** who can read the hardware table and undo a version."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Whether it improves a model.** The maker's check is not a benchmark and was not reproduced.",
          "**AMD and Windows setups.** The README lists end-to-end tests on Apple silicon and NVIDIA only.",
          "**Training time.** The hardware page shows 2 to 4.5 hours per full Deep Dream on rented machines; times on your hardware were not measured.",
          "**Network behaviour.** The no-telemetry statement was not tested.",
          "**Plan terms.** Whether using a Claude Code or Codex login for Frontier distillation fits your plan's terms is for you to read; the FAQ itself says the plan's terms apply."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Unsloth](/power-local-llm/unsloth-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / Apache-2.0 core, AGPL-3.0 Studio UI",
            "Key difference": "Fine-tuning for LLMs, diffusion, TTS and embedding models"
          },
          {
            "App": "[Axolotl](/power-local-llm/axolotl-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / Apache-2.0",
            "Key difference": "Fine-tune and post-train models on your own GPUs from a YAML file"
          },
          {
            "App": "[LLaMA-Factory](/power-local-llm/llama-factory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / Apache-2.0",
            "Key difference": "Fine-tune 100+ open LLMs with a web UI or CLI"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against Songe."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Songe free?",
            "a": "Yes, Songe is open source under the Apache-2.0 licence. Frontier distillation is optional and off by default; a cloud model or a coding-agent plan you connect is billed or limited by its own provider."
          },
          {
            "q": "Does Songe work with cloud models like Claude?",
            "a": "Not as the model it trains. The FAQ says the model your agent talks to through Songe must run on a local server such as LM Studio, vLLM, Ollama, llama.cpp or mlx-lm."
          },
          {
            "q": "How long does a Deep Dream take?",
            "a": "The README says a Quick Dream takes a few minutes and a Deep Dream an hour or more. The hardware page lists 2 to 4.5 hours for six full runs on rented machines."
          },
          {
            "q": "Can I undo what it learned?",
            "a": "Yes per the README: songe undo goes back one version, and songe forget deletes recorded conversations while learned versions stay."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Songe is a young, free and open-source attempt to let a local model learn from how you work, with a check before any new version is used and an undo. The decisive points are its alpha status, the hours a Deep Dream takes, the measured table where the check refused five of six runs, the Apple silicon or NVIDIA hardware, and the recording of your conversations. Whether it makes a model better was not tested here. Try it only on a setup where you can undo a version."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Songe page](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[Hardware page](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[PyPI listing](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Unsloth](/power-local-llm/unsloth-review) — fine-tuning for LLMs, diffusion, TTS and embedding models.",
          "[Axolotl](/power-local-llm/axolotl-review) — fine-tuning from a YAML file.",
          "[LLaMA-Factory](/power-local-llm/llama-factory-review) — fine-tuning with a web UI or CLI.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Songe: Its Own Check Refused 5 of 6 Measured Dreams",
      "description": "Songe review: free Apache-2.0 engine that tunes your local model while idle. Its hardware page shows the check refused five of six full Deep Dreams. Alpha.",
      "url": "https://www.promptquorum.com/power-local-llm/songe-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "Songe"
        },
        {
          "@type": "Thing",
          "name": "LoRA fine-tuning"
        },
        {
          "@type": "Thing",
          "name": "Local LLM"
        },
        {
          "@type": "Thing",
          "name": "OpenAI-compatible proxy"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/songe-review"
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
          "name": "Songe Review",
          "item": "https://www.promptquorum.com/power-local-llm/songe-review"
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
    "title": "Songe: Der eigene Check lehnte 5 von 6 Dreams ab",
    "seoTitle": "Songe: Der eigene Check lehnte 5 von 6 Dreams ab",
    "intro": "Songe ist eine kostenlose Engine unter Apache-2.0 von Sous Labs, die zwischen Ihrem Coding-Agenten und Ihrem lokalen Modellserver sitzt, das Geschehen aufzeichnet und einen LoRA-Adapter für das Modell feintunt, solange der Agent ruht. Die [Songe-Seite](https://souslabs.ai/songe) stellt kontinuierliches Lernen auf dem eigenen Rechner voran. Weniger prominent ist, was die [Hardware-Seite](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) des Herstellers festhält: In fünf von sechs aufgeführten vollständigen Deep-Dream-Läufen lehnte der eingebaute Check die neue Version ab, eine wurde übernommen. Grundlage sind die Songe-Seite, README, FAQ, Hardware-Seite und der PyPI-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat Songe weder installiert noch getestet.",
    "metaDescription": "Songe im Überblick: kostenlose Apache-2.0-Engine, die Ihr lokales Modell im Leerlauf feintunt. Der Check lehnte fünf von sechs Deep Dreams ab. Alpha.",
    "twitterDescription": "Songe im Überblick: kostenlose Engine, die ein lokales Modell aus Agenten-Gesprächen feintunt. Hardware, Aufzeichnung, Alpha-Status und offene Punkte.",
    "audience": "Entwickler, die Coding-Agenten mit lokalen Modellen nutzen und wissen wollen, was Songe aufzeichnet, welche Hardware es braucht, wie lange ein Deep Dream dauert und was seine eigenen Unterlagen offenlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Songe Überblick",
    "targetKeywords": [
      "songe review",
      "songe sous labs",
      "kontinuierliches lernen lokales llm",
      "lora feintuning lokaler agent",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe (Alpha, Version 0.1.0a17 auf PyPI, Code auf main am 25. Dezember 2026 aktualisiert) ist ein kostenloser Open-Source-Proxy, der Ihre Agenten-Gespräche aufzeichnet und im Leerlauf einen LoRA-Adapter für Ihr lokales Modell feintunt.** **Laut eigener Hardware-Seite lehnte der eingebaute Check die neue Version in fünf von sechs vollständigen Deep-Dream-Läufen ab; behandeln Sie es als Experiment.**",
    "quickAnswerTop": {
      "de": {
        "question": "Verbessert Songe mein lokales Modell wirklich?",
        "answer": "Laut Hersteller wird eine neue Version nur genutzt, wenn sie die bisherige an Momenten aus Ihren eigenen Gesprächen schlägt. Die Hardware-Seite listet sechs vollständige Deep-Dream-Läufe: Der Check lehnte die neue Version in fünf ab und übernahm sie in einem. Bei einer Ablehnung ändert sich nichts. Songe ist als Alpha gekennzeichnet; Ergebnisse dürften schwanken.",
        "bullets": [
          "Kostenlos unter Apache-2.0; laut Hersteller ohne Konto und ohne Telemetrie.",
          "Training braucht Apple Silicon oder eine NVIDIA- oder AMD-GPU; ohne diese leitet Songe nur durch und zeichnet auf.",
          "Es zeichnet Ihre Agenten-Gespräche standardmäßig auf; ein Chat kann per Header oder #nolearn aussteigen."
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
        "label": "Was ist Songe?",
        "anchor": "what-is-songe"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Songe ist eine kostenlose Open-Source-Engine, die aus Ihren Gesprächen mit einem lokalen Modell lernt und dieses Modell feintunt, solange der Agent ruht."
          },
          {
            "type": "plain-terms",
            "text": "Sie arbeitet als OpenAI-kompatibler Proxy zwischen Agent und Modellserver, macht aus Korrekturen Lektionen, trainiert einen kleinen LoRA-Adapter und nutzt ihn nur, wenn ein Check ihn für besser hält."
          }
        ],
        "items": [
          "Status: Alpha; Version 0.1.0a17 wurde am 1. Dezember 2026 auf PyPI hochgeladen, der Code auf main am 25. Dezember 2026 aktualisiert.",
          "Lizenz und Preis: Apache-2.0, kostenlos; die optionale Frontier-Distillation nutzt ein Cloud-Modell Ihrer Wahl.",
          "Hardware: Training auf Apple Silicon, NVIDIA- oder AMD-GPUs; das README nennt End-to-End-Tests nur für Apple Silicon und NVIDIA.",
          "Daten: Gespräche werden standardmäßig lokal aufgezeichnet; laut Hersteller gibt es kein Konto und keine Telemetrie.",
          "Hersteller: Sous Labs, Inc.; auf der Website fand sich keine Datenschutzerklärung und kein Impressum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die Songe-Seite, README, FAQ, Hardware-Seite und der PyPI-Eintrag. PromptQuorum hat Songe weder installiert noch ausgeführt oder gemessen; ob es ein Modell verbessert, ist nicht beurteilt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Songe installieren",
        "content": "**Lesen Sie vor der Installation die Hardware-Seite und das Aufzeichnungsverhalten, denn Songe ändert Agenten-Einstellungen und startet einen Hintergrunddienst.**",
        "items": [
          "Auf der Songe-Seite nicht vorangestellt: Die [Hardware-Seite](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) des Herstellers listet sechs vollständige Deep-Dream-Läufe von je etwa 2 bis 4,5 Stunden; der Check lehnte die neue Version in fünf ab und übernahm sie in einem.",
          "Bekannte Grenze: Laut [README](https://github.com/sous-labs/songe#readme) braucht das Training Apple Silicon oder eine NVIDIA- oder AMD-GPU; End-to-End-Tests sind nur für Apple Silicon und NVIDIA genannt; ohne unterstützte GPU leitet Songe nur durch und zeichnet auf.",
          "Vorsicht: Laut [README](https://github.com/sous-labs/songe#readme) richtet `songe init` einen Hintergrunddienst beim Login, einen Provider-Eintrag in opencode und pi (mit Sicherung) und einen songe-Ordner im Modellordner von LM Studio ein.",
          "Alternativen: [Unsloth](/de/power-local-llm/unsloth-review), [Axolotl](/de/power-local-llm/axolotl-review) und [LLaMA-Factory](/de/power-local-llm/llama-factory-review) tunen Modelle, die Sie ihnen vorgeben, statt aus Agenten-Gesprächen zu lernen.",
          "Was diese Seite ergänzt: die gemessenen Ergebnisse, Hardwaregrenzen und was aufgezeichnet wird, an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Songe nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "Was ist Songe?",
        "content": [
          "**Songe ist ein Proxy und Trainings-Engine für das Modell, das Sie ohnehin lokal betreiben: Ihr Agent spricht mit Songe, Songe mit Ihrem Modellserver.** Laut [README](https://github.com/sous-labs/songe#readme) zeichnet es das Gespräch auf, liest es auf Lektionen wie Korrekturen und Werkzeugfehler, schreibt Übungsszenen, trainiert per Selbstdestillation einen LoRA-Adapter und liefert das Ergebnis nur aus, wenn es einen Check an Ihren eigenen Gesprächen gewinnt.",
          "Es steht unter Apache-2.0 auf [sous-labs/songe](https://github.com/sous-labs/songe) und stammt von Sous Labs, Inc. README und [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) nennen es Alpha; das Repository entstand im November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Songe lässt sich mit Homebrew, uv oder pipx installieren; die Befehle stehen auf der [Songe-Seite](https://souslabs.ai/songe) und im [PyPI-Eintrag](https://pypi.org/project/songe/).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS (Homebrew)",
            "So bekommen Sie es": "brew tap sous-labs/tap, dann brew install songe, dann songe init"
          },
          {
            "Option": "Jedes System (uv oder pipx)",
            "So bekommen Sie es": "uv tool install songe oder pipx install songe, Python 3.11 oder neuer, dann songe init"
          },
          {
            "Option": "Modellserver",
            "So bekommen Sie es": "LM Studio, vLLM, Ollama, llama.cpp oder mlx-lm; llama-server muss separat installiert sein"
          },
          {
            "Option": "Trainings-Hardware",
            "So bekommen Sie es": "Apple Silicon (MLX), NVIDIA (CUDA) oder AMD (ROCm unter Linux); sonst nur aufzeichnen und durchleiten"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "Option": "Paket",
            "So bekommen Sie es": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "Geprüfte Version: 0.1.0a17, am 1. Dezember 2026 auf PyPI hochgeladen; der Code auf main wurde am 25. Dezember 2026 aktualisiert, das ist das jüngste Upstream-Update zum Prüfzeitpunkt. GitHub führt keine Releases, nur Tags. Ohne unterstützten Beschleuniger leitet Songe nur durch und zeichnet auf."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Alle Punkte stammen aus dem [README](https://github.com/sous-labs/songe#readme) oder der [FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md); keiner wurde getestet.**"
        ],
        "items": [
          "**Quick Dream.** Ergänzt die Anweisungen des Modells in wenigen Minuten um Ihre genannten Vorlieben; jede Vorliebe lässt sich entfernen.",
          "**Deep Dream.** Trainiert einen LoRA-Adapter auf Übungsszenen aus Ihren Lektionen; dauert eine Stunde oder mehr.",
          "**Check vor der Nutzung.** Die neue Version wird nur genutzt, wenn sie mehr Momente Ihrer Gespräche gewinnt als verliert.",
          "**Rückgängig und Kontrolle.** Eine Version zurück, pausieren, aufgezeichnete Gespräche vergessen oder ein Dashboard im Browser öffnen.",
          "**Läuft im Leerlauf.** Startet nur, wenn der Agent ruht, Speicher frei ist und der Akku passt.",
          "**Optionale Frontier-Distillation.** Standardmäßig aus; ein Cloud-Modell Ihrer Wahl schreibt Referenzantworten und bewertet, mit Schwärzung und nächtlichem Budget."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README bleiben Gespräche und Training auf Ihrem Rechner, ohne Konto und ohne Telemetrie, solange Sie die Frontier-Distillation nicht einschalten.** Songe zeichnet Ihre Agenten-Gespräche standardmäßig auf; ein Chat kann per Header X-Songe-Learn: off oder #nolearn aussteigen, und songe forget löscht aufgezeichnete Gespräche und daraus gelesene Vorlieben, gelernte Versionen bleiben. Bei eingeschalteter Frontier-Distillation verarbeitet ein Cloud-Modell Ihrer Wahl oder Ihr Claude-Code- oder Codex-Login Material; laut FAQ gelten dann die Bedingungen dieses Tarifs zu automatisierter Nutzung und zum Training anderer Modelle, und Codex kann Dateien lesen, wobei das Gelesene ohne Schwärzung an OpenAI geht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Auf souslabs.ai fand sich weder eine Datenschutzerklärung noch ein Impressum; README und FAQ sind die einzigen gelesenen Aussagen zum Datenschutz."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Entwickler mit opencode, pi oder einem anderen OpenAI-kompatiblen Agenten** auf einem lokalen Modell, die mit Lernen aus eigenen Korrekturen experimentieren möchten.",
          "**Besitzer von Apple Silicon oder einer NVIDIA-GPU** mit genug Speicher, um neben einem Modellserver zu trainieren.",
          "**Wer mit Alpha-Software zurechtkommt**, die Hardware-Tabelle lesen und eine Version rückgängig machen kann."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Ob es ein Modell verbessert.** Der Check des Herstellers ist kein Benchmark und wurde nicht nachgestellt.",
          "**AMD- und Windows-Setups.** Das README nennt End-to-End-Tests nur für Apple Silicon und NVIDIA.",
          "**Trainingsdauer.** Die Hardware-Seite zeigt 2 bis 4,5 Stunden je vollständigem Deep Dream auf gemieteten Maschinen; Zeiten auf Ihrer Hardware wurden nicht gemessen.",
          "**Netzwerkverhalten.** Die Aussage zu fehlender Telemetrie wurde nicht getestet.",
          "**Tarifbedingungen.** Ob ein Claude-Code- oder Codex-Login für die Frontier-Distillation zu Ihren Tarifbedingungen passt, müssen Sie selbst lesen; die FAQ sagt, dass diese Bedingungen gelten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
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
            "Preis / Lizenz": "Kostenlos / Apache-2.0 (Kern), AGPL-3.0 (Studio-Oberfläche)",
            "Wichtigster Unterschied": "Feintuning für LLMs, Diffusions-, TTS- und Embedding-Modelle"
          },
          {
            "App": "[Axolotl](/de/power-local-llm/axolotl-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Modelle auf eigenen GPUs per YAML-Datei feintunen und nachtrainieren"
          },
          {
            "App": "[LLaMA-Factory](/de/power-local-llm/llama-factory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Über 100 offene LLMs per Weboberfläche oder CLI feintunen"
          }
        ],
        "note": "Aktuelle Plattformen, Preis und Lizenz prüfen Sie auf der Seite des jeweiligen Projekts. Keines wurde gegen Songe getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Songe kostenlos?",
            "a": "Ja, Songe ist Open Source unter Apache-2.0. Die Frontier-Distillation ist optional und standardmäßig aus; ein Cloud-Modell oder ein Coding-Agent-Tarif, den Sie anbinden, wird von dessen Anbieter berechnet oder begrenzt."
          },
          {
            "q": "Funktioniert Songe mit Cloud-Modellen wie Claude?",
            "a": "Nicht als Modell, das es trainiert. Laut FAQ muss das Modell, mit dem Ihr Agent über Songe spricht, auf einem lokalen Server wie LM Studio, vLLM, Ollama, llama.cpp oder mlx-lm laufen."
          },
          {
            "q": "Wie lange dauert ein Deep Dream?",
            "a": "Laut README dauert ein Quick Dream einige Minuten und ein Deep Dream eine Stunde oder mehr. Die Hardware-Seite nennt 2 bis 4,5 Stunden für sechs vollständige Läufe auf gemieteten Maschinen."
          },
          {
            "q": "Kann ich Gelerntes rückgängig machen?",
            "a": "Laut README ja: songe undo geht eine Version zurück, und songe forget löscht aufgezeichnete Gespräche, gelernte Versionen bleiben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Songe ist ein junger, kostenloser Open-Source-Versuch, ein lokales Modell aus Ihrer Arbeitsweise lernen zu lassen, mit einem Check vor jeder neuen Version und einer Rückgängig-Funktion. Entscheidend sind der Alpha-Status, die Stunden eines Deep Dreams, die gemessene Tabelle, in der der Check fünf von sechs Läufen ablehnte, die Hardware mit Apple Silicon oder NVIDIA und die Aufzeichnung Ihrer Gespräche. Ob es ein Modell besser macht, wurde hier nicht getestet. Probieren Sie es nur auf einem Setup, auf dem Sie eine Version rückgängig machen können."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Songe-Seite](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[Hardware-Seite](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[PyPI-Eintrag](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Unsloth](/de/power-local-llm/unsloth-review) — Feintuning für LLMs, Diffusions-, TTS- und Embedding-Modelle.",
          "[Axolotl](/de/power-local-llm/axolotl-review) — Feintuning per YAML-Datei.",
          "[LLaMA-Factory](/de/power-local-llm/llama-factory-review) — Feintuning mit Weboberfläche oder CLI.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "title": "Songe : son propre contrôle a refusé 5 Dreams sur 6",
    "seoTitle": "Songe : son propre contrôle a refusé 5 Dreams sur 6",
    "intro": "Songe est un moteur gratuit sous Apache-2.0, édité par Sous Labs, qui se place entre votre agent de code et votre serveur de modèle local, enregistre ce qui se passe et affine un adaptateur LoRA pour le modèle quand l’agent est inactif. La [page Songe](https://souslabs.ai/songe) met en avant l’apprentissage continu sur votre machine. Elle met moins en avant ce que la [page matériel](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) de l’éditeur consigne : sur six exécutions complètes de Deep Dream listées, le contrôle intégré a refusé la nouvelle version dans cinq cas, une a été retenue. Cet avis s’appuie sur la page Songe, le README, la FAQ, la page matériel et la fiche PyPI, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Songe.",
    "metaDescription": "Avis Songe : moteur gratuit Apache-2.0 qui affine votre modèle local au repos. Le contrôle a refusé cinq Deep Dreams sur six. Version alpha.",
    "twitterDescription": "Avis Songe : moteur gratuit qui affine un modèle local à partir des conversations de l’agent. Matériel, enregistrement, statut alpha et points ouverts.",
    "audience": "Développeurs qui font tourner des agents de code sur des modèles locaux et veulent savoir ce que Songe enregistre, quel matériel il exige, combien dure un Deep Dream et ce que ses propres documents laissent non prouvé.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Songe",
    "targetKeywords": [
      "avis songe",
      "songe sous labs",
      "apprentissage continu llm local",
      "fine-tuning lora agent local",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe (alpha, version 0.1.0a17 sur PyPI, code de la branche main mis à jour le 25 décembre 2026) est un proxy open source gratuit qui enregistre les conversations de votre agent et affine un adaptateur LoRA pour votre modèle local pendant que l’agent est inactif.** **Selon sa propre page matériel, le contrôle intégré a refusé la nouvelle version dans cinq exécutions complètes sur six : voyez-le comme une expérience.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Songe améliore-t-il vraiment mon modèle local ?",
        "answer": "Selon l’éditeur, une nouvelle version n’est utilisée que si elle bat celle en service sur des moments de vos propres conversations. La page matériel liste six exécutions complètes de Deep Dream : le contrôle a refusé la nouvelle version dans cinq cas et l’a retenue dans un. En cas de refus, rien ne change. Songe est annoncé en alpha ; les résultats varieront.",
        "bullets": [
          "Gratuit sous licence Apache-2.0 ; sans compte ni télémétrie, selon l’éditeur.",
          "L’entraînement exige Apple silicon ou un GPU NVIDIA ou AMD ; sans cela, Songe ne fait que relayer et enregistrer.",
          "Il enregistre par défaut les conversations de votre agent ; une discussion peut s’exclure avec l’en-tête ou #nolearn."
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
        "label": "Qu’est-ce que Songe ?",
        "anchor": "what-is-songe"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "Songe est un moteur open source gratuit qui apprend de vos conversations avec un modèle local et affine ce modèle pendant que l’agent est inactif."
          },
          {
            "type": "plain-terms",
            "text": "Il agit comme proxy compatible OpenAI entre votre agent et votre serveur de modèle, transforme les corrections en leçons, entraîne un petit adaptateur LoRA et ne l’utilise que si un contrôle le juge meilleur."
          }
        ],
        "items": [
          "Statut : alpha ; la version 0.1.0a17 a été publiée sur PyPI le 1er décembre 2026, et le code de main a été mis à jour le 25 décembre 2026.",
          "Licence et prix : Apache-2.0, gratuit ; la distillation Frontier facultative utilise un modèle cloud de votre choix.",
          "Matériel : entraînement sur Apple silicon, GPU NVIDIA ou AMD ; le README ne cite des tests de bout en bout que sur Apple silicon et NVIDIA.",
          "Données : les conversations sont enregistrées localement par défaut ; l’éditeur affirme qu’il n’y a ni compte ni télémétrie.",
          "Éditeur : Sous Labs, Inc. ; aucune politique de confidentialité ni mentions légales n’ont été trouvées sur le site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur la page Songe, le README, la FAQ, la page matériel et la fiche PyPI. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Songe ; l’amélioration éventuelle d’un modèle n’est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Songe",
        "content": "**Lisez la page matériel et le comportement d’enregistrement avant d’installer, car Songe modifie les réglages de l’agent et lance un service en arrière-plan.**",
        "items": [
          "Ce que la page Songe ne met pas en avant : la [page matériel](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) de l’éditeur liste six exécutions complètes de Deep Dream d’environ 2 à 4,5 heures chacune ; le contrôle a refusé la nouvelle version dans cinq cas et l’a retenue dans un.",
          "Limite connue : selon le [README](https://github.com/sous-labs/songe#readme), l’entraînement exige Apple silicon ou un GPU NVIDIA ou AMD, avec des tests de bout en bout cités seulement sur Apple silicon et NVIDIA ; sans GPU pris en charge, Songe ne fait que relayer et enregistrer.",
          "Prudence : selon le [README](https://github.com/sous-labs/songe#readme), `songe init` ajoute un service lancé à la connexion, une entrée de fournisseur dans opencode et pi (avec sauvegarde) et un dossier songe dans le dossier de modèles de LM Studio.",
          "Alternatives : [Unsloth](/fr/power-local-llm/unsloth-review), [Axolotl](/fr/power-local-llm/axolotl-review) et [LLaMA-Factory](/fr/power-local-llm/llama-factory-review) affinent les modèles que vous leur indiquez, au lieu d’apprendre des conversations d’un agent.",
          "Ce que cette page apporte : les résultats consignés, les limites matérielles et ce qui est enregistré, au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Songe."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "Qu’est-ce que Songe ?",
        "content": [
          "**Songe est un proxy et un moteur d’entraînement pour le modèle que vous faites déjà tourner en local : votre agent parle à Songe, Songe parle à votre serveur de modèle.** Selon le [README](https://github.com/sous-labs/songe#readme), il enregistre la conversation, la lit pour en tirer des leçons (corrections, erreurs d’outils), écrit des scènes d’entraînement, entraîne un adaptateur LoRA par auto-distillation et ne le sert que s’il remporte un contrôle sur vos propres conversations.",
          "Il est publié sous licence Apache-2.0 sur [sous-labs/songe](https://github.com/sous-labs/songe) par Sous Labs, Inc. Le README et la [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) le disent en alpha ; le dépôt a été créé en novembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Songe s’installe avec Homebrew, uv ou pipx ; les commandes figurent sur la [page Songe](https://souslabs.ai/songe) et la [fiche PyPI](https://pypi.org/project/songe/).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS (Homebrew)",
            "Comment l’obtenir": "brew tap sous-labs/tap, puis brew install songe, puis songe init"
          },
          {
            "Option": "Tout système (uv ou pipx)",
            "Comment l’obtenir": "uv tool install songe ou pipx install songe, Python 3.11 ou plus récent, puis songe init"
          },
          {
            "Option": "Serveurs de modèle",
            "Comment l’obtenir": "LM Studio, vLLM, Ollama, llama.cpp ou mlx-lm ; llama-server s’installe séparément"
          },
          {
            "Option": "Matériel d’entraînement",
            "Comment l’obtenir": "Apple silicon (MLX), NVIDIA (CUDA) ou AMD (ROCm sous Linux) ; sinon, simple relais et enregistrement"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "Option": "Paquet",
            "Comment l’obtenir": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "Version examinée : 0.1.0a17, publiée sur PyPI le 1er décembre 2026 ; le code de main a été mis à jour le 25 décembre 2026, soit la dernière mise à jour amont au moment de la vérification. GitHub n’affiche aucune version publiée, seulement des tags. Sans accélérateur pris en charge, Songe ne fait que relayer et enregistrer."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Chaque point vient du [README](https://github.com/sous-labs/songe#readme) ou de la [FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md) ; aucun n’a été testé.**"
        ],
        "items": [
          "**Quick Dream.** Ajoute vos préférences énoncées aux instructions du modèle en quelques minutes ; chaque préférence peut être retirée.",
          "**Deep Dream.** Entraîne un adaptateur LoRA sur des scènes écrites à partir de vos leçons ; dure une heure ou plus.",
          "**Un contrôle avant usage.** La nouvelle version n’est utilisée que si elle remporte plus de moments de vos conversations qu’elle n’en perd.",
          "**Annulation et contrôle.** Revenir d’une version, mettre en pause, oublier les conversations enregistrées ou ouvrir un tableau de bord dans le navigateur.",
          "**Fonctionne au repos.** Ne démarre que lorsque l’agent est calme, la mémoire libre et la batterie correcte.",
          "**Distillation Frontier facultative.** Désactivée par défaut ; un modèle cloud de votre choix écrit des réponses de référence et juge, avec masquage des secrets et budget nocturne."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le README, conversations et entraînement restent sur votre machine, sans compte ni télémétrie, sauf si vous activez la distillation Frontier.** Songe enregistre par défaut les conversations de votre agent ; une discussion peut s’exclure avec l’en-tête X-Songe-Learn: off ou #nolearn, et songe forget supprime les conversations enregistrées et les préférences qui en sont tirées, les versions apprises restent. Avec la distillation Frontier, un modèle cloud de votre choix, ou votre connexion Claude Code ou Codex, traite du contenu ; selon la FAQ, les conditions de cet abonnement sur l’usage automatisé et l’entraînement d’autres modèles s’appliquent, et Codex peut lire des fichiers, ce qu’il lit partant chez OpenAI sans masquage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. Aucune politique de confidentialité ni mentions légales n’ont été trouvées sur souslabs.ai ; le README et la FAQ sont les seules déclarations de confidentialité lues."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Développeurs avec opencode, pi ou un autre agent compatible OpenAI** sur un modèle local, qui veulent expérimenter l’apprentissage à partir de leurs corrections.",
          "**Propriétaires d’Apple silicon ou d’un GPU NVIDIA** avec assez de mémoire pour entraîner à côté d’un serveur de modèle.",
          "**Ceux qui acceptent un logiciel alpha**, savent lire le tableau matériel et annuler une version."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**L’amélioration d’un modèle.** Le contrôle de l’éditeur n’est pas un benchmark et n’a pas été reproduit.",
          "**Configurations AMD et Windows.** Le README ne cite des tests de bout en bout que sur Apple silicon et NVIDIA.",
          "**Durée d’entraînement.** La page matériel indique 2 à 4,5 heures par Deep Dream complet sur des machines louées ; les durées sur votre matériel n’ont pas été mesurées.",
          "**Comportement réseau.** L’affirmation d’absence de télémétrie n’a pas été testée.",
          "**Conditions de l’abonnement.** À vous de lire si l’usage d’une connexion Claude Code ou Codex pour la distillation Frontier convient à votre abonnement ; la FAQ dit que ces conditions s’appliquent."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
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
            "Prix / licence": "Gratuit / Apache-2.0 (cœur), AGPL-3.0 (interface Studio)",
            "Différence principale": "Affinage de LLM, de modèles de diffusion, de synthèse vocale et d’embeddings"
          },
          {
            "Application": "[Axolotl](/fr/power-local-llm/axolotl-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Affiner et post-entraîner des modèles sur vos GPU depuis un fichier YAML"
          },
          {
            "Application": "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Affiner plus de 100 LLM ouverts via une interface web ou la CLI"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence actuels sur la page de chaque projet. Aucun n’a été testé face à Songe."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Songe est-il gratuit ?",
            "a": "Oui, Songe est open source sous Apache-2.0. La distillation Frontier est facultative et désactivée par défaut ; un modèle cloud ou un abonnement d’agent de code que vous connectez est facturé ou limité par son fournisseur."
          },
          {
            "q": "Songe fonctionne-t-il avec des modèles cloud comme Claude ?",
            "a": "Pas comme modèle qu’il entraîne. Selon la FAQ, le modèle auquel votre agent parle via Songe doit tourner sur un serveur local comme LM Studio, vLLM, Ollama, llama.cpp ou mlx-lm."
          },
          {
            "q": "Combien de temps dure un Deep Dream ?",
            "a": "Selon le README, un Quick Dream dure quelques minutes et un Deep Dream une heure ou plus. La page matériel indique 2 à 4,5 heures pour six exécutions complètes sur des machines louées."
          },
          {
            "q": "Puis-je annuler ce qu’il a appris ?",
            "a": "Oui selon le README : songe undo revient d’une version, et songe forget supprime les conversations enregistrées, les versions apprises restent."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Songe est une tentative jeune, gratuite et open source de laisser un modèle local apprendre de votre façon de travailler, avec un contrôle avant toute nouvelle version et une annulation. Les points décisifs sont son statut alpha, les heures d’un Deep Dream, le tableau où le contrôle a refusé cinq exécutions sur six, le matériel Apple silicon ou NVIDIA et l’enregistrement de vos conversations. Rien n’a été testé ici sur l’amélioration d’un modèle. Essayez-le seulement sur une configuration où vous pouvez annuler une version."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page Songe](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[Page matériel](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[Fiche PyPI](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Unsloth](/fr/power-local-llm/unsloth-review) — affinage de LLM, de modèles de diffusion, de synthèse vocale et d’embeddings.",
          "[Axolotl](/fr/power-local-llm/axolotl-review) — affinage depuis un fichier YAML.",
          "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review) — affinage avec interface web ou CLI.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "title": "Songe: su propio control rechazó 5 de 6 Dreams medidos",
    "seoTitle": "Songe: su propio control rechazó 5 de 6 Dreams medidos",
    "intro": "Songe es un motor gratuito con licencia Apache-2.0 de Sous Labs que se sitúa entre tu agente de código y tu servidor de modelo local, registra lo ocurrido y ajusta un adaptador LoRA para el modelo mientras el agente está inactivo. La [página de Songe](https://souslabs.ai/songe) destaca el aprendizaje continuo en tu propio equipo. Destaca menos lo que anota la [página de hardware](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) del autor: en cinco de seis ejecuciones completas de Deep Dream listadas, el control integrado rechazó la nueva versión y una se adoptó. Esta reseña se basa en la página de Songe, el README, las preguntas frecuentes, la página de hardware y la ficha de PyPI, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Songe.",
    "metaDescription": "Reseña de Songe: motor gratuito Apache-2.0 que ajusta tu modelo local en reposo. Su página de hardware: el control rechazó cinco de seis Deep Dreams. Alfa.",
    "twitterDescription": "Reseña de Songe: motor gratuito que ajusta un modelo local con las conversaciones del agente. Hardware, qué registra, estado alfa y puntos abiertos.",
    "audience": "Desarrolladores que usan agentes de código con modelos locales y quieren saber qué registra Songe, qué hardware necesita, cuánto dura un Deep Dream y qué dejan sin demostrar sus propios documentos.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Songe",
    "targetKeywords": [
      "reseña songe",
      "songe sous labs",
      "aprendizaje continuo llm local",
      "ajuste lora agente local",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe (alfa, versión 0.1.0a17 en PyPI, código de main actualizado el 25 de diciembre de 2026) es un proxy de código abierto y gratuito que registra las conversaciones de tu agente y ajusta un adaptador LoRA para tu modelo local mientras el agente está inactivo.** **Según su propia página de hardware, el control integrado rechazó la nueva versión en cinco de seis ejecuciones completas de Deep Dream; trátalo como un experimento.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Songe mejora de verdad mi modelo local?",
        "answer": "Según el autor, una versión nueva solo se usa si supera a la vigente en momentos de tus propias conversaciones. La página de hardware lista seis ejecuciones completas de Deep Dream: el control rechazó la nueva versión en cinco y la adoptó en una. Si se rechaza, nada cambia. Songe se declara alfa, así que los resultados variarán.",
        "bullets": [
          "Gratis con licencia Apache-2.0; sin cuenta ni telemetría, según el autor.",
          "El entrenamiento necesita Apple silicon o una GPU NVIDIA o AMD; sin ellas, Songe solo hace de proxy y registra.",
          "Registra por defecto las conversaciones de tu agente; un chat puede excluirse con la cabecera o #nolearn."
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
        "label": "¿Qué es Songe?",
        "anchor": "what-is-songe"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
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
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Songe es un motor de código abierto y gratuito que aprende de tus conversaciones con un modelo local y ajusta ese modelo mientras el agente está inactivo."
          },
          {
            "type": "plain-terms",
            "text": "Actúa como proxy compatible con OpenAI entre tu agente y tu servidor de modelo, convierte correcciones en lecciones, entrena un pequeño adaptador LoRA y solo lo usa si un control lo considera mejor."
          }
        ],
        "items": [
          "Estado: alfa; la versión 0.1.0a17 se subió a PyPI el 1 de diciembre de 2026 y el código de main se actualizó el 25 de diciembre de 2026.",
          "Licencia y precio: Apache-2.0, gratis; la destilación Frontier opcional usa un modelo en la nube que elijas.",
          "Hardware: entrenamiento en Apple silicon, GPU NVIDIA o AMD; el README cita pruebas de extremo a extremo solo en Apple silicon y NVIDIA.",
          "Datos: las conversaciones se registran en local por defecto; el autor afirma que no hay cuenta ni telemetría.",
          "Autor: Sous Labs, Inc.; no se encontró política de privacidad ni aviso legal en el sitio web."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la página de Songe, el README, las preguntas frecuentes, la página de hardware y la ficha de PyPI. PromptQuorum no ha instalado, ejecutado ni medido Songe, por lo que no se evalúa si mejora un modelo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Songe",
        "content": "**Lee la página de hardware y cómo registra antes de instalar, porque Songe cambia ajustes del agente e inicia un servicio en segundo plano.**",
        "items": [
          "Lo que la página de Songe no destaca: la [página de hardware](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) del autor lista seis ejecuciones completas de Deep Dream de unas 2 a 4,5 horas cada una; el control rechazó la nueva versión en cinco y la adoptó en una.",
          "Límite conocido: según el [README](https://github.com/sous-labs/songe#readme), el entrenamiento necesita Apple silicon o una GPU NVIDIA o AMD, con pruebas de extremo a extremo citadas solo en Apple silicon y NVIDIA; sin GPU compatible, Songe solo hace de proxy y registra.",
          "Cuidado: según el [README](https://github.com/sous-labs/songe#readme), `songe init` añade un servicio que arranca al iniciar sesión, una entrada de proveedor en opencode y pi (con copia de seguridad) y una carpeta songe en la carpeta de modelos de LM Studio.",
          "Alternativas: [Unsloth](/es/power-local-llm/unsloth-review), [Axolotl](/es/power-local-llm/axolotl-review) y [LLaMA-Factory](/es/power-local-llm/llama-factory-review) ajustan los modelos que les indicas, en lugar de aprender de las conversaciones de un agente.",
          "Lo que añade esta página: los resultados registrados, los límites de hardware y lo que se graba, en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Songe."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "¿Qué es Songe?",
        "content": [
          "**Songe es un proxy y motor de entrenamiento para el modelo que ya ejecutas en local: tu agente habla con Songe y Songe con tu servidor de modelo.** Según el [README](https://github.com/sous-labs/songe#readme), registra la conversación, la lee en busca de lecciones como correcciones y errores de herramientas, escribe escenas de práctica, entrena un adaptador LoRA por autodestilación y lo sirve solo si gana un control sobre tus propias conversaciones.",
          "Se publica con licencia Apache-2.0 en [sous-labs/songe](https://github.com/sous-labs/songe) por Sous Labs, Inc. El README y la [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) lo describen como alfa; el repositorio se creó en noviembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Songe se instala con Homebrew, uv o pipx; los comandos están en la [página de Songe](https://souslabs.ai/songe) y la [ficha de PyPI](https://pypi.org/project/songe/).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS (Homebrew)",
            "Cómo conseguirlo": "brew tap sous-labs/tap, luego brew install songe y songe init"
          },
          {
            "Opción": "Cualquier sistema (uv o pipx)",
            "Cómo conseguirlo": "uv tool install songe o pipx install songe, Python 3.11 o posterior, luego songe init"
          },
          {
            "Opción": "Servidores de modelo",
            "Cómo conseguirlo": "LM Studio, vLLM, Ollama, llama.cpp o mlx-lm; llama-server se instala aparte"
          },
          {
            "Opción": "Hardware de entrenamiento",
            "Cómo conseguirlo": "Apple silicon (MLX), NVIDIA (CUDA) o AMD (ROCm en Linux); si no, solo proxy y registro"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "Opción": "Paquete",
            "Cómo conseguirlo": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "Versión revisada: 0.1.0a17, subida a PyPI el 1 de diciembre de 2026; el código de main se actualizó el 25 de diciembre de 2026, que es la última actualización del proyecto en el momento de la comprobación. GitHub no lista versiones publicadas, solo etiquetas. Sin un acelerador compatible, Songe solo hace de proxy y registra."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Todo lo que sigue procede del [README](https://github.com/sous-labs/songe#readme) o de las [preguntas frecuentes](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md); nada se ha probado.**"
        ],
        "items": [
          "**Quick Dream.** Añade tus preferencias declaradas a las instrucciones del modelo en pocos minutos; cada preferencia se puede quitar.",
          "**Deep Dream.** Entrena un adaptador LoRA con escenas de práctica escritas a partir de tus lecciones; dura una hora o más.",
          "**Un control antes del uso.** La versión nueva solo se usa si gana más momentos de tus conversaciones de los que pierde.",
          "**Deshacer y control.** Volver una versión atrás, pausar, olvidar las conversaciones registradas o abrir un panel en el navegador.",
          "**Funciona en reposo.** Solo arranca cuando el agente está en calma, hay memoria libre y la batería está bien.",
          "**Destilación Frontier opcional.** Desactivada por defecto; un modelo en la nube que elijas escribe respuestas de referencia y juzga, con ocultación de secretos y presupuesto nocturno."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, las conversaciones y el entrenamiento se quedan en tu equipo, sin cuenta ni telemetría, salvo que actives la destilación Frontier.** Songe registra por defecto las conversaciones de tu agente; un chat puede excluirse con la cabecera X-Songe-Learn: off o #nolearn, y songe forget borra las conversaciones registradas y las preferencias leídas de ellas, mientras las versiones aprendidas se quedan. Con la destilación Frontier activada, un modelo en la nube que elijas, o tu inicio de sesión de Claude Code o Codex, procesa material; según las preguntas frecuentes, se aplican las condiciones de ese plan sobre uso automatizado y entrenamiento de otros modelos, y Codex puede leer archivos, lo que lee va a OpenAI sin ocultación."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. No se encontró política de privacidad ni aviso legal en souslabs.ai, por lo que el README y las preguntas frecuentes son las únicas declaraciones de privacidad leídas."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores con opencode, pi u otro agente compatible con OpenAI** sobre un modelo local que quieran experimentar con aprender de sus correcciones.",
          "**Quien tiene Apple silicon o una GPU NVIDIA** con memoria suficiente para entrenar junto a un servidor de modelo.",
          "**Quien tolera el software en alfa**, sabe leer la tabla de hardware y deshacer una versión."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Si mejora un modelo.** El control del autor no es un benchmark y no se reprodujo.",
          "**Configuraciones con AMD y Windows.** El README cita pruebas de extremo a extremo solo en Apple silicon y NVIDIA.",
          "**Duración del entrenamiento.** La página de hardware muestra de 2 a 4,5 horas por Deep Dream completo en máquinas alquiladas; no se midieron tiempos en tu hardware.",
          "**Comportamiento de red.** No se probó la afirmación de que no hay telemetría.",
          "**Condiciones del plan.** Si usar un inicio de sesión de Claude Code o Codex para la destilación Frontier encaja con tu plan lo debes leer tú; las preguntas frecuentes dicen que esas condiciones se aplican."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Unsloth](/es/power-local-llm/unsloth-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0 (núcleo), AGPL-3.0 (interfaz Studio)",
            "Diferencia principal": "Ajuste fino de LLM, modelos de difusión, voz y embeddings"
          },
          {
            "App": "[Axolotl](/es/power-local-llm/axolotl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Ajusta y postentrena modelos en tus GPU desde un archivo YAML"
          },
          {
            "App": "[LLaMA-Factory](/es/power-local-llm/llama-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Ajusta más de 100 LLM abiertos con interfaz web o CLI"
          }
        ],
        "note": "Consulta plataformas, precio y licencia actuales en la página de cada proyecto. Ninguno se probó frente a Songe."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Songe es gratis?",
            "a": "Sí, Songe es de código abierto con licencia Apache-2.0. La destilación Frontier es opcional y está desactivada por defecto; un modelo en la nube o un plan de agente de código que conectes lo factura o limita su propio proveedor."
          },
          {
            "q": "¿Songe funciona con modelos en la nube como Claude?",
            "a": "No como modelo que entrena. Según las preguntas frecuentes, el modelo con el que habla tu agente a través de Songe debe ejecutarse en un servidor local como LM Studio, vLLM, Ollama, llama.cpp o mlx-lm."
          },
          {
            "q": "¿Cuánto dura un Deep Dream?",
            "a": "Según el README, un Quick Dream dura unos minutos y un Deep Dream una hora o más. La página de hardware indica de 2 a 4,5 horas en seis ejecuciones completas en máquinas alquiladas."
          },
          {
            "q": "¿Puedo deshacer lo aprendido?",
            "a": "Sí según el README: songe undo vuelve una versión atrás y songe forget borra las conversaciones registradas, las versiones aprendidas se quedan."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Songe es un intento joven, gratuito y de código abierto de que un modelo local aprenda de tu forma de trabajar, con un control antes de usar cada versión nueva y la opción de deshacer. Lo decisivo es su estado alfa, las horas de un Deep Dream, la tabla medida en la que el control rechazó cinco de seis ejecuciones, el hardware Apple silicon o NVIDIA y el registro de tus conversaciones. Aquí no se probó si mejora un modelo. Pruébalo solo en una configuración donde puedas deshacer una versión."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de Songe](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[Página de hardware](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[Preguntas frecuentes](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[Ficha de PyPI](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Unsloth](/es/power-local-llm/unsloth-review) — ajuste fino de LLM, modelos de difusión, voz y embeddings.",
          "[Axolotl](/es/power-local-llm/axolotl-review) — ajuste fino desde un archivo YAML.",
          "[LLaMA-Factory](/es/power-local-llm/llama-factory-review) — ajuste fino con interfaz web o CLI.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "title": "Songe: a própria verificação recusou 5 de 6 Dreams",
    "seoTitle": "Songe: a própria verificação recusou 5 de 6 Dreams",
    "intro": "O Songe é um motor gratuito, com licença Apache-2.0, da Sous Labs que fica entre seu agente de código e seu servidor de modelo local, registra o que aconteceu e ajusta um adaptador LoRA para o modelo enquanto o agente está parado. A [página do Songe](https://souslabs.ai/songe) destaca o aprendizado contínuo na sua própria máquina. Destaca menos o que a [página de hardware](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) do autor registra: em cinco de seis execuções completas de Deep Dream listadas, a verificação integrada recusou a nova versão, e uma foi adotada. Esta análise se baseia na página do Songe, no README, nas perguntas frequentes, na página de hardware e na listagem do PyPI, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Songe.",
    "metaDescription": "Análise do Songe: motor gratuito Apache-2.0 que ajusta seu modelo local em repouso. A verificação recusou cinco de seis Deep Dreams. É alfa.",
    "twitterDescription": "Análise do Songe: motor gratuito que ajusta um modelo local com as conversas do agente. Hardware, o que registra, status alfa e pontos em aberto.",
    "audience": "Desenvolvedores que usam agentes de código com modelos locais e querem saber o que o Songe registra, que hardware exige, quanto dura um Deep Dream e o que os próprios documentos dele deixam sem prova.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Songe",
    "targetKeywords": [
      "análise songe",
      "songe sous labs",
      "aprendizado contínuo llm local",
      "ajuste lora agente local",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**O Songe (alfa, versão 0.1.0a17 no PyPI, código da main atualizado em 25 de dezembro de 2026) é um proxy de código aberto e gratuito que registra as conversas do seu agente e ajusta um adaptador LoRA para o seu modelo local enquanto o agente está parado.** **Segundo a própria página de hardware, a verificação integrada recusou a nova versão em cinco de seis execuções completas de Deep Dream; trate-o como um experimento.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Songe realmente melhora meu modelo local?",
        "answer": "Segundo o autor, uma versão nova só é usada se superar a atual em momentos das suas próprias conversas. A página de hardware lista seis execuções completas de Deep Dream: a verificação recusou a nova versão em cinco e a adotou em uma. Quando é recusada, nada muda. O Songe é rotulado como alfa, então os resultados variam.",
        "bullets": [
          "Gratuito sob a licença Apache-2.0; sem conta e sem telemetria, segundo o autor.",
          "O treinamento exige Apple silicon ou uma GPU NVIDIA ou AMD; sem isso, o Songe só repassa e registra.",
          "Ele registra por padrão as conversas do seu agente; um chat pode ficar de fora com o cabeçalho ou #nolearn."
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
        "label": "O que é o Songe?",
        "anchor": "what-is-songe"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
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
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Songe é um motor de código aberto e gratuito que aprende com suas conversas com um modelo local e ajusta esse modelo enquanto o agente está parado."
          },
          {
            "type": "plain-terms",
            "text": "Ele funciona como proxy compatível com OpenAI entre seu agente e seu servidor de modelo, transforma correções em lições, treina um pequeno adaptador LoRA e só o usa se uma verificação o considerar melhor."
          }
        ],
        "items": [
          "Status: alfa; a versão 0.1.0a17 foi enviada ao PyPI em 1 de dezembro de 2026 e o código da main foi atualizado em 25 de dezembro de 2026.",
          "Licença e preço: Apache-2.0, gratuito; a destilação Frontier opcional usa um modelo em nuvem de sua escolha.",
          "Hardware: treinamento em Apple silicon, GPUs NVIDIA ou AMD; o README cita testes de ponta a ponta só em Apple silicon e NVIDIA.",
          "Dados: as conversas são registradas localmente por padrão; o autor afirma que não há conta nem telemetria.",
          "Autor: Sous Labs, Inc.; nenhuma política de privacidade nem aviso legal foi encontrado no site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base na página do Songe, no README, nas perguntas frequentes, na página de hardware e na listagem do PyPI. A PromptQuorum não instalou, executou nem mediu o Songe, então não avalia se ele melhora um modelo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Songe",
        "content": "**Leia a página de hardware e como ele registra antes de instalar, porque o Songe altera configurações do agente e inicia um serviço em segundo plano.**",
        "items": [
          "O que a página do Songe não coloca em primeiro plano: a [página de hardware](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) do autor lista seis execuções completas de Deep Dream de cerca de 2 a 4,5 horas cada; a verificação recusou a nova versão em cinco e a adotou em uma.",
          "Limite conhecido: segundo o [README](https://github.com/sous-labs/songe#readme), o treinamento exige Apple silicon ou uma GPU NVIDIA ou AMD, com testes de ponta a ponta citados só em Apple silicon e NVIDIA; sem GPU compatível, o Songe só repassa e registra.",
          "Cuidado: segundo o [README](https://github.com/sous-labs/songe#readme), `songe init` adiciona um serviço iniciado no login, uma entrada de provedor no opencode e no pi (com backup) e uma pasta songe na pasta de modelos do LM Studio.",
          "Alternativas: [Unsloth](/pt/power-local-llm/unsloth-review), [Axolotl](/pt/power-local-llm/axolotl-review) e [LLaMA-Factory](/pt/power-local-llm/llama-factory-review) ajustam modelos que você indica, em vez de aprender com conversas de um agente.",
          "O que esta página acrescenta: os resultados registrados, os limites de hardware e o que é gravado, em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Songe."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "O que é o Songe?",
        "content": [
          "**O Songe é um proxy e motor de treinamento para o modelo que você já roda localmente: seu agente fala com o Songe, e o Songe com o seu servidor de modelo.** Segundo o [README](https://github.com/sous-labs/songe#readme), ele registra a conversa, a lê em busca de lições como correções e erros de ferramentas, escreve cenas de prática, treina um adaptador LoRA por autodestilação e só o serve se vencer uma verificação nas suas próprias conversas.",
          "Ele é publicado sob a licença Apache-2.0 em [sous-labs/songe](https://github.com/sous-labs/songe) pela Sous Labs, Inc. O README e o [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) o chamam de alfa; o repositório foi criado em novembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Songe se instala com Homebrew, uv ou pipx; os comandos estão na [página do Songe](https://souslabs.ai/songe) e na [listagem do PyPI](https://pypi.org/project/songe/).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS (Homebrew)",
            "Como obter": "brew tap sous-labs/tap, depois brew install songe e songe init"
          },
          {
            "Opção": "Qualquer sistema (uv ou pipx)",
            "Como obter": "uv tool install songe ou pipx install songe, Python 3.11 ou mais recente, depois songe init"
          },
          {
            "Opção": "Servidores de modelo",
            "Como obter": "LM Studio, vLLM, Ollama, llama.cpp ou mlx-lm; o llama-server é instalado à parte"
          },
          {
            "Opção": "Hardware de treinamento",
            "Como obter": "Apple silicon (MLX), NVIDIA (CUDA) ou AMD (ROCm no Linux); senão, só proxy e registro"
          },
          {
            "Opção": "Site",
            "Como obter": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "Opção": "Pacote",
            "Como obter": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "Versão analisada: 0.1.0a17, enviada ao PyPI em 1 de dezembro de 2026; o código da main foi atualizado em 25 de dezembro de 2026, a atualização mais recente do projeto na data da verificação. O GitHub não lista versões publicadas, só tags. Sem um acelerador compatível, o Songe só repassa e registra."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Tudo abaixo vem do [README](https://github.com/sous-labs/songe#readme) ou das [perguntas frequentes](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md); nada foi testado.**"
        ],
        "items": [
          "**Quick Dream.** Acrescenta suas preferências declaradas às instruções do modelo em poucos minutos; cada preferência pode ser removida.",
          "**Deep Dream.** Treina um adaptador LoRA com cenas de prática escritas a partir das suas lições; leva uma hora ou mais.",
          "**Uma verificação antes do uso.** A nova versão só é usada se vencer mais momentos das suas conversas do que perder.",
          "**Desfazer e controle.** Voltar uma versão, pausar, esquecer as conversas registradas ou abrir um painel no navegador.",
          "**Roda em repouso.** Só inicia quando o agente está quieto, há memória livre e a bateria está bem.",
          "**Destilação Frontier opcional.** Desligada por padrão; um modelo em nuvem de sua escolha escreve respostas de referência e julga, com ocultação de segredos e orçamento noturno."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, conversas e treinamento ficam na sua máquina, sem conta e sem telemetria, a menos que você ligue a destilação Frontier.** O Songe registra por padrão as conversas do seu agente; um chat pode ficar de fora com o cabeçalho X-Songe-Learn: off ou #nolearn, e songe forget apaga as conversas registradas e as preferências lidas delas, enquanto as versões aprendidas permanecem. Com a destilação Frontier ligada, um modelo em nuvem de sua escolha, ou seu login do Claude Code ou Codex, processa material; segundo as perguntas frequentes, valem os termos desse plano sobre uso automatizado e treinamento de outros modelos, e o Codex pode ler arquivos, e o que ele lê vai à OpenAI sem ocultação."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. Nenhuma política de privacidade nem aviso legal foi encontrado em souslabs.ai, então o README e as perguntas frequentes são as únicas declarações de privacidade lidas."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores com opencode, pi ou outro agente compatível com OpenAI** em um modelo local que queiram experimentar aprender com suas correções.",
          "**Donos de Apple silicon ou de uma GPU NVIDIA** com memória suficiente para treinar ao lado de um servidor de modelo.",
          "**Quem aceita software em alfa**, sabe ler a tabela de hardware e desfazer uma versão."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Se melhora um modelo.** A verificação do autor não é um benchmark e não foi reproduzida.",
          "**Configurações com AMD e Windows.** O README cita testes de ponta a ponta só em Apple silicon e NVIDIA.",
          "**Duração do treinamento.** A página de hardware mostra de 2 a 4,5 horas por Deep Dream completo em máquinas alugadas; os tempos no seu hardware não foram medidos.",
          "**Comportamento de rede.** A afirmação de ausência de telemetria não foi testada.",
          "**Termos do plano.** Se usar um login do Claude Code ou Codex na destilação Frontier combina com seu plano, é você quem deve ler; as perguntas frequentes dizem que esses termos valem."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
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
            "Preço / licença": "Gratuito / Apache-2.0 (núcleo), AGPL-3.0 (interface Studio)",
            "Principal diferença": "Ajuste fino de LLMs, modelos de difusão, voz e embeddings"
          },
          {
            "App": "[Axolotl](/pt/power-local-llm/axolotl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / Apache-2.0",
            "Principal diferença": "Ajusta e pós-treina modelos nas suas GPUs a partir de um arquivo YAML"
          },
          {
            "App": "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / Apache-2.0",
            "Principal diferença": "Ajusta mais de 100 LLMs abertos com interface web ou CLI"
          }
        ],
        "note": "Confira plataformas, preço e licença atuais na página de cada projeto. Nenhum foi testado contra o Songe."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Songe é gratuito?",
            "a": "Sim, o Songe é de código aberto sob a licença Apache-2.0. A destilação Frontier é opcional e vem desligada; um modelo em nuvem ou plano de agente de código que você conectar é cobrado ou limitado pelo próprio provedor."
          },
          {
            "q": "O Songe funciona com modelos em nuvem como o Claude?",
            "a": "Não como modelo que ele treina. Segundo as perguntas frequentes, o modelo com que seu agente fala via Songe precisa rodar em um servidor local como LM Studio, vLLM, Ollama, llama.cpp ou mlx-lm."
          },
          {
            "q": "Quanto dura um Deep Dream?",
            "a": "Segundo o README, um Quick Dream leva alguns minutos e um Deep Dream uma hora ou mais. A página de hardware indica de 2 a 4,5 horas em seis execuções completas em máquinas alugadas."
          },
          {
            "q": "Posso desfazer o que ele aprendeu?",
            "a": "Sim, segundo o README: songe undo volta uma versão e songe forget apaga as conversas registradas, as versões aprendidas permanecem."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Songe é uma tentativa jovem, gratuita e de código aberto de deixar um modelo local aprender com o seu jeito de trabalhar, com uma verificação antes de cada nova versão e a opção de desfazer. O decisivo é o status alfa, as horas de um Deep Dream, a tabela medida em que a verificação recusou cinco de seis execuções, o hardware Apple silicon ou NVIDIA e o registro das suas conversas. Se ele melhora um modelo não foi testado aqui. Experimente só em uma configuração em que você possa desfazer uma versão."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do Songe](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[Página de hardware](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[Perguntas frequentes](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[Listagem do PyPI](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Unsloth](/pt/power-local-llm/unsloth-review) — ajuste fino de LLMs, modelos de difusão, voz e embeddings.",
          "[Axolotl](/pt/power-local-llm/axolotl-review) — ajuste fino a partir de um arquivo YAML.",
          "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review) — ajuste fino com interface web ou CLI.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "title": "Songe：自前のチェックが測定済み6回中5回を却下",
    "seoTitle": "Songe：自前のチェックが測定済み6回中5回を却下",
    "intro": "Songeは、Sous LabsがApache-2.0で公開する無料のエンジンで、コーディングエージェントとローカルのモデルサーバーの間に入り、やり取りを記録して、エージェントが待機している間にモデル用のLoRAアダプターを微調整します。[Songeのページ](https://souslabs.ai/songe)は自分のマシン上での継続学習を前面に出していますが、提供元の[ハードウェアのページ](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)に記された結果にはあまり触れていません。掲載された6回の完全なDeep Dreamのうち5回で、内蔵のチェックが新しいバージョンを却下し、採用されたのは1回です。このレビューは、Songeのページ、README、FAQ、ハードウェアのページ、PyPIの掲載を2026年12月25日に確認した内容に基づきます。PromptQuorumはSongeをインストールしても試用してもいません。",
    "metaDescription": "Songeレビュー：待機中にローカルモデルを微調整する無料のApache-2.0エンジン。ハードウェアのページでは完全なDeep Dream6回中5回をチェックが却下。アルファ版。",
    "twitterDescription": "Songeレビュー：エージェントの会話からローカルモデルを微調整する無料エンジン。必要な環境、記録される内容、アルファ版の状態、未確認点。",
    "audience": "ローカルモデルでコーディングエージェントを使い、Songeが何を記録し、どんなハードウェアが必要で、Deep Dreamにどれだけかかり、公式資料が何を未確認のままにしているかを知りたい開発者。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Songe レビュー",
    "targetKeywords": [
      "songe レビュー",
      "songe sous labs",
      "継続学習 ローカル llm",
      "lora 微調整 ローカル エージェント",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe（アルファ版、PyPIはバージョン0.1.0a17、mainのコードは2026年12月25日更新）は、エージェントの会話を記録し、待機中にローカルモデル用のLoRAアダプターを微調整する無料のオープンソースのプロキシです。** **自前のハードウェアのページによると、内蔵のチェックは完全なDeep Dream6回中5回で新バージョンを却下しており、実験として扱ってください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Songeは本当にローカルモデルを良くしますか？",
        "answer": "提供元によると、新しいバージョンは、自分の会話の場面で現行のものを上回った場合にのみ使われます。ハードウェアのページには完全なDeep Dreamが6回載っており、チェックは5回で新バージョンを却下し、1回で採用しました。却下された場合は何も変わりません。Songeはアルファ版と明記されており、結果にはばらつきがあります。",
        "bullets": [
          "Apache-2.0で無料。提供元によるとアカウントもテレメトリーもありません。",
          "学習にはApple silicon、またはNVIDIAかAMDのGPUが必要で、なければ中継と記録だけを行います。",
          "エージェントの会話を既定で記録します。ヘッダーまたは#nolearnでそのチャットを除外できます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Songeとは",
        "anchor": "what-is-songe"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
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
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替アプリ",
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
            "text": "Songeは、ローカルモデルとの会話から学び、エージェントの待機中にそのモデルを微調整する、無料のオープンソースのエンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントとモデルサーバーの間でOpenAI互換のプロキシとして動き、訂正を教訓にして小さなLoRAアダプターを学習し、チェックで良いと判定された場合にだけ使います。"
          }
        ],
        "items": [
          "状態：アルファ版。バージョン0.1.0a17は2026年12月1日にPyPIへ公開され、mainのコードは2026年12月25日に更新されました。",
          "ライセンスと価格：Apache-2.0で無料。任意のFrontier蒸留は、自分で選んだクラウドモデルを使います。",
          "ハードウェア：学習はApple silicon、NVIDIAまたはAMDのGPU。READMEがエンドツーエンドで試したと書くのはApple siliconとNVIDIAのみです。",
          "データ：会話は既定でローカルに記録されます。提供元はアカウントもテレメトリーもないと述べています。",
          "提供元：Sous Labs, Inc.。ウェブサイトにプライバシーポリシーも運営者情報も見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Songeのページ、README、FAQ、ハードウェアのページ、PyPIの掲載に基づきます。PromptQuorumはSongeをインストール・実行・計測していないため、モデルが良くなるかどうかは評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Songeをインストールする前に",
        "content": "**Songeはエージェントの設定を変更し、バックグラウンドサービスを起動するため、インストール前にハードウェアのページと記録の仕組みを読んでください。**",
        "items": [
          "Songeのページが前面に出していない点：提供元の[ハードウェアのページ](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)には、各約2〜4.5時間の完全なDeep Dreamが6回載っており、チェックは5回で新バージョンを却下し、1回で採用しています。",
          "既知の制限：[README](https://github.com/sous-labs/songe#readme)によると、学習にはApple silicon、またはNVIDIAかAMDのGPUが必要で、エンドツーエンドの検証が書かれているのはApple siliconとNVIDIAのみです。対応GPUがなければ中継と記録だけを行います。",
          "注意点：[README](https://github.com/sous-labs/songe#readme)によると、`songe init`はログイン時に起動するバックグラウンドサービス、opencodeとpiへのプロバイダー項目（バックアップ付き）、LM Studioのモデルフォルダー内のsongeフォルダーを追加します。",
          "代替候補：[Unsloth](/ja/power-local-llm/unsloth-review)、[Axolotl](/ja/power-local-llm/axolotl-review)、[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)は、エージェントの会話から学ぶのではなく、指定したモデルを微調整します。",
          "このページで分かること：記録された結果、ハードウェアの制限、記録される内容を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはSongeをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-songe",
        "title": "Songeとは",
        "content": [
          "**Songeは、すでにローカルで動かしているモデルのためのプロキシ兼学習エンジンです。エージェントはSongeと、Songeはモデルサーバーと通信します。** [README](https://github.com/sous-labs/songe#readme)によると、会話を記録し、訂正やツールのエラーといった教訓を読み取り、練習用の場面を書き、自己蒸留でLoRAアダプターを学習し、自分の会話でのチェックに勝った場合にだけ提供します。",
          "Apache-2.0で[sous-labs/songe](https://github.com/sous-labs/songe)に公開されており、提供元はSous Labs, Inc.です。READMEと[ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md)はアルファ版としており、リポジトリは2026年11月に作成されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**SongeはHomebrew、uv、pipxでインストールでき、コマンドは[Songeのページ](https://souslabs.ai/songe)と[PyPIの掲載](https://pypi.org/project/songe/)にあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS（Homebrew）",
            "入手方法": "brew tap sous-labs/tap、brew install songe、songe init"
          },
          {
            "項目": "全OS（uvまたはpipx）",
            "入手方法": "uv tool install songeまたはpipx install songe（Python 3.11以降）、その後songe init"
          },
          {
            "項目": "モデルサーバー",
            "入手方法": "LM Studio、vLLM、Ollama、llama.cpp、mlx-lm。llama-serverは別途インストール"
          },
          {
            "項目": "学習用ハードウェア",
            "入手方法": "Apple silicon（MLX）、NVIDIA（CUDA）、AMD（LinuxのROCm）。なければ中継と記録のみ"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/sous-labs/songe)（Apache-2.0）"
          },
          {
            "項目": "パッケージ",
            "入手方法": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "確認したバージョン：0.1.0a17。2026年12月1日にPyPIへ公開されており、mainのコードは2026年12月25日に更新されています。これが確認時点で最新のアップストリーム更新です。GitHubにはリリースがなく、タグのみです。対応するアクセラレーターがなければ、Songeは中継と記録のみ行います。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下はすべて[README](https://github.com/sous-labs/songe#readme)または[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)の記載で、いずれも試していません。**"
        ],
        "items": [
          "**Quick Dream。** 自分が述べた好みを数分でモデルの指示に追加します。好みは個別に削除できます。",
          "**Deep Dream。** 教訓から書かれた練習場面でLoRAアダプターを学習します。1時間以上かかります。",
          "**使用前のチェック。** 新バージョンは、自分の会話の場面で負けるより勝つ数が多い場合にだけ使われます。",
          "**取り消しと制御。** 1つ前のバージョンに戻す、一時停止、記録した会話を削除、ブラウザーでダッシュボードを開く。",
          "**待機中に動作。** エージェントが静かで、メモリに余裕があり、バッテリーが十分なときだけ開始します。",
          "**任意のFrontier蒸留。** 既定ではオフ。選んだクラウドモデルが基準回答を書き判定します。秘密情報は伏せられ、夜間の予算があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEによると、Frontier蒸留をオンにしない限り、会話と学習は自分のマシンの中にとどまり、アカウントもテレメトリーもありません。** Songeはエージェントの会話を既定で記録します。X-Songe-Learn: offヘッダーまたは#nolearnでチャットを除外でき、songe forgetは記録した会話とそこから読み取った好みを削除しますが、学習済みバージョンは残ります。Frontier蒸留をオンにすると、選んだクラウドモデル、またはClaude CodeかCodexのログインが内容を処理します。FAQによると、そのプランの自動利用や他のモデルの学習に関する規約が適用され、Codexはファイルを読むことがあり、読んだ内容は伏せられずにOpenAIへ送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べていません。souslabs.aiではプライバシーポリシーも運営者情報のページも見つからず、READMEとFAQが読めた唯一のプライバシーに関する記述です。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**opencode、pi、またはOpenAI互換のエージェントをローカルモデルで使う開発者**で、自分の訂正から学ぶ仕組みを試したい方。",
          "**Apple siliconまたはNVIDIA GPUの持ち主**で、モデルサーバーと並行して学習できるメモリがある方。",
          "**アルファ版のソフトを許容できる人**で、ハードウェアの表を読み、バージョンを元に戻せる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**モデルが良くなるか。** 提供元のチェックはベンチマークではなく、再現していません。",
          "**AMDとWindowsの環境。** READMEがエンドツーエンドで試したと書くのはApple siliconとNVIDIAのみです。",
          "**学習時間。** ハードウェアのページは、レンタルしたマシンで完全なDeep Dream1回あたり2〜4.5時間と示しています。お使いの環境での時間は測っていません。",
          "**ネットワークの挙動。** テレメトリーがないという説明は検証していません。",
          "**プランの規約。** Frontier蒸留でClaude CodeやCodexのログインを使うことがプランの規約に合うかは各自で確認してください。FAQ自身も、その規約が適用されると述べています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0（コア）、AGPL-3.0（Studio UI）",
            "主な違い": "LLM、拡散モデル、音声合成、埋め込みモデルの微調整"
          },
          {
            "アプリ": "[Axolotl](/ja/power-local-llm/axolotl-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "YAMLファイルから自分のGPUでモデルを微調整・後学習"
          },
          {
            "アプリ": "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "100以上のオープンLLMをWeb UIまたはCLIで微調整"
          }
        ],
        "note": "最新の対応OS、価格、ライセンスは各プロジェクトの公式ページで確認してください。いずれもSongeとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Songeは無料ですか？",
            "a": "はい。SongeはApache-2.0のオープンソースです。Frontier蒸留は任意で既定はオフです。接続するクラウドモデルやコーディングエージェントのプランは、各提供元が課金または制限します。"
          },
          {
            "q": "SongeはClaudeのようなクラウドモデルで使えますか？",
            "a": "学習対象のモデルとしては使えません。FAQによると、エージェントがSonge経由で話すモデルは、LM Studio、vLLM、Ollama、llama.cpp、mlx-lmなどのローカルサーバーで動いている必要があります。"
          },
          {
            "q": "Deep Dreamにはどのくらいかかりますか？",
            "a": "READMEによるとQuick Dreamは数分、Deep Dreamは1時間以上です。ハードウェアのページは、レンタルしたマシンでの完全な6回の実行で2〜4.5時間と示しています。"
          },
          {
            "q": "学習したことを元に戻せますか？",
            "a": "READMEによれば可能です。songe undoで1つ前のバージョンに戻り、songe forgetは記録した会話を削除しますが、学習済みバージョンは残ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Songeは、使い方からローカルモデルに学ばせようとする新しい無料のオープンソースの試みで、新バージョンの使用前にチェックがあり、元に戻すこともできます。判断の要点は、アルファ版であること、Deep Dreamにかかる時間、チェックが6回中5回を却下した実測の表、Apple siliconかNVIDIAというハードウェア、そして会話が記録されることです。モデルが良くなるかどうかはここでは検証していません。バージョンを元に戻せる環境でのみ試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Songeのページ](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[ハードウェアのページ](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[PyPIの掲載](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Unsloth](/ja/power-local-llm/unsloth-review) — LLM、拡散モデル、音声合成、埋め込みモデルの微調整。",
          "[Axolotl](/ja/power-local-llm/axolotl-review) — YAMLファイルからの微調整。",
          "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review) — Web UIまたはCLIでの微調整。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "title": "Songe：自带检查拒绝了 6 次测量中的 5 次",
    "seoTitle": "Songe：自带检查拒绝了 6 次测量中的 5 次",
    "intro": "Songe 是 Sous Labs 以 Apache-2.0 发布的免费引擎，位于你的编码代理和本地模型服务器之间，记录发生的一切，并在代理空闲时为模型微调 LoRA 适配器。[Songe 页面](https://souslabs.ai/songe)主打在你自己机器上的持续学习，对开发方自己的[硬件页面](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)所记录的结果着墨较少：列出的 6 次完整 Deep Dream 中，内置检查在 5 次里拒绝了新版本，只有 1 次被采用。本评测依据 Songe 页面、README、FAQ、硬件页面和 PyPI 页面，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试过 Songe。",
    "metaDescription": "Songe 评测：在空闲时微调本地模型的免费 Apache-2.0 引擎。据其硬件页面，检查拒绝了 6 次完整 Deep Dream 中的 5 次，属 Alpha 版。",
    "twitterDescription": "Songe 评测：根据代理对话微调本地模型的免费引擎。硬件要求、记录内容、Alpha 状态和未证实之处。",
    "audience": "在本地模型上使用编码代理，想了解 Songe 记录什么、需要什么硬件、一次 Deep Dream 要多久，以及其自身文档留下哪些未证实内容的开发者。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Songe 评测",
    "targetKeywords": [
      "songe 评测",
      "songe sous labs",
      "持续学习 本地 llm",
      "lora 微调 本地 代理",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe（Alpha 版，PyPI 版本 0.1.0a17，main 分支代码于 2026年12月25日更新）是一个免费开源的代理，记录你的代理对话，并在代理空闲时为本地模型微调 LoRA 适配器。** **据其自己的硬件页面，内置检查在 6 次完整 Deep Dream 中的 5 次拒绝了新版本，请当作实验看待。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Songe 真的能改进我的本地模型吗？",
        "answer": "据开发方，新版本只有在你自己对话的场景中胜过当前版本才会被使用。硬件页面列出 6 次完整 Deep Dream：检查在 5 次里拒绝了新版本，在 1 次里采用。被拒绝时不会有任何改变。Songe 标明为 Alpha 版，结果会有波动。",
        "bullets": [
          "Apache-2.0 许可，免费；据开发方，无需账户、无遥测。",
          "训练需要 Apple 芯片或 NVIDIA、AMD GPU；没有时 Songe 只转发和记录。",
          "默认记录你的代理对话；单个聊天可用请求头或 #nolearn 排除。"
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
        "label": "什么是 Songe？",
        "anchor": "what-is-songe"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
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
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Songe 是一个免费开源引擎，从你与本地模型的对话中学习，并在代理空闲时微调该模型。"
          },
          {
            "type": "plain-terms",
            "text": "它作为兼容 OpenAI 的代理位于代理与模型服务器之间，把纠正变成教训，训练一个小的 LoRA 适配器，并且只有检查认为更好时才使用。"
          }
        ],
        "items": [
          "状态：Alpha 版；0.1.0a17 于 2026年12月1日上传到 PyPI，main 分支代码于 2026年12月25日更新。",
          "许可与价格：Apache-2.0，免费；可选的 Frontier 蒸馏使用你自己选择的云端模型。",
          "硬件：在 Apple 芯片、NVIDIA 或 AMD GPU 上训练；README 只提到在 Apple 芯片和 NVIDIA 上做过端到端测试。",
          "数据：对话默认在本地记录；开发方称无账户、无遥测。",
          "开发方：Sous Labs, Inc.；网站上未找到隐私政策或运营者信息页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 Songe 页面、README、FAQ、硬件页面和 PyPI 页面。PromptQuorum 未安装、运行或测量过 Songe，因此未评估它能否改进模型。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Songe 之前",
        "content": "**安装前请先阅读硬件页面和记录机制，因为 Songe 会修改代理设置并启动后台服务。**",
        "items": [
          "Songe 页面没有突出的一点：开发方的[硬件页面](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)列出 6 次完整 Deep Dream，每次约 2 至 4.5 小时；检查在 5 次里拒绝了新版本，在 1 次里采用。",
          "已知限制：据 [README](https://github.com/sous-labs/songe#readme)，训练需要 Apple 芯片或 NVIDIA、AMD GPU，端到端测试只提到 Apple 芯片和 NVIDIA；没有受支持的 GPU 时 Songe 只转发和记录。",
          "注意：据 [README](https://github.com/sous-labs/songe#readme)，`songe init` 会添加登录时启动的后台服务、在 opencode 和 pi 中添加提供方条目（带备份），并在 LM Studio 的模型文件夹里创建 songe 文件夹。",
          "替代方案：[Unsloth](/zh/power-local-llm/unsloth-review)、[Axolotl](/zh/power-local-llm/axolotl-review) 和 [LLaMA-Factory](/zh/power-local-llm/llama-factory-review) 微调你指定的模型，而不是从代理对话中学习。",
          "本页补充：把记录的结果、硬件限制和被记录的内容汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 Songe。"
      },
      "overview": {
        "id": "what-is-songe",
        "title": "什么是 Songe？",
        "content": [
          "**Songe 是为你已在本地运行的模型准备的代理和训练引擎：你的代理与 Songe 通信，Songe 再与你的模型服务器通信。** 据 [README](https://github.com/sous-labs/songe#readme)，它记录对话，从中读取纠正和工具错误等教训，编写练习场景，用自蒸馏训练 LoRA 适配器，并且只有在你自己对话上的检查中获胜才提供使用。",
          "它以 Apache-2.0 许可发布在 [sous-labs/songe](https://github.com/sous-labs/songe)，开发方是 Sous Labs, Inc.。README 和 [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) 称其为 Alpha 版；仓库创建于 2026年11月。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Songe 可用 Homebrew、uv 或 pipx 安装，命令见 [Songe 页面](https://souslabs.ai/songe)和 [PyPI 页面](https://pypi.org/project/songe/)。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS（Homebrew）",
            "获取方式": "brew tap sous-labs/tap，然后 brew install songe，再 songe init"
          },
          {
            "项目": "任意系统（uv 或 pipx）",
            "获取方式": "uv tool install songe 或 pipx install songe，需要 Python 3.11 或更高，然后 songe init"
          },
          {
            "项目": "模型服务器",
            "获取方式": "LM Studio、vLLM、Ollama、llama.cpp 或 mlx-lm；llama-server 需另行安装"
          },
          {
            "项目": "训练硬件",
            "获取方式": "Apple 芯片（MLX）、NVIDIA（CUDA）或 AMD（Linux 上的 ROCm）；否则只转发和记录"
          },
          {
            "项目": "网站",
            "获取方式": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/sous-labs/songe)（Apache-2.0）"
          },
          {
            "项目": "软件包",
            "获取方式": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "评测版本：0.1.0a17，2026年12月1日上传到 PyPI；main 分支代码于 2026年12月25日更新，是检查时的最新上游更新。GitHub 上没有发布版本，只有标签。没有受支持的加速器时，Songe 只转发和记录。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下内容均来自 [README](https://github.com/sous-labs/songe#readme) 或 [FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)，均未经测试。**"
        ],
        "items": [
          "**Quick Dream。** 几分钟内把你表述过的偏好加入模型的指令；每条偏好都可以删除。",
          "**Deep Dream。** 用根据你的教训编写的练习场景训练 LoRA 适配器；需要一小时或更久。",
          "**使用前的检查。** 新版本只有在你对话场景中胜多负少时才会被使用。",
          "**撤销与控制。** 回退一个版本、暂停、删除已记录的对话，或在浏览器中打开仪表盘。",
          "**空闲时运行。** 只在代理安静、内存空闲且电量充足时启动。",
          "**可选的 Frontier 蒸馏。** 默认关闭；由你选择的云端模型写参考答案并评判，会遮蔽密钥并设有夜间预算。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 README，除非你打开 Frontier 蒸馏，否则对话和训练都留在你的机器上，无需账户、无遥测。** Songe 默认记录你的代理对话；可用 X-Songe-Learn: off 请求头或 #nolearn 排除某个聊天，songe forget 会删除已记录的对话和由此读取的偏好，已学习的版本会保留。打开 Frontier 蒸馏后，你选择的云端模型，或你的 Claude Code、Codex 登录会处理内容；据 FAQ，适用该套餐关于自动化使用和训练其他模型的条款，且 Codex 可以读取文件，读取的内容不经遮蔽就会发给 OpenAI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发方的说明，不是审计结果。PromptQuorum 未检查网络流量。在 souslabs.ai 上没有找到隐私政策或运营者信息页面，README 和 FAQ 是读到的唯一隐私说明。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**在本地模型上使用 opencode、pi 或其他兼容 OpenAI 的代理的开发者**，想试验从自己的纠正中学习。",
          "**拥有 Apple 芯片或 NVIDIA GPU 的用户**，内存足以在模型服务器旁训练。",
          "**能接受 Alpha 版软件的人**，会看硬件表并能撤销版本。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**能否改进模型。** 开发方的检查不是基准测试，也未经复现。",
          "**AMD 和 Windows 环境。** README 只提到在 Apple 芯片和 NVIDIA 上做过端到端测试。",
          "**训练时长。** 硬件页面显示在租用机器上每次完整 Deep Dream 需 2 至 4.5 小时；你的硬件上的时间未测量。",
          "**网络行为。** “无遥测”的说法未经测试。",
          "**套餐条款。** 为 Frontier 蒸馏使用 Claude Code 或 Codex 登录是否符合你的套餐条款，需自行阅读；FAQ 自己也说明这些条款适用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache-2.0（核心）、AGPL-3.0（Studio 界面）",
            "主要区别": "LLM、扩散模型、语音合成和嵌入模型的微调"
          },
          {
            "应用": "[Axolotl](/zh/power-local-llm/axolotl-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "用 YAML 文件在自己的 GPU 上微调和后训练模型"
          },
          {
            "应用": "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "用网页界面或命令行微调 100 多个开源 LLM"
          }
        ],
        "note": "请在各项目官网核对最新的平台、价格和许可证。以上均未与 Songe 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Songe 免费吗？",
            "a": "是的，Songe 是 Apache-2.0 许可的开源软件。Frontier 蒸馏可选且默认关闭；你连接的云端模型或编码代理套餐由其提供方计费或限制。"
          },
          {
            "q": "Songe 能和 Claude 这样的云端模型一起用吗？",
            "a": "不能作为它训练的模型。据 FAQ，你的代理通过 Songe 对话的模型必须运行在本地服务器上，如 LM Studio、vLLM、Ollama、llama.cpp 或 mlx-lm。"
          },
          {
            "q": "一次 Deep Dream 要多久？",
            "a": "据 README，Quick Dream 需几分钟，Deep Dream 需一小时或更久。硬件页面显示在租用机器上 6 次完整运行需 2 至 4.5 小时。"
          },
          {
            "q": "我能撤销它学到的内容吗？",
            "a": "据 README 可以：songe undo 回退一个版本，songe forget 删除已记录的对话，已学习的版本会保留。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Songe 是一次年轻、免费、开源的尝试，让本地模型从你的工作方式中学习，使用新版本前有检查，也可以撤销。关键点在于：它是 Alpha 版、一次 Deep Dream 需要数小时、实测表中检查拒绝了 6 次中的 5 次、需要 Apple 芯片或 NVIDIA 硬件，以及你的对话会被记录。本文未测试它能否让模型变好。请只在能撤销版本的环境中尝试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Songe 页面](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[硬件页面](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[PyPI 页面](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Unsloth](/zh/power-local-llm/unsloth-review) — LLM、扩散模型、语音合成和嵌入模型的微调。",
          "[Axolotl](/zh/power-local-llm/axolotl-review) — 用 YAML 文件微调。",
          "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review) — 用网页界面或命令行微调。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "title": "Songe: فحصه الذاتي رفض 5 من 6 عمليات Dream مقاسة",
    "seoTitle": "Songe: فحصه الذاتي رفض 5 من 6 عمليات Dream مقاسة",
    "intro": "Songe محرّك مجاني بترخيص Apache-2.0 من Sous Labs يقع بين وكيل البرمجة لديك وخادم النموذج المحلي، ويسجّل ما يحدث ويضبط محوّل LoRA للنموذج بينما يكون الوكيل خاملًا. تبرز [صفحة Songe](https://souslabs.ai/songe) التعلّم المستمر على جهازك، وتبرز أقل ما تسجّله [صفحة العتاد](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) لدى المطوّر: في خمس من ست عمليات Deep Dream كاملة مدرجة رفض الفحص المدمج النسخة الجديدة، وتم اعتماد واحدة. تستند هذه المراجعة إلى صفحة Songe وREADME والأسئلة الشائعة وصفحة العتاد وصفحة PyPI كما اطُّلع عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Songe أو اختباره.",
    "metaDescription": "مراجعة Songe: محرّك مجاني بترخيص Apache-2.0 يضبط نموذجك المحلي في وقت الخمول. بحسب صفحة العتاد رفض الفحص خمسًا من ست عمليات Deep Dream. إصدار ألفا.",
    "twitterDescription": "مراجعة Songe: محرّك مجاني يضبط نموذجًا محليًا من محادثات الوكيل. متطلبات العتاد، وما يسجّله، وحالة ألفا، والنقاط المفتوحة.",
    "audience": "المطوّرون الذين يشغّلون وكلاء برمجة على نماذج محلية ويريدون معرفة ما يسجّله Songe، وما العتاد الذي يحتاجه، وكم تستغرق عملية Deep Dream، وما تتركه وثائقه نفسها دون إثبات.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Songe",
    "targetKeywords": [
      "مراجعة songe",
      "songe sous labs",
      "تعلم مستمر نموذج محلي",
      "ضبط lora وكيل محلي",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe (إصدار ألفا، النسخة 0.1.0a17 على PyPI، وشيفرة الفرع main حُدّثت في 25 ديسمبر 2026) وسيط مفتوح المصدر ومجاني يسجّل محادثات وكيلك ويضبط محوّل LoRA لنموذجك المحلي بينما يكون الوكيل خاملًا.** **بحسب صفحة العتاد الخاصة به، رفض الفحص المدمج النسخة الجديدة في خمس من ست عمليات Deep Dream كاملة، فتعامل معه كتجربة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحسّن Songe نموذجي المحلي فعلًا؟",
        "answer": "يقول المطوّر إن النسخة الجديدة لا تُستخدم إلا إذا تفوقت على النسخة الحالية في لحظات من محادثاتك أنت. وتسرد صفحة العتاد ست عمليات Deep Dream كاملة: رفض الفحص النسخة الجديدة في خمس واعتمدها في واحدة. وعند الرفض لا يتغير شيء. Songe موسوم بأنه ألفا، فالنتائج ستتفاوت.",
        "bullets": [
          "مجاني بترخيص Apache-2.0؛ بلا حساب وبلا قياس عن بُعد بحسب المطوّر.",
          "يحتاج التدريب إلى Apple silicon أو معالج رسوميات NVIDIA أو AMD؛ ودونها يكتفي Songe بالتمرير والتسجيل.",
          "يسجّل محادثات وكيلك افتراضيًا؛ ويمكن لمحادثة أن تستثني نفسها بالترويسة أو #nolearn."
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
        "label": "ما هو Songe؟",
        "anchor": "what-is-songe"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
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
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "قراءة ذات صلة",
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
            "text": "Songe محرّك مجاني ومفتوح المصدر يتعلم من محادثاتك مع نموذج محلي ويضبط ذلك النموذج بينما يكون الوكيل خاملًا."
          },
          {
            "type": "plain-terms",
            "text": "يعمل وسيطًا متوافقًا مع OpenAI بين وكيلك وخادم النموذج، ويحوّل التصحيحات إلى دروس، ويدرّب محوّل LoRA صغيرًا، ولا يستخدمه إلا إذا رأى الفحص أنه أفضل."
          }
        ],
        "items": [
          "الحالة: ألفا؛ رُفعت النسخة 0.1.0a17 إلى PyPI في 1 ديسمبر 2026، وحُدّثت شيفرة main في 25 ديسمبر 2026.",
          "الترخيص والسعر: Apache-2.0 ومجاني؛ والتقطير Frontier الاختياري يستخدم نموذجًا سحابيًا تختاره.",
          "العتاد: التدريب على Apple silicon أو معالجات NVIDIA أو AMD؛ ويذكر README اختبارات شاملة على Apple silicon وNVIDIA فقط.",
          "البيانات: تُسجَّل المحادثات محليًا افتراضيًا؛ ويقول المطوّر إنه لا حساب ولا قياس عن بُعد.",
          "المطوّر: Sous Labs, Inc.؛ ولم نجد على موقعه سياسة خصوصية ولا بيانات قانونية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحة Songe وREADME والأسئلة الشائعة وصفحة العتاد وصفحة PyPI. لم تثبّت PromptQuorum تطبيق Songe ولم تشغّله ولم تقِسه، لذا لم تُقيَّم قدرته على تحسين نموذج."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Songe",
        "content": "**اقرأ صفحة العتاد وسلوك التسجيل قبل التثبيت، لأن Songe يغيّر إعدادات الوكيل ويشغّل خدمة في الخلفية.**",
        "items": [
          "ما لا تبرزه صفحة Songe: تسرد [صفحة العتاد](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md) لدى المطوّر ست عمليات Deep Dream كاملة تستغرق كل منها نحو 2 إلى 4.5 ساعة؛ رفض الفحص النسخة الجديدة في خمس واعتمدها في واحدة.",
          "قيد معروف: بحسب [README](https://github.com/sous-labs/songe#readme) يحتاج التدريب إلى Apple silicon أو معالج رسوميات NVIDIA أو AMD، وتُذكر الاختبارات الشاملة على Apple silicon وNVIDIA فقط؛ وبدون معالج مدعوم يكتفي Songe بالتمرير والتسجيل.",
          "احذر: بحسب [README](https://github.com/sous-labs/songe#readme) يضيف `songe init` خدمة خلفية تبدأ عند تسجيل الدخول، وإدخال مزوّد في opencode وpi (مع نسخة احتياطية)، ومجلد songe داخل مجلد نماذج LM Studio.",
          "البدائل: [Unsloth](/ar/power-local-llm/unsloth-review) و[Axolotl](/ar/power-local-llm/axolotl-review) و[LLaMA-Factory](/ar/power-local-llm/llama-factory-review) تضبط النماذج التي تحددها لها بدل أن تتعلم من محادثات الوكيل.",
          "ما تضيفه هذه الصفحة: النتائج المسجّلة وحدود العتاد وما يُسجَّل، في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Songe أو اختباره."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "ما هو Songe؟",
        "content": [
          "**Songe وسيط ومحرّك تدريب للنموذج الذي تشغّله محليًا أصلًا: وكيلك يتحدث إلى Songe، وSonge يتحدث إلى خادم النموذج.** بحسب [README](https://github.com/sous-labs/songe#readme) يسجّل المحادثة ويقرأها بحثًا عن دروس مثل التصحيحات وأخطاء الأدوات، ويكتب مشاهد تدريب، ويدرّب محوّل LoRA بالتقطير الذاتي، ولا يقدّمه إلا إذا فاز في فحص على محادثاتك أنت.",
          "يُنشر بترخيص Apache-2.0 في [sous-labs/songe](https://github.com/sous-labs/songe) من Sous Labs, Inc. ويصفه README و[ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md) بأنه ألفا؛ وأُنشئ المستودع في نوفمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت Songe عبر Homebrew أو uv أو pipx؛ وتجد الأوامر في [صفحة Songe](https://souslabs.ai/songe) و[صفحة PyPI](https://pypi.org/project/songe/).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS (Homebrew)",
            "طريقة الحصول عليه": "brew tap sous-labs/tap ثم brew install songe ثم songe init"
          },
          {
            "الخيار": "أي نظام (uv أو pipx)",
            "طريقة الحصول عليه": "uv tool install songe أو pipx install songe مع Python 3.11 أو أحدث، ثم songe init"
          },
          {
            "الخيار": "خوادم النماذج",
            "طريقة الحصول عليه": "LM Studio أو vLLM أو Ollama أو llama.cpp أو mlx-lm؛ ويُثبَّت llama-server على حدة"
          },
          {
            "الخيار": "عتاد التدريب",
            "طريقة الحصول عليه": "Apple silicon (MLX) أو NVIDIA (CUDA) أو AMD (ROCm على لينكس)؛ وإلا تمرير وتسجيل فقط"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "الخيار": "الحزمة",
            "طريقة الحصول عليه": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "الإصدار المراجَع: 0.1.0a17، رُفع إلى PyPI في 1 ديسمبر 2026؛ وحُدّثت شيفرة main في 25 ديسمبر 2026، وهو آخر تحديث للمشروع وقت الفحص. لا يعرض GitHub إصدارات منشورة بل وسومًا فقط. وبدون مسرّع مدعوم يكتفي Songe بالتمرير والتسجيل."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**كل ما يلي مأخوذ من [README](https://github.com/sous-labs/songe#readme) أو [الأسئلة الشائعة](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md) ولم يُختبر منه شيء.**"
        ],
        "items": [
          "**Quick Dream.** يضيف تفضيلاتك المعلنة إلى تعليمات النموذج خلال دقائق؛ ويمكن إزالة كل تفضيل.",
          "**Deep Dream.** يدرّب محوّل LoRA على مشاهد تدريب مكتوبة من دروسك؛ ويستغرق ساعة أو أكثر.",
          "**فحص قبل الاستخدام.** لا تُستخدم النسخة الجديدة إلا إذا فازت بلحظات أكثر من محادثاتك مما خسرت.",
          "**التراجع والتحكم.** الرجوع نسخة واحدة، أو الإيقاف المؤقت، أو نسيان المحادثات المسجّلة، أو فتح لوحة في المتصفح.",
          "**يعمل أثناء الخمول.** لا يبدأ إلا حين يهدأ الوكيل وتتوفر الذاكرة وتكون البطارية جيدة.",
          "**تقطير Frontier اختياري.** معطّل افتراضيًا؛ يكتب نموذج سحابي تختاره إجابات مرجعية ويحكم، مع إخفاء الأسرار وميزانية ليلية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب README تبقى المحادثات والتدريب على جهازك، بلا حساب وبلا قياس عن بُعد، ما لم تفعّل تقطير Frontier.** يسجّل Songe محادثات وكيلك افتراضيًا؛ ويمكن لمحادثة أن تستثني نفسها بالترويسة X-Songe-Learn: off أو #nolearn، ويحذف songe forget المحادثات المسجّلة والتفضيلات المقروءة منها، بينما تبقى النسخ المتعلَّمة. وعند تفعيل تقطير Frontier يعالج نموذج سحابي تختاره، أو تسجيل دخولك إلى Claude Code أو Codex، المحتوى؛ وبحسب الأسئلة الشائعة تسري شروط تلك الباقة بشأن الاستخدام الآلي وتدريب نماذج أخرى، ويمكن لـ Codex قراءة الملفات وما يقرأه يذهب إلى OpenAI دون إخفاء."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. لم نجد على souslabs.ai سياسة خصوصية ولا بيانات قانونية، فـ README والأسئلة الشائعة هما التصريحان الوحيدان عن الخصوصية اللذان قرأناهما."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطوّرون الذين يستخدمون opencode أو pi أو وكيلًا آخر متوافقًا مع OpenAI** على نموذج محلي ويريدون تجربة التعلم من تصحيحاتهم.",
          "**أصحاب Apple silicon أو معالج NVIDIA** بذاكرة تكفي للتدريب بجانب خادم النموذج.",
          "**من يتقبّلون برمجيات ألفا** ويستطيعون قراءة جدول العتاد والتراجع عن نسخة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**هل يحسّن نموذجًا.** فحص المطوّر ليس اختبار أداء ولم يُعاد.",
          "**إعدادات AMD وويندوز.** يذكر README اختبارات شاملة على Apple silicon وNVIDIA فقط.",
          "**مدة التدريب.** تعرض صفحة العتاد من 2 إلى 4.5 ساعة لكل Deep Dream كامل على أجهزة مستأجرة؛ ولم تُقَس الأزمنة على عتادك.",
          "**سلوك الشبكة.** لم يُختبر تصريح عدم وجود قياس عن بُعد.",
          "**شروط الباقة.** يعود إليك قراءة ما إذا كان استخدام تسجيل دخول Claude Code أو Codex في تقطير Frontier يناسب شروط باقتك؛ وتقول الأسئلة الشائعة نفسها إن تلك الشروط تسري."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "المنصات": "ماك، ويندوز، لينكس",
            "السعر / الترخيص": "مجاني / Apache-2.0 (النواة)، AGPL-3.0 (واجهة Studio)",
            "أبرز فرق": "ضبط نماذج اللغة والانتشار والصوت والتضمين"
          },
          {
            "التطبيق": "[Axolotl](/ar/power-local-llm/axolotl-review)",
            "المنصات": "ماك، ويندوز، لينكس",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "أبرز فرق": "ضبط النماذج وما بعد التدريب على معالجاتك من ملف YAML"
          },
          {
            "التطبيق": "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "ماك، ويندوز، لينكس",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "أبرز فرق": "ضبط أكثر من 100 نموذج لغة مفتوح بواجهة ويب أو سطر أوامر"
          }
        ],
        "note": "راجع المنصات والسعر والترخيص الحالية في صفحة كل مشروع. لم يُختبر أي منها مقابل Songe."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Songe مجاني؟",
            "a": "نعم، Songe مفتوح المصدر بترخيص Apache-2.0. وتقطير Frontier اختياري ومعطّل افتراضيًا؛ أما النموذج السحابي أو باقة وكيل البرمجة التي تربطها فتحاسبك عليها جهتها أو تحدّها."
          },
          {
            "q": "هل يعمل Songe مع نماذج سحابية مثل Claude؟",
            "a": "ليس كنموذج يدرّبه. بحسب الأسئلة الشائعة يجب أن يعمل النموذج الذي يتحدث إليه وكيلك عبر Songe على خادم محلي مثل LM Studio أو vLLM أو Ollama أو llama.cpp أو mlx-lm."
          },
          {
            "q": "كم تستغرق عملية Deep Dream؟",
            "a": "بحسب README يستغرق Quick Dream بضع دقائق وDeep Dream ساعة أو أكثر. وتذكر صفحة العتاد من 2 إلى 4.5 ساعة لست عمليات كاملة على أجهزة مستأجرة."
          },
          {
            "q": "هل أستطيع التراجع عمّا تعلّمه؟",
            "a": "نعم بحسب README: songe undo يرجع نسخة واحدة، وsonge forget يحذف المحادثات المسجّلة وتبقى النسخ المتعلَّمة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Songe محاولة حديثة ومجانية ومفتوحة المصدر لجعل نموذج محلي يتعلم من طريقة عملك، مع فحص قبل استخدام أي نسخة جديدة وإمكانية التراجع. والنقاط الحاسمة هي حالة ألفا، وساعات Deep Dream، والجدول المقيس الذي رفض فيه الفحص خمسًا من ست عمليات، وعتاد Apple silicon أو NVIDIA، وتسجيل محادثاتك. لم يُختبر هنا ما إذا كان يحسّن نموذجًا. جرّبه فقط في إعداد يمكنك فيه التراجع عن نسخة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة Songe](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[صفحة العتاد](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[الأسئلة الشائعة](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[صفحة PyPI](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Unsloth](/ar/power-local-llm/unsloth-review) — ضبط نماذج اللغة والانتشار والصوت والتضمين.",
          "[Axolotl](/ar/power-local-llm/axolotl-review) — ضبط من ملف YAML.",
          "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review) — ضبط بواجهة ويب أو سطر أوامر.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Songe: 자체 검사가 측정된 6회 중 5회를 거부",
    "seoTitle": "Songe: 자체 검사가 측정된 6회 중 5회를 거부",
    "intro": "Songe는 Sous Labs가 Apache-2.0으로 공개한 무료 엔진으로, 코딩 에이전트와 로컬 모델 서버 사이에 놓여 일어난 일을 기록하고 에이전트가 쉬는 동안 모델용 LoRA 어댑터를 미세 조정합니다. [Songe 페이지](https://souslabs.ai/songe)는 내 기기에서의 지속 학습을 앞세우지만, 제작사 자체의 [하드웨어 페이지](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)가 기록한 결과는 덜 강조합니다. 나열된 6회의 완전한 Deep Dream 중 5회에서 내장 검사가 새 버전을 거부했고 1회만 채택되었습니다. 이 리뷰는 Songe 페이지, README, FAQ, 하드웨어 페이지, PyPI 목록을 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 Songe를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Songe 리뷰: 유휴 시간에 로컬 모델을 미세 조정하는 무료 Apache-2.0 엔진. 하드웨어 페이지에 따르면 검사가 Deep Dream 6회 중 5회를 거부. 알파 버전.",
    "twitterDescription": "Songe 리뷰: 에이전트 대화로 로컬 모델을 미세 조정하는 무료 엔진. 필요 사양, 기록되는 내용, 알파 상태, 미확인 사항.",
    "audience": "로컬 모델로 코딩 에이전트를 쓰며 Songe가 무엇을 기록하고 어떤 하드웨어가 필요하며 Deep Dream에 얼마나 걸리는지, 자체 문서가 무엇을 입증하지 않았는지 알고 싶은 개발자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Songe 리뷰",
    "targetKeywords": [
      "songe 리뷰",
      "songe sous labs",
      "지속 학습 로컬 llm",
      "lora 미세 조정 로컬 에이전트",
      "songe lm studio",
      "songe opencode"
    ],
    "current_models_mentioned": [
      "Qwen3.8-27B",
      "Qwen3.8-Flash-Next",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**Songe(알파, PyPI 버전 0.1.0a17, main 코드는 2026년 12월 25일 갱신)는 에이전트 대화를 기록하고 에이전트가 쉬는 동안 로컬 모델용 LoRA 어댑터를 미세 조정하는 무료 오픈소스 프록시입니다.** **자체 하드웨어 페이지에 따르면 내장 검사는 완전한 Deep Dream 6회 중 5회에서 새 버전을 거부했으므로 실험으로 보십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Songe는 정말 내 로컬 모델을 개선하나요?",
        "answer": "제작사에 따르면 새 버전은 내 대화의 장면에서 현재 버전을 이길 때만 사용됩니다. 하드웨어 페이지에는 완전한 Deep Dream 6회가 나열되어 있으며 검사는 5회에서 새 버전을 거부하고 1회에서 채택했습니다. 거부되면 아무것도 바뀌지 않습니다. Songe는 알파로 표시되어 있어 결과는 다를 수 있습니다.",
        "bullets": [
          "Apache-2.0 라이선스로 무료이며 제작사에 따르면 계정과 원격 측정이 없습니다.",
          "학습에는 Apple 실리콘 또는 NVIDIA·AMD GPU가 필요하며 없으면 중계와 기록만 합니다.",
          "에이전트 대화를 기본으로 기록하며 헤더 또는 #nolearn으로 해당 채팅을 제외할 수 있습니다."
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
        "label": "Songe란?",
        "anchor": "what-is-songe"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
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
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Songe는 로컬 모델과의 대화에서 배워 에이전트가 쉬는 동안 그 모델을 미세 조정하는 무료 오픈소스 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트와 모델 서버 사이에서 OpenAI 호환 프록시로 동작하며 수정 사항을 교훈으로 바꾸고 작은 LoRA 어댑터를 학습해 검사가 더 낫다고 판단할 때만 사용합니다."
          }
        ],
        "items": [
          "상태: 알파. 0.1.0a17은 2026년 12월 1일 PyPI에 올라왔고 main 코드는 2026년 12월 25일 갱신되었습니다.",
          "라이선스와 가격: Apache-2.0, 무료. 선택 기능인 Frontier 증류는 내가 고른 클라우드 모델을 씁니다.",
          "하드웨어: Apple 실리콘, NVIDIA 또는 AMD GPU에서 학습. README가 종단 간 테스트를 언급한 것은 Apple 실리콘과 NVIDIA뿐입니다.",
          "데이터: 대화는 기본적으로 로컬에 기록되며 제작사는 계정과 원격 측정이 없다고 밝힙니다.",
          "제작사: Sous Labs, Inc. 웹사이트에서 개인정보 처리방침이나 운영자 정보 페이지를 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Songe 페이지, README, FAQ, 하드웨어 페이지, PyPI 목록에 근거합니다. PromptQuorum은 Songe를 설치·실행·측정하지 않았으므로 모델이 좋아지는지는 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Songe 설치 전에 확인할 것",
        "content": "**Songe는 에이전트 설정을 바꾸고 백그라운드 서비스를 시작하므로 설치 전에 하드웨어 페이지와 기록 방식을 읽으십시오.**",
        "items": [
          "Songe 페이지가 앞세우지 않는 점: 제작사의 [하드웨어 페이지](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)에는 각 약 2~4.5시간 걸린 완전한 Deep Dream 6회가 나열되어 있고 검사는 5회에서 새 버전을 거부하고 1회에서 채택했습니다.",
          "알려진 제한: [README](https://github.com/sous-labs/songe#readme)에 따르면 학습에는 Apple 실리콘 또는 NVIDIA·AMD GPU가 필요하며 종단 간 테스트는 Apple 실리콘과 NVIDIA만 언급됩니다. 지원 GPU가 없으면 중계와 기록만 합니다.",
          "주의: [README](https://github.com/sous-labs/songe#readme)에 따르면 `songe init`은 로그인 시 시작되는 백그라운드 서비스, opencode와 pi의 공급자 항목(백업 포함), LM Studio 모델 폴더 안의 songe 폴더를 추가합니다.",
          "대안: [Unsloth](/ko/power-local-llm/unsloth-review), [Axolotl](/ko/power-local-llm/axolotl-review), [LLaMA-Factory](/ko/power-local-llm/llama-factory-review)는 에이전트 대화에서 배우는 대신 지정한 모델을 미세 조정합니다.",
          "이 페이지가 더하는 것: 기록된 결과, 하드웨어 제한, 기록되는 내용을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Songe를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-songe",
        "title": "Songe란?",
        "content": [
          "**Songe는 이미 로컬에서 돌리는 모델을 위한 프록시 겸 학습 엔진입니다. 에이전트는 Songe와, Songe는 모델 서버와 통신합니다.** [README](https://github.com/sous-labs/songe#readme)에 따르면 대화를 기록하고 수정과 도구 오류 같은 교훈을 읽어 연습 장면을 쓰고 자기 증류로 LoRA 어댑터를 학습하며 내 대화에서의 검사를 이길 때만 제공합니다.",
          "Apache-2.0 라이선스로 [sous-labs/songe](https://github.com/sous-labs/songe)에 공개되며 제작사는 Sous Labs, Inc.입니다. README와 [ROADMAP](https://github.com/sous-labs/songe/blob/main/ROADMAP.md)은 알파라고 하며 저장소는 2026년 11월에 만들어졌습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Songe는 Homebrew, uv, pipx로 설치하며 명령은 [Songe 페이지](https://souslabs.ai/songe)와 [PyPI 목록](https://pypi.org/project/songe/)에 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS (Homebrew)",
            "받는 방법": "brew tap sous-labs/tap, brew install songe, songe init"
          },
          {
            "항목": "모든 OS (uv 또는 pipx)",
            "받는 방법": "uv tool install songe 또는 pipx install songe(Python 3.11 이상) 후 songe init"
          },
          {
            "항목": "모델 서버",
            "받는 방법": "LM Studio, vLLM, Ollama, llama.cpp, mlx-lm. llama-server는 따로 설치"
          },
          {
            "항목": "학습 하드웨어",
            "받는 방법": "Apple 실리콘(MLX), NVIDIA(CUDA), AMD(Linux의 ROCm). 없으면 중계와 기록만"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[souslabs.ai/songe](https://souslabs.ai/songe)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/sous-labs/songe) (Apache-2.0)"
          },
          {
            "항목": "패키지",
            "받는 방법": "[PyPI](https://pypi.org/project/songe/)"
          }
        ],
        "note": "확인한 버전: 0.1.0a17. 2026년 12월 1일 PyPI에 올라왔고 main 코드는 2026년 12월 25일 갱신되었으며 확인 시점의 최신 업스트림 업데이트입니다. GitHub에는 릴리스가 없고 태그만 있습니다. 지원 가속기가 없으면 Songe는 중계와 기록만 합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 내용은 모두 [README](https://github.com/sous-labs/songe#readme)나 [FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)에서 가져왔으며 직접 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**Quick Dream.** 내가 밝힌 선호를 몇 분 만에 모델 지침에 추가하며 선호는 하나씩 제거할 수 있습니다.",
          "**Deep Dream.** 교훈에서 쓴 연습 장면으로 LoRA 어댑터를 학습하며 한 시간 이상 걸립니다.",
          "**사용 전 검사.** 새 버전은 내 대화의 장면에서 지는 것보다 이기는 것이 많을 때만 사용됩니다.",
          "**되돌리기와 제어.** 한 버전 전으로 복귀, 일시 중지, 기록된 대화 삭제, 브라우저에서 대시보드 열기.",
          "**유휴 시 동작.** 에이전트가 조용하고 메모리가 여유 있고 배터리가 괜찮을 때만 시작합니다.",
          "**선택형 Frontier 증류.** 기본은 꺼짐이며 내가 고른 클라우드 모델이 기준 답을 쓰고 판정하고 비밀 정보는 가려지며 야간 예산이 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 Frontier 증류를 켜지 않는 한 대화와 학습은 내 기기에 머물며 계정과 원격 측정이 없습니다.** Songe는 에이전트 대화를 기본으로 기록하며 X-Songe-Learn: off 헤더나 #nolearn으로 채팅을 제외할 수 있고 songe forget은 기록된 대화와 거기서 읽은 선호를 삭제하지만 학습된 버전은 남습니다. Frontier 증류를 켜면 내가 고른 클라우드 모델이나 Claude Code·Codex 로그인이 내용을 처리하며, FAQ에 따르면 해당 요금제의 자동 사용 및 다른 모델 학습에 관한 약관이 적용되고 Codex는 파일을 읽을 수 있으며 읽은 내용은 가려지지 않은 채 OpenAI로 갑니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 설명이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. souslabs.ai에서 개인정보 처리방침이나 운영자 정보 페이지를 찾지 못했으므로 README와 FAQ가 읽은 유일한 개인정보 관련 설명입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**로컬 모델에서 opencode, pi 또는 OpenAI 호환 에이전트를 쓰는 개발자**로 자신의 수정에서 배우는 방식을 실험하고 싶은 분.",
          "**Apple 실리콘 또는 NVIDIA GPU 보유자**로 모델 서버 옆에서 학습할 메모리가 충분한 분.",
          "**알파 소프트웨어를 감수할 수 있는 사람**으로 하드웨어 표를 읽고 버전을 되돌릴 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**모델이 좋아지는지.** 제작사의 검사는 벤치마크가 아니며 재현하지 않았습니다.",
          "**AMD와 Windows 환경.** README는 종단 간 테스트를 Apple 실리콘과 NVIDIA에서만 언급합니다.",
          "**학습 시간.** 하드웨어 페이지는 임대한 기계에서 완전한 Deep Dream 1회에 2~4.5시간을 보여 주며 내 하드웨어에서의 시간은 측정하지 않았습니다.",
          "**네트워크 동작.** 원격 측정이 없다는 설명은 테스트하지 않았습니다.",
          "**요금제 약관.** Frontier 증류에 Claude Code나 Codex 로그인을 쓰는 것이 내 요금제 약관에 맞는지는 직접 읽어야 하며 FAQ도 해당 약관이 적용된다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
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
            "가격 / 라이선스": "무료 / Apache-2.0(코어), AGPL-3.0(Studio UI)",
            "주요 차이": "LLM, 확산 모델, 음성 합성, 임베딩 모델 미세 조정"
          },
          {
            "앱": "[Axolotl](/ko/power-local-llm/axolotl-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "YAML 파일로 내 GPU에서 모델을 미세 조정하고 후학습"
          },
          {
            "앱": "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "웹 UI 또는 CLI로 100개 이상의 오픈 LLM 미세 조정"
          }
        ],
        "note": "최신 플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. 어느 것도 Songe와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Songe는 무료인가요?",
            "a": "네, Songe는 Apache-2.0 오픈소스입니다. Frontier 증류는 선택 사항이며 기본은 꺼짐입니다. 연결하는 클라우드 모델이나 코딩 에이전트 요금제는 해당 제공업체가 청구하거나 제한합니다."
          },
          {
            "q": "Songe는 Claude 같은 클라우드 모델과 함께 쓸 수 있나요?",
            "a": "학습 대상 모델로는 쓸 수 없습니다. FAQ에 따르면 에이전트가 Songe를 통해 대화하는 모델은 LM Studio, vLLM, Ollama, llama.cpp, mlx-lm 같은 로컬 서버에서 돌아야 합니다."
          },
          {
            "q": "Deep Dream에는 얼마나 걸리나요?",
            "a": "README에 따르면 Quick Dream은 몇 분, Deep Dream은 한 시간 이상입니다. 하드웨어 페이지는 임대한 기계에서의 완전한 6회 실행에 2~4.5시간을 보여 줍니다."
          },
          {
            "q": "학습한 내용을 되돌릴 수 있나요?",
            "a": "README에 따르면 가능합니다. songe undo는 한 버전 전으로 되돌리고 songe forget은 기록된 대화를 삭제하지만 학습된 버전은 남습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Songe는 내 작업 방식에서 로컬 모델이 배우게 하려는 신생 무료 오픈소스 시도이며 새 버전을 쓰기 전 검사와 되돌리기가 있습니다. 판단 요점은 알파 상태, Deep Dream에 걸리는 시간, 검사가 6회 중 5회를 거부한 측정 표, Apple 실리콘 또는 NVIDIA 하드웨어, 그리고 대화가 기록된다는 점입니다. 모델이 좋아지는지는 여기서 테스트하지 않았습니다. 버전을 되돌릴 수 있는 환경에서만 시험하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Songe 페이지](https://souslabs.ai/songe)",
          "[README](https://github.com/sous-labs/songe#readme)",
          "[하드웨어 페이지](https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md)",
          "[FAQ](https://github.com/sous-labs/songe/blob/main/docs/FAQ.md)",
          "[PyPI 목록](https://pypi.org/project/songe/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Unsloth](/ko/power-local-llm/unsloth-review) — LLM, 확산 모델, 음성 합성, 임베딩 모델 미세 조정.",
          "[Axolotl](/ko/power-local-llm/axolotl-review) — YAML 파일로 미세 조정.",
          "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review) — 웹 UI 또는 CLI로 미세 조정.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
