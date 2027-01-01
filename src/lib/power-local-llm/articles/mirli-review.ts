// Mirli (formerly Soundbox) Review. Slug: mirli-review. Sources read 2026-12-25, no hands-on testing: mirli.app (/, /download, /press),
// GitHub README, docs/PRIVACY.md, docs/VOICE-LAB-CONSENT.md, docs/DESKTOP.md, releases API (v0.10.0, 2026-12-16), issue tracker.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://mirli.app",
    "nugget": {
      "angle": "local voices, music and sound effects in one studio",
      "fact": "Mirli makes speech, cloned voices, music and sound effects on the user’s computer and offers an MCP server for coding agents.",
      "sourceUrl": "https://github.com/mirli-ai/soundbox#readme",
      "readDate": "2027-01-01"
    },
    "title": "Mirli Review: Local Voices, Music and Sound Effects",
    "seoTitle": "Mirli Review: Local Voices, Music and Sound Effects",
    "intro": "[Mirli](https://mirli.app), formerly Soundbox, is a free, MIT-licensed audio studio that makes speech, cloned voices, music and sound effects with open-weight models on your own computer. This review draws on the project website, documentation and repository.",
    "metaDescription": "Mirli is a free MIT studio that makes speech, cloned voices, songs and sound effects on your computer, with an MCP server for coding agents.",
    "twitterDescription": "Mirli is a free MIT studio that makes speech, cloned voices, songs and sound effects on your computer, with an MCP server for coding agents.",
    "audience": "Game makers, podcasters and audiobook producers who want local audio generation and need to know what they may sell.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "mirli review",
    "targetKeywords": [
      "mirli review",
      "soundbox mirli",
      "local elevenlabs alternative",
      "local suno alternative",
      "local sound effects generator",
      "offline voice cloning app",
      "mirli app"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli is a free, MIT-licensed studio that makes speech, cloned voices, music and sound effects on your own computer, and coding agents can drive it over MCP.** **What you may do with a file depends on the model that made it; the default Stable Audio models limit commercial use by revenue.**",
    "quickAnswerTop": {
      "en": {
        "question": "What can Mirli make on my computer?",
        "answer": "Speech, cloned voices, songs, instrumentals and sound effects, arranged on a timeline, with an MCP server for coding agents. What you may sell depends on each model’s licence: per the README, Stable Audio is free for commercial use below 1 million US dollars in revenue and ACE-Step 1.5 is MIT.",
        "bullets": [
          "The app and its source are MIT and free.",
          "The first use of a model downloads its weights.",
          "A graphics card helps a lot; CPU works but slowly."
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
        "label": "Before You Install Mirli",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Mirli?",
        "anchor": "what-is-mirli"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Mirli",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Stated by the Project",
        "anchor": "key-features"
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Mirli is a local audio studio for voices, music and sound effects that also offers an HTTP API and an MCP server for coding agents."
          },
          {
            "type": "plain-terms",
            "text": "You type a description or a script, and your own computer makes the sound instead of a paid cloud service."
          }
        ],
        "items": [
          "Maintenance: version 0.11.1 was released on 29 December 2026.",
          "Renamed: Soundbox is now Mirli; the repository and installer files keep the old name.",
          "Founder: Anthony Saviano, per the press page.",
          "Licence: MIT for the app; model weights differ.",
          "Hardware: NVIDIA or Apple silicon recommended; CPU takes minutes per clip."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s own site, documentation and repository. PromptQuorum has not installed or tested Mirli, so audio quality and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Mirli",
        "content": "**Check the licence of the model you plan to use and what your hardware can handle.**",
        "items": [
          "Licences: the [README](https://github.com/mirli-ai/soundbox#readme) lists Stable Audio 3.0 as Stability AI Community, MiniMax Music 3 as conditional and ACE-Step 1.5 as MIT; each card in the app shows its licence.",
          "Voices: the [consent page](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) says to clone someone else’s voice only with permission; Mirli does not check it for you.",
          "Windows: the installer is not signed, so SmartScreen warns on first launch.",
          "Known problem, as a user report: an [open issue](https://github.com/mirli-ai/soundbox/issues/287) says Windows 11 Smart App Control blocked the ACE-Step runtime in version 0.7.3.",
          "Alternatives: [LocalText2Voice](/power-local-llm/localtext2voice-review) for speech files on Windows or Linux, [Applio](/power-local-llm/applio-review) for voice conversion, [Izwi](/power-local-llm/izwi-review) for speech in and out."
        ],
        "note": "An issue report is a user’s account, not a confirmed defect. This is not legal advice."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "What Is Mirli?",
        "content": [
          "**Mirli combines generators and an editor in one app:** sound effects, instrumentals and songs, text-to-speech, voice cloning, stem separation, a multi-track timeline and an audiobook editor.",
          "The README counts 67 models in the catalog, four of them verified and on by default, all run by the audio.cpp runtime without Python. It was formerly called Soundbox; the command is now `mirli`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Mirli installs from a desktop installer on Windows, macOS and Linux; a Docker image and a source build also exist.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Download](https://mirli.app/download/), Windows 10 and 11 (x64)"
          },
          {
            "Option": "macOS",
            "How to get it": "[Download](https://mirli.app/download/), Apple silicon or Intel, signed and notarized"
          },
          {
            "Option": "Linux",
            "How to get it": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest), x64"
          },
          {
            "Option": "Price",
            "How to get it": "Free, MIT"
          },
          {
            "Option": "Website",
            "How to get it": "[mirli.app](https://mirli.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "The installer carries its own runtime; model files are downloaded on top. The hosted Mirli Cloud service is announced as coming soon and is not part of the free app."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Mirli",
        "content": [
          "**The order follows the desktop notes and README.**"
        ],
        "numberedItems": [
          "Download the installer for your system from the [download page](https://mirli.app/download/) or the latest release.",
          "Install it. On Windows, SmartScreen asks first (More info, then Run anyway); on Linux make the AppImage executable or install the `.deb`.",
          "Open SFX and describe the material, the action and the space.",
          "Check the licence shown, then let the model download on first use.",
          "Optional: connect a coding agent, for example `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**NVIDIA GPU:** CUDA; a few GB of VRAM covers the verified models, and MiniMax Music 3 wants about 10 GB.",
          "**Apple silicon:** runs with Metal.",
          "**AMD or Intel graphics:** CPU by default; Vulkan can be switched on but is not yet confirmed, per the README.",
          "**No dedicated GPU:** works, but a clip that takes seconds on a GPU takes minutes on the CPU.",
          "**Linux:** glibc 2.35 or newer."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Default model",
          "Good for",
          "Licence"
        ],
        "rows": [
          {
            "Default model": "Stable Audio 3.0 SFX",
            "Good for": "Sound effects and ambience",
            "Licence": "Stability AI Community"
          },
          {
            "Default model": "Stable Audio 3.0 Small Music",
            "Good for": "Instrumental music",
            "Licence": "Stability AI Community"
          },
          {
            "Default model": "ACE-Step 1.5 Turbo",
            "Good for": "Songs with lyrics",
            "Licence": "MIT"
          },
          {
            "Default model": "MiniMax Music 3",
            "Good for": "Songs with lyrics",
            "Licence": "MiniMax-Music3 Community"
          }
        ],
        "note": "The catalog lists 67 models; the README marks most of those beyond the defaults as unverified until someone reports."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Project",
        "content": [
          "**Main features as the project describes them.**"
        ],
        "items": [
          "**Sound effects and ambience:** WAV files from a text description.",
          "**Music:** instrumentals and songs from a style prompt or lyric sheet, with extend and repaint.",
          "**Speech:** 45 text-to-speech models and voice cloning from up to five clips.",
          "**Streaming:** an endpoint that sends speech while it is still being made.",
          "**Studio and audiobooks:** timeline, effects, cast voices and chapter export.",
          "**Agents and API:** MCP server with 54 tools and OpenAI-compatible speech routes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Game sounds:** ask a coding agent to add a door slam or a coin pickup to a project.",
          "**Audiobook:** import an EPUB or PDF, cast voices and export chapters.",
          "**Speech for other apps:** point an OpenAI-style base URL at `http://127.0.0.1:17494/v1`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Selling a file without reading the model card.** The licence of the model applies, not only the MIT licence of the app.",
          "**Opening a server install to the network.** There is no authentication unless you set `MIRLI_API_TOKEN`.",
          "**AppImage does not start.** The desktop notes list FUSE 2 (`libfuse2`, on Ubuntu 24.04 `libfuse2t64`) as a requirement."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [privacy document](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), the desktop app keeps prompts, voices and sounds on your computer.** It does make requests of its own: a daily update check with version and platform, a star-count request and a runtime version check. All stop when you turn update checks off.",
          "The web creator is different: mirli.app and web.mirli.app send daily usage counts, and Google Analytics loads only if you allow it. Hosted providers you add yourself receive the text you send them."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s statements."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[LocalText2Voice](/power-local-llm/localtext2voice-review)",
            "Platforms": "Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Text-to-speech desktop app, no music or effects"
          },
          {
            "App": "[Applio](/power-local-llm/applio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Focused on voice conversion and training"
          },
          {
            "App": "[Izwi](/power-local-llm/izwi-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Local speech-to-text and text-to-speech engine"
          }
        ],
        "note": "Check each project’s licence and its models’ licences."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a graphics card?",
            "a": "No, but the project says a clip that takes seconds on a GPU takes minutes on the CPU."
          },
          {
            "q": "Can coding agents use Mirli?",
            "a": "Yes. It offers an MCP server at a local address for Claude Code, Cursor and other clients."
          },
          {
            "q": "How do I remove it?",
            "a": "Delete the app and the .mirli folder in your home directory; the README says there is no account to close."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Mirli fits people who want one local app for voices, music and effects and will read the licence on each model card. Do not assume that free means free to sell. It is not a fit if you need tested audio quality or only have a slow CPU."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Mirli website](https://mirli.app), [download page](https://mirli.app/download/) and [press page](https://mirli.app/press/), read 25 December 2026.",
          "[README](https://github.com/mirli-ai/soundbox#readme) and [release 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[Privacy document](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), [consent page](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) and [desktop notes](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LocalText2Voice](/power-local-llm/localtext2voice-review) — local text-to-speech on Windows and Linux.",
          "[Applio](/power-local-llm/applio-review) — local voice conversion.",
          "[Izwi](/power-local-llm/izwi-review) — local speech engine.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mirli Review: Local Voices, Music and Sound Effects",
      "description": "Mirli is a free MIT studio that makes speech, cloned voices, songs and sound effects on your computer, with an MCP server for coding agents.",
      "url": "https://www.promptquorum.com/power-local-llm/mirli-review",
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
          "name": "Mirli"
        },
        {
          "@type": "Thing",
          "name": "Text-to-speech"
        },
        {
          "@type": "Thing",
          "name": "Local audio generation"
        },
        {
          "@type": "Thing",
          "name": "Voice cloning"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mirli-review"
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
          "name": "Mirli Review",
          "item": "https://www.promptquorum.com/power-local-llm/mirli-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirli Review: Stimmen, Musik und Soundeffekte lokal",
    "seoTitle": "Mirli Review: Stimmen, Musik und Soundeffekte lokal",
    "intro": "[Mirli](https://mirli.app), früher Soundbox, ist ein kostenloses Audiostudio unter MIT-Lizenz, das Sprache, geklonte Stimmen, Musik und Soundeffekte mit offenen Modellen auf dem eigenen Rechner erzeugt. Diese Rezension stützt sich auf Website, Dokumentation und Repository des Projekts.",
    "metaDescription": "Mirli ist ein kostenloses MIT-Studio für Sprache, geklonte Stimmen, Songs und Soundeffekte auf dem eigenen Rechner, mit MCP-Server für Coding-Agents.",
    "twitterDescription": "Mirli ist ein kostenloses MIT-Studio für Sprache, geklonte Stimmen, Songs und Soundeffekte auf dem eigenen Rechner, mit MCP-Server für Coding-Agents.",
    "audience": "Spieleentwickler, Podcaster und Hörbuchproduzenten, die Audio lokal erzeugen wollen und wissen müssen, was sie verkaufen dürfen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "mirli review",
    "targetKeywords": [
      "mirli review",
      "soundbox mirli",
      "elevenlabs alternative lokal",
      "suno alternative lokal",
      "soundeffekte generator lokal",
      "stimmen klonen offline",
      "mirli app"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli ist ein kostenloses Studio unter MIT-Lizenz, das Sprache, geklonte Stimmen, Musik und Soundeffekte auf Ihrem Rechner erzeugt, und Coding-Agents steuern es über MCP.** **Was Sie mit einer Datei tun dürfen, hängt vom erzeugenden Modell ab; die Standardmodelle von Stable Audio begrenzen die kommerzielle Nutzung nach Umsatz.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was kann Mirli auf meinem Rechner erzeugen?",
        "answer": "Sprache, geklonte Stimmen, Songs, Instrumentals und Soundeffekte, auf einer Zeitleiste angeordnet, mit MCP-Server für Coding-Agents. Was Sie verkaufen dürfen, hängt von der Modelllizenz ab: Laut README ist Stable Audio unter 1 Million US-Dollar Umsatz kommerziell frei, ACE-Step 1.5 steht unter MIT.",
        "bullets": [
          "App und Quellcode stehen unter MIT und sind kostenlos.",
          "Beim ersten Einsatz eines Modells werden dessen Gewichte geladen.",
          "Eine Grafikkarte hilft sehr; die CPU geht, aber langsam."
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
        "label": "Vor der Installation von Mirli",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Mirli?",
        "anchor": "what-is-mirli"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Mirli einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Projekt",
        "anchor": "key-features"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Mirli ist ein lokales Audiostudio für Stimmen, Musik und Soundeffekte, das auch eine HTTP-API und einen MCP-Server für Coding-Agenten bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben einen Klang oder schreiben ein Skript, und Ihr eigener Rechner erzeugt den Ton statt eines bezahlten Cloud-Dienstes."
          }
        ],
        "items": [
          "Pflegestand: Version 0.11.1 erschien am 29. Dezember 2026.",
          "Umbenannt: Soundbox heißt jetzt Mirli; Repository und Installationsdateien behalten den alten Namen.",
          "Gründer: Anthony Saviano laut Presseseite.",
          "Lizenz: MIT für die App; Modellgewichte abweichend.",
          "Hardware: NVIDIA oder Apple Silicon empfohlen; auf der CPU dauert ein Clip Minuten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation und Repository des Projekts. PromptQuorum hat Mirli weder installiert noch getestet; Klangqualität und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Mirli",
        "content": "**Prüfen Sie die Lizenz des gewünschten Modells und was Ihre Hardware schafft.**",
        "items": [
          "Lizenzen: Das [README](https://github.com/mirli-ai/soundbox#readme) führt Stable Audio 3.0 unter Stability AI Community, MiniMax Music 3 als bedingt und ACE-Step 1.5 unter MIT; jede Modellkarte in der App zeigt ihre Lizenz.",
          "Stimmen: Laut [Einwilligungsseite](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) darf man fremde Stimmen nur mit Erlaubnis klonen; Mirli prüft das nicht für Sie.",
          "Windows: Der Installer ist nicht signiert, daher warnt SmartScreen beim ersten Start.",
          "Bekanntes Problem laut Nutzerbericht: Ein [offenes Issue](https://github.com/mirli-ai/soundbox/issues/287) meldet, dass Smart App Control unter Windows 11 in Version 0.7.3 die ACE-Step-Laufzeit blockierte.",
          "Alternativen: [LocalText2Voice](/de/power-local-llm/localtext2voice-review) für Sprachdateien unter Windows oder Linux, [Applio](/de/power-local-llm/applio-review) für Stimmumwandlung, [Izwi](/de/power-local-llm/izwi-review) für Spracherkennung und -ausgabe."
        ],
        "note": "Ein Issue ist der Bericht eines Nutzers, kein bestätigter Fehler. Dies ist keine Rechtsberatung."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "Was ist Mirli?",
        "content": [
          "**Mirli vereint Generatoren und Editor in einer App:** Soundeffekte, Instrumentals und Songs, Sprachausgabe, Stimmenklonen, Stem-Trennung, eine Mehrspur-Zeitleiste und einen Hörbuch-Editor.",
          "Das README nennt 67 Modelle im Katalog, vier davon geprüft und voreingestellt, alle über die Laufzeit audio.cpp ohne Python. Früher hieß das Programm Soundbox; der Befehl heißt jetzt `mirli`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Mirli wird unter Windows, macOS und Linux per Installer eingerichtet; außerdem gibt es ein Docker-Image und den Bau aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "[Download](https://mirli.app/download/), Windows 10 und 11 (x64)"
          },
          {
            "Option": "macOS",
            "So erhalten Sie es": "[Download](https://mirli.app/download/), Apple Silicon oder Intel, signiert und notarisiert"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest), x64"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos, MIT"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[mirli.app](https://mirli.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "Der Installer bringt seine Laufzeit mit; Modelldateien kommen zusätzlich. Der gehostete Dienst Mirli Cloud ist als demnächst angekündigt und nicht Teil der kostenlosen App."
      },
      "setup": {
        "id": "setup",
        "title": "Mirli einrichten",
        "content": [
          "**Die Reihenfolge folgt den Desktop-Hinweisen und dem README.**"
        ],
        "numberedItems": [
          "Den Installer für Ihr System von der [Download-Seite](https://mirli.app/download/) oder aus dem neuesten Release laden.",
          "Installieren. Unter Windows fragt zuerst SmartScreen (Weitere Informationen, dann Trotzdem ausführen); unter Linux das AppImage ausführbar machen oder das `.deb` installieren.",
          "SFX öffnen und Material, Aktion und Raum beschreiben.",
          "Die angezeigte Lizenz prüfen und das Modell beim ersten Einsatz laden lassen.",
          "Optional: einen Coding-Agent verbinden, etwa `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**NVIDIA-GPU:** CUDA; wenige GB VRAM reichen für die geprüften Modelle, MiniMax Music 3 will rund 10 GB.",
          "**Apple Silicon:** läuft mit Metal.",
          "**AMD- oder Intel-Grafik:** standardmäßig CPU; Vulkan lässt sich zuschalten, ist laut README aber noch nicht bestätigt.",
          "**Ohne eigene GPU:** funktioniert, doch was auf der GPU Sekunden dauert, braucht auf der CPU Minuten.",
          "**Linux:** glibc 2.35 oder neuer."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Standardmodell",
          "Geeignet für",
          "Lizenz"
        ],
        "rows": [
          {
            "Standardmodell": "Stable Audio 3.0 SFX",
            "Geeignet für": "Soundeffekte und Atmosphäre",
            "Lizenz": "Stability AI Community"
          },
          {
            "Standardmodell": "Stable Audio 3.0 Small Music",
            "Geeignet für": "Instrumentalmusik",
            "Lizenz": "Stability AI Community"
          },
          {
            "Standardmodell": "ACE-Step 1.5 Turbo",
            "Geeignet für": "Songs mit Text",
            "Lizenz": "MIT"
          },
          {
            "Standardmodell": "MiniMax Music 3",
            "Geeignet für": "Songs mit Text",
            "Lizenz": "MiniMax-Music3 Community"
          }
        ],
        "note": "Der Katalog nennt 67 Modelle; die meisten außer den Standardmodellen führt das README als ungeprüft, bis jemand berichtet."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projekt",
        "content": [
          "**Die wichtigsten Funktionen laut Projekt.**"
        ],
        "items": [
          "**Soundeffekte und Ambiente:** WAV-Dateien aus einer Textbeschreibung.",
          "**Musik:** Instrumentals und Songs aus Stilvorgabe oder Liedtext, mit Verlängern und Neuausarbeiten.",
          "**Sprache:** 45 Text-to-Speech-Modelle und Stimmenklonen aus bis zu fünf Aufnahmen.",
          "**Streaming:** ein Endpunkt, der Sprache schon während der Erzeugung liefert.",
          "**Studio und Hörbücher:** Zeitleiste, Effekte, besetzte Stimmen und Kapitelexport.",
          "**Agenten und API:** MCP-Server mit 54 Werkzeugen und Sprach-Routen im OpenAI-Stil."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Spielsounds:** einen Coding-Agent ein Türknallen oder Münzgeräusch ins Projekt einfügen lassen.",
          "**Hörbuch:** EPUB oder PDF importieren, Stimmen zuweisen, Kapitel exportieren.",
          "**Sprache für andere Apps:** eine OpenAI-artige Basis-URL auf `http://127.0.0.1:17494/v1` setzen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Dateien verkaufen, ohne die Modellkarte zu lesen.** Es gilt die Lizenz des Modells, nicht nur die MIT-Lizenz der App.",
          "**Eine Serverinstallation ins Netz öffnen.** Ohne `MIRLI_API_TOKEN` gibt es keine Anmeldung.",
          "**AppImage startet nicht.** Die Desktop-Hinweise nennen FUSE 2 (`libfuse2`, unter Ubuntu 24.04 `libfuse2t64`) als Voraussetzung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzdokument](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md) behält die Desktop-App Eingaben, Stimmen und Klänge auf Ihrem Rechner.** Eigene Anfragen stellt sie trotzdem: eine tägliche Update-Prüfung mit Version und Plattform, eine Abfrage der Sternezahl und eine Laufzeit-Versionsprüfung. Alle enden, wenn Sie die Update-Prüfung abschalten.",
          "Der Web-Ersteller ist anders: mirli.app und web.mirli.app senden tägliche Nutzungszähler, und Google Analytics lädt nur mit Ihrer Zustimmung. Selbst hinzugefügte Cloud-Anbieter erhalten den Text, den Sie ihnen senden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LocalText2Voice](/de/power-local-llm/localtext2voice-review)",
            "Plattformen": "Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-App nur für Sprachausgabe, ohne Musik und Effekte"
          },
          {
            "App": "[Applio](/de/power-local-llm/applio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Auf Stimmumwandlung und Training ausgerichtet"
          },
          {
            "App": "[Izwi](/de/power-local-llm/izwi-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Lokale Engine für Spracherkennung und -ausgabe"
          }
        ],
        "note": "Prüfen Sie die Lizenz jedes Projekts und seiner Modelle."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Nein, doch laut Projekt dauert ein Clip, der auf der GPU Sekunden braucht, auf der CPU Minuten."
          },
          {
            "q": "Können Coding-Agenten Mirli nutzen?",
            "a": "Ja. Es bietet einen MCP-Server unter einer lokalen Adresse für Claude Code, Cursor und andere Clients."
          },
          {
            "q": "Wie entferne ich Mirli?",
            "a": "App und den Ordner .mirli im Benutzerverzeichnis löschen; laut README gibt es kein Konto zu schließen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Mirli passt zu Menschen, die eine lokale App für Stimmen, Musik und Effekte wollen und die Lizenz jeder Modellkarte lesen. Kostenlos heißt nicht, dass man das Ergebnis frei verkaufen darf. Wer geprüfte Klangqualität braucht oder nur eine langsame CPU hat, ist falsch."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Mirli-Website](https://mirli.app), [Downloadseite](https://mirli.app/download/) und [Presseseite](https://mirli.app/press/), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/mirli-ai/soundbox#readme) und [Release 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[Datenschutzdokument](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), [Einwilligungsseite](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) und [Desktop-Hinweise](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LocalText2Voice](/de/power-local-llm/localtext2voice-review) — lokale Sprachausgabe unter Windows und Linux.",
          "[Applio](/de/power-local-llm/applio-review) — lokale Stimmumwandlung.",
          "[Izwi](/de/power-local-llm/izwi-review) — lokale Sprach-Engine.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirli Review : voix, musique et bruitages en local",
    "seoTitle": "Mirli Review : voix, musique et bruitages en local",
    "intro": "[Mirli](https://mirli.app), anciennement Soundbox, est un studio audio gratuit sous licence MIT qui produit de la parole, des voix clonées, de la musique et des bruitages avec des modèles à poids ouverts sur votre ordinateur. Cet article repose sur le site, la documentation et le dépôt du projet.",
    "metaDescription": "Mirli est un studio MIT gratuit qui crée voix, voix clonées, chansons et bruitages sur votre ordinateur, avec un serveur MCP pour les agents.",
    "twitterDescription": "Mirli est un studio MIT gratuit qui crée voix, voix clonées, chansons et bruitages sur votre ordinateur, avec un serveur MCP pour les agents.",
    "audience": "Créateurs de jeux, podcasteurs et producteurs de livres audio qui veulent générer en local et savoir ce qu’ils peuvent vendre.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "mirli avis",
    "targetKeywords": [
      "mirli avis",
      "soundbox mirli",
      "alternative locale elevenlabs",
      "alternative locale suno",
      "générateur de bruitages local",
      "clonage de voix hors ligne",
      "mirli application"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli est un studio gratuit sous licence MIT qui crée de la parole, des voix clonées, de la musique et des bruitages sur votre ordinateur, et les agents de code le pilotent par MCP.** **Ce que vous pouvez faire d’un fichier dépend du modèle ; les modèles Stable Audio par défaut limitent l’usage commercial selon le chiffre d’affaires.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que peut créer Mirli sur mon ordinateur ?",
        "answer": "De la parole, des voix clonées, des chansons, des instrumentaux et des bruitages, montés sur une timeline, avec un serveur MCP pour les agents de code. Ce que vous pouvez vendre dépend de la licence du modèle : selon le README, Stable Audio est libre commercialement sous 1 million de dollars de chiffre d’affaires et ACE-Step 1.5 est sous MIT.",
        "bullets": [
          "L’application et son code sont sous MIT et gratuits.",
          "La première utilisation d’un modèle télécharge ses poids.",
          "Une carte graphique aide beaucoup ; le processeur fonctionne, lentement."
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
        "label": "Avant d’installer Mirli",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Mirli ?",
        "anchor": "what-is-mirli"
      },
      {
        "label": "Téléchargement et installation",
        "anchor": "get-it"
      },
      {
        "label": "Installer Mirli",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions annoncées par le projet",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Circulation des données et confidentialité",
        "anchor": "privacy"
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
            "text": "Mirli est un studio audio local pour voix, musique et bruitages, avec aussi une API HTTP et un serveur MCP pour les agents de code."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez un son ou tapez un texte, et votre ordinateur le fabrique au lieu d’un service cloud payant."
          }
        ],
        "items": [
          "Maintenance : la version 0.11.1 est sortie le 29 décembre 2026.",
          "Nouveau nom : Soundbox s’appelle désormais Mirli ; le dépôt et les installateurs gardent l’ancien nom.",
          "Fondateur : Anthony Saviano, selon la page presse.",
          "Licence : MIT pour l’application ; les poids diffèrent.",
          "Matériel : NVIDIA ou Apple Silicon conseillés ; sur processeur, un extrait prend des minutes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation et le dépôt du projet. PromptQuorum n’a ni installé ni testé Mirli ; qualité sonore et vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Mirli",
        "content": "**Vérifiez la licence du modèle visé et ce que votre matériel supporte.**",
        "items": [
          "Licences : le [README](https://github.com/mirli-ai/soundbox#readme) classe Stable Audio 3.0 sous Stability AI Community, MiniMax Music 3 en conditionnel et ACE-Step 1.5 sous MIT ; chaque fiche dans l’application affiche sa licence.",
          "Voix : la [page consentement](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) dit de cloner la voix d’autrui seulement avec son accord ; Mirli ne le vérifie pas.",
          "Windows : l’installateur n’est pas signé, SmartScreen avertit donc au premier lancement.",
          "Problème connu, signalé par un utilisateur : un [ticket ouvert](https://github.com/mirli-ai/soundbox/issues/287) indique que Smart App Control sous Windows 11 a bloqué le runtime ACE-Step en version 0.7.3.",
          "Alternatives : [LocalText2Voice](/fr/power-local-llm/localtext2voice-review) pour des fichiers vocaux sous Windows ou Linux, [Applio](/fr/power-local-llm/applio-review) pour la conversion de voix, [Izwi](/fr/power-local-llm/izwi-review) pour la reconnaissance et la synthèse."
        ],
        "note": "Un ticket est le récit d’un utilisateur, pas un défaut confirmé. Ceci ne constitue pas un conseil juridique."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "Qu’est-ce que Mirli ?",
        "content": [
          "**Mirli réunit générateurs et éditeur dans une seule application :** bruitages, instrumentaux et chansons, synthèse vocale, clonage de voix, séparation de pistes, chronologie multipiste et éditeur de livres audio.",
          "Le README compte 67 modèles au catalogue, dont quatre vérifiés et activés par défaut, tous exécutés par le moteur audio.cpp sans Python. Le programme s’appelait Soundbox ; la commande est désormais `mirli`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement et installation",
        "content": [
          "**Mirli s’installe avec un installateur sous Windows, macOS et Linux ; il existe aussi une image Docker et la compilation depuis le code.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Download](https://mirli.app/download/), Windows 10 et 11 (x64)"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "[Download](https://mirli.app/download/), Apple Silicon ou Intel, signé et notarié"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest), x64"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit, MIT"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[mirli.app](https://mirli.app)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "L’installateur embarque son moteur ; les fichiers de modèles s’ajoutent. Le service hébergé Mirli Cloud est annoncé comme à venir et ne fait pas partie de l’application gratuite."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Mirli",
        "content": [
          "**L’ordre suit les notes desktop et le README.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur depuis la [page de téléchargement](https://mirli.app/download/) ou la dernière version.",
          "Installez-le. Sous Windows, SmartScreen demande d’abord confirmation (Informations complémentaires, puis Exécuter quand même) ; sous Linux, rendez l’AppImage exécutable ou installez le `.deb`.",
          "Ouvrez SFX et décrivez la matière, l’action et l’espace.",
          "Vérifiez la licence affichée, puis laissez le modèle se télécharger au premier usage.",
          "Facultatif : reliez un agent, par exemple `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**GPU NVIDIA :** CUDA ; quelques Go de VRAM suffisent aux modèles vérifiés, MiniMax Music 3 en veut environ 10.",
          "**Apple Silicon :** fonctionne avec Metal.",
          "**Graphique AMD ou Intel :** CPU par défaut ; Vulkan s’active mais n’est pas encore confirmé selon le README.",
          "**Sans GPU dédié :** cela marche, mais ce qui prend des secondes sur GPU prend des minutes sur CPU.",
          "**Linux :** glibc 2.35 ou plus récent."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Modèle par défaut",
          "Pour",
          "Licence"
        ],
        "rows": [
          {
            "Modèle par défaut": "Stable Audio 3.0 SFX",
            "Pour": "Bruitages et ambiances",
            "Licence": "Stability AI Community"
          },
          {
            "Modèle par défaut": "Stable Audio 3.0 Small Music",
            "Pour": "Musique instrumentale",
            "Licence": "Stability AI Community"
          },
          {
            "Modèle par défaut": "ACE-Step 1.5 Turbo",
            "Pour": "Chansons avec paroles",
            "Licence": "MIT"
          },
          {
            "Modèle par défaut": "MiniMax Music 3",
            "Pour": "Chansons avec paroles",
            "Licence": "MiniMax-Music3 Community"
          }
        ],
        "note": "Le catalogue compte 67 modèles ; le README marque la plupart de ceux hors défaut comme non vérifiés tant que personne n’a fait de retour."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**Principales fonctions selon le projet.**"
        ],
        "items": [
          "**Bruitages et ambiances :** fichiers WAV à partir d’une description.",
          "**Musique :** instrumentaux et chansons à partir d’un style ou de paroles, avec prolongation et retouche.",
          "**Parole :** 45 modèles de synthèse et clonage à partir de cinq extraits au plus.",
          "**Flux :** un point d’accès qui envoie la parole pendant sa génération.",
          "**Studio et livres audio :** chronologie, effets, voix distribuées et export par chapitres.",
          "**Agents et API :** serveur MCP de 54 outils et routes vocales de style OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Sons de jeu :** demandez à un agent d’ajouter un claquement de porte ou un bruit de pièce au projet.",
          "**Livre audio :** importez un EPUB ou un PDF, attribuez les voix, exportez les chapitres.",
          "**Voix pour d’autres applications :** pointez une URL de base de type OpenAI vers `http://127.0.0.1:17494/v1`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Vendre un fichier sans lire la fiche du modèle.** C’est la licence du modèle qui s’applique, pas seulement la licence MIT de l’application.",
          "**Ouvrir une installation serveur au réseau.** Sans `MIRLI_API_TOKEN`, il n’y a pas d’authentification.",
          "**L’AppImage ne démarre pas.** Les notes desktop exigent FUSE 2 (`libfuse2`, sur Ubuntu 24.04 `libfuse2t64`)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon le [document de confidentialité](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), l’application de bureau garde textes, voix et sons sur votre ordinateur.** Elle envoie toutefois ses propres requêtes : une vérification quotidienne de mise à jour avec version et plateforme, une demande du nombre d’étoiles et un contrôle de version du moteur. Toutes cessent si vous désactivez la vérification.",
          "Le créateur web diffère : mirli.app et web.mirli.app envoient des compteurs d’usage quotidiens, et Google Analytics ne se charge qu’avec votre accord. Les fournisseurs hébergés que vous ajoutez reçoivent le texte envoyé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[LocalText2Voice](/fr/power-local-llm/localtext2voice-review)",
            "Plateformes": "Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de synthèse vocale seule, sans musique ni effets"
          },
          {
            "Application": "[Applio](/fr/power-local-llm/applio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Centré sur la conversion de voix et l’entraînement"
          },
          {
            "Application": "[Izwi](/fr/power-local-llm/izwi-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Moteur local de reconnaissance et synthèse vocales"
          }
        ],
        "note": "Vérifiez la licence de chaque projet et de ses modèles."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Non, mais selon le projet un extrait de quelques secondes sur GPU prend des minutes sur processeur."
          },
          {
            "q": "Les agents de code peuvent-ils utiliser Mirli ?",
            "a": "Oui. Un serveur MCP à une adresse locale sert Claude Code, Cursor et d’autres clients."
          },
          {
            "q": "Comment le désinstaller ?",
            "a": "Supprimez l’application et le dossier .mirli de votre répertoire personnel ; le README dit qu’aucun compte n’est à fermer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Mirli convient à qui veut une seule application locale pour voix, musique et bruitages et lit la licence de chaque modèle. Gratuit ne veut pas dire libre à la vente. Ce n’est pas pour vous si vous exigez une qualité testée ou n’avez qu’un processeur lent."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Mirli](https://mirli.app), [page de téléchargement](https://mirli.app/download/) et [page presse](https://mirli.app/press/), lus le 25 décembre 2026.",
          "[README](https://github.com/mirli-ai/soundbox#readme) et [version 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[Document de confidentialité](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), [page consentement](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) et [notes de bureau](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LocalText2Voice](/fr/power-local-llm/localtext2voice-review) — synthèse vocale locale sous Windows et Linux.",
          "[Applio](/fr/power-local-llm/applio-review) — conversion de voix locale.",
          "[Izwi](/fr/power-local-llm/izwi-review) — moteur vocal local.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirli Review: voces, música y efectos en tu propio PC",
    "seoTitle": "Mirli Review: voces, música y efectos en tu propio PC",
    "intro": "[Mirli](https://mirli.app), antes Soundbox, es un estudio de audio gratuito con licencia MIT que crea voz, voces clonadas, música y efectos de sonido con modelos de pesos abiertos en tu ordenador. Este análisis se basa en la web, la documentación y el repositorio del proyecto.",
    "metaDescription": "Mirli es un estudio MIT gratuito que crea voz, voces clonadas, canciones y efectos de sonido en tu ordenador, con servidor MCP para agentes.",
    "twitterDescription": "Mirli es un estudio MIT gratuito que crea voz, voces clonadas, canciones y efectos de sonido en tu ordenador, con servidor MCP para agentes.",
    "audience": "Creadores de juegos, podcasts y audiolibros que quieren generar audio en local y saber qué pueden vender.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "mirli reseña",
    "targetKeywords": [
      "mirli reseña",
      "soundbox mirli",
      "alternativa local a elevenlabs",
      "alternativa local a suno",
      "generador de efectos de sonido local",
      "clonar voz sin conexión",
      "mirli app"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli es un estudio gratuito con licencia MIT que crea voz, voces clonadas, música y efectos de sonido en tu ordenador, y los agentes de programación lo manejan por MCP.** **Lo que puedes hacer con un archivo depende del modelo; los modelos Stable Audio por defecto limitan el uso comercial según los ingresos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué puede crear Mirli en mi ordenador?",
        "answer": "Voz, voces clonadas, canciones, instrumentales y efectos, ordenados en una línea de tiempo, con servidor MCP para agentes. Lo que puedes vender depende de la licencia del modelo: según el README, Stable Audio es libre para uso comercial por debajo de 1 millón de dólares de ingresos y ACE-Step 1.5 es MIT.",
        "bullets": [
          "La app y su código son MIT y gratuitos.",
          "El primer uso de un modelo descarga sus pesos.",
          "Una tarjeta gráfica ayuda mucho; la CPU funciona, pero despacio."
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
        "label": "Antes de instalar Mirli",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Mirli?",
        "anchor": "what-is-mirli"
      },
      {
        "label": "Descarga e instalación",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Mirli",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones que declara el proyecto",
        "anchor": "key-features"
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Mirli es un estudio de audio local para voces, música y efectos que además ofrece una API HTTP y un servidor MCP para agentes de código."
          },
          {
            "type": "plain-terms",
            "text": "Describes un sonido o escribes un guion y tu propio ordenador lo crea en lugar de un servicio en la nube de pago."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.11.1 salió el 29 de diciembre de 2026.",
          "Cambio de nombre: Soundbox ahora es Mirli; el repositorio y los instaladores conservan el nombre antiguo.",
          "Fundador: Anthony Saviano, según la página de prensa.",
          "Licencia: MIT para la app; los pesos varían.",
          "Hardware: se recomienda NVIDIA o Apple Silicon; en CPU un clip tarda minutos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación y el repositorio del proyecto. PromptQuorum no ha instalado ni probado Mirli; no se valoran calidad ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Mirli",
        "content": "**Revisa la licencia del modelo que vayas a usar y lo que aguanta tu hardware.**",
        "items": [
          "Licencias: el [README](https://github.com/mirli-ai/soundbox#readme) marca Stable Audio 3.0 como Stability AI Community, MiniMax Music 3 como condicional y ACE-Step 1.5 como MIT; cada ficha en la app muestra la suya.",
          "Voces: la [página de consentimiento](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) dice que solo clones la voz de otra persona con permiso; Mirli no lo comprueba.",
          "Windows: el instalador no está firmado, así que SmartScreen avisa al primer arranque.",
          "Problema conocido, según un usuario: una [incidencia abierta](https://github.com/mirli-ai/soundbox/issues/287) indica que Smart App Control en Windows 11 bloqueó el motor de ACE-Step en la versión 0.7.3.",
          "Alternativas: [LocalText2Voice](/es/power-local-llm/localtext2voice-review) para archivos de voz en Windows o Linux, [Applio](/es/power-local-llm/applio-review) para conversión de voz, [Izwi](/es/power-local-llm/izwi-review) para reconocimiento y síntesis."
        ],
        "note": "Una incidencia es el relato de un usuario, no un fallo confirmado. Esto no es asesoramiento legal."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "¿Qué es Mirli?",
        "content": [
          "**Mirli reúne generadores y editor en una app:** efectos, instrumentales y canciones, texto a voz, clonación de voz, separación de pistas, línea de tiempo multipista y editor de audiolibros.",
          "El README cuenta 67 modelos en el catálogo, cuatro verificados y activos por defecto, todos ejecutados con audio.cpp sin Python. Antes se llamaba Soundbox; el comando es ahora `mirli`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga e instalación",
        "content": [
          "**Mirli se instala con un instalador en Windows, macOS y Linux; también hay imagen Docker y compilación desde el código.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Download](https://mirli.app/download/), Windows 10 y 11 (x64)"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[Download](https://mirli.app/download/), Apple Silicon o Intel, firmado y notarizado"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest), x64"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis, MIT"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[mirli.app](https://mirli.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "El instalador incluye su motor; los modelos se descargan aparte. El servicio alojado Mirli Cloud está anunciado como próximo y no forma parte de la app gratuita."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Mirli",
        "content": [
          "**El orden sigue las notas de escritorio y el README.**"
        ],
        "numberedItems": [
          "Descarga el instalador desde la [página de descargas](https://mirli.app/download/) o la última versión.",
          "Instálalo. En Windows, SmartScreen pregunta primero (Más información y Ejecutar de todas formas); en Linux haz ejecutable el AppImage o instala el `.deb`.",
          "Abre SFX y describe el material, la acción y el espacio.",
          "Revisa la licencia mostrada y deja que el modelo se descargue al primer uso.",
          "Opcional: conecta un agente, por ejemplo `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**GPU NVIDIA:** CUDA; con unos pocos GB de VRAM bastan los modelos verificados y MiniMax Music 3 pide unos 10 GB.",
          "**Apple Silicon:** funciona con Metal.",
          "**Gráficos AMD o Intel:** CPU por defecto; Vulkan se puede activar pero, según el README, aún no está confirmado.",
          "**Sin GPU dedicada:** funciona, pero lo que tarda segundos en GPU tarda minutos en CPU.",
          "**Linux:** glibc 2.35 o posterior."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Modelo por defecto",
          "Para",
          "Licencia"
        ],
        "rows": [
          {
            "Modelo por defecto": "Stable Audio 3.0 SFX",
            "Para": "Efectos y ambientes",
            "Licencia": "Stability AI Community"
          },
          {
            "Modelo por defecto": "Stable Audio 3.0 Small Music",
            "Para": "Música instrumental",
            "Licencia": "Stability AI Community"
          },
          {
            "Modelo por defecto": "ACE-Step 1.5 Turbo",
            "Para": "Canciones con letra",
            "Licencia": "MIT"
          },
          {
            "Modelo por defecto": "MiniMax Music 3",
            "Para": "Canciones con letra",
            "Licencia": "MiniMax-Music3 Community"
          }
        ],
        "note": "El catálogo tiene 67 modelos; el README marca la mayoría fuera de los predeterminados como sin verificar hasta que alguien informe."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que declara el proyecto",
        "content": [
          "**Funciones principales según el proyecto.**"
        ],
        "items": [
          "**Efectos y ambientes:** archivos WAV a partir de una descripción.",
          "**Música:** instrumentales y canciones desde un estilo o una letra, con extensión y retoque.",
          "**Voz:** 45 modelos de texto a voz y clonación con hasta cinco clips.",
          "**Streaming:** una ruta que envía la voz mientras se genera.",
          "**Estudio y audiolibros:** línea de tiempo, efectos, reparto de voces y exportación por capítulos.",
          "**Agentes y API:** servidor MCP con 54 herramientas y rutas de voz estilo OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Sonidos de juego:** pide a un agente que añada un portazo o una moneda al proyecto.",
          "**Audiolibro:** importa un EPUB o PDF, asigna voces y exporta capítulos.",
          "**Voz para otras apps:** apunta una URL base tipo OpenAI a `http://127.0.0.1:17494/v1`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Vender un archivo sin leer la ficha del modelo.** Rige la licencia del modelo, no solo la MIT de la app.",
          "**Abrir a la red una instalación de servidor.** Sin `MIRLI_API_TOKEN` no hay autenticación.",
          "**El AppImage no arranca.** Las notas de escritorio piden FUSE 2 (`libfuse2`, en Ubuntu 24.04 `libfuse2t64`)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el [documento de privacidad](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), la app de escritorio conserva textos, voces y sonidos en tu ordenador.** Aun así hace peticiones propias: una comprobación diaria de actualizaciones con versión y plataforma, una consulta de estrellas y una comprobación de versión del motor. Todas cesan si desactivas las actualizaciones.",
          "El creador web es distinto: mirli.app y web.mirli.app envían recuentos de uso diarios, y Google Analytics solo se carga si lo permites. Los proveedores que añadas reciben el texto que les envíes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del proyecto."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[LocalText2Voice](/es/power-local-llm/localtext2voice-review)",
            "Plataformas": "Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App solo de texto a voz, sin música ni efectos"
          },
          {
            "Aplicación": "[Applio](/es/power-local-llm/applio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Centrado en conversión de voz y entrenamiento"
          },
          {
            "Aplicación": "[Izwi](/es/power-local-llm/izwi-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Motor local de reconocimiento y síntesis de voz"
          }
        ],
        "note": "Consulta la licencia de cada proyecto y de sus modelos."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una tarjeta gráfica?",
            "a": "No, pero según el proyecto un clip que en GPU tarda segundos tarda minutos en CPU."
          },
          {
            "q": "¿Pueden usarlo los agentes de código?",
            "a": "Sí. Ofrece un servidor MCP en una dirección local para Claude Code, Cursor y otros clientes."
          },
          {
            "q": "¿Cómo lo elimino?",
            "a": "Borra la app y la carpeta .mirli de tu directorio personal; el README dice que no hay cuenta que cerrar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Mirli encaja si quieres una sola app local para voces, música y efectos y vas a leer la licencia de cada modelo. Gratis no significa libre para vender. No es para ti si necesitas calidad probada o solo tienes una CPU lenta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Mirli](https://mirli.app), [página de descarga](https://mirli.app/download/) y [prensa](https://mirli.app/press/), leídas el 25 de diciembre de 2026.",
          "[README](https://github.com/mirli-ai/soundbox#readme) y [versión 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[Documento de privacidad](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), [consentimiento](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) y [notas de escritorio](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LocalText2Voice](/es/power-local-llm/localtext2voice-review) — texto a voz local en Windows y Linux.",
          "[Applio](/es/power-local-llm/applio-review) — conversión de voz local.",
          "[Izwi](/es/power-local-llm/izwi-review) — motor de voz local.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirli Review: vozes, música e efeitos no próprio PC",
    "seoTitle": "Mirli Review: vozes, música e efeitos no próprio PC",
    "intro": "O [Mirli](https://mirli.app), antes Soundbox, é um estúdio de áudio gratuito sob licença MIT que gera fala, vozes clonadas, música e efeitos sonoros com modelos de pesos abertos no seu computador. Esta análise se baseia no site, na documentação e no repositório do projeto.",
    "metaDescription": "O Mirli é um estúdio MIT gratuito que cria fala, vozes clonadas, músicas e efeitos sonoros no seu computador, com servidor MCP para agentes.",
    "twitterDescription": "O Mirli é um estúdio MIT gratuito que cria fala, vozes clonadas, músicas e efeitos sonoros no seu computador, com servidor MCP para agentes.",
    "audience": "Criadores de jogos, podcasts e audiolivros que querem gerar áudio localmente e saber o que podem vender.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "mirli análise",
    "targetKeywords": [
      "mirli análise",
      "soundbox mirli",
      "alternativa local ao elevenlabs",
      "alternativa local ao suno",
      "gerador de efeitos sonoros local",
      "clonar voz offline",
      "mirli app"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Mirli é um estúdio gratuito sob licença MIT que cria fala, vozes clonadas, música e efeitos sonoros no seu computador, e agentes de código o controlam por MCP.** **O que você pode fazer com um arquivo depende do modelo; os modelos Stable Audio padrão limitam o uso comercial pela receita.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Mirli cria no meu computador?",
        "answer": "Fala, vozes clonadas, músicas, instrumentais e efeitos, organizados em uma linha do tempo, com servidor MCP para agentes. O que você pode vender depende da licença do modelo: segundo o README, o Stable Audio é livre para uso comercial abaixo de 1 milhão de dólares de receita e o ACE-Step 1.5 é MIT.",
        "bullets": [
          "O app e o código são MIT e gratuitos.",
          "O primeiro uso de um modelo baixa os pesos.",
          "Uma placa de vídeo ajuda muito; a CPU funciona, mas devagar."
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
        "label": "Antes de instalar o Mirli",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Mirli?",
        "anchor": "what-is-mirli"
      },
      {
        "label": "Download e instalação",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Mirli",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos declarados pelo projeto",
        "anchor": "key-features"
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Leia também",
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
            "text": "O Mirli é um estúdio de áudio local para vozes, música e efeitos, com API HTTP e servidor MCP para agentes de código."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve um som ou escreve um roteiro, e o seu computador o cria no lugar de um serviço de nuvem pago."
          }
        ],
        "items": [
          "Manutenção: a versão 0.11.1 saiu em 29 de dezembro de 2026.",
          "Novo nome: Soundbox agora é Mirli; repositório e instaladores mantêm o nome antigo.",
          "Fundador: Anthony Saviano, segundo a página de imprensa.",
          "Licença: MIT para o app; os pesos variam.",
          "Hardware: NVIDIA ou Apple Silicon recomendados; na CPU um clipe leva minutos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na documentação e no repositório do projeto. A PromptQuorum não instalou nem testou o Mirli; qualidade e velocidade não são avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Mirli",
        "content": "**Confira a licença do modelo que pretende usar e o que o seu hardware aguenta.**",
        "items": [
          "Licenças: o [README](https://github.com/mirli-ai/soundbox#readme) lista Stable Audio 3.0 como Stability AI Community, MiniMax Music 3 como condicional e ACE-Step 1.5 como MIT; cada ficha no app mostra a sua.",
          "Vozes: a [página de consentimento](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) diz para clonar a voz de outra pessoa só com permissão; o Mirli não verifica isso.",
          "Windows: o instalador não é assinado, então o SmartScreen avisa na primeira execução.",
          "Problema conhecido, relatado por usuário: uma [issue aberta](https://github.com/mirli-ai/soundbox/issues/287) diz que o Smart App Control no Windows 11 bloqueou o runtime do ACE-Step na versão 0.7.3.",
          "Alternativas: [LocalText2Voice](/pt/power-local-llm/localtext2voice-review) para arquivos de voz no Windows ou Linux, [Applio](/pt/power-local-llm/applio-review) para conversão de voz, [Izwi](/pt/power-local-llm/izwi-review) para reconhecimento e síntese."
        ],
        "note": "Uma issue é o relato de um usuário, não um defeito confirmado. Isto não é aconselhamento jurídico."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "O que é o Mirli?",
        "content": [
          "**O Mirli junta geradores e editor em um app:** efeitos, instrumentais e canções, texto para voz, clonagem de voz, separação de faixas, linha do tempo multipista e editor de audiolivros.",
          "O README conta 67 modelos no catálogo, quatro verificados e ativos por padrão, todos rodando pelo audio.cpp sem Python. Antes se chamava Soundbox; o comando agora é `mirli`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download e instalação",
        "content": [
          "**O Mirli é instalado por instalador no Windows, macOS e Linux; há também imagem Docker e compilação pelo código.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Download](https://mirli.app/download/), Windows 10 e 11 (x64)"
          },
          {
            "Opção": "macOS",
            "Como obter": "[Download](https://mirli.app/download/), Apple Silicon ou Intel, assinado e notarizado"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest), x64"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis, MIT"
          },
          {
            "Opção": "Site",
            "Como obter": "[mirli.app](https://mirli.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "O instalador traz o próprio runtime; os modelos são baixados à parte. O serviço hospedado Mirli Cloud está anunciado como futuro e não faz parte do app gratuito."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Mirli",
        "content": [
          "**A ordem segue as notas de desktop e o README.**"
        ],
        "numberedItems": [
          "Baixe o instalador na [página de download](https://mirli.app/download/) ou na última versão.",
          "Instale. No Windows, o SmartScreen pergunta antes (Mais informações e Executar assim mesmo); no Linux torne o AppImage executável ou instale o `.deb`.",
          "Abra SFX e descreva o material, a ação e o espaço.",
          "Confira a licença exibida e deixe o modelo baixar no primeiro uso.",
          "Opcional: conecte um agente, por exemplo `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**GPU NVIDIA:** CUDA; poucos GB de VRAM bastam para os modelos verificados e o MiniMax Music 3 pede cerca de 10 GB.",
          "**Apple Silicon:** roda com Metal.",
          "**Gráficos AMD ou Intel:** CPU por padrão; o Vulkan pode ser ligado, mas segundo o README ainda não foi confirmado.",
          "**Sem GPU dedicada:** funciona, mas o que leva segundos na GPU leva minutos na CPU.",
          "**Linux:** glibc 2.35 ou mais novo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Modelo padrão",
          "Para",
          "Licença"
        ],
        "rows": [
          {
            "Modelo padrão": "Stable Audio 3.0 SFX",
            "Para": "Efeitos e ambientes",
            "Licença": "Stability AI Community"
          },
          {
            "Modelo padrão": "Stable Audio 3.0 Small Music",
            "Para": "Música instrumental",
            "Licença": "Stability AI Community"
          },
          {
            "Modelo padrão": "ACE-Step 1.5 Turbo",
            "Para": "Músicas com letra",
            "Licença": "MIT"
          },
          {
            "Modelo padrão": "MiniMax Music 3",
            "Para": "Músicas com letra",
            "Licença": "MiniMax-Music3 Community"
          }
        ],
        "note": "O catálogo tem 67 modelos; o README marca a maioria além dos padrão como não verificados até alguém relatar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos declarados pelo projeto",
        "content": [
          "**Principais recursos segundo o projeto.**"
        ],
        "items": [
          "**Efeitos e ambientes:** arquivos WAV a partir de uma descrição.",
          "**Música:** instrumentais e canções a partir de estilo ou letra, com extensão e retoque.",
          "**Fala:** 45 modelos de texto para voz e clonagem com até cinco clipes.",
          "**Streaming:** uma rota que envia a fala enquanto é gerada.",
          "**Estúdio e audiolivros:** linha do tempo, efeitos, elenco de vozes e exportação por capítulos.",
          "**Agentes e API:** servidor MCP com 54 ferramentas e rotas de voz no estilo OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Sons de jogo:** peça a um agente para pôr uma porta batendo ou uma moeda no projeto.",
          "**Audiolivro:** importe um EPUB ou PDF, distribua as vozes e exporte capítulos.",
          "**Fala para outros apps:** aponte uma URL base estilo OpenAI para `http://127.0.0.1:17494/v1`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Vender um arquivo sem ler o cartão do modelo.** Vale a licença do modelo, não só a MIT do app.",
          "**Abrir uma instalação de servidor para a rede.** Sem `MIRLI_API_TOKEN` não há autenticação.",
          "**O AppImage não abre.** As notas de desktop exigem FUSE 2 (`libfuse2`, no Ubuntu 24.04 `libfuse2t64`)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o [documento de privacidade](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), o app de desktop mantém textos, vozes e sons no seu computador.** Mesmo assim faz requisições próprias: uma checagem diária de atualização com versão e plataforma, uma consulta de estrelas e uma checagem de versão do runtime. Todas param se você desligar as atualizações.",
          "O criador web é diferente: mirli.app e web.mirli.app enviam contagens diárias de uso, e o Google Analytics só carrega se você permitir. Provedores que você adicionar recebem o texto enviado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[LocalText2Voice](/pt/power-local-llm/localtext2voice-review)",
            "Plataformas": "Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App só de texto para voz, sem música nem efeitos"
          },
          {
            "Aplicativo": "[Applio](/pt/power-local-llm/applio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Focado em conversão de voz e treinamento"
          },
          {
            "Aplicativo": "[Izwi](/pt/power-local-llm/izwi-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Motor local de reconhecimento e síntese de voz"
          }
        ],
        "note": "Confira a licença de cada projeto e dos seus modelos."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de placa de vídeo?",
            "a": "Não, mas o projeto diz que um clipe de segundos na GPU leva minutos na CPU."
          },
          {
            "q": "Agentes de código podem usar o Mirli?",
            "a": "Sim. Há um servidor MCP em endereço local para Claude Code, Cursor e outros clientes."
          },
          {
            "q": "Como remover?",
            "a": "Apague o app e a pasta .mirli no seu diretório pessoal; o README diz que não há conta a encerrar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Mirli serve para quem quer um app local para vozes, música e efeitos e vai ler a licença de cada modelo. Grátis não significa livre para vender. Não é para quem precisa de qualidade testada ou só tem uma CPU lenta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Mirli](https://mirli.app), [página de download](https://mirli.app/download/) e [imprensa](https://mirli.app/press/), lidas em 25 de dezembro de 2026.",
          "[README](https://github.com/mirli-ai/soundbox#readme) e [versão 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[Documento de privacidade](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), [consentimento](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) e [notas do desktop](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[LocalText2Voice](/pt/power-local-llm/localtext2voice-review) — texto para voz local no Windows e no Linux.",
          "[Applio](/pt/power-local-llm/applio-review) — conversão de voz local.",
          "[Izwi](/pt/power-local-llm/izwi-review) — motor de voz local.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirliレビュー：声・音楽・効果音をローカル生成",
    "seoTitle": "Mirliレビュー：声・音楽・効果音をローカル生成",
    "intro": "[Mirli](https://mirli.app)（旧Soundbox）は、音声合成、声のクローン、音楽、効果音をオープンウェイトモデルで自分のPC上に生成する、MITライセンスの無料オーディオスタジオです。本記事はプロジェクトの公式サイト、ドキュメント、リポジトリに基づきます。",
    "metaDescription": "MirliはMITライセンスの無料スタジオです。音声、声のクローン、歌、効果音を自分のPCで生成し、コーディングエージェント向けのMCPサーバーも備えます。",
    "twitterDescription": "MirliはMITライセンスの無料スタジオです。音声、声のクローン、歌、効果音を自分のPCで生成し、コーディングエージェント向けのMCPサーバーも備えます。",
    "audience": "ローカルで音声を生成し、何を販売してよいかを知りたいゲーム制作者、配信者、オーディオブック制作者。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Mirli レビュー",
    "targetKeywords": [
      "Mirli レビュー",
      "Soundbox Mirli",
      "ElevenLabs 代替 ローカル",
      "Suno 代替 ローカル",
      "効果音生成 ローカル",
      "声 クローン オフライン",
      "Mirli アプリ"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MirliはMITライセンスの無料スタジオで、音声、声のクローン、音楽、効果音を自分のPCで生成します。コーディングエージェントはMCP経由で操作できます。** **生成物の扱いはモデル次第で、初期設定のStable Audioは売上額により商用利用が制限されます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Mirliは自分のPCで何を作れますか？",
        "answer": "音声、クローン音声、歌、インスト曲、効果音を作り、タイムラインに並べられます。コーディングエージェント向けのMCPサーバーもあります。販売の可否はモデルのライセンス次第で、READMEによるとStable Audioは売上100万米ドル未満なら商用無料、ACE-Step 1.5はMITです。",
        "bullets": [
          "アプリとソースはMITで無料です。",
          "モデルは初回利用時に重みをダウンロードします。",
          "GPUがあると大きく速くなり、CPUでは遅くなります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Mirliをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Mirliとは？",
        "anchor": "what-is-mirli"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Mirliのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "プロジェクトが示す機能",
        "anchor": "key-features"
      },
      {
        "label": "活用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "Mirliは声・音楽・効果音のローカル音声スタジオで、コーディングエージェント向けのHTTP APIとMCPサーバーも備えます。"
          },
          {
            "type": "plain-terms",
            "text": "音の説明や台本を入力すると、有料クラウドの代わりに自分のPCが音を作ります。"
          }
        ],
        "items": [
          "保守状況：0.11.1は2026年12月29日に公開されました。",
          "改名：SoundboxはMirliになりました。リポジトリとインストーラーは旧名のままです。",
          "創業者：プレスページによるとAnthony Saviano。",
          "ライセンス：アプリはMIT、モデルの重みは別。",
          "推奨環境：NVIDIAかApple Silicon。CPUでは1クリップに数分かかります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトのサイト、ドキュメント、リポジトリに基づきます。PromptQuorumは未検証のため、音質と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mirliをインストールする前に",
        "content": "**使いたいモデルのライセンスと、手元の性能を確認してください。**",
        "items": [
          "ライセンス：[README](https://github.com/mirli-ai/soundbox#readme)ではStable Audio 3.0はStability AI Community、MiniMax Music 3は条件付き、ACE-Step 1.5はMITです。アプリ内のカードに表示されます。",
          "声：[同意に関するページ](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md)は、他人の声は許可を得た場合のみクローンするよう求めています。Mirliは確認しません。",
          "Windows：インストーラーは未署名のため、初回起動でSmartScreenが警告します。",
          "利用者報告の既知の問題：[未解決のIssue](https://github.com/mirli-ai/soundbox/issues/287)は、0.7.3でWindows 11のSmart App ControlがACE-Stepの実行環境を遮断したとしています。",
          "代替：WindowsやLinuxの読み上げファイルは[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)、声の変換は[Applio](/ja/power-local-llm/applio-review)、音声認識と合成は[Izwi](/ja/power-local-llm/izwi-review)。"
        ],
        "note": "Issueは利用者の報告であり確認済みの不具合ではありません。法的助言ではありません。"
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "Mirliとは？",
        "content": [
          "**Mirliは生成機能と編集を1つにまとめたアプリです。**効果音、インストと歌、音声合成、声のクローン、ステム分離、マルチトラックのタイムライン、オーディオブック編集があります。",
          "READMEではカタログは67モデルで、うち4つが検証済みで初期状態で有効、すべてPython不要のaudio.cppで動きます。旧名はSoundboxで、コマンドは`mirli`です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Windows、macOS、Linuxはインストーラーで導入でき、Dockerイメージとソースからのビルドもあります。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先・内容": "[Download](https://mirli.app/download/)（Windows 10・11、x64）"
          },
          {
            "項目": "macOS",
            "入手先・内容": "[Download](https://mirli.app/download/)（Apple SiliconまたはIntel、署名・公証済み）"
          },
          {
            "項目": "Linux",
            "入手先・内容": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest)（x64）"
          },
          {
            "項目": "価格",
            "入手先・内容": "無料、MIT"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[mirli.app](https://mirli.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "インストーラーに実行環境が含まれ、モデルは別途ダウンロードします。ホスト型のMirli Cloudは近日公開とされ、無料アプリには含まれません。"
      },
      "setup": {
        "id": "setup",
        "title": "Mirliのセットアップ手順",
        "content": [
          "**デスクトップ向けの注意書きとREADMEに沿った順番です。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://mirli.app/download/)か最新リリースからインストーラーを入手します。",
          "インストールします。WindowsはSmartScreenの確認が出ます（詳細情報→実行）。LinuxはAppImageに実行権限を付けるか`.deb`を入れます。",
          "SFXを開き、素材、動き、空間を言葉で指定します。",
          "表示されるライセンスを確認し、初回利用時のモデルダウンロードを待ちます。",
          "任意：`claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`などでエージェントを接続します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**NVIDIA GPU：** CUDA。検証済みモデルは数GBのVRAMで足り、MiniMax Music 3は約10 GB必要です。",
          "**Apple Silicon：** Metalで動きます。",
          "**AMD・Intelグラフィックス：** 標準はCPU。Vulkanは有効化できますが、READMEでは未確認とされています。",
          "**専用GPUなし：** 動きますが、GPUで数秒の処理がCPUでは数分かかります。",
          "**Linux：** glibc 2.35以降。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "初期モデル",
          "用途",
          "ライセンス"
        ],
        "rows": [
          {
            "初期モデル": "Stable Audio 3.0 SFX",
            "用途": "効果音・環境音",
            "ライセンス": "Stability AI Community"
          },
          {
            "初期モデル": "Stable Audio 3.0 Small Music",
            "用途": "インスト曲",
            "ライセンス": "Stability AI Community"
          },
          {
            "初期モデル": "ACE-Step 1.5 Turbo",
            "用途": "歌詞付きの歌",
            "ライセンス": "MIT"
          },
          {
            "初期モデル": "MiniMax Music 3",
            "用途": "歌詞付きの歌",
            "ライセンス": "MiniMax-Music3 Community"
          }
        ],
        "note": "カタログは67モデルで、初期モデル以外の多くは報告があるまで未検証とREADMEに記されています。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが示す機能",
        "content": [
          "**プロジェクトが説明する主な機能です。**"
        ],
        "items": [
          "**効果音と環境音：**文章の説明からWAVを作成。",
          "**音楽：**スタイル指定や歌詞から曲を作成し、延長や作り直しも可能。",
          "**音声：**45の音声合成モデルと、最大5本の音声からのクローン。",
          "**ストリーミング：**生成中の音声を順次返すエンドポイント。",
          "**スタジオと朗読：**タイムライン、エフェクト、配役、章ごとの書き出し。",
          "**エージェントとAPI：**54ツールのMCPサーバーとOpenAI形式の音声ルート。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**ゲーム音：** ドアの音やコイン取得音の追加をエージェントに頼みます。",
          "**オーディオブック：** EPUBやPDFを読み込み、声を割り当てて章ごとに書き出します。",
          "**他アプリの読み上げ：** OpenAI形式のベースURLを`http://127.0.0.1:17494/v1`に向けます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**モデルカードを読まずに販売する。** アプリのMITライセンスだけでなく、モデルのライセンスが適用されます。",
          "**サーバー版をネットワークに公開する。** `MIRLI_API_TOKEN`を設定しなければ認証はありません。",
          "**AppImageが起動しない。** FUSE 2（`libfuse2`、Ubuntu 24.04は`libfuse2t64`）が必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシー文書](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)によると、デスクトップ版は入力文、声、音を手元に保存します。** ただしアプリ自身の通信はあります。1日1回の更新確認（版とプラットフォーム）、スター数の取得、実行環境の版確認です。更新確認を切るとすべて止まります。",
          "Web版は異なり、mirli.appとweb.mirli.appは日次の利用件数を送り、Google Analyticsは許可した場合のみ読み込みます。自分で追加した外部事業者には送った文章が届きます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクトの説明です。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)",
            "対応環境": "Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "読み上げ専用のデスクトップアプリ（音楽と効果音なし）"
          },
          {
            "アプリ": "[Applio](/ja/power-local-llm/applio-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "声の変換と学習に特化"
          },
          {
            "アプリ": "[Izwi](/ja/power-local-llm/izwi-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache 2.0",
            "主な違い": "音声認識と合成のローカルエンジン"
          }
        ],
        "note": "各プロジェクトとモデルのライセンスを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GPUは必要ですか？",
            "a": "必須ではありません。ただしGPUで数秒のクリップがCPUでは数分かかるとされています。"
          },
          {
            "q": "コーディングエージェントから使えますか？",
            "a": "はい。ローカルアドレスのMCPサーバーをClaude CodeやCursorなどから利用できます。"
          },
          {
            "q": "削除するには？",
            "a": "アプリとホームの.mirliフォルダーを削除します。READMEによると閉じるアカウントはありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "声・音楽・効果音を1つのローカルアプリで扱い、各モデルのライセンスを読む人に向きます。無料だから自由に販売できるわけではありません。検証済みの音質が必要な人や、遅いCPUしかない人には向きません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Mirli公式サイト](https://mirli.app)、[ダウンロード](https://mirli.app/download/)、[プレスページ](https://mirli.app/press/)（2026年12月25日閲覧）。",
          "[README](https://github.com/mirli-ai/soundbox#readme)と[リリース0.11.1](https://github.com/mirli-ai/soundbox/releases/latest)。",
          "[プライバシー文書](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)、[同意ページ](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md)、[デスクトップ版の説明](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)：WindowsとLinux向けのローカル読み上げ。",
          "[Applio](/ja/power-local-llm/applio-review)：ローカルの声変換。",
          "[Izwi](/ja/power-local-llm/izwi-review)：ローカル音声エンジン。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirli 评测：在本机生成语音、音乐与音效工作室",
    "seoTitle": "Mirli 评测：在本机生成语音、音乐与音效工作室",
    "intro": "[Mirli](https://mirli.app)（原名Soundbox）是一款MIT许可的免费音频工作室，用开放权重模型在你自己的电脑上生成语音、克隆声音、音乐和音效。本文依据项目官网、文档和代码仓库撰写。",
    "metaDescription": "Mirli 是免费的 MIT 音频工作室，可在自己的电脑上生成语音、克隆声音、歌曲和音效，并提供给编程智能体使用的 MCP 服务器。本文介绍安装、硬件和模型许可。",
    "twitterDescription": "Mirli 是免费的 MIT 音频工作室，可在自己的电脑上生成语音、克隆声音、歌曲和音效，并提供给编程智能体使用的 MCP 服务器。本文介绍安装、硬件和模型许可。",
    "audience": "希望在本地生成音频并清楚哪些内容可以销售的游戏开发者、播客和有声书制作者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Mirli评测",
    "targetKeywords": [
      "Mirli评测",
      "Soundbox Mirli",
      "本地ElevenLabs替代",
      "本地Suno替代",
      "本地音效生成",
      "离线声音克隆",
      "Mirli应用"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli 是采用 MIT 许可的免费工作室，可在你自己的电脑上生成语音、克隆声音、音乐和音效，编程智能体可通过 MCP 驱动它。** **生成文件能做什么取决于所用模型；默认的 Stable Audio 模型按营收限制商用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Mirli 能在我的电脑上生成什么？",
        "answer": "语音、克隆声音、歌曲、纯音乐和音效，可在时间线上编排，并带有供编程智能体使用的 MCP 服务器。能否出售取决于模型许可：README 称 Stable Audio 在营收低于 100 万美元时可免费商用，ACE-Step 1.5 为 MIT。",
        "bullets": [
          "应用和源代码为MIT许可，免费。",
          "首次使用某模型时会下载其权重。",
          "显卡能大幅加速；CPU可用但很慢。"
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
        "label": "安装Mirli之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Mirli是什么？",
        "anchor": "what-is-mirli"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Mirli",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "项目声明的功能",
        "anchor": "key-features"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类工具与替代选择",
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
            "text": "Mirli是面向语音、音乐和音效的本地音频工作室，还为编程代理提供HTTP API和MCP服务器。"
          },
          {
            "type": "plain-terms",
            "text": "输入声音描述或台词，由自己的电脑生成声音，而不是用付费云服务。"
          }
        ],
        "items": [
          "维护状态：0.11.1 版于2026年12月29日发布。",
          "改名：Soundbox现名Mirli，仓库和安装文件沿用旧名。",
          "创始人：媒体资料页称为Anthony Saviano。",
          "许可证：应用为MIT，模型权重另计。",
          "硬件：建议NVIDIA或Apple Silicon；CPU生成一段要几分钟。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目官网、文档和仓库。PromptQuorum未安装或测试Mirli，音质和速度未作评价。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Mirli之前",
        "content": "**先确认要用的模型许可证，以及你的硬件能否胜任。**",
        "items": [
          "许可证：[README](https://github.com/mirli-ai/soundbox#readme)列出Stable Audio 3.0为Stability AI Community、MiniMax Music 3为有条件、ACE-Step 1.5为MIT；应用中每个模型卡片都显示许可证。",
          "声音：[同意说明页](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md)要求仅在获得许可时克隆他人声音，Mirli不会替你核实。",
          "Windows：安装程序未签名，首次启动时SmartScreen会提示。",
          "用户报告的已知问题：一条[未关闭的Issue](https://github.com/mirli-ai/soundbox/issues/287)称Windows 11的Smart App Control在0.7.3版本中拦截了ACE-Step运行时。",
          "替代方案：Windows或Linux上生成语音文件可看[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)，声音转换看[Applio](/zh/power-local-llm/applio-review)，语音识别与合成看[Izwi](/zh/power-local-llm/izwi-review)。"
        ],
        "note": "Issue是用户描述，并非已确认缺陷。本文不构成法律建议。"
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "Mirli是什么？",
        "content": [
          "**Mirli把生成器和编辑器集成在一个应用里：**音效、纯音乐和歌曲、文字转语音、声音克隆、分轨分离、多轨时间线和有声书编辑器。",
          "README称模型目录有67个，其中4个经过验证并默认启用，全部由无需Python的audio.cpp运行。它原名Soundbox，现在的命令是`mirli`。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Windows、macOS和Linux可用安装程序，另有Docker镜像和源码构建方式。**"
        ],
        "columns": [
          "项目",
          "获取方式或说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式或说明": "[Download](https://mirli.app/download/)（Windows 10和11，x64）"
          },
          {
            "项目": "macOS",
            "获取方式或说明": "[Download](https://mirli.app/download/)（Apple Silicon或Intel，已签名并公证）"
          },
          {
            "项目": "Linux",
            "获取方式或说明": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest)（x64）"
          },
          {
            "项目": "价格",
            "获取方式或说明": "免费，MIT"
          },
          {
            "项目": "官方网站",
            "获取方式或说明": "[mirli.app](https://mirli.app)"
          },
          {
            "项目": "隐私政策",
            "获取方式或说明": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "项目": "源代码",
            "获取方式或说明": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "安装包自带运行时，模型文件另行下载。托管服务Mirli Cloud标注为即将推出，不属于免费应用。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Mirli",
        "content": [
          "**步骤顺序依据桌面版说明和 README。**"
        ],
        "numberedItems": [
          "从[下载页](https://mirli.app/download/)或最新版本获取安装包。",
          "安装。Windows 会先弹出 SmartScreen（更多信息 → 仍要运行）；Linux 需给 AppImage 添加执行权限或安装 `.deb`。",
          "打开 SFX，描述材质、动作和空间。",
          "查看显示的许可，首次使用时等待模型下载。",
          "可选：连接编程智能体，例如 `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**NVIDIA 显卡：** 使用 CUDA，已验证模型只需几 GB 显存，MiniMax Music 3 约需 10 GB。",
          "**Apple Silicon：** 通过 Metal 运行。",
          "**AMD 或 Intel 显卡：** 默认走 CPU；可开启 Vulkan，但 README 称尚未确认。",
          "**无独立显卡：** 可以运行，但显卡上几秒的任务在 CPU 上要几分钟。",
          "**Linux：** glibc 2.35 或更高。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "默认模型",
          "用途",
          "许可"
        ],
        "rows": [
          {
            "默认模型": "Stable Audio 3.0 SFX",
            "用途": "音效与环境声",
            "许可": "Stability AI Community"
          },
          {
            "默认模型": "Stable Audio 3.0 Small Music",
            "用途": "纯音乐",
            "许可": "Stability AI Community"
          },
          {
            "默认模型": "ACE-Step 1.5 Turbo",
            "用途": "带歌词的歌曲",
            "许可": "MIT"
          },
          {
            "默认模型": "MiniMax Music 3",
            "用途": "带歌词的歌曲",
            "许可": "MiniMax-Music3 Community"
          }
        ],
        "note": "模型目录共 67 个；README 将默认之外的大多数标为未验证，直到有人反馈。"
      },
      "features": {
        "id": "key-features",
        "title": "项目声明的功能",
        "content": [
          "**项目方介绍的主要功能。**"
        ],
        "items": [
          "**音效与环境声：**按文字描述生成WAV文件。",
          "**音乐：**按风格或歌词生成纯音乐与歌曲，可续写和重绘。",
          "**语音：**45个文字转语音模型，可用最多5段录音克隆声音。",
          "**流式输出：**语音边生成边返回的接口。",
          "**工作室与有声书：**时间线、效果器、角色配音和按章节导出。",
          "**代理与API：**含54个工具的MCP服务器和OpenAI兼容语音路由。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**游戏音效：** 让编程智能体给项目加入关门声或拾取金币声。",
          "**有声书：** 导入 EPUB 或 PDF，分配角色声音并按章节导出。",
          "**给其他应用配音：** 把 OpenAI 风格的基础地址指向 `http://127.0.0.1:17494/v1`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**不看模型卡就出售文件。** 适用的是模型的许可，而不只是应用的 MIT 许可。",
          "**把服务器安装暴露到网络。** 不设置 `MIRLI_API_TOKEN` 就没有认证。",
          "**AppImage 无法启动。** 桌面版说明要求 FUSE 2（`libfuse2`，Ubuntu 24.04 为 `libfuse2t64`）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**按[隐私文档](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)，桌面版把文本、声音和音频保存在本机。** 但它会自行发出请求：每天一次带版本和平台的更新检查、星标数查询和运行时版本检查。关闭更新检查后这些请求都停止。",
          "网页版不同：mirli.app和web.mirli.app会发送每日使用计数，Google Analytics仅在你同意后加载。你自行添加的托管服务商会收到所发送的文本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说法。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代选择",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)",
            "平台": "Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "仅做文字转语音的桌面应用，无音乐和音效"
          },
          {
            "应用": "[Applio](/zh/power-local-llm/applio-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "专注声音转换与训练"
          },
          {
            "应用": "[Izwi](/zh/power-local-llm/izwi-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache 2.0",
            "主要区别": "本地语音识别与合成引擎"
          }
        ],
        "note": "请查看各项目及其模型的许可。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要显卡吗？",
            "a": "不需要，但项目称在GPU上几秒的片段在CPU上要几分钟。"
          },
          {
            "q": "编程代理能使用Mirli吗？",
            "a": "可以。它在本地地址提供MCP服务器，供Claude Code、Cursor等客户端使用。"
          },
          {
            "q": "如何卸载？",
            "a": "删除应用和主目录下的.mirli文件夹；README称没有需要注销的账号。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想用一个本地应用处理语音、音乐和音效，并愿意阅读每个模型许可证的人适合Mirli。免费不代表可以随意出售。需要经过验证的音质或只有慢速CPU的人不适合。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Mirli官网](https://mirli.app)、[下载页](https://mirli.app/download/)与[媒体资料页](https://mirli.app/press/)，2026年12月25日读取。",
          "[README](https://github.com/mirli-ai/soundbox#readme)与[0.11.1版本](https://github.com/mirli-ai/soundbox/releases/latest)。",
          "[隐私文档](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)、[同意说明](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md)与[桌面版说明](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)：Windows与Linux上的本地文字转语音。",
          "[Applio](/zh/power-local-llm/applio-review)：本地声音转换。",
          "[Izwi](/zh/power-local-llm/izwi-review)：本地语音引擎。",
          "[本地AI软件目录](/zh/directory)：更多本地AI工具。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Mirli: أصوات وموسيقى ومؤثرات محليًا",
    "seoTitle": "مراجعة Mirli: أصوات وموسيقى ومؤثرات محليًا",
    "intro": "[Mirli](https://mirli.app)، المعروف سابقًا باسم Soundbox، استوديو صوت مجاني بترخيص MIT ينتج الكلام والأصوات المستنسخة والموسيقى والمؤثرات بنماذج مفتوحة الأوزان على حاسوبك. تستند المراجعة إلى موقع المشروع وتوثيقه ومستودعه.",
    "metaDescription": "Mirli استوديو مجاني برخصة MIT ينتج الكلام والأصوات المستنسخة والأغاني والمؤثرات على حاسوبك، مع خادم MCP لوكلاء البرمجة.",
    "twitterDescription": "Mirli استوديو مجاني برخصة MIT ينتج الكلام والأصوات المستنسخة والأغاني والمؤثرات على حاسوبك، مع خادم MCP لوكلاء البرمجة.",
    "audience": "صانعو الألعاب والبودكاست والكتب الصوتية الذين يريدون توليدًا محليًا ومعرفة ما يحق لهم بيعه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Mirli",
    "targetKeywords": [
      "مراجعة Mirli",
      "Soundbox Mirli",
      "بديل محلي لـ ElevenLabs",
      "بديل محلي لـ Suno",
      "توليد مؤثرات صوتية محليًا",
      "استنساخ الصوت دون اتصال",
      "تطبيق Mirli"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli استوديو مجاني برخصة MIT ينتج الكلام والأصوات المستنسخة والموسيقى والمؤثرات على حاسوبك، ويستطيع وكلاء البرمجة تشغيله عبر MCP.** **ما يجوز لك فعله بالملف يتوقف على النموذج؛ ونماذج Stable Audio الافتراضية تقيّد الاستخدام التجاري بحسب الإيرادات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يستطيع Mirli إنتاجه على حاسوبي؟",
        "answer": "الكلام والأصوات المستنسخة والأغاني والمقطوعات والمؤثرات، مرتبة على خط زمني، مع خادم MCP لوكلاء البرمجة. ما يمكنك بيعه يتوقف على رخصة النموذج: بحسب README فإن Stable Audio حر تجاريًا دون مليون دولار من الإيرادات، وACE-Step 1.5 برخصة MIT.",
        "bullets": [
          "التطبيق وشيفرته بترخيص MIT ومجانيان.",
          "أول استخدام للنموذج يُنزِّل أوزانه.",
          "بطاقة الرسوميات تسرّع كثيرًا، والمعالج يعمل ببطء."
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
        "label": "قبل تثبيت Mirli",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Mirli؟",
        "anchor": "what-is-mirli"
      },
      {
        "label": "التنزيل والتثبيت",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Mirli",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات كما يذكرها المشروع",
        "anchor": "key-features"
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
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Mirli استوديو صوت محلي للأصوات والموسيقى والمؤثرات، ويوفر أيضًا واجهة HTTP وخادم MCP لوكلاء البرمجة."
          },
          {
            "type": "plain-terms",
            "text": "تصف صوتًا أو تكتب نصًا، فيصنعه حاسوبك بدلًا من خدمة سحابية مدفوعة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.11.1 في 29 ديسمبر 2026.",
          "تغيير الاسم: صار Soundbox يُسمى Mirli، وبقي المستودع وملفات التثبيت بالاسم القديم.",
          "المؤسس: Anthony Saviano وفق صفحة الصحافة.",
          "الترخيص: MIT للتطبيق، وأوزان النماذج تختلف.",
          "العتاد: يُنصح ببطاقة NVIDIA أو Apple Silicon، وعلى المعالج يستغرق المقطع دقائق."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى موقع المشروع وتوثيقه ومستودعه. لم تثبّت PromptQuorum التطبيق ولم تختبره، فلم تُقيَّم الجودة ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Mirli",
        "content": "**تحقق من ترخيص النموذج الذي تنوي استخدامه ومما يحتمله عتادك.**",
        "items": [
          "التراخيص: يذكر [README](https://github.com/mirli-ai/soundbox#readme) أن Stable Audio 3.0 بترخيص Stability AI Community وMiniMax Music 3 مشروط وACE-Step 1.5 بترخيص MIT، وتعرض كل بطاقة في التطبيق ترخيصها.",
          "الأصوات: تقول [صفحة الموافقة](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) ألا تستنسخ صوت غيرك إلا بإذنه، وMirli لا يتحقق من ذلك.",
          "Windows: المثبِّت غير موقّع، لذا يحذّر SmartScreen عند التشغيل الأول.",
          "مشكلة معروفة وفق بلاغ مستخدم: تذكر [مسألة مفتوحة](https://github.com/mirli-ai/soundbox/issues/287) أن Smart App Control في Windows 11 حجب بيئة تشغيل ACE-Step في الإصدار 0.7.3.",
          "البدائل: [LocalText2Voice](/ar/power-local-llm/localtext2voice-review) لملفات الكلام على Windows أو Linux، و[Applio](/ar/power-local-llm/applio-review) لتحويل الصوت، و[Izwi](/ar/power-local-llm/izwi-review) للتعرف والنطق."
        ],
        "note": "البلاغ رواية مستخدم وليس عيبًا مؤكدًا. هذا لا يُعد استشارة قانونية."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "ما هو Mirli؟",
        "content": [
          "**يجمع Mirli المولدات والمحرر في تطبيق واحد:** مؤثرات ومعزوفات وأغانٍ وتحويل النص إلى كلام واستنساخ صوت وفصل المسارات وخط زمني متعدد المسارات ومحرر كتب صوتية.",
          "يذكر README وجود 67 نموذجًا في الفهرس، أربعة منها متحقق منها ومفعّلة افتراضيًا، وتعمل جميعها عبر audio.cpp دون Python. كان اسمه Soundbox، والأمر الآن `mirli`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل والتثبيت",
        "content": [
          "**يُثبَّت Mirli بمثبّت على Windows وmacOS وLinux، وتتوفر أيضًا صورة Docker والبناء من الشيفرة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[Download](https://mirli.app/download/)، Windows 10 و11 (x64)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "[Download](https://mirli.app/download/)، Apple Silicon أو Intel، موقّع وموثّق"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest)، x64"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني، MIT"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[mirli.app](https://mirli.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "يتضمن المثبّت بيئة التشغيل، وتُنزَّل ملفات النماذج إضافةً. أُعلن أن خدمة Mirli Cloud المستضافة قادمة قريبًا وليست جزءًا من التطبيق المجاني."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Mirli",
        "content": [
          "**يتبع الترتيب ملاحظات نسخة سطح المكتب وملف README.**"
        ],
        "numberedItems": [
          "نزّل المثبّت من [صفحة التنزيل](https://mirli.app/download/) أو من أحدث إصدار.",
          "ثبّته. على Windows يسأل SmartScreen أولًا (مزيد من المعلومات ثم التشغيل على أي حال)؛ وعلى Linux اجعل AppImage قابلًا للتنفيذ أو ثبّت `.deb`.",
          "افتح SFX وصف المادة والحدث والمكان.",
          "راجع الرخصة الظاهرة ودع النموذج يُنزَّل عند أول استخدام.",
          "اختياري: اربط وكيل برمجة، مثل `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**بطاقة NVIDIA:** عبر CUDA؛ تكفي بضعة GB من الذاكرة للنماذج المتحقق منها، ويحتاج MiniMax Music 3 نحو 10 GB.",
          "**Apple Silicon:** يعمل عبر Metal.",
          "**رسوميات AMD أو Intel:** المعالج افتراضيًا؛ يمكن تفعيل Vulkan لكنه غير مؤكد بعد بحسب README.",
          "**دون بطاقة مستقلة:** يعمل، لكن ما يستغرق ثواني على البطاقة يستغرق دقائق على المعالج.",
          "**Linux:** إصدار glibc 2.35 أو أحدث."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "النموذج الافتراضي",
          "مناسب لـ",
          "الرخصة"
        ],
        "rows": [
          {
            "النموذج الافتراضي": "Stable Audio 3.0 SFX",
            "مناسب لـ": "المؤثرات والأجواء",
            "الرخصة": "Stability AI Community"
          },
          {
            "النموذج الافتراضي": "Stable Audio 3.0 Small Music",
            "مناسب لـ": "الموسيقى الآلية",
            "الرخصة": "Stability AI Community"
          },
          {
            "النموذج الافتراضي": "ACE-Step 1.5 Turbo",
            "مناسب لـ": "أغانٍ بكلمات",
            "الرخصة": "MIT"
          },
          {
            "النموذج الافتراضي": "MiniMax Music 3",
            "مناسب لـ": "أغانٍ بكلمات",
            "الرخصة": "MiniMax-Music3 Community"
          }
        ],
        "note": "يضم الفهرس 67 نموذجًا؛ ويصف README معظم ما عدا الافتراضية بأنه غير متحقق منه حتى يبلغ أحد."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يذكرها المشروع",
        "content": [
          "**أبرز الميزات كما يصفها المشروع.**"
        ],
        "items": [
          "**المؤثرات والأجواء:** ملفات WAV من وصف نصي.",
          "**الموسيقى:** معزوفات وأغانٍ من وصف الأسلوب أو الكلمات، مع التمديد وإعادة الصياغة.",
          "**الكلام:** 45 نموذجًا لتحويل النص إلى كلام واستنساخ من خمسة مقاطع على الأكثر.",
          "**البث:** نقطة وصول ترسل الكلام أثناء توليده.",
          "**الاستوديو والكتب الصوتية:** خط زمني ومؤثرات وتوزيع أصوات وتصدير بالفصول.",
          "**الوكلاء والواجهة:** خادم MCP بـ 54 أداة ومسارات كلام على نمط OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**أصوات الألعاب:** اطلب من وكيل إضافة صفقة باب أو صوت التقاط عملة إلى المشروع.",
          "**كتاب صوتي:** استورد EPUB أو PDF ووزّع الأصوات وصدّر الفصول.",
          "**صوت لتطبيقات أخرى:** وجّه عنوانًا أساسيًا على نمط OpenAI إلى `http://127.0.0.1:17494/v1`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**بيع ملف دون قراءة بطاقة النموذج.** تسري رخصة النموذج، لا رخصة MIT للتطبيق وحدها.",
          "**فتح تثبيت الخادم على الشبكة.** دون ضبط `MIRLI_API_TOKEN` لا توجد مصادقة.",
          "**AppImage لا يبدأ.** تشترط ملاحظات سطح المكتب FUSE 2 (`libfuse2`، وعلى Ubuntu 24.04 `libfuse2t64`)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**وفق [وثيقة الخصوصية](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)، يُبقي تطبيق سطح المكتب النصوص والأصوات على حاسوبك.** لكنه يرسل طلبات من تلقاء نفسه: فحص تحديث يومي يتضمن الإصدار والمنصة، وطلب عدد النجوم، وفحص إصدار بيئة التشغيل. تتوقف كلها عند إيقاف فحص التحديثات.",
          "منشئ الويب مختلف: يرسل mirli.app وweb.mirli.app أعداد استخدام يومية، ولا يُحمَّل Google Analytics إلا بموافقتك. ويتلقى المزوّدون الذين تضيفهم النص الذي ترسله."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[LocalText2Voice](/ar/power-local-llm/localtext2voice-review)",
            "المنصات": "Windows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق لتحويل النص إلى كلام فقط دون موسيقى أو مؤثرات"
          },
          {
            "التطبيق": "[Applio](/ar/power-local-llm/applio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "يركز على تحويل الصوت والتدريب"
          },
          {
            "التطبيق": "[Izwi](/ar/power-local-llm/izwi-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الرئيسي": "محرك محلي للتعرف على الكلام ونطقه"
          }
        ],
        "note": "تحقق من رخصة كل مشروع ونماذجه."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "لا، لكن المشروع يقول إن مقطعًا يستغرق ثواني على GPU يستغرق دقائق على المعالج."
          },
          {
            "q": "هل يستطيع وكلاء البرمجة استخدامه؟",
            "a": "نعم، يوفر خادم MCP على عنوان محلي لـ Claude Code وCursor وغيرهما."
          },
          {
            "q": "كيف أزيله؟",
            "a": "احذف التطبيق ومجلد .mirli في مجلدك الرئيسي، ويقول README إنه لا حساب لإغلاقه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Mirli من يريد تطبيقًا محليًا واحدًا للأصوات والموسيقى والمؤثرات ويقرأ ترخيص كل نموذج. المجانية لا تعني حرية البيع. لا يناسب من يحتاج جودة مختبرة أو لا يملك سوى معالج بطيء."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Mirli](https://mirli.app) و[صفحة التنزيل](https://mirli.app/download/) و[صفحة الصحافة](https://mirli.app/press/)، قُرئت في 25 ديسمبر 2026.",
          "[README](https://github.com/mirli-ai/soundbox#readme) و[الإصدار 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[وثيقة الخصوصية](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md) و[صفحة الموافقة](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md) و[ملاحظات سطح المكتب](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LocalText2Voice](/ar/power-local-llm/localtext2voice-review) — تحويل محلي للنص إلى كلام على Windows وLinux.",
          "[Applio](/ar/power-local-llm/applio-review) — تحويل الصوت محليًا.",
          "[Izwi](/ar/power-local-llm/izwi-review) — محرك كلام محلي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Mirli 리뷰: 음성·음악·효과음을 내 PC에서 생성",
    "seoTitle": "Mirli 리뷰: 음성·음악·효과음을 내 PC에서 생성",
    "intro": "[Mirli](https://mirli.app)(이전 이름 Soundbox)는 오픈 웨이트 모델로 음성, 복제 음성, 음악, 효과음을 내 컴퓨터에서 만드는 MIT 라이선스의 무료 오디오 스튜디오입니다. 이 글은 프로젝트의 웹사이트, 문서, 저장소를 바탕으로 합니다.",
    "metaDescription": "Mirli는 MIT 라이선스의 무료 스튜디오로, 음성·복제 음성·노래·효과음을 내 컴퓨터에서 만들고 코딩 에이전트용 MCP 서버를 제공합니다. 설치와 모델 라이선스를 정리했습니다.",
    "twitterDescription": "Mirli는 MIT 라이선스의 무료 스튜디오로, 음성·복제 음성·노래·효과음을 내 컴퓨터에서 만들고 코딩 에이전트용 MCP 서버를 제공합니다. 설치와 모델 라이선스를 정리했습니다.",
    "audience": "로컬에서 오디오를 만들고 무엇을 판매할 수 있는지 알아야 하는 게임 제작자, 팟캐스터, 오디오북 제작자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Mirli 리뷰",
    "targetKeywords": [
      "Mirli 리뷰",
      "Soundbox Mirli",
      "로컬 ElevenLabs 대안",
      "로컬 Suno 대안",
      "로컬 효과음 생성",
      "오프라인 음성 복제",
      "Mirli 앱"
    ],
    "current_models_mentioned": [
      "Kokoro",
      "Chatterbox",
      "Stable Audio 3.0",
      "ACE-Step 1.5"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Mirli는 음성, 복제 음성, 음악, 효과음을 내 컴퓨터에서 만드는 MIT 라이선스 무료 스튜디오이며, 코딩 에이전트가 MCP로 조작할 수 있습니다.** **파일의 사용 범위는 만든 모델에 따라 다르고, 기본 Stable Audio 모델은 매출에 따라 상업적 사용을 제한합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Mirli로 내 컴퓨터에서 무엇을 만들 수 있나요?",
        "answer": "음성, 복제 음성, 노래, 연주곡, 효과음을 만들어 타임라인에 배치할 수 있고 코딩 에이전트용 MCP 서버가 있습니다. 판매 가능 여부는 모델 라이선스에 달려 있습니다. README에 따르면 Stable Audio는 매출 100만 달러 미만이면 상업적 무료 사용이 가능하고 ACE-Step 1.5는 MIT입니다.",
        "bullets": [
          "앱과 소스 코드는 MIT이며 무료입니다.",
          "모델을 처음 쓸 때 가중치를 내려받습니다.",
          "그래픽 카드가 크게 도움이 되며 CPU는 느립니다."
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
        "label": "Mirli 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Mirli란 무엇입니까?",
        "anchor": "what-is-mirli"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Mirli 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "프로젝트가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
        "label": "함께 읽기",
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
            "text": "Mirli는 음성, 음악, 효과음을 위한 로컬 오디오 스튜디오로, 코딩 에이전트용 HTTP API와 MCP 서버도 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "소리를 설명하거나 대본을 입력하면 유료 클라우드 대신 내 컴퓨터가 소리를 만듭니다."
          }
        ],
        "items": [
          "유지 관리: 0.11.1은 2026년 12월 29일에 나왔습니다.",
          "이름 변경: Soundbox는 Mirli가 되었고 저장소와 설치 파일은 옛 이름을 씁니다.",
          "창립자: 보도 자료 페이지에 따르면 Anthony Saviano.",
          "라이선스: 앱은 MIT, 모델 가중치는 별도.",
          "하드웨어: NVIDIA나 Apple Silicon 권장, CPU에서는 클립 하나에 몇 분이 걸립니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 사이트, 문서, 저장소에 근거합니다. PromptQuorum은 시험하지 않아 음질과 속도는 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mirli 설치 전에 확인할 것",
        "content": "**쓰려는 모델의 라이선스와 하드웨어 성능을 확인하십시오.**",
        "items": [
          "라이선스: [README](https://github.com/mirli-ai/soundbox#readme)는 Stable Audio 3.0을 Stability AI Community, MiniMax Music 3을 조건부, ACE-Step 1.5를 MIT로 적고 있으며 앱의 모델 카드에도 표시됩니다.",
          "음성: [동의 안내 페이지](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md)는 타인의 목소리는 허락을 받은 경우에만 복제하라고 합니다. Mirli는 확인하지 않습니다.",
          "Windows: 설치 파일에 서명이 없어 첫 실행 때 SmartScreen 경고가 뜹니다.",
          "사용자가 보고한 알려진 문제: [열린 이슈](https://github.com/mirli-ai/soundbox/issues/287)는 0.7.3에서 Windows 11의 Smart App Control이 ACE-Step 런타임을 차단했다고 합니다.",
          "대안: Windows나 Linux의 음성 파일은 [LocalText2Voice](/ko/power-local-llm/localtext2voice-review), 음성 변환은 [Applio](/ko/power-local-llm/applio-review), 음성 인식과 합성은 [Izwi](/ko/power-local-llm/izwi-review)."
        ],
        "note": "이슈는 사용자의 보고이며 확인된 결함이 아닙니다. 법률 자문이 아닙니다."
      },
      "overview": {
        "id": "what-is-mirli",
        "title": "Mirli란 무엇입니까?",
        "content": [
          "**Mirli는 생성 도구와 편집기를 한 앱에 담았습니다.** 효과음, 연주곡과 노래, 음성 합성, 음성 복제, 스템 분리, 멀티트랙 타임라인, 오디오북 편집기가 있습니다.",
          "README에 따르면 카탈로그에는 67개 모델이 있고 그중 4개가 검증되어 기본 활성화되며, 모두 Python 없이 audio.cpp로 실행됩니다. 이전 이름은 Soundbox이며 명령어는 `mirli`입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Windows, macOS, Linux는 설치 파일로 설치하며 Docker 이미지와 소스 빌드도 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳과 설명"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 곳과 설명": "[Download](https://mirli.app/download/), Windows 10·11 (x64)"
          },
          {
            "항목": "macOS",
            "받는 곳과 설명": "[Download](https://mirli.app/download/), Apple Silicon 또는 Intel, 서명 및 공증"
          },
          {
            "항목": "Linux",
            "받는 곳과 설명": "[AppImage / .deb](https://github.com/mirli-ai/soundbox/releases/latest), x64"
          },
          {
            "항목": "가격",
            "받는 곳과 설명": "무료, MIT"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳과 설명": "[mirli.app](https://mirli.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳과 설명": "[docs/PRIVACY.md](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)"
          },
          {
            "항목": "소스 코드",
            "받는 곳과 설명": "[mirli-ai/soundbox](https://github.com/mirli-ai/soundbox), MIT"
          }
        ],
        "note": "설치 파일에 런타임이 들어 있고 모델 파일은 따로 내려받습니다. 호스팅 서비스 Mirli Cloud는 출시 예정으로 안내되며 무료 앱에 포함되지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Mirli 설정 방법",
        "content": [
          "**데스크톱 안내와 README의 순서입니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://mirli.app/download/)나 최신 릴리스에서 설치 파일을 받습니다.",
          "설치합니다. Windows는 SmartScreen이 먼저 묻습니다(추가 정보 → 실행). Linux는 AppImage에 실행 권한을 주거나 `.deb`를 설치합니다.",
          "SFX를 열고 재질, 동작, 공간을 설명합니다.",
          "표시되는 라이선스를 확인하고 첫 사용 때 모델이 받아지도록 둡니다.",
          "선택: `claude mcp add --transport http mirli http://127.0.0.1:17494/mcp`처럼 에이전트를 연결합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**NVIDIA GPU:** CUDA 사용. 검증된 모델은 VRAM 몇 GB면 되고 MiniMax Music 3는 약 10 GB가 필요합니다.",
          "**Apple Silicon:** Metal로 동작합니다.",
          "**AMD·Intel 그래픽:** 기본은 CPU이며 Vulkan을 켤 수 있지만 README상 아직 확인되지 않았습니다.",
          "**전용 GPU 없음:** 동작하지만 GPU에서 몇 초 걸리는 작업이 CPU에서는 몇 분 걸립니다.",
          "**Linux:** glibc 2.35 이상."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "기본 모델",
          "용도",
          "라이선스"
        ],
        "rows": [
          {
            "기본 모델": "Stable Audio 3.0 SFX",
            "용도": "효과음·환경음",
            "라이선스": "Stability AI Community"
          },
          {
            "기본 모델": "Stable Audio 3.0 Small Music",
            "용도": "연주 음악",
            "라이선스": "Stability AI Community"
          },
          {
            "기본 모델": "ACE-Step 1.5 Turbo",
            "용도": "가사 있는 노래",
            "라이선스": "MIT"
          },
          {
            "기본 모델": "MiniMax Music 3",
            "용도": "가사 있는 노래",
            "라이선스": "MiniMax-Music3 Community"
          }
        ],
        "note": "카탈로그에는 67개 모델이 있으며, README는 기본 외 대부분을 보고가 있을 때까지 미검증으로 표시합니다."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 밝힌 기능",
        "content": [
          "**프로젝트가 설명하는 주요 기능입니다.**"
        ],
        "items": [
          "**효과음과 환경음:** 글 설명으로 WAV 파일 생성.",
          "**음악:** 스타일이나 가사로 연주곡과 노래를 만들고 이어 붙이거나 다시 만듭니다.",
          "**음성:** 45개 음성 합성 모델과 최대 5개 녹음을 이용한 음성 복제.",
          "**스트리밍:** 생성 중에 음성을 보내는 엔드포인트.",
          "**스튜디오와 오디오북:** 타임라인, 효과, 배역 음성, 장별 내보내기.",
          "**에이전트와 API:** 54개 도구의 MCP 서버와 OpenAI 방식 음성 경로."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**게임 효과음:** 문 닫는 소리나 동전 획득음을 넣어 달라고 에이전트에 요청합니다.",
          "**오디오북:** EPUB이나 PDF를 가져와 목소리를 배정하고 챕터별로 내보냅니다.",
          "**다른 앱의 음성:** OpenAI 방식 기본 URL을 `http://127.0.0.1:17494/v1`로 지정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**모델 카드를 읽지 않고 판매하기.** 앱의 MIT 라이선스만이 아니라 모델 라이선스가 적용됩니다.",
          "**서버 설치를 네트워크에 공개하기.** `MIRLI_API_TOKEN`을 설정하지 않으면 인증이 없습니다.",
          "**AppImage가 실행되지 않음.** 데스크톱 안내는 FUSE 2(`libfuse2`, Ubuntu 24.04는 `libfuse2t64`)를 요구합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 문서](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md)에 따르면 데스크톱 앱은 입력문, 음성, 소리를 내 컴퓨터에 보관합니다.** 다만 앱이 스스로 보내는 요청이 있습니다. 버전과 플랫폼을 담은 하루 한 번의 업데이트 확인, 별 개수 조회, 런타임 버전 확인입니다. 업데이트 확인을 끄면 모두 멈춥니다.",
          "웹 버전은 다릅니다. mirli.app과 web.mirli.app은 일일 사용 건수를 보내며 Google Analytics는 허용할 때만 불러옵니다. 직접 추가한 외부 업체는 보낸 글을 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 진술입니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LocalText2Voice](/ko/power-local-llm/localtext2voice-review)",
            "플랫폼": "Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "음성 합성 전용 데스크톱 앱, 음악·효과음 없음"
          },
          {
            "앱": "[Applio](/ko/power-local-llm/applio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "음성 변환과 학습에 집중"
          },
          {
            "앱": "[Izwi](/ko/power-local-llm/izwi-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "로컬 음성 인식·합성 엔진"
          }
        ],
        "note": "각 프로젝트와 모델의 라이선스를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "그래픽 카드가 필요합니까?",
            "a": "아니지만, 프로젝트는 GPU에서 몇 초 걸리는 클립이 CPU에서는 몇 분 걸린다고 합니다."
          },
          {
            "q": "코딩 에이전트가 사용할 수 있습니까?",
            "a": "네. 로컬 주소의 MCP 서버를 Claude Code, Cursor 등에서 쓸 수 있습니다."
          },
          {
            "q": "어떻게 삭제합니까?",
            "a": "앱과 홈 폴더의 .mirli 폴더를 삭제하면 됩니다. README에 따르면 닫을 계정이 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "음성, 음악, 효과음을 하나의 로컬 앱으로 다루고 각 모델의 라이선스를 읽을 사람에게 맞습니다. 무료라고 자유롭게 팔 수 있는 것은 아닙니다. 검증된 음질이 필요하거나 느린 CPU만 있다면 맞지 않습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Mirli 웹사이트](https://mirli.app), [다운로드 페이지](https://mirli.app/download/), [보도 자료 페이지](https://mirli.app/press/), 2026년 12월 25일 확인.",
          "[README](https://github.com/mirli-ai/soundbox#readme)와 [릴리스 0.11.1](https://github.com/mirli-ai/soundbox/releases/latest).",
          "[개인정보 문서](https://github.com/mirli-ai/soundbox/blob/main/docs/PRIVACY.md), [동의 안내](https://github.com/mirli-ai/soundbox/blob/main/docs/VOICE-LAB-CONSENT.md), [데스크톱 안내](https://github.com/mirli-ai/soundbox/blob/main/docs/DESKTOP.md)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[LocalText2Voice](/ko/power-local-llm/localtext2voice-review) — Windows와 Linux의 로컬 음성 합성.",
          "[Applio](/ko/power-local-llm/applio-review) — 로컬 음성 변환.",
          "[Izwi](/ko/power-local-llm/izwi-review) — 로컬 음성 엔진.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
