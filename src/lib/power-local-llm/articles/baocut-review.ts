// BaoCut Review: agent-driven desktop video editor with local speech models (source-available)
// Slug: baocut-review
// Sources (all read 2026-12-25, no hands-on testing): baocut.com (home, FAQ), github.com/jimliu/baocut (README, LICENSE, release v3.24.3 build 116, commits).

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
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://baocut.com/",
    nugget: {
      angle: "an AI agent edits through commands and leaves an editable timeline",
      fact: "BaoCut is a desktop video editor whose CLI and MCP server let an external AI agent transcribe, subtitle, dub and cut, leaving a timeline the user can keep editing; speech models can run locally.",
      sourceUrl: "https://github.com/jimliu/baocut",
      readDate: "2027-01-01"
    },
    title: "BaoCut Review: A Video Editor Your AI Agent Can Drive",
    seoTitle: "BaoCut Review: A Video Editor Your AI Agent Can Drive",
    intro: "BaoCut is a desktop video editor built to be driven by an AI agent: it transcribes, subtitles, translates, dubs and cuts, and leaves a timeline you can keep editing. It runs on Apple silicon Macs and Windows, and its code is published under a source-available community licence. This review draws on the [official site](https://baocut.com/) and the GitHub repository, read on 1 January 2027.",
    metaDescription: "BaoCut lets an AI agent such as Claude Code or Codex CLI edit video on a timeline you can keep editing, with local transcription and voices.",
    twitterDescription: "BaoCut lets an AI agent such as Claude Code or Codex CLI edit video on a timeline you can keep editing, with local transcription and voices.",
    audience: "Creators who already use a coding agent and want it to cut, subtitle and dub videos on an editable timeline.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "BaoCut review",
    targetKeywords: [
      "BaoCut review",
      "BaoCut app",
      "AI video editor agent",
      "local transcription video editor",
      "subtitle and dubbing tool",
      "BaoCut license"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCut lets an AI agent edit video through commands, with speech recognition and voices that can run on your own computer.** **The agent itself is not included: agent features need an engine such as Claude Code or Codex CLI, which sends what it reads to its model provider.**",
    quickAnswerTop: {
      en: {
        question: "Does BaoCut run fully on your computer?",
        answer: "Not the agent part. Speech and voice models can run locally, but the connected agent sends what it reads to its model provider, according to the site.",
        bullets: [
          "Macs need macOS 14 or later on Apple silicon; Windows packages are unsigned.",
          "You also need ffmpeg and ffprobe, which are not bundled.",
          "The licence is source-available, not open source."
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
        label: "Before You Install BaoCut",
        anchor: "before-you-install"
      },
      {
        label: "What Is BaoCut?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up BaoCut",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features at a Glance",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Look Elsewhere",
        anchor: "who-should-not-use"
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
            text: "BaoCut is a video editor that an AI agent operates and you review."
          },
          {
            type: "plain-terms",
            text: "You say what you want in a sentence, the agent edits the video, and you fix anything you dislike on the timeline."
          }
        ],
        items: [
          "Latest release: v3.28.0 build 121 on 31 December 2026.",
          "Local transcription options include Whisper large-v3, Qwen3-ASR and MOSS with speaker labels.",
          "Local voice models cover dubbing, and online providers are optional.",
          "Personal and internal use is free; selling or hosting the software needs a separate licence."
        ],
        callouts: [
          {
            type: "note",
            text: "Sources are the maker's site and repository. PromptQuorum has not run BaoCut, so editing and transcription quality are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install BaoCut",
        content: "**Check the agent requirement, the licence and the model licences before you install.**",
        items: [
          "Not said on the download button: the [site](https://baocut.com/) states that agent features need a signed-in agent engine, and that this engine sends what the agent reads to its model provider.",
          "Known limit: the [README](https://github.com/jimliu/baocut#readme) says Windows GPU inference has not been tested on hardware and no Linux installer is provided.",
          "Be careful: some local model weights, including OmniVoice, Fish Audio S2 Pro and Qwen-Image, carry non-commercial licences.",
          "Alternatives: [OpenChatCut](/power-local-llm/openchatcut-review) or [FableCut](/power-local-llm/fablecut-review) for other agent-driven editors."
        ],
        note: "Read on 25 December 2026."
      },
      overview: {
        id: "what-is",
        title: "What Is BaoCut?",
        content: [
          "**BaoCut is an Electron desktop app with a full timeline editor, published on GitHub by the account jimliu.** External agents can drive it through a command line tool or an MCP server, or you can chat with an agent inside the app.",
          "The agent translates subtitles sentence by sentence, and the project describes features such as talking-head cuts, chapter summaries and motion graphics. The [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE) governs use."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download the build for your computer; Windows users need the Visual C++ redistributable first.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[DMG](https://baocut.com/download/mac-dmg), Apple silicon, notarised"
          },
          {
            Option: "Windows",
            "How to get it": "Unsigned installer: CPU, CUDA or Vulkan"
          },
          {
            Option: "Needed as well",
            "How to get it": "ffmpeg, ffprobe and a signed-in agent"
          },
          {
            Option: "Website",
            "How to get it": "[baocut.com](https://baocut.com/)"
          },
          {
            Option: "Source and releases",
            "How to get it": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "The app is free for personal and internal use. Your agent subscription and any online model provider are billed by those companies."
      },
      setup: {
        id: "setup",
        title: "How to Set Up BaoCut",
        content: [
          "**The order follows the [README quick start](https://github.com/jimliu/baocut#readme).**"
        ],
        numberedItems: [
          "Install the DMG on a Mac, or on Windows first the [Visual C++ x64 redistributable](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/) and then the CPU, CUDA or Vulkan build.",
          "Install `ffmpeg` and `ffprobe`, which are not bundled.",
          "Open BaoCut once, then run `baocut status` to see what is ready and what is missing.",
          "Run `baocut skill install` so your agent learns the commands; MCP agents use `baocut mcp install`.",
          "Ask your agent for the edit, then review the timeline and change what you like before export."
        ]
      },
      hardware: {
        id: "hardware",
        title: "System Requirements",
        items: [
          "Mac: Apple silicon with macOS 14 or later.",
          "Windows x64: CPU build, CUDA build for NVIDIA RTX 30 or newer, or Vulkan build for AMD, Intel and older NVIDIA cards.",
          "The GroovaMusic song model runs on Apple silicon only, needs about 9 GB of memory and is licensed for non-commercial academic research."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Transcription:** Whisper large-v3 and v3-turbo, Qwen3-ASR and MOSS with speaker labels.",
          "**Voices:** local speech models such as Qwen3-TTS, IndexTTS and VoxCPM2.",
          "Models download from Hugging Face by default; ModelScope or a mirror can be set."
        ]
      },
      features: {
        id: "key-features",
        title: "Features at a Glance",
        content: [
          "**At a glance, based on the README and site:**"
        ],
        items: [
          "**Transcribe and subtitle** with local or online models, including bilingual subtitles.",
          "**Dub and voice** with local speech models, including voice cloning. Clone a voice only with the speaker’s consent.",
          "**Repair footage** with stabilising, upscaling, slow motion, background removal and stem splitting.",
          "**Edit** on a timeline with preview, undo and live captions."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "“Transcribe this talk, add English and Chinese subtitles and export an MP4.”",
          "“Cut the filler words and long pauses, then make three vertical shorts.”",
          "“Translate this video into English and dub it.”",
          "“The subtitle at 0:42 covers the face”: correct a detail in the review view."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The site says the runtime and projects stay on your machine, and what leaves depends on your setup.** The agent engine sends what the agent reads to its model provider, and an online model receives the data its job needs. The app also checks GitHub for updates.",
          "No privacy policy page was found on the site."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Look Elsewhere",
        items: [
          "**Anyone who needs a fully offline editor:** the agent features rely on an outside agent engine.",
          "**Intel Mac and Linux users:** no installer is offered for them.",
          "**Companies that want to resell or host it:** that needs a written licence from the author."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Forgetting ffmpeg.** Analysis, transcription preparation and export need it.",
          "**Skipping the redistributable on Windows.** Install it before the app.",
          "**`baocut` not found.** Open a new terminal on Windows, or install the command by its full path as the README shows.",
          "**Using a non-commercial model in paid work.** Check the licence of each voice, image or music model."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenChatCut](/power-local-llm/openchatcut-review)",
            Platforms: "Windows, macOS, Linux",
            License: "AGPL-3.0",
            "Key difference": "Open-source edition lets an agent edit a multitrack timeline by chat or MCP"
          },
          {
            App: "[FableCut](/power-local-llm/fablecut-review)",
            Platforms: "Browser",
            License: "MIT",
            "Key difference": "Browser editor that agents drive over MCP or REST"
          },
          {
            App: "[VideoLingo](/power-local-llm/videolingo-review)",
            Platforms: "Windows, macOS, Linux",
            License: "Apache-2.0",
            "Key difference": "Video translation with local speech recognition and your chosen AI endpoint"
          },
          {
            App: "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            Platforms: "Windows, macOS, Linux",
            License: "GPL-3.0",
            "Key difference": "One pipeline for recognition, translation and dubbing"
          }
        ],
        note: "Check each project’s licence and requirements."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a paid subscription?",
            a: "BaoCut itself is free for personal use. The agent engine you connect may need its own paid plan."
          },
          {
            q: "Is BaoCut open source?",
            a: "No. It uses its own community licence that allows personal and internal use but restricts selling or hosting the software."
          },
          {
            q: "Can I sell videos I make with it?",
            a: "The licence summary allows selling content made with BaoCut; check the model licence for any voice or image model you used."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "BaoCut fits people who already work with a coding agent and want video editing that stays editable. It is not an offline tool as a whole: plan for the agent to send material to its provider, and check model licences before commercial work."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[BaoCut website](https://baocut.com/) — features, requirements and FAQ, checked 25 December 2026.",
          "[README](https://github.com/jimliu/baocut#readme) — platforms, models and limits.",
          "[Community licence](https://github.com/jimliu/baocut/blob/main/LICENSE) in the repository.",
          "[Release v3.28.0 build 121, read 1 January 2027](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenChatCut](/power-local-llm/openchatcut-review) — Open-source edition lets an agent edit a multitrack timeline by chat or MCP",
          "[FableCut](/power-local-llm/fablecut-review) — Browser editor that agents drive over MCP or REST",
          "[VideoLingo](/power-local-llm/videolingo-review) — Video translation with local speech recognition and your chosen AI endpoint",
          "[pyVideoTrans](/power-local-llm/pyvideotrans-review) — One pipeline for recognition, translation and dubbing",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "BaoCut Review: A Video Editor Your AI Agent Can Drive",
      description: "BaoCut lets an AI agent such as Claude Code or Codex CLI edit video on a timeline you can keep editing, with local transcription and voices.",
      url: "https://www.promptquorum.com/power-local-llm/baocut-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Creators who edit and subtitle videos with help from a coding agent"
      },
      about: [
        {
          "@type": "Thing",
          name: "BaoCut"
        },
        {
          "@type": "Thing",
          name: "Video editing"
        },
        {
          "@type": "Thing",
          name: "Subtitles"
        },
        {
          "@type": "Thing",
          name: "Speech recognition"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/baocut-review"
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
          name: "BaoCut Review",
          item: "https://www.promptquorum.com/power-local-llm/baocut-review"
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
    theme: "Voice, Speech & Multimodal",
    title: "BaoCut im Check: Videoeditor, den Ihr KI-Agent steuert",
    seoTitle: "BaoCut im Check: Videoeditor, den Ihr KI-Agent steuert",
    intro: "BaoCut ist ein Desktop-Videoeditor, den ein KI-Agent steuert: Er transkribiert, untertitelt, übersetzt, vertont und schneidet und hinterlässt eine Timeline zum Weiterbearbeiten. Er läuft auf Macs mit Apple Silicon und unter Windows; der Code steht unter einer Source-Available-Lizenz. Diese Rezension stützt sich auf die [offizielle Website](https://baocut.com/) und das GitHub-Repository, gelesen am 1. Januar 2027.",
    metaDescription: "Mit BaoCut schneidet ein KI-Agent wie Claude Code oder Codex CLI Videos auf einer weiter bearbeitbaren Timeline, mit lokaler Transkription und Stimmen.",
    twitterDescription: "Mit BaoCut schneidet ein KI-Agent wie Claude Code oder Codex CLI Videos auf einer weiter bearbeitbaren Timeline, mit lokaler Transkription und Stimmen.",
    audience: "Kreative, die bereits einen Coding-Agenten nutzen und Videos auf einer bearbeitbaren Timeline schneiden, untertiteln und vertonen lassen wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "BaoCut Test",
    targetKeywords: [
      "BaoCut Test",
      "BaoCut App",
      "KI-Videoeditor Agent",
      "lokale Transkription Videoeditor",
      "Untertitel und Synchronisation Tool",
      "BaoCut Lizenz"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCut lässt einen KI-Agenten Videos per Befehl bearbeiten, Spracherkennung und Stimmen können auf Ihrem Rechner laufen.** **Der Agent ist nicht enthalten: Die Agentenfunktionen brauchen etwa Claude Code oder Codex CLI, die das Gelesene an ihren Modellanbieter senden.**",
    quickAnswerTop: {
      de: {
        question: "Läuft BaoCut vollständig auf dem eigenen Rechner?",
        answer: "Nicht der Agententeil. Sprach- und Stimmmodelle können lokal laufen, der verbundene Agent sendet laut Website aber, was er liest, an seinen Anbieter.",
        bullets: [
          "Macs brauchen macOS 14 oder neuer mit Apple Silicon; die Windows-Pakete sind unsigniert.",
          "Zusätzlich sind ffmpeg und ffprobe nötig; sie liegen nicht bei.",
          "Die Lizenz legt den Quellcode offen, ist aber keine Open-Source-Lizenz."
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
        label: "Bevor Sie BaoCut installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist BaoCut?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "BaoCut einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen im Überblick",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es nicht passt",
        anchor: "who-should-not-use"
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
            text: "BaoCut ist ein Videoeditor, den ein KI-Agent bedient und den Sie prüfen."
          },
          {
            type: "plain-terms",
            text: "Sie sagen in einem Satz, was Sie wollen, der Agent schneidet das Video, und Sie korrigieren auf der Timeline, was Ihnen nicht gefällt."
          }
        ],
        items: [
          "Neueste Version: v3.28.0 Build 121 vom 31. Dezember 2026.",
          "Lokale Transkription etwa mit Whisper large-v3, Qwen3-ASR und MOSS mit Sprecherkennzeichnung.",
          "Lokale Stimmmodelle für die Synchronisation, Online-Anbieter sind optional.",
          "Private und interne Nutzung ist kostenlos; Verkauf oder Hosting der Software braucht eine eigene Lizenz."
        ],
        callouts: [
          {
            type: "note",
            text: "Quellen sind Website und Repository des Autors. PromptQuorum hat BaoCut nicht ausgeführt; Schnitt- und Transkriptionsqualität sind nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie BaoCut installieren",
        content: "**Prüfen Sie vor der Installation Agentenpflicht, Lizenz und Modelllizenzen.**",
        items: [
          "Nicht auf dem Download-Knopf: Laut [Website](https://baocut.com/) brauchen Agentenfunktionen einen angemeldeten Agenten, der das Gelesene an seinen Modellanbieter sendet.",
          "Bekannte Grenze: Laut [README](https://github.com/jimliu/baocut#readme) wurde die GPU-Inferenz unter Windows nicht auf Hardware getestet; einen Linux-Installer gibt es nicht.",
          "Vorsicht: Manche lokalen Modellgewichte, darunter OmniVoice, Fish Audio S2 Pro und Qwen-Image, sind nur nichtkommerziell lizenziert.",
          "Alternativen: [OpenChatCut](/de/power-local-llm/openchatcut-review) oder [FableCut](/de/power-local-llm/fablecut-review) als weitere agentengesteuerte Editoren."
        ],
        note: "Gelesen am 25. Dezember 2026."
      },
      overview: {
        id: "what-is",
        title: "Was ist BaoCut?",
        content: [
          "**BaoCut ist eine Electron-Desktop-App mit vollständigem Timeline-Editor, auf GitHub vom Konto jimliu veröffentlicht.** Externe Agenten steuern sie per Kommandozeile oder MCP-Server, oder Sie chatten in der App mit einem Agenten.",
          "Der Agent übersetzt Untertitel Satz für Satz; das Projekt nennt zudem Schnitte für Talking-Head-Videos, Kapitelzusammenfassungen und Motion Graphics. Es gilt die [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Laden Sie die Version für Ihren Rechner; Windows braucht zuerst die Visual-C++-Laufzeit.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So bekommen Sie es": "[DMG](https://baocut.com/download/mac-dmg), Apple Silicon, notarisiert"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "Unsignierter Installer: CPU, CUDA, Vulkan"
          },
          {
            Option: "Außerdem nötig",
            "So bekommen Sie es": "ffmpeg, ffprobe und ein angemeldeter Agent"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[baocut.com](https://baocut.com/)"
          },
          {
            Option: "Quellcode und Releases",
            "So bekommen Sie es": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "Die App ist für private und interne Nutzung kostenlos. Ihr Agenten-Abo und Online-Modellanbieter rechnen selbst ab."
      },
      setup: {
        id: "setup",
        title: "BaoCut einrichten",
        content: [
          "**Die Reihenfolge folgt dem [Schnellstart im README](https://github.com/jimliu/baocut#readme).**"
        ],
        numberedItems: [
          "Auf dem Mac das DMG installieren; unter Windows zuerst das [Visual-C++-x64-Redistributable](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/), dann den CPU-, CUDA- oder Vulkan-Build.",
          "`ffmpeg` und `ffprobe` installieren; sie sind nicht enthalten.",
          "BaoCut einmal öffnen und mit `baocut status` prüfen, was bereit ist und was fehlt.",
          "`baocut skill install` ausführen, damit Ihr Agent die Befehle kennt; MCP-Agenten nutzen `baocut mcp install`.",
          "Den Agenten um den Schnitt bitten, dann die Timeline prüfen und vor dem Export ändern."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen",
        items: [
          "Mac: Apple Silicon mit macOS 14 oder neuer.",
          "Windows x64: CPU-Build, CUDA-Build für NVIDIA RTX 30 oder neuer oder Vulkan-Build für AMD, Intel und ältere NVIDIA-Karten.",
          "Das Songmodell GroovaMusic läuft nur auf Apple Silicon, braucht rund 9 GB Speicher und ist für nicht kommerzielle akademische Forschung lizenziert."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        items: [
          "**Transkription:** Whisper large-v3 und v3-turbo, Qwen3-ASR und MOSS mit Sprechererkennung.",
          "**Stimmen:** lokale Sprachmodelle wie Qwen3-TTS, IndexTTS und VoxCPM2.",
          "Modelle kommen standardmäßig von Hugging Face; ModelScope oder ein Spiegel lassen sich einstellen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen im Überblick",
        content: [
          "**Überblick nach README und Website:**"
        ],
        items: [
          "**Transkribieren und untertiteln** mit lokalen oder Online-Modellen, auch zweisprachig.",
          "**Synchronisieren** mit lokalen Sprachmodellen, einschließlich Stimmklonen. Klonen Sie Stimmen nur mit Einwilligung der Person.",
          "**Material reparieren:** Stabilisieren, Hochskalieren, Zeitlupe, Freistellen, Spurentrennung.",
          "**Schneiden** auf einer Timeline mit Vorschau, Rückgängig und Live-Untertiteln."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "„Transkribiere diesen Vortrag, füge englische und chinesische Untertitel ein und exportiere ein MP4.“",
          "„Entferne Füllwörter und lange Pausen und erstelle drei Hochformat-Clips.“",
          "„Übersetze dieses Video ins Englische und vertone es.“",
          "„Der Untertitel bei 0:42 verdeckt das Gesicht“: Details in der Prüfansicht korrigieren."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Website bleiben Laufzeit und Projekte auf Ihrem Rechner, und was ihn verlässt, hängt von Ihrer Einrichtung ab.** Der Agent sendet, was er liest, an seinen Modellanbieter, ein Online-Modell erhält die Daten seiner Aufgabe. Die App prüft zudem GitHub auf Updates.",
          "Eine Datenschutzseite fand sich auf der Website nicht."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Für wen es nicht passt",
        items: [
          "**Wer einen komplett offline arbeitenden Editor braucht:** Die Agentenfunktionen setzen einen externen Agenten voraus.",
          "**Nutzer von Intel-Macs und Linux:** Für sie gibt es keinen Installer.",
          "**Firmen, die die Software weiterverkaufen oder hosten wollen:** Dafür ist eine schriftliche Lizenz des Autors nötig."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**ffmpeg vergessen.** Analyse, Transkriptionsvorbereitung und Export brauchen es.",
          "**Das Redistributable unter Windows auslassen.** Vor der App installieren.",
          "**`baocut` wird nicht gefunden.** Unter Windows ein neues Terminal öffnen oder den Befehl laut README über den vollen Pfad einrichten.",
          "**Nicht kommerzielle Modelle für bezahlte Aufträge nutzen.** Lizenz jedes Stimm-, Bild- oder Musikmodells prüfen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "AGPL-3.0",
            Hauptunterschied: "Open-Source-Ausgabe: ein Agent schneidet eine Mehrspur-Timeline per Chat oder MCP"
          },
          {
            App: "[FableCut](/de/power-local-llm/fablecut-review)",
            Plattformen: "Browser",
            Lizenz: "MIT",
            Hauptunterschied: "Browser-Editor, den Agenten über MCP oder REST steuern"
          },
          {
            App: "[VideoLingo](/de/power-local-llm/videolingo-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "Apache-2.0",
            Hauptunterschied: "Videoübersetzung mit lokaler Spracherkennung und KI-Endpunkt nach Wahl"
          },
          {
            App: "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Eine Pipeline für Erkennung, Übersetzung und Synchronisation"
          }
        ],
        note: "Prüfen Sie Lizenz und Anforderungen jeweils selbst."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich ein Abo?",
            a: "BaoCut selbst ist für private Nutzung kostenlos. Der verbundene Agent kann einen eigenen Bezahltarif verlangen."
          },
          {
            q: "Ist BaoCut Open Source?",
            a: "Nein. Die eigene Community-Lizenz erlaubt private und interne Nutzung, beschränkt aber Verkauf und Hosting der Software."
          },
          {
            q: "Darf ich damit erstellte Videos verkaufen?",
            a: "Laut Lizenzübersicht dürfen Inhalte aus BaoCut verkauft werden; prüfen Sie die Lizenz jedes verwendeten Stimm- oder Bildmodells."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "BaoCut passt zu Menschen, die schon mit einem Coding-Agenten arbeiten und bearbeitbare Videoschnitte wollen. Als Ganzes ist es kein Offline-Werkzeug: Rechnen Sie damit, dass der Agent Material an seinen Anbieter sendet, und prüfen Sie vor gewerblicher Nutzung die Modelllizenzen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[BaoCut-Website](https://baocut.com/) — Funktionen, Anforderungen und FAQ, geprüft am 25. Dezember 2026.",
          "[README](https://github.com/jimliu/baocut#readme) — Plattformen, Modelle und Grenzen.",
          "[Community-Lizenz](https://github.com/jimliu/baocut/blob/main/LICENSE) im Repository.",
          "[Release v3.28.0 Build 121, gelesen am 1. Januar 2027](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenChatCut](/de/power-local-llm/openchatcut-review) — Open-Source-Ausgabe: ein Agent schneidet eine Mehrspur-Timeline per Chat oder MCP",
          "[FableCut](/de/power-local-llm/fablecut-review) — Browser-Editor, den Agenten über MCP oder REST steuern",
          "[VideoLingo](/de/power-local-llm/videolingo-review) — Videoübersetzung mit lokaler Spracherkennung und KI-Endpunkt nach Wahl",
          "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review) — Eine Pipeline für Erkennung, Übersetzung und Synchronisation",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der Gesamtkatalog lokaler KI-Tools."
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
    theme: "Voice, Speech & Multimodal",
    title: "Reseña de BaoCut: edición de vídeo guiada por tu agente",
    seoTitle: "Reseña de BaoCut: edición de vídeo guiada por tu agente",
    intro: "BaoCut es un editor de vídeo de escritorio pensado para que lo maneje un agente de IA: transcribe, subtitula, traduce, dobla y corta, y deja una línea de tiempo editable. Funciona en Mac con Apple silicon y en Windows, y su código se publica con una licencia comunitaria de código disponible. Esta reseña se basa en el [sitio oficial](https://baocut.com/) y el repositorio de GitHub, leídos el 1 de enero de 2027.",
    metaDescription: "Con BaoCut, un agente de IA como Claude Code o Codex CLI edita vídeo en una línea de tiempo que puedes retocar, con transcripción y voces locales.",
    twitterDescription: "Con BaoCut, un agente de IA como Claude Code o Codex CLI edita vídeo en una línea de tiempo que puedes retocar, con transcripción y voces locales.",
    audience: "Creadores que ya usan un agente de programación y quieren que corte, subtitule y doble vídeos en una línea de tiempo editable.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de BaoCut",
    targetKeywords: [
      "reseña de BaoCut",
      "app BaoCut",
      "editor de vídeo con agente IA",
      "transcripción local editor de vídeo",
      "herramienta de subtítulos y doblaje",
      "licencia BaoCut"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCut deja que un agente de IA edite vídeo con comandos, con reconocimiento de voz y voces que pueden funcionar en tu ordenador.** **El agente no viene incluido: sus funciones exigen un motor como Claude Code o Codex CLI, que envía lo que lee a su proveedor de modelos.**",
    quickAnswerTop: {
      es: {
        question: "¿BaoCut funciona entero en tu ordenador?",
        answer: "La parte del agente no. Los modelos de voz pueden ser locales, pero el agente conectado envía lo que lee a su proveedor, según el sitio.",
        bullets: [
          "En Mac requiere macOS 14 o posterior con Apple silicon; los paquetes de Windows no están firmados.",
          "También necesitas ffmpeg y ffprobe, que no vienen incluidos.",
          "La licencia es de código disponible, no de código abierto."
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
        label: "Antes de instalar BaoCut",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es BaoCut?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar BaoCut",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones de un vistazo",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién no es",
        anchor: "who-should-not-use"
      },
      {
        label: "Errores frecuentes",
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
            text: "BaoCut es un editor de vídeo que opera un agente de IA y tú revisas."
          },
          {
            type: "plain-terms",
            text: "Dices en una frase lo que quieres, el agente monta el vídeo y corriges en la línea de tiempo lo que no te guste."
          }
        ],
        items: [
          "Última versión: v3.28.0 build 121 del 31 de diciembre de 2026.",
          "Transcripción local con opciones como Whisper large-v3, Qwen3-ASR y MOSS con etiquetas de hablante.",
          "Modelos de voz locales para doblar; los proveedores en línea son opcionales.",
          "El uso personal e interno es gratis; vender o alojar el software requiere otra licencia."
        ],
        callouts: [
          {
            type: "note",
            text: "Las fuentes son el sitio y el repositorio del autor. PromptQuorum no ha ejecutado BaoCut y no valora la calidad de edición ni de transcripción."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar BaoCut",
        content: "**Revisa el requisito del agente, la licencia y las licencias de modelos antes de instalar.**",
        items: [
          "Lo que no dice el botón de descarga: según el [sitio](https://baocut.com/), las funciones de agente exigen un motor con sesión iniciada, que envía lo que lee a su proveedor de modelos.",
          "Límite conocido: el [README](https://github.com/jimliu/baocut#readme) indica que la inferencia GPU en Windows no se ha probado en hardware y que no hay instalador para Linux.",
          "Precaución: algunos pesos locales, como OmniVoice, Fish Audio S2 Pro y Qwen-Image, tienen licencia no comercial.",
          "Alternativas: [OpenChatCut](/es/power-local-llm/openchatcut-review) o [FableCut](/es/power-local-llm/fablecut-review) como otros editores manejados por agentes."
        ],
        note: "Leído el 25 de diciembre de 2026."
      },
      overview: {
        id: "what-is",
        title: "¿Qué es BaoCut?",
        content: [
          "**BaoCut es una app de escritorio Electron con un editor de línea de tiempo completo, publicada en GitHub por la cuenta jimliu.** Agentes externos la manejan por línea de comandos o servidor MCP, o puedes chatear con un agente dentro de la app.",
          "El agente traduce los subtítulos frase a frase, y el proyecto describe cortes de vídeos hablados, resúmenes por capítulos y grafismo animado. Rige la [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga la versión para tu equipo; en Windows instala antes el redistribuible de Visual C++.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[DMG](https://baocut.com/download/mac-dmg), Apple silicon, notarizado"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Instalador sin firma: CPU, CUDA o Vulkan"
          },
          {
            "Opción": "Además necesitas",
            "Cómo obtenerlo": "ffmpeg, ffprobe y un agente con sesión"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[baocut.com](https://baocut.com/)"
          },
          {
            "Opción": "Código y versiones",
            "Cómo obtenerlo": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "La app es gratis para uso personal e interno. Tu suscripción al agente y los proveedores en línea se pagan a esas empresas."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar BaoCut",
        content: [
          "**El orden sigue el [inicio rápido del README](https://github.com/jimliu/baocut#readme).**"
        ],
        numberedItems: [
          "En Mac instala el DMG; en Windows, primero el [redistribuible Visual C++ x64](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/) y después la versión CPU, CUDA o Vulkan.",
          "Instala `ffmpeg` y `ffprobe`, que no vienen incluidos.",
          "Abre BaoCut una vez y ejecuta `baocut status` para ver qué está listo y qué falta.",
          "Ejecuta `baocut skill install` para que tu agente conozca los comandos; los agentes MCP usan `baocut mcp install`.",
          "Pide la edición a tu agente, revisa la línea de tiempo y cambia lo que quieras antes de exportar."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos del sistema",
        items: [
          "Mac: Apple silicon con macOS 14 o posterior.",
          "Windows x64: versión CPU, versión CUDA para NVIDIA RTX 30 o posterior, o versión Vulkan para AMD, Intel y tarjetas NVIDIA antiguas.",
          "El modelo de canciones GroovaMusic solo funciona en Apple silicon, necesita unos 9 GB de memoria y su licencia se limita a investigación académica no comercial."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**Transcripción:** Whisper large-v3 y v3-turbo, Qwen3-ASR y MOSS con etiquetas de hablante.",
          "**Voces:** modelos de habla locales como Qwen3-TTS, IndexTTS y VoxCPM2.",
          "Los modelos se descargan de Hugging Face por defecto; se puede usar ModelScope o un espejo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones de un vistazo",
        content: [
          "**De un vistazo, según el README y el sitio:**"
        ],
        items: [
          "**Transcribe y subtitula** con modelos locales o en línea, también en bilingüe.",
          "**Dobla y locuta** con modelos de voz locales, incluida la clonación de voz. Clona una voz solo con el consentimiento de la persona.",
          "**Repara material:** estabilización, reescalado, cámara lenta, recorte de fondo y pistas.",
          "**Edita** en una línea de tiempo con vista previa, deshacer y subtítulos en vivo."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "«Transcribe esta charla, añade subtítulos en inglés y chino y exporta un MP4».",
          "«Quita muletillas y pausas largas y haz tres cortos verticales».",
          "«Traduce este vídeo al inglés y dóblalo».",
          "«El subtítulo en 0:42 tapa la cara»: corrige un detalle en la vista de revisión."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El sitio dice que el motor y los proyectos se quedan en tu equipo, y que lo que sale depende de tu configuración.** El agente envía lo que lee a su proveedor de modelos y un modelo en línea recibe los datos de su tarea. La app además consulta GitHub por actualizaciones.",
          "No se encontró ninguna página de privacidad en el sitio."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quién no es",
        items: [
          "**Quien necesite un editor totalmente sin conexión:** las funciones de agente dependen de un agente externo.",
          "**Usuarios de Mac con Intel o Linux:** no hay instalador para ellos.",
          "**Empresas que quieran revenderlo o alojarlo:** hace falta licencia escrita del autor."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Olvidar ffmpeg.** El análisis, la preparación de la transcripción y la exportación lo necesitan.",
          "**Saltarse el redistribuible en Windows.** Instálalo antes que la app.",
          "**No se encuentra `baocut`.** En Windows abre una terminal nueva, o instala el comando con la ruta completa como indica el README.",
          "**Usar un modelo no comercial en trabajos pagados.** Revisa la licencia de cada modelo de voz, imagen o música."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "AGPL-3.0",
            "Diferencia clave": "La edición abierta deja que un agente edite varias pistas por chat o MCP"
          },
          {
            App: "[FableCut](/es/power-local-llm/fablecut-review)",
            Plataformas: "Browser",
            Licencia: "MIT",
            "Diferencia clave": "Editor en el navegador que los agentes manejan por MCP o REST"
          },
          {
            App: "[VideoLingo](/es/power-local-llm/videolingo-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Traducción de vídeo con voz reconocida en local y el endpoint de IA que elijas"
          },
          {
            App: "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Un proceso para reconocimiento, traducción y doblaje"
          }
        ],
        note: "Revisa la licencia y los requisitos de cada una."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una suscripción?",
            a: "BaoCut es gratis para uso personal. El agente que conectes puede exigir su propio plan de pago."
          },
          {
            q: "¿Es BaoCut de código abierto?",
            a: "No. Usa su propia licencia comunitaria, que permite uso personal e interno pero restringe vender o alojar el software."
          },
          {
            q: "¿Puedo vender los vídeos que haga?",
            a: "El resumen de la licencia permite vender contenido creado con BaoCut; revisa la licencia de cada modelo de voz o imagen usado."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "BaoCut encaja con quien ya trabaja con un agente de programación y quiere montajes que sigan siendo editables. En conjunto no es una herramienta sin conexión: cuenta con que el agente envíe material a su proveedor y revisa las licencias de modelos antes de un uso comercial."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de BaoCut](https://baocut.com/) — funciones, requisitos y preguntas, revisado el 25 de diciembre de 2026.",
          "[README](https://github.com/jimliu/baocut#readme) — plataformas, modelos y límites.",
          "[Licencia comunitaria](https://github.com/jimliu/baocut/blob/main/LICENSE) en el repositorio.",
          "[Versión v3.28.0 build 121, consultada el 1 de enero de 2027](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenChatCut](/es/power-local-llm/openchatcut-review) — La edición abierta deja que un agente edite varias pistas por chat o MCP",
          "[FableCut](/es/power-local-llm/fablecut-review) — Editor en el navegador que los agentes manejan por MCP o REST",
          "[VideoLingo](/es/power-local-llm/videolingo-review) — Traducción de vídeo con voz reconocida en local y el endpoint de IA que elijas",
          "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — Un proceso para reconocimiento, traducción y doblaje",
          "[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Voice, Speech & Multimodal",
    title: "Avis BaoCut : le montage vidéo piloté par votre agent IA",
    seoTitle: "Avis BaoCut : le montage vidéo piloté par votre agent IA",
    intro: "BaoCut est un éditeur vidéo de bureau conçu pour être piloté par un agent IA : il transcrit, sous-titre, traduit, double et coupe, puis laisse une timeline modifiable. Il fonctionne sur Mac Apple silicon et Windows, et son code est publié sous une licence communautaire à sources disponibles. Cet avis s’appuie sur le [site officiel](https://baocut.com/) et le dépôt GitHub, consultés le 1er janvier 2027.",
    metaDescription: "Avec BaoCut, un agent IA comme Claude Code ou Codex CLI monte la vidéo sur une timeline que vous pouvez retoucher, avec transcription et voix locales.",
    twitterDescription: "Avec BaoCut, un agent IA comme Claude Code ou Codex CLI monte la vidéo sur une timeline que vous pouvez retoucher, avec transcription et voix locales.",
    audience: "Créateurs qui utilisent déjà un agent de code et veulent qu’il coupe, sous-titre et double des vidéos sur un montage modifiable.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test BaoCut",
    targetKeywords: [
      "test BaoCut",
      "application BaoCut",
      "éditeur vidéo à agent IA",
      "transcription locale éditeur vidéo",
      "outil de sous-titrage et doublage",
      "licence BaoCut"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCut laisse un agent IA monter des vidéos par commandes, la reconnaissance vocale et les voix pouvant tourner sur votre ordinateur.** **L’agent n’est pas fourni : ses fonctions exigent un moteur tel que Claude Code ou Codex CLI, qui envoie ce qu’il lit à son fournisseur de modèles.**",
    quickAnswerTop: {
      fr: {
        question: "BaoCut fonctionne-t-il entièrement sur votre ordinateur ?",
        answer: "Pas la partie agent. Les modèles vocaux peuvent être locaux, mais l’agent connecté envoie ce qu’il lit à son fournisseur, selon le site.",
        bullets: [
          "Sur Mac, macOS 14 ou plus avec Apple silicon ; les paquets Windows ne sont pas signés.",
          "Il faut aussi ffmpeg et ffprobe, non fournis.",
          "La licence est à source disponible, pas open source."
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
        label: "Avant d’installer BaoCut",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que BaoCut ?",
        anchor: "what-is"
      },
      {
        label: "Où le télécharger",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer BaoCut",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Fonctions en bref",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il ne convient pas",
        anchor: "who-should-not-use"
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
            text: "BaoCut est un éditeur vidéo qu’un agent IA manœuvre et que vous relisez."
          },
          {
            type: "plain-terms",
            text: "Vous dites en une phrase ce que vous voulez, l’agent monte la vidéo et vous corrigez sur la timeline ce qui ne convient pas."
          }
        ],
        items: [
          "Dernière version : v3.28.0 build 121 du 31 décembre 2026.",
          "Transcription locale avec notamment Whisper large-v3, Qwen3-ASR et MOSS avec intervenants.",
          "Modèles vocaux locaux pour le doublage, fournisseurs en ligne facultatifs.",
          "Usage personnel et interne gratuit ; vendre ou héberger le logiciel demande une autre licence."
        ],
        callouts: [
          {
            type: "note",
            text: "Les sources sont le site et le dépôt de l’auteur. PromptQuorum n’a pas exécuté BaoCut et n’évalue ni le montage ni la transcription."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer BaoCut",
        content: "**Vérifiez l’agent requis, la licence et les licences des modèles avant d’installer.**",
        items: [
          "Ce que le bouton de téléchargement ne dit pas : selon le [site](https://baocut.com/), les fonctions d’agent exigent un moteur connecté, qui envoie ce qu’il lit à son fournisseur.",
          "Limite connue : le [README](https://github.com/jimliu/baocut#readme) indique que l’inférence GPU sous Windows n’a pas été testée sur matériel et qu’aucun installateur Linux n’existe.",
          "Prudence : certains poids locaux, dont OmniVoice, Fish Audio S2 Pro et Qwen-Image, ont une licence non commerciale.",
          "Alternatives : [OpenChatCut](/fr/power-local-llm/openchatcut-review) ou [FableCut](/fr/power-local-llm/fablecut-review), autres éditeurs pilotés par agent."
        ],
        note: "Lu le 25 décembre 2026."
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que BaoCut ?",
        content: [
          "**BaoCut est une application de bureau Electron avec un éditeur à timeline complet, publiée sur GitHub par le compte jimliu.** Des agents externes la pilotent en ligne de commande ou via un serveur MCP, ou vous discutez avec un agent dans l’application.",
          "L’agent traduit les sous-titres phrase par phrase, et le projet décrit des coupes de vidéos face caméra, des résumés par chapitre et du motion design. La [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE) s’applique."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où le télécharger",
        content: [
          "**Téléchargez la version de votre machine ; sous Windows, installez d’abord le redistribuable Visual C++.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[DMG](https://baocut.com/download/mac-dmg), Apple silicon, notarisé"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Installateur non signé : CPU, CUDA, Vulkan"
          },
          {
            Option: "Il faut aussi",
            "Comment l’obtenir": "ffmpeg, ffprobe et un agent connecté"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[baocut.com](https://baocut.com/)"
          },
          {
            Option: "Code et versions",
            "Comment l’obtenir": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "L’application est gratuite pour l’usage personnel et interne. Votre abonnement d’agent et les fournisseurs en ligne sont facturés par eux."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer BaoCut",
        content: [
          "**L’ordre suit le [démarrage rapide du README](https://github.com/jimliu/baocut#readme).**"
        ],
        numberedItems: [
          "Sur Mac, installez le DMG ; sous Windows, d’abord le [redistribuable Visual C++ x64](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/), puis la version CPU, CUDA ou Vulkan.",
          "Installez `ffmpeg` et `ffprobe`, qui ne sont pas fournis.",
          "Ouvrez BaoCut une fois, puis lancez `baocut status` pour voir ce qui est prêt et ce qui manque.",
          "Lancez `baocut skill install` pour que votre agent connaisse les commandes ; les agents MCP utilisent `baocut mcp install`.",
          "Demandez le montage à votre agent, puis relisez la timeline et corrigez avant l’export."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise",
        items: [
          "Mac : Apple silicon avec macOS 14 ou plus.",
          "Windows x64 : version CPU, version CUDA pour NVIDIA RTX 30 ou plus récent, ou version Vulkan pour AMD, Intel et les anciennes cartes NVIDIA.",
          "Le modèle de chansons GroovaMusic ne tourne que sur Apple silicon, demande environ 9 Go de mémoire et sa licence se limite à la recherche universitaire non commerciale."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**Transcription :** Whisper large-v3 et v3-turbo, Qwen3-ASR et MOSS avec distinction des locuteurs.",
          "**Voix :** modèles vocaux locaux comme Qwen3-TTS, IndexTTS et VoxCPM2.",
          "Les modèles viennent de Hugging Face par défaut ; ModelScope ou un miroir peuvent être configurés."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions en bref",
        content: [
          "**En bref, d’après le README et le site :**"
        ],
        items: [
          "**Transcrire et sous-titrer** avec des modèles locaux ou en ligne, y compris en bilingue.",
          "**Doubler** avec des modèles vocaux locaux, clonage de voix compris. Ne clonez une voix qu’avec l’accord de la personne.",
          "**Réparer les rushes :** stabilisation, agrandissement, ralenti, détourage, pistes.",
          "**Monter** sur une timeline avec aperçu, annulation et sous-titres en direct."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "« Transcris cette conférence, ajoute des sous-titres anglais et chinois et exporte un MP4. »",
          "« Supprime les hésitations et les longues pauses, puis fais trois formats verticaux. »",
          "« Traduis cette vidéo en anglais et double-la. »",
          "« Le sous-titre à 0:42 cache le visage » : corrigez un détail dans la vue de relecture."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le site indique que le moteur et les projets restent sur votre machine et que ce qui en sort dépend de votre configuration.** L’agent envoie ce qu’il lit à son fournisseur de modèles, et un modèle en ligne reçoit les données de sa tâche. L’application interroge aussi GitHub pour les mises à jour.",
          "Aucune page de confidentialité n’a été trouvée sur le site."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "À qui il ne convient pas",
        items: [
          "**Ceux qui veulent un éditeur entièrement hors ligne :** les fonctions d’agent dépendent d’un agent externe.",
          "**Utilisateurs de Mac Intel ou de Linux :** aucun installateur pour eux.",
          "**Entreprises voulant le revendre ou l’héberger :** une licence écrite de l’auteur est nécessaire."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Oublier ffmpeg.** L’analyse, la préparation de la transcription et l’export en ont besoin.",
          "**Sauter le redistribuable sous Windows.** Installez-le avant l’application.",
          "**Commande `baocut` introuvable.** Sous Windows, ouvrez un nouveau terminal, ou installez la commande par son chemin complet comme l’indique le README.",
          "**Employer un modèle non commercial pour un travail payé.** Vérifiez la licence de chaque modèle de voix, d’image ou de musique."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "AGPL-3.0",
            "Différence clé": "L’édition ouverte laisse un agent monter plusieurs pistes par chat ou MCP"
          },
          {
            Application: "[FableCut](/fr/power-local-llm/fablecut-review)",
            Plateformes: "Browser",
            Licence: "MIT",
            "Différence clé": "Éditeur dans le navigateur piloté par des agents via MCP ou REST"
          },
          {
            Application: "[VideoLingo](/fr/power-local-llm/videolingo-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "Apache-2.0",
            "Différence clé": "Traduction vidéo avec reconnaissance locale et le point d’accès IA de votre choix"
          },
          {
            Application: "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "GPL-3.0",
            "Différence clé": "Une chaîne pour reconnaissance, traduction et doublage"
          }
        ],
        note: "Vérifiez la licence et les prérequis de chacune."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un abonnement ?",
            a: "BaoCut est gratuit pour un usage personnel. L’agent connecté peut exiger son propre forfait payant."
          },
          {
            q: "BaoCut est-il open source ?",
            a: "Non. Sa licence communautaire autorise l’usage personnel et interne mais restreint la vente et l’hébergement du logiciel."
          },
          {
            q: "Puis-je vendre les vidéos produites ?",
            a: "Le résumé de la licence autorise la vente de contenus créés avec BaoCut ; vérifiez la licence de chaque modèle vocal ou d’image utilisé."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "BaoCut convient à qui travaille déjà avec un agent de code et veut des montages qui restent modifiables. Dans son ensemble, ce n’est pas un outil hors ligne : attendez-vous à ce que l’agent envoie des éléments à son fournisseur et vérifiez les licences des modèles avant tout usage commercial."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de BaoCut](https://baocut.com/) — fonctions, prérequis et FAQ, consulté le 25 décembre 2026.",
          "[README](https://github.com/jimliu/baocut#readme) — plateformes, modèles et limites.",
          "[Licence communautaire](https://github.com/jimliu/baocut/blob/main/LICENSE) dans le dépôt.",
          "[Version v3.28.0 build 121, consultée le 1er janvier 2027](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenChatCut](/fr/power-local-llm/openchatcut-review) — L’édition ouverte laisse un agent monter plusieurs pistes par chat ou MCP",
          "[FableCut](/fr/power-local-llm/fablecut-review) — Éditeur dans le navigateur piloté par des agents via MCP ou REST",
          "[VideoLingo](/fr/power-local-llm/videolingo-review) — Traduction vidéo avec reconnaissance locale et le point d’accès IA de votre choix",
          "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — Une chaîne pour reconnaissance, traduction et doublage",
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
    theme: "Voice, Speech & Multimodal",
    title: "BaoCutレビュー：AIエージェントで操作する動画編集",
    seoTitle: "BaoCutレビュー：AIエージェントで操作する動画編集",
    intro: "BaoCutはAIエージェントに操作させる前提のデスクトップ動画編集アプリです。文字起こし、字幕、翻訳、吹き替え、カットを行い、編集を続けられるタイムラインを残します。Apple silicon搭載MacとWindowsで動き、コードはソース公開型のコミュニティライセンスで公開されています。本レビューは2027年1月1日に確認した[公式サイト](https://baocut.com/)とGitHubリポジトリに基づきます。",
    metaDescription: "BaoCutはClaude CodeやCodex CLIなどのAIエージェントが、後から直せるタイムライン上で動画を編集。文字起こしや音声はローカルで実行できます。",
    twitterDescription: "BaoCutはClaude CodeやCodex CLIなどのAIエージェントが、後から直せるタイムライン上で動画を編集。文字起こしや音声はローカルで実行できます。",
    audience: "すでにコーディングエージェントを使い、編集可能なタイムラインで動画のカット、字幕、吹き替えを任せたいクリエイター向け。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "BaoCut レビュー",
    targetKeywords: [
      "BaoCut レビュー",
      "BaoCut アプリ",
      "AIエージェント 動画編集",
      "ローカル文字起こし 動画編集",
      "字幕 吹き替え ツール",
      "BaoCut ライセンス"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCutはAIエージェントがコマンドで動画を編集し、音声認識や音声合成は自分のPCでも動かせます。** **ただしエージェントは付属しません。Claude CodeやCodex CLIなどが必要で、読み取った内容はそのモデル提供元に送られます。**",
    quickAnswerTop: {
      ja: {
        question: "BaoCutはすべて手元のPCで動きますか？",
        answer: "エージェント部分は違います。音声モデルはローカルで動かせますが、サイトによると接続したエージェントは読んだ内容を提供元に送ります。",
        bullets: [
          "MacはmacOS 14以降のAppleシリコンが必要で、Windows版は未署名です。",
          "ffmpegとffprobeも必要ですが同梱されていません。",
          "ライセンスはソース公開型で、オープンソースではありません。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "BaoCutをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "BaoCutとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "BaoCutの始め方",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いていない人",
        anchor: "who-should-not-use"
      },
      {
        label: "よくある失敗",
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
        label: "評価",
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
            text: "BaoCutは、AIエージェントが操作し、人が確認する動画エディターです。"
          },
          {
            type: "plain-terms",
            text: "やりたいことを一文で伝えるとエージェントが編集し、気になる点はタイムラインで直せます。"
          }
        ],
        items: [
          "最新版はv3.28.0 build 121（2026年12月31日）です。",
          "ローカル文字起こしはWhisper large-v3、Qwen3-ASR、話者分離のMOSSなどに対応します。",
          "吹き替え用の音声モデルはローカルで動かせ、オンライン提供元は任意です。",
          "個人・社内利用は無料で、ソフトの販売やホスティングには別のライセンスが必要です。"
        ],
        callouts: [
          {
            type: "note",
            text: "情報源は作者のサイトとリポジトリです。PromptQuorumは実行しておらず、編集や文字起こしの品質は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "BaoCutをインストールする前に",
        content: "**インストール前に、エージェントの要件、ライセンス、モデルのライセンスを確認してください。**",
        items: [
          "ダウンロードボタンには出ない点：[サイト](https://baocut.com/)によると、エージェント機能にはログイン済みのエージェントが必要で、読んだ内容はモデル提供元に送られます。",
          "既知の制限：[README](https://github.com/jimliu/baocut#readme)は、WindowsのGPU推論は実機で未検証で、Linux用インストーラーはないとしています。",
          "注意：OmniVoice、Fish Audio S2 Pro、Qwen-Imageなど一部のローカルモデルの重みは非商用ライセンスです。",
          "代替：同じくエージェント操作型の[OpenChatCut](/ja/power-local-llm/openchatcut-review)や[FableCut](/ja/power-local-llm/fablecut-review)。"
        ],
        note: "2026年12月25日に確認。"
      },
      overview: {
        id: "what-is",
        title: "BaoCutとは",
        content: [
          "**BaoCutはタイムライン編集を備えたElectron製デスクトップアプリで、GitHubのjimliuアカウントが公開しています。** 外部エージェントはコマンドラインやMCPサーバーから操作でき、アプリ内でエージェントと会話することもできます。",
          "字幕はエージェントが一文ずつ翻訳し、トーク動画のカット、章の要約、モーショングラフィックスにも対応するとされています。利用条件は[BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE)です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**お使いのOS版を取得します。Windowsは先にVisual C++再頒布可能パッケージが必要です。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手先": "[DMG](https://baocut.com/download/mac-dmg)、Appleシリコン、公証済み"
          },
          {
            "項目": "Windows",
            "入手先": "未署名インストーラー：CPU・CUDA・Vulkan"
          },
          {
            "項目": "別途必要",
            "入手先": "ffmpeg、ffprobe、ログイン済みエージェント"
          },
          {
            "項目": "公式サイト",
            "入手先": "[baocut.com](https://baocut.com/)"
          },
          {
            "項目": "ソースとリリース",
            "入手先": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "個人・社内利用は無料です。エージェントの契約料やオンラインモデルの料金は各社に支払います。"
      },
      setup: {
        id: "setup",
        title: "BaoCutの始め方",
        content: [
          "**手順は[READMEのクイックスタート](https://github.com/jimliu/baocut#readme)に沿っています。**"
        ],
        numberedItems: [
          "MacはDMGを導入します。Windowsは先に[Visual C++ x64再頒布可能パッケージ](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/)を入れ、CPU版、CUDA版、Vulkan版を選びます。",
          "同梱されていない`ffmpeg`と`ffprobe`を入れます。",
          "BaoCutを一度起動し、`baocut status`で準備状況と不足を確認します。",
          "`baocut skill install`でエージェントにコマンドを教えます。MCP対応なら`baocut mcp install`を使います。",
          "編集を依頼し、タイムラインを確認して直してから書き出します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作環境",
        items: [
          "Mac：Apple silicon、macOS 14以降。",
          "Windows x64：CPU版、NVIDIA RTX 30以降向けCUDA版、AMD・Intel・旧型NVIDIA向けVulkan版。",
          "歌生成モデルGroovaMusicはApple silicon専用で約9 GBのメモリが必要、ライセンスは非商用の学術研究に限られます。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**文字起こし：**Whisper large-v3とv3-turbo、Qwen3-ASR、話者ラベル付きのMOSS。",
          "**音声：**Qwen3-TTS、IndexTTS、VoxCPM2などのローカル音声モデル。",
          "モデルは標準でHugging Faceから取得し、ModelScopeやミラーにも切り替えられます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**READMEとサイトによる概要：**"
        ],
        items: [
          "**文字起こしと字幕**はローカルまたはオンラインのモデルで、二言語字幕にも対応します。",
          "**吹き替え**はローカル音声モデルを使い、音声クローンも含みます。声の複製は本人の同意がある場合に限ってください。",
          "**素材の補正**：手ぶれ補正、高解像度化、スロー化、背景除去、音源分離。",
          "**編集**はプレビュー、取り消し、ライブ字幕つきのタイムラインで行います。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "「この講演を文字起こしして、英語と中国語の字幕を付けてMP4で書き出して」",
          "「言いよどみと長い間を削って、縦型の短尺を3本作って」",
          "「この動画を英語に翻訳して吹き替えて」",
          "「0:42の字幕が顔にかかる」とレビュー画面で細部を直します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**サイトは、実行環境とプロジェクトは手元に残り、外に出るものは設定次第だとしています。** エージェントは読んだ内容をモデル提供元に送り、オンラインモデルは処理に必要なデータを受け取ります。アプリは更新確認でGitHubにも接続します。",
          "サイトにはプライバシーポリシーのページが見つかりませんでした。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "向いていない人",
        items: [
          "**完全オフラインの編集ソフトが必要な人**：エージェント機能は外部エージェントに依存します。",
          "**Intel MacやLinuxの利用者**：インストーラーがありません。",
          "**ソフトを再販・ホスティングしたい企業**：作者の書面ライセンスが必要です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ffmpegを入れ忘れる。** 解析、文字起こしの準備、書き出しに必要です。",
          "**Windowsで再頒布可能パッケージを飛ばす。** アプリより先に入れます。",
          "**`baocut`が見つからない。** Windowsは新しいターミナルを開くか、READMEのとおりフルパスでコマンドを登録します。",
          "**非商用モデルを有償の仕事に使う。** 音声、画像、音楽の各モデルのライセンスを確認します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "AGPL-3.0",
            "主な違い": "オープン版はチャットやMCPでエージェントが複数トラックを編集"
          },
          {
            "アプリ": "[FableCut](/ja/power-local-llm/fablecut-review)",
            "対応OS": "Browser",
            "ライセンス": "MIT",
            "主な違い": "エージェントがMCPやRESTで操作するブラウザ型エディター"
          },
          {
            "アプリ": "[VideoLingo](/ja/power-local-llm/videolingo-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "ローカル音声認識と任意のAIエンドポイントによる動画翻訳"
          },
          {
            "アプリ": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "GPL-3.0",
            "主な違い": "認識・翻訳・吹き替えを一連で実行"
          }
        ],
        note: "各プロジェクトのライセンスと要件を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "有料の契約は必要ですか？",
            a: "BaoCut自体は個人利用なら無料です。接続するエージェントに有料プランが必要な場合があります。"
          },
          {
            q: "BaoCutはオープンソースですか？",
            a: "いいえ。独自のコミュニティライセンスで、個人・社内利用は可能ですが、販売やホスティングは制限されます。"
          },
          {
            q: "作った動画は販売できますか？",
            a: "ライセンス概要はBaoCutで作ったコンテンツの販売を認めています。使った音声・画像モデルのライセンスも確認してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "BaoCutは、すでにコーディングエージェントを使っていて、後から直せる動画編集をしたい人に向きます。全体としてはオフラインツールではありません。エージェントが素材を提供元に送ることを前提にし、商用前にモデルのライセンスを確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[BaoCut公式サイト](https://baocut.com/) — 機能、要件、FAQ（2026年12月25日確認）。",
          "[README](https://github.com/jimliu/baocut#readme) — 対応OS、モデル、制限。",
          "リポジトリの[コミュニティライセンス](https://github.com/jimliu/baocut/blob/main/LICENSE)。",
          "[リリースv3.28.0 build 121（2027年1月1日確認）](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenChatCut](/ja/power-local-llm/openchatcut-review) — オープン版はチャットやMCPでエージェントが複数トラックを編集",
          "[FableCut](/ja/power-local-llm/fablecut-review) — エージェントがMCPやRESTで操作するブラウザ型エディター",
          "[VideoLingo](/ja/power-local-llm/videolingo-review) — ローカル音声認識と任意のAIエンドポイントによる動画翻訳",
          "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review) — 認識・翻訳・吹き替えを一連で実行",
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
    theme: "Voice, Speech & Multimodal",
    title: "Análise do BaoCut: editor de vídeo guiado pelo seu agente",
    seoTitle: "Análise do BaoCut: editor de vídeo guiado pelo seu agente",
    intro: "O BaoCut é um editor de vídeo de desktop feito para ser operado por um agente de IA: ele transcreve, legenda, traduz, dubla e corta, e deixa uma linha do tempo editável. Roda em Macs com Apple silicon e no Windows, e o código é publicado sob uma licença comunitária de código disponível. Esta análise se baseia no [site oficial](https://baocut.com/) e no repositório do GitHub, lidos em 1º de janeiro de 2027.",
    metaDescription: "No BaoCut, um agente de IA como Claude Code ou Codex CLI edita vídeo numa linha do tempo que você pode ajustar, com transcrição e vozes locais.",
    twitterDescription: "No BaoCut, um agente de IA como Claude Code ou Codex CLI edita vídeo numa linha do tempo que você pode ajustar, com transcrição e vozes locais.",
    audience: "Criadores que já usam um agente de programação e querem que ele corte, legende e duble vídeos em uma linha do tempo editável.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do BaoCut",
    targetKeywords: [
      "análise do BaoCut",
      "app BaoCut",
      "editor de vídeo com agente de IA",
      "transcrição local editor de vídeo",
      "ferramenta de legendas e dublagem",
      "licença BaoCut"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**O BaoCut deixa um agente de IA editar vídeo por comandos, com reconhecimento de fala e vozes que podem rodar no seu computador.** **O agente não vem junto: as funções exigem um motor como Claude Code ou Codex CLI, que envia o que lê ao provedor do modelo.**",
    quickAnswerTop: {
      pt: {
        question: "O BaoCut roda inteiro no seu computador?",
        answer: "A parte do agente não. Os modelos de voz podem ser locais, mas o agente conectado envia o que lê ao seu provedor, segundo o site.",
        bullets: [
          "No Mac exige macOS 14 ou mais novo com Apple silicon; os pacotes do Windows não são assinados.",
          "Também é preciso ffmpeg e ffprobe, que não vêm junto.",
          "A licença é de código disponível, não de código aberto."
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
        label: "Antes de instalar o BaoCut",
        anchor: "before-you-install"
      },
      {
        label: "O que é o BaoCut?",
        anchor: "what-is"
      },
      {
        label: "Onde baixar",
        anchor: "get-it"
      },
      {
        label: "Como configurar o BaoCut",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos em resumo",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem não serve",
        anchor: "who-should-not-use"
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
            text: "O BaoCut é um editor de vídeo que um agente de IA opera e você revisa."
          },
          {
            type: "plain-terms",
            text: "Você diz em uma frase o que quer, o agente edita o vídeo e você corrige na linha do tempo o que não gostar."
          }
        ],
        items: [
          "Versão mais recente: v3.28.0 build 121 de 31 de dezembro de 2026.",
          "Transcrição local com opções como Whisper large-v3, Qwen3-ASR e MOSS com identificação de falantes.",
          "Modelos de voz locais para dublagem; provedores online são opcionais.",
          "Uso pessoal e interno é grátis; vender ou hospedar o software exige outra licença."
        ],
        callouts: [
          {
            type: "note",
            text: "As fontes são o site e o repositório do autor. O PromptQuorum não executou o BaoCut e não avalia a qualidade de edição nem de transcrição."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o BaoCut",
        content: "**Confira a exigência de agente, a licença e as licenças dos modelos antes de instalar.**",
        items: [
          "O que o botão de download não diz: segundo o [site](https://baocut.com/), as funções de agente exigem um motor com login, que envia o que lê ao provedor do modelo.",
          "Limite conhecido: o [README](https://github.com/jimliu/baocut#readme) informa que a inferência em GPU no Windows não foi testada em hardware e que não há instalador para Linux.",
          "Atenção: alguns pesos locais, como OmniVoice, Fish Audio S2 Pro e Qwen-Image, têm licença não comercial.",
          "Alternativas: [OpenChatCut](/pt/power-local-llm/openchatcut-review) ou [FableCut](/pt/power-local-llm/fablecut-review), outros editores conduzidos por agente."
        ],
        note: "Lido em 25 de dezembro de 2026."
      },
      overview: {
        id: "what-is",
        title: "O que é o BaoCut?",
        content: [
          "**O BaoCut é um app de desktop em Electron com editor de linha do tempo completo, publicado no GitHub pela conta jimliu.** Agentes externos o comandam pela linha de comando ou por servidor MCP, ou você conversa com um agente dentro do app.",
          "O agente traduz as legendas frase a frase, e o projeto descreve cortes de vídeos falados, resumos por capítulo e motion graphics. Vale a [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        content: [
          "**Baixe a versão do seu computador; no Windows, instale antes o redistribuível do Visual C++.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[DMG](https://baocut.com/download/mac-dmg), Apple silicon, autenticado"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador sem assinatura: CPU, CUDA, Vulkan"
          },
          {
            "Opção": "Também é preciso",
            "Como obter": "ffmpeg, ffprobe e um agente com login"
          },
          {
            "Opção": "Site",
            "Como obter": "[baocut.com](https://baocut.com/)"
          },
          {
            "Opção": "Código e versões",
            "Como obter": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "O app é grátis para uso pessoal e interno. A assinatura do agente e os provedores online são cobrados por essas empresas."
      },
      setup: {
        id: "setup",
        title: "Como configurar o BaoCut",
        content: [
          "**A ordem segue o [início rápido do README](https://github.com/jimliu/baocut#readme).**"
        ],
        numberedItems: [
          "No Mac, instale o DMG; no Windows, primeiro o [redistribuível Visual C++ x64](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/) e depois a versão CPU, CUDA ou Vulkan.",
          "Instale `ffmpeg` e `ffprobe`, que não vêm incluídos.",
          "Abra o BaoCut uma vez e rode `baocut status` para ver o que está pronto e o que falta.",
          "Rode `baocut skill install` para o agente conhecer os comandos; agentes MCP usam `baocut mcp install`.",
          "Peça a edição ao agente, revise a linha do tempo e ajuste antes de exportar."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do sistema",
        items: [
          "Mac: Apple silicon com macOS 14 ou mais recente.",
          "Windows x64: versão CPU, versão CUDA para NVIDIA RTX 30 ou mais nova, ou versão Vulkan para AMD, Intel e placas NVIDIA antigas.",
          "O modelo de músicas GroovaMusic roda só em Apple silicon, exige cerca de 9 GB de memória e é licenciado para pesquisa acadêmica não comercial."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Transcrição:** Whisper large-v3 e v3-turbo, Qwen3-ASR e MOSS com identificação de falantes.",
          "**Vozes:** modelos de fala locais como Qwen3-TTS, IndexTTS e VoxCPM2.",
          "Os modelos vêm do Hugging Face por padrão; dá para usar ModelScope ou um espelho."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos em resumo",
        content: [
          "**Em resumo, pelo README e pelo site:**"
        ],
        items: [
          "**Transcrever e legendar** com modelos locais ou online, inclusive em dois idiomas.",
          "**Dublar** com modelos de voz locais, incluindo clonagem de voz. Clone uma voz só com o consentimento da pessoa.",
          "**Consertar material:** estabilização, ampliação, câmera lenta, recorte de fundo e faixas.",
          "**Editar** em uma linha do tempo com prévia, desfazer e legendas ao vivo."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "“Transcreva esta palestra, adicione legendas em inglês e chinês e exporte um MP4.”",
          "“Corte vícios de linguagem e pausas longas e faça três vídeos verticais.”",
          "“Traduza este vídeo para o inglês e duble.”",
          "“A legenda em 0:42 cobre o rosto”: corrija um detalhe na tela de revisão."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O site diz que o motor e os projetos ficam na sua máquina e que o que sai depende da sua configuração.** O agente envia o que lê ao provedor do modelo, e um modelo online recebe os dados da tarefa. O app também consulta o GitHub em busca de atualizações.",
          "Nenhuma página de privacidade foi encontrada no site."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quem não serve",
        items: [
          "**Quem precisa de um editor totalmente offline:** as funções de agente dependem de um agente externo.",
          "**Usuários de Mac com Intel ou Linux:** não há instalador para eles.",
          "**Empresas que queiram revender ou hospedar:** é preciso licença por escrito do autor."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esquecer o ffmpeg.** Análise, preparo da transcrição e exportação precisam dele.",
          "**Pular o redistribuível no Windows.** Instale antes do app.",
          "**`baocut` não encontrado.** No Windows, abra um novo terminal ou instale o comando pelo caminho completo, como mostra o README.",
          "**Usar modelo não comercial em trabalho pago.** Confira a licença de cada modelo de voz, imagem ou música."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "AGPL-3.0",
            "Diferença principal": "A edição aberta deixa um agente editar várias faixas por chat ou MCP"
          },
          {
            App: "[FableCut](/pt/power-local-llm/fablecut-review)",
            Plataformas: "Browser",
            "Licença": "MIT",
            "Diferença principal": "Editor no navegador comandado por agentes via MCP ou REST"
          },
          {
            App: "[VideoLingo](/pt/power-local-llm/videolingo-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "Apache-2.0",
            "Diferença principal": "Tradução de vídeo com reconhecimento local e o endpoint de IA que você escolher"
          },
          {
            App: "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "GPL-3.0",
            "Diferença principal": "Um fluxo para reconhecimento, tradução e dublagem"
          }
        ],
        note: "Confira a licença e os requisitos de cada um."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de assinatura?",
            a: "O BaoCut é grátis para uso pessoal. O agente conectado pode exigir um plano pago próprio."
          },
          {
            q: "O BaoCut é código aberto?",
            a: "Não. Usa uma licença comunitária própria, que permite uso pessoal e interno, mas restringe vender ou hospedar o software."
          },
          {
            q: "Posso vender os vídeos que fizer?",
            a: "O resumo da licença permite vender conteúdo criado com o BaoCut; confira a licença de cada modelo de voz ou imagem usado."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O BaoCut serve a quem já trabalha com um agente de programação e quer edições que continuem editáveis. No todo, não é uma ferramenta offline: conte que o agente envie material ao provedor e confira as licenças dos modelos antes de uso comercial."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do BaoCut](https://baocut.com/) — recursos, requisitos e perguntas, consultado em 25 de dezembro de 2026.",
          "[README](https://github.com/jimliu/baocut#readme) — plataformas, modelos e limites.",
          "[Licença comunitária](https://github.com/jimliu/baocut/blob/main/LICENSE) no repositório.",
          "[Versão v3.28.0 build 121, consultada em 1º de janeiro de 2027](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[OpenChatCut](/pt/power-local-llm/openchatcut-review) — A edição aberta deixa um agente editar várias faixas por chat ou MCP",
          "[FableCut](/pt/power-local-llm/fablecut-review) — Editor no navegador comandado por agentes via MCP ou REST",
          "[VideoLingo](/pt/power-local-llm/videolingo-review) — Tradução de vídeo com reconhecimento local e o endpoint de IA que você escolher",
          "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — Um fluxo para reconhecimento, tradução e dublagem",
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
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة BaoCut: محرر فيديو يقوده وكيلك الذكي",
    seoTitle: "مراجعة BaoCut: محرر فيديو يقوده وكيلك الذكي",
    intro: "BaoCut محرر فيديو مكتبي صُمم ليقوده وكيل ذكاء اصطناعي: يفرّغ الكلام ويضيف الترجمة ويترجم ويدبلج ويقص، ويترك خطاً زمنياً قابلاً للتعديل. يعمل على أجهزة Mac بمعالج Apple silicon وعلى Windows، وشيفرته منشورة برخصة مجتمعية متاحة المصدر. تستند هذه المراجعة إلى [الموقع الرسمي](https://baocut.com/) ومستودع GitHub، وقد قُرئا في 1 يناير 2027.",
    metaDescription: "في BaoCut يحرّر وكيل مثل Claude Code أو Codex CLI الفيديو على خط زمني يمكنك تعديله، مع تفريغ صوتي وأصوات تعمل محلياً.",
    twitterDescription: "في BaoCut يحرّر وكيل مثل Claude Code أو Codex CLI الفيديو على خط زمني يمكنك تعديله، مع تفريغ صوتي وأصوات تعمل محلياً.",
    audience: "صنّاع المحتوى الذين يستخدمون وكيل برمجة ويريدون منه القص والترجمة والدبلجة على خط زمني قابل للتعديل.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة BaoCut",
    targetKeywords: [
      "مراجعة BaoCut",
      "تطبيق BaoCut",
      "محرر فيديو بوكيل ذكاء اصطناعي",
      "تفريغ محلي محرر فيديو",
      "أداة ترجمة ودبلجة",
      "رخصة BaoCut"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**يتيح BaoCut لوكيل ذكاء اصطناعي تحرير الفيديو بالأوامر، ويمكن أن يعمل التعرف على الكلام والأصوات على حاسوبك.** **الوكيل غير مرفق: تتطلب ميزاته محركاً مثل Claude Code أو Codex CLI يرسل ما يقرؤه إلى مزود نموذجه.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل BaoCut كله على حاسوبك؟",
        answer: "ليس جزء الوكيل. يمكن أن تكون نماذج الصوت محلية، لكن الوكيل المتصل يرسل ما يقرؤه إلى مزوده وفق الموقع.",
        bullets: [
          "على Mac يلزم macOS 14 أو أحدث بشريحة Apple، وحزم Windows غير موقّعة.",
          "تحتاج أيضاً إلى ffmpeg وffprobe وهما غير مرفقين.",
          "الرخصة متاحة المصدر وليست مفتوحة المصدر."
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
        label: "قبل تثبيت BaoCut",
        anchor: "before-you-install"
      },
      {
        label: "ما هو BaoCut؟",
        anchor: "what-is"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد BaoCut",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات باختصار",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن لا يناسبه",
        anchor: "who-should-not-use"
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
            text: "BaoCut محرر فيديو يشغّله وكيل ذكاء اصطناعي وتراجعه أنت."
          },
          {
            type: "plain-terms",
            text: "تقول ما تريده في جملة، فيحرر الوكيل الفيديو، وتصحح على الخط الزمني ما لا يعجبك."
          }
        ],
        items: [
          "أحدث إصدار: v3.28.0 build 121 بتاريخ 31 ديسمبر 2026.",
          "التفريغ المحلي يشمل Whisper large-v3 وQwen3-ASR وMOSS مع تمييز المتحدثين.",
          "نماذج صوت محلية للدبلجة، ومزودو الإنترنت اختياريون.",
          "الاستخدام الشخصي والداخلي مجاني، وبيع البرنامج أو استضافته يحتاج رخصة منفصلة."
        ],
        callouts: [
          {
            type: "note",
            text: "المصادر هي موقع المؤلف ومستودعه. لم يشغّل PromptQuorum التطبيق، ولا يقيّم جودة التحرير أو التفريغ."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت BaoCut",
        content: "**تحقق من شرط الوكيل ورخصة التطبيق ورخص النماذج قبل التثبيت.**",
        items: [
          "ما لا يقوله زر التنزيل: وفق [الموقع](https://baocut.com/) تتطلب ميزات الوكيل محركاً مسجَّل الدخول يرسل ما يقرؤه إلى مزود نموذجه.",
          "قيد معروف: يذكر [README](https://github.com/jimliu/baocut#readme) أن استدلال GPU على Windows لم يُختبر على عتاد، ولا يوجد مثبّت لنظام Linux.",
          "تنبيه: بعض أوزان النماذج المحلية مثل OmniVoice وFish Audio S2 Pro وQwen-Image برخص غير تجارية.",
          "البدائل: [OpenChatCut](/ar/power-local-llm/openchatcut-review) أو [FableCut](/ar/power-local-llm/fablecut-review)، محرران آخران يقودهما وكيل."
        ],
        note: "قُرئ في 25 ديسمبر 2026."
      },
      overview: {
        id: "what-is",
        title: "ما هو BaoCut؟",
        content: [
          "**BaoCut تطبيق سطح مكتب مبني على Electron بمحرر خط زمني كامل، ينشره حساب jimliu على GitHub.** يمكن لوكلاء خارجيين قيادته بسطر الأوامر أو خادم MCP، أو يمكنك محادثة وكيل داخل التطبيق.",
          "يترجم الوكيل النصوص جملة بجملة، ويذكر المشروع قص مقاطع المتحدث وملخصات الفصول والرسوم المتحركة. وتحكم الاستخدام [رخصة BaoCut المجتمعية](https://github.com/jimliu/baocut/blob/main/LICENSE)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**نزّل نسخة جهازك؛ على Windows ثبّت أولاً حزمة Visual C++ القابلة لإعادة التوزيع.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[DMG](https://baocut.com/download/mac-dmg)، شرائح Apple، موثق"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت غير موقّع: CPU أو CUDA أو Vulkan"
          },
          {
            "الخيار": "يلزم أيضاً",
            "طريقة الحصول": "ffmpeg وffprobe ووكيل مسجَّل الدخول"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[baocut.com](https://baocut.com/)"
          },
          {
            "الخيار": "الشيفرة والإصدارات",
            "طريقة الحصول": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "التطبيق مجاني للاستخدام الشخصي والداخلي. اشتراك الوكيل ومزودو الإنترنت تحاسبك عليهم شركاتهم."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد BaoCut",
        content: [
          "**الترتيب يتبع [البدء السريع في README](https://github.com/jimliu/baocut#readme).**"
        ],
        numberedItems: [
          "على Mac ثبّت ملف DMG؛ وعلى Windows ثبّت أولاً [حزمة Visual C++ x64](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/) ثم نسخة CPU أو CUDA أو Vulkan.",
          "ثبّت `ffmpeg` و`ffprobe` فهما غير مرفقين.",
          "افتح BaoCut مرة ثم نفّذ `baocut status` لمعرفة الجاهز والناقص.",
          "نفّذ `baocut skill install` ليتعرّف وكيلك على الأوامر؛ ووكلاء MCP يستخدمون `baocut mcp install`.",
          "اطلب المونتاج من وكيلك ثم راجع الخط الزمني وعدّل قبل التصدير."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات النظام",
        items: [
          "Mac: معالج Apple silicon مع macOS 14 أو أحدث.",
          "Windows x64: نسخة CPU، أو CUDA لبطاقات NVIDIA RTX 30 فما فوق، أو Vulkan لبطاقات AMD وIntel وNVIDIA الأقدم.",
          "نموذج الأغاني GroovaMusic يعمل على Apple silicon فقط ويحتاج نحو 9 GB من الذاكرة ورخصته للبحث الأكاديمي غير التجاري."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**التفريغ:** Whisper large-v3 وv3-turbo وQwen3-ASR وMOSS مع تمييز المتحدثين.",
          "**الأصوات:** نماذج كلام محلية مثل Qwen3-TTS وIndexTTS وVoxCPM2.",
          "تُنزَّل النماذج من Hugging Face افتراضياً، ويمكن ضبط ModelScope أو مرآة."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات باختصار",
        content: [
          "**نظرة سريعة وفق README والموقع:**"
        ],
        items: [
          "**تفريغ وترجمة نصية** بنماذج محلية أو عبر الإنترنت، مع ترجمة بلغتين.",
          "**دبلجة** بنماذج صوت محلية، تشمل استنساخ الصوت. لا تستنسخ صوتاً إلا بموافقة صاحبه.",
          "**إصلاح المواد:** تثبيت ورفع دقة وإبطاء وإزالة خلفية وفصل المسارات.",
          "**تحرير** على خط زمني مع معاينة وتراجع وترجمة حية."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "«فرّغ هذه المحاضرة وأضف ترجمة إنجليزية وصينية وصدّر MP4».",
          "«احذف كلمات الحشو والوقفات الطويلة ثم اصنع ثلاثة مقاطع عمودية».",
          "«ترجم هذا الفيديو إلى الإنجليزية ودبلجه».",
          "«الترجمة عند 0:42 تغطي الوجه»: صحّح التفاصيل في شاشة المراجعة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول الموقع إن بيئة التشغيل والمشاريع تبقى على جهازك، وما يغادره يعتمد على إعدادك.** يرسل الوكيل ما يقرؤه إلى مزود نموذجه، ويتلقى النموذج عبر الإنترنت بيانات مهمته. كما يتحقق التطبيق من التحديثات عبر GitHub.",
          "لم نعثر على صفحة سياسة خصوصية في الموقع."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "لمن لا يناسبه",
        items: [
          "**من يحتاج إلى محرر يعمل كلياً دون اتصال:** ميزات الوكيل تعتمد على وكيل خارجي.",
          "**مستخدمو Mac بمعالج Intel أو Linux:** لا يوجد مثبّت لهم.",
          "**الشركات الراغبة في إعادة بيعه أو استضافته:** يلزم ترخيص خطي من المؤلف."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**نسيان ffmpeg.** يحتاجه التحليل وتحضير التفريغ والتصدير.",
          "**تجاوز حزمة Visual C++ على Windows.** ثبّتها قبل التطبيق.",
          "**تعذّر العثور على `baocut`.** على Windows افتح طرفية جديدة، أو ثبّت الأمر بالمسار الكامل كما يبيّن README.",
          "**استخدام نموذج غير تجاري في عمل مدفوع.** تحقق من رخصة كل نموذج صوت أو صورة أو موسيقى."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "AGPL-3.0",
            "الفرق الأساسي": "الإصدار المفتوح يتيح لوكيل تحرير مسارات متعددة بالدردشة أو MCP"
          },
          {
            "التطبيق": "[FableCut](/ar/power-local-llm/fablecut-review)",
            "المنصات": "Browser",
            "الترخيص": "MIT",
            "الفرق الأساسي": "محرر في المتصفح يقوده الوكلاء عبر MCP أو REST"
          },
          {
            "التطبيق": "[VideoLingo](/ar/power-local-llm/videolingo-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "ترجمة الفيديو بتعرف محلي على الكلام ونقطة وصول ذكاء تختارها"
          },
          {
            "التطبيق": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "مسار واحد للتعرف والترجمة والدبلجة"
          }
        ],
        note: "راجع رخصة كل مشروع ومتطلباته."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى اشتراك؟",
            a: "BaoCut مجاني للاستخدام الشخصي. قد يتطلب الوكيل المتصل خطة مدفوعة خاصة به."
          },
          {
            q: "هل BaoCut مفتوح المصدر؟",
            a: "لا. يستخدم رخصة مجتمعية خاصة تسمح بالاستخدام الشخصي والداخلي وتقيّد البيع والاستضافة."
          },
          {
            q: "هل يمكنني بيع الفيديوهات الناتجة؟",
            a: "يسمح ملخص الرخصة ببيع المحتوى المصنوع بـ BaoCut؛ وتحقق من رخصة كل نموذج صوت أو صورة استخدمته."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب BaoCut من يعمل بالفعل مع وكيل برمجة ويريد مونتاجاً يبقى قابلاً للتعديل. وهو في مجمله ليس أداة دون اتصال: توقع أن يرسل الوكيل مواد إلى مزوده، وراجع رخص النماذج قبل أي استخدام تجاري."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع BaoCut](https://baocut.com/) — الميزات والمتطلبات والأسئلة، فُحص في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/jimliu/baocut#readme) — المنصات والنماذج والقيود.",
          "[الرخصة المجتمعية](https://github.com/jimliu/baocut/blob/main/LICENSE) في المستودع.",
          "[الإصدار v3.28.0 build 121، قُرئ في 1 يناير 2027](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[OpenChatCut](/ar/power-local-llm/openchatcut-review) — الإصدار المفتوح يتيح لوكيل تحرير مسارات متعددة بالدردشة أو MCP",
          "[FableCut](/ar/power-local-llm/fablecut-review) — محرر في المتصفح يقوده الوكلاء عبر MCP أو REST",
          "[VideoLingo](/ar/power-local-llm/videolingo-review) — ترجمة الفيديو بتعرف محلي على الكلام ونقطة وصول ذكاء تختارها",
          "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — مسار واحد للتعرف والترجمة والدبلجة",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Voice, Speech & Multimodal",
    title: "BaoCut 评测：由 AI 智能体操作的视频剪辑器",
    seoTitle: "BaoCut 评测：由 AI 智能体操作的视频剪辑器",
    intro: "BaoCut 是一款为 AI 智能体操作而设计的桌面视频编辑器：可转写、加字幕、翻译、配音和剪切，并保留可继续编辑的时间线。支持 Apple silicon Mac 和 Windows，代码以源码可见的社区许可证发布。本评测依据 2027 年 1 月 1 日查阅的[官方网站](https://baocut.com/)和 GitHub 仓库。",
    metaDescription: "BaoCut 让 Claude Code、Codex CLI 等 AI 智能体在可继续修改的时间线上剪辑视频，转写和配音可在本机运行。",
    twitterDescription: "BaoCut 让 Claude Code、Codex CLI 等 AI 智能体在可继续修改的时间线上剪辑视频，转写和配音可在本机运行。",
    audience: "已经在用编程智能体、希望它在可编辑时间线上剪辑、加字幕和配音的创作者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "BaoCut 评测",
    targetKeywords: [
      "BaoCut 评测",
      "BaoCut 应用",
      "AI 智能体视频剪辑",
      "本地转写视频编辑",
      "字幕配音工具",
      "BaoCut 许可证"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCut 让 AI 智能体用命令剪视频，语音识别和语音合成可以在自己电脑上运行。** **但智能体并不自带：相关功能需要 Claude Code 或 Codex CLI 等引擎，它会把读到的内容发给模型服务商。**",
    quickAnswerTop: {
      zh: {
        question: "BaoCut 能完全在本机运行吗？",
        answer: "智能体部分不行。语音模型可以本地运行，但据官网，接入的智能体会把读取到的内容发送给其模型服务商。",
        bullets: [
          "Mac 需要 macOS 14 或更新版本的 Apple 芯片；Windows 安装包未签名。",
          "还需要 ffmpeg 和 ffprobe，应用不附带。",
          "许可证为源码可见，并非开源。"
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
        label: "安装 BaoCut 之前",
        anchor: "before-you-install"
      },
      {
        label: "BaoCut 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何配置 BaoCut",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "功能一览",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "不适合哪些人",
        anchor: "who-should-not-use"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类与替代方案",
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
        label: "延伸阅读",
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
            text: "BaoCut 是由 AI 智能体操作、由你审核的视频编辑器。"
          },
          {
            type: "plain-terms",
            text: "用一句话说出需求，智能体完成剪辑，不满意的地方你在时间线上修改。"
          }
        ],
        items: [
          "最新版本：v3.28.0 build 121（2026 年 12 月 31 日）。",
          "本地转写支持 Whisper large-v3、Qwen3-ASR 和带说话人区分的 MOSS 等。",
          "配音可用本地语音模型，在线服务商为可选项。",
          "个人和内部使用免费；出售或托管该软件需另行授权。"
        ],
        callouts: [
          {
            type: "note",
            text: "资料来自作者的网站和仓库。PromptQuorum 未运行过 BaoCut，不评价剪辑和转写质量。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 BaoCut 之前",
        content: "**安装前请确认智能体要求、软件许可证和模型许可证。**",
        items: [
          "下载按钮上没写的：据[官网](https://baocut.com/)，智能体功能需要已登录的智能体引擎，它会把读到的内容发给模型服务商。",
          "已知限制：[README](https://github.com/jimliu/baocut#readme) 称 Windows 的 GPU 推理未在硬件上测试过，也没有 Linux 安装包。",
          "注意：OmniVoice、Fish Audio S2 Pro、Qwen-Image 等部分本地模型权重为非商业许可。",
          "替代选择：同样由智能体驱动的 [OpenChatCut](/zh/power-local-llm/openchatcut-review) 或 [FableCut](/zh/power-local-llm/fablecut-review)。"
        ],
        note: "于 2026年12月25日阅读。"
      },
      overview: {
        id: "what-is",
        title: "BaoCut 是什么？",
        content: [
          "**BaoCut 是一款带完整时间线编辑器的 Electron 桌面应用，由 GitHub 账号 jimliu 发布。** 外部智能体可通过命令行或 MCP 服务器操控它，也可以在应用内与智能体对话。",
          "字幕由智能体逐句翻译，项目还介绍了口播剪辑、章节摘要和动态图形等功能。使用须遵守 [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**下载对应版本；Windows 需先安装 Visual C++ 运行库。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "[DMG](https://baocut.com/download/mac-dmg)，Apple 芯片，已公证"
          },
          {
            "项目": "Windows",
            "获取方式": "未签名安装包：CPU、CUDA 或 Vulkan"
          },
          {
            "项目": "另需",
            "获取方式": "ffmpeg、ffprobe 和已登录的智能体"
          },
          {
            "项目": "官网",
            "获取方式": "[baocut.com](https://baocut.com/)"
          },
          {
            "项目": "源码与版本",
            "获取方式": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "应用对个人和内部使用免费。智能体订阅和在线模型费用由相应公司收取。"
      },
      setup: {
        id: "setup",
        title: "如何配置 BaoCut",
        content: [
          "**步骤依照 [README 快速上手](https://github.com/jimliu/baocut#readme)。**"
        ],
        numberedItems: [
          "Mac 安装 DMG；Windows 先安装 [Visual C++ x64 运行库](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/)，再装 CPU、CUDA 或 Vulkan 版本。",
          "安装未随附的 `ffmpeg` 和 `ffprobe`。",
          "打开一次 BaoCut，运行 `baocut status` 查看可用功能和缺失项。",
          "运行 `baocut skill install` 让智能体掌握命令；MCP 智能体使用 `baocut mcp install`。",
          "向智能体提出剪辑要求，检查时间线并修改后再导出。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "系统要求",
        items: [
          "Mac：Apple silicon，macOS 14 或更高。",
          "Windows x64：CPU 版、面向 NVIDIA RTX 30 及以上的 CUDA 版，或面向 AMD、Intel 和旧款 NVIDIA 的 Vulkan 版。",
          "歌曲模型 GroovaMusic 仅支持 Apple silicon，约需 9 GB 内存，许可证仅限非商业学术研究。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**转写：**Whisper large-v3 和 v3-turbo、Qwen3-ASR，以及带说话人标注的 MOSS。",
          "**配音：**Qwen3-TTS、IndexTTS、VoxCPM2 等本地语音模型。",
          "模型默认从 Hugging Face 下载，也可设为 ModelScope 或镜像。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能一览",
        content: [
          "**依据 README 和官网的功能速览：**"
        ],
        items: [
          "**转写与字幕**可用本地或在线模型，支持双语字幕。",
          "**配音**使用本地语音模型，包含声音克隆。克隆声音须征得本人同意。",
          "**素材修复**：防抖、超分、慢动作、抠像和音轨分离。",
          "**时间线编辑**带预览、撤销和实时字幕。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "“转写这场演讲，加中英文字幕并导出 MP4。”",
          "“删掉口头语和长停顿，再做三条竖屏短视频。”",
          "“把这个视频翻译成英文并配音。”",
          "“0:42 的字幕挡住了脸”：在审阅界面修正细节。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**官网称运行时和项目保存在本机，离开电脑的内容取决于你的设置。** 智能体会把读取的内容发给模型服务商，在线模型会收到完成任务所需的数据。应用还会访问 GitHub 检查更新。",
          "网站上没有找到隐私政策页面。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "不适合哪些人",
        items: [
          "**需要完全离线编辑器的人**：智能体功能依赖外部智能体。",
          "**Intel Mac 和 Linux 用户**：没有安装包。",
          "**想转售或托管该软件的公司**：需要作者的书面授权。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**忘装 ffmpeg。** 分析、转写准备和导出都需要它。",
          "**Windows 上跳过运行库。** 应在安装应用前装好。",
          "**找不到 `baocut` 命令。** Windows 请打开新终端，或按 README 用完整路径安装命令。",
          "**在收费项目中使用非商业模型。** 请核对每个语音、图像或音乐模型的许可证。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "AGPL-3.0",
            "主要区别": "开源版可让智能体通过对话或 MCP 编辑多轨时间线"
          },
          {
            "应用": "[FableCut](/zh/power-local-llm/fablecut-review)",
            "平台": "Browser",
            "许可证": "MIT",
            "主要区别": "浏览器编辑器，智能体经 MCP 或 REST 操控"
          },
          {
            "应用": "[VideoLingo](/zh/power-local-llm/videolingo-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "本地语音识别加自选 AI 接口的视频翻译"
          },
          {
            "应用": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "GPL-3.0",
            "主要区别": "识别、翻译、配音一条龙"
          }
        ],
        note: "请核对各项目的许可和要求。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要付费订阅吗？",
            a: "BaoCut 个人使用免费。接入的智能体可能需要它自己的付费套餐。"
          },
          {
            q: "BaoCut 是开源软件吗？",
            a: "不是。它使用自有社区许可证，允许个人和内部使用，但限制出售和托管软件。"
          },
          {
            q: "用它做的视频能卖吗？",
            a: "许可证摘要允许出售用 BaoCut 制作的内容；请另查所用语音或图像模型的许可。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "BaoCut 适合已经在用编程智能体、希望剪辑结果可继续修改的人。整体上它不是离线工具：要预期智能体会把素材发给服务商，商用前请核对模型许可。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[BaoCut 官网](https://baocut.com/) — 功能、要求和常见问题，2026年12月25日核对。",
          "[README](https://github.com/jimliu/baocut#readme) — 平台、模型与限制。",
          "仓库中的[社区许可证](https://github.com/jimliu/baocut/blob/main/LICENSE)。",
          "[v3.28.0 build 121 版本（2027 年 1 月 1 日查阅）](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[OpenChatCut](/zh/power-local-llm/openchatcut-review) — 开源版可让智能体通过对话或 MCP 编辑多轨时间线",
          "[FableCut](/zh/power-local-llm/fablecut-review) — 浏览器编辑器，智能体经 MCP 或 REST 操控",
          "[VideoLingo](/zh/power-local-llm/videolingo-review) — 本地语音识别加自选 AI 接口的视频翻译",
          "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review) — 识别、翻译、配音一条龙",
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
    theme: "Voice, Speech & Multimodal",
    title: "BaoCut 리뷰: AI 에이전트가 조작하는 영상 편집기",
    seoTitle: "BaoCut 리뷰: AI 에이전트가 조작하는 영상 편집기",
    intro: "BaoCut은 AI 에이전트가 조작하도록 만든 데스크톱 영상 편집기입니다. 전사, 자막, 번역, 더빙, 컷 편집을 하고 계속 손볼 수 있는 타임라인을 남깁니다. Apple silicon Mac과 Windows에서 동작하며 코드는 소스 공개형 커뮤니티 라이선스로 배포됩니다. 이 리뷰는 2027년 1월 1일에 확인한 [공식 사이트](https://baocut.com/)와 GitHub 저장소를 바탕으로 합니다.",
    metaDescription: "BaoCut은 Claude Code나 Codex CLI 같은 AI 에이전트가 계속 수정할 수 있는 타임라인에서 영상을 편집하며, 전사와 음성은 로컬에서 실행됩니다.",
    twitterDescription: "BaoCut은 Claude Code나 Codex CLI 같은 AI 에이전트가 계속 수정할 수 있는 타임라인에서 영상을 편집하며, 전사와 음성은 로컬에서 실행됩니다.",
    audience: "이미 코딩 에이전트를 쓰며 수정 가능한 타임라인에서 컷, 자막, 더빙을 맡기려는 크리에이터.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "BaoCut 리뷰",
    targetKeywords: [
      "BaoCut 리뷰",
      "BaoCut 앱",
      "AI 에이전트 영상 편집",
      "로컬 받아쓰기 영상 편집",
      "자막 더빙 도구",
      "BaoCut 라이선스"
    ],
    current_models_mentioned: [
      "Whisper large-v3",
      "Qwen3-ASR",
      "MOSS",
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**BaoCut은 AI 에이전트가 명령으로 영상을 편집하며, 음성 인식과 음성 합성은 내 컴퓨터에서 실행할 수 있습니다.** **에이전트는 포함되지 않습니다. 관련 기능에는 Claude Code나 Codex CLI 같은 엔진이 필요하며, 엔진은 읽은 내용을 모델 제공업체로 보냅니다.**",
    quickAnswerTop: {
      ko: {
        question: "BaoCut은 전부 내 컴퓨터에서 실행되나요?",
        answer: "에이전트 부분은 아닙니다. 음성 모델은 로컬로 쓸 수 있지만, 사이트에 따르면 연결한 에이전트가 읽은 내용을 제공업체에 보냅니다.",
        bullets: [
          "Mac은 macOS 14 이상의 Apple 실리콘이 필요하고 Windows 패키지는 서명이 없습니다.",
          "ffmpeg와 ffprobe도 필요하며 포함되어 있지 않습니다.",
          "라이선스는 소스 공개형이며 오픈소스가 아닙니다."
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
        label: "BaoCut 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "BaoCut란?",
        anchor: "what-is"
      },
      {
        label: "다운로드",
        anchor: "get-it"
      },
      {
        label: "BaoCut 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "맞지 않는 경우",
        anchor: "who-should-not-use"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "BaoCut은 AI 에이전트가 조작하고 사용자가 검토하는 영상 편집기입니다."
          },
          {
            type: "plain-terms",
            text: "원하는 것을 한 문장으로 말하면 에이전트가 편집하고, 마음에 안 드는 부분은 타임라인에서 고칩니다."
          }
        ],
        items: [
          "최신 버전: v3.28.0 build 121(2026년 12월 31일).",
          "로컬 받아쓰기는 Whisper large-v3, Qwen3-ASR, 화자 구분 MOSS 등을 지원합니다.",
          "더빙용 로컬 음성 모델이 있고 온라인 제공업체는 선택 사항입니다.",
          "개인·내부 사용은 무료이며 소프트웨어 판매나 호스팅에는 별도 라이선스가 필요합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "출처는 제작자의 사이트와 저장소입니다. PromptQuorum은 실행하지 않아 편집·받아쓰기 품질은 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "BaoCut 설치 전 확인",
        content: "**설치 전에 에이전트 요건, 라이선스, 모델 라이선스를 확인하세요.**",
        items: [
          "다운로드 버튼에 없는 내용: [사이트](https://baocut.com/)에 따르면 에이전트 기능에는 로그인된 에이전트가 필요하며, 읽은 내용은 모델 제공업체로 전송됩니다.",
          "알려진 한계: [README](https://github.com/jimliu/baocut#readme)는 Windows GPU 추론이 실제 하드웨어에서 시험되지 않았고 Linux 설치 파일이 없다고 밝힙니다.",
          "주의: OmniVoice, Fish Audio S2 Pro, Qwen-Image 등 일부 로컬 모델 가중치는 비상업 라이선스입니다.",
          "대안: 에이전트가 조작하는 다른 편집기 [OpenChatCut](/ko/power-local-llm/openchatcut-review)이나 [FableCut](/ko/power-local-llm/fablecut-review)."
        ],
        note: "2026년 12월 25일에 읽음."
      },
      overview: {
        id: "what-is",
        title: "BaoCut란?",
        content: [
          "**BaoCut은 전체 타임라인 편집기를 갖춘 Electron 데스크톱 앱으로, GitHub 계정 jimliu가 공개합니다.** 외부 에이전트는 명령줄이나 MCP 서버로 조작하며, 앱 안에서 에이전트와 대화할 수도 있습니다.",
          "자막은 에이전트가 문장 단위로 번역하고, 프로젝트는 토크 영상 컷 편집, 챕터 요약, 모션 그래픽도 소개합니다. 사용에는 [BaoCut Community License](https://github.com/jimliu/baocut/blob/main/LICENSE)가 적용됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**내 컴퓨터용 빌드를 받으세요. Windows는 Visual C++ 재배포 패키지를 먼저 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[DMG](https://baocut.com/download/mac-dmg), Apple 실리콘, 공증됨"
          },
          {
            "항목": "Windows",
            "받는 방법": "서명 없는 설치 파일: CPU, CUDA, Vulkan"
          },
          {
            "항목": "추가로 필요",
            "받는 방법": "ffmpeg, ffprobe, 로그인된 에이전트"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[baocut.com](https://baocut.com/)"
          },
          {
            "항목": "소스와 릴리스",
            "받는 방법": "[GitHub](https://github.com/jimliu/baocut/releases)"
          }
        ],
        note: "앱은 개인·내부 사용에 무료입니다. 에이전트 구독과 온라인 모델 요금은 해당 회사가 청구합니다."
      },
      setup: {
        id: "setup",
        title: "BaoCut 설정 방법",
        content: [
          "**순서는 [README 빠른 시작](https://github.com/jimliu/baocut#readme)을 따릅니다.**"
        ],
        numberedItems: [
          "Mac은 DMG를 설치합니다. Windows는 먼저 [Visual C++ x64 재배포 패키지](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/)를 설치한 뒤 CPU, CUDA 또는 Vulkan 빌드를 설치합니다.",
          "포함되어 있지 않은 `ffmpeg`와 `ffprobe`를 설치합니다.",
          "BaoCut을 한 번 열고 `baocut status`로 준비된 항목과 빠진 항목을 확인합니다.",
          "`baocut skill install`로 에이전트에게 명령을 알려 줍니다. MCP 에이전트는 `baocut mcp install`을 사용합니다.",
          "에이전트에게 편집을 요청하고 타임라인을 검토해 고친 뒤 내보냅니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "시스템 요구 사항",
        items: [
          "Mac: Apple silicon, macOS 14 이상.",
          "Windows x64: CPU 빌드, NVIDIA RTX 30 이상용 CUDA 빌드, 또는 AMD·Intel·구형 NVIDIA용 Vulkan 빌드.",
          "노래 모델 GroovaMusic은 Apple silicon 전용이며 약 9 GB 메모리가 필요하고 라이선스는 비상업 학술 연구로 제한됩니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**전사:** Whisper large-v3와 v3-turbo, Qwen3-ASR, 화자 구분 MOSS.",
          "**음성:** Qwen3-TTS, IndexTTS, VoxCPM2 등 로컬 음성 모델.",
          "모델은 기본적으로 Hugging Face에서 받으며 ModelScope나 미러로 바꿀 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README와 사이트 기준 요약:**"
        ],
        items: [
          "**받아쓰기와 자막**: 로컬 또는 온라인 모델, 이중 언어 자막 지원.",
          "**더빙**: 로컬 음성 모델, 음성 복제 포함. 음성 복제는 당사자의 동의가 있을 때만 하세요.",
          "**소스 보정**: 손떨림 보정, 업스케일, 슬로 모션, 배경 제거, 트랙 분리.",
          "**편집**: 미리보기, 실행 취소, 실시간 자막이 있는 타임라인."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "“이 강연을 전사하고 영어와 중국어 자막을 넣어 MP4로 내보내 줘.”",
          "“군더더기 말과 긴 침묵을 자르고 세로 쇼츠 세 개를 만들어 줘.”",
          "“이 영상을 영어로 번역해 더빙해 줘.”",
          "“0:42 자막이 얼굴을 가려”: 검토 화면에서 세부를 고칩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**사이트는 런타임과 프로젝트가 내 컴퓨터에 남고, 나가는 것은 설정에 따라 다르다고 밝힙니다.** 에이전트는 읽은 내용을 모델 제공업체에 보내고, 온라인 모델은 작업에 필요한 데이터를 받습니다. 앱은 업데이트 확인을 위해 GitHub에도 접속합니다.",
          "사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "맞지 않는 경우",
        items: [
          "**완전 오프라인 편집기가 필요한 사람**: 에이전트 기능은 외부 에이전트에 의존합니다.",
          "**Intel Mac·Linux 사용자**: 설치 파일이 없습니다.",
          "**재판매나 호스팅을 원하는 회사**: 제작자의 서면 라이선스가 필요합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**ffmpeg를 빠뜨림.** 분석, 전사 준비, 내보내기에 필요합니다.",
          "**Windows에서 재배포 패키지를 건너뜀.** 앱보다 먼저 설치하십시오.",
          "**`baocut` 명령을 찾지 못함.** Windows는 새 터미널을 열거나 README대로 전체 경로로 명령을 설치하십시오.",
          "**비상업 모델을 유료 작업에 사용.** 음성, 이미지, 음악 모델의 라이선스를 각각 확인하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "AGPL-3.0",
            "핵심 차이": "오픈 에디션은 에이전트가 채팅이나 MCP로 멀티트랙을 편집"
          },
          {
            "앱": "[FableCut](/ko/power-local-llm/fablecut-review)",
            "플랫폼": "Browser",
            "라이선스": "MIT",
            "핵심 차이": "에이전트가 MCP·REST로 조작하는 브라우저 편집기"
          },
          {
            "앱": "[VideoLingo](/ko/power-local-llm/videolingo-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "Apache-2.0",
            "핵심 차이": "로컬 음성 인식과 원하는 AI 엔드포인트로 영상 번역"
          },
          {
            "앱": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-3.0",
            "핵심 차이": "인식, 번역, 더빙을 한 파이프라인으로"
          }
        ],
        note: "각 프로젝트의 라이선스와 요구 사항을 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "유료 구독이 필요한가요?",
            a: "BaoCut 자체는 개인 사용에 무료입니다. 연결하는 에이전트에는 별도 유료 요금제가 필요할 수 있습니다."
          },
          {
            q: "BaoCut은 오픈소스인가요?",
            a: "아니요. 자체 커뮤니티 라이선스로 개인·내부 사용은 허용하지만 판매와 호스팅은 제한합니다."
          },
          {
            q: "만든 영상을 팔 수 있나요?",
            a: "라이선스 요약은 BaoCut으로 만든 콘텐츠 판매를 허용합니다. 사용한 음성·이미지 모델의 라이선스도 확인하세요."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "BaoCut은 이미 코딩 에이전트를 쓰며 다시 고칠 수 있는 편집 결과를 원하는 사람에게 맞습니다. 전체적으로 오프라인 도구는 아니므로 에이전트가 자료를 제공업체로 보낸다고 예상하고, 상업적 작업 전에 모델 라이선스를 확인하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[BaoCut 웹사이트](https://baocut.com/) — 기능, 요건, FAQ, 2026년 12월 25일 확인.",
          "[README](https://github.com/jimliu/baocut#readme) — 플랫폼, 모델, 한계.",
          "저장소의 [커뮤니티 라이선스](https://github.com/jimliu/baocut/blob/main/LICENSE).",
          "[릴리스 v3.28.0 build 121(2027년 1월 1일 확인)](https://github.com/jimliu/baocut/releases/tag/baocut-v3.28.0-build.121)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenChatCut](/ko/power-local-llm/openchatcut-review) — 오픈 에디션은 에이전트가 채팅이나 MCP로 멀티트랙을 편집",
          "[FableCut](/ko/power-local-llm/fablecut-review) — 에이전트가 MCP·REST로 조작하는 브라우저 편집기",
          "[VideoLingo](/ko/power-local-llm/videolingo-review) — 로컬 음성 인식과 원하는 AI 엔드포인트로 영상 번역",
          "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review) — 인식, 번역, 더빙을 한 파이프라인으로",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
