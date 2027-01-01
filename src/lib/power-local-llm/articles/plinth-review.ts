// Plinth Review: Unsigned Installer, Engines Tested on One GPU (SC117)
// Slug: plinth-review
// Companion to: lm-studio-review, ollama-review, jan-review, strata-review
// Sources (all read 2026-12-25, no hands-on testing): plinth.sc117.org (site, robots.txt allows all), github.com/Scorp1o117/plinth (README, LICENSE, SECURITY.md,
// docs/install.md, docs/engines.md, docs/network-and-privacy.md), the v0.2.3 release (published 2026-12-25).
// Prices: none stated (free, Apache-2.0; voluntary Ko-fi/Afdian support), so no currency note. No star counts typed. No founder badge. No hqCountry (no policy/impressum naming a country).
// Outbound: the site is Chinese by default with an English version at ?lang=en, so zh links the root and the other locales link ?lang=en; README and docs link the localized files where they exist (ja, ko, zh).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://plinth.sc117.org/?lang=en",
    nugget: {
      angle: "checks whether a model fits your PC before you download it",
      fact: "Per the README, Plinth reads only the front of a model file, compares it with video memory, RAM and disk, and then downloads, starts and serves the model.",
      sourceUrl: "https://github.com/Scorp1o117/plinth/blob/main/README.md",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "Plinth Review: Check, Download and Serve Local Models",
    seoTitle: "Plinth Review: Check, Download and Serve Local Models",
    intro: "Plinth 0.2.9 is a free Windows and Linux desktop app by SC117 that reads a model file's header, tells you whether it will fit your PC, downloads it, starts it with one of four engines and serves OpenAI- and Anthropic-compatible local APIs. This review reflects the [official site](https://plinth.sc117.org/?lang=en), the [GitHub repository](https://github.com/Scorp1o117/plinth) and the v0.2.9 release, read on 1 January 2027.",
    metaDescription: "Plinth is a free open-source Windows and Linux app that checks whether a model fits your PC, downloads it and serves it to your apps through local APIs.",
    twitterDescription: "Plinth is a free open-source Windows and Linux app that checks whether a model fits your PC, downloads it and serves it to your apps through local APIs.",
    audience: "People with a Windows or Linux PC who want a one-click way to run local models and connect apps, and who want to know what the installer, engines and sharing options mean in practice.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Plinth review",
    targetKeywords: [
      "plinth review",
      "plinth local llm",
      "plinth sc117",
      "plinth vs lm studio",
      "plinth vs ollama",
      "one-click local llm windows",
      "plinth unsigned installer"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth (version 0.2.9, released 1 January 2027) is a free, open-source Windows and Linux app that checks whether a model fits your PC, downloads it and serves it to your other apps through local OpenAI- and Anthropic-compatible APIs.** **Its Windows installer is not code-signed, there is no macOS version, and its maker says the three specialist engines were only run on one graphics card.**",
    quickAnswerTop: {
      en: {
        question: "What should I know before installing Plinth?",
        answer: "Plinth’s strength is that it reads a model file’s header and tells you whether it fits your PC before you download it. The maker says the Windows installer has no code signature, so SmartScreen may warn you and you should compare the SHA-256 on the release page. There is no macOS build, Linux was tested on Ubuntu 24.04 in WSL2 only, and the three specialist engines have only been run on one RTX 5070 Ti with one model, per the README.",
        bullets: [
          "Runs on Windows 10 or 11 (x64) and Linux x86_64 with glibc 2.39 or newer; an NVIDIA card is recommended.",
          "Free and open source under Apache-2.0; the maker asks only for voluntary support.",
          "Offers llama.cpp, Strata, PolyStrata and Basalt as engines, downloaded on demand.",
          "The maker describes it as a one-person project with zero telemetry."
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
        label: "Before You Install Plinth",
        anchor: "before-you-install"
      },
      {
        label: "What Is Plinth?",
        anchor: "what-is-plinth"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Plinth",
        anchor: "setup"
      },
      {
        label: "Local Models in Plinth",
        anchor: "local-models"
      },
      {
        label: "Plinth Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes With Plinth",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use"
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
            text: "Plinth is a free Windows and Linux desktop app that checks whether a model fits your PC, downloads and starts it with a chosen engine and serves it to your other apps over a local API."
          },
          {
            type: "plain-terms",
            text: "You pick a model, Plinth compares the file header with your video memory, memory and disk, then downloads and starts it, and your chat apps connect to one fixed local address even when you swap models."
          }
        ],
        items: [
          "Maintenance: v0.2.9 was released on 1 January 2027.",
          "License: Apache-2.0; the maker is SC117 and describes a one-person project.",
          "Platforms: Windows 10 or 11 and Linux x86_64.",
          "Install: a Windows setup program or a Linux .deb or AppImage.",
          "Engines: llama.cpp, Strata, PolyStrata and Basalt, downloaded when needed and checked against SHA-256 values."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the official site, the README, the documentation, the license and the v0.2.9 release, read on 1 January 2027. PromptQuorum has not installed or tested Plinth."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Plinth",
        content: "**Plinth is young software with an unsigned Windows installer and engines the maker only ran on one graphics card; check the SHA-256 and read the sharing settings before you rely on it.**",
        items: [
          "What the quick install does not show: per the [README](https://github.com/Scorp1o117/plinth/blob/main/README.md), the Windows installer has no code signature, there is no macOS version, and Linux was tested on Ubuntu 24.04 in WSL2 only.",
          "Known limit: per the [engine notes](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), Strata, PolyStrata and Basalt were only run on one RTX 5070 Ti 16 GB with one model; AMD, Intel and CUDA 12 packages were downloaded and checked but never run on those cards.",
          "Sharing: LAN access is off by default; per the [privacy notes](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md), when you turn it on it needs no key by default and travels over plain HTTP, so use it only on a network you trust.",
          "Alternatives: [LM Studio](/power-local-llm/lm-studio-review), [Ollama](/power-local-llm/ollama-review), [Jan](/power-local-llm/jan-review) or [Strata](/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "What Is Plinth?",
        content: [
          "**Plinth is a desktop app that finds a model, tells you whether it will run on this PC, downloads it, starts it and connects your apps to it.** Per the [official site](https://plinth.sc117.org/?lang=en), it reads only the front of a model file and compares it with your video memory, RAM and disk before you download tens of gigabytes; memory and speed figures are estimates, and the app says so.",
          "Your apps connect to one local address, so swapping the model does not change their settings. The [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) names Cherry Studio, LobeHub, Open WebUI, Chatbox and Cline for the OpenAI format and Claude Code for Anthropic's, and a `plinth` command with JSON output covers scripts and coding assistants. The [license file](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) names SC117 as the copyright holder."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Plinth installs with a setup program on Windows and a .deb or AppImage on Linux; the Windows installer is not code-signed.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Windows 10 and 11 (x64)",
            "How to get it": "[Setup program (.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), no administrator rights, not code-signed"
          },
          {
            Option: "Linux, Ubuntu 24.04+ and Debian 13+",
            "How to get it": "[.deb package](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); install with sudo apt install ./<file>"
          },
          {
            Option: "Linux, other distributions",
            "How to get it": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); needs FUSE or the extract-and-run flag"
          },
          {
            Option: "Price",
            "How to get it": "Free; Apache-2.0, with optional voluntary support"
          },
          {
            Option: "Website",
            "How to get it": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth), Apache-2.0"
          }
        ],
        note: "The v0.2.9 release lists a Windows setup of about 32 MB, a .deb of about 35 MB and an AppImage of about 121 MB, with SHA-256 values on the release page. Windows may also block an engine under Smart App Control; the install notes explain the options."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Plinth recommends an NVIDIA graphics card, but the docs say AMD, Intel and CPU-only PCs can be tried; there is no macOS version.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Windows",
            "What the sources say": "Windows 10 or 11, x64; installs for the current user"
          },
          {
            Item: "Linux",
            "What the sources say": "x86_64, glibc 2.39 or newer (Ubuntu 24.04, Debian 13)"
          },
          {
            Item: "GPU",
            "What the sources say": "NVIDIA recommended; AMD, Intel and CPU only can be tried"
          },
          {
            Item: "macOS",
            "What the sources say": "No version for now"
          },
          {
            Item: "Disk",
            "What the sources say": "Conversions are large: about 37 GB on Basalt, about 25 GB on Strata"
          },
          {
            Item: "Internet",
            "What the sources say": "Needed to download models and engines"
          },
          {
            Item: "Live voice (Beta)",
            "What the sources say": "Windows x64, RTX 40/50, 8 GB VRAM (16 GB recommended)"
          }
        ],
        note: "Memory and speed figures in the app are estimates. The docs give no minimum memory figure; what a model needs depends on the file you choose."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Plinth",
        content: "**Install, pick a model, then start chatting or connect an app.**",
        numberedItems: [
          "Download the installer for Windows, or the .deb or AppImage for Linux.",
          "On Windows compare the SHA-256 on the release page, then choose More info and Run anyway if SmartScreen warns.",
          "Search for a model or import a file you already have, and check the fit verdict.",
          "Confirm the download; it resumes after an interruption and files are verified.",
          "Start the model with the suggested settings and send a first message."
        ],
        note: "Source: [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "Local Models in Plinth",
        content: "**Plinth starts local model files with one of four engines, downloaded when needed.**",
        items: [
          "llama.cpp runs GGUF files on any card or the processor alone.",
          "Strata, PolyStrata and Basalt are specialist engines; Basalt is for RTX 50 only.",
          "Models come from Hugging Face, through hf-mirror.com first by default; ModelScope is optional.",
          "Import a folder you already have; on the same drive it is not copied.",
          "Source: [engine notes](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Plinth Usage Examples",
        content: "**One local address serves your apps, whatever model is loaded.**",
        items: [
          "OpenAI-compatible apps: base URL `http://127.0.0.1:17870/v1`, key `plinth`.",
          "Claude Code: set `ANTHROPIC_BASE_URL` to the same address without `/v1` (experimental).",
          "`plinth hw --json` shows your hardware.",
          "`plinth run <model.gguf> --json` starts a model from a script.",
          "Source: [connect your apps](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes With Plinth",
        content: "**These come from the install and network documentation.**",
        items: [
          "A Windows policy such as Smart App Control can block an engine (error 4551); the [install notes](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md) list the options.",
          "Using a Linux older than glibc 2.39, such as Debian 12: the build will not run.",
          "Running the AppImage without FUSE: add `--appimage-extract-and-run`.",
          "Pointing a hosted web app at your PC: use its desktop version.",
          "Turning on LAN access on public Wi-Fi: it needs no key by default and is not encrypted."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The maker says Plinth has zero telemetry, no accounts and no crash reporting, and that a local chat is not sent anywhere.** The [privacy notes](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) list what it does connect to: Hugging Face (through the mirror hf-mirror.com first by default, then huggingface.co; the order can be changed), GitHub for engines and updates, and any service you set up with your own API key, after you confirm each message.",
          "Sharing with other devices is off by default; when switched on it accepts private network addresses only, needs no key unless you require one, and the maker says it is not encrypted and must never face the public internet."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements, not audit results, and the absence of telemetry is not independently confirmed."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Windows or Linux users with an NVIDIA card** who want to see whether a model fits before a large download and connect several apps to one local address.",
          "**People who switch models often** and do not want to reconfigure each chat or coding app.",
          "**Script and agent users** who want a command with JSON output and fixed exit codes."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Check Before You Rely on It",
        items: [
          "**Speed and stability.** The docs say speed and memory are estimates; check them with your own model.",
          "**Other GPUs and Linux setups.** Per the docs, Linux was tested only on Ubuntu 24.04 in WSL2, and the AMD, Intel and CUDA 12 engine packages were never run on those cards.",
          "**Zero telemetry.** This is the maker’s statement, not an independent finding.",
          "**Mac use.** There is no macOS version, so Mac owners need another tool.",
          "**Newer features.** Live voice is a Beta and image generation is listed as not ready."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[LM Studio](/power-local-llm/lm-studio-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Proprietary",
            "Key difference": "Desktop chat app with a model catalog"
          },
          {
            App: "[Ollama](/power-local-llm/ollama-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line runtime with a model library"
          },
          {
            App: "[Jan](/power-local-llm/jan-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Open-source desktop chat app"
          },
          {
            App: "[Strata](/power-local-llm/strata-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Inference engine that Plinth lists as one of its four"
          }
        ],
        note: "Compare current licenses and platforms on each project's page before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Plinth run on a Mac?",
            a: "No, there is no macOS version for now, per the site and README."
          },
          {
            q: "Do I need an NVIDIA card?",
            a: "The docs recommend one, but say AMD, Intel and CPU-only PCs can be tried, with speed depending on the hardware."
          },
          {
            q: "Which apps can connect to Plinth?",
            a: "The site gives setup notes for Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline and Claude Code; any app that takes an OpenAI-compatible service can use the local address."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Plinth is an actively released, free project that wraps model checking, downloading, four engines and a fixed local API for your apps in one Windows and Linux desktop app, with documented privacy and sharing settings. Against that, the Windows installer is not code-signed, there is no Mac version, Linux was tested only in WSL2, the specialist engines were run on one graphics card. It suits NVIDIA owners on Windows or Linux who want to try a one-click workflow and can check the SHA-256; anyone who needs a signed installer, a Mac build or proven multi-GPU support should look at the alternatives first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Plinth website](https://plinth.sc117.org/?lang=en) — features, downloads, requirements and limits, read on 1 January 2027.",
          "[Plinth on GitHub](https://github.com/Scorp1o117/plinth) and its [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) — install steps, engines and limits.",
          "[License file](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) — Apache-2.0 and the copyright holder.",
          "[Release v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) — release date and files.",
          "Documentation: [install and known limits](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md), [engines](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), [privacy and LAN access](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) and the [security policy](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LM Studio review](/power-local-llm/lm-studio-review) — a desktop app with a model catalog and chat.",
          "[Ollama review](/power-local-llm/ollama-review) — a command-line runtime with a model library.",
          "[Jan review](/power-local-llm/jan-review) — an open-source desktop chat app.",
          "[Strata review](/power-local-llm/strata-review) — one of the engines Plinth can start.",
          "[Local LLM Run and Serve Compared](/power-local-llm/local-llm-run-serve-compared) — the category comparison for runtimes and servers.",
          "[Local AI Software Directory](/directory) — the full catalog of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Plinth Review: Check, Download and Serve Local Models",
      description: "Plinth review: a free Windows and Linux app that checks whether a model fits your PC, downloads it and serves a local API. Unsigned installer, no Mac version, engines run on one GPU and what the sources leave unconfirmed.",
      url: "https://www.promptquorum.com/power-local-llm/plinth-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Windows and Linux users evaluating a one-click local model app"
      },
      about: [
        {
          "@type": "Thing",
          name: "Plinth"
        },
        {
          "@type": "Thing",
          name: "Local LLM inference"
        },
        {
          "@type": "Thing",
          name: "OpenAI-compatible API"
        },
        {
          "@type": "Thing",
          name: "llama.cpp"
        },
        {
          "@type": "Thing",
          name: "Apache-2.0"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/plinth-review"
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
          name: "Plinth Review",
          item: "https://www.promptquorum.com/power-local-llm/plinth-review"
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
    theme: "Easiest Desktop Apps",
    title: "Plinth Review: Lokale Modelle prüfen und bereitstellen",
    seoTitle: "Plinth Review: Lokale Modelle prüfen und bereitstellen",
    intro: "Plinth 0.2.9 ist eine kostenlose Desktop-App von SC117 für Windows und Linux, die den Kopf einer Modelldatei liest, Ihnen sagt, ob das Modell auf Ihren PC passt, es herunterlädt, mit einer von vier Engines startet und lokale APIs im OpenAI- und Anthropic-Format bereitstellt. Diese Rezension stützt sich auf die [offizielle Website](https://plinth.sc117.org/?lang=en), das [GitHub-Repository](https://github.com/Scorp1o117/plinth) und das Release v0.2.9, gelesen am 1. Januar 2027.",
    metaDescription: "Plinth ist eine kostenlose Open-Source-App für Windows und Linux: prüft, ob ein Modell zu Ihrem PC passt, lädt es und stellt es über lokale APIs bereit.",
    twitterDescription: "Plinth ist eine kostenlose Open-Source-App für Windows und Linux: prüft, ob ein Modell zu Ihrem PC passt, lädt es und stellt es über lokale APIs bereit.",
    audience: "Menschen mit Windows- oder Linux-PC, die lokale Modelle per Klick betreiben und Apps anbinden möchten und wissen wollen, was Installer, Engines und Freigabeoptionen in der Praxis bedeuten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Plinth Rezension",
    targetKeywords: [
      "plinth rezension",
      "plinth lokales llm",
      "plinth sc117",
      "plinth vs lm studio",
      "plinth vs ollama",
      "lokales llm windows one-click",
      "plinth unsignierter installer"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth (Version 0.2.9, veröffentlicht am 1. Januar 2027) ist eine kostenlose Open-Source-App für Windows und Linux, die prüft, ob ein Modell auf Ihren PC passt, es herunterlädt und Ihren anderen Apps über lokale APIs im OpenAI- und Anthropic-Format bereitstellt.** **Der Windows-Installer ist nicht code-signiert, es gibt keine macOS-Version, und laut Hersteller liefen die drei Spezial-Engines nur auf einer Grafikkarte.**",
    quickAnswerTop: {
      de: {
        question: "Was sollte ich vor der Installation von Plinth wissen?",
        answer: "Die Stärke von Plinth: Es liest den Kopf einer Modelldatei und sagt vor dem Download, ob das Modell auf Ihren PC passt. Laut Hersteller hat der Windows-Installer keine Code-Signatur, SmartScreen kann also warnen, und Sie sollten den SHA-256-Wert auf der Release-Seite vergleichen. Es gibt keine macOS-Version, Linux wurde nur unter Ubuntu 24.04 in WSL2 getestet, und die drei Spezial-Engines liefen laut README nur auf einer RTX 5070 Ti mit einem Modell.",
        bullets: [
          "Läuft unter Windows 10 oder 11 (x64) und Linux x86_64 mit glibc 2.39 oder neuer; eine NVIDIA-Karte wird empfohlen.",
          "Kostenlos und Open Source unter Apache-2.0; der Hersteller bittet nur um freiwillige Unterstützung.",
          "Bietet llama.cpp, Strata, PolyStrata und Basalt als Engines, bei Bedarf heruntergeladen.",
          "Der Hersteller nennt es ein Ein-Personen-Projekt ohne Telemetrie."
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
        label: "Bevor Sie Plinth installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Plinth?",
        anchor: "what-is-plinth"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "So richten Sie Plinth ein",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle in Plinth",
        anchor: "local-models"
      },
      {
        label: "Plinth in der Praxis",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler mit Plinth",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen sich Plinth eignet",
        anchor: "who-should-use"
      },
      {
        label: "Was wir nicht überprüfen konnten",
        anchor: "who-should-not-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Lektüre",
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
            text: "Plinth ist eine kostenlose Desktop-App für Windows und Linux, die prüft, ob ein Modell auf Ihren PC passt, es herunterlädt, mit einer gewählten Engine startet und Ihren anderen Apps über eine lokale API bereitstellt."
          },
          {
            type: "plain-terms",
            text: "Sie wählen ein Modell, Plinth vergleicht den Dateikopf mit Ihrem Grafikspeicher, Arbeitsspeicher und Datenträger, lädt es herunter und startet es, und Ihre Chat-Apps verbinden sich mit einer festen lokalen Adresse, auch wenn Sie das Modell wechseln."
          }
        ],
        items: [
          "Pflege: v0.2.9 erschien am 1. Januar 2027.",
          "Lizenz: Apache-2.0; Hersteller ist SC117, beschrieben als Ein-Personen-Projekt.",
          "Plattformen: Windows 10 oder 11 und Linux x86_64.",
          "Installation: ein Windows-Setup oder ein Linux-.deb oder AppImage.",
          "Engines: llama.cpp, Strata, PolyStrata und Basalt, bei Bedarf geladen und gegen SHA-256-Werte geprüft."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension stützt sich auf die offizielle Website, die README, die Dokumentation, die Lizenz und das Release v0.2.9, gelesen am 1. Januar 2027. PromptQuorum hat Plinth weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Plinth installieren",
        content: "**Plinth ist junge Software mit unsigniertem Windows-Installer und Engines, die der Hersteller nur auf einer Grafikkarte ausgeführt hat; prüfen Sie den SHA-256-Wert und die Freigabeeinstellungen, bevor Sie sich darauf verlassen.**",
        items: [
          "Was die schnelle Installation nicht zeigt: Laut [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) hat der Windows-Installer keine Code-Signatur, es gibt keine macOS-Version, und Linux wurde nur unter Ubuntu 24.04 in WSL2 getestet.",
          "Bekannte Grenze: Laut den [Engine-Hinweisen](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md) liefen Strata, PolyStrata und Basalt nur auf einer RTX 5070 Ti mit 16 GB und einem Modell; AMD-, Intel- und CUDA-12-Pakete wurden geladen und geprüft, aber nie auf diesen Karten ausgeführt.",
          "Freigabe: Der LAN-Zugriff ist standardmäßig aus; laut den [Datenschutzhinweisen](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) braucht er nach dem Einschalten standardmäßig keinen Schlüssel und läuft über unverschlüsseltes HTTP, nutzen Sie ihn also nur in einem vertrauenswürdigen Netz.",
          "Alternativen: [LM Studio](/de/power-local-llm/lm-studio-review), [Ollama](/de/power-local-llm/ollama-review), [Jan](/de/power-local-llm/jan-review) oder [Strata](/de/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "Was ist Plinth?",
        content: [
          "**Plinth ist eine Desktop-App, die ein Modell findet, Ihnen sagt, ob es auf diesem PC läuft, es herunterlädt, startet und Ihre Apps damit verbindet.** Laut [offizieller Website](https://plinth.sc117.org/?lang=en) liest es nur den Anfang einer Modelldatei und vergleicht ihn mit Grafikspeicher, RAM und Datenträger, bevor Sie Dutzende Gigabyte laden; Speicher- und Tempoangaben sind Schätzungen, und die App sagt das auch.",
          "Ihre Apps verbinden sich mit einer lokalen Adresse, sodass ein Modellwechsel ihre Einstellungen nicht ändert. Die [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) nennt Cherry Studio, LobeHub, Open WebUI, Chatbox und Cline für das OpenAI-Format und Claude Code für das von Anthropic, und ein Befehl `plinth` mit JSON-Ausgabe deckt Skripte und Coding-Assistenten ab. Die [Lizenzdatei](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) nennt SC117 als Inhaber des Urheberrechts."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Plinth wird unter Windows mit einem Setup-Programm und unter Linux als .deb oder AppImage installiert; der Windows-Installer ist nicht code-signiert.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Windows 10 und 11 (x64)",
            Bezug: "[Setup-Programm (.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), ohne Administratorrechte, nicht code-signiert"
          },
          {
            Option: "Linux, Ubuntu 24.04+ und Debian 13+",
            Bezug: "[.deb-Paket](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); Installation mit sudo apt install ./<Datei>"
          },
          {
            Option: "Linux, andere Distributionen",
            Bezug: "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); braucht FUSE oder die Option „extract-and-run“"
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos; Apache-2.0, mit freiwilliger Unterstützung"
          },
          {
            Option: "Website",
            Bezug: "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            Option: "Quellcode",
            Bezug: "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth), Apache-2.0"
          }
        ],
        note: "Das Release v0.2.9 führt ein Windows-Setup von etwa 32 MB, ein .deb von etwa 35 MB und ein AppImage von etwa 121 MB auf, mit SHA-256-Werten auf der Release-Seite. Windows kann eine Engine auch durch Smart App Control blockieren; die Installationshinweise erklären die Optionen."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Plinth empfiehlt eine NVIDIA-Grafikkarte, laut Dokumentation lassen sich aber auch AMD, Intel und reine CPU-PCs ausprobieren; eine macOS-Version gibt es nicht.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "Windows",
            "Was die Quellen sagen": "Windows 10 oder 11, x64; Installation für den aktuellen Benutzer"
          },
          {
            Punkt: "Linux",
            "Was die Quellen sagen": "x86_64, glibc 2.39 oder neuer (Ubuntu 24.04, Debian 13)"
          },
          {
            Punkt: "GPU",
            "Was die Quellen sagen": "NVIDIA empfohlen; AMD, Intel und nur CPU lassen sich ausprobieren"
          },
          {
            Punkt: "macOS",
            "Was die Quellen sagen": "Vorerst keine Version"
          },
          {
            Punkt: "Speicherplatz",
            "Was die Quellen sagen": "Konvertierungen sind groß: etwa 37 GB bei Basalt, etwa 25 GB bei Strata"
          },
          {
            Punkt: "Internet",
            "Was die Quellen sagen": "Nötig zum Herunterladen von Modellen und Engines"
          },
          {
            Punkt: "Live-Sprache (Beta)",
            "Was die Quellen sagen": "Windows x64, RTX 40/50, 8 GB VRAM (16 GB empfohlen)"
          }
        ],
        note: "Speicher- und Tempoangaben in der App sind Schätzungen. Die Dokumentation nennt keinen Mindestspeicher; was ein Modell braucht, hängt von der gewählten Datei ab."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Plinth ein",
        content: "**Installieren, Modell wählen, dann chatten oder eine App verbinden.**",
        numberedItems: [
          "Laden Sie den Installer für Windows oder das .deb bzw. AppImage für Linux.",
          "Vergleichen Sie unter Windows den SHA-256-Wert der Release-Seite und wählen Sie bei SmartScreen „Weitere Informationen“ und „Trotzdem ausführen“.",
          "Suchen Sie ein Modell oder importieren Sie eine vorhandene Datei und prüfen Sie das Urteil.",
          "Bestätigen Sie den Download; er wird nach Unterbrechungen fortgesetzt und die Dateien werden geprüft.",
          "Starten Sie das Modell mit den vorgeschlagenen Einstellungen und schreiben Sie die erste Nachricht."
        ],
        note: "Quelle: [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle in Plinth",
        content: "**Plinth startet lokale Modelldateien mit einer von vier Engines, die bei Bedarf geladen werden.**",
        items: [
          "llama.cpp führt GGUF-Dateien auf jeder Karte oder nur mit dem Prozessor aus.",
          "Strata, PolyStrata und Basalt sind Spezial-Engines; Basalt ist nur für RTX 50.",
          "Modelle kommen von Hugging Face, standardmäßig zuerst über hf-mirror.com; ModelScope ist wählbar.",
          "Vorhandene Ordner lassen sich importieren; auf demselben Laufwerk wird nichts kopiert.",
          "Quelle: [Engine-Hinweise](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Plinth in der Praxis",
        content: "**Eine lokale Adresse versorgt Ihre Apps, egal welches Modell geladen ist.**",
        items: [
          "OpenAI-kompatible Apps: Basis-URL `http://127.0.0.1:17870/v1`, Schlüssel `plinth`.",
          "Claude Code: `ANTHROPIC_BASE_URL` auf dieselbe Adresse ohne `/v1` setzen (experimentell).",
          "`plinth hw --json` zeigt Ihre Hardware.",
          "`plinth run <model.gguf> --json` startet ein Modell aus einem Skript.",
          "Quelle: [Apps verbinden](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler mit Plinth",
        content: "**Sie stammen aus den Installations- und Netzwerkhinweisen.**",
        items: [
          "Eine Windows-Richtlinie wie Smart App Control kann eine Engine blockieren (Fehler 4551); die [Installationshinweise](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md) nennen Auswege.",
          "Ein Linux mit älterem glibc als 2.39 nutzen, etwa Debian 12: Der Build startet nicht.",
          "Das AppImage ohne FUSE starten: `--appimage-extract-and-run` anhängen.",
          "Eine gehostete Web-App auf den PC richten: Nutzen Sie deren Desktop-Version.",
          "LAN-Zugriff in öffentlichem WLAN einschalten: Er braucht standardmäßig keinen Schlüssel und ist unverschlüsselt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Der Hersteller sagt, Plinth habe keine Telemetrie, keine Konten und keine Absturzberichte, und ein lokaler Chat werde nirgendwohin gesendet.** Die [Datenschutzhinweise](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) listen, womit es sich verbindet: Hugging Face (standardmäßig zuerst über den Spiegel hf-mirror.com, dann huggingface.co; die Reihenfolge ist änderbar), GitHub für Engines und Updates und jeder Dienst, den Sie mit eigenem API-Schlüssel einrichten, nachdem Sie jede Nachricht bestätigt haben.",
          "Die Freigabe für andere Geräte ist standardmäßig aus; eingeschaltet akzeptiert sie nur private Netzadressen, braucht keinen Schlüssel, wenn Sie keinen verlangen, und ist laut Hersteller nicht verschlüsselt und darf nie ins öffentliche Internet gestellt werden."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Herstellers, keine Prüfergebnisse; die Telemetriefreiheit ist nicht unabhängig bestätigt."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich Plinth eignet",
        items: [
          "**Windows- oder Linux-Nutzer mit NVIDIA-Karte**, die vor einem großen Download sehen möchten, ob ein Modell passt, und mehrere Apps an eine lokale Adresse hängen wollen.",
          "**Menschen, die oft das Modell wechseln** und nicht jede Chat- oder Coding-App neu einrichten möchten.",
          "**Skript- und Agent-Nutzer**, die einen Befehl mit JSON-Ausgabe und festen Exit-Codes wollen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Vor dem Einsatz prüfen",
        items: [
          "**Tempo und Stabilität.** Laut Dokumentation sind Tempo und Speicher Schätzungen; prüfen Sie beides mit Ihrem Modell.",
          "**Andere GPUs und Linux-Umgebungen.** Laut Dokumentation wurde Linux nur unter Ubuntu 24.04 in WSL2 getestet, und die AMD-, Intel- und CUDA-12-Engine-Pakete liefen nie auf diesen Karten.",
          "**Keine Telemetrie.** Das ist die Aussage des Herstellers, kein unabhängiger Befund.",
          "**Nutzung am Mac.** Es gibt keine macOS-Version, Mac-Besitzer brauchen also ein anderes Werkzeug.",
          "**Neuere Funktionen.** Live-Sprache ist eine Beta, und Bilderzeugung ist als nicht fertig aufgeführt."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[LM Studio](/de/power-local-llm/lm-studio-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Proprietär",
            "Wesentlicher Unterschied": "Desktop-Chat-App mit Modellkatalog"
          },
          {
            App: "[Ollama](/de/power-local-llm/ollama-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Kommandozeilen-Runtime mit Modellbibliothek"
          },
          {
            App: "[Jan](/de/power-local-llm/jan-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wesentlicher Unterschied": "Open-Source-Desktop-Chat-App"
          },
          {
            App: "[Strata](/de/power-local-llm/strata-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Inferenz-Engine, die Plinth als eine von vier führt"
          }
        ],
        note: "Vergleichen Sie vor der Wahl Lizenz und Plattformen auf der jeweiligen Projektseite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Läuft Plinth auf einem Mac?",
            a: "Nein, laut Website und README gibt es vorerst keine macOS-Version."
          },
          {
            q: "Brauche ich eine NVIDIA-Karte?",
            a: "Die Dokumentation empfiehlt eine, sagt aber, dass sich AMD, Intel und reine CPU-PCs ausprobieren lassen, wobei das Tempo von der Hardware abhängt."
          },
          {
            q: "Welche Apps können sich mit Plinth verbinden?",
            a: "Die Website gibt Einrichtungshinweise für Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline und Claude Code; jede App, die einen OpenAI-kompatiblen Dienst akzeptiert, kann die lokale Adresse nutzen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Plinth ist ein aktiv veröffentlichtes, kostenloses Projekt, das Modellprüfung, Download, vier Engines und eine feste lokale API für Ihre Apps in einer Desktop-App für Windows und Linux bündelt, mit dokumentierten Datenschutz- und Freigabeeinstellungen. Dagegen ist der Windows-Installer nicht code-signiert, es gibt keine Mac-Version, Linux wurde nur in WSL2 getestet, die Spezial-Engines liefen auf einer Grafikkarte. Es eignet sich für NVIDIA-Besitzer unter Windows oder Linux, die einen Ein-Klick-Ablauf ausprobieren und den SHA-256-Wert prüfen können; wer einen signierten Installer, einen Mac-Build oder belegte Multi-GPU-Unterstützung braucht, sollte zuerst die Alternativen ansehen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Plinth-Website](https://plinth.sc117.org/?lang=en) — Funktionen, Downloads, Anforderungen und Grenzen, gelesen am 1. Januar 2027.",
          "[Plinth auf GitHub](https://github.com/Scorp1o117/plinth) und die [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) — Installationsschritte, Engines und Grenzen.",
          "[Lizenzdatei](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) — Apache-2.0 und Urheberrechtsinhaber.",
          "[Release v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) — Veröffentlichungsdatum und Dateien.",
          "Dokumentation: [Installation und bekannte Grenzen](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md), [Engines](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), [Datenschutz und LAN-Zugriff](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) und die [Sicherheitsrichtlinie](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Lektüre",
        items: [
          "[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-App mit Modellkatalog und Chat.",
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine Kommandozeilen-Runtime mit Modellbibliothek.",
          "[Jan-Rezension](/de/power-local-llm/jan-review) — eine Open-Source-Desktop-Chat-App.",
          "[Strata-Rezension](/de/power-local-llm/strata-review) — eine der Engines, die Plinth starten kann.",
          "[Lokale LLMs ausführen und bereitstellen im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — der Kategorievergleich für Runtimes und Server.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Easiest Desktop Apps",
    title: "Plinth Review: comprueba y sirve modelos locales",
    seoTitle: "Plinth Review: comprueba y sirve modelos locales",
    intro: "Plinth 0.2.9 es una app de escritorio gratuita de SC117 para Windows y Linux que lee la cabecera de un archivo de modelo, te dice si cabe en tu PC, lo descarga, lo inicia con uno de cuatro motores y ofrece APIs locales compatibles con OpenAI y Anthropic. Esta reseña se basa en el [sitio oficial](https://plinth.sc117.org/?lang=en), el [repositorio de GitHub](https://github.com/Scorp1o117/plinth) y la versión v0.2.9, consultados el 1 de enero de 2027.",
    metaDescription: "Plinth es una app gratuita de código abierto para Windows y Linux que comprueba si un modelo cabe en tu PC, lo descarga y lo sirve por API locales.",
    twitterDescription: "Plinth es una app gratuita de código abierto para Windows y Linux que comprueba si un modelo cabe en tu PC, lo descarga y lo sirve por API locales.",
    audience: "Personas con un PC con Windows o Linux que quieren ejecutar modelos locales con un clic y conectar apps, y que quieren saber qué implican en la práctica el instalador, los motores y las opciones para compartir.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Plinth",
    targetKeywords: [
      "reseña plinth",
      "plinth llm local",
      "plinth sc117",
      "plinth vs lm studio",
      "plinth vs ollama",
      "llm local windows un clic",
      "plinth instalador sin firmar"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth (versión 0.2.9, publicada el 1 de enero de 2027) es una app gratuita y de código abierto para Windows y Linux que comprueba si un modelo cabe en tu PC, lo descarga y lo ofrece a tus otras apps mediante APIs locales compatibles con OpenAI y Anthropic.** **Su instalador de Windows no tiene firma de código, no hay versión para macOS y su autor dice que los tres motores especializados solo se ejecutaron en una tarjeta gráfica.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué debo saber antes de instalar Plinth?",
        answer: "El punto fuerte de Plinth: lee la cabecera de un archivo de modelo y te dice antes de descargar si cabe en tu PC. Según su autor, el instalador de Windows no tiene firma de código, así que SmartScreen puede avisarte y conviene comparar el SHA-256 de la página de la versión. No hay versión para macOS, Linux solo se probó en Ubuntu 24.04 dentro de WSL2 y los tres motores especializados solo se ejecutaron en una RTX 5070 Ti con un modelo, según el README.",
        bullets: [
          "Funciona en Windows 10 u 11 (x64) y Linux x86_64 con glibc 2.39 o más reciente; se recomienda una tarjeta NVIDIA.",
          "Gratis y de código abierto con Apache-2.0; el autor solo pide apoyo voluntario.",
          "Ofrece llama.cpp, Strata, PolyStrata y Basalt como motores, descargados cuando hacen falta.",
          "El autor lo describe como un proyecto de una persona sin telemetría."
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
        label: "Antes de instalar Plinth",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Plinth?",
        anchor: "what-is-plinth"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Plinth",
        anchor: "setup"
      },
      {
        label: "Modelos locales en Plinth",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso de Plinth",
        anchor: "usage"
      },
      {
        label: "Errores habituales con Plinth",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use"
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
            text: "Plinth es una app de escritorio gratuita para Windows y Linux que comprueba si un modelo cabe en tu PC, lo descarga, lo inicia con el motor elegido y lo ofrece a tus otras apps mediante una API local."
          },
          {
            type: "plain-terms",
            text: "Eliges un modelo, Plinth compara la cabecera del archivo con tu memoria de vídeo, tu memoria y tu disco, lo descarga y lo inicia, y tus apps de chat se conectan a una dirección local fija aunque cambies de modelo."
          }
        ],
        items: [
          "Mantenimiento: la v0.2.9 se publicó el 1 de enero de 2027.",
          "Licencia: Apache-2.0; el autor es SC117 y lo describe como un proyecto de una persona.",
          "Plataformas: Windows 10 u 11 y Linux x86_64.",
          "Instalación: un programa de instalación de Windows o un .deb o AppImage de Linux.",
          "Motores: llama.cpp, Strata, PolyStrata y Basalt, descargados cuando hacen falta y comprobados con valores SHA-256."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el sitio oficial, el README, la documentación, la licencia y la versión v0.2.9, consultados el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Plinth."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Plinth",
        content: "**Plinth es un software joven con instalador de Windows sin firmar y motores que su autor solo ejecutó en una tarjeta gráfica; comprueba el SHA-256 y revisa los ajustes de uso compartido antes de depender de él.**",
        items: [
          "Lo que no muestra una instalación rápida: según el [README](https://github.com/Scorp1o117/plinth/blob/main/README.md), el instalador de Windows no tiene firma de código, no hay versión para macOS y Linux solo se probó en Ubuntu 24.04 dentro de WSL2.",
          "Límite conocido: según las [notas de los motores](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), Strata, PolyStrata y Basalt solo se ejecutaron en una RTX 5070 Ti de 16 GB con un modelo; los paquetes para AMD, Intel y CUDA 12 se descargaron y comprobaron, pero nunca se ejecutaron en esas tarjetas.",
          "Compartir: el acceso por LAN está desactivado por defecto; según las [notas de privacidad](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md), al activarlo no pide clave por defecto y viaja por HTTP sin cifrar, así que úsalo solo en una red de confianza.",
          "Alternativas: [LM Studio](/es/power-local-llm/lm-studio-review), [Ollama](/es/power-local-llm/ollama-review), [Jan](/es/power-local-llm/jan-review) o [Strata](/es/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "¿Qué es Plinth?",
        content: [
          "**Plinth es una app de escritorio que encuentra un modelo, te dice si se ejecutará en este PC, lo descarga, lo inicia y conecta tus apps a él.** Según el [sitio oficial](https://plinth.sc117.org/?lang=en), lee solo el principio de un archivo de modelo y lo compara con tu memoria de vídeo, tu RAM y tu disco antes de que descargues decenas de gigabytes; las cifras de memoria y velocidad son estimaciones, y la app lo dice.",
          "Tus apps se conectan a una única dirección local, así que cambiar de modelo no altera sus ajustes. El [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) nombra Cherry Studio, LobeHub, Open WebUI, Chatbox y Cline para el formato OpenAI y Claude Code para el de Anthropic, y un comando `plinth` con salida JSON cubre scripts y asistentes de programación. El [archivo de licencia](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) nombra a SC117 como titular del copyright."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Plinth se instala con un programa de instalación en Windows y con un .deb o AppImage en Linux; el instalador de Windows no tiene firma de código.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Windows 10 y 11 (x64)",
            "Cómo obtenerlo": "[Programa de instalación (.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), sin derechos de administrador, sin firma de código"
          },
          {
            "Opción": "Linux, Ubuntu 24.04+ y Debian 13+",
            "Cómo obtenerlo": "[Paquete .deb](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); se instala con sudo apt install ./<archivo>"
          },
          {
            "Opción": "Linux, otras distribuciones",
            "Cómo obtenerlo": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); necesita FUSE o la opción extract-and-run"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; Apache-2.0, con apoyo voluntario opcional"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth), Apache-2.0"
          }
        ],
        note: "La versión v0.2.9 lista un instalador de Windows de unos 32 MB, un .deb de unos 35 MB y un AppImage de unos 121 MB, con valores SHA-256 en la página de la versión. Windows también puede bloquear un motor con Smart App Control; las notas de instalación explican las opciones."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Plinth recomienda una tarjeta gráfica NVIDIA, pero la documentación dice que se pueden probar AMD, Intel y PC solo con CPU; no hay versión para macOS.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Windows",
            "Lo que dicen las fuentes": "Windows 10 u 11, x64; se instala para el usuario actual"
          },
          {
            Elemento: "Linux",
            "Lo que dicen las fuentes": "x86_64, glibc 2.39 o más reciente (Ubuntu 24.04, Debian 13)"
          },
          {
            Elemento: "GPU",
            "Lo que dicen las fuentes": "Se recomienda NVIDIA; se pueden probar AMD, Intel y solo CPU"
          },
          {
            Elemento: "macOS",
            "Lo que dicen las fuentes": "Sin versión por ahora"
          },
          {
            Elemento: "Disco",
            "Lo que dicen las fuentes": "Las conversiones son grandes: unos 37 GB en Basalt, unos 25 GB en Strata"
          },
          {
            Elemento: "Internet",
            "Lo que dicen las fuentes": "Necesario para descargar modelos y motores"
          },
          {
            Elemento: "Voz en vivo (beta)",
            "Lo que dicen las fuentes": "Windows x64, RTX 40/50, 8 GB de VRAM (16 recomendados)"
          }
        ],
        note: "Las cifras de memoria y velocidad de la app son estimaciones. La documentación no da una memoria mínima; lo que necesita un modelo depende del archivo que elijas."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Plinth",
        content: "**Instala, elige un modelo y chatea o conecta una app.**",
        numberedItems: [
          "Descarga el instalador de Windows, o el .deb o AppImage para Linux.",
          "En Windows compara el SHA-256 de la página de la versión y elige «Más información» y «Ejecutar de todas formas» si SmartScreen avisa.",
          "Busca un modelo o importa un archivo que ya tengas y lee el veredicto.",
          "Confirma la descarga; se reanuda tras un corte y los archivos se verifican.",
          "Inicia el modelo con los ajustes sugeridos y envía un primer mensaje."
        ],
        note: "Fuente: [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales en Plinth",
        content: "**Plinth arranca archivos de modelos locales con uno de cuatro motores, descargados cuando hacen falta.**",
        items: [
          "llama.cpp ejecuta GGUF en cualquier tarjeta o solo con el procesador.",
          "Strata, PolyStrata y Basalt son motores especializados; Basalt es solo para RTX 50.",
          "Los modelos vienen de Hugging Face, por defecto primero a través de hf-mirror.com; ModelScope es opcional.",
          "Importa una carpeta que ya tengas; en la misma unidad no se copia.",
          "Fuente: [notas de motores](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso de Plinth",
        content: "**Una sola dirección local sirve a tus apps, sea cual sea el modelo cargado.**",
        items: [
          "Apps compatibles con OpenAI: URL base `http://127.0.0.1:17870/v1`, clave `plinth`.",
          "Claude Code: define `ANTHROPIC_BASE_URL` con la misma dirección sin `/v1` (experimental).",
          "`plinth hw --json` muestra tu hardware.",
          "`plinth run <model.gguf> --json` inicia un modelo desde un script.",
          "Fuente: [conectar apps](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales con Plinth",
        content: "**Salen de las notas de instalación y de red.**",
        items: [
          "Una directiva de Windows como Smart App Control puede bloquear un motor (error 4551); las [notas de instalación](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md) dan las opciones.",
          "Usar un Linux con glibc anterior a 2.39, como Debian 12: la versión no arranca.",
          "Ejecutar el AppImage sin FUSE: añade `--appimage-extract-and-run`.",
          "Apuntar una app web alojada a tu PC: usa su versión de escritorio.",
          "Activar el acceso LAN en un wifi público: por defecto no pide clave y no va cifrado."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El autor dice que Plinth no tiene telemetría, cuentas ni informes de fallos, y que un chat local no se envía a ningún sitio.** Las [notas de privacidad](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) enumeran a qué se conecta: Hugging Face (por defecto primero mediante el espejo hf-mirror.com y luego huggingface.co; el orden se puede cambiar), GitHub para motores y actualizaciones, y cualquier servicio que configures con tu propia clave de API, tras confirmar cada mensaje.",
          "Compartir con otros dispositivos está desactivado por defecto; al activarlo solo acepta direcciones de red privada, no pide clave salvo que la exijas y, según el autor, no está cifrado y nunca debe quedar expuesto a internet."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del autor, no resultados de auditoría; la ausencia de telemetría no está confirmada de forma independiente."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Windows o Linux con una tarjeta NVIDIA** que quieren ver si un modelo cabe antes de una descarga grande y conectar varias apps a una sola dirección local.",
          "**Personas que cambian de modelo a menudo** y no quieren reconfigurar cada app de chat o de programación.",
          "**Usuarios de scripts y agentes** que quieren un comando con salida JSON y códigos de salida fijos."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Qué comprobar antes de confiar en él",
        items: [
          "**Velocidad y estabilidad.** Según la documentación, la velocidad y la memoria son estimaciones; compruébalas con tu modelo.",
          "**Otras GPU y configuraciones de Linux.** Según la documentación, Linux solo se probó en Ubuntu 24.04 dentro de WSL2, y los paquetes de motores para AMD, Intel y CUDA 12 nunca se ejecutaron en esas tarjetas.",
          "**Sin telemetría.** Es una afirmación del autor, no una comprobación independiente.",
          "**Uso en Mac.** No hay versión para macOS, así que quien tenga un Mac necesita otra herramienta.",
          "**Funciones recientes.** La voz en vivo está en beta y la generación de imágenes figura como no lista."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[LM Studio](/es/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Propietaria",
            "Diferencia principal": "App de chat de escritorio con catálogo de modelos"
          },
          {
            App: "[Ollama](/es/power-local-llm/ollama-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Runtime de línea de comandos con biblioteca de modelos"
          },
          {
            App: "[Jan](/es/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "App de chat de escritorio de código abierto"
          },
          {
            App: "[Strata](/es/power-local-llm/strata-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Motor de inferencia que Plinth incluye como uno de sus cuatro"
          }
        ],
        note: "Compara la licencia y las plataformas actuales en la página de cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Plinth funciona en un Mac?",
            a: "No, por ahora no hay versión para macOS, según el sitio y el README."
          },
          {
            q: "¿Necesito una tarjeta NVIDIA?",
            a: "La documentación recomienda una, pero dice que se pueden probar AMD, Intel y PC solo con CPU, y la velocidad depende del hardware."
          },
          {
            q: "¿Qué apps pueden conectarse a Plinth?",
            a: "El sitio da notas de configuración para Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline y Claude Code; cualquier app que acepte un servicio compatible con OpenAI puede usar la dirección local."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Plinth es un proyecto gratuito y con versiones frecuentes que reúne en una app de escritorio para Windows y Linux la comprobación de modelos, la descarga, cuatro motores y una API local fija para tus apps, con ajustes de privacidad y de uso compartido documentados. En contra, el instalador de Windows no tiene firma de código, no hay versión para Mac, Linux solo se probó en WSL2, los motores especializados se ejecutaron en una tarjeta gráfica. Encaja con quienes tienen una NVIDIA en Windows o Linux, quieren probar un flujo de un clic y pueden comprobar el SHA-256; quien necesite un instalador firmado, una versión para Mac o un soporte multi-GPU demostrado debería mirar primero las alternativas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Plinth](https://plinth.sc117.org/?lang=en) — funciones, descargas, requisitos y límites, consultado el 1 de enero de 2027.",
          "[Plinth en GitHub](https://github.com/Scorp1o117/plinth) y su [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) — pasos de instalación, motores y límites.",
          "[Archivo de licencia](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) — Apache-2.0 y titular del copyright.",
          "[Versión v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) — fecha de publicación y archivos.",
          "Documentación: [instalación y límites conocidos](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md), [motores](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), [privacidad y acceso LAN](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) y la [política de seguridad](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio con catálogo de modelos y chat.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime de línea de comandos con biblioteca de modelos.",
          "[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat de escritorio de código abierto.",
          "[Reseña de Strata](/es/power-local-llm/strata-review) — uno de los motores que Plinth puede iniciar.",
          "[Ejecutar y servir LLM locales: comparativa](/es/power-local-llm/local-llm-run-serve-compared) — la comparativa de la categoría de runtimes y servidores.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Easiest Desktop Apps",
    title: "Plinth Review : vérifier et servir des modèles locaux",
    seoTitle: "Plinth Review : vérifier et servir des modèles locaux",
    intro: "Plinth 0.2.9 est une application de bureau gratuite de SC117 pour Windows et Linux qui lit l’en-tête d’un fichier de modèle, vous dit s’il tient sur votre PC, le télécharge, le lance avec l’un de quatre moteurs et expose des API locales compatibles OpenAI et Anthropic. Cet article s’appuie sur le [site officiel](https://plinth.sc117.org/?lang=en), le [dépôt GitHub](https://github.com/Scorp1o117/plinth) et la version v0.2.9, consultés le 1er janvier 2027.",
    metaDescription: "Plinth est une appli open source gratuite pour Windows et Linux qui vérifie si un modèle tient sur votre PC, le télécharge et le sert par API locale.",
    twitterDescription: "Plinth est une appli open source gratuite pour Windows et Linux qui vérifie si un modèle tient sur votre PC, le télécharge et le sert par API locale.",
    audience: "Les personnes avec un PC Windows ou Linux qui veulent lancer des modèles locaux en un clic et y connecter des applis, et savoir ce que signifient en pratique l’installateur, les moteurs et les options de partage.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test Plinth",
    targetKeywords: [
      "test plinth",
      "plinth llm local",
      "plinth sc117",
      "plinth vs lm studio",
      "plinth vs ollama",
      "llm local windows en un clic",
      "plinth installateur non signé"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth (version 0.2.9, publiée le 1er janvier 2027) est une application gratuite et open source pour Windows et Linux qui vérifie si un modèle tient sur votre PC, le télécharge et le met à disposition de vos autres applis via des API locales compatibles OpenAI et Anthropic.** **Son installateur Windows n’est pas signé, il n’existe pas de version macOS, et son auteur indique que les trois moteurs spécialisés n’ont tourné que sur une seule carte graphique.**",
    quickAnswerTop: {
      fr: {
        question: "Que faut-il savoir avant d’installer Plinth ?",
        answer: "La force de Plinth : il lit l’en-tête d’un fichier de modèle et vous dit avant le téléchargement s’il tient sur votre PC. Selon son auteur, l’installateur Windows n’a pas de signature de code : SmartScreen peut donc vous avertir, et il faut comparer le SHA-256 de la page de la version. Il n’y a pas de version macOS, Linux n’a été testé que sous Ubuntu 24.04 dans WSL2, et les trois moteurs spécialisés n’ont tourné que sur une RTX 5070 Ti avec un modèle, d’après le README.",
        bullets: [
          "Fonctionne sous Windows 10 ou 11 (x64) et Linux x86_64 avec glibc 2.39 ou plus récent ; une carte NVIDIA est recommandée.",
          "Gratuit et open source sous Apache-2.0 ; l’auteur ne demande qu’un soutien volontaire.",
          "Propose llama.cpp, Strata, PolyStrata et Basalt comme moteurs, téléchargés à la demande.",
          "L’auteur le décrit comme un projet d’une seule personne sans télémétrie."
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
        label: "Avant d’installer Plinth",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Plinth ?",
        anchor: "what-is-plinth"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Installer Plinth",
        anchor: "setup"
      },
      {
        label: "Modèles locaux dans Plinth",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation de Plinth",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes avec Plinth",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Ce que nous n’avons pas pu vérifier",
        anchor: "who-should-not-use"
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
        label: "Lectures associées",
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
            text: "Plinth est une application de bureau gratuite pour Windows et Linux qui vérifie si un modèle tient sur votre PC, le télécharge, le lance avec le moteur choisi et le met à disposition de vos autres applis via une API locale."
          },
          {
            type: "plain-terms",
            text: "Vous choisissez un modèle, Plinth compare l’en-tête du fichier à votre mémoire vidéo, votre mémoire et votre disque, puis le télécharge et le lance, et vos applis de chat se connectent à une adresse locale fixe même quand vous changez de modèle."
          }
        ],
        items: [
          "Maintenance : la v0.2.9 est sortie le 1er janvier 2027.",
          "Licence : Apache-2.0 ; l’auteur est SC117, décrit comme un projet d’une seule personne.",
          "Plateformes : Windows 10 ou 11 et Linux x86_64.",
          "Installation : un programme d’installation Windows ou un .deb ou AppImage Linux.",
          "Moteurs : llama.cpp, Strata, PolyStrata et Basalt, téléchargés à la demande et vérifiés par des valeurs SHA-256."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet article s’appuie sur le site officiel, le README, la documentation, la licence et la version v0.2.9, consultés le 1er janvier 2027. PromptQuorum n’a ni installé ni testé Plinth."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Plinth",
        content: "**Plinth est un logiciel jeune, avec un installateur Windows non signé et des moteurs que l’auteur n’a fait tourner que sur une carte graphique ; vérifiez le SHA-256 et les réglages de partage avant de vous y fier.**",
        items: [
          "Ce que l’installation rapide ne montre pas : selon le [README](https://github.com/Scorp1o117/plinth/blob/main/README.md), l’installateur Windows n’a pas de signature de code, il n’existe pas de version macOS et Linux n’a été testé que sous Ubuntu 24.04 dans WSL2.",
          "Limite connue : selon les [notes sur les moteurs](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), Strata, PolyStrata et Basalt n’ont tourné que sur une RTX 5070 Ti de 16 Go avec un modèle ; les paquets AMD, Intel et CUDA 12 ont été téléchargés et vérifiés, mais jamais exécutés sur ces cartes.",
          "Partage : l’accès réseau local est désactivé par défaut ; selon les [notes de confidentialité](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md), une fois activé il n’exige pas de clé par défaut et circule en HTTP non chiffré : réservez-le à un réseau de confiance.",
          "Alternatives : [LM Studio](/fr/power-local-llm/lm-studio-review), [Ollama](/fr/power-local-llm/ollama-review), [Jan](/fr/power-local-llm/jan-review) ou [Strata](/fr/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "Qu’est-ce que Plinth ?",
        content: [
          "**Plinth est une application de bureau qui trouve un modèle, vous dit s’il tournera sur ce PC, le télécharge, le lance et y connecte vos applis.** Selon le [site officiel](https://plinth.sc117.org/?lang=en), elle ne lit que le début d’un fichier de modèle et le compare à votre mémoire vidéo, votre RAM et votre disque avant que vous ne téléchargiez des dizaines de gigaoctets ; les chiffres de mémoire et de vitesse sont des estimations, et l’appli le dit.",
          "Vos applis se connectent à une seule adresse locale, donc changer de modèle ne modifie pas leurs réglages. Le [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) cite Cherry Studio, LobeHub, Open WebUI, Chatbox et Cline pour le format OpenAI et Claude Code pour celui d’Anthropic, et une commande `plinth` à sortie JSON couvre les scripts et les assistants de code. Le [fichier de licence](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) nomme SC117 comme titulaire du droit d’auteur."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Plinth s’installe avec un programme d’installation sous Windows et un .deb ou AppImage sous Linux ; l’installateur Windows n’a pas de signature de code.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Windows 10 et 11 (x64)",
            "Comment l’obtenir": "[Programme d’installation (.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), sans droits d’administrateur, sans signature de code"
          },
          {
            Option: "Linux, Ubuntu 24.04+ et Debian 13+",
            "Comment l’obtenir": "[Paquet .deb](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) ; installation avec sudo apt install ./<fichier>"
          },
          {
            Option: "Linux, autres distributions",
            "Comment l’obtenir": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) ; demande FUSE ou l’option extract-and-run"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit ; Apache-2.0, avec soutien volontaire facultatif"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth), Apache-2.0"
          }
        ],
        note: "La version v0.2.9 liste un programme d’installation Windows d’environ 32 Mo, un .deb d’environ 35 Mo et un AppImage d’environ 121 Mo, avec les valeurs SHA-256 sur la page de la version. Windows peut aussi bloquer un moteur via Smart App Control ; les notes d’installation expliquent les options."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Plinth recommande une carte graphique NVIDIA, mais la documentation dit que l’on peut essayer AMD, Intel et les PC sans carte graphique ; il n’existe pas de version macOS.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 10 ou 11, x64 ; installation pour l’utilisateur courant"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "x86_64, glibc 2.39 ou plus récent (Ubuntu 24.04, Debian 13)"
          },
          {
            "Élément": "GPU",
            "Ce que disent les sources": "NVIDIA recommandé ; AMD, Intel et CPU seul peuvent être essayés"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "Pas de version pour l’instant"
          },
          {
            "Élément": "Disque",
            "Ce que disent les sources": "Les conversions sont lourdes : environ 37 Go sur Basalt, environ 25 Go sur Strata"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Nécessaire pour télécharger modèles et moteurs"
          },
          {
            "Élément": "Voix en direct (bêta)",
            "Ce que disent les sources": "Windows x64, RTX 40/50, 8 Go de VRAM (16 conseillés)"
          }
        ],
        note: "Les chiffres de mémoire et de vitesse de l’appli sont des estimations. La documentation ne donne pas de mémoire minimale ; ce qu’il faut dépend du fichier choisi."
      },
      setup: {
        id: "setup",
        title: "Installer Plinth",
        content: "**Installez, choisissez un modèle, puis discutez ou connectez une appli.**",
        numberedItems: [
          "Téléchargez l’installateur Windows, ou le .deb ou l’AppImage pour Linux.",
          "Sous Windows, comparez le SHA-256 de la page de version, puis choisissez « Informations complémentaires » et « Exécuter quand même » si SmartScreen avertit.",
          "Cherchez un modèle ou importez un fichier existant et lisez le verdict de compatibilité.",
          "Confirmez le téléchargement ; il reprend après une coupure et les fichiers sont vérifiés.",
          "Démarrez le modèle avec les réglages proposés et envoyez un premier message."
        ],
        note: "Source : [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux dans Plinth",
        content: "**Plinth lance des fichiers de modèles locaux avec l’un de quatre moteurs téléchargés à la demande.**",
        items: [
          "llama.cpp exécute les GGUF sur n’importe quelle carte ou sur le processeur seul.",
          "Strata, PolyStrata et Basalt sont des moteurs spécialisés ; Basalt est réservé aux RTX 50.",
          "Les modèles viennent de Hugging Face, d’abord via hf-mirror.com par défaut ; ModelScope est facultatif.",
          "Importez un dossier existant ; sur le même disque, rien n’est copié.",
          "Source : [notes sur les moteurs](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation de Plinth",
        content: "**Une seule adresse locale sert vos applis, quel que soit le modèle chargé.**",
        items: [
          "Applis compatibles OpenAI : URL de base `http://127.0.0.1:17870/v1`, clé `plinth`.",
          "Claude Code : réglez `ANTHROPIC_BASE_URL` sur la même adresse sans `/v1` (expérimental).",
          "`plinth hw --json` affiche votre matériel.",
          "`plinth run <model.gguf> --json` lance un modèle depuis un script.",
          "Source : [connecter vos applis](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes avec Plinth",
        content: "**Elles viennent des notes d’installation et de réseau.**",
        items: [
          "Une stratégie Windows comme Smart App Control peut bloquer un moteur (erreur 4551) ; les [notes d’installation](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md) donnent les solutions.",
          "Utiliser un Linux avec une glibc antérieure à 2.39, comme Debian 12 : la version ne démarre pas.",
          "Lancer l’AppImage sans FUSE : ajoutez `--appimage-extract-and-run`.",
          "Pointer une appli web hébergée vers votre PC : utilisez sa version de bureau.",
          "Activer l’accès LAN sur un Wi-Fi public : il ne demande aucune clé par défaut et n’est pas chiffré."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**L’auteur affirme que Plinth n’a ni télémétrie, ni compte, ni rapport de plantage, et qu’un chat local n’est envoyé nulle part.** Les [notes de confidentialité](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) listent ce à quoi il se connecte : Hugging Face (par défaut d’abord via le miroir hf-mirror.com, puis huggingface.co ; l’ordre est modifiable), GitHub pour les moteurs et les mises à jour, et tout service que vous configurez avec votre propre clé d’API, après confirmation de chaque message.",
          "Le partage avec d’autres appareils est désactivé par défaut ; activé, il n’accepte que des adresses de réseau privé, n’exige pas de clé sauf si vous en demandez une et, selon l’auteur, n’est pas chiffré et ne doit jamais être exposé à l’Internet public."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l’auteur, pas des résultats d’audit ; l’absence de télémétrie n’est pas confirmée de façon indépendante."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les utilisateurs Windows ou Linux avec une carte NVIDIA** qui veulent voir si un modèle tient avant un gros téléchargement et connecter plusieurs applis à une seule adresse locale.",
          "**Les personnes qui changent souvent de modèle** et ne veulent pas reconfigurer chaque appli de chat ou de code.",
          "**Les utilisateurs de scripts et d’agents** qui veulent une commande à sortie JSON et des codes de sortie fixes."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "À vérifier avant de s’y fier",
        items: [
          "**Vitesse et stabilité.** Selon la documentation, la vitesse et la mémoire sont des estimations ; vérifiez-les avec votre modèle.",
          "**Autres GPU et configurations Linux.** Selon la documentation, Linux n’a été testé que sous Ubuntu 24.04 dans WSL2, et les paquets de moteurs AMD, Intel et CUDA 12 n’ont jamais tourné sur ces cartes.",
          "**Zéro télémétrie.** C’est une déclaration de l’auteur, pas un constat indépendant.",
          "**Usage sur Mac.** Il n’existe pas de version macOS, les possesseurs de Mac ont donc besoin d’un autre outil.",
          "**Fonctions récentes.** La voix en direct est en bêta et la génération d’images est indiquée comme non prête."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Appli: "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Propriétaire",
            "Différence principale": "Appli de chat de bureau avec catalogue de modèles"
          },
          {
            Appli: "[Ollama](/fr/power-local-llm/ollama-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Runtime en ligne de commande avec bibliothèque de modèles"
          },
          {
            Appli: "[Jan](/fr/power-local-llm/jan-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Appli de chat de bureau open source"
          },
          {
            Appli: "[Strata](/fr/power-local-llm/strata-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Moteur d’inférence que Plinth liste parmi ses quatre"
          }
        ],
        note: "Comparez la licence et les plateformes actuelles sur la page de chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Plinth fonctionne-t-il sur un Mac ?",
            a: "Non, il n’existe pas de version macOS pour l’instant, selon le site et le README."
          },
          {
            q: "Faut-il une carte NVIDIA ?",
            a: "La documentation en recommande une, mais dit que l’on peut essayer AMD, Intel et les PC sans carte graphique, la vitesse dépendant du matériel."
          },
          {
            q: "Quelles applis peuvent se connecter à Plinth ?",
            a: "Le site donne des notes de configuration pour Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline et Claude Code ; toute appli qui accepte un service compatible OpenAI peut utiliser l’adresse locale."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Plinth est un projet gratuit, régulièrement publié, qui réunit dans une application de bureau Windows et Linux la vérification des modèles, le téléchargement, quatre moteurs et une API locale fixe pour vos applis, avec des réglages de confidentialité et de partage documentés. En revanche, l’installateur Windows n’a pas de signature de code, il n’existe pas de version Mac, Linux n’a été testé que dans WSL2, les moteurs spécialisés ont tourné sur une seule carte graphique. Il convient aux possesseurs de NVIDIA sous Windows ou Linux qui veulent essayer un parcours en un clic et savent vérifier le SHA-256 ; qui a besoin d’un installateur signé, d’une version Mac ou d’une prise en charge multi-GPU démontrée devrait d’abord regarder les alternatives."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Plinth](https://plinth.sc117.org/?lang=en) — fonctions, téléchargements, prérequis et limites, consultés le 1er janvier 2027.",
          "[Plinth sur GitHub](https://github.com/Scorp1o117/plinth) et son [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) — étapes d’installation, moteurs et limites.",
          "[Fichier de licence](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) — Apache-2.0 et titulaire du droit d’auteur.",
          "[Version v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) — date de publication et fichiers.",
          "Documentation : [installation et limites connues](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md), [moteurs](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), [confidentialité et accès réseau local](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) et la [politique de sécurité](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Test de LM Studio](/fr/power-local-llm/lm-studio-review) — une appli de bureau avec catalogue de modèles et chat.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime en ligne de commande avec bibliothèque de modèles.",
          "[Test de Jan](/fr/power-local-llm/jan-review) — une appli de chat de bureau open source.",
          "[Test de Strata](/fr/power-local-llm/strata-review) — l’un des moteurs que Plinth peut lancer.",
          "[Exécuter et servir des LLM locaux : comparatif](/fr/power-local-llm/local-llm-run-serve-compared) — le comparatif de la catégorie runtimes et serveurs.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Easiest Desktop Apps",
    title: "Plinthレビュー：ローカルモデルの確認・取得・提供",
    seoTitle: "Plinthレビュー：ローカルモデルの確認・取得・提供",
    intro: "Plinth 0.2.9は、SC117によるWindowsとLinux向けの無料デスクトップアプリです。モデルファイルの先頭部分を読んでPCで動くかを判定し、ダウンロードし、4つのエンジンのいずれかで起動して、OpenAI形式とAnthropic形式のローカルAPIを提供します。このレビューは[公式サイト](https://plinth.sc117.org/?lang=en)、[GitHubリポジトリ](https://github.com/Scorp1o117/plinth)、リリースv0.2.9を2027年1月1日に確認した内容に基づいています。",
    metaDescription: "PlinthはWindowsとLinux向けの無料オープンソースアプリで、モデルがPCに合うか確認し、ダウンロードして、ローカルAPI経由で他のアプリに提供します。",
    twitterDescription: "PlinthはWindowsとLinux向けの無料オープンソースアプリで、モデルがPCに合うか確認し、ダウンロードして、ローカルAPI経由で他のアプリに提供します。",
    audience: "WindowsまたはLinuxのPCでワンクリックでローカルモデルを動かしアプリをつなぎたい人、そしてインストーラー、エンジン、共有オプションが実際に何を意味するかを知りたい人。",
    readTime: "約6分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Plinth レビュー",
    targetKeywords: [
      "plinth レビュー",
      "plinth ローカルllm",
      "plinth sc117",
      "plinth lm studio 比較",
      "plinth ollama 比較",
      "ローカルllm windows ワンクリック",
      "plinth 署名なし"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth（バージョン0.2.9、2027年1月1日公開）は、モデルがPCに収まるかを確認し、ダウンロードして、OpenAI形式とAnthropic形式のローカルAPIで他のアプリに提供する、無料でオープンソースのWindows・Linux向けアプリです。** **WindowsインストーラーにはコードサイニングがなくmacOS版もなく、開発者によれば3つの専用エンジンは1枚のグラフィックスカードでしか動かしていません。**",
    quickAnswerTop: {
      ja: {
        question: "Plinthをインストールする前に何を知っておくべきですか？",
        answer: "Plinthの強みは、モデルファイルの先頭を読み、ダウンロード前にPCで動くかを示すことです。開発者によると、Windowsインストーラーにはコード署名がないためSmartScreenが警告する可能性があり、リリースページのSHA-256を照合するよう勧めています。macOS版はなく、LinuxはWSL2上のUbuntu 24.04でのみテストされ、3つの専用エンジンはREADMEによればRTX 5070 Ti 1枚と1つのモデルでしか動かしていません。",
        bullets: [
          "Windows 10または11（x64）と、glibc 2.39以降のLinux x86_64で動作し、NVIDIAカードが推奨されています。",
          "Apache-2.0の無料オープンソースで、開発者が求めるのは任意の支援だけです。",
          "エンジンとしてllama.cpp、Strata、PolyStrata、Basaltを備え、必要になった時点でダウンロードします。",
          "開発者は1人のプロジェクトでテレメトリなしと説明しています。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な答え",
        anchor: "quick-answer"
      },
      {
        label: "Plinthをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Plinthとは？",
        anchor: "what-is-plinth"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "Plinthの導入手順",
        anchor: "setup"
      },
      {
        label: "Plinthのローカルモデル",
        anchor: "local-models"
      },
      {
        label: "Plinthの使い方の例",
        anchor: "usage"
      },
      {
        label: "Plinthでよくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替",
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
        label: "情報源",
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
            text: "Plinthは、モデルがPCに収まるかを確認し、ダウンロードして選んだエンジンで起動し、ローカルAPIで他のアプリに提供する、WindowsとLinux向けの無料デスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "モデルを選ぶと、Plinthがファイルの先頭部分をビデオメモリ、メモリ、ディスクと照らし合わせ、ダウンロードして起動します。モデルを入れ替えても、チャットアプリは固定のローカルアドレスにつながったままです。"
          }
        ],
        items: [
          "メンテナンス：v0.2.9は2027年1月1日に公開されました。",
          "ライセンス：Apache-2.0。開発者はSC117で、1人のプロジェクトとされています。",
          "対応環境：Windows 10または11とLinux x86_64。",
          "インストール：Windowsのセットアップ、またはLinuxの.debかAppImage。",
          "エンジン：llama.cpp、Strata、PolyStrata、Basalt。必要時にダウンロードし、SHA-256値で確認します。"
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは公式サイト、README、ドキュメント、ライセンス、リリースv0.2.9を2027年1月1日に確認した内容に基づきます。PromptQuorumはPlinthをインストールも検証もしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Plinthをインストールする前に",
        content: "**Plinthは登場して間もないソフトウェアで、Windowsインストーラーは署名がなく、エンジンは開発者が1枚のグラフィックスカードでしか動かしていません。頼る前にSHA-256と共有設定を確認してください。**",
        items: [
          "簡単なインストールでは分からない点：[README](https://github.com/Scorp1o117/plinth/blob/main/README.ja.md)によると、Windowsインストーラーにはコード署名がなく、macOS版はなく、LinuxはWSL2上のUbuntu 24.04でのみテストされています。",
          "既知の制限：[エンジンの説明](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)によると、Strata、PolyStrata、BasaltはRTX 5070 Ti 16 GB 1枚と1つのモデルでしか動かしておらず、AMD、Intel、CUDA 12用パッケージはダウンロードと検証までで、そのカード上では実行されていません。",
          "共有：LAN接続は既定でオフです。[プライバシーの説明](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md)によると、オンにしても既定ではキーが不要で、暗号化されないHTTPで通信するため、信頼できるネットワークでのみ使ってください。",
          "代替：[LM Studio](/ja/power-local-llm/lm-studio-review)、[Ollama](/ja/power-local-llm/ollama-review)、[Jan](/ja/power-local-llm/jan-review)、[Strata](/ja/power-local-llm/strata-review)。"
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "Plinthとは？",
        content: [
          "**Plinthは、モデルを探し、このPCで動くかを判定し、ダウンロードして起動し、アプリをつなぐデスクトップアプリです。** [公式サイト](https://plinth.sc117.org/?lang=en)によると、数十GBをダウンロードする前にモデルファイルの先頭部分だけを読み、ビデオメモリ、RAM、ディスクと照合します。メモリと速度の数値は推定値で、アプリもその旨を表示します。",
          "アプリは1つのローカルアドレスにつなぐため、モデルを入れ替えても設定を変える必要はありません。[README](https://github.com/Scorp1o117/plinth/blob/main/README.ja.md)はOpenAI形式にCherry Studio、LobeHub、Open WebUI、Chatbox、Cline、Anthropic形式にClaude Codeを挙げており、JSON出力の`plinth`コマンドでスクリプトやコーディングアシスタントにも対応します。[ライセンスファイル](https://github.com/Scorp1o117/plinth/blob/main/LICENSE)には著作権者としてSC117の名があります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**PlinthはWindowsではセットアップ用プログラム、Linuxでは.debまたはAppImageでインストールします。Windowsインストーラーにはコード署名がありません。**"
        ],
        columns: [
          "選択肢",
          "入手方法"
        ],
        rows: [
          {
            "選択肢": "Windows 10と11（x64）",
            "入手方法": "[セットアップ（.exe）](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)。管理者権限不要、コード署名なし"
          },
          {
            "選択肢": "Linux、Ubuntu 24.04以降とDebian 13以降",
            "入手方法": "[.debパッケージ](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)。sudo apt install ./<ファイル>で導入"
          },
          {
            "選択肢": "Linux、その他のディストリビューション",
            "入手方法": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)。FUSE、またはextract-and-runオプションが必要"
          },
          {
            "選択肢": "価格",
            "入手方法": "無料。Apache-2.0、任意の支援あり"
          },
          {
            "選択肢": "Webサイト",
            "入手方法": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            "選択肢": "ソースコード",
            "入手方法": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth)、Apache-2.0"
          }
        ],
        note: "リリースv0.2.9には、約32 MBのWindowsセットアップ、約35 MBの.deb、約121 MBのAppImageが載っており、SHA-256値はリリースページにあります。WindowsではSmart App Controlによってエンジンがブロックされることもあり、対処法はインストールの説明にあります。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**PlinthはNVIDIAのグラフィックスカードを推奨していますが、ドキュメントではAMD、Intel、CPUのみのPCも試せるとしています。macOS版はありません。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "Windows",
            "情報源の記載": "Windows 10または11、x64。現在のユーザー向けにインストール"
          },
          {
            "項目": "Linux",
            "情報源の記載": "x86_64、glibc 2.39以降（Ubuntu 24.04、Debian 13）"
          },
          {
            "項目": "GPU",
            "情報源の記載": "NVIDIA推奨。AMD、Intel、CPUのみも試せる"
          },
          {
            "項目": "macOS",
            "情報源の記載": "現時点では版なし"
          },
          {
            "項目": "ディスク",
            "情報源の記載": "変換は大きい：Basaltで約37 GB、Strataで約25 GB"
          },
          {
            "項目": "インターネット",
            "情報源の記載": "モデルとエンジンのダウンロードに必要"
          },
          {
            "項目": "ライブ音声（ベータ）",
            "情報源の記載": "Windows x64、RTX 40/50、VRAM 8 GB（16 GB推奨）"
          }
        ],
        note: "アプリ内のメモリと速度の数値は推定値です。ドキュメントに最小メモリの数値はなく、必要量は選んだファイルによって変わります。"
      },
      setup: {
        id: "setup",
        title: "Plinthの導入手順",
        content: "**インストールしてモデルを選び、チャットするかアプリを接続します。**",
        numberedItems: [
          "Windows用インストーラー、またはLinux用の.debかAppImageをダウンロードします。",
          "Windowsではリリースページの SHA-256 を照合し、SmartScreenが警告したら「詳細情報」「実行」を選びます。",
          "モデルを検索するか手持ちのファイルを取り込み、判定を確認します。",
          "ダウンロードを承認します。中断しても再開し、ファイルは検証されます。",
          "提案された設定でモデルを起動し、最初のメッセージを送ります。"
        ],
        note: "出典：[README](https://github.com/Scorp1o117/plinth/blob/main/README.md)。"
      },
      localModels: {
        id: "local-models",
        title: "Plinthのローカルモデル",
        content: "**Plinthはローカルのモデルファイルを、必要時にダウンロードする4つのエンジンのいずれかで起動します。**",
        items: [
          "llama.cppはどのグラフィックスカードでも、CPUだけでもGGUFを実行します。",
          "Strata、PolyStrata、Basaltは専用エンジンで、BasaltはRTX 50専用です。",
          "モデルはHugging Faceから取得し、既定ではまずhf-mirror.comを使います。ModelScopeは任意です。",
          "手持ちのフォルダーも取り込め、同じドライブならコピーしません。",
          "出典：[エンジンの説明](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)。"
        ]
      },
      usage: {
        id: "usage",
        title: "Plinthの使い方の例",
        content: "**どのモデルを読み込んでも、アプリは同じローカルアドレスを使えます。**",
        items: [
          "OpenAI互換アプリ：ベースURL `http://127.0.0.1:17870/v1`、キー`plinth`。",
          "Claude Code：`ANTHROPIC_BASE_URL`に`/v1`を除いた同じアドレスを設定します（実験的）。",
          "`plinth hw --json`でハードウェアを表示します。",
          "`plinth run <model.gguf> --json`でスクリプトからモデルを起動します。",
          "出典：[アプリの接続](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Plinthでよくあるミス",
        content: "**インストールとネットワークの説明に基づきます。**",
        items: [
          "Smart App ControlなどのWindowsの方針がエンジンをブロックする（エラー4551）。対処は[インストールの説明](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md)にあります。",
          "Debian 12のようにglibc 2.39より古いLinuxを使う：起動しません。",
          "FUSEなしでAppImageを実行する：`--appimage-extract-and-run`を付けます。",
          "ホスト型のWebアプリをPCに向ける：デスクトップ版を使います。",
          "公衆Wi-FiでLANアクセスを有効にする：既定ではキー不要で、暗号化されません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**開発者によると、Plinthにはテレメトリ、アカウント、クラッシュレポートがなく、ローカルのチャットはどこにも送信されません。** [プライバシーの説明](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md)には接続先が挙げられています。Hugging Face（既定ではまずミラーのhf-mirror.com、次にhuggingface.co。順序は変更可能）、エンジンと更新のためのGitHub、そして自分のAPIキーで設定した外部サービス（各メッセージを確認した後のみ）です。",
          "他の端末との共有は既定でオフです。オンにするとプライベートネットワークのアドレスだけを受け付け、キーを要求しない限り不要で、開発者によれば暗号化されておらず、公開インターネットには決して向けてはいけません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明であり、監査結果ではありません。テレメトリがないことは独立には確認されていません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**NVIDIAカードを持つWindowsまたはLinuxのユーザー。** 大きなダウンロードの前にモデルが収まるかを見たい人、複数のアプリを1つのローカルアドレスにつなぎたい人。",
          "**モデルをよく入れ替える人。** チャットやコーディングのアプリを毎回設定し直したくない人。",
          "**スクリプトやエージェントを使う人。** JSON出力と固定の終了コードを持つコマンドがほしい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "使う前に確認すること",
        items: [
          "**速度と安定性。** ドキュメントによると速度とメモリは推定値です。自分のモデルで確認してください。",
          "**他のGPUとLinux環境。** ドキュメントによるとLinuxはWSL2上のUbuntu 24.04でのみテストされ、AMD、Intel、CUDA 12用のエンジンパッケージはそれらのカードで実行されていません。",
          "**テレメトリなし。** 開発者の説明であり、独立した確認ではありません。",
          "**Macでの利用。** macOS版はないため、Macユーザーは別のツールが必要です。",
          "**新しい機能。** ライブ音声はベータ版で、画像生成は準備中とされています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "プラットフォーム",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / プロプライエタリ",
            "主な違い": "モデルカタログ付きのデスクトップチャットアプリ"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "モデルライブラリ付きのコマンドラインランタイム"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "オープンソースのデスクトップチャットアプリ"
          },
          {
            "アプリ": "[Strata](/ja/power-local-llm/strata-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "Plinthが4つのうちの1つとして挙げる推論エンジン"
          }
        ],
        note: "選ぶ前に、各プロジェクトのページで最新のライセンスとプラットフォームを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "PlinthはMacで動きますか？",
            a: "いいえ。サイトとREADMEによると、現時点でmacOS版はありません。"
          },
          {
            q: "NVIDIAカードは必要ですか？",
            a: "ドキュメントでは推奨されていますが、AMD、Intel、CPUのみのPCも試せるとされており、速度はハードウェア次第です。"
          },
          {
            q: "どのアプリをPlinthにつなげますか？",
            a: "サイトにはCherry Studio、LobeHub、Open WebUI、Chatbox、Cline、Claude Codeの設定手順があり、OpenAI互換サービスを受け付けるアプリならローカルアドレスを使えます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Plinthは頻繁にリリースされている無料のプロジェクトで、モデルの確認、ダウンロード、4つのエンジン、アプリ向けの固定ローカルAPIをWindowsとLinuxの1つのデスクトップアプリにまとめ、プライバシーと共有の設定も文書化しています。一方で、Windowsインストーラーにはコード署名がなく、Mac版はなく、LinuxはWSL2でのみテストされ、専用エンジンは1枚のグラフィックスカードでしか動かしていません。NVIDIAカードを持つWindowsまたはLinuxのユーザーで、ワンクリックの流れを試し、SHA-256を確認できる人に向いています。署名済みインストーラー、Mac版、実証済みのマルチGPU対応が必要な人は、先に代替を検討してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Plinthのサイト](https://plinth.sc117.org/?lang=en)：機能、ダウンロード、動作要件、制限。2027年1月1日に確認。",
          "[GitHubのPlinth](https://github.com/Scorp1o117/plinth)と[README](https://github.com/Scorp1o117/plinth/blob/main/README.ja.md)：インストール手順、エンジン、制限。",
          "[ライセンスファイル](https://github.com/Scorp1o117/plinth/blob/main/LICENSE)：Apache-2.0と著作権者。",
          "[リリースv0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)：公開日とファイル。",
          "ドキュメント：[インストールと既知の制限](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md)、[エンジン](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)、[プライバシーとLAN接続](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md)、[セキュリティポリシー](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — モデルカタログとチャットを備えたデスクトップアプリ。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — モデルライブラリ付きのコマンドラインランタイム。",
          "[Janレビュー](/ja/power-local-llm/jan-review) — オープンソースのデスクトップチャットアプリ。",
          "[Strataレビュー](/ja/power-local-llm/strata-review) — Plinthが起動できるエンジンの1つ。",
          "[ローカルLLMの実行と提供の比較](/ja/power-local-llm/local-llm-run-serve-compared) — ランタイムとサーバーのカテゴリ比較。",
          "[ローカルAIソフトウェアのディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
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
    theme: "Easiest Desktop Apps",
    title: "Plinth Review: verifique e execute modelos locais",
    seoTitle: "Plinth Review: verifique e execute modelos locais",
    intro: "O Plinth 0.2.9 é um app de desktop gratuito da SC117 para Windows e Linux que lê o cabeçalho de um arquivo de modelo, diz se ele cabe no seu PC, baixa, inicia com um de quatro motores e oferece APIs locais compatíveis com OpenAI e Anthropic. Esta análise se baseia no [site oficial](https://plinth.sc117.org/?lang=en), no [repositório do GitHub](https://github.com/Scorp1o117/plinth) e na versão v0.2.9, consultados em 1º de janeiro de 2027.",
    metaDescription: "Plinth é um app gratuito de código aberto para Windows e Linux que verifica se um modelo cabe no seu PC, baixa e o serve aos seus apps por APIs locais.",
    twitterDescription: "Plinth é um app gratuito de código aberto para Windows e Linux que verifica se um modelo cabe no seu PC, baixa e o serve aos seus apps por APIs locais.",
    audience: "Pessoas com um PC Windows ou Linux que querem rodar modelos locais com um clique e conectar apps, e saber o que o instalador, os motores e as opções de compartilhamento significam na prática.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Plinth",
    targetKeywords: [
      "análise plinth",
      "plinth llm local",
      "plinth sc117",
      "plinth vs lm studio",
      "plinth vs ollama",
      "llm local windows com um clique",
      "plinth instalador sem assinatura"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**O Plinth (versão 0.2.9, lançada em 1º de janeiro de 2027) é um app gratuito e de código aberto para Windows e Linux que verifica se um modelo cabe no seu PC, baixa e o oferece aos seus outros apps por APIs locais compatíveis com OpenAI e Anthropic.** **O instalador do Windows não tem assinatura de código, não há versão para macOS e o autor diz que os três motores especializados só rodaram em uma placa de vídeo.**",
    quickAnswerTop: {
      pt: {
        question: "O que devo saber antes de instalar o Plinth?",
        answer: "O ponto forte do Plinth: ele lê o cabeçalho de um arquivo de modelo e diz antes do download se cabe no seu PC. Segundo o autor, o instalador do Windows não tem assinatura de código, então o SmartScreen pode avisar e convém comparar o SHA-256 da página da versão. Não há versão para macOS, o Linux só foi testado no Ubuntu 24.04 dentro do WSL2, e os três motores especializados só rodaram em uma RTX 5070 Ti com um modelo, segundo o README.",
        bullets: [
          "Roda no Windows 10 ou 11 (x64) e no Linux x86_64 com glibc 2.39 ou mais recente; recomenda-se uma placa NVIDIA.",
          "Gratuito e de código aberto sob Apache-2.0; o autor só pede apoio voluntário.",
          "Oferece llama.cpp, Strata, PolyStrata e Basalt como motores, baixados quando necessários.",
          "O autor o descreve como um projeto de uma pessoa sem telemetria."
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
        label: "Antes de instalar o Plinth",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Plinth?",
        anchor: "what-is-plinth"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Plinth",
        anchor: "setup"
      },
      {
        label: "Modelos locais no Plinth",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso do Plinth",
        anchor: "usage"
      },
      {
        label: "Erros comuns com o Plinth",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use"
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
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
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
            text: "O Plinth é um app de desktop gratuito para Windows e Linux que verifica se um modelo cabe no seu PC, baixa, inicia com o motor escolhido e o oferece aos seus outros apps por uma API local."
          },
          {
            type: "plain-terms",
            text: "Você escolhe um modelo, o Plinth compara o cabeçalho do arquivo com sua memória de vídeo, memória e disco, baixa e inicia, e seus apps de chat se conectam a um endereço local fixo mesmo quando você troca de modelo."
          }
        ],
        items: [
          "Manutenção: a v0.2.9 saiu em 1º de janeiro de 2027.",
          "Licença: Apache-2.0; o autor é a SC117, descrita como um projeto de uma pessoa.",
          "Plataformas: Windows 10 ou 11 e Linux x86_64.",
          "Instalação: um instalador do Windows ou um .deb ou AppImage do Linux.",
          "Motores: llama.cpp, Strata, PolyStrata e Basalt, baixados quando necessários e conferidos por valores SHA-256."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no site oficial, no README, na documentação, na licença e na versão v0.2.9, consultados em 1º de janeiro de 2027. O PromptQuorum não instalou nem testou o Plinth."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Plinth",
        content: "**O Plinth é um software jovem com instalador do Windows sem assinatura e motores que o autor só rodou em uma placa de vídeo; confira o SHA-256 e as configurações de compartilhamento antes de depender dele.**",
        items: [
          "O que a instalação rápida não mostra: segundo o [README](https://github.com/Scorp1o117/plinth/blob/main/README.md), o instalador do Windows não tem assinatura de código, não há versão para macOS e o Linux só foi testado no Ubuntu 24.04 dentro do WSL2.",
          "Limite conhecido: segundo as [notas dos motores](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), Strata, PolyStrata e Basalt só rodaram em uma RTX 5070 Ti de 16 GB com um modelo; os pacotes para AMD, Intel e CUDA 12 foram baixados e conferidos, mas nunca rodaram nessas placas.",
          "Compartilhamento: o acesso pela LAN vem desativado; segundo as [notas de privacidade](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md), ao ativá-lo ele não exige chave por padrão e trafega em HTTP sem criptografia, então use apenas em uma rede de confiança.",
          "Alternativas: [LM Studio](/pt/power-local-llm/lm-studio-review), [Ollama](/pt/power-local-llm/ollama-review), [Jan](/pt/power-local-llm/jan-review) ou [Strata](/pt/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "O que é o Plinth?",
        content: [
          "**O Plinth é um app de desktop que encontra um modelo, diz se ele vai rodar neste PC, baixa, inicia e conecta seus apps a ele.** Segundo o [site oficial](https://plinth.sc117.org/?lang=en), ele lê só o início de um arquivo de modelo e o compara com sua memória de vídeo, RAM e disco antes de você baixar dezenas de gigabytes; os números de memória e velocidade são estimativas, e o app diz isso.",
          "Seus apps se conectam a um único endereço local, então trocar o modelo não muda as configurações deles. O [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) cita Cherry Studio, LobeHub, Open WebUI, Chatbox e Cline para o formato OpenAI e Claude Code para o da Anthropic, e um comando `plinth` com saída JSON cobre scripts e assistentes de programação. O [arquivo de licença](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) cita a SC117 como titular dos direitos autorais."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Plinth se instala com um instalador no Windows e com um .deb ou AppImage no Linux; o instalador do Windows não tem assinatura de código.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Windows 10 e 11 (x64)",
            "Como obter": "[Instalador (.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), sem direitos de administrador, sem assinatura de código"
          },
          {
            "Opção": "Linux, Ubuntu 24.04+ e Debian 13+",
            "Como obter": "[Pacote .deb](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); instale com sudo apt install ./<arquivo>"
          },
          {
            "Opção": "Linux, outras distribuições",
            "Como obter": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9); precisa de FUSE ou da opção extract-and-run"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito; Apache-2.0, com apoio voluntário opcional"
          },
          {
            "Opção": "Site",
            "Como obter": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth), Apache-2.0"
          }
        ],
        note: "A versão v0.2.9 lista um instalador de Windows de cerca de 32 MB, um .deb de cerca de 35 MB e um AppImage de cerca de 121 MB, com valores SHA-256 na página da versão. O Windows também pode bloquear um motor pelo Smart App Control; as notas de instalação explicam as opções."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Plinth recomenda uma placa de vídeo NVIDIA, mas a documentação diz que dá para testar AMD, Intel e PCs só com CPU; não há versão para macOS.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Windows",
            "O que dizem as fontes": "Windows 10 ou 11, x64; instala para o usuário atual"
          },
          {
            Item: "Linux",
            "O que dizem as fontes": "x86_64, glibc 2.39 ou mais recente (Ubuntu 24.04, Debian 13)"
          },
          {
            Item: "GPU",
            "O que dizem as fontes": "NVIDIA recomendada; AMD, Intel e só CPU podem ser testados"
          },
          {
            Item: "macOS",
            "O que dizem as fontes": "Sem versão por enquanto"
          },
          {
            Item: "Disco",
            "O que dizem as fontes": "As conversões são grandes: cerca de 37 GB no Basalt, cerca de 25 GB no Strata"
          },
          {
            Item: "Internet",
            "O que dizem as fontes": "Necessária para baixar modelos e motores"
          },
          {
            Item: "Voz ao vivo (beta)",
            "O que dizem as fontes": "Windows x64, RTX 40/50, 8 GB de VRAM (16 recomendados)"
          }
        ],
        note: "Os números de memória e velocidade no app são estimativas. A documentação não dá uma memória mínima; o necessário depende do arquivo escolhido."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Plinth",
        content: "**Instale, escolha um modelo e converse ou conecte um app.**",
        numberedItems: [
          "Baixe o instalador do Windows, ou o .deb ou AppImage para Linux.",
          "No Windows, compare o SHA-256 da página da versão e escolha “Mais informações” e “Executar assim mesmo” se o SmartScreen avisar.",
          "Procure um modelo ou importe um arquivo que já tenha e veja o veredito.",
          "Confirme o download; ele é retomado após interrupção e os arquivos são verificados.",
          "Inicie o modelo com os ajustes sugeridos e envie a primeira mensagem."
        ],
        note: "Fonte: [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais no Plinth",
        content: "**O Plinth inicia arquivos de modelos locais com um de quatro motores, baixados quando necessários.**",
        items: [
          "O llama.cpp roda GGUF em qualquer placa ou só no processador.",
          "Strata, PolyStrata e Basalt são motores especializados; o Basalt é só para RTX 50.",
          "Os modelos vêm do Hugging Face, por padrão primeiro via hf-mirror.com; ModelScope é opcional.",
          "Importe uma pasta que você já tem; no mesmo disco, nada é copiado.",
          "Fonte: [notas dos motores](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso do Plinth",
        content: "**Um único endereço local atende seus apps, seja qual for o modelo carregado.**",
        items: [
          "Apps compatíveis com OpenAI: URL base `http://127.0.0.1:17870/v1`, chave `plinth`.",
          "Claude Code: defina `ANTHROPIC_BASE_URL` com o mesmo endereço sem `/v1` (experimental).",
          "`plinth hw --json` mostra o seu hardware.",
          "`plinth run <model.gguf> --json` inicia um modelo por script.",
          "Fonte: [conectar apps](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns com o Plinth",
        content: "**Vêm das notas de instalação e de rede.**",
        items: [
          "Uma política do Windows como o Smart App Control pode bloquear um motor (erro 4551); as [notas de instalação](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md) trazem as opções.",
          "Usar um Linux com glibc anterior à 2.39, como o Debian 12: a versão não inicia.",
          "Rodar o AppImage sem FUSE: acrescente `--appimage-extract-and-run`.",
          "Apontar um app web hospedado para o seu PC: use a versão de desktop.",
          "Ligar o acesso LAN em Wi-Fi público: por padrão não pede chave e não é criptografado."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O autor diz que o Plinth não tem telemetria, contas nem relatórios de falhas, e que um chat local não é enviado a lugar nenhum.** As [notas de privacidade](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) listam a que ele se conecta: Hugging Face (por padrão primeiro pelo espelho hf-mirror.com e depois huggingface.co; a ordem pode ser mudada), GitHub para motores e atualizações, e qualquer serviço que você configurar com sua própria chave de API, depois de confirmar cada mensagem.",
          "O compartilhamento com outros dispositivos vem desativado; ativado, aceita só endereços de rede privada, não exige chave a menos que você a exija e, segundo o autor, não é criptografado e nunca deve ficar exposto à internet pública."
        ],
        callouts: [
          {
            type: "note",
            text: "Estas são afirmações do autor, não resultados de auditoria; a ausência de telemetria não foi confirmada de forma independente."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de Windows ou Linux com placa NVIDIA** que querem ver se um modelo cabe antes de um download grande e conectar vários apps a um único endereço local.",
          "**Pessoas que trocam de modelo com frequência** e não querem reconfigurar cada app de chat ou de programação.",
          "**Usuários de scripts e agentes** que querem um comando com saída JSON e códigos de saída fixos."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que checar antes de confiar nele",
        items: [
          "**Velocidade e estabilidade.** Segundo a documentação, velocidade e memória são estimativas; confira com o seu modelo.",
          "**Outras GPUs e configurações de Linux.** Segundo a documentação, o Linux só foi testado no Ubuntu 24.04 dentro do WSL2, e os pacotes de motores para AMD, Intel e CUDA 12 nunca rodaram nessas placas.",
          "**Zero telemetria.** É uma afirmação do autor, não uma constatação independente.",
          "**Uso no Mac.** Não há versão para macOS, então quem tem Mac precisa de outra ferramenta.",
          "**Recursos recentes.** A voz ao vivo está em beta e a geração de imagens consta como não pronta."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / Proprietária",
            "Diferença principal": "App de chat de desktop com catálogo de modelos"
          },
          {
            App: "[Ollama](/pt/power-local-llm/ollama-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Diferença principal": "Runtime de linha de comando com biblioteca de modelos"
          },
          {
            App: "[Jan](/pt/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / Apache 2.0",
            "Diferença principal": "App de chat de desktop de código aberto"
          },
          {
            App: "[Strata](/pt/power-local-llm/strata-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Diferença principal": "Motor de inferência que o Plinth lista entre seus quatro"
          }
        ],
        note: "Compare a licença e as plataformas atuais na página de cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Plinth roda em um Mac?",
            a: "Não, por enquanto não há versão para macOS, segundo o site e o README."
          },
          {
            q: "Preciso de uma placa NVIDIA?",
            a: "A documentação recomenda uma, mas diz que dá para testar AMD, Intel e PCs só com CPU, com a velocidade dependendo do hardware."
          },
          {
            q: "Quais apps podem se conectar ao Plinth?",
            a: "O site traz notas de configuração para Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline e Claude Code; qualquer app que aceite um serviço compatível com OpenAI pode usar o endereço local."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Plinth é um projeto gratuito e com lançamentos frequentes que reúne, em um app de desktop para Windows e Linux, a verificação de modelos, o download, quatro motores e uma API local fixa para seus apps, com configurações de privacidade e compartilhamento documentadas. Em contrapartida, o instalador do Windows não tem assinatura de código, não há versão para Mac, o Linux só foi testado no WSL2, os motores especializados rodaram em uma placa de vídeo. Serve para quem tem NVIDIA no Windows ou Linux, quer experimentar um fluxo de um clique e sabe conferir o SHA-256; quem precisa de instalador assinado, versão para Mac ou suporte multi-GPU comprovado deve olhar antes as alternativas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Plinth](https://plinth.sc117.org/?lang=en) — funções, downloads, requisitos e limites, consultado em 1º de janeiro de 2027.",
          "[Plinth no GitHub](https://github.com/Scorp1o117/plinth) e seu [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) — passos de instalação, motores e limites.",
          "[Arquivo de licença](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) — Apache-2.0 e titular dos direitos autorais.",
          "[Versão v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) — data de lançamento e arquivos.",
          "Documentação: [instalação e limites conhecidos](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md), [motores](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), [privacidade e acesso pela LAN](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) e a [política de segurança](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop com catálogo de modelos e chat.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime de linha de comando com biblioteca de modelos.",
          "[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat de desktop de código aberto.",
          "[Análise do Strata](/pt/power-local-llm/strata-review) — um dos motores que o Plinth pode iniciar.",
          "[Rodar e servir LLMs locais: comparativo](/pt/power-local-llm/local-llm-run-serve-compared) — o comparativo da categoria de runtimes e servidores.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Easiest Desktop Apps",
    title: "مراجعة Plinth: فحص النماذج المحلية وتنزيلها وتقديمها",
    seoTitle: "مراجعة Plinth: فحص النماذج المحلية وتنزيلها وتقديمها",
    intro: "Plinth 0.2.9 تطبيق سطح مكتب مجاني من SC117 لنظامي Windows وLinux يقرأ رأس ملف النموذج ويخبرك إن كان سيناسب جهازك، ثم ينزّله ويشغّله بأحد أربعة محركات ويوفّر واجهات برمجة محلية متوافقة مع OpenAI وAnthropic. تستند هذه المراجعة إلى [الموقع الرسمي](https://plinth.sc117.org/?lang=en) و[مستودع GitHub](https://github.com/Scorp1o117/plinth) والإصدار v0.2.9 كما قُرئت في 1 يناير 2027.",
    metaDescription: "Plinth تطبيق مجاني مفتوح المصدر لويندوز ولينكس يفحص ما إذا كان النموذج يناسب حاسوبك، ثم ينزّله ويقدّمه لتطبيقاتك عبر واجهات API محلية.",
    twitterDescription: "Plinth تطبيق مجاني مفتوح المصدر لويندوز ولينكس يفحص ما إذا كان النموذج يناسب حاسوبك، ثم ينزّله ويقدّمه لتطبيقاتك عبر واجهات API محلية.",
    audience: "أصحاب أجهزة Windows أو Linux الذين يريدون تشغيل النماذج المحلية بنقرة واحدة وربط التطبيقات بها، ويريدون معرفة ما يعنيه المثبّت والمحركات وخيارات المشاركة عمليًا.",
    readTime: "قراءة في 6 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Plinth",
    targetKeywords: [
      "مراجعة plinth",
      "plinth نموذج لغوي محلي",
      "plinth sc117",
      "plinth مقابل lm studio",
      "plinth مقابل ollama",
      "نموذج لغوي محلي windows بنقرة واحدة",
      "plinth غير موقع"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth (الإصدار 0.2.9، صدر في 1 يناير 2027) تطبيق مجاني ومفتوح المصدر لنظامي Windows وLinux يتحقق من أن النموذج يناسب جهازك وينزّله ويقدّمه لتطبيقاتك الأخرى عبر واجهات برمجة محلية متوافقة مع OpenAI وAnthropic.** **مثبّت Windows غير موقّع برمجيًا، ولا توجد نسخة macOS، ويقول صانعه إن المحركات الثلاثة المتخصصة لم تُشغَّل إلا على بطاقة رسوميات واحدة.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يجب أن أعرف قبل تثبيت Plinth؟",
        answer: "ميزة Plinth أنه يقرأ رأس ملف النموذج ويخبرك قبل التنزيل إن كان يناسب جهازك. يقول الصانع إن مثبّت Windows بلا توقيع برمجي، فقد يحذّرك SmartScreen ويُستحسن مطابقة قيمة SHA-256 في صفحة الإصدار. لا توجد نسخة macOS، واختُبر Linux على Ubuntu 24.04 داخل WSL2 فقط، ولم تُشغَّل المحركات الثلاثة المتخصصة إلا على RTX 5070 Ti واحدة بنموذج واحد بحسب README.",
        bullets: [
          "يعمل على Windows 10 أو 11 (x64) وعلى Linux x86_64 مع glibc 2.39 أو أحدث؛ وتُوصى بطاقة NVIDIA.",
          "مجاني ومفتوح المصدر بترخيص Apache-2.0؛ ولا يطلب الصانع إلا دعمًا طوعيًا.",
          "يوفّر llama.cpp وStrata وPolyStrata وBasalt كمحركات تُنزَّل عند الحاجة.",
          "يصفه الصانع بأنه مشروع شخص واحد بلا قياس عن بُعد."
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
        label: "قبل تثبيت Plinth",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Plinth؟",
        anchor: "what-is-plinth"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "طريقة تثبيت Plinth",
        anchor: "setup"
      },
      {
        label: "النماذج المحلية في Plinth",
        anchor: "local-models"
      },
      {
        label: "أمثلة على استخدام Plinth",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة مع Plinth",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use"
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
            text: "Plinth تطبيق سطح مكتب مجاني لنظامي Windows وLinux يتحقق من أن النموذج يناسب جهازك وينزّله ويشغّله بالمحرك المختار ويقدّمه لتطبيقاتك الأخرى عبر واجهة برمجة محلية."
          },
          {
            type: "plain-terms",
            text: "تختار نموذجًا، فيقارن Plinth رأس الملف بذاكرة الفيديو والذاكرة والقرص لديك، ثم ينزّله ويشغّله، وتتصل تطبيقات الدردشة بعنوان محلي ثابت حتى لو بدّلت النموذج."
          }
        ],
        items: [
          "الصيانة: صدر v0.2.9 في 1 يناير 2027.",
          "الترخيص: Apache-2.0؛ والصانع هو SC117 ويُوصف المشروع بأنه مشروع شخص واحد.",
          "المنصات: Windows 10 أو 11 وLinux x86_64.",
          "التثبيت: برنامج تثبيت لـ Windows أو حزمة .deb أو AppImage لـ Linux.",
          "المحركات: llama.cpp وStrata وPolyStrata وBasalt، تُنزَّل عند الحاجة وتُفحص بقيم SHA-256."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى الموقع الرسمي وREADME والتوثيق والترخيص والإصدار v0.2.9 كما قُرئت في 1 يناير 2027. لم تثبّت PromptQuorum أداة Plinth ولم تختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Plinth",
        content: "**Plinth برنامج حديث بمثبّت Windows غير موقّع ومحركات لم يشغّلها الصانع إلا على بطاقة رسوميات واحدة؛ تحقق من SHA-256 وراجع إعدادات المشاركة قبل الاعتماد عليه.**",
        items: [
          "ما لا يظهره التثبيت السريع: بحسب [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)، مثبّت Windows بلا توقيع برمجي، ولا توجد نسخة macOS، واختُبر Linux على Ubuntu 24.04 داخل WSL2 فقط.",
          "حد معروف: بحسب [ملاحظات المحركات](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)، لم تُشغَّل Strata وPolyStrata وBasalt إلا على RTX 5070 Ti بذاكرة 16 غيغابايت وبنموذج واحد؛ ونُزّلت حزم AMD وIntel وCUDA 12 وفُحصت لكنها لم تُشغَّل قط على تلك البطاقات.",
          "المشاركة: الوصول عبر الشبكة المحلية معطّل افتراضيًا؛ وبحسب [ملاحظات الخصوصية](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md)، لا يطلب مفتاحًا افتراضيًا عند تفعيله ويعمل عبر HTTP غير مشفّر، فاستخدمه في شبكة موثوقة فقط.",
          "البدائل: [LM Studio](/ar/power-local-llm/lm-studio-review) أو [Ollama](/ar/power-local-llm/ollama-review) أو [Jan](/ar/power-local-llm/jan-review) أو [Strata](/ar/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "ما هو Plinth؟",
        content: [
          "**Plinth تطبيق سطح مكتب يجد النموذج ويخبرك إن كان سيعمل على هذا الجهاز، ثم ينزّله ويشغّله ويربط تطبيقاتك به.** بحسب [الموقع الرسمي](https://plinth.sc117.org/?lang=en)، يقرأ بداية ملف النموذج فقط ويقارنها بذاكرة الفيديو والذاكرة العشوائية والقرص قبل أن تنزّل عشرات الغيغابايتات؛ وأرقام الذاكرة والسرعة تقديرية، ويذكر التطبيق ذلك.",
          "تتصل تطبيقاتك بعنوان محلي واحد، فلا يغيّر تبديل النموذج إعداداتها. يذكر [README](https://github.com/Scorp1o117/plinth/blob/main/README.md) تطبيقات Cherry Studio وLobeHub وOpen WebUI وChatbox وCline لصيغة OpenAI، وClaude Code لصيغة Anthropic، ويغطي أمر `plinth` بمخرجات JSON السكربتات ومساعدي البرمجة. ويسمّي [ملف الترخيص](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) شركة SC117 صاحبة حقوق النشر."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُثبَّت Plinth ببرنامج تثبيت على Windows وبحزمة .deb أو AppImage على Linux؛ مثبّت Windows بلا توقيع برمجي.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "Windows 10 و11 (x64)",
            "طريقة الحصول عليه": "[برنامج التثبيت (.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)، بلا صلاحيات مسؤول، بلا توقيع برمجي"
          },
          {
            "الخيار": "Linux، Ubuntu 24.04+ وDebian 13+",
            "طريقة الحصول عليه": "[حزمة .deb](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)؛ تُثبَّت بالأمر sudo apt install ./<الملف>"
          },
          {
            "الخيار": "Linux، توزيعات أخرى",
            "طريقة الحصول عليه": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)؛ يحتاج FUSE أو خيار extract-and-run"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني؛ Apache-2.0، مع دعم طوعي اختياري"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth)، Apache-2.0"
          }
        ],
        note: "يسرد الإصدار v0.2.9 برنامج تثبيت لـ Windows بحجم نحو 32 ميغابايت وحزمة .deb بنحو 35 ميغابايت وAppImage بنحو 121 ميغابايت، مع قيم SHA-256 في صفحة الإصدار. وقد يحجب Windows محركًا عبر Smart App Control؛ وتشرح ملاحظات التثبيت الخيارات."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يوصي Plinth ببطاقة رسوميات NVIDIA، لكن التوثيق يقول إن بالإمكان تجربة AMD وIntel والأجهزة بمعالج فقط؛ ولا توجد نسخة macOS.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو 11، x64؛ يُثبَّت للمستخدم الحالي"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "x86_64، glibc 2.39 أو أحدث (Ubuntu 24.04، Debian 13)"
          },
          {
            "البند": "وحدة الرسوميات",
            "ما تقوله المصادر": "يُوصى بـ NVIDIA؛ ويمكن تجربة AMD وIntel والمعالج فقط"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "لا توجد نسخة حاليًا"
          },
          {
            "البند": "القرص",
            "ما تقوله المصادر": "التحويلات كبيرة: نحو 37 غيغابايت في Basalt ونحو 25 غيغابايت في Strata"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "مطلوب لتنزيل النماذج والمحركات"
          },
          {
            "البند": "الصوت المباشر (تجريبي)",
            "ما تقوله المصادر": "Windows x64 وRTX 40/50 و8 GB من VRAM (يُنصح بـ16)"
          }
        ],
        note: "أرقام الذاكرة والسرعة في التطبيق تقديرية. ولا يذكر التوثيق حدًا أدنى للذاكرة؛ فما يحتاجه النموذج يعتمد على الملف الذي تختاره."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Plinth",
        content: "**ثبّت، اختر نموذجاً، ثم حادثه أو صِل تطبيقاً.**",
        numberedItems: [
          "نزّل برنامج التثبيت لـ Windows أو حزمة .deb أو AppImage لـ Linux.",
          "على Windows قارن قيمة SHA-256 في صفحة الإصدار، ثم اختر مزيداً من المعلومات والتشغيل على أي حال إن حذّرك SmartScreen.",
          "ابحث عن نموذج أو استورد ملفاً لديك واطلع على حكم الملاءمة.",
          "أكّد التنزيل؛ يُستأنف بعد الانقطاع وتُفحص الملفات.",
          "شغّل النموذج بالإعدادات المقترحة وأرسل أول رسالة."
        ],
        note: "المصدر: [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية في Plinth",
        content: "**يشغّل Plinth ملفات النماذج المحلية بأحد أربعة محركات تُنزَّل عند الحاجة.**",
        items: [
          "يشغّل llama.cpp ملفات GGUF على أي بطاقة أو بالمعالج وحده.",
          "Strata وPolyStrata وBasalt محركات متخصصة، وBasalt لبطاقات RTX 50 فقط.",
          "تأتي النماذج من Hugging Face، عبر hf-mirror.com أولاً افتراضياً، وModelScope اختياري.",
          "استورد مجلداً لديك؛ لا يُنسخ إن كان على القرص نفسه.",
          "المصدر: [ملاحظات المحركات](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على استخدام Plinth",
        content: "**عنوان محلي واحد يخدم تطبيقاتك مهما كان النموذج المحمّل.**",
        items: [
          "التطبيقات المتوافقة مع OpenAI: العنوان `http://127.0.0.1:17870/v1` والمفتاح `plinth`.",
          "Claude Code: اضبط `ANTHROPIC_BASE_URL` على العنوان نفسه دون `/v1` (تجريبي).",
          "يعرض `plinth hw --json` عتادك.",
          "يشغّل `plinth run <model.gguf> --json` نموذجاً من سكربت.",
          "المصدر: [ربط التطبيقات](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة مع Plinth",
        content: "**مصدرها ملاحظات التثبيت والشبكة.**",
        items: [
          "قد تحجب سياسة في Windows مثل Smart App Control محركاً (الخطأ 4551)؛ والخيارات في [ملاحظات التثبيت](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md).",
          "استخدام Linux بإصدار glibc أقدم من 2.39 مثل Debian 12: لن يعمل.",
          "تشغيل AppImage دون FUSE: أضف `--appimage-extract-and-run`.",
          "توجيه تطبيق ويب مستضاف إلى جهازك: استخدم نسخته المكتبية.",
          "تفعيل الوصول عبر الشبكة المحلية على Wi-Fi عام: لا يطلب مفتاحاً افتراضياً وغير مشفّر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول الصانع إن Plinth بلا قياس عن بُعد ولا حسابات ولا تقارير أعطال، وإن الدردشة المحلية لا تُرسل إلى أي مكان.** تسرد [ملاحظات الخصوصية](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) ما يتصل به: Hugging Face (افتراضيًا عبر المرآة hf-mirror.com أولًا ثم huggingface.co؛ والترتيب قابل للتغيير)، وGitHub للمحركات والتحديثات، وأي خدمة تُعدّها بمفتاح API الخاص بك بعد أن تؤكد كل رسالة.",
          "المشاركة مع أجهزة أخرى معطّلة افتراضيًا؛ وعند تفعيلها تقبل عناوين الشبكة الخاصة فقط ولا تتطلب مفتاحًا ما لم تطلبه، ويقول الصانع إنها غير مشفّرة ويجب ألا تُعرَّض للإنترنت العام أبدًا."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال الصانع لا نتائج تدقيق، وانعدام القياس عن بُعد غير مؤكَّد بشكل مستقل."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Windows أو Linux ببطاقة NVIDIA** الذين يريدون معرفة ما إذا كان النموذج يناسب جهازهم قبل تنزيل كبير وربط عدة تطبيقات بعنوان محلي واحد.",
          "**من يبدّلون النماذج كثيرًا** ولا يريدون إعادة ضبط كل تطبيق دردشة أو برمجة.",
          "**مستخدمو السكربتات والوكلاء** الذين يريدون أمرًا بمخرجات JSON ورموز خروج ثابتة."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "تحقّق قبل الاعتماد عليه",
        items: [
          "**السرعة والاستقرار.** بحسب التوثيق، السرعة والذاكرة تقديرية؛ تحقق منهما بنموذجك.",
          "**بطاقات رسوميات أخرى وإعدادات Linux.** بحسب التوثيق، اختُبر Linux على Ubuntu 24.04 داخل WSL2 فقط، ولم تُشغَّل حزم المحركات الخاصة بـ AMD وIntel وCUDA 12 قط على تلك البطاقات.",
          "**انعدام القياس عن بُعد.** هذا قول الصانع لا تحقق مستقل.",
          "**الاستخدام على Mac.** لا توجد نسخة macOS، فيحتاج أصحاب Mac إلى أداة أخرى.",
          "**ميزات أحدث.** الصوت المباشر نسخة تجريبية، وتوليد الصور مدرج على أنه غير جاهز."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق دردشة سطح مكتب مع فهرس نماذج"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "بيئة تشغيل بسطر أوامر مع مكتبة نماذج"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الرئيسي": "تطبيق دردشة سطح مكتب مفتوح المصدر"
          },
          {
            "التطبيق": "[Strata](/ar/power-local-llm/strata-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "محرك استدلال يدرجه Plinth ضمن أربعة محركات"
          }
        ],
        note: "قارن الترخيص والمنصات الحالية في صفحة كل مشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Plinth على Mac؟",
            a: "لا، لا توجد نسخة macOS حاليًا بحسب الموقع وREADME."
          },
          {
            q: "هل أحتاج إلى بطاقة NVIDIA؟",
            a: "يوصي التوثيق بها، لكنه يقول إن بالإمكان تجربة AMD وIntel والأجهزة بمعالج فقط، وتعتمد السرعة على العتاد."
          },
          {
            q: "ما التطبيقات التي يمكنها الاتصال بـ Plinth؟",
            a: "يقدّم الموقع ملاحظات إعداد لـ Cherry Studio وLobeHub وOpen WebUI وChatbox وCline وClaude Code؛ ويمكن لأي تطبيق يقبل خدمة متوافقة مع OpenAI أن يستخدم العنوان المحلي."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Plinth مشروع مجاني بإصدارات متتابعة يجمع فحص النماذج والتنزيل وأربعة محركات وواجهة برمجة محلية ثابتة لتطبيقاتك في تطبيق سطح مكتب واحد لنظامي Windows وLinux، مع إعدادات خصوصية ومشاركة موثّقة. في المقابل، مثبّت Windows بلا توقيع برمجي، ولا توجد نسخة Mac، واختُبر Linux على WSL2 فقط، وشُغّلت المحركات المتخصصة على بطاقة رسوميات واحدة. يناسب أصحاب NVIDIA على Windows أو Linux ممن يريدون تجربة مسار بنقرة واحدة ويستطيعون التحقق من SHA-256؛ ومن يحتاج مثبّتًا موقّعًا أو نسخة Mac أو دعمًا مثبتًا لعدة بطاقات رسوميات فعليه النظر في البدائل أولًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Plinth](https://plinth.sc117.org/?lang=en) — الميزات والتنزيلات والمتطلبات والحدود، قُرئت في 1 يناير 2027.",
          "[Plinth على GitHub](https://github.com/Scorp1o117/plinth) و[README](https://github.com/Scorp1o117/plinth/blob/main/README.md) — خطوات التثبيت والمحركات والحدود.",
          "[ملف الترخيص](https://github.com/Scorp1o117/plinth/blob/main/LICENSE) — Apache-2.0 وصاحب حقوق النشر.",
          "[الإصدار v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9) — تاريخ الصدور والملفات.",
          "التوثيق: [التثبيت والحدود المعروفة](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md) و[المحركات](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md) و[الخصوصية والوصول عبر الشبكة المحلية](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md) و[سياسة الأمان](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب مع فهرس نماذج ودردشة.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل بسطر أوامر مع مكتبة نماذج.",
          "[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة سطح مكتب مفتوح المصدر.",
          "[مراجعة Strata](/ar/power-local-llm/strata-review) — أحد المحركات التي يستطيع Plinth تشغيلها.",
          "[مقارنة تشغيل النماذج المحلية وتقديمها](/ar/power-local-llm/local-llm-run-serve-compared) — مقارنة فئة بيئات التشغيل والخوادم.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Easiest Desktop Apps",
    title: "Plinth 评测：检查、下载并提供本地 AI 模型",
    seoTitle: "Plinth 评测：检查、下载并提供本地 AI 模型",
    intro: "Plinth 0.2.9 是 SC117 开发的免费 Windows 和 Linux 桌面应用，会读取模型文件的头部判断你的电脑能不能跑，然后下载、用四种引擎之一启动，并提供兼容 OpenAI 和 Anthropic 的本地 API。本评测依据[官方网站](https://plinth.sc117.org/)、[GitHub 仓库](https://github.com/Scorp1o117/plinth)和 v0.2.9 版本，阅读日期为 2027 年 1 月 1 日。",
    metaDescription: "Plinth 是适用于 Windows 和 Linux 的免费开源应用，可检查模型是否适合你的电脑，下载后通过本地 API 提供给其他应用。",
    twitterDescription: "Plinth 是适用于 Windows 和 Linux 的免费开源应用，可检查模型是否适合你的电脑，下载后通过本地 API 提供给其他应用。",
    audience: "想在 Windows 或 Linux 电脑上一键运行本地模型并接入应用的人，以及想了解安装包、引擎和共享选项在实际中意味着什么的人。",
    readTime: "阅读约 6 分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Plinth 评测",
    targetKeywords: [
      "plinth 评测",
      "plinth 本地大模型",
      "plinth sc117",
      "plinth 对比 lm studio",
      "plinth 对比 ollama",
      "windows 一键本地大模型",
      "plinth 未签名"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth（版本 0.2.9，2027 年 1 月 1 日发布）是一款免费开源的 Windows 和 Linux 应用，会判断模型能否在你的电脑上运行，下载后通过兼容 OpenAI 和 Anthropic 的本地 API 提供给你的其他应用。** **其 Windows 安装包没有代码签名，没有 macOS 版，开发者称三个专用引擎只在一块显卡上跑过。**",
    quickAnswerTop: {
      zh: {
        question: "安装 Plinth 之前我应该知道什么？",
        answer: "Plinth 的长处是读取模型文件头部，在下载前告诉你电脑能不能跑。开发者称 Windows 安装包没有代码签名，因此 SmartScreen 可能提示警告，建议核对发布页上的 SHA-256。没有 macOS 版，Linux 只在 WSL2 的 Ubuntu 24.04 上测过，据 README，三个专用引擎只在一块 RTX 5070 Ti 上用一个模型跑过。",
        bullets: [
          "可在 Windows 10 或 11（x64）和 glibc 2.39 或更新的 Linux x86_64 上运行，推荐 NVIDIA 显卡。",
          "免费开源，采用 Apache-2.0；开发者只请求自愿支持。",
          "提供 llama.cpp、Strata、PolyStrata 和 Basalt 四种引擎，按需下载。",
          "开发者称这是个人项目且零遥测。"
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
        label: "安装 Plinth 之前",
        anchor: "before-you-install"
      },
      {
        label: "Plinth 是什么？",
        anchor: "what-is-plinth"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "Plinth 部署步骤",
        anchor: "setup"
      },
      {
        label: "Plinth 的本地模型",
        anchor: "local-models"
      },
      {
        label: "Plinth 使用示例",
        anchor: "usage"
      },
      {
        label: "Plinth 常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "我们无法核实的内容",
        anchor: "who-should-not-use"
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
        label: "资料来源",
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
            text: "Plinth 是一款免费的 Windows 和 Linux 桌面应用，会判断模型能否在你的电脑上运行，下载后用所选引擎启动，并通过本地 API 提供给你的其他应用。"
          },
          {
            type: "plain-terms",
            text: "你选一个模型，Plinth 把文件头与你的显存、内存和磁盘对照，然后下载并启动；你的聊天应用连接到一个固定的本地地址，换模型时也不用改设置。"
          }
        ],
        items: [
          "维护：v0.2.9 于 2027 年 1 月 1 日发布。",
          "许可证：Apache-2.0；开发者为 SC117，被描述为个人项目。",
          "平台：Windows 10 或 11 和 Linux x86_64。",
          "安装：Windows 安装程序，或 Linux 的 .deb 或 AppImage。",
          "引擎：llama.cpp、Strata、PolyStrata 和 Basalt，按需下载并用 SHA-256 值校验。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据官方网站、README、文档、许可证和 v0.2.9 版本，阅读日期为 2027 年 1 月 1 日。PromptQuorum 没有安装或实测 Plinth。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Plinth 之前",
        content: "**Plinth 是较新的软件，Windows 安装包未签名，引擎也只在一块显卡上被开发者运行过；依赖它之前，先核对 SHA-256 并查看共享设置。**",
        items: [
          "快速安装看不到的内容：据 [README](https://github.com/Scorp1o117/plinth/blob/main/README.zh-CN.md)，Windows 安装包没有代码签名，没有 macOS 版，Linux 只在 WSL2 的 Ubuntu 24.04 上测过。",
          "已知限制：据[引擎说明](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.zh-CN.md)，Strata、PolyStrata 和 Basalt 只在一块 16 GB 的 RTX 5070 Ti 上用一个模型跑过；AMD、Intel 和 CUDA 12 的软件包只下载并校验过，从未在这些显卡上运行。",
          "共享：局域网访问默认关闭；据[隐私说明](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.zh-CN.md)，开启后默认不要求密钥，且通过未加密的 HTTP 传输，因此只应在可信网络中使用。",
          "替代方案：[LM Studio](/zh/power-local-llm/lm-studio-review)、[Ollama](/zh/power-local-llm/ollama-review)、[Jan](/zh/power-local-llm/jan-review)或[Strata](/zh/power-local-llm/strata-review)。"
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "Plinth 是什么？",
        content: [
          "**Plinth 是一款桌面应用，会找到模型，判断它能否在这台电脑上运行，下载并启动，再把你的应用连接上去。** 据[官方网站](https://plinth.sc117.org/)，它在你下载几十 GB 之前只读取模型文件的开头，并与你的显存、内存和磁盘对照；内存和速度数值是估算，应用也会这样标明。",
          "你的应用只连接一个本地地址，所以换模型不会改变它们的设置。[README](https://github.com/Scorp1o117/plinth/blob/main/README.zh-CN.md) 列出了使用 OpenAI 格式的 Cherry Studio、LobeHub、Open WebUI、Chatbox 和 Cline，以及使用 Anthropic 格式的 Claude Code；带 JSON 输出的 `plinth` 命令则适用于脚本和编程助手。[许可证文件](https://github.com/Scorp1o117/plinth/blob/main/LICENSE)署名 SC117 为版权持有者。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Plinth 在 Windows 上用安装程序，在 Linux 上用 .deb 或 AppImage；Windows 安装包没有代码签名。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "Windows 10 和 11（x64）",
            "获取方式": "[安装程序（.exe）](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)，无需管理员权限，无代码签名"
          },
          {
            "选项": "Linux，Ubuntu 24.04+ 和 Debian 13+",
            "获取方式": "[.deb 软件包](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)；用 sudo apt install ./<文件> 安装"
          },
          {
            "选项": "Linux，其他发行版",
            "获取方式": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)；需要 FUSE 或 extract-and-run 参数"
          },
          {
            "选项": "价格",
            "获取方式": "免费；Apache-2.0，可自愿支持"
          },
          {
            "选项": "网站",
            "获取方式": "[plinth.sc117.org](https://plinth.sc117.org/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth)，Apache-2.0"
          }
        ],
        note: "v0.2.9 版本列出约 32 MB 的 Windows 安装程序、约 35 MB 的 .deb 和约 121 MB 的 AppImage，SHA-256 值在发布页上。Windows 还可能通过 Smart App Control 拦截引擎；安装说明介绍了处理办法。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**Plinth 推荐 NVIDIA 显卡，但文档称 AMD、Intel 和纯 CPU 的电脑也可以尝试；没有 macOS 版。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "Windows",
            "来源的说法": "Windows 10 或 11，x64；为当前用户安装"
          },
          {
            "项目": "Linux",
            "来源的说法": "x86_64，glibc 2.39 或更新（Ubuntu 24.04、Debian 13）"
          },
          {
            "项目": "GPU",
            "来源的说法": "推荐 NVIDIA；AMD、Intel 和纯 CPU 可尝试"
          },
          {
            "项目": "macOS",
            "来源的说法": "暂时没有"
          },
          {
            "项目": "磁盘",
            "来源的说法": "转换占用很大：Basalt 约 37 GB，Strata 约 25 GB"
          },
          {
            "项目": "互联网",
            "来源的说法": "下载模型和引擎时需要"
          },
          {
            "项目": "实时语音（测试版）",
            "来源的说法": "Windows x64，RTX 40/50，8 GB 显存（建议 16 GB）"
          }
        ],
        note: "应用中的内存和速度数值是估算。文档没有给出最低内存数值；模型需要多少取决于你选择的文件。"
      },
      setup: {
        id: "setup",
        title: "Plinth 部署步骤",
        content: "**安装、挑选模型，然后聊天或接入应用。**",
        numberedItems: [
          "下载 Windows 安装程序，或 Linux 的 .deb 或 AppImage。",
          "在 Windows 上核对发布页的 SHA-256，若 SmartScreen 提示则选“更多信息”和“仍要运行”。",
          "搜索模型或导入已有文件，查看能否运行的判断。",
          "确认下载；中断后会续传，文件会校验。",
          "用建议设置启动模型，发送第一条消息。"
        ],
        note: "来源：[README](https://github.com/Scorp1o117/plinth/blob/main/README.md)。"
      },
      localModels: {
        id: "local-models",
        title: "Plinth 的本地模型",
        content: "**Plinth 用按需下载的四种引擎之一启动本地模型文件。**",
        items: [
          "llama.cpp 可在任意显卡或仅用处理器运行 GGUF。",
          "Strata、PolyStrata 和 Basalt 是专用引擎；Basalt 仅支持 RTX 50。",
          "模型来自 Hugging Face，默认先经 hf-mirror.com；也可选用 ModelScope。",
          "可导入已有文件夹，同一磁盘上不复制。",
          "来源：[引擎说明](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)。"
        ]
      },
      usage: {
        id: "usage",
        title: "Plinth 使用示例",
        content: "**无论加载哪个模型，应用都使用同一个本地地址。**",
        items: [
          "兼容 OpenAI 的应用：基础地址 `http://127.0.0.1:17870/v1`，密钥 `plinth`。",
          "Claude Code：把 `ANTHROPIC_BASE_URL` 设为不带 `/v1` 的同一地址（实验性）。",
          "`plinth hw --json` 查看硬件。",
          "`plinth run <model.gguf> --json` 用脚本启动模型。",
          "来源：[接入应用](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Plinth 常见错误",
        content: "**以下来自安装和网络说明。**",
        items: [
          "Smart App Control 等 Windows 策略可能拦截引擎（错误 4551），处理办法见[安装说明](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md)。",
          "使用 glibc 低于 2.39 的 Linux，如 Debian 12：无法运行。",
          "没有 FUSE 时运行 AppImage：加上 `--appimage-extract-and-run`。",
          "让网页版应用连接本机地址：请改用桌面版。",
          "在公共 Wi-Fi 开启局域网访问：默认不需要密钥且不加密。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**开发者称 Plinth 没有遥测、账号和崩溃报告，本地聊天不会发送到任何地方。** [隐私说明](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.zh-CN.md)列出了它会连接的对象：Hugging Face（默认先走镜像 hf-mirror.com，再走 huggingface.co；顺序可改）、用于引擎和更新的 GitHub，以及你用自己的 API 密钥设置的服务，并且在你确认每条消息之后才会发送。",
          "与其他设备共享默认关闭；开启后只接受私有网络地址，除非你要求否则不需要密钥，开发者称它没有加密，绝不能暴露到公共互联网。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是开发者的说法，不是审计结果，“零遥测”没有得到独立证实。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**使用 NVIDIA 显卡的 Windows 或 Linux 用户**，想在大文件下载前先看模型能否装下，并把多个应用接到同一个本地地址。",
          "**经常换模型的人**，不想每次都重新配置聊天或编程应用。",
          "**使用脚本和智能体的用户**，想要带 JSON 输出和固定退出码的命令。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "使用前请确认",
        items: [
          "**速度与稳定性。** 据文档，速度和内存是估算，请用自己的模型确认。",
          "**其他显卡和 Linux 环境。** 据文档，Linux 只在 WSL2 的 Ubuntu 24.04 上测过，AMD、Intel 和 CUDA 12 的引擎包从未在这些显卡上运行。",
          "**零遥测。** 这是开发者的说法，并非独立核实。",
          "**在 Mac 上使用。** 没有 macOS 版，Mac 用户需要别的工具。",
          "**较新的功能。** 实时语音为测试版，图片生成被列为尚未就绪。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "带模型目录的桌面聊天应用"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带模型库的命令行运行时"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "开源桌面聊天应用"
          },
          {
            "应用": "[Strata](/zh/power-local-llm/strata-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "Plinth 列为四种之一的推理引擎"
          }
        ],
        note: "选择前请在各项目页面核对当前的许可证和平台；"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Plinth 能在 Mac 上运行吗？",
            a: "不能，据网站和 README，目前没有 macOS 版。"
          },
          {
            q: "我需要 NVIDIA 显卡吗？",
            a: "文档推荐使用，但称 AMD、Intel 和纯 CPU 的电脑也可以尝试，速度取决于硬件。"
          },
          {
            q: "哪些应用可以连接 Plinth？",
            a: "网站为 Cherry Studio、LobeHub、Open WebUI、Chatbox、Cline 和 Claude Code 提供了设置说明；任何接受 OpenAI 兼容服务的应用都可以使用这个本地地址。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Plinth 是一个发布频繁的免费项目，把模型检查、下载、四种引擎和给应用使用的固定本地 API 整合进一个 Windows 和 Linux 桌面应用，并记录了隐私和共享设置。另一方面，Windows 安装包没有代码签名，没有 Mac 版，Linux 只在 WSL2 上测过，专用引擎只在一块显卡上跑过。它适合使用 NVIDIA 显卡的 Windows 或 Linux 用户，愿意尝试一键流程并能核对 SHA-256；需要已签名安装包、Mac 版或经证实的多显卡支持的人，应先看看替代方案。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Plinth 网站](https://plinth.sc117.org/)：功能、下载、系统要求和限制，阅读日期为 2027 年 1 月 1 日。",
          "[GitHub 上的 Plinth](https://github.com/Scorp1o117/plinth)及其 [README](https://github.com/Scorp1o117/plinth/blob/main/README.zh-CN.md)：安装步骤、引擎和限制。",
          "[许可证文件](https://github.com/Scorp1o117/plinth/blob/main/LICENSE)：Apache-2.0 和版权持有者。",
          "[v0.2.9 版本](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9)：发布日期和文件。",
          "文档：[安装与已知限制](https://github.com/Scorp1o117/plinth/blob/main/docs/install.zh-CN.md)、[引擎](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.zh-CN.md)、[隐私与局域网访问](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.zh-CN.md)以及[安全政策](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 带模型目录和聊天的桌面应用。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 带模型库的命令行运行时。",
          "[Jan 评测](/zh/power-local-llm/jan-review) — 开源桌面聊天应用。",
          "[Strata 评测](/zh/power-local-llm/strata-review) — Plinth 可启动的引擎之一。",
          "[本地大模型运行与服务对比](/zh/power-local-llm/local-llm-run-serve-compared) — 运行时与服务器类别的对比。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    theme: "Easiest Desktop Apps",
    title: "Plinth 리뷰: 로컬 모델 확인·다운로드·API 제공",
    seoTitle: "Plinth 리뷰: 로컬 모델 확인·다운로드·API 제공",
    intro: "Plinth 0.2.9은 SC117이 만든 Windows와 Linux용 무료 데스크톱 앱으로, 모델 파일의 앞부분을 읽어 내 PC에서 돌아가는지 알려 주고, 내려받아 네 가지 엔진 중 하나로 실행하며, OpenAI와 Anthropic 형식의 로컬 API를 제공합니다. 이 리뷰는 [공식 사이트](https://plinth.sc117.org/?lang=en), [GitHub 저장소](https://github.com/Scorp1o117/plinth), v0.2.9 릴리스를 2027년 1월 1일에 확인한 내용을 바탕으로 합니다.",
    metaDescription: "Plinth는 Windows와 Linux용 무료 오픈소스 앱으로, 모델이 내 PC에 맞는지 확인하고 내려받아 로컬 API로 다른 앱에 제공합니다.",
    twitterDescription: "Plinth는 Windows와 Linux용 무료 오픈소스 앱으로, 모델이 내 PC에 맞는지 확인하고 내려받아 로컬 API로 다른 앱에 제공합니다.",
    audience: "Windows 또는 Linux PC에서 원클릭으로 로컬 모델을 돌리고 앱을 연결하려는 사람, 그리고 설치 파일, 엔진, 공유 옵션이 실제로 무엇을 뜻하는지 알고 싶은 사람.",
    readTime: "읽는 시간 약 6분",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Plinth 리뷰",
    targetKeywords: [
      "plinth 리뷰",
      "plinth 로컬 llm",
      "plinth sc117",
      "plinth lm studio 비교",
      "plinth ollama 비교",
      "윈도우 원클릭 로컬 llm",
      "plinth 서명 없음"
    ],
    current_models_mentioned: [
      "Qwen",
      "Gemma",
      "GGUF models"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Plinth(버전 0.2.9, 2027년 1월 1일 출시)는 모델이 내 PC에 맞는지 확인하고 내려받아 OpenAI와 Anthropic 형식의 로컬 API로 다른 앱에 제공하는 무료 오픈소스 Windows·Linux 앱입니다.** **Windows 설치 파일에는 코드 서명이 없고 macOS 버전은 없으며, 개발자는 세 가지 전용 엔진을 그래픽카드 한 장에서만 실행해 봤다고 말합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Plinth를 설치하기 전에 무엇을 알아야 하나요?",
        answer: "Plinth의 강점은 모델 파일 앞부분을 읽어 내려받기 전에 내 PC에 맞는지 알려 주는 것입니다. 개발자에 따르면 Windows 설치 파일에는 코드 서명이 없어 SmartScreen이 경고할 수 있으므로 릴리스 페이지의 SHA-256을 비교하라고 합니다. macOS 버전은 없고, Linux는 WSL2의 Ubuntu 24.04에서만 테스트되었으며, README에 따르면 세 가지 전용 엔진은 RTX 5070 Ti 한 장에서 모델 하나로만 실행되었습니다.",
        bullets: [
          "Windows 10 또는 11(x64)과 glibc 2.39 이상의 Linux x86_64에서 실행되며 NVIDIA 카드가 권장됩니다.",
          "Apache-2.0 무료 오픈소스이며 개발자는 자발적인 후원만 요청합니다.",
          "엔진으로 llama.cpp, Strata, PolyStrata, Basalt를 제공하며 필요할 때 내려받습니다.",
          "개발자는 1인 프로젝트이며 텔레메트리가 없다고 설명합니다."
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
        label: "Plinth 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Plinth란?",
        anchor: "what-is-plinth"
      },
      {
        label: "구하는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "Plinth 설치 방법",
        anchor: "setup"
      },
      {
        label: "Plinth의 로컬 모델",
        anchor: "local-models"
      },
      {
        label: "Plinth 사용 예",
        anchor: "usage"
      },
      {
        label: "Plinth의 흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 적합한가",
        anchor: "who-should-use"
      },
      {
        label: "확인하지 못한 것",
        anchor: "who-should-not-use"
      },
      {
        label: "경쟁 제품과 대안",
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
            text: "Plinth는 모델이 내 PC에 맞는지 확인하고 내려받아 선택한 엔진으로 실행한 뒤 로컬 API로 다른 앱에 제공하는 Windows·Linux용 무료 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "모델을 고르면 Plinth가 파일 앞부분을 비디오 메모리, 메모리, 디스크와 비교하고 내려받아 실행합니다. 모델을 바꿔도 채팅 앱은 고정된 로컬 주소에 계속 연결되어 있습니다."
          }
        ],
        items: [
          "유지관리: v0.2.9는 2027년 1월 1일에 출시되었습니다.",
          "라이선스: Apache-2.0이며 개발자는 SC117로 1인 프로젝트로 설명됩니다.",
          "플랫폼: Windows 10 또는 11과 Linux x86_64.",
          "설치: Windows 설치 프로그램 또는 Linux .deb나 AppImage.",
          "엔진: llama.cpp, Strata, PolyStrata, Basalt를 필요할 때 내려받고 SHA-256 값으로 확인합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 공식 사이트, README, 문서, 라이선스, v0.2.9 릴리스를 2027년 1월 1일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 Plinth를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Plinth 설치 전에",
        content: "**Plinth는 비교적 새로운 소프트웨어로 Windows 설치 파일에 서명이 없고 엔진은 개발자가 그래픽카드 한 장에서만 실행했습니다. 의지하기 전에 SHA-256과 공유 설정을 확인하세요.**",
        items: [
          "간단한 설치에서는 보이지 않는 점: [README](https://github.com/Scorp1o117/plinth/blob/main/README.ko.md)에 따르면 Windows 설치 파일에는 코드 서명이 없고 macOS 버전은 없으며 Linux는 WSL2의 Ubuntu 24.04에서만 테스트되었습니다.",
          "알려진 한계: [엔진 설명](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)에 따르면 Strata, PolyStrata, Basalt는 16 GB RTX 5070 Ti 한 장과 모델 하나로만 실행되었고, AMD, Intel, CUDA 12 패키지는 내려받아 확인만 했을 뿐 해당 카드에서는 실행하지 않았습니다.",
          "공유: LAN 접속은 기본적으로 꺼져 있습니다. [개인정보 설명](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md)에 따르면 켜도 기본적으로 키가 필요 없고 암호화되지 않은 HTTP로 통신하므로 신뢰할 수 있는 네트워크에서만 쓰세요.",
          "대안: [LM Studio](/ko/power-local-llm/lm-studio-review), [Ollama](/ko/power-local-llm/ollama-review), [Jan](/ko/power-local-llm/jan-review), [Strata](/ko/power-local-llm/strata-review)."
        ],
        note: ""
      },
      overview: {
        id: "what-is-plinth",
        title: "Plinth란?",
        content: [
          "**Plinth는 모델을 찾고, 이 PC에서 돌아가는지 알려 주고, 내려받아 실행하며, 앱을 연결해 주는 데스크톱 앱입니다.** [공식 사이트](https://plinth.sc117.org/?lang=en)에 따르면 수십 GB를 내려받기 전에 모델 파일의 앞부분만 읽어 비디오 메모리, RAM, 디스크와 비교합니다. 메모리와 속도 수치는 추정치이며 앱도 그렇게 표시합니다.",
          "앱은 하나의 로컬 주소에 연결하므로 모델을 바꿔도 설정을 바꿀 필요가 없습니다. [README](https://github.com/Scorp1o117/plinth/blob/main/README.ko.md)는 OpenAI 형식으로 Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline을, Anthropic 형식으로 Claude Code를 들며, JSON 출력의 `plinth` 명령으로 스크립트와 코딩 어시스턴트도 지원합니다. [라이선스 파일](https://github.com/Scorp1o117/plinth/blob/main/LICENSE)에는 저작권자로 SC117이 적혀 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "구하는 방법",
        content: [
          "**Plinth는 Windows에서는 설치 프로그램으로, Linux에서는 .deb 또는 AppImage로 설치하며 Windows 설치 파일에는 코드 서명이 없습니다.**"
        ],
        columns: [
          "옵션",
          "구하는 방법"
        ],
        rows: [
          {
            "옵션": "Windows 10과 11(x64)",
            "구하는 방법": "[설치 프로그램(.exe)](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), 관리자 권한 불필요, 코드 서명 없음"
          },
          {
            "옵션": "Linux, Ubuntu 24.04+ 및 Debian 13+",
            "구하는 방법": "[.deb 패키지](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), sudo apt install ./<파일>로 설치"
          },
          {
            "옵션": "Linux, 기타 배포판",
            "구하는 방법": "[AppImage](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9), FUSE 또는 extract-and-run 옵션 필요"
          },
          {
            "옵션": "가격",
            "구하는 방법": "무료, Apache-2.0, 자발적 후원 가능"
          },
          {
            "옵션": "웹사이트",
            "구하는 방법": "[plinth.sc117.org](https://plinth.sc117.org/?lang=en)"
          },
          {
            "옵션": "소스 코드",
            "구하는 방법": "[github.com/Scorp1o117/plinth](https://github.com/Scorp1o117/plinth), Apache-2.0"
          }
        ],
        note: "v0.2.9 릴리스에는 약 32 MB의 Windows 설치 프로그램, 약 35 MB의 .deb, 약 121 MB의 AppImage가 올라와 있으며 SHA-256 값은 릴리스 페이지에 있습니다. Windows에서는 Smart App Control이 엔진을 막을 수도 있으며 설치 설명에 해결 방법이 나와 있습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Plinth는 NVIDIA 그래픽카드를 권장하지만 문서에는 AMD, Intel, CPU만 있는 PC도 시도할 수 있다고 되어 있으며 macOS 버전은 없습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "Windows",
            "출처의 설명": "Windows 10 또는 11, x64, 현재 사용자용으로 설치"
          },
          {
            "항목": "Linux",
            "출처의 설명": "x86_64, glibc 2.39 이상(Ubuntu 24.04, Debian 13)"
          },
          {
            "항목": "GPU",
            "출처의 설명": "NVIDIA 권장, AMD·Intel·CPU만 있는 PC도 시도 가능"
          },
          {
            "항목": "macOS",
            "출처의 설명": "현재 버전 없음"
          },
          {
            "항목": "디스크",
            "출처의 설명": "변환 용량이 큼: Basalt 약 37 GB, Strata 약 25 GB"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "모델과 엔진을 내려받을 때 필요"
          },
          {
            "항목": "라이브 음성(베타)",
            "출처의 설명": "Windows x64, RTX 40/50, VRAM 8GB(16GB 권장)"
          }
        ],
        note: "앱의 메모리와 속도 수치는 추정치입니다. 문서에는 최소 메모리 수치가 없으며 필요한 양은 선택한 파일에 따라 달라집니다."
      },
      setup: {
        id: "setup",
        title: "Plinth 설치 방법",
        content: "**설치하고 모델을 고른 뒤 대화하거나 앱을 연결합니다.**",
        numberedItems: [
          "Windows 설치 프로그램 또는 Linux용 .deb나 AppImage를 내려받습니다.",
          "Windows에서는 릴리스 페이지의 SHA-256을 대조하고 SmartScreen이 경고하면 추가 정보와 실행을 선택합니다.",
          "모델을 검색하거나 가진 파일을 가져오고 적합 판정을 확인합니다.",
          "다운로드를 승인합니다. 끊겨도 이어받고 파일은 검증됩니다.",
          "추천 설정으로 모델을 시작하고 첫 메시지를 보냅니다."
        ],
        note: "출처: [README](https://github.com/Scorp1o117/plinth/blob/main/README.md)."
      },
      localModels: {
        id: "local-models",
        title: "Plinth의 로컬 모델",
        content: "**Plinth는 로컬 모델 파일을 필요할 때 내려받는 네 가지 엔진 중 하나로 실행합니다.**",
        items: [
          "llama.cpp는 어떤 그래픽카드든, 또는 CPU만으로 GGUF를 실행합니다.",
          "Strata, PolyStrata, Basalt는 전용 엔진이며 Basalt는 RTX 50 전용입니다.",
          "모델은 Hugging Face에서 받으며 기본적으로 hf-mirror.com을 먼저 사용합니다. ModelScope는 선택입니다.",
          "가진 폴더를 가져올 수 있고 같은 드라이브면 복사하지 않습니다.",
          "출처: [엔진 설명](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Plinth 사용 예",
        content: "**어떤 모델을 불러와도 앱은 같은 로컬 주소를 사용합니다.**",
        items: [
          "OpenAI 호환 앱: 기본 URL `http://127.0.0.1:17870/v1`, 키 `plinth`.",
          "Claude Code: `ANTHROPIC_BASE_URL`을 `/v1` 없는 같은 주소로 설정합니다(실험적).",
          "`plinth hw --json`은 하드웨어를 보여 줍니다.",
          "`plinth run <model.gguf> --json`은 스크립트에서 모델을 시작합니다.",
          "출처: [앱 연결](https://github.com/Scorp1o117/plinth/blob/main/docs/connect-apps.md)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Plinth의 흔한 실수",
        content: "**설치와 네트워크 설명에 근거합니다.**",
        items: [
          "Smart App Control 같은 Windows 정책이 엔진을 막을 수 있습니다(오류 4551). 해결책은 [설치 설명](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md)에 있습니다.",
          "Debian 12처럼 glibc 2.39보다 낮은 Linux 사용: 실행되지 않습니다.",
          "FUSE 없이 AppImage 실행: `--appimage-extract-and-run`을 붙이십시오.",
          "호스팅 웹 앱을 내 PC에 연결하기: 데스크톱 버전을 쓰십시오.",
          "공용 Wi-Fi에서 LAN 접속 켜기: 기본적으로 키가 필요 없고 암호화되지 않습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발자는 Plinth에 텔레메트리, 계정, 충돌 보고가 없으며 로컬 채팅은 어디로도 전송되지 않는다고 말합니다.** [개인정보 설명](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md)에는 접속 대상이 나열되어 있습니다. Hugging Face(기본적으로 미러 hf-mirror.com을 먼저, 그다음 huggingface.co이며 순서 변경 가능), 엔진과 업데이트를 위한 GitHub, 그리고 내 API 키로 설정한 외부 서비스(각 메시지를 확인한 뒤에만)입니다.",
          "다른 기기와의 공유는 기본적으로 꺼져 있습니다. 켜면 사설 네트워크 주소만 받아들이고 키를 요구하지 않는 한 필요하지 않으며, 개발자는 암호화되지 않으므로 공용 인터넷에는 절대 노출하면 안 된다고 말합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명이며 감사 결과가 아니고, 텔레메트리가 없다는 점은 독립적으로 확인되지 않았습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 적합한가",
        items: [
          "**NVIDIA 카드를 가진 Windows 또는 Linux 사용자.** 큰 다운로드 전에 모델이 맞는지 보고 여러 앱을 하나의 로컬 주소에 연결하려는 사람.",
          "**모델을 자주 바꾸는 사람.** 채팅이나 코딩 앱을 매번 다시 설정하고 싶지 않은 사람.",
          "**스크립트와 에이전트를 쓰는 사람.** JSON 출력과 고정된 종료 코드를 가진 명령이 필요한 사람."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "믿고 쓰기 전에 확인할 것",
        items: [
          "**속도와 안정성.** 문서에 따르면 속도와 메모리는 추정치이므로 자신의 모델로 확인하십시오.",
          "**다른 GPU와 Linux 환경.** 문서에 따르면 Linux는 WSL2의 Ubuntu 24.04에서만 테스트되었고, AMD, Intel, CUDA 12 엔진 패키지는 해당 카드에서 실행된 적이 없습니다.",
          "**텔레메트리 없음.** 개발자의 설명이며 독립적으로 확인된 것은 아닙니다.",
          "**Mac에서의 사용.** macOS 버전이 없으므로 Mac 사용자는 다른 도구가 필요합니다.",
          "**새 기능.** 라이브 음성은 베타이며 이미지 생성은 준비 중으로 표시되어 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "주요 차이": "모델 카탈로그가 있는 데스크톱 채팅 앱"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "모델 라이브러리가 있는 명령줄 런타임"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "오픈소스 데스크톱 채팅 앱"
          },
          {
            "앱": "[Strata](/ko/power-local-llm/strata-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Plinth가 네 가지 중 하나로 나열하는 추론 엔진"
          }
        ],
        note: "선택하기 전에 각 프로젝트 페이지에서 최신 라이선스와 플랫폼을 확인하세요. "
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Plinth는 Mac에서 실행되나요?",
            a: "아니요. 사이트와 README에 따르면 현재 macOS 버전은 없습니다."
          },
          {
            q: "NVIDIA 카드가 꼭 필요한가요?",
            a: "문서는 NVIDIA를 권장하지만 AMD, Intel, CPU만 있는 PC도 시도할 수 있다고 하며 속도는 하드웨어에 따라 달라집니다."
          },
          {
            q: "어떤 앱을 Plinth에 연결할 수 있나요?",
            a: "사이트에는 Cherry Studio, LobeHub, Open WebUI, Chatbox, Cline, Claude Code의 설정 안내가 있으며 OpenAI 호환 서비스를 받는 앱이라면 로컬 주소를 쓸 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Plinth는 릴리스가 잦은 무료 프로젝트로, 모델 확인, 다운로드, 네 가지 엔진, 앱을 위한 고정 로컬 API를 Windows와 Linux 데스크톱 앱 하나에 묶고 개인정보와 공유 설정을 문서화합니다. 반면 Windows 설치 파일에는 코드 서명이 없고 Mac 버전은 없으며 Linux는 WSL2에서만 테스트되었고 전용 엔진은 그래픽카드 한 장에서만 실행되었습니다. NVIDIA 카드를 가진 Windows 또는 Linux 사용자로서 원클릭 흐름을 시도해 보고 SHA-256을 확인할 수 있는 사람에게 맞습니다. 서명된 설치 파일, Mac 버전, 검증된 다중 GPU 지원이 필요하다면 먼저 대안을 살펴보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Plinth 사이트](https://plinth.sc117.org/?lang=en): 기능, 다운로드, 요구 사항, 제한. 2027년 1월 1일 확인.",
          "[GitHub의 Plinth](https://github.com/Scorp1o117/plinth)와 [README](https://github.com/Scorp1o117/plinth/blob/main/README.ko.md): 설치 단계, 엔진, 제한.",
          "[라이선스 파일](https://github.com/Scorp1o117/plinth/blob/main/LICENSE): Apache-2.0과 저작권자.",
          "[릴리스 v0.2.9](https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9): 출시일과 파일.",
          "문서: [설치와 알려진 제한](https://github.com/Scorp1o117/plinth/blob/main/docs/install.md), [엔진](https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md), [개인정보와 LAN 접속](https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md), [보안 정책](https://github.com/Scorp1o117/plinth/blob/main/SECURITY.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 카탈로그와 채팅을 갖춘 데스크톱 앱.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 모델 라이브러리가 있는 명령줄 런타임.",
          "[Jan 리뷰](/ko/power-local-llm/jan-review) — 오픈소스 데스크톱 채팅 앱.",
          "[Strata 리뷰](/ko/power-local-llm/strata-review) — Plinth가 실행할 수 있는 엔진 중 하나.",
          "[로컬 LLM 실행과 제공 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 서버 카테고리 비교.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
