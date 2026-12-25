// Ocak Review: no Mac or ARM build, Vulkan 1.3 needed, one-line install scripts
// Slug: ocak-review
// Companion to: koboldcpp-review, lemonade-review, candle-vllm-review, ollama-review
// Sources (all read 2026-12-25, no hands-on testing): ocak.mechres.dev (robots.txt allows all agents),
// github.com/Mechres/ocak (README, docs/SERVER.md, LICENSE), GitHub release v0.19.0 of 2026-12-25.
// Research notes: docs/name-search-facts/ocak.md. No founder badge.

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
    "theme": "Overview & Reference",
    "originalSource": "https://ocak.mechres.dev/",
    "nugget": {
      "angle": "platform support",
      "fact": "The Ocak site says there is no macOS or Apple Silicon version and no ARM64 binary, and the README requires a Vulkan 1.3 graphics driver.",
      "sourceUrl": "https://github.com/Mechres/ocak",
      "readDate": "2026-12-25"
    },
    "title": "Ocak Has No Mac or ARM Build: Check Your GPU First",
    "seoTitle": "Ocak Has No Mac or ARM Build: Check Your GPU First",
    "intro": "Ocak is a free, open-source LLM inference engine and API server written in Rust. It runs GGUF models on the graphics card through its own Vulkan code and offers OpenAI- and Anthropic-style APIs. This review is based on the [official site](https://ocak.mechres.dev/), the [GitHub repository](https://github.com/Mechres/ocak) and its latest release, read on 25 December 2026; PromptQuorum has not installed or tested Ocak.",
    "metaDescription": "Ocak review: a Rust LLM engine with its own Vulkan kernels, built for Windows and Linux x86-64 only. Install scripts, GPU needs and unverified points.",
    "twitterDescription": "Ocak review: which systems it runs on, what the Vulkan 1.3 requirement means for your graphics card, how the install scripts work and what is unverified.",
    "audience": "People with an AMD, Intel or NVIDIA graphics card on Windows or Linux who want to know what Ocak needs, what it installs and which claims are the maker’s own.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak review",
    "targetKeywords": [
      "ocak llm engine",
      "ocak vulkan inference",
      "ocak rust llm server",
      "ocak github",
      "ocak openai compatible",
      "ocak windows linux",
      "vulkan gguf engine"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak is an inference engine and server for Windows and Linux on x86-64, with no Mac or ARM build.** **It needs a Vulkan 1.3 graphics driver; without one it falls back to a slow CPU mode.**",
    "quickAnswerTop": {
      "en": {
        "question": "Will Ocak run on my computer?",
        "answer": "Only if it is a Windows or Linux PC with an x86-64 processor. The site says there is no macOS or Apple Silicon version and no ARM64 binary. For the graphics card, the README asks for a Vulkan 1.3 driver with 16-bit float and 8-bit integer support; older cards are rejected and can use a CPU mode.",
        "bullets": [
          "It is free and open source under the MIT license.",
          "The README lists installers for Linux and Windows and a build from source.",
          "The server listens on 127.0.0.1, port 8090 by default."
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
        "label": "Before You Install Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Platforms and Graphics Cards",
        "anchor": "platforms"
      },
      {
        "label": "Install Scripts, Network and Access",
        "anchor": "security"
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
            "text": "Ocak is a Rust program that loads GGUF model files onto your graphics card through Vulkan and serves them to your other apps over a local API."
          },
          {
            "type": "plain-terms",
            "text": "You start one server, open its web page or point an OpenAI-style client at it, and the models run on your own graphics card."
          }
        ],
        "items": [
          "Current release: version 0.19.0, published on 25 December 2026 on GitHub.",
          "Platforms: Windows and Linux on x86-64 only, with Vulkan 1.3 and a CPU fallback.",
          "Cost: free under the MIT license.",
          "Maker: the site names no company or person as operator."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published sources only, read on 25 December 2026. PromptQuorum installed and ran nothing, so speed, stability and graphics card support are not assessed; the speeds quoted are the maker’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Ocak",
        "content": "**Check your system and read the install script before you run it.**",
        "items": [
          "System: Windows or Linux with an x86-64 processor only; the [site](https://ocak.mechres.dev/) says there is no macOS or Apple Silicon version and no ARM64 binary.",
          "Graphics driver: the [README](https://github.com/Mechres/ocak) needs Vulkan 1.3 with 16-bit float, 8-bit integer and 8-bit storage support; older cards such as the GTX 750 Ti are rejected, and `--backend cpu` is the slow fallback.",
          "Install command: the one-line installers pipe a script from GitHub into your shell; open `install.sh` or `install.ps1` in the repository first.",
          "Release notes: the [v0.19.0 release](https://github.com/Mechres/ocak/releases/tag/v0.19.0) says Windows, NVIDIA and Intel were not tested by the maker for that release.",
          "What this page adds: the platform limits, the install-script caveat and four alternatives in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Ocak."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "What Is Ocak?",
        "content": [
          "**Ocak is an LLM inference engine and API server, not a chat app on its own: it loads the model and your other tools do the talking.** According to the [README](https://github.com/Mechres/ocak), it is written from scratch in Rust and runs GGUF models on the graphics card through its own Vulkan compute code, with an optional HIP backend on Linux and an x86-64 CPU fallback. The source is on GitHub under the MIT license.",
          "The server offers OpenAI-style chat, completions, embeddings and audio endpoints and Anthropic-style messages, and a built-in web page at `/ui` with chat, a model menu and a Hugging Face download page. The command `ocak connect` writes settings for Claude Code, OpenCode and Pi; the README says Codex is not supported.",
          "Models outside its 43 listed architectures can be served through a managed `llama-server` bridge, according to the README, which needs a llama.cpp build on your machine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Ocak ships as one-line installers for Linux and Windows, as archives on GitHub and as source code.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux installer",
            "How to get it": "`curl -fsSL` of `install.sh` from the [repository](https://github.com/Mechres/ocak), piped into `sh`; installs `ocak` and `ocakd` into `~/.local/bin`"
          },
          {
            "Option": "Windows installer",
            "How to get it": "`irm` of `install.ps1`, piped into `iex`; installs into `%LOCALAPPDATA%\\Programs\\Ocak` and adds it to PATH"
          },
          {
            "Option": "Archives",
            "How to get it": "`x86_64` `.tar.gz` (Linux) or `.zip` (Windows) on [GitHub Releases](https://github.com/Mechres/ocak/releases), with `SHA256SUMS.txt`"
          },
          {
            "Option": "Build from source",
            "How to get it": "Rust (stable), a Vulkan 1.3 driver and `glslc` or `glslangValidator`; `cargo build --release`"
          },
          {
            "Option": "Website",
            "How to get it": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Mechres/ocak), MIT license"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found; the site FAQ says there is no telemetry"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          }
        ],
        "note": "Commands and paths per the README, read on 25 December 2026. The site page we read showed version 0.17.0 while GitHub Releases lists 0.19.0 of 25 December 2026."
      },
      "platforms": {
        "id": "platforms",
        "title": "Platforms and Graphics Cards",
        "content": [
          "**Ocak targets Vulkan on Windows and Linux, and the README names the cards it was verified on.** The maker develops on an AMD Radeon RX 6700 XT with 12 GB; the README also lists other AMD cards, Intel Iris Xe and NVIDIA cards, and says the Windows checks used an RTX 3080 Ti and an RX 7600 XT.",
          "The HIP backend for AMD works on Linux only, and on Windows the README says Vulkan is slower for large mixture-of-experts models. Reading GPU temperature and power from the driver is Linux-only too."
        ],
        "items": [
          "The README’s speed tables and its comparison with llama.cpp come from the maker’s own test machine; PromptQuorum did not repeat them.",
          "Open GitHub issues at the time of reading include a device-lost error on an RDNA4 card and an out-of-memory report on Vulkan."
        ]
      },
      "security": {
        "id": "security",
        "title": "Install Scripts, Network and Access",
        "content": [
          "**The one-line installers run a script downloaded from GitHub, so read it first.** The README says the installer checks `SHA256SUMS.txt`, and you can download the archive instead.",
          "According to the site FAQ, Ocak has no telemetry or background network calls and contacts huggingface.co only when you pull, assess or download models. By default `ocakd` listens on 127.0.0.1 and accepts only loopback Host headers; an optional `--api-key` protects it, and binding a non-loopback address needs a key, per the server documentation."
        ],
        "items": [
          "The site has no privacy policy, terms or imprint page that we could find.",
          "`ocak connect` keeps a `.ocak-backup` copy of the settings file before its first change, according to the README."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows or Linux users with an AMD, Intel or NVIDIA card** who want a GPU engine without installing CUDA or ROCm.",
          "**Developers who point Claude Code, OpenCode or an OpenAI client at a local model** and want one server for it.",
          "**Tinkerers who read Rust and shader code** and like to compare engines on their own card."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed claims.** The README shows decode speeds and a comparison with llama.cpp on the maker’s RX 6700 XT; PromptQuorum measured nothing.",
          "**Windows, NVIDIA and Intel.** The v0.19.0 release notes say these were not tested by the maker for that release.",
          "**Which version is current.** The site page we read showed 0.17.0, while GitHub lists 0.19.0 of 25 December 2026; releases are frequent.",
          "**Company details.** The site names no company, and we found no imprint or privacy page, so we show no company location."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Type",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Type": "Desktop app and server",
            "Key difference": "Based on llama.cpp, with a web interface and many supported model formats"
          },
          {
            "Tool": "[Lemonade](/power-local-llm/lemonade-review)",
            "Type": "Local model server",
            "Key difference": "OpenAI-compatible server for Windows and Linux, tuned for AMD hardware"
          },
          {
            "Tool": "[candle-vllm](/power-local-llm/candle-vllm-review)",
            "Type": "Rust engine",
            "Key difference": "Rust inference server built on the Candle library"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Type": "Runtime",
            "Key difference": "Command-line runtime with a model library and an OpenAI-compatible API"
          }
        ],
        "note": "Based on our reviews and the projects’ own descriptions; none of these was tested against Ocak."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Ocak run on a Mac or on an ARM computer?",
            "a": "No. The site says there is no macOS or Apple Silicon version and no ARM64 binary; only Windows and Linux on x86-64 are offered."
          },
          {
            "q": "Does it need CUDA or ROCm?",
            "a": "No. The README says it builds and runs with its own Vulkan code, without CUDA, ROCm or llama.cpp; ROCm is needed only for the optional HIP backend on Linux."
          },
          {
            "q": "Can I use it with Claude Code?",
            "a": "Yes. The README says `ocak connect claude` writes the Claude Code settings for the local server; Codex is not supported."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ocak is worth a look if you run Windows or Linux on x86-64 with a recent graphics card and want a Rust engine with its own Vulkan code. Check the Vulkan 1.3 requirement first, read the install script before you run it, and treat the speed numbers as the maker’s own. This review rests on published sources; nothing was run."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ocak website](https://ocak.mechres.dev/) — read on 25 December 2026.",
          "[GitHub repository](https://github.com/Mechres/ocak) — README, server documentation and license, read on 25 December 2026.",
          "[GitHub release v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — published on 25 December 2026, release notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[KoboldCpp: Review](/power-local-llm/koboldcpp-review) — Desktop app and server.",
          "[Lemonade: Review](/power-local-llm/lemonade-review) — Local model server.",
          "[candle-vllm: Review](/power-local-llm/candle-vllm-review) — Rust engine.",
          "[Ollama: Review](/power-local-llm/ollama-review) — Runtime.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Ocak Has No Mac or ARM Build: Check Your GPU First",
      "description": "Ocak review: a Rust LLM engine with its own Vulkan kernels, built for Windows and Linux x86-64 only. Install scripts, GPU needs and unverified points.",
      "url": "https://www.promptquorum.com/power-local-llm/ocak-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who run local AI models on their own PC"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Ocak",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "Windows, Linux",
          "softwareVersion": "0.19.0",
          "license": "https://opensource.org/licenses/MIT",
          "url": "https://ocak.mechres.dev/",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ocak-review"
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
          "name": "Ocak Review",
          "item": "https://www.promptquorum.com/power-local-llm/ocak-review"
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
    "title": "Ocak: kein Mac- und kein ARM-Build, erst die GPU prüfen",
    "seoTitle": "Ocak: kein Mac- und kein ARM-Build, erst die GPU prüfen",
    "intro": "Ocak ist eine kostenlose, quelloffene LLM-Inferenz-Engine mit API-Server, in Rust geschrieben. Sie führt GGUF-Modelle über eigenen Vulkan-Code auf der Grafikkarte aus und bietet APIs im Stil von OpenAI und Anthropic. Diese Rezension stützt sich auf die [offizielle Website](https://ocak.mechres.dev/), das [GitHub-Repository](https://github.com/Mechres/ocak) und das neueste Release, gelesen am 25. Dezember 2026; PromptQuorum hat Ocak weder installiert noch getestet.",
    "metaDescription": "Ocak-Rezension: Rust-LLM-Engine mit eigenem Vulkan-Code, nur für Windows und Linux auf x86-64. Installationsskripte, GPU-Anforderungen und Ungeprüftes.",
    "twitterDescription": "Ocak-Rezension: auf welchen Systemen es läuft, was die Vulkan-1.3-Anforderung für Ihre Grafikkarte bedeutet, wie die Installationsskripte arbeiten und was ungeprüft bleibt.",
    "audience": "Menschen mit AMD-, Intel- oder NVIDIA-Grafikkarte unter Windows oder Linux, die wissen möchten, was Ocak braucht, was es installiert und welche Angaben vom Hersteller selbst stammen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak Rezension",
    "targetKeywords": [
      "ocak llm engine",
      "ocak vulkan inferenz",
      "ocak rust llm server",
      "ocak github",
      "ocak openai kompatibel",
      "ocak windows linux",
      "vulkan gguf engine"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak ist eine Inferenz-Engine mit Server für Windows und Linux auf x86-64, ohne Mac- oder ARM-Build.** **Es braucht einen Vulkan-1.3-Grafiktreiber; ohne ihn bleibt nur ein langsamer CPU-Modus.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Ocak auf meinem Computer?",
        "answer": "Nur auf einem Windows- oder Linux-PC mit x86-64-Prozessor. Laut Website gibt es keine Version für macOS oder Apple Silicon und kein ARM64-Programm. Für die Grafikkarte verlangt das README einen Vulkan-1.3-Treiber mit 16-Bit-Gleitkomma- und 8-Bit-Ganzzahlunterstützung; ältere Karten werden abgelehnt und können einen CPU-Modus nutzen.",
        "bullets": [
          "Es ist kostenlos und quelloffen unter der MIT-Lizenz.",
          "Das README nennt Installer für Linux und Windows sowie den Bau aus dem Quellcode.",
          "Der Server lauscht standardmäßig auf 127.0.0.1, Port 8090."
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
        "label": "Bevor Sie Ocak installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Plattformen und Grafikkarten",
        "anchor": "platforms"
      },
      {
        "label": "Installationsskripte, Netzwerk und Zugriff",
        "anchor": "security"
      },
      {
        "label": "Für wen sich das eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "Ocak ist ein Rust-Programm, das GGUF-Modelldateien über Vulkan auf Ihre Grafikkarte lädt und Ihren anderen Apps über eine lokale API bereitstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten einen Server, öffnen seine Webseite oder richten einen OpenAI-kompatiblen Client darauf, und die Modelle laufen auf Ihrer eigenen Grafikkarte."
          }
        ],
        "items": [
          "Aktuelle Version: 0.19.0, am 25. Dezember 2026 auf GitHub veröffentlicht.",
          "Plattformen: nur Windows und Linux auf x86-64, mit Vulkan 1.3 und CPU-Ausweichmodus.",
          "Kosten: kostenlos unter der MIT-Lizenz.",
          "Hersteller: Die Website nennt weder ein Unternehmen noch eine Person als Betreiber."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nur auf Basis veröffentlichter Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat nichts installiert oder ausgeführt; Geschwindigkeit, Stabilität und Grafikkarten-Unterstützung sind nicht bewertet, genannte Geschwindigkeiten stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Ocak installieren",
        "content": "**Prüfen Sie Ihr System und lesen Sie das Installationsskript, bevor Sie es ausführen.**",
        "items": [
          "System: nur Windows oder Linux mit x86-64-Prozessor; laut [Website](https://ocak.mechres.dev/) gibt es keine Version für macOS oder Apple Silicon und kein ARM64-Programm.",
          "Grafiktreiber: Das [README](https://github.com/Mechres/ocak) verlangt Vulkan 1.3 mit Unterstützung für 16-Bit-Gleitkomma, 8-Bit-Ganzzahlen und 8-Bit-Speicher; ältere Karten wie die GTX 750 Ti werden abgelehnt, `--backend cpu` ist der langsame Ausweichweg.",
          "Installationsbefehl: Die Einzeiler-Installer leiten ein Skript von GitHub direkt in Ihre Shell; öffnen Sie vorher `install.sh` oder `install.ps1` im Repository.",
          "Release-Hinweise: Laut [Release v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) hat der Hersteller Windows, NVIDIA und Intel für dieses Release nicht getestet.",
          "Was diese Seite ergänzt: die Plattformgrenzen, den Hinweis zum Installationsskript und vier Alternativen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Ocak nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Was ist Ocak?",
        "content": [
          "**Ocak ist eine LLM-Inferenz-Engine mit API-Server und keine eigenständige Chat-App: Es lädt das Modell, Ihre anderen Werkzeuge führen das Gespräch.** Laut [README](https://github.com/Mechres/ocak) ist es von Grund auf in Rust geschrieben und führt GGUF-Modelle über eigenen Vulkan-Compute-Code auf der Grafikkarte aus, mit optionalem HIP-Backend unter Linux und einem x86-64-CPU-Ausweichmodus. Der Quellcode liegt auf GitHub unter der MIT-Lizenz.",
          "Der Server bietet Endpunkte im OpenAI-Stil für Chat, Completions, Embeddings und Audio, Nachrichten im Anthropic-Stil und eine eingebaute Webseite unter `/ui` mit Chat, Modellmenü und einer Download-Seite für Hugging Face. Der Befehl `ocak connect` schreibt Einstellungen für Claude Code, OpenCode und Pi; Codex wird laut README nicht unterstützt.",
          "Modelle außerhalb der 43 genannten Architekturen lassen sich laut README über eine verwaltete `llama-server`-Brücke bedienen, die einen llama.cpp-Build auf Ihrem Rechner voraussetzt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Ocak gibt es als Einzeiler-Installer für Linux und Windows, als Archive auf GitHub und als Quellcode.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Linux-Installer",
            "Bezug": "`curl -fsSL` auf `install.sh` aus dem [Repository](https://github.com/Mechres/ocak), per Pipe an `sh`; installiert `ocak` und `ocakd` nach `~/.local/bin`"
          },
          {
            "Option": "Windows-Installer",
            "Bezug": "`irm` auf `install.ps1`, per Pipe an `iex`; installiert nach `%LOCALAPPDATA%\\Programs\\Ocak` und ergänzt PATH"
          },
          {
            "Option": "Archive",
            "Bezug": "`x86_64`-`.tar.gz` (Linux) oder `.zip` (Windows) bei [GitHub Releases](https://github.com/Mechres/ocak/releases), mit `SHA256SUMS.txt`"
          },
          {
            "Option": "Aus Quellcode bauen",
            "Bezug": "Rust (stable), ein Vulkan-1.3-Treiber und `glslc` oder `glslangValidator`; `cargo build --release`"
          },
          {
            "Option": "Website",
            "Bezug": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/Mechres/ocak), MIT-Lizenz"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Keine gefunden; laut FAQ der Website gibt es keine Telemetrie"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos"
          }
        ],
        "note": "Befehle und Pfade laut README, gelesen am 25. Dezember 2026. Die gelesene Website-Seite zeigte Version 0.17.0, während GitHub Releases 0.19.0 vom 25. Dezember 2026 listet."
      },
      "platforms": {
        "id": "platforms",
        "title": "Plattformen und Grafikkarten",
        "content": [
          "**Ocak setzt unter Windows und Linux auf Vulkan, und das README nennt die Karten, auf denen es geprüft wurde.** Der Hersteller entwickelt auf einer AMD Radeon RX 6700 XT mit 12 GB; das README nennt außerdem weitere AMD-Karten, Intel Iris Xe und NVIDIA-Karten und gibt für die Windows-Prüfungen eine RTX 3080 Ti und eine RX 7600 XT an.",
          "Das HIP-Backend für AMD läuft nur unter Linux, und unter Windows ist Vulkan laut README bei großen Mixture-of-Experts-Modellen langsamer. Auch das Auslesen von GPU-Temperatur und Leistung über den Treiber gibt es nur unter Linux."
        ],
        "items": [
          "Die Geschwindigkeitstabellen und der Vergleich mit llama.cpp im README stammen vom Testrechner des Herstellers; PromptQuorum hat sie nicht wiederholt.",
          "Zu den offenen GitHub-Issues zum Zeitpunkt des Lesens gehören ein Device-lost-Fehler auf einer RDNA4-Karte und ein Speichermangel-Bericht unter Vulkan."
        ]
      },
      "security": {
        "id": "security",
        "title": "Installationsskripte, Netzwerk und Zugriff",
        "content": [
          "**Die Einzeiler-Installer führen ein von GitHub geladenes Skript aus, lesen Sie es also vorher.** Laut README prüft der Installer `SHA256SUMS.txt`, und Sie können stattdessen das Archiv herunterladen.",
          "Laut FAQ der Website hat Ocak keine Telemetrie und keine Netzwerkzugriffe im Hintergrund und kontaktiert huggingface.co nur, wenn Sie Modelle laden, prüfen oder herunterladen. Standardmäßig lauscht `ocakd` auf 127.0.0.1 und akzeptiert nur Loopback-Host-Header; ein optionales `--api-key` schützt den Zugriff, und eine Nicht-Loopback-Adresse erfordert laut Server-Dokumentation einen Schlüssel."
        ],
        "items": [
          "Wir haben auf der Website keine Datenschutzerklärung, Bedingungen oder Impressumsseite gefunden.",
          "`ocak connect` legt laut README vor der ersten Änderung eine Kopie `.ocak-backup` der Einstellungsdatei an."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich das eignet",
        "items": [
          "**Windows- oder Linux-Nutzer mit AMD-, Intel- oder NVIDIA-Karte,** die eine GPU-Engine ohne CUDA oder ROCm wollen.",
          "**Entwickler, die Claude Code, OpenCode oder einen OpenAI-Client auf ein lokales Modell richten** und dafür einen Server wollen.",
          "**Tüftler, die Rust- und Shader-Code lesen** und Engines gern auf der eigenen Karte vergleichen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Geschwindigkeitsangaben.** Das README zeigt Decode-Geschwindigkeiten und einen Vergleich mit llama.cpp auf der RX 6700 XT des Herstellers; PromptQuorum hat nichts gemessen.",
          "**Windows, NVIDIA und Intel.** Laut Release-Hinweisen zu v0.19.0 hat der Hersteller diese für das Release nicht getestet.",
          "**Welche Version aktuell ist.** Die gelesene Website-Seite zeigte 0.17.0, GitHub listet 0.19.0 vom 25. Dezember 2026; Releases erscheinen häufig.",
          "**Firmenangaben.** Die Website nennt kein Unternehmen, und wir haben weder Impressum noch Datenschutzseite gefunden; deshalb geben wir keinen Firmensitz an."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Art",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Art": "Desktop-App und Server",
            "Wichtigster Unterschied": "Auf llama.cpp aufgebaut, mit Weboberfläche und vielen unterstützten Modellformaten"
          },
          {
            "Werkzeug": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Art": "Lokaler Modellserver",
            "Wichtigster Unterschied": "OpenAI-kompatibler Server für Windows und Linux, auf AMD-Hardware abgestimmt"
          },
          {
            "Werkzeug": "[candle-vllm](/de/power-local-llm/candle-vllm-review)",
            "Art": "Rust-Engine",
            "Wichtigster Unterschied": "Rust-Inferenzserver auf Basis der Bibliothek Candle"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-review)",
            "Art": "Laufzeitumgebung",
            "Wichtigster Unterschied": "Kommandozeilen-Runtime mit Modellbibliothek und OpenAI-kompatibler API"
          }
        ],
        "note": "Grundlage sind unsere Rezensionen und die Angaben der Projekte; keines wurde gegen Ocak getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft Ocak auf einem Mac oder einem ARM-Computer?",
            "a": "Nein. Laut Website gibt es keine Version für macOS oder Apple Silicon und kein ARM64-Programm; angeboten werden nur Windows und Linux auf x86-64."
          },
          {
            "q": "Braucht es CUDA oder ROCm?",
            "a": "Nein. Laut README wird es mit eigenem Vulkan-Code gebaut und ausgeführt, ohne CUDA, ROCm oder llama.cpp; ROCm braucht nur das optionale HIP-Backend unter Linux."
          },
          {
            "q": "Kann ich es mit Claude Code nutzen?",
            "a": "Ja. Laut README schreibt `ocak connect claude` die Claude-Code-Einstellungen für den lokalen Server; Codex wird nicht unterstützt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Ocak lohnt einen Blick, wenn Sie Windows oder Linux auf x86-64 mit einer aktuellen Grafikkarte nutzen und eine Rust-Engine mit eigenem Vulkan-Code möchten. Prüfen Sie zuerst die Vulkan-1.3-Anforderung, lesen Sie das Installationsskript vor dem Ausführen und behandeln Sie die Geschwindigkeitswerte als Angaben des Herstellers. Diese Rezension beruht auf veröffentlichten Quellen; es wurde nichts ausgeführt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Ocak-Website](https://ocak.mechres.dev/) — gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/Mechres/ocak) — README, Server-Dokumentation und Lizenz, gelesen am 25. Dezember 2026.",
          "[GitHub-Release v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — veröffentlicht am 25. Dezember 2026, Release-Hinweise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[KoboldCpp: Rezension](/de/power-local-llm/koboldcpp-review) — Desktop-App und Server.",
          "[Lemonade: Rezension](/de/power-local-llm/lemonade-review) — Lokaler Modellserver.",
          "[candle-vllm: Rezension](/de/power-local-llm/candle-vllm-review) — Rust-Engine.",
          "[Ollama: Rezension](/de/power-local-llm/ollama-review) — Laufzeitumgebung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Ocak no tiene versión para Mac ni ARM: revisa tu GPU antes",
    "seoTitle": "Ocak no tiene versión para Mac ni ARM: revisa tu GPU antes",
    "intro": "Ocak es un motor de inferencia LLM y servidor de API gratuito y de código abierto, escrito en Rust. Ejecuta modelos GGUF en la tarjeta gráfica con código Vulkan propio y ofrece APIs al estilo de OpenAI y Anthropic. Esta reseña se basa en el [sitio oficial](https://ocak.mechres.dev/), el [repositorio de GitHub](https://github.com/Mechres/ocak) y su última versión, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ocak.",
    "metaDescription": "Reseña de Ocak: motor LLM en Rust con Vulkan propio, solo para Windows y Linux x86-64. Scripts de instalación, requisitos de GPU y puntos sin verificar.",
    "twitterDescription": "Reseña de Ocak: en qué sistemas funciona, qué implica el requisito de Vulkan 1.3 para tu tarjeta gráfica, cómo actúan los scripts de instalación y qué no está verificado.",
    "audience": "Personas con una tarjeta gráfica AMD, Intel o NVIDIA en Windows o Linux que quieren saber qué necesita Ocak, qué instala y qué datos son del propio autor.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Ocak",
    "targetKeywords": [
      "ocak motor llm",
      "ocak inferencia vulkan",
      "ocak servidor llm rust",
      "ocak github",
      "ocak compatible con openai",
      "ocak windows linux",
      "motor gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak es un motor de inferencia con servidor para Windows y Linux en x86-64, sin versión para Mac ni ARM.** **Necesita un controlador gráfico con Vulkan 1.3; sin él solo queda un modo de CPU lento.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funcionará Ocak en mi ordenador?",
        "answer": "Solo si es un PC con Windows o Linux y procesador x86-64. El sitio dice que no hay versión para macOS ni Apple Silicon ni binario ARM64. Para la tarjeta gráfica, el README pide un controlador Vulkan 1.3 con compatibilidad para coma flotante de 16 bits y enteros de 8 bits; las tarjetas más antiguas se rechazan y pueden usar un modo de CPU.",
        "bullets": [
          "Es gratuito y de código abierto con licencia MIT.",
          "El README indica instaladores para Linux y Windows y la compilación desde el código.",
          "El servidor escucha por defecto en 127.0.0.1, puerto 8090."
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
        "label": "Antes de instalar Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Plataformas y tarjetas gráficas",
        "anchor": "platforms"
      },
      {
        "label": "Scripts de instalación, red y acceso",
        "anchor": "security"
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
            "text": "Ocak es un programa en Rust que carga archivos de modelo GGUF en tu tarjeta gráfica mediante Vulkan y los ofrece a tus otras aplicaciones con una API local."
          },
          {
            "type": "plain-terms",
            "text": "Inicias un servidor, abres su página web o apuntas un cliente al estilo OpenAI hacia él, y los modelos se ejecutan en tu propia tarjeta gráfica."
          }
        ],
        "items": [
          "Versión actual: 0.19.0, publicada el 25 de diciembre de 2026 en GitHub.",
          "Plataformas: solo Windows y Linux en x86-64, con Vulkan 1.3 y un modo de CPU alternativo.",
          "Coste: gratuito con licencia MIT.",
          "Autor: el sitio no nombra ninguna empresa ni persona como responsable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en fuentes publicadas, leídas el 25 de diciembre de 2026. PromptQuorum no instaló ni ejecutó nada, así que no se evalúan la velocidad, la estabilidad ni la compatibilidad de tarjetas; las velocidades citadas son del propio autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Ocak",
        "content": "**Comprueba tu sistema y lee el script de instalación antes de ejecutarlo.**",
        "items": [
          "Sistema: solo Windows o Linux con procesador x86-64; según el [sitio](https://ocak.mechres.dev/) no hay versión para macOS ni Apple Silicon ni binario ARM64.",
          "Controlador gráfico: el [README](https://github.com/Mechres/ocak) exige Vulkan 1.3 con compatibilidad para coma flotante de 16 bits, enteros de 8 bits y almacenamiento de 8 bits; las tarjetas antiguas como la GTX 750 Ti se rechazan y `--backend cpu` es la alternativa lenta.",
          "Comando de instalación: los instaladores de una línea canalizan un script de GitHub a tu shell; abre antes `install.sh` o `install.ps1` en el repositorio.",
          "Notas de la versión: según la [versión v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0), el autor no probó Windows, NVIDIA ni Intel en esa versión.",
          "Lo que añade esta página: los límites de plataforma, la advertencia sobre el script de instalación y cuatro alternativas en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ocak."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "¿Qué es Ocak?",
        "content": [
          "**Ocak es un motor de inferencia LLM con servidor de API, no una aplicación de chat por sí sola: carga el modelo y tus otras herramientas conversan.** Según el [README](https://github.com/Mechres/ocak), está escrito desde cero en Rust y ejecuta modelos GGUF en la tarjeta gráfica con código de cómputo Vulkan propio, con un backend HIP opcional en Linux y un modo de CPU x86-64 alternativo. El código está en GitHub con licencia MIT.",
          "El servidor ofrece puntos de acceso al estilo OpenAI para chat, completions, embeddings y audio, mensajes al estilo Anthropic y una página web integrada en `/ui` con chat, menú de modelos y una página de descargas de Hugging Face. El comando `ocak connect` escribe la configuración para Claude Code, OpenCode y Pi; según el README, Codex no es compatible.",
          "Los modelos fuera de sus 43 arquitecturas listadas pueden servirse mediante un puente `llama-server` gestionado, según el README, que requiere una compilación de llama.cpp en tu equipo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Ocak se ofrece con instaladores de una línea para Linux y Windows, como archivos en GitHub y como código fuente.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalador de Linux",
            "Cómo obtenerlo": "`curl -fsSL` de `install.sh` del [repositorio](https://github.com/Mechres/ocak), canalizado a `sh`; instala `ocak` y `ocakd` en `~/.local/bin`"
          },
          {
            "Opción": "Instalador de Windows",
            "Cómo obtenerlo": "`irm` de `install.ps1`, canalizado a `iex`; instala en `%LOCALAPPDATA%\\Programs\\Ocak` y lo añade al PATH"
          },
          {
            "Opción": "Archivos",
            "Cómo obtenerlo": "`.tar.gz` (Linux) o `.zip` (Windows) `x86_64` en [GitHub Releases](https://github.com/Mechres/ocak/releases), con `SHA256SUMS.txt`"
          },
          {
            "Opción": "Compilar desde el código",
            "Cómo obtenerlo": "Rust (stable), un controlador Vulkan 1.3 y `glslc` o `glslangValidator`; `cargo build --release`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/Mechres/ocak), licencia MIT"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No encontrada; las preguntas frecuentes del sitio dicen que no hay telemetría"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis"
          }
        ],
        "note": "Comandos y rutas según el README, leídos el 25 de diciembre de 2026. La página del sitio que leímos mostraba la versión 0.17.0, mientras que GitHub Releases lista la 0.19.0 del 25 de diciembre de 2026."
      },
      "platforms": {
        "id": "platforms",
        "title": "Plataformas y tarjetas gráficas",
        "content": [
          "**Ocak apunta a Vulkan en Windows y Linux, y el README nombra las tarjetas en las que se verificó.** El autor desarrolla en una AMD Radeon RX 6700 XT de 12 GB; el README menciona además otras tarjetas AMD, Intel Iris Xe y tarjetas NVIDIA, e indica que las comprobaciones en Windows usaron una RTX 3080 Ti y una RX 7600 XT.",
          "El backend HIP para AMD solo funciona en Linux, y en Windows el README dice que Vulkan es más lento con modelos grandes de mezcla de expertos. Leer la temperatura y la potencia de la GPU desde el controlador también es exclusivo de Linux."
        ],
        "items": [
          "Las tablas de velocidad del README y su comparación con llama.cpp proceden del equipo de pruebas del autor; PromptQuorum no las repitió.",
          "Entre los issues abiertos de GitHub en el momento de la lectura hay un error de dispositivo perdido en una tarjeta RDNA4 y un informe de falta de memoria en Vulkan."
        ]
      },
      "security": {
        "id": "security",
        "title": "Scripts de instalación, red y acceso",
        "content": [
          "**Los instaladores de una línea ejecutan un script descargado de GitHub, así que léelo antes.** El README dice que el instalador comprueba `SHA256SUMS.txt`, y puedes descargar el archivo en su lugar.",
          "Según las preguntas frecuentes del sitio, Ocak no tiene telemetría ni llamadas de red en segundo plano y solo contacta con huggingface.co cuando descargas, evalúas o bajas modelos. Por defecto `ocakd` escucha en 127.0.0.1 y solo acepta cabeceras Host de loopback; una opción `--api-key` lo protege, y enlazar una dirección que no sea loopback exige una clave, según la documentación del servidor."
        ],
        "items": [
          "No encontramos en el sitio política de privacidad, condiciones ni página de aviso legal.",
          "Según el README, `ocak connect` guarda una copia `.ocak-backup` del archivo de ajustes antes del primer cambio."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Windows o Linux con tarjeta AMD, Intel o NVIDIA** que quieren un motor para GPU sin instalar CUDA ni ROCm.",
          "**Desarrolladores que apuntan Claude Code, OpenCode o un cliente OpenAI a un modelo local** y quieren un servidor para ello.",
          "**Aficionados que leen código Rust y de shaders** y comparan motores en su propia tarjeta."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Afirmaciones de velocidad.** El README muestra velocidades de decodificación y una comparación con llama.cpp en la RX 6700 XT del autor; PromptQuorum no midió nada.",
          "**Windows, NVIDIA e Intel.** Las notas de la versión v0.19.0 dicen que el autor no los probó en esa versión.",
          "**Qué versión es la actual.** La página del sitio que leímos mostraba 0.17.0, mientras GitHub lista la 0.19.0 del 25 de diciembre de 2026; las versiones son frecuentes.",
          "**Datos de la empresa.** El sitio no nombra ninguna empresa y no encontramos aviso legal ni página de privacidad, así que no indicamos ubicación."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Tipo",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Tipo": "App de escritorio y servidor",
            "Diferencia principal": "Basada en llama.cpp, con interfaz web y muchos formatos de modelo compatibles"
          },
          {
            "Herramienta": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Tipo": "Servidor de modelos local",
            "Diferencia principal": "Servidor compatible con OpenAI para Windows y Linux, ajustado a hardware AMD"
          },
          {
            "Herramienta": "[candle-vllm](/es/power-local-llm/candle-vllm-review)",
            "Tipo": "Motor en Rust",
            "Diferencia principal": "Servidor de inferencia en Rust basado en la biblioteca Candle"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Tipo": "Entorno de ejecución",
            "Diferencia principal": "Entorno de línea de comandos con biblioteca de modelos y una API compatible con OpenAI"
          }
        ],
        "note": "Basado en nuestras reseñas y en las descripciones de los propios proyectos; ninguno se probó frente a Ocak."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Ocak en un Mac o en un ordenador ARM?",
            "a": "No. El sitio dice que no hay versión para macOS ni Apple Silicon ni binario ARM64; solo se ofrecen Windows y Linux en x86-64."
          },
          {
            "q": "¿Necesita CUDA o ROCm?",
            "a": "No. Según el README se compila y ejecuta con código Vulkan propio, sin CUDA, ROCm ni llama.cpp; ROCm solo hace falta para el backend HIP opcional en Linux."
          },
          {
            "q": "¿Puedo usarlo con Claude Code?",
            "a": "Sí. Según el README, `ocak connect claude` escribe la configuración de Claude Code para el servidor local; Codex no es compatible."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Ocak merece una mirada si usas Windows o Linux en x86-64 con una tarjeta gráfica reciente y quieres un motor en Rust con código Vulkan propio. Comprueba primero el requisito de Vulkan 1.3, lee el script de instalación antes de ejecutarlo y trata las cifras de velocidad como datos del propio autor. Esta reseña se apoya en fuentes publicadas; no se ejecutó nada."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Ocak](https://ocak.mechres.dev/) — leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/Mechres/ocak) — README, documentación del servidor y licencia, leídos el 25 de diciembre de 2026.",
          "[Versión v0.19.0 de GitHub](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — publicada el 25 de diciembre de 2026, notas de la versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[KoboldCpp: Reseña](/es/power-local-llm/koboldcpp-review) — App de escritorio y servidor.",
          "[Lemonade: Reseña](/es/power-local-llm/lemonade-review) — Servidor de modelos local.",
          "[candle-vllm: Reseña](/es/power-local-llm/candle-vllm-review) — Motor en Rust.",
          "[Ollama: Reseña](/es/power-local-llm/ollama-review) — Entorno de ejecución.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Ocak sans version Mac ni ARM : vérifiez d’abord le GPU",
    "seoTitle": "Ocak sans version Mac ni ARM : vérifiez d’abord le GPU",
    "intro": "Ocak est un moteur d’inférence LLM et serveur d’API gratuit et open source, écrit en Rust. Il exécute des modèles GGUF sur la carte graphique avec son propre code Vulkan et propose des API dans le style d’OpenAI et d’Anthropic. Cet avis s’appuie sur le [site officiel](https://ocak.mechres.dev/), le [dépôt GitHub](https://github.com/Mechres/ocak) et sa dernière version, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Ocak.",
    "metaDescription": "Avis Ocak : moteur LLM en Rust avec code Vulkan maison, réservé à Windows et Linux x86-64. Scripts d’installation, exigences GPU et points non vérifiés.",
    "twitterDescription": "Avis Ocak : sur quels systèmes il tourne, ce que l’exigence Vulkan 1.3 signifie pour votre carte graphique, comment fonctionnent les scripts d’installation et ce qui reste non vérifié.",
    "audience": "Personnes dotées d’une carte graphique AMD, Intel ou NVIDIA sous Windows ou Linux qui veulent savoir ce dont Ocak a besoin, ce qu’il installe et quelles informations viennent de l’éditeur lui-même.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Ocak",
    "targetKeywords": [
      "ocak moteur llm",
      "ocak inférence vulkan",
      "ocak serveur llm rust",
      "ocak github",
      "ocak compatible openai",
      "ocak windows linux",
      "moteur gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak est un moteur d’inférence avec serveur pour Windows et Linux en x86-64, sans version Mac ni ARM.** **Il exige un pilote graphique Vulkan 1.3 ; sans lui, il ne reste qu’un mode CPU lent.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Ocak fonctionnera-t-il sur mon ordinateur ?",
        "answer": "Seulement sur un PC Windows ou Linux avec processeur x86-64. Le site indique qu’il n’y a ni version macOS ou Apple Silicon ni binaire ARM64. Côté carte graphique, le README demande un pilote Vulkan 1.3 prenant en charge les flottants 16 bits et les entiers 8 bits ; les cartes plus anciennes sont refusées et peuvent utiliser un mode CPU.",
        "bullets": [
          "Il est gratuit et open source sous licence MIT.",
          "Le README cite des installateurs pour Linux et Windows et une compilation depuis les sources.",
          "Le serveur écoute par défaut sur 127.0.0.1, port 8090."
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
        "label": "Avant d’installer Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Ocak ?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Comment l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Plateformes et cartes graphiques",
        "anchor": "platforms"
      },
      {
        "label": "Scripts d’installation, réseau et accès",
        "anchor": "security"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas vérifié",
        "anchor": "who-should-not-use"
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
        "label": "Pour aller plus loin",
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
            "text": "Ocak est un programme Rust qui charge des fichiers de modèles GGUF sur votre carte graphique via Vulkan et les met à disposition de vos autres applications par une API locale."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un serveur, ouvrez sa page web ou y connectez un client de style OpenAI, et les modèles tournent sur votre propre carte graphique."
          }
        ],
        "items": [
          "Version actuelle : 0.19.0, publiée le 25 décembre 2026 sur GitHub.",
          "Plateformes : Windows et Linux en x86-64 uniquement, avec Vulkan 1.3 et un repli sur le CPU.",
          "Coût : gratuit sous licence MIT.",
          "Éditeur : le site ne nomme ni société ni personne comme responsable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des sources publiées, lues le 25 décembre 2026. PromptQuorum n’a rien installé ni exécuté ; la vitesse, la stabilité et la prise en charge des cartes ne sont donc pas évaluées, et les vitesses citées sont celles de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Ocak",
        "content": "**Vérifiez votre système et lisez le script d’installation avant de l’exécuter.**",
        "items": [
          "Système : Windows ou Linux avec processeur x86-64 uniquement ; selon le [site](https://ocak.mechres.dev/), il n’existe ni version macOS ou Apple Silicon ni binaire ARM64.",
          "Pilote graphique : le [README](https://github.com/Mechres/ocak) exige Vulkan 1.3 avec prise en charge des flottants 16 bits, des entiers 8 bits et du stockage 8 bits ; les cartes plus anciennes comme la GTX 750 Ti sont refusées, et `--backend cpu` sert de repli lent.",
          "Commande d’installation : les installateurs en une ligne envoient un script GitHub directement à votre shell ; ouvrez d’abord `install.sh` ou `install.ps1` dans le dépôt.",
          "Notes de version : selon la [version v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0), l’éditeur n’a pas testé Windows, NVIDIA ni Intel pour cette version.",
          "Ce que cette page apporte : les limites de plateforme, la réserve sur le script d’installation et quatre alternatives au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Ocak."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Qu’est-ce que Ocak ?",
        "content": [
          "**Ocak est un moteur d’inférence LLM avec serveur d’API, pas une application de chat à lui seul : il charge le modèle et vos autres outils tiennent la conversation.** Selon le [README](https://github.com/Mechres/ocak), il est écrit de zéro en Rust et exécute des modèles GGUF sur la carte graphique avec son propre code de calcul Vulkan, avec un backend HIP optionnel sous Linux et un repli CPU x86-64. Le code source est sur GitHub sous licence MIT.",
          "Le serveur propose des points d’accès de style OpenAI pour le chat, les complétions, les embeddings et l’audio, des messages de style Anthropic et une page web intégrée sur `/ui` avec chat, menu de modèles et page de téléchargement Hugging Face. La commande `ocak connect` écrit les réglages pour Claude Code, OpenCode et Pi ; selon le README, Codex n’est pas pris en charge.",
          "Les modèles hors de ses 43 architectures listées peuvent passer par un pont `llama-server` géré, selon le README, qui suppose une compilation de llama.cpp sur votre machine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment l’obtenir",
        "content": [
          "**Ocak est proposé avec des installateurs en une ligne pour Linux et Windows, en archives sur GitHub et en code source.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installateur Linux",
            "Comment l’obtenir": "`curl -fsSL` de `install.sh` du [dépôt](https://github.com/Mechres/ocak), envoyé à `sh` ; installe `ocak` et `ocakd` dans `~/.local/bin`"
          },
          {
            "Option": "Installateur Windows",
            "Comment l’obtenir": "`irm` de `install.ps1`, envoyé à `iex` ; installe dans `%LOCALAPPDATA%\\Programs\\Ocak` et l’ajoute au PATH"
          },
          {
            "Option": "Archives",
            "Comment l’obtenir": "`.tar.gz` (Linux) ou `.zip` (Windows) `x86_64` sur [GitHub Releases](https://github.com/Mechres/ocak/releases), avec `SHA256SUMS.txt`"
          },
          {
            "Option": "Compiler depuis les sources",
            "Comment l’obtenir": "Rust (stable), un pilote Vulkan 1.3 et `glslc` ou `glslangValidator` ; `cargo build --release`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Mechres/ocak), licence MIT"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Introuvable ; la FAQ du site indique l’absence de télémétrie"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit"
          }
        ],
        "note": "Commandes et chemins selon le README, lus le 25 décembre 2026. La page du site que nous avons lue affichait la version 0.17.0, alors que GitHub Releases liste la 0.19.0 du 25 décembre 2026."
      },
      "platforms": {
        "id": "platforms",
        "title": "Plateformes et cartes graphiques",
        "content": [
          "**Ocak vise Vulkan sous Windows et Linux, et le README nomme les cartes sur lesquelles il a été vérifié.** L’éditeur développe sur une AMD Radeon RX 6700 XT de 12 Go ; le README cite aussi d’autres cartes AMD, l’Intel Iris Xe et des cartes NVIDIA, et indique que les vérifications sous Windows ont utilisé une RTX 3080 Ti et une RX 7600 XT.",
          "Le backend HIP pour AMD ne fonctionne que sous Linux, et sous Windows le README dit que Vulkan est plus lent avec les grands modèles à mélange d’experts. La lecture de la température et de la puissance du GPU via le pilote est elle aussi réservée à Linux."
        ],
        "items": [
          "Les tableaux de vitesse du README et sa comparaison avec llama.cpp viennent de la machine de test de l’éditeur ; PromptQuorum ne les a pas refaits.",
          "Parmi les issues GitHub ouvertes lors de la lecture figurent une erreur de périphérique perdu sur une carte RDNA4 et un rapport de mémoire insuffisante sous Vulkan."
        ]
      },
      "security": {
        "id": "security",
        "title": "Scripts d’installation, réseau et accès",
        "content": [
          "**Les installateurs en une ligne exécutent un script téléchargé depuis GitHub : lisez-le d’abord.** Le README dit que l’installateur vérifie `SHA256SUMS.txt`, et vous pouvez télécharger l’archive à la place.",
          "D’après la FAQ du site, Ocak n’a ni télémétrie ni appels réseau en arrière-plan et ne contacte huggingface.co que lorsque vous récupérez, évaluez ou téléchargez des modèles. Par défaut, `ocakd` écoute sur 127.0.0.1 et n’accepte que des en-têtes Host de bouclage ; une option `--api-key` le protège, et lier une adresse hors bouclage exige une clé, selon la documentation du serveur."
        ],
        "items": [
          "Nous n’avons trouvé sur le site ni politique de confidentialité, ni conditions, ni mentions légales.",
          "Selon le README, `ocak connect` garde une copie `.ocak-backup` du fichier de réglages avant la première modification."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Utilisateurs de Windows ou Linux avec une carte AMD, Intel ou NVIDIA** qui veulent un moteur GPU sans installer CUDA ni ROCm.",
          "**Développeurs qui pointent Claude Code, OpenCode ou un client OpenAI vers un modèle local** et veulent un seul serveur pour cela.",
          "**Bricoleurs qui lisent du code Rust et de shaders** et comparent volontiers les moteurs sur leur propre carte."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas vérifié",
        "items": [
          "**Les vitesses annoncées.** Le README montre des vitesses de décodage et une comparaison avec llama.cpp sur la RX 6700 XT de l’éditeur ; PromptQuorum n’a rien mesuré.",
          "**Windows, NVIDIA et Intel.** Les notes de version v0.19.0 disent que l’éditeur ne les a pas testés pour cette version.",
          "**Quelle version est à jour.** La page du site que nous avons lue affichait 0.17.0, alors que GitHub liste la 0.19.0 du 25 décembre 2026 ; les versions sont fréquentes.",
          "**Les informations sur l’entreprise.** Le site ne nomme aucune société et nous n’avons trouvé ni mentions légales ni page de confidentialité ; nous n’indiquons donc aucun lieu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Type",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Type": "Application de bureau et serveur",
            "Différence principale": "Fondée sur llama.cpp, avec interface web et de nombreux formats de modèles pris en charge"
          },
          {
            "Outil": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Type": "Serveur de modèles local",
            "Différence principale": "Serveur compatible OpenAI pour Windows et Linux, réglé pour le matériel AMD"
          },
          {
            "Outil": "[candle-vllm](/fr/power-local-llm/candle-vllm-review)",
            "Type": "Moteur en Rust",
            "Différence principale": "Serveur d’inférence en Rust fondé sur la bibliothèque Candle"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Type": "Environnement d’exécution",
            "Différence principale": "Environnement en ligne de commande avec bibliothèque de modèles et API compatible OpenAI"
          }
        ],
        "note": "D’après nos avis et les descriptions des projets eux-mêmes ; aucun n’a été testé face à Ocak."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Ocak fonctionne-t-il sur un Mac ou un ordinateur ARM ?",
            "a": "Non. Le site indique qu’il n’y a ni version macOS ou Apple Silicon ni binaire ARM64 ; seuls Windows et Linux en x86-64 sont proposés."
          },
          {
            "q": "Faut-il CUDA ou ROCm ?",
            "a": "Non. Selon le README, il se compile et s’exécute avec son propre code Vulkan, sans CUDA, ROCm ni llama.cpp ; ROCm n’est nécessaire que pour le backend HIP optionnel sous Linux."
          },
          {
            "q": "Puis-je l’utiliser avec Claude Code ?",
            "a": "Oui. Selon le README, `ocak connect claude` écrit les réglages de Claude Code pour le serveur local ; Codex n’est pas pris en charge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ocak mérite un coup d’œil si vous utilisez Windows ou Linux en x86-64 avec une carte graphique récente et voulez un moteur Rust avec son propre code Vulkan. Vérifiez d’abord l’exigence Vulkan 1.3, lisez le script d’installation avant de l’exécuter et considérez les chiffres de vitesse comme ceux de l’éditeur. Cet avis repose sur des sources publiées ; rien n’a été exécuté."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web d’Ocak](https://ocak.mechres.dev/) — lu le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/Mechres/ocak) — README, documentation du serveur et licence, lus le 25 décembre 2026.",
          "[Version GitHub v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — publiée le 25 décembre 2026, notes de version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[KoboldCpp: Avis](/fr/power-local-llm/koboldcpp-review) — Application de bureau et serveur.",
          "[Lemonade: Avis](/fr/power-local-llm/lemonade-review) — Serveur de modèles local.",
          "[candle-vllm: Avis](/fr/power-local-llm/candle-vllm-review) — Moteur en Rust.",
          "[Ollama: Avis](/fr/power-local-llm/ollama-review) — Environnement d’exécution.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "OcakにMac版とARM版はない：先にGPUを確認",
    "seoTitle": "OcakにMac版とARM版はない：先にGPUを確認",
    "intro": "Ocakは、Rustで書かれた無料のオープンソースのLLM推論エンジン兼APIサーバーです。独自のVulkanコードでGGUFモデルをグラフィックスカード上で動かし、OpenAI風とAnthropic風のAPIを備えます。このレビューは[公式サイト](https://ocak.mechres.dev/)、[GitHubリポジトリ](https://github.com/Mechres/ocak)と最新リリースを2026年12月25日に読んだ内容に基づいており、PromptQuorumはOcakをインストールもテストもしていません。",
    "metaDescription": "Ocakのレビュー。独自のVulkanコードを持つRust製LLMエンジンで、対応はWindowsとLinuxのx86-64のみ。インストールスクリプト、GPU要件、確認できなかった点。",
    "twitterDescription": "Ocakのレビュー：動作するシステム、Vulkan 1.3要件がお使いのグラフィックスカードに意味すること、インストールスクリプトの仕組み、未確認の点をまとめました。",
    "audience": "WindowsまたはLinuxでAMD、Intel、NVIDIAのグラフィックスカードを使い、Ocakに必要なもの、導入されるもの、開発元自身の主張がどれかを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak レビュー",
    "targetKeywords": [
      "ocak llm エンジン",
      "ocak vulkan 推論",
      "ocak rust llm サーバー",
      "ocak github",
      "ocak openai互換",
      "ocak windows linux",
      "vulkan gguf エンジン"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OcakはWindowsとLinuxのx86-64向けの推論エンジン兼サーバーで、Mac版もARM版もありません。** **Vulkan 1.3対応のグラフィックスドライバーが必要で、なければ低速なCPUモードのみとなります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Ocakは自分のパソコンで動きますか？",
        "answer": "x86-64プロセッサーのWindowsまたはLinuxのパソコンに限られます。公式サイトによると、macOSやApple Silicon向けのバージョンも、ARM64のバイナリもありません。グラフィックスカードについては、READMEが16ビット浮動小数点と8ビット整数に対応したVulkan 1.3ドライバーを求めており、古いカードは拒否されますが、CPUモードを使えます。",
        "bullets": [
          "無料で、MITライセンスのオープンソースです。",
          "READMEにはLinuxとWindows向けのインストーラーとソースからのビルドが載っています。",
          "サーバーは既定で127.0.0.1のポート8090で待ち受けます。"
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
        "label": "Ocakをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Ocakとは",
        "anchor": "what-is-ocak"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "対応環境とグラフィックスカード",
        "anchor": "platforms"
      },
      {
        "label": "インストールスクリプト、ネットワーク、アクセス",
        "anchor": "security"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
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
            "text": "OcakはRust製のプログラムで、GGUFモデルファイルをVulkan経由でグラフィックスカードに読み込み、ローカルAPIとして他のアプリに提供します。"
          },
          {
            "type": "plain-terms",
            "text": "サーバーを1つ起動し、そのWebページを開くかOpenAI風のクライアントを向けると、モデルは自分のグラフィックスカード上で動きます。"
          }
        ],
        "items": [
          "現在のバージョン：0.19.0、2026年12月25日にGitHubで公開。",
          "対応環境：x86-64のWindowsとLinuxのみ。Vulkan 1.3とCPUへの代替モードあり。",
          "費用：MITライセンスで無料。",
          "開発元：サイトに運営者として企業名も個人名も記載がありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報のみに基づき、2026年12月25日に読みました。PromptQuorumは何もインストール・実行していないため、速度、安定性、対応カードは評価しておらず、記載の速度は開発元のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ocakをインストールする前に",
        "content": "**実行する前に、お使いの環境を確認し、インストールスクリプトを読んでください。**",
        "items": [
          "環境：x86-64のWindowsまたはLinuxのみ。[公式サイト](https://ocak.mechres.dev/)によると、macOSやApple Silicon向けも、ARM64のバイナリもありません。",
          "グラフィックスドライバー：[README](https://github.com/Mechres/ocak)は、16ビット浮動小数点、8ビット整数、8ビットストレージに対応したVulkan 1.3を求めます。GTX 750 Tiのような古いカードは拒否され、低速な代替として`--backend cpu`があります。",
          "インストールコマンド：1行インストーラーはGitHubのスクリプトをそのままシェルに渡します。先にリポジトリの`install.sh`または`install.ps1`を開いて確認してください。",
          "リリースノート：[v0.19.0のリリース](https://github.com/Mechres/ocak/releases/tag/v0.19.0)によると、開発元はこのリリースでWindows、NVIDIA、Intelをテストしていません。",
          "このページの追加点：対応環境の制限、インストールスクリプトの注意点、4つの代替ツールを1か所にまとめました。"
        ],
        "note": "2026年12月25日に読みました。PromptQuorumはOcakをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Ocakとは",
        "content": [
          "**Ocakは単体のチャットアプリではなく、LLM推論エンジン兼APIサーバーです。モデルを読み込むのがOcakで、会話は他のツールが行います。** [README](https://github.com/Mechres/ocak)によると、Rustでゼロから書かれ、独自のVulkan計算コードでGGUFモデルをグラフィックスカード上で実行します。LinuxではオプションのHIPバックエンドと、x86-64のCPU代替モードもあります。ソースはMITライセンスでGitHubにあります。",
          "サーバーは、チャット、補完、埋め込み、音声のOpenAI風エンドポイントとAnthropic風のメッセージAPIに加え、`/ui`にチャット、モデルメニュー、Hugging Faceのダウンロードページを備えたWebページを持ちます。`ocak connect`コマンドはClaude Code、OpenCode、Pi向けの設定を書き込みます。READMEによるとCodexは非対応です。",
          "READMEによると、掲載された43のアーキテクチャ以外のモデルは、管理された`llama-server`ブリッジ経由で提供できますが、お使いのマシンにllama.cppのビルドが必要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Ocakは、LinuxとWindows向けの1行インストーラー、GitHubのアーカイブ、ソースコードで入手できます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Linuxインストーラー",
            "入手方法": "[リポジトリ](https://github.com/Mechres/ocak)の`install.sh`を`curl -fsSL`で取得して`sh`に渡す。`ocak`と`ocakd`を`~/.local/bin`に導入"
          },
          {
            "項目": "Windowsインストーラー",
            "入手方法": "`install.ps1`を`irm`で取得して`iex`に渡す。`%LOCALAPPDATA%\\Programs\\Ocak`に導入しPATHに追加"
          },
          {
            "項目": "アーカイブ",
            "入手方法": "[GitHub Releases](https://github.com/Mechres/ocak/releases)の`x86_64`用`.tar.gz`（Linux）または`.zip`（Windows）。`SHA256SUMS.txt`付き"
          },
          {
            "項目": "ソースからビルド",
            "入手方法": "Rust（stable）、Vulkan 1.3ドライバー、`glslc`または`glslangValidator`。`cargo build --release`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/Mechres/ocak)、MITライセンス"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "見つかりません。サイトのFAQにはテレメトリなしとあります"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          }
        ],
        "note": "コマンドとパスはREADMEによるもので、2026年12月25日に読みました。読んだサイトのページはバージョン0.17.0を示していましたが、GitHub Releasesには2026年12月25日付の0.19.0があります。"
      },
      "platforms": {
        "id": "platforms",
        "title": "対応環境とグラフィックスカード",
        "content": [
          "**OcakはWindowsとLinuxでVulkanを対象とし、READMEは検証したカードを挙げています。** 開発元は12 GBのAMD Radeon RX 6700 XTで開発しています。READMEは他のAMDカード、Intel Iris Xe、NVIDIAカードも挙げ、Windowsでの確認にはRTX 3080 TiとRX 7600 XTを使ったとしています。",
          "AMD向けのHIPバックエンドはLinuxのみで、Windowsでは大型のMixture-of-ExpertsモデルでVulkanが遅いとREADMEにあります。ドライバー経由でのGPU温度や電力の読み取りもLinuxのみです。"
        ],
        "items": [
          "READMEの速度表とllama.cppとの比較は開発元のテストマシンによるもので、PromptQuorumは再現していません。",
          "読んだ時点で開いていたGitHubのIssueには、RDNA4カードでのデバイスロストエラーと、Vulkanでのメモリ不足の報告があります。"
        ]
      },
      "security": {
        "id": "security",
        "title": "インストールスクリプト、ネットワーク、アクセス",
        "content": [
          "**1行インストーラーはGitHubから取得したスクリプトを実行するため、先に中身を読んでください。** READMEによるとインストーラーは`SHA256SUMS.txt`を確認し、代わりにアーカイブを手動でダウンロードすることもできます。",
          "サイトのFAQによると、Ocakにはテレメトリもバックグラウンドのネットワーク通信もなく、モデルの取得、評価、ダウンロード時にだけhuggingface.coに接続します。`ocakd`は既定で127.0.0.1で待ち受け、ループバックのHostヘッダーのみ受け付けます。任意の`--api-key`で保護でき、サーバーのドキュメントによると、ループバック以外のアドレスにバインドするにはキーが必要です。"
        ],
        "items": [
          "サイトにプライバシーポリシー、利用規約、法的表示のページは見つかりませんでした。",
          "READMEによると、`ocak connect`は最初の変更の前に設定ファイルの`.ocak-backup`コピーを残します。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**AMD、Intel、NVIDIAのカードを使うWindowsまたはLinuxのユーザー**で、CUDAやROCmを入れずにGPUエンジンを使いたい方。",
          "**Claude Code、OpenCode、OpenAIクライアントをローカルモデルに向ける開発者**で、そのためのサーバーを1つ用意したい方。",
          "**Rustやシェーダーのコードを読める愛好家**で、自分のカードでエンジンを比べたい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度の主張。** READMEは開発元のRX 6700 XTでのデコード速度とllama.cppとの比較を示しています。PromptQuorumは何も測定していません。",
          "**Windows、NVIDIA、Intel。** v0.19.0のリリースノートによると、開発元はこのリリースでこれらをテストしていません。",
          "**どのバージョンが最新か。** 読んだサイトのページは0.17.0でしたが、GitHubには2026年12月25日付の0.19.0があり、リリースは頻繁です。",
          "**会社情報。** サイトに企業名はなく、法的表示やプライバシーのページも見つからなかったため、所在地は記載しません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "ツール",
          "種類",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "種類": "デスクトップアプリとサーバー",
            "主な違い": "llama.cppをベースに、Webインターフェースと多くのモデル形式に対応"
          },
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "種類": "ローカルモデルサーバー",
            "主な違い": "WindowsとLinux向けのOpenAI互換サーバーで、AMDハードウェア向けに調整"
          },
          {
            "ツール": "[candle-vllm](/ja/power-local-llm/candle-vllm-review)",
            "種類": "Rust製エンジン",
            "主な違い": "Candleライブラリを基盤にしたRust製の推論サーバー"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "種類": "ランタイム",
            "主な違い": "モデルライブラリとOpenAI互換APIを持つコマンドラインのランタイム"
          }
        ],
        "note": "当サイトのレビューと各プロジェクトの説明に基づいています。いずれもOcakとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OcakはMacやARMのパソコンで動きますか？",
            "a": "いいえ。公式サイトによると、macOSやApple Silicon向けも、ARM64のバイナリもなく、提供されるのはx86-64のWindowsとLinuxのみです。"
          },
          {
            "q": "CUDAやROCmは必要ですか？",
            "a": "いいえ。READMEによると、独自のVulkanコードでビルド・実行でき、CUDA、ROCm、llama.cppは不要です。ROCmが必要なのはLinuxのオプションのHIPバックエンドだけです。"
          },
          {
            "q": "Claude Codeと一緒に使えますか？",
            "a": "はい。READMEによると、`ocak connect claude`がローカルサーバー向けのClaude Code設定を書き込みます。Codexは非対応です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "x86-64のWindowsまたはLinuxで比較的新しいグラフィックスカードを使い、独自のVulkanコードを持つRust製エンジンを試したいなら、Ocakは見る価値があります。まずVulkan 1.3の要件を確認し、実行前にインストールスクリプトを読み、速度の数値は開発元自身のものとして扱ってください。このレビューは公開情報に基づいており、実行はしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Ocak公式サイト](https://ocak.mechres.dev/) — 2026年12月25日に閲覧。",
          "[GitHubリポジトリ](https://github.com/Mechres/ocak) — README、サーバーのドキュメント、ライセンスを2026年12月25日に閲覧。",
          "[GitHubリリースv0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — 2026年12月25日公開、リリースノート。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[KoboldCpp: レビュー](/ja/power-local-llm/koboldcpp-review) — デスクトップアプリとサーバー。",
          "[Lemonade: レビュー](/ja/power-local-llm/lemonade-review) — ローカルモデルサーバー。",
          "[candle-vllm: レビュー](/ja/power-local-llm/candle-vllm-review) — Rust製エンジン。",
          "[Ollama: レビュー](/ja/power-local-llm/ollama-review) — ランタイム。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Ocak 没有 Mac 和 ARM 版：先查显卡",
    "seoTitle": "Ocak 没有 Mac 和 ARM 版：先查显卡",
    "intro": "Ocak 是用 Rust 编写的免费开源 LLM 推理引擎和 API 服务器。它用自有的 Vulkan 代码在显卡上运行 GGUF 模型，并提供 OpenAI 和 Anthropic 风格的 API。本评价基于[官网](https://ocak.mechres.dev/)、[GitHub 仓库](https://github.com/Mechres/ocak)及其最新发布版，阅读于2026年12月25日；PromptQuorum 没有安装或测试过 Ocak。",
    "metaDescription": "Ocak 评价：用 Rust 编写、带自有 Vulkan 代码的 LLM 引擎，仅支持 x86-64 的 Windows 和 Linux。安装脚本、显卡要求和未能核实的内容。",
    "twitterDescription": "Ocak 评价：它能在哪些系统运行、Vulkan 1.3 要求对你的显卡意味着什么、安装脚本如何工作，以及哪些内容尚未核实。",
    "audience": "在 Windows 或 Linux 上使用 AMD、Intel 或 NVIDIA 显卡，想了解 Ocak 需要什么、会安装什么、哪些说法来自开发者自己的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak 评价",
    "targetKeywords": [
      "ocak llm 引擎",
      "ocak vulkan 推理",
      "ocak rust llm 服务器",
      "ocak github",
      "ocak 兼容 openai",
      "ocak windows linux",
      "vulkan gguf 引擎"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak 是面向 x86-64 的 Windows 和 Linux 的推理引擎与服务器，没有 Mac 或 ARM 版本。** **它需要支持 Vulkan 1.3 的显卡驱动；没有的话只剩速度很慢的 CPU 模式。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Ocak 能在我的电脑上运行吗？",
        "answer": "只有 x86-64 处理器的 Windows 或 Linux 电脑可以。官网称没有 macOS 或 Apple Silicon 版本，也没有 ARM64 程序。对于显卡，README 要求支持 16 位浮点和 8 位整数的 Vulkan 1.3 驱动；较旧的显卡会被拒绝，但可使用 CPU 模式。",
        "bullets": [
          "免费，采用 MIT 许可证开源。",
          "README 列出了 Linux 和 Windows 的安装程序以及从源码构建的方式。",
          "服务器默认监听 127.0.0.1，端口 8090。"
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
        "label": "安装 Ocak 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Ocak",
        "anchor": "what-is-ocak"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "平台与显卡",
        "anchor": "platforms"
      },
      {
        "label": "安装脚本、网络与访问",
        "anchor": "security"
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
        "label": "竞品与替代方案",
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
            "text": "Ocak 是一个 Rust 程序，通过 Vulkan 把 GGUF 模型文件加载到你的显卡上，并以本地 API 提供给其他应用。"
          },
          {
            "type": "plain-terms",
            "text": "你启动一个服务器，打开它的网页或让 OpenAI 风格的客户端连接它，模型就在你自己的显卡上运行。"
          }
        ],
        "items": [
          "当前版本：0.19.0，2026年12月25日在 GitHub 发布。",
          "平台：仅限 x86-64 的 Windows 和 Linux，需要 Vulkan 1.3，另有 CPU 备用模式。",
          "费用：MIT 许可证，免费。",
          "开发者：官网未列出任何公司或个人作为运营方。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅基于已公开的资料，阅读于2026年12月25日。PromptQuorum 没有安装或运行任何内容，因此未评估速度、稳定性和显卡支持；文中的速度均为开发者自己的数据。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Ocak 之前",
        "content": "**运行之前，请先确认你的系统，并阅读安装脚本。**",
        "items": [
          "系统：仅限 x86-64 的 Windows 或 Linux；据[官网](https://ocak.mechres.dev/)，没有 macOS 或 Apple Silicon 版本，也没有 ARM64 程序。",
          "显卡驱动：[README](https://github.com/Mechres/ocak) 要求支持 16 位浮点、8 位整数和 8 位存储的 Vulkan 1.3；GTX 750 Ti 等较旧显卡会被拒绝，`--backend cpu` 是较慢的备用方案。",
          "安装命令：一行安装程序会把 GitHub 上的脚本直接交给你的 shell；请先在仓库中打开 `install.sh` 或 `install.ps1` 查看。",
          "发布说明：据 [v0.19.0 发布版](https://github.com/Mechres/ocak/releases/tag/v0.19.0)，开发者在该版本中没有测试 Windows、NVIDIA 和 Intel。",
          "本页补充：平台限制、安装脚本的注意事项，以及四个替代方案。"
        ],
        "note": "阅读于2026年12月25日；PromptQuorum 没有安装或测试过 Ocak。"
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "什么是 Ocak",
        "content": [
          "**Ocak 是 LLM 推理引擎和 API 服务器，本身不是聊天应用：它负责加载模型，对话由你的其他工具完成。** 据 [README](https://github.com/Mechres/ocak)，它用 Rust 从零编写，通过自有的 Vulkan 计算代码在显卡上运行 GGUF 模型，在 Linux 上有可选的 HIP 后端，并有 x86-64 的 CPU 备用模式。源码在 GitHub 上，采用 MIT 许可证。",
          "服务器提供 OpenAI 风格的聊天、补全、嵌入和音频端点，以及 Anthropic 风格的消息接口；`/ui` 提供内置网页，含聊天、模型菜单和 Hugging Face 下载页面。`ocak connect` 命令会为 Claude Code、OpenCode 和 Pi 写入设置；README 称不支持 Codex。",
          "据 README，列出的 43 种架构之外的模型可以通过受管的 `llama-server` 桥接提供，但这需要你的电脑上有 llama.cpp 的构建。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Ocak 提供 Linux 和 Windows 的一行安装程序、GitHub 上的压缩包和源代码。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Linux 安装程序",
            "获取方式": "用 `curl -fsSL` 获取[仓库](https://github.com/Mechres/ocak)中的 `install.sh` 并交给 `sh`；把 `ocak` 和 `ocakd` 装到 `~/.local/bin`"
          },
          {
            "项目": "Windows 安装程序",
            "获取方式": "用 `irm` 获取 `install.ps1` 并交给 `iex`；装到 `%LOCALAPPDATA%\\Programs\\Ocak` 并加入 PATH"
          },
          {
            "项目": "压缩包",
            "获取方式": "[GitHub Releases](https://github.com/Mechres/ocak/releases) 上的 `x86_64` `.tar.gz`（Linux）或 `.zip`（Windows），附 `SHA256SUMS.txt`"
          },
          {
            "项目": "从源码构建",
            "获取方式": "Rust（stable）、Vulkan 1.3 驱动以及 `glslc` 或 `glslangValidator`；`cargo build --release`"
          },
          {
            "项目": "官网",
            "获取方式": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Mechres/ocak)，MIT 许可证"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到；官网常见问题称没有遥测"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          }
        ],
        "note": "命令和路径依据 README，阅读于2026年12月25日。我们读到的官网页面显示版本 0.17.0，而 GitHub Releases 列有2026年12月25日的 0.19.0。"
      },
      "platforms": {
        "id": "platforms",
        "title": "平台与显卡",
        "content": [
          "**Ocak 在 Windows 和 Linux 上以 Vulkan 为目标，README 列出了验证过的显卡。** 开发者在 12 GB 的 AMD Radeon RX 6700 XT 上开发；README 还列出其他 AMD 显卡、Intel Iris Xe 和 NVIDIA 显卡，并称 Windows 上的验证使用了 RTX 3080 Ti 和 RX 7600 XT。",
          "面向 AMD 的 HIP 后端只能在 Linux 上使用；README 称在 Windows 上，运行大型混合专家模型时 Vulkan 更慢。通过驱动读取 GPU 温度和功耗同样只限 Linux。"
        ],
        "items": [
          "README 中的速度表以及与 llama.cpp 的对比来自开发者自己的测试机器；PromptQuorum 没有复现。",
          "阅读时 GitHub 上未关闭的 issue 包括 RDNA4 显卡上的设备丢失错误和 Vulkan 下的显存不足报告。"
        ]
      },
      "security": {
        "id": "security",
        "title": "安装脚本、网络与访问",
        "content": [
          "**一行安装程序会运行从 GitHub 下载的脚本，所以请先阅读它。** README 称安装程序会核对 `SHA256SUMS.txt`，你也可以改为下载压缩包。",
          "据官网常见问题，Ocak 没有遥测，也没有后台网络请求，只在你拉取、评估或下载模型时才联系 huggingface.co。`ocakd` 默认监听 127.0.0.1，只接受回环地址的 Host 头；可选的 `--api-key` 提供保护，据服务器文档，绑定非回环地址需要密钥。"
        ],
        "items": [
          "我们没有在官网上找到隐私政策、条款或法律声明页面。",
          "据 README，`ocak connect` 在首次修改前会保留设置文件的 `.ocak-backup` 副本。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用 AMD、Intel 或 NVIDIA 显卡的 Windows 或 Linux 用户**，想要不装 CUDA 或 ROCm 的 GPU 引擎。",
          "**把 Claude Code、OpenCode 或 OpenAI 客户端指向本地模型的开发者**，想为此用一个服务器。",
          "**能读 Rust 和着色器代码的爱好者**，喜欢在自己的显卡上比较引擎。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度说法。** README 展示了开发者 RX 6700 XT 上的解码速度以及与 llama.cpp 的对比；PromptQuorum 未做任何测量。",
          "**Windows、NVIDIA 和 Intel。** v0.19.0 的发布说明称，开发者在该版本中没有测试这些平台。",
          "**哪个版本是最新的。** 我们读到的官网页面显示 0.17.0，而 GitHub 列有2026年12月25日的 0.19.0；发布很频繁。",
          "**公司信息。** 官网没有提及任何公司，我们也没有找到法律声明或隐私页面，因此不标注所在地。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "类型",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "类型": "桌面应用与服务器",
            "主要区别": "基于 llama.cpp，带网页界面，支持多种模型格式"
          },
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "类型": "本地模型服务器",
            "主要区别": "面向 Windows 和 Linux 的 OpenAI 兼容服务器，针对 AMD 硬件调优"
          },
          {
            "工具": "[candle-vllm](/zh/power-local-llm/candle-vllm-review)",
            "类型": "Rust 引擎",
            "主要区别": "基于 Candle 库的 Rust 推理服务器"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "类型": "运行时",
            "主要区别": "带模型库和 OpenAI 兼容 API 的命令行运行时"
          }
        ],
        "note": "依据我们的评价和各项目自己的说明；均未与 Ocak 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Ocak 能在 Mac 或 ARM 电脑上运行吗？",
            "a": "不能。官网称没有 macOS 或 Apple Silicon 版本，也没有 ARM64 程序；只提供 x86-64 的 Windows 和 Linux。"
          },
          {
            "q": "需要 CUDA 或 ROCm 吗？",
            "a": "不需要。据 README，它用自有的 Vulkan 代码构建和运行，不需要 CUDA、ROCm 或 llama.cpp；只有 Linux 上可选的 HIP 后端才需要 ROCm。"
          },
          {
            "q": "可以和 Claude Code 一起用吗？",
            "a": "可以。据 README，`ocak connect claude` 会为本地服务器写入 Claude Code 的设置；不支持 Codex。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你在 x86-64 的 Windows 或 Linux 上使用较新的显卡，并想试试带自有 Vulkan 代码的 Rust 引擎，Ocak 值得一看。请先确认 Vulkan 1.3 的要求，运行前先读安装脚本，并把速度数字当作开发者自己的数据。本文基于公开资料，未运行任何程序。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Ocak 官网](https://ocak.mechres.dev/) — 阅读于2026年12月25日。",
          "[GitHub 仓库](https://github.com/Mechres/ocak) — README、服务器文档和许可证，阅读于2026年12月25日。",
          "[GitHub 发布版 v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — 2026年12月25日发布，发布说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[KoboldCpp: 评价](/zh/power-local-llm/koboldcpp-review) — 桌面应用与服务器。",
          "[Lemonade: 评价](/zh/power-local-llm/lemonade-review) — 本地模型服务器。",
          "[candle-vllm: 评价](/zh/power-local-llm/candle-vllm-review) — Rust 引擎。",
          "[Ollama: 评价](/zh/power-local-llm/ollama-review) — 运行时。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "Ocak não tem versão para Mac nem ARM: veja a GPU antes",
    "seoTitle": "Ocak não tem versão para Mac nem ARM: veja a GPU antes",
    "intro": "O Ocak é um motor de inferência de LLM e servidor de API gratuito e de código aberto, escrito em Rust. Ele executa modelos GGUF na placa de vídeo com código Vulkan próprio e oferece APIs no estilo da OpenAI e da Anthropic. Esta análise se baseia no [site oficial](https://ocak.mechres.dev/), no [repositório do GitHub](https://github.com/Mechres/ocak) e em sua versão mais recente, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ocak.",
    "metaDescription": "Análise do Ocak: motor LLM em Rust com Vulkan próprio, só para Windows e Linux x86-64. Scripts de instalação, requisitos de GPU e pontos não verificados.",
    "twitterDescription": "Análise do Ocak: em quais sistemas roda, o que o requisito Vulkan 1.3 significa para sua placa de vídeo, como funcionam os scripts de instalação e o que não foi verificado.",
    "audience": "Pessoas com placa de vídeo AMD, Intel ou NVIDIA no Windows ou Linux que querem saber o que o Ocak exige, o que instala e quais informações vêm do próprio autor.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Ocak",
    "targetKeywords": [
      "ocak motor llm",
      "ocak inferência vulkan",
      "ocak servidor llm rust",
      "ocak github",
      "ocak compatível com openai",
      "ocak windows linux",
      "motor gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Ocak é um motor de inferência com servidor para Windows e Linux em x86-64, sem versão para Mac nem ARM.** **Ele exige um driver gráfico com Vulkan 1.3; sem isso, resta só um modo de CPU lento.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Ocak vai rodar no meu computador?",
        "answer": "Só se for um PC com Windows ou Linux e processador x86-64. O site diz que não há versão para macOS nem Apple Silicon e nenhum binário ARM64. Para a placa de vídeo, o README pede um driver Vulkan 1.3 com suporte a ponto flutuante de 16 bits e inteiros de 8 bits; placas mais antigas são recusadas e podem usar um modo de CPU.",
        "bullets": [
          "É gratuito e de código aberto sob a licença MIT.",
          "O README lista instaladores para Linux e Windows e a compilação a partir do código-fonte.",
          "O servidor escuta por padrão em 127.0.0.1, porta 8090."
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
        "label": "Antes de instalar o Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Plataformas e placas de vídeo",
        "anchor": "platforms"
      },
      {
        "label": "Scripts de instalação, rede e acesso",
        "anchor": "security"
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
        "label": "Leituras relacionadas",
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
            "text": "O Ocak é um programa em Rust que carrega arquivos de modelo GGUF na sua placa de vídeo via Vulkan e os oferece aos seus outros aplicativos por uma API local."
          },
          {
            "type": "plain-terms",
            "text": "Você inicia um servidor, abre a página web dele ou aponta um cliente no estilo OpenAI para ele, e os modelos rodam na sua própria placa de vídeo."
          }
        ],
        "items": [
          "Versão atual: 0.19.0, publicada em 25 de dezembro de 2026 no GitHub.",
          "Plataformas: só Windows e Linux em x86-64, com Vulkan 1.3 e um modo de CPU alternativo.",
          "Custo: gratuito sob a licença MIT.",
          "Autor: o site não cita nenhuma empresa nem pessoa como responsável."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em fontes publicadas, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou nada, então velocidade, estabilidade e suporte a placas não foram avaliados; as velocidades citadas são do próprio autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Ocak",
        "content": "**Confira seu sistema e leia o script de instalação antes de executá-lo.**",
        "items": [
          "Sistema: só Windows ou Linux com processador x86-64; segundo o [site](https://ocak.mechres.dev/), não há versão para macOS nem Apple Silicon e nenhum binário ARM64.",
          "Driver gráfico: o [README](https://github.com/Mechres/ocak) exige Vulkan 1.3 com suporte a ponto flutuante de 16 bits, inteiros de 8 bits e armazenamento de 8 bits; placas antigas como a GTX 750 Ti são recusadas, e `--backend cpu` é a alternativa lenta.",
          "Comando de instalação: os instaladores de uma linha enviam um script do GitHub direto ao seu shell; abra antes `install.sh` ou `install.ps1` no repositório.",
          "Notas da versão: segundo a [versão v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0), o autor não testou Windows, NVIDIA nem Intel nessa versão.",
          "O que esta página acrescenta: os limites de plataforma, o aviso sobre o script de instalação e quatro alternativas em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ocak."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "O que é o Ocak?",
        "content": [
          "**O Ocak é um motor de inferência de LLM com servidor de API, não um aplicativo de chat por si só: ele carrega o modelo e suas outras ferramentas conversam.** Segundo o [README](https://github.com/Mechres/ocak), foi escrito do zero em Rust e executa modelos GGUF na placa de vídeo com código de computação Vulkan próprio, com um backend HIP opcional no Linux e um modo de CPU x86-64 alternativo. O código-fonte está no GitHub sob a licença MIT.",
          "O servidor oferece pontos de acesso no estilo OpenAI para chat, completions, embeddings e áudio, mensagens no estilo Anthropic e uma página web integrada em `/ui` com chat, menu de modelos e uma página de downloads do Hugging Face. O comando `ocak connect` grava as configurações para Claude Code, OpenCode e Pi; segundo o README, o Codex não é compatível.",
          "Modelos fora das 43 arquiteturas listadas podem ser atendidos por uma ponte `llama-server` gerenciada, segundo o README, que exige uma compilação do llama.cpp na sua máquina."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Ocak vem com instaladores de uma linha para Linux e Windows, como arquivos no GitHub e como código-fonte.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalador para Linux",
            "Como obter": "`curl -fsSL` de `install.sh` do [repositório](https://github.com/Mechres/ocak), enviado a `sh`; instala `ocak` e `ocakd` em `~/.local/bin`"
          },
          {
            "Opção": "Instalador para Windows",
            "Como obter": "`irm` de `install.ps1`, enviado a `iex`; instala em `%LOCALAPPDATA%\\Programs\\Ocak` e adiciona ao PATH"
          },
          {
            "Opção": "Arquivos",
            "Como obter": "`.tar.gz` (Linux) ou `.zip` (Windows) `x86_64` no [GitHub Releases](https://github.com/Mechres/ocak/releases), com `SHA256SUMS.txt`"
          },
          {
            "Opção": "Compilar do código-fonte",
            "Como obter": "Rust (stable), um driver Vulkan 1.3 e `glslc` ou `glslangValidator`; `cargo build --release`"
          },
          {
            "Opção": "Site",
            "Como obter": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Mechres/ocak), licença MIT"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Não encontrada; o FAQ do site diz que não há telemetria"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis"
          }
        ],
        "note": "Comandos e caminhos conforme o README, lidos em 25 de dezembro de 2026. A página do site que lemos mostrava a versão 0.17.0, enquanto o GitHub Releases lista a 0.19.0 de 25 de dezembro de 2026."
      },
      "platforms": {
        "id": "platforms",
        "title": "Plataformas e placas de vídeo",
        "content": [
          "**O Ocak mira o Vulkan no Windows e no Linux, e o README nomeia as placas em que foi verificado.** O autor desenvolve em uma AMD Radeon RX 6700 XT de 12 GB; o README cita também outras placas AMD, a Intel Iris Xe e placas NVIDIA, e diz que as verificações no Windows usaram uma RTX 3080 Ti e uma RX 7600 XT.",
          "O backend HIP para AMD funciona só no Linux, e no Windows o README diz que o Vulkan é mais lento com modelos grandes de mistura de especialistas. Ler a temperatura e a potência da GPU pelo driver também é exclusivo do Linux."
        ],
        "items": [
          "As tabelas de velocidade do README e sua comparação com o llama.cpp vêm da máquina de testes do autor; a PromptQuorum não as repetiu.",
          "Entre as issues abertas no GitHub no momento da leitura há um erro de dispositivo perdido em uma placa RDNA4 e um relato de falta de memória no Vulkan."
        ]
      },
      "security": {
        "id": "security",
        "title": "Scripts de instalação, rede e acesso",
        "content": [
          "**Os instaladores de uma linha executam um script baixado do GitHub, então leia-o antes.** O README diz que o instalador confere o `SHA256SUMS.txt`, e você pode baixar o arquivo no lugar.",
          "Segundo o FAQ do site, o Ocak não tem telemetria nem chamadas de rede em segundo plano e só contata o huggingface.co quando você baixa, avalia ou obtém modelos. Por padrão o `ocakd` escuta em 127.0.0.1 e só aceita cabeçalhos Host de loopback; uma opção `--api-key` o protege, e vincular um endereço que não seja de loopback exige uma chave, segundo a documentação do servidor."
        ],
        "items": [
          "Não encontramos no site política de privacidade, termos nem página de aviso legal.",
          "Segundo o README, o `ocak connect` guarda uma cópia `.ocak-backup` do arquivo de configurações antes da primeira alteração."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Windows ou Linux com placa AMD, Intel ou NVIDIA** que querem um motor de GPU sem instalar CUDA nem ROCm.",
          "**Desenvolvedores que apontam o Claude Code, o OpenCode ou um cliente OpenAI para um modelo local** e querem um servidor para isso.",
          "**Entusiastas que leem código Rust e de shaders** e gostam de comparar motores na própria placa."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Afirmações de velocidade.** O README mostra velocidades de decodificação e uma comparação com o llama.cpp na RX 6700 XT do autor; a PromptQuorum não mediu nada.",
          "**Windows, NVIDIA e Intel.** As notas da versão v0.19.0 dizem que o autor não os testou nessa versão.",
          "**Qual versão é a atual.** A página do site que lemos mostrava 0.17.0, enquanto o GitHub lista a 0.19.0 de 25 de dezembro de 2026; as versões são frequentes.",
          "**Dados da empresa.** O site não cita nenhuma empresa e não encontramos aviso legal nem página de privacidade, então não indicamos localização."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Tipo",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Tipo": "Aplicativo de desktop e servidor",
            "Principal diferença": "Baseado no llama.cpp, com interface web e muitos formatos de modelo compatíveis"
          },
          {
            "Ferramenta": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Tipo": "Servidor de modelos local",
            "Principal diferença": "Servidor compatível com OpenAI para Windows e Linux, ajustado para hardware AMD"
          },
          {
            "Ferramenta": "[candle-vllm](/pt/power-local-llm/candle-vllm-review)",
            "Tipo": "Motor em Rust",
            "Principal diferença": "Servidor de inferência em Rust baseado na biblioteca Candle"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Tipo": "Ambiente de execução",
            "Principal diferença": "Ambiente de linha de comando com biblioteca de modelos e API compatível com OpenAI"
          }
        ],
        "note": "Baseado em nossas análises e nas descrições dos próprios projetos; nenhum foi testado em comparação com o Ocak."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Ocak roda em um Mac ou em um computador ARM?",
            "a": "Não. O site diz que não há versão para macOS nem Apple Silicon e nenhum binário ARM64; só são oferecidos Windows e Linux em x86-64."
          },
          {
            "q": "Precisa de CUDA ou ROCm?",
            "a": "Não. Segundo o README, ele é compilado e executado com código Vulkan próprio, sem CUDA, ROCm nem llama.cpp; o ROCm só é necessário para o backend HIP opcional no Linux."
          },
          {
            "q": "Posso usá-lo com o Claude Code?",
            "a": "Sim. Segundo o README, `ocak connect claude` grava as configurações do Claude Code para o servidor local; o Codex não é compatível."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Ocak vale uma olhada se você usa Windows ou Linux em x86-64 com uma placa de vídeo recente e quer um motor em Rust com código Vulkan próprio. Confira primeiro o requisito de Vulkan 1.3, leia o script de instalação antes de executá-lo e trate os números de velocidade como do próprio autor. Esta análise se baseia em fontes publicadas; nada foi executado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Ocak](https://ocak.mechres.dev/) — lido em 25 de dezembro de 2026.",
          "[Repositório do GitHub](https://github.com/Mechres/ocak) — README, documentação do servidor e licença, lidos em 25 de dezembro de 2026.",
          "[Versão v0.19.0 do GitHub](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — publicada em 25 de dezembro de 2026, notas da versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[KoboldCpp: Análise](/pt/power-local-llm/koboldcpp-review) — Aplicativo de desktop e servidor.",
          "[Lemonade: Análise](/pt/power-local-llm/lemonade-review) — Servidor de modelos local.",
          "[candle-vllm: Análise](/pt/power-local-llm/candle-vllm-review) — Motor em Rust.",
          "[Ollama: Análise](/pt/power-local-llm/ollama-review) — Ambiente de execução.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Ocak بلا نسخة لماك أو ARM: افحص بطاقتك الرسومية أولًا",
    "seoTitle": "Ocak بلا نسخة لماك أو ARM: افحص بطاقتك الرسومية أولًا",
    "intro": "Ocak محرك استدلال LLM وخادم واجهات برمجية مجاني ومفتوح المصدر، مكتوب بلغة Rust. يشغّل نماذج GGUF على البطاقة الرسومية بشيفرة Vulkan خاصة به ويقدّم واجهات برمجية على نمط OpenAI وAnthropic. تستند هذه المراجعة إلى [الموقع الرسمي](https://ocak.mechres.dev/) و[مستودع GitHub](https://github.com/Mechres/ocak) وأحدث إصدار فيه، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Ocak ولم تختبرها.",
    "metaDescription": "مراجعة Ocak: محرك LLM مكتوب بلغة Rust بشيفرة Vulkan خاصة به، لويندوز ولينكس على x86-64 فقط. سكربتات التثبيت ومتطلبات البطاقة وما لم نتحقق منه.",
    "twitterDescription": "مراجعة Ocak: الأنظمة التي يعمل عليها، وما يعنيه شرط Vulkan 1.3 لبطاقتك الرسومية، وكيف تعمل سكربتات التثبيت، وما لم يُتحقق منه.",
    "audience": "أصحاب بطاقات AMD أو Intel أو NVIDIA على ويندوز أو لينكس ممن يريدون معرفة ما يحتاجه Ocak وما يثبّته وأي الادعاءات صادرة عن مطوّره نفسه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Ocak",
    "targetKeywords": [
      "محرك ocak llm",
      "استدلال ocak vulkan",
      "خادم ocak rust llm",
      "ocak github",
      "ocak متوافق مع openai",
      "ocak ويندوز لينكس",
      "محرك gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak محرك استدلال وخادم لويندوز ولينكس على x86-64، بلا نسخة لماك أو ARM.** **يحتاج إلى تعريف رسوميات يدعم Vulkan 1.3؛ وبدونه لا يبقى سوى وضع المعالج البطيء.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Ocak على حاسوبي؟",
        "answer": "فقط إذا كان حاسوب ويندوز أو لينكس بمعالج x86-64. يقول الموقع إنه لا توجد نسخة لـ macOS أو Apple Silicon ولا ملف تنفيذي لـ ARM64. أما للبطاقة الرسومية فيطلب README تعريف Vulkan 1.3 يدعم الفاصلة العائمة 16 بت والأعداد الصحيحة 8 بت؛ وتُرفض البطاقات الأقدم ويمكنها استخدام وضع المعالج.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة MIT.",
          "يذكر README مثبّتات لينكس وويندوز والبناء من المصدر.",
          "يستمع الخادم افتراضيًا على 127.0.0.1 والمنفذ 8090."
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
        "label": "قبل تثبيت Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Ocak؟",
        "anchor": "what-is-ocak"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المنصات والبطاقات الرسومية",
        "anchor": "platforms"
      },
      {
        "label": "سكربتات التثبيت والشبكة والوصول",
        "anchor": "security"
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
        "label": "المنافسون والبدائل",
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
            "text": "Ocak برنامج Rust يحمّل ملفات نماذج GGUF على بطاقتك الرسومية عبر Vulkan ويقدّمها لتطبيقاتك الأخرى عبر واجهة برمجية محلية."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل خادمًا واحدًا وتفتح صفحته أو توجّه إليه عميلًا على نمط OpenAI، فتعمل النماذج على بطاقتك الرسومية."
          }
        ],
        "items": [
          "الإصدار الحالي: 0.19.0، نُشر في 25 ديسمبر 2026 على GitHub.",
          "المنصات: ويندوز ولينكس على x86-64 فقط، مع Vulkan 1.3 ووضع احتياطي على المعالج.",
          "التكلفة: مجاني برخصة MIT.",
          "المطوّر: لا يذكر الموقع أي شركة أو شخص بصفته الجهة المشغّلة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مصادر منشورة فقط، قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum شيئًا ولم تشغّله، لذا لم تُقيَّم السرعة ولا الاستقرار ولا دعم البطاقات؛ والسرعات المذكورة من المطوّر نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Ocak",
        "content": "**افحص نظامك واقرأ سكربت التثبيت قبل تشغيله.**",
        "items": [
          "النظام: ويندوز أو لينكس بمعالج x86-64 فقط؛ ويقول [الموقع](https://ocak.mechres.dev/) إنه لا توجد نسخة لـ macOS أو Apple Silicon ولا ملف تنفيذي لـ ARM64.",
          "تعريف الرسوميات: يشترط [README](https://github.com/Mechres/ocak) إصدار Vulkan 1.3 مع دعم الفاصلة العائمة 16 بت والأعداد الصحيحة 8 بت والتخزين 8 بت؛ وتُرفض البطاقات الأقدم مثل GTX 750 Ti، ويبقى `--backend cpu` بديلًا بطيئًا.",
          "أمر التثبيت: تمرّر المثبّتات ذات السطر الواحد سكربتًا من GitHub مباشرة إلى الصدفة؛ افتح `install.sh` أو `install.ps1` في المستودع أولًا.",
          "ملاحظات الإصدار: بحسب [إصدار v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) لم يختبر المطوّر ويندوز وNVIDIA وIntel في هذا الإصدار.",
          "ما تضيفه هذه الصفحة: حدود المنصات، والتنبيه بشأن سكربت التثبيت، وأربعة بدائل في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Ocak ولم تختبرها."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "ما هو Ocak؟",
        "content": [
          "**Ocak محرك استدلال LLM وخادم واجهات برمجية، وليس تطبيق محادثة بحد ذاته: هو يحمّل النموذج وتتولى أدواتك الأخرى المحادثة.** وفق [README](https://github.com/Mechres/ocak) كُتب من الصفر بلغة Rust ويشغّل نماذج GGUF على البطاقة الرسومية بشيفرة حوسبة Vulkan خاصة به، مع واجهة HIP اختيارية على لينكس ووضع احتياطي على معالج x86-64. الشيفرة المصدرية على GitHub برخصة MIT.",
          "يقدّم الخادم نقاط وصول على نمط OpenAI للمحادثة والإكمال والتضمين والصوت، ورسائل على نمط Anthropic، وصفحة ويب مدمجة على `/ui` فيها محادثة وقائمة نماذج وصفحة تنزيل من Hugging Face. ويكتب الأمر `ocak connect` إعدادات Claude Code وOpenCode وPi؛ ويقول README إن Codex غير مدعوم.",
          "وفق README يمكن تقديم النماذج خارج البنى الثلاث والأربعين المدرجة عبر جسر `llama-server` مُدار، وهذا يتطلب بناء llama.cpp على جهازك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يتوفر Ocak بمثبّتات من سطر واحد للينكس وويندوز، وكأرشيفات على GitHub، وكشيفرة مصدرية.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "مثبّت لينكس",
            "طريقة الحصول": "أمر `curl -fsSL` على `install.sh` من [المستودع](https://github.com/Mechres/ocak) يُمرَّر إلى `sh`؛ يثبّت `ocak` و`ocakd` في `~/.local/bin`"
          },
          {
            "الخيار": "مثبّت ويندوز",
            "طريقة الحصول": "أمر `irm` على `install.ps1` يُمرَّر إلى `iex`؛ يثبّت في `%LOCALAPPDATA%\\Programs\\Ocak` ويضيفه إلى PATH"
          },
          {
            "الخيار": "الأرشيفات",
            "طريقة الحصول": "ملف `x86_64` بصيغة `.tar.gz` (لينكس) أو `.zip` (ويندوز) على [GitHub Releases](https://github.com/Mechres/ocak/releases) مع `SHA256SUMS.txt`"
          },
          {
            "الخيار": "البناء من المصدر",
            "طريقة الحصول": "Rust (stable) وتعريف Vulkan 1.3 و`glslc` أو `glslangValidator`؛ `cargo build --release`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/Mechres/ocak)، رخصة MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم نجدها؛ وتقول الأسئلة الشائعة في الموقع إنه لا توجد قياسات عن بُعد"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني"
          }
        ],
        "note": "الأوامر والمسارات وفق README، قُرئت في 25 ديسمبر 2026. أظهرت صفحة الموقع التي قرأناها الإصدار 0.17.0، بينما يسرد GitHub Releases الإصدار 0.19.0 بتاريخ 25 ديسمبر 2026."
      },
      "platforms": {
        "id": "platforms",
        "title": "المنصات والبطاقات الرسومية",
        "content": [
          "**يستهدف Ocak تقنية Vulkan على ويندوز ولينكس، ويذكر README البطاقات التي جرى التحقق عليها.** يطوّر صاحبه على بطاقة AMD Radeon RX 6700 XT بسعة 12 غيغابايت؛ ويذكر README أيضًا بطاقات AMD أخرى وIntel Iris Xe وبطاقات NVIDIA، ويقول إن فحوص ويندوز استخدمت RTX 3080 Ti وRX 7600 XT.",
          "واجهة HIP الخاصة بـ AMD تعمل على لينكس فقط، وعلى ويندوز يقول README إن Vulkan أبطأ مع نماذج خليط الخبراء الكبيرة. وقراءة حرارة وقدرة وحدة الرسوميات من التعريف خاصة بلينكس أيضًا."
        ],
        "items": [
          "جداول السرعة في README ومقارنته مع llama.cpp من جهاز الاختبار لدى المطوّر؛ ولم تكرّرها PromptQuorum.",
          "من بين مشكلات GitHub المفتوحة وقت القراءة خطأ فقدان الجهاز على بطاقة RDNA4 وبلاغ نفاد الذاكرة على Vulkan."
        ]
      },
      "security": {
        "id": "security",
        "title": "سكربتات التثبيت والشبكة والوصول",
        "content": [
          "**تشغّل المثبّتات ذات السطر الواحد سكربتًا منزّلًا من GitHub، فاقرأه أولًا.** يقول README إن المثبّت يتحقق من `SHA256SUMS.txt`، ويمكنك تنزيل الأرشيف بدلًا من ذلك.",
          "وفق الأسئلة الشائعة في الموقع لا يملك Ocak قياسات عن بُعد ولا اتصالات شبكية في الخلفية، ولا يتصل بـ huggingface.co إلا عند سحب النماذج أو تقييمها أو تنزيلها. افتراضيًا يستمع `ocakd` على 127.0.0.1 ولا يقبل إلا ترويسات Host الخاصة بالحلقة المحلية؛ ويحميه الخيار `--api-key` الاختياري، وربطه بعنوان غير محلي يتطلب مفتاحًا بحسب وثائق الخادم."
        ],
        "items": [
          "لم نجد في الموقع سياسة خصوصية ولا شروطًا ولا صفحة بيانات قانونية.",
          "وفق README يحتفظ `ocak connect` بنسخة `.ocak-backup` من ملف الإعدادات قبل أول تعديل."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو ويندوز أو لينكس ببطاقة AMD أو Intel أو NVIDIA** ممن يريدون محرك وحدة رسوميات دون تثبيت CUDA أو ROCm.",
          "**المطوّرون الذين يوجّهون Claude Code أو OpenCode أو عميل OpenAI إلى نموذج محلي** ويريدون خادمًا واحدًا لذلك.",
          "**الهواة الذين يقرؤون شيفرة Rust والمظلّلات** ويحبون مقارنة المحركات على بطاقتهم."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**ادعاءات السرعة.** يعرض README سرعات فك التشفير ومقارنة مع llama.cpp على RX 6700 XT لدى المطوّر؛ ولم تقِس PromptQuorum شيئًا.",
          "**ويندوز وNVIDIA وIntel.** تقول ملاحظات إصدار v0.19.0 إن المطوّر لم يختبرها في هذا الإصدار.",
          "**أي إصدار هو الحالي.** أظهرت صفحة الموقع التي قرأناها 0.17.0 بينما يسرد GitHub الإصدار 0.19.0 بتاريخ 25 ديسمبر 2026؛ والإصدارات متكررة.",
          "**بيانات الشركة.** لا يذكر الموقع أي شركة ولم نجد صفحة بيانات قانونية أو خصوصية، لذا لا نذكر موقعًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "النوع",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "النوع": "تطبيق مكتبي وخادم",
            "الفرق الأساسي": "مبني على llama.cpp، بواجهة ويب ودعم لصيغ نماذج كثيرة"
          },
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "النوع": "خادم نماذج محلي",
            "الفرق الأساسي": "خادم متوافق مع OpenAI لويندوز ولينكس، مضبوط لعتاد AMD"
          },
          {
            "الأداة": "[candle-vllm](/ar/power-local-llm/candle-vllm-review)",
            "النوع": "محرك Rust",
            "الفرق الأساسي": "خادم استدلال بلغة Rust مبني على مكتبة Candle"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "النوع": "بيئة تشغيل",
            "الفرق الأساسي": "بيئة تشغيل بسطر الأوامر مع مكتبة نماذج وواجهة متوافقة مع OpenAI"
          }
        ],
        "note": "استنادًا إلى مراجعاتنا ووصف المشاريع نفسها؛ ولم يُختبر أي منها مقابل Ocak."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Ocak على ماك أو حاسوب ARM؟",
            "a": "لا. يقول الموقع إنه لا توجد نسخة لـ macOS أو Apple Silicon ولا ملف تنفيذي لـ ARM64؛ والمتاح فقط ويندوز ولينكس على x86-64."
          },
          {
            "q": "هل يحتاج إلى CUDA أو ROCm؟",
            "a": "لا. وفق README يُبنى ويعمل بشيفرة Vulkan خاصة به دون CUDA أو ROCm أو llama.cpp؛ ولا يلزم ROCm إلا لواجهة HIP الاختيارية على لينكس."
          },
          {
            "q": "هل يمكنني استخدامه مع Claude Code؟",
            "a": "نعم. وفق README يكتب `ocak connect claude` إعدادات Claude Code للخادم المحلي؛ وCodex غير مدعوم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يستحق Ocak نظرة إن كنت تستخدم ويندوز أو لينكس على x86-64 مع بطاقة رسومية حديثة وتريد محرك Rust بشيفرة Vulkan خاصة. افحص شرط Vulkan 1.3 أولًا، واقرأ سكربت التثبيت قبل تشغيله، وتعامل مع أرقام السرعة على أنها من المطوّر نفسه. تستند هذه المراجعة إلى مصادر منشورة؛ ولم يُشغَّل شيء."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Ocak](https://ocak.mechres.dev/) — قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/Mechres/ocak) — README ووثائق الخادم والرخصة، قُرئت في 25 ديسمبر 2026.",
          "[إصدار GitHub v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — نُشر في 25 ديسمبر 2026، ملاحظات الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[KoboldCpp: مراجعة](/ar/power-local-llm/koboldcpp-review) — تطبيق مكتبي وخادم.",
          "[Lemonade: مراجعة](/ar/power-local-llm/lemonade-review) — خادم نماذج محلي.",
          "[candle-vllm: مراجعة](/ar/power-local-llm/candle-vllm-review) — محرك Rust.",
          "[Ollama: مراجعة](/ar/power-local-llm/ollama-review) — بيئة تشغيل.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "title": "Ocak은 Mac·ARM 버전이 없습니다: GPU부터 확인",
    "seoTitle": "Ocak은 Mac·ARM 버전이 없습니다: GPU부터 확인",
    "intro": "Ocak은 Rust로 작성된 무료 오픈소스 LLM 추론 엔진이자 API 서버입니다. 자체 Vulkan 코드로 GGUF 모델을 그래픽 카드에서 실행하고 OpenAI 및 Anthropic 방식의 API를 제공합니다. 이 리뷰는 [공식 사이트](https://ocak.mechres.dev/), [GitHub 저장소](https://github.com/Mechres/ocak)와 최신 릴리스를 2026년 12월 25일에 읽은 내용에 근거하며, PromptQuorum은 Ocak을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Ocak 리뷰: 자체 Vulkan 코드를 쓰는 Rust LLM 엔진으로 x86-64 Windows와 Linux만 지원합니다. 설치 스크립트, GPU 요건, 확인하지 못한 점을 정리했습니다.",
    "twitterDescription": "Ocak 리뷰: 어떤 시스템에서 돌아가는지, Vulkan 1.3 요건이 그래픽 카드에 뜻하는 바, 설치 스크립트의 동작, 확인하지 못한 점을 정리했습니다.",
    "audience": "Windows나 Linux에서 AMD, Intel, NVIDIA 그래픽 카드를 쓰며 Ocak이 무엇을 요구하고 무엇을 설치하며 어떤 주장이 개발자 자신의 것인지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak 리뷰",
    "targetKeywords": [
      "ocak llm 엔진",
      "ocak vulkan 추론",
      "ocak rust llm 서버",
      "ocak github",
      "ocak openai 호환",
      "ocak windows linux",
      "vulkan gguf 엔진"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ocak은 x86-64 Windows와 Linux용 추론 엔진 겸 서버이며 Mac이나 ARM 버전은 없습니다.** **Vulkan 1.3을 지원하는 그래픽 드라이버가 필요하고, 없으면 느린 CPU 모드만 남습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Ocak이 내 컴퓨터에서 실행되나요?",
        "answer": "x86-64 프로세서를 쓰는 Windows 또는 Linux PC에서만 가능합니다. 공식 사이트에 따르면 macOS나 Apple Silicon 버전과 ARM64 바이너리는 없습니다. 그래픽 카드에 대해 README는 16비트 부동소수점과 8비트 정수를 지원하는 Vulkan 1.3 드라이버를 요구하며, 오래된 카드는 거부되지만 CPU 모드를 쓸 수 있습니다.",
        "bullets": [
          "무료이며 MIT 라이선스의 오픈소스입니다.",
          "README에는 Linux와 Windows용 설치 프로그램과 소스 빌드가 나와 있습니다.",
          "서버는 기본으로 127.0.0.1의 8090 포트에서 대기합니다."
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
        "label": "Ocak 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Ocak란",
        "anchor": "what-is-ocak"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "플랫폼과 그래픽 카드",
        "anchor": "platforms"
      },
      {
        "label": "설치 스크립트, 네트워크, 접근",
        "anchor": "security"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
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
            "text": "Ocak은 Vulkan을 통해 GGUF 모델 파일을 그래픽 카드에 올리고 로컬 API로 다른 앱에 제공하는 Rust 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "서버 하나를 실행해 웹 페이지를 열거나 OpenAI 방식 클라이언트를 연결하면 모델이 내 그래픽 카드에서 실행됩니다."
          }
        ],
        "items": [
          "현재 버전: 0.19.0, 2026년 12월 25일 GitHub에 공개.",
          "플랫폼: x86-64 Windows와 Linux만 지원하며 Vulkan 1.3과 CPU 대체 모드가 있습니다.",
          "비용: MIT 라이선스로 무료.",
          "개발자: 사이트에 운영 주체로 회사나 개인의 이름이 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개된 자료만 근거로 2026년 12월 25일에 읽었습니다. PromptQuorum은 아무것도 설치하거나 실행하지 않았으므로 속도, 안정성, 카드 지원은 평가하지 않았으며, 언급된 속도는 개발자의 수치입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ocak 설치 전에",
        "content": "**실행하기 전에 시스템을 확인하고 설치 스크립트를 읽어 보십시오.**",
        "items": [
          "시스템: x86-64 Windows 또는 Linux만 지원하며, [공식 사이트](https://ocak.mechres.dev/)에 따르면 macOS나 Apple Silicon 버전과 ARM64 바이너리는 없습니다.",
          "그래픽 드라이버: [README](https://github.com/Mechres/ocak)는 16비트 부동소수점, 8비트 정수, 8비트 스토리지를 지원하는 Vulkan 1.3을 요구합니다. GTX 750 Ti 같은 오래된 카드는 거부되며 느린 대안으로 `--backend cpu`가 있습니다.",
          "설치 명령: 한 줄 설치 프로그램은 GitHub의 스크립트를 그대로 셸에 넘깁니다. 먼저 저장소의 `install.sh` 또는 `install.ps1`을 열어 확인하십시오.",
          "릴리스 노트: [v0.19.0 릴리스](https://github.com/Mechres/ocak/releases/tag/v0.19.0)에 따르면 개발자는 이 릴리스에서 Windows, NVIDIA, Intel을 테스트하지 않았습니다.",
          "이 페이지가 더하는 내용: 플랫폼 제한, 설치 스크립트 유의점, 대안 네 가지를 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 읽었습니다. PromptQuorum은 Ocak을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Ocak란",
        "content": [
          "**Ocak은 그 자체로 채팅 앱이 아니라 LLM 추론 엔진 겸 API 서버입니다. 모델은 Ocak이 불러오고 대화는 다른 도구가 합니다.** [README](https://github.com/Mechres/ocak)에 따르면 Rust로 처음부터 작성되었고, 자체 Vulkan 연산 코드로 GGUF 모델을 그래픽 카드에서 실행하며, Linux에서는 선택형 HIP 백엔드와 x86-64 CPU 대체 모드가 있습니다. 소스는 MIT 라이선스로 GitHub에 있습니다.",
          "서버는 채팅, 완성, 임베딩, 오디오용 OpenAI 방식 엔드포인트와 Anthropic 방식 메시지 API를 제공하며, `/ui`에 채팅, 모델 메뉴, Hugging Face 다운로드 페이지가 있는 내장 웹 페이지가 있습니다. `ocak connect` 명령은 Claude Code, OpenCode, Pi용 설정을 작성하며, README에 따르면 Codex는 지원되지 않습니다.",
          "README에 따르면 목록에 있는 43개 아키텍처 밖의 모델은 관리형 `llama-server` 브리지로 제공할 수 있으며, 이 경우 내 컴퓨터에 llama.cpp 빌드가 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Ocak은 Linux와 Windows용 한 줄 설치 프로그램, GitHub의 압축 파일, 소스 코드로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Linux 설치 프로그램",
            "받는 방법": "[저장소](https://github.com/Mechres/ocak)의 `install.sh`를 `curl -fsSL`로 받아 `sh`에 넘김. `ocak`과 `ocakd`를 `~/.local/bin`에 설치"
          },
          {
            "항목": "Windows 설치 프로그램",
            "받는 방법": "`install.ps1`을 `irm`으로 받아 `iex`에 넘김. `%LOCALAPPDATA%\\Programs\\Ocak`에 설치하고 PATH에 추가"
          },
          {
            "항목": "압축 파일",
            "받는 방법": "[GitHub Releases](https://github.com/Mechres/ocak/releases)의 `x86_64`용 `.tar.gz`(Linux) 또는 `.zip`(Windows), `SHA256SUMS.txt` 포함"
          },
          {
            "항목": "소스에서 빌드",
            "받는 방법": "Rust(stable), Vulkan 1.3 드라이버, `glslc` 또는 `glslangValidator`; `cargo build --release`"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Mechres/ocak), MIT 라이선스"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "찾지 못함. 사이트 FAQ에는 텔레메트리가 없다고 나와 있음"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          }
        ],
        "note": "명령과 경로는 README에 따른 것으로 2026년 12월 25일에 읽었습니다. 읽은 사이트 페이지에는 버전 0.17.0이 표시되었으나 GitHub Releases에는 2026년 12월 25일자 0.19.0이 있습니다."
      },
      "platforms": {
        "id": "platforms",
        "title": "플랫폼과 그래픽 카드",
        "content": [
          "**Ocak은 Windows와 Linux에서 Vulkan을 대상으로 하며 README는 검증한 카드를 밝힙니다.** 개발자는 12 GB AMD Radeon RX 6700 XT에서 개발합니다. README에는 다른 AMD 카드, Intel Iris Xe, NVIDIA 카드도 나오고, Windows 확인에는 RTX 3080 Ti와 RX 7600 XT를 썼다고 합니다.",
          "AMD용 HIP 백엔드는 Linux에서만 동작하고, README에 따르면 Windows에서는 큰 전문가 혼합 모델에서 Vulkan이 더 느립니다. 드라이버로 GPU 온도와 전력을 읽는 기능도 Linux 전용입니다."
        ],
        "items": [
          "README의 속도 표와 llama.cpp와의 비교는 개발자의 테스트 PC에서 나온 것이며 PromptQuorum은 재현하지 않았습니다.",
          "읽은 시점에 열려 있던 GitHub 이슈에는 RDNA4 카드의 디바이스 손실 오류와 Vulkan 메모리 부족 보고가 있습니다."
        ]
      },
      "security": {
        "id": "security",
        "title": "설치 스크립트, 네트워크, 접근",
        "content": [
          "**한 줄 설치 프로그램은 GitHub에서 받은 스크립트를 실행하므로 먼저 읽어 보십시오.** README에 따르면 설치 프로그램은 `SHA256SUMS.txt`를 확인하며, 대신 압축 파일을 직접 받을 수도 있습니다.",
          "사이트 FAQ에 따르면 Ocak에는 텔레메트리나 백그라운드 네트워크 호출이 없고, 모델을 가져오거나 평가하거나 내려받을 때만 huggingface.co에 접속합니다. `ocakd`는 기본으로 127.0.0.1에서 대기하며 루프백 Host 헤더만 받습니다. 선택 사항인 `--api-key`로 보호할 수 있고, 서버 문서에 따르면 루프백이 아닌 주소에 바인딩하려면 키가 필요합니다."
        ],
        "items": [
          "사이트에서 개인정보 처리방침, 이용 약관, 사업자 정보 페이지를 찾지 못했습니다.",
          "README에 따르면 `ocak connect`는 첫 변경 전에 설정 파일의 `.ocak-backup` 사본을 남깁니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**AMD, Intel, NVIDIA 카드를 쓰는 Windows 또는 Linux 사용자**로 CUDA나 ROCm 설치 없이 GPU 엔진을 원하는 분.",
          "**Claude Code, OpenCode, OpenAI 클라이언트를 로컬 모델에 연결하는 개발자**로 그 용도의 서버가 필요한 분.",
          "**Rust와 셰이더 코드를 읽을 수 있는 애호가**로 자신의 카드에서 엔진을 비교하고 싶은 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**속도 주장.** README는 개발자의 RX 6700 XT에서의 디코딩 속도와 llama.cpp와의 비교를 보여 줍니다. PromptQuorum은 아무것도 측정하지 않았습니다.",
          "**Windows, NVIDIA, Intel.** v0.19.0 릴리스 노트에 따르면 개발자는 이 릴리스에서 이들을 테스트하지 않았습니다.",
          "**어느 버전이 최신인지.** 읽은 사이트 페이지에는 0.17.0이 표시되었으나 GitHub에는 2026년 12월 25일자 0.19.0이 있으며 릴리스가 잦습니다.",
          "**회사 정보.** 사이트에 회사 이름이 없고 사업자 정보나 개인정보 페이지도 찾지 못해 소재지를 적지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "유형",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "유형": "데스크톱 앱과 서버",
            "주요 차이": "llama.cpp 기반이며 웹 인터페이스와 다양한 모델 형식을 지원"
          },
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "유형": "로컬 모델 서버",
            "주요 차이": "Windows와 Linux용 OpenAI 호환 서버로 AMD 하드웨어에 맞춰 조정"
          },
          {
            "도구": "[candle-vllm](/ko/power-local-llm/candle-vllm-review)",
            "유형": "Rust 엔진",
            "주요 차이": "Candle 라이브러리 기반의 Rust 추론 서버"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "유형": "런타임",
            "주요 차이": "모델 라이브러리와 OpenAI 호환 API를 갖춘 명령줄 런타임"
          }
        ],
        "note": "당사 리뷰와 각 프로젝트의 자체 설명에 근거합니다. 어느 것도 Ocak과 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ocak은 Mac이나 ARM 컴퓨터에서 실행되나요?",
            "a": "아니요. 공식 사이트에 따르면 macOS나 Apple Silicon 버전과 ARM64 바이너리는 없으며, x86-64 Windows와 Linux만 제공됩니다."
          },
          {
            "q": "CUDA나 ROCm이 필요한가요?",
            "a": "아니요. README에 따르면 자체 Vulkan 코드로 빌드하고 실행하며 CUDA, ROCm, llama.cpp가 필요 없습니다. ROCm은 Linux의 선택형 HIP 백엔드에만 필요합니다."
          },
          {
            "q": "Claude Code와 함께 쓸 수 있나요?",
            "a": "가능합니다. README에 따르면 `ocak connect claude`가 로컬 서버용 Claude Code 설정을 작성하며, Codex는 지원되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "x86-64 Windows나 Linux에서 비교적 최신 그래픽 카드를 쓰고 자체 Vulkan 코드를 가진 Rust 엔진을 시험해 보고 싶다면 Ocak을 살펴볼 만합니다. 먼저 Vulkan 1.3 요건을 확인하고, 실행 전에 설치 스크립트를 읽고, 속도 수치는 개발자 자신의 것으로 받아들이십시오. 이 리뷰는 공개 자료에 근거하며 실행은 하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ocak 공식 사이트](https://ocak.mechres.dev/) — 2026년 12월 25일에 읽음.",
          "[GitHub 저장소](https://github.com/Mechres/ocak) — README, 서버 문서, 라이선스를 2026년 12월 25일에 읽음.",
          "[GitHub 릴리스 v0.19.0](https://github.com/Mechres/ocak/releases/tag/v0.19.0) — 2026년 12월 25일 공개, 릴리스 노트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[KoboldCpp: 리뷰](/ko/power-local-llm/koboldcpp-review) — 데스크톱 앱과 서버.",
          "[Lemonade: 리뷰](/ko/power-local-llm/lemonade-review) — 로컬 모델 서버.",
          "[candle-vllm: 리뷰](/ko/power-local-llm/candle-vllm-review) — Rust 엔진.",
          "[Ollama: 리뷰](/ko/power-local-llm/ollama-review) — 런타임.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
