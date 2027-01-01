// Cog review (PromptQuorum). Added 2026-12-25 (app intake batch).
// Sources read 2026-12-25: github.com/replicate/cog (README, docs, update check source, releases, commits), cog.run, docs.docker.com (port publishing), replicate.com/privacy.
// Nothing installed or tested.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    originalSource: "https://cog.run/",
    nugget: {
      angle: "picks compatible CUDA, PyTorch and Python versions and builds an HTTP API image",
      fact: "Per the README, Cog generates a Docker image with an HTTP server from your code and cog.yaml and picks compatible CUDA, PyTorch and Python combinations.",
      sourceUrl: "https://github.com/replicate/cog",
      readDate: "2027-01-01"
    },
    title: "Cog Review: Package a Model as a Docker Image With an API",
    seoTitle: "Cog Review: Turn Your Model Into a Docker Image and API",
    intro: "[Cog](https://cog.run/) is an Apache 2.0 command-line tool from Replicate that packages a machine learning model into a Docker image with an HTTP server. You can run that image on your own machine. Below you find setup, requirements, usage examples, ports and common mistakes, from the official documentation and repository read on 25 December 2026 and 1 January 2027.",
    metaDescription: "Cog packages your model into a Docker image with an HTTP API and matches CUDA versions. Setup, ports, the update check setting and licence.",
    twitterDescription: "Cog packages your model into a Docker image with an HTTP API and matches CUDA versions. Setup, ports, the update check setting and licence.",
    audience: "Developers who want to run or ship their own machine learning model in a container and need to know what the tool and the resulting server expose.",
    readTime: "4 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cog review",
    targetKeywords: [
      "Cog review",
      "replicate cog",
      "cog docker machine learning",
      "cog.run",
      "cog yaml",
      "cog serve",
      "package model in docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Cog turns your model code and one short configuration file into a Docker image with an HTTP API, and picks compatible CUDA, PyTorch and Python versions for you, according to the [README](https://github.com/replicate/cog).** You can run the image on your own machine. Its command-line tool also checks for new releases and sends its version and system type; `COG_NO_UPDATE_CHECK` turns that off.",
    quickAnswerTop: {
      en: {
        question: "Does Cog send anything when you use it locally?",
        answer: "Yes, for update checks. The [source code](https://github.com/replicate/cog/blob/main/pkg/update/update.go) shows a request to update.cog.run with the Cog version, commit, operating system and processor architecture.",
        bullets: [
          "Set `COG_NO_UPDATE_CHECK=1` to turn the check off.",
          "`cog serve` publishes on 127.0.0.1 by default.",
          "For your own Docker run, add the address: `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Cog",
        anchor: "before-you-install"
      },
      {
        label: "What Is Cog?",
        anchor: "what-is-cog"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What Cog Does",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Limits and Open Points",
        anchor: "limits"
      },
      {
        label: "How to Set Up Cog",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog is a command-line tool that packages a machine learning model into a Docker container with an HTTP prediction API."
          },
          {
            type: "plain-terms",
            text: "You list what your model needs in one file and write a few lines of Python. Cog builds the container, so you do not write the Dockerfile yourself."
          }
        ],
        items: [
          "Maintenance: version 0.23.1 was released on 20 October 2026. The newest commit on the main branch we saw is dated 23 November 2026.",
          "Licence: Apache 2.0.",
          "Needs Docker; runs on macOS, Linux and Windows 11 with WSL 2.",
          "Update check is on until you set the variable."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official documentation and repository, read on 25 December 2026 and 1 January 2027. PromptQuorum has not run or benchmarked Cog."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Cog",
        content: "**Install Docker first, then decide about the update check and the server port.**",
        items: [
          "Docker is required; with Docker Engine instead of Docker Desktop you also need Buildx, according to the [README](https://github.com/replicate/cog).",
          "Update check: the [environment reference](https://cog.run/environment/) says setting COG_NO_UPDATE_CHECK to any value disables it.",
          "Server port: the README example `docker run -p 5000:5000` names no host address, and [Docker](https://docs.docker.com/engine/network/port-publishing/) then publishes the port on all host addresses. Use `-p 127.0.0.1:5000:5000` to keep it local.",
          "Alternatives: [OpenLLM](/power-local-llm/openllm-review), [KServe](/power-local-llm/kserve-review) or [RamaLama](/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "What Is Cog?",
        content: [
          "**Cog is a packaging tool for models, not a chat app.** You describe the environment in `cog.yaml` and the model in a Python file. Cog then builds a Docker image and generates an HTTP API with an OpenAPI schema from your inputs and outputs, per the [README](https://github.com/replicate/cog).",
          "The same image can run on your own server or be pushed to a registry, including the one of Replicate. Pushing is optional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Homebrew or an install script sets up the command; Docker is a separate requirement.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "`brew install replicate/tap/cog`"
          },
          {
            Option: "Linux, WSL 2",
            "How to get it": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            Option: "Version",
            "How to get it": "0.23.1, released 20 October 2026"
          },
          {
            Option: "Website",
            "How to get it": "[cog.run](https://cog.run/)"
          },
          {
            Option: "Source code",
            "How to get it": "[replicate/cog](https://github.com/replicate/cog), Apache 2.0"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "The [getting started guide](https://cog.run/getting-started/) walks through a first model. Windows users follow the Linux steps inside WSL 2."
      },
      features: {
        id: "key-features",
        title: "What Cog Does",
        items: [
          "**Dockerfile generation.** Cog picks compatible CUDA, PyTorch and Python combinations, according to the README.",
          "**Local runs.** `cog run` builds the image and runs a prediction on your machine.",
          "**HTTP server.** `cog serve` starts the API on port 8393, published on 127.0.0.1, per the [deployment guide](https://cog.run/deploy/).",
          "**GPU or CPU.** Add `gpu: true` for a machine with an Nvidia GPU; the deployment guide also shows a CPU run."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Your predictions run in a container where you start it, but building and checking for updates use the network.** Cog looks up base images at r8.im by default, the [environment reference](https://cog.run/environment/) says, and your model code may download weights or call other services.",
          "The [Replicate privacy policy](https://replicate.com/privacy) names Replicate, LLC., San Francisco, and describes its website and services."
        ],
        callouts: [
          {
            type: "note",
            text: "The update request described above comes from reading the source code."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Limits and Open Points",
        items: [
          "**No login described.** The HTTP and deployment pages read describe no password or API key for the model server, so do not expose it without your own protection.",
          "**Code needed.** You write the runner class in Python yourself.",
          "**Windows.** There is no native Windows support; WSL 2 is the documented way."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Cog",
        numberedItems: [
          "Install Docker. With Docker Engine instead of Docker Desktop, also install Buildx.",
          "Install Cog: `brew install replicate/tap/cog` on macOS, or the install script from cog.run on Linux and WSL 2.",
          "In your model folder, run `cog init` to create `cog.yaml` and `run.py`.",
          "List the Python version and packages in `cog.yaml`, and fill in `setup()` and `run()` in `run.py`.",
          "Test one prediction with `cog run -i image=@input.jpg`.",
          "Start the API with `cog serve`; it listens on 127.0.0.1, port 8393.",
          "Optional: set `COG_NO_UPDATE_CHECK=1` before you work with it, to switch off the update check."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Systems:** macOS, Linux, or Windows 11 with WSL 2.",
          "**Docker:** required.",
          "**GPU:** optional; add `gpu: true` in `cog.yaml` for an Nvidia GPU.",
          "**Memory and disk:** depend on your model; the pages read give no general minimum."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Your own model:** Cog packages the code and weights you provide, for example a `weights.pth` file loaded in `setup()`.",
          "**Runs on your machine:** `cog run` and `cog serve` execute in a local Docker container.",
          "**Network:** building the image downloads base images and Python packages, and your code may download weights."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Build an image:** `cog build -t my-model`.",
          "**Run it locally only:** `docker run -d -p 127.0.0.1:5000:5000 my-model` (add `--gpus all` for a GPU model).",
          "**Send a request:** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**See the inputs:** open `/openapi.json` on the running server."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Sending inputs without the `input` wrapper.** The [deployment guide](https://cog.run/deploy/) says they must sit inside an `\"input\"` object.",
          "**Calling port 5000 after `cog serve`.** The default there is 8393.",
          "**Docker Engine without Buildx.** Builds need it.",
          "**macOS warning on a manual install.** The [README](https://github.com/replicate/cog) shows how to remove the quarantine flag; do that only for a binary downloaded from the official releases."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "Tool",
          "Licence",
          "When it fits better"
        ],
        rows: [
          {
            Tool: "[OpenLLM](/power-local-llm/openllm-review)",
            Licence: "Apache 2.0",
            "When it fits better": "You want an existing open LLM behind an API"
          },
          {
            Tool: "[KServe](/power-local-llm/kserve-review)",
            Licence: "Apache 2.0",
            "When it fits better": "You serve models on a Kubernetes cluster"
          },
          {
            Tool: "[RamaLama](/power-local-llm/ramalama-review)",
            Licence: "MIT",
            "When it fits better": "You run ready-made local models in containers"
          }
        ],
        note: "Check each project for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Cog free?",
            a: "The repository is Apache 2.0, so you can use the tool without paying. Hosting on Replicate is a separate service."
          },
          {
            q: "Do I need a Replicate account?",
            a: "Not for building and running locally. Login is for pushing to the Replicate registry, r8.im."
          },
          {
            q: "Can Cog run without a GPU?",
            a: "Yes, the deployment guide shows a CPU example. Whether your model is usable on a CPU depends on the model."
          },
          {
            q: "How do I stop the update check?",
            a: "Set the environment variable COG_NO_UPDATE_CHECK to any non-empty value."
          },
          {
            q: "Why does http://127.0.0.1:5000 not answer after `cog serve`?",
            a: "Because `cog serve` uses port 8393 by default. Open that port, or start it with `cog serve -p 5000`. Port 5000 is what the built image listens on when you start it with `docker run`."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Cog suits developers who have their own model code and want a repeatable container with an API. Before first use, set the update check as you prefer and publish the port only where you mean to. If you only want to chat with an existing model, a local model runner is simpler."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[replicate/cog](https://github.com/replicate/cog), README, licence, releases and commits, read 25 December 2026.",
          "[Update check source code](https://github.com/replicate/cog/blob/main/pkg/update/update.go), data sent and opt-out.",
          "[Environment variables](https://cog.run/environment/) and [deployment guide](https://cog.run/deploy/), registry, ports and server.",
          "[Docker port publishing](https://docs.docker.com/engine/network/port-publishing/), default host addresses.",
          "[Replicate privacy policy](https://replicate.com/privacy), company and location."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenLLM](/power-local-llm/openllm-review) review: open LLMs behind an API.",
          "[KServe](/power-local-llm/kserve-review) review: model serving on Kubernetes.",
          "[RamaLama](/power-local-llm/ramalama-review) review: local models in containers.",
          "[Local AI software directory](/directory): more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Cog Review: Package a Model as a Docker Image With an API",
      description: "Cog packages your model into a Docker image with an HTTP API and matches CUDA versions. Setup, ports, the update check setting and licence.",
      url: "https://www.promptquorum.com/power-local-llm/cog-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers packaging machine learning models in containers"
      },
      about: [
        {
          "@type": "Thing",
          name: "Cog"
        },
        {
          "@type": "Thing",
          name: "Docker"
        },
        {
          "@type": "Thing",
          name: "Model serving"
        },
        {
          "@type": "Thing",
          name: "Machine learning containers"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cog-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Cog Review",
          item: "https://www.promptquorum.com/power-local-llm/cog-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Cog Rezension: Ein Modell als Docker-Image mit API verpacken",
    seoTitle: "Cog Rezension: Ihr Modell als Docker-Image mit HTTP-API",
    intro: "[Cog](https://cog.run/) ist ein Kommandozeilen-Werkzeug von Replicate unter Apache 2.0, das ein Modell für maschinelles Lernen in ein Docker-Image mit HTTP-Server verpackt. Das Image läuft auch auf dem eigenen Rechner. Hier finden Sie Einrichtung, Anforderungen, Beispiele, Ports und häufige Fehler aus der offiziellen Dokumentation und dem Repository, gelesen am 25. Dezember 2026 und 1. Januar 2027.",
    metaDescription: "Cog verpackt Ihr Modell in ein Docker-Image mit HTTP-API und wählt passende CUDA-Versionen. Einrichtung, Ports, Update-Prüfung und Lizenz.",
    twitterDescription: "Cog verpackt Ihr Modell in ein Docker-Image mit HTTP-API und wählt passende CUDA-Versionen. Einrichtung, Ports, Update-Prüfung und Lizenz.",
    audience: "Entwickler, die ein eigenes Modell im Container ausführen oder ausliefern wollen und wissen müssen, was Werkzeug und Server offenlegen.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cog Erfahrung",
    targetKeywords: [
      "Cog Erfahrung",
      "replicate cog",
      "cog docker maschinelles lernen",
      "cog.run",
      "cog yaml",
      "cog serve",
      "modell in docker verpacken"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Cog macht aus Ihrem Modellcode und einer kurzen Konfigurationsdatei ein Docker-Image mit HTTP-API und wählt laut [README](https://github.com/replicate/cog) passende Versionen von CUDA, PyTorch und Python für Sie.** Das Image läuft auch auf Ihrem eigenen Rechner. Das Kommandozeilen-Werkzeug prüft außerdem auf neue Versionen und sendet dabei seine Version und den Systemtyp; `COG_NO_UPDATE_CHECK` schaltet das ab.",
    quickAnswerTop: {
      de: {
        question: "Sendet Cog bei lokaler Nutzung Daten?",
        answer: "Ja, für die Update-Prüfung. Der [Quellcode](https://github.com/replicate/cog/blob/main/pkg/update/update.go) zeigt eine Anfrage an update.cog.run mit Cog-Version, Commit, Betriebssystem und Prozessorarchitektur.",
        bullets: [
          "Mit `COG_NO_UPDATE_CHECK=1` schalten Sie die Prüfung ab.",
          "`cog serve` veröffentlicht standardmäßig auf 127.0.0.1.",
          "Beim eigenen Docker-Start die Adresse angeben: `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Cog installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Cog?",
        anchor: "what-is-cog"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Was Cog leistet",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Grenzen und offene Punkte",
        anchor: "limits"
      },
      {
        label: "Cog einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung für lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog ist ein Kommandozeilen-Werkzeug, das ein Modell für maschinelles Lernen in einen Docker-Container mit HTTP-Schnittstelle für Vorhersagen verpackt."
          },
          {
            type: "plain-terms",
            text: "Sie listen in einer Datei auf, was Ihr Modell braucht, und schreiben etwas Python. Cog baut den Container, sodass Sie kein Dockerfile schreiben."
          }
        ],
        items: [
          "Pflege: Version 0.23.1 erschien am 20. Oktober 2026. Der neueste Commit im Hauptzweig, den wir sahen, ist vom 23. November 2026.",
          "Lizenz: Apache 2.0.",
          "Benötigt Docker; läuft unter macOS, Linux und Windows 11 mit WSL 2.",
          "Die Update-Prüfung ist aktiv, bis Sie die Variable setzen."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Dokumentation und Repository, gelesen am 25. Dezember 2026 und 1. Januar 2027. PromptQuorum hat Cog nicht ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Cog installieren",
        content: "**Zuerst Docker installieren, dann über Update-Prüfung und Serverport entscheiden.**",
        items: [
          "Docker ist Pflicht; mit Docker Engine statt Docker Desktop brauchen Sie laut [README](https://github.com/replicate/cog) zusätzlich Buildx.",
          "Update-Prüfung: Laut [Variablenreferenz](https://cog.run/environment/) schaltet jeder Wert in COG_NO_UPDATE_CHECK sie ab.",
          "Serverport: Das README-Beispiel `docker run -p 5000:5000` nennt keine Hostadresse, und [Docker](https://docs.docker.com/engine/network/port-publishing/) veröffentlicht den Port dann auf allen Adressen. Mit `-p 127.0.0.1:5000:5000` bleibt er lokal.",
          "Alternativen: [OpenLLM](/de/power-local-llm/openllm-review), [KServe](/de/power-local-llm/kserve-review) oder [RamaLama](/de/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "Was ist Cog?",
        content: [
          "**Cog ist ein Verpackungswerkzeug für Modelle, keine Chat-App.** Die Umgebung beschreiben Sie in `cog.yaml`, das Modell in einer Python-Datei. Laut [README](https://github.com/replicate/cog) baut Cog daraus ein Docker-Image und erzeugt aus Ein- und Ausgaben eine HTTP-API mit OpenAPI-Schema.",
          "Dasselbe Image läuft auf dem eigenen Server oder kann in eine Registry geschoben werden, auch in die von Replicate. Das ist freiwillig."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Homebrew oder ein Installationsskript richten den Befehl ein; Docker ist eine eigene Voraussetzung.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So erhalten Sie es": "`brew install replicate/tap/cog`"
          },
          {
            Option: "Linux, WSL 2",
            "So erhalten Sie es": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            Option: "Version",
            "So erhalten Sie es": "0.23.1 vom 20. Oktober 2026"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[cog.run](https://cog.run/)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[replicate/cog](https://github.com/replicate/cog), Apache 2.0"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "Die [Einstiegsanleitung](https://cog.run/getting-started/) führt durch ein erstes Modell. Unter Windows folgen Sie in WSL 2 den Linux-Schritten."
      },
      features: {
        id: "key-features",
        title: "Was Cog leistet",
        items: [
          "**Dockerfile-Erzeugung.** Laut README wählt Cog passende Kombinationen aus CUDA, PyTorch und Python.",
          "**Lokale Läufe.** `cog run` baut das Image und führt eine Vorhersage auf Ihrem Rechner aus.",
          "**HTTP-Server.** `cog serve` startet laut [Deployment-Anleitung](https://cog.run/deploy/) die API auf Port 8393, veröffentlicht auf 127.0.0.1.",
          "**GPU oder CPU.** Für Rechner mit Nvidia-GPU `gpu: true` ergänzen; die Anleitung zeigt auch einen CPU-Start."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Vorhersagen laufen dort, wo Sie den Container starten, Bauen und Update-Prüfung nutzen aber das Netz.** Basis-Images sucht Cog laut [Variablenreferenz](https://cog.run/environment/) standardmäßig bei r8.im, und Ihr Modellcode kann Gewichte laden oder andere Dienste aufrufen.",
          "Die [Datenschutzerklärung von Replicate](https://replicate.com/privacy) nennt Replicate, LLC., San Francisco, und beschreibt Website und Dienste."
        ],
        callouts: [
          {
            type: "note",
            text: "Die beschriebene Update-Anfrage stammt aus der Lektüre des Quellcodes."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Grenzen und offene Punkte",
        items: [
          "**Keine Anmeldung beschrieben.** Die gelesenen HTTP- und Deployment-Seiten nennen weder Passwort noch API-Schlüssel für den Modellserver; nicht ungeschützt freigeben.",
          "**Code nötig.** Die Runner-Klasse schreiben Sie selbst in Python.",
          "**Windows.** Keine native Unterstützung; dokumentiert ist der Weg über WSL 2."
        ]
      },
      setup: {
        id: "setup",
        title: "Cog einrichten",
        numberedItems: [
          "Docker installieren. Mit Docker Engine statt Docker Desktop zusätzlich Buildx installieren.",
          "Cog installieren: unter macOS `brew install replicate/tap/cog`, unter Linux und WSL 2 das Installationsskript von cog.run.",
          "Im Modellordner `cog init` ausführen; es entstehen `cog.yaml` und `run.py`.",
          "Python-Version und Pakete in `cog.yaml` eintragen und `setup()` und `run()` in `run.py` ausfüllen.",
          "Eine Vorhersage mit `cog run -i image=@input.jpg` testen.",
          "Die API mit `cog serve` starten; sie hört auf 127.0.0.1, Port 8393.",
          "Optional: vorher `COG_NO_UPDATE_CHECK=1` setzen, um die Update-Prüfung abzuschalten."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Systeme:** macOS, Linux oder Windows 11 mit WSL 2.",
          "**Docker:** erforderlich.",
          "**GPU:** optional; für eine Nvidia-GPU `gpu: true` in `cog.yaml` setzen.",
          "**Arbeitsspeicher und Platz:** hängen von Ihrem Modell ab; die gelesenen Seiten nennen kein allgemeines Minimum."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung für lokale Modelle",
        items: [
          "**Eigenes Modell:** Cog verpackt Code und Gewichte, die Sie liefern, etwa eine Datei `weights.pth`, die in `setup()` geladen wird.",
          "**Läuft auf Ihrem Rechner:** `cog run` und `cog serve` arbeiten in einem lokalen Docker-Container.",
          "**Netzwerk:** Beim Bauen werden Basis-Images und Python-Pakete geladen, und Ihr Code lädt eventuell Gewichte nach."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Image bauen:** `cog build -t my-model`.",
          "**Nur lokal ausführen:** `docker run -d -p 127.0.0.1:5000:5000 my-model` (bei GPU-Modellen `--gpus all` ergänzen).",
          "**Anfrage senden:** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**Eingaben ansehen:** auf dem laufenden Server `/openapi.json` öffnen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Eingaben ohne `input`-Hülle senden.** Laut [Deployment-Anleitung](https://cog.run/deploy/) müssen sie in einem `\"input\"`-Objekt stehen.",
          "**Nach `cog serve` Port 5000 aufrufen.** Dort ist 8393 voreingestellt.",
          "**Docker Engine ohne Buildx.** Zum Bauen ist es nötig.",
          "**macOS-Warnung bei manueller Installation.** Das [README](https://github.com/replicate/cog) zeigt, wie man das Quarantäne-Kennzeichen entfernt; tun Sie das nur bei einer Datei aus den offiziellen Releases."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "Werkzeug",
          "Lizenz",
          "Wann es besser passt"
        ],
        rows: [
          {
            Werkzeug: "[OpenLLM](/de/power-local-llm/openllm-review)",
            Lizenz: "Apache 2.0",
            "Wann es besser passt": "Wenn Sie ein offenes LLM hinter einer API wollen"
          },
          {
            Werkzeug: "[KServe](/de/power-local-llm/kserve-review)",
            Lizenz: "Apache 2.0",
            "Wann es besser passt": "Wenn Sie Modelle auf Kubernetes bereitstellen"
          },
          {
            Werkzeug: "[RamaLama](/de/power-local-llm/ramalama-review)",
            Lizenz: "MIT",
            "Wann es besser passt": "Wenn Sie fertige lokale Modelle in Containern nutzen"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Cog kostenlos?",
            a: "Das Repository steht unter Apache 2.0, das Werkzeug kostet also nichts. Hosting bei Replicate ist ein separater Dienst."
          },
          {
            q: "Brauche ich ein Replicate-Konto?",
            a: "Zum lokalen Bauen und Ausführen nicht. Die Anmeldung dient dem Hochladen in die Replicate-Registry r8.im."
          },
          {
            q: "Läuft Cog ohne GPU?",
            a: "Ja, die Deployment-Anleitung zeigt ein CPU-Beispiel. Ob Ihr Modell auf der CPU brauchbar ist, hängt vom Modell ab."
          },
          {
            q: "Wie schalte ich die Update-Prüfung ab?",
            a: "Setzen Sie die Umgebungsvariable COG_NO_UPDATE_CHECK auf einen beliebigen nicht leeren Wert."
          },
          {
            q: "Warum antwortet http://127.0.0.1:5000 nach `cog serve` nicht?",
            a: "Weil `cog serve` standardmäßig Port 8393 nutzt. Rufen Sie diesen Port auf oder starten Sie mit `cog serve -p 5000`. Auf Port 5000 hört das gebaute Image, wenn Sie es mit `docker run` starten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Cog passt zu Entwicklern mit eigenem Modellcode, die einen reproduzierbaren Container mit API wollen. Legen Sie vor der ersten Nutzung die Update-Prüfung fest und veröffentlichen Sie den Port nur dort, wo er erreichbar sein soll. Wer nur mit einem vorhandenen Modell chatten will, ist mit einem lokalen Modell-Runner einfacher bedient."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[replicate/cog](https://github.com/replicate/cog), README, Lizenz, Releases und Commits, gelesen am 25. Dezember 2026.",
          "[Quellcode der Update-Prüfung](https://github.com/replicate/cog/blob/main/pkg/update/update.go), gesendete Daten und Abschaltung.",
          "[Umgebungsvariablen](https://cog.run/environment/) und [Deployment-Anleitung](https://cog.run/deploy/), Registry, Ports und Server.",
          "[Docker-Portfreigabe](https://docs.docker.com/engine/network/port-publishing/), voreingestellte Hostadressen.",
          "[Datenschutzerklärung von Replicate](https://replicate.com/privacy), Unternehmen und Standort."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenLLM](/de/power-local-llm/openllm-review) Rezension: offene LLMs hinter einer API.",
          "[KServe](/de/power-local-llm/kserve-review) Rezension: Model Serving auf Kubernetes.",
          "[RamaLama](/de/power-local-llm/ramalama-review) Rezension: lokale Modelle in Containern.",
          "[Verzeichnis für lokale KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Avis sur Cog : emballer un modèle en image Docker avec API",
    seoTitle: "Cog, avis : votre modèle en image Docker avec API HTTP",
    intro: "[Cog](https://cog.run/) est un outil en ligne de commande de Replicate, sous licence Apache 2.0, qui emballe un modèle d’apprentissage automatique dans une image Docker avec serveur HTTP. Vous pouvez exécuter cette image chez vous. Vous trouverez ci-dessous l’installation, les prérequis, des exemples, les ports et les erreurs fréquentes, d’après la documentation et le dépôt officiels, lus le 25 décembre 2026 et le 1er janvier 2027.",
    metaDescription: "Cog emballe votre modèle dans une image Docker avec API HTTP et des versions CUDA compatibles. Installation, ports, mises à jour et licence.",
    twitterDescription: "Cog emballe votre modèle dans une image Docker avec API HTTP et des versions CUDA compatibles. Installation, ports, mises à jour et licence.",
    audience: "Les développeurs qui veulent exécuter ou livrer leur propre modèle dans un conteneur et savoir ce que l’outil et le serveur exposent.",
    readTime: "4 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Cog",
    targetKeywords: [
      "avis Cog",
      "replicate cog",
      "cog docker apprentissage automatique",
      "cog.run",
      "cog yaml",
      "cog serve",
      "emballer un modèle docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Cog transforme votre code de modèle et un court fichier de configuration en image Docker dotée d’une API HTTP, et choisit pour vous des versions compatibles de CUDA, PyTorch et Python, selon le [README](https://github.com/replicate/cog).** L’image peut tourner sur votre propre machine. L’outil en ligne de commande vérifie aussi les nouvelles versions et envoie alors sa version et le type de système ; `COG_NO_UPDATE_CHECK` désactive cela.",
    quickAnswerTop: {
      fr: {
        question: "Cog envoie-t-il des données en usage local ?",
        answer: "Oui, pour vérifier les mises à jour. Le [code source](https://github.com/replicate/cog/blob/main/pkg/update/update.go) montre une requête vers update.cog.run avec la version de Cog, le commit, le système d’exploitation et l’architecture du processeur.",
        bullets: [
          "Définissez `COG_NO_UPDATE_CHECK=1` pour désactiver la vérification.",
          "`cog serve` publie par défaut sur 127.0.0.1.",
          "Pour votre propre lancement Docker, précisez l’adresse : `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Cog",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Cog ?",
        anchor: "what-is-cog"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Ce que fait Cog",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Limites et points ouverts",
        anchor: "limits"
      },
      {
        label: "Installer et configurer Cog",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog est un outil en ligne de commande qui emballe un modèle d’apprentissage automatique dans un conteneur Docker doté d’une API HTTP de prédiction."
          },
          {
            type: "plain-terms",
            text: "Vous listez dans un fichier les besoins du modèle et écrivez un peu de Python. Cog construit le conteneur, sans Dockerfile à rédiger."
          }
        ],
        items: [
          "Maintenance : la version 0.23.1 est sortie le 20 octobre 2026. Le commit le plus récent de la branche principale que nous avons vu date du 23 novembre 2026.",
          "Licence : Apache 2.0.",
          "Docker requis ; macOS, Linux et Windows 11 avec WSL 2.",
          "La vérification reste active tant que la variable n’est pas définie."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après la documentation et le dépôt, consultés le 25 décembre 2026 et le 1er janvier 2027. PromptQuorum n’a ni exécuté ni mesuré Cog."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Cog",
        content: "**Installez d’abord Docker, puis décidez pour la vérification des mises à jour et le port du serveur.**",
        items: [
          "Docker est obligatoire ; avec Docker Engine au lieu de Docker Desktop, il faut aussi Buildx, selon le [README](https://github.com/replicate/cog).",
          "Mises à jour : selon la [référence des variables](https://cog.run/environment/), toute valeur dans COG_NO_UPDATE_CHECK désactive la vérification.",
          "Port : l’exemple `docker run -p 5000:5000` du README ne précise pas d’adresse, et [Docker](https://docs.docker.com/engine/network/port-publishing/) publie alors le port sur toutes les adresses de l’hôte. `-p 127.0.0.1:5000:5000` le garde local.",
          "Alternatives : [OpenLLM](/fr/power-local-llm/openllm-review), [KServe](/fr/power-local-llm/kserve-review) ou [RamaLama](/fr/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "Qu’est-ce que Cog ?",
        content: [
          "**Cog est un outil d’emballage de modèles, pas une application de discussion.** L’environnement se décrit dans `cog.yaml` et le modèle dans un fichier Python. Selon le [README](https://github.com/replicate/cog), Cog construit une image Docker et génère une API HTTP avec un schéma OpenAPI à partir des entrées et sorties.",
          "La même image tourne sur votre serveur ou peut être envoyée vers un registre, y compris celui de Replicate. Cet envoi est facultatif."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Homebrew ou un script installe la commande ; Docker est un prérequis distinct.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "`brew install replicate/tap/cog`"
          },
          {
            Option: "Linux, WSL 2",
            "Comment l’obtenir": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            Option: "Version",
            "Comment l’obtenir": "0.23.1 du 20 octobre 2026"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[cog.run](https://cog.run/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[replicate/cog](https://github.com/replicate/cog), Apache 2.0"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "Le [guide de démarrage](https://cog.run/getting-started/) accompagne un premier modèle. Sous Windows, suivez les étapes Linux dans WSL 2."
      },
      features: {
        id: "key-features",
        title: "Ce que fait Cog",
        items: [
          "**Génération du Dockerfile.** Selon le README, Cog choisit des combinaisons compatibles de CUDA, PyTorch et Python.",
          "**Exécution locale.** `cog run` construit l’image et lance une prédiction sur votre machine.",
          "**Serveur HTTP.** `cog serve` démarre l’API sur le port 8393, publié sur 127.0.0.1, selon le [guide de déploiement](https://cog.run/deploy/).",
          "**GPU ou CPU.** Ajoutez `gpu: true` avec un GPU Nvidia ; le guide montre aussi un lancement sur CPU."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Les prédictions tournent là où vous lancez le conteneur, mais la construction et la vérification des mises à jour utilisent le réseau.** Cog cherche par défaut les images de base sur r8.im, selon la [référence des variables](https://cog.run/environment/), et le code du modèle peut télécharger des poids ou appeler d’autres services.",
          "La [politique de confidentialité de Replicate](https://replicate.com/privacy) désigne Replicate, LLC., à San Francisco, et décrit son site et ses services."
        ],
        callouts: [
          {
            type: "note",
            text: "La requête décrite vient de la lecture du code source."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Limites et points ouverts",
        items: [
          "**Aucune authentification décrite.** Les pages HTTP et déploiement consultées ne mentionnent ni mot de passe ni clé API pour le serveur du modèle : ne l’exposez pas sans protection.",
          "**Du code à écrire.** La classe d’exécution en Python est à votre charge.",
          "**Windows.** Pas de prise en charge native ; la voie documentée est WSL 2."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Cog",
        numberedItems: [
          "Installez Docker. Avec Docker Engine au lieu de Docker Desktop, installez aussi Buildx.",
          "Installez Cog : `brew install replicate/tap/cog` sur macOS, ou le script d’installation de cog.run sous Linux et WSL 2.",
          "Dans le dossier du modèle, lancez `cog init` pour créer `cog.yaml` et `run.py`.",
          "Indiquez la version de Python et les paquets dans `cog.yaml`, puis complétez `setup()` et `run()` dans `run.py`.",
          "Testez une prédiction avec `cog run -i image=@input.jpg`.",
          "Démarrez l’API avec `cog serve` ; elle écoute sur 127.0.0.1, port 8393.",
          "Facultatif : définissez `COG_NO_UPDATE_CHECK=1` au préalable pour couper la vérification des mises à jour."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        items: [
          "**Systèmes :** macOS, Linux ou Windows 11 avec WSL 2.",
          "**Docker :** obligatoire.",
          "**GPU :** facultatif ; ajoutez `gpu: true` dans `cog.yaml` pour une carte Nvidia.",
          "**Mémoire et disque :** dépendent de votre modèle ; les pages lues ne donnent pas de minimum général."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        items: [
          "**Votre modèle :** Cog emballe le code et les poids que vous fournissez, par exemple un fichier `weights.pth` chargé dans `setup()`.",
          "**Sur votre machine :** `cog run` et `cog serve` s’exécutent dans un conteneur Docker local.",
          "**Réseau :** la construction télécharge des images de base et des paquets Python, et votre code peut télécharger des poids."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Construire une image :** `cog build -t my-model`.",
          "**L’exécuter en local seulement :** `docker run -d -p 127.0.0.1:5000:5000 my-model` (ajoutez `--gpus all` pour un modèle GPU).",
          "**Envoyer une requête :** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**Voir les entrées :** ouvrez `/openapi.json` sur le serveur lancé."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Envoyer les entrées sans l’objet `input`.** Le [guide de déploiement](https://cog.run/deploy/) impose de les placer dans un objet `\"input\"`.",
          "**Appeler le port 5000 après `cog serve`.** Le port par défaut est alors 8393.",
          "**Docker Engine sans Buildx.** La construction en a besoin.",
          "**Alerte macOS lors d’une installation manuelle.** Le [README](https://github.com/replicate/cog) explique comment retirer l’attribut de quarantaine ; ne le faites que pour un binaire issu des releases officielles."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Licence",
          "Quand le préférer"
        ],
        rows: [
          {
            Outil: "[OpenLLM](/fr/power-local-llm/openllm-review)",
            Licence: "Apache 2.0",
            "Quand le préférer": "Vous voulez un LLM ouvert derrière une API"
          },
          {
            Outil: "[KServe](/fr/power-local-llm/kserve-review)",
            Licence: "Apache 2.0",
            "Quand le préférer": "Vous servez des modèles sur Kubernetes"
          },
          {
            Outil: "[RamaLama](/fr/power-local-llm/ramalama-review)",
            Licence: "MIT",
            "Quand le préférer": "Vous lancez des modèles prêts en conteneurs"
          }
        ],
        note: "Vérifiez les conditions actuelles auprès de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Cog est-il gratuit ?",
            a: "Le dépôt est sous Apache 2.0, l’outil s’utilise donc sans payer. L’hébergement chez Replicate est un service distinct."
          },
          {
            q: "Faut-il un compte Replicate ?",
            a: "Pas pour construire et exécuter en local. La connexion sert à envoyer une image vers le registre r8.im."
          },
          {
            q: "Cog fonctionne-t-il sans GPU ?",
            a: "Oui, le guide de déploiement montre un exemple sur CPU. L’utilité sur CPU dépend du modèle."
          },
          {
            q: "Comment arrêter la vérification des mises à jour ?",
            a: "Définissez la variable d’environnement COG_NO_UPDATE_CHECK avec une valeur non vide."
          },
          {
            q: "Pourquoi http://127.0.0.1:5000 ne répond-il pas après `cog serve` ?",
            a: "Parce que `cog serve` utilise par défaut le port 8393. Ouvrez ce port, ou lancez `cog serve -p 5000`. Le port 5000 est celui de l’image construite lorsque vous la lancez avec `docker run`."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Cog convient aux développeurs qui ont leur propre code de modèle et veulent un conteneur reproductible avec une API. Avant le premier usage, réglez la vérification des mises à jour et ne publiez le port que là où vous le voulez. Pour simplement discuter avec un modèle existant, un lanceur de modèles local est plus simple."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[replicate/cog](https://github.com/replicate/cog), README, licence, versions et commits, consultés le 25 décembre 2026.",
          "[Code de la vérification des mises à jour](https://github.com/replicate/cog/blob/main/pkg/update/update.go), données envoyées et désactivation.",
          "[Variables d’environnement](https://cog.run/environment/) et [guide de déploiement](https://cog.run/deploy/), registre, ports et serveur.",
          "[Publication des ports Docker](https://docs.docker.com/engine/network/port-publishing/), adresses par défaut.",
          "[Politique de confidentialité de Replicate](https://replicate.com/privacy), société et lieu."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenLLM](/fr/power-local-llm/openllm-review) : des LLM ouverts derrière une API.",
          "[KServe](/fr/power-local-llm/kserve-review) : servir des modèles sur Kubernetes.",
          "[RamaLama](/fr/power-local-llm/ramalama-review) : des modèles locaux en conteneurs.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Reseña de Cog: empaqueta un modelo en una imagen Docker",
    seoTitle: "Reseña de Cog: tu modelo en una imagen Docker con API",
    intro: "[Cog](https://cog.run/) es una herramienta de terminal de Replicate con licencia Apache 2.0 que empaqueta un modelo de aprendizaje automático en una imagen Docker con servidor HTTP. Puedes ejecutar la imagen en tu equipo. Abajo tienes la instalación, los requisitos, ejemplos, puertos y errores comunes, a partir de la documentación y el repositorio oficiales, leídos el 25 de diciembre de 2026 y el 1 de enero de 2027.",
    metaDescription: "Cog empaqueta tu modelo en una imagen Docker con API HTTP y versiones CUDA compatibles. Instalación, puertos, actualizaciones y licencia.",
    twitterDescription: "Cog empaqueta tu modelo en una imagen Docker con API HTTP y versiones CUDA compatibles. Instalación, puertos, actualizaciones y licencia.",
    audience: "Desarrolladores que quieren ejecutar o distribuir su propio modelo en un contenedor y saber qué exponen la herramienta y el servidor.",
    readTime: "4 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Cog",
    targetKeywords: [
      "análisis de Cog",
      "replicate cog",
      "cog docker aprendizaje automático",
      "cog.run",
      "cog yaml",
      "cog serve",
      "empaquetar modelo en docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Cog convierte el código de tu modelo y un breve archivo de configuración en una imagen Docker con API HTTP, y elige por ti versiones compatibles de CUDA, PyTorch y Python, según el [README](https://github.com/replicate/cog).** La imagen puede ejecutarse en tu propio equipo. La herramienta de terminal también busca nuevas versiones y envía su versión y el tipo de sistema; `COG_NO_UPDATE_CHECK` lo desactiva.",
    quickAnswerTop: {
      es: {
        question: "¿Envía Cog datos cuando se usa en local?",
        answer: "Sí, para comprobar actualizaciones. El [código fuente](https://github.com/replicate/cog/blob/main/pkg/update/update.go) muestra una petición a update.cog.run con la versión de Cog, el commit, el sistema operativo y la arquitectura del procesador.",
        bullets: [
          "Defina `COG_NO_UPDATE_CHECK=1` para desactivar la comprobación.",
          "`cog serve` publica en 127.0.0.1 de forma predeterminada.",
          "Si lanza Docker usted mismo, indique la dirección: `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Cog",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Cog?",
        anchor: "what-is-cog"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Qué hace Cog",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Límites y puntos abiertos",
        anchor: "limits"
      },
      {
        label: "Cómo configurar Cog",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog es una herramienta de línea de comandos que empaqueta un modelo de aprendizaje automático en un contenedor Docker con una API HTTP de predicción."
          },
          {
            type: "plain-terms",
            text: "Usted anota en un archivo lo que necesita el modelo y escribe algo de Python. Cog construye el contenedor sin que escriba el Dockerfile."
          }
        ],
        items: [
          "Mantenimiento: la versión 0.23.1 se publicó el 20 de octubre de 2026. El commit más reciente de la rama principal que vimos es del 23 de noviembre de 2026.",
          "Licencia: Apache 2.0.",
          "Requiere Docker; funciona en macOS, Linux y Windows 11 con WSL 2.",
          "La comprobación sigue activa hasta que defina la variable."
        ],
        callouts: [
          {
            type: "note",
            text: "Según la documentación y el repositorio, consultados el 25 de diciembre de 2026 y el 1 de enero de 2027. PromptQuorum no ha ejecutado ni medido Cog."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Cog",
        content: "**Instale primero Docker y decida sobre la comprobación de actualizaciones y el puerto del servidor.**",
        items: [
          "Docker es obligatorio; con Docker Engine en lugar de Docker Desktop también necesita Buildx, según el [README](https://github.com/replicate/cog).",
          "Actualizaciones: la [referencia de variables](https://cog.run/environment/) indica que cualquier valor en COG_NO_UPDATE_CHECK las desactiva.",
          "Puerto: el ejemplo `docker run -p 5000:5000` del README no indica dirección, y [Docker](https://docs.docker.com/engine/network/port-publishing/) publica entonces el puerto en todas las direcciones del equipo. Con `-p 127.0.0.1:5000:5000` queda local.",
          "Alternativas: [OpenLLM](/es/power-local-llm/openllm-review), [KServe](/es/power-local-llm/kserve-review) o [RamaLama](/es/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "¿Qué es Cog?",
        content: [
          "**Cog es una herramienta para empaquetar modelos, no una aplicación de chat.** El entorno se describe en `cog.yaml` y el modelo en un archivo Python. Según el [README](https://github.com/replicate/cog), Cog construye una imagen Docker y genera una API HTTP con esquema OpenAPI a partir de las entradas y salidas.",
          "La misma imagen se ejecuta en su servidor o puede subirse a un registro, incluido el de Replicate. Subirla es opcional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Homebrew o un script instalan el comando; Docker es un requisito aparte.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "`brew install replicate/tap/cog`"
          },
          {
            "Opción": "Linux, WSL 2",
            "Cómo obtenerlo": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "0.23.1 del 20 de octubre de 2026"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[cog.run](https://cog.run/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[replicate/cog](https://github.com/replicate/cog), Apache 2.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "La [guía de inicio](https://cog.run/getting-started/) recorre un primer modelo. En Windows siga los pasos de Linux dentro de WSL 2."
      },
      features: {
        id: "key-features",
        title: "Qué hace Cog",
        items: [
          "**Generación del Dockerfile.** Según el README, Cog elige combinaciones compatibles de CUDA, PyTorch y Python.",
          "**Ejecución local.** `cog run` construye la imagen y lanza una predicción en su equipo.",
          "**Servidor HTTP.** `cog serve` arranca la API en el puerto 8393, publicado en 127.0.0.1, según la [guía de despliegue](https://cog.run/deploy/).",
          "**GPU o CPU.** Añada `gpu: true` con una GPU Nvidia; la guía muestra también un arranque en CPU."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Las predicciones se ejecutan donde usted inicia el contenedor, pero construir y comprobar actualizaciones usan la red.** Cog busca por defecto las imágenes base en r8.im, según la [referencia de variables](https://cog.run/environment/), y el código del modelo puede descargar pesos o llamar a otros servicios.",
          "La [política de privacidad de Replicate](https://replicate.com/privacy) identifica a Replicate, LLC., de San Francisco, y describe su sitio y sus servicios."
        ],
        callouts: [
          {
            type: "note",
            text: "La petición descrita procede de la lectura del código fuente."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Límites y puntos abiertos",
        items: [
          "**No se describe autenticación.** Las páginas de HTTP y despliegue consultadas no mencionan contraseña ni clave de API para el servidor del modelo: no lo exponga sin protección.",
          "**Hay que programar.** La clase de ejecución en Python la escribe usted.",
          "**Windows.** No hay soporte nativo; la vía documentada es WSL 2."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Cog",
        numberedItems: [
          "Instala Docker. Con Docker Engine en lugar de Docker Desktop, instala también Buildx.",
          "Instala Cog: `brew install replicate/tap/cog` en macOS, o el script de cog.run en Linux y WSL 2.",
          "En la carpeta del modelo, ejecuta `cog init` para crear `cog.yaml` y `run.py`.",
          "Indica la versión de Python y los paquetes en `cog.yaml` y completa `setup()` y `run()` en `run.py`.",
          "Prueba una predicción con `cog run -i image=@input.jpg`.",
          "Arranca la API con `cog serve`; escucha en 127.0.0.1, puerto 8393.",
          "Opcional: define antes `COG_NO_UPDATE_CHECK=1` para desactivar la comprobación de versiones."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Sistemas:** macOS, Linux o Windows 11 con WSL 2.",
          "**Docker:** obligatorio.",
          "**GPU:** opcional; añade `gpu: true` en `cog.yaml` para una GPU Nvidia.",
          "**Memoria y disco:** dependen de tu modelo; las páginas leídas no fijan un mínimo general."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**Tu propio modelo:** Cog empaqueta el código y los pesos que aportes, por ejemplo un archivo `weights.pth` cargado en `setup()`.",
          "**En tu equipo:** `cog run` y `cog serve` se ejecutan en un contenedor Docker local.",
          "**Red:** al construir se descargan imágenes base y paquetes de Python, y tu código puede descargar pesos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Construir una imagen:** `cog build -t my-model`.",
          "**Ejecutarla solo en local:** `docker run -d -p 127.0.0.1:5000:5000 my-model` (añade `--gpus all` para un modelo con GPU).",
          "**Enviar una petición:** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**Ver las entradas:** abre `/openapi.json` en el servidor en marcha."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Enviar entradas sin el objeto `input`.** La [guía de despliegue](https://cog.run/deploy/) exige meterlas en un objeto `\"input\"`.",
          "**Llamar al puerto 5000 tras `cog serve`.** Ahí el predeterminado es 8393.",
          "**Docker Engine sin Buildx.** Se necesita para construir.",
          "**Aviso de macOS en la instalación manual.** El [README](https://github.com/replicate/cog) explica cómo quitar la marca de cuarentena; hazlo solo con un binario de las releases oficiales."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Licencia",
          "Cuándo encaja mejor"
        ],
        rows: [
          {
            Herramienta: "[OpenLLM](/es/power-local-llm/openllm-review)",
            Licencia: "Apache 2.0",
            "Cuándo encaja mejor": "Quiere un LLM abierto detrás de una API"
          },
          {
            Herramienta: "[KServe](/es/power-local-llm/kserve-review)",
            Licencia: "Apache 2.0",
            "Cuándo encaja mejor": "Sirve modelos en un clúster de Kubernetes"
          },
          {
            Herramienta: "[RamaLama](/es/power-local-llm/ramalama-review)",
            Licencia: "MIT",
            "Cuándo encaja mejor": "Ejecuta modelos ya preparados en contenedores"
          }
        ],
        note: "Consulta las condiciones actuales en cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cog es gratis?",
            a: "El repositorio tiene licencia Apache 2.0, así que la herramienta se usa sin pagar. El alojamiento en Replicate es un servicio aparte."
          },
          {
            q: "¿Necesito una cuenta de Replicate?",
            a: "No para construir y ejecutar en local. El inicio de sesión sirve para subir imágenes al registro r8.im."
          },
          {
            q: "¿Funciona Cog sin GPU?",
            a: "Sí, la guía de despliegue muestra un ejemplo en CPU. Que sea útil en CPU depende del modelo."
          },
          {
            q: "¿Cómo desactivo la comprobación de actualizaciones?",
            a: "Defina la variable de entorno COG_NO_UPDATE_CHECK con cualquier valor no vacío."
          },
          {
            q: "¿Por qué http://127.0.0.1:5000 no responde tras `cog serve`?",
            a: "Porque `cog serve` usa por defecto el puerto 8393. Abre ese puerto o arranca con `cog serve -p 5000`. En el puerto 5000 escucha la imagen construida cuando la arrancas con `docker run`."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Cog encaja con desarrolladores que tienen su propio código de modelo y quieren un contenedor reproducible con API. Antes de usarlo, decida sobre la comprobación de actualizaciones y publique el puerto solo donde quiera. Si solo quiere conversar con un modelo existente, un ejecutor local de modelos es más sencillo."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[replicate/cog](https://github.com/replicate/cog), README, licencia, versiones y commits, consultados el 25 de diciembre de 2026.",
          "[Código de la comprobación de actualizaciones](https://github.com/replicate/cog/blob/main/pkg/update/update.go), datos enviados y desactivación.",
          "[Variables de entorno](https://cog.run/environment/) y [guía de despliegue](https://cog.run/deploy/), registro, puertos y servidor.",
          "[Publicación de puertos en Docker](https://docs.docker.com/engine/network/port-publishing/), direcciones predeterminadas.",
          "[Política de privacidad de Replicate](https://replicate.com/privacy), empresa y ubicación."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenLLM](/es/power-local-llm/openllm-review): LLM abiertos detrás de una API.",
          "[KServe](/es/power-local-llm/kserve-review): servir modelos en Kubernetes.",
          "[RamaLama](/es/power-local-llm/ramalama-review): modelos locales en contenedores.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Análise do Cog: empacote um modelo em imagem Docker com API",
    seoTitle: "Análise do Cog: seu modelo em imagem Docker com API HTTP",
    intro: "[Cog](https://cog.run/) é uma ferramenta de linha de comando da Replicate, com licença Apache 2.0, que empacota um modelo de aprendizado de máquina em uma imagem Docker com servidor HTTP. Você pode rodar essa imagem na sua máquina. Abaixo estão a instalação, os requisitos, exemplos, portas e erros comuns, com base na documentação e no repositório oficiais, lidos em 25 de dezembro de 2026 e 1º de janeiro de 2027.",
    metaDescription: "O Cog empacota seu modelo em uma imagem Docker com API HTTP e versões CUDA compatíveis. Instalação, portas, atualizações e licença.",
    twitterDescription: "O Cog empacota seu modelo em uma imagem Docker com API HTTP e versões CUDA compatíveis. Instalação, portas, atualizações e licença.",
    audience: "Desenvolvedores que querem executar ou distribuir o próprio modelo em um contêiner e saber o que a ferramenta e o servidor expõem.",
    readTime: "4 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Cog",
    targetKeywords: [
      "análise do Cog",
      "replicate cog",
      "cog docker aprendizado de máquina",
      "cog.run",
      "cog yaml",
      "cog serve",
      "empacotar modelo no docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Cog transforma o código do seu modelo e um arquivo curto de configuração em uma imagem Docker com API HTTP e escolhe para você versões compatíveis de CUDA, PyTorch e Python, segundo o [README](https://github.com/replicate/cog).** A imagem roda na sua própria máquina. A ferramenta de linha de comando também procura novas versões e envia sua versão e o tipo de sistema; `COG_NO_UPDATE_CHECK` desliga isso.",
    quickAnswerTop: {
      pt: {
        question: "O Cog envia dados no uso local?",
        answer: "Sim, para verificar atualizações. O [código-fonte](https://github.com/replicate/cog/blob/main/pkg/update/update.go) mostra uma requisição a update.cog.run com a versão do Cog, o commit, o sistema operacional e a arquitetura do processador.",
        bullets: [
          "Defina `COG_NO_UPDATE_CHECK=1` para desligar a verificação.",
          "`cog serve` publica em 127.0.0.1 por padrão.",
          "Ao iniciar o Docker por conta própria, informe o endereço: `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Cog",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Cog?",
        anchor: "what-is-cog"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "O que o Cog faz",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Limites e pontos em aberto",
        anchor: "limits"
      },
      {
        label: "Como configurar o Cog",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leia também",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Cog é uma ferramenta de linha de comando que empacota um modelo de aprendizado de máquina em um contêiner Docker com uma API HTTP de previsão."
          },
          {
            type: "plain-terms",
            text: "Você lista em um arquivo o que o modelo precisa e escreve um pouco de Python. O Cog monta o contêiner sem você escrever o Dockerfile."
          }
        ],
        items: [
          "Manutenção: a versão 0.23.1 saiu em 20 de outubro de 2026. O commit mais recente da branch principal que vimos é de 23 de novembro de 2026.",
          "Licença: Apache 2.0.",
          "Exige Docker; roda em macOS, Linux e Windows 11 com WSL 2.",
          "A verificação fica ativa até você definir a variável."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base na documentação e no repositório, lidos em 25 de dezembro de 2026 e 1º de janeiro de 2027. A PromptQuorum não executou nem mediu o Cog."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Cog",
        content: "**Instale primeiro o Docker e decida sobre a verificação de atualizações e a porta do servidor.**",
        items: [
          "O Docker é obrigatório; com o Docker Engine em vez do Docker Desktop, também é preciso o Buildx, segundo o [README](https://github.com/replicate/cog).",
          "Atualizações: a [referência de variáveis](https://cog.run/environment/) diz que qualquer valor em COG_NO_UPDATE_CHECK as desliga.",
          "Porta: o exemplo `docker run -p 5000:5000` do README não informa endereço, e o [Docker](https://docs.docker.com/engine/network/port-publishing/) então publica a porta em todos os endereços da máquina. Com `-p 127.0.0.1:5000:5000` ela fica local.",
          "Alternativas: [OpenLLM](/pt/power-local-llm/openllm-review), [KServe](/pt/power-local-llm/kserve-review) ou [RamaLama](/pt/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "O que é o Cog?",
        content: [
          "**O Cog é uma ferramenta de empacotamento de modelos, não um aplicativo de chat.** O ambiente é descrito em `cog.yaml` e o modelo em um arquivo Python. Segundo o [README](https://github.com/replicate/cog), o Cog cria uma imagem Docker e gera uma API HTTP com esquema OpenAPI a partir das entradas e saídas.",
          "A mesma imagem roda no seu servidor ou pode ser enviada a um registro, inclusive o da Replicate. O envio é opcional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Homebrew ou um script instalam o comando; o Docker é um requisito à parte.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "`brew install replicate/tap/cog`"
          },
          {
            "Opção": "Linux, WSL 2",
            "Como obter": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            "Opção": "Versão",
            "Como obter": "0.23.1 de 20 de outubro de 2026"
          },
          {
            "Opção": "Site",
            "Como obter": "[cog.run](https://cog.run/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[replicate/cog](https://github.com/replicate/cog), Apache 2.0"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "O [guia inicial](https://cog.run/getting-started/) acompanha um primeiro modelo. No Windows, siga os passos do Linux dentro do WSL 2."
      },
      features: {
        id: "key-features",
        title: "O que o Cog faz",
        items: [
          "**Geração do Dockerfile.** Segundo o README, o Cog escolhe combinações compatíveis de CUDA, PyTorch e Python.",
          "**Execução local.** `cog run` monta a imagem e roda uma previsão na sua máquina.",
          "**Servidor HTTP.** `cog serve` inicia a API na porta 8393, publicada em 127.0.0.1, conforme o [guia de implantação](https://cog.run/deploy/).",
          "**GPU ou CPU.** Acrescente `gpu: true` com uma GPU Nvidia; o guia também mostra a execução em CPU."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**As previsões rodam onde você inicia o contêiner, mas a montagem e a verificação de atualizações usam a rede.** O Cog busca as imagens base em r8.im por padrão, segundo a [referência de variáveis](https://cog.run/environment/), e o código do modelo pode baixar pesos ou chamar outros serviços.",
          "A [política de privacidade da Replicate](https://replicate.com/privacy) identifica a Replicate, LLC., de San Francisco, e trata do site e dos serviços dela."
        ],
        callouts: [
          {
            type: "note",
            text: "A requisição descrita vem da leitura do código-fonte."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Limites e pontos em aberto",
        items: [
          "**Nenhuma autenticação descrita.** As páginas de HTTP e implantação lidas não citam senha nem chave de API para o servidor do modelo: não o exponha sem proteção própria.",
          "**É preciso programar.** A classe de execução em Python é escrita por você.",
          "**Windows.** Não há suporte nativo; o caminho documentado é o WSL 2."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Cog",
        numberedItems: [
          "Instale o Docker. Com Docker Engine em vez do Docker Desktop, instale também o Buildx.",
          "Instale o Cog: `brew install replicate/tap/cog` no macOS, ou o script do cog.run no Linux e no WSL 2.",
          "Na pasta do modelo, rode `cog init` para criar `cog.yaml` e `run.py`.",
          "Informe a versão do Python e os pacotes no `cog.yaml` e preencha `setup()` e `run()` no `run.py`.",
          "Teste uma previsão com `cog run -i image=@input.jpg`.",
          "Inicie a API com `cog serve`; ela escuta em 127.0.0.1, porta 8393.",
          "Opcional: defina antes `COG_NO_UPDATE_CHECK=1` para desligar a verificação de versões."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Sistemas:** macOS, Linux ou Windows 11 com WSL 2.",
          "**Docker:** obrigatório.",
          "**GPU:** opcional; adicione `gpu: true` no `cog.yaml` para uma GPU Nvidia.",
          "**Memória e disco:** dependem do seu modelo; as páginas lidas não dão um mínimo geral."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Seu próprio modelo:** o Cog empacota o código e os pesos que você fornece, por exemplo um arquivo `weights.pth` carregado no `setup()`.",
          "**Na sua máquina:** `cog run` e `cog serve` rodam em um contêiner Docker local.",
          "**Rede:** na construção são baixadas imagens base e pacotes Python, e seu código pode baixar pesos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Construir uma imagem:** `cog build -t my-model`.",
          "**Rodar só localmente:** `docker run -d -p 127.0.0.1:5000:5000 my-model` (acrescente `--gpus all` para modelo com GPU).",
          "**Enviar uma requisição:** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**Ver as entradas:** abra `/openapi.json` no servidor em execução."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Enviar entradas sem o objeto `input`.** O [guia de implantação](https://cog.run/deploy/) exige que fiquem dentro de um objeto `\"input\"`.",
          "**Chamar a porta 5000 depois do `cog serve`.** Ali o padrão é 8393.",
          "**Docker Engine sem Buildx.** Ele é necessário para construir.",
          "**Aviso do macOS na instalação manual.** O [README](https://github.com/replicate/cog) mostra como remover a marca de quarentena; faça isso só com um binário das releases oficiais."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Licença",
          "Quando é a melhor opção"
        ],
        rows: [
          {
            Ferramenta: "[OpenLLM](/pt/power-local-llm/openllm-review)",
            "Licença": "Apache 2.0",
            "Quando é a melhor opção": "Você quer um LLM aberto atrás de uma API"
          },
          {
            Ferramenta: "[KServe](/pt/power-local-llm/kserve-review)",
            "Licença": "Apache 2.0",
            "Quando é a melhor opção": "Você serve modelos em um cluster Kubernetes"
          },
          {
            Ferramenta: "[RamaLama](/pt/power-local-llm/ramalama-review)",
            "Licença": "MIT",
            "Quando é a melhor opção": "Você roda modelos prontos em contêineres"
          }
        ],
        note: "Confira os termos atuais em cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Cog é gratuito?",
            a: "O repositório usa Apache 2.0, então a ferramenta não é paga. A hospedagem na Replicate é um serviço separado."
          },
          {
            q: "Preciso de conta na Replicate?",
            a: "Não para montar e executar localmente. O login serve para enviar imagens ao registro r8.im."
          },
          {
            q: "O Cog funciona sem GPU?",
            a: "Sim, o guia de implantação mostra um exemplo em CPU. A utilidade em CPU depende do modelo."
          },
          {
            q: "Como desligo a verificação de atualizações?",
            a: "Defina a variável de ambiente COG_NO_UPDATE_CHECK com qualquer valor não vazio."
          },
          {
            q: "Por que http://127.0.0.1:5000 não responde depois do `cog serve`?",
            a: "Porque o `cog serve` usa por padrão a porta 8393. Acesse essa porta ou inicie com `cog serve -p 5000`. Na porta 5000 escuta a imagem construída quando você a inicia com `docker run`."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Cog serve a desenvolvedores que têm o próprio código de modelo e querem um contêiner reproduzível com API. Antes do primeiro uso, decida sobre a verificação de atualizações e publique a porta só onde quiser. Para apenas conversar com um modelo existente, um executor local de modelos é mais simples."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[replicate/cog](https://github.com/replicate/cog), README, licença, versões e commits, lidos em 25 de dezembro de 2026.",
          "[Código da verificação de atualizações](https://github.com/replicate/cog/blob/main/pkg/update/update.go), dados enviados e como desligar.",
          "[Variáveis de ambiente](https://cog.run/environment/) e [guia de implantação](https://cog.run/deploy/), registro, portas e servidor.",
          "[Publicação de portas no Docker](https://docs.docker.com/engine/network/port-publishing/), endereços padrão.",
          "[Política de privacidade da Replicate](https://replicate.com/privacy), empresa e local."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[OpenLLM](/pt/power-local-llm/openllm-review): LLMs abertos atrás de uma API.",
          "[KServe](/pt/power-local-llm/kserve-review): modelos servidos no Kubernetes.",
          "[RamaLama](/pt/power-local-llm/ramalama-review): modelos locais em contêineres.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Cogレビュー：モデルをAPI付きDockerイメージに",
    seoTitle: "Cogレビュー：自作モデルをAPI付きDockerに",
    intro: "[Cog](https://cog.run/)はReplicateが公開するApache 2.0のコマンドラインツールで、機械学習モデルをHTTPサーバー付きのDockerイメージにまとめます。イメージは自分のマシンでも動かせます。以下では、2026年12月25日と2027年1月1日に確認した公式ドキュメントとリポジトリをもとに、導入手順、必要な環境、使用例、ポート、よくある間違いをまとめます。",
    metaDescription: "Cogはモデルを、HTTP API付きで互換CUDA環境のDockerイメージにまとめます。導入手順、ポート、更新確認の設定、ライセンスを解説。",
    twitterDescription: "Cogはモデルを、HTTP API付きで互換CUDA環境のDockerイメージにまとめます。導入手順、ポート、更新確認の設定、ライセンスを解説。",
    audience: "自作モデルをコンテナで実行・配布したく、ツールとサーバーが何を外に出すか知りたい開発者。",
    readTime: "4分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cog レビュー",
    targetKeywords: [
      "Cog レビュー",
      "replicate cog",
      "cog docker 機械学習",
      "cog.run",
      "cog yaml",
      "cog serve",
      "モデル docker 化"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Cogは、モデルのコードと短い設定ファイルからHTTP API付きのDockerイメージを作り、[README](https://github.com/replicate/cog)によると、互換性のあるCUDA、PyTorch、Pythonの組み合わせを自動で選びます。** イメージは自分のマシンでも動かせます。コマンドラインツールは新しい版の確認も行い、その際にツールのバージョンとシステムの種類を送信します。`COG_NO_UPDATE_CHECK`で無効にできます。",
    quickAnswerTop: {
      ja: {
        question: "ローカル利用でもCogは情報を送りますか。",
        answer: "はい、更新確認のためです。[ソースコード](https://github.com/replicate/cog/blob/main/pkg/update/update.go)では、Cogのバージョン、コミット、OS、CPUアーキテクチャをupdate.cog.runへ送る処理が確認できます。",
        bullets: [
          "`COG_NO_UPDATE_CHECK=1`を設定すると確認を止められます。",
          "`cog serve`は既定で127.0.0.1に公開します。",
          "自分でDockerを起動する場合は`-p 127.0.0.1:5000:5000`のようにアドレスを指定します。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Cogを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Cogとは",
        anchor: "what-is-cog"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Cogの主な機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "制限と不明点",
        anchor: "limits"
      },
      {
        label: "Cogのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cogは、機械学習モデルをHTTP推論APIを持つDockerコンテナにまとめるコマンドラインツールです。"
          },
          {
            type: "plain-terms",
            text: "必要な環境を1つのファイルに書き、Pythonを少し用意すると、Dockerfileを自分で書かずにコンテナができます。"
          }
        ],
        items: [
          "保守状況：バージョン0.23.1は2026年10月20日に公開されました。確認できたメインブランチの最新コミットは2026年11月23日です。",
          "ライセンス：Apache 2.0。",
          "Dockerが必要。macOS、Linux、WSL 2を使うWindows 11で動きます。",
          "変数を設定するまで更新確認は有効です。"
        ],
        callouts: [
          {
            type: "note",
            text: "2026年12月25日と2027年1月1日に確認した公式ドキュメントとリポジトリに基づきます。PromptQuorumは実行も計測もしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Cogを導入する前に",
        content: "**先にDockerを入れ、更新確認とサーバーのポートの扱いを決めます。**",
        items: [
          "Dockerは必須です。[README](https://github.com/replicate/cog)によると、Docker DesktopではなくDocker Engineを使う場合はBuildxも必要です。",
          "更新確認：[環境変数リファレンス](https://cog.run/environment/)によると、COG_NO_UPDATE_CHECKに何か値を入れると無効になります。",
          "ポート：READMEの例`docker run -p 5000:5000`はホストアドレスを指定しておらず、この場合[Docker](https://docs.docker.com/engine/network/port-publishing/)はすべてのアドレスに公開します。`-p 127.0.0.1:5000:5000`ならローカルに限定できます。",
          "代替：[OpenLLM](/ja/power-local-llm/openllm-review)、[KServe](/ja/power-local-llm/kserve-review)、[RamaLama](/ja/power-local-llm/ramalama-review)。"
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "Cogとは",
        content: [
          "**Cogはモデルを梱包するツールで、チャットアプリではありません。** 環境は`cog.yaml`、モデルはPythonファイルに記述します。[README](https://github.com/replicate/cog)によると、CogはDockerイメージを作り、入出力からOpenAPIスキーマ付きのHTTP APIを生成します。",
          "同じイメージは自分のサーバーで動かすことも、Replicateを含むレジストリに送ることもできます。送信は任意です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Homebrewか導入スクリプトでコマンドを入れます。Dockerは別途必要です。**"
        ],
        columns: [
          "方法",
          "入手手順"
        ],
        rows: [
          {
            "方法": "macOS",
            "入手手順": "`brew install replicate/tap/cog`"
          },
          {
            "方法": "Linux、WSL 2",
            "入手手順": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            "方法": "バージョン",
            "入手手順": "0.23.1（2026年10月20日公開）"
          },
          {
            "方法": "公式サイト",
            "入手手順": "[cog.run](https://cog.run/)"
          },
          {
            "方法": "ソースコード",
            "入手手順": "[replicate/cog](https://github.com/replicate/cog)、Apache 2.0"
          },
          {
            "方法": "プライバシー",
            "入手手順": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "[入門ガイド](https://cog.run/getting-started/)で最初のモデルを試す手順が説明されています。WindowsではWSL 2内でLinuxの手順に従います。"
      },
      features: {
        id: "key-features",
        title: "Cogの主な機能",
        items: [
          "**Dockerfileの生成。** READMEによると、CUDA、PyTorch、Pythonの互換する組み合わせを選びます。",
          "**ローカル実行。** `cog run`はイメージを作り、手元で推論を実行します。",
          "**HTTPサーバー。** [デプロイガイド](https://cog.run/deploy/)によると、`cog serve`はポート8393でAPIを起動し、127.0.0.1に公開します。",
          "**GPUとCPU。** Nvidia GPUがある場合は`gpu: true`を追加します。ガイドにはCPUでの起動例もあります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**推論はコンテナを起動した場所で動きますが、ビルドと更新確認はネットワークを使います。** [環境変数リファレンス](https://cog.run/environment/)によると、ベースイメージは既定でr8.imを参照します。モデルのコードが重みの取得や外部サービスの呼び出しを行う場合もあります。",
          "[Replicateのプライバシーポリシー](https://replicate.com/privacy)はサンフランシスコのReplicate, LLC.を事業者とし、同社のサイトとサービスを対象にしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "上記の更新確認はソースコードの読解に基づきます。"
          }
        ]
      },
      limits: {
        id: "limits",
        title: "制限と不明点",
        items: [
          "**認証の記載なし。** 確認したHTTPとデプロイのページには、モデルサーバーのパスワードやAPIキーの説明がありません。保護なしで公開しないでください。",
          "**コードが必要。** Pythonの実行クラスは自分で書きます。",
          "**Windows。** ネイティブ対応はなく、WSL 2が案内されています。"
        ]
      },
      setup: {
        id: "setup",
        title: "Cogのセットアップ手順",
        numberedItems: [
          "Dockerを入れます。Docker DesktopではなくDocker Engineを使う場合はBuildxも入れます。",
          "Cogを入れます。macOSは`brew install replicate/tap/cog`、LinuxとWSL 2はcog.runのインストールスクリプトです。",
          "モデルのフォルダーで`cog init`を実行し、`cog.yaml`と`run.py`を作ります。",
          "`cog.yaml`にPythonのバージョンとパッケージを書き、`run.py`の`setup()`と`run()`を記述します。",
          "`cog run -i image=@input.jpg`で推論を1回試します。",
          "`cog serve`でAPIを起動します。127.0.0.1の8393番で待ち受けます。",
          "任意：先に`COG_NO_UPDATE_CHECK=1`を設定すると、更新確認を止められます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**対応OS：** macOS、Linux、WSL 2を使うWindows 11。",
          "**Docker：** 必須です。",
          "**GPU：** 任意。NvidiaのGPUを使う場合は`cog.yaml`に`gpu: true`を指定します。",
          "**メモリとディスク：** モデル次第です。確認したページに一般的な最低値の記載はありません。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**自分のモデル：** Cogは用意したコードと重み（例：`setup()`で読み込む`weights.pth`）をまとめます。",
          "**自分のマシンで実行：** `cog run`と`cog serve`はローカルのDockerコンテナで動きます。",
          "**通信：** ビルド時にベースイメージとPythonパッケージを取得し、コードが重みをダウンロードする場合もあります。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**イメージを作る：** `cog build -t my-model`。",
          "**ローカルだけで動かす：** `docker run -d -p 127.0.0.1:5000:5000 my-model`（GPUモデルは`--gpus all`を追加）。",
          "**リクエストを送る：** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**入力を確認する：** 起動中のサーバーの`/openapi.json`を開きます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**`input`で包まずに入力を送る。** [デプロイガイド](https://cog.run/deploy/)では、`\"input\"`オブジェクトに入れる必要があります。",
          "**`cog serve`の後に5000番を呼ぶ。** 既定は8393番です。",
          "**BuildxのないDocker Engine。** ビルドに必要です。",
          "**手動インストール時のmacOSの警告。** [README](https://github.com/replicate/cog)に隔離属性を外す方法がありますが、公式リリースから入手したバイナリに限ってください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "ツール",
          "ライセンス",
          "向いている場合"
        ],
        rows: [
          {
            "ツール": "[OpenLLM](/ja/power-local-llm/openllm-review)",
            "ライセンス": "Apache 2.0",
            "向いている場合": "公開LLMをAPIで使いたい"
          },
          {
            "ツール": "[KServe](/ja/power-local-llm/kserve-review)",
            "ライセンス": "Apache 2.0",
            "向いている場合": "Kubernetesでモデルを提供する"
          },
          {
            "ツール": "[RamaLama](/ja/power-local-llm/ramalama-review)",
            "ライセンス": "MIT",
            "向いている場合": "既製のローカルモデルをコンテナで動かす"
          }
        ],
        note: "最新の条件は各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Cogは無料ですか。",
            a: "リポジトリはApache 2.0で、ツールは無料で使えます。Replicateでのホスティングは別のサービスです。"
          },
          {
            q: "Replicateのアカウントは必要ですか。",
            a: "ローカルでのビルドと実行には不要です。ログインはr8.imレジストリへ送るときに使います。"
          },
          {
            q: "GPUがなくても動きますか。",
            a: "はい、デプロイガイドにCPUの例があります。実用になるかはモデル次第です。"
          },
          {
            q: "更新確認を止めるには。",
            a: "環境変数COG_NO_UPDATE_CHECKに空でない値を設定します。"
          },
          {
            q: "`cog serve`の後、http://127.0.0.1:5000が応答しないのはなぜですか。",
            a: "`cog serve`の既定ポートは8393だからです。そのポートを開くか、`cog serve -p 5000`で起動してください。5000番は、ビルドしたイメージを`docker run`で起動したときのポートです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Cogは、自分のモデルコードがあり、再現しやすいAPI付きコンテナが欲しい開発者に向いています。使い始める前に更新確認の扱いを決め、ポートは必要な範囲にだけ公開してください。既存モデルと会話したいだけなら、ローカル向けのモデル実行ツールのほうが手軽です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[replicate/cog](https://github.com/replicate/cog)：README、ライセンス、リリース、コミット（2026年12月25日確認）。",
          "[更新確認のソースコード](https://github.com/replicate/cog/blob/main/pkg/update/update.go)：送信内容と無効化。",
          "[環境変数](https://cog.run/environment/)と[デプロイガイド](https://cog.run/deploy/)：レジストリ、ポート、サーバー。",
          "[Dockerのポート公開](https://docs.docker.com/engine/network/port-publishing/)：既定のホストアドレス。",
          "[Replicateのプライバシーポリシー](https://replicate.com/privacy)：事業者と所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenLLM](/ja/power-local-llm/openllm-review)のレビュー：公開LLMをAPIで提供。",
          "[KServe](/ja/power-local-llm/kserve-review)のレビュー：Kubernetesでのモデル提供。",
          "[RamaLama](/ja/power-local-llm/ramalama-review)のレビュー：コンテナでローカルモデル。",
          "[ローカルAIソフトのディレクトリ](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Cog 评测：把模型打包成带 API 的 Docker 镜像",
    seoTitle: "Cog 评测：把模型打包成带 API 的镜像",
    intro: "[Cog](https://cog.run/) 是 Replicate 推出的 Apache 2.0 命令行工具，把机器学习模型打包成带 HTTP 服务器的 Docker 镜像。镜像可以在自己的电脑上运行。下文根据 2026 年 12 月 25 日和 2027 年 1 月 1 日查阅的官方文档和仓库，整理安装步骤、环境要求、使用示例、端口和常见错误。",
    metaDescription: "Cog 把模型打包成带 HTTP API、CUDA 版本匹配的 Docker 镜像。介绍安装步骤、端口、版本检查设置和许可证。",
    twitterDescription: "Cog 把模型打包成带 HTTP API、CUDA 版本匹配的 Docker 镜像。介绍安装步骤、端口、版本检查设置和许可证。",
    audience: "想用容器运行或交付自有模型、并需要了解工具和服务器会暴露什么的开发者。",
    readTime: "阅读约4分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cog 评测",
    targetKeywords: [
      "Cog 评测",
      "replicate cog",
      "cog docker 机器学习",
      "cog.run",
      "cog yaml",
      "cog serve",
      "模型打包 docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据 [README](https://github.com/replicate/cog)，Cog 能把你的模型代码和一个简短的配置文件打包成带 HTTP API 的 Docker 镜像，并自动选择兼容的 CUDA、PyTorch 和 Python 版本。** 镜像可以在自己的电脑上运行。命令行工具还会检查新版本，并发送自身版本和系统类型；设置 `COG_NO_UPDATE_CHECK` 可关闭。",
    quickAnswerTop: {
      zh: {
        question: "本地使用时 Cog 会发送数据吗？",
        answer: "会，用于检查更新。[源代码](https://github.com/replicate/cog/blob/main/pkg/update/update.go)显示它向 update.cog.run 发送 Cog 版本、提交号、操作系统和处理器架构。",
        bullets: [
          "设置 `COG_NO_UPDATE_CHECK=1` 即可关闭检查。",
          "`cog serve` 默认只发布到 127.0.0.1。",
          "自己用 Docker 启动时写明地址：`-p 127.0.0.1:5000:5000`。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Cog 之前",
        anchor: "before-you-install"
      },
      {
        label: "Cog 是什么？",
        anchor: "what-is-cog"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Cog 能做什么",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "限制与未明事项",
        anchor: "limits"
      },
      {
        label: "如何设置 Cog",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代工具",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog 是一个命令行工具，把机器学习模型打包成带 HTTP 预测接口的 Docker 容器。"
          },
          {
            type: "plain-terms",
            text: "你在一个文件里写明模型需要什么，再写少量 Python，Cog 就会构建容器，不必自己写 Dockerfile。"
          }
        ],
        items: [
          "维护情况：0.23.1 版于 2026年10月20日发布。我们看到的主分支最新提交日期为 2026 年 11 月 23 日。",
          "许可证：Apache 2.0。",
          "需要 Docker；支持 macOS、Linux 和带 WSL 2 的 Windows 11。",
          "在设置变量之前，版本检查处于开启状态。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2026年12月25日和 2027年1月1日查阅的官方文档和代码仓库。PromptQuorum 未运行或测量过 Cog。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Cog 之前",
        content: "**先装好 Docker，再决定版本检查和服务端口怎么处理。**",
        items: [
          "Docker 是必需的；据 [README](https://github.com/replicate/cog)，如果用 Docker Engine 而非 Docker Desktop，还需要 Buildx。",
          "版本检查：[环境变量参考](https://cog.run/environment/)称，给 COG_NO_UPDATE_CHECK 设任意值即可关闭。",
          "端口：README 示例 `docker run -p 5000:5000` 没有指定主机地址，此时 [Docker](https://docs.docker.com/engine/network/port-publishing/) 会把端口发布到所有主机地址。用 `-p 127.0.0.1:5000:5000` 可限定本机。",
          "替代方案：[OpenLLM](/zh/power-local-llm/openllm-review)、[KServe](/zh/power-local-llm/kserve-review) 或 [RamaLama](/zh/power-local-llm/ramalama-review)。"
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "Cog 是什么？",
        content: [
          "**Cog 是模型打包工具，不是聊天应用。** 运行环境写在 `cog.yaml`，模型写在 Python 文件中。据 [README](https://github.com/replicate/cog)，Cog 会构建 Docker 镜像，并根据输入输出生成带 OpenAPI 模式的 HTTP API。",
          "同一镜像可以在自己的服务器上运行，也可以推送到包括 Replicate 在内的镜像仓库。推送是可选的。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**用 Homebrew 或安装脚本装命令；Docker 需另行安装。**"
        ],
        columns: [
          "方式",
          "如何获取"
        ],
        rows: [
          {
            "方式": "macOS",
            "如何获取": "`brew install replicate/tap/cog`"
          },
          {
            "方式": "Linux、WSL 2",
            "如何获取": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            "方式": "版本",
            "如何获取": "0.23.1，2026年10月20日发布"
          },
          {
            "方式": "网站",
            "如何获取": "[cog.run](https://cog.run/)"
          },
          {
            "方式": "源代码",
            "如何获取": "[replicate/cog](https://github.com/replicate/cog)，Apache 2.0"
          },
          {
            "方式": "隐私政策",
            "如何获取": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "[入门指南](https://cog.run/getting-started/)带你完成第一个模型。Windows 用户在 WSL 2 中按 Linux 步骤操作。"
      },
      features: {
        id: "key-features",
        title: "Cog 能做什么",
        items: [
          "**生成 Dockerfile。** 据 README，Cog 会选择相互兼容的 CUDA、PyTorch 和 Python 组合。",
          "**本地运行。** `cog run` 构建镜像并在本机执行一次预测。",
          "**HTTP 服务器。** 据[部署指南](https://cog.run/deploy/)，`cog serve` 在 8393 端口启动 API，并发布到 127.0.0.1。",
          "**GPU 或 CPU。** 有 Nvidia GPU 时添加 `gpu: true`；指南也给出了 CPU 启动示例。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**预测在你启动容器的地方运行，但构建和版本检查会用到网络。** 据[环境变量参考](https://cog.run/environment/)，基础镜像默认从 r8.im 查找；模型代码也可能下载权重或调用其他服务。",
          "[Replicate 隐私政策](https://replicate.com/privacy)写明运营方为位于旧金山的 Replicate, LLC.，内容针对其网站和服务。"
        ],
        callouts: [
          {
            type: "note",
            text: "上述版本检查请求来自对源代码的阅读。"
          }
        ]
      },
      limits: {
        id: "limits",
        title: "限制与未明事项",
        items: [
          "**未说明认证方式。** 查阅的 HTTP 和部署页面没有提到模型服务器的密码或 API 密钥，请勿在无保护的情况下对外开放。",
          "**需要写代码。** Python 运行类由你自己编写。",
          "**Windows。** 没有原生支持，文档给出的方式是 WSL 2。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Cog",
        numberedItems: [
          "安装 Docker。若用 Docker Engine 而非 Docker Desktop，还需安装 Buildx。",
          "安装 Cog：macOS 用 `brew install replicate/tap/cog`，Linux 和 WSL 2 用 cog.run 的安装脚本。",
          "在模型目录中运行 `cog init`，生成 `cog.yaml` 和 `run.py`。",
          "在 `cog.yaml` 中填写 Python 版本和依赖，并在 `run.py` 中编写 `setup()` 和 `run()`。",
          "用 `cog run -i image=@input.jpg` 测试一次推理。",
          "用 `cog serve` 启动 API，监听 127.0.0.1 的 8393 端口。",
          "可选：事先设置 `COG_NO_UPDATE_CHECK=1` 关闭版本检查。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**系统：** macOS、Linux，或装有 WSL 2 的 Windows 11。",
          "**Docker：** 必需。",
          "**GPU：** 可选；使用 Nvidia 显卡时在 `cog.yaml` 中加 `gpu: true`。",
          "**内存和磁盘：** 取决于你的模型；查阅的页面未给出通用最低值。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**自带模型：** Cog 打包你提供的代码和权重，例如在 `setup()` 中加载的 `weights.pth`。",
          "**在本机运行：** `cog run` 和 `cog serve` 在本地 Docker 容器中执行。",
          "**网络：** 构建时会下载基础镜像和 Python 包，代码也可能下载权重。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**构建镜像：** `cog build -t my-model`。",
          "**仅在本机运行：** `docker run -d -p 127.0.0.1:5000:5000 my-model`（GPU 模型加 `--gpus all`）。",
          "**发送请求：** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**查看输入参数：** 打开运行中服务器的 `/openapi.json`。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**发送输入时没有用 `input` 包裹。** [部署指南](https://cog.run/deploy/)要求放在 `\"input\"` 对象里。",
          "**`cog serve` 之后访问 5000 端口。** 那里默认是 8393。",
          "**Docker Engine 缺少 Buildx。** 构建需要它。",
          "**手动安装时的 macOS 警告。** [README](https://github.com/replicate/cog) 给出移除隔离标记的方法；只对从官方 releases 下载的二进制文件这样做。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代工具",
        itemHeadings: true,
        columns: [
          "工具",
          "许可证",
          "更适合的情况"
        ],
        rows: [
          {
            "工具": "[OpenLLM](/zh/power-local-llm/openllm-review)",
            "许可证": "Apache 2.0",
            "更适合的情况": "想把开源大模型放在 API 后面"
          },
          {
            "工具": "[KServe](/zh/power-local-llm/kserve-review)",
            "许可证": "Apache 2.0",
            "更适合的情况": "在 Kubernetes 集群上提供模型"
          },
          {
            "工具": "[RamaLama](/zh/power-local-llm/ramalama-review)",
            "许可证": "MIT",
            "更适合的情况": "在容器里运行现成的本地模型"
          }
        ],
        note: "最新条款请查阅各项目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Cog 免费吗？",
            a: "仓库采用 Apache 2.0，工具本身无需付费。在 Replicate 上托管是另一项服务。"
          },
          {
            q: "需要 Replicate 账号吗？",
            a: "本地构建和运行不需要。登录用于把镜像推送到 r8.im 仓库。"
          },
          {
            q: "没有 GPU 能用吗？",
            a: "可以，部署指南给出了 CPU 示例。在 CPU 上是否实用取决于模型。"
          },
          {
            q: "怎样关闭版本检查？",
            a: "把环境变量 COG_NO_UPDATE_CHECK 设为任意非空值。"
          },
          {
            q: "为什么执行 `cog serve` 后 http://127.0.0.1:5000 没有响应？",
            a: "因为 `cog serve` 默认使用 8393 端口。请访问该端口，或用 `cog serve -p 5000` 启动。5000 端口是用 `docker run` 启动构建好的镜像时使用的端口。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Cog 适合手里有模型代码、想要一个可复现且带 API 的容器的开发者。首次使用前先决定是否保留版本检查，端口只发布到需要的范围。如果只是想和现成模型对话，本地模型运行工具更省事。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[replicate/cog](https://github.com/replicate/cog)：README、许可证、版本和提交记录，2026年12月25日查阅。",
          "[版本检查源代码](https://github.com/replicate/cog/blob/main/pkg/update/update.go)：发送的数据与关闭方法。",
          "[环境变量](https://cog.run/environment/)与[部署指南](https://cog.run/deploy/)：镜像仓库、端口和服务器。",
          "[Docker 端口发布](https://docs.docker.com/engine/network/port-publishing/)：默认主机地址。",
          "[Replicate 隐私政策](https://replicate.com/privacy)：公司与所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenLLM](/zh/power-local-llm/openllm-review) 评测：把开源大模型放在 API 后面。",
          "[KServe](/zh/power-local-llm/kserve-review) 评测：在 Kubernetes 上提供模型。",
          "[RamaLama](/zh/power-local-llm/ramalama-review) 评测：用容器运行本地模型。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "مراجعة Cog: حزّم نموذجك في صورة Docker مع API",
    seoTitle: "مراجعة Cog: نموذجك في صورة Docker مع واجهة API",
    intro: "[Cog](https://cog.run/) أداة سطر أوامر من Replicate برخصة Apache 2.0 تحزّم نموذج تعلّم آلي في صورة Docker مع خادم HTTP. ويمكنك تشغيل الصورة على جهازك. تجد أدناه الإعداد والمتطلبات وأمثلة الاستخدام والمنافذ والأخطاء الشائعة من الوثائق والمستودع الرسميين، اللذين اطّلعنا عليهما في 25 ديسمبر 2026 و1 يناير 2027.",
    metaDescription: "تحزّم Cog نموذجك في صورة Docker بواجهة HTTP وإصدارات CUDA متوافقة. الإعداد والمنافذ وفحص التحديثات والرخصة.",
    twitterDescription: "تحزّم Cog نموذجك في صورة Docker بواجهة HTTP وإصدارات CUDA متوافقة. الإعداد والمنافذ وفحص التحديثات والرخصة.",
    audience: "المطورون الذين يريدون تشغيل نموذجهم أو توزيعه داخل حاوية ويحتاجون إلى معرفة ما تكشفه الأداة والخادم.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Cog",
    targetKeywords: [
      "مراجعة Cog",
      "replicate cog",
      "cog docker تعلم الآلة",
      "cog.run",
      "cog yaml",
      "cog serve",
      "تغليف النموذج في docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**تحوّل Cog شيفرة نموذجك وملف إعداد قصيراً إلى صورة Docker بواجهة HTTP، وتختار عنك إصدارات متوافقة من CUDA وPyTorch وPython، وفق ملف [README](https://github.com/replicate/cog).** ويمكنك تشغيل الصورة على جهازك. كما تفحص أداة سطر الأوامر وجود إصدارات جديدة وترسل حينها رقم إصدارها ونوع النظام؛ والمتغير `COG_NO_UPDATE_CHECK` يوقف ذلك.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل Cog بيانات عند الاستخدام المحلي؟",
        answer: "نعم، لفحص التحديثات. تُظهر [الشيفرة المصدرية](https://github.com/replicate/cog/blob/main/pkg/update/update.go) طلبا إلى update.cog.run يتضمن إصدار Cog ورقم الالتزام ونظام التشغيل ومعمارية المعالج.",
        bullets: [
          "اضبط `COG_NO_UPDATE_CHECK=1` لإيقاف الفحص.",
          "ينشر `cog serve` على 127.0.0.1 افتراضيا.",
          "عند تشغيل Docker بنفسك حدّد العنوان: `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Cog",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Cog؟",
        anchor: "what-is-cog"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "ما الذي يفعله Cog",
        anchor: "key-features"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "القيود والنقاط المفتوحة",
        anchor: "limits"
      },
      {
        label: "طريقة إعداد Cog",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "مقالات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog أداة سطر أوامر تغلّف نموذج تعلم آلة في حاوية Docker مع واجهة HTTP للتنبؤ."
          },
          {
            type: "plain-terms",
            text: "تكتب في ملف ما يحتاجه النموذج وتضيف قليلا من Python، فيبني Cog الحاوية دون أن تكتب Dockerfile بنفسك."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 0.23.1 في 20 أكتوبر 2026. أحدث إيداع رأيناه في الفرع الرئيسي بتاريخ 23 نوفمبر 2026.",
          "الترخيص: Apache 2.0.",
          "يتطلب Docker ويعمل على macOS وLinux وWindows 11 مع WSL 2.",
          "يبقى فحص التحديثات مفعّلا حتى تضبط المتغير."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادا إلى الوثائق والمستودع المقروءين في 25 ديسمبر 2026 و1 يناير 2027. لم تشغّل PromptQuorum أداة Cog ولم تقسها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Cog",
        content: "**ثبّت Docker أولا، ثم قرّر بشأن فحص التحديثات ومنفذ الخادم.**",
        items: [
          "وجود Docker إلزامي، ومع Docker Engine بدلا من Docker Desktop تحتاج أيضا إلى Buildx وفق [ملف README](https://github.com/replicate/cog).",
          "التحديثات: يذكر [مرجع المتغيرات](https://cog.run/environment/) أن أي قيمة في COG_NO_UPDATE_CHECK توقف الفحص.",
          "المنفذ: مثال `docker run -p 5000:5000` في README لا يحدد عنوان المضيف، وعندها ينشر [Docker](https://docs.docker.com/engine/network/port-publishing/) المنفذ على جميع عناوين المضيف. استخدم `-p 127.0.0.1:5000:5000` ليبقى محليا.",
          "البدائل: [OpenLLM](/ar/power-local-llm/openllm-review) أو [KServe](/ar/power-local-llm/kserve-review) أو [RamaLama](/ar/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "ما هو Cog؟",
        content: [
          "**Cog أداة لتغليف النماذج وليست تطبيق دردشة.** توصف البيئة في `cog.yaml` والنموذج في ملف Python. ووفق [README](https://github.com/replicate/cog) يبني Cog صورة Docker ويولّد واجهة HTTP بمخطط OpenAPI من المدخلات والمخرجات.",
          "تعمل الصورة نفسها على خادمك أو يمكن دفعها إلى سجل صور، ومنه سجل Replicate. الدفع اختياري."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يثبّت Homebrew أو سكربت التثبيت الأمر، أما Docker فمتطلب منفصل.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "`brew install replicate/tap/cog`"
          },
          {
            "الخيار": "Linux وWSL 2",
            "طريقة الحصول": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "0.23.1 بتاريخ 20 أكتوبر 2026"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[cog.run](https://cog.run/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[replicate/cog](https://github.com/replicate/cog)، Apache 2.0"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "يرشدك [دليل البدء](https://cog.run/getting-started/) خلال أول نموذج. على Windows اتبع خطوات Linux داخل WSL 2."
      },
      features: {
        id: "key-features",
        title: "ما الذي يفعله Cog",
        items: [
          "**توليد Dockerfile.** وفق README يختار Cog تركيبات متوافقة من CUDA وPyTorch وPython.",
          "**التشغيل المحلي.** يبني `cog run` الصورة وينفذ تنبؤا على جهازك.",
          "**خادم HTTP.** يشغّل `cog serve` الواجهة على المنفذ 8393 المنشور على 127.0.0.1 وفق [دليل النشر](https://cog.run/deploy/).",
          "**معالج رسومي أو مركزي.** أضف `gpu: true` مع معالج Nvidia رسومي، ويعرض الدليل أيضا تشغيلا على المعالج المركزي."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**تعمل التنبؤات حيث تشغّل الحاوية، لكن البناء وفحص التحديثات يستخدمان الشبكة.** يبحث Cog عن الصور الأساسية في r8.im افتراضيا وفق [مرجع المتغيرات](https://cog.run/environment/)، وقد تنزّل شيفرة النموذج أوزانا أو تستدعي خدمات أخرى.",
          "تسمي [سياسة خصوصية Replicate](https://replicate.com/privacy) شركة Replicate, LLC. في سان فرانسيسكو، وهي تصف موقع الشركة وخدماتها."
        ],
        callouts: [
          {
            type: "note",
            text: "الطلب الموصوف مستخلص من قراءة الشيفرة المصدرية."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "القيود والنقاط المفتوحة",
        items: [
          "**لا ذكر للمصادقة.** صفحات HTTP والنشر المقروءة لا تذكر كلمة مرور ولا مفتاح API لخادم النموذج، فلا تتحه دون حماية من جانبك.",
          "**يلزم كتابة شيفرة.** تكتب صنف التشغيل بلغة Python بنفسك.",
          "**Windows.** لا يوجد دعم أصلي، والطريق الموثق هو WSL 2."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Cog",
        numberedItems: [
          "ثبّت Docker. ومع Docker Engine بدلاً من Docker Desktop ثبّت Buildx أيضاً.",
          "ثبّت Cog: على macOS بالأمر `brew install replicate/tap/cog`، وعلى Linux وWSL 2 بسكربت التثبيت من cog.run.",
          "في مجلد النموذج شغّل `cog init` لإنشاء `cog.yaml` و`run.py`.",
          "اكتب إصدار Python والحزم في `cog.yaml` وأكمل الدالتين `setup()` و`run()` في `run.py`.",
          "جرّب استدلالاً واحداً بالأمر `cog run -i image=@input.jpg`.",
          "شغّل الواجهة بالأمر `cog serve`؛ وهي تستمع على 127.0.0.1 بالمنفذ 8393.",
          "اختياري: اضبط `COG_NO_UPDATE_CHECK=1` مسبقاً لإيقاف فحص التحديثات."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**الأنظمة:** ‏macOS أو Linux أو Windows 11 مع WSL 2.",
          "**Docker:** مطلوب.",
          "**بطاقة الرسوميات:** اختيارية؛ أضف `gpu: true` في `cog.yaml` لبطاقة Nvidia.",
          "**الذاكرة والمساحة:** تتوقف على نموذجك؛ لا تذكر الصفحات التي قرأناها حداً أدنى عاماً."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**نموذجك الخاص:** تحزّم Cog الشيفرة والأوزان التي تقدمها، مثل ملف `weights.pth` يُحمَّل في `setup()`.",
          "**على جهازك:** ينفَّذ `cog run` و`cog serve` داخل حاوية Docker محلية.",
          "**الشبكة:** أثناء البناء تُنزَّل صور أساسية وحزم Python، وقد تنزّل شيفرتك الأوزان."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**بناء صورة:** `cog build -t my-model`.",
          "**تشغيلها محلياً فقط:** `docker run -d -p 127.0.0.1:5000:5000 my-model` (أضف `--gpus all` لنماذج بطاقة الرسوميات).",
          "**إرسال طلب:** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**معرفة المدخلات:** افتح `/openapi.json` على الخادم العامل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إرسال المدخلات دون الكائن `input`.** يشترط [دليل النشر](https://cog.run/deploy/) وضعها داخل كائن `\"input\"`.",
          "**استدعاء المنفذ 5000 بعد `cog serve`.** الافتراضي هناك 8393.",
          "**Docker Engine دون Buildx.** وهو مطلوب للبناء.",
          "**تحذير macOS عند التثبيت اليدوي.** يبيّن ملف [README](https://github.com/replicate/cog) إزالة علامة الحجر؛ افعل ذلك فقط لملف منزّل من الإصدارات الرسمية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "الترخيص",
          "متى تكون أنسب"
        ],
        rows: [
          {
            "الأداة": "[OpenLLM](/ar/power-local-llm/openllm-review)",
            "الترخيص": "Apache 2.0",
            "متى تكون أنسب": "تريد نموذجا لغويا مفتوحا خلف واجهة"
          },
          {
            "الأداة": "[KServe](/ar/power-local-llm/kserve-review)",
            "الترخيص": "Apache 2.0",
            "متى تكون أنسب": "تقدّم النماذج على عنقود Kubernetes"
          },
          {
            "الأداة": "[RamaLama](/ar/power-local-llm/ramalama-review)",
            "الترخيص": "MIT",
            "متى تكون أنسب": "تشغّل نماذج محلية جاهزة في حاويات"
          }
        ],
        note: "راجع الشروط الحالية لدى كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Cog مجاني؟",
            a: "المستودع برخصة Apache 2.0، فاستخدام الأداة بلا مقابل. الاستضافة على Replicate خدمة منفصلة."
          },
          {
            q: "هل أحتاج حسابا في Replicate؟",
            a: "ليس للبناء والتشغيل محليا. تسجيل الدخول لدفع الصور إلى سجل r8.im."
          },
          {
            q: "هل يعمل Cog دون معالج رسومي؟",
            a: "نعم، يعرض دليل النشر مثالا على المعالج المركزي، وتتوقف فائدته على النموذج."
          },
          {
            q: "كيف أوقف فحص التحديثات؟",
            a: "اضبط متغير البيئة COG_NO_UPDATE_CHECK على أي قيمة غير فارغة."
          },
          {
            q: "لماذا لا يستجيب http://127.0.0.1:5000 بعد `cog serve`؟",
            a: "لأن `cog serve` يستخدم المنفذ 8393 افتراضياً. افتح ذلك المنفذ أو شغّله بالأمر `cog serve -p 5000`. أما المنفذ 5000 فهو منفذ الصورة المبنية عند تشغيلها بـ`docker run`."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Cog المطورين الذين لديهم شيفرة نموذج خاصة ويريدون حاوية قابلة للتكرار بواجهة برمجية. قبل أول استخدام قرّر بشأن فحص التحديثات وانشر المنفذ حيث تريد فقط. وإن كنت تريد محادثة نموذج موجود فقط، فمشغّل نماذج محلي أبسط."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[replicate/cog](https://github.com/replicate/cog): ملف README والترخيص والإصدارات والالتزامات، قُرئت في 25 ديسمبر 2026.",
          "[شيفرة فحص التحديثات](https://github.com/replicate/cog/blob/main/pkg/update/update.go): البيانات المرسلة وطريقة الإيقاف.",
          "[متغيرات البيئة](https://cog.run/environment/) و[دليل النشر](https://cog.run/deploy/): السجل والمنافذ والخادم.",
          "[نشر المنافذ في Docker](https://docs.docker.com/engine/network/port-publishing/): عناوين المضيف الافتراضية.",
          "[سياسة خصوصية Replicate](https://replicate.com/privacy): الشركة وموقعها."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "مراجعة [OpenLLM](/ar/power-local-llm/openllm-review): نماذج لغوية مفتوحة خلف واجهة.",
          "مراجعة [KServe](/ar/power-local-llm/kserve-review): تقديم النماذج على Kubernetes.",
          "مراجعة [RamaLama](/ar/power-local-llm/ramalama-review): نماذج محلية في حاويات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Cog 리뷰: 모델을 API가 있는 Docker 이미지로 패키징",
    seoTitle: "Cog 리뷰: 내 모델을 API 있는 Docker 이미지로",
    intro: "[Cog](https://cog.run/)는 Replicate가 만든 Apache 2.0 명령줄 도구로, 머신러닝 모델을 HTTP 서버가 있는 Docker 이미지로 묶습니다. 이 이미지는 내 컴퓨터에서도 실행할 수 있습니다. 아래에 2026년 12월 25일과 2027년 1월 1일에 확인한 공식 문서와 저장소를 바탕으로 설치, 요구 사항, 사용 예시, 포트, 흔한 실수를 정리했습니다.",
    metaDescription: "Cog는 모델을 HTTP API와 호환 CUDA 환경이 담긴 Docker 이미지로 묶습니다. 설치 순서, 포트, 업데이트 확인 설정, 라이선스.",
    twitterDescription: "Cog는 모델을 HTTP API와 호환 CUDA 환경이 담긴 Docker 이미지로 묶습니다. 설치 순서, 포트, 업데이트 확인 설정, 라이선스.",
    audience: "직접 만든 모델을 컨테이너에서 실행하거나 배포하려 하며 도구와 서버가 무엇을 노출하는지 알아야 하는 개발자.",
    readTime: "4분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cog 리뷰",
    targetKeywords: [
      "Cog 리뷰",
      "replicate cog",
      "cog docker 머신러닝",
      "cog.run",
      "cog yaml",
      "cog serve",
      "모델 docker 패키징"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[README](https://github.com/replicate/cog)에 따르면 Cog는 모델 코드와 짧은 설정 파일로 HTTP API가 있는 Docker 이미지를 만들고, 서로 호환되는 CUDA·PyTorch·Python 버전을 알아서 고릅니다.** 이미지는 내 컴퓨터에서도 실행할 수 있습니다. 명령줄 도구는 새 버전 확인도 하며 이때 도구 버전과 시스템 종류를 보냅니다. `COG_NO_UPDATE_CHECK`로 끌 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "로컬에서 써도 Cog가 데이터를 보냅니까?",
        answer: "네, 업데이트 확인 때문입니다. [소스 코드](https://github.com/replicate/cog/blob/main/pkg/update/update.go)를 보면 Cog 버전, 커밋, 운영체제, 프로세서 아키텍처를 update.cog.run으로 보냅니다.",
        bullets: [
          "`COG_NO_UPDATE_CHECK=1`을 설정하면 확인이 꺼집니다.",
          "`cog serve`는 기본적으로 127.0.0.1에 게시합니다.",
          "직접 Docker로 띄울 때는 주소를 지정하십시오: `-p 127.0.0.1:5000:5000`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Cog를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Cog란 무엇입니까?",
        anchor: "what-is-cog"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Cog가 하는 일",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "한계와 확인되지 않은 점",
        anchor: "limits"
      },
      {
        label: "Cog 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cog는 머신러닝 모델을 HTTP 예측 API가 있는 Docker 컨테이너로 묶는 명령줄 도구입니다."
          },
          {
            type: "plain-terms",
            text: "모델에 필요한 것을 파일 하나에 적고 Python을 조금 작성하면, Dockerfile을 직접 쓰지 않아도 Cog가 컨테이너를 만듭니다."
          }
        ],
        items: [
          "유지보수: 0.23.1 버전이 2026년 10월 20일에 공개됐습니다. 확인한 main 브랜치의 가장 최근 커밋은 2026년 11월 23일입니다.",
          "라이선스: Apache 2.0.",
          "Docker가 필요하며 macOS, Linux, WSL 2를 쓰는 Windows 11에서 동작합니다.",
          "변수를 설정하기 전까지 업데이트 확인은 켜져 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2026년 12월 25일과 2027년 1월 1일에 확인한 공식 문서와 저장소 기준입니다. PromptQuorum은 Cog를 실행하거나 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Cog를 설치하기 전에",
        content: "**먼저 Docker를 설치하고, 업데이트 확인과 서버 포트를 어떻게 할지 정하십시오.**",
        items: [
          "Docker는 필수입니다. [README](https://github.com/replicate/cog)에 따르면 Docker Desktop 대신 Docker Engine을 쓰면 Buildx도 필요합니다.",
          "업데이트 확인: [환경 변수 참조](https://cog.run/environment/)에 따르면 COG_NO_UPDATE_CHECK에 값을 넣으면 꺼집니다.",
          "포트: README 예시 `docker run -p 5000:5000`에는 호스트 주소가 없으며, 이 경우 [Docker](https://docs.docker.com/engine/network/port-publishing/)는 모든 호스트 주소에 게시합니다. `-p 127.0.0.1:5000:5000`로 로컬에 한정하십시오.",
          "대안: [OpenLLM](/ko/power-local-llm/openllm-review), [KServe](/ko/power-local-llm/kserve-review), [RamaLama](/ko/power-local-llm/ramalama-review)."
        ]
      },
      overview: {
        id: "what-is-cog",
        title: "Cog란 무엇입니까?",
        content: [
          "**Cog는 모델 패키징 도구이며 채팅 앱이 아닙니다.** 환경은 `cog.yaml`에, 모델은 Python 파일에 적습니다. [README](https://github.com/replicate/cog)에 따르면 Cog는 Docker 이미지를 만들고 입력과 출력으로 OpenAPI 스키마가 있는 HTTP API를 생성합니다.",
          "같은 이미지를 자체 서버에서 실행하거나 Replicate를 포함한 레지스트리에 올릴 수 있습니다. 올리는 것은 선택입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Homebrew나 설치 스크립트로 명령을 설치합니다. Docker는 별도 요구 사항입니다.**"
        ],
        columns: [
          "방식",
          "받는 법"
        ],
        rows: [
          {
            "방식": "macOS",
            "받는 법": "`brew install replicate/tap/cog`"
          },
          {
            "방식": "Linux, WSL 2",
            "받는 법": "`sh <(curl -fsSL https://cog.run/install.sh)`"
          },
          {
            "방식": "버전",
            "받는 법": "0.23.1, 2026년 10월 20일 공개"
          },
          {
            "방식": "웹사이트",
            "받는 법": "[cog.run](https://cog.run/)"
          },
          {
            "방식": "소스 코드",
            "받는 법": "[replicate/cog](https://github.com/replicate/cog), Apache 2.0"
          },
          {
            "방식": "개인정보 처리방침",
            "받는 법": "[replicate.com/privacy](https://replicate.com/privacy)"
          }
        ],
        note: "[시작 안내서](https://cog.run/getting-started/)가 첫 모델 과정을 설명합니다. Windows에서는 WSL 2 안에서 Linux 절차를 따르십시오."
      },
      features: {
        id: "key-features",
        title: "Cog가 하는 일",
        items: [
          "**Dockerfile 생성.** README에 따르면 호환되는 CUDA, PyTorch, Python 조합을 고릅니다.",
          "**로컬 실행.** `cog run`은 이미지를 만들고 내 컴퓨터에서 예측을 실행합니다.",
          "**HTTP 서버.** [배포 안내서](https://cog.run/deploy/)에 따르면 `cog serve`는 8393 포트에서 API를 띄우고 127.0.0.1에 게시합니다.",
          "**GPU 또는 CPU.** Nvidia GPU가 있으면 `gpu: true`를 추가합니다. 안내서에는 CPU 실행 예시도 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**예측은 컨테이너를 띄운 곳에서 실행되지만, 빌드와 업데이트 확인은 네트워크를 씁니다.** [환경 변수 참조](https://cog.run/environment/)에 따르면 베이스 이미지는 기본적으로 r8.im에서 찾으며, 모델 코드가 가중치를 내려받거나 다른 서비스를 호출할 수도 있습니다.",
          "[Replicate 개인정보 처리방침](https://replicate.com/privacy)은 샌프란시스코의 Replicate, LLC.를 명시하며 회사의 웹사이트와 서비스를 다룹니다."
        ],
        callouts: [
          {
            type: "note",
            text: "위의 업데이트 요청은 소스 코드를 읽고 확인한 것입니다."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "한계와 확인되지 않은 점",
        items: [
          "**인증 설명 없음.** 확인한 HTTP 및 배포 문서에는 모델 서버의 비밀번호나 API 키 설명이 없습니다. 자체 보호 없이 외부에 열지 마십시오.",
          "**코드 필요.** Python 실행 클래스는 직접 작성합니다.",
          "**Windows.** 네이티브 지원은 없고 문서에 나온 방법은 WSL 2입니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Cog 설정 방법",
        numberedItems: [
          "Docker를 설치합니다. Docker Desktop 대신 Docker Engine을 쓰면 Buildx도 설치합니다.",
          "Cog 설치: macOS는 `brew install replicate/tap/cog`, Linux와 WSL 2는 cog.run의 설치 스크립트를 씁니다.",
          "모델 폴더에서 `cog init`을 실행해 `cog.yaml`과 `run.py`를 만듭니다.",
          "`cog.yaml`에 Python 버전과 패키지를 적고 `run.py`의 `setup()`과 `run()`을 작성합니다.",
          "`cog run -i image=@input.jpg`로 추론을 한 번 시험합니다.",
          "`cog serve`로 API를 시작합니다. 127.0.0.1의 8393 포트에서 대기합니다.",
          "선택 사항: 미리 `COG_NO_UPDATE_CHECK=1`을 설정하면 업데이트 확인이 꺼집니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**운영체제:** macOS, Linux, WSL 2를 쓰는 Windows 11.",
          "**Docker:** 필수입니다.",
          "**GPU:** 선택 사항. Nvidia GPU를 쓰려면 `cog.yaml`에 `gpu: true`를 넣습니다.",
          "**메모리와 디스크:** 모델에 따라 다릅니다. 확인한 페이지에는 일반 최소치가 없습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**내 모델:** Cog는 `setup()`에서 불러오는 `weights.pth`처럼 직접 제공한 코드와 가중치를 묶습니다.",
          "**내 컴퓨터에서 실행:** `cog run`과 `cog serve`는 로컬 Docker 컨테이너에서 실행됩니다.",
          "**네트워크:** 빌드할 때 베이스 이미지와 Python 패키지를 내려받고, 코드가 가중치를 받을 수도 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**이미지 빌드:** `cog build -t my-model`.",
          "**로컬에서만 실행:** `docker run -d -p 127.0.0.1:5000:5000 my-model` (GPU 모델은 `--gpus all` 추가).",
          "**요청 보내기:** `curl http://localhost:5000/predictions -X POST -H 'Content-Type: application/json' -d '{\"input\": {...}}'`",
          "**입력 항목 확인:** 실행 중인 서버의 `/openapi.json`을 엽니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**`input`으로 감싸지 않고 입력 전송.** [배포 안내](https://cog.run/deploy/)에 따르면 `\"input\"` 객체 안에 넣어야 합니다.",
          "**`cog serve` 후 5000번 포트 호출.** 그때 기본값은 8393입니다.",
          "**Buildx 없는 Docker Engine.** 빌드에 필요합니다.",
          "**수동 설치 시 macOS 경고.** [README](https://github.com/replicate/cog)에 격리 속성 제거 방법이 있지만 공식 릴리스에서 받은 파일에만 사용하세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "라이선스",
          "더 잘 맞는 경우"
        ],
        rows: [
          {
            "도구": "[OpenLLM](/ko/power-local-llm/openllm-review)",
            "라이선스": "Apache 2.0",
            "더 잘 맞는 경우": "공개 LLM을 API로 쓰고 싶을 때"
          },
          {
            "도구": "[KServe](/ko/power-local-llm/kserve-review)",
            "라이선스": "Apache 2.0",
            "더 잘 맞는 경우": "Kubernetes 클러스터에서 모델을 제공할 때"
          },
          {
            "도구": "[RamaLama](/ko/power-local-llm/ramalama-review)",
            "라이선스": "MIT",
            "더 잘 맞는 경우": "준비된 로컬 모델을 컨테이너로 돌릴 때"
          }
        ],
        note: "최신 조건은 각 프로젝트에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Cog는 무료입니까?",
            a: "저장소가 Apache 2.0이므로 도구는 비용 없이 쓸 수 있습니다. Replicate 호스팅은 별도 서비스입니다."
          },
          {
            q: "Replicate 계정이 필요합니까?",
            a: "로컬에서 빌드하고 실행할 때는 필요 없습니다. 로그인은 r8.im 레지스트리에 올릴 때 씁니다."
          },
          {
            q: "GPU 없이도 됩니까?",
            a: "네, 배포 안내서에 CPU 예시가 있습니다. CPU에서 쓸 만한지는 모델에 달려 있습니다."
          },
          {
            q: "업데이트 확인은 어떻게 끕니까?",
            a: "환경 변수 COG_NO_UPDATE_CHECK에 비어 있지 않은 값을 설정하십시오."
          },
          {
            q: "`cog serve` 후 http://127.0.0.1:5000이 응답하지 않는 이유는?",
            a: "`cog serve`의 기본 포트가 8393이기 때문입니다. 그 포트로 접속하거나 `cog serve -p 5000`으로 시작하세요. 5000번은 빌드한 이미지를 `docker run`으로 실행할 때 쓰는 포트입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Cog는 자체 모델 코드가 있고 재현 가능한 API 컨테이너를 원하는 개발자에게 맞습니다. 처음 쓰기 전에 업데이트 확인 여부를 정하고 포트는 필요한 곳에만 게시하십시오. 기존 모델과 대화만 하려면 로컬 모델 실행 도구가 더 간단합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[replicate/cog](https://github.com/replicate/cog): README, 라이선스, 릴리스, 커밋. 2026년 12월 25일 확인.",
          "[업데이트 확인 소스 코드](https://github.com/replicate/cog/blob/main/pkg/update/update.go): 보내는 데이터와 끄는 방법.",
          "[환경 변수](https://cog.run/environment/)와 [배포 안내서](https://cog.run/deploy/): 레지스트리, 포트, 서버.",
          "[Docker 포트 게시](https://docs.docker.com/engine/network/port-publishing/): 기본 호스트 주소.",
          "[Replicate 개인정보 처리방침](https://replicate.com/privacy): 회사와 소재지."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[OpenLLM](/ko/power-local-llm/openllm-review) 리뷰: API 뒤의 공개 LLM.",
          "[KServe](/ko/power-local-llm/kserve-review) 리뷰: Kubernetes 모델 서빙.",
          "[RamaLama](/ko/power-local-llm/ramalama-review) 리뷰: 컨테이너에서 로컬 모델.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
