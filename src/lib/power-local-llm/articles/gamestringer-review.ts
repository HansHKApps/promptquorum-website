// GameStringer Review: desktop app that translates video games with AI (Ollama, LM Studio or cloud providers), source-available licence
// Slug: gamestringer-review
// Companion to: translate-books-with-llms-review, lingarr-review, libretranslate-review, ollama-review, lm-studio-review
// Facts read 2026-12-24 from gamestringer.ai, GitHub rouges78/GameStringer (README v1.17.0, LICENSE v1.1, docs/LEGAL.md, ANTIVIRUS.md, ANTI_PIRACY.md, COMPAT_TELEMETRY.md,
// CRASH_REPORTING.md, USER_GUIDE_EN.md, releases v1.14.0 to v1.17.0, commits on main).
// Not hands-on tested. Stale-project warning is OFF: last upstream update 2026-12-19 (newest commit on main; latest release 1.17.0 on 2026-08-17), 5 days before 2026-12-24.
// HQ flag IT: governing-law clause of the LICENSE file (hqCountrySource on the tile); the project has no company, imprint or privacy-policy page.
// geo-translation: applied to all 8 non-EN blocks (docs/geo-translation.md read in full). No prices are stated, so no currency conversion applies.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const ST = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-en.webp",
    "title": "GameStringer Review: AI Game Translation With Ollama",
    "seoTitle": "GameStringer Review: AI Game Translation With Ollama",
    "intro": "GameStringer is a desktop app for Windows, macOS and Linux that translates video games with AI: it detects a game's engine, extracts the text, translates it through an AI provider you pick and patches the result back into the game. According to its maker, that provider can be Ollama or LM Studio on your own PC or one of 20+ cloud services such as OpenAI, Claude, Gemini or DeepL, so what leaves your machine depends on your choice. The code is public under a source-available licence that covers personal, non-commercial use. This review covers what the website, GitHub repository, release notes and documentation say, what the install and anti-virus warnings involve and what stays unverified.",
    "metaDescription": "GameStringer translates games with Ollama or LM Studio on your PC, or a cloud AI, then patches the text back in. Source-available, personal use.",
    "twitterDescription": "GameStringer: translate video games with a local model or cloud AI on Windows, macOS and Linux. Providers, licence, privacy and alternatives.",
    "audience": "Players who want to translate a single-player game they own into their own language and are willing to connect an AI provider — covers install, providers, safety, licence, privacy and alternatives.",
    "readTime": "9 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "gamestringer review",
      "gamestringer download",
      "ai game translation tool",
      "translate video games with ai",
      "gamestringer ollama",
      "game translator unity unreal",
      "is gamestringer safe",
      "gamestringer license",
      "gamestringer mac linux",
      "game translation patch tool"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac",
      "Linux",
      "GPU for Ollama models (optional)"
    ],
    "leadAnswerBlock": "**GameStringer translates video games and patches the translation back into the game, using Ollama or LM Studio on your own PC or a cloud provider you pick.** According to the maker, it makes a backup first; version 1.17.0 is from 17 August 2026 and the main branch last changed on 19 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Does GameStringer run its AI on my own PC?",
        "answer": "It can, if you choose it: the maker documents an Offline Translator that uses Ollama and says data never leaves your PC, and the README lists LM Studio as a second option. The same README lists 20+ cloud providers that receive the text and usually need your API key, and a setting decides between the two with per-game overrides. This is the maker’s own description.",
        "bullets": [
          "It is an installer-based desktop app: Windows (.exe, .msi, portable zip), macOS (.dmg for Intel and Apple Silicon) and Linux (AppImage, .deb, .rpm) from GitHub Releases.",
          "Per the README it detects the game engine, extracts the text, translates it and patches it back after making a backup; 12 engines have a dedicated parser and 20+ are recognized.",
          "The licence is source-available, not open source: the LICENSE file allows personal and non-commercial use and requires written permission for commercial use.",
          "The maker calls the app free; the website says the first 500 strings of each project are free and mentions an honor-based donation system for larger ones.",
          "Runtime translation (the in-game hook and OCR overlay) is Windows-only per the README, and the maker says scanners can flag it as a false positive."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get GameStringer",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer at a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What GameStringer Is",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "How to Get Started",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama, LM Studio and Cloud Providers",
        "anchor": "providers"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
        "label": "Safety: Injection, Anti-Virus and Online Games",
        "anchor": "safety"
      },
      {
        "label": "Privacy, License and Cost",
        "anchor": "privacy"
      },
      {
        "label": "Trade-Offs: Benefits vs. Limitations",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer vs. Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Who Should Use GameStringer",
        "anchor": "who-should-use"
      },
      {
        "label": "Who Should Not Use GameStringer",
        "anchor": "who-should-not-use"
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
            "text": "GameStringer is a desktop app that translates video games with an AI provider you choose, which per its maker can be Ollama or LM Studio on your PC or a cloud service."
          },
          {
            "type": "plain-terms",
            "text": "Think of a one-click game translator: it finds the game's text, sends it to the AI you picked and writes the translation back into the game, with a backup first."
          }
        ],
        "items": [
          "AI route: the maker documents Ollama and LM Studio on your own PC and 20+ cloud providers; a cloud choice sends the text to that provider.",
          "Licence and project: GameStringer Source Available License v1.1 (not open source), code by one developer on GitHub with 149 stars.",
          "Install: installers for Windows, macOS and Linux on GitHub Releases; the maker says scanner warnings on Windows are false positives.",
          "Maintenance: version 1.17.0 is dated 17 August 2026 ([GitHub releases](https://github.com/rouges78/GameStringer/releases), read on 24 December 2026) and the repository last changed on 19 December 2026.",
          "Limits: no translation-quality benchmark was found, runtime features are Windows-only, and the project has no privacy-policy page."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the website, GitHub repository and documentation."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "Get GameStringer",
        "content": [
          "**GameStringer installs like a normal desktop program: download the file for your system from GitHub Releases and run it.** The maker says to download only from the Releases page or through the in-app updater."
        ],
        "columns": [
          "Platform",
          "Get It"
        ],
        "rows": [
          {
            "Platform": "Windows",
            "Get It": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .exe installer, .msi or portable zip"
          },
          {
            "Platform": "macOS",
            "Get It": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .dmg for Intel and Apple Silicon"
          },
          {
            "Platform": "Linux",
            "Get It": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage, .deb or .rpm"
          },
          {
            "Platform": "Website",
            "Get It": "[gamestringer.ai](https://gamestringer.ai) — product page, FAQ and legal notes"
          },
          {
            "Platform": "Source code",
            "Get It": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — source-available licence"
          },
          {
            "Platform": "Anti-virus note",
            "Get It": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — the maker's explanation of warnings"
          },
          {
            "Platform": "Legal notes",
            "Get It": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — acceptable use and takedown contact"
          }
        ],
        "note": "Current version **1.17.0**, released on 17 August 2026 ([GitHub releases](https://github.com/rouges78/GameStringer/releases), read on 24 December 2026); the repository last changed on 19 December 2026. The README lists Windows 10 or later, macOS 10.15 or later and Linux (Ubuntu 22.04 or later, Fedora 38 or later), with 4 GB RAM (8 GB or more for on-device AI) and 500 MB disk. The website is in Italian by default and has no separate pages per language. The project has no privacy-policy page."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer at a Glance",
        "columns": [
          "Attribute",
          "GameStringer"
        ],
        "rows": [
          {
            "Attribute": "Platform",
            "GameStringer": "Windows, macOS, Linux; runtime features Windows-only"
          },
          {
            "Attribute": "Price",
            "GameStringer": "Free per the maker; donations welcomed"
          },
          {
            "Attribute": "License",
            "GameStringer": "Source-available v1.1; personal use only"
          },
          {
            "Attribute": "AI providers",
            "GameStringer": "Ollama, LM Studio and 20+ cloud services (maker)"
          },
          {
            "Attribute": "Runs",
            "GameStringer": "Your choice: your PC via Ollama/LM Studio, or cloud API"
          },
          {
            "Attribute": "Engines",
            "GameStringer": "12 with a dedicated parser, 20+ recognized (maker)"
          },
          {
            "Attribute": "Install",
            "GameStringer": "Installer, portable zip, .dmg, AppImage, .deb, .rpm"
          },
          {
            "Attribute": "Scanner warnings",
            "GameStringer": "Maker calls them false positives"
          },
          {
            "Attribute": "Telemetry",
            "GameStringer": "Opt-in, off by default, per the maker's docs"
          },
          {
            "Attribute": "Interface languages",
            "GameStringer": "12 per the README"
          },
          {
            "Attribute": "Last update",
            "GameStringer": "1.17.0 on 17 August 2026; repository 19 December"
          }
        ],
        "note": "Figures marked \"maker\" come from the README or website and were not checked. \"Not stated\" means unknown, not unsupported."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "What GameStringer Is",
        "content": [
          "**GameStringer is a pipeline that turns a game with no translation into one in your language.** The README describes the steps as scan the game library, analyse the game, detect the engine, extract the text, translate it with AI, check quality, patch it back and play. It reads installed games from Steam, Epic, GOG and several other stores, and always makes a backup before patching.",
          "The maker says three routes exist, picked by engine: a file-based patcher (for example Unreal `.locres`, RPG Maker, Ren'Py, Godot, Bethesda and CRI archives), runtime injection through BepInEx and its own hook DLL (Unity and games with hard-coded text) and an on-screen OCR overlay for older games. For Unity games GameStringer installs [BepInEx](https://github.com/BepInEx/BepInEx) and [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator) from their GitHub releases, according to the README.",
          "A separate analysis step called P.T. estimates difficulty, text volume and time before a run and detects DRM, anti-cheat and text encodings such as Shift-JIS and EUC-KR. The README also describes a translation memory, a glossary, a 0 to 100 quality score per string and a self-checking second pass.",
          "The app interface is available in 12 languages according to the README, including Japanese, Korean, Chinese, German, French, Spanish and Portuguese. The developer is one person, described in the README as working on the project alone, so updates may be uneven."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "How to Get Started",
        "content": [
          "**Setup is an installer, a provider choice and one click per game.** The steps follow the README and the user guide."
        ],
        "numberedItems": [
          {
            "title": "Install the app",
            "whyItMatters": "Download the installer for your system from GitHub Releases and run it; on Windows a SmartScreen warning at first start is expected, per the maker."
          },
          {
            "title": "Choose an AI provider",
            "whyItMatters": "For on-device translation install Ollama or LM Studio first; for a cloud provider add your own API key in the settings."
          },
          {
            "title": "Pick a game",
            "whyItMatters": "The library loads installed games from the stores; optionally run the P.T. analysis to see engine, difficulty and DRM before translating."
          },
          {
            "title": "Click String it!",
            "whyItMatters": "The app scans, extracts, translates and patches after a backup; the README says a one-click restore exists. Use single-player games only."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama, LM Studio and Cloud Providers",
        "content": [
          "**The README lists 20+ AI providers: Ollama and LM Studio run on your own PC, while OpenAI, Claude, Gemini, DeepSeek, DeepL, Groq, Mistral and others are cloud services.** The user guide describes an Offline Translator page, \"Fully local translation with Ollama\", and says data never leaves your PC. The v1.17.0 release notes describe a global Local or Online setting with per-game overrides.",
          "Models named in the README for the Ollama route include TranslateGemma, HY-MT1.5, Qwen 3 and Gemma 4. The README gives 8 GB RAM or more as the guideline for on-device AI and shows a green or red status dot for Ollama in the sidebar. Ollama itself is a separate program; see the [Ollama review](/power-local-llm/ollama-review) and [LM Studio review](/power-local-llm/lm-studio-review).",
          "The README also says a vision model can look at game screenshots for context, using Ollama or OpenAI or Gemini, and that translation memory can match by meaning through Ollama embeddings. For a cloud provider the text goes to that provider and you pay or use that provider’s free tier under its own terms."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "columns": [
          "Part",
          "Requirement"
        ],
        "rows": [
          {
            "Part": "System",
            "Requirement": "Windows 10+, macOS 10.15+, Ubuntu 22.04+ or Fedora 38+"
          },
          {
            "Part": "RAM",
            "Requirement": "4 GB; 8 GB or more for local AI"
          },
          {
            "Part": "Disk",
            "Requirement": "500 MB for the app"
          }
        ],
        "note": "From the [README](https://github.com/rouges78/GameStringer#readme). Ollama models need extra disk space and memory of their own."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Translate an installed game.** Pick it from your library, optionally run P.T., then click \"String it!\".",
          "**Work offline.** The [user guide](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) describes an Offline Translator that uses Ollama.",
          "**Retro games.** The README lists an on-screen OCR overlay for older titles (Windows only)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Ollama is not running.** The guide says to check the green status dot in the sidebar and your installed models.",
          "**Translation does not show.** The guide says to restart the game fully and check file write permissions.",
          "**Game crashes after patching.** Use \"Restore Backup\", then verify the game files in Steam.",
          "**Injecting into online games.** The README says single-player or offline games only."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "Safety: Injection, Anti-Virus and Online Games",
        "content": [
          "**Some of GameStringer's methods use DLL injection, which security scanners treat with suspicion.** The maker's ANTIVIRUS.md says Windows Defender or SmartScreen may flag the app or the tools it installs (BepInEx, XUnity.AutoTranslator, its own gs-hook) and calls this a known false positive. It adds that the installer's Authenticode signing is still being set up, that each release starts with no SmartScreen reputation and that in-app updates are verified against a bundled public key.",
          "The file-based patchers edit game files on disk after a backup and, according to the maker, do not inject anything. Injection is used for Unity runtime translation, the live overlay and a memory scanner. The README warns that BepInEx can trigger anti-cheat systems such as EAC, BattlEye and Vanguard and says to use the tool only on single-player or offline games; LEGAL.md says an anti-cheat gate detects protected titles and blocks or restricts the operation.",
          "Back up your saves, download only from the GitHub Releases page and check the file yourself with a scanner such as VirusTotal, as the maker suggests. If a game updates, the maker says a tracker flags that the patch needs re-applying."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, License and Cost",
        "content": [
          "**What leaves your PC depends on the provider you pick, and the app also has online parts of its own.** According to the maker, a cloud provider receives the text to translate. Per the documentation, a community chat and the Patch Hub for sharing translation packs use a Supabase backend, news feeds and update checks use the internet, and compatibility telemetry and crash reports are opt-in and off by default. Provider API keys are saved to a settings file on disk, per the v1.10.2 notes in the README. The project has no privacy-policy page.",
          "**The licence is source-available, not open source.** The LICENSE file (GameStringer Source Available License v1.1) permits personal and non-commercial use, modification for personal use and attributed sharing of unmodified copies. It requires written permission for commercial use, selling, offering the software as a service or building a competing product, and it is governed by Italian law. The README states that the project is not OSI-approved open source. Read the file before any commercial or team use; this is not legal advice.",
          "**Cost.** The README calls GameStringer free and source-available and says coffee donations (Ko-fi, GitHub Sponsors) are never expected. The website says the first 500 strings of each project are free and that an honor-based donation system is planned for larger projects. Cloud AI providers bill you separately under their own terms.",
          "**Using it on games.** LEGAL.md says users must own a legal copy, keep translations for personal use, share only patches that need the original game and follow each game's terms of service; it describes fan translation as a legal gray area. These are the maker’s statements, not legal advice."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "Trade-Offs: Benefits vs. Limitations",
        "columns": [
          "Benefit",
          "What it means in real use",
          "Limitation / caveat"
        ],
        "rows": [
          {
            "Benefit": "Choice of AI provider",
            "What it means in real use": "Ollama or LM Studio on your PC, or a cloud API, per game.",
            "Limitation / caveat": "Cloud providers receive the text; no first-run default was found."
          },
          {
            "Benefit": "One pipeline",
            "What it means in real use": "Scan, extract, translate and patch in one app, with a backup.",
            "Limitation / caveat": "Coverage varies by engine."
          },
          {
            "Benefit": "Public source code",
            "What it means in real use": "You can read and build the code yourself.",
            "Limitation / caveat": "Source-available, not open source; personal use only."
          },
          {
            "Benefit": "Installers on all desktops",
            "What it means in real use": ".exe, .dmg, AppImage, .deb and .rpm are on GitHub Releases.",
            "Limitation / caveat": "Runtime translation is Windows-only; the README says tests were on Windows."
          },
          {
            "Benefit": "Active repository",
            "What it means in real use": "Releases 1.14.0 to 1.17.0 between 13 July and 17 August 2026; commits to 19 December.",
            "Limitation / caveat": "One developer, who says updates can be slower."
          },
          {
            "Benefit": "Anti-cheat gate",
            "What it means in real use": "The maker says protected online games are blocked or restricted.",
            "Limitation / caveat": "Injection can still trip scanners and anti-cheat; use single-player games."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer vs. Alternatives",
        "content": [
          "No other game translator is in the directory yet. The closest translation tools are listed below: they translate other kinds of text with the same Ollama-or-cloud choice, so they are alternatives only for non-game content."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price and license",
          "Role",
          "Key difference"
        ],
        "rows": [
          {
            "App": "GameStringer",
            "Platforms": "Windows, macOS, Linux",
            "Price and license": "Free per maker, source-available",
            "Role": "Video game translation",
            "Key difference": "Engine detection, text extraction and game patching"
          },
          {
            "App": "[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price and license": "Free, AGPL-3.0",
            "Role": "Book and document translation",
            "Key difference": "EPUB, TXT and SRT files with Ollama or cloud models"
          },
          {
            "App": "[Lingarr](/power-local-llm/lingarr-review)",
            "Platforms": "Docker, Linux, Mac",
            "Price and license": "Free, AGPL-3.0",
            "Role": "Subtitle translation",
            "Key difference": "Works with Radarr and Sonarr libraries"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Mac, Windows, Linux, self-hosted",
            "Price and license": "Free, AGPL-3.0",
            "Role": "Translation server and API",
            "Key difference": "REST API; the engine is Argos Translate"
          }
        ],
        "note": "Platform, price, and feature details for third-party apps change frequently. Verify current specifics on each project's own page before deciding."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use GameStringer",
        "items": [
          "**Players of untranslated single-player games.** The app targets games that lack your language, per the maker.",
          "**Ollama or LM Studio users.** The README documents both as on-device translation options.",
          "**Fan translators.** Glossary, translation memory and a pack hub are described for shared projects.",
          "**People who read source code.** The code is public, which lets you inspect what runs."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Who Should Not Use GameStringer",
        "items": [
          "**Anyone who needs commercial use.** The licence requires written permission for it.",
          "**Players of online or competitive games.** Injection can trip anti-cheat and the maker says to use single-player games only.",
          "**Anyone uneasy with scanner warnings.** The maker calls them false positives, but you must decide whether to trust the download."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does GameStringer work offline?",
            "a": "The user guide describes an Offline Translator that translates fully with Ollama without an internet connection, and the README names LM Studio as another on-device option. Installing the app, downloading Ollama models and cloud providers need a connection."
          },
          {
            "q": "Is GameStringer free?",
            "a": "The README calls it free and source-available, and the website says the first 500 strings of each project are free with an honor-based donation system for larger projects. Cloud AI providers bill separately, and commercial use needs written permission under the licence."
          },
          {
            "q": "Is GameStringer open source?",
            "a": "No. Its LICENSE is the GameStringer Source Available License v1.1, which lets you read and build the code but limits use to personal and non-commercial purposes; the README itself says it is not OSI-approved open source. The GitHub licence field shows \"Other\"."
          },
          {
            "q": "Is GameStringer safe, and why do scanners flag it?",
            "a": "The maker says scanner and SmartScreen warnings are known false positives caused by DLL injection, which runtime translation uses, and by new releases having no reputation. Download only from GitHub Releases and check files with a scanner such as VirusTotal."
          },
          {
            "q": "Which games and engines does it support?",
            "a": "The README says 12 engines have a dedicated parser and 20+ are recognized, including Unity, Unreal Engine, Godot, RPG Maker, Ren'Py, Bethesda games and CRI Middleware titles, and shows support levels per engine. It also asks users to report real-game results. The site has a compatibility page."
          },
          {
            "q": "Does it run on Mac and Linux?",
            "a": "Yes for the app: the README lists macOS 10.15 or later and Linux (Ubuntu 22.04 or later, Fedora 38 or later) with installers. It also says runtime translation, the OCR overlay, screen capture and the injector are Windows-only for now and that the macOS and Linux builds include the file-based methods."
          },
          {
            "q": "Can I use it for online or multiplayer games?",
            "a": "The maker says no: use it on single-player or offline games only, because injection can trigger anti-cheat systems such as EAC, BattlEye and Vanguard. LEGAL.md also prohibits using it to gain an unfair advantage in online games and describes an anti-cheat gate."
          },
          {
            "q": "What does GameStringer send over the internet?",
            "a": "A cloud AI provider you select receives the text. The documentation also describes a community chat and Patch Hub on Supabase, news feeds, update checks and opt-in, default-off compatibility telemetry and crash reports. The project has no privacy policy."
          },
          {
            "q": "How do I download and update GameStringer?",
            "a": "Download the installer for your system from the [GitHub Releases](https://github.com/rouges78/GameStringer/releases) page; the maker says no other site is authorized. Updates are delivered by the in-app Tauri updater, which the maker says verifies a signature. The newest release read on 24 December 2026 is 1.17.0."
          },
          {
            "q": "How accurate are the translations?",
            "a": "Quality depends on the model you pick and on the game: the README suggests testing real games and lists a quality score per string. Try a small project first and keep the backup."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "GameStringer suits players who want to translate a single-player game they own and are willing to connect an AI provider of their choice. It has installers for three desktop systems, a documented Ollama and LM Studio route, version 1.17.0 from 17 August 2026 and commits to 19 December 2026 (read on 24 December 2026).",
          "The caveats are licence and safety: the licence is source-available and limited to personal use, injection methods trigger scanner warnings that the maker calls false positives, and runtime features are Windows-only. Try one small, single-player game with a backup first."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GameStringer website](https://gamestringer.ai) — product page, FAQ, provider table and footer links.",
          "[GitHub repository](https://github.com/rouges78/GameStringer) — README for 1.17.0, commit history and repository data.",
          "[GitHub releases](https://github.com/rouges78/GameStringer/releases) — versions 1.14.0 to 1.17.0 with dates and installer files.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — legal position and acceptable use.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — the maker's explanation of scanner warnings.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — anti-piracy policy.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — opt-in compatibility telemetry.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — opt-in crash reports.",
          "[User guide](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — workflow, providers and the Offline Translator."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — the runtime GameStringer documents for on-device translation.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — the second on-device option in the README.",
          "[TranslateBooksWithLLMs Review](/power-local-llm/translate-books-with-llms-review) — translating whole books with Ollama or a cloud model.",
          "[Lingarr Review](/power-local-llm/lingarr-review) — subtitle translation with Ollama or cloud services.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a self-hosted translation server and API.",
          "[The Complete Local LLM Software Directory](/directory) — a broader directory of local AI tools across platforms."
        ]
      }
    },
    "nugget": {
      "angle": "translate a game’s own text with a local model and patch it back",
      "fact": "GameStringer extracts a game’s text, translates it through Ollama or LM Studio on your PC (or a cloud provider) and patches it back after a backup, per the maker.",
      "sourceUrl": "https://github.com/rouges78/GameStringer",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-de.webp",
    "title": "GameStringer Rezension: KI-Spieleübersetzer mit Ollama",
    "seoTitle": "GameStringer Rezension: KI-Spieleübersetzer mit Ollama",
    "intro": "GameStringer ist eine Desktop-App für Windows, macOS und Linux, die Videospiele mit KI übersetzt: Sie erkennt die Engine eines Spiels, extrahiert den Text, übersetzt ihn über einen von Ihnen gewählten KI-Anbieter und spielt das Ergebnis als Patch zurück ins Spiel. Laut Entwickler kann dieser Anbieter Ollama oder LM Studio auf Ihrem eigenen PC sein oder einer von mehr als 20 Cloud-Diensten wie OpenAI, Claude, Gemini oder DeepL; was Ihren Rechner verlässt, hängt also von Ihrer Wahl ab. Der Code ist öffentlich, unter einer Source-available-Lizenz für den privaten, nicht kommerziellen Gebrauch. Diese Rezension fasst zusammen, was Website, GitHub-Repository, Release-Notizen und Dokumentation sagen, was Installation und Virenscanner-Warnungen bedeuten und was ungeprüft bleibt.",
    "metaDescription": "GameStringer übersetzt Spiele mit Ollama oder LM Studio auf dem PC oder mit Cloud-KI und schreibt den Text zurück. Source-available, privat.",
    "twitterDescription": "GameStringer: Videospiele mit lokalem Modell oder Cloud-KI unter Windows, macOS und Linux übersetzen. Anbieter, Lizenz, Datenschutz, Alternativen.",
    "audience": "Spieler, die ein Einzelspieler-Spiel, das sie besitzen, in ihre Sprache übersetzen möchten und bereit sind, einen KI-Anbieter anzubinden — behandelt Installation, Anbieter, Sicherheit, Lizenz, Datenschutz und Alternativen.",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "gamestringer rezension",
      "gamestringer download",
      "ki spiele übersetzen",
      "videospiele mit ki übersetzen",
      "gamestringer ollama",
      "spiele übersetzer unity unreal",
      "ist gamestringer sicher",
      "gamestringer lizenz",
      "gamestringer mac linux",
      "spiele übersetzung patch tool"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac",
      "Linux",
      "GPU für Ollama-Modelle (optional)"
    ],
    "leadAnswerBlock": "**GameStringer übersetzt Videospiele und schreibt die Übersetzung zurück ins Spiel, mit Ollama oder LM Studio auf Ihrem eigenen PC oder einem Cloud-Anbieter Ihrer Wahl.** Laut Entwickler wird vorher ein Backup angelegt; Version 1.17.0 stammt vom 17. August 2026, der Hauptzweig wurde zuletzt am 19. Dezember 2026 geändert.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von GameStringer auf meinem eigenen PC?",
        "answer": "Sie kann es, wenn Sie das wählen: Der Entwickler dokumentiert einen Offline-Übersetzer mit Ollama und sagt, die Daten verließen den PC nie; die README nennt LM Studio als zweite Option. Dieselbe README führt mehr als 20 Cloud-Anbieter auf, die den Text erhalten und meist Ihren API-Schlüssel brauchen, und eine Einstellung wählt zwischen beiden, mit Überschreibung pro Spiel. Das ist die Darstellung des Entwicklers.",
        "bullets": [
          "Es ist eine Desktop-App mit Installer: Windows (.exe, .msi, portables Zip), macOS (.dmg für Intel und Apple Silicon) und Linux (AppImage, .deb, .rpm) bei GitHub Releases.",
          "Laut README erkennt sie die Spiel-Engine, extrahiert den Text, übersetzt ihn und spielt ihn nach einem Backup als Patch zurück; 12 Engines haben einen eigenen Parser, über 20 werden erkannt.",
          "Die Lizenz ist Source-available, nicht Open Source: Die LICENSE-Datei erlaubt private und nicht kommerzielle Nutzung und verlangt für kommerzielle Nutzung eine schriftliche Erlaubnis.",
          "Der Entwickler nennt die App kostenlos; die Website sagt, die ersten 500 Strings jedes Projekts seien kostenlos, und erwähnt ein ehrenbasiertes Spendensystem für größere.",
          "Die Laufzeit-Übersetzung (Hook im Spiel und OCR-Overlay) gibt es laut README nur unter Windows, und der Entwickler sagt, Scanner könnten sie fälschlich melden."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "GameStringer herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer im Überblick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was GameStringer ist",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "Erste Schritte",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama, LM Studio und Cloud-Anbieter",
        "anchor": "providers"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
        "label": "Sicherheit: Injection, Virenscanner und Online-Spiele",
        "anchor": "safety"
      },
      {
        "label": "Datenschutz, Lizenz und Kosten",
        "anchor": "privacy"
      },
      {
        "label": "Abwägungen: Vorteile und Einschränkungen",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer im Vergleich zu Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Für wen GameStringer geeignet ist",
        "anchor": "who-should-use"
      },
      {
        "label": "Für wen GameStringer nicht geeignet ist",
        "anchor": "who-should-not-use"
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
        "label": "Weiterführende Artikel",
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
            "text": "GameStringer ist eine Desktop-App, die Videospiele mit einem von Ihnen gewählten KI-Anbieter übersetzt; laut Entwickler kann das Ollama oder LM Studio auf Ihrem PC oder ein Cloud-Dienst sein."
          },
          {
            "type": "plain-terms",
            "text": "Stellen Sie sich einen Spieleübersetzer auf Knopfdruck vor: Er findet den Text des Spiels, schickt ihn an die gewählte KI und schreibt die Übersetzung zurück ins Spiel, zuvor mit Backup."
          }
        ],
        "items": [
          "KI-Weg: Der Entwickler dokumentiert Ollama und LM Studio auf Ihrem eigenen PC sowie mehr als 20 Cloud-Anbieter; bei einem Cloud-Anbieter geht der Text an diesen.",
          "Lizenz und Projekt: GameStringer Source Available License v1.1 (kein Open Source), Code eines einzelnen Entwicklers auf GitHub, mit 149 Sternen.",
          "Installation: Installer für Windows, macOS und Linux bei GitHub Releases; der Entwickler sagt, Scanner-Warnungen unter Windows seien Fehlalarme.",
          "Wartung: Version 1.17.0 ist auf den 17. August 2026 datiert ([GitHub-Releases](https://github.com/rouges78/GameStringer/releases), gelesen am 24. Dezember 2026), das Repository wurde zuletzt am 19. Dezember 2026 geändert.",
          "Grenzen: Ein Maßstab für die Übersetzungsqualität wurde nicht gefunden, Laufzeit-Funktionen gibt es nur unter Windows, und das Projekt hat keine Datenschutzerklärung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Website, GitHub-Repository und Dokumentation."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "GameStringer herunterladen",
        "content": [
          "**GameStringer installiert sich wie ein normales Desktop-Programm: Laden Sie die Datei für Ihr System von GitHub Releases herunter und führen Sie sie aus.** Der Entwickler sagt, man solle nur von der Releases-Seite oder über den Updater in der App herunterladen."
        ],
        "columns": [
          "Plattform",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Plattform": "Windows",
            "Bezugsquelle": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .exe-Installer, .msi oder portables Zip"
          },
          {
            "Plattform": "macOS",
            "Bezugsquelle": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .dmg für Intel und Apple Silicon"
          },
          {
            "Plattform": "Linux",
            "Bezugsquelle": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage, .deb oder .rpm"
          },
          {
            "Plattform": "Website",
            "Bezugsquelle": "[gamestringer.ai](https://gamestringer.ai) — Produktseite, FAQ und rechtliche Hinweise"
          },
          {
            "Plattform": "Quellcode",
            "Bezugsquelle": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — Source-available-Lizenz"
          },
          {
            "Plattform": "Hinweis zu Virenscannern",
            "Bezugsquelle": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — Erklärung des Entwicklers zu den Warnungen"
          },
          {
            "Plattform": "Rechtliche Hinweise",
            "Bezugsquelle": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — zulässige Nutzung und Kontakt für Löschanträge"
          }
        ],
        "note": "Aktuelle Version **1.17.0**, veröffentlicht am 17. August 2026 ([GitHub-Releases](https://github.com/rouges78/GameStringer/releases), gelesen am 24. Dezember 2026); das Repository wurde zuletzt am 19. Dezember 2026 geändert. Die README nennt Windows 10 oder neuer, macOS 10.15 oder neuer und Linux (Ubuntu 22.04 oder neuer, Fedora 38 oder neuer) mit 4 GB RAM (8 GB oder mehr für KI auf dem Gerät) und 500 MB Speicherplatz. Die Website ist standardmäßig auf Italienisch und hat keine eigenen Seiten pro Sprache. Das Projekt hat keine Datenschutzerklärung."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer im Überblick",
        "columns": [
          "Merkmal",
          "GameStringer"
        ],
        "rows": [
          {
            "Merkmal": "Plattform",
            "GameStringer": "Windows, macOS, Linux; Laufzeit-Funktionen nur Windows"
          },
          {
            "Merkmal": "Preis",
            "GameStringer": "Laut Entwickler kostenlos; Spenden willkommen"
          },
          {
            "Merkmal": "Lizenz",
            "GameStringer": "Source-available v1.1; nur privater Gebrauch"
          },
          {
            "Merkmal": "KI-Anbieter",
            "GameStringer": "Ollama, LM Studio und 20+ Cloud-Dienste (Entwickler)"
          },
          {
            "Merkmal": "Läuft",
            "GameStringer": "Ihre Wahl: PC mit Ollama/LM Studio oder Cloud-API"
          },
          {
            "Merkmal": "Engines",
            "GameStringer": "12 mit eigenem Parser, 20+ erkannt (Entwickler)"
          },
          {
            "Merkmal": "Installation",
            "GameStringer": "Installer, portables Zip, .dmg, AppImage, .deb, .rpm"
          },
          {
            "Merkmal": "Scanner-Warnungen",
            "GameStringer": "Laut Entwickler Fehlalarme"
          },
          {
            "Merkmal": "Telemetrie",
            "GameStringer": "Opt-in, standardmäßig aus, laut Doku des Entwicklers"
          },
          {
            "Merkmal": "Oberflächensprachen",
            "GameStringer": "12 laut README"
          },
          {
            "Merkmal": "Letztes Update",
            "GameStringer": "1.17.0 am 17. August 2026; Repository 19. Dezember"
          }
        ],
        "note": "Mit „Entwickler“ gekennzeichnete Angaben stammen aus README oder Website und wurden nicht geprüft. „Nicht genannt“ bedeutet unbekannt, nicht nicht unterstützt."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "Was GameStringer ist",
        "content": [
          "**GameStringer ist eine Pipeline, die aus einem Spiel ohne Übersetzung eines in Ihrer Sprache macht.** Die README beschreibt die Schritte: Spielebibliothek scannen, Spiel analysieren, Engine erkennen, Text extrahieren, mit KI übersetzen, Qualität prüfen, zurückpatchen und spielen. Die App liest installierte Spiele aus Steam, Epic, GOG und weiteren Stores und legt vor dem Patchen immer ein Backup an.",
          "Laut Entwickler gibt es drei Wege, je nach Engine: einen dateibasierten Patcher (zum Beispiel für Unreal-`.locres`, RPG Maker, Ren'Py, Godot sowie Bethesda- und CRI-Archive), Laufzeit-Injection über BepInEx und eine eigene Hook-DLL (Unity und Spiele mit fest eingebautem Text) und ein OCR-Overlay auf dem Bildschirm für ältere Spiele. Für Unity-Spiele installiert GameStringer laut README [BepInEx](https://github.com/BepInEx/BepInEx) und [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator) aus deren GitHub-Releases.",
          "Ein eigener Analyseschritt namens P.T. schätzt vor einem Lauf Schwierigkeit, Textmenge und Dauer und erkennt DRM, Anti-Cheat und Textkodierungen wie Shift-JIS und EUC-KR. Die README beschreibt außerdem ein Translation Memory, ein Glossar, eine Qualitätsnote von 0 bis 100 pro String und einen selbstprüfenden zweiten Durchgang.",
          "Die App-Oberfläche gibt es laut README in 12 Sprachen, darunter Japanisch, Koreanisch, Chinesisch, Deutsch, Französisch, Spanisch und Portugiesisch. Der Entwickler ist eine einzelne Person, die laut README allein am Projekt arbeitet; Updates können daher unregelmäßig erscheinen."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "Erste Schritte",
        "content": [
          "**Die Einrichtung besteht aus einem Installer, der Wahl eines Anbieters und einem Klick pro Spiel.** Die Schritte folgen der README und der Anleitung."
        ],
        "numberedItems": [
          {
            "title": "App installieren",
            "whyItMatters": "Laden Sie den Installer für Ihr System von GitHub Releases herunter und führen Sie ihn aus; unter Windows ist beim ersten Start eine SmartScreen-Warnung zu erwarten, so der Entwickler."
          },
          {
            "title": "KI-Anbieter wählen",
            "whyItMatters": "Für die Übersetzung auf dem Gerät installieren Sie zuerst Ollama oder LM Studio; für einen Cloud-Anbieter tragen Sie in den Einstellungen Ihren eigenen API-Schlüssel ein."
          },
          {
            "title": "Spiel auswählen",
            "whyItMatters": "Die Bibliothek lädt installierte Spiele aus den Stores; optional zeigt die P.T.-Analyse vor dem Übersetzen Engine, Schwierigkeit und DRM."
          },
          {
            "title": "Auf „String it!“ klicken",
            "whyItMatters": "Die App scannt, extrahiert, übersetzt und patcht nach einem Backup; laut README gibt es eine Wiederherstellung per Klick. Nutzen Sie nur Einzelspieler-Spiele."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama, LM Studio und Cloud-Anbieter",
        "content": [
          "**Die README listet mehr als 20 KI-Anbieter: Ollama und LM Studio laufen auf Ihrem eigenen PC, OpenAI, Claude, Gemini, DeepSeek, DeepL, Groq, Mistral und andere sind Cloud-Dienste.** Die Anleitung beschreibt eine Seite „Offline Translator“ („Fully local translation with Ollama“) und sagt, die Daten verließen den PC nie. Die Release-Notizen zu v1.17.0 beschreiben eine globale Einstellung Lokal oder Online mit Überschreibung pro Spiel.",
          "Für den Ollama-Weg nennt die README unter anderem TranslateGemma, HY-MT1.5, Qwen 3 und Gemma 4. Als Richtwert für KI auf dem Gerät nennt sie 8 GB RAM oder mehr und zeigt in der Seitenleiste einen grünen oder roten Statuspunkt für Ollama. Ollama selbst ist ein separates Programm; siehe die [Ollama-Rezension](/de/power-local-llm/ollama-review) und die [LM-Studio-Rezension](/de/power-local-llm/lm-studio-review).",
          "Die README sagt außerdem, ein Bildmodell könne Spiel-Screenshots als Kontext ansehen (mit Ollama, OpenAI oder Gemini) und das Translation Memory könne über Ollama-Embeddings nach Bedeutung abgleichen. Bei einem Cloud-Anbieter geht der Text an diesen, und Sie zahlen oder nutzen dessen Gratisstufe nach dessen eigenen Bedingungen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "columns": [
          "Teil",
          "Anforderung"
        ],
        "rows": [
          {
            "Teil": "System",
            "Anforderung": "Windows 10+, macOS 10.15+, Ubuntu 22.04+ oder Fedora 38+"
          },
          {
            "Teil": "RAM",
            "Anforderung": "4 GB; ab 8 GB für lokale KI"
          },
          {
            "Teil": "Speicherplatz",
            "Anforderung": "500 MB für die App"
          }
        ],
        "note": "Laut [README](https://github.com/rouges78/GameStringer#readme). Ollama-Modelle brauchen zusätzlich eigenen Speicherplatz und Arbeitsspeicher."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Installiertes Spiel übersetzen.** In der Bibliothek wählen, optional P.T. starten, dann „String it!“ klicken.",
          "**Offline arbeiten.** Das [Benutzerhandbuch](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) beschreibt einen Offline-Übersetzer mit Ollama.",
          "**Retro-Spiele.** Die README nennt ein OCR-Overlay für ältere Titel (nur Windows)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ollama läuft nicht.** Laut Handbuch den grünen Statuspunkt in der Seitenleiste und die installierten Modelle prüfen.",
          "**Übersetzung erscheint nicht.** Laut Handbuch das Spiel komplett neu starten und Schreibrechte prüfen.",
          "**Absturz nach dem Patch.** „Restore Backup“ nutzen und danach die Spieldateien in Steam prüfen.",
          "**Injection bei Online-Spielen.** Laut README nur Einzelspieler- oder Offline-Spiele."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "Sicherheit: Injection, Virenscanner und Online-Spiele",
        "content": [
          "**Einige Methoden von GameStringer nutzen DLL-Injection, der Sicherheitsscanner misstrauisch begegnen.** Die ANTIVIRUS.md des Entwicklers sagt, Windows Defender oder SmartScreen könnten die App oder die von ihr installierten Werkzeuge (BepInEx, XUnity.AutoTranslator, die eigene gs-hook) melden, und nennt das einen bekannten Fehlalarm. Sie fügt hinzu, die Authenticode-Signatur des Installers werde noch eingerichtet, jede Version beginne ohne SmartScreen-Reputation, und Updates in der App würden gegen einen eingebauten öffentlichen Schlüssel geprüft.",
          "Die dateibasierten Patcher bearbeiten laut Entwickler nach einem Backup Spieldateien auf der Festplatte und injizieren nichts. Injection wird für die Laufzeit-Übersetzung bei Unity, das Live-Overlay und einen Speicherscanner genutzt. Die README warnt, BepInEx könne Anti-Cheat-Systeme wie EAC, BattlEye und Vanguard auslösen, und rät zur Nutzung nur bei Einzelspieler- oder Offline-Spielen; laut LEGAL.md erkennt ein Anti-Cheat-Gate geschützte Titel und blockiert oder beschränkt den Vorgang.",
          "Sichern Sie Ihre Spielstände, laden Sie nur von der GitHub-Releases-Seite herunter und prüfen Sie die Datei selbst mit einem Scanner wie VirusTotal, wie der Entwickler vorschlägt. Wenn ein Spiel aktualisiert wird, markiert laut Entwickler ein Tracker, dass der Patch neu angewendet werden muss."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Lizenz und Kosten",
        "content": [
          "**Was Ihren PC verlässt, hängt vom gewählten Anbieter ab, und die App hat außerdem eigene Online-Teile.** Laut Entwickler erhält ein Cloud-Anbieter den zu übersetzenden Text. Laut Dokumentation nutzen ein Community-Chat und der Patch Hub zum Teilen von Übersetzungspaketen ein Supabase-Backend, Newsfeeds und Update-Prüfungen nutzen das Internet, und Kompatibilitäts-Telemetrie sowie Absturzberichte sind Opt-in und standardmäßig aus. API-Schlüssel der Anbieter werden laut den Notizen zu v1.10.2 in der README in einer Einstellungsdatei auf der Festplatte gespeichert. Das Projekt hat keine Datenschutzerklärung.",
          "**Die Lizenz ist Source-available, nicht Open Source.** Die LICENSE-Datei (GameStringer Source Available License v1.1) erlaubt private und nicht kommerzielle Nutzung, Änderungen für den privaten Gebrauch und das Weitergeben unveränderter Kopien mit Namensnennung. Für kommerzielle Nutzung, Verkauf, das Anbieten der Software als Dienst oder ein Konkurrenzprodukt verlangt sie eine schriftliche Erlaubnis; es gilt italienisches Recht. Die README stellt klar, dass das Projekt kein von der OSI anerkanntes Open Source ist. Lesen Sie die Datei vor kommerzieller oder Team-Nutzung; das ist keine Rechtsberatung.",
          "**Kosten.** Die README nennt GameStringer kostenlos und source-available und sagt, Kaffee-Spenden (Ko-fi, GitHub Sponsors) würden nie erwartet. Die Website sagt, die ersten 500 Strings jedes Projekts seien kostenlos und für größere Projekte sei ein ehrenbasiertes Spendensystem geplant. Cloud-KI-Anbieter berechnen Ihnen getrennt nach ihren eigenen Bedingungen.",
          "**Nutzung bei Spielen.** LEGAL.md sagt, Nutzer müssten eine legale Kopie besitzen, Übersetzungen für den privaten Gebrauch behalten, nur Patches teilen, die das Originalspiel voraussetzen, und die Bedingungen jedes Spiels beachten; Fan-Übersetzungen beschreibt es als rechtliche Grauzone. Das sind Aussagen des Entwicklers und keine Rechtsberatung."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "Abwägungen: Vorteile und Einschränkungen",
        "columns": [
          "Vorteil",
          "Was das im Alltag bedeutet",
          "Einschränkung / Vorbehalt"
        ],
        "rows": [
          {
            "Vorteil": "Wahl des KI-Anbieters",
            "Was das im Alltag bedeutet": "Ollama oder LM Studio auf dem PC oder eine Cloud-API, pro Spiel.",
            "Einschränkung / Vorbehalt": "Cloud-Anbieter erhalten den Text; kein Standard beim ersten Start gefunden."
          },
          {
            "Vorteil": "Eine Pipeline",
            "Was das im Alltag bedeutet": "Scannen, Extrahieren, Übersetzen und Patchen in einer App, mit Backup.",
            "Einschränkung / Vorbehalt": "Abdeckung je Engine verschieden."
          },
          {
            "Vorteil": "Öffentlicher Quellcode",
            "Was das im Alltag bedeutet": "Sie können den Code selbst lesen und bauen.",
            "Einschränkung / Vorbehalt": "Source-available, nicht Open Source; nur privater Gebrauch."
          },
          {
            "Vorteil": "Installer für alle Desktops",
            "Was das im Alltag bedeutet": ".exe, .dmg, AppImage, .deb und .rpm bei GitHub Releases.",
            "Einschränkung / Vorbehalt": "Laufzeit-Übersetzung nur unter Windows; laut README unter Windows getestet."
          },
          {
            "Vorteil": "Aktives Repository",
            "Was das im Alltag bedeutet": "Releases 1.14.0 bis 1.17.0 zwischen 13. Juli und 17. August 2026; Commits bis 19. Dezember.",
            "Einschränkung / Vorbehalt": "Ein Entwickler, der sagt, Updates könnten langsamer kommen."
          },
          {
            "Vorteil": "Anti-Cheat-Gate",
            "Was das im Alltag bedeutet": "Laut Entwickler werden geschützte Online-Spiele blockiert oder beschränkt.",
            "Einschränkung / Vorbehalt": "Injection kann trotzdem Scanner und Anti-Cheat auslösen; nur Einzelspieler-Spiele."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer im Vergleich zu Alternativen",
        "content": [
          "Ein anderer Spieleübersetzer ist im Verzeichnis noch nicht enthalten. Die nächsten Übersetzungswerkzeuge stehen unten: Sie übersetzen andere Arten von Text mit derselben Wahl zwischen Ollama und Cloud und sind daher nur für Inhalte außerhalb von Spielen Alternativen."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preis und Lizenz",
          "Rolle",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "GameStringer",
            "Plattformen": "Windows, macOS, Linux",
            "Preis und Lizenz": "Laut Entwickler kostenlos, source-available",
            "Rolle": "Übersetzung von Videospielen",
            "Wichtigster Unterschied": "Engine-Erkennung, Textextraktion und Spiel-Patch"
          },
          {
            "App": "[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis und Lizenz": "Kostenlos, AGPL-3.0",
            "Rolle": "Bücher und Dokumente",
            "Wichtigster Unterschied": "EPUB, TXT und SRT mit Ollama oder Cloud-Modellen"
          },
          {
            "App": "[Lingarr](/de/power-local-llm/lingarr-review)",
            "Plattformen": "Docker, Linux, Mac",
            "Preis und Lizenz": "Kostenlos, AGPL-3.0",
            "Rolle": "Untertitel-Übersetzung",
            "Wichtigster Unterschied": "Arbeitet mit Radarr- und Sonarr-Bibliotheken"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Mac, Windows, Linux, selbst gehostet",
            "Preis und Lizenz": "Kostenlos, AGPL-3.0",
            "Rolle": "Übersetzungsserver und API",
            "Wichtigster Unterschied": "REST-API; Engine ist Argos Translate"
          }
        ],
        "note": "Angaben zu Plattformen, Preisen und Funktionen von Drittanbieter-Apps ändern sich häufig. Prüfen Sie die aktuellen Details auf der Seite des jeweiligen Projekts, bevor Sie sich entscheiden."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen GameStringer geeignet ist",
        "items": [
          "**Spieler unübersetzter Einzelspieler-Spiele.** Die App zielt laut Entwickler auf Spiele, denen Ihre Sprache fehlt.",
          "**Nutzer von Ollama oder LM Studio.** Die README dokumentiert beide als Optionen für die Übersetzung auf dem Gerät.",
          "**Fan-Übersetzer.** Für gemeinsame Projekte sind Glossar, Translation Memory und ein Paket-Hub beschrieben.",
          "**Menschen, die Quellcode lesen.** Der Code ist öffentlich, sodass Sie prüfen können, was läuft."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Für wen GameStringer nicht geeignet ist",
        "items": [
          "**Alle, die kommerzielle Nutzung brauchen.** Die Lizenz verlangt dafür eine schriftliche Erlaubnis.",
          "**Spieler von Online- oder Wettbewerbsspielen.** Injection kann Anti-Cheat auslösen, und der Entwickler rät zu reinen Einzelspieler-Spielen.",
          "**Alle, die Scanner-Warnungen unangenehm finden.** Der Entwickler nennt sie Fehlalarme, aber Sie müssen selbst entscheiden, ob Sie dem Download vertrauen."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert GameStringer offline?",
            "a": "Die Anleitung beschreibt einen Offline-Übersetzer, der vollständig mit Ollama ohne Internetverbindung übersetzt, und die README nennt LM Studio als weitere Option auf dem Gerät. Die Installation der App, das Laden von Ollama-Modellen und Cloud-Anbieter brauchen eine Verbindung."
          },
          {
            "q": "Ist GameStringer kostenlos?",
            "a": "Die README nennt die App kostenlos und source-available, und die Website sagt, die ersten 500 Strings jedes Projekts seien kostenlos, mit einem ehrenbasierten Spendensystem für größere Projekte. Cloud-KI-Anbieter berechnen getrennt, und kommerzielle Nutzung erfordert nach der Lizenz eine schriftliche Erlaubnis."
          },
          {
            "q": "Ist GameStringer Open Source?",
            "a": "Nein. Die LICENSE ist die GameStringer Source Available License v1.1; sie erlaubt, den Code zu lesen und zu bauen, beschränkt die Nutzung aber auf private und nicht kommerzielle Zwecke, und die README selbst sagt, es sei kein von der OSI anerkanntes Open Source. Das GitHub-Lizenzfeld zeigt „Other“."
          },
          {
            "q": "Ist GameStringer sicher, und warum melden Scanner die App?",
            "a": "Der Entwickler sagt, Scanner- und SmartScreen-Warnungen seien bekannte Fehlalarme, ausgelöst durch DLL-Injection, die die Laufzeit-Übersetzung nutzt, und dadurch, dass neue Versionen noch keine Reputation haben. Laden Sie nur von GitHub Releases herunter und prüfen Sie Dateien mit einem Scanner wie VirusTotal."
          },
          {
            "q": "Welche Spiele und Engines werden unterstützt?",
            "a": "Laut README haben 12 Engines einen eigenen Parser und über 20 werden erkannt, darunter Unity, Unreal Engine, Godot, RPG Maker, Ren'Py, Bethesda-Spiele und CRI-Middleware-Titel; die Unterstützungsstufe je Engine ist angegeben. Außerdem bittet der Entwickler um Berichte zu echten Spielen. Die Website hat eine Kompatibilitätsseite."
          },
          {
            "q": "Läuft es unter Mac und Linux?",
            "a": "Ja für die App: Die README nennt macOS 10.15 oder neuer und Linux (Ubuntu 22.04 oder neuer, Fedora 38 oder neuer) mit Installern. Sie sagt auch, Laufzeit-Übersetzung, OCR-Overlay, Bildschirmaufnahme und der Injector gebe es vorerst nur unter Windows und die macOS- und Linux-Builds enthielten die dateibasierten Methoden."
          },
          {
            "q": "Kann ich es für Online- oder Mehrspieler-Spiele nutzen?",
            "a": "Der Entwickler sagt nein: nur bei Einzelspieler- oder Offline-Spielen, weil Injection Anti-Cheat-Systeme wie EAC, BattlEye und Vanguard auslösen kann. LEGAL.md verbietet zudem, damit in Online-Spielen einen unfairen Vorteil zu erlangen, und beschreibt ein Anti-Cheat-Gate."
          },
          {
            "q": "Was sendet GameStringer über das Internet?",
            "a": "Ein von Ihnen gewählter Cloud-KI-Anbieter erhält den Text. Die Dokumentation beschreibt außerdem einen Community-Chat und Patch Hub auf Supabase, Newsfeeds, Update-Prüfungen sowie Kompatibilitäts-Telemetrie und Absturzberichte als Opt-in, standardmäßig aus. Das Projekt hat keine Datenschutzerklärung."
          },
          {
            "q": "Wie lade ich GameStringer herunter und aktualisiere es?",
            "a": "Laden Sie den Installer für Ihr System von der Seite [GitHub Releases](https://github.com/rouges78/GameStringer/releases) herunter; laut Entwickler ist keine andere Seite autorisiert. Updates liefert der Tauri-Updater in der App, der laut Entwickler eine Signatur prüft. Die neueste Version, gelesen am 24. Dezember 2026, ist 1.17.0."
          },
          {
            "q": "Wie genau sind die Übersetzungen?",
            "a": "Die Qualität hängt vom gewählten Modell und vom Spiel ab: Die README empfiehlt, echte Spiele zu testen, und nennt eine Qualitätsnote pro String. Beginnen Sie mit einem kleinen Projekt und behalten Sie das Backup."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "GameStringer eignet sich für Spieler, die ein Einzelspieler-Spiel, das sie besitzen, übersetzen möchten und bereit sind, einen KI-Anbieter ihrer Wahl anzubinden. Es gibt Installer für drei Desktop-Systeme, einen dokumentierten Weg über Ollama und LM Studio, Version 1.17.0 vom 17. August 2026 und Commits bis 19. Dezember 2026 (gelesen am 24. Dezember 2026).",
          "Die Vorbehalte betreffen Lizenz und Sicherheit: Die Lizenz ist Source-available und auf den privaten Gebrauch beschränkt, Injection-Methoden lösen Scanner-Warnungen aus, die der Entwickler Fehlalarme nennt, und Laufzeit-Funktionen gibt es nur unter Windows. Probieren Sie zuerst ein kleines Einzelspieler-Spiel mit Backup."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GameStringer-Website](https://gamestringer.ai) — Produktseite, FAQ, Anbietertabelle und Footer-Links.",
          "[GitHub-Repository](https://github.com/rouges78/GameStringer) — README für 1.17.0, Commit-Verlauf und Repository-Daten.",
          "[GitHub-Releases](https://github.com/rouges78/GameStringer/releases) — Versionen 1.14.0 bis 1.17.0 mit Datum und Installer-Dateien.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — rechtliche Position und zulässige Nutzung.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — Erklärung des Entwicklers zu Scanner-Warnungen.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — Richtlinie gegen Piraterie.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — Opt-in-Kompatibilitäts-Telemetrie.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — Opt-in-Absturzberichte.",
          "[Anleitung](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — Ablauf, Anbieter und der Offline-Übersetzer."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — die Laufzeitumgebung, die GameStringer für die Übersetzung auf dem Gerät dokumentiert.",
          "[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — die zweite Option auf dem Gerät in der README.",
          "[TranslateBooksWithLLMs-Rezension](/de/power-local-llm/translate-books-with-llms-review) — ganze Bücher mit Ollama oder einem Cloud-Modell übersetzen.",
          "[Lingarr-Rezension](/de/power-local-llm/lingarr-review) — Untertitel-Übersetzung mit Ollama oder Cloud-Diensten.",
          "[LibreTranslate-Rezension](/de/power-local-llm/libretranslate-review) — ein selbst gehosteter Übersetzungsserver mit API.",
          "[Das vollständige Local LLM Software Directory](/de/directory) — ein breiteres Verzeichnis lokaler KI-Werkzeuge über alle Plattformen."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-fr.webp",
    "title": "Avis GameStringer : traducteur de jeux par IA et Ollama",
    "seoTitle": "Avis GameStringer : traducteur de jeux par IA et Ollama",
    "intro": "GameStringer est une application de bureau pour Windows, macOS et Linux qui traduit les jeux vidéo avec l’IA : elle détecte le moteur d’un jeu, extrait le texte, le traduit via un fournisseur d’IA que vous choisissez et réapplique le résultat dans le jeu sous forme de patch. Selon son développeur, ce fournisseur peut être Ollama ou LM Studio sur votre propre PC, ou l’un des plus de 20 services cloud comme OpenAI, Claude, Gemini ou DeepL ; ce qui quitte votre machine dépend donc de votre choix. Le code est public, sous une licence « source-available » qui couvre l’usage personnel et non commercial. Cet avis résume ce que disent le site, le dépôt GitHub, les notes de version et la documentation, ce que impliquent l’installation et les alertes antivirus, et ce qui reste non vérifié.",
    "metaDescription": "GameStringer traduit les jeux avec Ollama ou LM Studio sur votre PC, ou une IA cloud, puis réinsère le texte. Source-available, usage perso.",
    "twitterDescription": "GameStringer : traduire des jeux vidéo avec un modèle local ou une IA cloud sous Windows, macOS et Linux. Fournisseurs, licence, confidentialité.",
    "audience": "Joueurs qui veulent traduire dans leur langue un jeu solo qu’ils possèdent et acceptent de connecter un fournisseur d’IA — couvre l’installation, les fournisseurs, la sécurité, la licence, la confidentialité et les alternatives.",
    "readTime": "9 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "avis gamestringer",
      "gamestringer téléchargement",
      "traduire jeux vidéo ia",
      "traducteur de jeux par ia",
      "gamestringer ollama",
      "traduction jeu unity unreal",
      "gamestringer est-il sûr",
      "licence gamestringer",
      "gamestringer mac linux",
      "outil de patch de traduction de jeu"
    ],
    "current_hardware_mentioned": [
      "PC Windows",
      "Mac",
      "Linux",
      "GPU pour les modèles Ollama (facultatif)"
    ],
    "leadAnswerBlock": "**GameStringer traduit les jeux vidéo et réinsère la traduction dans le jeu, avec Ollama ou LM Studio sur votre propre PC ou un fournisseur cloud de votre choix.** Selon le développeur, une sauvegarde est créée avant ; la version 1.17.0 date du 17 août 2026 et la branche principale a été modifiée pour la dernière fois le 19 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de GameStringer tourne-t-elle sur mon propre PC ?",
        "answer": "Elle le peut si vous le choisissez : le développeur documente un traducteur hors ligne qui utilise Ollama et affirme que les données ne quittent jamais le PC, et le README cite LM Studio comme seconde option. Le même README liste plus de 20 fournisseurs cloud qui reçoivent le texte et demandent en général votre clé API, et un réglage choisit entre les deux, avec des exceptions par jeu. Il s’agit de la description du développeur.",
        "bullets": [
          "C’est une application de bureau avec installateur : Windows (.exe, .msi, zip portable), macOS (.dmg pour Intel et Apple Silicon) et Linux (AppImage, .deb, .rpm) sur GitHub Releases.",
          "Selon le README, elle détecte le moteur du jeu, extrait le texte, le traduit et le réapplique en patch après une sauvegarde ; 12 moteurs ont un analyseur dédié et plus de 20 sont reconnus.",
          "La licence est « source-available », pas open source : le fichier LICENSE autorise l’usage personnel et non commercial et exige une autorisation écrite pour l’usage commercial.",
          "Le développeur présente l’application comme gratuite ; le site indique que les 500 premières chaînes de chaque projet sont gratuites et mentionne un système de dons fondé sur la confiance pour les projets plus grands.",
          "La traduction à l’exécution (hook dans le jeu et surimpression OCR) est réservée à Windows d’après le README, et le développeur dit que des scanners peuvent la signaler à tort."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir GameStringer",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer en bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’est GameStringer",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "Pour commencer",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama, LM Studio et fournisseurs cloud",
        "anchor": "providers"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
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
        "label": "Sécurité : injection, antivirus et jeux en ligne",
        "anchor": "safety"
      },
      {
        "label": "Confidentialité, licence et coût",
        "anchor": "privacy"
      },
      {
        "label": "Compromis : avantages et limites",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer face aux alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Qui devrait utiliser GameStringer",
        "anchor": "who-should-use"
      },
      {
        "label": "Qui ne devrait pas utiliser GameStringer",
        "anchor": "who-should-not-use"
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
            "text": "GameStringer est une application de bureau qui traduit les jeux vidéo avec un fournisseur d’IA de votre choix, qui peut être, selon son développeur, Ollama ou LM Studio sur votre PC ou un service cloud."
          },
          {
            "type": "plain-terms",
            "text": "Imaginez un traducteur de jeux en un clic : il trouve le texte du jeu, l’envoie à l’IA choisie et réécrit la traduction dans le jeu, après une sauvegarde."
          }
        ],
        "items": [
          "Voie de l’IA : le développeur documente Ollama et LM Studio sur votre propre PC et plus de 20 fournisseurs cloud ; avec un fournisseur cloud, le texte part chez lui.",
          "Licence et projet : GameStringer Source Available License v1.1 (pas open source), code d’un seul développeur sur GitHub, avec 149 étoiles.",
          "Installation : installateurs pour Windows, macOS et Linux sur GitHub Releases ; le développeur dit que les alertes de scanners sous Windows sont de faux positifs.",
          "Maintenance : la version 1.17.0 date du 17 août 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases), lu le 24 décembre 2026) et le dépôt a été modifié pour la dernière fois le 19 décembre 2026.",
          "Limites : aucune mesure de qualité de traduction n’a été trouvée, les fonctions d’exécution sont réservées à Windows et le projet n’a pas de politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : cet avis s’appuie sur le site, le dépôt GitHub et la documentation."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "Obtenir GameStringer",
        "content": [
          "**GameStringer s’installe comme un programme de bureau ordinaire : téléchargez le fichier pour votre système sur GitHub Releases et lancez-le.** Le développeur demande de ne télécharger que depuis la page Releases ou via la mise à jour intégrée à l’application."
        ],
        "columns": [
          "Plateforme",
          "Où le trouver"
        ],
        "rows": [
          {
            "Plateforme": "Windows",
            "Où le trouver": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — installateur .exe, .msi ou zip portable"
          },
          {
            "Plateforme": "macOS",
            "Où le trouver": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .dmg pour Intel et Apple Silicon"
          },
          {
            "Plateforme": "Linux",
            "Où le trouver": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage, .deb ou .rpm"
          },
          {
            "Plateforme": "Site web",
            "Où le trouver": "[gamestringer.ai](https://gamestringer.ai) — page produit, FAQ et mentions légales"
          },
          {
            "Plateforme": "Code source",
            "Où le trouver": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — licence source-available"
          },
          {
            "Plateforme": "Note antivirus",
            "Où le trouver": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — explication des alertes par le développeur"
          },
          {
            "Plateforme": "Mentions légales",
            "Où le trouver": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — usage acceptable et contact pour les retraits"
          }
        ],
        "note": "Version actuelle **1.17.0**, publiée le 17 août 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases), lu le 24 décembre 2026) ; le dépôt a été modifié pour la dernière fois le 19 décembre 2026. Le README indique Windows 10 ou plus récent, macOS 10.15 ou plus récent et Linux (Ubuntu 22.04 ou plus récent, Fedora 38 ou plus récent), avec 4 Go de RAM (8 Go ou plus pour l’IA sur l’appareil) et 500 Mo de disque. Le site est en italien par défaut et n’a pas de pages séparées par langue. Le projet n’a pas de politique de confidentialité."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer en bref",
        "columns": [
          "Attribut",
          "GameStringer"
        ],
        "rows": [
          {
            "Attribut": "Plateforme",
            "GameStringer": "Windows, macOS, Linux ; exécution : Windows seul"
          },
          {
            "Attribut": "Prix",
            "GameStringer": "Gratuit selon le développeur ; dons bienvenus"
          },
          {
            "Attribut": "Licence",
            "GameStringer": "Source-available v1.1 ; usage personnel seulement"
          },
          {
            "Attribut": "Fournisseurs d’IA",
            "GameStringer": "Ollama, LM Studio et 20+ services cloud (développeur)"
          },
          {
            "Attribut": "Exécution",
            "GameStringer": "Au choix : votre PC (Ollama/LM Studio) ou API cloud"
          },
          {
            "Attribut": "Moteurs",
            "GameStringer": "12 avec analyseur dédié, 20+ reconnus (développeur)"
          },
          {
            "Attribut": "Installation",
            "GameStringer": "Installateur, zip portable, .dmg, AppImage, .deb, .rpm"
          },
          {
            "Attribut": "Alertes de scanners",
            "GameStringer": "Faux positifs selon le développeur"
          },
          {
            "Attribut": "Télémétrie",
            "GameStringer": "Sur option, désactivée par défaut (docs du développeur)"
          },
          {
            "Attribut": "Langues de l’interface",
            "GameStringer": "12 selon le README"
          },
          {
            "Attribut": "Dernière mise à jour",
            "GameStringer": "1.17.0 le 17 août 2026 ; dépôt le 19 décembre"
          }
        ],
        "note": "Les chiffres marqués « développeur » viennent du README ou du site et n’ont pas été vérifiés. « Non précisé » signifie inconnu, pas non pris en charge."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "Ce qu’est GameStringer",
        "content": [
          "**GameStringer est une chaîne de traitement qui transforme un jeu sans traduction en un jeu dans votre langue.** Le README décrit les étapes : analyser la bibliothèque de jeux, analyser le jeu, détecter le moteur, extraire le texte, le traduire avec l’IA, contrôler la qualité, réappliquer le patch et jouer. L’application lit les jeux installés depuis Steam, Epic, GOG et d’autres boutiques, et fait toujours une sauvegarde avant de patcher.",
          "Selon le développeur, trois voies existent, choisies selon le moteur : un patcheur par fichiers (par exemple pour les `.locres` d’Unreal, RPG Maker, Ren'Py, Godot et les archives Bethesda et CRI), l’injection à l’exécution via BepInEx et sa propre DLL de hook (Unity et jeux au texte codé en dur) et une surimpression OCR à l’écran pour les jeux anciens. Pour les jeux Unity, GameStringer installe [BepInEx](https://github.com/BepInEx/BepInEx) et [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator) depuis leurs versions GitHub, d’après le README.",
          "Une étape d’analyse distincte, P.T., estime avant un lancement la difficulté, le volume de texte et la durée, et détecte les DRM, les anti-triche et les encodages comme Shift-JIS et EUC-KR. Le README décrit aussi une mémoire de traduction, un glossaire, une note de qualité de 0 à 100 par chaîne et une seconde passe d’auto-vérification.",
          "L’interface de l’application existe en 12 langues selon le README, dont le japonais, le coréen, le chinois, l’allemand, le français, l’espagnol et le portugais. Le développeur est une seule personne, qui travaille seule sur le projet d’après le README ; les mises à jour peuvent donc être irrégulières."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "Pour commencer",
        "content": [
          "**La mise en route tient en un installateur, le choix d’un fournisseur et un clic par jeu.** Les étapes suivent le README et le guide d’utilisation."
        ],
        "numberedItems": [
          {
            "title": "Installer l’application",
            "whyItMatters": "Téléchargez l’installateur de votre système sur GitHub Releases et lancez-le ; sous Windows, une alerte SmartScreen au premier démarrage est à prévoir, selon le développeur."
          },
          {
            "title": "Choisir un fournisseur d’IA",
            "whyItMatters": "Pour une traduction sur l’appareil, installez d’abord Ollama ou LM Studio ; pour un fournisseur cloud, saisissez votre propre clé API dans les réglages."
          },
          {
            "title": "Choisir un jeu",
            "whyItMatters": "La bibliothèque charge les jeux installés depuis les boutiques ; l’analyse P.T. facultative montre le moteur, la difficulté et les DRM avant de traduire."
          },
          {
            "title": "Cliquer sur String it !",
            "whyItMatters": "L’application analyse, extrait, traduit et patche après une sauvegarde ; le README indique une restauration en un clic. N’utilisez que des jeux solo."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama, LM Studio et fournisseurs cloud",
        "content": [
          "**Le README liste plus de 20 fournisseurs d’IA : Ollama et LM Studio tournent sur votre propre PC, tandis qu’OpenAI, Claude, Gemini, DeepSeek, DeepL, Groq, Mistral et d’autres sont des services cloud.** Le guide décrit une page « Offline Translator » (« Fully local translation with Ollama ») et affirme que les données ne quittent jamais le PC. Les notes de la version 1.17.0 décrivent un réglage global Local ou En ligne avec exceptions par jeu.",
          "Pour la voie Ollama, le README cite notamment TranslateGemma, HY-MT1.5, Qwen 3 et Gemma 4. Il donne 8 Go de RAM ou plus comme repère pour l’IA sur l’appareil et montre dans la barre latérale un point vert ou rouge pour l’état d’Ollama. Ollama est un programme distinct ; voir l’[avis sur Ollama](/fr/power-local-llm/ollama-review) et l’[avis sur LM Studio](/fr/power-local-llm/lm-studio-review).",
          "Le README dit aussi qu’un modèle de vision peut regarder des captures d’écran du jeu pour le contexte, avec Ollama, OpenAI ou Gemini, et que la mémoire de traduction peut faire correspondre le sens via les embeddings d’Ollama. Avec un fournisseur cloud, le texte part chez lui et vous payez ou utilisez son offre gratuite selon ses propres conditions."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "columns": [
          "Élément",
          "Exigence"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Exigence": "Windows 10+, macOS 10.15+, Ubuntu 22.04+ ou Fedora 38+"
          },
          {
            "Élément": "RAM",
            "Exigence": "4 Go ; 8 Go ou plus pour l’IA locale"
          },
          {
            "Élément": "Disque",
            "Exigence": "500 Mo pour l’application"
          }
        ],
        "note": "D’après le [README](https://github.com/rouges78/GameStringer#readme). Les modèles Ollama demandent en plus leur propre espace disque et mémoire."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Traduire un jeu installé.** Choisissez-le dans la bibliothèque, lancez P.T. si vous voulez, puis cliquez sur « String it! ».",
          "**Travailler hors ligne.** Le [guide utilisateur](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) décrit un traducteur hors ligne avec Ollama.",
          "**Jeux rétro.** Le README cite une surcouche OCR pour les anciens titres (Windows uniquement)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ollama n’est pas lancé.** Le guide demande de vérifier le point vert dans la barre latérale et les modèles installés.",
          "**La traduction n’apparaît pas.** Le guide conseille de relancer complètement le jeu et de vérifier les droits d’écriture.",
          "**Le jeu plante après le patch.** Utilisez « Restore Backup », puis vérifiez les fichiers dans Steam.",
          "**Injecter dans un jeu en ligne.** Le README limite l’usage aux jeux solo ou hors ligne."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "Sécurité : injection, antivirus et jeux en ligne",
        "content": [
          "**Certaines méthodes de GameStringer utilisent l’injection de DLL, que les scanners de sécurité regardent avec méfiance.** Le fichier ANTIVIRUS.md du développeur dit que Windows Defender ou SmartScreen peuvent signaler l’application ou les outils qu’elle installe (BepInEx, XUnity.AutoTranslator, son propre gs-hook) et parle d’un faux positif connu. Il ajoute que la signature Authenticode de l’installateur est encore en cours de mise en place, que chaque version démarre sans réputation SmartScreen et que les mises à jour intégrées sont vérifiées avec une clé publique incluse.",
          "Les patcheurs par fichiers modifient les fichiers du jeu sur le disque après une sauvegarde et, selon le développeur, n’injectent rien. L’injection sert à la traduction à l’exécution pour Unity, à la surimpression en direct et à un scanner de mémoire. Le README avertit que BepInEx peut déclencher des anti-triche comme EAC, BattlEye et Vanguard et recommande de n’utiliser l’outil que sur des jeux solo ou hors ligne ; d’après LEGAL.md, une barrière anti-triche détecte les titres protégés et bloque ou restreint l’opération.",
          "Sauvegardez vos parties, téléchargez uniquement depuis la page GitHub Releases et vérifiez le fichier vous-même avec un scanner comme VirusTotal, comme le suggère le développeur. Si un jeu est mis à jour, un suivi signale, selon le développeur, que le patch doit être réappliqué."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, licence et coût",
        "content": [
          "**Ce qui quitte votre PC dépend du fournisseur choisi, et l’application a aussi ses propres parties en ligne.** Selon le développeur, un fournisseur cloud reçoit le texte à traduire. D’après la documentation, un chat communautaire et le Patch Hub de partage de paquets de traduction utilisent un backend Supabase, les flux d’actualités et les vérifications de mise à jour utilisent Internet, et la télémétrie de compatibilité et les rapports de plantage sont sur option et désactivés par défaut. Les clés API des fournisseurs sont enregistrées dans un fichier de réglages sur le disque, selon les notes de la version 1.10.2 du README. Le projet n’a pas de politique de confidentialité.",
          "**La licence est « source-available », pas open source.** Le fichier LICENSE (GameStringer Source Available License v1.1) autorise l’usage personnel et non commercial, la modification pour un usage personnel et le partage de copies non modifiées avec attribution. Il exige une autorisation écrite pour l’usage commercial, la vente, la fourniture du logiciel comme service ou la création d’un produit concurrent, et il est régi par le droit italien. Le README précise que le projet n’est pas un logiciel open source approuvé par l’OSI. Lisez le fichier avant tout usage commercial ou en équipe ; ce n’est pas un conseil juridique.",
          "**Coût.** Le README qualifie GameStringer de gratuit et « source-available » et dit que les dons (Ko-fi, GitHub Sponsors) ne sont jamais attendus. Le site indique que les 500 premières chaînes de chaque projet sont gratuites et qu’un système de dons fondé sur la confiance est prévu pour les projets plus grands. Les fournisseurs d’IA cloud vous facturent séparément selon leurs propres conditions.",
          "**Usage sur les jeux.** LEGAL.md dit que les utilisateurs doivent posséder une copie légale, garder les traductions pour un usage personnel, ne partager que des patchs qui nécessitent le jeu original et respecter les conditions de chaque jeu ; il décrit la traduction par des fans comme une zone grise juridique. Ce sont les déclarations du développeur, et non un conseil juridique."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "Compromis : avantages et limites",
        "columns": [
          "Avantage",
          "Ce que cela donne en pratique",
          "Limite / réserve"
        ],
        "rows": [
          {
            "Avantage": "Choix du fournisseur d’IA",
            "Ce que cela donne en pratique": "Ollama ou LM Studio sur votre PC, ou une API cloud, jeu par jeu.",
            "Limite / réserve": "Les fournisseurs cloud reçoivent le texte ; aucun réglage par défaut trouvé."
          },
          {
            "Avantage": "Une seule chaîne",
            "Ce que cela donne en pratique": "Analyse, extraction, traduction et patch dans une seule application, avec sauvegarde.",
            "Limite / réserve": "Couverture variable selon le moteur."
          },
          {
            "Avantage": "Code source public",
            "Ce que cela donne en pratique": "Vous pouvez lire et compiler le code vous-même.",
            "Limite / réserve": "Source-available, pas open source ; usage personnel seulement."
          },
          {
            "Avantage": "Installateurs sur tous les postes",
            "Ce que cela donne en pratique": ".exe, .dmg, AppImage, .deb et .rpm sur GitHub Releases.",
            "Limite / réserve": "Traduction à l’exécution : Windows seul ; tests sous Windows selon le README."
          },
          {
            "Avantage": "Dépôt actif",
            "Ce que cela donne en pratique": "Versions 1.14.0 à 1.17.0 entre le 13 juillet et le 17 août 2026 ; commits jusqu’au 19 décembre.",
            "Limite / réserve": "Un seul développeur, qui dit que les mises à jour peuvent être plus lentes."
          },
          {
            "Avantage": "Barrière anti-triche",
            "Ce que cela donne en pratique": "Selon le développeur, les jeux en ligne protégés sont bloqués ou restreints.",
            "Limite / réserve": "L’injection peut quand même alerter scanners et anti-triche ; jeux solo seulement."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer face aux alternatives",
        "content": [
          "Aucun autre traducteur de jeux ne figure encore dans le répertoire. Les outils de traduction les plus proches sont listés ci-dessous : ils traduisent d’autres types de texte avec le même choix Ollama ou cloud, et ne sont donc des alternatives que pour les contenus hors jeux."
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Prix et licence",
          "Rôle",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "GameStringer",
            "Plateformes": "Windows, macOS, Linux",
            "Prix et licence": "Gratuit selon le développeur, source-available",
            "Rôle": "Traduction de jeux vidéo",
            "Différence clé": "Détection du moteur, extraction du texte et patch du jeu"
          },
          {
            "Application": "[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Rôle": "Traduction de livres et documents",
            "Différence clé": "EPUB, TXT et SRT avec Ollama ou modèles cloud"
          },
          {
            "Application": "[Lingarr](/fr/power-local-llm/lingarr-review)",
            "Plateformes": "Docker, Linux, Mac",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Rôle": "Traduction de sous-titres",
            "Différence clé": "Fonctionne avec les bibliothèques Radarr et Sonarr"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Mac, Windows, Linux, auto-hébergé",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Rôle": "Serveur et API de traduction",
            "Différence clé": "API REST ; le moteur est Argos Translate"
          }
        ],
        "note": "Les détails de plateforme, de prix et de fonctionnalités des applications tierces changent fréquemment. Vérifiez les informations actuelles sur la page de chaque projet avant de décider."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Qui devrait utiliser GameStringer",
        "items": [
          "**Les joueurs de jeux solo non traduits.** L’application vise les jeux qui n’existent pas dans votre langue, selon le développeur.",
          "**Les utilisateurs d’Ollama ou de LM Studio.** Le README documente les deux comme options de traduction sur l’appareil.",
          "**Les traducteurs amateurs.** Glossaire, mémoire de traduction et hub de paquets sont décrits pour les projets partagés.",
          "**Les personnes qui lisent le code source.** Le code est public, ce qui permet d’inspecter ce qui s’exécute."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Qui ne devrait pas utiliser GameStringer",
        "items": [
          "**Ceux qui ont besoin d’un usage commercial.** La licence exige pour cela une autorisation écrite.",
          "**Les joueurs de jeux en ligne ou compétitifs.** L’injection peut déclencher un anti-triche et le développeur recommande les seuls jeux solo.",
          "**Ceux que les alertes de scanners gênent.** Le développeur parle de faux positifs, mais c’est à vous de décider si vous faites confiance au téléchargement."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "GameStringer fonctionne-t-il hors ligne ?",
            "a": "Le guide décrit un traducteur hors ligne qui traduit entièrement avec Ollama sans connexion Internet, et le README cite LM Studio comme autre option sur l’appareil. L’installation de l’application, le téléchargement des modèles Ollama et les fournisseurs cloud demandent une connexion."
          },
          {
            "q": "GameStringer est-il gratuit ?",
            "a": "Le README le qualifie de gratuit et « source-available », et le site indique que les 500 premières chaînes de chaque projet sont gratuites, avec un système de dons fondé sur la confiance pour les projets plus grands. Les fournisseurs d’IA cloud facturent séparément, et l’usage commercial exige une autorisation écrite selon la licence."
          },
          {
            "q": "GameStringer est-il open source ?",
            "a": "Non. Sa LICENSE est la GameStringer Source Available License v1.1, qui permet de lire et de compiler le code mais limite l’usage à des fins personnelles et non commerciales ; le README précise lui-même que ce n’est pas un logiciel open source approuvé par l’OSI. Le champ de licence de GitHub affiche « Other »."
          },
          {
            "q": "GameStringer est-il sûr, et pourquoi les scanners le signalent-ils ?",
            "a": "Le développeur dit que les alertes des scanners et de SmartScreen sont des faux positifs connus, dus à l’injection de DLL qu’utilise la traduction à l’exécution et à l’absence de réputation des nouvelles versions. Téléchargez uniquement depuis GitHub Releases et vérifiez les fichiers avec un scanner comme VirusTotal."
          },
          {
            "q": "Quels jeux et quels moteurs sont pris en charge ?",
            "a": "Selon le README, 12 moteurs ont un analyseur dédié et plus de 20 sont reconnus, dont Unity, Unreal Engine, Godot, RPG Maker, Ren'Py, les jeux Bethesda et les titres CRI Middleware, avec un niveau de prise en charge par moteur. Le développeur demande aussi des retours sur de vrais jeux. Le site a une page de compatibilité."
          },
          {
            "q": "Fonctionne-t-il sur Mac et Linux ?",
            "a": "Oui pour l’application : le README indique macOS 10.15 ou plus récent et Linux (Ubuntu 22.04 ou plus récent, Fedora 38 ou plus récent) avec des installateurs. Il précise aussi que la traduction à l’exécution, la surimpression OCR, la capture d’écran et l’injecteur sont pour l’instant réservés à Windows et que les versions macOS et Linux incluent les méthodes par fichiers."
          },
          {
            "q": "Puis-je l’utiliser pour des jeux en ligne ou multijoueurs ?",
            "a": "Le développeur dit non : uniquement des jeux solo ou hors ligne, car l’injection peut déclencher des anti-triche comme EAC, BattlEye et Vanguard. LEGAL.md interdit aussi de s’en servir pour obtenir un avantage déloyal dans les jeux en ligne et décrit une barrière anti-triche."
          },
          {
            "q": "Que GameStringer envoie-t-il sur Internet ?",
            "a": "Un fournisseur d’IA cloud que vous sélectionnez reçoit le texte. La documentation décrit aussi un chat communautaire et un Patch Hub sur Supabase, des flux d’actualités, des vérifications de mise à jour et, sur option et désactivés par défaut, une télémétrie de compatibilité et des rapports de plantage. Le projet n’a pas de politique de confidentialité."
          },
          {
            "q": "Comment télécharger et mettre à jour GameStringer ?",
            "a": "Téléchargez l’installateur de votre système sur la page [GitHub Releases](https://github.com/rouges78/GameStringer/releases) ; selon le développeur, aucun autre site n’est autorisé. Les mises à jour passent par l’outil Tauri intégré, qui vérifie une signature selon le développeur. La dernière version lue le 24 décembre 2026 est la 1.17.0."
          },
          {
            "q": "Les traductions sont-elles fiables ?",
            "a": "La qualité dépend du modèle choisi et du jeu : le README recommande de tester de vrais jeux et mentionne une note de qualité par chaîne. Commencez par un petit projet et gardez la sauvegarde."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "GameStringer convient aux joueurs qui veulent traduire un jeu solo qu’ils possèdent et acceptent de connecter un fournisseur d’IA de leur choix. Il propose des installateurs pour trois systèmes de bureau, une voie documentée via Ollama et LM Studio, la version 1.17.0 du 17 août 2026 et des commits jusqu’au 19 décembre 2026 (lu le 24 décembre 2026).",
          "Les réserves portent sur la licence et la sécurité : la licence est « source-available » et limitée à l’usage personnel, les méthodes d’injection déclenchent des alertes que le développeur qualifie de faux positifs, et les fonctions d’exécution sont réservées à Windows. Essayez d’abord un petit jeu solo, avec une sauvegarde."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de GameStringer](https://gamestringer.ai) — page produit, FAQ, tableau des fournisseurs et liens de pied de page.",
          "[Dépôt GitHub](https://github.com/rouges78/GameStringer) — README de la 1.17.0, historique des commits et données du dépôt.",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — versions 1.14.0 à 1.17.0 avec dates et fichiers d’installation.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — position juridique et usage acceptable.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — explication des alertes de scanners par le développeur.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — politique contre le piratage.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — télémétrie de compatibilité sur option.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — rapports de plantage sur option.",
          "[Guide d’utilisation](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — marche à suivre, fournisseurs et traducteur hors ligne."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — l’environnement d’exécution que GameStringer documente pour la traduction sur l’appareil.",
          "[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — la seconde option sur l’appareil du README.",
          "[Avis sur TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review) — traduire des livres entiers avec Ollama ou un modèle cloud.",
          "[Avis sur Lingarr](/fr/power-local-llm/lingarr-review) — traduction de sous-titres avec Ollama ou des services cloud.",
          "[Avis sur LibreTranslate](/fr/power-local-llm/libretranslate-review) — un serveur de traduction auto-hébergé avec API.",
          "[Le répertoire complet des logiciels de LLM locaux](/fr/directory) — un répertoire plus large d’outils d’IA locale sur toutes les plateformes."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-es.webp",
    "title": "Reseña de GameStringer: traductor de juegos con IA",
    "seoTitle": "Reseña de GameStringer: traductor de juegos con IA",
    "intro": "GameStringer es una aplicación de escritorio para Windows, macOS y Linux que traduce videojuegos con IA: detecta el motor de un juego, extrae el texto, lo traduce con un proveedor de IA que tú eliges y vuelve a aplicar el resultado al juego como parche. Según su desarrollador, ese proveedor puede ser Ollama o LM Studio en tu propio PC o uno de más de 20 servicios en la nube como OpenAI, Claude, Gemini o DeepL, así que lo que sale de tu equipo depende de tu elección. El código es público bajo una licencia «source-available» que cubre el uso personal y no comercial. Esta reseña resume lo que dicen el sitio web, el repositorio de GitHub, las notas de versión y la documentación, qué implican la instalación y las alertas del antivirus y qué queda sin verificar.",
    "metaDescription": "GameStringer traduce juegos con Ollama o LM Studio en tu PC, o con IA en la nube, y reinserta el texto. Source-available, uso personal.",
    "twitterDescription": "GameStringer: traduce videojuegos con un modelo local o IA en la nube en Windows, macOS y Linux. Proveedores, licencia y privacidad.",
    "audience": "Jugadores que quieren traducir a su idioma un juego para un jugador que poseen y están dispuestos a conectar un proveedor de IA — cubre instalación, proveedores, seguridad, licencia, privacidad y alternativas.",
    "readTime": "9 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "reseña gamestringer",
      "descargar gamestringer",
      "traducir videojuegos con ia",
      "traductor de juegos con ia",
      "gamestringer ollama",
      "traducir juegos unity unreal",
      "es seguro gamestringer",
      "licencia gamestringer",
      "gamestringer mac linux",
      "herramienta de parche de traducción de juegos"
    ],
    "current_hardware_mentioned": [
      "PC con Windows",
      "Mac",
      "Linux",
      "GPU para modelos de Ollama (opcional)"
    ],
    "leadAnswerBlock": "**GameStringer traduce videojuegos y vuelve a insertar la traducción en el juego, con Ollama o LM Studio en tu propio PC o un proveedor en la nube que elijas.** Según el desarrollador, antes hace una copia de seguridad; la versión 1.17.0 es del 17 de agosto de 2026 y la rama principal cambió por última vez el 19 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿La IA de GameStringer se ejecuta en mi propio PC?",
        "answer": "Puede hacerlo si lo eliges: el desarrollador documenta un traductor sin conexión que usa Ollama y dice que los datos nunca salen del PC, y el README cita LM Studio como segunda opción. El mismo README enumera más de 20 proveedores en la nube que reciben el texto y suelen pedir tu clave de API, y un ajuste elige entre ambos, con excepciones por juego. Es la descripción del propio desarrollador.",
        "bullets": [
          "Es una aplicación de escritorio con instalador: Windows (.exe, .msi, zip portátil), macOS (.dmg para Intel y Apple Silicon) y Linux (AppImage, .deb, .rpm) en GitHub Releases.",
          "Según el README, detecta el motor del juego, extrae el texto, lo traduce y lo aplica como parche tras una copia de seguridad; 12 motores tienen un analizador propio y más de 20 se reconocen.",
          "La licencia es «source-available», no de código abierto: el archivo LICENSE permite el uso personal y no comercial y exige permiso por escrito para el uso comercial.",
          "El desarrollador describe la aplicación como gratuita; el sitio dice que las primeras 500 cadenas de cada proyecto son gratuitas y menciona un sistema de donaciones basado en la confianza para los más grandes.",
          "La traducción en tiempo de ejecución (el hook dentro del juego y la superposición OCR) es solo para Windows según el README, y el desarrollador dice que los escáneres pueden marcarla por error."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Dónde conseguir GameStringer",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer de un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es GameStringer",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "Primeros pasos",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama, LM Studio y proveedores en la nube",
        "anchor": "providers"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Seguridad: inyección, antivirus y juegos en línea",
        "anchor": "safety"
      },
      {
        "label": "Privacidad, licencia y costes",
        "anchor": "privacy"
      },
      {
        "label": "Compromisos: ventajas y limitaciones",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer frente a las alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Quién debería usar GameStringer",
        "anchor": "who-should-use"
      },
      {
        "label": "Quién no debería usar GameStringer",
        "anchor": "who-should-not-use"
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
            "text": "GameStringer es una aplicación de escritorio que traduce videojuegos con un proveedor de IA que tú eliges, que según su desarrollador puede ser Ollama o LM Studio en tu PC o un servicio en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Piensa en un traductor de juegos de un clic: encuentra el texto del juego, lo envía a la IA que elegiste y escribe la traducción de vuelta en el juego, con una copia de seguridad antes."
          }
        ],
        "items": [
          "Vía de la IA: el desarrollador documenta Ollama y LM Studio en tu propio PC y más de 20 proveedores en la nube; con un proveedor en la nube, el texto va a ese proveedor.",
          "Licencia y proyecto: GameStringer Source Available License v1.1 (no es código abierto), código de un único desarrollador en GitHub, con 149 estrellas.",
          "Instalación: instaladores para Windows, macOS y Linux en GitHub Releases; el desarrollador dice que las alertas de escáneres en Windows son falsos positivos.",
          "Mantenimiento: la versión 1.17.0 está fechada el 17 de agosto de 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases), leído el 24 de diciembre de 2026) y el repositorio cambió por última vez el 19 de diciembre de 2026.",
          "Límites: no se encontró ninguna medición de la calidad de traducción, las funciones de ejecución son solo para Windows y el proyecto no tiene página de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: esta reseña se basa en el sitio web, el repositorio de GitHub y la documentación."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "Dónde conseguir GameStringer",
        "content": [
          "**GameStringer se instala como un programa de escritorio normal: descarga el archivo para tu sistema desde GitHub Releases y ejecútalo.** El desarrollador pide descargar solo desde la página de Releases o mediante el actualizador de la aplicación."
        ],
        "columns": [
          "Plataforma",
          "Dónde conseguirlo"
        ],
        "rows": [
          {
            "Plataforma": "Windows",
            "Dónde conseguirlo": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — instalador .exe, .msi o zip portátil"
          },
          {
            "Plataforma": "macOS",
            "Dónde conseguirlo": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .dmg para Intel y Apple Silicon"
          },
          {
            "Plataforma": "Linux",
            "Dónde conseguirlo": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage, .deb o .rpm"
          },
          {
            "Plataforma": "Sitio web",
            "Dónde conseguirlo": "[gamestringer.ai](https://gamestringer.ai) — página del producto, FAQ y avisos legales"
          },
          {
            "Plataforma": "Código fuente",
            "Dónde conseguirlo": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — licencia source-available"
          },
          {
            "Plataforma": "Nota sobre antivirus",
            "Dónde conseguirlo": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — explicación del desarrollador sobre las alertas"
          },
          {
            "Plataforma": "Avisos legales",
            "Dónde conseguirlo": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — uso aceptable y contacto para retiradas"
          }
        ],
        "note": "Versión actual **1.17.0**, publicada el 17 de agosto de 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases), leído el 24 de diciembre de 2026); el repositorio cambió por última vez el 19 de diciembre de 2026. El README indica Windows 10 o posterior, macOS 10.15 o posterior y Linux (Ubuntu 22.04 o posterior, Fedora 38 o posterior), con 4 GB de RAM (8 GB o más para IA en el dispositivo) y 500 MB de disco. El sitio está en italiano por defecto y no tiene páginas separadas por idioma. El proyecto no tiene página de política de privacidad."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer de un vistazo",
        "columns": [
          "Atributo",
          "GameStringer"
        ],
        "rows": [
          {
            "Atributo": "Plataforma",
            "GameStringer": "Windows, macOS, Linux; ejecución: solo Windows"
          },
          {
            "Atributo": "Precio",
            "GameStringer": "Gratis según el desarrollador; donaciones bienvenidas"
          },
          {
            "Atributo": "Licencia",
            "GameStringer": "Source-available v1.1; solo uso personal"
          },
          {
            "Atributo": "Proveedores de IA",
            "GameStringer": "Ollama, LM Studio y 20+ servicios en la nube (desarrollador)"
          },
          {
            "Atributo": "Se ejecuta",
            "GameStringer": "A tu elección: tu PC (Ollama/LM Studio) o API en la nube"
          },
          {
            "Atributo": "Motores",
            "GameStringer": "12 con analizador propio, 20+ reconocidos (desarrollador)"
          },
          {
            "Atributo": "Instalación",
            "GameStringer": "Instalador, zip portátil, .dmg, AppImage, .deb, .rpm"
          },
          {
            "Atributo": "Alertas de escáneres",
            "GameStringer": "Falsos positivos según el desarrollador"
          },
          {
            "Atributo": "Telemetría",
            "GameStringer": "Opcional, desactivada por defecto (docs del desarrollador)"
          },
          {
            "Atributo": "Idiomas de la interfaz",
            "GameStringer": "12 según el README"
          },
          {
            "Atributo": "Última actualización",
            "GameStringer": "1.17.0 el 17 de agosto de 2026; repositorio 19 de diciembre"
          }
        ],
        "note": "Las cifras marcadas como «desarrollador» proceden del README o del sitio y no se comprobaron. «No indicado» significa desconocido, no no compatible."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "Qué es GameStringer",
        "content": [
          "**GameStringer es una cadena de procesos que convierte un juego sin traducción en uno en tu idioma.** El README describe los pasos: escanear la biblioteca de juegos, analizar el juego, detectar el motor, extraer el texto, traducirlo con IA, comprobar la calidad, aplicar el parche y jugar. Lee los juegos instalados de Steam, Epic, GOG y otras tiendas, y siempre hace una copia de seguridad antes de aplicar el parche.",
          "Según el desarrollador existen tres vías, elegidas según el motor: un parcheador basado en archivos (por ejemplo para `.locres` de Unreal, RPG Maker, Ren'Py, Godot y archivos de Bethesda y CRI), la inyección en tiempo de ejecución con BepInEx y su propia DLL de hook (Unity y juegos con texto incrustado) y una superposición OCR en pantalla para juegos antiguos. Para los juegos de Unity, GameStringer instala [BepInEx](https://github.com/BepInEx/BepInEx) y [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator) desde sus versiones de GitHub, según el README.",
          "Un paso de análisis aparte llamado P.T. estima la dificultad, el volumen de texto y el tiempo antes de una ejecución y detecta DRM, sistemas anti-trampas y codificaciones como Shift-JIS y EUC-KR. El README describe además una memoria de traducción, un glosario, una puntuación de calidad de 0 a 100 por cadena y una segunda pasada de autoverificación.",
          "La interfaz de la aplicación está disponible en 12 idiomas según el README, entre ellos japonés, coreano, chino, alemán, francés, español y portugués. El desarrollador es una sola persona que, según el README, trabaja sola en el proyecto, por lo que las actualizaciones pueden ser irregulares."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "Primeros pasos",
        "content": [
          "**La puesta en marcha es un instalador, elegir un proveedor y un clic por juego.** Los pasos siguen el README y la guía de usuario."
        ],
        "numberedItems": [
          {
            "title": "Instala la aplicación",
            "whyItMatters": "Descarga el instalador de tu sistema desde GitHub Releases y ejecútalo; en Windows es de esperar una alerta de SmartScreen en el primer inicio, según el desarrollador."
          },
          {
            "title": "Elige un proveedor de IA",
            "whyItMatters": "Para traducir en el dispositivo instala primero Ollama o LM Studio; para un proveedor en la nube, añade tu propia clave de API en los ajustes."
          },
          {
            "title": "Elige un juego",
            "whyItMatters": "La biblioteca carga los juegos instalados desde las tiendas; el análisis P.T. opcional muestra motor, dificultad y DRM antes de traducir."
          },
          {
            "title": "Pulsa String it!",
            "whyItMatters": "La aplicación escanea, extrae, traduce y aplica el parche tras una copia de seguridad; el README indica que existe una restauración con un clic. Usa solo juegos para un jugador."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama, LM Studio y proveedores en la nube",
        "content": [
          "**El README enumera más de 20 proveedores de IA: Ollama y LM Studio se ejecutan en tu propio PC, mientras que OpenAI, Claude, Gemini, DeepSeek, DeepL, Groq, Mistral y otros son servicios en la nube.** La guía describe una página «Offline Translator» («Fully local translation with Ollama») y dice que los datos nunca salen del PC. Las notas de la versión 1.17.0 describen un ajuste global Local u Online con excepciones por juego.",
          "Para la vía de Ollama, el README nombra, entre otros, TranslateGemma, HY-MT1.5, Qwen 3 y Gemma 4. Da 8 GB de RAM o más como referencia para la IA en el dispositivo y muestra en la barra lateral un punto verde o rojo para el estado de Ollama. Ollama es un programa aparte; consulta la [reseña de Ollama](/es/power-local-llm/ollama-review) y la [reseña de LM Studio](/es/power-local-llm/lm-studio-review).",
          "El README dice también que un modelo de visión puede mirar capturas del juego para tener contexto, con Ollama, OpenAI o Gemini, y que la memoria de traducción puede buscar coincidencias por significado mediante embeddings de Ollama. Con un proveedor en la nube, el texto va a ese proveedor y pagas o usas su nivel gratuito según sus propias condiciones."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "columns": [
          "Componente",
          "Requisito"
        ],
        "rows": [
          {
            "Componente": "Sistema",
            "Requisito": "Windows 10+, macOS 10.15+, Ubuntu 22.04+ o Fedora 38+"
          },
          {
            "Componente": "RAM",
            "Requisito": "4 GB; 8 GB o más para IA local"
          },
          {
            "Componente": "Disco",
            "Requisito": "500 MB para la app"
          }
        ],
        "note": "Según el [README](https://github.com/rouges78/GameStringer#readme). Los modelos de Ollama necesitan además su propio espacio y memoria."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Traducir un juego instalado.** Elígelo en la biblioteca, ejecuta P.T. si quieres y pulsa «String it!».",
          "**Trabajar sin conexión.** La [guía de usuario](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) describe un traductor sin conexión con Ollama.",
          "**Juegos retro.** El README cita una superposición OCR para títulos antiguos (solo Windows)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Ollama no está en marcha.** La guía indica mirar el punto verde de la barra lateral y los modelos instalados.",
          "**La traducción no aparece.** La guía aconseja reiniciar el juego por completo y revisar los permisos de escritura.",
          "**El juego falla tras el parche.** Usa «Restore Backup» y verifica los archivos en Steam.",
          "**Inyectar en juegos en línea.** El README indica solo juegos para un jugador o sin conexión."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "Seguridad: inyección, antivirus y juegos en línea",
        "content": [
          "**Algunos métodos de GameStringer usan inyección de DLL, algo que los escáneres de seguridad miran con desconfianza.** El ANTIVIRUS.md del desarrollador dice que Windows Defender o SmartScreen pueden marcar la aplicación o las herramientas que instala (BepInEx, XUnity.AutoTranslator, su propio gs-hook) y lo llama un falso positivo conocido. Añade que la firma Authenticode del instalador aún se está preparando, que cada versión empieza sin reputación en SmartScreen y que las actualizaciones dentro de la aplicación se verifican con una clave pública incluida.",
          "Los parcheadores basados en archivos editan archivos del juego en disco tras una copia de seguridad y, según el desarrollador, no inyectan nada. La inyección se usa en la traducción en tiempo de ejecución de Unity, la superposición en vivo y un escáner de memoria. El README advierte de que BepInEx puede activar sistemas anti-trampas como EAC, BattlEye y Vanguard y pide usar la herramienta solo en juegos para un jugador o sin conexión; según LEGAL.md, una barrera anti-trampas detecta títulos protegidos y bloquea o restringe la operación.",
          "Haz copia de tus partidas guardadas, descarga solo desde la página de GitHub Releases y comprueba tú mismo el archivo con un escáner como VirusTotal, como sugiere el desarrollador. Si un juego se actualiza, según el desarrollador un rastreador avisa de que hay que volver a aplicar el parche."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, licencia y costes",
        "content": [
          "**Lo que sale de tu PC depende del proveedor que elijas, y la aplicación tiene además sus propias partes en línea.** Según el desarrollador, un proveedor en la nube recibe el texto que se va a traducir. Según la documentación, un chat de la comunidad y el Patch Hub para compartir paquetes de traducción usan un backend de Supabase, los canales de noticias y las comprobaciones de actualización usan internet, y la telemetría de compatibilidad y los informes de fallos son opcionales y están desactivados por defecto. Las claves de API de los proveedores se guardan en un archivo de ajustes en disco, según las notas de la versión 1.10.2 del README. El proyecto no tiene política de privacidad.",
          "**La licencia es «source-available», no de código abierto.** El archivo LICENSE (GameStringer Source Available License v1.1) permite el uso personal y no comercial, la modificación para uso personal y compartir copias sin modificar con atribución. Exige permiso por escrito para el uso comercial, la venta, ofrecer el software como servicio o crear un producto competidor, y se rige por la ley italiana. El README afirma que el proyecto no es de código abierto aprobado por la OSI. Lee el archivo antes de cualquier uso comercial o en equipo; esto no es asesoramiento legal.",
          "**Coste.** El README llama a GameStringer gratuito y «source-available» y dice que las donaciones (Ko-fi, GitHub Sponsors) nunca se esperan. El sitio dice que las primeras 500 cadenas de cada proyecto son gratuitas y que se prevé un sistema de donaciones basado en la confianza para los proyectos más grandes. Los proveedores de IA en la nube te facturan por separado según sus propias condiciones.",
          "**Uso con juegos.** LEGAL.md dice que los usuarios deben tener una copia legal, conservar las traducciones para uso personal, compartir solo parches que requieran el juego original y respetar las condiciones de cada juego; describe la traducción de aficionados como una zona gris legal. Son afirmaciones del desarrollador y no constituyen asesoramiento legal."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "Compromisos: ventajas y limitaciones",
        "columns": [
          "Ventaja",
          "Qué significa en el uso real",
          "Limitación / salvedad"
        ],
        "rows": [
          {
            "Ventaja": "Elección del proveedor de IA",
            "Qué significa en el uso real": "Ollama o LM Studio en tu PC, o una API en la nube, juego por juego.",
            "Limitación / salvedad": "Los proveedores en la nube reciben el texto; no se halló un valor por defecto."
          },
          {
            "Ventaja": "Un solo proceso",
            "Qué significa en el uso real": "Escanear, extraer, traducir y parchear en una app, con copia de seguridad.",
            "Limitación / salvedad": "La cobertura varía según el motor."
          },
          {
            "Ventaja": "Código fuente público",
            "Qué significa en el uso real": "Puedes leer y compilar el código tú mismo.",
            "Limitación / salvedad": "Source-available, no código abierto; solo uso personal."
          },
          {
            "Ventaja": "Instaladores en todos los escritorios",
            "Qué significa en el uso real": ".exe, .dmg, AppImage, .deb y .rpm en GitHub Releases.",
            "Limitación / salvedad": "Traducción en ejecución solo en Windows; probado en Windows según el README."
          },
          {
            "Ventaja": "Repositorio activo",
            "Qué significa en el uso real": "Versiones 1.14.0 a 1.17.0 entre el 13 de julio y el 17 de agosto de 2026; commits hasta el 19 de diciembre.",
            "Limitación / salvedad": "Un solo desarrollador, que dice que las actualizaciones pueden ser más lentas."
          },
          {
            "Ventaja": "Barrera anti-trampas",
            "Qué significa en el uso real": "Según el desarrollador, los juegos en línea protegidos se bloquean o restringen.",
            "Limitación / salvedad": "La inyección aún puede activar escáneres y anti-trampas; solo juegos para un jugador."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer frente a las alternativas",
        "content": [
          "Aún no hay otro traductor de juegos en el directorio. Las herramientas de traducción más cercanas se listan abajo: traducen otros tipos de texto con la misma elección entre Ollama y la nube, así que solo son alternativas para contenido que no sea de juegos."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Precio y licencia",
          "Papel",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "GameStringer",
            "Plataformas": "Windows, macOS, Linux",
            "Precio y licencia": "Gratis según el desarrollador, source-available",
            "Papel": "Traducción de videojuegos",
            "Diferencia clave": "Detección de motor, extracción de texto y parche del juego"
          },
          {
            "App": "[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Papel": "Traducción de libros y documentos",
            "Diferencia clave": "EPUB, TXT y SRT con Ollama o modelos en la nube"
          },
          {
            "App": "[Lingarr](/es/power-local-llm/lingarr-review)",
            "Plataformas": "Docker, Linux, Mac",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Papel": "Traducción de subtítulos",
            "Diferencia clave": "Funciona con bibliotecas de Radarr y Sonarr"
          },
          {
            "App": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Mac, Windows, Linux, autoalojado",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Papel": "Servidor y API de traducción",
            "Diferencia clave": "API REST; el motor es Argos Translate"
          }
        ],
        "note": "Los detalles de plataforma, precio y funciones de las apps de terceros cambian con frecuencia. Verifica los datos actuales en la página de cada proyecto antes de decidir."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Quién debería usar GameStringer",
        "items": [
          "**Jugadores de juegos para un jugador sin traducir.** La aplicación apunta a juegos que no tienen tu idioma, según el desarrollador.",
          "**Usuarios de Ollama o LM Studio.** El README documenta ambos como opciones de traducción en el dispositivo.",
          "**Traductores aficionados.** Se describen glosario, memoria de traducción y un hub de paquetes para proyectos compartidos.",
          "**Quienes leen código fuente.** El código es público, así que puedes inspeccionar qué se ejecuta."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Quién no debería usar GameStringer",
        "items": [
          "**Quien necesite uso comercial.** La licencia exige permiso por escrito para ello.",
          "**Jugadores de juegos en línea o competitivos.** La inyección puede activar sistemas anti-trampas y el desarrollador pide usar solo juegos para un jugador.",
          "**Quien se sienta incómodo con las alertas de escáneres.** El desarrollador las llama falsos positivos, pero tú decides si confías en la descarga."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿GameStringer funciona sin conexión?",
            "a": "La guía describe un traductor sin conexión que traduce por completo con Ollama sin conexión a internet, y el README nombra LM Studio como otra opción en el dispositivo. Instalar la aplicación, descargar modelos de Ollama y usar proveedores en la nube requieren conexión."
          },
          {
            "q": "¿GameStringer es gratis?",
            "a": "El README lo llama gratuito y «source-available», y el sitio dice que las primeras 500 cadenas de cada proyecto son gratuitas, con un sistema de donaciones basado en la confianza para proyectos más grandes. Los proveedores de IA en la nube cobran aparte, y el uso comercial requiere permiso por escrito según la licencia."
          },
          {
            "q": "¿GameStringer es de código abierto?",
            "a": "No. Su LICENSE es la GameStringer Source Available License v1.1, que permite leer y compilar el código pero limita el uso a fines personales y no comerciales; el propio README dice que no es código abierto aprobado por la OSI. El campo de licencia de GitHub muestra «Other»."
          },
          {
            "q": "¿Es seguro GameStringer y por qué lo marcan los escáneres?",
            "a": "El desarrollador dice que las alertas de escáneres y de SmartScreen son falsos positivos conocidos, causados por la inyección de DLL que usa la traducción en tiempo de ejecución y por que las versiones nuevas no tienen reputación. Descarga solo desde GitHub Releases y comprueba los archivos con un escáner como VirusTotal."
          },
          {
            "q": "¿Qué juegos y motores admite?",
            "a": "Según el README, 12 motores tienen un analizador propio y más de 20 se reconocen, entre ellos Unity, Unreal Engine, Godot, RPG Maker, Ren'Py, juegos de Bethesda y títulos de CRI Middleware, con un nivel de compatibilidad por motor. El desarrollador también pide informes sobre juegos reales. El sitio tiene una página de compatibilidad."
          },
          {
            "q": "¿Funciona en Mac y Linux?",
            "a": "Sí para la aplicación: el README indica macOS 10.15 o posterior y Linux (Ubuntu 22.04 o posterior, Fedora 38 o posterior) con instaladores. También dice que la traducción en ejecución, la superposición OCR, la captura de pantalla y el inyector son solo para Windows por ahora, y que las versiones de macOS y Linux incluyen los métodos basados en archivos."
          },
          {
            "q": "¿Puedo usarlo en juegos en línea o multijugador?",
            "a": "El desarrollador dice que no: solo en juegos para un jugador o sin conexión, porque la inyección puede activar sistemas anti-trampas como EAC, BattlEye y Vanguard. LEGAL.md también prohíbe usarlo para obtener una ventaja injusta en juegos en línea y describe una barrera anti-trampas."
          },
          {
            "q": "¿Qué envía GameStringer por internet?",
            "a": "Un proveedor de IA en la nube que selecciones recibe el texto. La documentación describe además un chat de la comunidad y un Patch Hub en Supabase, canales de noticias, comprobaciones de actualización y, como opciones desactivadas por defecto, telemetría de compatibilidad e informes de fallos. El proyecto no tiene política de privacidad."
          },
          {
            "q": "¿Cómo descargo y actualizo GameStringer?",
            "a": "Descarga el instalador de tu sistema desde la página de [GitHub Releases](https://github.com/rouges78/GameStringer/releases); según el desarrollador, ningún otro sitio está autorizado. Las actualizaciones las entrega el actualizador de Tauri dentro de la aplicación, que según el desarrollador verifica una firma. La versión más reciente leída el 24 de diciembre de 2026 es la 1.17.0."
          },
          {
            "q": "¿Qué tan precisas son las traducciones?",
            "a": "La calidad depende del modelo que elijas y del juego: el README recomienda probar juegos reales y menciona una puntuación de calidad por cadena. Empieza con un proyecto pequeño y conserva la copia de seguridad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "GameStringer encaja con jugadores que quieren traducir un juego para un jugador que poseen y están dispuestos a conectar un proveedor de IA de su elección. Ofrece instaladores para tres sistemas de escritorio, una vía documentada con Ollama y LM Studio, la versión 1.17.0 del 17 de agosto de 2026 y commits hasta el 19 de diciembre de 2026 (leído el 24 de diciembre de 2026).",
          "Las salvedades son la licencia y la seguridad: la licencia es «source-available» y limitada al uso personal, los métodos de inyección activan alertas que el desarrollador llama falsos positivos, y las funciones de ejecución son solo para Windows. Prueba primero un juego pequeño para un jugador y con copia de seguridad."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de GameStringer](https://gamestringer.ai) — página del producto, FAQ, tabla de proveedores y enlaces del pie de página.",
          "[Repositorio de GitHub](https://github.com/rouges78/GameStringer) — README de la 1.17.0, historial de commits y datos del repositorio.",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — versiones 1.14.0 a 1.17.0 con fechas y archivos de instalación.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — postura legal y uso aceptable.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — explicación del desarrollador sobre las alertas de escáneres.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — política contra la piratería.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — telemetría de compatibilidad opcional.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — informes de fallos opcionales.",
          "[Guía de usuario](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — flujo de trabajo, proveedores y el traductor sin conexión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno de ejecución que GameStringer documenta para traducir en el dispositivo.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — la segunda opción en el dispositivo del README.",
          "[Reseña de TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review) — traducir libros enteros con Ollama o un modelo en la nube.",
          "[Reseña de Lingarr](/es/power-local-llm/lingarr-review) — traducción de subtítulos con Ollama o servicios en la nube.",
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review) — un servidor de traducción autoalojado con API.",
          "[El directorio completo de software de LLM local](/es/directory) — un directorio más amplio de herramientas de IA local en todas las plataformas."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-pt.webp",
    "title": "Análise do GameStringer: tradutor de jogos com IA",
    "seoTitle": "Análise do GameStringer: tradutor de jogos com IA",
    "intro": "O GameStringer é um aplicativo de desktop para Windows, macOS e Linux que traduz videogames com IA: detecta o motor de um jogo, extrai o texto, traduz por um provedor de IA que você escolhe e aplica o resultado de volta ao jogo como patch. Segundo o desenvolvedor, esse provedor pode ser o Ollama ou o LM Studio no seu próprio PC ou um de mais de 20 serviços na nuvem, como OpenAI, Claude, Gemini ou DeepL; o que sai do seu computador depende, portanto, da sua escolha. O código é público, sob uma licença «source-available» que cobre o uso pessoal e não comercial. Esta análise resume o que dizem o site, o repositório do GitHub, as notas de versão e a documentação, o que envolvem a instalação e os alertas do antivírus e o que fica sem verificação.",
    "metaDescription": "O GameStringer traduz jogos com Ollama ou LM Studio no seu PC, ou IA na nuvem, e reinsere o texto no jogo. Source-available, uso pessoal.",
    "twitterDescription": "GameStringer: traduza videogames com modelo local ou IA na nuvem no Windows, macOS e Linux. Provedores, licença e privacidade.",
    "audience": "Jogadores que querem traduzir para o seu idioma um jogo single-player que possuem e aceitam conectar um provedor de IA — cobre instalação, provedores, segurança, licença, privacidade e alternativas.",
    "readTime": "9 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "análise gamestringer",
      "baixar gamestringer",
      "traduzir videogames com ia",
      "tradutor de jogos com ia",
      "gamestringer ollama",
      "traduzir jogos unity unreal",
      "gamestringer é seguro",
      "licença gamestringer",
      "gamestringer mac linux",
      "ferramenta de patch de tradução de jogos"
    ],
    "current_hardware_mentioned": [
      "PC com Windows",
      "Mac",
      "Linux",
      "GPU para modelos do Ollama (opcional)"
    ],
    "leadAnswerBlock": "**O GameStringer traduz videogames e insere a tradução de volta no jogo, com Ollama ou LM Studio no seu próprio PC ou um provedor na nuvem à sua escolha.** Segundo o desenvolvedor, antes é feito um backup; a versão 1.17.0 é de 17 de agosto de 2026 e o ramo principal mudou pela última vez em 19 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "A IA do GameStringer roda no meu próprio PC?",
        "answer": "Pode rodar, se você escolher: o desenvolvedor documenta um tradutor offline que usa o Ollama e diz que os dados nunca saem do PC, e o README cita o LM Studio como segunda opção. O mesmo README lista mais de 20 provedores na nuvem que recebem o texto e geralmente pedem a sua chave de API, e uma configuração decide entre os dois, com exceções por jogo. Essa é a descrição do próprio desenvolvedor.",
        "bullets": [
          "É um aplicativo de desktop com instalador: Windows (.exe, .msi, zip portátil), macOS (.dmg para Intel e Apple Silicon) e Linux (AppImage, .deb, .rpm) no GitHub Releases.",
          "Segundo o README, ele detecta o motor do jogo, extrai o texto, traduz e aplica o patch depois de fazer um backup; 12 motores têm um analisador próprio e mais de 20 são reconhecidos.",
          "A licença é «source-available», não código aberto: o arquivo LICENSE permite uso pessoal e não comercial e exige permissão por escrito para uso comercial.",
          "O desenvolvedor descreve o aplicativo como gratuito; o site diz que as primeiras 500 strings de cada projeto são gratuitas e menciona um sistema de doações baseado na confiança para os maiores.",
          "A tradução em tempo de execução (o hook no jogo e a sobreposição OCR) é só para Windows segundo o README, e o desenvolvedor diz que scanners podem sinalizá-la por engano."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Onde obter o GameStringer",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é o GameStringer",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "Primeiros passos",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama, LM Studio e provedores na nuvem",
        "anchor": "providers"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Segurança: injeção, antivírus e jogos online",
        "anchor": "safety"
      },
      {
        "label": "Privacidade, licença e custos",
        "anchor": "privacy"
      },
      {
        "label": "Prós e contras",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer frente às alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Quem deve usar o GameStringer",
        "anchor": "who-should-use"
      },
      {
        "label": "Quem não deve usar o GameStringer",
        "anchor": "who-should-not-use"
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
            "text": "O GameStringer é um aplicativo de desktop que traduz videogames com um provedor de IA que você escolhe, que segundo o desenvolvedor pode ser o Ollama ou o LM Studio no seu PC ou um serviço na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Pense num tradutor de jogos de um clique: ele encontra o texto do jogo, envia à IA que você escolheu e grava a tradução de volta no jogo, com um backup antes."
          }
        ],
        "items": [
          "Caminho da IA: o desenvolvedor documenta o Ollama e o LM Studio no seu próprio PC e mais de 20 provedores na nuvem; com um provedor na nuvem, o texto vai para ele.",
          "Licença e projeto: GameStringer Source Available License v1.1 (não é código aberto), código de um único desenvolvedor no GitHub, com 149 estrelas.",
          "Instalação: instaladores para Windows, macOS e Linux no GitHub Releases; o desenvolvedor diz que os alertas de scanners no Windows são falsos positivos.",
          "Manutenção: a versão 1.17.0 é datada de 17 de agosto de 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases), lido em 24 de dezembro de 2026) e o repositório mudou pela última vez em 19 de dezembro de 2026.",
          "Limites: não foi encontrada medição de qualidade de tradução, os recursos de execução são só para Windows e o projeto não tem página de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia no site, no repositório do GitHub e na documentação."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "Onde obter o GameStringer",
        "content": [
          "**O GameStringer se instala como um programa de desktop comum: baixe o arquivo para o seu sistema no GitHub Releases e execute.** O desenvolvedor pede para baixar apenas da página de Releases ou pelo atualizador do aplicativo."
        ],
        "columns": [
          "Plataforma",
          "Onde obter"
        ],
        "rows": [
          {
            "Plataforma": "Windows",
            "Onde obter": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — instalador .exe, .msi ou zip portátil"
          },
          {
            "Plataforma": "macOS",
            "Onde obter": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .dmg para Intel e Apple Silicon"
          },
          {
            "Plataforma": "Linux",
            "Onde obter": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage, .deb ou .rpm"
          },
          {
            "Plataforma": "Site",
            "Onde obter": "[gamestringer.ai](https://gamestringer.ai) — página do produto, FAQ e avisos legais"
          },
          {
            "Plataforma": "Código-fonte",
            "Onde obter": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — licença source-available"
          },
          {
            "Plataforma": "Nota sobre antivírus",
            "Onde obter": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — explicação do desenvolvedor sobre os alertas"
          },
          {
            "Plataforma": "Avisos legais",
            "Onde obter": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — uso aceitável e contato para remoções"
          }
        ],
        "note": "Versão atual **1.17.0**, lançada em 17 de agosto de 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases), lido em 24 de dezembro de 2026); o repositório mudou pela última vez em 19 de dezembro de 2026. O README indica Windows 10 ou posterior, macOS 10.15 ou posterior e Linux (Ubuntu 22.04 ou posterior, Fedora 38 ou posterior), com 4 GB de RAM (8 GB ou mais para IA no dispositivo) e 500 MB de disco. O site está em italiano por padrão e não tem páginas separadas por idioma. O projeto não tem página de política de privacidade."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer em resumo",
        "columns": [
          "Atributo",
          "GameStringer"
        ],
        "rows": [
          {
            "Atributo": "Plataforma",
            "GameStringer": "Windows, macOS, Linux; execução: só Windows"
          },
          {
            "Atributo": "Preço",
            "GameStringer": "Gratuito segundo o desenvolvedor; doações bem-vindas"
          },
          {
            "Atributo": "Licença",
            "GameStringer": "Source-available v1.1; só uso pessoal"
          },
          {
            "Atributo": "Provedores de IA",
            "GameStringer": "Ollama, LM Studio e 20+ serviços na nuvem (desenvolvedor)"
          },
          {
            "Atributo": "Executa",
            "GameStringer": "À sua escolha: seu PC (Ollama/LM Studio) ou API na nuvem"
          },
          {
            "Atributo": "Motores",
            "GameStringer": "12 com analisador próprio, 20+ reconhecidos (desenvolvedor)"
          },
          {
            "Atributo": "Instalação",
            "GameStringer": "Instalador, zip portátil, .dmg, AppImage, .deb, .rpm"
          },
          {
            "Atributo": "Alertas de scanners",
            "GameStringer": "Falsos positivos segundo o desenvolvedor"
          },
          {
            "Atributo": "Telemetria",
            "GameStringer": "Opcional, desativada por padrão (docs do desenvolvedor)"
          },
          {
            "Atributo": "Idiomas da interface",
            "GameStringer": "12 segundo o README"
          },
          {
            "Atributo": "Última atualização",
            "GameStringer": "1.17.0 em 17 de agosto de 2026; repositório 19 de dezembro"
          }
        ],
        "note": "Os dados marcados como «desenvolvedor» vêm do README ou do site e não foram verificados. «Não informado» significa desconhecido, não sem suporte."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "O que é o GameStringer",
        "content": [
          "**O GameStringer é um fluxo de trabalho que transforma um jogo sem tradução em um jogo no seu idioma.** O README descreve as etapas: escanear a biblioteca de jogos, analisar o jogo, detectar o motor, extrair o texto, traduzir com IA, verificar a qualidade, aplicar o patch e jogar. Ele lê os jogos instalados da Steam, Epic, GOG e de outras lojas, e sempre faz um backup antes de aplicar o patch.",
          "Segundo o desenvolvedor, existem três caminhos, escolhidos conforme o motor: um patcher baseado em arquivos (por exemplo para `.locres` do Unreal, RPG Maker, Ren'Py, Godot e arquivos da Bethesda e CRI), a injeção em tempo de execução com BepInEx e uma DLL de hook própria (Unity e jogos com texto embutido) e uma sobreposição OCR na tela para jogos antigos. Para jogos Unity, o GameStringer instala o [BepInEx](https://github.com/BepInEx/BepInEx) e o [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator) a partir de suas versões no GitHub, segundo o README.",
          "Uma etapa de análise separada chamada P.T. estima a dificuldade, o volume de texto e o tempo antes da execução e detecta DRM, sistemas anti-cheat e codificações como Shift-JIS e EUC-KR. O README também descreve uma memória de tradução, um glossário, uma nota de qualidade de 0 a 100 por string e uma segunda passada de autoverificação.",
          "A interface do aplicativo está disponível em 12 idiomas segundo o README, incluindo japonês, coreano, chinês, alemão, francês, espanhol e português. O desenvolvedor é uma única pessoa que, segundo o README, trabalha sozinha no projeto, então as atualizações podem ser irregulares."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "Primeiros passos",
        "content": [
          "**A configuração é um instalador, a escolha de um provedor e um clique por jogo.** As etapas seguem o README e o guia do usuário."
        ],
        "numberedItems": [
          {
            "title": "Instale o aplicativo",
            "whyItMatters": "Baixe o instalador do seu sistema no GitHub Releases e execute; no Windows, um alerta do SmartScreen na primeira abertura é esperado, segundo o desenvolvedor."
          },
          {
            "title": "Escolha um provedor de IA",
            "whyItMatters": "Para traduzir no dispositivo, instale antes o Ollama ou o LM Studio; para um provedor na nuvem, adicione sua própria chave de API nas configurações."
          },
          {
            "title": "Escolha um jogo",
            "whyItMatters": "A biblioteca carrega os jogos instalados das lojas; a análise P.T. opcional mostra motor, dificuldade e DRM antes de traduzir."
          },
          {
            "title": "Clique em String it!",
            "whyItMatters": "O aplicativo escaneia, extrai, traduz e aplica o patch após um backup; o README diz que existe restauração com um clique. Use apenas jogos single-player."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama, LM Studio e provedores na nuvem",
        "content": [
          "**O README lista mais de 20 provedores de IA: o Ollama e o LM Studio rodam no seu próprio PC, enquanto OpenAI, Claude, Gemini, DeepSeek, DeepL, Groq, Mistral e outros são serviços na nuvem.** O guia descreve uma página «Offline Translator» («Fully local translation with Ollama») e diz que os dados nunca saem do PC. As notas da versão 1.17.0 descrevem uma configuração global Local ou Online com exceções por jogo.",
          "Para o caminho do Ollama, o README cita, entre outros, TranslateGemma, HY-MT1.5, Qwen 3 e Gemma 4. Ele dá 8 GB de RAM ou mais como referência para IA no dispositivo e mostra na barra lateral um ponto verde ou vermelho para o estado do Ollama. O Ollama é um programa separado; veja a [análise do Ollama](/pt/power-local-llm/ollama-review) e a [análise do LM Studio](/pt/power-local-llm/lm-studio-review).",
          "O README diz ainda que um modelo de visão pode olhar capturas de tela do jogo para ter contexto, com Ollama, OpenAI ou Gemini, e que a memória de tradução pode buscar correspondências por significado com embeddings do Ollama. Com um provedor na nuvem, o texto vai para ele e você paga ou usa o plano gratuito dele conforme os termos próprios."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "columns": [
          "Item",
          "Requisito"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "Requisito": "Windows 10+, macOS 10.15+, Ubuntu 22.04+ ou Fedora 38+"
          },
          {
            "Item": "RAM",
            "Requisito": "4 GB; 8 GB ou mais para IA local"
          },
          {
            "Item": "Disco",
            "Requisito": "500 MB para o app"
          }
        ],
        "note": "Segundo o [README](https://github.com/rouges78/GameStringer#readme). Os modelos do Ollama exigem também espaço e memória próprios."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Traduzir um jogo instalado.** Escolha na biblioteca, rode o P.T. se quiser e clique em “String it!”.",
          "**Trabalhar offline.** O [guia do usuário](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) descreve um tradutor offline com Ollama.",
          "**Jogos retrô.** O README cita uma sobreposição OCR para títulos antigos (só Windows)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Ollama não está rodando.** O guia manda conferir o ponto verde na barra lateral e os modelos instalados.",
          "**A tradução não aparece.** O guia recomenda reiniciar o jogo por completo e verificar permissões de escrita.",
          "**O jogo trava após o patch.** Use “Restore Backup” e verifique os arquivos na Steam.",
          "**Injetar em jogos online.** O README indica apenas jogos single-player ou offline."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "Segurança: injeção, antivírus e jogos online",
        "content": [
          "**Alguns métodos do GameStringer usam injeção de DLL, que os scanners de segurança tratam com desconfiança.** O ANTIVIRUS.md do desenvolvedor diz que o Windows Defender ou o SmartScreen podem sinalizar o aplicativo ou as ferramentas que ele instala (BepInEx, XUnity.AutoTranslator, o próprio gs-hook) e chama isso de falso positivo conhecido. Acrescenta que a assinatura Authenticode do instalador ainda está sendo preparada, que cada versão começa sem reputação no SmartScreen e que as atualizações no aplicativo são verificadas com uma chave pública embutida.",
          "Os patchers baseados em arquivos editam arquivos do jogo no disco após um backup e, segundo o desenvolvedor, não injetam nada. A injeção é usada na tradução em tempo de execução do Unity, na sobreposição ao vivo e em um scanner de memória. O README alerta que o BepInEx pode acionar sistemas anti-cheat como EAC, BattlEye e Vanguard e pede para usar a ferramenta só em jogos single-player ou offline; segundo o LEGAL.md, uma barreira anti-cheat detecta títulos protegidos e bloqueia ou restringe a operação.",
          "Faça backup dos seus saves, baixe apenas da página do GitHub Releases e verifique o arquivo você mesmo com um scanner como o VirusTotal, como o desenvolvedor sugere. Se um jogo for atualizado, segundo o desenvolvedor um rastreador avisa que o patch precisa ser aplicado de novo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, licença e custos",
        "content": [
          "**O que sai do seu PC depende do provedor escolhido, e o aplicativo tem ainda partes online próprias.** Segundo o desenvolvedor, um provedor na nuvem recebe o texto a ser traduzido. De acordo com a documentação, um chat da comunidade e o Patch Hub para compartilhar pacotes de tradução usam um backend Supabase, feeds de notícias e verificações de atualização usam a internet, e a telemetria de compatibilidade e os relatórios de falhas são opcionais e vêm desativados por padrão. As chaves de API dos provedores são salvas em um arquivo de configurações no disco, segundo as notas da versão 1.10.2 no README. O projeto não tem política de privacidade.",
          "**A licença é «source-available», não código aberto.** O arquivo LICENSE (GameStringer Source Available License v1.1) permite uso pessoal e não comercial, modificação para uso pessoal e compartilhamento de cópias não modificadas com atribuição. Exige permissão por escrito para uso comercial, venda, oferta do software como serviço ou criação de um produto concorrente, e é regida pela lei italiana. O README afirma que o projeto não é código aberto aprovado pela OSI. Leia o arquivo antes de qualquer uso comercial ou em equipe; isto não é aconselhamento jurídico.",
          "**Custo.** O README chama o GameStringer de gratuito e «source-available» e diz que doações (Ko-fi, GitHub Sponsors) nunca são esperadas. O site diz que as primeiras 500 strings de cada projeto são gratuitas e que um sistema de doações baseado na confiança está previsto para projetos maiores. Os provedores de IA na nuvem cobram separadamente, conforme seus próprios termos.",
          "**Uso com jogos.** O LEGAL.md diz que os usuários devem possuir uma cópia legal, manter as traduções para uso pessoal, compartilhar apenas patches que exijam o jogo original e seguir os termos de cada jogo; descreve a tradução feita por fãs como uma zona cinzenta jurídica. São declarações do desenvolvedor e não constituem aconselhamento jurídico."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "Prós e contras",
        "columns": [
          "Vantagem",
          "O que significa no uso real",
          "Limitação / ressalva"
        ],
        "rows": [
          {
            "Vantagem": "Escolha do provedor de IA",
            "O que significa no uso real": "Ollama ou LM Studio no PC, ou uma API na nuvem, por jogo.",
            "Limitação / ressalva": "Provedores na nuvem recebem o texto; nenhum padrão inicial encontrado."
          },
          {
            "Vantagem": "Um único fluxo",
            "O que significa no uso real": "Escanear, extrair, traduzir e aplicar o patch em um app, com backup.",
            "Limitação / ressalva": "A cobertura varia por motor."
          },
          {
            "Vantagem": "Código-fonte público",
            "O que significa no uso real": "Você pode ler e compilar o código por conta própria.",
            "Limitação / ressalva": "Source-available, não código aberto; só uso pessoal."
          },
          {
            "Vantagem": "Instaladores em todos os desktops",
            "O que significa no uso real": ".exe, .dmg, AppImage, .deb e .rpm no GitHub Releases.",
            "Limitação / ressalva": "Tradução em execução só no Windows; testado no Windows segundo o README."
          },
          {
            "Vantagem": "Repositório ativo",
            "O que significa no uso real": "Versões 1.14.0 a 1.17.0 entre 13 de julho e 17 de agosto de 2026; commits até 19 de dezembro.",
            "Limitação / ressalva": "Um único desenvolvedor, que diz que as atualizações podem ser mais lentas."
          },
          {
            "Vantagem": "Barreira anti-cheat",
            "O que significa no uso real": "Segundo o desenvolvedor, jogos online protegidos são bloqueados ou restringidos.",
            "Limitação / ressalva": "A injeção ainda pode acionar scanners e anti-cheat; só jogos single-player."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer frente às alternativas",
        "content": [
          "Ainda não há outro tradutor de jogos no diretório. As ferramentas de tradução mais próximas estão abaixo: traduzem outros tipos de texto com a mesma escolha entre Ollama e nuvem, então só são alternativas para conteúdo que não seja de jogos."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Preço e licença",
          "Função",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "GameStringer",
            "Plataformas": "Windows, macOS, Linux",
            "Preço e licença": "Gratuito segundo o desenvolvedor, source-available",
            "Função": "Tradução de videogames",
            "Diferença principal": "Detecção de motor, extração de texto e patch do jogo"
          },
          {
            "App": "[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço e licença": "Gratuito, AGPL-3.0",
            "Função": "Tradução de livros e documentos",
            "Diferença principal": "EPUB, TXT e SRT com Ollama ou modelos na nuvem"
          },
          {
            "App": "[Lingarr](/pt/power-local-llm/lingarr-review)",
            "Plataformas": "Docker, Linux, Mac",
            "Preço e licença": "Gratuito, AGPL-3.0",
            "Função": "Tradução de legendas",
            "Diferença principal": "Funciona com bibliotecas do Radarr e do Sonarr"
          },
          {
            "App": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Mac, Windows, Linux, auto-hospedado",
            "Preço e licença": "Gratuito, AGPL-3.0",
            "Função": "Servidor e API de tradução",
            "Diferença principal": "API REST; o motor é o Argos Translate"
          }
        ],
        "note": "Detalhes de plataforma, preço e recursos de apps de terceiros mudam com frequência. Confira os dados atuais na página de cada projeto antes de decidir."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Quem deve usar o GameStringer",
        "items": [
          "**Jogadores de jogos single-player sem tradução.** O aplicativo mira jogos que não têm o seu idioma, segundo o desenvolvedor.",
          "**Usuários de Ollama ou LM Studio.** O README documenta ambos como opções de tradução no dispositivo.",
          "**Tradutores fãs.** Glossário, memória de tradução e um hub de pacotes são descritos para projetos compartilhados.",
          "**Quem lê código-fonte.** O código é público, então você pode inspecionar o que é executado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Quem não deve usar o GameStringer",
        "items": [
          "**Quem precisa de uso comercial.** A licença exige permissão por escrito para isso.",
          "**Jogadores de jogos online ou competitivos.** A injeção pode acionar anti-cheat e o desenvolvedor pede para usar apenas jogos single-player.",
          "**Quem se incomoda com alertas de scanners.** O desenvolvedor os chama de falsos positivos, mas você decide se confia no download."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O GameStringer funciona offline?",
            "a": "O guia descreve um tradutor offline que traduz totalmente com o Ollama sem conexão com a internet, e o README cita o LM Studio como outra opção no dispositivo. Instalar o aplicativo, baixar modelos do Ollama e usar provedores na nuvem exigem conexão."
          },
          {
            "q": "O GameStringer é gratuito?",
            "a": "O README o chama de gratuito e «source-available», e o site diz que as primeiras 500 strings de cada projeto são gratuitas, com um sistema de doações baseado na confiança para projetos maiores. Provedores de IA na nuvem cobram separadamente, e o uso comercial exige permissão por escrito segundo a licença."
          },
          {
            "q": "O GameStringer é código aberto?",
            "a": "Não. Sua LICENSE é a GameStringer Source Available License v1.1, que permite ler e compilar o código, mas limita o uso a fins pessoais e não comerciais; o próprio README diz que não é código aberto aprovado pela OSI. O campo de licença do GitHub mostra «Other»."
          },
          {
            "q": "O GameStringer é seguro e por que os scanners o sinalizam?",
            "a": "O desenvolvedor diz que os alertas de scanners e do SmartScreen são falsos positivos conhecidos, causados pela injeção de DLL que a tradução em tempo de execução usa e pela falta de reputação de versões novas. Baixe apenas do GitHub Releases e verifique os arquivos com um scanner como o VirusTotal."
          },
          {
            "q": "Quais jogos e motores são compatíveis?",
            "a": "Segundo o README, 12 motores têm um analisador próprio e mais de 20 são reconhecidos, incluindo Unity, Unreal Engine, Godot, RPG Maker, Ren'Py, jogos da Bethesda e títulos da CRI Middleware, com um nível de suporte por motor. O desenvolvedor também pede relatos de jogos reais. O site tem uma página de compatibilidade."
          },
          {
            "q": "Funciona em Mac e Linux?",
            "a": "Sim, para o aplicativo: o README indica macOS 10.15 ou posterior e Linux (Ubuntu 22.04 ou posterior, Fedora 38 ou posterior) com instaladores. Diz também que a tradução em execução, a sobreposição OCR, a captura de tela e o injetor são só para Windows por enquanto, e que as versões de macOS e Linux incluem os métodos baseados em arquivos."
          },
          {
            "q": "Posso usar em jogos online ou multiplayer?",
            "a": "O desenvolvedor diz que não: apenas em jogos single-player ou offline, porque a injeção pode acionar sistemas anti-cheat como EAC, BattlEye e Vanguard. O LEGAL.md também proíbe usá-lo para obter vantagem injusta em jogos online e descreve uma barreira anti-cheat."
          },
          {
            "q": "O que o GameStringer envia pela internet?",
            "a": "Um provedor de IA na nuvem que você selecionar recebe o texto. A documentação descreve ainda um chat da comunidade e um Patch Hub no Supabase, feeds de notícias, verificações de atualização e, como opções desativadas por padrão, telemetria de compatibilidade e relatórios de falhas. O projeto não tem política de privacidade."
          },
          {
            "q": "Como baixo e atualizo o GameStringer?",
            "a": "Baixe o instalador do seu sistema na página do [GitHub Releases](https://github.com/rouges78/GameStringer/releases); segundo o desenvolvedor, nenhum outro site é autorizado. As atualizações vêm pelo atualizador Tauri no aplicativo, que segundo o desenvolvedor verifica uma assinatura. A versão mais recente lida em 24 de dezembro de 2026 é a 1.17.0."
          },
          {
            "q": "Qual a precisão das traduções?",
            "a": "A qualidade depende do modelo escolhido e do jogo: o README recomenda testar jogos reais e cita uma nota de qualidade por string. Comece com um projeto pequeno e mantenha o backup."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O GameStringer serve para jogadores que querem traduzir um jogo single-player que possuem e aceitam conectar um provedor de IA de sua escolha. Tem instaladores para três sistemas de desktop, um caminho documentado com Ollama e LM Studio, a versão 1.17.0 de 17 de agosto de 2026 e commits até 19 de dezembro de 2026 (lido em 24 de dezembro de 2026).",
          "As ressalvas são licença e segurança: a licença é «source-available» e limitada ao uso pessoal, os métodos de injeção acionam alertas que o desenvolvedor chama de falsos positivos, e os recursos de execução são só para Windows. Experimente primeiro um jogo single-player pequeno, com backup."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do GameStringer](https://gamestringer.ai) — página do produto, FAQ, tabela de provedores e links do rodapé.",
          "[Repositório no GitHub](https://github.com/rouges78/GameStringer) — README da 1.17.0, histórico de commits e dados do repositório.",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — versões 1.14.0 a 1.17.0 com datas e arquivos de instalação.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — posição legal e uso aceitável.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — explicação do desenvolvedor sobre os alertas de scanners.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — política contra pirataria.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — telemetria de compatibilidade opcional.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — relatórios de falhas opcionais.",
          "[Guia do usuário](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — fluxo de trabalho, provedores e o tradutor offline."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ambiente de execução que o GameStringer documenta para traduzir no dispositivo.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — a segunda opção no dispositivo do README.",
          "[Análise do TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review) — traduzir livros inteiros com Ollama ou um modelo na nuvem.",
          "[Análise do Lingarr](/pt/power-local-llm/lingarr-review) — tradução de legendas com Ollama ou serviços na nuvem.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — um servidor de tradução auto-hospedado com API.",
          "[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de IA local em todas as plataformas."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-ja.webp",
    "title": "GameStringerレビュー：AIゲーム翻訳アプリ",
    "seoTitle": "GameStringerレビュー：AIゲーム翻訳アプリ",
    "intro": "GameStringerは、Windows、macOS、Linux向けのデスクトップアプリで、ビデオゲームをAIで翻訳します。ゲームエンジンを検出してテキストを抽出し、選んだAIプロバイダーで翻訳して、結果をパッチとしてゲームに戻します。開発者によると、プロバイダーはお使いのPC上のOllamaやLM Studio、またはOpenAI、Claude、Gemini、DeepLなど20以上のクラウドサービスから選べるため、PCの外に出るデータは選択次第です。コードは公開されていますが、個人・非商用利用を対象とするsource-availableライセンスです。このレビューは、公式サイト、GitHubリポジトリ、リリースノート、ドキュメントの記載、インストールとウイルス対策の警告、未確認の点をまとめたものです。",
    "metaDescription": "GameStringerはPC上のOllamaやLM Studio、またはクラウドAIでゲームを翻訳し、訳文をゲームに反映します。source-available、個人利用向け。",
    "twitterDescription": "GameStringer：ローカルモデルやクラウドAIでゲームを翻訳（Windows・macOS・Linux）。プロバイダー、ライセンス、プライバシー、代替ツール。",
    "audience": "所有しているシングルプレイゲームを自分の言語に翻訳したく、AIプロバイダーを自分で接続できる方向け。インストール、プロバイダー、安全性、ライセンス、プライバシー、代替ツールを扱います。",
    "readTime": "9分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "gamestringer レビュー",
      "gamestringer ダウンロード",
      "ゲーム 翻訳 ai",
      "ビデオゲーム ai 翻訳",
      "gamestringer ollama",
      "ゲーム翻訳 unity unreal",
      "gamestringer 安全",
      "gamestringer ライセンス",
      "gamestringer mac linux",
      "ゲーム翻訳 パッチ ツール"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac",
      "Linux",
      "Ollamaモデル用GPU（任意）"
    ],
    "leadAnswerBlock": "**GameStringerはビデオゲームを翻訳して訳文をゲームに書き戻します。翻訳には自分のPC上のOllamaやLM Studio、または選んだクラウドプロバイダーを使えます。** 開発者によると事前にバックアップを作成します。バージョン1.17.0は2026年8月17日、メインブランチの最終更新は2026年12月19日です。",
    "quickAnswerTop": {
      "ja": {
        "question": "GameStringerのAIは自分のPC上で動きますか？",
        "answer": "選べば動きます。開発者はOllamaを使うオフライン翻訳を紹介し、データはPCの外に出ないと説明しています。READMEは2つ目の選択肢としてLM Studioも挙げています。同じREADMEには20以上のクラウドプロバイダーが載っており、これらはテキストを受け取り、通常は自分のAPIキーが必要です。切り替えは設定で行い、ゲームごとの上書きもできます。以上は開発者の説明です。開発者自身の説明です。",
        "bullets": [
          "インストーラー形式のデスクトップアプリです。GitHub Releasesで、Windows（.exe、.msi、ポータブルzip）、macOS（Intel・Apple Silicon向け.dmg）、Linux（AppImage、.deb、.rpm）が配布されています。",
          "READMEによると、ゲームエンジンを検出してテキストを抽出・翻訳し、バックアップ後にパッチとして戻します。専用パーサーを持つエンジンは12、認識するエンジンは20以上です。",
          "ライセンスはオープンソースではなくsource-availableです。LICENSEは個人・非商用利用を認め、商用利用には書面の許可を求めています。",
          "開発者はアプリを無料としています。公式サイトでは各プロジェクトの最初の500文字列が無料とされ、それ以上は善意の寄付制度が案内されています。",
          "READMEによると、実行時翻訳（ゲーム内フックとOCRオーバーレイ）はWindowsのみで、開発者はスキャナーの誤検知だと説明しています。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "GameStringerの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "GameStringerの概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "GameStringerとは",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "使い始める",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama、LM Studio、クラウドプロバイダー",
        "anchor": "providers"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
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
        "label": "安全性：インジェクション、ウイルス対策、オンラインゲーム",
        "anchor": "safety"
      },
      {
        "label": "プライバシー、ライセンス、費用",
        "anchor": "privacy"
      },
      {
        "label": "トレードオフ：利点と制約",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringerと代替ツールの比較",
        "anchor": "vs-alternatives"
      },
      {
        "label": "GameStringerが向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "GameStringerが向かない人",
        "anchor": "who-should-not-use"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "GameStringerは、選んだAIプロバイダーでビデオゲームを翻訳するデスクトップアプリで、開発者によるとOllamaやLM Studio（PC上）またはクラウドサービスを使えます。"
          },
          {
            "type": "plain-terms",
            "text": "ワンクリックのゲーム翻訳ツールです。ゲームのテキストを見つけて選んだAIに送り、翻訳をゲームに書き戻します。先にバックアップを作ります。"
          }
        ],
        "items": [
          "AIの経路：開発者は、PC上のOllamaとLM Studio、および20以上のクラウドプロバイダーを紹介しています。クラウドを選ぶと、テキストはそのプロバイダーに送られます。",
          "ライセンスとプロジェクト：GameStringer Source Available License v1.1（オープンソースではありません）。GitHub上の個人開発者のコードで、スターは149です。",
          "インストール：GitHub ReleasesにWindows、macOS、Linux向けのインストーラーがあります。開発者はWindowsでのスキャナー警告を誤検知としています。",
          "メンテナンス：バージョン1.17.0は2026年8月17日付（[GitHub Releases](https://github.com/rouges78/GameStringer/releases)、2026年12月24日確認）で、リポジトリの最終更新は2026年12月19日です。",
          "制約：翻訳品質の指標は見つからず、実行時機能はWindowsのみで、プロジェクトにプライバシーポリシーのページはありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューは公式サイト、GitHubリポジトリ、ドキュメントに基づきます。"
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "GameStringerの入手方法",
        "content": [
          "**GameStringerは通常のデスクトップアプリと同じ手順で入ります。GitHub Releasesから自分のOS用ファイルをダウンロードして実行します。** 開発者は、Releasesページまたはアプリ内アップデーターからのみダウンロードするよう案内しています。"
        ],
        "columns": [
          "プラットフォーム",
          "入手先"
        ],
        "rows": [
          {
            "プラットフォーム": "Windows",
            "入手先": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .exeインストーラー、.msi、ポータブルzip"
          },
          {
            "プラットフォーム": "macOS",
            "入手先": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — Intel・Apple Silicon向け.dmg"
          },
          {
            "プラットフォーム": "Linux",
            "入手先": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage、.deb、.rpm"
          },
          {
            "プラットフォーム": "公式サイト",
            "入手先": "[gamestringer.ai](https://gamestringer.ai) — 製品ページ、FAQ、法的注意事項"
          },
          {
            "プラットフォーム": "ソースコード",
            "入手先": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — source-availableライセンス"
          },
          {
            "プラットフォーム": "ウイルス対策の注記",
            "入手先": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — 警告についての開発者の説明"
          },
          {
            "プラットフォーム": "法的注意事項",
            "入手先": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — 許容される利用と削除依頼の連絡先"
          }
        ],
        "note": "現行バージョンは**1.17.0**で、2026年8月17日公開です（[GitHub Releases](https://github.com/rouges78/GameStringer/releases)、2026年12月24日確認）。リポジトリの最終更新は2026年12月19日です。READMEはWindows 10以降、macOS 10.15以降、Linux（Ubuntu 22.04以降、Fedora 38以降）を挙げ、RAM 4 GB（端末上のAIには8 GB以上）、ディスク500 MBとしています。公式サイトは既定でイタリア語で、言語別のページはありません。プロジェクトにプライバシーポリシーのページはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringerの概要",
        "columns": [
          "項目",
          "GameStringer"
        ],
        "rows": [
          {
            "項目": "対応OS",
            "GameStringer": "Windows、macOS、Linux。実行時機能はWindowsのみ"
          },
          {
            "項目": "価格",
            "GameStringer": "開発者によると無料。寄付を歓迎"
          },
          {
            "項目": "ライセンス",
            "GameStringer": "Source-available v1.1。個人利用のみ"
          },
          {
            "項目": "AIプロバイダー",
            "GameStringer": "Ollama、LM Studio、クラウド20以上（開発者）"
          },
          {
            "項目": "動作",
            "GameStringer": "選択式：PC上のOllama/LM Studio、またはクラウドAPI"
          },
          {
            "項目": "エンジン",
            "GameStringer": "専用パーサー12、認識20以上（開発者）"
          },
          {
            "項目": "インストール",
            "GameStringer": "インストーラー、ポータブルzip、.dmg、AppImage、.deb、.rpm"
          },
          {
            "項目": "スキャナー警告",
            "GameStringer": "開発者は誤検知と説明"
          },
          {
            "項目": "テレメトリ",
            "GameStringer": "オプトイン、既定はオフ（開発者のドキュメント）"
          },
          {
            "項目": "UI言語",
            "GameStringer": "READMEでは12言語"
          },
          {
            "項目": "最終更新",
            "GameStringer": "1.17.0は2026年8月17日、リポジトリは12月19日"
          }
        ],
        "note": "「開発者」と付けた数値はREADMEまたは公式サイトの記載で、確認していません。「記載なし」は不明を意味し、非対応という意味ではありません。"
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "GameStringerとは",
        "content": [
          "**GameStringerは、翻訳のないゲームを自分の言語で遊べる状態にする一連の工程をまとめたアプリです。** READMEは、ゲームライブラリのスキャン、ゲームの解析、エンジンの検出、テキスト抽出、AI翻訳、品質チェック、パッチ適用、プレイの順に説明しています。Steam、Epic、GOGなどのストアからインストール済みのゲームを読み込み、パッチ適用の前に必ずバックアップを作ります。",
          "開発者によると、エンジンに応じて3つの経路があります。ファイルベースのパッチ（Unreal の`.locres`、RPG Maker、Ren'Py、Godot、BethesdaやCRIのアーカイブなど）、BepInExと独自のフックDLLによる実行時インジェクション（Unityやテキストが埋め込まれたゲーム）、古いゲーム向けの画面OCRオーバーレイです。Unityゲームでは、READMEによるとGameStringerが[BepInEx](https://github.com/BepInEx/BepInEx)と[XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator)をGitHubのリリースから導入します。",
          "P.T.という別の解析工程が、実行前に難易度、テキスト量、所要時間を見積もり、DRM、アンチチート、Shift-JISやEUC-KRなどの文字コードを検出します。READMEには翻訳メモリ、用語集、文字列ごとの0〜100の品質スコア、自己チェックの2回目の処理も記載されています。",
          "READMEによると、アプリのUIは日本語、韓国語、中国語、ドイツ語、フランス語、スペイン語、ポルトガル語を含む12言語で使えます。日本語や韓国語のゲームでは、READMEが挙げる文字コード検出（Shift-JIS、EUC-KR）や、敬語、ふりがな（ruby/furigana）といったCJK向けの扱いが関係します。開発者は1人で、READMEによると単独で開発しているため、更新の間隔は一定でない場合があります。"
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "使い始める",
        "content": [
          "**手順は、インストーラー、プロバイダーの選択、ゲームごとの1クリックです。** READMEとユーザーガイドに沿っています。"
        ],
        "numberedItems": [
          {
            "title": "アプリをインストールする",
            "whyItMatters": "GitHub Releasesから自分のOS用インストーラーをダウンロードして実行します。開発者によると、Windowsでは初回起動時にSmartScreenの警告が出ることがあります。"
          },
          {
            "title": "AIプロバイダーを選ぶ",
            "whyItMatters": "端末上で翻訳するなら先にOllamaまたはLM Studioを入れます。クラウドプロバイダーを使うなら、設定で自分のAPIキーを追加します。"
          },
          {
            "title": "ゲームを選ぶ",
            "whyItMatters": "ライブラリがストアのインストール済みゲームを読み込みます。任意のP.T.解析で、翻訳前にエンジン、難易度、DRMを確認できます。"
          },
          {
            "title": "「String it!」をクリックする",
            "whyItMatters": "バックアップ後に、スキャン、抽出、翻訳、パッチ適用を行います。READMEによるとワンクリックで元に戻せます。シングルプレイゲームだけで使ってください。"
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama、LM Studio、クラウドプロバイダー",
        "content": [
          "**READMEは20以上のAIプロバイダーを挙げています。OllamaとLM Studioはお使いのPC上で動き、OpenAI、Claude、Gemini、DeepSeek、DeepL、Groq、Mistralなどはクラウドサービスです。** ユーザーガイドには「Offline Translator」のページ（「Fully local translation with Ollama」）があり、データはPCの外に出ないと書かれています。v1.17.0のリリースノートには、ローカルまたはオンラインを選ぶ全体設定と、ゲームごとの上書きが記載されています。",
          "READMEがOllama経路で挙げるモデルには、TranslateGemma、HY-MT1.5、Qwen 3、Gemma 4などがあります。端末上のAIの目安としてRAM 8 GB以上を示し、サイドバーにOllamaの状態を緑または赤の点で表示します。Ollama自体は別のプログラムです。[Ollamaレビュー](/ja/power-local-llm/ollama-review)と[LM Studioレビュー](/ja/power-local-llm/lm-studio-review)をご覧ください。",
          "READMEはまた、ビジョンモデルがゲームのスクリーンショットを見て文脈を補えること（Ollama、OpenAI、Gemini）と、翻訳メモリがOllamaの埋め込みで意味によって照合できることも述べています。クラウドプロバイダーではテキストがそのプロバイダーに送られ、料金や無料枠はそのプロバイダー自身の条件に従います。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "columns": [
          "項目",
          "要件"
        ],
        "rows": [
          {
            "項目": "OS",
            "要件": "Windows 10以降、macOS 10.15以降、Ubuntu 22.04以降かFedora 38以降"
          },
          {
            "項目": "RAM",
            "要件": "4 GB。ローカルAIは8 GB以上"
          },
          {
            "項目": "ディスク",
            "要件": "アプリ用に500 MB"
          }
        ],
        "note": "[README](https://github.com/rouges78/GameStringer#readme)より。Ollamaのモデルには別途ディスク容量とメモリが必要です。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**インストール済みゲームを翻訳。** ライブラリから選び、必要ならP.T.を実行して「String it!」を押します。",
          "**オフラインで使う。** [ユーザーガイド](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md)はOllamaを使うオフライン翻訳を説明しています。",
          "**レトロゲーム。** READMEは古いタイトル向けのOCRオーバーレイを挙げています（Windowsのみ）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Ollamaが起動していない。** ガイドはサイドバーの緑の点と導入済みモデルの確認を勧めています。",
          "**翻訳が表示されない。** ゲームを完全に再起動し、ファイルの書き込み権限を確認します。",
          "**パッチ後に落ちる。** 「Restore Backup」で戻し、Steamでファイルを検証します。",
          "**オンラインゲームへの注入。** READMEはシングルプレイかオフラインのゲームのみとしています。"
        ]
      },
      "safety": {
        "id": "safety",
        "title": "安全性：インジェクション、ウイルス対策、オンラインゲーム",
        "content": [
          "**GameStringerの一部の方式はDLLインジェクションを使い、セキュリティスキャナーはこれを警戒します。** 開発者のANTIVIRUS.mdは、Windows DefenderやSmartScreenがアプリや導入するツール（BepInEx、XUnity.AutoTranslator、独自のgs-hook）を検出することがあり、既知の誤検知だと述べています。さらに、インストーラーのAuthenticode署名は準備中であること、新しいリリースはSmartScreenの評価がゼロから始まること、アプリ内アップデートは同梱の公開鍵で検証されることも書かれています。",
          "開発者によると、ファイルベースのパッチは、バックアップ後にディスク上のゲームファイルを編集するだけで、インジェクションは行いません。インジェクションは、Unityの実行時翻訳、ライブオーバーレイ、メモリスキャナーで使われます。READMEは、BepInExがEAC、BattlEye、Vanguardなどのアンチチートに反応する可能性があると警告し、シングルプレイまたはオフラインのゲームだけで使うよう求めています。LEGAL.mdによると、アンチチートゲートが保護対象のタイトルを検出して操作をブロックまたは制限します。",
          "セーブデータをバックアップし、GitHub Releasesページからのみダウンロードし、開発者が勧めるようにVirusTotalなどでファイルを自分で確認してください。ゲームが更新された場合は、開発者によると、パッチの再適用が必要だとトラッカーが知らせます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、ライセンス、費用",
        "content": [
          "**PCの外に出るものは選んだプロバイダー次第で、アプリ自体にもオンラインの機能があります。** 開発者によると、クラウドプロバイダーは翻訳対象のテキストを受け取ります。ドキュメントによると、コミュニティチャットと翻訳パックを共有するPatch HubはSupabaseのバックエンドを使い、ニュースフィードと更新確認はインターネットを使い、互換性テレメトリとクラッシュレポートはオプトインで既定はオフです。プロバイダーのAPIキーは、READMEのv1.10.2の記載によると、ディスク上の設定ファイルに保存されます。プロジェクトにはプライバシーポリシーがありません。",
          "**ライセンスはsource-availableで、オープンソースではありません。** LICENSEファイル（GameStringer Source Available License v1.1）は、個人・非商用利用、個人利用のための改変、未改変コピーの帰属付き共有を認めています。商用利用、販売、サービスとしての提供、競合製品の作成には書面の許可が必要で、準拠法はイタリア法です。READMEは、OSI承認のオープンソースではないと明記しています。商用やチームで使う前にファイルを読んでください。法的助言ではありません。",
          "**費用。** READMEはGameStringerを無料でsource-availableとし、寄付（Ko-fi、GitHub Sponsors）は期待していないと述べています。公式サイトは、各プロジェクトの最初の500文字列が無料で、大きなプロジェクトには善意に基づく寄付制度を予定していると述べています。クラウドAIプロバイダーの料金は、各社の条件で別途かかります。",
          "**ゲームでの利用。** LEGAL.mdは、利用者が正規のコピーを所有し、翻訳を個人利用にとどめ、元のゲームを必要とするパッチのみを共有し、各ゲームの規約に従うよう求めています。ファンによる翻訳は法的なグレーゾーンと説明しています。これは開発者の記載であり、法的助言ではありません。"
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "トレードオフ：利点と制約",
        "columns": [
          "利点",
          "実際の使用では",
          "制約・注意点"
        ],
        "rows": [
          {
            "利点": "AIプロバイダーを選べる",
            "実際の使用では": "PC上のOllamaやLM Studio、またはクラウドAPIをゲームごとに選べます。",
            "制約・注意点": "クラウドではテキストが送られます。初回の既定は確認できませんでした。"
          },
          {
            "利点": "1つの工程",
            "実際の使用では": "スキャン、抽出、翻訳、パッチ適用を1つのアプリで、バックアップ付きで行います。",
            "制約・注意点": "対応状況はエンジンで異なります。"
          },
          {
            "利点": "ソースコードが公開",
            "実際の使用では": "コードを自分で読み、ビルドできます。",
            "制約・注意点": "オープンソースではなくsource-available。個人利用のみです。"
          },
          {
            "利点": "主要デスクトップ向けインストーラー",
            "実際の使用では": "GitHub Releasesに.exe、.dmg、AppImage、.deb、.rpmがあります。",
            "制約・注意点": "実行時翻訳はWindowsのみ。READMEではWindowsで検証。"
          },
          {
            "利点": "更新が続くリポジトリ",
            "実際の使用では": "2026年7月13日〜8月17日に1.14.0〜1.17.0を公開、12月19日までコミットあり。",
            "制約・注意点": "開発者は1人で、更新が遅れることがあると述べています。"
          },
          {
            "利点": "アンチチートゲート",
            "実際の使用では": "開発者によると、保護対象のオンラインゲームはブロックまたは制限されます。",
            "制約・注意点": "インジェクションはスキャナーやアンチチートに反応し得ます。シングルプレイのみで使ってください。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringerと代替ツールの比較",
        "content": [
          "ディレクトリにはまだ他のゲーム翻訳ツールはありません。近い翻訳ツールを下に示しますが、これらは同じOllamaまたはクラウドの選択でゲーム以外のテキストを翻訳するもので、ゲーム以外の用途の代替にすぎません。"
        ],
        "columns": [
          "アプリ",
          "対応",
          "価格とライセンス",
          "役割",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "GameStringer",
            "対応": "Windows、macOS、Linux",
            "価格とライセンス": "開発者によると無料、source-available",
            "役割": "ビデオゲームの翻訳",
            "主な違い": "エンジン検出、テキスト抽出、ゲームへのパッチ適用"
          },
          {
            "アプリ": "[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)",
            "対応": "Mac、Windows、Linux",
            "価格とライセンス": "無料、AGPL-3.0",
            "役割": "書籍・文書の翻訳",
            "主な違い": "EPUB、TXT、SRTをOllamaまたはクラウドモデルで翻訳"
          },
          {
            "アプリ": "[Lingarr](/ja/power-local-llm/lingarr-review)",
            "対応": "Docker、Linux、Mac",
            "価格とライセンス": "無料、AGPL-3.0",
            "役割": "字幕翻訳",
            "主な違い": "RadarrとSonarrのライブラリと連携"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応": "Mac、Windows、Linux、セルフホスト",
            "価格とライセンス": "無料、AGPL-3.0",
            "役割": "翻訳サーバーとAPI",
            "主な違い": "REST API。エンジンはArgos Translate"
          }
        ],
        "note": "サードパーティアプリの対応環境、価格、機能は頻繁に変わります。決める前に、各プロジェクトの公式ページで最新の内容を確認してください。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "GameStringerが向いている人",
        "items": [
          "**翻訳のないシングルプレイゲームを遊ぶ人。** 開発者によると、自分の言語がないゲームが対象です。",
          "**OllamaやLM Studioを使う人。** READMEは両方を端末上の翻訳の選択肢として説明しています。",
          "**ファン翻訳者。** 共有プロジェクト向けに用語集、翻訳メモリ、パックのハブが説明されています。",
          "**ソースコードを読む人。** コードが公開されているので、動作内容を確認できます。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "GameStringerが向かない人",
        "items": [
          "**商用利用が必要な人。** ライセンスは商用利用に書面の許可を求めています。",
          "**オンラインや対戦ゲームを遊ぶ人。** インジェクションがアンチチートに反応し得るため、開発者はシングルプレイのみを勧めています。",
          "**スキャナーの警告が気になる人。** 開発者は誤検知としていますが、ダウンロードを信頼するかは自分で判断する必要があります。"
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GameStringerはオフラインで使えますか？",
            "a": "ユーザーガイドには、インターネット接続なしでOllamaだけで翻訳するOffline Translatorが記載されており、READMEはLM Studioも端末上の選択肢として挙げています。アプリのインストール、Ollamaモデルのダウンロード、クラウドプロバイダーには接続が必要です。"
          },
          {
            "q": "GameStringerは無料ですか？",
            "a": "READMEは無料でsource-availableとし、公式サイトは各プロジェクトの最初の500文字列が無料で、大きなプロジェクトには善意の寄付制度があるとしています。クラウドAIプロバイダーは別途課金され、商用利用にはライセンス上、書面の許可が必要です。"
          },
          {
            "q": "GameStringerはオープンソースですか？",
            "a": "いいえ。LICENSEはGameStringer Source Available License v1.1で、コードの閲覧とビルドはできますが、利用は個人・非商用に限られます。READMEもOSI承認のオープンソースではないと述べています。GitHubのライセンス欄は「Other」です。"
          },
          {
            "q": "GameStringerは安全ですか？なぜスキャナーが警告するのですか？",
            "a": "開発者は、スキャナーやSmartScreenの警告は既知の誤検知で、実行時翻訳が使うDLLインジェクションと、新しいリリースに評価がないことが原因だと説明しています。GitHub Releasesからのみダウンロードし、VirusTotalなどでファイルを確認してください。"
          },
          {
            "q": "対応しているゲームとエンジンは？",
            "a": "READMEによると、専用パーサーを持つエンジンは12、認識するエンジンは20以上で、Unity、Unreal Engine、Godot、RPG Maker、Ren'Py、Bethesdaのゲーム、CRI Middlewareのタイトルなどが含まれ、エンジンごとの対応レベルが示されています。開発者は実際のゲームでの報告も求めています。公式サイトには互換性のページがあります。"
          },
          {
            "q": "MacとLinuxで動きますか？",
            "a": "アプリ自体は動きます。READMEはmacOS 10.15以降とLinux（Ubuntu 22.04以降、Fedora 38以降）のインストーラーを挙げています。また、実行時翻訳、OCRオーバーレイ、画面キャプチャ、インジェクターは現時点でWindowsのみで、macOSとLinux版にはファイルベースの方式が含まれると述べています。"
          },
          {
            "q": "オンラインゲームやマルチプレイで使えますか？",
            "a": "開発者は使わないよう求めています。インジェクションがEAC、BattlEye、Vanguardなどのアンチチートに反応する可能性があるため、シングルプレイまたはオフラインのゲームだけです。LEGAL.mdは、オンラインゲームで不公平な優位を得る目的の利用も禁じ、アンチチートゲートを説明しています。"
          },
          {
            "q": "GameStringerはインターネットに何を送りますか？",
            "a": "選んだクラウドAIプロバイダーがテキストを受け取ります。ドキュメントには、Supabase上のコミュニティチャットとPatch Hub、ニュースフィード、更新確認、そしてオプトインで既定オフの互換性テレメトリとクラッシュレポートも記載されています。プロジェクトにプライバシーポリシーはありません。"
          },
          {
            "q": "GameStringerのダウンロードと更新の方法は？",
            "a": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases)のページから自分のOS用インストーラーをダウンロードします。開発者によると、他のサイトは認可されていません。更新はアプリ内のTauriアップデーターが行い、開発者によると署名を検証します。2026年12月24日に確認した最新版は1.17.0です。"
          },
          {
            "q": "翻訳の精度はどのくらいですか？",
            "a": "品質は選んだモデルとゲームによります。READMEは実際のゲームでの検証を勧め、文字列ごとの品質スコアを挙げています。まず小さなプロジェクトで試し、バックアップを残してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "GameStringerは、所有しているシングルプレイゲームを翻訳したく、好みのAIプロバイダーを接続できる人に向いています。3つのデスクトップOS向けインストーラー、OllamaとLM Studioの文書化された経路、2026年8月17日のバージョン1.17.0、12月19日までのコミットがあります（2026年12月24日確認）。",
          "注意点はライセンスと安全性です。ライセンスはsource-availableで個人利用に限られ、インジェクション方式は開発者が誤検知とするスキャナー警告を招き、実行時機能はWindowsのみです。まず小さなシングルプレイゲームでバックアップを取って試してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GameStringer公式サイト](https://gamestringer.ai) — 製品ページ、FAQ、プロバイダー表、フッターのリンク。",
          "[GitHubリポジトリ](https://github.com/rouges78/GameStringer) — 1.17.0のREADME、コミット履歴、リポジトリ情報。",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — 1.14.0〜1.17.0の日付とインストーラーファイル。",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1。",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — 法的な立場と許容される利用。",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — スキャナー警告についての開発者の説明。",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — 海賊版対策ポリシー。",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — オプトインの互換性テレメトリ。",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — オプトインのクラッシュレポート。",
          "[ユーザーガイド](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — 手順、プロバイダー、Offline Translator。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — GameStringerが端末上の翻訳用に紹介している実行環境。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — READMEにある端末上のもう1つの選択肢。",
          "[TranslateBooksWithLLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review) — Ollamaやクラウドモデルで書籍をまるごと翻訳。",
          "[Lingarrレビュー](/ja/power-local-llm/lingarr-review) — Ollamaやクラウドサービスによる字幕翻訳。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — セルフホストの翻訳サーバーとAPI。",
          "[Local LLM Software Directory全体](/ja/directory) — 全プラットフォームのローカルAIツールを集めた、より広いディレクトリ。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-zh.webp",
    "title": "GameStringer点评：AI 游戏翻译应用",
    "seoTitle": "GameStringer点评：AI 游戏翻译应用",
    "intro": "GameStringer 是适用于 Windows、macOS 和 Linux 的桌面应用，用 AI 翻译电子游戏：它检测游戏引擎、提取文本，交给你选定的 AI 服务商翻译，再把结果以补丁形式写回游戏。据开发者介绍，服务商可以是你自己电脑上的 Ollama 或 LM Studio，也可以是 OpenAI、Claude、Gemini、DeepL 等 20 多个云服务之一，因此哪些数据离开你的电脑取决于你的选择。代码公开，但采用仅限个人、非商业使用的 source-available 许可。本点评汇总官网、GitHub 仓库、发布说明和文档的说法，说明安装与杀毒软件警告涉及什么，以及哪些内容仍未核实。",
    "metaDescription": "GameStringer 用电脑上的 Ollama、LM Studio 或云端 AI 翻译游戏，并把译文写回游戏。source-available，限个人使用。",
    "twitterDescription": "GameStringer：在 Windows、macOS、Linux 上用本地模型或云端 AI 翻译游戏。服务商、许可、隐私与替代品。",
    "audience": "想把自己拥有的单人游戏翻译成本国语言、并愿意自行接入 AI 服务商的玩家——涵盖安装、服务商、安全、许可、隐私与替代品。",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "gamestringer 点评",
      "gamestringer 下载",
      "ai 游戏翻译",
      "用 ai 翻译电子游戏",
      "gamestringer ollama",
      "unity unreal 游戏翻译工具",
      "gamestringer 安全吗",
      "gamestringer 许可",
      "gamestringer mac linux",
      "游戏翻译补丁工具"
    ],
    "current_hardware_mentioned": [
      "Windows 电脑",
      "Mac",
      "Linux",
      "运行 Ollama 模型的 GPU（可选）"
    ],
    "leadAnswerBlock": "**GameStringer 能翻译电子游戏并把译文写回游戏，可使用你自己电脑上的 Ollama 或 LM Studio，或你选择的云端服务商。** 据开发者介绍，写入前会先备份；1.17.0 版发布于 2026 年 8 月 17 日，主分支最近一次更改在 2026 年 12 月 19 日。",
    "quickAnswerTop": {
      "zh": {
        "question": "GameStringer 的 AI 会在我自己的电脑上运行吗？",
        "answer": "你选择的话可以：开发者文档介绍了使用 Ollama 的离线翻译器，并称数据不会离开电脑，README 还把 LM Studio 列为第二个选项。同一份 README 列出 20 多个云服务商，它们会收到文本，通常需要你自己的 API 密钥；一项设置在两者之间选择，并可按游戏覆盖。以上是开发者自己的说明。",
        "bullets": [
          "这是带安装程序的桌面应用：GitHub Releases 提供 Windows（.exe、.msi、便携 zip）、macOS（Intel 和 Apple Silicon 的 .dmg）和 Linux（AppImage、.deb、.rpm）。",
          "据 README，它检测游戏引擎、提取并翻译文本，先备份再以补丁写回；12 种引擎有专用解析器，识别 20 多种引擎。",
          "许可是 source-available 而非开源：LICENSE 文件允许个人和非商业使用，商业使用需书面许可。",
          "开发者称该应用免费；官网称每个项目的前 500 条字符串免费，并提到更大项目采用基于自愿的捐赠制度。",
          "据 README，运行时翻译（游戏内 hook 和 OCR 叠加层）仅限 Windows，开发者称扫描软件可能误报。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 GameStringer",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer 概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "GameStringer 是什么",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "如何开始",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama、LM Studio 与云端服务商",
        "anchor": "providers"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "安全：注入、杀毒软件与在线游戏",
        "anchor": "safety"
      },
      {
        "label": "隐私、许可与费用",
        "anchor": "privacy"
      },
      {
        "label": "取舍：优点与局限",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer 与替代品对比",
        "anchor": "vs-alternatives"
      },
      {
        "label": "适合使用 GameStringer 的人",
        "anchor": "who-should-use"
      },
      {
        "label": "不适合使用 GameStringer 的人",
        "anchor": "who-should-not-use"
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
        "label": "资料来源",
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
            "text": "GameStringer 是一款桌面应用，用你选定的 AI 服务商翻译电子游戏；据开发者介绍，可以是你电脑上的 Ollama 或 LM Studio，也可以是云服务。"
          },
          {
            "type": "plain-terms",
            "text": "可以把它看作一键游戏翻译器：找到游戏文本，发给你选的 AI，再把译文写回游戏，写入前先备份。"
          }
        ],
        "items": [
          "AI 路径：开发者介绍了你自己电脑上的 Ollama 和 LM Studio，以及 20 多个云服务商；选云服务商时，文本会发给该服务商。",
          "许可与项目：GameStringer Source Available License v1.1（不是开源），GitHub 上由一位开发者维护，星标 149。",
          "安装：GitHub Releases 提供 Windows、macOS 和 Linux 安装程序；开发者称 Windows 上的扫描软件警告是误报。",
          "维护：1.17.0 版标注日期为 2026 年 8 月 17 日（[GitHub Releases](https://github.com/rouges78/GameStringer/releases)，2026 年 12 月 24 日读取），仓库最近一次更改在 2026 年 12 月 19 日。",
          "局限：未找到翻译质量基准，运行时功能仅限 Windows，项目也没有隐私政策页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：本评测依据官网、GitHub 仓库和文档。"
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "获取 GameStringer",
        "content": [
          "**GameStringer 像普通桌面程序一样安装：从 GitHub Releases 下载适合你系统的文件并运行。** 开发者建议只从 Releases 页面或应用内更新器下载。"
        ],
        "columns": [
          "平台",
          "获取方式"
        ],
        "rows": [
          {
            "平台": "Windows",
            "获取方式": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .exe 安装程序、.msi 或便携 zip"
          },
          {
            "平台": "macOS",
            "获取方式": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — 适用于 Intel 和 Apple Silicon 的 .dmg"
          },
          {
            "平台": "Linux",
            "获取方式": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage、.deb 或 .rpm"
          },
          {
            "平台": "官网",
            "获取方式": "[gamestringer.ai](https://gamestringer.ai) — 产品页、FAQ 和法律说明"
          },
          {
            "平台": "源代码",
            "获取方式": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — source-available 许可"
          },
          {
            "平台": "杀毒软件说明",
            "获取方式": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — 开发者对警告的解释"
          },
          {
            "平台": "法律说明",
            "获取方式": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — 可接受的使用方式与下架联系方式"
          }
        ],
        "note": "当前版本 **1.17.0**，发布于 2026 年 8 月 17 日（[GitHub Releases](https://github.com/rouges78/GameStringer/releases)，2026 年 12 月 24 日读取）；仓库最近一次更改在 2026 年 12 月 19 日。README 列出 Windows 10 及以上、macOS 10.15 及以上和 Linux（Ubuntu 22.04 及以上、Fedora 38 及以上），内存 4 GB（设备端 AI 需 8 GB 以上），磁盘 500 MB。官网默认是意大利语，没有按语言划分的页面。项目没有隐私政策页面。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer 概览",
        "columns": [
          "属性",
          "GameStringer"
        ],
        "rows": [
          {
            "属性": "平台",
            "GameStringer": "Windows、macOS、Linux；运行时功能仅限 Windows"
          },
          {
            "属性": "价格",
            "GameStringer": "开发者称免费；欢迎捐赠"
          },
          {
            "属性": "许可",
            "GameStringer": "Source-available v1.1；仅限个人使用"
          },
          {
            "属性": "AI 服务商",
            "GameStringer": "Ollama、LM Studio 与 20+ 云服务（开发者）"
          },
          {
            "属性": "运行位置",
            "GameStringer": "自选：你的电脑（Ollama/LM Studio）或云端 API"
          },
          {
            "属性": "引擎",
            "GameStringer": "12 种专用解析器，识别 20+（开发者）"
          },
          {
            "属性": "安装",
            "GameStringer": "安装程序、便携 zip、.dmg、AppImage、.deb、.rpm"
          },
          {
            "属性": "扫描软件警告",
            "GameStringer": "开发者称为误报"
          },
          {
            "属性": "遥测",
            "GameStringer": "需主动开启，默认关闭（开发者文档）"
          },
          {
            "属性": "界面语言",
            "GameStringer": "README 称 12 种"
          },
          {
            "属性": "最近更新",
            "GameStringer": "1.17.0 于 2026 年 8 月 17 日；仓库 12 月 19 日"
          }
        ],
        "note": "标注“开发者”的数据来自 README 或官网，未经核实。“未说明”表示未知，而不是不支持。"
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "GameStringer 是什么",
        "content": [
          "**GameStringer 是一条流水线，把没有译文的游戏变成你的语言版本。** README 把步骤描述为：扫描游戏库、分析游戏、检测引擎、提取文本、用 AI 翻译、质量检查、写回补丁、开始游玩。它从 Steam、Epic、GOG 等商店读取已安装的游戏，并在打补丁前总会先备份。",
          "据开发者介绍，按引擎不同有三条路径：基于文件的补丁（例如 Unreal 的 `.locres`、RPG Maker、Ren'Py、Godot，以及 Bethesda 和 CRI 的归档），通过 BepInEx 和自带 hook DLL 的运行时注入（Unity 以及文本写死在程序里的游戏），以及面向老游戏的屏幕 OCR 叠加层。对于 Unity 游戏，据 README，GameStringer 会从 GitHub 发布页安装 [BepInEx](https://github.com/BepInEx/BepInEx) 和 [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator)。",
          "一个名为 P.T. 的独立分析步骤会在运行前估算难度、文本量和耗时，并检测 DRM、反作弊和 Shift-JIS、EUC-KR 等文本编码。README 还介绍了翻译记忆库、术语表、每条字符串 0 到 100 的质量评分，以及自检的第二遍处理。",
          "据 README，应用界面提供 12 种语言，包括日语、韩语、中文、德语、法语、西班牙语和葡萄牙语。开发者是一个人，README 称由他独自开发，因此更新可能不均匀。"
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "如何开始",
        "content": [
          "**设置过程是：一个安装程序、选一个服务商、每个游戏点一下。** 步骤依据 README 和用户指南。"
        ],
        "numberedItems": [
          {
            "title": "安装应用",
            "whyItMatters": "从 GitHub Releases 下载适合你系统的安装程序并运行；据开发者介绍，Windows 首次启动时可能出现 SmartScreen 警告。"
          },
          {
            "title": "选择 AI 服务商",
            "whyItMatters": "想在设备上翻译，先安装 Ollama 或 LM Studio；使用云服务商则在设置中填入你自己的 API 密钥。"
          },
          {
            "title": "选择游戏",
            "whyItMatters": "游戏库会读取商店里已安装的游戏；可选的 P.T. 分析会在翻译前显示引擎、难度和 DRM。"
          },
          {
            "title": "点击 String it!",
            "whyItMatters": "应用在备份后扫描、提取、翻译并打补丁；README 称可一键还原。请只用于单人游戏。"
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama、LM Studio 与云端服务商",
        "content": [
          "**README 列出 20 多个 AI 服务商：Ollama 和 LM Studio 在你自己的电脑上运行，OpenAI、Claude、Gemini、DeepSeek、DeepL、Groq、Mistral 等是云服务。** 用户指南描述了“Offline Translator”页面（“Fully local translation with Ollama”），并称数据不会离开电脑。v1.17.0 的发布说明描述了一个“本地或在线”的全局设置，并可按游戏覆盖。",
          "对于 Ollama 路径，README 点名的模型包括 TranslateGemma、HY-MT1.5、Qwen 3 和 Gemma 4。它给出设备端 AI 的参考配置为 8 GB 以上内存，并在侧边栏用绿点或红点显示 Ollama 状态。Ollama 本身是另一个程序，参见 [Ollama 点评](/zh/power-local-llm/ollama-review)和 [LM Studio 点评](/zh/power-local-llm/lm-studio-review)。",
          "README 还说，视觉模型可以查看游戏截图来补充上下文（使用 Ollama、OpenAI 或 Gemini），翻译记忆库可以通过 Ollama 嵌入按语义匹配。使用云服务商时，文本发送给该服务商，费用或免费额度按其自身条款处理。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "columns": [
          "项目",
          "要求"
        ],
        "rows": [
          {
            "项目": "系统",
            "要求": "Windows 10+、macOS 10.15+、Ubuntu 22.04+ 或 Fedora 38+"
          },
          {
            "项目": "内存",
            "要求": "4 GB；本地 AI 需 8 GB 以上"
          },
          {
            "项目": "磁盘",
            "要求": "应用本身 500 MB"
          }
        ],
        "note": "据 [README](https://github.com/rouges78/GameStringer#readme)。Ollama 模型另需磁盘空间和内存。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**翻译已安装的游戏。** 从游戏库中选择，可先运行 P.T.，再点击 “String it!”。",
          "**离线使用。** [用户指南](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md)介绍了基于 Ollama 的离线翻译器。",
          "**复古游戏。** README 提到用于老游戏的 OCR 叠加层（仅 Windows）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Ollama 未运行。** 指南建议查看侧边栏的绿点和已安装模型。",
          "**译文没有显示。** 指南建议彻底重启游戏并检查文件写入权限。",
          "**打补丁后崩溃。** 使用 “Restore Backup”，再在 Steam 中校验游戏文件。",
          "**在在线游戏上注入。** README 要求仅用于单机或离线游戏。"
        ]
      },
      "safety": {
        "id": "safety",
        "title": "安全：注入、杀毒软件与在线游戏",
        "content": [
          "**GameStringer 的部分方式使用 DLL 注入，安全扫描软件对此很警惕。** 开发者的 ANTIVIRUS.md 称，Windows Defender 或 SmartScreen 可能标记该应用或它安装的工具（BepInEx、XUnity.AutoTranslator、自带的 gs-hook），并称这是已知的误报。文件还说，安装程序的 Authenticode 签名仍在准备中，每个新版本一开始都没有 SmartScreen 信誉，应用内更新会用内置公钥校验。",
          "据开发者介绍，基于文件的补丁在备份后直接修改磁盘上的游戏文件，不做注入。注入用于 Unity 的运行时翻译、实时叠加层和一个内存扫描器。README 警告 BepInEx 可能触发 EAC、BattlEye、Vanguard 等反作弊系统，并要求只用于单人或离线游戏；据 LEGAL.md，反作弊闸门会检测受保护的游戏并阻止或限制操作。",
          "请备份存档，只从 GitHub Releases 页面下载，并按开发者的建议用 VirusTotal 等工具自行检查文件。游戏更新后，据开发者介绍，跟踪功能会提示需要重新应用补丁。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、许可与费用",
        "content": [
          "**离开你电脑的内容取决于所选服务商，而且应用本身还有联网的部分。** 据开发者介绍，云服务商会收到待翻译的文本。据文档，社区聊天和用于分享翻译包的 Patch Hub 使用 Supabase 后端，新闻源和更新检查会联网，兼容性遥测和崩溃报告需要主动开启、默认关闭。据 README 中 v1.10.2 的说明，服务商的 API 密钥保存在磁盘上的设置文件中。项目没有隐私政策页面。",
          "**许可是 source-available，不是开源。** LICENSE 文件（GameStringer Source Available License v1.1）允许个人和非商业使用、为个人使用而修改，以及署名分享未修改的副本。商业使用、销售、作为服务提供或制作竞争产品需要书面许可，适用意大利法律。README 明确说该项目不是经 OSI 批准的开源软件。商业或团队使用前请先阅读该文件；这不是法律建议。",
          "**费用。** README 称 GameStringer 免费且 source-available，并说从不期待咖啡式捐赠（Ko-fi、GitHub Sponsors）。官网称每个项目的前 500 条字符串免费，并计划为更大的项目采用基于自愿的捐赠制度。云端 AI 服务商按各自条款另行收费。",
          "**用于游戏。** LEGAL.md 称用户必须拥有合法副本，翻译仅供个人使用，只分享需要原版游戏才能应用的补丁，并遵守各游戏的条款；它把粉丝翻译描述为法律灰色地带。这些是开发者的说法，不构成法律建议。"
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "取舍：优点与局限",
        "columns": [
          "优点",
          "实际使用中意味着什么",
          "局限 / 注意事项"
        ],
        "rows": [
          {
            "优点": "可选 AI 服务商",
            "实际使用中意味着什么": "按游戏选择电脑上的 Ollama 或 LM Studio，或云端 API。",
            "局限 / 注意事项": "云服务商会收到文本；未找到首次运行的默认值。"
          },
          {
            "优点": "一条流水线",
            "实际使用中意味着什么": "在一个应用里完成扫描、提取、翻译和打补丁，并有备份。",
            "局限 / 注意事项": "各引擎的覆盖程度不同。"
          },
          {
            "优点": "源代码公开",
            "实际使用中意味着什么": "你可以自己阅读并编译代码。",
            "局限 / 注意事项": "Source-available，不是开源；仅限个人使用。"
          },
          {
            "优点": "各桌面系统都有安装程序",
            "实际使用中意味着什么": "GitHub Releases 提供 .exe、.dmg、AppImage、.deb 和 .rpm。",
            "局限 / 注意事项": "运行时翻译仅限 Windows；README 称在 Windows 上测试。"
          },
          {
            "优点": "仓库较活跃",
            "实际使用中意味着什么": "2026 年 7 月 13 日至 8 月 17 日发布 1.14.0 至 1.17.0；提交持续到 12 月 19 日。",
            "局限 / 注意事项": "只有一位开发者，他表示更新可能较慢。"
          },
          {
            "优点": "反作弊闸门",
            "实际使用中意味着什么": "据开发者介绍，受保护的在线游戏会被阻止或限制。",
            "局限 / 注意事项": "注入仍可能触发扫描软件和反作弊；仅用于单人游戏。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer 与替代品对比",
        "content": [
          "目录中还没有其他游戏翻译工具。下面列出最接近的翻译工具：它们翻译其他类型的文本，同样可在 Ollama 与云端之间选择，因此只是游戏之外内容的替代品。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格与许可",
          "定位",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "GameStringer",
            "平台": "Windows、macOS、Linux",
            "价格与许可": "开发者称免费，source-available",
            "定位": "电子游戏翻译",
            "主要区别": "引擎检测、文本提取和游戏打补丁"
          },
          {
            "应用": "[TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)",
            "平台": "Mac、Windows、Linux",
            "价格与许可": "免费，AGPL-3.0",
            "定位": "书籍与文档翻译",
            "主要区别": "用 Ollama 或云端模型处理 EPUB、TXT、SRT"
          },
          {
            "应用": "[Lingarr](/zh/power-local-llm/lingarr-review)",
            "平台": "Docker、Linux、Mac",
            "价格与许可": "免费，AGPL-3.0",
            "定位": "字幕翻译",
            "主要区别": "配合 Radarr 和 Sonarr 媒体库使用"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "Mac、Windows、Linux、自托管",
            "价格与许可": "免费，AGPL-3.0",
            "定位": "翻译服务器与 API",
            "主要区别": "REST API；引擎是 Argos Translate"
          }
        ],
        "note": "第三方应用的平台、价格和功能信息变化频繁。决定之前，请到各项目官方页面核实最新情况。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合使用 GameStringer 的人",
        "items": [
          "**玩没有译文的单人游戏的玩家。** 据开发者介绍，应用面向没有你所用语言的游戏。",
          "**Ollama 或 LM Studio 用户。** README 把两者都列为设备端翻译选项。",
          "**粉丝翻译者。** 针对共享项目，文档介绍了术语表、翻译记忆库和补丁包中心。",
          "**会读源代码的人。** 代码公开，你可以检查运行的内容。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "不适合使用 GameStringer 的人",
        "items": [
          "**需要商业使用的人。** 许可要求商业使用须有书面许可。",
          "**玩在线或竞技游戏的玩家。** 注入可能触发反作弊，开发者要求只用于单人游戏。",
          "**对扫描软件警告不放心的人。** 开发者称是误报，但是否信任这个下载需要你自己判断。"
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "GameStringer 可以离线使用吗？",
            "a": "用户指南介绍了无需联网、完全用 Ollama 翻译的 Offline Translator，README 也把 LM Studio 列为另一个设备端选项。安装应用、下载 Ollama 模型和使用云服务商都需要联网。"
          },
          {
            "q": "GameStringer 免费吗？",
            "a": "README 称其免费且 source-available，官网称每个项目的前 500 条字符串免费，更大的项目采用基于自愿的捐赠制度。云端 AI 服务商另行收费，而按许可，商业使用需要书面许可。"
          },
          {
            "q": "GameStringer 是开源的吗？",
            "a": "不是。它的 LICENSE 是 GameStringer Source Available License v1.1，允许阅读和编译代码，但把使用限制在个人和非商业用途；README 本身也说它不是经 OSI 批准的开源软件。GitHub 的许可字段显示“Other”。"
          },
          {
            "q": "GameStringer 安全吗？为什么扫描软件会标记它？",
            "a": "开发者称扫描软件和 SmartScreen 的警告是已知误报，原因是运行时翻译使用的 DLL 注入，以及新版本没有信誉记录。只从 GitHub Releases 下载，并用 VirusTotal 等工具检查文件。"
          },
          {
            "q": "支持哪些游戏和引擎？",
            "a": "据 README，12 种引擎有专用解析器，识别 20 多种，包括 Unity、Unreal Engine、Godot、RPG Maker、Ren'Py、Bethesda 游戏和 CRI Middleware 作品，并给出各引擎的支持程度。开发者还请用户反馈真实游戏的结果。官网有兼容性页面。"
          },
          {
            "q": "能在 Mac 和 Linux 上运行吗？",
            "a": "应用本身可以：README 列出 macOS 10.15 及以上和 Linux（Ubuntu 22.04 及以上、Fedora 38 及以上）的安装程序。它同时说明，运行时翻译、OCR 叠加层、屏幕捕获和注入器目前仅限 Windows，macOS 和 Linux 版本包含基于文件的方式。"
          },
          {
            "q": "可以用于在线或多人游戏吗？",
            "a": "开发者的答案是不可以：只用于单人或离线游戏，因为注入可能触发 EAC、BattlEye、Vanguard 等反作弊系统。LEGAL.md 还禁止用它在在线游戏中获取不公平优势，并介绍了反作弊闸门。"
          },
          {
            "q": "GameStringer 会通过互联网发送什么？",
            "a": "你选择的云端 AI 服务商会收到文本。文档还介绍了基于 Supabase 的社区聊天和 Patch Hub、新闻源、更新检查，以及需主动开启、默认关闭的兼容性遥测和崩溃报告。项目没有隐私政策。"
          },
          {
            "q": "如何下载和更新 GameStringer？",
            "a": "从 [GitHub Releases](https://github.com/rouges78/GameStringer/releases) 页面下载适合你系统的安装程序；据开发者介绍，没有其他网站获得授权。更新由应用内的 Tauri 更新器提供，开发者称它会校验签名。2026 年 12 月 24 日读到的最新版本是 1.17.0。"
          },
          {
            "q": "翻译的准确度如何？",
            "a": "质量取决于你选的模型和具体游戏：README 建议在真实游戏上测试，并提到每条字符串的质量评分。请先从小项目开始，并保留备份。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "GameStringer 适合想翻译自己拥有的单人游戏、并愿意接入自选 AI 服务商的玩家。它提供三个桌面系统的安装程序、有文档说明的 Ollama 和 LM Studio 路径、2026 年 8 月 17 日的 1.17.0 版，以及持续到 2026 年 12 月 19 日的提交（2026 年 12 月 24 日读取）。",
          "需要注意的是许可和安全：许可是 source-available 且仅限个人使用，注入方式会引发开发者称为误报的扫描软件警告，运行时功能仅限 Windows。请先在一款小型单人游戏上带备份试用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[GameStringer 官网](https://gamestringer.ai) — 产品页、FAQ、服务商表格和页脚链接。",
          "[GitHub 仓库](https://github.com/rouges78/GameStringer) — 1.17.0 的 README、提交历史和仓库数据。",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — 1.14.0 至 1.17.0 的日期和安装文件。",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1。",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — 法律立场与可接受的使用。",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — 开发者对扫描软件警告的解释。",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — 反盗版政策。",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — 需主动开启的兼容性遥测。",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — 需主动开启的崩溃报告。",
          "[用户指南](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — 工作流程、服务商和 Offline Translator。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 点评](/zh/power-local-llm/ollama-review) — GameStringer 用于设备端翻译的运行环境。",
          "[LM Studio 点评](/zh/power-local-llm/lm-studio-review) — README 中的第二个设备端选项。",
          "[TranslateBooksWithLLMs 点评](/zh/power-local-llm/translate-books-with-llms-review) — 用 Ollama 或云端模型翻译整本书。",
          "[Lingarr 点评](/zh/power-local-llm/lingarr-review) — 用 Ollama 或云服务翻译字幕。",
          "[LibreTranslate 点评](/zh/power-local-llm/libretranslate-review) — 自托管的翻译服务器与 API。",
          "[完整本地 LLM 软件目录](/zh/directory) — 涵盖各平台本地 AI 工具的更广泛目录。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-ar.webp",
    "title": "مراجعة GameStringer: مترجم ألعاب بالذكاء الاصطناعي",
    "seoTitle": "مراجعة GameStringer: مترجم ألعاب بالذكاء الاصطناعي",
    "intro": "GameStringer تطبيق سطح مكتب لأنظمة Windows وmacOS وLinux يترجم ألعاب الفيديو بالذكاء الاصطناعي: يكتشف محرك اللعبة ويستخرج النص ويترجمه عبر مزود ذكاء اصطناعي تختاره، ثم يعيد النتيجة إلى اللعبة على شكل تحديث (patch). بحسب مطوّره، قد يكون المزود Ollama أو LM Studio على جهازك أو أحد أكثر من 20 خدمة سحابية مثل OpenAI وClaude وGemini وDeepL، لذلك يتوقف ما يغادر جهازك على اختيارك. الشيفرة منشورة علنًا بترخيص source-available يغطي الاستخدام الشخصي غير التجاري. تلخّص هذه المراجعة ما يقوله الموقع ومستودع GitHub وملاحظات الإصدار والوثائق، وما يتضمنه التثبيت وتحذيرات مضادات الفيروسات، وما يبقى دون تحقق.",
    "metaDescription": "يترجم GameStringer الألعاب عبر Ollama أو LM Studio على جهازك أو بذكاء سحابي، ثم يعيد النص إلى اللعبة. source-available للاستخدام الشخصي.",
    "twitterDescription": "GameStringer: ترجم ألعاب الفيديو بنموذج محلي أو سحابي على Windows وmacOS وLinux. المزودون والترخيص والخصوصية.",
    "audience": "اللاعبون الذين يريدون ترجمة لعبة فردية يملكونها إلى لغتهم ومستعدون لربط مزود ذكاء اصطناعي — يغطي التثبيت والمزودين والأمان والترخيص والخصوصية والبدائل.",
    "readTime": "9 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "مراجعة gamestringer",
      "تحميل gamestringer",
      "ترجمة الألعاب بالذكاء الاصطناعي",
      "ترجمة ألعاب الفيديو",
      "gamestringer ollama",
      "ترجمة ألعاب unity unreal",
      "هل gamestringer آمن",
      "ترخيص gamestringer",
      "gamestringer mac linux",
      "أداة تحديث ترجمة الألعاب"
    ],
    "current_hardware_mentioned": [
      "حاسوب Windows",
      "Mac",
      "Linux",
      "GPU لنماذج Ollama (اختياري)"
    ],
    "leadAnswerBlock": "**‏يترجم GameStringer ألعاب الفيديو ويعيد الترجمة إلى اللعبة، باستخدام Ollama أو LM Studio على جهازك أو مزوّد سحابي تختاره.** وبحسب المطوّر يُنشئ نسخة احتياطية أولًا؛ صدر الإصدار 1.17.0 في 17 أغسطس 2026، وآخر تغيير في الفرع الرئيسي كان في 19 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل الذكاء الاصطناعي في GameStringer على جهازي؟",
        "answer": "يمكنه ذلك إن اخترتَ هذا: يوثّق المطوّر مترجمًا يعمل دون اتصال عبر Ollama ويقول إن البيانات لا تغادر الجهاز، ويذكر ملف README برنامج LM Studio خيارًا ثانيًا. ويسرد الملف نفسه أكثر من 20 مزودًا سحابيًا يتلقون النص وتلزمك عادةً مفاتيح API الخاصة بك، ويختار إعدادٌ بين الطريقتين مع إمكانية التخصيص لكل لعبة. هذا وصف المطوّر نفسه.",
        "bullets": [
          "تطبيق سطح مكتب بمثبّت: Windows (.exe و.msi وملف zip محمول) وmacOS (ملف .dmg لـ Intel وApple Silicon) وLinux (AppImage و.deb و.rpm) عبر GitHub Releases.",
          "بحسب README يكتشف محرك اللعبة ويستخرج النص ويترجمه ويعيده كتحديث بعد نسخة احتياطية؛ لـ 12 محركًا محلّل مخصص، ويتعرف على أكثر من 20.",
          "الترخيص source-available وليس مفتوح المصدر: يسمح ملف LICENSE بالاستخدام الشخصي وغير التجاري ويشترط إذنًا كتابيًا للاستخدام التجاري.",
          "يصف المطوّر التطبيق بأنه مجاني؛ ويقول الموقع إن أول 500 سلسلة نصية في كل مشروع مجانية، ويذكر نظام تبرعات قائمًا على الثقة للمشاريع الأكبر.",
          "الترجمة أثناء التشغيل (hook داخل اللعبة وطبقة OCR) تعمل على Windows فقط بحسب README، ويقول المطوّر إن الماسحات قد تبلّغ عنها خطأً."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على GameStringer",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer في لمحة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو GameStringer",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama وLM Studio ومزودو السحابة",
        "anchor": "providers"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
        "label": "الأمان: الحقن ومضادات الفيروسات والألعاب عبر الإنترنت",
        "anchor": "safety"
      },
      {
        "label": "الخصوصية والترخيص والتكلفة",
        "anchor": "privacy"
      },
      {
        "label": "المفاضلات: المزايا والقيود",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer مقابل البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "من ينبغي أن يستخدم GameStringer",
        "anchor": "who-should-use"
      },
      {
        "label": "من لا ينبغي أن يستخدم GameStringer",
        "anchor": "who-should-not-use"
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
            "text": "GameStringer تطبيق سطح مكتب يترجم ألعاب الفيديو عبر مزود ذكاء اصطناعي تختاره، وقد يكون بحسب مطوّره Ollama أو LM Studio على جهازك أو خدمة سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تخيّل مترجم ألعاب بنقرة واحدة: يعثر على نص اللعبة ويرسله إلى الذكاء الاصطناعي الذي اخترته ثم يكتب الترجمة في اللعبة، بعد نسخة احتياطية."
          }
        ],
        "items": [
          "مسار الذكاء الاصطناعي: يوثّق المطوّر Ollama وLM Studio على جهازك وأكثر من 20 مزودًا سحابيًا؛ ومع المزود السحابي يذهب النص إليه.",
          "الترخيص والمشروع: GameStringer Source Available License v1.1 (ليس مفتوح المصدر)، شيفرة مطوّر واحد على GitHub، وعدد نجومها 149.",
          "التثبيت: مثبّتات لأنظمة Windows وmacOS وLinux على GitHub Releases؛ ويقول المطوّر إن تحذيرات الماسحات على Windows إنذارات كاذبة.",
          "الصيانة: الإصدار 1.17.0 مؤرَّخ في 17 أغسطس 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases)، قُرئ في 24 ديسمبر 2026)، وآخر تغيير في المستودع في 19 ديسمبر 2026.",
          "الحدود: لم يُعثر على مقياس لجودة الترجمة، وميزات وقت التشغيل على Windows فقط، ولا صفحة سياسة خصوصية للمشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى الموقع ومستودع GitHub والوثائق."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "الحصول على GameStringer",
        "content": [
          "**يُثبَّت GameStringer مثل أي برنامج سطح مكتب عادي: نزّل الملف المناسب لنظامك من GitHub Releases ثم شغّله.** ينصح المطوّر بالتنزيل من صفحة Releases أو عبر محدّث التطبيق فقط."
        ],
        "columns": [
          "المنصة",
          "مصدر الحصول"
        ],
        "rows": [
          {
            "المنصة": "Windows",
            "مصدر الحصول": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — مثبّت .exe أو .msi أو ملف zip محمول"
          },
          {
            "المنصة": "macOS",
            "مصدر الحصول": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — ملف .dmg لـ Intel وApple Silicon"
          },
          {
            "المنصة": "Linux",
            "مصدر الحصول": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage أو .deb أو .rpm"
          },
          {
            "المنصة": "الموقع",
            "مصدر الحصول": "[gamestringer.ai](https://gamestringer.ai) — صفحة المنتج والأسئلة الشائعة والملاحظات القانونية"
          },
          {
            "المنصة": "الشيفرة المصدرية",
            "مصدر الحصول": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — ترخيص source-available"
          },
          {
            "المنصة": "ملاحظة مضادات الفيروسات",
            "مصدر الحصول": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — شرح المطوّر للتحذيرات"
          },
          {
            "المنصة": "الملاحظات القانونية",
            "مصدر الحصول": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — الاستخدام المقبول وجهة طلبات الإزالة"
          }
        ],
        "note": "الإصدار الحالي **1.17.0** صدر في 17 أغسطس 2026 ([GitHub Releases](https://github.com/rouges78/GameStringer/releases)، قُرئ في 24 ديسمبر 2026)؛ وآخر تغيير في المستودع في 19 ديسمبر 2026. يذكر README نظام Windows 10 أو أحدث وmacOS 10.15 أو أحدث وLinux (Ubuntu 22.04 أو أحدث وFedora 38 أو أحدث)، مع 4 GB من الذاكرة (8 GB أو أكثر للذكاء الاصطناعي على الجهاز) و500 MB من القرص. الموقع بالإيطالية افتراضيًا وليست له صفحات منفصلة لكل لغة. لا توجد للمشروع صفحة سياسة خصوصية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer في لمحة",
        "columns": [
          "الخاصية",
          "GameStringer"
        ],
        "rows": [
          {
            "الخاصية": "المنصة",
            "GameStringer": "Windows وmacOS وLinux؛ ميزات التشغيل على Windows فقط"
          },
          {
            "الخاصية": "السعر",
            "GameStringer": "مجاني بحسب المطوّر؛ التبرعات مرحّب بها"
          },
          {
            "الخاصية": "الترخيص",
            "GameStringer": "Source-available v1.1؛ للاستخدام الشخصي فقط"
          },
          {
            "الخاصية": "مزودو الذكاء الاصطناعي",
            "GameStringer": "Ollama وLM Studio وأكثر من 20 خدمة سحابية (المطوّر)"
          },
          {
            "الخاصية": "التشغيل",
            "GameStringer": "باختيارك: جهازك (Ollama/LM Studio) أو API سحابي"
          },
          {
            "الخاصية": "المحركات",
            "GameStringer": "12 بمحلّل مخصص، وأكثر من 20 معروفة (المطوّر)"
          },
          {
            "الخاصية": "التثبيت",
            "GameStringer": "مثبّت وzip محمول و.dmg وAppImage و.deb و.rpm"
          },
          {
            "الخاصية": "تحذيرات الماسحات",
            "GameStringer": "إنذارات كاذبة بحسب المطوّر"
          },
          {
            "الخاصية": "القياس عن بُعد",
            "GameStringer": "اختياري ومعطّل افتراضيًا (وثائق المطوّر)"
          },
          {
            "الخاصية": "لغات الواجهة",
            "GameStringer": "12 بحسب README"
          },
          {
            "الخاصية": "آخر تحديث",
            "GameStringer": "1.17.0 في 17 أغسطس 2026؛ المستودع 19 ديسمبر"
          }
        ],
        "note": "الأرقام المنسوبة إلى «المطوّر» مأخوذة من README أو الموقع ولم يُتحقق منها. «غير مذكور» تعني غير معروف، لا غير مدعوم."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "ما هو GameStringer",
        "content": [
          "**GameStringer سلسلة عمل تحوّل لعبة بلا ترجمة إلى لعبة بلغتك.** يصف README الخطوات: فحص مكتبة الألعاب، وتحليل اللعبة، واكتشاف المحرك، واستخراج النص، والترجمة بالذكاء الاصطناعي، وفحص الجودة، وتطبيق التحديث، ثم اللعب. يقرأ الألعاب المثبّتة من Steam وEpic وGOG ومتاجر أخرى، وينشئ دائمًا نسخة احتياطية قبل التحديث.",
          "بحسب المطوّر هناك ثلاثة مسارات تُختار بحسب المحرك: أداة تحديث قائمة على الملفات (مثل ملفات `.locres` في Unreal وRPG Maker وRen'Py وGodot وأرشيفات Bethesda وCRI)، وحقن أثناء التشغيل عبر BepInEx وملف hook DLL خاص (لـ Unity والألعاب ذات النص المضمّن)، وطبقة OCR على الشاشة للألعاب القديمة. وفي ألعاب Unity يثبّت GameStringer بحسب README كلًّا من [BepInEx](https://github.com/BepInEx/BepInEx) و[XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator) من إصداراتهما على GitHub.",
          "خطوة تحليل مستقلة اسمها P.T. تقدّر الصعوبة وحجم النص والوقت قبل التشغيل، وتكتشف DRM وأنظمة مكافحة الغش وترميزات النص مثل Shift-JIS وEUC-KR. ويصف README أيضًا ذاكرة ترجمة وقاموس مصطلحات ودرجة جودة من 0 إلى 100 لكل سلسلة ومرورًا ثانيًا للتحقق الذاتي.",
          "واجهة التطبيق متاحة بـ 12 لغة بحسب README، منها اليابانية والكورية والصينية والألمانية والفرنسية والإسبانية والبرتغالية. المطوّر شخص واحد يعمل وحده على المشروع بحسب README، لذا قد تكون التحديثات غير منتظمة."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "كيف تبدأ",
        "content": [
          "**الإعداد مثبّت واحد واختيار مزود ونقرة واحدة لكل لعبة.** تتبع الخطوات README ودليل المستخدم."
        ],
        "numberedItems": [
          {
            "title": "ثبّت التطبيق",
            "whyItMatters": "نزّل المثبّت المناسب لنظامك من GitHub Releases وشغّله؛ وعلى Windows يُتوقع تحذير SmartScreen عند أول تشغيل بحسب المطوّر."
          },
          {
            "title": "اختر مزود ذكاء اصطناعي",
            "whyItMatters": "للترجمة على الجهاز ثبّت Ollama أو LM Studio أولًا؛ ولمزود سحابي أضف مفتاح API الخاص بك في الإعدادات."
          },
          {
            "title": "اختر لعبة",
            "whyItMatters": "تحمّل المكتبة الألعاب المثبّتة من المتاجر؛ ويعرض تحليل P.T. الاختياري المحرك والصعوبة وDRM قبل الترجمة."
          },
          {
            "title": "انقر String it!",
            "whyItMatters": "يفحص التطبيق ويستخرج ويترجم ويطبّق التحديث بعد نسخة احتياطية؛ ويذكر README استعادة بنقرة واحدة. استخدمه مع الألعاب الفردية فقط."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama وLM Studio ومزودو السحابة",
        "content": [
          "**يسرد README أكثر من 20 مزود ذكاء اصطناعي: يعمل Ollama وLM Studio على جهازك، بينما OpenAI وClaude وGemini وDeepSeek وDeepL وGroq وMistral وغيرها خدمات سحابية.** يصف دليل المستخدم صفحة «Offline Translator» («Fully local translation with Ollama») ويقول إن البيانات لا تغادر الجهاز. وتصف ملاحظات الإصدار v1.17.0 إعدادًا عامًا بين الوضع المحلي والوضع عبر الإنترنت مع تخصيص لكل لعبة.",
          "من النماذج التي يذكرها README لمسار Ollama: TranslateGemma وHY-MT1.5 وQwen 3 وGemma 4. ويعطي 8 GB من الذاكرة أو أكثر مرجعًا للذكاء الاصطناعي على الجهاز، ويعرض في الشريط الجانبي نقطة خضراء أو حمراء لحالة Ollama. Ollama برنامج منفصل؛ انظر [مراجعة Ollama](/ar/power-local-llm/ollama-review) و[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review).",
          "ويقول README أيضًا إن نموذج رؤية يمكنه النظر إلى لقطات من اللعبة لاستخلاص السياق (عبر Ollama أو OpenAI أو Gemini)، وإن ذاكرة الترجمة يمكنها المطابقة بالمعنى عبر تضمينات Ollama. ومع المزود السحابي يذهب النص إليه وتدفع أو تستخدم باقته المجانية وفق شروطه الخاصة."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "columns": [
          "البند",
          "المتطلب"
        ],
        "rows": [
          {
            "البند": "النظام",
            "المتطلب": "Windows 10 أو macOS 10.15 أو Ubuntu 22.04 أو Fedora 38 فأحدث"
          },
          {
            "البند": "الذاكرة",
            "المتطلب": "4 غيغابايت؛ و8 فأكثر للذكاء المحلي"
          },
          {
            "البند": "القرص",
            "المتطلب": "500 ميغابايت للتطبيق"
          }
        ],
        "note": "بحسب [README](https://github.com/rouges78/GameStringer#readme). تحتاج نماذج Ollama إلى مساحة وذاكرة إضافية."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**ترجمة لعبة مثبتة.** اخترها من المكتبة، وشغّل P.T. إن شئت، ثم انقر «String it!».",
          "**العمل دون اتصال.** يصف [دليل المستخدم](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) مترجمًا دون اتصال يعتمد على Ollama.",
          "**الألعاب القديمة.** يذكر README طبقة OCR للعناوين القديمة (Windows فقط)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**Ollama لا يعمل.** ينصح الدليل بفحص النقطة الخضراء في الشريط الجانبي والنماذج المثبتة.",
          "**الترجمة لا تظهر.** ينصح الدليل بإعادة تشغيل اللعبة بالكامل وفحص أذونات الكتابة.",
          "**انهيار اللعبة بعد التعديل.** استخدم «Restore Backup» ثم تحقق من ملفات اللعبة في Steam.",
          "**الحقن في ألعاب الإنترنت.** يقصر README الاستخدام على الألعاب الفردية أو دون اتصال."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "الأمان: الحقن ومضادات الفيروسات والألعاب عبر الإنترنت",
        "content": [
          "**تستخدم بعض طرق GameStringer حقن DLL، وهو ما تنظر إليه ماسحات الأمان بريبة.** يقول ملف ANTIVIRUS.md لدى المطوّر إن Windows Defender أو SmartScreen قد يبلّغان عن التطبيق أو الأدوات التي يثبّتها (BepInEx وXUnity.AutoTranslator وhook الخاص gs-hook) ويصف ذلك بأنه إنذار كاذب معروف. ويضيف أن توقيع Authenticode للمثبّت ما زال قيد الإعداد، وأن كل إصدار جديد يبدأ بلا سمعة في SmartScreen، وأن التحديثات داخل التطبيق تُتحقق بمفتاح عام مضمَّن.",
          "بحسب المطوّر تعدّل أدوات التحديث القائمة على الملفات ملفات اللعبة على القرص بعد نسخة احتياطية ولا تحقن شيئًا. ويُستخدم الحقن في ترجمة Unity أثناء التشغيل والطبقة الحية وماسح الذاكرة. يحذّر README من أن BepInEx قد يفعّل أنظمة مكافحة الغش مثل EAC وBattlEye وVanguard ويطلب الاستخدام مع الألعاب الفردية أو دون اتصال فقط؛ وبحسب LEGAL.md تكتشف بوابة لمكافحة الغش العناوين المحمية وتمنع العملية أو تقيّدها.",
          "احتفظ بنسخة احتياطية من ملفات الحفظ، ونزّل من صفحة GitHub Releases فقط، وافحص الملف بنفسك بماسح مثل VirusTotal كما يقترح المطوّر. وإذا تحدّثت اللعبة فبحسب المطوّر ينبّه متتبّع إلى ضرورة إعادة تطبيق التحديث."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والترخيص والتكلفة",
        "content": [
          "**ما يغادر جهازك يتوقف على المزود الذي تختاره، ولدى التطبيق أيضًا أجزاء خاصة تعمل عبر الإنترنت.** بحسب المطوّر يتلقى المزود السحابي النص المراد ترجمته. وبحسب الوثائق يستخدم الدردشة المجتمعية وPatch Hub لمشاركة حزم الترجمة خلفية Supabase، وتستخدم خلاصات الأخبار وفحوص التحديث الإنترنت، والقياس عن بُعد للتوافق وتقارير الأعطال اختيارية ومعطّلة افتراضيًا. وتُحفظ مفاتيح API الخاصة بالمزودين في ملف إعدادات على القرص بحسب ملاحظات الإصدار v1.10.2 في README. لا تتوفر للمشروع سياسة خصوصية.",
          "**الترخيص source-available وليس مفتوح المصدر.** يسمح ملف LICENSE (GameStringer Source Available License v1.1) بالاستخدام الشخصي وغير التجاري وبالتعديل للاستخدام الشخصي ومشاركة النسخ غير المعدّلة مع ذكر المصدر. ويشترط إذنًا كتابيًا للاستخدام التجاري والبيع وتقديم البرنامج كخدمة أو صنع منتج منافس، ويخضع للقانون الإيطالي. ويذكر README أن المشروع ليس مفتوح المصدر معتمدًا من OSI. اقرأ الملف قبل أي استخدام تجاري أو جماعي؛ وهذا ليس استشارة قانونية.",
          "**التكلفة.** يصف README برنامج GameStringer بأنه مجاني وsource-available ويقول إن التبرعات (Ko-fi وGitHub Sponsors) غير متوقعة أبدًا. ويقول الموقع إن أول 500 سلسلة نصية في كل مشروع مجانية وإن نظام تبرعات قائمًا على الثقة مخطَّط للمشاريع الأكبر. ويحاسبك مزودو الذكاء الاصطناعي السحابيون بشكل منفصل وفق شروطهم.",
          "**الاستخدام مع الألعاب.** يقول LEGAL.md إن على المستخدمين امتلاك نسخة قانونية، والاحتفاظ بالترجمات للاستخدام الشخصي، ومشاركة التحديثات التي تتطلب اللعبة الأصلية فقط، والالتزام بشروط كل لعبة؛ ويصف ترجمة المعجبين بأنها منطقة رمادية قانونيًا. هذه أقوال المطوّر، وليست استشارة قانونية."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "المفاضلات: المزايا والقيود",
        "columns": [
          "الميزة",
          "ما تعنيه في الاستخدام الفعلي",
          "القيد / تنبيه"
        ],
        "rows": [
          {
            "الميزة": "اختيار مزود الذكاء الاصطناعي",
            "ما تعنيه في الاستخدام الفعلي": "Ollama أو LM Studio على جهازك، أو API سحابي، لكل لعبة.",
            "القيد / تنبيه": "المزودون السحابيون يتلقون النص؛ لم يُعثر على إعداد افتراضي أول."
          },
          {
            "الميزة": "سلسلة عمل واحدة",
            "ما تعنيه في الاستخدام الفعلي": "فحص واستخراج وترجمة وتحديث في تطبيق واحد مع نسخة احتياطية.",
            "القيد / تنبيه": "التغطية تختلف بحسب المحرك."
          },
          {
            "الميزة": "شيفرة مصدرية علنية",
            "ما تعنيه في الاستخدام الفعلي": "يمكنك قراءة الشيفرة وبناءها بنفسك.",
            "القيد / تنبيه": "Source-available وليس مفتوح المصدر؛ للاستخدام الشخصي فقط."
          },
          {
            "الميزة": "مثبّتات لكل أنظمة سطح المكتب",
            "ما تعنيه في الاستخدام الفعلي": ".exe و.dmg وAppImage و.deb و.rpm على GitHub Releases.",
            "القيد / تنبيه": "الترجمة أثناء التشغيل على Windows فقط؛ واختُبر على Windows بحسب README."
          },
          {
            "الميزة": "مستودع نشط",
            "ما تعنيه في الاستخدام الفعلي": "الإصدارات 1.14.0 إلى 1.17.0 بين 13 يوليو و17 أغسطس 2026؛ وتعديلات حتى 19 ديسمبر.",
            "القيد / تنبيه": "مطوّر واحد يقول إن التحديثات قد تكون أبطأ."
          },
          {
            "الميزة": "بوابة مكافحة الغش",
            "ما تعنيه في الاستخدام الفعلي": "بحسب المطوّر تُمنع الألعاب المحمية عبر الإنترنت أو تُقيَّد.",
            "القيد / تنبيه": "الحقن قد يفعّل الماسحات ومكافحة الغش؛ استخدم الألعاب الفردية فقط."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer مقابل البدائل",
        "content": [
          "لا يوجد في الدليل مترجم ألعاب آخر بعد. أقرب أدوات الترجمة مدرجة أدناه: تترجم أنواعًا أخرى من النصوص بنفس الاختيار بين Ollama والسحابة، لذلك هي بدائل للمحتوى غير المتعلق بالألعاب فقط."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر والترخيص",
          "الدور",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "GameStringer",
            "المنصات": "Windows وmacOS وLinux",
            "السعر والترخيص": "مجاني بحسب المطوّر، source-available",
            "الدور": "ترجمة ألعاب الفيديو",
            "الفرق الرئيسي": "اكتشاف المحرك واستخراج النص وتحديث اللعبة"
          },
          {
            "التطبيق": "[TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الدور": "ترجمة الكتب والمستندات",
            "الفرق الرئيسي": "EPUB وTXT وSRT عبر Ollama أو نماذج سحابية"
          },
          {
            "التطبيق": "[Lingarr](/ar/power-local-llm/lingarr-review)",
            "المنصات": "Docker وLinux وMac",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الدور": "ترجمة الترجمات المصاحبة",
            "الفرق الرئيسي": "يعمل مع مكتبات Radarr وSonarr"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "Mac وWindows وLinux واستضافة ذاتية",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الدور": "خادم ترجمة وAPI",
            "الفرق الرئيسي": "REST API؛ المحرك هو Argos Translate"
          }
        ],
        "note": "تتغير تفاصيل المنصات والأسعار والميزات للتطبيقات الخارجية كثيرًا. تحقق من التفاصيل الحالية في صفحة كل مشروع قبل أن تقرر."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "من ينبغي أن يستخدم GameStringer",
        "items": [
          "**لاعبو الألعاب الفردية غير المترجمة.** يستهدف التطبيق الألعاب التي لا تتوفر بلغتك، بحسب المطوّر.",
          "**مستخدمو Ollama أو LM Studio.** يوثّق README كليهما خيارين للترجمة على الجهاز.",
          "**مترجمو المعجبين.** يُوصف قاموس المصطلحات وذاكرة الترجمة ومركز للحزم للمشاريع المشتركة.",
          "**من يقرأ الشيفرة المصدرية.** الشيفرة علنية، فيمكنك فحص ما يعمل."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "من لا ينبغي أن يستخدم GameStringer",
        "items": [
          "**من يحتاج إلى استخدام تجاري.** يشترط الترخيص إذنًا كتابيًا لذلك.",
          "**لاعبو الألعاب عبر الإنترنت أو التنافسية.** قد يفعّل الحقن مكافحة الغش، وينصح المطوّر بالألعاب الفردية فقط.",
          "**من تزعجه تحذيرات الماسحات.** يصفها المطوّر بالإنذارات الكاذبة، لكن عليك أن تقرر هل تثق بالتنزيل."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل GameStringer دون اتصال بالإنترنت؟",
            "a": "يصف دليل المستخدم مترجمًا دون اتصال يترجم بالكامل عبر Ollama دون اتصال بالإنترنت، ويذكر README برنامج LM Studio خيارًا آخر على الجهاز. تثبيت التطبيق وتنزيل نماذج Ollama والمزودون السحابيون تحتاج إلى اتصال."
          },
          {
            "q": "هل GameStringer مجاني؟",
            "a": "يصفه README بأنه مجاني وsource-available، ويقول الموقع إن أول 500 سلسلة نصية في كل مشروع مجانية مع نظام تبرعات قائم على الثقة للمشاريع الأكبر. ويحاسب مزودو الذكاء الاصطناعي السحابيون بشكل منفصل، ويتطلب الاستخدام التجاري إذنًا كتابيًا بحسب الترخيص."
          },
          {
            "q": "هل GameStringer مفتوح المصدر؟",
            "a": "لا. ترخيصه GameStringer Source Available License v1.1، وهو يتيح قراءة الشيفرة وبناءها لكنه يقصر الاستخدام على الأغراض الشخصية وغير التجارية؛ ويقول README نفسه إنه ليس مفتوح المصدر معتمدًا من OSI. ويعرض حقل الترخيص في GitHub القيمة «Other»."
          },
          {
            "q": "هل GameStringer آمن، ولماذا تبلّغ الماسحات عنه؟",
            "a": "يقول المطوّر إن تحذيرات الماسحات وSmartScreen إنذارات كاذبة معروفة سببها حقن DLL الذي تستخدمه الترجمة أثناء التشغيل وعدم وجود سمعة للإصدارات الجديدة. نزّل من GitHub Releases فقط، وافحص الملفات بماسح مثل VirusTotal."
          },
          {
            "q": "ما الألعاب والمحركات المدعومة؟",
            "a": "بحسب README لـ 12 محركًا محلّل مخصص ويُعرف أكثر من 20، منها Unity وUnreal Engine وGodot وRPG Maker وRen'Py وألعاب Bethesda وعناوين CRI Middleware، مع مستوى دعم لكل محرك. ويطلب المطوّر أيضًا تقارير عن ألعاب حقيقية. وللموقع صفحة توافق."
          },
          {
            "q": "هل يعمل على Mac وLinux؟",
            "a": "نعم للتطبيق: يذكر README نظام macOS 10.15 أو أحدث وLinux (Ubuntu 22.04 أو أحدث وFedora 38 أو أحدث) مع مثبّتات. ويقول أيضًا إن الترجمة أثناء التشغيل وطبقة OCR والتقاط الشاشة والحاقن تعمل على Windows فقط حاليًا، وإن إصداري macOS وLinux يتضمنان الطرق القائمة على الملفات."
          },
          {
            "q": "هل يمكنني استخدامه في الألعاب عبر الإنترنت أو متعددة اللاعبين؟",
            "a": "يقول المطوّر لا: مع الألعاب الفردية أو دون اتصال فقط، لأن الحقن قد يفعّل أنظمة مكافحة الغش مثل EAC وBattlEye وVanguard. ويحظر LEGAL.md أيضًا استخدامه للحصول على ميزة غير عادلة في الألعاب عبر الإنترنت، ويصف بوابة لمكافحة الغش."
          },
          {
            "q": "ماذا يرسل GameStringer عبر الإنترنت؟",
            "a": "يتلقى مزود الذكاء الاصطناعي السحابي الذي تختاره النص. وتصف الوثائق أيضًا دردشة مجتمعية وPatch Hub على Supabase وخلاصات أخبار وفحوص تحديث، وقياسًا عن بُعد للتوافق وتقارير أعطال اختيارية ومعطّلة افتراضيًا. لا توجد للمشروع سياسة خصوصية."
          },
          {
            "q": "كيف أنزّل GameStringer وأحدّثه؟",
            "a": "نزّل المثبّت المناسب لنظامك من صفحة [GitHub Releases](https://github.com/rouges78/GameStringer/releases)؛ وبحسب المطوّر لا يوجد موقع آخر مخوَّل. تصل التحديثات عبر محدّث Tauri داخل التطبيق الذي يتحقق من توقيع بحسب المطوّر. أحدث إصدار قُرئ في 24 ديسمبر 2026 هو 1.17.0."
          },
          {
            "q": "ما دقة الترجمات؟",
            "a": "تعتمد الجودة على النموذج الذي تختاره وعلى اللعبة: ينصح README باختبار ألعاب حقيقية ويذكر درجة جودة لكل سلسلة نصية. ابدأ بمشروع صغير واحتفظ بالنسخة الاحتياطية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب GameStringer اللاعبين الذين يريدون ترجمة لعبة فردية يملكونها ومستعدين لربط مزود ذكاء اصطناعي من اختيارهم. لديه مثبّتات لثلاثة أنظمة سطح مكتب ومسار موثّق عبر Ollama وLM Studio والإصدار 1.17.0 الصادر في 17 أغسطس 2026 وتعديلات حتى 19 ديسمبر 2026 (قُرئ في 24 ديسمبر 2026).",
          "التحفظات هي الترخيص والأمان: الترخيص source-available ومقصور على الاستخدام الشخصي، وطرق الحقن تثير تحذيرات ماسحات يصفها المطوّر بالإنذارات الكاذبة، وميزات وقت التشغيل على Windows فقط. جرّب أولًا لعبة فردية صغيرة مع نسخة احتياطية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع GameStringer](https://gamestringer.ai) — صفحة المنتج والأسئلة الشائعة وجدول المزودين وروابط التذييل.",
          "[مستودع GitHub](https://github.com/rouges78/GameStringer) — README للإصدار 1.17.0 وسجل التعديلات وبيانات المستودع.",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — الإصدارات 1.14.0 إلى 1.17.0 مع التواريخ وملفات التثبيت.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — الموقف القانوني والاستخدام المقبول.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — شرح المطوّر لتحذيرات الماسحات.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — سياسة مكافحة القرصنة.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — القياس عن بُعد الاختياري للتوافق.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — تقارير الأعطال الاختيارية.",
          "[دليل المستخدم](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — سير العمل والمزودون وOffline Translator."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي يوثّقها GameStringer للترجمة على الجهاز.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — الخيار الثاني على الجهاز في README.",
          "[مراجعة TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review) — ترجمة كتب كاملة عبر Ollama أو نموذج سحابي.",
          "[مراجعة Lingarr](/ar/power-local-llm/lingarr-review) — ترجمة الترجمات المصاحبة عبر Ollama أو خدمات سحابية.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — خادم ترجمة مستضاف ذاتيًا مع API.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — دليل أوسع لأدوات الذكاء الاصطناعي المحلي عبر مختلف المنصات."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/gamestringer-review-hero-ko.webp",
    "title": "GameStringer 리뷰: Ollama 지원 AI 게임 번역 앱",
    "seoTitle": "GameStringer 리뷰: Ollama 지원 AI 게임 번역 앱",
    "intro": "GameStringer는 Windows, macOS, Linux용 데스크톱 앱으로 비디오 게임을 AI로 번역합니다. 게임 엔진을 감지하고 텍스트를 추출한 뒤, 사용자가 고른 AI 제공업체로 번역하고 결과를 패치로 게임에 되돌립니다. 개발자에 따르면 제공업체는 사용자 PC의 Ollama나 LM Studio일 수도 있고 OpenAI, Claude, Gemini, DeepL 같은 20개 이상의 클라우드 서비스일 수도 있어서, 컴퓨터 밖으로 나가는 데이터는 선택에 달려 있습니다. 코드는 공개되어 있으며, 개인·비상업적 사용을 대상으로 하는 source-available 라이선스입니다. 이 리뷰는 공식 사이트, GitHub 저장소, 릴리스 노트, 문서의 내용과 설치 및 백신 경고, 확인되지 않은 부분을 정리합니다.",
    "metaDescription": "GameStringer는 PC의 Ollama·LM Studio 또는 클라우드 AI로 게임을 번역해 게임에 다시 넣습니다. source-available, 개인 사용.",
    "twitterDescription": "GameStringer: Windows·macOS·Linux에서 로컬 모델이나 클라우드 AI로 게임을 번역합니다. 제공업체, 라이선스, 개인정보.",
    "audience": "보유한 싱글 플레이 게임을 자신의 언어로 번역하고 싶고 AI 제공업체를 직접 연결할 수 있는 사용자를 위한 글로, 설치, 제공업체, 안전성, 라이선스, 개인정보, 대안을 다룹니다.",
    "readTime": "9분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GameStringer review",
    "targetKeywords": [
      "gamestringer 리뷰",
      "gamestringer 다운로드",
      "ai 게임 번역",
      "비디오 게임 ai 번역",
      "gamestringer ollama",
      "게임 번역 unity unreal",
      "gamestringer 안전",
      "gamestringer 라이선스",
      "gamestringer mac linux",
      "게임 번역 패치 도구"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac",
      "Linux",
      "Ollama 모델용 GPU(선택)"
    ],
    "leadAnswerBlock": "**GameStringer는 비디오 게임을 번역해 번역문을 게임에 다시 적용합니다. 내 PC의 Ollama나 LM Studio, 또는 선택한 클라우드 제공업체를 사용합니다.** 개발자에 따르면 먼저 백업을 만듭니다. 버전 1.17.0은 2026년 8월 17일, 메인 브랜치의 마지막 변경은 2026년 12월 19일입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "GameStringer의 AI는 내 PC에서 실행되나요?",
        "answer": "선택하면 가능합니다. 개발자는 Ollama를 쓰는 오프라인 번역기를 소개하며 데이터가 PC 밖으로 나가지 않는다고 설명하고, README는 LM Studio를 두 번째 선택지로 듭니다. 같은 README에는 텍스트를 받고 보통 사용자의 API 키가 필요한 클라우드 제공업체가 20개 이상 나오며, 설정으로 둘 중 하나를 고르고 게임별로 덮어쓸 수 있습니다. 이는 개발자 본인의 설명입니다.",
        "bullets": [
          "설치 프로그램이 있는 데스크톱 앱입니다. GitHub Releases에서 Windows(.exe, .msi, 휴대용 zip), macOS(Intel·Apple Silicon용 .dmg), Linux(AppImage, .deb, .rpm)를 받을 수 있습니다.",
          "README에 따르면 게임 엔진을 감지하고 텍스트를 추출·번역한 뒤 백업을 만들고 패치로 되돌립니다. 전용 파서가 있는 엔진은 12개이고 20개 이상을 인식합니다.",
          "라이선스는 오픈 소스가 아니라 source-available입니다. LICENSE 파일은 개인·비상업적 사용을 허용하고 상업적 사용에는 서면 허가를 요구합니다.",
          "개발자는 이 앱을 무료라고 소개합니다. 사이트는 프로젝트당 처음 500개 문자열이 무료이며 더 큰 프로젝트에는 자율 기부 방식이 있다고 안내합니다.",
          "README에 따르면 실행 중 번역(게임 내 후크와 OCR 오버레이)은 Windows 전용이며, 개발자는 검사 프로그램의 오탐이라고 설명합니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "GameStringer 받기",
        "anchor": "get-it"
      },
      {
        "label": "GameStringer 한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "GameStringer란",
        "anchor": "what-is-gamestringer"
      },
      {
        "label": "시작하기",
        "anchor": "how-to-get-started"
      },
      {
        "label": "Ollama, LM Studio, 클라우드 제공업체",
        "anchor": "providers"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "안전성: 인젝션, 백신, 온라인 게임",
        "anchor": "safety"
      },
      {
        "label": "개인정보, 라이선스, 비용",
        "anchor": "privacy"
      },
      {
        "label": "장단점",
        "anchor": "tradeoffs"
      },
      {
        "label": "GameStringer와 대안 비교",
        "anchor": "vs-alternatives"
      },
      {
        "label": "GameStringer가 적합한 사람",
        "anchor": "who-should-use"
      },
      {
        "label": "GameStringer가 맞지 않는 사람",
        "anchor": "who-should-not-use"
      },
      {
        "label": "FAQ",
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
            "text": "GameStringer는 사용자가 고른 AI 제공업체로 비디오 게임을 번역하는 데스크톱 앱이며, 개발자에 따르면 PC의 Ollama나 LM Studio 또는 클라우드 서비스를 쓸 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "원클릭 게임 번역기라고 생각하면 됩니다. 게임의 텍스트를 찾아 고른 AI에 보내고, 번역을 게임에 다시 써 넣으며, 그 전에 백업을 만듭니다."
          }
        ],
        "items": [
          "AI 경로: 개발자는 사용자 PC의 Ollama와 LM Studio, 그리고 20개 이상의 클라우드 제공업체를 소개합니다. 클라우드를 고르면 텍스트가 해당 제공업체로 전송됩니다.",
          "라이선스와 프로젝트: GameStringer Source Available License v1.1(오픈 소스 아님), GitHub의 개인 개발자 코드이며 별은 149개입니다.",
          "설치: GitHub Releases에 Windows, macOS, Linux용 설치 프로그램이 있으며, 개발자는 Windows의 검사 프로그램 경고를 오탐이라고 설명합니다.",
          "유지보수: 버전 1.17.0은 2026년 8월 17일자이며([GitHub Releases](https://github.com/rouges78/GameStringer/releases), 2026년 12월 24일 확인) 저장소의 마지막 변경은 2026년 12월 19일입니다.",
          "한계: 번역 품질 지표를 찾지 못했고, 실행 중 기능은 Windows 전용이며, 개인정보 처리방침 페이지가 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 공식 사이트, GitHub 저장소, 문서를 바탕으로 합니다."
          }
        ]
      },
      "getItGamestringer": {
        "id": "get-it",
        "title": "GameStringer 받기",
        "content": [
          "**GameStringer는 일반 데스크톱 프로그램처럼 설치합니다. GitHub Releases에서 사용 중인 시스템용 파일을 받아 실행하면 됩니다.** 개발자는 Releases 페이지나 앱 내 업데이터로만 내려받으라고 안내합니다."
        ],
        "columns": [
          "플랫폼",
          "받는 곳"
        ],
        "rows": [
          {
            "플랫폼": "Windows",
            "받는 곳": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — .exe 설치 프로그램, .msi 또는 휴대용 zip"
          },
          {
            "플랫폼": "macOS",
            "받는 곳": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — Intel·Apple Silicon용 .dmg"
          },
          {
            "플랫폼": "Linux",
            "받는 곳": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases/latest) — AppImage, .deb 또는 .rpm"
          },
          {
            "플랫폼": "웹사이트",
            "받는 곳": "[gamestringer.ai](https://gamestringer.ai) — 제품 페이지, FAQ, 법적 고지"
          },
          {
            "플랫폼": "소스 코드",
            "받는 곳": "[github.com/rouges78/GameStringer](https://github.com/rouges78/GameStringer) — source-available 라이선스"
          },
          {
            "플랫폼": "백신 관련 안내",
            "받는 곳": "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — 경고에 대한 개발자의 설명"
          },
          {
            "플랫폼": "법적 고지",
            "받는 곳": "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — 허용되는 사용과 삭제 요청 연락처"
          }
        ],
        "note": "현재 버전은 **1.17.0**이며 2026년 8월 17일에 공개되었습니다([GitHub Releases](https://github.com/rouges78/GameStringer/releases), 2026년 12월 24일 확인). 저장소의 마지막 변경은 2026년 12월 19일입니다. README는 Windows 10 이상, macOS 10.15 이상, Linux(Ubuntu 22.04 이상, Fedora 38 이상)와 RAM 4 GB(기기 내 AI는 8 GB 이상), 디스크 500 MB를 제시합니다. 웹사이트는 기본이 이탈리아어이며 언어별 페이지가 없습니다. 프로젝트에 개인정보 처리방침 페이지가 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "GameStringer 한눈에 보기",
        "columns": [
          "항목",
          "GameStringer"
        ],
        "rows": [
          {
            "항목": "플랫폼",
            "GameStringer": "Windows, macOS, Linux. 실행 중 기능은 Windows 전용"
          },
          {
            "항목": "가격",
            "GameStringer": "개발자 설명으로는 무료, 기부 환영"
          },
          {
            "항목": "라이선스",
            "GameStringer": "Source-available v1.1, 개인 사용만"
          },
          {
            "항목": "AI 제공업체",
            "GameStringer": "Ollama, LM Studio, 클라우드 20개 이상(개발자)"
          },
          {
            "항목": "실행 위치",
            "GameStringer": "선택: PC의 Ollama/LM Studio 또는 클라우드 API"
          },
          {
            "항목": "엔진",
            "GameStringer": "전용 파서 12개, 인식 20개 이상(개발자)"
          },
          {
            "항목": "설치",
            "GameStringer": "설치 프로그램, 휴대용 zip, .dmg, AppImage, .deb, .rpm"
          },
          {
            "항목": "검사 프로그램 경고",
            "GameStringer": "개발자는 오탐이라고 설명"
          },
          {
            "항목": "원격 측정",
            "GameStringer": "선택 사항, 기본 꺼짐(개발자 문서)"
          },
          {
            "항목": "인터페이스 언어",
            "GameStringer": "README 기준 12개"
          },
          {
            "항목": "마지막 업데이트",
            "GameStringer": "1.17.0은 2026년 8월 17일, 저장소는 12월 19일"
          }
        ],
        "note": "\"개발자\"라고 표시한 수치는 README나 웹사이트에서 가져온 것이며 확인하지 않았습니다. \"언급 없음\"은 알 수 없다는 뜻이지 지원하지 않는다는 뜻이 아닙니다."
      },
      "whatIsGamestringer": {
        "id": "what-is-gamestringer",
        "title": "GameStringer란",
        "content": [
          "**GameStringer는 번역이 없는 게임을 자신의 언어로 즐길 수 있게 바꾸는 일련의 작업 흐름입니다.** README는 게임 라이브러리 스캔, 게임 분석, 엔진 감지, 텍스트 추출, AI 번역, 품질 검사, 패치 적용, 플레이 순서로 설명합니다. Steam, Epic, GOG 등의 스토어에서 설치된 게임을 읽고, 패치 전에 항상 백업을 만듭니다.",
          "개발자에 따르면 엔진에 따라 세 가지 경로가 있습니다. 파일 기반 패처(예: Unreal의 `.locres`, RPG Maker, Ren'Py, Godot, Bethesda와 CRI 아카이브), BepInEx와 자체 후크 DLL을 통한 실행 중 인젝션(Unity와 텍스트가 코드에 박힌 게임), 오래된 게임용 화면 OCR 오버레이입니다. Unity 게임의 경우 README에 따르면 GameStringer가 [BepInEx](https://github.com/BepInEx/BepInEx)와 [XUnity.AutoTranslator](https://github.com/bbepis/XUnity.AutoTranslator)를 GitHub 릴리스에서 설치합니다.",
          "P.T.라는 별도 분석 단계는 실행 전에 난이도, 텍스트 양, 소요 시간을 추정하고 DRM, 안티치트, Shift-JIS와 EUC-KR 같은 텍스트 인코딩을 감지합니다. README에는 번역 메모리, 용어집, 문자열별 0~100 품질 점수, 스스로 점검하는 두 번째 패스도 나옵니다.",
          "README에 따르면 앱 인터페이스는 한국어를 포함해 일본어, 중국어, 독일어, 프랑스어, 스페인어, 포르투갈어 등 12개 언어로 제공됩니다. 한국어 게임에서는 README가 언급하는 EUC-KR 인코딩 감지와 존댓말 처리 같은 CJK 대응이 관련됩니다. 개발자는 한 사람이며 README에 따르면 혼자 개발하므로 업데이트 주기가 일정하지 않을 수 있습니다."
        ]
      },
      "howToGetStarted": {
        "id": "how-to-get-started",
        "title": "시작하기",
        "content": [
          "**설정은 설치 프로그램 하나, 제공업체 선택, 게임별 클릭 한 번입니다.** 단계는 README와 사용자 가이드를 따릅니다."
        ],
        "numberedItems": [
          {
            "title": "앱 설치",
            "whyItMatters": "GitHub Releases에서 시스템에 맞는 설치 프로그램을 받아 실행합니다. 개발자에 따르면 Windows에서는 첫 실행 때 SmartScreen 경고가 나올 수 있습니다."
          },
          {
            "title": "AI 제공업체 선택",
            "whyItMatters": "기기 내 번역은 Ollama나 LM Studio를 먼저 설치합니다. 클라우드 제공업체는 설정에서 본인의 API 키를 추가합니다."
          },
          {
            "title": "게임 선택",
            "whyItMatters": "라이브러리가 스토어의 설치된 게임을 불러오며, 선택 사항인 P.T. 분석으로 번역 전에 엔진, 난이도, DRM을 확인할 수 있습니다."
          },
          {
            "title": "String it! 클릭",
            "whyItMatters": "앱이 백업 후 스캔, 추출, 번역, 패치를 진행합니다. README에 따르면 클릭 한 번으로 복원할 수 있습니다. 싱글 플레이 게임에서만 사용하세요."
          }
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Ollama, LM Studio, 클라우드 제공업체",
        "content": [
          "**README는 20개 이상의 AI 제공업체를 나열합니다. Ollama와 LM Studio는 사용자 PC에서 실행되고, OpenAI, Claude, Gemini, DeepSeek, DeepL, Groq, Mistral 등은 클라우드 서비스입니다.** 사용자 가이드에는 \"Offline Translator\" 페이지(\"Fully local translation with Ollama\")가 있고 데이터가 PC 밖으로 나가지 않는다고 적혀 있습니다. v1.17.0 릴리스 노트는 로컬 또는 온라인을 고르는 전역 설정과 게임별 덮어쓰기를 설명합니다.",
          "README가 Ollama 경로로 언급하는 모델에는 TranslateGemma, HY-MT1.5, Qwen 3, Gemma 4 등이 있습니다. 기기 내 AI의 기준으로 RAM 8 GB 이상을 제시하고, 사이드바에 Ollama 상태를 초록색 또는 빨간색 점으로 표시합니다. Ollama 자체는 별도 프로그램이며 [Ollama 리뷰](/ko/power-local-llm/ollama-review)와 [LM Studio 리뷰](/ko/power-local-llm/lm-studio-review)를 참고하세요.",
          "README는 비전 모델이 게임 스크린샷을 보고 문맥을 파악할 수 있다는 점(Ollama, OpenAI, Gemini 사용)과, 번역 메모리가 Ollama 임베딩으로 의미 기준 매칭을 할 수 있다는 점도 설명합니다. 클라우드 제공업체에서는 텍스트가 그 제공업체로 전송되며 요금이나 무료 한도는 해당 업체의 약관을 따릅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "columns": [
          "항목",
          "요구 사항"
        ],
        "rows": [
          {
            "항목": "시스템",
            "요구 사항": "Windows 10+, macOS 10.15+, Ubuntu 22.04+ 또는 Fedora 38+"
          },
          {
            "항목": "RAM",
            "요구 사항": "4 GB, 로컬 AI는 8 GB 이상"
          },
          {
            "항목": "디스크",
            "요구 사항": "앱용 500 MB"
          }
        ],
        "note": "[README](https://github.com/rouges78/GameStringer#readme) 기준. Ollama 모델에는 별도의 저장 공간과 메모리가 필요합니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**설치된 게임 번역.** 라이브러리에서 고르고 원하면 P.T.를 실행한 뒤 \"String it!\"을 누릅니다.",
          "**오프라인 사용.** [사용자 가이드](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md)는 Ollama 기반 오프라인 번역기를 설명합니다.",
          "**레트로 게임.** README는 오래된 타이틀용 OCR 오버레이를 언급합니다(Windows 전용)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Ollama가 실행되지 않음.** 가이드는 사이드바의 녹색 점과 설치된 모델을 확인하라고 합니다.",
          "**번역이 보이지 않음.** 게임을 완전히 다시 시작하고 파일 쓰기 권한을 확인합니다.",
          "**패치 후 충돌.** \"Restore Backup\"을 누르고 Steam에서 파일을 검증합니다.",
          "**온라인 게임에 인젝션.** README는 싱글플레이 또는 오프라인 게임만 권합니다."
        ]
      },
      "safety": {
        "id": "safety",
        "title": "안전성: 인젝션, 백신, 온라인 게임",
        "content": [
          "**GameStringer의 일부 방식은 DLL 인젝션을 사용하며, 보안 검사 프로그램은 이를 의심스럽게 봅니다.** 개발자의 ANTIVIRUS.md는 Windows Defender나 SmartScreen이 앱 또는 설치하는 도구(BepInEx, XUnity.AutoTranslator, 자체 gs-hook)를 탐지할 수 있다고 하며 이를 알려진 오탐으로 설명합니다. 또한 설치 프로그램의 Authenticode 서명이 아직 준비 중이고, 새 릴리스는 SmartScreen 평판 없이 시작하며, 앱 내 업데이트는 내장된 공개 키로 검증된다고 덧붙입니다.",
          "개발자에 따르면 파일 기반 패처는 백업 후 디스크의 게임 파일을 편집할 뿐 아무것도 주입하지 않습니다. 인젝션은 Unity의 실행 중 번역, 실시간 오버레이, 메모리 스캐너에 쓰입니다. README는 BepInEx가 EAC, BattlEye, Vanguard 같은 안티치트를 작동시킬 수 있다고 경고하며 싱글 플레이 또는 오프라인 게임에서만 쓰라고 합니다. LEGAL.md에 따르면 안티치트 게이트가 보호된 타이틀을 감지해 작업을 차단하거나 제한합니다.",
          "세이브 파일을 백업하고, GitHub Releases 페이지에서만 내려받으며, 개발자가 권하듯 VirusTotal 같은 검사 도구로 파일을 직접 확인하세요. 게임이 업데이트되면 개발자에 따르면 추적 기능이 패치를 다시 적용해야 한다고 알려 줍니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 라이선스, 비용",
        "content": [
          "**PC 밖으로 나가는 데이터는 고른 제공업체에 따라 달라지며, 앱 자체에도 온라인 기능이 있습니다.** 개발자에 따르면 클라우드 제공업체는 번역할 텍스트를 받습니다. 문서에 따르면 커뮤니티 채팅과 번역 팩 공유용 Patch Hub는 Supabase 백엔드를 쓰고, 뉴스 피드와 업데이트 확인은 인터넷을 쓰며, 호환성 원격 측정과 충돌 보고서는 선택 사항이고 기본적으로 꺼져 있습니다. 제공업체 API 키는 README의 v1.10.2 설명에 따르면 디스크의 설정 파일에 저장됩니다. 프로젝트에는 개인정보 처리방침이 없습니다.",
          "**라이선스는 source-available이며 오픈 소스가 아닙니다.** LICENSE 파일(GameStringer Source Available License v1.1)은 개인·비상업적 사용, 개인 사용을 위한 수정, 수정하지 않은 사본의 출처 표기 공유를 허용합니다. 상업적 사용, 판매, 서비스로 제공, 경쟁 제품 제작에는 서면 허가가 필요하며 이탈리아 법이 적용됩니다. README는 이 프로젝트가 OSI 승인 오픈 소스가 아니라고 밝힙니다. 상업적 또는 팀 단위 사용 전에 파일을 읽어 보세요. 법률 자문이 아닙니다.",
          "**비용.** README는 GameStringer를 무료이자 source-available로 소개하며 기부(Ko-fi, GitHub Sponsors)는 결코 기대하지 않는다고 말합니다. 웹사이트는 프로젝트당 처음 500개 문자열이 무료이고 더 큰 프로젝트에는 자율 기부 방식을 계획 중이라고 설명합니다. 클라우드 AI 제공업체는 각자의 약관에 따라 별도로 요금을 청구합니다.",
          "**게임에서의 사용.** LEGAL.md는 사용자가 정품 사본을 보유하고, 번역은 개인 사용으로 두며, 원본 게임이 필요한 패치만 공유하고, 각 게임의 약관을 따라야 한다고 말합니다. 팬 번역은 법적 회색 지대라고 설명합니다. 이는 개발자의 설명이며 법률 자문이 아닙니다."
        ]
      },
      "tradeOffs": {
        "id": "tradeoffs",
        "itemHeadings": true,
        "title": "장단점",
        "columns": [
          "장점",
          "실제 사용에서의 의미",
          "한계 / 주의"
        ],
        "rows": [
          {
            "장점": "AI 제공업체 선택",
            "실제 사용에서의 의미": "PC의 Ollama나 LM Studio, 또는 클라우드 API를 게임별로 고릅니다.",
            "한계 / 주의": "클라우드는 텍스트를 받습니다. 첫 실행 기본값은 찾지 못했습니다."
          },
          {
            "장점": "하나의 작업 흐름",
            "실제 사용에서의 의미": "스캔, 추출, 번역, 패치를 백업과 함께 한 앱에서 처리합니다.",
            "한계 / 주의": "엔진별로 지원 범위가 다릅니다."
          },
          {
            "장점": "공개된 소스 코드",
            "실제 사용에서의 의미": "코드를 직접 읽고 빌드할 수 있습니다.",
            "한계 / 주의": "오픈 소스가 아닌 source-available이며 개인 사용만 가능합니다."
          },
          {
            "장점": "주요 데스크톱용 설치 프로그램",
            "실제 사용에서의 의미": "GitHub Releases에 .exe, .dmg, AppImage, .deb, .rpm이 있습니다.",
            "한계 / 주의": "실행 중 번역은 Windows 전용이며 README는 Windows에서 테스트했다고 합니다."
          },
          {
            "장점": "활발한 저장소",
            "실제 사용에서의 의미": "2026년 7월 13일~8월 17일에 1.14.0~1.17.0 공개, 12월 19일까지 커밋.",
            "한계 / 주의": "개발자가 한 명이며 업데이트가 느릴 수 있다고 밝힙니다."
          },
          {
            "장점": "안티치트 게이트",
            "실제 사용에서의 의미": "개발자에 따르면 보호된 온라인 게임은 차단되거나 제한됩니다.",
            "한계 / 주의": "인젝션은 검사 프로그램과 안티치트를 작동시킬 수 있으니 싱글 플레이에서만 쓰세요."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GameStringer와 대안 비교",
        "content": [
          "디렉터리에는 아직 다른 게임 번역 도구가 없습니다. 가장 가까운 번역 도구는 아래와 같으며, 같은 Ollama 또는 클라우드 선택으로 다른 종류의 텍스트를 번역하므로 게임 외 콘텐츠의 대안일 뿐입니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격과 라이선스",
          "역할",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "GameStringer",
            "플랫폼": "Windows, macOS, Linux",
            "가격과 라이선스": "개발자 설명으로는 무료, source-available",
            "역할": "비디오 게임 번역",
            "주요 차이": "엔진 감지, 텍스트 추출, 게임 패치"
          },
          {
            "앱": "[TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격과 라이선스": "무료, AGPL-3.0",
            "역할": "책·문서 번역",
            "주요 차이": "Ollama 또는 클라우드 모델로 EPUB, TXT, SRT 처리"
          },
          {
            "앱": "[Lingarr](/ko/power-local-llm/lingarr-review)",
            "플랫폼": "Docker, Linux, Mac",
            "가격과 라이선스": "무료, AGPL-3.0",
            "역할": "자막 번역",
            "주요 차이": "Radarr·Sonarr 라이브러리와 함께 동작"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "플랫폼": "Mac, Windows, Linux, 셀프 호스팅",
            "가격과 라이선스": "무료, AGPL-3.0",
            "역할": "번역 서버와 API",
            "주요 차이": "REST API, 엔진은 Argos Translate"
          }
        ],
        "note": "서드파티 앱의 플랫폼, 가격, 기능 정보는 자주 바뀝니다. 결정하기 전에 각 프로젝트의 공식 페이지에서 최신 내용을 확인하세요."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "GameStringer가 적합한 사람",
        "items": [
          "**번역이 없는 싱글 플레이 게임을 하는 사람.** 개발자에 따르면 자신의 언어가 없는 게임이 대상입니다.",
          "**Ollama나 LM Studio 사용자.** README는 둘 다 기기 내 번역 선택지로 소개합니다.",
          "**팬 번역가.** 공유 프로젝트용으로 용어집, 번역 메모리, 팩 허브가 설명되어 있습니다.",
          "**소스 코드를 읽는 사람.** 코드가 공개되어 있어 무엇이 실행되는지 확인할 수 있습니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "GameStringer가 맞지 않는 사람",
        "items": [
          "**상업적 사용이 필요한 사람.** 라이선스는 이를 위해 서면 허가를 요구합니다.",
          "**온라인·경쟁 게임을 하는 사람.** 인젝션이 안티치트를 작동시킬 수 있어 개발자는 싱글 플레이 게임만 권합니다.",
          "**검사 프로그램 경고가 부담스러운 사람.** 개발자는 오탐이라고 하지만 다운로드를 신뢰할지는 직접 판단해야 합니다."
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GameStringer를 오프라인으로 쓸 수 있나요?",
            "a": "사용자 가이드에는 인터넷 연결 없이 Ollama만으로 전부 번역하는 Offline Translator가 나오고, README는 LM Studio도 기기 내 선택지로 듭니다. 앱 설치, Ollama 모델 다운로드, 클라우드 제공업체에는 연결이 필요합니다."
          },
          {
            "q": "GameStringer는 무료인가요?",
            "a": "README는 무료이자 source-available이라고 하고, 웹사이트는 프로젝트당 처음 500개 문자열이 무료이며 더 큰 프로젝트에는 자율 기부 방식이 있다고 합니다. 클라우드 AI 제공업체는 별도로 청구하며 상업적 사용에는 라이선스상 서면 허가가 필요합니다."
          },
          {
            "q": "GameStringer는 오픈 소스인가요?",
            "a": "아닙니다. LICENSE는 GameStringer Source Available License v1.1로, 코드를 읽고 빌드할 수는 있지만 사용을 개인·비상업적 목적으로 제한하며 README 스스로도 OSI 승인 오픈 소스가 아니라고 말합니다. GitHub 라이선스 항목에는 \"Other\"로 표시됩니다."
          },
          {
            "q": "GameStringer는 안전한가요? 검사 프로그램이 경고하는 이유는?",
            "a": "개발자는 검사 프로그램과 SmartScreen의 경고가 알려진 오탐이라고 하며, 원인은 실행 중 번역이 쓰는 DLL 인젝션과 새 릴리스에 평판이 없다는 점이라고 설명합니다. GitHub Releases에서만 내려받아 VirusTotal 같은 도구로 확인하세요."
          },
          {
            "q": "어떤 게임과 엔진을 지원하나요?",
            "a": "README에 따르면 전용 파서가 있는 엔진이 12개이고 20개 이상을 인식하며, Unity, Unreal Engine, Godot, RPG Maker, Ren'Py, Bethesda 게임, CRI Middleware 타이틀 등이 포함되고 엔진별 지원 수준이 표시됩니다. 개발자는 실제 게임에서의 결과 보고도 요청합니다. 웹사이트에는 호환성 페이지가 있습니다."
          },
          {
            "q": "Mac과 Linux에서도 되나요?",
            "a": "앱 자체는 됩니다. README는 macOS 10.15 이상과 Linux(Ubuntu 22.04 이상, Fedora 38 이상) 설치 프로그램을 안내합니다. 또한 실행 중 번역, OCR 오버레이, 화면 캡처, 인젝터는 현재 Windows 전용이며 macOS와 Linux 빌드에는 파일 기반 방식이 포함된다고 합니다."
          },
          {
            "q": "온라인이나 멀티플레이 게임에 써도 되나요?",
            "a": "개발자는 안 된다고 합니다. 인젝션이 EAC, BattlEye, Vanguard 같은 안티치트를 작동시킬 수 있으므로 싱글 플레이 또는 오프라인 게임에서만 써야 합니다. LEGAL.md는 온라인 게임에서 부당한 이점을 얻는 용도도 금지하며 안티치트 게이트를 설명합니다."
          },
          {
            "q": "GameStringer는 인터넷으로 무엇을 보내나요?",
            "a": "선택한 클라우드 AI 제공업체가 텍스트를 받습니다. 문서에는 Supabase 기반 커뮤니티 채팅과 Patch Hub, 뉴스 피드, 업데이트 확인, 그리고 선택 사항이며 기본 꺼짐인 호환성 원격 측정과 충돌 보고서도 나옵니다. 프로젝트에 개인정보 처리방침이 없습니다."
          },
          {
            "q": "GameStringer는 어떻게 내려받고 업데이트하나요?",
            "a": "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) 페이지에서 시스템에 맞는 설치 프로그램을 받으세요. 개발자에 따르면 다른 사이트는 승인되지 않았습니다. 업데이트는 앱 내 Tauri 업데이터가 제공하며 개발자에 따르면 서명을 검증합니다. 2026년 12월 24일에 확인한 최신 버전은 1.17.0입니다."
          },
          {
            "q": "번역은 얼마나 정확한가요?",
            "a": "품질은 고른 모델과 게임에 따라 달라집니다. README는 실제 게임에서 테스트해 보라고 권하고 문자열별 품질 점수를 언급합니다. 작은 프로젝트로 먼저 시험하고 백업을 보관하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "GameStringer는 보유한 싱글 플레이 게임을 번역하고 싶고 원하는 AI 제공업체를 직접 연결할 수 있는 사용자에게 맞습니다. 세 데스크톱 시스템용 설치 프로그램, 문서화된 Ollama와 LM Studio 경로, 2026년 8월 17일자 버전 1.17.0, 2026년 12월 19일까지의 커밋이 있습니다(2026년 12월 24일 확인).",
          "주의할 점은 라이선스와 안전성입니다. 라이선스는 source-available이며 개인 사용으로 제한되고, 인젝션 방식은 개발자가 오탐이라고 하는 검사 프로그램 경고를 일으키며, 실행 중 기능은 Windows 전용입니다. 먼저 작은 싱글 플레이 게임에서 백업을 만들고 시험해 보세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GameStringer 웹사이트](https://gamestringer.ai) — 제품 페이지, FAQ, 제공업체 표, 푸터 링크.",
          "[GitHub 저장소](https://github.com/rouges78/GameStringer) — 1.17.0 README, 커밋 기록, 저장소 정보.",
          "[GitHub Releases](https://github.com/rouges78/GameStringer/releases) — 1.14.0~1.17.0의 날짜와 설치 파일.",
          "[LICENSE](https://github.com/rouges78/GameStringer/blob/main/LICENSE) — GameStringer Source Available License v1.1.",
          "[LEGAL.md](https://github.com/rouges78/GameStringer/blob/main/docs/LEGAL.md) — 법적 입장과 허용되는 사용.",
          "[ANTIVIRUS.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTIVIRUS.md) — 검사 프로그램 경고에 대한 개발자의 설명.",
          "[ANTI_PIRACY.md](https://github.com/rouges78/GameStringer/blob/main/docs/ANTI_PIRACY.md) — 불법 복제 방지 정책.",
          "[COMPAT_TELEMETRY.md](https://github.com/rouges78/GameStringer/blob/main/docs/COMPAT_TELEMETRY.md) — 선택형 호환성 원격 측정.",
          "[CRASH_REPORTING.md](https://github.com/rouges78/GameStringer/blob/main/docs/CRASH_REPORTING.md) — 선택형 충돌 보고서.",
          "[사용자 가이드](https://github.com/rouges78/GameStringer/blob/main/docs/USER_GUIDE_EN.md) — 작업 흐름, 제공업체, Offline Translator."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — GameStringer가 기기 내 번역용으로 소개하는 실행 환경.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — README에 나오는 두 번째 기기 내 선택지.",
          "[TranslateBooksWithLLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review) — Ollama나 클라우드 모델로 책 전체를 번역.",
          "[Lingarr 리뷰](/ko/power-local-llm/lingarr-review) — Ollama나 클라우드 서비스로 자막을 번역.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 셀프 호스팅 번역 서버와 API.",
          "[Local LLM Software Directory 전체](/ko/directory) — 모든 플랫폼의 로컬 AI 도구를 모은 더 넓은 디렉터리."
        ]
      }
    }
  }
}
