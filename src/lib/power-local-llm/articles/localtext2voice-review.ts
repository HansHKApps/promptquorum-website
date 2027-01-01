// LocalText2Voice Review: free open-source Windows app for long-form text-to-speech (audiobooks, podcasts) with local engines and optional cloud APIs
// Slug: localtext2voice-review
// Facts read 2026-12-24 from the GitHub repository estebanstifli/LocalText2Voice (README, LICENSE, PRIVACY.md, CODE_SIGNING.md, CHANGELOG, GitHub API, release v3.0.2) and the official
// product page andromedanova.com/localtext2voice.html. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 3.0.3 and last commit on 2026-12-25, read 2027-01-01).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-en.webp",
    title: "LocalText2Voice Review: Free Text-to-Speech for Audiobooks",
    seoTitle: "LocalText2Voice Review: Free Audiobook TTS App, MIT",
    intro: "According to its maker, LocalText2Voice is a free, open-source Windows app that turns long texts into audiobooks and podcast audio with text-to-speech engines such as Piper, Kokoro and Chatterbox. This review covers features, privacy limits and alternatives.",
    metaDescription: "Per its maker, LocalText2Voice is a free MIT Windows app for audiobooks and podcasts; its speech engines can run offline. Features, limits, sources.",
    twitterDescription: "LocalText2Voice review: per the maker, a free open-source Windows app for audiobooks and podcasts, with local text-to-speech engines, segment review and optional cloud APIs.",
    audience: "Windows users who want to turn books, lessons or scripts into audiobooks and podcast audio on their own computer, and who want to know which options use the network.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "localtext2voice review",
      "free offline text to speech app windows",
      "open source audiobook generator",
      "text to speech piper kokoro chatterbox desktop app",
      "turn text into podcast audio locally"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**According to the maker, LocalText2Voice is a free, open-source Windows app that turns long texts into audiobooks with local text-to-speech engines and can check each generated segment against your text with Faster Whisper.** It also supports optional cloud APIs and a beta video storyboard feature. The source is MIT-licensed.",
    quickAnswerTop: {
      en: {
        question: "Does LocalText2Voice send my text to the cloud?",
        answer: "Not with local engines, according to the maker. The README says local engines keep texts and generated audio on your PC, and the privacy policy says generation and review take place on the computer when local engines are selected. If you choose a cloud provider, the policy says the text is sent to that provider.",
        bullets: [
          "Free and MIT-licensed, according to the repository.",
          "Windows installer; Linux from source; no macOS support, per the README.",
          "Latest release read: 3.0.3, published on 25 December 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get LocalText2Voice",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What LocalText2Voice Does",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Make an Audiobook With LocalText2Voice",
        anchor: "setup"
      },
      {
        label: "Engines and Limits",
        anchor: "model-and-limits"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Consent and Responsibility",
        anchor: "consent"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "According to its maker, LocalText2Voice is a free, open-source Windows app that turns long texts into audiobooks and podcast audio with text-to-speech engines."
          },
          {
            type: "plain-terms",
            text: "You paste or import a text, pick an engine and a voice, generate the narration segment by segment, check it, and export it as an audio file, optionally with background music and subtitles."
          }
        ],
        items: [
          "Local engines: Piper, Kokoro, Chatterbox, Qwen3 TTS and OmniVoice, plus optional ones such as IndexTTS-2.5; the maker says they can run offline.",
          "Optional cloud APIs: OpenAI TTS, ElevenLabs, Google Gemini TTS and Azure Speech, which may be paid, according to the README.",
          "Export: M4B, MP3, M4A, Opus, FLAC or OGG, with subtitles and an audio mix with background music.",
          "Platform: Windows 10 and 11 installer; Linux runs from source; macOS is not supported, according to the README.",
          "Latest release read: 3.0.3, published on 25 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Source-based review, not hands-on tested: statements come from the repository, the release notes and the privacy policy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get LocalText2Voice",
        content: [
          "**Install LocalText2Voice from the release page of the GitHub repository, which the official product page links to.** The latest release carries a Windows installer and a checksum file."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Product page",
            Link: "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            Item: "Downloads (Windows installer)",
            Link: "[LocalText2Voice releases](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            Item: "Source code",
            Link: "[LocalText2Voice on GitHub](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            Item: "Code signing policy",
            Link: "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "The README says Linux currently runs from source and macOS is not tested or officially supported. Release 3.0.3 carries a Windows installer of about 680 MB and a SHA-256 checksum file."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "LocalText2Voice"
        ],
        rows: [
          {
            Attribute: "Version",
            LocalText2Voice: "3.0.3"
          },
          {
            Attribute: "Released",
            LocalText2Voice: "25 December 2026"
          },
          {
            Attribute: "Last commit",
            LocalText2Voice: "25 December 2026"
          },
          {
            Attribute: "Licence",
            LocalText2Voice: "MIT; engines carry their own"
          },
          {
            Attribute: "Platform",
            LocalText2Voice: "Windows; Linux from source"
          },
          {
            Attribute: "Processing",
            LocalText2Voice: "Local engines or cloud APIs (maker)"
          },
          {
            Attribute: "Price",
            LocalText2Voice: "Free, per the maker"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "What LocalText2Voice Does",
        content: [
          "**According to the README, LocalText2Voice is a production tool for long narration: you import or write a text, generate speech segment by segment, review the result and export audio.** It imports TXT, Markdown, DOCX and DRM-free EPUB files, detects chapters and splits the text into chunks that the engines can handle.",
          "A markup language sets voice, language, pauses, speed and volume inside the text. Optional Faster Whisper review compares each generated segment with the source text and can retry weak ones. Subtitles (SRT and karaoke-style ASS) and an Audio Mix page with background music, fades and ducking are included, according to the README.",
          "Extras named in the README are a local MCP server over stdio for clients such as Claude Desktop, Codex and ChatGPT Desktop, and a Video Storyboard feature, marked beta, that plans scenes and renders an MP4 from the narration with image and video providers or ComfyUI."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**The [README](https://github.com/estebanstifli/LocalText2Voice#readme) gives three hardware profiles as guidance, not strict limits.**"
        ],
        items: [
          "**Basic:** 64-bit 4-core CPU, 8 GB RAM and 5 GB disk, no dedicated GPU; for editing, cloud APIs and light local generation.",
          "**Recommended:** 6-core CPU, 16 GB RAM, SSD with 20–30 GB free and an NVIDIA GPU with 8 GB VRAM.",
          "**High performance:** 8-core CPU, 32 GB RAM, 50 GB free and an NVIDIA RTX GPU with 12 GB VRAM or more.",
          "**System:** Windows 10 or 11, 64-bit; on Linux, Python 3.10 or newer and FFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Make an Audiobook With LocalText2Voice",
        content: [
          "**Steps from the [README](https://github.com/estebanstifli/LocalText2Voice#readme) for Windows.**"
        ],
        numberedItems: [
          "Download LocalText2Voice-Setup.exe from the [latest release](https://github.com/estebanstifli/LocalText2Voice/releases/latest) and run it.",
          "Choose the application folder and where large AI files are stored.",
          "Pick a setup profile: CPU light (Piper) or Powerful GPU (OmniVoice and Faster Whisper).",
          "Choose or install an engine under Settings > TTS Engines; for Piper, download a voice.",
          "Paste or import your text and click Generate Audio.",
          "Review the segments if Whisper review is on, then open Audio Mix for a podcast version."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Engines and Limits",
        content: [
          "**LocalText2Voice offers many engines and installs them on demand.** Heavy models and their Python dependencies are downloaded after setup, according to the README, and each engine and model carries its own licence."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Local engines",
            "What the project says": "Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice",
            Limit: "More are optional (IndexTTS-2.5, audio.cpp models)"
          },
          {
            Item: "Cloud APIs",
            "What the project says": "OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech",
            Limit: "Optional; the providers' own prices and terms apply"
          },
          {
            Item: "Output",
            "What the project says": "M4B, MP3, M4A, Opus, FLAC, OGG",
            Limit: "Incomplete audio cannot be exported"
          },
          {
            Item: "Hardware",
            "What the project says": "Basic profile: 4-core CPU, 8 GB RAM, 5 GB disk",
            Limit: "NVIDIA CUDA recommended for heavy engines"
          },
          {
            Item: "Licences",
            "What the project says": "App under MIT; engines and models vary",
            Limit: "Some are non-commercial (CC BY-NC)"
          },
          {
            Item: "Languages",
            "What the project says": "Interface in eleven languages (README)",
            Limit: "Voice languages depend on the engine"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Audiobook from a book file.** Import a DRM-free EPUB, DOCX, Markdown or TXT file and export M4B with chapters.",
          "**Several voices.** Markup such as `{{voice \"...\"}}` and `{{pause 700ms}}` switches speakers and adds pauses.",
          "**Podcast mix.** Add background music with fades and ducking without generating the speech again.",
          "**Clone with CosyVoice3.** New in 3.0.3 through audio.cpp; it needs a reference WAV, and the model download is about 2.26 GB."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the privacy policy, generation and review take place on the computer when local engines are selected; downloads, update checks, cloud providers and MCP clients are the exceptions.** This comes from reading the policy, not from monitoring network traffic."
        ],
        items: [
          "The README says that with local engines your texts and generated audio stay on your PC. The privacy policy says generation and review take place on the computer when local engines are selected.",
          "The policy says the app uses the internet to download models, dependencies and voice samples, to check for updates (which may run automatically) and to reach online services, and that these services may receive technical information such as your IP address.",
          "If you select a remote AI or media provider, the policy says the text, prompts, audio or reference images needed for the operation are sent to that provider, whose own privacy policy applies.",
          "The policy says settings, including API credentials, may be stored in unencrypted configuration files. The README says an optional Hugging Face token is stored in config.json and is not encrypted.",
          "When server or MCP integrations are enabled, the policy says connected clients can request operations and access the results; the README says MCP runs over stdio only and the internal HTTP service binds to 127.0.0.1 by default.",
          "The README says the 3.0.0 installer and project executables are signed with the maker's Certum certificate, that older unsigned packages were not signed retroactively, and that a valid signature does not guarantee the absence of SmartScreen or antivirus warnings."
        ]
      },
      consent: {
        id: "consent",
        title: "Consent and Responsibility",
        content: [
          "**You are responsible for the texts you convert and the voices you use; this is general information, not legal advice.**"
        ],
        items: [
          "Voice cloning needs a reference recording. Use only voices of people who have agreed, because a recognisable voice may be protected by personality or data-protection rules, depending on the country.",
          "The README says F5-TTS Russian is non-commercial only (CC BY-NC 4.0) and that the OmniVoice pretrained model is licensed CC BY-NC. Check each engine and voice licence before you sell or monetise audio.",
          "Imported texts may be protected by copyright. The README says EPUB import works with DRM-free books.",
          "Depending on the platform and country, synthetic audio or video may have to be labelled; check the rules where you publish. The README says AI-generated storyboard media still needs human review."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Editing the source text, then continuing.** Changing the Stage 1 text means regenerating all of Stage 2; fix single passages in Review.",
          "**Selling audio without checking the model licence.** F5-TTS Russian is non-commercial only.",
          "**Saving tokens without care.** A Hugging Face token is stored unencrypted in config.json.",
          "**A stuck engine host (user reports).** Open issues [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) and [34](https://github.com/estebanstifli/LocalText2Voice/issues/34), filed on version 2.2.0, describe port 8765 held by an engine host that blocks generation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice vs. Alternatives",
        content: [
          "These text-to-speech tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "LocalText2Voice",
            "Pick it when": "You want a free open-source Windows tool for long audiobooks and podcasts",
            Price: "Free, per the maker"
          },
          {
            Tool: "[Voicebox](/power-local-llm/voicebox-review)",
            "Pick it when": "You want voice cloning, text-to-speech and dictation in one app",
            Price: "Free"
          },
          {
            Tool: "[VoiceStudio](/power-local-llm/voicestudio-review)",
            "Pick it when": "You want cloning, dubbing and dictation with a free core and a paid Pro build",
            Price: "Freemium"
          },
          {
            Tool: "[Piper TTS](/power-local-llm/piper-tts-review)",
            "Pick it when": "You want a lightweight speech engine rather than a full app",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is LocalText2Voice free?",
            a: "Yes, according to the maker. The repository is MIT-licensed and the product page calls the app free and open source, with no subscription for local engines. Optional cloud APIs may be paid under their providers' own pricing."
          },
          {
            q: "Does LocalText2Voice work offline?",
            a: "According to the maker, yes with local engines. The product page says the internet is only needed to download models or voices or to use an optional cloud API, and the privacy policy adds update checks."
          },
          {
            q: "Does LocalText2Voice run on Mac or Linux?",
            a: "The README says Linux currently runs from source, documented and tested by the maker on Arch/CachyOS with KDE Plasma and Wayland, and that macOS is not currently tested or officially supported. The installer is for Windows 10 and 11, 64-bit."
          },
          {
            q: "Can LocalText2Voice clone voices?",
            a: "Yes, according to the README: engines such as Chatterbox, Qwen3 TTS Base, OmniVoice and IndexTTS-2.5 clone a voice from a reference recording, and Qwen3 Base asks for a clean recording with its exact transcript. Get the speaker's consent first."
          },
          {
            q: "Which interface languages does LocalText2Voice offer?",
            a: "The README lists eleven interface languages: English, Spanish, French, German, Italian, Portuguese, Simplified Chinese, Japanese, Arabic, Hindi and Russian. Voice languages depend on the engine and voice; the README gives no single count of voice languages."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "LocalText2Voice suits Windows users who want a free, open-source tool for turning long texts into audiobooks and podcasts, with text-to-speech engines that the maker says can run offline on their own computer.",
          "Plan for a large installer (about 680 MB), a source setup on Linux, no macOS support and engine licences that differ, some of them non-commercial."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README and licence.",
          "[Release 3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3): installer, checksum and release notes, read 1 January 2027.",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — data handling.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — signing and checksums.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — release history.",
          "[Product page](https://andromedanova.com/localtext2voice.html) — features, languages and FAQ."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://andromedanova.com/localtext2voice.html",
    nugget: {
      angle: "segment review against the source text",
      fact: "Optional Faster Whisper review compares each generated segment with the source text and can retry weak ones, per the README.",
      sourceUrl: "https://github.com/estebanstifli/LocalText2Voice#readme",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-de.webp",
    title: "LocalText2Voice Rezension: Hörbücher kostenlos vertonen",
    seoTitle: "LocalText2Voice Rezension: Hörbücher kostenlos vertonen",
    intro: "Laut Entwickler ist LocalText2Voice eine kostenlose Open-Source-App für Windows, die lange Texte mit Text-to-Speech-Engines wie Piper, Kokoro und Chatterbox in Hörbücher und Podcast-Audio verwandelt. Diese Rezension behandelt Funktionen, Datenschutzgrenzen und Alternativen.",
    metaDescription: "Laut Entwickler ist LocalText2Voice eine kostenlose Windows-App (MIT) für Hörbücher und Podcasts; die Engines können offline laufen. Funktionen, Grenzen.",
    twitterDescription: "LocalText2Voice Rezension: laut Entwickler eine kostenlose Open-Source-App für Windows für Hörbücher und Podcasts, mit lokalen Engines, Segmentprüfung und optionalen Cloud-APIs.",
    audience: "Nutzer von Windows, die Bücher, Lektionen oder Skripte auf dem eigenen Rechner in Hörbücher und Podcast-Audio umwandeln möchten und wissen wollen, welche Optionen das Netz nutzen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "localtext2voice test",
      "kostenlose offline text-to-speech app windows",
      "open source hörbuch generator",
      "text-to-speech piper kokoro chatterbox desktop-app",
      "text lokal in podcast-audio umwandeln"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut Entwickler ist LocalText2Voice eine kostenlose Open-Source-App für Windows, die lange Texte mit lokalen Text-to-Speech-Engines in Hörbücher verwandelt und jedes erzeugte Segment mit Faster Whisper gegen Ihren Text prüfen kann.** Die App unterstützt außerdem optionale Cloud-APIs und eine Video-Storyboard-Funktion in der Beta. Der Quellcode steht unter MIT-Lizenz.",
    quickAnswerTop: {
      de: {
        question: "Schickt LocalText2Voice meinen Text in die Cloud?",
        answer: "Mit lokalen Engines nicht, laut Entwickler. Die README sagt, lokale Engines behalten Texte und erzeugte Audiodateien auf Ihrem PC, und die Datenschutzerklärung nennt Erzeugung und Prüfung auf dem Computer, wenn lokale Engines gewählt sind. Wählen Sie einen Cloud-Anbieter, wird der Text laut Erklärung an diesen Anbieter gesendet.",
        bullets: [
          "Laut Repository kostenlos und unter MIT-Lizenz.",
          "Windows-Installer; Linux aus dem Quellcode; laut README kein macOS-Support.",
          "Zuletzt geprüfte Version: 3.0.3, veröffentlicht am 25. Dezember 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "LocalText2Voice holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was LocalText2Voice kann",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "So erstellen Sie ein Hörbuch mit LocalText2Voice",
        anchor: "setup"
      },
      {
        label: "Engines und Grenzen",
        anchor: "model-and-limits"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Einwilligung und Verantwortung",
        anchor: "consent"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Laut Entwickler ist LocalText2Voice eine kostenlose Open-Source-App für Windows, die lange Texte mit Text-to-Speech-Engines in Hörbücher und Podcast-Audio verwandelt."
          },
          {
            type: "plain-terms",
            text: "Sie fügen einen Text ein oder importieren ihn, wählen Engine und Stimme, erzeugen die Sprachausgabe Segment für Segment, prüfen sie und exportieren sie als Audiodatei, optional mit Hintergrundmusik und Untertiteln."
          }
        ],
        items: [
          "Lokale Engines: Piper, Kokoro, Chatterbox, Qwen3 TTS und OmniVoice sowie optionale wie IndexTTS-2.5; laut Entwickler laufen sie offline.",
          "Optionale Cloud-APIs: OpenAI TTS, ElevenLabs, Google Gemini TTS und Azure Speech, die laut README kostenpflichtig sein können.",
          "Export: M4B, MP3, M4A, Opus, FLAC oder OGG, mit Untertiteln und einem Audio-Mix mit Hintergrundmusik.",
          "Plattform: Installer für Windows 10 und 11; Linux läuft aus dem Quellcode; macOS wird laut README nicht unterstützt.",
          "Zuletzt geprüfte Version: 3.0.3, veröffentlicht am 25. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Quellenbasierte Rezension, ohne eigenen Praxistest: Die Angaben stammen aus Repository, Versionshinweisen und Datenschutzerklärung."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "LocalText2Voice bekommen",
        content: [
          "**Installieren Sie LocalText2Voice über die Release-Seite des GitHub-Repositorys, auf die die offizielle Produktseite verlinkt.** Das neueste Release enthält einen Windows-Installer und eine Prüfsummen-Datei."
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Produktseite",
            Link: "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            Eintrag: "Downloads (Windows-Installer)",
            Link: "[LocalText2Voice-Releases](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            Eintrag: "Quellcode",
            Link: "[LocalText2Voice auf GitHub](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung (englisch)](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            Eintrag: "Richtlinie zur Code-Signierung",
            Link: "[Richtlinie zur Code-Signierung (englisch)](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "Laut README läuft Linux derzeit aus dem Quellcode, und macOS ist nicht getestet oder offiziell unterstützt. Version 3.0.3 bringt einen Windows-Installer von etwa 680 MB und eine SHA-256-Prüfsummendatei."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "LocalText2Voice"
        ],
        rows: [
          {
            Merkmal: "Version",
            LocalText2Voice: "3.0.3"
          },
          {
            Merkmal: "Veröffentlicht",
            LocalText2Voice: "25. Dezember 2026"
          },
          {
            Merkmal: "Letzter Commit",
            LocalText2Voice: "25. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            LocalText2Voice: "MIT; Engines mit eigener Lizenz"
          },
          {
            Merkmal: "Plattform",
            LocalText2Voice: "Windows; Linux aus dem Quellcode"
          },
          {
            Merkmal: "Verarbeitung",
            LocalText2Voice: "Lokale Engines oder Cloud-APIs (Entwickler)"
          },
          {
            Merkmal: "Preis",
            LocalText2Voice: "Kostenlos, laut Entwickler"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "Was LocalText2Voice kann",
        content: [
          "**Laut README ist LocalText2Voice ein Produktionswerkzeug für lange Sprachaufnahmen: Sie importieren oder schreiben einen Text, erzeugen die Sprache Segment für Segment, prüfen das Ergebnis und exportieren Audio.** Die App importiert TXT-, Markdown-, DOCX- und DRM-freie EPUB-Dateien, erkennt Kapitel und teilt den Text in Abschnitte, die die Engines verarbeiten können.",
          "Eine Markup-Sprache legt Stimme, Sprache, Pausen, Tempo und Lautstärke direkt im Text fest. Die optionale Faster-Whisper-Prüfung vergleicht jedes erzeugte Segment mit dem Quelltext und kann schwache Segmente erneut erzeugen. Untertitel (SRT und ASS im Karaoke-Stil) und eine Audio-Mix-Seite mit Hintergrundmusik, Ein- und Ausblendungen und Ducking sind laut README enthalten.",
          "Weitere Funktionen laut README sind ein lokaler MCP-Server über stdio für Clients wie Claude Desktop, Codex und ChatGPT Desktop sowie ein Video-Storyboard (Beta), das Szenen plant und aus der Sprachaufnahme ein MP4 rendert, mit Bild- und Videoanbietern oder ComfyUI."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Systemanforderungen",
        content: [
          "**Die [README](https://github.com/estebanstifli/LocalText2Voice#readme) nennt drei Hardware-Profile als Richtwerte, nicht als feste Grenzen.**"
        ],
        items: [
          "**Basis:** 64-Bit-CPU mit 4 Kernen, 8 GB RAM und 5 GB Speicherplatz, ohne eigene Grafikkarte; zum Bearbeiten, für Cloud-APIs und leichte lokale Erzeugung.",
          "**Empfohlen:** CPU mit 6 Kernen, 16 GB RAM, SSD mit 20–30 GB frei und NVIDIA-GPU mit 8 GB VRAM.",
          "**Hohe Leistung:** CPU mit 8 Kernen, 32 GB RAM, 50 GB frei und NVIDIA-RTX-GPU mit 12 GB VRAM oder mehr.",
          "**System:** Windows 10 oder 11, 64 Bit; unter Linux Python 3.10 oder neuer und FFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "So erstellen Sie ein Hörbuch mit LocalText2Voice",
        content: [
          "**Schritte aus der [README](https://github.com/estebanstifli/LocalText2Voice#readme) für Windows.**"
        ],
        numberedItems: [
          "Laden Sie LocalText2Voice-Setup.exe aus der [neuesten Version](https://github.com/estebanstifli/LocalText2Voice/releases/latest) und führen Sie sie aus.",
          "Wählen Sie den Programmordner und den Speicherort für große KI-Dateien.",
          "Wählen Sie ein Profil: CPU light (Piper) oder Powerful GPU (OmniVoice und Faster Whisper).",
          "Wählen oder installieren Sie unter Settings > TTS Engines eine Engine; für Piper laden Sie eine Stimme.",
          "Fügen Sie Ihren Text ein oder importieren Sie ihn und klicken Sie auf Generate Audio.",
          "Prüfen Sie die Segmente, falls die Whisper-Prüfung aktiv ist, und öffnen Sie für eine Podcast-Fassung Audio Mix."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Engines und Grenzen",
        content: [
          "**LocalText2Voice bietet viele Engines und installiert sie bei Bedarf.** Große Modelle und ihre Python-Abhängigkeiten werden laut README nach der Einrichtung heruntergeladen, und jede Engine und jedes Modell hat eine eigene Lizenz."
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Lokale Engines",
            "Laut Projekt": "Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice",
            Grenze: "Weitere optional (IndexTTS-2.5, audio.cpp-Modelle)"
          },
          {
            Punkt: "Cloud-APIs",
            "Laut Projekt": "OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech",
            Grenze: "Optional; Preise und Bedingungen der Anbieter"
          },
          {
            Punkt: "Ausgabe",
            "Laut Projekt": "M4B, MP3, M4A, Opus, FLAC, OGG",
            Grenze: "Unvollständiges Audio lässt sich nicht exportieren"
          },
          {
            Punkt: "Hardware",
            "Laut Projekt": "Basisprofil: 4 Kerne, 8 GB RAM, 5 GB Speicher",
            Grenze: "NVIDIA CUDA für große Engines empfohlen"
          },
          {
            Punkt: "Lizenzen",
            "Laut Projekt": "App unter MIT; Engines und Modelle variieren",
            Grenze: "Manche nicht kommerziell (CC BY-NC)"
          },
          {
            Punkt: "Sprachen",
            "Laut Projekt": "Oberfläche in elf Sprachen (README)",
            Grenze: "Stimmsprachen hängen von der Engine ab"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Hörbuch aus einer Buchdatei.** DRM-freies EPUB, DOCX, Markdown oder TXT importieren und als M4B mit Kapiteln exportieren.",
          "**Mehrere Stimmen.** Markup wie `{{voice \"...\"}}` und `{{pause 700ms}}` wechselt Sprecher und fügt Pausen ein.",
          "**Podcast-Mix.** Hintergrundmusik mit Ein- und Ausblenden und Ducking hinzufügen, ohne die Sprache neu zu erzeugen.",
          "**Klonen mit CosyVoice3.** Neu in 3.0.3 über audio.cpp; nötig ist eine Referenz-WAV, der Modell-Download hat etwa 2,26 GB."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Datenschutzerklärung finden Erzeugung und Prüfung auf dem Computer statt, wenn lokale Engines gewählt sind; Ausnahmen sind Downloads, Update-Prüfungen, Cloud-Anbieter und MCP-Clients.** Das stammt aus dem Lesen der Erklärung, nicht aus der Überwachung des Netzwerkverkehrs."
        ],
        items: [
          "Die README sagt, dass Ihre Texte und erzeugten Audiodateien mit lokalen Engines auf Ihrem PC bleiben. Die Datenschutzerklärung sagt, Erzeugung und Prüfung fänden auf dem Computer statt, wenn lokale Engines gewählt sind.",
          "Laut Erklärung nutzt die App das Internet, um Modelle, Abhängigkeiten und Stimmproben herunterzuladen, nach Updates zu suchen (das kann automatisch geschehen) und Online-Dienste zu erreichen; diese Dienste können technische Angaben wie Ihre IP-Adresse erhalten.",
          "Wählen Sie einen externen KI- oder Medienanbieter, werden laut Erklärung der Text, Prompts, Audio oder Referenzbilder, die für den Vorgang nötig sind, an diesen Anbieter gesendet; dessen eigene Datenschutzerklärung gilt.",
          "Laut Erklärung können Einstellungen, darunter API-Zugangsdaten, in unverschlüsselten Konfigurationsdateien liegen. Die README sagt, ein optionales Hugging-Face-Token werde in config.json gespeichert und nicht verschlüsselt.",
          "Sind Server- oder MCP-Integrationen aktiviert, können verbundene Clients laut Erklärung Vorgänge anfordern und auf die Ergebnisse zugreifen; die README sagt, MCP laufe nur über stdio, und der interne HTTP-Dienst binde standardmäßig an 127.0.0.1.",
          "Die README sagt, Installer und Projekt-Programmdateien der Version 3.0.0 seien mit dem Certum-Zertifikat des Entwicklers signiert, ältere unsignierte Pakete seien nicht nachträglich signiert worden, und eine gültige Signatur garantiere nicht, dass SmartScreen- oder Virenscanner-Warnungen ausbleiben."
        ]
      },
      consent: {
        id: "consent",
        title: "Einwilligung und Verantwortung",
        content: [
          "**Sie sind für die Texte, die Sie umwandeln, und die Stimmen, die Sie verwenden, selbst verantwortlich; dies ist eine allgemeine Information, keine Rechtsberatung.**"
        ],
        items: [
          "Stimmenklonung braucht eine Referenzaufnahme. Verwenden Sie nur Stimmen von Personen, die zugestimmt haben, denn eine erkennbare Stimme kann je nach Land durch Persönlichkeits- oder Datenschutzrecht geschützt sein.",
          "Die README sagt, F5-TTS Russian sei nur nicht kommerziell nutzbar (CC BY-NC 4.0) und das vortrainierte OmniVoice-Modell stehe unter CC BY-NC. Prüfen Sie die Lizenz jeder Engine und Stimme, bevor Sie Audio verkaufen oder monetarisieren.",
          "Importierte Texte können urheberrechtlich geschützt sein. Laut README funktioniert der EPUB-Import mit DRM-freien Büchern.",
          "Je nach Plattform und Land kann synthetisches Audio oder Video zu kennzeichnen sein; prüfen Sie die Regeln dort, wo Sie veröffentlichen. Laut README braucht KI-erzeugtes Storyboard-Material weiterhin menschliche Kontrolle."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Den Ausgangstext ändern und dann fortsetzen.** Eine Änderung in Stufe 1 erfordert die komplette Neuerzeugung von Stufe 2; einzelne Stellen korrigieren Sie in Review.",
          "**Audio verkaufen, ohne die Modelllizenz zu prüfen.** F5-TTS Russian ist nur nicht kommerziell nutzbar.",
          "**Sorglos Token speichern.** Ein Hugging-Face-Token liegt unverschlüsselt in config.json.",
          "**Ein hängender Engine Host (Nutzerberichte).** Die offenen Issues [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) und [34](https://github.com/estebanstifli/LocalText2Voice/issues/34) zu Version 2.2.0 beschreiben, dass ein Engine Host Port 8765 belegt und die Erzeugung blockiert."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice im Vergleich",
        content: [
          "Diese Text-to-Speech-Tools stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "LocalText2Voice",
            "Wählen, wenn": "Sie ein kostenloses Open-Source-Werkzeug für Windows für lange Hörbücher und Podcasts suchen",
            Preis: "Kostenlos, laut Entwickler"
          },
          {
            Tool: "[Voicebox](/de/power-local-llm/voicebox-review)",
            "Wählen, wenn": "Sie Stimmenklonung, Text-to-Speech und Diktat in einer App wollen",
            Preis: "Kostenlos"
          },
          {
            Tool: "[VoiceStudio](/de/power-local-llm/voicestudio-review)",
            "Wählen, wenn": "Sie Klonen, Synchronisation und Diktat mit kostenlosem Kern und bezahlter Pro-Version wollen",
            Preis: "Freemium"
          },
          {
            Tool: "[Piper TTS](/de/power-local-llm/piper-tts-review)",
            "Wählen, wenn": "Sie eine schlanke Sprach-Engine statt einer vollständigen App wollen",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist LocalText2Voice kostenlos?",
            a: "Ja, laut Entwickler. Das Repository steht unter MIT-Lizenz, und die Produktseite nennt die App kostenlos und Open Source, ohne Abo für lokale Engines. Optionale Cloud-APIs können nach der Preisgestaltung ihrer Anbieter kostenpflichtig sein."
          },
          {
            q: "Funktioniert LocalText2Voice offline?",
            a: "Laut Entwickler ja, mit lokalen Engines. Die Produktseite sagt, das Internet werde nur zum Herunterladen von Modellen oder Stimmen oder für eine optionale Cloud-API gebraucht, die Datenschutzerklärung ergänzt Update-Prüfungen."
          },
          {
            q: "Läuft LocalText2Voice auf Mac oder Linux?",
            a: "Laut README läuft Linux derzeit aus dem Quellcode, vom Entwickler dokumentiert und auf Arch/CachyOS mit KDE Plasma und Wayland getestet; macOS sei derzeit nicht getestet oder offiziell unterstützt. Der Installer ist für Windows 10 und 11, 64 Bit."
          },
          {
            q: "Kann LocalText2Voice Stimmen klonen?",
            a: "Ja, laut README: Engines wie Chatterbox, Qwen3 TTS Base, OmniVoice und IndexTTS-2.5 klonen eine Stimme aus einer Referenzaufnahme, und Qwen3 Base verlangt eine saubere Aufnahme mit exaktem Transkript. Holen Sie zuerst die Zustimmung der sprechenden Person ein."
          },
          {
            q: "Welche Oberflächensprachen bietet LocalText2Voice?",
            a: "Die README nennt elf Oberflächensprachen: Englisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, vereinfachtes Chinesisch, Japanisch, Arabisch, Hindi und Russisch. Die Stimmsprachen hängen von Engine und Stimme ab; eine einzelne Zahl nennt die README dafür nicht."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "LocalText2Voice eignet sich für Windows-Nutzer, die ein kostenloses Open-Source-Werkzeug suchen, um lange Texte in Hörbücher und Podcasts zu verwandeln, mit Text-to-Speech-Engines, die laut Entwickler auf dem eigenen Rechner offline laufen können.",
          "Rechnen Sie mit einem großen Installer (etwa 680 MB), einer Einrichtung aus dem Quellcode unter Linux, fehlender macOS-Unterstützung und unterschiedlichen Engine-Lizenzen, teils nicht kommerziell."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README und Lizenz.",
          "[Version 3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3): Installer, Prüfsumme und Versionshinweise, gelesen am 1. Januar 2027.",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — Datenverarbeitung.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — Signierung und Prüfsummen.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — Versionshistorie.",
          "[Produktseite](https://andromedanova.com/localtext2voice.html) — Funktionen, Sprachen und FAQ."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-es.webp",
    title: "Reseña de LocalText2Voice: audiolibros gratis con IA",
    seoTitle: "Reseña de LocalText2Voice: audiolibros gratis con IA",
    intro: "Según su autor, LocalText2Voice es una app gratuita y de código abierto para Windows que convierte textos largos en audiolibros y audio de pódcast con motores de texto a voz como Piper, Kokoro y Chatterbox. Esta reseña cubre funciones, límites de privacidad y alternativas.",
    metaDescription: "Según su autor, LocalText2Voice es una app gratuita para Windows (MIT) para audiolibros y pódcast; sus motores pueden funcionar sin conexión. Fuentes.",
    twitterDescription: "Reseña de LocalText2Voice: según su autor, app gratuita y de código abierto para Windows para audiolibros y pódcast, con motores locales, revisión por segmentos y API opcionales.",
    audience: "Usuarios de Windows que quieren convertir libros, lecciones o guiones en audiolibros y audio de pódcast en su propio equipo, y saber qué opciones usan la red.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "reseña localtext2voice",
      "app gratuita de texto a voz sin conexión windows",
      "generador de audiolibros de código abierto",
      "texto a voz piper kokoro chatterbox app de escritorio",
      "convertir texto en audio de pódcast en local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según el autor, LocalText2Voice es una app gratuita y de código abierto para Windows que convierte textos largos en audiolibros con motores locales de texto a voz y puede comparar cada segmento generado con tu texto mediante Faster Whisper.** También admite API en la nube opcionales y una función de storyboard de vídeo en beta. El código tiene licencia MIT.",
    quickAnswerTop: {
      es: {
        question: "¿LocalText2Voice envía mi texto a la nube?",
        answer: "Con motores locales no, según el autor. El README dice que los motores locales mantienen los textos y el audio generado en tu PC, y la política de privacidad dice que la generación y la revisión se hacen en el equipo cuando se eligen motores locales. Si eliges un proveedor en la nube, la política dice que el texto se envía a ese proveedor.",
        bullets: [
          "Gratuita y con licencia MIT, según el repositorio.",
          "Instalador para Windows; Linux desde el código fuente; sin soporte para macOS, según el README.",
          "Última versión revisada: 3.0.3, publicada el 25 de diciembre de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener LocalText2Voice",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace LocalText2Voice",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo crear un audiolibro con LocalText2Voice",
        anchor: "setup"
      },
      {
        label: "Motores y límites",
        anchor: "model-and-limits"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Consentimiento y responsabilidad",
        anchor: "consent"
      },
      {
        label: "Errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Según su autor, LocalText2Voice es una app gratuita y de código abierto para Windows que convierte textos largos en audiolibros y audio de pódcast con motores de texto a voz."
          },
          {
            type: "plain-terms",
            text: "Pegas o importas un texto, eliges un motor y una voz, generas la narración segmento a segmento, la revisas y la exportas como archivo de audio, con música de fondo y subtítulos si quieres."
          }
        ],
        items: [
          "Motores locales: Piper, Kokoro, Chatterbox, Qwen3 TTS y OmniVoice, además de opcionales como IndexTTS-2.5; el autor dice que pueden funcionar sin conexión.",
          "API en la nube opcionales: OpenAI TTS, ElevenLabs, Google Gemini TTS y Azure Speech, que pueden ser de pago, según el README.",
          "Exportación: M4B, MP3, M4A, Opus, FLAC u OGG, con subtítulos y una mezcla de audio con música de fondo.",
          "Plataforma: instalador para Windows 10 y 11; Linux funciona desde el código fuente; macOS no es compatible, según el README.",
          "Última versión revisada: 3.0.3, publicada el 25 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Reseña basada en fuentes, sin prueba práctica: los datos proceden del repositorio, las notas de versión y la política de privacidad."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener LocalText2Voice",
        content: [
          "**Instala LocalText2Voice desde la página de versiones del repositorio de GitHub, a la que enlaza la página oficial del producto.** La última versión incluye un instalador para Windows y un archivo de suma de comprobación."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Página del producto",
            Enlace: "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            Elemento: "Descargas (instalador para Windows)",
            Enlace: "[Versiones de LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[LocalText2Voice en GitHub](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad (en inglés)](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            Elemento: "Política de firma de código",
            Enlace: "[Política de firma de código (en inglés)](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "El README dice que Linux funciona por ahora desde el código fuente y que macOS no está probado ni es oficialmente compatible. La versión 3.0.3 trae un instalador para Windows de unos 680 MB y un archivo de suma SHA-256."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "LocalText2Voice"
        ],
        rows: [
          {
            Atributo: "Versión",
            LocalText2Voice: "3.0.3"
          },
          {
            Atributo: "Publicada",
            LocalText2Voice: "25 de diciembre de 2026"
          },
          {
            Atributo: "Último commit",
            LocalText2Voice: "25 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            LocalText2Voice: "MIT; los motores tienen la suya"
          },
          {
            Atributo: "Plataforma",
            LocalText2Voice: "Windows; Linux desde el código fuente"
          },
          {
            Atributo: "Procesamiento",
            LocalText2Voice: "Motores locales o API en la nube (autor)"
          },
          {
            Atributo: "Precio",
            LocalText2Voice: "Gratis, según el autor"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "Qué hace LocalText2Voice",
        content: [
          "**Según el README, LocalText2Voice es una herramienta de producción de narraciones largas: importas o escribes un texto, generas la voz segmento a segmento, revisas el resultado y exportas el audio.** Importa archivos TXT, Markdown, DOCX y EPUB sin DRM, detecta capítulos y divide el texto en fragmentos que los motores pueden procesar.",
          "Un lenguaje de marcado fija voz, idioma, pausas, velocidad y volumen dentro del texto. La revisión opcional con Faster Whisper compara cada segmento generado con el texto original y puede reintentar los débiles. Según el README, incluye subtítulos (SRT y ASS estilo karaoke) y una página de mezcla de audio con música de fondo, fundidos y ducking.",
          "Entre los extras que menciona el README hay un servidor MCP local por stdio para clientes como Claude Desktop, Codex y ChatGPT Desktop, y una función de Video Storyboard, marcada como beta, que planifica escenas y renderiza un MP4 a partir de la narración con proveedores de imagen y vídeo o ComfyUI."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**El [README](https://github.com/estebanstifli/LocalText2Voice#readme) da tres perfiles de hardware orientativos, no límites estrictos.**"
        ],
        items: [
          "**Básico:** CPU de 64 bits y 4 núcleos, 8 GB de RAM y 5 GB de disco, sin GPU dedicada; para editar, usar API en la nube y generación local ligera.",
          "**Recomendado:** CPU de 6 núcleos, 16 GB de RAM, SSD con 20–30 GB libres y GPU NVIDIA con 8 GB de VRAM.",
          "**Alto rendimiento:** CPU de 8 núcleos, 32 GB de RAM, 50 GB libres y GPU NVIDIA RTX con 12 GB de VRAM o más.",
          "**Sistema:** Windows 10 u 11 de 64 bits; en Linux, Python 3.10 o posterior y FFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo crear un audiolibro con LocalText2Voice",
        content: [
          "**Pasos del [README](https://github.com/estebanstifli/LocalText2Voice#readme) para Windows.**"
        ],
        numberedItems: [
          "Descarga LocalText2Voice-Setup.exe de la [última versión](https://github.com/estebanstifli/LocalText2Voice/releases/latest) y ejecútalo.",
          "Elige la carpeta de la aplicación y dónde guardar los archivos grandes de IA.",
          "Elige un perfil: CPU light (Piper) o Powerful GPU (OmniVoice y Faster Whisper).",
          "Elige o instala un motor en Settings > TTS Engines; para Piper, descarga una voz.",
          "Pega o importa tu texto y pulsa Generate Audio.",
          "Revisa los segmentos si la revisión con Whisper está activa y abre Audio Mix para una versión pódcast."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Motores y límites",
        content: [
          "**LocalText2Voice ofrece muchos motores y los instala bajo demanda.** Según el README, los modelos pesados y sus dependencias de Python se descargan tras la configuración, y cada motor y modelo tiene su propia licencia."
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Motores locales",
            "Según el proyecto": "Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice",
            "Límite": "Hay más opcionales (IndexTTS-2.5, modelos audio.cpp)"
          },
          {
            Elemento: "API en la nube",
            "Según el proyecto": "OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech",
            "Límite": "Opcional; rigen precios y términos del proveedor"
          },
          {
            Elemento: "Salida",
            "Según el proyecto": "M4B, MP3, M4A, Opus, FLAC, OGG",
            "Límite": "El audio incompleto no se puede exportar"
          },
          {
            Elemento: "Hardware",
            "Según el proyecto": "Perfil básico: 4 núcleos, 8 GB de RAM, 5 GB de disco",
            "Límite": "Se recomienda NVIDIA CUDA para motores pesados"
          },
          {
            Elemento: "Licencias",
            "Según el proyecto": "App con MIT; motores y modelos varían",
            "Límite": "Algunas no comerciales (CC BY-NC)"
          },
          {
            Elemento: "Idiomas",
            "Según el proyecto": "Interfaz en once idiomas (README)",
            "Límite": "Los idiomas de voz dependen del motor"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Audiolibro desde un archivo.** Importa un EPUB sin DRM, DOCX, Markdown o TXT y exporta M4B con capítulos.",
          "**Varias voces.** Marcas como `{{voice \"...\"}}` y `{{pause 700ms}}` cambian de locutor y añaden pausas.",
          "**Mezcla de pódcast.** Añade música con fundidos y atenuación sin volver a generar la voz.",
          "**Clonación con CosyVoice3.** Novedad de la 3.0.3 mediante audio.cpp; requiere un WAV de referencia y el modelo ocupa unos 2,26 GB."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según la política de privacidad, la generación y la revisión se hacen en el equipo cuando se eligen motores locales; las excepciones son las descargas, la búsqueda de actualizaciones, los proveedores en la nube y los clientes MCP.** Esto sale de leer la política, no de vigilar el tráfico de red."
        ],
        items: [
          "El README dice que con motores locales tus textos y el audio generado se quedan en tu PC. La política de privacidad dice que la generación y la revisión se hacen en el equipo cuando se eligen motores locales.",
          "Según la política, la app usa internet para descargar modelos, dependencias y muestras de voz, buscar actualizaciones (puede ocurrir automáticamente) y acceder a servicios en línea, que pueden recibir datos técnicos como tu dirección IP.",
          "Si eliges un proveedor remoto de IA o medios, la política dice que el texto, los prompts, el audio o las imágenes de referencia necesarios para la operación se envían a ese proveedor, cuya política de privacidad se aplica.",
          "La política dice que los ajustes, incluidas las credenciales de API, pueden guardarse en archivos de configuración sin cifrar. El README dice que un token opcional de Hugging Face se guarda en config.json sin cifrar.",
          "Cuando se activan integraciones de servidor o MCP, la política dice que los clientes conectados pueden solicitar operaciones y acceder a los resultados; el README dice que MCP funciona solo por stdio y que el servicio HTTP interno se enlaza por defecto a 127.0.0.1.",
          "El README dice que el instalador y los ejecutables del proyecto de la versión 3.0.0 están firmados con el certificado Certum del autor, que los paquetes anteriores sin firma no se firmaron con carácter retroactivo y que una firma válida no garantiza la ausencia de avisos de SmartScreen o del antivirus."
        ]
      },
      consent: {
        id: "consent",
        title: "Consentimiento y responsabilidad",
        content: [
          "**Eres responsable de los textos que conviertes y de las voces que usas; esto es información general, no asesoramiento jurídico.**"
        ],
        items: [
          "Clonar una voz requiere una grabación de referencia. Usa solo voces de personas que hayan dado su consentimiento, porque una voz reconocible puede estar protegida por normas de derechos de la personalidad o de protección de datos, según el país.",
          "El README dice que F5-TTS Russian es solo no comercial (CC BY-NC 4.0) y que el modelo preentrenado de OmniVoice tiene licencia CC BY-NC. Revisa la licencia de cada motor y voz antes de vender o monetizar audio.",
          "Los textos importados pueden estar protegidos por derechos de autor. El README dice que la importación de EPUB funciona con libros sin DRM.",
          "Según la plataforma y el país, puede ser obligatorio etiquetar el audio o el vídeo sintético; consulta las normas del lugar donde publiques. El README dice que el material de storyboard generado con IA sigue necesitando revisión humana."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Cambiar el texto original y continuar.** Modificar el texto de la fase 1 obliga a regenerar toda la fase 2; corrige pasajes sueltos en Review.",
          "**Vender el audio sin revisar la licencia del modelo.** F5-TTS Russian es solo para uso no comercial.",
          "**Guardar tokens sin cuidado.** Un token de Hugging Face se guarda sin cifrar en config.json.",
          "**Un motor atascado (informes de usuarios).** Las incidencias abiertas [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) y [34](https://github.com/estebanstifli/LocalText2Voice/issues/34), en la versión 2.2.0, describen un Engine Host que ocupa el puerto 8765 y bloquea la generación."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice frente a alternativas",
        content: [
          "Estas herramientas de texto a voz también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "LocalText2Voice",
            "Elígela si": "Quieres una herramienta gratuita y de código abierto para Windows para audiolibros y pódcast largos",
            Precio: "Gratis, según el autor"
          },
          {
            Herramienta: "[Voicebox](/es/power-local-llm/voicebox-review)",
            "Elígela si": "Quieres clonación de voz, texto a voz y dictado en una sola app",
            Precio: "Gratis"
          },
          {
            Herramienta: "[VoiceStudio](/es/power-local-llm/voicestudio-review)",
            "Elígela si": "Quieres clonación, doblaje y dictado con un núcleo gratuito y una versión Pro de pago",
            Precio: "Freemium"
          },
          {
            Herramienta: "[Piper TTS](/es/power-local-llm/piper-tts-review)",
            "Elígela si": "Quieres un motor de voz ligero en lugar de una app completa",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿LocalText2Voice es gratuita?",
            a: "Sí, según el autor. El repositorio tiene licencia MIT y la página del producto llama a la app gratuita y de código abierto, sin suscripción para los motores locales. Las API en la nube opcionales pueden ser de pago según los precios de sus proveedores."
          },
          {
            q: "¿LocalText2Voice funciona sin conexión?",
            a: "Según el autor, sí con motores locales. La página del producto dice que internet solo hace falta para descargar modelos o voces o para usar una API en la nube opcional, y la política de privacidad añade la búsqueda de actualizaciones."
          },
          {
            q: "¿LocalText2Voice funciona en Mac o Linux?",
            a: "El README dice que Linux funciona por ahora desde el código fuente, documentado y probado por el autor en Arch/CachyOS con KDE Plasma y Wayland, y que macOS no está probado ni es oficialmente compatible por ahora. El instalador es para Windows 10 y 11 de 64 bits."
          },
          {
            q: "¿LocalText2Voice puede clonar voces?",
            a: "Sí, según el README: motores como Chatterbox, Qwen3 TTS Base, OmniVoice e IndexTTS-2.5 clonan una voz a partir de una grabación de referencia, y Qwen3 Base pide una grabación limpia con su transcripción exacta. Consigue primero el consentimiento de la persona."
          },
          {
            q: "¿Qué idiomas de interfaz ofrece LocalText2Voice?",
            a: "El README enumera once idiomas de interfaz: inglés, español, francés, alemán, italiano, portugués, chino simplificado, japonés, árabe, hindi y ruso. Los idiomas de voz dependen del motor y de la voz; el README no da una cifra única para ellos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "LocalText2Voice encaja con usuarios de Windows que quieren una herramienta gratuita y de código abierto para convertir textos largos en audiolibros y pódcast, con motores de texto a voz que, según el autor, pueden funcionar sin conexión en su propio equipo.",
          "Cuenta con un instalador grande (unos 680 MB), una configuración desde el código fuente en Linux, sin soporte para macOS y licencias de motores distintas, algunas no comerciales."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README y licencia.",
          "[Versión 3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3): instalador, suma de comprobación y notas, consultados el 1 de enero de 2027.",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — tratamiento de datos.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — firma y sumas de comprobación.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — historial de versiones.",
          "[Página del producto](https://andromedanova.com/localtext2voice.html) — funciones, idiomas y preguntas frecuentes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LLM locales de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-fr.webp",
    title: "Avis LocalText2Voice : voix de synthèse pour livres audio",
    seoTitle: "Avis LocalText2Voice : voix de synthèse pour livres audio",
    intro: "Selon son éditeur, LocalText2Voice est une appli Windows gratuite et open source qui transforme de longs textes en livres audio et en audio de podcast avec des moteurs de synthèse vocale comme Piper, Kokoro et Chatterbox. Cet avis couvre les fonctions, les limites de confidentialité et les alternatives.",
    metaDescription: "Selon l’éditeur, LocalText2Voice est une appli Windows gratuite (MIT) pour livres audio et podcasts ; ses moteurs peuvent fonctionner hors ligne. Sources.",
    twitterDescription: "Avis sur LocalText2Voice : selon l’éditeur, appli Windows gratuite et open source pour livres audio et podcasts, moteurs locaux, vérification par segment et API cloud en option.",
    audience: "Utilisateurs de Windows qui veulent transformer livres, cours ou scripts en livres audio et en audio de podcast sur leur propre ordinateur, et savoir quelles options utilisent le réseau.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "test localtext2voice",
      "appli gratuite de synthèse vocale hors ligne windows",
      "générateur de livres audio open source",
      "synthèse vocale piper kokoro chatterbox appli de bureau",
      "transformer un texte en audio de podcast en local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon l’éditeur, LocalText2Voice est une appli Windows gratuite et open source qui transforme de longs textes en livres audio avec des moteurs de synthèse vocale locaux et peut comparer chaque segment généré à votre texte avec Faster Whisper.** Elle prend aussi en charge des API cloud en option et une fonction de storyboard vidéo en bêta. Le code source est sous licence MIT.",
    quickAnswerTop: {
      fr: {
        question: "LocalText2Voice envoie-t-elle mon texte dans le cloud ?",
        answer: "Pas avec les moteurs locaux, selon l’éditeur. Le README indique que les moteurs locaux gardent les textes et l’audio généré sur votre PC, et la politique de confidentialité précise que la génération et la vérification se font sur l’ordinateur quand des moteurs locaux sont choisis. Si vous choisissez un fournisseur cloud, la politique indique que le texte lui est envoyé.",
        bullets: [
          "Gratuite et sous licence MIT, selon le dépôt.",
          "Installeur Windows ; Linux depuis les sources ; pas de prise en charge de macOS, d’après le README.",
          "Dernière version consultée : 3.0.3, publiée le 25 décembre 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir LocalText2Voice",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait LocalText2Voice",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Créer un livre audio avec LocalText2Voice",
        anchor: "setup"
      },
      {
        label: "Moteurs et limites",
        anchor: "model-and-limits"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Consentement et responsabilité",
        anchor: "consent"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Selon son éditeur, LocalText2Voice est une appli Windows gratuite et open source qui transforme de longs textes en livres audio et en audio de podcast avec des moteurs de synthèse vocale."
          },
          {
            type: "plain-terms",
            text: "Vous collez ou importez un texte, choisissez un moteur et une voix, générez la narration segment par segment, la vérifiez, puis l’exportez en fichier audio, avec musique de fond et sous-titres en option."
          }
        ],
        items: [
          "Moteurs locaux : Piper, Kokoro, Chatterbox, Qwen3 TTS et OmniVoice, plus des options comme IndexTTS-2.5 ; selon l’éditeur, ils peuvent fonctionner hors ligne.",
          "API cloud en option : OpenAI TTS, ElevenLabs, Google Gemini TTS et Azure Speech, qui peuvent être payantes, d’après le README.",
          "Export : M4B, MP3, M4A, Opus, FLAC ou OGG, avec sous-titres et un mixage audio avec musique de fond.",
          "Plateforme : installeur pour Windows 10 et 11 ; Linux fonctionne depuis les sources ; macOS n’est pas pris en charge, d’après le README.",
          "Dernière version consultée : 3.0.3, publiée le 25 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Avis fondé sur les sources, sans essai pratique : les informations viennent du dépôt, des notes de version et de la politique de confidentialité."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir LocalText2Voice",
        content: [
          "**Installez LocalText2Voice depuis la page des versions du dépôt GitHub, vers laquelle renvoie la page produit officielle.** La dernière version comprend un installeur Windows et un fichier de somme de contrôle."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Page produit",
            Lien: "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            "Élément": "Téléchargements (installeur Windows)",
            Lien: "[Versions de LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[LocalText2Voice sur GitHub](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité (en anglais)](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            "Élément": "Politique de signature du code",
            Lien: "[Politique de signature du code (en anglais)](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "Le README indique que Linux fonctionne pour l’instant depuis les sources et que macOS n’est ni testé ni officiellement pris en charge. La version 3.0.3 propose un installeur Windows d’environ 680 Mo et un fichier de somme de contrôle SHA-256."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Attribut",
          "LocalText2Voice"
        ],
        rows: [
          {
            Attribut: "Version",
            LocalText2Voice: "3.0.3"
          },
          {
            Attribut: "Publication",
            LocalText2Voice: "25 décembre 2026"
          },
          {
            Attribut: "Dernier commit",
            LocalText2Voice: "25 décembre 2026"
          },
          {
            Attribut: "Licence",
            LocalText2Voice: "MIT ; moteurs avec leur propre licence"
          },
          {
            Attribut: "Plateforme",
            LocalText2Voice: "Windows ; Linux depuis les sources"
          },
          {
            Attribut: "Traitement",
            LocalText2Voice: "Moteurs locaux ou API cloud (éditeur)"
          },
          {
            Attribut: "Prix",
            LocalText2Voice: "Gratuit, selon l’éditeur"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "Ce que fait LocalText2Voice",
        content: [
          "**D’après le README, LocalText2Voice est un outil de production pour les longues narrations : vous importez ou rédigez un texte, générez la voix segment par segment, vérifiez le résultat et exportez l’audio.** Il importe des fichiers TXT, Markdown, DOCX et EPUB sans DRM, détecte les chapitres et découpe le texte en blocs que les moteurs peuvent traiter.",
          "Un langage de balisage fixe voix, langue, pauses, vitesse et volume directement dans le texte. La vérification facultative avec Faster Whisper compare chaque segment généré au texte source et peut relancer les segments faibles. D’après le README, les sous-titres (SRT et ASS de type karaoké) et une page de mixage audio avec musique de fond, fondus et ducking sont inclus.",
          "Le README cite aussi un serveur MCP local via stdio pour des clients comme Claude Desktop, Codex et ChatGPT Desktop, ainsi qu’une fonction Video Storyboard, signalée en bêta, qui planifie des scènes et produit un MP4 à partir de la narration avec des fournisseurs d’images et de vidéo ou ComfyUI."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**Le [README](https://github.com/estebanstifli/LocalText2Voice#readme) donne trois profils matériels indicatifs, pas des limites strictes.**"
        ],
        items: [
          "**De base :** processeur 64 bits à 4 cœurs, 8 Go de RAM et 5 Go de disque, sans carte graphique dédiée ; pour l’édition, les API cloud et une génération locale légère.",
          "**Recommandé :** processeur 6 cœurs, 16 Go de RAM, SSD avec 20 à 30 Go libres et GPU NVIDIA avec 8 Go de VRAM.",
          "**Haute performance :** processeur 8 cœurs, 32 Go de RAM, 50 Go libres et GPU NVIDIA RTX avec 12 Go de VRAM ou plus.",
          "**Système :** Windows 10 ou 11 en 64 bits ; sous Linux, Python 3.10 ou plus récent et FFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "Créer un livre audio avec LocalText2Voice",
        content: [
          "**Étapes du [README](https://github.com/estebanstifli/LocalText2Voice#readme) pour Windows.**"
        ],
        numberedItems: [
          "Téléchargez LocalText2Voice-Setup.exe depuis la [dernière version](https://github.com/estebanstifli/LocalText2Voice/releases/latest) et lancez-le.",
          "Choisissez le dossier de l’application et l’emplacement des gros fichiers d’IA.",
          "Choisissez un profil : CPU light (Piper) ou Powerful GPU (OmniVoice et Faster Whisper).",
          "Choisissez ou installez un moteur dans Settings > TTS Engines ; pour Piper, téléchargez une voix.",
          "Collez ou importez votre texte puis cliquez sur Generate Audio.",
          "Vérifiez les segments si la relecture Whisper est active, puis ouvrez Audio Mix pour une version podcast."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Moteurs et limites",
        content: [
          "**LocalText2Voice propose de nombreux moteurs et les installe à la demande.** D’après le README, les gros modèles et leurs dépendances Python sont téléchargés après l’installation, et chaque moteur et modèle a sa propre licence."
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Moteurs locaux",
            "Selon le projet": "Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice",
            Limite: "D’autres en option (IndexTTS-2.5, modèles audio.cpp)"
          },
          {
            "Élément": "API cloud",
            "Selon le projet": "OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech",
            Limite: "En option ; prix et conditions du fournisseur"
          },
          {
            "Élément": "Sortie",
            "Selon le projet": "M4B, MP3, M4A, Opus, FLAC, OGG",
            Limite: "Un audio incomplet ne peut pas être exporté"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "Profil de base : 4 cœurs, 8 Go de RAM, 5 Go de disque",
            Limite: "NVIDIA CUDA conseillé pour les gros moteurs"
          },
          {
            "Élément": "Licences",
            "Selon le projet": "Appli sous MIT ; moteurs et modèles variables",
            Limite: "Certaines non commerciales (CC BY-NC)"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "Interface en onze langues (README)",
            Limite: "Les langues des voix dépendent du moteur"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Livre audio à partir d’un fichier.** Importez un EPUB sans DRM, un DOCX, Markdown ou TXT et exportez en M4B avec chapitres.",
          "**Plusieurs voix.** Des balises comme `{{voice \"...\"}}` et `{{pause 700ms}}` changent de locuteur et ajoutent des pauses.",
          "**Mixage podcast.** Ajoutez une musique avec fondus et atténuation sans regénérer la voix.",
          "**Clonage avec CosyVoice3.** Nouveau dans la 3.0.3 via audio.cpp ; il faut un WAV de référence et le modèle pèse environ 2,26 Go."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon la politique de confidentialité, la génération et la vérification se font sur l’ordinateur quand des moteurs locaux sont choisis ; les exceptions sont les téléchargements, les recherches de mises à jour, les fournisseurs cloud et les clients MCP.** Cela vient de la lecture de la politique, pas d’une surveillance du trafic réseau."
        ],
        items: [
          "Le README indique qu’avec les moteurs locaux, vos textes et l’audio généré restent sur votre PC. La politique de confidentialité précise que la génération et la vérification se font sur l’ordinateur quand des moteurs locaux sont choisis.",
          "Selon la politique, l’appli utilise Internet pour télécharger des modèles, des dépendances et des échantillons de voix, rechercher des mises à jour (ce qui peut se faire automatiquement) et joindre des services en ligne, qui peuvent recevoir des informations techniques comme votre adresse IP.",
          "Si vous choisissez un fournisseur distant d’IA ou de médias, la politique indique que le texte, les prompts, l’audio ou les images de référence nécessaires à l’opération lui sont envoyés, et que sa propre politique de confidentialité s’applique.",
          "La politique indique que les réglages, dont les identifiants d’API, peuvent être stockés dans des fichiers de configuration non chiffrés. Le README précise qu’un jeton Hugging Face facultatif est enregistré dans config.json sans chiffrement.",
          "Quand des intégrations serveur ou MCP sont activées, la politique indique que les clients connectés peuvent demander des opérations et accéder aux résultats ; le README précise que MCP passe uniquement par stdio et que le service HTTP interne écoute par défaut sur 127.0.0.1.",
          "Le README indique que l’installeur et les exécutables du projet de la version 3.0.0 sont signés avec le certificat Certum de l’éditeur, que les anciens paquets non signés n’ont pas été signés après coup et qu’une signature valide ne garantit pas l’absence d’avertissements SmartScreen ou antivirus."
        ]
      },
      consent: {
        id: "consent",
        title: "Consentement et responsabilité",
        content: [
          "**Vous êtes responsable des textes que vous convertissez et des voix que vous utilisez ; il s’agit d’une information générale, pas d’un conseil juridique.**"
        ],
        items: [
          "Le clonage d’une voix exige un enregistrement de référence. N’utilisez que des voix de personnes qui ont donné leur accord, car une voix reconnaissable peut être protégée par les règles sur les droits de la personnalité ou la protection des données, selon le pays.",
          "Le README indique que F5-TTS Russian est réservé à un usage non commercial (CC BY-NC 4.0) et que le modèle préentraîné d’OmniVoice est sous licence CC BY-NC. Vérifiez la licence de chaque moteur et de chaque voix avant de vendre ou de monétiser de l’audio.",
          "Les textes importés peuvent être protégés par le droit d’auteur. Le README précise que l’import EPUB fonctionne avec des livres sans DRM.",
          "Selon la plateforme et le pays, l’audio ou la vidéo synthétique peut devoir être signalé comme tel ; vérifiez les règles là où vous publiez. Le README indique que les médias de storyboard générés par IA demandent toujours une relecture humaine."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Modifier le texte source puis continuer.** Changer le texte de l’étape 1 oblige à regénérer toute l’étape 2 ; corrigez un passage isolé dans Review.",
          "**Vendre l’audio sans vérifier la licence du modèle.** F5-TTS Russian est réservé à un usage non commercial.",
          "**Enregistrer un jeton sans précaution.** Un jeton Hugging Face est stocké non chiffré dans config.json.",
          "**Un moteur bloqué (signalements d’utilisateurs).** Les tickets ouverts [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) et [34](https://github.com/estebanstifli/LocalText2Voice/issues/34), sur la version 2.2.0, décrivent un Engine Host qui occupe le port 8765 et bloque la génération."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice face aux alternatives",
        content: [
          "Ces outils de synthèse vocale figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "LocalText2Voice",
            "À choisir si": "Vous voulez un outil Windows gratuit et open source pour de longs livres audio et podcasts",
            Prix: "Gratuit, selon l’éditeur"
          },
          {
            Outil: "[Voicebox](/fr/power-local-llm/voicebox-review)",
            "À choisir si": "Vous voulez clonage de voix, synthèse vocale et dictée dans une seule appli",
            Prix: "Gratuit"
          },
          {
            Outil: "[VoiceStudio](/fr/power-local-llm/voicestudio-review)",
            "À choisir si": "Vous voulez clonage, doublage et dictée avec un cœur gratuit et une version Pro payante",
            Prix: "Freemium"
          },
          {
            Outil: "[Piper TTS](/fr/power-local-llm/piper-tts-review)",
            "À choisir si": "Vous voulez un moteur vocal léger plutôt qu’une appli complète",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "LocalText2Voice est-elle gratuite ?",
            a: "Oui, selon l’éditeur. Le dépôt est sous licence MIT et la page produit présente l’appli comme gratuite et open source, sans abonnement pour les moteurs locaux. Les API cloud facultatives peuvent être payantes selon les tarifs de leurs fournisseurs."
          },
          {
            q: "LocalText2Voice fonctionne-t-elle hors ligne ?",
            a: "Selon l’éditeur, oui avec les moteurs locaux. La page produit indique qu’Internet n’est nécessaire que pour télécharger des modèles ou des voix ou pour utiliser une API cloud facultative, et la politique de confidentialité ajoute les recherches de mises à jour."
          },
          {
            q: "LocalText2Voice fonctionne-t-elle sur Mac ou Linux ?",
            a: "Le README indique que Linux fonctionne pour l’instant depuis les sources, documenté et testé par l’éditeur sur Arch/CachyOS avec KDE Plasma et Wayland, et que macOS n’est actuellement ni testé ni officiellement pris en charge. L’installeur vise Windows 10 et 11, en 64 bits."
          },
          {
            q: "LocalText2Voice peut-elle cloner des voix ?",
            a: "Oui, d’après le README : des moteurs comme Chatterbox, Qwen3 TTS Base, OmniVoice et IndexTTS-2.5 clonent une voix à partir d’un enregistrement de référence, et Qwen3 Base demande un enregistrement propre avec sa transcription exacte. Obtenez d’abord l’accord de la personne."
          },
          {
            q: "Quelles langues d’interface propose LocalText2Voice ?",
            a: "Le README liste onze langues d’interface : anglais, espagnol, français, allemand, italien, portugais, chinois simplifié, japonais, arabe, hindi et russe. Les langues des voix dépendent du moteur et de la voix ; le README ne donne pas de chiffre unique pour elles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "LocalText2Voice convient aux utilisateurs de Windows qui veulent un outil gratuit et open source pour transformer de longs textes en livres audio et en podcasts, avec des moteurs de synthèse vocale qui, selon l’éditeur, peuvent fonctionner hors ligne sur leur propre ordinateur.",
          "Prévoyez un installeur volumineux (environ 680 Mo), une installation depuis les sources sous Linux, pas de prise en charge de macOS et des licences de moteurs différentes, certaines non commerciales."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README et licence.",
          "[Version 3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3) : installeur, somme de contrôle et notes de version, lus le 1er janvier 2027.",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — traitement des données.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — signature et sommes de contrôle.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — historique des versions.",
          "[Page produit](https://andromedanova.com/localtext2voice.html) — fonctions, langues et FAQ."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-ja.webp",
    title: "LocalText2Voiceレビュー：オーディオブック向けの無料音声合成アプリ",
    seoTitle: "LocalText2Voice：無料の音声合成アプリ、MIT",
    intro: "開発者によれば、LocalText2Voiceは、Piper、Kokoro、Chatterboxなどの音声合成エンジンで長い文章をオーディオブックやポッドキャスト用音声に変える、無料のオープンソースWindowsアプリです。このレビューでは、機能、プライバシー上の限界、代替ツールを扱います。",
    metaDescription: "開発者によれば、LocalText2Voiceはオーディオブックやポッドキャストをつくる無料のWindowsアプリ（MIT）で、音声エンジンはオフラインで動作可能。機能と限界、出典。",
    twitterDescription: "LocalText2Voiceレビュー：開発者によれば、オーディオブックやポッドキャスト向けの無料オープンソースWindowsアプリ。ローカルエンジン、セグメント確認、任意のクラウドAPIに対応。",
    audience: "本や講座、台本を自分のPC上でオーディオブックやポッドキャスト用音声にしたいWindowsユーザーで、どの機能がネットワークを使うかを知りたい方向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "localtext2voice レビュー",
      "無料 オフライン 音声合成 アプリ windows",
      "オープンソース オーディオブック 作成",
      "音声合成 piper kokoro chatterbox デスクトップアプリ",
      "テキスト ポッドキャスト 音声 ローカル 変換"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**開発者によれば、LocalText2Voiceはローカルの音声合成エンジンで長い文章をオーディオブックに変え、生成した各セグメントをFaster Whisperで原文と照合できる、無料のオープンソースWindowsアプリです。** 任意のクラウドAPIと、ベータ版の動画ストーリーボード機能にも対応します。ソースコードはMITライセンスです。",
    quickAnswerTop: {
      ja: {
        question: "LocalText2Voiceはテキストをクラウドへ送りますか？",
        answer: "開発者によれば、ローカルエンジンでは送りません。READMEはローカルエンジンならテキストと生成した音声がPC内に残ると述べ、プライバシーポリシーはローカルエンジンを選んだ場合、生成と確認はコンピューター上で行われると述べています。クラウドのプロバイダーを選ぶと、ポリシーによればテキストがそのプロバイダーへ送られます。",
        bullets: [
          "リポジトリによれば、無料でMITライセンスです。",
          "Windows用インストーラー。Linuxはソースから。READMEによればmacOSは非対応です。",
          "確認した最新版は3.0.3で、2026年12月25日に公開されました。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "LocalText2Voiceの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "LocalText2Voiceでできること",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "動作環境",
        anchor: "requirements"
      },
      {
        label: "LocalText2Voiceでオーディオブックを作る手順",
        anchor: "setup"
      },
      {
        label: "エンジンと限界",
        anchor: "model-and-limits"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "プライバシーと限界",
        anchor: "privacy"
      },
      {
        label: "同意と責任",
        anchor: "consent"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "代替候補",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "開発者によれば、LocalText2Voiceは、音声合成エンジンで長い文章をオーディオブックやポッドキャスト用音声に変える、無料のオープンソースWindowsアプリです。"
          },
          {
            type: "plain-terms",
            text: "テキストを貼り付けるか取り込み、エンジンと声を選び、ナレーションをセグメントごとに生成して確認し、音声ファイルとして書き出します。BGMや字幕も任意で付けられます。"
          }
        ],
        items: [
          "ローカルエンジン：Piper、Kokoro、Chatterbox、Qwen3 TTS、OmniVoiceのほか、IndexTTS-2.5などの任意エンジン。開発者によればオフラインで動作します。",
          "任意のクラウドAPI：OpenAI TTS、ElevenLabs、Google Gemini TTS、Azure Speech。READMEによれば有料の場合があります。",
          "書き出し：M4B、MP3、M4A、Opus、FLAC、OGGに対応し、字幕とBGM付きのオーディオミックスも使えます。",
          "対応環境：Windows 10・11用インストーラー。Linuxはソースから実行。READMEによればmacOSは非対応です。",
          "確認した最新版は3.0.3で、2026年12月25日に公開されました。"
        ],
        callouts: [
          {
            type: "note",
            text: "資料に基づくレビューで、実機検証はしていません。情報はリポジトリ、リリースノート、プライバシーポリシーによります。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "LocalText2Voiceを入手する",
        content: [
          "**LocalText2Voiceは、公式製品ページがリンクするGitHubリポジトリのリリースページからインストールします。** 最新リリースにはWindows用インストーラーとチェックサムファイルが含まれます。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "製品ページ",
            "リンク": "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            "項目": "ダウンロード（Windows用インストーラー）",
            "リンク": "[LocalText2Voiceのリリース](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのLocalText2Voice](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー（英語）](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            "項目": "コード署名ポリシー",
            "リンク": "[コード署名ポリシー（英語）](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "READMEによれば、Linuxは現在ソースから実行する形で、macOSは未検証で公式には非対応です。3.0.3には約680 MBのWindowsインストーラーとSHA-256チェックサムのファイルがあります。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "LocalText2Voice"
        ],
        rows: [
          {
            "項目": "バージョン",
            LocalText2Voice: "3.0.3"
          },
          {
            "項目": "公開日",
            LocalText2Voice: "2026年12月25日"
          },
          {
            "項目": "最終コミット",
            LocalText2Voice: "2026年12月25日"
          },
          {
            "項目": "ライセンス",
            LocalText2Voice: "MIT。エンジンは各自のライセンス"
          },
          {
            "項目": "対応環境",
            LocalText2Voice: "Windows。Linuxはソースから"
          },
          {
            "項目": "処理",
            LocalText2Voice: "ローカルエンジンまたはクラウドAPI（開発者）"
          },
          {
            "項目": "価格",
            LocalText2Voice: "無料（開発者による）"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "LocalText2Voiceでできること",
        content: [
          "**READMEによれば、LocalText2Voiceは長尺ナレーション向けの制作ツールです。テキストを取り込むか書き、音声をセグメントごとに生成し、結果を確認して音声を書き出します。** TXT、Markdown、DOCX、DRMなしのEPUBを取り込み、章を検出して、エンジンが処理できる長さにテキストを分割します。",
          "マークアップ言語で、声、言語、間、速度、音量をテキスト内で指定できます。任意のFaster Whisperによる確認では、生成した各セグメントを元のテキストと比べ、質の低いものを再生成できます。READMEによれば、字幕（SRTとカラオケ風ASS）や、BGM、フェード、ダッキングを備えたオーディオミックスページも含まれます。",
          "READMEには、Claude Desktop、Codex、ChatGPT Desktopなどのクライアント向けにstdioで動くローカルMCPサーバーと、ベータ版のVideo Storyboard機能も挙げられています。後者はシーンを計画し、画像・動画プロバイダーやComfyUIを使ってナレーションからMP4を作ります。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作環境",
        content: [
          "**[README](https://github.com/estebanstifli/LocalText2Voice#readme)は3つのハードウェア構成を目安として示しています（厳密な下限ではありません）。**"
        ],
        items: [
          "**基本：**64ビット4コアCPU、メモリ8 GB、空き5 GB、専用GPU不要。編集、クラウドAPI、軽いローカル生成向け。",
          "**推奨：**6コアCPU、メモリ16 GB、空き20〜30 GBのSSD、VRAM 8 GBのNVIDIA GPU。",
          "**高性能：**8コアCPU、メモリ32 GB、空き50 GB、VRAM 12 GB以上のNVIDIA RTX GPU。",
          "**OS：**Windows 10/11の64ビット。LinuxではPython 3.10以降とFFmpegが必要です。"
        ]
      },
      setup: {
        id: "setup",
        title: "LocalText2Voiceでオーディオブックを作る手順",
        content: [
          "**[README](https://github.com/estebanstifli/LocalText2Voice#readme)のWindows向け手順です。**"
        ],
        numberedItems: [
          "[最新リリース](https://github.com/estebanstifli/LocalText2Voice/releases/latest)からLocalText2Voice-Setup.exeを入手して実行します。",
          "アプリのフォルダーと大きなAIファイルの保存先を選びます。",
          "構成を選びます：CPU light（Piper）またはPowerful GPU（OmniVoiceとFaster Whisper）。",
          "Settings > TTS Enginesでエンジンを選ぶか導入します。Piperでは声をダウンロードします。",
          "本文を貼り付けるか読み込み、Generate Audioを押します。",
          "Whisperの確認が有効ならセグメントを見直し、ポッドキャスト版はAudio Mixで作ります。"
        ]
      },
      details: {
        id: "model-and-limits",
        title: "エンジンと限界",
        content: [
          "**LocalText2Voiceは多数のエンジンを備え、必要に応じてインストールします。** READMEによれば、大きなモデルとそのPython依存関係はセットアップ後にダウンロードされ、各エンジンとモデルには独自のライセンスがあります。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        rows: [
          {
            "項目": "ローカルエンジン",
            "プロジェクトの説明": "Piper、Kokoro、Chatterbox、Qwen3 TTS、OmniVoice",
            "限界": "ほかに任意（IndexTTS-2.5、audio.cppモデル）"
          },
          {
            "項目": "クラウドAPI",
            "プロジェクトの説明": "OpenAI TTS、ElevenLabs、Google Gemini TTS、Azure Speech",
            "限界": "任意。各社の料金と規約が適用"
          },
          {
            "項目": "出力",
            "プロジェクトの説明": "M4B、MP3、M4A、Opus、FLAC、OGG",
            "限界": "未完成の音声は書き出せない"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "基本構成：4コア、RAM 8 GB、ディスク5 GB",
            "限界": "重いエンジンはNVIDIA CUDA推奨"
          },
          {
            "項目": "ライセンス",
            "プロジェクトの説明": "アプリはMIT。エンジンとモデルは様々",
            "限界": "一部は非商用（CC BY-NC）"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "画面は11言語（README）",
            "限界": "声の言語はエンジン次第"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**書籍ファイルからオーディオブック。** DRMのないEPUB、DOCX、Markdown、TXTを読み込み、章付きのM4Bで書き出します。",
          "**複数の声。** `{{voice \"...\"}}`や`{{pause 700ms}}`などの記法で話者を切り替え、間を入れます。",
          "**ポッドキャスト編集。** 音声を作り直さずに、フェードやダッキング付きでBGMを加えます。",
          "**CosyVoice3で声をクローン。** 3.0.3でaudio.cpp経由で追加。参照WAVが必要で、モデルは約2.26 GBです。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと限界",
        content: [
          "**プライバシーポリシーによれば、ローカルエンジンを選んだ場合、生成と確認はコンピューター上で行われます。例外はダウンロード、更新確認、クラウドのプロバイダー、MCPクライアントです。**これはポリシーを読んだ内容で、通信を監視した結果ではありません。"
        ],
        items: [
          "READMEは、ローカルエンジンならテキストと生成した音声がPC内に残ると述べています。プライバシーポリシーは、ローカルエンジンを選んだ場合、生成と確認はコンピューター上で行われると述べています。",
          "ポリシーによれば、アプリはモデル、依存ファイル、音声サンプルのダウンロード、更新の確認（自動で行われる場合があります）、オンラインサービスへの接続にインターネットを使い、これらのサービスはIPアドレスなどの技術情報を受け取る場合があります。",
          "外部のAIまたはメディアのプロバイダーを選ぶと、ポリシーによれば、その処理に必要なテキスト、プロンプト、音声、参照画像がそのプロバイダーへ送られ、そのプロバイダー自身のプライバシーポリシーが適用されます。",
          "ポリシーによれば、APIの認証情報を含む設定は暗号化されていない設定ファイルに保存される場合があります。READMEによれば、任意のHugging Faceトークンはconfig.jsonに保存され、暗号化されません。",
          "サーバーまたはMCP連携を有効にすると、ポリシーによれば、接続したクライアントは操作を要求し結果にアクセスできます。READMEによれば、MCPはstdioのみで動作し、内部のHTTPサービスは既定で127.0.0.1にバインドされます。",
          "READMEによれば、3.0.0のインストーラーとプロジェクトの実行ファイルは開発者のCertum証明書で署名されており、それ以前の未署名パッケージはさかのぼって署名されておらず、有効な署名があってもSmartScreenやウイルス対策ソフトの警告が出ないとは限りません。"
        ]
      },
      consent: {
        id: "consent",
        title: "同意と責任",
        content: [
          "**変換するテキストと使う声の責任は利用者にあります。これは一般的な情報であり、法的助言ではありません。**"
        ],
        items: [
          "声のクローンには参照音声が必要です。国によっては、特定できる声が人格権や個人データ保護の規則で保護される場合があるため、同意した人の声だけを使ってください。",
          "READMEによれば、F5-TTS Russianは非商用限定（CC BY-NC 4.0）で、OmniVoiceの学習済みモデルはCC BY-NCです。音声を販売したり収益化したりする前に、各エンジンと声のライセンスを確認してください。",
          "取り込むテキストは著作権で保護されている場合があります。READMEによれば、EPUBの取り込みはDRMなしの本が対象です。",
          "プラットフォームや国によっては、合成音声や合成動画の表示が必要になる場合があります。公開先のルールを確認してください。READMEによれば、AIが生成したストーリーボードの素材には人による確認が引き続き必要です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**原文を直してから続きを生成する。** ステージ1の文章を変えるとステージ2は全部作り直しになります。部分の修正はReviewで行います。",
          "**モデルのライセンスを確認せず音声を販売する。** F5-TTS Russianは非商用に限られます。",
          "**トークンを無造作に保存する。** Hugging Faceのトークンはconfig.jsonに暗号化されずに保存されます。",
          "**エンジンホストが固まる（利用者の報告）。** 2.2.0についての未解決の報告[29](https://github.com/estebanstifli/LocalText2Voice/issues/29)と[34](https://github.com/estebanstifli/LocalText2Voice/issues/34)は、Engine Hostがポート8765を占有して生成できなくなる状況を述べています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voiceと代替ツールの比較",
        content: [
          "次の音声合成ツールもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        rows: [
          {
            "ツール": "LocalText2Voice",
            "選ぶ場面": "長いオーディオブックやポッドキャスト向けの無料オープンソースWindowsツールがほしい",
            "価格": "無料（開発者による）"
          },
          {
            "ツール": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "選ぶ場面": "声のクローン、音声合成、音声入力を1つのアプリで使いたい",
            "価格": "無料"
          },
          {
            "ツール": "[VoiceStudio](/ja/power-local-llm/voicestudio-review)",
            "選ぶ場面": "無料のコアと有料Pro版で、クローン、吹き替え、音声入力を使いたい",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[Piper TTS](/ja/power-local-llm/piper-tts-review)",
            "選ぶ場面": "フルアプリより軽量な音声エンジンがほしい",
            "価格": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "LocalText2Voiceは無料ですか？",
            a: "開発者によれば無料です。リポジトリはMITライセンスで、製品ページはローカルエンジンにサブスクリプションなしの無料のオープンソースアプリとしています。任意のクラウドAPIは、各プロバイダーの料金体系により有料の場合があります。"
          },
          {
            q: "LocalText2Voiceはオフラインで使えますか？",
            a: "開発者によれば、ローカルエンジンなら使えます。製品ページは、インターネットが必要なのはモデルや声のダウンロード、または任意のクラウドAPIを使うときだけとしており、プライバシーポリシーは更新確認を加えています。"
          },
          {
            q: "LocalText2VoiceはMacやLinuxで動きますか？",
            a: "READMEによれば、Linuxは現在ソースから実行する形で、開発者がArch/CachyOS上のKDE PlasmaとWaylandで手順を整え検証しています。macOSは現在未検証で公式には非対応です。インストーラーは64ビットのWindows 10・11向けです。"
          },
          {
            q: "LocalText2Voiceは声をクローンできますか？",
            a: "READMEによれば可能です。Chatterbox、Qwen3 TTS Base、OmniVoice、IndexTTS-2.5などのエンジンが参照音声から声をクローンし、Qwen3 Baseはクリーンな録音とその正確な書き起こしを求めます。先に本人の同意を得てください。"
          },
          {
            q: "LocalText2Voiceの画面は日本語に対応していますか？",
            a: "READMEは11の画面言語を挙げています。英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、簡体字中国語、日本語、アラビア語、ヒンディー語、ロシア語です。声の言語はエンジンと声によって異なり、READMEは声の言語数を1つの数字では示していません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "LocalText2Voiceは、長い文章をオーディオブックやポッドキャストにするための無料のオープンソースツールを求めるWindowsユーザーに向いています。開発者によれば、音声合成エンジンは自分のコンピューター上でオフラインでも動作しうるとのことです。",
          "インストーラーが大きいこと（約680 MB）、Linuxはソースからの構築が必要でmacOSは非対応であること、エンジンのライセンスが異なり一部は非商用であることを見込んでください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — READMEとライセンス。",
          "[バージョン3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3)：インストーラー、チェックサム、リリースノート（2027年1月1日確認）。",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — データの取り扱い。",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — 署名とチェックサム。",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — リリース履歴。",
          "[製品ページ](https://andromedanova.com/localtext2voice.html) — 機能、言語、FAQ。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールの並列比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-zh.webp",
    title: "LocalText2Voice 评测：免费文字转语音，制作有声书",
    seoTitle: "LocalText2Voice 评测：免费有声书制作应用，MIT",
    intro: "据开发者称，LocalText2Voice 是一款免费开源的 Windows 应用，用 Piper、Kokoro、Chatterbox 等语音合成引擎把长文本制作成有声书和播客音频。本评测涵盖功能、隐私限制和替代方案。",
    metaDescription: "据开发者称，LocalText2Voice 是用于制作有声书和播客的免费 MIT 许可 Windows 应用，语音引擎可离线运行。功能、限制与来源。",
    twitterDescription: "LocalText2Voice 评测：据开发者称，这是制作有声书和播客的免费开源 Windows 应用，支持本地引擎、分段核对和可选云端 API。",
    audience: "希望在自己电脑上把书籍、课程或脚本制作成有声书和播客音频的 Windows 用户，以及想了解哪些选项会联网的人。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "localtext2voice 评测",
      "免费 离线 文字转语音 应用 windows",
      "开源 有声书 生成器",
      "文字转语音 piper kokoro chatterbox 桌面应用",
      "本地把文本转成播客音频"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据开发者称，LocalText2Voice 是一款免费开源的 Windows 应用，用本地语音合成引擎把长文本制作成有声书，并可用 Faster Whisper 将每个生成片段与原文核对。** 它还支持可选的云端 API 和处于测试阶段的视频分镜功能。源代码采用 MIT 许可。",
    quickAnswerTop: {
      zh: {
        question: "LocalText2Voice 会把我的文本发送到云端吗？",
        answer: "据开发者称，使用本地引擎时不会。README 说本地引擎会把文本和生成的音频保留在你的电脑上，隐私政策说选择本地引擎时，生成和检查都在电脑上进行。如果你选择云端服务商，政策称文本会发送给该服务商。",
        bullets: [
          "据代码仓库，免费且采用 MIT 许可。",
          "提供 Windows 安装程序；Linux 需从源码运行；据 README，不支持 macOS。",
          "已核对的最新版本：3.0.3，发布于 2026 年 12 月 25 日。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 LocalText2Voice",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "LocalText2Voice 能做什么",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "用 LocalText2Voice 制作有声书",
        anchor: "setup"
      },
      {
        label: "引擎与限制",
        anchor: "model-and-limits"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同意与责任",
        anchor: "consent"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类工具",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "据开发者称，LocalText2Voice 是一款免费开源的 Windows 应用，用语音合成引擎把长文本制作成有声书和播客音频。"
          },
          {
            type: "plain-terms",
            text: "你粘贴或导入文本，选择引擎和声音，按片段生成旁白，检查后导出为音频文件，还可以选择加入背景音乐和字幕。"
          }
        ],
        items: [
          "本地引擎：Piper、Kokoro、Chatterbox、Qwen3 TTS 和 OmniVoice，以及 IndexTTS-2.5 等可选引擎；开发者称它们可离线运行。",
          "可选云端 API：OpenAI TTS、ElevenLabs、Google Gemini TTS 和 Azure Speech；据 README，这些可能收费。",
          "导出：M4B、MP3、M4A、Opus、FLAC 或 OGG，支持字幕和带背景音乐的混音。",
          "平台：Windows 10 和 11 安装程序；Linux 从源码运行；据 README，不支持 macOS。",
          "已核对的最新版本：3.0.3，发布于 2026 年 12 月 25 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测基于公开资料，未经实际操作测试：信息来自代码仓库、发布说明和隐私政策。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 LocalText2Voice",
        content: [
          "**请从 GitHub 仓库的发布页安装 LocalText2Voice，官方产品页链接到这里。** 最新版本附有 Windows 安装程序和校验和文件。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "产品页",
            "链接": "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            "项目": "下载（Windows 安装程序）",
            "链接": "[LocalText2Voice 发布页](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策（英文）](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            "项目": "代码签名政策",
            "链接": "[代码签名政策（英文）](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "README 称，Linux 目前从源码运行，macOS 未经测试，也不受官方支持。3.0.3 版提供约 680 MB 的 Windows 安装程序和 SHA-256 校验文件。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "LocalText2Voice"
        ],
        rows: [
          {
            "属性": "版本",
            LocalText2Voice: "3.0.3"
          },
          {
            "属性": "发布日期",
            LocalText2Voice: "2026 年 12 月 25 日"
          },
          {
            "属性": "最近提交",
            LocalText2Voice: "2026 年 12 月 25 日"
          },
          {
            "属性": "许可",
            LocalText2Voice: "MIT；引擎各有许可"
          },
          {
            "属性": "平台",
            LocalText2Voice: "Windows；Linux 从源码运行"
          },
          {
            "属性": "处理方式",
            LocalText2Voice: "本地引擎或云端 API（开发者称）"
          },
          {
            "属性": "价格",
            LocalText2Voice: "免费（据开发者）"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "LocalText2Voice 能做什么",
        content: [
          "**据 README，LocalText2Voice 是面向长篇旁白的制作工具：导入或撰写文本，按片段生成语音，检查结果后导出音频。** 它可导入 TXT、Markdown、DOCX 和无 DRM 的 EPUB 文件，识别章节，并把文本切成引擎能处理的片段。",
          "标记语言可在文本中设定声音、语言、停顿、语速和音量。可选的 Faster Whisper 检查会把每个生成片段与原文比对，并可重试质量较差的片段。据 README，还包括字幕（SRT 和卡拉 OK 式 ASS）以及带背景音乐、淡入淡出和闪避的混音页面。",
          "README 还提到一个通过 stdio 运行的本地 MCP 服务器，可供 Claude Desktop、Codex 和 ChatGPT Desktop 等客户端使用，以及标为测试版的 Video Storyboard 功能，它会规划场景，并借助图像和视频服务商或 ComfyUI，根据旁白渲染 MP4。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**[README](https://github.com/estebanstifli/LocalText2Voice#readme) 给出三档硬件配置，仅供参考，并非硬性下限。**"
        ],
        items: [
          "**基础：**64 位 4 核 CPU、8 GB 内存、5 GB 磁盘，无需独立显卡；适合编辑、云端 API 和轻量本地生成。",
          "**推荐：**6 核 CPU、16 GB 内存、20–30 GB 可用 SSD 空间、8 GB 显存的 NVIDIA 显卡。",
          "**高性能：**8 核 CPU、32 GB 内存、50 GB 可用空间、12 GB 以上显存的 NVIDIA RTX 显卡。",
          "**系统：**64 位 Windows 10 或 11；Linux 需 Python 3.10 及以上和 FFmpeg。"
        ]
      },
      setup: {
        id: "setup",
        title: "用 LocalText2Voice 制作有声书",
        content: [
          "**以下步骤来自 [README](https://github.com/estebanstifli/LocalText2Voice#readme) 的 Windows 部分。**"
        ],
        numberedItems: [
          "从[最新发布页](https://github.com/estebanstifli/LocalText2Voice/releases/latest)下载 LocalText2Voice-Setup.exe 并运行。",
          "选择应用目录和大型 AI 文件的存放位置。",
          "选择配置：CPU light（Piper）或 Powerful GPU（OmniVoice 和 Faster Whisper）。",
          "在 Settings > TTS Engines 中选择或安装引擎；使用 Piper 时下载一个声音。",
          "粘贴或导入文本，点击 Generate Audio。",
          "如启用了 Whisper 核对，先检查片段，再用 Audio Mix 制作播客版本。"
        ]
      },
      details: {
        id: "model-and-limits",
        title: "引擎与限制",
        content: [
          "**LocalText2Voice 提供多种引擎，并按需安装。** 据 README，大型模型及其 Python 依赖在设置之后下载，每个引擎和模型都有各自的许可。"
        ],
        columns: [
          "项目",
          "项目方的说法",
          "限制"
        ],
        rows: [
          {
            "项目": "本地引擎",
            "项目方的说法": "Piper、Kokoro、Chatterbox、Qwen3 TTS、OmniVoice",
            "限制": "另有可选（IndexTTS-2.5、audio.cpp 模型）"
          },
          {
            "项目": "云端 API",
            "项目方的说法": "OpenAI TTS、ElevenLabs、Google Gemini TTS、Azure Speech",
            "限制": "可选；适用服务商自己的价格和条款"
          },
          {
            "项目": "输出",
            "项目方的说法": "M4B、MP3、M4A、Opus、FLAC、OGG",
            "限制": "不完整的音频无法导出"
          },
          {
            "项目": "硬件",
            "项目方的说法": "基础配置：4 核、8 GB 内存、5 GB 磁盘",
            "限制": "大型引擎建议使用 NVIDIA CUDA"
          },
          {
            "项目": "许可",
            "项目方的说法": "应用为 MIT；引擎和模型各不相同",
            "限制": "部分为非商用（CC BY-NC）"
          },
          {
            "项目": "语言",
            "项目方的说法": "界面支持 11 种语言（README）",
            "限制": "声音语言取决于引擎"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**用书籍文件做有声书。** 导入无 DRM 的 EPUB、DOCX、Markdown 或 TXT，导出带章节的 M4B。",
          "**多个声音。** 用 `{{voice \"...\"}}`、`{{pause 700ms}}` 等标记切换说话人并插入停顿。",
          "**播客混音。** 无需重新生成语音即可加入带淡入淡出和闪避的背景音乐。",
          "**用 CosyVoice3 克隆声音。** 3.0.3 起通过 audio.cpp 提供；需要参考 WAV，模型下载约 2.26 GB。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据隐私政策，选择本地引擎时，生成和检查在电脑上进行；例外是下载、检查更新、云端服务商和 MCP 客户端。**以上来自对政策的阅读，而非对网络流量的监测。"
        ],
        items: [
          "README 称，使用本地引擎时，你的文本和生成的音频保留在你的电脑上。隐私政策称，选择本地引擎时，生成和检查在电脑上进行。",
          "政策称，应用会联网下载模型、依赖项和声音样本，检查更新（可能自动运行），并访问在线服务；这些服务可能收到你的 IP 地址等技术信息。",
          "如果你选择远程 AI 或媒体服务商，政策称该操作所需的文本、提示词、音频或参考图像会发送给该服务商，并适用其自身的隐私政策。",
          "政策称，包括 API 凭据在内的设置可能保存在未加密的配置文件中。README 称，可选的 Hugging Face 令牌保存在 config.json 中，未加密。",
          "启用服务器或 MCP 集成后，政策称已连接的客户端可以请求操作并访问结果；README 称 MCP 仅通过 stdio 运行，内部 HTTP 服务默认绑定到 127.0.0.1。",
          "README 称，3.0.0 的安装程序和项目可执行文件已用开发者的 Certum 证书签名，更早的未签名安装包没有补签，而且有效签名并不保证不会出现 SmartScreen 或杀毒软件警告。"
        ]
      },
      consent: {
        id: "consent",
        title: "同意与责任",
        content: [
          "**你对自己转换的文本和使用的声音负责；以下是一般信息，不构成法律意见。**"
        ],
        items: [
          "克隆声音需要参考录音。请只使用已同意者的声音，因为在某些国家，可识别的声音可能受人格权或数据保护规则保护。",
          "README 称，F5-TTS Russian 仅限非商业用途（CC BY-NC 4.0），OmniVoice 的预训练模型采用 CC BY-NC 许可。出售或变现音频之前，请检查每个引擎和声音的许可。",
          "导入的文本可能受版权保护。README 称，EPUB 导入适用于无 DRM 的书籍。",
          "视平台和国家而定，合成音频或视频可能需要标注；请查看你发布所在地的规则。README 称，AI 生成的分镜素材仍需人工审核。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**改了原文后直接继续生成。** 修改第 1 阶段文本需要重新生成整个第 2 阶段；个别段落请在 Review 中修改。",
          "**不查模型许可就出售音频。** F5-TTS Russian 仅限非商业用途。",
          "**随意保存令牌。** Hugging Face 令牌以未加密形式存放在 config.json 中。",
          "**引擎进程卡住（用户反馈）。** 针对 2.2.0 版的未解决问题 [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) 和 [34](https://github.com/estebanstifli/LocalText2Voice/issues/34) 称，Engine Host 占用端口 8765，导致无法生成。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice 与替代方案",
        content: [
          "以下文字转语音工具也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合选择的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "LocalText2Voice",
            "适合选择的情况": "想要免费开源的 Windows 工具来制作长篇有声书和播客",
            "价格": "免费（据开发者）"
          },
          {
            "工具": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "适合选择的情况": "想在一个应用里完成声音克隆、文字转语音和听写",
            "价格": "免费"
          },
          {
            "工具": "[VoiceStudio](/zh/power-local-llm/voicestudio-review)",
            "适合选择的情况": "想要克隆、配音和听写，核心免费并有付费 Pro 版",
            "价格": "免费增值"
          },
          {
            "工具": "[Piper TTS](/zh/power-local-llm/piper-tts-review)",
            "适合选择的情况": "想要轻量的语音引擎，而不是完整应用",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "LocalText2Voice 免费吗？",
            a: "据开发者称，免费。代码仓库采用 MIT 许可，产品页称该应用免费开源，本地引擎无需订阅。可选的云端 API 可能按其服务商自己的定价收费。"
          },
          {
            q: "LocalText2Voice 能离线使用吗？",
            a: "据开发者称，使用本地引擎可以。产品页称只有下载模型或声音，或使用可选云端 API 时才需要联网，隐私政策还提到检查更新。"
          },
          {
            q: "LocalText2Voice 能在 Mac 或 Linux 上运行吗？",
            a: "README 称，Linux 目前从源码运行，开发者在 Arch/CachyOS（KDE Plasma 和 Wayland）上整理并测试过；macOS 目前未经测试，也不受官方支持。安装程序面向 64 位的 Windows 10 和 11。"
          },
          {
            q: "LocalText2Voice 能克隆声音吗？",
            a: "据 README，可以：Chatterbox、Qwen3 TTS Base、OmniVoice 和 IndexTTS-2.5 等引擎可根据参考录音克隆声音，Qwen3 Base 要求提供干净的录音及其准确文字稿。请先取得说话人的同意。"
          },
          {
            q: "LocalText2Voice 提供哪些界面语言？",
            a: "README 列出 11 种界面语言：英语、西班牙语、法语、德语、意大利语、葡萄牙语、简体中文、日语、阿拉伯语、印地语和俄语。声音语言取决于引擎和声音；README 没有给出统一的声音语言数量。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "LocalText2Voice 适合想用免费开源工具把长文本制作成有声书和播客的 Windows 用户；据开发者称，其语音合成引擎可在自己的电脑上离线运行。",
          "请预估到：安装程序较大（约 680 MB），Linux 需从源码配置且不支持 macOS，各引擎许可不同，部分为非商用。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README 和许可。",
          "[3.0.3 版本](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3)：安装程序、校验文件和发布说明（2027 年 1 月 1 日读取）。",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — 数据处理。",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — 签名和校验和。",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — 版本历史。",
          "[产品页](https://andromedanova.com/localtext2voice.html) — 功能、语言和常见问题。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-pt.webp",
    title: "Análise do LocalText2Voice: crie audiolivros grátis",
    seoTitle: "Análise do LocalText2Voice: crie audiolivros grátis",
    intro: "Segundo o desenvolvedor, o LocalText2Voice é um app gratuito e de código aberto para Windows que transforma textos longos em audiolivros e áudio de podcast com motores de texto para voz como Piper, Kokoro e Chatterbox. Esta análise cobre recursos, limites de privacidade e alternativas.",
    metaDescription: "Segundo o desenvolvedor, o LocalText2Voice é um app gratuito para Windows (MIT) para audiolivros e podcasts; os motores podem rodar offline. Fontes.",
    twitterDescription: "Análise do LocalText2Voice: segundo o desenvolvedor, app gratuito e de código aberto para Windows para audiolivros e podcasts, com motores locais, revisão por segmento e APIs opcionais.",
    audience: "Usuários de Windows que querem transformar livros, aulas ou roteiros em audiolivros e áudio de podcast no próprio computador e saber quais opções usam a rede.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "análise localtext2voice",
      "app gratuito de texto para voz offline windows",
      "gerador de audiolivros de código aberto",
      "texto para voz piper kokoro chatterbox app de desktop",
      "transformar texto em áudio de podcast localmente"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o desenvolvedor, o LocalText2Voice é um app gratuito e de código aberto para Windows que transforma textos longos em audiolivros com motores locais de texto para voz e pode comparar cada segmento gerado com o seu texto usando o Faster Whisper.** Ele também aceita APIs na nuvem opcionais e um recurso de storyboard de vídeo em beta. O código-fonte tem licença MIT.",
    quickAnswerTop: {
      pt: {
        question: "O LocalText2Voice envia meu texto para a nuvem?",
        answer: "Com motores locais, não, segundo o desenvolvedor. O README diz que os motores locais mantêm textos e áudio gerado no seu PC, e a política de privacidade diz que a geração e a revisão acontecem no computador quando motores locais são escolhidos. Se você escolher um provedor na nuvem, a política diz que o texto é enviado a esse provedor.",
        bullets: [
          "Gratuito e com licença MIT, segundo o repositório.",
          "Instalador para Windows; Linux a partir do código-fonte; sem suporte a macOS, segundo o README.",
          "Última versão conferida: 3.0.3, publicada em 25 de dezembro de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o LocalText2Voice",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o LocalText2Voice faz",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como criar um audiolivro com o LocalText2Voice",
        anchor: "setup"
      },
      {
        label: "Motores e limites",
        anchor: "model-and-limits"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Consentimento e responsabilidade",
        anchor: "consent"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Segundo o desenvolvedor, o LocalText2Voice é um app gratuito e de código aberto para Windows que transforma textos longos em audiolivros e áudio de podcast com motores de texto para voz."
          },
          {
            type: "plain-terms",
            text: "Você cola ou importa um texto, escolhe um motor e uma voz, gera a narração segmento por segmento, revisa e exporta como arquivo de áudio, com música de fundo e legendas se quiser."
          }
        ],
        items: [
          "Motores locais: Piper, Kokoro, Chatterbox, Qwen3 TTS e OmniVoice, além de opcionais como IndexTTS-2.5; o desenvolvedor diz que podem rodar offline.",
          "APIs na nuvem opcionais: OpenAI TTS, ElevenLabs, Google Gemini TTS e Azure Speech, que podem ser pagas, segundo o README.",
          "Exportação: M4B, MP3, M4A, Opus, FLAC ou OGG, com legendas e uma mixagem de áudio com música de fundo.",
          "Plataforma: instalador para Windows 10 e 11; o Linux roda a partir do código-fonte; o macOS não é suportado, segundo o README.",
          "Última versão conferida: 3.0.3, publicada em 25 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Análise baseada em fontes, sem teste prático: as informações vêm do repositório, das notas de versão e da política de privacidade."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o LocalText2Voice",
        content: [
          "**Instale o LocalText2Voice pela página de versões do repositório no GitHub, para a qual a página oficial do produto aponta.** A versão mais recente traz um instalador para Windows e um arquivo de checksum."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Página do produto",
            Link: "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            Item: "Downloads (instalador para Windows)",
            Link: "[Versões do LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[LocalText2Voice no GitHub](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade (em inglês)](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            Item: "Política de assinatura de código",
            Link: "[Política de assinatura de código (em inglês)](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "O README diz que o Linux roda por enquanto a partir do código-fonte e que o macOS não é testado nem oficialmente suportado. A versão 3.0.3 traz um instalador para Windows de cerca de 680 MB e um arquivo de soma SHA-256."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "LocalText2Voice"
        ],
        rows: [
          {
            Atributo: "Versão",
            LocalText2Voice: "3.0.3"
          },
          {
            Atributo: "Publicada",
            LocalText2Voice: "25 de dezembro de 2026"
          },
          {
            Atributo: "Último commit",
            LocalText2Voice: "25 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            LocalText2Voice: "MIT; motores têm a sua própria"
          },
          {
            Atributo: "Plataforma",
            LocalText2Voice: "Windows; Linux a partir do código-fonte"
          },
          {
            Atributo: "Processamento",
            LocalText2Voice: "Motores locais ou APIs na nuvem (autor)"
          },
          {
            Atributo: "Preço",
            LocalText2Voice: "Grátis, segundo o desenvolvedor"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "O que o LocalText2Voice faz",
        content: [
          "**Segundo o README, o LocalText2Voice é uma ferramenta de produção de narrações longas: você importa ou escreve um texto, gera a voz segmento por segmento, revisa o resultado e exporta o áudio.** Ele importa arquivos TXT, Markdown, DOCX e EPUB sem DRM, detecta capítulos e divide o texto em trechos que os motores conseguem processar.",
          "Uma linguagem de marcação define voz, idioma, pausas, velocidade e volume dentro do texto. A revisão opcional com Faster Whisper compara cada segmento gerado com o texto original e pode refazer os fracos. Segundo o README, estão incluídas legendas (SRT e ASS estilo karaokê) e uma página de mixagem de áudio com música de fundo, fades e ducking.",
          "Entre os extras citados no README estão um servidor MCP local via stdio para clientes como Claude Desktop, Codex e ChatGPT Desktop e um recurso Video Storyboard, marcado como beta, que planeja cenas e renderiza um MP4 a partir da narração com provedores de imagem e vídeo ou ComfyUI."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**O [README](https://github.com/estebanstifli/LocalText2Voice#readme) traz três perfis de hardware como orientação, não limites rígidos.**"
        ],
        items: [
          "**Básico:** CPU de 64 bits com 4 núcleos, 8 GB de RAM e 5 GB de disco, sem GPU dedicada; para edição, APIs na nuvem e geração local leve.",
          "**Recomendado:** CPU de 6 núcleos, 16 GB de RAM, SSD com 20 a 30 GB livres e GPU NVIDIA com 8 GB de VRAM.",
          "**Alto desempenho:** CPU de 8 núcleos, 32 GB de RAM, 50 GB livres e GPU NVIDIA RTX com 12 GB de VRAM ou mais.",
          "**Sistema:** Windows 10 ou 11 de 64 bits; no Linux, Python 3.10 ou superior e FFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "Como criar um audiolivro com o LocalText2Voice",
        content: [
          "**Passos do [README](https://github.com/estebanstifli/LocalText2Voice#readme) para Windows.**"
        ],
        numberedItems: [
          "Baixe o LocalText2Voice-Setup.exe da [versão mais recente](https://github.com/estebanstifli/LocalText2Voice/releases/latest) e execute-o.",
          "Escolha a pasta do app e onde guardar os arquivos grandes de IA.",
          "Escolha um perfil: CPU light (Piper) ou Powerful GPU (OmniVoice e Faster Whisper).",
          "Escolha ou instale um motor em Settings > TTS Engines; no Piper, baixe uma voz.",
          "Cole ou importe o texto e clique em Generate Audio.",
          "Revise os segmentos se a revisão com Whisper estiver ativa e abra o Audio Mix para uma versão podcast."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Motores e limites",
        content: [
          "**O LocalText2Voice oferece muitos motores e os instala sob demanda.** Segundo o README, modelos pesados e suas dependências de Python são baixados depois da configuração, e cada motor e modelo tem sua própria licença."
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Motores locais",
            "Segundo o projeto": "Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice",
            Limite: "Há mais opcionais (IndexTTS-2.5, modelos audio.cpp)"
          },
          {
            Item: "APIs na nuvem",
            "Segundo o projeto": "OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech",
            Limite: "Opcional; valem preços e termos do provedor"
          },
          {
            Item: "Saída",
            "Segundo o projeto": "M4B, MP3, M4A, Opus, FLAC, OGG",
            Limite: "Áudio incompleto não pode ser exportado"
          },
          {
            Item: "Hardware",
            "Segundo o projeto": "Perfil básico: 4 núcleos, 8 GB de RAM, 5 GB de disco",
            Limite: "NVIDIA CUDA recomendada para motores pesados"
          },
          {
            Item: "Licenças",
            "Segundo o projeto": "App sob MIT; motores e modelos variam",
            Limite: "Algumas não comerciais (CC BY-NC)"
          },
          {
            Item: "Idiomas",
            "Segundo o projeto": "Interface em onze idiomas (README)",
            Limite: "Idiomas das vozes dependem do motor"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Audiolivro a partir de um arquivo.** Importe um EPUB sem DRM, DOCX, Markdown ou TXT e exporte em M4B com capítulos.",
          "**Várias vozes.** Marcações como `{{voice \"...\"}}` e `{{pause 700ms}}` trocam o locutor e inserem pausas.",
          "**Mix de podcast.** Adicione música com fade e atenuação sem gerar a fala de novo.",
          "**Clonagem com CosyVoice3.** Novidade da 3.0.3 via audio.cpp; exige um WAV de referência, e o modelo tem cerca de 2,26 GB."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo a política de privacidade, a geração e a revisão acontecem no computador quando motores locais são escolhidos; as exceções são downloads, verificações de atualização, provedores na nuvem e clientes MCP.** Isso vem da leitura da política, não do monitoramento do tráfego de rede."
        ],
        items: [
          "O README diz que, com motores locais, seus textos e o áudio gerado ficam no seu PC. A política de privacidade diz que a geração e a revisão acontecem no computador quando motores locais são escolhidos.",
          "Segundo a política, o app usa a internet para baixar modelos, dependências e amostras de voz, verificar atualizações (o que pode ocorrer automaticamente) e acessar serviços online, que podem receber informações técnicas como seu endereço IP.",
          "Se você escolher um provedor remoto de IA ou mídia, a política diz que o texto, os prompts, o áudio ou as imagens de referência necessários para a operação são enviados a esse provedor, cuja política de privacidade se aplica.",
          "A política diz que as configurações, incluindo credenciais de API, podem ser guardadas em arquivos de configuração sem criptografia. O README diz que um token opcional do Hugging Face fica no config.json sem criptografia.",
          "Quando integrações de servidor ou MCP estão ativadas, a política diz que os clientes conectados podem solicitar operações e acessar os resultados; o README diz que o MCP funciona apenas via stdio e que o serviço HTTP interno se vincula por padrão a 127.0.0.1.",
          "O README diz que o instalador e os executáveis do projeto da versão 3.0.0 são assinados com o certificado Certum do desenvolvedor, que pacotes antigos sem assinatura não foram assinados depois e que uma assinatura válida não garante a ausência de avisos do SmartScreen ou do antivírus."
        ]
      },
      consent: {
        id: "consent",
        title: "Consentimento e responsabilidade",
        content: [
          "**Você é responsável pelos textos que converte e pelas vozes que usa; isto é informação geral, não aconselhamento jurídico.**"
        ],
        items: [
          "Clonar uma voz exige uma gravação de referência. Use apenas vozes de pessoas que concordaram, pois uma voz reconhecível pode ser protegida por normas de direitos da personalidade ou de proteção de dados, conforme o país.",
          "O README diz que o F5-TTS Russian é apenas não comercial (CC BY-NC 4.0) e que o modelo pré-treinado do OmniVoice tem licença CC BY-NC. Confira a licença de cada motor e voz antes de vender ou monetizar áudio.",
          "Textos importados podem ter proteção de direitos autorais. O README diz que a importação de EPUB funciona com livros sem DRM.",
          "Conforme a plataforma e o país, áudio ou vídeo sintético pode precisar ser identificado; confira as regras de onde você publica. O README diz que o material de storyboard gerado por IA ainda precisa de revisão humana."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Alterar o texto original e continuar.** Mudar o texto da etapa 1 obriga a gerar toda a etapa 2 de novo; corrija trechos isolados em Review.",
          "**Vender o áudio sem conferir a licença do modelo.** O F5-TTS Russian é só para uso não comercial.",
          "**Salvar tokens sem cuidado.** Um token da Hugging Face fica sem criptografia no config.json.",
          "**Um motor travado (relatos de usuários).** Os chamados abertos [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) e [34](https://github.com/estebanstifli/LocalText2Voice/issues/34), na versão 2.2.0, descrevem um Engine Host que ocupa a porta 8765 e bloqueia a geração."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice vs. alternativas",
        content: [
          "Estas ferramentas de texto para voz também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "LocalText2Voice",
            "Escolha quando": "Você quer uma ferramenta gratuita e de código aberto para Windows para audiolivros e podcasts longos",
            "Preço": "Grátis, segundo o desenvolvedor"
          },
          {
            Ferramenta: "[Voicebox](/pt/power-local-llm/voicebox-review)",
            "Escolha quando": "Você quer clonagem de voz, texto para voz e ditado em um só app",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[VoiceStudio](/pt/power-local-llm/voicestudio-review)",
            "Escolha quando": "Você quer clonagem, dublagem e ditado com núcleo gratuito e versão Pro paga",
            "Preço": "Freemium"
          },
          {
            Ferramenta: "[Piper TTS](/pt/power-local-llm/piper-tts-review)",
            "Escolha quando": "Você quer um motor de voz leve em vez de um app completo",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O LocalText2Voice é gratuito?",
            a: "Sim, segundo o desenvolvedor. O repositório tem licença MIT e a página do produto chama o app de gratuito e de código aberto, sem assinatura para motores locais. APIs na nuvem opcionais podem ser pagas conforme os preços de seus provedores."
          },
          {
            q: "O LocalText2Voice funciona offline?",
            a: "Segundo o desenvolvedor, sim, com motores locais. A página do produto diz que a internet só é necessária para baixar modelos ou vozes ou para usar uma API na nuvem opcional, e a política de privacidade acrescenta as verificações de atualização."
          },
          {
            q: "O LocalText2Voice roda no Mac ou no Linux?",
            a: "O README diz que o Linux roda por enquanto a partir do código-fonte, documentado e testado pelo desenvolvedor em Arch/CachyOS com KDE Plasma e Wayland, e que o macOS não é testado nem oficialmente suportado no momento. O instalador é para Windows 10 e 11 de 64 bits."
          },
          {
            q: "O LocalText2Voice consegue clonar vozes?",
            a: "Sim, segundo o README: motores como Chatterbox, Qwen3 TTS Base, OmniVoice e IndexTTS-2.5 clonam uma voz a partir de uma gravação de referência, e o Qwen3 Base pede uma gravação limpa com a transcrição exata. Obtenha antes o consentimento da pessoa."
          },
          {
            q: "Quais idiomas de interface o LocalText2Voice oferece?",
            a: "O README lista onze idiomas de interface: inglês, espanhol, francês, alemão, italiano, português, chinês simplificado, japonês, árabe, híndi e russo. Os idiomas das vozes dependem do motor e da voz; o README não dá um número único para eles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O LocalText2Voice combina com usuários de Windows que querem uma ferramenta gratuita e de código aberto para transformar textos longos em audiolivros e podcasts, com motores de texto para voz que, segundo o desenvolvedor, podem rodar offline no próprio computador.",
          "Conte com um instalador grande (cerca de 680 MB), configuração a partir do código-fonte no Linux, sem suporte ao macOS e licenças de motores diferentes, algumas não comerciais."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README e licença.",
          "[Versão 3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3): instalador, soma de verificação e notas, lidos em 1º de janeiro de 2027.",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — tratamento de dados.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — assinatura e checksums.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — histórico de versões.",
          "[Página do produto](https://andromedanova.com/localtext2voice.html) — recursos, idiomas e FAQ."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-ar.webp",
    title: "مراجعة LocalText2Voice: تحويل النص إلى كلام مجانًا للكتب الصوتية",
    seoTitle: "مراجعة LocalText2Voice: تطبيق كتب صوتية مجاني، MIT",
    intro: "بحسب المطوّر، LocalText2Voice تطبيق ويندوز مجاني ومفتوح المصدر يحوّل النصوص الطويلة إلى كتب صوتية وصوت للبودكاست بمحركات لتحويل النص إلى كلام مثل Piper وKokoro وChatterbox. تتناول هذه المراجعة المزايا وحدود الخصوصية والبدائل.",
    metaDescription: "بحسب المطوّر، LocalText2Voice تطبيق ويندوز مجاني (MIT) للكتب الصوتية والبودكاست، ومحركات الصوت فيه يمكنها العمل دون اتصال. المزايا والحدود والمصادر.",
    twitterDescription: "مراجعة LocalText2Voice: بحسب المطوّر تطبيق ويندوز مجاني مفتوح المصدر للكتب الصوتية والبودكاست، بمحركات محلية ومراجعة للمقاطع وواجهات API اختيارية.",
    audience: "مستخدمو ويندوز الذين يريدون تحويل الكتب أو الدروس أو السيناريوهات إلى كتب صوتية وصوت للبودكاست على حاسوبهم، ويريدون معرفة أي الخيارات تستخدم الشبكة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "مراجعة localtext2voice",
      "تطبيق مجاني لتحويل النص إلى كلام دون اتصال ويندوز",
      "منشئ كتب صوتية مفتوح المصدر",
      "تحويل النص إلى كلام piper kokoro chatterbox تطبيق مكتبي",
      "تحويل النص إلى صوت بودكاست محليًا"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب المطوّر، LocalText2Voice تطبيق ويندوز مجاني ومفتوح المصدر يحوّل النصوص الطويلة إلى كتب صوتية بمحركات محلية لتحويل النص إلى كلام، ويمكنه مقارنة كل مقطع مولَّد بنصك عبر Faster Whisper.** ويدعم أيضًا واجهات API سحابية اختيارية وميزة لوحة قصة مصوّرة للفيديو في مرحلة تجريبية. الشيفرة المصدرية بترخيص MIT.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل LocalText2Voice نصي إلى السحابة؟",
        answer: "ليس مع المحركات المحلية، بحسب المطوّر. يقول ملف README إن المحركات المحلية تُبقي النصوص والصوت المولَّد على حاسوبك، وتقول سياسة الخصوصية إن التوليد والمراجعة يتمان على الحاسوب عند اختيار محركات محلية. وإذا اخترت مزوّدًا سحابيًا، تقول السياسة إن النص يُرسل إلى ذلك المزوّد.",
        bullets: [
          "مجاني وبترخيص MIT بحسب المستودع.",
          "مثبّت لويندوز؛ ولينكس من الشيفرة المصدرية؛ ولا دعم لـ macOS بحسب README.",
          "آخر إصدار راجعناه: 3.0.3، نُشر في 25 ديسمبر 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على LocalText2Voice",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله LocalText2Voice",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "إنشاء كتاب صوتي باستخدام LocalText2Voice",
        anchor: "setup"
      },
      {
        label: "المحركات والحدود",
        anchor: "model-and-limits"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
      },
      {
        label: "الموافقة والمسؤولية",
        anchor: "consent"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "بحسب المطوّر، LocalText2Voice تطبيق ويندوز مجاني ومفتوح المصدر يحوّل النصوص الطويلة إلى كتب صوتية وصوت للبودكاست بمحركات لتحويل النص إلى كلام."
          },
          {
            type: "plain-terms",
            text: "تلصق نصًا أو تستورده، وتختار محركًا وصوتًا، وتولّد التعليق الصوتي مقطعًا بعد مقطع، وتراجعه، ثم تصدّره ملفًا صوتيًا، مع موسيقى خلفية وترجمات نصية اختياريًا."
          }
        ],
        items: [
          "المحركات المحلية: Piper وKokoro وChatterbox وQwen3 TTS وOmniVoice، إضافة إلى محركات اختيارية مثل IndexTTS-2.5؛ ويقول المطوّر إنها تعمل دون اتصال.",
          "واجهات API سحابية اختيارية: OpenAI TTS وElevenLabs وGoogle Gemini TTS وAzure Speech، وقد تكون مدفوعة بحسب README.",
          "التصدير: M4B وMP3 وM4A وOpus وFLAC وOGG، مع ترجمات نصية ومزج صوتي بموسيقى خلفية.",
          "المنصة: مثبّت لويندوز 10 و11؛ ولينكس يعمل من الشيفرة المصدرية؛ وmacOS غير مدعوم بحسب README.",
          "آخر إصدار راجعناه: 3.0.3، نُشر في 25 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "مراجعة مبنية على المصادر دون تجربة عملية: المعلومات من المستودع وملاحظات الإصدار وسياسة الخصوصية."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على LocalText2Voice",
        content: [
          "**ثبّت LocalText2Voice من صفحة الإصدارات في مستودع GitHub الذي تشير إليه صفحة المنتج الرسمية.** يتضمن أحدث إصدار مثبّتًا لويندوز وملف مجموع اختباري."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "صفحة المنتج",
            "الرابط": "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            "العنصر": "التنزيلات (مثبّت ويندوز)",
            "الرابط": "[إصدارات LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[LocalText2Voice على GitHub](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية (بالإنجليزية)](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            "العنصر": "سياسة توقيع الشيفرة",
            "الرابط": "[سياسة توقيع الشيفرة (بالإنجليزية)](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "يقول README إن لينكس يعمل حاليًا من الشيفرة المصدرية وإن macOS غير مختبر وغير مدعوم رسميًا. يتضمن الإصدار 3.0.3 مثبّتًا لويندوز بحجم نحو 680 ميغابايت وملف تحقق SHA-256."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "الخاصية",
          "LocalText2Voice"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            LocalText2Voice: "3.0.3"
          },
          {
            "الخاصية": "تاريخ النشر",
            LocalText2Voice: "25 ديسمبر 2026"
          },
          {
            "الخاصية": "آخر commit",
            LocalText2Voice: "25 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            LocalText2Voice: "MIT؛ وللمحركات تراخيصها"
          },
          {
            "الخاصية": "المنصة",
            LocalText2Voice: "ويندوز؛ ولينكس من الشيفرة المصدرية"
          },
          {
            "الخاصية": "المعالجة",
            LocalText2Voice: "محركات محلية أو API سحابية (المطوّر)"
          },
          {
            "الخاصية": "السعر",
            LocalText2Voice: "مجاني بحسب المطوّر"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "ما يفعله LocalText2Voice",
        content: [
          "**بحسب README، LocalText2Voice أداة إنتاج للتعليق الصوتي الطويل: تستورد نصًا أو تكتبه، وتولّد الكلام مقطعًا بعد مقطع، وتراجع النتيجة ثم تصدّر الصوت.** يستورد ملفات TXT وMarkdown وDOCX وEPUB الخالية من DRM، ويكتشف الفصول، ويقسّم النص إلى أجزاء تستطيع المحركات معالجتها.",
          "تحدد لغة وسم الصوت واللغة والتوقفات والسرعة ومستوى الصوت داخل النص. وتقارن مراجعة Faster Whisper الاختيارية كل مقطع مولَّد بالنص الأصلي ويمكنها إعادة محاولة المقاطع الضعيفة. وبحسب README تتضمن الأداة ترجمات نصية (SRT وASS بنمط الكاريوكي) وصفحة مزج صوتي بموسيقى خلفية وتلاشٍ وخفض تلقائي.",
          "من الإضافات التي يذكرها README خادم MCP محلي عبر stdio لعملاء مثل Claude Desktop وCodex وChatGPT Desktop، وميزة Video Storyboard المصنّفة تجريبية، وهي تخطط المشاهد وتُنتج ملف MP4 من التعليق الصوتي بمزوّدي صور وفيديو أو بـ ComfyUI."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**يذكر [README](https://github.com/estebanstifli/LocalText2Voice#readme) ثلاثة ملفات عتاد استرشادية لا حدودًا صارمة.**"
        ],
        items: [
          "**أساسي:** معالج 64 بت بأربع أنوية و8 جيجابايت من الذاكرة و5 جيجابايت من القرص دون بطاقة رسومية مستقلة؛ للتحرير وواجهات API السحابية والتوليد المحلي الخفيف.",
          "**موصى به:** معالج بست أنوية و16 جيجابايت من الذاكرة وقرص SSD فيه 20–30 جيجابايت حرة وبطاقة NVIDIA بذاكرة 8 جيجابايت.",
          "**أداء عالٍ:** معالج بثماني أنوية و32 جيجابايت من الذاكرة و50 جيجابايت حرة وبطاقة NVIDIA RTX بذاكرة 12 جيجابايت أو أكثر.",
          "**النظام:** Windows 10 أو 11 بنظام 64 بت؛ وعلى لينكس Python 3.10 أو أحدث وFFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "إنشاء كتاب صوتي باستخدام LocalText2Voice",
        content: [
          "**خطوات [README](https://github.com/estebanstifli/LocalText2Voice#readme) على ويندوز.**"
        ],
        numberedItems: [
          "نزّل LocalText2Voice-Setup.exe من [أحدث إصدار](https://github.com/estebanstifli/LocalText2Voice/releases/latest) وشغّله.",
          "اختر مجلد التطبيق ومكان حفظ ملفات الذكاء الاصطناعي الكبيرة.",
          "اختر ملف الإعداد: CPU light (Piper) أو Powerful GPU (OmniVoice وFaster Whisper).",
          "اختر محركًا أو ثبّته من Settings > TTS Engines؛ ومع Piper نزّل صوتًا.",
          "الصق نصك أو استورده ثم اضغط Generate Audio.",
          "راجع المقاطع إذا كانت مراجعة Whisper مفعّلة، ثم افتح Audio Mix لنسخة بودكاست."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "المحركات والحدود",
        content: [
          "**يقدّم LocalText2Voice محركات كثيرة ويثبّتها عند الطلب.** وبحسب README تُنزَّل النماذج الثقيلة واعتماداتها في Python بعد الإعداد، ولكل محرك ونموذج ترخيصه الخاص."
        ],
        columns: [
          "العنصر",
          "ما يقوله المشروع",
          "الحد"
        ],
        rows: [
          {
            "العنصر": "المحركات المحلية",
            "ما يقوله المشروع": "Piper وKokoro وChatterbox وQwen3 TTS وOmniVoice",
            "الحد": "غيرها اختياري (IndexTTS-2.5 ونماذج audio.cpp)"
          },
          {
            "العنصر": "واجهات API السحابية",
            "ما يقوله المشروع": "OpenAI TTS وElevenLabs وGoogle Gemini TTS وAzure Speech",
            "الحد": "اختيارية؛ تسري أسعار المزوّد وشروطه"
          },
          {
            "العنصر": "المخرجات",
            "ما يقوله المشروع": "M4B وMP3 وM4A وOpus وFLAC وOGG",
            "الحد": "لا يمكن تصدير صوت غير مكتمل"
          },
          {
            "العنصر": "العتاد",
            "ما يقوله المشروع": "الملف الأساسي: 4 أنوية و8 GB ذاكرة و5 GB قرص",
            "الحد": "يُنصح بـ NVIDIA CUDA للمحركات الثقيلة"
          },
          {
            "العنصر": "التراخيص",
            "ما يقوله المشروع": "التطبيق بترخيص MIT؛ والمحركات والنماذج تتفاوت",
            "الحد": "بعضها غير تجاري (CC BY-NC)"
          },
          {
            "العنصر": "اللغات",
            "ما يقوله المشروع": "واجهة بإحدى عشرة لغة (README)",
            "الحد": "لغات الأصوات تعتمد على المحرك"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**كتاب صوتي من ملف.** استورد EPUB خاليًا من DRM أو DOCX أو Markdown أو TXT وصدّر M4B بفصول.",
          "**عدة أصوات.** تبدّل وسوم مثل `{{voice \"...\"}}` و`{{pause 700ms}}` المتحدث وتضيف وقفات.",
          "**مزج البودكاست.** أضف موسيقى خلفية بتلاشٍ وخفض تلقائي دون إعادة توليد الكلام.",
          "**استنساخ بـ CosyVoice3.** جديد في 3.0.3 عبر audio.cpp؛ يلزم ملف WAV مرجعي وحجم النموذج نحو 2.26 جيجابايت."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**بحسب سياسة الخصوصية، يتم التوليد والمراجعة على الحاسوب عند اختيار محركات محلية؛ والاستثناءات هي التنزيلات وفحص التحديثات والمزوّدون السحابيون وعملاء MCP.** هذا مستمد من قراءة السياسة، لا من مراقبة حركة الشبكة."
        ],
        items: [
          "يقول README إن النصوص والصوت المولَّد تبقى على حاسوبك مع المحركات المحلية. وتقول سياسة الخصوصية إن التوليد والمراجعة يتمان على الحاسوب عند اختيار محركات محلية.",
          "بحسب السياسة، يستخدم التطبيق الإنترنت لتنزيل النماذج والاعتماديات وعينات الأصوات، ولفحص التحديثات (وقد يجري تلقائيًا)، وللوصول إلى خدمات عبر الإنترنت، وقد تتلقى هذه الخدمات معلومات تقنية مثل عنوان IP الخاص بك.",
          "إذا اخترت مزوّدًا بعيدًا للذكاء الاصطناعي أو الوسائط، تقول السياسة إن النص أو الأوامر أو الصوت أو صور المرجع اللازمة للعملية تُرسل إلى ذلك المزوّد، وتسري سياسة الخصوصية الخاصة به.",
          "تقول السياسة إن الإعدادات، ومنها بيانات اعتماد API، قد تُحفظ في ملفات إعداد غير مشفّرة. ويقول README إن رمز Hugging Face الاختياري يُحفظ في config.json دون تشفير.",
          "عند تفعيل تكاملات الخادم أو MCP، تقول السياسة إن العملاء المتصلين يمكنهم طلب عمليات والوصول إلى النتائج؛ ويقول README إن MCP يعمل عبر stdio فقط وإن خدمة HTTP الداخلية ترتبط افتراضيًا بالعنوان 127.0.0.1.",
          "يقول README إن مثبّت الإصدار 3.0.0 وملفاته التنفيذية موقّعة بشهادة Certum الخاصة بالمطوّر، وإن الحزم القديمة غير الموقّعة لم تُوقَّع بأثر رجعي، وإن التوقيع الصالح لا يضمن غياب تحذيرات SmartScreen أو مضاد الفيروسات."
        ]
      },
      consent: {
        id: "consent",
        title: "الموافقة والمسؤولية",
        content: [
          "**أنت مسؤول عن النصوص التي تحوّلها والأصوات التي تستخدمها؛ وهذه معلومات عامة وليست استشارة قانونية.**"
        ],
        items: [
          "استنساخ الصوت يحتاج إلى تسجيل مرجعي. استخدم أصوات من وافقوا فقط، فقد يكون الصوت المعروف محميًا بقواعد حقوق الشخصية أو حماية البيانات بحسب البلد.",
          "يقول README إن F5-TTS Russian للاستخدام غير التجاري فقط (CC BY-NC 4.0) وإن نموذج OmniVoice المدرَّب مسبقًا بترخيص CC BY-NC. راجع ترخيص كل محرك وصوت قبل بيع الصوت أو تحقيق دخل منه.",
          "قد تكون النصوص المستوردة محمية بحقوق النشر. ويقول README إن استيراد EPUB يعمل مع الكتب الخالية من DRM.",
          "بحسب المنصة والبلد، قد يلزم وسم الصوت أو الفيديو الاصطناعي؛ راجع القواعد في المكان الذي تنشر فيه. ويقول README إن مواد لوحة القصة المولَّدة بالذكاء الاصطناعي تحتاج إلى مراجعة بشرية."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تعديل النص الأصلي ثم المتابعة.** تغيير نص المرحلة الأولى يستلزم إعادة توليد المرحلة الثانية كلها؛ صحّح المقاطع المفردة من Review.",
          "**بيع الصوت دون التحقق من ترخيص النموذج.** F5-TTS Russian للاستخدام غير التجاري فقط.",
          "**حفظ الرموز دون حذر.** يُخزَّن رمز Hugging Face في config.json دون تشفير.",
          "**تعليق مضيف المحرك (بلاغات مستخدمين).** تصف المشكلتان المفتوحتان [29](https://github.com/estebanstifli/LocalText2Voice/issues/29) و[34](https://github.com/estebanstifli/LocalText2Voice/issues/34) في الإصدار 2.2.0 أن Engine Host يشغل المنفذ 8765 ويمنع التوليد."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice مقابل البدائل",
        content: [
          "هذه الأدوات لتحويل النص إلى كلام موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "LocalText2Voice",
            "اخترها عندما": "تريد أداة ويندوز مجانية ومفتوحة المصدر للكتب الصوتية والبودكاست الطويلة",
            "السعر": "مجاني بحسب المطوّر"
          },
          {
            "الأداة": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "اخترها عندما": "تريد استنساخ الصوت وتحويل النص إلى كلام والإملاء في تطبيق واحد",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[VoiceStudio](/ar/power-local-llm/voicestudio-review)",
            "اخترها عندما": "تريد الاستنساخ والدبلجة والإملاء بنواة مجانية ونسخة Pro مدفوعة",
            "السعر": "مجاني جزئيًا"
          },
          {
            "الأداة": "[Piper TTS](/ar/power-local-llm/piper-tts-review)",
            "اخترها عندما": "تريد محرك صوت خفيفًا بدل تطبيق كامل",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل LocalText2Voice مجاني؟",
            a: "نعم بحسب المطوّر. المستودع بترخيص MIT وتصف صفحة المنتج التطبيق بأنه مجاني ومفتوح المصدر دون اشتراك للمحركات المحلية. وقد تكون واجهات API السحابية الاختيارية مدفوعة بحسب أسعار مزوّديها."
          },
          {
            q: "هل يعمل LocalText2Voice دون اتصال؟",
            a: "بحسب المطوّر نعم مع المحركات المحلية. تقول صفحة المنتج إن الإنترنت لازم فقط لتنزيل النماذج أو الأصوات أو لاستخدام API سحابية اختيارية، وتضيف سياسة الخصوصية فحص التحديثات."
          },
          {
            q: "هل يعمل LocalText2Voice على ماك أو لينكس؟",
            a: "يقول README إن لينكس يعمل حاليًا من الشيفرة المصدرية، وقد وثّقه المطوّر واختبره على Arch/CachyOS مع KDE Plasma وWayland، وإن macOS غير مختبر وغير مدعوم رسميًا حاليًا. المثبّت مخصص لويندوز 10 و11 بنظام 64 بت."
          },
          {
            q: "هل يستطيع LocalText2Voice استنساخ الأصوات؟",
            a: "نعم بحسب README: محركات مثل Chatterbox وQwen3 TTS Base وOmniVoice وIndexTTS-2.5 تستنسخ صوتًا من تسجيل مرجعي، ويطلب Qwen3 Base تسجيلًا نظيفًا مع نصه الدقيق. احصل أولًا على موافقة المتحدث."
          },
          {
            q: "ما لغات الواجهة التي يقدمها LocalText2Voice؟",
            a: "يذكر README إحدى عشرة لغة للواجهة: الإنجليزية والإسبانية والفرنسية والألمانية والإيطالية والبرتغالية والصينية المبسطة واليابانية والعربية والهندية والروسية. وتعتمد لغات الأصوات على المحرك والصوت، ولا يذكر README عددًا واحدًا لها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب LocalText2Voice مستخدمي ويندوز الذين يريدون أداة مجانية ومفتوحة المصدر لتحويل النصوص الطويلة إلى كتب صوتية وبودكاست، بمحركات لتحويل النص إلى كلام يقول المطوّر إنها تعمل دون اتصال على حاسوبهم.",
          "ضع في حسابك مثبّتًا كبيرًا (نحو 680 ميغابايت)، وإعدادًا من الشيفرة المصدرية على لينكس، وعدم دعم macOS، وتراخيص محركات متفاوتة بعضها غير تجاري."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README والترخيص.",
          "[الإصدار 3.0.3](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3): المثبّت وملف التحقق وملاحظات الإصدار، قُرئت في 1 يناير 2027.",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — التعامل مع البيانات.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — التوقيع والمجاميع الاختبارية.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — سجل الإصدارات.",
          "[صفحة المنتج](https://andromedanova.com/localtext2voice.html) — المزايا واللغات والأسئلة الشائعة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/localtext2voice-review-hero-ko.webp",
    title: "LocalText2Voice 리뷰: 오디오북용 무료 음성 합성",
    seoTitle: "LocalText2Voice 리뷰: 무료 오디오북 앱, MIT",
    intro: "개발자에 따르면 LocalText2Voice는 Piper, Kokoro, Chatterbox 같은 음성 합성 엔진으로 긴 텍스트를 오디오북과 팟캐스트 음성으로 만드는 무료 오픈소스 Windows 앱입니다. 이 리뷰는 기능, 개인정보 한계, 대안을 다룹니다.",
    metaDescription: "개발자에 따르면 LocalText2Voice는 오디오북과 팟캐스트를 만드는 무료 Windows 앱(MIT)이며 음성 엔진은 오프라인으로 동작할 수 있습니다. 기능, 한계, 출처.",
    twitterDescription: "LocalText2Voice 리뷰: 개발자에 따르면 오디오북과 팟캐스트를 만드는 무료 오픈소스 Windows 앱으로, 로컬 엔진, 구간 검토, 선택형 클라우드 API를 지원합니다.",
    audience: "책, 강의, 대본을 자신의 PC에서 오디오북과 팟캐스트 음성으로 만들고 싶은 Windows 사용자, 그리고 어떤 옵션이 네트워크를 사용하는지 알고 싶은 분을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "localtext2voice review",
    targetKeywords: [
      "localtext2voice 리뷰",
      "무료 오프라인 음성 합성 앱 windows",
      "오픈소스 오디오북 생성기",
      "음성 합성 piper kokoro chatterbox 데스크톱 앱",
      "텍스트를 팟캐스트 음성으로 로컬 변환"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**개발자에 따르면 LocalText2Voice는 로컬 음성 합성 엔진으로 긴 텍스트를 오디오북으로 만들고, 생성한 각 구간을 Faster Whisper로 원문과 대조할 수 있는 무료 오픈소스 Windows 앱입니다.** 선택형 클라우드 API와 베타 단계의 비디오 스토리보드 기능도 지원합니다. 소스 코드는 MIT 라이선스입니다.",
    quickAnswerTop: {
      ko: {
        question: "LocalText2Voice는 내 텍스트를 클라우드로 보내나요?",
        answer: "개발자에 따르면 로컬 엔진을 쓸 때는 보내지 않습니다. README는 로컬 엔진이 텍스트와 생성된 오디오를 PC에 보관한다고 설명하며, 개인정보 처리방침은 로컬 엔진을 선택하면 생성과 검토가 컴퓨터에서 이루어진다고 밝힙니다. 클라우드 제공업체를 선택하면 방침에 따라 텍스트가 해당 제공업체로 전송됩니다.",
        bullets: [
          "저장소에 따르면 무료이며 MIT 라이선스입니다.",
          "Windows 설치 프로그램 제공, Linux는 소스에서 실행, README에 따르면 macOS는 지원하지 않습니다.",
          "확인한 최신 버전은 3.0.3이며 2026년 12월 25일에 공개되었습니다."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "LocalText2Voice 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "LocalText2Voice가 하는 일",
        anchor: "what-is-localtext2voice"
      },
      {
        label: "필요 환경",
        anchor: "requirements"
      },
      {
        label: "LocalText2Voice로 오디오북 만들기",
        anchor: "setup"
      },
      {
        label: "엔진과 한계",
        anchor: "model-and-limits"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "동의와 책임",
        anchor: "consent"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "대안",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "개발자에 따르면 LocalText2Voice는 음성 합성 엔진으로 긴 텍스트를 오디오북과 팟캐스트 음성으로 만드는 무료 오픈소스 Windows 앱입니다."
          },
          {
            type: "plain-terms",
            text: "텍스트를 붙여 넣거나 가져온 뒤 엔진과 목소리를 고르고, 내레이션을 세그먼트별로 생성해 검토한 다음 오디오 파일로 내보냅니다. 배경 음악과 자막은 선택 사항입니다."
          }
        ],
        items: [
          "로컬 엔진: Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice와 IndexTTS-2.5 같은 선택형 엔진. 개발자에 따르면 오프라인으로 동작합니다.",
          "선택형 클라우드 API: OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech. README에 따르면 유료일 수 있습니다.",
          "내보내기: M4B, MP3, M4A, Opus, FLAC, OGG를 지원하며 자막과 배경 음악 오디오 믹스도 쓸 수 있습니다.",
          "플랫폼: Windows 10·11 설치 프로그램, Linux는 소스에서 실행, README에 따르면 macOS는 지원하지 않습니다.",
          "확인한 최신 버전은 3.0.3이며 2026년 12월 25일에 공개되었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "자료를 바탕으로 한 리뷰이며 직접 사용해 보지 않았습니다. 정보는 저장소, 릴리스 노트, 개인정보 처리방침에 근거합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "LocalText2Voice 받기",
        content: [
          "**LocalText2Voice는 공식 제품 페이지가 연결하는 GitHub 저장소의 릴리스 페이지에서 설치합니다.** 최신 릴리스에는 Windows 설치 프로그램과 체크섬 파일이 들어 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "제품 페이지",
            "링크": "[andromedanova.com/localtext2voice.html](https://andromedanova.com/localtext2voice.html)"
          },
          {
            "항목": "다운로드(Windows 설치 프로그램)",
            "링크": "[LocalText2Voice 릴리스](https://github.com/estebanstifli/LocalText2Voice/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침(영어)](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md)"
          },
          {
            "항목": "코드 서명 정책",
            "링크": "[코드 서명 정책(영어)](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md)"
          }
        ],
        note: "README에 따르면 Linux는 현재 소스에서 실행하며 macOS는 테스트되지 않았고 공식 지원도 없습니다. 3.0.3에는 약 680 MB의 Windows 설치 프로그램과 SHA-256 체크섬 파일이 있습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "LocalText2Voice"
        ],
        rows: [
          {
            "항목": "버전",
            LocalText2Voice: "3.0.3"
          },
          {
            "항목": "공개일",
            LocalText2Voice: "2026년 12월 25일"
          },
          {
            "항목": "마지막 커밋",
            LocalText2Voice: "2026년 12월 25일"
          },
          {
            "항목": "라이선스",
            LocalText2Voice: "MIT, 엔진은 각자 라이선스"
          },
          {
            "항목": "플랫폼",
            LocalText2Voice: "Windows, Linux는 소스에서"
          },
          {
            "항목": "처리 방식",
            LocalText2Voice: "로컬 엔진 또는 클라우드 API(개발자)"
          },
          {
            "항목": "가격",
            LocalText2Voice: "무료(개발자 설명)"
          }
        ]
      },
      whatIs: {
        id: "what-is-localtext2voice",
        title: "LocalText2Voice가 하는 일",
        content: [
          "**README에 따르면 LocalText2Voice는 긴 내레이션을 만드는 제작 도구입니다. 텍스트를 가져오거나 작성하고, 음성을 세그먼트별로 생성하고, 결과를 검토한 뒤 오디오를 내보냅니다.** TXT, Markdown, DOCX, DRM 없는 EPUB 파일을 가져오고, 챕터를 감지하며, 엔진이 처리할 수 있는 크기로 텍스트를 나눕니다.",
          "마크업 언어로 텍스트 안에서 목소리, 언어, 멈춤, 속도, 음량을 지정할 수 있습니다. 선택형 Faster Whisper 검토는 생성된 각 세그먼트를 원문과 비교하고 품질이 낮은 세그먼트를 다시 시도할 수 있습니다. README에 따르면 자막(SRT와 노래방식 ASS), 그리고 배경 음악, 페이드, 더킹을 갖춘 오디오 믹스 페이지도 포함됩니다.",
          "README에는 Claude Desktop, Codex, ChatGPT Desktop 같은 클라이언트용으로 stdio에서 동작하는 로컬 MCP 서버와, 베타로 표시된 Video Storyboard 기능도 나와 있습니다. 이 기능은 장면을 계획하고 이미지·비디오 제공업체나 ComfyUI로 내레이션에서 MP4를 만듭니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요 환경",
        content: [
          "**[README](https://github.com/estebanstifli/LocalText2Voice#readme)는 세 가지 하드웨어 구성을 참고용으로 제시하며 엄격한 기준은 아닙니다.**"
        ],
        items: [
          "**기본:** 64비트 4코어 CPU, RAM 8 GB, 디스크 5 GB, 전용 GPU 불필요. 편집, 클라우드 API, 가벼운 로컬 생성용.",
          "**권장:** 6코어 CPU, RAM 16 GB, 여유 20~30 GB의 SSD, VRAM 8 GB의 NVIDIA GPU.",
          "**고성능:** 8코어 CPU, RAM 32 GB, 여유 50 GB, VRAM 12 GB 이상의 NVIDIA RTX GPU.",
          "**시스템:** 64비트 Windows 10 또는 11. Linux에서는 Python 3.10 이상과 FFmpeg."
        ]
      },
      setup: {
        id: "setup",
        title: "LocalText2Voice로 오디오북 만들기",
        content: [
          "**[README](https://github.com/estebanstifli/LocalText2Voice#readme)의 Windows 절차입니다.**"
        ],
        numberedItems: [
          "[최신 릴리스](https://github.com/estebanstifli/LocalText2Voice/releases/latest)에서 LocalText2Voice-Setup.exe를 내려받아 실행합니다.",
          "앱 폴더와 대용량 AI 파일 저장 위치를 고릅니다.",
          "설치 프로필을 고릅니다: CPU light(Piper) 또는 Powerful GPU(OmniVoice와 Faster Whisper).",
          "Settings > TTS Engines에서 엔진을 고르거나 설치하고, Piper는 음성을 내려받습니다.",
          "텍스트를 붙여넣거나 가져온 뒤 Generate Audio를 누릅니다.",
          "Whisper 검토를 켰다면 구간을 확인하고, 팟캐스트 버전은 Audio Mix에서 만듭니다."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "엔진과 한계",
        content: [
          "**LocalText2Voice는 여러 엔진을 제공하며 필요할 때 설치합니다.** README에 따르면 용량이 큰 모델과 Python 의존성은 설정 후에 내려받으며, 각 엔진과 모델에는 고유한 라이선스가 있습니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "로컬 엔진",
            "프로젝트 설명": "Piper, Kokoro, Chatterbox, Qwen3 TTS, OmniVoice",
            "한계": "그 밖에 선택형(IndexTTS-2.5, audio.cpp 모델)"
          },
          {
            "항목": "클라우드 API",
            "프로젝트 설명": "OpenAI TTS, ElevenLabs, Google Gemini TTS, Azure Speech",
            "한계": "선택 사항, 제공업체의 요금과 약관 적용"
          },
          {
            "항목": "출력",
            "프로젝트 설명": "M4B, MP3, M4A, Opus, FLAC, OGG",
            "한계": "미완성 오디오는 내보낼 수 없음"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "기본 구성: 4코어, RAM 8 GB, 디스크 5 GB",
            "한계": "무거운 엔진은 NVIDIA CUDA 권장"
          },
          {
            "항목": "라이선스",
            "프로젝트 설명": "앱은 MIT, 엔진과 모델은 다양",
            "한계": "일부는 비상업용(CC BY-NC)"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "인터페이스 11개 언어(README)",
            "한계": "음성 언어는 엔진에 따라 다름"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**책 파일로 오디오북 만들기.** DRM이 없는 EPUB, DOCX, Markdown, TXT를 가져와 챕터가 있는 M4B로 내보냅니다.",
          "**여러 목소리.** `{{voice \"...\"}}`, `{{pause 700ms}}` 같은 마크업으로 화자를 바꾸고 쉼을 넣습니다.",
          "**팟캐스트 믹스.** 음성을 다시 만들지 않고 페이드와 덕킹이 적용된 배경음악을 더합니다.",
          "**CosyVoice3로 음성 복제.** 3.0.3에서 audio.cpp로 추가. 참조 WAV가 필요하며 모델 다운로드는 약 2.26 GB입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**개인정보 처리방침에 따르면 로컬 엔진을 선택했을 때 생성과 검토는 컴퓨터에서 이루어지며, 예외는 다운로드, 업데이트 확인, 클라우드 제공업체, MCP 클라이언트입니다.** 이는 방침을 읽고 정리한 것이며 네트워크 트래픽을 관찰한 결과가 아닙니다."
        ],
        items: [
          "README는 로컬 엔진을 쓰면 텍스트와 생성된 오디오가 PC에 남는다고 설명합니다. 개인정보 처리방침은 로컬 엔진을 선택하면 생성과 검토가 컴퓨터에서 이루어진다고 밝힙니다.",
          "방침에 따르면 앱은 모델, 의존성, 음성 샘플을 내려받고 업데이트를 확인하며(자동으로 실행될 수 있음) 온라인 서비스에 접속하는 데 인터넷을 사용하고, 이 서비스들은 IP 주소 같은 기술 정보를 받을 수 있습니다.",
          "외부 AI 또는 미디어 제공업체를 선택하면 방침에 따라 해당 작업에 필요한 텍스트, 프롬프트, 오디오, 참조 이미지가 그 제공업체로 전송되며, 제공업체 자체의 개인정보 처리방침이 적용됩니다.",
          "방침에 따르면 API 자격 증명을 포함한 설정이 암호화되지 않은 설정 파일에 저장될 수 있습니다. README는 선택형 Hugging Face 토큰이 config.json에 암호화 없이 저장된다고 설명합니다.",
          "서버 또는 MCP 연동을 켜면 방침에 따라 연결된 클라이언트가 작업을 요청하고 결과에 접근할 수 있습니다. README는 MCP가 stdio로만 동작하고 내부 HTTP 서비스는 기본적으로 127.0.0.1에 바인딩된다고 설명합니다.",
          "README에 따르면 3.0.0의 설치 프로그램과 프로젝트 실행 파일은 개발자의 Certum 인증서로 서명되었고, 이전의 서명 없는 패키지는 소급해서 서명하지 않았으며, 유효한 서명이 SmartScreen이나 백신 경고가 없다는 것을 보장하지는 않습니다."
        ]
      },
      consent: {
        id: "consent",
        title: "동의와 책임",
        content: [
          "**변환하는 텍스트와 사용하는 목소리에 대한 책임은 사용자에게 있습니다. 이 내용은 일반 정보이며 법률 자문이 아닙니다.**"
        ],
        items: [
          "목소리 복제에는 참조 녹음이 필요합니다. 알아볼 수 있는 목소리는 국가에 따라 인격권이나 개인정보 보호 규정의 보호를 받을 수 있으므로, 동의한 사람의 목소리만 사용하세요.",
          "README에 따르면 F5-TTS Russian은 비상업용으로만 쓸 수 있고(CC BY-NC 4.0), OmniVoice의 사전 학습 모델은 CC BY-NC 라이선스입니다. 오디오를 판매하거나 수익화하기 전에 각 엔진과 목소리의 라이선스를 확인하세요.",
          "가져온 텍스트는 저작권의 보호를 받을 수 있습니다. README에 따르면 EPUB 가져오기는 DRM 없는 책에서 동작합니다.",
          "플랫폼과 국가에 따라 합성 오디오나 영상에 표시가 필요할 수 있으니 게시하는 곳의 규칙을 확인하세요. README에 따르면 AI가 생성한 스토리보드 자료는 여전히 사람의 검토가 필요합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**원문을 고친 뒤 이어서 생성하기.** 1단계 텍스트를 바꾸면 2단계 전체를 다시 생성해야 합니다. 일부 구간은 Review에서 고치십시오.",
          "**모델 라이선스를 확인하지 않고 음성 판매하기.** F5-TTS Russian은 비상업용만 가능합니다.",
          "**토큰을 주의 없이 저장하기.** Hugging Face 토큰은 config.json에 암호화 없이 저장됩니다.",
          "**엔진 호스트 멈춤(사용자 보고).** 2.2.0 버전에 대한 미해결 이슈 [29](https://github.com/estebanstifli/LocalText2Voice/issues/29)와 [34](https://github.com/estebanstifli/LocalText2Voice/issues/34)는 Engine Host가 8765 포트를 점유해 생성이 막힌다고 설명합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LocalText2Voice와 대안 비교",
        content: [
          "다음 음성 합성 도구도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "LocalText2Voice",
            "이럴 때 선택": "긴 오디오북과 팟캐스트용 무료 오픈소스 Windows 도구가 필요할 때",
            "가격": "무료(개발자 설명)"
          },
          {
            "도구": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "이럴 때 선택": "목소리 복제, 음성 합성, 받아쓰기를 한 앱에서 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[VoiceStudio](/ko/power-local-llm/voicestudio-review)",
            "이럴 때 선택": "무료 코어와 유료 Pro 버전으로 복제, 더빙, 받아쓰기를 쓰고 싶을 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[Piper TTS](/ko/power-local-llm/piper-tts-review)",
            "이럴 때 선택": "완전한 앱보다 가벼운 음성 엔진이 필요할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "LocalText2Voice는 무료인가요?",
            a: "개발자에 따르면 무료입니다. 저장소는 MIT 라이선스이고 제품 페이지는 이 앱을 로컬 엔진에 구독이 없는 무료 오픈소스라고 설명합니다. 선택형 클라우드 API는 각 제공업체의 요금 체계에 따라 유료일 수 있습니다."
          },
          {
            q: "LocalText2Voice는 오프라인에서 작동하나요?",
            a: "개발자에 따르면 로컬 엔진에서는 가능합니다. 제품 페이지는 인터넷이 필요한 경우를 모델이나 음성을 내려받을 때와 선택형 클라우드 API를 쓸 때로 설명하고, 개인정보 처리방침은 업데이트 확인을 덧붙입니다."
          },
          {
            q: "LocalText2Voice는 Mac이나 Linux에서 실행되나요?",
            a: "README에 따르면 Linux는 현재 소스에서 실행하며, 개발자가 Arch/CachyOS의 KDE Plasma와 Wayland에서 문서화하고 테스트했습니다. macOS는 현재 테스트되지 않았고 공식 지원도 없습니다. 설치 프로그램은 64비트 Windows 10·11용입니다."
          },
          {
            q: "LocalText2Voice는 목소리를 복제할 수 있나요?",
            a: "README에 따르면 가능합니다. Chatterbox, Qwen3 TTS Base, OmniVoice, IndexTTS-2.5 같은 엔진이 참조 녹음으로 목소리를 복제하며, Qwen3 Base는 깨끗한 녹음과 정확한 전사문을 요구합니다. 먼저 해당 화자의 동의를 받으세요."
          },
          {
            q: "LocalText2Voice는 한국어 인터페이스를 지원하나요?",
            a: "README는 11개의 인터페이스 언어를 나열합니다. 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 중국어 간체, 일본어, 아랍어, 힌디어, 러시아어이며 한국어는 이 목록에 없습니다. 음성 언어는 엔진과 목소리에 따라 다르고, README는 하나의 수를 제시하지 않습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "LocalText2Voice는 긴 텍스트를 오디오북과 팟캐스트로 만들 무료 오픈소스 도구를 찾는 Windows 사용자에게 어울립니다. 개발자에 따르면 음성 합성 엔진은 자신의 컴퓨터에서 오프라인으로 동작할 수 있습니다.",
          "설치 프로그램이 크고(약 680 MB), Linux는 소스에서 설정해야 하며 macOS는 지원하지 않고, 엔진 라이선스가 서로 달라 일부는 비상업용이라는 점을 고려하십시오."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/estebanstifli/LocalText2Voice) — README와 라이선스.",
          "[3.0.3 릴리스](https://github.com/estebanstifli/LocalText2Voice/releases/tag/v3.0.3): 설치 프로그램, 체크섬, 릴리스 노트(2027년 1월 1일 확인).",
          "[Privacy policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/PRIVACY.md) — 데이터 처리.",
          "[Code signing policy](https://github.com/estebanstifli/LocalText2Voice/blob/main/CODE_SIGNING.md) — 서명과 체크섬.",
          "[Changelog](https://github.com/estebanstifli/LocalText2Voice/blob/main/CHANGELOG.md) — 릴리스 이력.",
          "[제품 페이지](https://andromedanova.com/localtext2voice.html) — 기능, 언어, FAQ."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
