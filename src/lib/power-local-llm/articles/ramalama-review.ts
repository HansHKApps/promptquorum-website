// RamaLama Review: container-based command-line runner for local models
// Slug: ramalama-review
// Sources (read 2026-12-25, no hands-on testing): github.com/containers/ramalama at v0.26.0 (README, serve man page,
// MACOS_INSTALL, config.py, MAINTAINERS), release list; ramalama.ai is the official site.
// Free, MIT: no prices, so no currency localisation. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    originalSource: "https://ramalama.ai",
    nugget: {
      angle: "run command gives the model container no network access",
      fact: "Per the README, with Podman or Docker, ramalama run starts the container with --network=none, mounts the model read-only and removes the container on exit.",
      sourceUrl: "https://github.com/containers/ramalama/blob/v0.26.0/README.md",
      readDate: "2027-01-01"
    },
    title: "RamaLama Review: Run Local Models in Podman or Docker",
    seoTitle: "RamaLama Review: Run Local Models in Podman or Docker",
    intro: "RamaLama is a free, MIT-licensed command-line tool that runs local AI models inside containers. Below you find setup steps, hardware and model support, usage examples and common snags, drawn from the [GitHub repository](https://github.com/containers/ramalama) at version 0.26.0 and the [project website](https://ramalama.ai).",
    metaDescription: "RamaLama runs local models in Podman or Docker containers, and its run command gives them no network access. Setup, GPUs, server and common snags.",
    twitterDescription: "RamaLama runs local models in Podman or Docker containers, and its run command gives them no network access. Setup, GPUs, server and common snags.",
    audience: "Developers and administrators who want local models to behave like container images and need the limits first.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "RamaLama review",
    targetKeywords: [
      "ramalama review",
      "ramalama vs ollama",
      "ramalama install",
      "ramalama serve",
      "run llm in podman",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLama can run a chat model in a container that has no network access: with Podman or Docker installed, `ramalama run` uses `--network=none`, mounts the model read-only and removes the container on exit, per the [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md).** It also picks a container image for your graphics hardware. Use full Hugging Face names, because the project says its default Ollama source no longer works with its llama.cpp engine.",
    quickAnswerTop: {
      en: {
        question: "Does RamaLama keep my prompts on my own computer?",
        answer: "The model runs locally. According to the README, the run command starts its container without network access; downloading models and images needs a connection. A served model listens on 127.0.0.1 unless you change the address.",
        bullets: [
          "Version 0.26.0 was released on 4 November 2026.",
          "Falls back to the CPU when no GPU is found.",
          "Command line and REST API; no desktop app."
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
        label: "Before You Install RamaLama",
        anchor: "before-you-install"
      },
      {
        label: "What Is RamaLama?",
        anchor: "what-is-ramalama"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Main Features",
        anchor: "key-features"
      },
      {
        label: "How to Set Up RamaLama",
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
            text: "RamaLama treats an AI model like a container image: you pull it, list it and run it with one command."
          },
          {
            type: "plain-terms",
            text: "It saves you from installing GPU libraries yourself, because they come inside the container."
          }
        ],
        items: [
          "The latest code change on the main branch we saw is dated 30 November 2026.",
          "Licence: MIT; no price or paid plan is listed.",
          "The maintainer list shows several Red Hat affiliations.",
          "Engines: llama.cpp by default, with vLLM and MLX as options."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository and its manual pages, read on 25 December 2026 and 1 January 2027. PromptQuorum has not installed, run or benchmarked RamaLama."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install RamaLama",
        content: "**Check three defaults before you rely on it: where models come from, whether a container is used and who can reach the server.**",
        items: [
          "Model names: the [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) says a name without a publisher goes to Ollama unless it matches a built-in alias, that Ollama models no longer work with llama.cpp and that this source will be removed. Use the form publisher/model from Hugging Face.",
          "Isolation: the container protections apply only with Podman or Docker. With neither installed, the [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) says RamaLama tries to run the model directly on your system.",
          "Server access: the [serve manual](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) says the default address is 127.0.0.1 and the default is no authentication. If you open it to a network, set an API key, which only the llama.cpp runtime supports.",
          "macOS: the [install guide](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) says GPU work inside a container reaches about 75 to 80 percent of native speed; the MLX route runs outside a container.",
          "Windows: needs Python 3.9 or later plus Docker Desktop or Podman Desktop with WSL2.",
          "When an alternative fits better: if you do not want to install a container engine, a runner with its own engine is simpler."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "What Is RamaLama?",
        content: [
          "**RamaLama detects your GPU, pulls a matching container image and runs the model in it.** Models can come from Hugging Face, ModelScope, Ollama or an OCI registry.",
          "The [maintainer file](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md) lists the people behind it. Listed hardware includes NVIDIA, AMD, Intel, Apple Silicon, Ascend and Moore Threads, with notes for some."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**You install a command-line tool; a container engine is a separate install.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": ".pkg installer from [releases](https://github.com/containers/ramalama/releases)"
          },
          {
            Option: "Fedora",
            "How to get it": "`sudo dnf install ramalama`"
          },
          {
            Option: "Python",
            "How to get it": "`pip install ramalama`"
          },
          {
            Option: "Linux, macOS",
            "How to get it": "Install script from ramalama.ai"
          },
          {
            Option: "Website",
            "How to get it": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            Option: "Licence",
            "How to get it": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE), free"
          },
          {
            Option: "Privacy policy",
            "How to get it": "We found none for the tool"
          }
        ],
        note: "Model and container images can be large; check free disk space first."
      },
      features: {
        id: "key-features",
        title: "Main Features",
        items: [
          "**Automatic image choice** for the detected GPU.",
          "**Chat or REST API** from one command.",
          "**Locked-down containers**: read-only model mount, dropped Linux capabilities, removed after use.",
          "**Benchmark command** for a chosen model.",
          "**RAG option** to add your own documents."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up RamaLama",
        numberedItems: [
          "Install Podman or Docker first. With neither installed, RamaLama tries to run the model directly on your system.",
          "Install RamaLama: the .pkg installer from [releases](https://github.com/containers/ramalama/releases) on macOS, `sudo dnf install ramalama` on Fedora, `pip install ramalama`, or the install script from [ramalama.ai](https://ramalama.ai).",
          "NVIDIA on Linux: install the NVIDIA Container Toolkit and generate the device file with `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` ([CUDA guide](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "Mac with Podman: set the `libkrun` provider and install krunkit for GPU access ([macOS guide](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "Check the install with `ramalama version`.",
          "Start a model by its full name, for example `ramalama run instructlab/merlinite-7b-lab`. The first run downloads the container image and takes longer."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**CPU:** supported; RamaLama falls back to it when it finds no GPU.",
          "**GPUs:** NVIDIA, AMD (ROCm or Vulkan), Intel (several Arc models are auto-detected), Ascend and Moore Threads.",
          "**Apple Silicon:** llama.cpp in a Podman container, or MLX without a container.",
          "**Windows:** Docker Desktop or Podman Desktop with the WSL2 backend and Python 3.9 or later."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Hugging Face:** the form publisher/model is pulled from there.",
          "**Other sources:** ModelScope, the RamaLama Labs registry and OCI registries, chosen by a prefix such as `oci://`.",
          "**MLX models (Mac):** `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`, with `mlx-lm` installed on the Mac itself."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Chat in the terminal:** `ramalama run instructlab/merlinite-7b-lab`.",
          "**Local server with a web page:** `ramalama serve -d -p 8080 --name mymodel` followed by the model name; open 127.0.0.1:8080. Add `--webui off` for the API only.",
          "**Compare speed on your machine:** `ramalama bench` followed by a model name.",
          "**Stop a running server:** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Model name without a publisher.** It goes to the Ollama source unless a built-in alias matches.",
          "**SSL errors on macOS.** The README says some Python versions miss certificates; run `Install Certificates.command` from your Python folder.",
          "**“command not found” after the .pkg install.** Put `/usr/local/bin` on your PATH ([macOS guide](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**macOS blocks the installer.** The guide says the package may trigger a security warning and that signing keys are still being arranged. Download only from the official [releases](https://github.com/containers/ramalama/releases) and check the SHA256 file.",
          "**GPU missing after a driver update.** Generate the NVIDIA device file again."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Ollama](/power-local-llm/ollama-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Has its own engine and model library; no container needed"
          },
          {
            App: "[Docker Model Runner](/power-local-llm/docker-model-runner-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Apache-2.0 repo",
            "Key difference": "Runs models through Docker’s own tooling"
          },
          {
            App: "[llamafile](/power-local-llm/llamafile-explained)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "One executable file holds model and engine"
          }
        ],
        note: "Check each project’s own page for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "How do I point it at Ollama or Hugging Face?",
            a: "Add a prefix such as huggingface:// or ollama://, or set the RAMALAMA_TRANSPORT variable to huggingface."
          },
          {
            q: "Does it need a GPU?",
            a: "No. The README says it falls back to the CPU when no GPU is detected."
          },
          {
            q: "Which engine is used if both Podman and Docker exist?",
            a: "Podman, unless RAMALAMA_CONTAINER_ENGINE is set to docker."
          },
          {
            q: "How do I remove the downloaded models?",
            a: "The README gives the data folder, by default under .local/share/ramalama; delete it after uninstalling if you no longer need the models."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "RamaLama is an active choice for people who already think in containers and want local models handled the same way. Set the model source explicitly, keep a container engine installed and add a key before serving on a network. If you want a graphical app, look elsewhere."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — features, installation, hardware, security.",
          "[Serve manual](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — host, port and API key.",
          "[macOS guide](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — GPU routes on a Mac.",
          "[Releases](https://github.com/containers/ramalama/releases) — version 0.26.0.",
          "[ramalama.ai](https://ramalama.ai) — official website."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Ollama Review](/power-local-llm/ollama-review) — runner with its own engine.",
          "[Docker Model Runner Review](/power-local-llm/docker-model-runner-review) — models inside Docker tooling.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "RamaLama Review: Run Local Models in Podman or Docker",
      description: "RamaLama runs local models in Podman or Docker containers, and its run command gives them no network access. Setup, GPUs, server and common snags.",
      url: "https://www.promptquorum.com/power-local-llm/ramalama-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers and administrators who run local models with containers"
      },
      about: [
        {
          "@type": "Thing",
          name: "RamaLama"
        },
        {
          "@type": "Thing",
          name: "Local model serving"
        },
        {
          "@type": "Thing",
          name: "Containers"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ramalama-review"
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
          name: "RamaLama Review",
          item: "https://www.promptquorum.com/power-local-llm/ramalama-review"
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
    title: "RamaLama Rezension: Modelle in Podman oder Docker",
    seoTitle: "RamaLama Rezension: Modelle in Podman oder Docker",
    intro: "RamaLama ist ein kostenloses Kommandozeilen-Werkzeug unter MIT-Lizenz, das lokale KI-Modelle in Containern ausführt. Hier finden Sie Einrichtung, Hardware- und Modellunterstützung, Beispiele und typische Hürden, zusammengestellt aus dem [GitHub-Repository](https://github.com/containers/ramalama) in Version 0.26.0 und der [Projektwebsite](https://ramalama.ai).",
    metaDescription: "RamaLama führt lokale Modelle in Podman- oder Docker-Containern aus; bei run ohne Netzwerkzugang. Einrichtung, GPUs, Server und typische Hürden.",
    twitterDescription: "RamaLama führt lokale Modelle in Podman- oder Docker-Containern aus; bei run ohne Netzwerkzugang. Einrichtung, GPUs, Server und typische Hürden.",
    audience: "Entwickler und Administratoren, die lokale Modelle wie Container-Images verwalten und die Grenzen kennen möchten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "RamaLama Test",
    targetKeywords: [
      "ramalama test",
      "ramalama vs ollama",
      "ramalama installieren",
      "ramalama serve",
      "llm in podman ausführen",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLama kann ein Chat-Modell in einem Container ohne Netzwerkzugang ausführen: Mit installiertem Podman oder Docker nutzt `ramalama run` laut [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) `--network=none`, bindet das Modell schreibgeschützt ein und entfernt den Container beim Beenden.** Außerdem wählt es ein Image passend zu Ihrer Grafikhardware. Nennen Sie vollständige Hugging-Face-Namen: Laut Projekt funktioniert die voreingestellte Ollama-Quelle nicht mehr mit der llama.cpp-Engine.",
    quickAnswerTop: {
      de: {
        question: "Bleiben meine Eingaben mit RamaLama auf meinem Rechner?",
        answer: "Das Modell läuft lokal. Laut README startet der Befehl run seinen Container ohne Netzwerkzugriff; das Herunterladen von Modellen und Images braucht eine Verbindung. Ein bereitgestelltes Modell hört auf 127.0.0.1, solange Sie die Adresse nicht ändern.",
        bullets: [
          "Version 0.26.0 erschien am 4. November 2026.",
          "Ohne erkannte GPU wird die CPU genutzt.",
          "Kommandozeile und REST-API, keine Desktop-App."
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
        label: "Bevor Sie RamaLama installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist RamaLama?",
        anchor: "what-is-ramalama"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Wichtigste Funktionen",
        anchor: "key-features"
      },
      {
        label: "RamaLama einrichten",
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
        label: "Konkurrenten und Alternativen",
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
        label: "Weiterlesen",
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
            text: "RamaLama behandelt ein KI-Modell wie ein Container-Image: herunterladen, auflisten und mit einem Befehl starten."
          },
          {
            type: "plain-terms",
            text: "GPU-Bibliotheken müssen Sie nicht selbst installieren, weil sie im Container stecken."
          }
        ],
        items: [
          "Die jüngste gesehene Codeänderung im Hauptzweig stammt vom 30. November 2026.",
          "Lizenz: MIT; Preise oder Bezahlpläne werden nicht genannt.",
          "Die Maintainer-Liste nennt mehrfach Red Hat als Zugehörigkeit.",
          "Engines: standardmäßig llama.cpp, wahlweise vLLM und MLX."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind das Repository und die Handbuchseiten, gelesen am 25. Dezember 2026 und 1. Januar 2027. PromptQuorum hat RamaLama nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie RamaLama installieren",
        content: "**Prüfen Sie drei Voreinstellungen: Woher kommen die Modelle, läuft ein Container und wer erreicht den Server?**",
        items: [
          "Modellnamen: Laut [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) geht ein Name ohne Herausgeber an Ollama, sofern kein mitgelieferter Alias passt; Ollama-Modelle funktionieren nicht mehr mit llama.cpp, und diese Quelle soll entfallen. Nutzen Sie die Form Herausgeber/Modell von Hugging Face.",
          "Isolation: Der Container-Schutz gilt nur mit Podman oder Docker. Fehlen beide, versucht RamaLama laut [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md), das Modell direkt auf dem System auszuführen.",
          "Serverzugriff: Laut [serve-Handbuch](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) ist die Standardadresse 127.0.0.1 und standardmäßig keine Anmeldung nötig. Wenn Sie den Server ins Netz öffnen, setzen Sie einen API-Schlüssel; den unterstützt nur die llama.cpp-Laufzeit.",
          "macOS: Laut [Installationsanleitung](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) erreicht GPU-Arbeit im Container etwa 75 bis 80 Prozent der nativen Geschwindigkeit; der MLX-Weg läuft ohne Container.",
          "Windows: erfordert Python 3.9 oder neuer sowie Docker Desktop oder Podman Desktop mit WSL2.",
          "Wann eine Alternative besser passt: Wer keine Container-Engine installieren will, ist mit einem Programm mit eigener Engine einfacher bedient."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "Was ist RamaLama?",
        content: [
          "**RamaLama erkennt Ihre GPU, lädt ein passendes Container-Image und führt das Modell darin aus.** Modelle kommen von Hugging Face, ModelScope, Ollama oder einer OCI-Registry.",
          "Die [Maintainer-Datei](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md) nennt die Verantwortlichen. Genannt werden Hardware von NVIDIA, AMD, Intel, Apple Silicon, Ascend und Moore Threads, teils mit Hinweisen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Sie installieren ein Kommandozeilen-Werkzeug; die Container-Engine kommt separat.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So erhalten Sie es": ".pkg-Installer unter [Releases](https://github.com/containers/ramalama/releases)"
          },
          {
            Option: "Fedora",
            "So erhalten Sie es": "`sudo dnf install ramalama`"
          },
          {
            Option: "Python",
            "So erhalten Sie es": "`pip install ramalama`"
          },
          {
            Option: "Linux, macOS",
            "So erhalten Sie es": "Installationsskript von ramalama.ai"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            Option: "Lizenz",
            "So erhalten Sie es": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE), kostenlos"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "Für das Werkzeug haben wir keine Erklärung gefunden"
          }
        ],
        note: "Modelle und Container-Images können groß sein; prüfen Sie vorher den freien Speicher."
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        items: [
          "**Automatische Image-Wahl** für die erkannte GPU.",
          "**Chat oder REST-API** mit einem Befehl.",
          "**Abgesicherte Container**: Modell nur lesbar, Linux-Rechte entzogen, nach Nutzung entfernt.",
          "**Benchmark-Befehl** für ein gewähltes Modell.",
          "**RAG-Option** für eigene Dokumente."
        ]
      },
      setup: {
        id: "setup",
        title: "RamaLama einrichten",
        numberedItems: [
          "Installieren Sie zuerst Podman oder Docker. Fehlen beide, versucht RamaLama, das Modell direkt auf Ihrem System auszuführen.",
          "RamaLama installieren: unter macOS mit dem .pkg-Installer aus den [Releases](https://github.com/containers/ramalama/releases), unter Fedora mit `sudo dnf install ramalama`, mit `pip install ramalama` oder mit dem Installationsskript von [ramalama.ai](https://ramalama.ai).",
          "NVIDIA unter Linux: das NVIDIA Container Toolkit installieren und die Gerätedatei mit `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` erzeugen ([CUDA-Anleitung](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "Mac mit Podman: den Provider `libkrun` einstellen und krunkit für den GPU-Zugriff installieren ([macOS-Anleitung](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "Installation mit `ramalama version` prüfen.",
          "Ein Modell mit vollständigem Namen starten, zum Beispiel `ramalama run instructlab/merlinite-7b-lab`. Der erste Start lädt das Container-Image und dauert länger."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**CPU:** wird unterstützt; RamaLama nutzt sie, wenn es keine GPU findet.",
          "**GPUs:** NVIDIA, AMD (ROCm oder Vulkan), Intel (mehrere Arc-Modelle werden automatisch erkannt), Ascend und Moore Threads.",
          "**Apple Silicon:** llama.cpp im Podman-Container oder MLX ohne Container.",
          "**Windows:** Docker Desktop oder Podman Desktop mit WSL2-Backend und Python ab 3.9."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung für lokale Modelle",
        items: [
          "**Hugging Face:** Die Form Herausgeber/Modell wird von dort geladen.",
          "**Weitere Quellen:** ModelScope, die Registry von RamaLama Labs und OCI-Registries, gewählt über ein Präfix wie `oci://`.",
          "**MLX-Modelle (Mac):** `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`, mit `mlx-lm` direkt auf dem Mac installiert."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Chat im Terminal:** `ramalama run instructlab/merlinite-7b-lab`.",
          "**Lokaler Server mit Weboberfläche:** `ramalama serve -d -p 8080 --name mymodel` und dahinter der Modellname; öffnen Sie 127.0.0.1:8080. Mit `--webui off` bleibt nur die API.",
          "**Geschwindigkeit auf Ihrem Rechner messen:** `ramalama bench` mit einem Modellnamen.",
          "**Laufenden Server stoppen:** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Modellname ohne Herausgeber.** Er geht an die Ollama-Quelle, sofern kein mitgelieferter Alias passt.",
          "**SSL-Fehler unter macOS.** Laut README fehlen bei manchen Python-Versionen Zertifikate; führen Sie `Install Certificates.command` aus Ihrem Python-Ordner aus.",
          "**„command not found“ nach der .pkg-Installation.** Nehmen Sie `/usr/local/bin` in Ihren PATH auf ([macOS-Anleitung](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**macOS blockiert den Installer.** Laut Anleitung kann das Paket eine Sicherheitswarnung auslösen; Signaturschlüssel sind noch in Vorbereitung. Laden Sie nur aus den offiziellen [Releases](https://github.com/containers/ramalama/releases) und prüfen Sie die SHA256-Datei.",
          "**GPU fehlt nach einem Treiber-Update.** Erzeugen Sie die NVIDIA-Gerätedatei neu."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Konkurrenten und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Ollama](/de/power-local-llm/ollama-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Eigene Engine und Modellbibliothek; kein Container nötig"
          },
          {
            App: "[Docker Model Runner](/de/power-local-llm/docker-model-runner-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Apache-2.0-Repository",
            "Wichtigster Unterschied": "Führt Modelle über Docker-Werkzeuge aus"
          },
          {
            App: "[llamafile](/de/power-local-llm/llamafile-explained)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Eine ausführbare Datei enthält Modell und Engine"
          }
        ],
        note: "Prüfen Sie die Bedingungen auf den Projektseiten."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Wie wähle ich Ollama oder Hugging Face?",
            a: "Setzen Sie ein Präfix wie huggingface:// oder ollama:// oder die Variable RAMALAMA_TRANSPORT auf huggingface."
          },
          {
            q: "Braucht es eine GPU?",
            a: "Nein. Laut README wird die CPU genutzt, wenn keine GPU erkannt wird."
          },
          {
            q: "Welche Engine läuft, wenn Podman und Docker vorhanden sind?",
            a: "Podman, außer RAMALAMA_CONTAINER_ENGINE steht auf docker."
          },
          {
            q: "Wie entferne ich die Modelle?",
            a: "Das README nennt den Datenordner, standardmäßig unter .local/share/ramalama; löschen Sie ihn nach der Deinstallation, wenn Sie die Modelle nicht mehr brauchen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "RamaLama ist eine aktiv gepflegte Wahl für alle, die ohnehin in Containern denken. Legen Sie die Modellquelle ausdrücklich fest, halten Sie eine Container-Engine bereit und vergeben Sie vor dem Netzbetrieb einen Schlüssel. Wer eine grafische App sucht, sollte anderswo schauen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — Funktionen, Installation, Hardware, Sicherheit.",
          "[serve-Handbuch](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — Adresse, Port, API-Schlüssel.",
          "[macOS-Anleitung](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — GPU-Wege auf dem Mac.",
          "[Releases](https://github.com/containers/ramalama/releases) — Version 0.26.0.",
          "[ramalama.ai](https://ramalama.ai) — offizielle Website."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — Programm mit eigener Engine.",
          "[Docker Model Runner Rezension](/de/power-local-llm/docker-model-runner-review) — Modelle in Docker-Werkzeugen.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de RamaLama: modelos locales en Podman o Docker",
    seoTitle: "Reseña de RamaLama: modelos locales en Podman o Docker",
    intro: "RamaLama es una herramienta de terminal gratuita, con licencia MIT, que ejecuta modelos de IA locales dentro de contenedores. Abajo tienes la instalación, el hardware y los modelos compatibles, ejemplos y tropiezos habituales, a partir del [repositorio de GitHub](https://github.com/containers/ramalama) en la versión 0.26.0 y la [web del proyecto](https://ramalama.ai).",
    metaDescription: "RamaLama ejecuta modelos locales en contenedores Podman o Docker, sin red con el comando run. Instalación, GPU, servidor y tropiezos habituales.",
    twitterDescription: "RamaLama ejecuta modelos locales en contenedores Podman o Docker, sin red con el comando run. Instalación, GPU, servidor y tropiezos habituales.",
    audience: "Desarrolladores y administradores que quieren tratar los modelos locales como imágenes de contenedor y conocer los límites.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de RamaLama",
    targetKeywords: [
      "ramalama reseña",
      "ramalama vs ollama",
      "instalar ramalama",
      "ramalama serve",
      "ejecutar llm en podman",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLama puede ejecutar un modelo de chat en un contenedor sin acceso a la red: con Podman o Docker, `ramalama run` usa `--network=none`, monta el modelo en solo lectura y elimina el contenedor al salir, según el [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md).** Además elige una imagen según tu tarjeta gráfica. Usa nombres completos de Hugging Face: según el proyecto, la fuente Ollama por defecto ya no funciona con su motor llama.cpp.",
    quickAnswerTop: {
      es: {
        question: "¿Mis instrucciones se quedan en mi equipo con RamaLama?",
        answer: "El modelo se ejecuta en local. Según el README, el comando run arranca su contenedor sin acceso a la red; descargar modelos e imágenes sí requiere conexión. Un modelo servido escucha en 127.0.0.1 salvo que cambies la dirección.",
        bullets: [
          "La versión 0.26.0 salió el 4 de noviembre de 2026.",
          "Usa la CPU si no detecta GPU.",
          "Terminal y API REST; sin aplicación de escritorio."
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
        label: "Antes de instalar RamaLama",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es RamaLama?",
        anchor: "what-is-ramalama"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Cómo configurar RamaLama",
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
            text: "RamaLama trata un modelo de IA como una imagen de contenedor: se descarga, se lista y se ejecuta con un comando."
          },
          {
            type: "plain-terms",
            text: "Te evita instalar las bibliotecas de la GPU, porque vienen dentro del contenedor."
          }
        ],
        items: [
          "El último cambio de código visto en la rama principal es del 30 de noviembre de 2026.",
          "Licencia MIT; no se anuncian precios ni planes de pago.",
          "La lista de mantenedores muestra varias afiliaciones a Red Hat.",
          "Motores: llama.cpp por defecto, con vLLM y MLX como opciones."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio y sus manuales, leídos el 25 de diciembre de 2026 y el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni medido RamaLama."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar RamaLama",
        content: "**Revisa tres ajustes por defecto: de dónde vienen los modelos, si se usa un contenedor y quién puede llegar al servidor.**",
        items: [
          "Nombres: según el [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md), un nombre sin autor va a Ollama salvo que coincida con un alias incluido, sus modelos ya no funcionan con llama.cpp y esa fuente se eliminará. Usa la forma autor/modelo de Hugging Face.",
          "Aislamiento: las protecciones del contenedor solo valen con Podman o Docker. Sin ninguno, el [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) dice que RamaLama intenta ejecutar el modelo directamente en tu sistema.",
          "Acceso al servidor: el [manual de serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) indica que la dirección por defecto es 127.0.0.1 y que no hay autenticación por defecto. Si lo abres a la red, define una clave de API, admitida solo por el entorno llama.cpp.",
          "macOS: la [guía de instalación](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) dice que la GPU dentro del contenedor alcanza alrededor del 75 al 80 por ciento de la velocidad nativa; la vía MLX funciona fuera del contenedor.",
          "Windows: requiere Python 3.9 o posterior y Docker Desktop o Podman Desktop con WSL2.",
          "Cuándo conviene otra opción: si no quieres instalar un motor de contenedores, un programa con motor propio es más sencillo."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "¿Qué es RamaLama?",
        content: [
          "**RamaLama detecta tu GPU, descarga una imagen de contenedor adecuada y ejecuta el modelo en ella.** Los modelos pueden venir de Hugging Face, ModelScope, Ollama o un registro OCI.",
          "El [archivo de mantenedores](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md) recoge quién está detrás. Figura hardware NVIDIA, AMD, Intel, Apple Silicon, Ascend y Moore Threads, con notas en algunos casos."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Instalas una herramienta de terminal; el motor de contenedores se instala aparte.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "Instalador .pkg en [versiones](https://github.com/containers/ramalama/releases)"
          },
          {
            "Opción": "Fedora",
            "Cómo obtenerlo": "`sudo dnf install ramalama`"
          },
          {
            "Opción": "Python",
            "Cómo obtenerlo": "`pip install ramalama`"
          },
          {
            "Opción": "Linux, macOS",
            "Cómo obtenerlo": "Script de instalación de ramalama.ai"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            "Opción": "Licencia",
            "Cómo obtenerlo": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE), gratis"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "No encontramos ninguna política de la herramienta"
          }
        ],
        note: "Los modelos e imágenes pueden ser grandes; comprueba antes el espacio libre."
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Elección automática de imagen** según la GPU detectada.",
          "**Chat o API REST** con un comando.",
          "**Contenedores restringidos**: modelo de solo lectura, sin capacidades de Linux y borrados al terminar.",
          "**Comando de benchmark** para un modelo elegido.",
          "**Opción RAG** para usar tus documentos."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar RamaLama",
        numberedItems: [
          "Instala primero Podman o Docker. Si no hay ninguno, RamaLama intenta ejecutar el modelo directamente en tu sistema.",
          "Instala RamaLama: el instalador .pkg de las [releases](https://github.com/containers/ramalama/releases) en macOS, `sudo dnf install ramalama` en Fedora, `pip install ramalama` o el script de instalación de [ramalama.ai](https://ramalama.ai).",
          "NVIDIA en Linux: instala NVIDIA Container Toolkit y genera el archivo de dispositivo con `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` ([guía CUDA](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "Mac con Podman: configura el proveedor `libkrun` e instala krunkit para usar la GPU ([guía de macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "Comprueba la instalación con `ramalama version`.",
          "Arranca un modelo por su nombre completo, por ejemplo `ramalama run instructlab/merlinite-7b-lab`. La primera vez descarga la imagen del contenedor y tarda más."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**CPU:** compatible; RamaLama la usa si no encuentra GPU.",
          "**GPU:** NVIDIA, AMD (ROCm o Vulkan), Intel (varios modelos Arc se detectan solos), Ascend y Moore Threads.",
          "**Apple Silicon:** llama.cpp en un contenedor Podman, o MLX sin contenedor.",
          "**Windows:** Docker Desktop o Podman Desktop con WSL2 y Python 3.9 o posterior."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**Hugging Face:** la forma editor/modelo se descarga desde allí.",
          "**Otras fuentes:** ModelScope, el registro de RamaLama Labs y registros OCI, elegidos con un prefijo como `oci://`.",
          "**Modelos MLX (Mac):** `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`, con `mlx-lm` instalado en el propio Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Chatear en la terminal:** `ramalama run instructlab/merlinite-7b-lab`.",
          "**Servidor local con página web:** `ramalama serve -d -p 8080 --name mymodel` seguido del nombre del modelo; abre 127.0.0.1:8080. Añade `--webui off` para dejar solo la API.",
          "**Medir la velocidad en tu equipo:** `ramalama bench` con un nombre de modelo.",
          "**Detener un servidor:** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Nombre de modelo sin editor.** Va a la fuente Ollama salvo que coincida un alias incluido.",
          "**Errores SSL en macOS.** Según el README, a algunas versiones de Python les faltan certificados; ejecuta `Install Certificates.command` desde tu carpeta de Python.",
          "**«command not found» tras instalar el .pkg.** Añade `/usr/local/bin` a tu PATH ([guía de macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**macOS bloquea el instalador.** La guía dice que el paquete puede mostrar un aviso de seguridad y que las claves de firma están en trámite. Descarga solo de las [releases](https://github.com/containers/ramalama/releases) oficiales y comprueba el archivo SHA256.",
          "**La GPU desaparece tras actualizar el controlador.** Genera de nuevo el archivo de dispositivo de NVIDIA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Ollama](/es/power-local-llm/ollama-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Motor y biblioteca propios; sin contenedor"
          },
          {
            App: "[Docker Model Runner](/es/power-local-llm/docker-model-runner-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Repositorio Apache-2.0",
            "Diferencia principal": "Ejecuta modelos con las herramientas de Docker"
          },
          {
            App: "[llamafile](/es/power-local-llm/llamafile-explained)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Un solo ejecutable con modelo y motor"
          }
        ],
        note: "Consulta las condiciones en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cómo elijo Ollama o Hugging Face?",
            a: "Añade un prefijo como huggingface:// u ollama://, o define la variable RAMALAMA_TRANSPORT con huggingface."
          },
          {
            q: "¿Necesita GPU?",
            a: "No. El README dice que usa la CPU cuando no detecta GPU."
          },
          {
            q: "¿Qué motor usa si existen Podman y Docker?",
            a: "Podman, salvo que RAMALAMA_CONTAINER_ENGINE sea docker."
          },
          {
            q: "¿Cómo borro los modelos descargados?",
            a: "El README indica la carpeta de datos, por defecto en .local/share/ramalama; bórrala tras desinstalar si ya no necesitas los modelos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "RamaLama es una opción activa para quien ya piensa en contenedores y quiere gestionar así sus modelos locales. Fija la fuente del modelo, mantén un motor de contenedores y añade una clave antes de servir en red. Si buscas una aplicación gráfica, mira otra."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — funciones, instalación, hardware, seguridad.",
          "[Manual de serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — dirección, puerto y clave.",
          "[Guía de macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — uso de la GPU en Mac.",
          "[Versiones](https://github.com/containers/ramalama/releases) — versión 0.26.0.",
          "[ramalama.ai](https://ramalama.ai) — sitio oficial."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — programa con motor propio.",
          "[Reseña de Docker Model Runner](/es/power-local-llm/docker-model-runner-review) — modelos dentro de Docker.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis RamaLama : modèles locaux dans Podman ou Docker",
    seoTitle: "Avis RamaLama : modèles locaux dans Podman ou Docker",
    intro: "RamaLama est un outil en ligne de commande gratuit, sous licence MIT, qui exécute des modèles d’IA locaux dans des conteneurs. Vous trouverez ci-dessous l’installation, le matériel et les modèles pris en charge, des exemples et les pièges courants, d’après le [dépôt GitHub](https://github.com/containers/ramalama) en version 0.26.0 et le [site du projet](https://ramalama.ai).",
    metaDescription: "RamaLama exécute des modèles locaux dans Podman ou Docker, sans accès réseau avec la commande run. Installation, GPU, serveur et pièges courants.",
    twitterDescription: "RamaLama exécute des modèles locaux dans Podman ou Docker, sans accès réseau avec la commande run. Installation, GPU, serveur et pièges courants.",
    audience: "Développeurs et administrateurs qui veulent gérer les modèles locaux comme des images de conteneur et connaître les limites.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis RamaLama",
    targetKeywords: [
      "avis ramalama",
      "ramalama vs ollama",
      "installer ramalama",
      "ramalama serve",
      "exécuter un llm avec podman",
      "ramalama macos",
      "ramalama clé api"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLama peut exécuter un modèle de discussion dans un conteneur sans accès réseau : avec Podman ou Docker, `ramalama run` utilise `--network=none`, monte le modèle en lecture seule et supprime le conteneur à la sortie, selon le [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md).** Il choisit aussi une image adaptée à votre carte graphique. Donnez des noms Hugging Face complets : selon le projet, la source Ollama par défaut ne fonctionne plus avec son moteur llama.cpp.",
    quickAnswerTop: {
      fr: {
        question: "Mes requêtes restent-elles sur mon ordinateur avec RamaLama ?",
        answer: "Le modèle tourne en local. Selon le README, la commande run démarre son conteneur sans accès réseau ; le téléchargement des modèles et des images nécessite une connexion. Un modèle servi écoute sur 127.0.0.1 tant que vous ne changez pas l’adresse.",
        bullets: [
          "La version 0.26.0 est sortie le 4 novembre 2026.",
          "Le processeur prend le relais sans GPU détecté.",
          "Ligne de commande et API REST ; pas d’application de bureau."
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
        label: "Avant d’installer RamaLama",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que RamaLama ?",
        anchor: "what-is-ramalama"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Installer et configurer RamaLama",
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
            text: "RamaLama traite un modèle d’IA comme une image de conteneur : on le télécharge, on le liste et on le lance d’une commande."
          },
          {
            type: "plain-terms",
            text: "Vous n’installez pas vous-même les bibliothèques GPU, car elles se trouvent dans le conteneur."
          }
        ],
        items: [
          "La dernière modification vue sur la branche principale date du 30 novembre 2026.",
          "Licence MIT ; aucun prix ni offre payante n’est annoncé.",
          "La liste des mainteneurs montre plusieurs affiliations à Red Hat.",
          "Moteurs : llama.cpp par défaut, vLLM et MLX en option."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt et ses pages de manuel, lus le 25 décembre 2026 et le 1er janvier 2027. PromptQuorum n’a ni installé, ni exécuté, ni mesuré RamaLama."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer RamaLama",
        content: "**Vérifiez trois réglages par défaut : d’où viennent les modèles, si un conteneur est utilisé et qui peut joindre le serveur.**",
        items: [
          "Noms : selon le [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md), un nom sans éditeur part vers Ollama, sauf s’il correspond à un alias fourni, ses modèles ne fonctionnent plus avec llama.cpp et cette source sera retirée. Utilisez la forme éditeur/modèle de Hugging Face.",
          "Isolation : les protections du conteneur ne valent qu’avec Podman ou Docker. Sans eux, le [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) indique que RamaLama tente d’exécuter le modèle directement sur votre système.",
          "Accès au serveur : le [manuel de serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) indique l’adresse 127.0.0.1 par défaut et aucune authentification par défaut. Si vous l’ouvrez au réseau, définissez une clé d’API, gérée uniquement par le moteur llama.cpp.",
          "macOS : le [guide d’installation](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) indique que le GPU dans un conteneur atteint environ 75 à 80 pour cent de la vitesse native ; la voie MLX fonctionne hors conteneur.",
          "Windows : Python 3.9 ou plus récent et Docker Desktop ou Podman Desktop avec WSL2.",
          "Quand une autre solution convient mieux : sans envie d’installer un moteur de conteneurs, un programme doté de son propre moteur est plus simple."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "Qu’est-ce que RamaLama ?",
        content: [
          "**RamaLama détecte votre GPU, télécharge une image de conteneur adaptée et y exécute le modèle.** Les modèles viennent de Hugging Face, ModelScope, Ollama ou d’un registre OCI.",
          "Le [fichier des mainteneurs](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md) indique qui est derrière le projet. Le matériel cité comprend NVIDIA, AMD, Intel, Apple Silicon, Ascend et Moore Threads, parfois avec des réserves."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Vous installez un outil en ligne de commande ; le moteur de conteneurs s’installe à part.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "Installateur .pkg dans les [versions](https://github.com/containers/ramalama/releases)"
          },
          {
            Option: "Fedora",
            "Comment l’obtenir": "`sudo dnf install ramalama`"
          },
          {
            Option: "Python",
            "Comment l’obtenir": "`pip install ramalama`"
          },
          {
            Option: "Linux, macOS",
            "Comment l’obtenir": "Script d’installation de ramalama.ai"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            Option: "Licence",
            "Comment l’obtenir": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE), gratuit"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "Aucune politique trouvée pour l’outil"
          }
        ],
        note: "Les modèles et images peuvent être volumineux ; vérifiez l’espace disque."
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Choix automatique de l’image** selon le GPU détecté.",
          "**Chat ou API REST** en une commande.",
          "**Conteneurs verrouillés** : modèle en lecture seule, capacités Linux retirées, suppression après usage.",
          "**Commande de benchmark** pour un modèle choisi.",
          "**Option RAG** pour vos propres documents."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer RamaLama",
        numberedItems: [
          "Installez d’abord Podman ou Docker. Sans l’un ni l’autre, RamaLama essaie d’exécuter le modèle directement sur votre système.",
          "Installez RamaLama : le paquet .pkg des [releases](https://github.com/containers/ramalama/releases) sur macOS, `sudo dnf install ramalama` sur Fedora, `pip install ramalama` ou le script d’installation de [ramalama.ai](https://ramalama.ai).",
          "NVIDIA sous Linux : installez le NVIDIA Container Toolkit et générez le fichier de périphérique avec `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` ([guide CUDA](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "Mac avec Podman : choisissez le fournisseur `libkrun` et installez krunkit pour accéder au GPU ([guide macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "Vérifiez l’installation avec `ramalama version`.",
          "Lancez un modèle par son nom complet, par exemple `ramalama run instructlab/merlinite-7b-lab`. Le premier lancement télécharge l’image du conteneur et prend plus de temps."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        items: [
          "**CPU :** pris en charge ; RamaLama l’utilise s’il ne trouve pas de GPU.",
          "**GPU :** NVIDIA, AMD (ROCm ou Vulkan), Intel (plusieurs modèles Arc détectés automatiquement), Ascend et Moore Threads.",
          "**Apple Silicon :** llama.cpp dans un conteneur Podman, ou MLX sans conteneur.",
          "**Windows :** Docker Desktop ou Podman Desktop avec le moteur WSL2 et Python 3.9 ou plus récent."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        items: [
          "**Hugging Face :** la forme éditeur/modèle est téléchargée depuis ce site.",
          "**Autres sources :** ModelScope, le registre RamaLama Labs et les registres OCI, choisis par un préfixe tel que `oci://`.",
          "**Modèles MLX (Mac) :** `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`, avec `mlx-lm` installé sur le Mac lui-même."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Discuter dans le terminal :** `ramalama run instructlab/merlinite-7b-lab`.",
          "**Serveur local avec page web :** `ramalama serve -d -p 8080 --name mymodel` suivi du nom du modèle ; ouvrez 127.0.0.1:8080. Ajoutez `--webui off` pour l’API seule.",
          "**Mesurer la vitesse sur votre machine :** `ramalama bench` suivi d’un nom de modèle.",
          "**Arrêter un serveur :** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Nom de modèle sans éditeur.** Il part vers la source Ollama, sauf si un alias intégré correspond.",
          "**Erreurs SSL sur macOS.** Selon le README, certaines versions de Python manquent de certificats ; lancez `Install Certificates.command` depuis votre dossier Python.",
          "**« command not found » après l’installation .pkg.** Ajoutez `/usr/local/bin` à votre PATH ([guide macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**macOS bloque l’installateur.** Le guide indique que le paquet peut déclencher une alerte de sécurité et que les clés de signature sont en préparation. Téléchargez seulement depuis les [releases](https://github.com/containers/ramalama/releases) officielles et vérifiez le fichier SHA256.",
          "**GPU absent après une mise à jour du pilote.** Générez à nouveau le fichier de périphérique NVIDIA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Ollama](/fr/power-local-llm/ollama-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Moteur et bibliothèque propres ; sans conteneur"
          },
          {
            Application: "[Docker Model Runner](/fr/power-local-llm/docker-model-runner-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Dépôt Apache-2.0",
            "Différence principale": "Exécute les modèles avec les outils Docker"
          },
          {
            Application: "[llamafile](/fr/power-local-llm/llamafile-explained)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Un seul exécutable avec modèle et moteur"
          }
        ],
        note: "Vérifiez les conditions sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Comment choisir Ollama ou Hugging Face ?",
            a: "Ajoutez un préfixe comme huggingface:// ou ollama://, ou réglez la variable RAMALAMA_TRANSPORT sur huggingface."
          },
          {
            q: "Faut-il un GPU ?",
            a: "Non. Le README indique que le processeur est utilisé si aucun GPU n’est détecté."
          },
          {
            q: "Quel moteur si Podman et Docker sont présents ?",
            a: "Podman, sauf si RAMALAMA_CONTAINER_ENGINE vaut docker."
          },
          {
            q: "Comment supprimer les modèles ?",
            a: "Le README indique le dossier de données, par défaut sous .local/share/ramalama ; supprimez-le après désinstallation si les modèles ne servent plus."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "RamaLama est un choix actif pour qui raisonne déjà en conteneurs. Fixez la source du modèle, gardez un moteur de conteneurs et ajoutez une clé avant d’ouvrir le serveur au réseau. Si vous voulez une application graphique, cherchez ailleurs."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — fonctions, installation, matériel, sécurité.",
          "[Manuel de serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — adresse, port et clé.",
          "[Guide macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — GPU sur Mac.",
          "[Versions](https://github.com/containers/ramalama/releases) — version 0.26.0.",
          "[ramalama.ai](https://ramalama.ai) — site officiel."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Ollama](/fr/power-local-llm/ollama-review) — programme avec son propre moteur.",
          "[Avis Docker Model Runner](/fr/power-local-llm/docker-model-runner-review) — modèles dans les outils Docker.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "RamaLamaレビュー：コンテナでローカルモデル",
    seoTitle: "RamaLamaレビュー：コンテナでローカルモデル",
    intro: "RamaLamaは、ローカルAIモデルをコンテナ内で実行する、MITライセンスの無料コマンドラインツールです。以下では、バージョン0.26.0の[GitHubリポジトリ](https://github.com/containers/ramalama)と[公式サイト](https://ramalama.ai)をもとに、導入手順、対応ハードウェアとモデル、使用例、つまずきやすい点をまとめます。",
    metaDescription: "RamaLamaはPodmanやDockerのコンテナでローカルモデルを実行し、runコマンドではネットワークを遮断します。導入手順、対応GPU、サーバー、つまずきやすい点を解説。",
    twitterDescription: "RamaLamaはPodmanやDockerのコンテナでローカルモデルを実行し、runコマンドではネットワークを遮断します。導入手順、対応GPU、サーバー、つまずきやすい点を解説。",
    audience: "ローカルモデルをコンテナイメージのように扱いたい開発者・管理者で、先に制限を知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "RamaLama レビュー",
    targetKeywords: [
      "ramalama レビュー",
      "ramalama ollama 違い",
      "ramalama インストール",
      "ramalama serve",
      "podman llm 実行",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLamaは、ネットワークにつながらないコンテナでチャットモデルを動かせます。[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)によると、PodmanかDockerがある場合、`ramalama run`は`--network=none`を使い、モデルを読み取り専用でマウントし、終了時にコンテナを削除します。** GPUに合ったイメージも自動で選びます。モデルはHugging Faceの正式な名前で指定してください。公式によると、既定のOllama取得元はllama.cppエンジンで使えなくなっています。",
    quickAnswerTop: {
      ja: {
        question: "RamaLamaを使うと入力は自分のPC内に残りますか？",
        answer: "モデルはローカルで動きます。READMEによると、runコマンドはネットワークなしでコンテナを起動します。モデルやイメージの取得には接続が必要です。配信するモデルは、アドレスを変えない限り127.0.0.1で待ち受けます。",
        bullets: [
          "バージョン0.26.0は2026年11月4日公開。",
          "GPUがない場合はCPUを使用。",
          "コマンドラインとREST API。デスクトップアプリはなし。"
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
        label: "RamaLamaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "RamaLamaとは",
        anchor: "what-is-ramalama"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "RamaLamaのセットアップ手順",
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
            text: "RamaLamaはAIモデルをコンテナイメージのように扱い、取得、一覧、実行を1コマンドで行います。"
          },
          {
            type: "plain-terms",
            text: "GPU用ライブラリはコンテナに含まれるため、自分で入れる手間が省けます。"
          }
        ],
        items: [
          "mainブランチで確認した直近のコード変更は2026年11月30日です。",
          "ライセンスはMITで、料金や有料プランの記載はありません。",
          "メンテナー一覧にはRed Hat所属が複数あります。",
          "エンジンは既定がllama.cpp、vLLMとMLXも選べます。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリとマニュアルを2026年12月25日と2027年1月1日に確認した内容です。PromptQuorumはRamaLamaをインストール、実行、計測していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "RamaLamaをインストールする前に",
        content: "**使う前に3つの初期設定を確認してください。モデルの取得元、コンテナの有無、サーバーに届く相手です。**",
        items: [
          "モデル名：[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)によると、公開元のない名前は、組み込みの別名に一致しない限りOllamaに向かいます。Ollamaのモデルはllama.cppで動かなくなっており、この取得元は削除予定です。Hugging Faceの「公開元/モデル名」を使ってください。",
          "分離：コンテナの保護はPodmanかDockerがある場合だけです。どちらもないと、[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)によればモデルをシステム上で直接実行しようとします。",
          "サーバーへのアクセス：[serveマニュアル](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md)では既定のアドレスは127.0.0.1、認証は既定でなしです。ネットワークに公開する場合はAPIキーを設定してください。対応はllama.cppランタイムのみです。",
          "macOS：[導入ガイド](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)によると、コンテナ内のGPU処理はネイティブの約75〜80%の速度です。MLXを使う方法はコンテナ外で動きます。",
          "Windows：Python 3.9以降と、WSL2を使うDocker DesktopまたはPodman Desktopが必要です。",
          "別の手段が向く場合：コンテナエンジンを入れたくないなら、独自エンジンを持つツールのほうが簡単です。"
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "RamaLamaとは",
        content: [
          "**RamaLamaはGPUを検出し、合うコンテナイメージを取得してその中でモデルを実行します。** 取得元はHugging Face、ModelScope、Ollama、OCIレジストリです。",
          "開発者は[メンテナー一覧](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md)に記載されています。対応ハードウェアにはNVIDIA、AMD、Intel、Apple Silicon、Ascend、Moore Threadsがあり、一部に注意書きがあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**導入するのはコマンドラインツールで、コンテナエンジンは別途必要です。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手方法": "[リリース](https://github.com/containers/ramalama/releases)の.pkgインストーラー"
          },
          {
            "項目": "Fedora",
            "入手方法": "`sudo dnf install ramalama`"
          },
          {
            "項目": "Python",
            "入手方法": "`pip install ramalama`"
          },
          {
            "項目": "Linux、macOS",
            "入手方法": "ramalama.aiのインストールスクリプト"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE)、無料"
          },
          {
            "項目": "プライバシー",
            "入手方法": "ツールのポリシーは見つかりませんでした"
          }
        ],
        note: "モデルとイメージは大きい場合があるので、先に空き容量を確認してください。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**GPUに応じたイメージを自動選択。**",
          "**チャットやREST API**を1コマンドで起動。",
          "**制限されたコンテナ**：モデルは読み取り専用、Linux権限を削除、終了後に破棄。",
          "**ベンチマーク用コマンド**。",
          "**RAG機能**で自分の文書を利用。"
        ]
      },
      setup: {
        id: "setup",
        title: "RamaLamaのセットアップ手順",
        numberedItems: [
          "先にPodmanかDockerを入れます。どちらもない場合、RamaLamaはモデルをシステム上で直接実行しようとします。",
          "RamaLamaを入れます。macOSは[releases](https://github.com/containers/ramalama/releases)の.pkg、Fedoraは`sudo dnf install ramalama`、ほかに`pip install ramalama`や[ramalama.ai](https://ramalama.ai)のインストールスクリプトが使えます。",
          "LinuxのNVIDIA環境では、NVIDIA Container Toolkitを入れ、`sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml`でデバイスファイルを作ります（[CUDAガイド](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)）。",
          "MacでPodmanを使う場合は、GPU利用のためにプロバイダーを`libkrun`にし、krunkitを入れます（[macOSガイド](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)）。",
          "`ramalama version`で導入を確認します。",
          "`ramalama run instructlab/merlinite-7b-lab`のように正式名でモデルを起動します。初回はコンテナイメージのダウンロードがあるため時間がかかります。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**CPU：** 対応。GPUが見つからない場合はCPUを使います。",
          "**GPU：** NVIDIA、AMD（ROCmまたはVulkan）、Intel（一部のArcは自動検出）、Ascend、Moore Threads。",
          "**Apple Silicon：** Podmanコンテナ内のllama.cpp、またはコンテナなしのMLX。",
          "**Windows：** WSL2バックエンドのDocker DesktopかPodman Desktop、Python 3.9以降。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**Hugging Face：** 「公開元/モデル名」の形式はここから取得します。",
          "**その他の取得元：** ModelScope、RamaLama Labsのレジストリ、OCIレジストリ。`oci://`のような接頭辞で指定します。",
          "**MLXモデル（Mac）：** Mac本体に`mlx-lm`を入れたうえで`ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**ターミナルで対話：** `ramalama run instructlab/merlinite-7b-lab`。",
          "**Webページ付きのローカルサーバー：** `ramalama serve -d -p 8080 --name mymodel`の後にモデル名を指定し、127.0.0.1:8080を開きます。APIだけなら`--webui off`を付けます。",
          "**手元の環境の速度を測る：** `ramalama bench`にモデル名を指定します。",
          "**サーバーを止める：** `ramalama stop mymodel`。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**公開元のないモデル名。** 組み込みの別名に一致しない限り、Ollama取得元に向かいます。",
          "**macOSのSSLエラー。** READMEによると、一部のPythonでは証明書が入りません。Pythonフォルダの`Install Certificates.command`を実行します。",
          "**.pkg導入後の「command not found」。** `/usr/local/bin`をPATHに追加します（[macOSガイド](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)）。",
          "**macOSがインストーラーを止める。** ガイドによると、セキュリティ警告が出る場合があり、署名用の鍵は準備中です。公式の[releases](https://github.com/containers/ramalama/releases)からのみ入手し、SHA256ファイルで確認してください。",
          "**ドライバー更新後にGPUが使えない。** NVIDIAのデバイスファイルを作り直します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "独自エンジンとモデル一覧。コンテナ不要"
          },
          {
            "ツール": "[Docker Model Runner](/ja/power-local-llm/docker-model-runner-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "リポジトリはApache-2.0",
            "主な違い": "Dockerのツールでモデルを実行"
          },
          {
            "ツール": "[llamafile](/ja/power-local-llm/llamafile-explained)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "モデルとエンジンを1つの実行ファイルに同梱"
          }
        ],
        note: "条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OllamaやHugging Faceはどう指定しますか？",
            a: "huggingface://やollama://の接頭辞を付けるか、変数RAMALAMA_TRANSPORTをhuggingfaceにします。"
          },
          {
            q: "日本語モデルを使うには？",
            a: "Hugging Faceの「公開元/モデル名」で指定します。日本語の品質は当サイトでは確認していません。"
          },
          {
            q: "GPUは必須ですか？",
            a: "いいえ。GPUが検出されない場合はCPUを使うとREADMEにあります。"
          },
          {
            q: "ダウンロードしたモデルはどう削除しますか？",
            a: "READMEによるとデータは既定で.local/share/ramalamaにあります。不要なら削除してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "RamaLamaは、コンテナでの運用に慣れた人がローカルモデルを同じように扱うための活発なツールです。取得元を明示し、コンテナエンジンを入れ、ネットワーク公開前にキーを設定してください。GUIアプリが欲しい場合は別を選んでください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — 機能、導入、対応機器、セキュリティ。",
          "[serveマニュアル](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — アドレス、ポート、キー。",
          "[macOSガイド](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — MacでのGPU利用。",
          "[リリース](https://github.com/containers/ramalama/releases) — バージョン0.26.0。",
          "[ramalama.ai](https://ramalama.ai) — 公式サイト。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 独自エンジンの実行ツール。",
          "[Docker Model Runnerレビュー](/ja/power-local-llm/docker-model-runner-review) — Docker内でのモデル実行。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    title: "Análise do RamaLama: modelos em Podman ou Docker",
    seoTitle: "Análise do RamaLama: modelos em Podman ou Docker",
    intro: "O RamaLama é uma ferramenta de linha de comando gratuita, com licença MIT, que roda modelos de IA locais dentro de contêineres. Abaixo estão a instalação, o hardware e os modelos aceitos, exemplos e tropeços comuns, com base no [repositório no GitHub](https://github.com/containers/ramalama) na versão 0.26.0 e no [site do projeto](https://ramalama.ai).",
    metaDescription: "O RamaLama roda modelos locais em contêineres Podman ou Docker, sem rede no comando run. Instalação, GPUs, servidor e tropeços comuns.",
    twitterDescription: "O RamaLama roda modelos locais em contêineres Podman ou Docker, sem rede no comando run. Instalação, GPUs, servidor e tropeços comuns.",
    audience: "Desenvolvedores e administradores que querem tratar modelos locais como imagens de contêiner e conhecer os limites.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do RamaLama",
    targetKeywords: [
      "ramalama análise",
      "ramalama vs ollama",
      "instalar ramalama",
      "ramalama serve",
      "rodar llm no podman",
      "ramalama macos",
      "ramalama chave api"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O RamaLama pode rodar um modelo de chat em um contêiner sem acesso à rede: com Podman ou Docker, `ramalama run` usa `--network=none`, monta o modelo somente para leitura e remove o contêiner ao sair, segundo o [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md).** Ele também escolhe a imagem conforme a sua placa de vídeo. Use nomes completos do Hugging Face: segundo o projeto, a fonte padrão Ollama já não funciona com o motor llama.cpp.",
    quickAnswerTop: {
      pt: {
        question: "Meus prompts ficam no meu computador com o RamaLama?",
        answer: "O modelo roda localmente. Segundo o README, o comando run inicia o contêiner sem acesso à rede; baixar modelos e imagens exige conexão. Um modelo servido escuta em 127.0.0.1 a menos que você mude o endereço.",
        bullets: [
          "A versão 0.26.0 saiu em 4 de novembro de 2026.",
          "Usa a CPU quando não detecta GPU.",
          "Terminal e API REST; sem aplicativo de desktop."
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
        label: "Antes de instalar o RamaLama",
        anchor: "before-you-install"
      },
      {
        label: "O que é o RamaLama?",
        anchor: "what-is-ramalama"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Principais funções",
        anchor: "key-features"
      },
      {
        label: "Como configurar o RamaLama",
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
        label: "Leitura relacionada",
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
            text: "O RamaLama trata um modelo de IA como uma imagem de contêiner: baixar, listar e executar com um comando."
          },
          {
            type: "plain-terms",
            text: "Você não precisa instalar as bibliotecas da GPU, pois elas vêm no contêiner."
          }
        ],
        items: [
          "A última mudança de código vista no ramo principal é de 30 de novembro de 2026.",
          "Licença MIT; nenhum preço ou plano pago é informado.",
          "A lista de mantenedores mostra várias afiliações à Red Hat.",
          "Motores: llama.cpp por padrão, com vLLM e MLX como opções."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório e nos manuais, lidos em 25 de dezembro de 2026 e 1º de janeiro de 2027. O PromptQuorum não instalou, executou nem mediu o RamaLama."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o RamaLama",
        content: "**Confira três padrões: de onde vêm os modelos, se há contêiner e quem alcança o servidor.**",
        items: [
          "Nomes: segundo o [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md), um nome sem autor vai para o Ollama, a menos que coincida com um apelido embutido, cujos modelos já não funcionam com o llama.cpp, e essa fonte será removida. Use o formato autor/modelo do Hugging Face.",
          "Isolamento: as proteções de contêiner só valem com Podman ou Docker. Sem eles, o [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) diz que o RamaLama tenta executar o modelo direto no seu sistema.",
          "Acesso ao servidor: o [manual do serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) informa que o endereço padrão é 127.0.0.1 e que não há autenticação por padrão. Se abrir para a rede, defina uma chave de API, aceita só pelo runtime llama.cpp.",
          "macOS: o [guia de instalação](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) diz que a GPU dentro do contêiner chega a cerca de 75 a 80 por cento da velocidade nativa; o caminho MLX roda fora do contêiner.",
          "Windows: exige Python 3.9 ou superior e Docker Desktop ou Podman Desktop com WSL2.",
          "Quando outra opção serve melhor: se não quiser instalar um motor de contêiner, um programa com motor próprio é mais simples."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "O que é o RamaLama?",
        content: [
          "**O RamaLama detecta a GPU, baixa uma imagem de contêiner adequada e executa o modelo nela.** Os modelos podem vir do Hugging Face, ModelScope, Ollama ou de um registro OCI.",
          "O [arquivo de mantenedores](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md) mostra quem está por trás. Há suporte listado a NVIDIA, AMD, Intel, Apple Silicon, Ascend e Moore Threads, com ressalvas em alguns casos."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Você instala uma ferramenta de terminal; o motor de contêiner é instalado à parte.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "Instalador .pkg nas [versões](https://github.com/containers/ramalama/releases)"
          },
          {
            "Opção": "Fedora",
            "Como obter": "`sudo dnf install ramalama`"
          },
          {
            "Opção": "Python",
            "Como obter": "`pip install ramalama`"
          },
          {
            "Opção": "Linux, macOS",
            "Como obter": "Script de instalação do ramalama.ai"
          },
          {
            "Opção": "Site",
            "Como obter": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            "Opção": "Licença",
            "Como obter": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE), grátis"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Não encontramos política da ferramenta"
          }
        ],
        note: "Modelos e imagens podem ser grandes; confira o espaço livre antes."
      },
      features: {
        id: "key-features",
        title: "Principais funções",
        items: [
          "**Escolha automática de imagem** conforme a GPU.",
          "**Chat ou API REST** com um comando.",
          "**Contêineres restritos**: modelo somente leitura, sem capacidades do Linux e removidos após o uso.",
          "**Comando de benchmark** para um modelo escolhido.",
          "**Opção de RAG** para seus documentos."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o RamaLama",
        numberedItems: [
          "Instale primeiro o Podman ou o Docker. Sem nenhum dos dois, o RamaLama tenta rodar o modelo direto no seu sistema.",
          "Instale o RamaLama: o instalador .pkg das [releases](https://github.com/containers/ramalama/releases) no macOS, `sudo dnf install ramalama` no Fedora, `pip install ramalama` ou o script de instalação de [ramalama.ai](https://ramalama.ai).",
          "NVIDIA no Linux: instale o NVIDIA Container Toolkit e gere o arquivo de dispositivo com `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` ([guia CUDA](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "Mac com Podman: defina o provedor `libkrun` e instale o krunkit para usar a GPU ([guia do macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "Confira a instalação com `ramalama version`.",
          "Inicie um modelo pelo nome completo, por exemplo `ramalama run instructlab/merlinite-7b-lab`. Na primeira vez, a imagem do contêiner é baixada e demora mais."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**CPU:** suportada; o RamaLama a usa quando não encontra GPU.",
          "**GPUs:** NVIDIA, AMD (ROCm ou Vulkan), Intel (vários modelos Arc são detectados sozinhos), Ascend e Moore Threads.",
          "**Apple Silicon:** llama.cpp em um contêiner Podman, ou MLX sem contêiner.",
          "**Windows:** Docker Desktop ou Podman Desktop com WSL2 e Python 3.9 ou mais recente."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Hugging Face:** o formato publicador/modelo é baixado de lá.",
          "**Outras fontes:** ModelScope, o registro da RamaLama Labs e registros OCI, escolhidos por um prefixo como `oci://`.",
          "**Modelos MLX (Mac):** `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`, com o `mlx-lm` instalado no próprio Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Conversar no terminal:** `ramalama run instructlab/merlinite-7b-lab`.",
          "**Servidor local com página web:** `ramalama serve -d -p 8080 --name mymodel` seguido do nome do modelo; abra 127.0.0.1:8080. Use `--webui off` para ficar só com a API.",
          "**Medir a velocidade na sua máquina:** `ramalama bench` com o nome de um modelo.",
          "**Parar um servidor:** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Nome de modelo sem publicador.** Ele vai para a fonte Ollama, a menos que um apelido incluído corresponda.",
          "**Erros de SSL no macOS.** Segundo o README, algumas versões do Python ficam sem certificados; execute `Install Certificates.command` na pasta do Python.",
          "**“command not found” depois de instalar o .pkg.** Coloque `/usr/local/bin` no seu PATH ([guia do macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**O macOS bloqueia o instalador.** O guia diz que o pacote pode gerar um alerta de segurança e que as chaves de assinatura ainda estão sendo providenciadas. Baixe apenas das [releases](https://github.com/containers/ramalama/releases) oficiais e confira o arquivo SHA256.",
          "**GPU some após atualizar o driver.** Gere novamente o arquivo de dispositivo da NVIDIA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Ollama](/pt/power-local-llm/ollama-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Motor e biblioteca próprios; sem contêiner"
          },
          {
            App: "[Docker Model Runner](/pt/power-local-llm/docker-model-runner-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Repositório Apache-2.0",
            "Principal diferença": "Executa modelos com as ferramentas do Docker"
          },
          {
            App: "[llamafile](/pt/power-local-llm/llamafile-explained)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Um só executável com modelo e motor"
          }
        ],
        note: "Confira os termos na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Como escolher Ollama ou Hugging Face?",
            a: "Use um prefixo como huggingface:// ou ollama://, ou defina a variável RAMALAMA_TRANSPORT como huggingface."
          },
          {
            q: "Precisa de GPU?",
            a: "Não. O README diz que usa a CPU quando não detecta GPU."
          },
          {
            q: "Qual motor é usado se houver Podman e Docker?",
            a: "Podman, a menos que RAMALAMA_CONTAINER_ENGINE seja docker."
          },
          {
            q: "Como apagar os modelos baixados?",
            a: "O README indica a pasta de dados, por padrão em .local/share/ramalama; apague-a após desinstalar se não precisar mais."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O RamaLama é uma opção ativa para quem já pensa em contêineres. Defina a fonte do modelo, mantenha um motor de contêiner e adicione uma chave antes de servir na rede. Se quer um aplicativo gráfico, procure outro."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — recursos, instalação, hardware, segurança.",
          "[Manual do serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — endereço, porta e chave.",
          "[Guia do macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — GPU no Mac.",
          "[Versões](https://github.com/containers/ramalama/releases) — versão 0.26.0.",
          "[ramalama.ai](https://ramalama.ai) — site oficial."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — programa com motor próprio.",
          "[Análise do Docker Model Runner](/pt/power-local-llm/docker-model-runner-review) — modelos dentro do Docker.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة RamaLama: نماذج محلية داخل Podman أو Docker",
    seoTitle: "مراجعة RamaLama: نماذج محلية داخل Podman أو Docker",
    intro: "RamaLama أداة سطر أوامر مجانية برخصة MIT تشغّل نماذج الذكاء الاصطناعي المحلية داخل حاويات. تجد أدناه خطوات الإعداد والعتاد والنماذج المدعومة وأمثلة الاستخدام والمشكلات الشائعة، اعتمادا على [مستودع GitHub](https://github.com/containers/ramalama) بالإصدار 0.26.0 و[موقع المشروع](https://ramalama.ai).",
    metaDescription: "تشغّل RamaLama النماذج المحلية داخل حاويات Podman أو Docker بلا شبكة مع الأمر run. خطوات الإعداد ودعم بطاقات الرسوميات والخادم والمشكلات الشائعة.",
    twitterDescription: "تشغّل RamaLama النماذج المحلية داخل حاويات Podman أو Docker بلا شبكة مع الأمر run. خطوات الإعداد ودعم بطاقات الرسوميات والخادم والمشكلات الشائعة.",
    audience: "المطورون ومديرو الأنظمة الذين يريدون التعامل مع النماذج المحلية كصور حاويات ومعرفة القيود أولا.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة RamaLama",
    targetKeywords: [
      "مراجعة ramalama",
      "ramalama مقابل ollama",
      "تثبيت ramalama",
      "ramalama serve",
      "تشغيل نموذج لغوي في podman",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**تستطيع RamaLama تشغيل نموذج دردشة داخل حاوية بلا وصول إلى الشبكة: وفق ملف [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)، عند وجود Podman أو Docker يستخدم الأمر `ramalama run` الخيار `--network=none` ويربط النموذج للقراءة فقط ويحذف الحاوية عند الخروج.** وتختار أيضا صورة تناسب بطاقة الرسوميات لديك. استخدم أسماء Hugging Face الكاملة: يقول المشروع إن مصدر Ollama الافتراضي لم يعد يعمل مع محرك llama.cpp.",
    quickAnswerTop: {
      ar: {
        question: "هل تبقى مدخلاتي على حاسوبي مع RamaLama؟",
        answer: "يعمل النموذج محليا. وبحسب ملف README يبدأ الأمر run حاويته دون وصول إلى الشبكة، أما تنزيل النماذج والصور فيحتاج اتصالا. ويستمع النموذج المقدَّم على 127.0.0.1 ما لم تغيّر العنوان.",
        bullets: [
          "صدر الإصدار 0.26.0 في 4 نوفمبر 2026.",
          "يعتمد على المعالج إن لم توجد بطاقة رسوميات.",
          "سطر أوامر وواجهة REST، دون تطبيق سطح مكتب."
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
        label: "قبل تثبيت RamaLama",
        anchor: "before-you-install"
      },
      {
        label: "ما هو RamaLama؟",
        anchor: "what-is-ramalama"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "طريقة إعداد RamaLama",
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
        label: "قراءات ذات صلة",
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
            text: "تتعامل RamaLama مع نموذج الذكاء الاصطناعي كأنه صورة حاوية: تنزّله وتعرضه وتشغّله بأمر واحد."
          },
          {
            type: "plain-terms",
            text: "لست مضطرا لتثبيت مكتبات بطاقة الرسوميات بنفسك لأنها داخل الحاوية."
          }
        ],
        items: [
          "آخر تغيير رأيناه في الفرع الرئيسي بتاريخ 30 نوفمبر 2026.",
          "الترخيص MIT ولا يُعلن عن سعر أو خطة مدفوعة.",
          "تظهر في قائمة المشرفين انتماءات عدة إلى Red Hat.",
          "المحرك الافتراضي llama.cpp مع خياري vLLM وMLX."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادا إلى المستودع وصفحات الدليل، وقد قُرئت في 25 ديسمبر 2026 و1 يناير 2027. لم يثبّت PromptQuorum الأداة ولم يشغّلها ولم يقس أداءها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت RamaLama",
        content: "**تحقّق من ثلاثة إعدادات افتراضية: مصدر النماذج، ووجود الحاوية، ومن يصل إلى الخادم.**",
        items: [
          "أسماء النماذج: يذكر [ملف README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) أن الاسم دون ناشر يتجه إلى Ollama ما لم يطابق اسما مختصرا مدمجا، وأن نماذجه لم تعد تعمل مع llama.cpp وأن هذا المصدر سيُزال. استخدم صيغة الناشر/النموذج من Hugging Face.",
          "العزل: لا تسري حماية الحاويات إلا مع Podman أو Docker. ومن دونهما يقول [ملف README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) إن الأداة تحاول تشغيل النموذج مباشرة على نظامك.",
          "الوصول إلى الخادم: يذكر [دليل الأمر serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) أن العنوان الافتراضي 127.0.0.1 ولا توجد مصادقة افتراضيا. إن فتحته للشبكة فاضبط مفتاح API، ولا يدعمه إلا محرك llama.cpp.",
          "macOS: يقول [دليل التثبيت](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) إن عمل بطاقة الرسوميات داخل الحاوية يبلغ نحو 75 إلى 80 بالمئة من السرعة الأصلية، أما مسار MLX فيعمل خارج الحاوية.",
          "Windows: يتطلب Python 3.9 أو أحدث مع Docker Desktop أو Podman Desktop ومعه WSL2.",
          "متى يكون البديل أنسب: إن لم ترغب في تثبيت محرك حاويات فبرنامج له محركه الخاص أبسط."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "ما هو RamaLama؟",
        content: [
          "**تكتشف RamaLama بطاقة الرسوميات وتنزّل صورة حاوية مناسبة وتشغّل النموذج فيها.** قد تأتي النماذج من Hugging Face أو ModelScope أو Ollama أو سجل OCI.",
          "يذكر [ملف المشرفين](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md) من يقف خلف المشروع. ويشمل العتاد المذكور NVIDIA وAMD وIntel وApple Silicon وAscend وMoore Threads مع ملاحظات لبعضها."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**تثبّت أداة سطر أوامر، أما محرك الحاويات فيُثبَّت منفصلا.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "كيفية الحصول عليه": "مثبّت .pkg من [الإصدارات](https://github.com/containers/ramalama/releases)"
          },
          {
            "الخيار": "Fedora",
            "كيفية الحصول عليه": "`sudo dnf install ramalama`"
          },
          {
            "الخيار": "Python",
            "كيفية الحصول عليه": "`pip install ramalama`"
          },
          {
            "الخيار": "Linux وmacOS",
            "كيفية الحصول عليه": "سكربت التثبيت من ramalama.ai"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            "الخيار": "الترخيص",
            "كيفية الحصول عليه": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE)، مجاني"
          },
          {
            "الخيار": "الخصوصية",
            "كيفية الحصول عليه": "لم نجد سياسة للأداة"
          }
        ],
        note: "قد تكون النماذج والصور كبيرة، فتحقّق من المساحة الحرة أولا."
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        items: [
          "**اختيار تلقائي للصورة** حسب بطاقة الرسوميات.",
          "**محادثة أو واجهة REST** بأمر واحد.",
          "**حاويات مقيّدة**: النموذج للقراءة فقط وصلاحيات Linux مسحوبة وتُحذف بعد الاستخدام.",
          "**أمر لقياس الأداء** لنموذج تختاره.",
          "**خيار RAG** لإضافة مستنداتك."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد RamaLama",
        numberedItems: [
          "ثبّت أولا Podman أو Docker. إذا لم يوجد أي منهما تحاول RamaLama تشغيل النموذج مباشرة على نظامك.",
          "ثبّت RamaLama: مثبّت ‎.pkg من [الإصدارات](https://github.com/containers/ramalama/releases) على macOS، أو `sudo dnf install ramalama` على Fedora، أو `pip install ramalama`، أو سكربت التثبيت من [ramalama.ai](https://ramalama.ai).",
          "بطاقات NVIDIA على Linux: ثبّت NVIDIA Container Toolkit وأنشئ ملف الجهاز بالأمر `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` ([دليل CUDA](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "حاسوب Mac مع Podman: اضبط المزوّد على `libkrun` وثبّت krunkit للوصول إلى بطاقة الرسوميات ([دليل macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "تحقق من التثبيت بالأمر `ramalama version`.",
          "شغّل نموذجا باسمه الكامل، مثل `ramalama run instructlab/merlinite-7b-lab`. التشغيل الأول ينزّل صورة الحاوية ويستغرق وقتا أطول."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**المعالج:** مدعوم، وتستخدمه RamaLama عندما لا تجد بطاقة رسوميات.",
          "**بطاقات الرسوميات:** NVIDIA وAMD (عبر ROCm أو Vulkan) وIntel (تُكتشف عدة طرز Arc تلقائيا) وAscend وMoore Threads.",
          "**Apple Silicon:** محرك llama.cpp داخل حاوية Podman، أو MLX بلا حاوية.",
          "**Windows:** ‏Docker Desktop أو Podman Desktop بواجهة WSL2، وPython 3.9 أو أحدث."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**Hugging Face:** الصيغة «الناشر/النموذج» تُنزّل من هناك.",
          "**مصادر أخرى:** ModelScope وسجل RamaLama Labs وسجلات OCI، وتُحدد ببادئة مثل `oci://`.",
          "**نماذج MLX (على Mac):** بعد تثبيت `mlx-lm` على الجهاز نفسه: `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**الدردشة في الطرفية:** `ramalama run instructlab/merlinite-7b-lab`.",
          "**خادم محلي بصفحة ويب:** `ramalama serve -d -p 8080 --name mymodel` يليه اسم النموذج، ثم افتح 127.0.0.1:8080. أضف `--webui off` للإبقاء على الواجهة البرمجية فقط.",
          "**قياس السرعة على جهازك:** `ramalama bench` يليه اسم نموذج.",
          "**إيقاف خادم:** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**اسم نموذج بلا ناشر.** يذهب إلى مصدر Ollama ما لم يطابق اسما مختصرا مضمّنا.",
          "**أخطاء SSL على macOS.** يذكر ملف README أن بعض إصدارات Python تفتقر إلى الشهادات؛ شغّل `Install Certificates.command` من مجلد Python.",
          "**رسالة «command not found» بعد تثبيت ‎.pkg.** أضف `/usr/local/bin` إلى PATH ([دليل macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**macOS يمنع المثبّت.** يقول الدليل إن الحزمة قد تُظهر تحذيرا أمنيا وإن مفاتيح التوقيع قيد التجهيز. نزّل من [الإصدارات](https://github.com/containers/ramalama/releases) الرسمية فقط وتحقق من ملف SHA256.",
          "**اختفاء بطاقة الرسوميات بعد تحديث التعريف.** أعد إنشاء ملف جهاز NVIDIA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز"
        ],
        rows: [
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "له محركه ومكتبة نماذجه، دون حاوية"
          },
          {
            "الأداة": "[Docker Model Runner](/ar/power-local-llm/docker-model-runner-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مستودع Apache-2.0",
            "الفرق الأبرز": "يشغّل النماذج بأدوات Docker"
          },
          {
            "الأداة": "[llamafile](/ar/power-local-llm/llamafile-explained)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأبرز": "ملف تنفيذي واحد فيه النموذج والمحرك"
          }
        ],
        note: "راجع الشروط في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "كيف أختار Ollama أو Hugging Face؟",
            a: "أضف بادئة مثل huggingface:// أو ollama://، أو اضبط المتغير RAMALAMA_TRANSPORT على huggingface."
          },
          {
            q: "هل تحتاج إلى بطاقة رسوميات؟",
            a: "لا. يقول ملف README إنها تستخدم المعالج عند عدم اكتشاف بطاقة."
          },
          {
            q: "أي محرك يُستخدم إن وُجد Podman وDocker؟",
            a: "Podman، ما لم يُضبط RAMALAMA_CONTAINER_ENGINE على docker."
          },
          {
            q: "كيف أحذف النماذج المنزّلة؟",
            a: "يذكر ملف README مجلد البيانات، وهو افتراضيا تحت .local/share/ramalama؛ احذفه بعد إزالة الأداة إن لم تعد تحتاج النماذج."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "RamaLama خيار نشط لمن يعمل أصلا بالحاويات ويريد إدارة النماذج المحلية بالطريقة نفسها. حدّد مصدر النموذج صراحة، وأبقِ محرك حاويات مثبتا، وأضف مفتاحا قبل فتح الخادم للشبكة. وإن أردت تطبيقا رسوميا فابحث عن غيرها."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — الميزات والتثبيت والعتاد والأمان.",
          "[دليل serve](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — العنوان والمنفذ والمفتاح.",
          "[دليل macOS](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — بطاقة الرسوميات على Mac.",
          "[الإصدارات](https://github.com/containers/ramalama/releases) — الإصدار 0.26.0.",
          "[ramalama.ai](https://ramalama.ai) — الموقع الرسمي."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — برنامج له محركه الخاص.",
          "[مراجعة Docker Model Runner](/ar/power-local-llm/docker-model-runner-review) — النماذج ضمن أدوات Docker.",
          "[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "RamaLama 评测：用容器运行本地模型",
    seoTitle: "RamaLama 评测：用容器运行本地模型",
    intro: "RamaLama 是一款免费的 MIT 许可命令行工具，可在容器中运行本地 AI 模型。下文根据 0.26.0 版的 [GitHub 仓库](https://github.com/containers/ramalama)和[项目官网](https://ramalama.ai)，整理安装步骤、硬件与模型支持、使用示例和常见问题。",
    metaDescription: "RamaLama 在 Podman 或 Docker 容器中运行本地模型，run 命令下容器没有网络访问。本页介绍安装步骤、支持的 GPU、服务器用法和常见问题。",
    twitterDescription: "RamaLama 在 Podman 或 Docker 容器中运行本地模型，run 命令下容器没有网络访问。本页介绍安装步骤、支持的 GPU、服务器用法和常见问题。",
    audience: "想像管理容器镜像一样管理本地模型、并希望先了解限制的开发者和管理员。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "RamaLama 评测",
    targetKeywords: [
      "ramalama 评测",
      "ramalama ollama 区别",
      "ramalama 安装",
      "ramalama serve",
      "podman 运行大模型",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLama 可以在没有网络访问的容器中运行聊天模型：根据 [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)，装有 Podman 或 Docker 时，`ramalama run` 使用 `--network=none`，以只读方式挂载模型，并在退出时删除容器。** 它还会按你的显卡选择镜像。请使用完整的 Hugging Face 名称：项目称默认的 Ollama 来源已无法与 llama.cpp 引擎配合。",
    quickAnswerTop: {
      zh: {
        question: "使用 RamaLama 时，我的提示词会留在本机吗？",
        answer: "模型在本地运行。README 称 run 命令启动的容器没有网络访问；下载模型和镜像需要联网。提供服务的模型默认监听 127.0.0.1，除非你修改地址。",
        bullets: [
          "0.26.0 版本发布于 2026年11月4日。",
          "未检测到 GPU 时使用 CPU。",
          "命令行与 REST API，没有桌面应用。"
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
        label: "安装 RamaLama 之前",
        anchor: "before-you-install"
      },
      {
        label: "RamaLama 是什么？",
        anchor: "what-is-ramalama"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "如何设置 RamaLama",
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
        label: "竞品与替代方案",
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
            text: "RamaLama 把 AI 模型当作容器镜像：一条命令即可拉取、列出和运行。"
          },
          {
            type: "plain-terms",
            text: "显卡依赖库都在容器里，无需自己安装。"
          }
        ],
        items: [
          "主分支上看到的最近一次代码改动为 2026年11月30日。",
          "MIT 许可，未列出价格或付费方案。",
          "维护者名单中有多位来自 Red Hat。",
          "默认引擎为 llama.cpp，可选 vLLM 和 MLX。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据仓库和手册页，阅读日期为 2026年12月25日和 2027年1月1日。PromptQuorum 未安装、运行或测评 RamaLama。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 RamaLama 之前",
        content: "**使用前请确认三项默认设置：模型来源、是否使用容器，以及谁能访问服务器。**",
        items: [
          "模型名称：[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)称不带发布者的名称（内置别名除外）会指向 Ollama，而 Ollama 模型已无法与 llama.cpp 配合，该来源将被移除。请使用 Hugging Face 的“发布者/模型”格式。",
          "隔离：容器保护仅在有 Podman 或 Docker 时生效。两者都没有时，[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)称会尝试直接在系统上运行模型。",
          "服务器访问：[serve 手册](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md)称默认地址为 127.0.0.1，默认不做身份验证。如果开放到网络，请设置 API 密钥，且仅 llama.cpp 运行时支持。",
          "macOS：[安装指南](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)称容器内 GPU 性能约为原生的 75%～80%；MLX 方式在容器外运行。",
          "Windows：需要 Python 3.9 或更高版本，以及带 WSL2 的 Docker Desktop 或 Podman Desktop。",
          "何时选别的方案：如果不想安装容器引擎，自带引擎的工具更简单。"
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "RamaLama 是什么？",
        content: [
          "**RamaLama 检测你的 GPU，拉取匹配的容器镜像，并在其中运行模型。** 模型可来自 Hugging Face、ModelScope、Ollama 或 OCI 仓库。",
          "项目成员见[维护者文件](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md)。列出的硬件包括 NVIDIA、AMD、Intel、Apple Silicon、昇腾和摩尔线程，部分带说明。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装的是命令行工具，容器引擎需另行安装。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "在[发布页](https://github.com/containers/ramalama/releases)下载 .pkg 安装包"
          },
          {
            "项目": "Fedora",
            "获取方式": "`sudo dnf install ramalama`"
          },
          {
            "项目": "Python",
            "获取方式": "`pip install ramalama`"
          },
          {
            "项目": "Linux、macOS",
            "获取方式": "ramalama.ai 提供的安装脚本"
          },
          {
            "项目": "官网",
            "获取方式": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            "项目": "许可证",
            "获取方式": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE)，免费"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到该工具的隐私政策"
          }
        ],
        note: "模型和镜像可能很大，请先检查磁盘空间。"
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**按检测到的 GPU 自动选择镜像。**",
          "**一条命令启动聊天或 REST API。**",
          "**受限容器**：模型只读挂载、移除 Linux 权限、用完即删。",
          "**基准测试命令。**",
          "**RAG 选项**，可加入自己的文档。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 RamaLama",
        numberedItems: [
          "先安装 Podman 或 Docker。两者都没有时，RamaLama 会尝试直接在系统上运行模型。",
          "安装 RamaLama：macOS 用 [releases](https://github.com/containers/ramalama/releases) 中的 .pkg 安装包，Fedora 用 `sudo dnf install ramalama`，也可用 `pip install ramalama` 或 [ramalama.ai](https://ramalama.ai) 的安装脚本。",
          "Linux 上的 NVIDIA：安装 NVIDIA Container Toolkit，并用 `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml` 生成设备文件（[CUDA 指南](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)）。",
          "使用 Podman 的 Mac：将 provider 设为 `libkrun`，并安装 krunkit 以使用 GPU（[macOS 指南](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)）。",
          "用 `ramalama version` 检查安装。",
          "用完整名称启动模型，例如 `ramalama run instructlab/merlinite-7b-lab`。首次运行需下载容器镜像，耗时较长。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**CPU：** 支持；找不到 GPU 时使用 CPU。",
          "**GPU：** NVIDIA、AMD（ROCm 或 Vulkan）、Intel（部分 Arc 型号自动识别）、Ascend 和摩尔线程。",
          "**Apple Silicon：** 在 Podman 容器中用 llama.cpp，或不用容器而使用 MLX。",
          "**Windows：** 使用 WSL2 后端的 Docker Desktop 或 Podman Desktop，以及 Python 3.9 或更高版本。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**Hugging Face：** “发布者/模型”格式从这里拉取。",
          "**其他来源：** ModelScope、RamaLama Labs 注册表和 OCI 注册表，用 `oci://` 之类的前缀指定。",
          "**MLX 模型（Mac）：** 在 Mac 本机安装 `mlx-lm` 后运行 `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**在终端聊天：** `ramalama run instructlab/merlinite-7b-lab`。",
          "**带网页的本地服务器：** `ramalama serve -d -p 8080 --name mymodel` 后接模型名，打开 127.0.0.1:8080。只要 API 时加 `--webui off`。",
          "**测试本机速度：** `ramalama bench` 后接模型名。",
          "**停止服务器：** `ramalama stop mymodel`。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**模型名缺少发布者。** 除非匹配内置别名，否则会走 Ollama 来源。",
          "**macOS 上的 SSL 错误。** README 称某些 Python 版本缺少证书；运行 Python 文件夹中的 `Install Certificates.command`。",
          "**安装 .pkg 后提示“command not found”。** 将 `/usr/local/bin` 加入 PATH（[macOS 指南](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)）。",
          "**macOS 阻止安装包。** 指南称该安装包可能触发安全警告，签名密钥仍在办理中。请只从官方 [releases](https://github.com/containers/ramalama/releases) 下载并核对 SHA256 文件。",
          "**更新驱动后找不到 GPU。** 重新生成 NVIDIA 设备文件。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "工具",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "自带引擎和模型库，无需容器"
          },
          {
            "工具": "[Docker Model Runner](/zh/power-local-llm/docker-model-runner-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "仓库为 Apache-2.0",
            "主要区别": "通过 Docker 工具运行模型"
          },
          {
            "工具": "[llamafile](/zh/power-local-llm/llamafile-explained)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / Apache-2.0",
            "主要区别": "单个可执行文件包含模型和引擎"
          }
        ],
        note: "最新条款请查阅各项目页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "如何指定 Ollama 或 Hugging Face？",
            a: "添加 huggingface:// 或 ollama:// 前缀，或将 RAMALAMA_TRANSPORT 变量设为 huggingface。"
          },
          {
            q: "可以从 ModelScope 拉取模型吗？",
            a: "可以。README 把 modelscope.cn 列为支持的来源，使用 modelscope:// 前缀。"
          },
          {
            q: "必须有 GPU 吗？",
            a: "不必。README 称未检测到 GPU 时使用 CPU。"
          },
          {
            q: "如何删除已下载的模型？",
            a: "README 说明数据默认位于 .local/share/ramalama；卸载后若不再需要可删除。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "RamaLama 适合已经习惯容器、想用同样方式管理本地模型的用户，项目仍在活跃开发。请明确指定模型来源、安装容器引擎，并在对外提供服务前设置密钥。如需图形界面，请另作选择。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — 功能、安装、硬件、安全。",
          "[serve 手册](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — 地址、端口、密钥。",
          "[macOS 指南](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — Mac 上的 GPU 方式。",
          "[发布页](https://github.com/containers/ramalama/releases) — 0.26.0 版本。",
          "[ramalama.ai](https://ramalama.ai) — 官方网站。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 自带引擎的运行工具。",
          "[Docker Model Runner 评测](/zh/power-local-llm/docker-model-runner-review) — 在 Docker 工具中运行模型。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "RamaLama 리뷰: Podman·Docker에서 로컬 모델",
    seoTitle: "RamaLama 리뷰: Podman·Docker에서 로컬 모델",
    intro: "RamaLama는 로컬 AI 모델을 컨테이너 안에서 실행하는 MIT 라이선스의 무료 명령줄 도구입니다. 아래에 0.26.0 버전의 [GitHub 저장소](https://github.com/containers/ramalama)와 [프로젝트 웹사이트](https://ramalama.ai)를 바탕으로 설치 순서, 하드웨어와 모델 지원, 사용 예시, 흔한 문제를 정리했습니다.",
    metaDescription: "RamaLama는 Podman·Docker 컨테이너에서 로컬 모델을 실행하며 run 명령에서는 네트워크를 차단합니다. 설치 순서, 지원 GPU, 서버, 흔한 문제를 정리했습니다.",
    twitterDescription: "RamaLama는 Podman·Docker 컨테이너에서 로컬 모델을 실행하며 run 명령에서는 네트워크를 차단합니다. 설치 순서, 지원 GPU, 서버, 흔한 문제를 정리했습니다.",
    audience: "로컬 모델을 컨테이너 이미지처럼 다루고 싶고 제한 사항을 먼저 알고 싶은 개발자와 관리자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "RamaLama 리뷰",
    targetKeywords: [
      "ramalama 리뷰",
      "ramalama ollama 비교",
      "ramalama 설치",
      "ramalama serve",
      "podman llm 실행",
      "ramalama macos",
      "ramalama api key"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "NVIDIA GPU",
      "AMD GPU",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**RamaLama는 네트워크에 연결되지 않은 컨테이너에서 채팅 모델을 실행할 수 있습니다. [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)에 따르면 Podman이나 Docker가 있을 때 `ramalama run`은 `--network=none`을 사용하고, 모델을 읽기 전용으로 마운트하며, 종료하면 컨테이너를 삭제합니다.** GPU에 맞는 이미지도 알아서 고릅니다. Hugging Face의 전체 이름을 쓰세요. 프로젝트에 따르면 기본 Ollama 출처는 llama.cpp 엔진과 더 이상 맞지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: "RamaLama를 쓰면 입력 내용이 내 컴퓨터에 남나요?",
        answer: "모델은 로컬에서 실행됩니다. README에 따르면 run 명령은 네트워크 없이 컨테이너를 시작합니다. 모델과 이미지 다운로드에는 연결이 필요합니다. 서빙하는 모델은 주소를 바꾸지 않는 한 127.0.0.1에서 대기합니다.",
        bullets: [
          "0.26.0 버전은 2026년 11월 4일에 나왔습니다.",
          "GPU가 없으면 CPU를 사용.",
          "명령줄과 REST API, 데스크톱 앱은 없음."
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
        label: "RamaLama 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "RamaLama란?",
        anchor: "what-is-ramalama"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "RamaLama 설정 방법",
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
        label: "관련 글",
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
            text: "RamaLama는 AI 모델을 컨테이너 이미지처럼 받고, 목록을 보고, 명령 하나로 실행합니다."
          },
          {
            type: "plain-terms",
            text: "GPU 라이브러리가 컨테이너에 들어 있어 직접 설치할 필요가 없습니다."
          }
        ],
        items: [
          "main 브랜치에서 확인한 최근 코드 변경은 2026년 11월 30일입니다.",
          "라이선스는 MIT이며 가격이나 유료 플랜은 안내되지 않습니다.",
          "메인테이너 목록에 Red Hat 소속이 여럿 있습니다.",
          "기본 엔진은 llama.cpp이며 vLLM과 MLX도 선택할 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소와 매뉴얼 페이지를 2026년 12월 25일과 2027년 1월 1일에 읽은 내용입니다. PromptQuorum은 RamaLama를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "RamaLama 설치 전 확인 사항",
        content: "**사용 전에 기본값 세 가지를 확인하세요. 모델 출처, 컨테이너 사용 여부, 서버에 접근할 수 있는 대상입니다.**",
        items: [
          "모델 이름: [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)에 따르면 게시자가 없는 이름은 내장 별칭과 일치하지 않으면 Ollama로 가는데, Ollama 모델은 llama.cpp와 더 이상 동작하지 않으며 이 출처는 제거될 예정입니다. Hugging Face의 게시자/모델 형식을 쓰세요.",
          "격리: 컨테이너 보호는 Podman이나 Docker가 있을 때만 적용됩니다. 둘 다 없으면 [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md)는 시스템에서 직접 모델 실행을 시도한다고 설명합니다.",
          "서버 접근: [serve 매뉴얼](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md)에 따르면 기본 주소는 127.0.0.1이고 기본 인증은 없습니다. 네트워크에 열 경우 API 키를 설정하세요. llama.cpp 런타임만 지원합니다.",
          "macOS: [설치 안내](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)에 따르면 컨테이너 안의 GPU 성능은 네이티브의 약 75~80%입니다. MLX 방식은 컨테이너 밖에서 실행됩니다.",
          "Windows: Python 3.9 이상과 WSL2 기반 Docker Desktop 또는 Podman Desktop이 필요합니다.",
          "다른 도구가 나은 경우: 컨테이너 엔진을 설치하고 싶지 않다면 자체 엔진이 있는 도구가 간단합니다."
        ]
      },
      overview: {
        id: "what-is-ramalama",
        title: "RamaLama란?",
        content: [
          "**RamaLama는 GPU를 감지해 맞는 컨테이너 이미지를 받고 그 안에서 모델을 실행합니다.** 모델은 Hugging Face, ModelScope, Ollama 또는 OCI 레지스트리에서 가져옵니다.",
          "참여자는 [메인테이너 파일](https://github.com/containers/ramalama/blob/v0.26.0/MAINTAINERS.md)에 있습니다. NVIDIA, AMD, Intel, Apple Silicon, Ascend, Moore Threads 하드웨어가 안내되며 일부에는 주의 사항이 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**설치하는 것은 명령줄 도구이며 컨테이너 엔진은 따로 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[릴리스](https://github.com/containers/ramalama/releases)의 .pkg 설치 파일"
          },
          {
            "항목": "Fedora",
            "받는 방법": "`sudo dnf install ramalama`"
          },
          {
            "항목": "Python",
            "받는 방법": "`pip install ramalama`"
          },
          {
            "항목": "Linux, macOS",
            "받는 방법": "ramalama.ai의 설치 스크립트"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[ramalama.ai](https://ramalama.ai)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "[MIT](https://github.com/containers/ramalama/blob/main/LICENSE), 무료"
          },
          {
            "항목": "개인정보",
            "받는 방법": "도구의 처리방침은 찾지 못했습니다"
          }
        ],
        note: "모델과 이미지는 클 수 있으니 먼저 여유 공간을 확인하세요."
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**감지한 GPU에 맞는 이미지 자동 선택.**",
          "**명령 하나로 채팅 또는 REST API.**",
          "**제한된 컨테이너**: 모델은 읽기 전용, Linux 권한 제거, 사용 후 삭제.",
          "**벤치마크 명령.**",
          "**RAG 옵션**으로 내 문서 활용."
        ]
      },
      setup: {
        id: "setup",
        title: "RamaLama 설정 방법",
        numberedItems: [
          "먼저 Podman이나 Docker를 설치합니다. 둘 다 없으면 RamaLama는 모델을 시스템에서 직접 실행하려고 합니다.",
          "RamaLama 설치: macOS는 [releases](https://github.com/containers/ramalama/releases)의 .pkg, Fedora는 `sudo dnf install ramalama`, 또는 `pip install ramalama`나 [ramalama.ai](https://ramalama.ai)의 설치 스크립트를 씁니다.",
          "Linux의 NVIDIA: NVIDIA Container Toolkit을 설치하고 `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml`로 장치 파일을 만듭니다([CUDA 안내](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-cuda.7.md)).",
          "Podman을 쓰는 Mac: GPU를 쓰려면 provider를 `libkrun`으로 설정하고 krunkit을 설치합니다([macOS 안내](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "`ramalama version`으로 설치를 확인합니다.",
          "`ramalama run instructlab/merlinite-7b-lab`처럼 전체 이름으로 모델을 실행합니다. 처음에는 컨테이너 이미지를 내려받아 시간이 더 걸립니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**CPU:** 지원합니다. GPU를 찾지 못하면 CPU를 사용합니다.",
          "**GPU:** NVIDIA, AMD(ROCm 또는 Vulkan), Intel(일부 Arc 모델 자동 감지), Ascend, Moore Threads.",
          "**Apple Silicon:** Podman 컨테이너의 llama.cpp, 또는 컨테이너 없이 MLX.",
          "**Windows:** WSL2 백엔드의 Docker Desktop이나 Podman Desktop, Python 3.9 이상."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**Hugging Face:** ‘게시자/모델’ 형식은 여기서 내려받습니다.",
          "**기타 출처:** ModelScope, RamaLama Labs 레지스트리, OCI 레지스트리. `oci://` 같은 접두어로 지정합니다.",
          "**MLX 모델(Mac):** Mac에 `mlx-lm`을 설치한 뒤 `ramalama --runtime=mlx serve hf://mlx-community/Unsloth-Phi-4-4bit`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**터미널에서 대화:** `ramalama run instructlab/merlinite-7b-lab`.",
          "**웹 페이지가 있는 로컬 서버:** `ramalama serve -d -p 8080 --name mymodel` 뒤에 모델 이름을 붙이고 127.0.0.1:8080을 엽니다. API만 쓰려면 `--webui off`를 추가합니다.",
          "**내 컴퓨터의 속도 측정:** `ramalama bench` 뒤에 모델 이름을 붙입니다.",
          "**서버 중지:** `ramalama stop mymodel`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**게시자가 없는 모델 이름.** 내장 별칭과 일치하지 않으면 Ollama 출처로 갑니다.",
          "**macOS의 SSL 오류.** README에 따르면 일부 Python 버전은 인증서가 빠져 있습니다. Python 폴더의 `Install Certificates.command`를 실행하세요.",
          "**.pkg 설치 후 ‘command not found’.** `/usr/local/bin`을 PATH에 추가합니다([macOS 안내](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md)).",
          "**macOS가 설치 파일을 차단함.** 안내에 따르면 보안 경고가 뜰 수 있으며 서명 키는 준비 중입니다. 공식 [releases](https://github.com/containers/ramalama/releases)에서만 받고 SHA256 파일로 확인하세요.",
          "**드라이버 업데이트 후 GPU가 안 잡힘.** NVIDIA 장치 파일을 다시 만듭니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "자체 엔진과 모델 목록, 컨테이너 불필요"
          },
          {
            "도구": "[Docker Model Runner](/ko/power-local-llm/docker-model-runner-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "저장소는 Apache-2.0",
            "주요 차이": "Docker 도구로 모델 실행"
          },
          {
            "도구": "[llamafile](/ko/power-local-llm/llamafile-explained)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "모델과 엔진이 담긴 실행 파일 하나"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ollama나 Hugging Face는 어떻게 지정하나요?",
            a: "huggingface:// 또는 ollama:// 접두사를 붙이거나 RAMALAMA_TRANSPORT 변수를 huggingface로 설정합니다."
          },
          {
            q: "한국어 모델을 쓰려면?",
            a: "Hugging Face의 게시자/모델 이름으로 지정합니다. 한국어 품질은 저희가 확인하지 않았습니다."
          },
          {
            q: "GPU가 꼭 필요한가요?",
            a: "아니요. README에 따르면 GPU가 감지되지 않으면 CPU를 사용합니다."
          },
          {
            q: "받은 모델은 어떻게 지우나요?",
            a: "README에 따르면 데이터는 기본적으로 .local/share/ramalama에 있습니다. 필요 없으면 제거 후 삭제하세요."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "RamaLama는 컨테이너에 익숙한 사람이 로컬 모델도 같은 방식으로 다루기에 맞는, 활발히 개발되는 도구입니다. 모델 출처를 명시하고, 컨테이너 엔진을 설치하고, 네트워크에 열기 전에 키를 설정하세요. 그래픽 앱을 원한다면 다른 도구를 보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) — 기능, 설치, 하드웨어, 보안.",
          "[serve 매뉴얼](https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md) — 주소, 포트, 키.",
          "[macOS 안내](https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md) — Mac의 GPU 방식.",
          "[릴리스](https://github.com/containers/ramalama/releases) — 0.26.0 버전.",
          "[ramalama.ai](https://ramalama.ai) — 공식 웹사이트."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 자체 엔진이 있는 실행 도구.",
          "[Docker Model Runner 리뷰](/ko/power-local-llm/docker-model-runner-review) — Docker 도구 안의 모델 실행.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
