// Janus Review: the daily GitHub update check and what the site does not lead with
// Slug: janus-review
// Companion to: lm-studio-review, lemonade-review, llama-swap-review, ollama-review
// Sources (all read 2026-12-25, no hands-on testing): adeptuscamini.com/janus.html (+ privacy, terms, about pages; robots.txt allows all agents),
// github.com/Vibra-Ingenn/Janus (README, CHANGELOG, LICENSE), GitHub release v0.4.0 of 2026-12-08 (assets Janus-windows.zip, Janus-linux.tar.gz).
// Research notes: docs/name-search-facts/janus.md. No founder badge.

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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://adeptuscamini.com/janus.html",
    "nugget": {
      "angle": "update check",
      "fact": "The README says Janus checks GitHub once a day for a newer release by default; Settings, Check for updates, or Use only this PC switches it off.",
      "sourceUrl": "https://github.com/Vibra-Ingenn/Janus",
      "readDate": "2026-12-25"
    },
    "title": "Janus Checks GitHub Daily by Default: What to Know First",
    "seoTitle": "Janus Checks GitHub Daily by Default: What to Know First",
    "intro": "Janus is a free, open-source control panel from [Adeptus Camini](https://adeptuscamini.com/janus.html) that finds local AI models on your PC, runs the one that fits your graphics card and gives every app one OpenAI-compatible address. This review is based on the official product page, the GitHub repository and its release, read on 25 December 2026; PromptQuorum has not installed or tested Janus.",
    "metaDescription": "Janus review: the local model runner checks GitHub daily unless switched off. Windows installer, Linux archive, cloud routing and unverified points.",
    "twitterDescription": "Janus review: what its README says about the daily update check, how the Windows and Linux downloads differ, what it routes to the cloud and what is unverified.",
    "audience": "People who keep local AI models in several folders and want to know what Janus does, what it checks online by default and how to install it.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Janus review",
    "targetKeywords": [
      "janus local ai",
      "janus model runner",
      "janus adeptus camini",
      "janus openai compatible endpoint",
      "janus update check",
      "janus llama.cpp windows",
      "local model router"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus is a model runner and router, not a chat app: other programs talk to it.** **Its README says it checks GitHub once a day for a newer release by default, and that you can switch this off in Settings.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Janus send anything off my PC by default?",
        "answer": "According to its README, Janus checks GitHub once a day for a newer release. It can also keep a request log of time, app, model and where it ran, and the README says it never records your words. Per the product page, cloud models are used only when you name one and add your own key.",
        "bullets": [
          "It is free and open source under the MIT license.",
          "The site offers a Windows installer; GitHub Releases add a Windows ZIP and a Linux archive.",
          "The console opens in your browser on 127.0.0.1, port 8990 by default."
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
        "label": "Before You Install Janus",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Janus?",
        "anchor": "what-is-janus"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Data Flow and Updates",
        "anchor": "privacy"
      },
      {
        "label": "Windows, Linux and Graphics Cards",
        "anchor": "platforms"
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
            "text": "Janus is a local control panel that lists the model files on your PC, loads one that fits your graphics card and serves it to your other apps."
          },
          {
            "type": "plain-terms",
            "text": "You point Cursor, Cline or Open WebUI at one local address, and Janus decides which model runs and where."
          }
        ],
        "items": [
          "Current release: version 0.4.0, published on 8 December 2026 on GitHub.",
          "Platforms: Windows and Linux on x86-64; the README says macOS and arm64 are untested.",
          "Cost: free under the MIT license.",
          "Maker: Adeptus Camini, which its About page calls a one-person workshop."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published sources only, read on 25 December 2026. PromptQuorum installed and ran nothing, so speed, stability and model fit are not assessed; speeds quoted are the maker’s."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Janus",
        "content": "**Check the update setting and your install path before the first start.**",
        "items": [
          "Update check: per the [README](https://github.com/Vibra-Ingenn/Janus), Janus asks GitHub once a day for a newer release. Turn it off under Settings, Check for updates, or switch on Use only this PC, which also disables it.",
          "Different Linux advice: the [product page](https://adeptuscamini.com/janus.html) says to build from source on Linux, while the [GitHub release](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) lists a Linux archive.",
          "Windows warning: the page says Windows may show “Windows protected your PC” because Janus is new; More info, then Run anyway.",
          "Graphics: Janus uses Vulkan on AMD, Intel or NVIDIA cards; the README also lists a CPU backend.",
          "What this page adds: the update setting, the install-path difference and four alternatives in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Janus."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "What Is Janus?",
        "content": [
          "**Janus is a control panel for local AI models, not a chat app: your other apps do the talking and Janus runs the model.** The [product page](https://adeptuscamini.com/janus.html) says it finds models you already have in LM Studio, Ollama, the Hugging Face cache and other folders, runs the one that fits your graphics card and serves them at one local address. The source is on [GitHub](https://github.com/Vibra-Ingenn/Janus) under the MIT license.",
          "According to the README, the console has five screens: My Models, Discover for Hugging Face downloads, Server, Test and Settings. Apps connect to `http://127.0.0.1:8990/v1` with any API key text; the README names Cursor, Cline, VS Code extensions and Open WebUI. The engine is llama.cpp, pinned to build b13024 in the README.",
          "The maker is [Adeptus Camini](https://adeptuscamini.com/about.html), described on its About page as a one-person workshop that also publishes Vibe Engine, Terminus and other tools; Janus is part of that set."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Janus has a double-click Windows installer on its site and ZIP or tar.gz archives for Windows and Linux on GitHub.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows installer",
            "How to get it": "Download on the [product page](https://adeptuscamini.com/janus.html): Setup_Janus.exe, labelled version 0.4.0, 36 MB per the page"
          },
          {
            "Option": "Windows archive",
            "How to get it": "`Janus-windows.zip` on [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): unzip, double-click `janus.exe`"
          },
          {
            "Option": "Linux archive",
            "How to get it": "`Janus-linux.tar.gz` on [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): extract, run `./janus` (x86-64)"
          },
          {
            "Option": "Build from source",
            "How to get it": "Go 1.25 or later; `build.ps1` on Windows, `build.sh` on Linux"
          },
          {
            "Option": "Website",
            "How to get it": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Vibra-Ingenn/Janus), MIT license"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          }
        ],
        "note": "File names and sizes per the product page and the GitHub release of 8 December 2026. The README says macOS and arm64 are untested."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Updates",
        "content": [
          "**Janus runs the model on your PC, but by default it contacts GitHub once a day to look for a newer release.** The [README](https://github.com/Vibra-Ingenn/Janus) says you can turn this off under Settings, Check for updates, or by switching on Use only this PC, which also disables update checks.",
          "The README adds that Janus can keep a request log with time, app, model and where it ran, never your words. On the product page, model names such as `openrouter/…`, `gemini/…` or `claude-…` go to those services with your own key, and Use only this PC switches every cloud model off.",
          "The [privacy policy](https://adeptuscamini.com/privacy.html) linked from the product page is headed Vibra-Ingenn (Vibe Engine) and describes that desktop app and the maker’s website. It does not mention Janus or its update check, so rely on the README and your own settings."
        ],
        "items": [
          "Hugging Face downloads are checked against SHA-256 checksums and can resume, according to the 0.4.0 release notes.",
          "The server listens on 127.0.0.1:8990 by default; the README lists a setting to change the address."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows, Linux and Graphics Cards",
        "content": [
          "**The site and GitHub describe Linux differently.** The product page says to build from source on Linux; the GitHub release of 8 December 2026 lists `Janus-linux.tar.gz`, and the README says Linux x86-64 is supported while macOS and arm64 are untested.",
          "The product page says Janus works with AMD, Intel or NVIDIA cards through Vulkan and reports its tests on a 12 GB card; the README splits layers between graphics card and CPU when a model does not fit. No RAM or CPU minimum is given."
        ],
        "items": [
          "The product page says Windows may show a protection warning for the new app and tells you to click More info, then Run anyway.",
          "Models that nearly fill the card run slower, and the first reply after loading is slower, according to the product page."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People with models in several places** (LM Studio, Ollama, Downloads) who want one list and one address.",
          "**Windows users with an AMD, Intel or NVIDIA card** who prefer a double-click setup.",
          "**Developers who point Cursor, Cline or Open WebUI at a local model** and want loading handled for them."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed.** The page shows a live sample of about 77 to 79 tokens per second and the README compares Janus with llama.cpp’s own benchmark tool; PromptQuorum measured nothing.",
          "**Which installer is current.** The site labels its installer 0.4.0, but the file’s server date is 25 November 2026, earlier than the GitHub release of 8 December 2026.",
          "**Stability and model fit.** The maker lists tests on a 12 GB card with Llama 3.1 8B, Qwen 3.5, Gemma 4 and gpt-oss 20B; none was run by us.",
          "**Company details.** We found no imprint page on the site; the About page’s structured data gives a United States location."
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
            "Tool": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Type": "Desktop app",
            "Key difference": "Chat app with a model browser and a local server"
          },
          {
            "Tool": "[Lemonade](/power-local-llm/lemonade-review)",
            "Type": "Local model server",
            "Key difference": "OpenAI-compatible server tuned for AMD hardware"
          },
          {
            "Tool": "[llama-swap](/power-local-llm/llama-swap-review)",
            "Type": "Proxy",
            "Key difference": "Loads and swaps model servers on demand behind one API"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Type": "Runtime",
            "Key difference": "Command-line runtime with a model library and an OpenAI-compatible API"
          }
        ],
        "note": "Based on our reviews and the projects’ own descriptions; none of these was tested against Janus."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Janus include a chat window?",
            "a": "No. Its Test screen sends one prompt and shows the reply, speed and memory used; for chatting you connect another app such as Open WebUI."
          },
          {
            "q": "Can a program switch models by itself?",
            "a": "Yes. The README lists load, unload and quit endpoints, and version 0.4.0 can switch to a local model named in a chat request when that file is already on the PC."
          },
          {
            "q": "Does it work with cloud models too?",
            "a": "Yes, when you type a cloud model name and add your own key; Use only this PC turns all cloud models off."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Janus is worth a look if your models sit in several folders and you want one local address for your apps on Windows. Switch off the daily update check if you want no outgoing check, try it first with a model you can spare, and on Linux decide between the GitHub archive and building from source. This review rests on published sources; nothing was run."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Janus product page](https://adeptuscamini.com/janus.html) — read on 25 December 2026, with its [privacy policy](https://adeptuscamini.com/privacy.html), [terms](https://adeptuscamini.com/terms.html) and [About page](https://adeptuscamini.com/about.html).",
          "[GitHub repository](https://github.com/Vibra-Ingenn/Janus) — README, license and changelog, read on 25 December 2026.",
          "[GitHub release v0.4.0](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — published on 8 December 2026, assets and release notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LM Studio: Review](/power-local-llm/lm-studio-review) — Desktop app.",
          "[Lemonade: Review](/power-local-llm/lemonade-review) — Local model server.",
          "[llama-swap: Review](/power-local-llm/llama-swap-review) — Proxy.",
          "[Ollama: Review](/power-local-llm/ollama-review) — Runtime.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Janus Checks GitHub Daily by Default: What to Know First",
      "description": "Janus review: the local model runner checks GitHub daily unless switched off. Windows installer, Linux archive, cloud routing and unverified points.",
      "url": "https://www.promptquorum.com/power-local-llm/janus-review",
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
          "name": "Janus",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "Windows, Linux",
          "softwareVersion": "0.4.0",
          "license": "https://opensource.org/licenses/MIT",
          "url": "https://adeptuscamini.com/janus.html",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/janus-review"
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
          "name": "Janus Review",
          "item": "https://www.promptquorum.com/power-local-llm/janus-review"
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
    "title": "Janus fragt GitHub täglich ab: Das sollten Sie wissen",
    "seoTitle": "Janus fragt GitHub täglich ab: Das sollten Sie wissen",
    "intro": "Janus ist eine kostenlose, quelloffene Steuerkonsole von [Adeptus Camini](https://adeptuscamini.com/janus.html), die lokale KI-Modelle auf Ihrem PC findet, das zur Grafikkarte passende ausführt und allen Apps eine OpenAI-kompatible Adresse gibt. Diese Rezension stützt sich auf die offizielle Produktseite, das GitHub-Repository und dessen Release, gelesen am 25. Dezember 2026; PromptQuorum hat Janus weder installiert noch getestet.",
    "metaDescription": "Janus-Rezension: Der Modell-Runner fragt täglich bei GitHub nach Updates, sofern Sie es nicht abschalten. Windows-Installer, Linux-Archiv, Cloud-Routing.",
    "twitterDescription": "Janus-Rezension: was das README zur täglichen Update-Prüfung sagt, wie sich die Downloads für Windows und Linux unterscheiden und was ungeprüft bleibt.",
    "audience": "Menschen, die lokale KI-Modelle in mehreren Ordnern haben und wissen möchten, was Janus tut, was es standardmäßig online prüft und wie man es installiert.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Janus Rezension",
    "targetKeywords": [
      "janus lokale ki",
      "janus modell runner",
      "janus adeptus camini",
      "janus openai kompatibel",
      "janus update prüfung",
      "janus llama.cpp windows",
      "lokaler modell router"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus ist ein Modell-Runner und Router, keine Chat-App: Andere Programme sprechen mit ihm.** **Laut README fragt es standardmäßig einmal täglich bei GitHub nach einer neuen Version; in den Einstellungen lässt sich das abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Janus standardmäßig etwas von meinem PC?",
        "answer": "Laut README fragt Janus einmal täglich bei GitHub nach einer neuen Version. Es kann außerdem ein Anfrageprotokoll mit Zeit, App, Modell und Ausführungsort führen, laut README nie mit Ihren Worten. Laut Produktseite werden Cloud-Modelle nur genutzt, wenn Sie eines nennen und einen eigenen Schlüssel eintragen.",
        "bullets": [
          "Es ist kostenlos und quelloffen unter der MIT-Lizenz.",
          "Die Website bietet einen Windows-Installer; GitHub Releases ergänzen ein Windows-ZIP und ein Linux-Archiv.",
          "Die Konsole öffnet sich im Browser auf 127.0.0.1, standardmäßig Port 8990."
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
        "label": "Bevor Sie Janus installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Janus?",
        "anchor": "what-is-janus"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Datenfluss und Updates",
        "anchor": "privacy"
      },
      {
        "label": "Windows, Linux und Grafikkarten",
        "anchor": "platforms"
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
            "text": "Janus ist eine lokale Steuerkonsole, die die Modelldateien auf Ihrem PC auflistet, ein zur Grafikkarte passendes lädt und es Ihren anderen Apps bereitstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie richten Cursor, Cline oder Open WebUI auf eine lokale Adresse, und Janus entscheidet, welches Modell wo läuft."
          }
        ],
        "items": [
          "Aktuelle Version: 0.4.0, am 8. Dezember 2026 auf GitHub veröffentlicht.",
          "Plattformen: Windows und Linux auf x86-64; macOS und arm64 sind laut README ungetestet.",
          "Kosten: kostenlos unter der MIT-Lizenz.",
          "Hersteller: Adeptus Camini, laut eigener About-Seite eine Ein-Personen-Werkstatt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nur auf Basis veröffentlichter Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat nichts installiert oder ausgeführt; Geschwindigkeit, Stabilität und Modellpassung sind nicht bewertet, genannte Geschwindigkeiten stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Janus installieren",
        "content": "**Prüfen Sie vor dem ersten Start die Update-Einstellung und Ihren Installationsweg.**",
        "items": [
          "Update-Prüfung: Laut [README](https://github.com/Vibra-Ingenn/Janus) fragt Janus einmal täglich bei GitHub nach einer neuen Version. Schalten Sie das unter Einstellungen, Check for updates ab oder aktivieren Sie Use only this PC, was die Prüfung ebenfalls deaktiviert.",
          "Abweichender Linux-Rat: Die [Produktseite](https://adeptuscamini.com/janus.html) empfiehlt unter Linux den Bau aus dem Quellcode, das [GitHub-Release](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) listet jedoch ein Linux-Archiv.",
          "Windows-Warnung: Laut Seite kann Windows „Der PC wurde durch Windows geschützt“ anzeigen, weil Janus neu ist; dann Weitere Informationen, danach Trotzdem ausführen.",
          "Grafik: Janus nutzt Vulkan auf AMD-, Intel- oder NVIDIA-Karten; das README nennt außerdem ein CPU-Backend.",
          "Was diese Seite ergänzt: die Update-Einstellung, den Unterschied beim Installationsweg und vier Alternativen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Janus nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "Was ist Janus?",
        "content": [
          "**Janus ist eine Steuerkonsole für lokale KI-Modelle, keine Chat-App: Ihre anderen Apps führen das Gespräch, Janus führt das Modell aus.** Laut [Produktseite](https://adeptuscamini.com/janus.html) findet es Modelle, die Sie schon in LM Studio, Ollama, im Hugging-Face-Cache und in anderen Ordnern haben, startet das zur Grafikkarte passende und stellt sie unter einer lokalen Adresse bereit. Der Quellcode liegt auf [GitHub](https://github.com/Vibra-Ingenn/Janus) unter der MIT-Lizenz.",
          "Laut README hat die Konsole fünf Bereiche: My Models, Discover für Hugging-Face-Downloads, Server, Test und Settings. Apps verbinden sich mit `http://127.0.0.1:8990/v1` und beliebigem API-Schlüsseltext; das README nennt Cursor, Cline, VS-Code-Erweiterungen und Open WebUI. Die Engine ist llama.cpp, im README auf Build b13024 festgelegt.",
          "Hersteller ist [Adeptus Camini](https://adeptuscamini.com/about.html), laut About-Seite eine Ein-Personen-Werkstatt, die auch Vibe Engine, Terminus und weitere Werkzeuge veröffentlicht; Janus gehört zu diesem Set."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Janus bietet auf der Website einen Windows-Installer zum Doppelklicken und auf GitHub ZIP- oder tar.gz-Archive für Windows und Linux.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Windows-Installer",
            "Bezug": "Download auf der [Produktseite](https://adeptuscamini.com/janus.html): Setup_Janus.exe, laut Seite Version 0.4.0, 36 MB"
          },
          {
            "Option": "Windows-Archiv",
            "Bezug": "`Janus-windows.zip` bei [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): entpacken, `janus.exe` doppelklicken"
          },
          {
            "Option": "Linux-Archiv",
            "Bezug": "`Janus-linux.tar.gz` bei [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): entpacken, `./janus` starten (x86-64)"
          },
          {
            "Option": "Aus Quellcode bauen",
            "Bezug": "Go 1.25 oder neuer; `build.ps1` unter Windows, `build.sh` unter Linux"
          },
          {
            "Option": "Website",
            "Bezug": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/Vibra-Ingenn/Janus), MIT-Lizenz"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos"
          }
        ],
        "note": "Dateinamen und Größen laut Produktseite und GitHub-Release vom 8. Dezember 2026. Laut README sind macOS und arm64 ungetestet."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Updates",
        "content": [
          "**Janus führt das Modell auf Ihrem PC aus, kontaktiert aber standardmäßig einmal täglich GitHub, um nach einer neuen Version zu suchen.** Laut [README](https://github.com/Vibra-Ingenn/Janus) schalten Sie das unter Einstellungen, Check for updates ab oder mit Use only this PC, was die Update-Prüfung ebenfalls deaktiviert.",
          "Das README ergänzt, Janus könne ein Anfrageprotokoll mit Zeit, App, Modell und Ausführungsort führen, nie mit Ihren Worten. Laut Produktseite gehen Modellnamen wie `openrouter/…`, `gemini/…` oder `claude-…` mit Ihrem eigenen Schlüssel an diese Dienste, und Use only this PC schaltet alle Cloud-Modelle ab.",
          "Die von der Produktseite verlinkte [Datenschutzerklärung](https://adeptuscamini.com/privacy.html) trägt den Titel Vibra-Ingenn (Vibe Engine) und beschreibt diese Desktop-App und die Website des Herstellers. Janus und dessen Update-Prüfung erwähnt sie nicht; verlassen Sie sich daher auf das README und Ihre eigenen Einstellungen."
        ],
        "items": [
          "Hugging-Face-Downloads werden laut Release-Hinweisen zu 0.4.0 gegen SHA-256-Prüfsummen geprüft und können fortgesetzt werden.",
          "Der Server lauscht standardmäßig auf 127.0.0.1:8990; das README nennt eine Einstellung, um die Adresse zu ändern."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows, Linux und Grafikkarten",
        "content": [
          "**Website und GitHub beschreiben Linux unterschiedlich.** Die Produktseite empfiehlt unter Linux den Bau aus dem Quellcode; das GitHub-Release vom 8. Dezember 2026 listet `Janus-linux.tar.gz`, und laut README wird Linux x86-64 unterstützt, macOS und arm64 sind ungetestet.",
          "Laut Produktseite arbeitet Janus über Vulkan mit AMD-, Intel- oder NVIDIA-Karten und nennt Tests auf einer 12-GB-Karte; das README verteilt Schichten auf Grafikkarte und CPU, wenn ein Modell nicht passt. Ein Minimum für RAM oder CPU wird nicht genannt."
        ],
        "items": [
          "Laut Produktseite kann Windows für die neue App eine Schutzwarnung zeigen; dort heißt es, Weitere Informationen und dann Trotzdem ausführen zu wählen.",
          "Laut Produktseite laufen Modelle, die die Karte fast füllen, langsamer, und die erste Antwort nach dem Laden dauert länger."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich das eignet",
        "items": [
          "**Menschen mit Modellen an mehreren Orten** (LM Studio, Ollama, Downloads), die eine Liste und eine Adresse wollen.",
          "**Windows-Nutzer mit AMD-, Intel- oder NVIDIA-Karte,** die eine Einrichtung per Doppelklick bevorzugen.",
          "**Entwickler, die Cursor, Cline oder Open WebUI auf ein lokales Modell richten** und das Laden abgenommen haben möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Geschwindigkeit.** Die Seite zeigt ein Live-Beispiel mit etwa 77 bis 79 Token pro Sekunde, und das README vergleicht Janus mit dem eigenen Benchmark-Werkzeug von llama.cpp; PromptQuorum hat nichts gemessen.",
          "**Welcher Installer aktuell ist.** Die Website bezeichnet ihren Installer als 0.4.0, doch das Serverdatum der Datei ist der 25. November 2026, früher als das GitHub-Release vom 8. Dezember 2026.",
          "**Stabilität und Modellpassung.** Der Hersteller nennt Tests auf einer 12-GB-Karte mit Llama 3.1 8B, Qwen 3.5, Gemma 4 und gpt-oss 20B; wir haben keines davon ausgeführt.",
          "**Firmenangaben.** Wir haben auf der Website keine Impressumsseite gefunden; die strukturierten Daten der About-Seite nennen einen Standort in den USA."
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
            "Werkzeug": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Art": "Desktop-App",
            "Wichtigster Unterschied": "Chat-App mit Modellbrowser und lokalem Server"
          },
          {
            "Werkzeug": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Art": "Lokaler Modellserver",
            "Wichtigster Unterschied": "OpenAI-kompatibler Server, auf AMD-Hardware abgestimmt"
          },
          {
            "Werkzeug": "[llama-swap](/de/power-local-llm/llama-swap-review)",
            "Art": "Proxy",
            "Wichtigster Unterschied": "Lädt und wechselt Modellserver bei Bedarf hinter einer API"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-review)",
            "Art": "Laufzeitumgebung",
            "Wichtigster Unterschied": "Kommandozeilen-Runtime mit Modellbibliothek und OpenAI-kompatibler API"
          }
        ],
        "note": "Grundlage sind unsere Rezensionen und die Angaben der Projekte; keines wurde gegen Janus getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Hat Janus ein Chatfenster?",
            "a": "Nein. Der Test-Bereich sendet einen Prompt und zeigt Antwort, Geschwindigkeit und Speicherbedarf; zum Chatten verbinden Sie eine andere App wie Open WebUI."
          },
          {
            "q": "Kann ein Programm selbst das Modell wechseln?",
            "a": "Ja. Das README listet Endpunkte zum Laden, Entladen und Beenden, und Version 0.4.0 kann auf ein in einer Chat-Anfrage genanntes lokales Modell wechseln, sofern die Datei schon auf dem PC liegt."
          },
          {
            "q": "Funktioniert es auch mit Cloud-Modellen?",
            "a": "Ja, wenn Sie einen Cloud-Modellnamen eingeben und einen eigenen Schlüssel hinterlegen; Use only this PC schaltet alle Cloud-Modelle ab."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Janus lohnt einen Blick, wenn Ihre Modelle in mehreren Ordnern liegen und Sie unter Windows eine lokale Adresse für Ihre Apps wollen. Schalten Sie die tägliche Update-Prüfung ab, wenn Sie keine ausgehende Abfrage wünschen, probieren Sie es zuerst mit einem entbehrlichen Modell, und entscheiden Sie unter Linux zwischen GitHub-Archiv und Bau aus dem Quellcode. Diese Rezension beruht auf veröffentlichten Quellen; es wurde nichts ausgeführt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Janus-Produktseite](https://adeptuscamini.com/janus.html) — gelesen am 25. Dezember 2026, samt [Datenschutzerklärung](https://adeptuscamini.com/privacy.html), [Bedingungen](https://adeptuscamini.com/terms.html) und [About-Seite](https://adeptuscamini.com/about.html).",
          "[GitHub-Repository](https://github.com/Vibra-Ingenn/Janus) — README, Lizenz und Änderungsprotokoll, gelesen am 25. Dezember 2026.",
          "[GitHub-Release v0.4.0](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — veröffentlicht am 8. Dezember 2026, Dateien und Release-Hinweise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LM Studio: Rezension](/de/power-local-llm/lm-studio-review) — Desktop-App.",
          "[Lemonade: Rezension](/de/power-local-llm/lemonade-review) — Lokaler Modellserver.",
          "[llama-swap: Rezension](/de/power-local-llm/llama-swap-review) — Proxy.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Janus consulta GitHub a diario: qué saber antes de usarlo",
    "seoTitle": "Janus consulta GitHub a diario: qué saber antes de usarlo",
    "intro": "Janus es un panel de control gratuito y de código abierto de [Adeptus Camini](https://adeptuscamini.com/janus.html) que encuentra modelos de IA local en tu PC, ejecuta el que cabe en tu tarjeta gráfica y da a cada aplicación una dirección compatible con OpenAI. Esta reseña se basa en la página oficial del producto, el repositorio de GitHub y su versión publicada, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Janus.",
    "metaDescription": "Reseña de Janus: el gestor de modelos locales consulta GitHub a diario salvo que lo desactives. Instalador de Windows, archivo de Linux y nube.",
    "twitterDescription": "Reseña de Janus: qué dice su README sobre la comprobación diaria de actualizaciones, en qué se diferencian las descargas de Windows y Linux y qué queda sin verificar.",
    "audience": "Personas con modelos de IA local repartidos en varias carpetas que quieren saber qué hace Janus, qué comprueba en línea por defecto y cómo instalarlo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Janus",
    "targetKeywords": [
      "janus ia local",
      "janus gestor de modelos",
      "janus adeptus camini",
      "janus compatible con openai",
      "janus comprobación de actualizaciones",
      "janus llama.cpp windows",
      "enrutador de modelos locales"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus es un gestor y enrutador de modelos, no una aplicación de chat: otros programas hablan con él.** **Según su README, por defecto consulta GitHub una vez al día en busca de una versión nueva, y puedes desactivarlo en Ajustes.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Envía Janus algo fuera de mi PC por defecto?",
        "answer": "Según su README, Janus consulta GitHub una vez al día para ver si hay una versión nueva. También puede guardar un registro de peticiones con hora, aplicación, modelo y dónde se ejecutó, y según el README nunca tus palabras. Según la página del producto, los modelos en la nube solo se usan si nombras uno y añades tu propia clave.",
        "bullets": [
          "Es gratuito y de código abierto con licencia MIT.",
          "La web ofrece un instalador de Windows; GitHub Releases añade un ZIP de Windows y un archivo para Linux.",
          "La consola se abre en el navegador en 127.0.0.1, puerto 8990 por defecto."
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
        "label": "Antes de instalar Janus",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Janus?",
        "anchor": "what-is-janus"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Flujo de datos y actualizaciones",
        "anchor": "privacy"
      },
      {
        "label": "Windows, Linux y tarjetas gráficas",
        "anchor": "platforms"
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
            "text": "Janus es un panel de control local que lista los archivos de modelos de tu PC, carga uno que cabe en tu tarjeta gráfica y lo sirve a tus otras aplicaciones."
          },
          {
            "type": "plain-terms",
            "text": "Apuntas Cursor, Cline u Open WebUI a una sola dirección local, y Janus decide qué modelo se ejecuta y dónde."
          }
        ],
        "items": [
          "Versión actual: 0.4.0, publicada el 8 de diciembre de 2026 en GitHub.",
          "Plataformas: Windows y Linux en x86-64; el README dice que macOS y arm64 no se han probado.",
          "Coste: gratuito con licencia MIT.",
          "Autor: Adeptus Camini, que su página About describe como un taller de una sola persona."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basada solo en fuentes publicadas, consultadas el 25 de diciembre de 2026. PromptQuorum no instaló ni ejecutó nada, así que no se evalúan velocidad, estabilidad ni ajuste de modelos; las velocidades citadas son las del autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Janus",
        "content": "**Revisa el ajuste de actualizaciones y tu vía de instalación antes del primer arranque.**",
        "items": [
          "Comprobación de actualizaciones: según el [README](https://github.com/Vibra-Ingenn/Janus), Janus consulta GitHub una vez al día. Desactívala en Settings, Check for updates, o activa Use only this PC, que también la desactiva.",
          "Consejo distinto para Linux: la [página del producto](https://adeptuscamini.com/janus.html) dice que en Linux se compile desde el código fuente, mientras que la [versión de GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) incluye un archivo para Linux.",
          "Aviso de Windows: la página dice que Windows puede mostrar “Windows protegió su PC” porque Janus es nuevo; pulsa Más información y luego Ejecutar de todas formas.",
          "Gráficos: Janus usa Vulkan en tarjetas AMD, Intel o NVIDIA; el README también menciona un backend de CPU.",
          "Lo que añade esta página: el ajuste de actualizaciones, la diferencia en la vía de instalación y cuatro alternativas en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Janus."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "¿Qué es Janus?",
        "content": [
          "**Janus es un panel de control para modelos de IA local, no una aplicación de chat: tus otras aplicaciones hablan y Janus ejecuta el modelo.** La [página del producto](https://adeptuscamini.com/janus.html) dice que encuentra modelos que ya tienes en LM Studio, Ollama, la caché de Hugging Face y otras carpetas, ejecuta el que cabe en tu tarjeta gráfica y los sirve en una dirección local. El código está en [GitHub](https://github.com/Vibra-Ingenn/Janus) con licencia MIT.",
          "Según el README, la consola tiene cinco pantallas: My Models, Discover para descargas de Hugging Face, Server, Test y Settings. Las aplicaciones se conectan a `http://127.0.0.1:8990/v1` con cualquier texto como clave de API; el README cita Cursor, Cline, extensiones de VS Code y Open WebUI. El motor es llama.cpp, fijado en la compilación b13024 según el README.",
          "El autor es [Adeptus Camini](https://adeptuscamini.com/about.html), descrito en su página About como un taller de una sola persona que también publica Vibe Engine, Terminus y otras herramientas; Janus forma parte de ese conjunto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Janus tiene en su web un instalador de Windows de doble clic y en GitHub archivos ZIP o tar.gz para Windows y Linux.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalador de Windows",
            "Cómo obtenerlo": "Descarga en la [página del producto](https://adeptuscamini.com/janus.html): Setup_Janus.exe, versión 0.4.0 según la página, 36 MB"
          },
          {
            "Opción": "Archivo de Windows",
            "Cómo obtenerlo": "`Janus-windows.zip` en [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): descomprime y haz doble clic en `janus.exe`"
          },
          {
            "Opción": "Archivo de Linux",
            "Cómo obtenerlo": "`Janus-linux.tar.gz` en [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): extrae y ejecuta `./janus` (x86-64)"
          },
          {
            "Opción": "Compilar desde el código",
            "Cómo obtenerlo": "Go 1.25 o posterior; `build.ps1` en Windows, `build.sh` en Linux"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/Vibra-Ingenn/Janus), licencia MIT"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratuito"
          }
        ],
        "note": "Nombres de archivo y tamaños según la página del producto y la versión de GitHub del 8 de diciembre de 2026. El README dice que macOS y arm64 no se han probado."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y actualizaciones",
        "content": [
          "**Janus ejecuta el modelo en tu PC, pero por defecto contacta con GitHub una vez al día para buscar una versión nueva.** Según el [README](https://github.com/Vibra-Ingenn/Janus), puedes desactivarlo en Settings, Check for updates, o activando Use only this PC, que también desactiva las comprobaciones.",
          "El README añade que Janus puede guardar un registro de peticiones con hora, aplicación, modelo y dónde se ejecutó, nunca tus palabras. En la página del producto, los nombres de modelo como `openrouter/…`, `gemini/…` o `claude-…` van a esos servicios con tu propia clave, y Use only this PC desactiva todos los modelos en la nube.",
          "La [política de privacidad](https://adeptuscamini.com/privacy.html) enlazada desde la página del producto lleva el título Vibra-Ingenn (Vibe Engine) y describe esa aplicación de escritorio y la web del autor. No menciona Janus ni su comprobación de actualizaciones, así que guíate por el README y por tus propios ajustes."
        ],
        "items": [
          "Las descargas de Hugging Face se verifican con sumas SHA-256 y pueden reanudarse, según las notas de la versión 0.4.0.",
          "El servidor escucha por defecto en 127.0.0.1:8990; el README menciona un ajuste para cambiar la dirección."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows, Linux y tarjetas gráficas",
        "content": [
          "**La web y GitHub describen Linux de forma distinta.** La página del producto dice que en Linux se compile desde el código fuente; la versión de GitHub del 8 de diciembre de 2026 incluye `Janus-linux.tar.gz`, y el README indica que Linux x86-64 es compatible, mientras que macOS y arm64 no se han probado.",
          "La página del producto dice que Janus funciona con tarjetas AMD, Intel o NVIDIA mediante Vulkan e indica pruebas en una tarjeta de 12 GB; el README reparte capas entre la tarjeta gráfica y la CPU cuando un modelo no cabe. No se indica un mínimo de RAM ni de CPU."
        ],
        "items": [
          "La página del producto dice que Windows puede mostrar un aviso de protección para la aplicación nueva e indica pulsar Más información y luego Ejecutar de todas formas.",
          "Según la página del producto, los modelos que casi llenan la tarjeta van más lentos y la primera respuesta tras la carga es más lenta."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Personas con modelos en varios sitios** (LM Studio, Ollama, Descargas) que quieren una lista y una dirección.",
          "**Usuarios de Windows con tarjeta AMD, Intel o NVIDIA** que prefieren una instalación de doble clic.",
          "**Desarrolladores que apuntan Cursor, Cline u Open WebUI a un modelo local** y quieren que la carga se gestione sola."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad.** La página muestra una muestra en vivo de unos 77 a 79 tokens por segundo y el README compara Janus con la herramienta de pruebas de llama.cpp; PromptQuorum no midió nada.",
          "**Qué instalador es el actual.** La web etiqueta su instalador como 0.4.0, pero la fecha del archivo en el servidor es el 25 de noviembre de 2026, anterior a la versión de GitHub del 8 de diciembre de 2026.",
          "**Estabilidad y ajuste de modelos.** El autor cita pruebas en una tarjeta de 12 GB con Llama 3.1 8B, Qwen 3.5, Gemma 4 y gpt-oss 20B; no ejecutamos ninguno.",
          "**Datos de la empresa.** No encontramos una página de aviso legal en la web; los datos estructurados de la página About indican una ubicación en Estados Unidos."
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
            "Herramienta": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Tipo": "Aplicación de escritorio",
            "Diferencia principal": "App de chat con explorador de modelos y servidor local"
          },
          {
            "Herramienta": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Tipo": "Servidor de modelos local",
            "Diferencia principal": "Servidor compatible con OpenAI ajustado a hardware AMD"
          },
          {
            "Herramienta": "[llama-swap](/es/power-local-llm/llama-swap-review)",
            "Tipo": "Proxy",
            "Diferencia principal": "Carga e intercambia servidores de modelos bajo demanda tras una sola API"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Tipo": "Entorno de ejecución",
            "Diferencia principal": "Runtime de línea de comandos con biblioteca de modelos y API compatible con OpenAI"
          }
        ],
        "note": "Basado en nuestras reseñas y en las descripciones de los proyectos; ninguno se probó frente a Janus."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Incluye Janus una ventana de chat?",
            "a": "No. Su pantalla Test envía un mensaje y muestra la respuesta, la velocidad y la memoria usada; para chatear conectas otra aplicación como Open WebUI."
          },
          {
            "q": "¿Puede un programa cambiar de modelo por sí solo?",
            "a": "Sí. El README lista puntos de acceso para cargar, descargar y cerrar, y la versión 0.4.0 puede cambiar a un modelo local nombrado en una petición de chat si ese archivo ya está en el PC."
          },
          {
            "q": "¿Funciona también con modelos en la nube?",
            "a": "Sí, cuando escribes el nombre de un modelo en la nube y añades tu propia clave; Use only this PC desactiva todos los modelos en la nube."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Janus merece una mirada si tus modelos están en varias carpetas y quieres una dirección local para tus aplicaciones en Windows. Desactiva la comprobación diaria de actualizaciones si no quieres consultas salientes, pruébalo primero con un modelo prescindible y, en Linux, decide entre el archivo de GitHub y compilar desde el código. Esta reseña se apoya en fuentes publicadas; no se ejecutó nada."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto Janus](https://adeptuscamini.com/janus.html) — consultada el 25 de diciembre de 2026, con su [política de privacidad](https://adeptuscamini.com/privacy.html), sus [condiciones](https://adeptuscamini.com/terms.html) y la [página About](https://adeptuscamini.com/about.html).",
          "[Repositorio de GitHub](https://github.com/Vibra-Ingenn/Janus) — README, licencia y registro de cambios, consultados el 25 de diciembre de 2026.",
          "[Versión v0.4.0 en GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — publicada el 8 de diciembre de 2026, archivos y notas de la versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LM Studio: Reseña](/es/power-local-llm/lm-studio-review) — Aplicación de escritorio.",
          "[Lemonade: Reseña](/es/power-local-llm/lemonade-review) — Servidor de modelos local.",
          "[llama-swap: Reseña](/es/power-local-llm/llama-swap-review) — Proxy.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Janus interroge GitHub chaque jour : ce qu’il faut savoir",
    "seoTitle": "Janus interroge GitHub chaque jour : ce qu’il faut savoir",
    "intro": "Janus est un panneau de contrôle gratuit et open source d’[Adeptus Camini](https://adeptuscamini.com/janus.html) qui trouve les modèles d’IA locale de votre PC, exécute celui qui tient sur votre carte graphique et donne à chaque application une adresse compatible OpenAI. Cet avis s’appuie sur la page officielle du produit, le dépôt GitHub et sa version publiée, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Janus.",
    "metaDescription": "Avis Janus : ce gestionnaire de modèles locaux interroge GitHub chaque jour sauf réglage. Installateur Windows, archive Linux et routage vers le cloud.",
    "twitterDescription": "Avis Janus : ce que dit son README sur la vérification quotidienne des mises à jour, en quoi les téléchargements Windows et Linux diffèrent et ce qui reste non vérifié.",
    "audience": "Personnes dont les modèles d’IA locale sont répartis dans plusieurs dossiers et qui veulent savoir ce que fait Janus, ce qu’il vérifie en ligne par défaut et comment l’installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Janus",
    "targetKeywords": [
      "janus ia locale",
      "janus gestionnaire de modèles",
      "janus adeptus camini",
      "janus compatible openai",
      "janus vérification des mises à jour",
      "janus llama.cpp windows",
      "routeur de modèles locaux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus est un gestionnaire et routeur de modèles, pas une application de chat : d’autres programmes lui parlent.** **Selon son README, il interroge GitHub une fois par jour par défaut pour chercher une nouvelle version, et vous pouvez le couper dans les réglages.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Janus envoie-t-il quelque chose hors de mon PC par défaut ?",
        "answer": "Selon son README, Janus interroge GitHub une fois par jour pour savoir s’il existe une nouvelle version. Il peut aussi tenir un journal des requêtes avec l’heure, l’application, le modèle et le lieu d’exécution, jamais vos mots selon le README. Selon la page du produit, les modèles cloud ne sont utilisés que si vous en nommez un et ajoutez votre propre clé.",
        "bullets": [
          "Il est gratuit et open source sous licence MIT.",
          "Le site propose un installateur Windows ; GitHub Releases ajoute un ZIP Windows et une archive Linux.",
          "La console s’ouvre dans le navigateur sur 127.0.0.1, port 8990 par défaut."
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
        "label": "Avant d’installer Janus",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Janus ?",
        "anchor": "what-is-janus"
      },
      {
        "label": "Comment l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Flux de données et mises à jour",
        "anchor": "privacy"
      },
      {
        "label": "Windows, Linux et cartes graphiques",
        "anchor": "platforms"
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
            "text": "Janus est un panneau de contrôle local qui liste les fichiers de modèles de votre PC, charge celui qui tient sur votre carte graphique et le sert à vos autres applications."
          },
          {
            "type": "plain-terms",
            "text": "Vous pointez Cursor, Cline ou Open WebUI vers une seule adresse locale, et Janus décide quel modèle tourne et où."
          }
        ],
        "items": [
          "Version actuelle : 0.4.0, publiée le 8 décembre 2026 sur GitHub.",
          "Plateformes : Windows et Linux en x86-64 ; le README indique que macOS et arm64 ne sont pas testés.",
          "Coût : gratuit sous licence MIT.",
          "Éditeur : Adeptus Camini, que sa page About décrit comme un atelier d’une seule personne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des sources publiées, consultées le 25 décembre 2026. PromptQuorum n’a rien installé ni exécuté : vitesse, stabilité et adéquation des modèles ne sont pas évaluées, et les vitesses citées sont celles de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Janus",
        "content": "**Vérifiez le réglage des mises à jour et votre voie d’installation avant le premier lancement.**",
        "items": [
          "Vérification des mises à jour : selon le [README](https://github.com/Vibra-Ingenn/Janus), Janus interroge GitHub une fois par jour. Coupez-la dans Settings, Check for updates, ou activez Use only this PC, qui la désactive aussi.",
          "Conseil différent pour Linux : la [page du produit](https://adeptuscamini.com/janus.html) dit de compiler depuis les sources sous Linux, alors que la [version GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) liste une archive Linux.",
          "Avertissement Windows : la page indique que Windows peut afficher « Windows a protégé votre PC » parce que Janus est récent ; cliquez sur Informations complémentaires, puis Exécuter quand même.",
          "Graphique : Janus utilise Vulkan sur les cartes AMD, Intel ou NVIDIA ; le README mentionne aussi un backend CPU.",
          "Ce que cette page ajoute : le réglage des mises à jour, la différence de voie d’installation et quatre alternatives au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Janus."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "Qu’est-ce que Janus ?",
        "content": [
          "**Janus est un panneau de contrôle pour modèles d’IA locale, pas une application de chat : vos autres applications parlent et Janus exécute le modèle.** La [page du produit](https://adeptuscamini.com/janus.html) indique qu’il trouve les modèles déjà présents dans LM Studio, Ollama, le cache Hugging Face et d’autres dossiers, exécute celui qui tient sur votre carte graphique et les sert à une adresse locale. Le code source est sur [GitHub](https://github.com/Vibra-Ingenn/Janus) sous licence MIT.",
          "Selon le README, la console compte cinq écrans : My Models, Discover pour les téléchargements Hugging Face, Server, Test et Settings. Les applications se connectent à `http://127.0.0.1:8990/v1` avec n’importe quel texte comme clé d’API ; le README cite Cursor, Cline, les extensions VS Code et Open WebUI. Le moteur est llama.cpp, figé sur la version b13024 d’après le README.",
          "L’éditeur est [Adeptus Camini](https://adeptuscamini.com/about.html), décrit sur sa page About comme un atelier d’une seule personne qui publie aussi Vibe Engine, Terminus et d’autres outils ; Janus fait partie de cet ensemble."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment l’obtenir",
        "content": [
          "**Janus propose sur son site un installateur Windows en double-clic et, sur GitHub, des archives ZIP ou tar.gz pour Windows et Linux.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installateur Windows",
            "Comment l’obtenir": "Téléchargement sur la [page du produit](https://adeptuscamini.com/janus.html) : Setup_Janus.exe, version 0.4.0 selon la page, 36 Mo"
          },
          {
            "Option": "Archive Windows",
            "Comment l’obtenir": "`Janus-windows.zip` sur [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases) : décompressez, double-cliquez sur `janus.exe`"
          },
          {
            "Option": "Archive Linux",
            "Comment l’obtenir": "`Janus-linux.tar.gz` sur [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases) : extrayez, lancez `./janus` (x86-64)"
          },
          {
            "Option": "Compiler depuis les sources",
            "Comment l’obtenir": "Go 1.25 ou plus récent ; `build.ps1` sous Windows, `build.sh` sous Linux"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Vibra-Ingenn/Janus), licence MIT"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit"
          }
        ],
        "note": "Noms de fichiers et tailles d’après la page du produit et la version GitHub du 8 décembre 2026. Le README indique que macOS et arm64 ne sont pas testés."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et mises à jour",
        "content": [
          "**Janus exécute le modèle sur votre PC, mais contacte par défaut GitHub une fois par jour pour chercher une nouvelle version.** D’après le [README](https://github.com/Vibra-Ingenn/Janus), vous pouvez le couper dans Settings, Check for updates, ou en activant Use only this PC, qui désactive aussi les vérifications.",
          "Le README ajoute que Janus peut tenir un journal des requêtes avec l’heure, l’application, le modèle et le lieu d’exécution, jamais vos mots. Selon la page du produit, les noms de modèles comme `openrouter/…`, `gemini/…` ou `claude-…` partent vers ces services avec votre propre clé, et Use only this PC coupe tous les modèles cloud.",
          "La [politique de confidentialité](https://adeptuscamini.com/privacy.html) liée depuis la page du produit s’intitule Vibra-Ingenn (Vibe Engine) et décrit cette application de bureau et le site de l’éditeur. Elle ne mentionne ni Janus ni sa vérification des mises à jour ; fiez-vous donc au README et à vos propres réglages."
        ],
        "items": [
          "Les téléchargements Hugging Face sont vérifiés par des sommes SHA-256 et peuvent reprendre, d’après les notes de la version 0.4.0.",
          "Le serveur écoute par défaut sur 127.0.0.1:8990 ; le README mentionne un réglage pour changer l’adresse."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows, Linux et cartes graphiques",
        "content": [
          "**Le site et GitHub décrivent Linux différemment.** La page du produit dit de compiler depuis les sources sous Linux ; la version GitHub du 8 décembre 2026 liste `Janus-linux.tar.gz`, et le README indique que Linux x86-64 est pris en charge, tandis que macOS et arm64 ne sont pas testés.",
          "La page du produit indique que Janus fonctionne avec des cartes AMD, Intel ou NVIDIA via Vulkan et cite des essais sur une carte de 12 Go ; le README répartit les couches entre carte graphique et CPU quand un modèle ne tient pas. Aucun minimum de RAM ou de CPU n’est donné."
        ],
        "items": [
          "La page du produit indique que Windows peut afficher un avertissement de protection pour la nouvelle application et demande de cliquer sur Informations complémentaires, puis Exécuter quand même.",
          "Selon la page du produit, les modèles qui remplissent presque la carte sont plus lents, et la première réponse après le chargement est plus lente."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les personnes dont les modèles sont à plusieurs endroits** (LM Studio, Ollama, Téléchargements) et qui veulent une liste et une adresse.",
          "**Les utilisateurs Windows avec une carte AMD, Intel ou NVIDIA** qui préfèrent une installation en double-clic.",
          "**Les développeurs qui pointent Cursor, Cline ou Open WebUI vers un modèle local** et veulent que le chargement soit géré pour eux."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas vérifié",
        "items": [
          "**La vitesse.** La page montre un échantillon en direct d’environ 77 à 79 jetons par seconde et le README compare Janus à l’outil de benchmark de llama.cpp ; PromptQuorum n’a rien mesuré.",
          "**Quel installateur est à jour.** Le site étiquette son installateur 0.4.0, mais la date du fichier sur le serveur est le 25 novembre 2026, antérieure à la version GitHub du 8 décembre 2026.",
          "**La stabilité et l’adéquation des modèles.** L’éditeur cite des essais sur une carte de 12 Go avec Llama 3.1 8B, Qwen 3.5, Gemma 4 et gpt-oss 20B ; nous n’en avons exécuté aucun.",
          "**Les informations sur l’entreprise.** Nous n’avons trouvé aucune page de mentions légales sur le site ; les données structurées de la page About indiquent un lieu aux États-Unis."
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
            "Outil": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Type": "Application de bureau",
            "Différence principale": "Application de chat avec navigateur de modèles et serveur local"
          },
          {
            "Outil": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Type": "Serveur de modèles local",
            "Différence principale": "Serveur compatible OpenAI optimisé pour le matériel AMD"
          },
          {
            "Outil": "[llama-swap](/fr/power-local-llm/llama-swap-review)",
            "Type": "Proxy",
            "Différence principale": "Charge et échange des serveurs de modèles à la demande derrière une seule API"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Type": "Environnement d’exécution",
            "Différence principale": "Runtime en ligne de commande avec bibliothèque de modèles et API compatible OpenAI"
          }
        ],
        "note": "D’après nos articles et les descriptions des projets ; aucun n’a été testé face à Janus."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Janus inclut-il une fenêtre de chat ?",
            "a": "Non. Son écran Test envoie une requête et affiche la réponse, la vitesse et la mémoire utilisée ; pour discuter, vous connectez une autre application comme Open WebUI."
          },
          {
            "q": "Un programme peut-il changer de modèle tout seul ?",
            "a": "Oui. Le README liste des points d’accès pour charger, décharger et quitter, et la version 0.4.0 peut basculer vers un modèle local nommé dans une requête de chat si ce fichier est déjà sur le PC."
          },
          {
            "q": "Fonctionne-t-il aussi avec des modèles cloud ?",
            "a": "Oui, quand vous saisissez un nom de modèle cloud et ajoutez votre propre clé ; Use only this PC coupe tous les modèles cloud."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Janus mérite un coup d’œil si vos modèles sont dans plusieurs dossiers et que vous voulez une adresse locale pour vos applications sous Windows. Coupez la vérification quotidienne des mises à jour si vous ne voulez aucune requête sortante, essayez-le d’abord avec un modèle dont vous pouvez vous passer et, sous Linux, choisissez entre l’archive GitHub et la compilation depuis les sources. Cet avis repose sur des sources publiées ; rien n’a été exécuté."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page du produit Janus](https://adeptuscamini.com/janus.html) — consultée le 25 décembre 2026, avec sa [politique de confidentialité](https://adeptuscamini.com/privacy.html), ses [conditions](https://adeptuscamini.com/terms.html) et sa [page About](https://adeptuscamini.com/about.html).",
          "[Dépôt GitHub](https://github.com/Vibra-Ingenn/Janus) — README, licence et journal des modifications, consultés le 25 décembre 2026.",
          "[Version v0.4.0 sur GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — publiée le 8 décembre 2026, fichiers et notes de version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[LM Studio: Avis](/fr/power-local-llm/lm-studio-review) — Application de bureau.",
          "[Lemonade: Avis](/fr/power-local-llm/lemonade-review) — Serveur de modèles local.",
          "[llama-swap: Avis](/fr/power-local-llm/llama-swap-review) — Proxy.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "JanusはGitHubを毎日確認：導入前の注意点",
    "seoTitle": "JanusはGitHubを毎日確認：導入前の注意点",
    "intro": "Janusは[Adeptus Camini](https://adeptuscamini.com/janus.html)が公開する無料のオープンソース管理コンソールです。PC内のローカルAIモデルを見つけ、グラフィックスカードに収まるモデルを実行し、すべてのアプリにOpenAI互換の1つのアドレスを提供します。このレビューは公式の製品ページ、GitHubリポジトリ、公開リリースに基づき、2026年12月25日に確認しました。PromptQuorumはJanusをインストールもテストもしていません。",
    "metaDescription": "Janusのレビュー。ローカルAIモデルの管理ツールは、無効にしない限り毎日GitHubへ更新を確認します。Windows版インストーラー、Linux版、クラウド転送を整理。",
    "twitterDescription": "Janusのレビュー：READMEが述べる毎日の更新確認、WindowsとLinuxの入手方法の違い、クラウド転送、未確認の点。",
    "audience": "複数のフォルダーにローカルAIモデルがあり、Janusの機能、既定でオンラインに確認する内容、導入方法を知りたい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Janus レビュー",
    "targetKeywords": [
      "janus ローカルai",
      "janus モデル管理",
      "janus adeptus camini",
      "janus openai互換",
      "janus 更新確認",
      "janus llama.cpp windows",
      "ローカルモデル ルーター"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janusはモデルの実行・振り分けツールで、チャットアプリではありません。他のプログラムが接続して使います。** **READMEによると、既定では1日1回GitHubで新しいリリースを確認します。設定で無効にできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Janusは既定でPCの外に何か送信しますか？",
        "answer": "READMEによると、Janusは1日1回GitHubで新しいリリースを確認します。時刻、アプリ、モデル、実行場所を記録するリクエストログを残すこともできますが、READMEによると入力内容は記録しません。製品ページによると、クラウドモデルは、名前を指定して自分のキーを設定した場合のみ使われます。",
        "bullets": [
          "MITライセンスの無料オープンソースです。",
          "公式サイトにWindows用インストーラーがあり、GitHub ReleasesにはWindows用ZIPとLinux用アーカイブがあります。",
          "コンソールはブラウザーで127.0.0.1、既定のポート8990で開きます。"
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
        "label": "Janusをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Janusとは",
        "anchor": "what-is-janus"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "データの流れと更新",
        "anchor": "privacy"
      },
      {
        "label": "Windows、Linux、グラフィックスカード",
        "anchor": "platforms"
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
            "text": "JanusはPC内のモデルファイルを一覧にし、グラフィックスカードに収まるものを読み込んで他のアプリへ提供するローカルの管理コンソールです。"
          },
          {
            "type": "plain-terms",
            "text": "Cursor、Cline、Open WebUIなどを1つのローカルアドレスに向けると、どのモデルをどこで動かすかをJanusが決めます。"
          }
        ],
        "items": [
          "現在のバージョン：0.4.0、2026年12月8日にGitHubで公開。",
          "対応環境：x86-64のWindowsとLinux。macOSとarm64は未テストとREADMEにあります。",
          "費用：MITライセンスで無料。",
          "開発元：Adeptus Camini。公式のAboutページでは1人の工房とされています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報のみに基づきます（2026年12月25日確認）。PromptQuorumは何もインストール・実行していないため、速度、安定性、モデルの適合は評価していません。記載の速度は開発元の数値です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Janusをインストールする前に",
        "content": "**初回起動の前に、更新確認の設定と導入方法を確認してください。**",
        "items": [
          "更新確認：[README](https://github.com/Vibra-Ingenn/Janus)によると、Janusは1日1回GitHubで新しいリリースを確認します。Settingsの「Check for updates」でオフにするか、「Use only this PC」をオンにすると無効になります。",
          "Linuxの案内の違い：[製品ページ](https://adeptuscamini.com/janus.html)はLinuxではソースからビルドするよう案内していますが、[GitHubのリリース](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0)にはLinux用アーカイブがあります。",
          "Windowsの警告：Janusは新しいアプリのため「WindowsによってPCが保護されました」と表示されることがあり、「詳細情報」から「実行」を選ぶ、と製品ページにあります。",
          "グラフィックス：JanusはAMD、Intel、NVIDIAのカードでVulkanを使います。READMEにはCPUバックエンドもあります。",
          "このページの追加点：更新確認の設定、導入方法の違い、4つの代替ツールを1か所にまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはJanusをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-janus",
        "title": "Janusとは",
        "content": [
          "**JanusはローカルAIモデルの管理コンソールで、チャットアプリではありません。会話は他のアプリが行い、Janusがモデルを動かします。** [製品ページ](https://adeptuscamini.com/janus.html)によると、LM Studio、Ollama、Hugging Faceのキャッシュなどにあるモデルを見つけ、グラフィックスカードに収まるものを実行し、1つのローカルアドレスで提供します。ソースコードは[GitHub](https://github.com/Vibra-Ingenn/Janus)にMITライセンスで公開されています。",
          "READMEによると、コンソールの画面は5つです。My Models、Hugging FaceからダウンロードするためのDiscover、Server、Test、Settingsです。アプリは`http://127.0.0.1:8990/v1`に、任意の文字列をAPIキーとして接続します。READMEにはCursor、Cline、VS Code拡張、Open WebUIが挙げられています。エンジンはllama.cppで、READMEではビルドb13024に固定されています。",
          "開発元は[Adeptus Camini](https://adeptuscamini.com/about.html)で、Aboutページでは1人の工房とされ、Vibe EngineやTerminusなども公開しています。Janusはその一部です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Janusは公式サイトにダブルクリックで入るWindows用インストーラーを、GitHubにWindowsとLinux用のZIPまたはtar.gzを用意しています。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows用インストーラー",
            "入手方法": "[製品ページ](https://adeptuscamini.com/janus.html)からダウンロード：Setup_Janus.exe、ページ上はバージョン0.4.0、36 MB"
          },
          {
            "項目": "Windows用アーカイブ",
            "入手方法": "[GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases)の`Janus-windows.zip`：展開して`janus.exe`をダブルクリック"
          },
          {
            "項目": "Linux用アーカイブ",
            "入手方法": "[GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases)の`Janus-linux.tar.gz`：展開して`./janus`を実行（x86-64）"
          },
          {
            "項目": "ソースからビルド",
            "入手方法": "Go 1.25以降。Windowsは`build.ps1`、Linuxは`build.sh`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/Vibra-Ingenn/Janus)、MITライセンス"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          }
        ],
        "note": "ファイル名とサイズは製品ページと2026年12月8日のGitHubリリースによります。macOSとarm64は未テストとREADMEにあります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと更新",
        "content": [
          "**Janusはモデルをお使いのPC上で動かしますが、既定では1日1回GitHubに接続して新しいリリースを確認します。** [README](https://github.com/Vibra-Ingenn/Janus)によると、Settingsの「Check for updates」でオフにするか、「Use only this PC」をオンにすれば更新確認も無効になります。",
          "READMEには、Janusは時刻、アプリ、モデル、実行場所を記録するリクエストログを残せるが、入力内容は記録しないとあります。製品ページによると、`openrouter/…`、`gemini/…`、`claude-…`のようなモデル名は自分のキーでそれらのサービスに送られ、「Use only this PC」をオンにするとクラウドモデルはすべてオフになります。",
          "製品ページからリンクされている[プライバシーポリシー](https://adeptuscamini.com/privacy.html)の見出しはVibra-Ingenn（Vibe Engine）で、そのデスクトップアプリと開発元のサイトについて述べています。JanusやJanusの更新確認には触れていないため、READMEとご自身の設定を基準にしてください。"
        ],
        "items": [
          "0.4.0のリリースノートによると、Hugging FaceからのダウンロードはSHA-256のチェックサムで検証され、途中から再開できます。",
          "サーバーは既定で127.0.0.1:8990で待ち受けます。アドレスを変える設定がREADMEに挙げられています。"
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows、Linux、グラフィックスカード",
        "content": [
          "**公式サイトとGitHubでLinuxの説明が異なります。** 製品ページはLinuxではソースからビルドするよう案内していますが、2026年12月8日のGitHubリリースには`Janus-linux.tar.gz`があり、READMEはLinux x86-64に対応し、macOSとarm64は未テストとしています。",
          "製品ページによると、JanusはVulkan経由でAMD、Intel、NVIDIAのカードで動き、12 GBカードでのテストが紹介されています。READMEでは、モデルが収まらない場合にレイヤーをグラフィックスカードとCPUに分割します。RAMやCPUの最低条件は示されていません。"
        ],
        "items": [
          "製品ページによると、新しいアプリのためWindowsが保護の警告を出すことがあり、「詳細情報」から「実行」を選ぶよう案内されています。",
          "製品ページによると、カードをほぼ使い切るモデルは遅くなり、読み込み後の最初の応答も遅くなります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**LM Studio、Ollama、ダウンロードフォルダーなど複数の場所にモデルがあり、一覧と1つのアドレスにまとめたい人。**",
          "**AMD、Intel、NVIDIAのカードを使うWindowsユーザーで、ダブルクリックの導入を好む人。**",
          "**Cursor、Cline、Open WebUIをローカルモデルに向け、読み込みの管理を任せたい開発者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度。** ページには毎秒約77〜79トークンのライブ例があり、READMEはllama.cpp自身のベンチマークツールとの比較を示しています。PromptQuorumは何も測定していません。",
          "**どのインストーラーが最新か。** 公式サイトはインストーラーを0.4.0としていますが、ファイルのサーバー日付は2026年11月25日で、2026年12月8日のGitHubリリースより前です。",
          "**安定性とモデルの適合。** 開発元は12 GBカードでLlama 3.1 8B、Qwen 3.5、Gemma 4、gpt-oss 20Bを試したとしていますが、当サイトでは実行していません。",
          "**会社情報。** 公式サイトに会社概要（法的表示）ページは見つからず、Aboutページの構造化データには米国の所在地が示されています。"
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
            "ツール": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "種類": "デスクトップアプリ",
            "主な違い": "モデルブラウザーとローカルサーバーを備えたチャットアプリ"
          },
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "種類": "ローカルモデルサーバー",
            "主な違い": "AMDハードウェア向けに調整されたOpenAI互換サーバー"
          },
          {
            "ツール": "[llama-swap](/ja/power-local-llm/llama-swap-review)",
            "種類": "プロキシ",
            "主な違い": "1つのAPIの背後で必要に応じてモデルサーバーを読み込み・切り替え"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "種類": "ランタイム",
            "主な違い": "モデルライブラリとOpenAI互換APIを備えたコマンドラインのランタイム"
          }
        ],
        "note": "当サイトのレビューと各プロジェクトの説明に基づきます。Janusとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Janusにはチャット画面がありますか？",
            "a": "いいえ。Test画面は1つのプロンプトを送り、応答、速度、使用メモリーを表示します。会話にはOpen WebUIなど別のアプリを接続します。"
          },
          {
            "q": "プログラムから自動でモデルを切り替えられますか？",
            "a": "はい。READMEには読み込み、解放、終了のエンドポイントがあり、バージョン0.4.0では、そのファイルがすでにPCにあれば、チャットリクエストで指定したローカルモデルに切り替えられます。"
          },
          {
            "q": "クラウドモデルも使えますか？",
            "a": "はい。クラウドモデル名を入力し、自分のキーを設定した場合に使えます。「Use only this PC」でクラウドモデルはすべてオフになります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "モデルが複数のフォルダーに散らばっていて、Windowsでアプリ向けの1つのローカルアドレスがほしいなら、Janusは試す価値があります。外向きの確認を避けたいなら毎日の更新確認をオフにし、まずは手放せるモデルで試してください。Linuxでは、GitHubのアーカイブとソースからのビルドのどちらにするかを決めてください。このレビューは公開情報に基づいており、実行はしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Janus製品ページ](https://adeptuscamini.com/janus.html)：2026年12月25日確認。[プライバシーポリシー](https://adeptuscamini.com/privacy.html)、[利用規約](https://adeptuscamini.com/terms.html)、[Aboutページ](https://adeptuscamini.com/about.html)を含みます。",
          "[GitHubリポジトリ](https://github.com/Vibra-Ingenn/Janus)：README、ライセンス、変更履歴（2026年12月25日確認）。",
          "[GitHubリリースv0.4.0](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0)：2026年12月8日公開、ファイルとリリースノート。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LM Studio: レビュー](/ja/power-local-llm/lm-studio-review) — デスクトップアプリ。",
          "[Lemonade: レビュー](/ja/power-local-llm/lemonade-review) — ローカルモデルサーバー。",
          "[llama-swap: レビュー](/ja/power-local-llm/llama-swap-review) — プロキシ。",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Janus 默认每天检查 GitHub：安装前须知",
    "seoTitle": "Janus 默认每天检查 GitHub：安装前须知",
    "intro": "Janus 是 [Adeptus Camini](https://adeptuscamini.com/janus.html) 推出的免费开源控制台：它在你的电脑上找出本地 AI 模型，运行适合显卡的那一个，并为所有应用提供一个兼容 OpenAI 的地址。本文基于官方产品页、GitHub 仓库及其发布版本，于2026年12月25日查阅；PromptQuorum 未安装也未测试 Janus。",
    "metaDescription": "Janus 点评：这款本地模型管理工具默认每天检查 GitHub 更新，可在设置中关闭。涵盖 Windows 安装程序、Linux 压缩包、云端转发及未核实事项。",
    "twitterDescription": "Janus 点评：README 对每日更新检查的说明、Windows 与 Linux 下载方式的差异、云端转发以及未核实的内容。",
    "audience": "本地 AI 模型分散在多个文件夹、想了解 Janus 的功能、默认会联网检查什么以及如何安装的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Janus 评价",
    "targetKeywords": [
      "janus 本地ai",
      "janus 模型管理",
      "janus adeptus camini",
      "janus openai 兼容",
      "janus 更新检查",
      "janus llama.cpp windows",
      "本地模型路由"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus 是模型运行与转发工具，不是聊天应用：由其他程序来调用它。** **据 README，它默认每天向 GitHub 检查一次新版本，可在设置中关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Janus 默认会向电脑外发送数据吗？",
        "answer": "据 README，Janus 每天向 GitHub 检查一次是否有新版本。它还可以保存请求日志，记录时间、应用、模型和运行位置，但据 README 不记录你输入的内容。据产品页，只有你指定云端模型名称并填入自己的密钥时，才会使用云端模型。",
        "bullets": [
          "免费开源，采用 MIT 许可证。",
          "官网提供 Windows 安装程序；GitHub Releases 另有 Windows 的 ZIP 和 Linux 压缩包。",
          "控制台在浏览器中打开，默认地址为 127.0.0.1，端口 8990。"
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
        "label": "安装 Janus 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Janus",
        "anchor": "what-is-janus"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "数据流向与更新",
        "anchor": "privacy"
      },
      {
        "label": "Windows、Linux 与显卡",
        "anchor": "platforms"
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
            "text": "Janus 是一个本地控制台：列出电脑上的模型文件，加载适合显卡的那个，并提供给你的其他应用使用。"
          },
          {
            "type": "plain-terms",
            "text": "把 Cursor、Cline 或 Open WebUI 指向同一个本地地址，由 Janus 决定运行哪个模型、在哪里运行。"
          }
        ],
        "items": [
          "当前版本：0.4.0，2026年12月8日在 GitHub 发布。",
          "平台：x86-64 的 Windows 和 Linux；README 称 macOS 与 arm64 未经测试。",
          "费用：免费，MIT 许可证。",
          "开发者：Adeptus Camini，其 About 页面称之为一人工作室。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据公开资料（2026年12月25日查阅）。PromptQuorum 未安装也未运行，因此不评价速度、稳定性和模型适配；文中速度均为开发者所述。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Janus 之前",
        "content": "**首次启动前，请先确认更新检查设置和安装方式。**",
        "items": [
          "更新检查：据 [README](https://github.com/Vibra-Ingenn/Janus)，Janus 每天向 GitHub 查询一次新版本。可在 Settings 的 Check for updates 中关闭，或开启 Use only this PC，同样会停用更新检查。",
          "Linux 说明不一致：[产品页](https://adeptuscamini.com/janus.html)说 Linux 上需从源码构建，而 [GitHub 发布版](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0)列有 Linux 压缩包。",
          "Windows 警告：页面称 Janus 较新，Windows 可能显示“Windows 已保护你的电脑”；点击“更多信息”，再选“仍要运行”。",
          "显卡：Janus 在 AMD、Intel 或 NVIDIA 显卡上使用 Vulkan；README 还列有 CPU 后端。",
          "本页补充：更新检查设置、安装方式的差异，以及四个替代方案。"
        ],
        "note": "2026年12月25日查阅；PromptQuorum 未安装也未测试 Janus。"
      },
      "overview": {
        "id": "what-is-janus",
        "title": "什么是 Janus",
        "content": [
          "**Janus 是本地 AI 模型的控制台，不是聊天应用：对话由你的其他应用完成，Janus 负责运行模型。** 据[产品页](https://adeptuscamini.com/janus.html)，它会找出你已放在 LM Studio、Ollama、Hugging Face 缓存和其他文件夹中的模型，运行适合显卡的那一个，并在一个本地地址上提供服务。源码在 [GitHub](https://github.com/Vibra-Ingenn/Janus)，采用 MIT 许可证。",
          "据 README，控制台有五个界面：My Models、用于 Hugging Face 下载的 Discover、Server、Test 和 Settings。应用用任意文本作为 API 密钥连接 `http://127.0.0.1:8990/v1`；README 提到 Cursor、Cline、VS Code 扩展和 Open WebUI。引擎是 llama.cpp，README 中固定为构建 b13024。",
          "开发者是 [Adeptus Camini](https://adeptuscamini.com/about.html)，其 About 页面称其为一人工作室，还发布 Vibe Engine、Terminus 等工具；Janus 是其中之一。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Janus 官网提供双击即可安装的 Windows 安装程序，GitHub 提供 Windows 和 Linux 的 ZIP 或 tar.gz 压缩包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows 安装程序",
            "获取方式": "在[产品页](https://adeptuscamini.com/janus.html)下载：Setup_Janus.exe，页面标注版本 0.4.0，36 MB"
          },
          {
            "项目": "Windows 压缩包",
            "获取方式": "[GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases) 上的 `Janus-windows.zip`：解压后双击 `janus.exe`"
          },
          {
            "项目": "Linux 压缩包",
            "获取方式": "[GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases) 上的 `Janus-linux.tar.gz`：解压后运行 `./janus`（x86-64）"
          },
          {
            "项目": "从源码构建",
            "获取方式": "Go 1.25 或更高；Windows 用 `build.ps1`，Linux 用 `build.sh`"
          },
          {
            "项目": "官网",
            "获取方式": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "项目": "源码",
            "获取方式": "[GitHub](https://github.com/Vibra-Ingenn/Janus)，MIT 许可证"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          }
        ],
        "note": "文件名和大小依据产品页与2026年12月8日的 GitHub 发布版。README 称 macOS 与 arm64 未经测试。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与更新",
        "content": [
          "**Janus 在你的电脑上运行模型，但默认每天联系一次 GitHub 查询新版本。** 据 [README](https://github.com/Vibra-Ingenn/Janus)，可在 Settings 的 Check for updates 中关闭，或开启 Use only this PC，后者同样会停用更新检查。",
          "README 还提到，Janus 可保存请求日志，记录时间、应用、模型和运行位置，但不记录你输入的内容。据产品页，`openrouter/…`、`gemini/…` 或 `claude-…` 这类模型名会使用你自己的密钥转发到相应服务，Use only this PC 会关闭所有云端模型。",
          "产品页链接的[隐私政策](https://adeptuscamini.com/privacy.html)标题为 Vibra-Ingenn（Vibe Engine），描述的是那款桌面应用和开发者网站。它没有提到 Janus 及其更新检查，因此请以 README 和你自己的设置为准。"
        ],
        "items": [
          "据 0.4.0 发布说明，Hugging Face 下载会用 SHA-256 校验，并可断点续传。",
          "服务器默认监听 127.0.0.1:8990；README 列有修改该地址的设置。"
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows、Linux 与显卡",
        "content": [
          "**官网与 GitHub 对 Linux 的说法不同。** 产品页说 Linux 上需从源码构建；2026年12月8日的 GitHub 发布版列有 `Janus-linux.tar.gz`，README 称支持 Linux x86-64，macOS 与 arm64 未经测试。",
          "据产品页，Janus 通过 Vulkan 支持 AMD、Intel 或 NVIDIA 显卡，并介绍了在 12 GB 显卡上的测试；模型放不下时，README 会把层拆分到显卡和 CPU。未给出内存或 CPU 的最低要求。"
        ],
        "items": [
          "据产品页，Windows 可能对这款新应用弹出保护警告，页面建议点击“更多信息”，再选“仍要运行”。",
          "据产品页，几乎占满显存的模型运行更慢，加载后的第一次回复也更慢。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**模型分散在多处**（LM Studio、Ollama、下载文件夹），想要一份列表和一个地址的人。",
          "**使用 AMD、Intel 或 NVIDIA 显卡的 Windows 用户**，偏好双击安装。",
          "**把 Cursor、Cline 或 Open WebUI 指向本地模型的开发者**，希望模型加载由工具代管。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度。** 页面展示了约每秒 77 至 79 个 token 的实时示例，README 将 Janus 与 llama.cpp 自带基准工具作了对比；PromptQuorum 未做任何测量。",
          "**哪个安装程序是最新的。** 官网把安装程序标为 0.4.0，但该文件的服务器日期是2026年11月25日，早于2026年12月8日的 GitHub 发布版。",
          "**稳定性与模型适配。** 开发者称在 12 GB 显卡上试过 Llama 3.1 8B、Qwen 3.5、Gemma 4 和 gpt-oss 20B；我们没有运行其中任何一个。",
          "**公司信息。** 我们在官网未找到法律声明页；About 页面的结构化数据给出的地点在美国。"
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
            "工具": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "类型": "桌面应用",
            "主要区别": "带模型浏览器和本地服务器的聊天应用"
          },
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "类型": "本地模型服务器",
            "主要区别": "针对 AMD 硬件调优、兼容 OpenAI 的服务器"
          },
          {
            "工具": "[llama-swap](/zh/power-local-llm/llama-swap-review)",
            "类型": "代理",
            "主要区别": "按需加载并切换模型服务器，统一一个 API"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "类型": "运行时",
            "主要区别": "带模型库和兼容 OpenAI API 的命令行运行时"
          }
        ],
        "note": "依据本站评价和各项目自述；均未与 Janus 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Janus 自带聊天窗口吗？",
            "a": "没有。它的 Test 界面发送一条提示，并显示回复、速度和内存占用；聊天需要连接 Open WebUI 等其他应用。"
          },
          {
            "q": "程序能自己切换模型吗？",
            "a": "可以。README 列有加载、卸载和退出的接口，0.4.0 版在文件已在电脑上时，还能切换到聊天请求中指定的本地模型。"
          },
          {
            "q": "也能使用云端模型吗？",
            "a": "可以，前提是输入云端模型名并填入自己的密钥；Use only this PC 会关闭所有云端模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你的模型分散在多个文件夹，并且想在 Windows 上为各个应用提供一个本地地址，Janus 值得一试。若不想产生对外的检查请求，请关闭每日更新检查；先用一个可以舍弃的模型试用；在 Linux 上则要在 GitHub 压缩包与源码构建之间做选择。本文基于公开资料，未运行任何程序。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Janus 产品页](https://adeptuscamini.com/janus.html)：2026年12月25日查阅，含其[隐私政策](https://adeptuscamini.com/privacy.html)、[条款](https://adeptuscamini.com/terms.html)和 [About 页面](https://adeptuscamini.com/about.html)。",
          "[GitHub 仓库](https://github.com/Vibra-Ingenn/Janus)：README、许可证和更新日志，2026年12月25日查阅。",
          "[GitHub 发布版 v0.4.0](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0)：2026年12月8日发布，含文件和发布说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LM Studio: 评价](/zh/power-local-llm/lm-studio-review) — 桌面应用。",
          "[Lemonade: 评价](/zh/power-local-llm/lemonade-review) — 本地模型服务器。",
          "[llama-swap: 评价](/zh/power-local-llm/llama-swap-review) — 代理。",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Janus consulta o GitHub todo dia: veja antes de instalar",
    "seoTitle": "Janus consulta o GitHub todo dia: veja antes de instalar",
    "intro": "O Janus é um painel de controle gratuito e de código aberto da [Adeptus Camini](https://adeptuscamini.com/janus.html) que encontra modelos de IA local no seu PC, executa o que cabe na sua placa de vídeo e dá a cada aplicativo um endereço compatível com OpenAI. Esta análise se baseia na página oficial do produto, no repositório do GitHub e na versão publicada, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Janus.",
    "metaDescription": "Análise do Janus: o gerenciador de modelos locais consulta o GitHub todo dia, salvo ajuste. Instalador do Windows, arquivo para Linux e modelos na nuvem.",
    "twitterDescription": "Análise do Janus: o que o README diz sobre a verificação diária de atualizações, como os downloads do Windows e do Linux diferem e o que fica sem verificação.",
    "audience": "Pessoas com modelos de IA local espalhados em várias pastas que querem saber o que o Janus faz, o que ele verifica online por padrão e como instalá-lo.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Janus",
    "targetKeywords": [
      "janus ia local",
      "janus gerenciador de modelos",
      "janus adeptus camini",
      "janus compatível com openai",
      "janus verificação de atualizações",
      "janus llama.cpp windows",
      "roteador de modelos locais"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Janus é um gerenciador e roteador de modelos, não um aplicativo de chat: outros programas conversam com ele.** **Segundo o README, por padrão ele consulta o GitHub uma vez por dia em busca de uma versão nova, e você pode desativar isso nas configurações.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Janus envia algo para fora do meu PC por padrão?",
        "answer": "Segundo o README, o Janus consulta o GitHub uma vez por dia para ver se há versão nova. Ele também pode manter um registro de requisições com hora, aplicativo, modelo e onde rodou, e segundo o README nunca suas palavras. Segundo a página do produto, modelos na nuvem só são usados se você citar um e informar sua própria chave.",
        "bullets": [
          "É gratuito e de código aberto sob a licença MIT.",
          "O site oferece um instalador do Windows; o GitHub Releases acrescenta um ZIP do Windows e um arquivo para Linux.",
          "O console abre no navegador em 127.0.0.1, porta 8990 por padrão."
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
        "label": "Antes de instalar o Janus",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Janus?",
        "anchor": "what-is-janus"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Fluxo de dados e atualizações",
        "anchor": "privacy"
      },
      {
        "label": "Windows, Linux e placas de vídeo",
        "anchor": "platforms"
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
            "text": "O Janus é um painel de controle local que lista os arquivos de modelos do seu PC, carrega um que cabe na sua placa de vídeo e o oferece aos seus outros aplicativos."
          },
          {
            "type": "plain-terms",
            "text": "Você aponta Cursor, Cline ou Open WebUI para um único endereço local, e o Janus decide qual modelo roda e onde."
          }
        ],
        "items": [
          "Versão atual: 0.4.0, publicada em 8 de dezembro de 2026 no GitHub.",
          "Plataformas: Windows e Linux em x86-64; o README diz que macOS e arm64 não foram testados.",
          "Custo: gratuito sob a licença MIT.",
          "Autor: Adeptus Camini, que sua página About descreve como uma oficina de uma só pessoa."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseada apenas em fontes publicadas, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou nada; velocidade, estabilidade e ajuste de modelos não foram avaliados, e as velocidades citadas são do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Janus",
        "content": "**Confira a configuração de atualizações e o seu caminho de instalação antes da primeira execução.**",
        "items": [
          "Verificação de atualizações: segundo o [README](https://github.com/Vibra-Ingenn/Janus), o Janus consulta o GitHub uma vez por dia. Desative em Settings, Check for updates, ou ative Use only this PC, que também a desativa.",
          "Orientação diferente para Linux: a [página do produto](https://adeptuscamini.com/janus.html) manda compilar a partir do código-fonte no Linux, enquanto a [versão do GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) lista um arquivo para Linux.",
          "Aviso do Windows: a página diz que o Windows pode mostrar “O Windows protegeu seu PC” porque o Janus é novo; clique em Mais informações e depois em Executar assim mesmo.",
          "Gráficos: o Janus usa Vulkan em placas AMD, Intel ou NVIDIA; o README também lista um backend de CPU.",
          "O que esta página acrescenta: a configuração de atualizações, a diferença no caminho de instalação e quatro alternativas em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Janus."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "O que é o Janus?",
        "content": [
          "**O Janus é um painel de controle para modelos de IA local, não um aplicativo de chat: seus outros aplicativos conversam e o Janus executa o modelo.** A [página do produto](https://adeptuscamini.com/janus.html) diz que ele encontra modelos que você já tem no LM Studio, no Ollama, no cache do Hugging Face e em outras pastas, executa o que cabe na sua placa de vídeo e os oferece em um endereço local. O código-fonte está no [GitHub](https://github.com/Vibra-Ingenn/Janus) sob a licença MIT.",
          "Segundo o README, o console tem cinco telas: My Models, Discover para downloads do Hugging Face, Server, Test e Settings. Os aplicativos se conectam a `http://127.0.0.1:8990/v1` com qualquer texto como chave de API; o README cita Cursor, Cline, extensões do VS Code e Open WebUI. O motor é o llama.cpp, fixado na versão b13024 segundo o README.",
          "O autor é a [Adeptus Camini](https://adeptuscamini.com/about.html), descrita na página About como uma oficina de uma só pessoa que também publica Vibe Engine, Terminus e outras ferramentas; o Janus faz parte desse conjunto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Janus tem no site um instalador do Windows de clique duplo e, no GitHub, arquivos ZIP ou tar.gz para Windows e Linux.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalador do Windows",
            "Como obter": "Download na [página do produto](https://adeptuscamini.com/janus.html): Setup_Janus.exe, versão 0.4.0 segundo a página, 36 MB"
          },
          {
            "Opção": "Arquivo do Windows",
            "Como obter": "`Janus-windows.zip` no [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): descompacte e clique duas vezes em `janus.exe`"
          },
          {
            "Opção": "Arquivo do Linux",
            "Como obter": "`Janus-linux.tar.gz` no [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): extraia e execute `./janus` (x86-64)"
          },
          {
            "Opção": "Compilar do código-fonte",
            "Como obter": "Go 1.25 ou posterior; `build.ps1` no Windows, `build.sh` no Linux"
          },
          {
            "Opção": "Site",
            "Como obter": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Vibra-Ingenn/Janus), licença MIT"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito"
          }
        ],
        "note": "Nomes de arquivo e tamanhos conforme a página do produto e a versão do GitHub de 8 de dezembro de 2026. O README diz que macOS e arm64 não foram testados."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e atualizações",
        "content": [
          "**O Janus executa o modelo no seu PC, mas por padrão contata o GitHub uma vez por dia para procurar uma versão nova.** Segundo o [README](https://github.com/Vibra-Ingenn/Janus), você pode desativar em Settings, Check for updates, ou ativando Use only this PC, que também desativa as verificações.",
          "O README acrescenta que o Janus pode manter um registro de requisições com hora, aplicativo, modelo e onde rodou, nunca suas palavras. Na página do produto, nomes de modelo como `openrouter/…`, `gemini/…` ou `claude-…` vão para esses serviços com a sua própria chave, e Use only this PC desativa todos os modelos na nuvem.",
          "A [política de privacidade](https://adeptuscamini.com/privacy.html) ligada pela página do produto tem o título Vibra-Ingenn (Vibe Engine) e descreve esse aplicativo de desktop e o site do autor. Ela não menciona o Janus nem a verificação de atualizações dele; por isso, confie no README e nas suas próprias configurações."
        ],
        "items": [
          "Os downloads do Hugging Face são conferidos com somas SHA-256 e podem ser retomados, segundo as notas da versão 0.4.0.",
          "O servidor escuta por padrão em 127.0.0.1:8990; o README cita uma configuração para mudar o endereço."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows, Linux e placas de vídeo",
        "content": [
          "**O site e o GitHub descrevem o Linux de forma diferente.** A página do produto manda compilar a partir do código-fonte no Linux; a versão do GitHub de 8 de dezembro de 2026 lista `Janus-linux.tar.gz`, e o README diz que Linux x86-64 é compatível, enquanto macOS e arm64 não foram testados.",
          "A página do produto diz que o Janus funciona com placas AMD, Intel ou NVIDIA via Vulkan e relata testes em uma placa de 12 GB; o README divide camadas entre placa de vídeo e CPU quando um modelo não cabe. Nenhum mínimo de RAM ou de CPU é indicado."
        ],
        "items": [
          "A página do produto diz que o Windows pode mostrar um aviso de proteção para o aplicativo novo e orienta clicar em Mais informações e depois em Executar assim mesmo.",
          "Segundo a página do produto, modelos que quase enchem a placa rodam mais devagar, e a primeira resposta após o carregamento é mais lenta."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Pessoas com modelos em vários lugares** (LM Studio, Ollama, Downloads) que querem uma lista e um endereço.",
          "**Usuários de Windows com placa AMD, Intel ou NVIDIA** que preferem uma instalação de clique duplo.",
          "**Desenvolvedores que apontam Cursor, Cline ou Open WebUI para um modelo local** e querem que o carregamento seja cuidado por ele."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade.** A página mostra uma amostra ao vivo de cerca de 77 a 79 tokens por segundo e o README compara o Janus com a ferramenta de benchmark do próprio llama.cpp; a PromptQuorum não mediu nada.",
          "**Qual instalador é o atual.** O site rotula o instalador como 0.4.0, mas a data do arquivo no servidor é 25 de novembro de 2026, anterior à versão do GitHub de 8 de dezembro de 2026.",
          "**Estabilidade e ajuste de modelos.** O autor cita testes em uma placa de 12 GB com Llama 3.1 8B, Qwen 3.5, Gemma 4 e gpt-oss 20B; não executamos nenhum.",
          "**Dados da empresa.** Não encontramos página de aviso legal no site; os dados estruturados da página About indicam uma localização nos Estados Unidos."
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
            "Ferramenta": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Tipo": "Aplicativo de desktop",
            "Principal diferença": "App de chat com navegador de modelos e servidor local"
          },
          {
            "Ferramenta": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Tipo": "Servidor de modelos local",
            "Principal diferença": "Servidor compatível com OpenAI ajustado para hardware AMD"
          },
          {
            "Ferramenta": "[llama-swap](/pt/power-local-llm/llama-swap-review)",
            "Tipo": "Proxy",
            "Principal diferença": "Carrega e troca servidores de modelos sob demanda atrás de uma única API"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Tipo": "Ambiente de execução",
            "Principal diferença": "Runtime de linha de comando com biblioteca de modelos e API compatível com OpenAI"
          }
        ],
        "note": "Com base em nossas análises e nas descrições dos projetos; nenhum foi testado contra o Janus."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Janus inclui uma janela de chat?",
            "a": "Não. A tela Test envia uma mensagem e mostra a resposta, a velocidade e a memória usada; para conversar, você conecta outro aplicativo, como o Open WebUI."
          },
          {
            "q": "Um programa pode trocar de modelo sozinho?",
            "a": "Sim. O README lista pontos de acesso para carregar, descarregar e encerrar, e a versão 0.4.0 pode trocar para um modelo local citado em uma requisição de chat se esse arquivo já estiver no PC."
          },
          {
            "q": "Ele também funciona com modelos na nuvem?",
            "a": "Sim, quando você digita o nome de um modelo na nuvem e informa sua própria chave; Use only this PC desativa todos os modelos na nuvem."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Janus vale uma olhada se seus modelos estão em várias pastas e você quer um endereço local para seus aplicativos no Windows. Desative a verificação diária de atualizações se não quiser consultas de saída, experimente primeiro com um modelo dispensável e, no Linux, escolha entre o arquivo do GitHub e compilar do código-fonte. Esta análise se baseia em fontes publicadas; nada foi executado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto Janus](https://adeptuscamini.com/janus.html) — lida em 25 de dezembro de 2026, com a [política de privacidade](https://adeptuscamini.com/privacy.html), os [termos](https://adeptuscamini.com/terms.html) e a [página About](https://adeptuscamini.com/about.html).",
          "[Repositório do GitHub](https://github.com/Vibra-Ingenn/Janus) — README, licença e registro de mudanças, lidos em 25 de dezembro de 2026.",
          "[Versão v0.4.0 no GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — publicada em 8 de dezembro de 2026, arquivos e notas da versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LM Studio: Análise](/pt/power-local-llm/lm-studio-review) — Aplicativo de desktop.",
          "[Lemonade: Análise](/pt/power-local-llm/lemonade-review) — Servidor de modelos local.",
          "[llama-swap: Análise](/pt/power-local-llm/llama-swap-review) — Proxy.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Janus يتحقق من GitHub يوميًا: ما يجب معرفته قبل التثبيت",
    "seoTitle": "Janus يتحقق من GitHub يوميًا: ما يجب معرفته قبل التثبيت",
    "intro": "Janus لوحة تحكم مجانية ومفتوحة المصدر من [Adeptus Camini](https://adeptuscamini.com/janus.html) تعثر على نماذج الذكاء الاصطناعي المحلية في جهازك وتشغّل ما يناسب بطاقة الرسوميات وتمنح كل تطبيق عنوانًا واحدًا متوافقًا مع OpenAI. تستند هذه المراجعة إلى صفحة المنتج الرسمية ومستودع GitHub وإصداره المنشور، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Janus ولم تختبرها.",
    "metaDescription": "مراجعة Janus: مدير النماذج المحلية يتحقق من GitHub يوميًا ما لم تعطّل ذلك. مثبّت Windows وأرشيف Linux وتوجيه السحابة وما لم نتمكن من التحقق منه.",
    "twitterDescription": "مراجعة Janus: ما يقوله README عن التحقق اليومي من التحديثات، وكيف يختلف تنزيل Windows عن Linux، وما يُوجَّه إلى السحابة، وما لم يُتحقق منه.",
    "audience": "أشخاص لديهم نماذج ذكاء اصطناعي محلية في عدة مجلدات ويريدون معرفة ما يفعله Janus وما يتحقق منه عبر الإنترنت افتراضيًا وكيفية تثبيته.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Janus",
    "targetKeywords": [
      "janus ذكاء اصطناعي محلي",
      "janus مدير النماذج",
      "janus adeptus camini",
      "janus متوافق مع openai",
      "janus التحقق من التحديثات",
      "janus llama.cpp windows",
      "موجّه النماذج المحلية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus مدير وموجّه للنماذج وليس تطبيق محادثة: تتحدث إليه برامج أخرى.** **وفق README يتحقق افتراضيًا من GitHub مرة يوميًا بحثًا عن إصدار أحدث، ويمكنك إيقاف ذلك من الإعدادات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Janus شيئًا خارج جهازي افتراضيًا؟",
        "answer": "وفق README يتحقق Janus من GitHub مرة يوميًا بحثًا عن إصدار أحدث. ويمكنه أيضًا حفظ سجل طلبات يتضمن الوقت والتطبيق والنموذج ومكان التشغيل ولا يتضمن كلماتك أبدًا بحسب README. وبحسب صفحة المنتج لا تُستخدم النماذج السحابية إلا إذا ذكرت اسم نموذج منها وأضفت مفتاحك الخاص.",
        "bullets": [
          "مجاني ومفتوح المصدر بترخيص MIT.",
          "يقدّم الموقع مثبّتًا لنظام Windows، ويضيف GitHub Releases ملف ZIP لـ Windows وأرشيفًا لـ Linux.",
          "تُفتح وحدة التحكم في المتصفح على 127.0.0.1 والمنفذ الافتراضي 8990."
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
        "label": "قبل تثبيت Janus",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Janus؟",
        "anchor": "what-is-janus"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "تدفق البيانات والتحديثات",
        "anchor": "privacy"
      },
      {
        "label": "Windows وLinux وبطاقات الرسوميات",
        "anchor": "platforms"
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
            "text": "Janus وحدة تحكم محلية تسرد ملفات النماذج في جهازك وتحمّل ما يناسب بطاقة الرسوميات وتقدمه لبقية تطبيقاتك."
          },
          {
            "type": "plain-terms",
            "text": "توجّه Cursor أو Cline أو Open WebUI إلى عنوان محلي واحد، ويقرر Janus أي نموذج يعمل وأين."
          }
        ],
        "items": [
          "الإصدار الحالي: 0.4.0، نُشر في 8 ديسمبر 2026 على GitHub.",
          "المنصات: Windows وLinux على x86-64؛ ويذكر README أن macOS وarm64 لم يُختبرا.",
          "التكلفة: مجاني بترخيص MIT.",
          "الجهة المطوّرة: Adeptus Camini التي تصفها صفحة About بأنها ورشة بشخص واحد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على مصادر منشورة فقط قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum شيئًا ولم تشغّله، لذا لا نقيّم السرعة ولا الاستقرار ولا ملاءمة النماذج؛ والسرعات المذكورة من المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Janus",
        "content": "**تحقق من إعداد التحديثات ومسار التثبيت قبل أول تشغيل.**",
        "items": [
          "التحقق من التحديثات: وفق [README](https://github.com/Vibra-Ingenn/Janus) يسأل Janus موقع GitHub مرة يوميًا عن إصدار أحدث. أوقفه من Settings ثم Check for updates، أو فعّل Use only this PC الذي يعطّله أيضًا.",
          "نصيحة مختلفة لـ Linux: تقول [صفحة المنتج](https://adeptuscamini.com/janus.html) إن البناء من المصدر هو الطريق على Linux، بينما يسرد [إصدار GitHub](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) أرشيفًا لـ Linux.",
          "تحذير Windows: تقول الصفحة إن Windows قد يعرض «Windows protected your PC» لأن Janus جديد؛ اختر More info ثم Run anyway.",
          "الرسوميات: يستخدم Janus تقنية Vulkan على بطاقات AMD وIntel وNVIDIA، ويذكر README أيضًا واجهة معالج مركزي.",
          "ما تضيفه هذه الصفحة: إعداد التحديثات، والفرق في مسار التثبيت، وأربعة بدائل في مكان واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Janus ولم تختبرها."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "ما هو Janus؟",
        "content": [
          "**Janus لوحة تحكم لنماذج الذكاء الاصطناعي المحلية وليس تطبيق محادثة: تتحدث تطبيقاتك الأخرى ويشغّل Janus النموذج.** تقول [صفحة المنتج](https://adeptuscamini.com/janus.html) إنه يجد النماذج الموجودة لديك في LM Studio وOllama وذاكرة Hugging Face المؤقتة ومجلدات أخرى، ويشغّل ما يناسب بطاقة الرسوميات ويقدّمها على عنوان محلي واحد. الشيفرة المصدرية على [GitHub](https://github.com/Vibra-Ingenn/Janus) بترخيص MIT.",
          "وفق README تضم وحدة التحكم خمس شاشات: My Models وDiscover لتنزيلات Hugging Face وServer وTest وSettings. تتصل التطبيقات بالعنوان `http://127.0.0.1:8990/v1` بأي نص كمفتاح API؛ ويذكر README تطبيقات Cursor وCline وإضافات VS Code وOpen WebUI. المحرك هو llama.cpp المثبّت على الإصدار b13024 وفق README.",
          "الجهة المطوّرة هي [Adeptus Camini](https://adeptuscamini.com/about.html)، وتصفها صفحة About بأنها ورشة بشخص واحد تنشر أيضًا Vibe Engine وTerminus وأدوات أخرى؛ وJanus جزء من هذه المجموعة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يقدّم Janus مثبّتًا لنظام Windows بنقرة مزدوجة على موقعه، وأرشيفات ZIP أو tar.gz لنظامي Windows وLinux على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "مثبّت Windows",
            "طريقة الحصول": "تنزيل من [صفحة المنتج](https://adeptuscamini.com/janus.html): ‏Setup_Janus.exe بحسب الصفحة الإصدار 0.4.0 وحجمه 36 ميغابايت"
          },
          {
            "الخيار": "أرشيف Windows",
            "طريقة الحصول": "الملف `Janus-windows.zip` في [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): فك الضغط ثم انقر مرتين على `janus.exe`"
          },
          {
            "الخيار": "أرشيف Linux",
            "طريقة الحصول": "الملف `Janus-linux.tar.gz` في [GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases): استخرجه ثم شغّل `./janus` (‏x86-64)"
          },
          {
            "الخيار": "البناء من المصدر",
            "طريقة الحصول": "يلزم Go 1.25 أو أحدث؛ ‏`build.ps1` على Windows و`build.sh` على Linux"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/Vibra-Ingenn/Janus)، ترخيص MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني"
          }
        ],
        "note": "أسماء الملفات وأحجامها وفق صفحة المنتج وإصدار GitHub بتاريخ 8 ديسمبر 2026. ويذكر README أن macOS وarm64 لم يُختبرا."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والتحديثات",
        "content": [
          "**يشغّل Janus النموذج على جهازك، لكنه يتصل افتراضيًا بـ GitHub مرة يوميًا بحثًا عن إصدار أحدث.** وفق [README](https://github.com/Vibra-Ingenn/Janus) يمكنك إيقاف ذلك من Settings ثم Check for updates، أو بتفعيل Use only this PC الذي يعطّل التحقق من التحديثات أيضًا.",
          "ويضيف README أن Janus يمكنه حفظ سجل طلبات يتضمن الوقت والتطبيق والنموذج ومكان التشغيل ولا يتضمن كلماتك أبدًا. وبحسب صفحة المنتج تُرسل أسماء النماذج مثل `openrouter/…` أو `gemini/…` أو `claude-…` إلى تلك الخدمات بمفتاحك الخاص، ويعطّل Use only this PC كل النماذج السحابية.",
          "عنوان [سياسة الخصوصية](https://adeptuscamini.com/privacy.html) المرتبطة من صفحة المنتج هو Vibra-Ingenn (Vibe Engine)، وهي تصف ذلك التطبيق المكتبي وموقع المطوّر. ولا تذكر Janus ولا تحققه من التحديثات، فاعتمد على README وعلى إعداداتك."
        ],
        "items": [
          "تُفحص تنزيلات Hugging Face بمجاميع SHA-256 ويمكن استئنافها، وفق ملاحظات الإصدار 0.4.0.",
          "يستمع الخادم افتراضيًا على 127.0.0.1:8990؛ ويذكر README إعدادًا لتغيير العنوان."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows وLinux وبطاقات الرسوميات",
        "content": [
          "**يصف الموقع وGitHub نظام Linux بشكل مختلف.** تقول صفحة المنتج إن البناء من المصدر هو الطريق على Linux؛ ويسرد إصدار GitHub بتاريخ 8 ديسمبر 2026 الملف `Janus-linux.tar.gz`، ويقول README إن Linux x86-64 مدعوم بينما لم يُختبر macOS وarm64.",
          "تقول صفحة المنتج إن Janus يعمل مع بطاقات AMD وIntel وNVIDIA عبر Vulkan، وتذكر اختبارات على بطاقة 12 غيغابايت؛ ويوزّع README الطبقات بين بطاقة الرسوميات والمعالج المركزي إذا لم يتسع النموذج. ولا يُذكر حد أدنى للذاكرة أو للمعالج."
        ],
        "items": [
          "تقول صفحة المنتج إن Windows قد يعرض تحذير حماية للتطبيق الجديد وتنصح باختيار More info ثم Run anyway.",
          "وفق صفحة المنتج، تعمل النماذج التي تكاد تملأ البطاقة بشكل أبطأ، ويكون الرد الأول بعد التحميل أبطأ."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من لديهم نماذج في أماكن متعددة** (LM Studio وOllama والتنزيلات) ويريدون قائمة واحدة وعنوانًا واحدًا.",
          "**مستخدمو Windows ببطاقة AMD أو Intel أو NVIDIA** ممن يفضّلون إعدادًا بنقرة مزدوجة.",
          "**المطورون الذين يوجّهون Cursor أو Cline أو Open WebUI إلى نموذج محلي** ويريدون أن يتولى الأداة تحميله."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة.** تعرض الصفحة عينة حيّة بنحو 77 إلى 79 رمزًا في الثانية ويقارن README أداة Janus بأداة القياس الخاصة بـ llama.cpp؛ ولم تقِس PromptQuorum شيئًا.",
          "**أي مثبّت هو الأحدث.** يصف الموقع مثبّته بأنه 0.4.0، لكن تاريخ الملف على الخادم هو 25 نوفمبر 2026، أي قبل إصدار GitHub بتاريخ 8 ديسمبر 2026.",
          "**الاستقرار وملاءمة النماذج.** يذكر المطوّر اختبارات على بطاقة 12 غيغابايت مع Llama 3.1 8B وQwen 3.5 وGemma 4 وgpt-oss 20B؛ ولم نشغّل أيًا منها.",
          "**بيانات الشركة.** لم نجد صفحة بيانات قانونية في الموقع؛ وتذكر البيانات المنظّمة في صفحة About موقعًا في الولايات المتحدة."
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
            "الأداة": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "النوع": "تطبيق مكتبي",
            "الفرق الأساسي": "تطبيق محادثة بمتصفح نماذج وخادم محلي"
          },
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "النوع": "خادم نماذج محلي",
            "الفرق الأساسي": "خادم متوافق مع OpenAI مضبوط لعتاد AMD"
          },
          {
            "الأداة": "[llama-swap](/ar/power-local-llm/llama-swap-review)",
            "النوع": "وسيط",
            "الفرق الأساسي": "يحمّل خوادم النماذج ويبدّلها عند الطلب خلف واجهة API واحدة"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "النوع": "بيئة تشغيل",
            "الفرق الأساسي": "بيئة تشغيل بسطر الأوامر مع مكتبة نماذج وواجهة API متوافقة مع OpenAI"
          }
        ],
        "note": "بناءً على مراجعاتنا ووصف المشاريع لنفسها؛ لم تُختبر أي منها مقابل Janus."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يتضمن Janus نافذة محادثة؟",
            "a": "لا. ترسل شاشة Test رسالة واحدة وتعرض الرد والسرعة والذاكرة المستخدمة؛ وللمحادثة تربط تطبيقًا آخر مثل Open WebUI."
          },
          {
            "q": "هل يستطيع برنامج تبديل النموذج بنفسه؟",
            "a": "نعم. يسرد README نقاط وصول للتحميل وإلغاء التحميل والإنهاء، ويمكن للإصدار 0.4.0 التبديل إلى نموذج محلي مذكور في طلب محادثة إذا كان ملفه موجودًا بالفعل على الجهاز."
          },
          {
            "q": "هل يعمل مع النماذج السحابية أيضًا؟",
            "a": "نعم، عندما تكتب اسم نموذج سحابي وتضيف مفتاحك الخاص؛ ويعطّل Use only this PC كل النماذج السحابية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يستحق Janus نظرة إذا كانت نماذجك في عدة مجلدات وتريد عنوانًا محليًا واحدًا لتطبيقاتك على Windows. عطّل التحقق اليومي من التحديثات إن لم ترغب في أي طلب صادر، وجرّبه أولًا بنموذج يمكنك الاستغناء عنه، وفي Linux اختر بين أرشيف GitHub والبناء من المصدر. تستند هذه المراجعة إلى مصادر منشورة؛ ولم يُشغَّل شيء."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج Janus](https://adeptuscamini.com/janus.html) — قُرئت في 25 ديسمبر 2026 مع [سياسة الخصوصية](https://adeptuscamini.com/privacy.html) و[الشروط](https://adeptuscamini.com/terms.html) و[صفحة About](https://adeptuscamini.com/about.html).",
          "[مستودع GitHub](https://github.com/Vibra-Ingenn/Janus) — README والترخيص وسجل التغييرات، قُرئت في 25 ديسمبر 2026.",
          "[إصدار GitHub v0.4.0](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — نُشر في 8 ديسمبر 2026، الملفات وملاحظات الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LM Studio: مراجعة](/ar/power-local-llm/lm-studio-review) — تطبيق مكتبي.",
          "[Lemonade: مراجعة](/ar/power-local-llm/lemonade-review) — خادم نماذج محلي.",
          "[llama-swap: مراجعة](/ar/power-local-llm/llama-swap-review) — وسيط.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Janus는 매일 GitHub를 확인합니다: 설치 전 확인",
    "seoTitle": "Janus는 매일 GitHub를 확인합니다: 설치 전 확인",
    "intro": "Janus는 [Adeptus Camini](https://adeptuscamini.com/janus.html)가 공개한 무료 오픈소스 제어판으로, PC의 로컬 AI 모델을 찾아 그래픽 카드에 맞는 모델을 실행하고 모든 앱에 OpenAI 호환 주소 하나를 제공합니다. 이 리뷰는 공식 제품 페이지, GitHub 저장소와 배포 버전을 바탕으로 2026년 12월 25일에 확인한 내용이며, PromptQuorum은 Janus를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Janus 리뷰: 이 로컬 모델 관리 도구는 끄지 않으면 매일 GitHub에서 업데이트를 확인합니다. Windows 설치 프로그램, Linux 압축 파일, 클라우드 연결을 정리했습니다.",
    "twitterDescription": "Janus 리뷰: README가 밝힌 매일 업데이트 확인, Windows와 Linux 다운로드의 차이, 클라우드 연결, 확인하지 못한 내용.",
    "audience": "로컬 AI 모델이 여러 폴더에 흩어져 있고 Janus가 하는 일, 기본으로 온라인에서 확인하는 내용, 설치 방법을 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Janus 리뷰",
    "targetKeywords": [
      "janus 로컬 ai",
      "janus 모델 관리",
      "janus adeptus camini",
      "janus openai 호환",
      "janus 업데이트 확인",
      "janus llama.cpp windows",
      "로컬 모델 라우터"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Janus는 모델 실행·라우팅 도구이며 채팅 앱이 아닙니다. 다른 프로그램이 Janus에 접속해 사용합니다.** **README에 따르면 기본으로 하루에 한 번 GitHub에서 새 버전을 확인하며, 설정에서 끌 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Janus는 기본으로 PC 밖으로 무언가를 보내나요?",
        "answer": "README에 따르면 Janus는 하루에 한 번 GitHub에서 새 버전을 확인합니다. 시간, 앱, 모델, 실행 위치를 담은 요청 기록도 남길 수 있으며 입력한 내용은 기록하지 않는다고 합니다. 제품 페이지에 따르면 클라우드 모델은 이름을 지정하고 본인의 키를 입력한 경우에만 사용됩니다.",
        "bullets": [
          "MIT 라이선스의 무료 오픈소스입니다.",
          "공식 사이트에 Windows 설치 프로그램이 있고, GitHub Releases에는 Windows용 ZIP과 Linux용 압축 파일이 있습니다.",
          "콘솔은 브라우저에서 127.0.0.1, 기본 포트 8990으로 열립니다."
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
        "label": "Janus 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Janus란",
        "anchor": "what-is-janus"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "데이터 흐름과 업데이트",
        "anchor": "privacy"
      },
      {
        "label": "Windows, Linux, 그래픽 카드",
        "anchor": "platforms"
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
            "text": "Janus는 PC의 모델 파일을 목록으로 보여 주고, 그래픽 카드에 맞는 모델을 불러와 다른 앱에 제공하는 로컬 제어판입니다."
          },
          {
            "type": "plain-terms",
            "text": "Cursor, Cline, Open WebUI를 하나의 로컬 주소로 연결하면 어떤 모델을 어디서 실행할지는 Janus가 정합니다."
          }
        ],
        "items": [
          "현재 버전: 0.4.0, 2026년 12월 8일 GitHub에 배포.",
          "지원 환경: x86-64의 Windows와 Linux. macOS와 arm64는 테스트되지 않았다고 README에 적혀 있습니다.",
          "비용: MIT 라이선스로 무료.",
          "개발사: Adeptus Camini. About 페이지에서 1인 공방이라고 소개합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료만을 바탕으로 합니다(2026년 12월 25일 확인). PromptQuorum은 아무것도 설치하거나 실행하지 않았으므로 속도, 안정성, 모델 적합성은 평가하지 않으며 언급된 속도는 개발자가 밝힌 수치입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Janus 설치 전에",
        "content": "**처음 실행하기 전에 업데이트 확인 설정과 설치 방법을 확인하십시오.**",
        "items": [
          "업데이트 확인: [README](https://github.com/Vibra-Ingenn/Janus)에 따르면 Janus는 하루에 한 번 GitHub에서 새 버전을 확인합니다. Settings의 Check for updates에서 끄거나 Use only this PC를 켜면 함께 꺼집니다.",
          "Linux 안내의 차이: [제품 페이지](https://adeptuscamini.com/janus.html)는 Linux에서 소스로 빌드하라고 안내하지만 [GitHub 릴리스](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0)에는 Linux용 압축 파일이 있습니다.",
          "Windows 경고: Janus가 새로운 앱이라 “Windows의 PC 보호” 화면이 나타날 수 있으며 추가 정보를 누른 뒤 실행을 선택하라고 제품 페이지에 적혀 있습니다.",
          "그래픽: Janus는 AMD, Intel, NVIDIA 카드에서 Vulkan을 사용하며 README에는 CPU 백엔드도 있습니다.",
          "이 페이지가 더하는 내용: 업데이트 확인 설정, 설치 방법의 차이, 대안 네 가지를 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Janus를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-janus",
        "title": "Janus란",
        "content": [
          "**Janus는 로컬 AI 모델용 제어판이며 채팅 앱이 아닙니다. 대화는 다른 앱이 하고 Janus는 모델을 실행합니다.** [제품 페이지](https://adeptuscamini.com/janus.html)에 따르면 LM Studio, Ollama, Hugging Face 캐시 등 여러 폴더에 있는 모델을 찾아 그래픽 카드에 맞는 모델을 실행하고 하나의 로컬 주소로 제공합니다. 소스 코드는 [GitHub](https://github.com/Vibra-Ingenn/Janus)에 MIT 라이선스로 공개되어 있습니다.",
          "README에 따르면 콘솔에는 My Models, Hugging Face 다운로드용 Discover, Server, Test, Settings의 다섯 화면이 있습니다. 앱은 아무 문자열이나 API 키로 넣어 `http://127.0.0.1:8990/v1`에 연결하며, README는 Cursor, Cline, VS Code 확장, Open WebUI를 예로 듭니다. 엔진은 llama.cpp이고 README에서는 빌드 b13024로 고정되어 있습니다.",
          "개발사는 [Adeptus Camini](https://adeptuscamini.com/about.html)로, About 페이지는 1인 공방이라고 소개하며 Vibe Engine, Terminus 등의 도구도 공개합니다. Janus는 그중 하나입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Janus는 공식 사이트에서 더블클릭으로 설치하는 Windows용 설치 프로그램을, GitHub에서 Windows와 Linux용 ZIP 또는 tar.gz를 제공합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows 설치 프로그램",
            "받는 방법": "[제품 페이지](https://adeptuscamini.com/janus.html)에서 다운로드: Setup_Janus.exe, 페이지 표기 버전 0.4.0, 36 MB"
          },
          {
            "항목": "Windows 압축 파일",
            "받는 방법": "[GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases)의 `Janus-windows.zip`: 압축을 풀고 `janus.exe`를 더블클릭"
          },
          {
            "항목": "Linux 압축 파일",
            "받는 방법": "[GitHub Releases](https://github.com/Vibra-Ingenn/Janus/releases)의 `Janus-linux.tar.gz`: 압축을 풀고 `./janus` 실행(x86-64)"
          },
          {
            "항목": "소스에서 빌드",
            "받는 방법": "Go 1.25 이상. Windows는 `build.ps1`, Linux는 `build.sh`"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[adeptuscamini.com/janus.html](https://adeptuscamini.com/janus.html)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Vibra-Ingenn/Janus), MIT 라이선스"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[adeptuscamini.com/privacy.html](https://adeptuscamini.com/privacy.html)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          }
        ],
        "note": "파일 이름과 크기는 제품 페이지와 2026년 12월 8일 GitHub 릴리스를 따랐습니다. macOS와 arm64는 테스트되지 않았다고 README에 적혀 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 업데이트",
        "content": [
          "**Janus는 모델을 PC에서 실행하지만 기본으로 하루에 한 번 GitHub에 접속해 새 버전을 확인합니다.** [README](https://github.com/Vibra-Ingenn/Janus)에 따르면 Settings의 Check for updates에서 끄거나 Use only this PC를 켜면 업데이트 확인도 꺼집니다.",
          "README는 Janus가 시간, 앱, 모델, 실행 위치를 담은 요청 기록을 남길 수 있으며 입력한 내용은 기록하지 않는다고 덧붙입니다. 제품 페이지에 따르면 `openrouter/…`, `gemini/…`, `claude-…` 같은 모델 이름은 본인의 키로 해당 서비스에 전달되며 Use only this PC를 켜면 클라우드 모델이 모두 꺼집니다.",
          "제품 페이지에서 연결된 [개인정보 처리방침](https://adeptuscamini.com/privacy.html)의 제목은 Vibra-Ingenn(Vibe Engine)이며 해당 데스크톱 앱과 개발사 웹사이트를 설명합니다. Janus나 Janus의 업데이트 확인은 언급하지 않으므로 README와 본인 설정을 기준으로 삼으십시오."
        ],
        "items": [
          "0.4.0 릴리스 노트에 따르면 Hugging Face 다운로드는 SHA-256 체크섬으로 검증되며 이어받기가 가능합니다.",
          "서버는 기본으로 127.0.0.1:8990에서 대기하며 주소를 바꾸는 설정이 README에 있습니다."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Windows, Linux, 그래픽 카드",
        "content": [
          "**공식 사이트와 GitHub의 Linux 안내가 다릅니다.** 제품 페이지는 Linux에서 소스로 빌드하라고 안내하지만 2026년 12월 8일 GitHub 릴리스에는 `Janus-linux.tar.gz`가 있고, README는 Linux x86-64를 지원하며 macOS와 arm64는 테스트되지 않았다고 밝힙니다.",
          "제품 페이지에 따르면 Janus는 Vulkan을 통해 AMD, Intel, NVIDIA 카드에서 동작하며 12 GB 카드에서의 테스트를 소개합니다. README는 모델이 맞지 않으면 레이어를 그래픽 카드와 CPU로 나눕니다. RAM이나 CPU의 최소 사양은 제시되어 있지 않습니다."
        ],
        "items": [
          "제품 페이지에 따르면 새로운 앱이라 Windows가 보호 경고를 표시할 수 있으며 추가 정보를 누른 뒤 실행을 선택하라고 안내합니다.",
          "제품 페이지에 따르면 카드를 거의 채우는 모델은 더 느리게 동작하고 로딩 후 첫 응답도 더 느립니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**LM Studio, Ollama, 다운로드 폴더 등 여러 곳에 모델이 있어** 목록과 주소를 하나로 모으고 싶은 사용자.",
          "**AMD, Intel, NVIDIA 카드를 쓰는 Windows 사용자** 중 더블클릭 설치를 선호하는 사용자.",
          "**Cursor, Cline, Open WebUI를 로컬 모델에 연결하며** 모델 로딩 관리를 맡기고 싶은 개발자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**속도.** 페이지에는 초당 약 77~79토큰의 실시간 예시가 있고 README는 llama.cpp 자체 벤치마크 도구와 비교합니다. PromptQuorum은 아무것도 측정하지 않았습니다.",
          "**어느 설치 프로그램이 최신인지.** 공식 사이트는 설치 프로그램을 0.4.0으로 표기하지만 파일의 서버 날짜는 2026년 11월 25일로 2026년 12월 8일 GitHub 릴리스보다 앞섭니다.",
          "**안정성과 모델 적합성.** 개발자는 12 GB 카드에서 Llama 3.1 8B, Qwen 3.5, Gemma 4, gpt-oss 20B를 시험했다고 밝히지만 저희는 실행하지 않았습니다.",
          "**회사 정보.** 공식 사이트에서 사업자 정보 페이지를 찾지 못했으며 About 페이지의 구조화 데이터에는 미국 위치가 적혀 있습니다."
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
            "도구": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "유형": "데스크톱 앱",
            "주요 차이": "모델 브라우저와 로컬 서버를 갖춘 채팅 앱"
          },
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "유형": "로컬 모델 서버",
            "주요 차이": "AMD 하드웨어에 맞춘 OpenAI 호환 서버"
          },
          {
            "도구": "[llama-swap](/ko/power-local-llm/llama-swap-review)",
            "유형": "프록시",
            "주요 차이": "하나의 API 뒤에서 필요할 때 모델 서버를 불러오고 교체"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "유형": "런타임",
            "주요 차이": "모델 라이브러리와 OpenAI 호환 API를 갖춘 명령줄 런타임"
          }
        ],
        "note": "자체 리뷰와 각 프로젝트의 설명을 바탕으로 하며 Janus와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Janus에 채팅 창이 있나요?",
            "a": "없습니다. Test 화면은 프롬프트 하나를 보내 응답, 속도, 사용 메모리를 보여 줍니다. 대화하려면 Open WebUI 같은 다른 앱을 연결합니다."
          },
          {
            "q": "프로그램이 스스로 모델을 바꿀 수 있나요?",
            "a": "가능합니다. README에는 불러오기, 해제, 종료용 엔드포인트가 있으며 0.4.0은 해당 파일이 이미 PC에 있으면 채팅 요청에 지정한 로컬 모델로 전환할 수 있습니다."
          },
          {
            "q": "클라우드 모델도 쓸 수 있나요?",
            "a": "클라우드 모델 이름을 입력하고 본인의 키를 넣으면 쓸 수 있습니다. Use only this PC를 켜면 클라우드 모델이 모두 꺼집니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "모델이 여러 폴더에 흩어져 있고 Windows에서 앱용 로컬 주소 하나를 원한다면 Janus를 살펴볼 만합니다. 외부로 나가는 확인을 원하지 않으면 매일의 업데이트 확인을 끄고, 먼저 잃어도 되는 모델로 시험해 보십시오. Linux에서는 GitHub 압축 파일과 소스 빌드 중 하나를 선택해야 합니다. 이 리뷰는 공개 자료에 근거하며 실행은 하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Janus 제품 페이지](https://adeptuscamini.com/janus.html) — 2026년 12월 25일 확인. [개인정보 처리방침](https://adeptuscamini.com/privacy.html), [약관](https://adeptuscamini.com/terms.html), [About 페이지](https://adeptuscamini.com/about.html) 포함.",
          "[GitHub 저장소](https://github.com/Vibra-Ingenn/Janus) — README, 라이선스, 변경 기록, 2026년 12월 25일 확인.",
          "[GitHub 릴리스 v0.4.0](https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0) — 2026년 12월 8일 배포, 파일과 릴리스 노트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LM Studio: 리뷰](/ko/power-local-llm/lm-studio-review) — 데스크톱 앱.",
          "[Lemonade: 리뷰](/ko/power-local-llm/lemonade-review) — 로컬 모델 서버.",
          "[llama-swap: 리뷰](/ko/power-local-llm/llama-swap-review) — 프록시.",
          "[Ollama: 리뷰](/ko/power-local-llm/ollama-review) — 런타임.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
