// Remiqora Review: local AI music studio with several song engines, stems and a multitrack editor
// Slug: remiqora-review
// Sources (all read 2026-12-25, no hands-on testing): remiqora.com, github.com/inikolax/remiqora (README, release v0.9.0),
// github.com/multimodal-art-projection/YuE MODEL_LICENSE. No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://remiqora.com",
    nugget: {
      angle: "rework a finished song on your own computer",
      fact: "The 0.10.0 release notes say the ACE Music engine can edit finished songs: replace a part, change the singer's voice and check the lyrics.",
      sourceUrl: "https://github.com/inikolax/remiqora/releases/tag/v0.10.0",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Remiqora Review: Free Local AI Music Studio With Stems",
    seoTitle: "Remiqora Review: Free Local AI Music Studio With Stems",
    intro: "Remiqora is a free, MIT-licensed music studio for Windows, macOS and Linux that runs open song models on your own computer, with stem splitting and a multitrack editor. Latest release: version 0.10.0, a pre-release of 29 December 2026 ([release notes](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "Remiqora review: free MIT music studio that makes songs on your own computer and, since 0.10.0, can re-sing part of a finished track. Setup and GPU needs.",
    twitterDescription: "Remiqora review: free MIT music studio that makes songs on your own computer and, since 0.10.0, can re-sing part of a finished track. Setup and GPU needs.",
    audience: "Musicians and creators who want local song generation and need to know licences, hardware and installer limits first.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora review",
      "local ai music generator",
      "yue2 ace-step local app",
      "ai song generator with stems offline",
      "can i sell ai generated songs yue2"
    ],
    leadAnswerBlock: "**Remiqora is a free local music studio that can rework a finished song: since version 0.10.0 its ACE Music engine can re-sing a part or change the singer's voice, according to the [release notes](https://github.com/inikolax/remiqora/releases/tag/v0.10.0).** It also generates songs, splits them into stems and arranges them in a multitrack editor.",
    quickAnswerTop: {
      en: {
        question: "What makes Remiqora worth trying?",
        answer: "You make songs on your own computer, split them into stems and arrange them in one app, and with the ACE Music engine you can re-sing part of a finished track, as the maker describes it. Whether you may sell a song depends on the engine that made it.",
        bullets: [
          "Free under MIT, with no account.",
          "Needs an NVIDIA RTX card or an Apple Silicon Mac.",
          "Unsigned, experimental installers.",
          "Downloads run from about 18 GB to about 95 GB."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Remiqora",
        anchor: "before-you-install"
      },
      {
        label: "What Is Remiqora?",
        anchor: "what-is-remiqora"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Remiqora",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "Remiqora is a free music studio that generates songs with open AI models on your own computer and lets you edit them as stems."
          },
          {
            type: "plain-terms",
            text: "You type an idea or lyrics, pick an engine, and get takes that you can split into vocals and instruments, rearrange and export."
          }
        ],
        items: [
          "Version 0.10.0, a pre-release of 29 December 2026.",
          "Code licence: MIT; each model has its own licence.",
          "Desktop installers for Windows (NVIDIA) and Apple Silicon Macs; Linux runs from source.",
          "Installers are unsigned and called experimental by the maker.",
          "The maker says prompts and tracks stay on your machine unless you enable ACE Music online."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Remiqora. This review rests on the website, repository, release pages and the YuE licence, read on 1 January 2027. This is not legal advice."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Remiqora",
        content: "**Check the licence of the engine before you publish or sell a track.** This is not legal advice.",
        items: [
          "Selling: the [YuE model licence](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) grants people acting on their own permission to monetize YuE2 songs; companies need a licence. The website says YuE2 is for non-commercial use only. The copy of the licence on Hugging Face is plain CC BY-NC 4.0 without this permission, according to the README.",
          "Other engines: Stable Audio 3 and ACE Music V1 Flash allow commercial use with revenue conditions; ACE Music forbids imitating a real singer without consent and training other models on its output. SheetSage2 and MuScriptor weights are CC BY-NC 4.0. ACE Music’s optional audio encoder, needed to borrow a voice or sound or to edit songs that ACE Music did not make, is for research, learning and personal use only.",
          "Hardware: Windows needs an NVIDIA RTX 20-series or newer card with driver 580 or newer; Intel Macs are not supported.",
          "Installers: they are unsigned, so SmartScreen or Gatekeeper warns you, and the README says Windows 11 Smart App Control blocks the engines. Download only from the [releases page](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) or remiqora.com; the maker warns against copies elsewhere.",
          "Alternatives: [YoVoice](/power-local-llm/yovoice-review), [Murmur](/power-local-llm/murmur-review) or [AudioSmith](/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "What Is Remiqora?",
        content: [
          "**Remiqora puts several open music engines behind one interface: YuE2, ACE-Step 1.5, Stable Audio 3 and ACE Music V1 Flash.** It adds stem separation with Demucs, a notes editor, a library, album covers and a multitrack editor with an AI arranger.",
          "The developer is Nikolay Cherkashin. No company address or legal notice was found on the website or in the repository."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download Remiqora from [remiqora.com](https://remiqora.com) or the releases page on GitHub; it is free.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Windows",
            Details: "[Setup EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); NVIDIA RTX 20-series or newer"
          },
          {
            Option: "macOS",
            Details: "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); Apple Silicon only"
          },
          {
            Option: "Linux",
            Details: "Setup script from the repository; no installer"
          },
          {
            Option: "Website",
            Details: "[remiqora.com](https://remiqora.com)"
          },
          {
            Option: "Privacy policy",
            Details: "None found; the website and README state what stays local"
          },
          {
            Option: "Source code",
            Details: "[GitHub repository](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "The release files come with SHA-256 sums. All releases so far are marked as pre-releases."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Remiqora",
        content: [
          "**The desktop installer downloads the engines on first launch.**"
        ],
        numberedItems: [
          "Download the Windows or macOS installer from the [0.10.0 release page](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) and compare it with SHA256SUMS.txt.",
          "Open it. On Windows choose More info, then Run anyway; on macOS use System Settings, Privacy & Security, Open Anyway.",
          "Let the app check your graphics card, driver, disk space and connection.",
          "Choose one folder for models and projects. It cannot be moved later.",
          "Select optional parts such as YuE2, stem separation or album covers; ACE-Step and the editor are always installed.",
          "On Linux, run setup_linux.sh and then prod_run_linux.sh instead; the maker calls these scripts community-contributed."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**The graphics card decides which engines and precision you can use.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Windows",
            "What the sources say": "NVIDIA RTX 20-series or newer, driver 580 or newer"
          },
          {
            Item: "Mac",
            "What the sources say": "Apple Silicon; the maker tested on an M5 with 24 GB"
          },
          {
            Item: "Video memory",
            "What the sources say": "YuE2 q4_0 for 8 GB cards, q8_0 about 9 GB; ACE Music about 13 GB; ACE-Step XL base 16 GB"
          },
          {
            Item: "Disk space",
            "What the sources say": "About 18 GB for ACE-Step, up to about 95 GB for everything"
          },
          {
            Item: "Internet",
            "What the sources say": "Needed for the model downloads; generation then works offline, per the maker"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Engine",
          "Makes",
          "Licence"
        ],
        rows: [
          {
            Engine: "YuE2-3B",
            Makes: "Full songs, instrumentals, notes-first",
            Licence: "CC BY-NC 4.0 plus creator permission"
          },
          {
            Engine: "ACE-Step 1.5",
            Makes: "Songs, covers, repainting, LoRA training",
            Licence: "MIT"
          },
          {
            Engine: "ACE Music V1 Flash",
            Makes: "Songs up to 10 minutes, edits",
            Licence: "Its community licence"
          },
          {
            Engine: "Stable Audio 3",
            Makes: "Instrumentals and sound effects",
            Licence: "Stability Community License"
          }
        ],
        note: "Demucs handles stem separation, Qwen3.5 writes prompts. ACE Music needs about 13 GB of video memory; YuE2 has a q4_0 build for 8 GB cards."
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The maker lists these features in the README and release notes.**"
        ],
        items: [
          "**Songs from a phrase** with a local prompt assistant (Qwen3.5) that writes style and lyrics.",
          "**Four engines** for songs with vocals, instrumentals and sound effects.",
          "**Editing finished songs** with ACE Music: replace a part, change the voice, check the lyrics. The 0.10.0 notes say this release was not yet tested on a Mac.",
          "**Stem separation** and MIDI transcription.",
          "**Multitrack editor** with effects, piano roll, drum grid and export to WAV, MP3, Reaper or DAWproject.",
          "**AI arranger** that adds drums, bass, strings or a new section.",
          "**Interface in 21 languages**, many of them unreviewed machine translations."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Type an idea in your own language, generate several takes and compare them in the library.",
          "Split a take into vocals and instruments, rearrange it in the editor and export the stems.",
          "Re-sing one line or section of a finished song with ACE Music.",
          "Train an ACE-Step LoRA on your own recordings."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Smart App Control left on:** on Windows 11 the engines then fail to start (error 4551), per the README.",
          "**Choosing a temporary folder:** the models and projects folder cannot be moved afterwards.",
          "**Opening the server to the network without protection:** there is no built-in login.",
          "**Selling company tracks made with YuE2:** companies need a licence from the YuE licensors."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The website says there is no account and no telemetry from Remiqora itself, and that the desktop app uploads nothing.** Prompts and tracks stay on your machine unless you switch on ACE Music online.",
          "Network use: model downloads, a once-daily version check that you can turn off, and ACE Music online, which is off by default and sends the style and lyrics to that service. The README says the server has no login, so open it to a home network only if you trust that network."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements."
          }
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
            App: "[YoVoice](/power-local-llm/yovoice-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Desktop studio for speech and voice work that also writes songs with local models"
          },
          {
            App: "[Murmur](/power-local-llm/murmur-review)",
            Platforms: "iOS",
            "Price / license": "Freemium / closed source",
            "Key difference": "iPhone app that composes instrumental music on the device"
          },
          {
            App: "[AudioSmith](/power-local-llm/audiosmith-review)",
            Platforms: "Mac",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Mac voice studio with speech, dubbing and music models"
          }
        ],
        note: "Check current prices and licences on each maker's page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can you sell music made with Remiqora?",
            a: "It depends on the engine. The YuE model licence lets individuals monetize YuE2 songs and requires companies to obtain a licence, while the Remiqora website calls YuE2 non-commercial. ACE-Step is MIT-licensed. Check each licence before you publish."
          },
          {
            q: "Is Remiqora free?",
            a: "Yes. The code is MIT-licensed, with no account or subscription. You supply the hardware."
          },
          {
            q: "Does it run on Intel Macs?",
            a: "No. The maker says Macs need Apple Silicon."
          },
          {
            q: "Is there a Linux installer?",
            a: "Not yet. Linux with an NVIDIA card runs from source through community-contributed scripts."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Remiqora offers an unusually wide local music workflow for a free app: several engines, stems and an editor in one place. The limits are just as clear: it is a pre-release with unsigned installers, needs a capable graphics card and large downloads, and the commercial rules differ by engine. It suits creators who read the licence of the engine they use; anyone who needs a finished, signed product should wait."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Remiqora website](https://remiqora.com): features, hardware, licences and privacy statements, read 1 January 2027.",
          "[README](https://github.com/inikolax/remiqora): engines, setup, troubleshooting, licences and warnings, read 1 January 2027.",
          "[Release v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0): new features, 29 December 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE): the individual creator permission, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[YoVoice Review](/power-local-llm/yovoice-review) — local speech and song studio",
          "[Murmur Review](/power-local-llm/murmur-review) — on-device instrumental music on iPhone",
          "[AudioSmith Review](/power-local-llm/audiosmith-review) — open-source Mac voice studio",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Remiqora Review: Free Local AI Music Studio With Stems",
      description: "Remiqora review: free MIT music studio that makes songs on your own computer and, since 0.10.0, can re-sing part of a finished track. Setup and GPU needs.",
      url: "https://www.promptquorum.com/power-local-llm/remiqora-review",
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
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Remiqora",
          operatingSystem: "Windows, macOS, Linux",
          softwareVersion: "0.10.0",
          url: "https://remiqora.com",
          applicationCategory: "MultimediaApplication"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/remiqora-review"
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
          name: "Remiqora Review: Free Local AI Music Studio With Stems",
          item: "https://www.promptquorum.com/power-local-llm/remiqora-review"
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
    title: "Remiqora Review: Kostenloses Musikstudio mit lokaler KI",
    seoTitle: "Remiqora Review: Kostenloses Musikstudio mit lokaler KI",
    intro: "Remiqora ist ein kostenloses Musikstudio unter MIT-Lizenz für Windows, macOS und Linux, das offene Songmodelle auf dem eigenen Rechner ausführt, mit Stem-Trennung und Mehrspur-Editor. Neueste Version: 0.10.0, eine Vorabversion vom 29. Dezember 2026 ([Versionshinweise](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "Remiqora Review: kostenloses MIT-Musikstudio auf dem eigenen Rechner, das seit 0.10.0 Teile fertiger Songs neu singen lässt. Einrichtung und GPU-Bedarf.",
    twitterDescription: "Remiqora Review: kostenloses MIT-Musikstudio auf dem eigenen Rechner, das seit 0.10.0 Teile fertiger Songs neu singen lässt. Einrichtung und GPU-Bedarf.",
    audience: "Musikerinnen, Musiker und Creator, die Songs lokal erzeugen und vorher Lizenzen, Hardware und Grenzen der Installer kennen wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora test",
      "lokaler ki musikgenerator",
      "yue2 ace-step lokale app",
      "ki songgenerator mit stems offline",
      "ki songs verkaufen yue2"
    ],
    leadAnswerBlock: "**Remiqora ist ein kostenloses lokales Musikstudio, das fertige Songs überarbeiten kann: Seit Version 0.10.0 kann die Engine ACE Music laut [Versionshinweisen](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) einen Teil neu singen oder die Singstimme ändern.** Außerdem erzeugt die App Songs, trennt sie in Stems und arrangiert sie in einem Mehrspur-Editor.",
    quickAnswerTop: {
      de: {
        question: "Warum lohnt sich ein Blick auf Remiqora?",
        answer: "Sie erzeugen Songs auf dem eigenen Rechner, trennen sie in Stems und arrangieren sie in einer App; mit ACE Music lässt sich laut Entwickler ein Teil eines fertigen Tracks neu singen. Ob Sie einen Song verkaufen dürfen, hängt von der verwendeten Engine ab.",
        bullets: [
          "Kostenlos unter MIT, ohne Konto.",
          "Braucht eine NVIDIA-RTX-Karte oder einen Mac mit Apple Silicon.",
          "Unsignierte, experimentelle Installer.",
          "Downloads von rund 18 GB bis rund 95 GB."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Remiqora installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Remiqora?",
        anchor: "what-is-remiqora"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Remiqora einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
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
            text: "Remiqora ist ein kostenloses Musikstudio, das Songs mit offenen KI-Modellen auf dem eigenen Rechner erzeugt und als Stems bearbeiten lässt."
          },
          {
            type: "plain-terms",
            text: "Sie geben eine Idee oder einen Text ein, wählen eine Engine und erhalten Takes, die sich in Gesang und Instrumente trennen, umarrangieren und exportieren lassen."
          }
        ],
        items: [
          "Version 0.10.0, eine Vorabversion vom 29. Dezember 2026.",
          "Code-Lizenz: MIT; jedes Modell hat eine eigene Lizenz.",
          "Desktop-Installer für Windows (NVIDIA) und Macs mit Apple Silicon; Linux läuft aus dem Quellcode.",
          "Die Installer sind unsigniert und laut Entwickler experimentell.",
          "Laut Entwickler bleiben Prompts und Tracks auf dem Rechner, solange Sie ACE Music online nicht aktivieren."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Remiqora nicht selbst getestet. Diese Rezension stützt sich auf Website, Repository, Versionsseiten und die YuE-Lizenz, gelesen am 1. Januar 2027. Dies ist keine Rechtsberatung."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Remiqora installieren",
        content: "**Prüfen Sie die Lizenz der Engine, bevor Sie einen Track veröffentlichen oder verkaufen.** Dies ist keine Rechtsberatung.",
        items: [
          "Verkaufen: Die [YuE-Modelllizenz](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) erlaubt Einzelpersonen, YuE2-Songs zu vermarkten; Firmen brauchen eine Lizenz. Laut Website ist YuE2 ausschließlich nicht kommerziell nutzbar. Die Lizenzkopie auf Hugging Face ist laut README reines CC BY-NC 4.0 ohne diese Erlaubnis.",
          "Andere Engines: Stable Audio 3 und ACE Music V1 Flash erlauben kommerzielle Nutzung mit Umsatzbedingungen; ACE Music verbietet, echte Sänger ohne Einwilligung zu imitieren und mit den Ergebnissen andere Modelle zu trainieren. Die Gewichte von SheetSage2 und MuScriptor stehen unter CC BY-NC 4.0. Der optionale Audio-Encoder von ACE Music, nötig für übernommene Stimmen oder Klänge und zum Bearbeiten von Songs, die nicht von ACE Music stammen, ist nur für Forschung, Lernen und private Nutzung freigegeben.",
          "Hardware: Windows braucht eine NVIDIA RTX ab der 20er-Serie mit Treiber 580 oder neuer; Intel-Macs werden nicht unterstützt.",
          "Installer: Sie sind unsigniert, daher warnt SmartScreen oder Gatekeeper, und laut README blockiert Smart App Control unter Windows 11 die Engines. Laden Sie nur von der [Releases-Seite](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) oder remiqora.com; der Entwickler warnt vor Kopien anderswo.",
          "Alternativen: [YoVoice](/de/power-local-llm/yovoice-review), [Murmur](/de/power-local-llm/murmur-review) oder [AudioSmith](/de/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "Was ist Remiqora?",
        content: [
          "**Remiqora vereint mehrere offene Musik-Engines in einer Oberfläche: YuE2, ACE-Step 1.5, Stable Audio 3 und ACE Music V1 Flash.** Dazu kommen Stem-Trennung mit Demucs, ein Noteneditor, eine Bibliothek, Albumcover und ein Mehrspur-Editor mit KI-Arrangeur.",
          "Entwickler ist Nikolay Cherkashin. Auf Website und im Repository fanden wir weder Firmenanschrift noch Impressum."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Laden Sie Remiqora von [remiqora.com](https://remiqora.com) oder der Releases-Seite auf GitHub; die App ist kostenlos.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Windows",
            Details: "[Setup-EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); NVIDIA RTX ab der 20er-Serie"
          },
          {
            Option: "macOS",
            Details: "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); nur Apple Silicon"
          },
          {
            Option: "Linux",
            Details: "Einrichtungsskript aus dem Repository; kein Installer"
          },
          {
            Option: "Website",
            Details: "[remiqora.com](https://remiqora.com)"
          },
          {
            Option: "Datenschutz",
            Details: "Keine Erklärung gefunden; Website und README beschreiben, was lokal bleibt"
          },
          {
            Option: "Quellcode",
            Details: "[GitHub-Repository](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "Zu den Release-Dateien gibt es SHA-256-Summen. Alle bisherigen Releases sind als Vorabversionen markiert."
      },
      setup: {
        id: "setup",
        title: "Remiqora einrichten",
        content: [
          "**Der Desktop-Installer lädt die Engines beim ersten Start.**"
        ],
        numberedItems: [
          "Laden Sie den Windows- oder macOS-Installer von der [Release-Seite 0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) und vergleichen Sie ihn mit SHA256SUMS.txt.",
          "Öffnen Sie ihn. Unter Windows wählen Sie „Weitere Informationen“ und „Trotzdem ausführen“; unter macOS Systemeinstellungen, Datenschutz & Sicherheit, „Dennoch öffnen“.",
          "Lassen Sie die App Grafikkarte, Treiber, Speicherplatz und Verbindung prüfen.",
          "Wählen Sie einen Ordner für Modelle und Projekte. Er lässt sich später nicht verschieben.",
          "Wählen Sie optionale Teile wie YuE2, Stem-Trennung oder Albumcover; ACE-Step und der Editor werden immer installiert.",
          "Unter Linux führen Sie stattdessen setup_linux.sh und dann prod_run_linux.sh aus; laut Entwickler stammen die Skripte aus der Community."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        content: [
          "**Die Grafikkarte entscheidet, welche Engines und welche Präzision nutzbar sind.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Windows",
            "Laut Quellen": "NVIDIA RTX ab der 20er-Serie, Treiber 580 oder neuer"
          },
          {
            Punkt: "Mac",
            "Laut Quellen": "Apple Silicon; laut Entwickler auf einem M5 mit 24 GB getestet"
          },
          {
            Punkt: "Grafikspeicher",
            "Laut Quellen": "YuE2 q4_0 für 8-GB-Karten, q8_0 rund 9 GB; ACE Music rund 13 GB; ACE-Step XL base 16 GB"
          },
          {
            Punkt: "Speicherplatz",
            "Laut Quellen": "Rund 18 GB für ACE-Step, bis rund 95 GB für alles"
          },
          {
            Punkt: "Internet",
            "Laut Quellen": "Für die Modell-Downloads nötig; danach laut Entwickler offline"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        columns: [
          "Engine",
          "Erzeugt",
          "Lizenz"
        ],
        rows: [
          {
            Engine: "YuE2-3B",
            Erzeugt: "Ganze Songs, Instrumentals, Noten zuerst",
            Lizenz: "CC BY-NC 4.0 plus Urhebererlaubnis"
          },
          {
            Engine: "ACE-Step 1.5",
            Erzeugt: "Songs, Cover, Neuabschnitte, LoRA-Training",
            Lizenz: "MIT"
          },
          {
            Engine: "ACE Music V1 Flash",
            Erzeugt: "Songs bis 10 Minuten, Bearbeitung",
            Lizenz: "Eigene Community-Lizenz"
          },
          {
            Engine: "Stable Audio 3",
            Erzeugt: "Instrumentals und Soundeffekte",
            Lizenz: "Stability Community License"
          }
        ],
        note: "Demucs trennt die Stems, Qwen3.5 schreibt Prompts. ACE Music braucht rund 13 GB Grafikspeicher; YuE2 hat eine q4_0-Variante für 8-GB-Karten."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen nennt der Entwickler im README und in den Versionshinweisen.**"
        ],
        items: [
          "**Songs aus einem Satz** mit einem lokalen Prompt-Assistenten (Qwen3.5), der Stil und Text schreibt.",
          "**Vier Engines** für Songs mit Gesang, Instrumentals und Soundeffekte.",
          "**Fertige Songs bearbeiten** mit ACE Music: Teil ersetzen, Stimme ändern, Text prüfen. Laut den Hinweisen zu 0.10.0 wurde diese Version noch nicht auf einem Mac getestet.",
          "**Stem-Trennung** und MIDI-Transkription.",
          "**Mehrspur-Editor** mit Effekten, Piano Roll, Drum-Raster und Export als WAV, MP3, Reaper oder DAWproject.",
          "**KI-Arrangeur**, der Schlagzeug, Bass, Streicher oder einen neuen Abschnitt ergänzt.",
          "**Oberfläche in 21 Sprachen**, viele davon ungeprüfte Maschinenübersetzungen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Geben Sie eine Idee in Ihrer Sprache ein, erzeugen Sie mehrere Takes und vergleichen Sie sie in der Bibliothek.",
          "Trennen Sie einen Take in Gesang und Instrumente, arrangieren Sie ihn neu und exportieren Sie die Stems.",
          "Lassen Sie mit ACE Music eine Zeile oder einen Abschnitt eines fertigen Songs neu singen.",
          "Trainieren Sie eine ACE-Step-LoRA mit eigenen Aufnahmen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Smart App Control bleibt aktiv:** Unter Windows 11 starten die Engines dann laut README nicht (Fehler 4551).",
          "**Temporären Ordner wählen:** Der Ordner für Modelle und Projekte lässt sich danach nicht verschieben.",
          "**Server ungeschützt im Netz freigeben:** Es gibt keine eingebaute Anmeldung.",
          "**Als Firma YuE2-Songs verkaufen:** Firmen brauchen eine Lizenz der YuE-Lizenzgeber."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Website gibt es weder Konto noch eigene Telemetrie, und die Desktop-App lädt nichts hoch.** Prompts und Tracks bleiben auf dem Rechner, solange Sie ACE Music online nicht einschalten.",
          "Netzzugriffe: Modell-Downloads, eine tägliche, abschaltbare Versionsprüfung und ACE Music online, das standardmäßig aus ist und Stil und Songtext an den Dienst sendet. Laut README hat der Server keine Anmeldung; geben Sie ihn daher nur in einem vertrauenswürdigen Netz frei."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben des Entwicklers."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[YoVoice](/de/power-local-llm/yovoice-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Desktop-Studio für Sprache und Stimmen, das mit lokalen Modellen auch Songs schreibt"
          },
          {
            App: "[Murmur](/de/power-local-llm/murmur-review)",
            Plattformen: "iOS",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "iPhone-App, die Instrumentalmusik auf dem Gerät komponiert"
          },
          {
            App: "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Mac-Sprachstudio mit Sprach-, Synchron- und Musikmodellen"
          }
        ],
        note: "Prüfen Sie aktuelle Preise und Lizenzen auf den Anbieterseiten."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Darf man mit Remiqora erzeugte Musik verkaufen?",
            a: "Das hängt von der Engine ab. Laut YuE-Modelllizenz dürfen Einzelpersonen YuE2-Songs vermarkten, Firmen brauchen eine Lizenz; die Remiqora-Website nennt YuE2 dagegen nicht kommerziell. ACE-Step steht unter MIT. Prüfen Sie vor der Veröffentlichung jede Lizenz."
          },
          {
            q: "Ist Remiqora kostenlos?",
            a: "Ja. Der Code steht unter MIT, ohne Konto und Abo. Die Hardware stellen Sie."
          },
          {
            q: "Läuft es auf Intel-Macs?",
            a: "Nein. Laut Entwickler ist Apple Silicon nötig."
          },
          {
            q: "Gibt es einen Linux-Installer?",
            a: "Noch nicht. Unter Linux mit NVIDIA-Karte läuft die App aus dem Quellcode über Skripte aus der Community."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Remiqora bietet für eine kostenlose App einen ungewöhnlich breiten lokalen Musik-Workflow: mehrere Engines, Stems und Editor an einem Ort. Die Grenzen sind ebenso klar: Vorabversion mit unsignierten Installern, eine leistungsfähige Grafikkarte, große Downloads und je nach Engine andere Regeln für kommerzielle Nutzung. Geeignet für alle, die die Lizenz ihrer Engine lesen; wer ein fertiges, signiertes Produkt braucht, sollte warten."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Remiqora-Website](https://remiqora.com): Funktionen, Hardware, Lizenzen und Datenschutzaussagen, gelesen am 1. Januar 2027.",
          "[README](https://github.com/inikolax/remiqora): Engines, Einrichtung, Fehlerbehebung, Lizenzen und Warnungen, gelesen am 1. Januar 2027.",
          "[Release v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0): neue Funktionen, 29. Dezember 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE): die Erlaubnis für Einzelschaffende, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[YoVoice Review](/de/power-local-llm/yovoice-review) — lokales Sprach- und Songstudio",
          "[Murmur Review](/de/power-local-llm/murmur-review) — Instrumentalmusik auf dem iPhone",
          "[AudioSmith Review](/de/power-local-llm/audiosmith-review) — Open-Source-Sprachstudio für den Mac",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick"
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
    title: "Remiqora, avis : studio musical gratuit à IA locale",
    seoTitle: "Remiqora, avis : studio musical gratuit à IA locale",
    intro: "Remiqora est un studio musical gratuit sous licence MIT pour Windows, macOS et Linux, qui exécute des modèles de chansons ouverts sur votre ordinateur, avec séparation de pistes et éditeur multipiste. Dernière version : 0.10.0, une préversion du 29 décembre 2026 ([notes de version](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "Avis Remiqora : studio musical MIT gratuit sur votre ordinateur qui, depuis la 0.10.0, peut rechanter une partie d’un morceau fini. Installation et GPU.",
    twitterDescription: "Avis Remiqora : studio musical MIT gratuit sur votre ordinateur qui, depuis la 0.10.0, peut rechanter une partie d’un morceau fini. Installation et GPU.",
    audience: "Musiciens et créateurs qui veulent générer des chansons en local et connaître d’abord les licences, le matériel et les limites des installateurs.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "avis remiqora",
      "générateur de musique ia local",
      "application locale yue2 ace-step",
      "générateur de chansons ia avec stems hors ligne",
      "vendre une chanson ia yue2"
    ],
    leadAnswerBlock: "**Remiqora est un studio musical local et gratuit capable de retravailler un morceau terminé : depuis la version 0.10.0, son moteur ACE Music peut rechanter un passage ou changer la voix, selon les [notes de version](https://github.com/inikolax/remiqora/releases/tag/v0.10.0).** Il génère aussi des chansons, les sépare en pistes et les arrange dans un éditeur multipiste.",
    quickAnswerTop: {
      fr: {
        question: "Pourquoi essayer Remiqora ?",
        answer: "Vous créez des chansons sur votre ordinateur, les séparez en pistes et les arrangez dans une seule application ; avec ACE Music, l’auteur indique qu’on peut rechanter un passage d’un morceau terminé. Le droit de vendre une chanson dépend du moteur qui l’a produite.",
        bullets: [
          "Gratuit sous licence MIT, sans compte.",
          "Exige une carte NVIDIA RTX ou un Mac Apple Silicon.",
          "Installateurs non signés et expérimentaux.",
          "Téléchargements d’environ 18 à 95 Go."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Remiqora",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Remiqora ?",
        anchor: "what-is-remiqora"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Remiqora",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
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
            text: "Remiqora est un studio musical gratuit qui génère des chansons avec des modèles d’IA ouverts sur votre ordinateur et permet de les éditer en pistes séparées."
          },
          {
            type: "plain-terms",
            text: "Vous saisissez une idée ou des paroles, choisissez un moteur et obtenez des prises à séparer en voix et instruments, réarranger et exporter."
          }
        ],
        items: [
          "Version 0.10.0, préversion du 29 décembre 2026.",
          "Licence du code : MIT ; chaque modèle a sa propre licence.",
          "Installateurs pour Windows (NVIDIA) et Mac Apple Silicon ; sous Linux, depuis les sources.",
          "Installateurs non signés, qualifiés d’expérimentaux par l’auteur.",
          "Selon l’auteur, prompts et morceaux restent sur votre machine tant qu’ACE Music en ligne est désactivé."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé Remiqora lui-même. Cet avis s’appuie sur le site, le dépôt, les pages de version et la licence YuE, lus le 1 janvier 2027. Ceci ne constitue pas un conseil juridique."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Remiqora",
        content: "**Vérifiez la licence du moteur avant de publier ou de vendre un morceau.** Ceci ne constitue pas un conseil juridique.",
        items: [
          "Vente : la [licence du modèle YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) autorise les particuliers à monétiser les chansons YuE2 ; les entreprises doivent obtenir une licence. Le site indique que YuE2 est réservé à un usage non commercial. Selon le README, la copie de la licence sur Hugging Face est une CC BY-NC 4.0 simple, sans cette autorisation.",
          "Autres moteurs : Stable Audio 3 et ACE Music V1 Flash autorisent l’usage commercial sous conditions de chiffre d’affaires ; ACE Music interdit d’imiter un vrai chanteur sans son accord et d’entraîner d’autres modèles avec ses résultats. Les poids de SheetSage2 et MuScriptor sont en CC BY-NC 4.0. L’encodeur audio optionnel d’ACE Music, requis pour reprendre une voix ou un son ou pour modifier des morceaux non créés par ACE Music, est réservé à la recherche, à l’apprentissage et à l’usage personnel.",
          "Matériel : sous Windows, une NVIDIA RTX série 20 ou plus récente avec pilote 580 ou plus ; les Mac Intel ne sont pas pris en charge.",
          "Installateurs : non signés, ils déclenchent SmartScreen ou Gatekeeper, et le README indique que Smart App Control de Windows 11 bloque les moteurs. Téléchargez seulement depuis la [page des versions](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) ou remiqora.com ; l’auteur met en garde contre les copies ailleurs.",
          "Alternatives : [YoVoice](/fr/power-local-llm/yovoice-review), [Murmur](/fr/power-local-llm/murmur-review) ou [AudioSmith](/fr/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "Qu’est-ce que Remiqora ?",
        content: [
          "**Remiqora réunit plusieurs moteurs musicaux ouverts dans une interface : YuE2, ACE-Step 1.5, Stable Audio 3 et ACE Music V1 Flash.** S’y ajoutent la séparation de pistes avec Demucs, un éditeur de notes, une bibliothèque, des pochettes et un éditeur multipiste avec arrangeur IA.",
          "Le développeur est Nikolay Cherkashin. Ni adresse d’entreprise ni mentions légales n’ont été trouvées sur le site ou dans le dépôt."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Téléchargez Remiqora sur [remiqora.com](https://remiqora.com) ou la page des versions GitHub ; c’est gratuit.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Windows",
            "Détails": "[Installateur EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) ; NVIDIA RTX série 20 ou plus récente"
          },
          {
            Option: "macOS",
            "Détails": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) ; Apple Silicon uniquement"
          },
          {
            Option: "Linux",
            "Détails": "Script d’installation du dépôt ; pas d’installateur"
          },
          {
            Option: "Site web",
            "Détails": "[remiqora.com](https://remiqora.com)"
          },
          {
            Option: "Confidentialité",
            "Détails": "Aucune politique trouvée ; le site et le README décrivent ce qui reste local"
          },
          {
            Option: "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "Les fichiers de version ont des sommes SHA-256. Toutes les versions publiées sont marquées comme préversions."
      },
      setup: {
        id: "setup",
        title: "Installer Remiqora",
        content: [
          "**L’installateur de bureau télécharge les moteurs au premier lancement.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur Windows ou macOS depuis la [page de la version 0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) et comparez-le avec SHA256SUMS.txt.",
          "Ouvrez-le. Sous Windows, choisissez « Informations complémentaires » puis « Exécuter quand même » ; sous macOS, Réglages Système, Confidentialité et sécurité, « Ouvrir quand même ».",
          "Laissez l’application vérifier la carte graphique, le pilote, l’espace disque et la connexion.",
          "Choisissez un dossier pour les modèles et les projets. Il ne pourra pas être déplacé.",
          "Sélectionnez les options (YuE2, séparation de pistes, pochettes) ; ACE-Step et l’éditeur sont toujours installés.",
          "Sous Linux, lancez plutôt setup_linux.sh puis prod_run_linux.sh ; selon l’auteur, ces scripts viennent de la communauté."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**La carte graphique détermine les moteurs et la précision utilisables.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Windows",
            "Selon les sources": "NVIDIA RTX série 20 ou plus récente, pilote 580 ou plus"
          },
          {
            "Élément": "Mac",
            "Selon les sources": "Apple Silicon ; testé par l’auteur sur un M5 de 24 Go"
          },
          {
            "Élément": "Mémoire vidéo",
            "Selon les sources": "YuE2 q4_0 pour les cartes 8 Go, q8_0 environ 9 Go ; ACE Music environ 13 Go ; ACE-Step XL base 16 Go"
          },
          {
            "Élément": "Espace disque",
            "Selon les sources": "Environ 18 Go pour ACE-Step, jusqu’à environ 95 Go pour tout"
          },
          {
            "Élément": "Internet",
            "Selon les sources": "Nécessaire pour télécharger les modèles ; ensuite hors ligne, selon l’auteur"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        columns: [
          "Moteur",
          "Produit",
          "Licence"
        ],
        rows: [
          {
            Moteur: "YuE2-3B",
            Produit: "Chansons, instrumentaux, mode notes d’abord",
            Licence: "CC BY-NC 4.0 plus permission créateur"
          },
          {
            Moteur: "ACE-Step 1.5",
            Produit: "Chansons, reprises, retouches, LoRA",
            Licence: "MIT"
          },
          {
            Moteur: "ACE Music V1 Flash",
            Produit: "Chansons jusqu’à 10 minutes, retouches",
            Licence: "Sa licence communautaire"
          },
          {
            Moteur: "Stable Audio 3",
            Produit: "Instrumentaux et effets sonores",
            Licence: "Stability Community License"
          }
        ],
        note: "Demucs sépare les pistes, Qwen3.5 écrit les prompts. ACE Music demande environ 13 Go de mémoire vidéo ; YuE2 propose une version q4_0 pour les cartes 8 Go."
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**L’auteur cite ces fonctions dans le README et les notes de version.**"
        ],
        items: [
          "**Des chansons à partir d’une phrase** avec un assistant local (Qwen3.5) qui écrit le style et les paroles.",
          "**Quatre moteurs** pour chansons chantées, instrumentaux et effets sonores.",
          "**Retouche de morceaux finis** avec ACE Music : remplacer un passage, changer la voix, vérifier les paroles. Les notes de la 0.10.0 précisent qu’elle n’a pas encore été testée sur Mac.",
          "**Séparation de pistes** et transcription MIDI.",
          "**Éditeur multipiste** avec effets, piano roll, grille de batterie et export WAV, MP3, Reaper ou DAWproject.",
          "**Arrangeur IA** qui ajoute batterie, basse, cordes ou une nouvelle section.",
          "**Interface en 21 langues**, dont beaucoup en traduction automatique non relue."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Saisissez une idée dans votre langue, générez plusieurs prises et comparez-les dans la bibliothèque.",
          "Séparez une prise en voix et instruments, réarrangez-la et exportez les pistes.",
          "Faites rechanter un vers ou un passage d’un morceau terminé avec ACE Music.",
          "Entraînez une LoRA ACE-Step sur vos propres enregistrements."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Laisser Smart App Control activé :** sous Windows 11, les moteurs ne démarrent alors pas (erreur 4551), selon le README.",
          "**Choisir un dossier temporaire :** le dossier des modèles et projets ne peut plus être déplacé.",
          "**Ouvrir le serveur au réseau sans protection :** aucune authentification n’est intégrée.",
          "**Vendre en tant qu’entreprise des morceaux YuE2 :** il faut une licence des détenteurs de YuE."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le site, il n’y a ni compte ni télémétrie propre à Remiqora, et l’application de bureau ne téléverse rien.** Prompts et morceaux restent sur votre machine tant qu’ACE Music en ligne est désactivé.",
          "Accès réseau : téléchargement des modèles, une vérification quotidienne de version désactivable, et ACE Music en ligne, désactivé par défaut, qui envoie le style et les paroles au service. Selon le README, le serveur n’a pas d’authentification : ne l’ouvrez qu’à un réseau de confiance."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s’agit des déclarations de l’auteur."
          }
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
            Application: "[YoVoice](/fr/power-local-llm/yovoice-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Studio de bureau pour la voix, qui écrit aussi des chansons avec des modèles locaux"
          },
          {
            Application: "[Murmur](/fr/power-local-llm/murmur-review)",
            Plateformes: "iOS",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Application iPhone qui compose de la musique instrumentale sur l’appareil"
          },
          {
            Application: "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            Plateformes: "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Studio vocal pour Mac avec modèles de voix, doublage et musique"
          }
        ],
        note: "Vérifiez les prix et licences actuels chez chaque éditeur."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Peut-on vendre la musique créée avec Remiqora ?",
            a: "Cela dépend du moteur. La licence du modèle YuE permet aux particuliers de monétiser les chansons YuE2 et impose une licence aux entreprises, alors que le site de Remiqora qualifie YuE2 de non commercial. ACE-Step est sous MIT. Vérifiez chaque licence avant de publier."
          },
          {
            q: "Remiqora est-il gratuit ?",
            a: "Oui. Le code est sous licence MIT, sans compte ni abonnement. Vous fournissez le matériel."
          },
          {
            q: "Fonctionne-t-il sur les Mac Intel ?",
            a: "Non. Selon l’auteur, Apple Silicon est requis."
          },
          {
            q: "Y a-t-il un installateur Linux ?",
            a: "Pas encore. Sous Linux avec une carte NVIDIA, on l’exécute depuis les sources avec des scripts communautaires."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Remiqora offre, pour une application gratuite, un flux musical local très large : plusieurs moteurs, des pistes séparées et un éditeur au même endroit. Les limites sont tout aussi nettes : préversion à installateurs non signés, carte graphique solide, gros téléchargements et règles commerciales différentes selon le moteur. Elle convient à qui lit la licence de son moteur ; qui veut un produit fini et signé devrait attendre."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Remiqora](https://remiqora.com) : fonctions, matériel, licences et confidentialité, lus le 1 janvier 2027.",
          "[README](https://github.com/inikolax/remiqora) : moteurs, installation, dépannage, licences et avertissements, lus le 1 janvier 2027.",
          "[Version v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) : nouveautés, 29 décembre 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) : l’autorisation accordée aux créateurs individuels, lue le 1 janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de YoVoice](/fr/power-local-llm/yovoice-review) — studio local de voix et de chansons",
          "[Test de Murmur](/fr/power-local-llm/murmur-review) — musique instrumentale sur iPhone",
          "[Test d’AudioSmith](/fr/power-local-llm/audiosmith-review) — studio vocal libre pour Mac",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tout le catalogue des outils d’IA locale"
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
    title: "Reseña de Remiqora: estudio musical gratis con IA local",
    seoTitle: "Reseña de Remiqora: estudio musical gratis con IA local",
    intro: "Remiqora es un estudio musical gratuito con licencia MIT para Windows, macOS y Linux que ejecuta modelos abiertos de canciones en tu ordenador, con separación de pistas y editor multipista. Última versión: 0.10.0, preliminar del 29 de diciembre de 2026 ([notas de la versión](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "Reseña de Remiqora: estudio musical MIT gratis en tu ordenador que, desde la 0.10.0, puede volver a cantar una parte de una canción. Instalación y GPU.",
    twitterDescription: "Reseña de Remiqora: estudio musical MIT gratis en tu ordenador que, desde la 0.10.0, puede volver a cantar una parte de una canción. Instalación y GPU.",
    audience: "Músicos y creadores que quieren generar canciones en local y conocer antes las licencias, el hardware y los límites de los instaladores.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora opiniones",
      "generador de música ia local",
      "app local yue2 ace-step",
      "generador de canciones ia con pistas sin conexión",
      "vender canciones ia yue2"
    ],
    leadAnswerBlock: "**Remiqora es un estudio musical local y gratuito capaz de retocar una canción terminada: desde la versión 0.10.0 su motor ACE Music puede volver a cantar una parte o cambiar la voz, según las [notas de la versión](https://github.com/inikolax/remiqora/releases/tag/v0.10.0).** También genera canciones, las separa en pistas y las arregla en un editor multipista.",
    quickAnswerTop: {
      es: {
        question: "¿Por qué probar Remiqora?",
        answer: "Creas canciones en tu ordenador, las separas en pistas y las arreglas en una sola app; según el autor, con ACE Music puedes volver a cantar una parte de un tema terminado. Que puedas vender una canción depende del motor que la creó.",
        bullets: [
          "Gratis con licencia MIT, sin cuenta.",
          "Requiere una tarjeta NVIDIA RTX o un Mac con Apple Silicon.",
          "Instaladores experimentales sin firmar.",
          "Descargas de unos 18 a 95 GB."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Remiqora",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Remiqora?",
        anchor: "what-is-remiqora"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Remiqora",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
            text: "Remiqora es un estudio musical gratuito que genera canciones con modelos de IA abiertos en tu ordenador y permite editarlas por pistas."
          },
          {
            type: "plain-terms",
            text: "Escribes una idea o una letra, eliges un motor y obtienes tomas que puedes separar en voz e instrumentos, reordenar y exportar."
          }
        ],
        items: [
          "Versión 0.10.0, preliminar del 29 de diciembre de 2026.",
          "Licencia del código: MIT; cada modelo tiene la suya.",
          "Instaladores para Windows (NVIDIA) y Mac con Apple Silicon; en Linux, desde el código.",
          "Los instaladores no están firmados y el autor los llama experimentales.",
          "Según el autor, las indicaciones y canciones se quedan en tu equipo mientras no actives ACE Music en línea."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Remiqora por sí mismo. Esta reseña se basa en la web, el repositorio, las páginas de versiones y la licencia de YuE, leídos el 1 de enero de 2027. Esto no es asesoramiento legal."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Remiqora",
        content: "**Comprueba la licencia del motor antes de publicar o vender una canción.** Esto no es asesoramiento legal.",
        items: [
          "Venta: la [licencia del modelo YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) permite a particulares monetizar canciones de YuE2; las empresas necesitan licencia. La web dice que YuE2 es solo para uso no comercial. Según el README, la copia de la licencia en Hugging Face es CC BY-NC 4.0 sin ese permiso.",
          "Otros motores: Stable Audio 3 y ACE Music V1 Flash permiten uso comercial con condiciones de ingresos; ACE Music prohíbe imitar a un cantante real sin consentimiento y entrenar otros modelos con sus resultados. Los pesos de SheetSage2 y MuScriptor son CC BY-NC 4.0. El codificador de audio opcional de ACE Music, necesario para tomar una voz o un sonido o para editar canciones que no creó ACE Music, es solo para investigación, aprendizaje y uso personal.",
          "Hardware: en Windows hace falta una NVIDIA RTX serie 20 o posterior con controlador 580 o superior; los Mac con Intel no son compatibles.",
          "Instaladores: sin firma, así que SmartScreen o Gatekeeper avisan, y el README dice que Smart App Control de Windows 11 bloquea los motores. Descarga solo desde la [página de versiones](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) o remiqora.com; el autor advierte de copias en otros sitios.",
          "Alternativas: [YoVoice](/es/power-local-llm/yovoice-review), [Murmur](/es/power-local-llm/murmur-review) o [AudioSmith](/es/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "¿Qué es Remiqora?",
        content: [
          "**Remiqora reúne varios motores musicales abiertos en una interfaz: YuE2, ACE-Step 1.5, Stable Audio 3 y ACE Music V1 Flash.** Añade separación de pistas con Demucs, un editor de notas, biblioteca, portadas y un editor multipista con arreglista de IA.",
          "El desarrollador es Nikolay Cherkashin. No se encontró dirección de empresa ni aviso legal en la web ni en el repositorio."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga Remiqora desde [remiqora.com](https://remiqora.com) o la página de versiones en GitHub; es gratis.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Windows",
            Detalles: "[Instalador EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); NVIDIA RTX serie 20 o posterior"
          },
          {
            "Opción": "macOS",
            Detalles: "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); solo Apple Silicon"
          },
          {
            "Opción": "Linux",
            Detalles: "Script del repositorio; no hay instalador"
          },
          {
            "Opción": "Web",
            Detalles: "[remiqora.com](https://remiqora.com)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "No se encontró política; la web y el README describen qué queda en local"
          },
          {
            "Opción": "Código fuente",
            Detalles: "[Repositorio de GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "Los archivos de la versión incluyen sumas SHA-256. Todas las versiones publicadas figuran como preliminares."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Remiqora",
        content: [
          "**El instalador de escritorio descarga los motores en el primer arranque.**"
        ],
        numberedItems: [
          "Descarga el instalador de Windows o macOS desde la [página de la versión 0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) y compáralo con SHA256SUMS.txt.",
          "Ábrelo. En Windows elige «Más información» y «Ejecutar de todas formas»; en macOS, Ajustes del Sistema, Privacidad y seguridad, «Abrir igualmente».",
          "Deja que la app compruebe la tarjeta gráfica, el controlador, el disco y la conexión.",
          "Elige una carpeta para modelos y proyectos. Después no se puede mover.",
          "Marca las partes opcionales (YuE2, separación de pistas, portadas); ACE-Step y el editor se instalan siempre.",
          "En Linux ejecuta setup_linux.sh y después prod_run_linux.sh; según el autor, son scripts de la comunidad."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**La tarjeta gráfica decide qué motores y qué precisión puedes usar.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Windows",
            "Lo que dicen las fuentes": "NVIDIA RTX serie 20 o posterior, controlador 580 o superior"
          },
          {
            Elemento: "Mac",
            "Lo que dicen las fuentes": "Apple Silicon; el autor probó un M5 con 24 GB"
          },
          {
            Elemento: "Memoria de vídeo",
            "Lo que dicen las fuentes": "YuE2 q4_0 para tarjetas de 8 GB, q8_0 unos 9 GB; ACE Music unos 13 GB; ACE-Step XL base 16 GB"
          },
          {
            Elemento: "Espacio en disco",
            "Lo que dicen las fuentes": "Unos 18 GB para ACE-Step, hasta unos 95 GB para todo"
          },
          {
            Elemento: "Internet",
            "Lo que dicen las fuentes": "Necesario para descargar modelos; después sin conexión, según el autor"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        columns: [
          "Motor",
          "Genera",
          "Licencia"
        ],
        rows: [
          {
            Motor: "YuE2-3B",
            Genera: "Canciones, instrumentales, modo de notas",
            Licencia: "CC BY-NC 4.0 más permiso de creador"
          },
          {
            Motor: "ACE-Step 1.5",
            Genera: "Canciones, versiones, retoques, LoRA",
            Licencia: "MIT"
          },
          {
            Motor: "ACE Music V1 Flash",
            Genera: "Canciones de hasta 10 minutos, edición",
            Licencia: "Su licencia comunitaria"
          },
          {
            Motor: "Stable Audio 3",
            Genera: "Instrumentales y efectos de sonido",
            Licencia: "Stability Community License"
          }
        ],
        note: "Demucs separa las pistas y Qwen3.5 escribe indicaciones. ACE Music necesita unos 13 GB de memoria de vídeo; YuE2 tiene una versión q4_0 para tarjetas de 8 GB."
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**El autor enumera estas funciones en el README y en las notas de versión.**"
        ],
        items: [
          "**Canciones desde una frase** con un asistente local (Qwen3.5) que escribe estilo y letra.",
          "**Cuatro motores** para canciones con voz, instrumentales y efectos de sonido.",
          "**Edición de canciones terminadas** con ACE Music: sustituir una parte, cambiar la voz, revisar la letra. Las notas de la 0.10.0 dicen que aún no se ha probado en Mac.",
          "**Separación de pistas** y transcripción MIDI.",
          "**Editor multipista** con efectos, piano roll, rejilla de batería y exportación a WAV, MP3, Reaper o DAWproject.",
          "**Arreglista de IA** que añade batería, bajo, cuerdas o una sección nueva.",
          "**Interfaz en 21 idiomas**, muchos en traducción automática sin revisar."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Escribe una idea en tu idioma, genera varias tomas y compáralas en la biblioteca.",
          "Separa una toma en voz e instrumentos, reordénala en el editor y exporta las pistas.",
          "Vuelve a cantar un verso o una sección de una canción terminada con ACE Music.",
          "Entrena una LoRA de ACE-Step con tus propias grabaciones."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Dejar Smart App Control activado:** en Windows 11 los motores no arrancan (error 4551), según el README.",
          "**Elegir una carpeta temporal:** la carpeta de modelos y proyectos no se puede mover después.",
          "**Abrir el servidor a la red sin protección:** no tiene inicio de sesión integrado.",
          "**Vender como empresa canciones de YuE2:** hace falta una licencia de los licenciantes de YuE."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la web, no hay cuenta ni telemetría propia de Remiqora, y la app de escritorio no sube nada.** Las indicaciones y canciones se quedan en tu equipo mientras no actives ACE Music en línea.",
          "Uso de la red: descarga de modelos, una comprobación diaria de versión que se puede desactivar y ACE Music en línea, desactivado por defecto, que envía el estilo y la letra al servicio. Según el README, el servidor no tiene inicio de sesión: ábrelo solo a una red de confianza."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor."
          }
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
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[YoVoice](/es/power-local-llm/yovoice-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Estudio de escritorio para voz que también compone canciones con modelos locales"
          },
          {
            App: "[Murmur](/es/power-local-llm/murmur-review)",
            Plataformas: "iOS",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "App de iPhone que compone música instrumental en el dispositivo"
          },
          {
            App: "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            Plataformas: "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Estudio de voz para Mac con modelos de voz, doblaje y música"
          }
        ],
        note: "Consulta precios y licencias actuales en la página de cada autor."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Se puede vender la música creada con Remiqora?",
            a: "Depende del motor. La licencia del modelo YuE permite a particulares monetizar canciones de YuE2 y exige licencia a las empresas, mientras que la web de Remiqora dice que YuE2 no es comercial. ACE-Step es MIT. Revisa cada licencia antes de publicar."
          },
          {
            q: "¿Es gratis Remiqora?",
            a: "Sí. El código tiene licencia MIT, sin cuenta ni suscripción. El hardware lo pones tú."
          },
          {
            q: "¿Funciona en Mac con Intel?",
            a: "No. Según el autor hace falta Apple Silicon."
          },
          {
            q: "¿Hay instalador para Linux?",
            a: "Todavía no. En Linux con tarjeta NVIDIA se ejecuta desde el código con scripts de la comunidad."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Remiqora ofrece, para ser gratuita, un flujo musical local muy amplio: varios motores, pistas separadas y editor en un mismo lugar. Los límites son igual de claros: versión preliminar con instaladores sin firmar, una buena tarjeta gráfica, descargas grandes y reglas comerciales distintas según el motor. Encaja con quien lee la licencia de su motor; quien necesite un producto terminado y firmado debería esperar."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Remiqora](https://remiqora.com): funciones, hardware, licencias y privacidad, leído el 1 de enero de 2027.",
          "[README](https://github.com/inikolax/remiqora): motores, instalación, solución de problemas, licencias y avisos, leído el 1 de enero de 2027.",
          "[Versión v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0): novedades, 29 de diciembre de 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE): el permiso para creadores individuales, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de YoVoice](/es/power-local-llm/yovoice-review) — estudio local de voz y canciones",
          "[Análisis de Murmur](/es/power-local-llm/murmur-review) — música instrumental en el iPhone",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review) — estudio de voz libre para Mac",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    title: "Análise do Remiqora: estúdio musical grátis com IA local",
    seoTitle: "Análise do Remiqora: estúdio musical grátis com IA local",
    intro: "O Remiqora é um estúdio musical gratuito com licença MIT para Windows, macOS e Linux que roda modelos abertos de canções no seu computador, com separação de faixas e editor multipista. Versão mais recente: 0.10.0, uma pré-versão de 29 de dezembro de 2026 ([notas da versão](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "Análise do Remiqora: estúdio musical MIT grátis no seu computador que, desde a 0.10.0, refaz o vocal de um trecho de música pronta. Instalação e GPU.",
    twitterDescription: "Análise do Remiqora: estúdio musical MIT grátis no seu computador que, desde a 0.10.0, refaz o vocal de um trecho de música pronta. Instalação e GPU.",
    audience: "Músicos e criadores que querem gerar canções localmente e conhecer antes as licenças, o hardware e os limites dos instaladores.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora análise",
      "gerador de música ia local",
      "app local yue2 ace-step",
      "gerador de canções ia com stems offline",
      "vender música ia yue2"
    ],
    leadAnswerBlock: "**O Remiqora é um estúdio musical local e gratuito capaz de retrabalhar uma música pronta: desde a versão 0.10.0, o motor ACE Music pode cantar de novo um trecho ou mudar a voz, segundo as [notas da versão](https://github.com/inikolax/remiqora/releases/tag/v0.10.0).** Ele também gera músicas, separa-as em stems e faz o arranjo em um editor multipista.",
    quickAnswerTop: {
      pt: {
        question: "Por que experimentar o Remiqora?",
        answer: "Você cria músicas no seu computador, separa em stems e arranja tudo em um só app; segundo o autor, com o ACE Music dá para cantar de novo um trecho de uma faixa pronta. Poder vender uma música depende do motor que a criou.",
        bullets: [
          "Gratuito sob licença MIT, sem conta.",
          "Exige uma placa NVIDIA RTX ou um Mac com Apple Silicon.",
          "Instaladores experimentais sem assinatura.",
          "Downloads de cerca de 18 a 95 GB."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Remiqora",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Remiqora?",
        anchor: "what-is-remiqora"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Remiqora",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
            text: "O Remiqora é um estúdio musical gratuito que gera canções com modelos de IA abertos no seu computador e permite editá-las em faixas."
          },
          {
            type: "plain-terms",
            text: "Você escreve uma ideia ou letra, escolhe um motor e recebe tomadas que pode separar em voz e instrumentos, rearranjar e exportar."
          }
        ],
        items: [
          "Versão 0.10.0, pré-versão de 29 de dezembro de 2026.",
          "Licença do código: MIT; cada modelo tem a sua.",
          "Instaladores para Windows (NVIDIA) e Macs com Apple Silicon; no Linux, a partir do código-fonte.",
          "Os instaladores não são assinados e o autor os chama de experimentais.",
          "Segundo o autor, prompts e faixas ficam no seu computador enquanto o ACE Music online estiver desativado."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Remiqora na prática. Esta análise se baseia no site, no repositório, nas páginas de versões e na licença do YuE, lidos em 1 de janeiro de 2027. Isto não é aconselhamento jurídico."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Remiqora",
        content: "**Confira a licença do motor antes de publicar ou vender uma faixa.** Isto não é aconselhamento jurídico.",
        items: [
          "Venda: a [licença do modelo YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) permite que pessoas físicas monetizem músicas do YuE2; empresas precisam de licença. O site diz que o YuE2 é só para uso não comercial. Segundo o README, a cópia da licença no Hugging Face é CC BY-NC 4.0 sem essa permissão.",
          "Outros motores: Stable Audio 3 e ACE Music V1 Flash permitem uso comercial com condições de faturamento; o ACE Music proíbe imitar um cantor real sem consentimento e treinar outros modelos com os resultados. Os pesos do SheetSage2 e do MuScriptor são CC BY-NC 4.0. O codificador de áudio opcional do ACE Music, necessário para usar uma voz ou um som ou para editar músicas não criadas pelo ACE Music, é só para pesquisa, aprendizado e uso pessoal.",
          "Hardware: no Windows, é preciso uma NVIDIA RTX série 20 ou mais nova com driver 580 ou superior; Macs com Intel não são compatíveis.",
          "Instaladores: sem assinatura, por isso o SmartScreen ou o Gatekeeper avisam, e o README diz que o Smart App Control do Windows 11 bloqueia os motores. Baixe só pela [página de versões](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) ou pelo remiqora.com; o autor alerta contra cópias em outros lugares.",
          "Alternativas: [YoVoice](/pt/power-local-llm/yovoice-review), [Murmur](/pt/power-local-llm/murmur-review) ou [AudioSmith](/pt/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "O que é o Remiqora?",
        content: [
          "**O Remiqora junta vários motores musicais abertos em uma interface: YuE2, ACE-Step 1.5, Stable Audio 3 e ACE Music V1 Flash.** Soma separação de faixas com Demucs, editor de notas, biblioteca, capas e um editor multipista com arranjador de IA.",
          "O desenvolvedor é Nikolay Cherkashin. Não encontramos endereço de empresa nem aviso legal no site ou no repositório."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Baixe o Remiqora em [remiqora.com](https://remiqora.com) ou na página de versões do GitHub; é grátis.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Windows",
            Detalhes: "[Instalador EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); NVIDIA RTX série 20 ou mais nova"
          },
          {
            "Opção": "macOS",
            Detalhes: "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0); só Apple Silicon"
          },
          {
            "Opção": "Linux",
            Detalhes: "Script do repositório; sem instalador"
          },
          {
            "Opção": "Site",
            Detalhes: "[remiqora.com](https://remiqora.com)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "Nenhuma política encontrada; o site e o README descrevem o que fica local"
          },
          {
            "Opção": "Código-fonte",
            Detalhes: "[Repositório no GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "Os arquivos da versão têm somas SHA-256. Todas as versões publicadas até agora são marcadas como prévias."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Remiqora",
        content: [
          "**O instalador de desktop baixa os motores na primeira execução.**"
        ],
        numberedItems: [
          "Baixe o instalador para Windows ou macOS na [página da versão 0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) e compare-o com o SHA256SUMS.txt.",
          "Abra-o. No Windows, escolha “Mais informações” e “Executar assim mesmo”; no macOS, Ajustes do Sistema, Privacidade e Segurança, “Abrir Mesmo Assim”.",
          "Deixe o app verificar a placa de vídeo, o driver, o espaço em disco e a conexão.",
          "Escolha uma pasta para modelos e projetos. Depois não é possível movê-la.",
          "Marque os opcionais (YuE2, separação de stems, capas); o ACE-Step e o editor são sempre instalados.",
          "No Linux, rode setup_linux.sh e depois prod_run_linux.sh; segundo o autor, são scripts da comunidade."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**A placa de vídeo decide quais motores e qual precisão dá para usar.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Windows",
            "O que dizem as fontes": "NVIDIA RTX série 20 ou mais nova, driver 580 ou superior"
          },
          {
            Item: "Mac",
            "O que dizem as fontes": "Apple Silicon; o autor testou em um M5 com 24 GB"
          },
          {
            Item: "Memória de vídeo",
            "O que dizem as fontes": "YuE2 q4_0 para placas de 8 GB, q8_0 cerca de 9 GB; ACE Music cerca de 13 GB; ACE-Step XL base 16 GB"
          },
          {
            Item: "Espaço em disco",
            "O que dizem as fontes": "Cerca de 18 GB para o ACE-Step, até cerca de 95 GB para tudo"
          },
          {
            Item: "Internet",
            "O que dizem as fontes": "Necessária para baixar os modelos; depois offline, segundo o autor"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        columns: [
          "Motor",
          "Gera",
          "Licença"
        ],
        rows: [
          {
            Motor: "YuE2-3B",
            Gera: "Músicas, instrumentais, modo por notas",
            "Licença": "CC BY-NC 4.0 mais permissão do criador"
          },
          {
            Motor: "ACE-Step 1.5",
            Gera: "Músicas, covers, retoques, LoRA",
            "Licença": "MIT"
          },
          {
            Motor: "ACE Music V1 Flash",
            Gera: "Músicas de até 10 minutos, edição",
            "Licença": "Licença comunitária própria"
          },
          {
            Motor: "Stable Audio 3",
            Gera: "Instrumentais e efeitos sonoros",
            "Licença": "Stability Community License"
          }
        ],
        note: "O Demucs separa os stems e o Qwen3.5 escreve prompts. O ACE Music precisa de cerca de 13 GB de memória de vídeo; o YuE2 tem uma versão q4_0 para placas de 8 GB."
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**O autor lista estes recursos no README e nas notas de versão.**"
        ],
        items: [
          "**Músicas a partir de uma frase** com um assistente local (Qwen3.5) que escreve estilo e letra.",
          "**Quatro motores** para músicas com voz, instrumentais e efeitos sonoros.",
          "**Edição de músicas prontas** com o ACE Music: trocar um trecho, mudar a voz, conferir a letra. As notas da 0.10.0 dizem que ela ainda não foi testada em Mac.",
          "**Separação de stems** e transcrição MIDI.",
          "**Editor multipista** com efeitos, piano roll, grade de bateria e exportação em WAV, MP3, Reaper ou DAWproject.",
          "**Arranjador de IA** que adiciona bateria, baixo, cordas ou uma nova seção.",
          "**Interface em 21 idiomas**, muitos com tradução automática sem revisão."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Digite uma ideia no seu idioma, gere várias tomadas e compare-as na biblioteca.",
          "Separe uma tomada em voz e instrumentos, reorganize no editor e exporte os stems.",
          "Cante de novo um verso ou trecho de uma música pronta com o ACE Music.",
          "Treine uma LoRA do ACE-Step com suas próprias gravações."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Deixar o Smart App Control ligado:** no Windows 11 os motores não iniciam (erro 4551), segundo o README.",
          "**Escolher uma pasta temporária:** a pasta de modelos e projetos não pode ser movida depois.",
          "**Abrir o servidor na rede sem proteção:** não há login integrado.",
          "**Vender como empresa músicas do YuE2:** é preciso uma licença dos licenciantes do YuE."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o site, não há conta nem telemetria própria do Remiqora, e o app de desktop não envia nada.** Prompts e faixas ficam no seu computador enquanto o ACE Music online estiver desativado.",
          "Uso de rede: download de modelos, uma verificação diária de versão que pode ser desligada e o ACE Music online, desativado por padrão, que envia o estilo e a letra ao serviço. Segundo o README, o servidor não tem login: abra-o só em uma rede de confiança."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor."
          }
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
            App: "[YoVoice](/pt/power-local-llm/yovoice-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Estúdio de desktop para voz que também compõe canções com modelos locais"
          },
          {
            App: "[Murmur](/pt/power-local-llm/murmur-review)",
            Plataformas: "iOS",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "App de iPhone que compõe música instrumental no aparelho"
          },
          {
            App: "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            Plataformas: "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Estúdio de voz para Mac com modelos de fala, dublagem e música"
          }
        ],
        note: "Confira preços e licenças atuais na página de cada autor."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso vender músicas criadas com o Remiqora?",
            a: "Depende do motor. A licença do modelo YuE permite que pessoas físicas monetizem músicas do YuE2 e exige licença das empresas, enquanto o site do Remiqora diz que o YuE2 é não comercial. O ACE-Step é MIT. Confira cada licença antes de publicar."
          },
          {
            q: "O Remiqora é gratuito?",
            a: "Sim. O código é MIT, sem conta nem assinatura. O hardware é por sua conta."
          },
          {
            q: "Roda em Mac com Intel?",
            a: "Não. Segundo o autor, é preciso Apple Silicon."
          },
          {
            q: "Há instalador para Linux?",
            a: "Ainda não. No Linux com placa NVIDIA, ele roda a partir do código com scripts da comunidade."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Remiqora oferece, para um app gratuito, um fluxo musical local bem amplo: vários motores, faixas separadas e editor no mesmo lugar. Os limites são igualmente claros: versão prévia com instaladores sem assinatura, placa de vídeo capaz, downloads grandes e regras comerciais diferentes por motor. Serve a quem lê a licença do motor que usa; quem precisa de um produto pronto e assinado deve esperar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Remiqora](https://remiqora.com): recursos, hardware, licenças e privacidade, lido em 1 de janeiro de 2027.",
          "[README](https://github.com/inikolax/remiqora): motores, instalação, solução de problemas, licenças e avisos, lido em 1 de janeiro de 2027.",
          "[Versão v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0): novidades, 29 de dezembro de 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE): a permissão para criadores individuais, lida em 1 de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do YoVoice](/pt/power-local-llm/yovoice-review) — estúdio local de voz e canções",
          "[Análise do Murmur](/pt/power-local-llm/murmur-review) — música instrumental no iPhone",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review) — estúdio de voz open source para Mac",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    title: "Remiqoraレビュー：無料のローカルAI音楽スタジオ",
    seoTitle: "Remiqoraレビュー：無料のローカルAI音楽スタジオ",
    intro: "RemiqoraはWindows、macOS、Linux向けの無料の音楽スタジオ（MITライセンス）で、オープンな楽曲モデルを自分のPCで動かし、ステム分離とマルチトラック編集ができます。最新版は0.10.0（2026年12月29日のプレリリース、[リリースノート](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)）です。",
    metaDescription: "Remiqoraレビュー：自分のPCで曲を作る無料のMIT音楽スタジオ。0.10.0からは完成曲の一部を歌い直せます。導入手順とGPU要件を解説します。",
    twitterDescription: "Remiqoraレビュー：自分のPCで曲を作る無料のMIT音楽スタジオ。0.10.0からは完成曲の一部を歌い直せます。導入手順とGPU要件を解説します。",
    audience: "ローカルで曲を生成したく、先にライセンス、ハードウェア、インストーラーの制約を知りたい制作者向け。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora レビュー",
      "ローカル AI 音楽生成",
      "yue2 ace-step ローカルアプリ",
      "AI 作曲 ステム分離 オフライン",
      "yue2 曲 販売 ライセンス"
    ],
    leadAnswerBlock: "**Remiqoraは完成した曲を手直しできる無料のローカル音楽スタジオです。[リリースノート](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)によると、バージョン0.10.0からACE Musicエンジンで一部の歌い直しや歌声の変更ができます。**曲の生成、ステム分離、マルチトラックでの編曲にも対応します。",
    quickAnswerTop: {
      ja: {
        question: "Remiqoraを試す理由は何ですか？",
        answer: "曲の生成、ステム分離、編曲を1つのアプリで自分のPC上で行え、開発者によればACE Musicで完成曲の一部を歌い直せます。曲を販売できるかどうかは、使ったエンジンによって異なります。",
        bullets: [
          "MITライセンスで無料、アカウント不要。",
          "NVIDIA RTXカードまたはApple Silicon搭載Macが必要。",
          "署名なしの実験的なインストーラー。",
          "ダウンロード量は約18GBから約95GB。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Remiqoraをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Remiqoraとは",
        anchor: "what-is-remiqora"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Remiqoraの導入手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル",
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
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替手段",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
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
            text: "Remiqoraは、オープンなAIモデルを自分のPCで動かして曲を生成し、ステムで編集できる無料の音楽スタジオです。"
          },
          {
            type: "plain-terms",
            text: "アイデアや歌詞を入力してエンジンを選ぶと、ボーカルと楽器に分けて組み替え、書き出せるテイクが作られます。"
          }
        ],
        items: [
          "バージョン0.10.0（2026年12月29日のプレリリース）。",
          "コードはMIT。各モデルには個別のライセンスがあります。",
          "Windows（NVIDIA）とApple Silicon Mac向けインストーラー。Linuxはソースから実行。",
          "インストーラーは署名なしで、開発者は実験的としています。",
          "開発者によれば、ACE Musicのオンライン機能を有効にしない限り、プロンプトと曲はPC内に残ります。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはRemiqoraを実機で試していません。本レビューは2027年1月1日に確認した公式サイト、リポジトリ、リリースページ、YuEライセンスに基づきます。法的助言ではありません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Remiqoraをインストールする前に",
        content: "**公開や販売の前に、使ったエンジンのライセンスを確認してください。** 本稿は法的助言ではありません。",
        items: [
          "販売：[YuEモデルライセンス](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)は個人がYuE2の曲を収益化することを認めており、企業にはライセンスが必要です。公式サイトはYuE2を非商用のみとしています。READMEによれば、Hugging Face上のライセンス文はこの許可を含まない通常のCC BY-NC 4.0です。",
          "その他のエンジン：Stable Audio 3とACE Music V1 Flashは売上条件付きで商用利用可能です。ACE Musicは本人の同意なく実在の歌手を模倣することと、出力で他のモデルを学習させることを禁じています。SheetSage2とMuScriptorの重みはCC BY-NC 4.0です。ACE Musicの任意の音声エンコーダー（声や音の取り込み、ACE Music以外で作った曲の編集に必要）は、研究・学習・個人利用に限られます。",
          "ハードウェア：Windowsは20番台以降のNVIDIA RTXとドライバー580以上が必要。IntelのMacは非対応です。",
          "インストーラー：署名がないためSmartScreenやGatekeeperが警告します。READMEによればWindows 11のSmart App Controlはエンジンを遮断します。[リリースページ](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)かremiqora.comからのみ入手してください。開発者は他所のコピーに注意を呼びかけています。",
          "代替：[YoVoice](/ja/power-local-llm/yovoice-review)、[Murmur](/ja/power-local-llm/murmur-review)、[AudioSmith](/ja/power-local-llm/audiosmith-review)。"
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "Remiqoraとは",
        content: [
          "**Remiqoraは、YuE2、ACE-Step 1.5、Stable Audio 3、ACE Music V1 Flashという複数のオープンな音楽エンジンを一つの画面にまとめます。** Demucsによるステム分離、楽譜エディター、ライブラリ、ジャケット生成、AIアレンジャー付きのマルチトラック編集も備えます。",
          "開発者はNikolay Cherkashinです。サイトにもリポジトリにも会社の住所や法的表示は見当たりませんでした。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Remiqoraは[remiqora.com](https://remiqora.com)かGitHubのリリースページから無料で入手できます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "Windows",
            "内容": "[セットアップEXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)、NVIDIA RTX 20シリーズ以降"
          },
          {
            "項目": "macOS",
            "内容": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)、Apple Siliconのみ"
          },
          {
            "項目": "Linux",
            "内容": "リポジトリのセットアップ用スクリプト。インストーラーはなし"
          },
          {
            "項目": "公式サイト",
            "内容": "[remiqora.com](https://remiqora.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "ポリシーは見当たらず。サイトとREADMEがローカルに残る内容を説明"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "リリースファイルにはSHA-256の値があります。これまでのリリースはすべてプレリリース扱いです。"
      },
      setup: {
        id: "setup",
        title: "Remiqoraの導入手順",
        content: [
          "**デスクトップ版は初回起動時にエンジンをダウンロードします。**"
        ],
        numberedItems: [
          "[0.10.0のリリースページ](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)からWindows版かmacOS版を入手し、SHA256SUMS.txtと照合します。",
          "開きます。Windowsは「詳細情報」→「実行」、macOSは「システム設定」→「プライバシーとセキュリティ」→「このまま開く」を選びます。",
          "アプリがグラフィックボード、ドライバー、空き容量、接続を確認します。",
          "モデルとプロジェクト用のフォルダーを選びます。後から移動できません。",
          "YuE2、ステム分離、アルバムカバーなどの追加機能を選びます。ACE-Stepとエディターは必ず入ります。",
          "Linuxではsetup_linux.sh、続いてprod_run_linux.shを実行します。開発者によればコミュニティ提供のスクリプトです。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        content: [
          "**使えるエンジンと精度はグラフィックボードで決まります。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "Windows",
            "情報源の記載": "20番台以降のNVIDIA RTX、ドライバー580以上"
          },
          {
            "項目": "Mac",
            "情報源の記載": "Apple Silicon。開発者は24GBのM5で確認"
          },
          {
            "項目": "VRAM",
            "情報源の記載": "YuE2はq4_0が8GB向け、q8_0は約9GB。ACE Musicは約13GB。ACE-Step XL baseは16GB"
          },
          {
            "項目": "ディスク容量",
            "情報源の記載": "ACE-Stepで約18GB、全部で最大約95GB"
          },
          {
            "項目": "インターネット",
            "情報源の記載": "モデル取得に必要。取得後は開発者によるとオフラインで動作"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        columns: [
          "エンジン",
          "生成内容",
          "ライセンス"
        ],
        rows: [
          {
            "エンジン": "YuE2-3B",
            "生成内容": "歌もの、インスト、譜面起点の生成",
            "ライセンス": "CC BY-NC 4.0と制作者許諾"
          },
          {
            "エンジン": "ACE-Step 1.5",
            "生成内容": "楽曲、カバー、部分再生成、LoRA学習",
            "ライセンス": "MIT"
          },
          {
            "エンジン": "ACE Music V1 Flash",
            "生成内容": "最長10分の曲と編集",
            "ライセンス": "独自のコミュニティライセンス"
          },
          {
            "エンジン": "Stable Audio 3",
            "生成内容": "インストと効果音",
            "ライセンス": "Stability Community License"
          }
        ],
        note: "ステム分離はDemucs、プロンプト作成はQwen3.5が担当します。ACE Musicは約13GBのVRAMが必要で、YuE2には8GBカード向けのq4_0版があります。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**開発者がREADMEとリリースノートで挙げている機能です。**"
        ],
        items: [
          "**一文から曲を生成**。ローカルのプロンプトアシスタント（Qwen3.5）がスタイルと歌詞を作成。",
          "**4つのエンジン**でボーカル曲、インストゥルメンタル、効果音に対応。",
          "**完成曲の編集**（ACE Music）：一部の差し替え、声の変更、歌詞の確認。0.10.0のノートによると、このバージョンはMacでは未検証です。",
          "**ステム分離**とMIDI書き起こし。",
          "**マルチトラックエディター**：エフェクト、ピアノロール、ドラムグリッド、WAV・MP3・Reaper・DAWprojectへの書き出し。",
          "**AIアレンジャー**がドラム、ベース、ストリングス、新しいセクションを追加。",
          "**21言語のUI**（多くは未校正の機械翻訳）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "日本語でアイデアを入力し、複数のテイクを生成してライブラリで聴き比べる。",
          "テイクをボーカルと楽器に分離し、エディターで並べ替えてステムを書き出す。",
          "ACE Musicで完成曲の1行や1セクションを歌い直す。",
          "自分の録音でACE-StepのLoRAを学習させる。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Smart App Controlを有効のままにする：**READMEによればWindows 11ではエンジンが起動しません（エラー4551）。",
          "**一時フォルダーを選ぶ：**モデルとプロジェクトのフォルダーは後で移動できません。",
          "**保護なしでネットワークに公開する：**ログイン機能は組み込まれていません。",
          "**企業がYuE2の曲を販売する：**YuEのライセンサーからの許諾が必要です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**公式サイトによると、アカウントもRemiqora独自のテレメトリーもなく、デスクトップアプリは何もアップロードしません。**ACE Musicのオンライン機能を有効にしない限り、プロンプトと曲はPC内に残ります。",
          "通信：モデルのダウンロード、無効化できる1日1回のバージョン確認、そして初期状態では無効のACE Musicオンライン（スタイルと歌詞をサービスに送信）。READMEによればサーバーにログイン機能はないため、信頼できるネットワークでのみ公開してください。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者による説明です。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替手段",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[YoVoice](/ja/power-local-llm/yovoice-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／Apache-2.0",
            "主な違い": "音声向けのデスクトップスタジオで、ローカルモデルで曲も作れます"
          },
          {
            "アプリ": "[Murmur](/ja/power-local-llm/murmur-review)",
            "対応環境": "iOS",
            "価格・ライセンス": "フリーミアム／非公開ソース",
            "主な違い": "端末内でインスト曲を作るiPhoneアプリ"
          },
          {
            "アプリ": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "音声合成、吹き替え、音楽モデルを備えるMac向けスタジオ"
          }
        ],
        note: "最新の価格とライセンスは各開発元のページでご確認ください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Remiqoraで作った曲は販売できますか？",
            a: "エンジンによります。YuEモデルライセンスは個人によるYuE2の曲の収益化を認め、企業にはライセンスを求めますが、Remiqoraの公式サイトはYuE2を非商用としています。ACE-StepはMITです。公開前に各ライセンスを確認してください。"
          },
          {
            q: "Remiqoraは無料ですか？",
            a: "はい。コードはMITで、アカウントもサブスクリプションも不要です。ハードウェアは各自で用意します。"
          },
          {
            q: "Intel Macで動きますか？",
            a: "いいえ。開発者によればApple Siliconが必要です。"
          },
          {
            q: "Linux用インストーラーはありますか？",
            a: "まだありません。NVIDIAカードを搭載したLinuxでは、コミュニティ提供のスクリプトでソースから実行します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Remiqoraは無料アプリとしては幅広いローカル音楽制作環境で、複数のエンジン、ステム、エディターが一か所にそろいます。一方で制約も明確です。未署名のプレリリースで、性能の高いグラフィックボードと大きなダウンロードが必要、商用利用のルールはエンジンごとに異なります。使うエンジンのライセンスを読める人に向き、署名済みの完成品が必要な人は待つのが無難です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Remiqora公式サイト](https://remiqora.com)：機能、ハードウェア、ライセンス、プライバシー（2027年1月1日確認）。",
          "[README](https://github.com/inikolax/remiqora)：エンジン、導入、トラブル対処、ライセンス、注意事項（2027年1月1日確認）。",
          "[リリースv0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)：新機能、2026年12月29日。",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)：個人制作者向けの許諾（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[YoVoiceレビュー](/ja/power-local-llm/yovoice-review) — ローカルの音声・楽曲スタジオ",
          "[Murmurレビュー](/ja/power-local-llm/murmur-review) — iPhone上のインスト生成",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review) — Mac向けオープンソース音声スタジオ",
          "[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総覧"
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
    title: "Remiqora 评测：免费的本地 AI 音乐工作室",
    seoTitle: "Remiqora 评测：免费的本地 AI 音乐工作室",
    intro: "Remiqora 是一款免费的 MIT 音乐工作室，支持 Windows、macOS 和 Linux，在你自己的电脑上运行开放歌曲模型，提供分轨和多轨编辑。最新版本为 0.10.0，是 2026 年 12 月 29 日发布的预发布版（[发布说明](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)）。",
    metaDescription: "Remiqora 评测：在自己电脑上作曲的免费 MIT 音乐工作室，0.10.0 起可重唱成品歌曲中的一段。本文介绍安装步骤、显卡要求与授权条款。",
    twitterDescription: "Remiqora 评测：在自己电脑上作曲的免费 MIT 音乐工作室，0.10.0 起可重唱成品歌曲中的一段。本文介绍安装步骤、显卡要求与授权条款。",
    audience: "想在本地生成歌曲，并希望先了解许可、硬件和安装包限制的音乐人与创作者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora 评测",
      "本地 AI 音乐生成",
      "yue2 ace-step 本地应用",
      "离线 AI 作曲 分轨",
      "yue2 歌曲能否出售"
    ],
    leadAnswerBlock: "**Remiqora 是一款能改动成品歌曲的免费本地音乐工作室：据[发布说明](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)，从 0.10.0 起，其 ACE Music 引擎可以重唱某一段或更换歌声。**它还能生成歌曲、拆分音轨并在多轨编辑器中编曲。",
    quickAnswerTop: {
      zh: {
        question: "Remiqora 值得一试的理由是什么？",
        answer: "你可以在自己的电脑上用一个应用生成歌曲、分轨并编曲；开发者称用 ACE Music 还能重唱成品中的一段。能否出售歌曲取决于生成它所用的引擎。",
        bullets: [
          "MIT 许可，免费，无需账号。",
          "需要 NVIDIA RTX 显卡或 Apple Silicon Mac。",
          "安装包未签名，属实验性质。",
          "下载量约 18 GB 到 95 GB。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Remiqora 之前",
        anchor: "before-you-install"
      },
      {
        label: "Remiqora 是什么？",
        anchor: "what-is-remiqora"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Remiqora",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "同类产品与替代方案",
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
            text: "Remiqora 是一款免费音乐工作室，在自己电脑上用开放 AI 模型生成歌曲，并可分轨编辑。"
          },
          {
            type: "plain-terms",
            text: "输入想法或歌词，选择引擎，即可得到可分离人声与乐器、重新编排并导出的版本。"
          }
        ],
        items: [
          "版本 0.10.0，2026 年 12 月 29 日的预发布版。",
          "代码采用 MIT 许可；各模型另有各自的许可证。",
          "提供 Windows（NVIDIA）和 Apple Silicon Mac 安装包；Linux 从源码运行。",
          "安装包未签名，开发者称其为实验性质。",
          "开发者称，只要不启用 ACE Music 在线模式，提示词和歌曲都留在本机。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Remiqora 进行实机体验。本评测依据 2027 年 1 月 1 日查阅的官网、代码仓库、发布页和 YuE 许可证。本文不构成法律建议。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Remiqora 之前",
        content: "**发布或出售曲目前，请先核对所用引擎的许可。** 本文不构成法律建议。",
        items: [
          "出售：[YuE 模型许可证](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)允许个人将 YuE2 歌曲用于营利；公司需要另行获得许可。官网则称 YuE2 仅限非商业用途。据 README，Hugging Face 上的许可证副本是不含该许可的普通 CC BY-NC 4.0。",
          "其他引擎：Stable Audio 3 和 ACE Music V1 Flash 在满足营收条件时可商用；ACE Music 禁止未经同意模仿真实歌手，也禁止用其输出训练其他模型。SheetSage2 和 MuScriptor 的权重采用 CC BY-NC 4.0。ACE Music 的可选音频编码器（借用声音或音色、编辑非 ACE Music 生成的歌曲时需要）仅限研究、学习和个人使用。",
          "硬件：Windows 需要 20 系及以上的 NVIDIA RTX 和 580 以上驱动；不支持 Intel 芯片 Mac。",
          "安装包：未签名，SmartScreen 或 Gatekeeper 会发出警告；README 称 Windows 11 的 Smart App Control 会阻止引擎运行。请只从[发布页面](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)或 remiqora.com 下载，开发者提醒勿用他处的副本。",
          "替代：[YoVoice](/zh/power-local-llm/yovoice-review)、[Murmur](/zh/power-local-llm/murmur-review) 或 [AudioSmith](/zh/power-local-llm/audiosmith-review)。"
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "Remiqora 是什么？",
        content: [
          "**Remiqora 把多个开放音乐引擎整合到一个界面：YuE2、ACE-Step 1.5、Stable Audio 3 和 ACE Music V1 Flash。** 另有 Demucs 分轨、乐谱编辑器、曲库、专辑封面以及带 AI 编曲的多轨编辑器。",
          "开发者为 Nikolay Cherkashin。官网和仓库中未找到公司地址或法律声明。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可从 [remiqora.com](https://remiqora.com) 或 GitHub 发布页免费下载 Remiqora。**"
        ],
        columns: [
          "项目",
          "详情"
        ],
        rows: [
          {
            "项目": "Windows",
            "详情": "[Setup EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)；需 NVIDIA RTX 20 系列或更新"
          },
          {
            "项目": "macOS",
            "详情": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)；仅限 Apple Silicon"
          },
          {
            "项目": "Linux",
            "详情": "仓库中的安装脚本；没有安装包"
          },
          {
            "项目": "官网",
            "详情": "[remiqora.com](https://remiqora.com)"
          },
          {
            "项目": "隐私政策",
            "详情": "未找到政策；官网和 README 说明哪些内容留在本地"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub 仓库](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "发布文件附有 SHA-256 校验值。目前所有版本都标记为预发布版。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Remiqora",
        content: [
          "**桌面版在首次启动时下载引擎。**"
        ],
        numberedItems: [
          "从 [0.10.0 发布页](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)下载 Windows 或 macOS 安装包，并与 SHA256SUMS.txt 核对。",
          "打开安装包。Windows 选择“更多信息”再点“仍要运行”；macOS 在“系统设置”的“隐私与安全性”中选择“仍要打开”。",
          "让应用检查显卡、驱动、磁盘空间和网络连接。",
          "选择存放模型和项目的文件夹，之后无法移动。",
          "勾选 YuE2、分轨、专辑封面等可选组件；ACE-Step 和编辑器始终安装。",
          "Linux 上改为先运行 setup_linux.sh，再运行 prod_run_linux.sh；开发者称这些脚本由社区贡献。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**能用哪些引擎和精度取决于显卡。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "Windows",
            "来源说明": "20 系及以上 NVIDIA RTX，驱动 580 或更新"
          },
          {
            "项目": "Mac",
            "来源说明": "Apple 芯片；作者在 24 GB 的 M5 上测试过"
          },
          {
            "项目": "显存",
            "来源说明": "YuE2 的 q4_0 适合 8 GB 显卡，q8_0 约需 9 GB；ACE Music 约 13 GB；ACE-Step XL base 需 16 GB"
          },
          {
            "项目": "磁盘空间",
            "来源说明": "ACE-Step 约 18 GB，全部安装最多约 95 GB"
          },
          {
            "项目": "网络",
            "来源说明": "下载模型时需要；之后作者称可离线运行"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "引擎",
          "生成内容",
          "许可证"
        ],
        rows: [
          {
            "引擎": "YuE2-3B",
            "生成内容": "完整歌曲、纯音乐、先写谱模式",
            "许可证": "CC BY-NC 4.0 加创作者许可"
          },
          {
            "引擎": "ACE-Step 1.5",
            "生成内容": "歌曲、翻唱、局部重绘、LoRA 训练",
            "许可证": "MIT"
          },
          {
            "引擎": "ACE Music V1 Flash",
            "生成内容": "最长 10 分钟的歌曲及编辑",
            "许可证": "其社区许可证"
          },
          {
            "引擎": "Stable Audio 3",
            "生成内容": "纯音乐与音效",
            "许可证": "Stability Community License"
          }
        ],
        note: "Demucs 负责分轨，Qwen3.5 撰写提示词。ACE Music 约需 13 GB 显存；YuE2 有适合 8 GB 显卡的 q4_0 版本。"
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自开发者的 README 和发布说明。**"
        ],
        items: [
          "**一句话生成歌曲**，本地提示助手（Qwen3.5）撰写风格与歌词。",
          "**四个引擎**，支持人声歌曲、纯音乐和音效。",
          "**编辑成品歌曲**（ACE Music）：替换片段、更换声音、检查歌词。0.10.0 说明指出该版本尚未在 Mac 上测试。",
          "**分轨**与 MIDI 转录。",
          "**多轨编辑器**：效果器、钢琴卷帘、鼓点网格，可导出 WAV、MP3、Reaper 或 DAWproject。",
          "**AI 编曲**可添加鼓、贝斯、弦乐或新段落。",
          "**21 种界面语言**，其中许多为未校对的机器翻译。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "用中文输入想法，生成多个版本并在曲库中比较。",
          "把某个版本拆成人声和乐器，在编辑器中重排并导出分轨。",
          "用 ACE Music 重唱成品歌曲中的一句或一段。",
          "用自己的录音训练 ACE-Step LoRA。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**未关闭 Smart App Control：**README 称 Windows 11 上引擎将无法启动（错误 4551）。",
          "**选了临时文件夹：**模型和项目文件夹之后无法移动。",
          "**无保护地开放到网络：**没有内置登录功能。",
          "**公司出售 YuE2 歌曲：**需要 YuE 许可方授权。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**官网称 Remiqora 无需账号、自身没有遥测，桌面应用不上传任何内容。**只要不开启 ACE Music 在线模式，提示词和歌曲都留在本机。",
          "联网情况：下载模型、每日一次且可关闭的版本检查，以及默认关闭的 ACE Music 在线模式（会把风格和歌词发送给该服务）。README 称服务器没有登录功能，仅应在可信网络中开放。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者的说明。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类产品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[YoVoice](/zh/power-local-llm/yovoice-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "面向语音的桌面工作室，也能用本地模型写歌"
          },
          {
            "应用": "[Murmur](/zh/power-local-llm/murmur-review)",
            "平台": "iOS",
            "价格／许可证": "免费增值／闭源",
            "主要区别": "在设备上生成纯音乐的 iPhone 应用"
          },
          {
            "应用": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "集语音、配音和音乐模型于一体的 Mac 工作室"
          }
        ],
        note: "请在各开发者页面核对最新价格与许可证。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "用 Remiqora 创作的音乐能出售吗？",
            a: "取决于引擎。YuE 模型许可证允许个人将 YuE2 歌曲营利、要求公司另行取得许可，而 Remiqora 官网称 YuE2 仅限非商业用途。ACE-Step 采用 MIT。发布前请核对各许可证。"
          },
          {
            q: "Remiqora 免费吗？",
            a: "是的。代码采用 MIT 许可，无需账号或订阅。硬件需自备。"
          },
          {
            q: "能在 Intel Mac 上运行吗？",
            a: "不能。开发者称需要 Apple Silicon。"
          },
          {
            q: "有 Linux 安装包吗？",
            a: "暂时没有。带 NVIDIA 显卡的 Linux 可用社区脚本从源码运行。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "作为免费应用，Remiqora 的本地音乐流程相当丰富：多个引擎、分轨和编辑器集于一处。限制同样明显：它是未签名的预发布版，需要较强的显卡和大量下载，且各引擎的商用规则不同。适合愿意阅读所用引擎许可的创作者；需要成熟签名产品的人建议再等等。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Remiqora 官网](https://remiqora.com)：功能、硬件、许可与隐私说明，2027 年 1 月 1 日查阅。",
          "[README](https://github.com/inikolax/remiqora)：引擎、安装、故障排除、许可与警告，2027 年 1 月 1 日查阅。",
          "[发布版本 v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)：新功能，2026 年 12 月 29 日。",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)：个人创作者许可，2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[YoVoice 评测](/zh/power-local-llm/yovoice-review) — 本地语音与歌曲工作室",
          "[Murmur 评测](/zh/power-local-llm/murmur-review) — iPhone 上的纯音乐生成",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review) — Mac 开源语音工作室",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具"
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
    title: "مراجعة Remiqora: استوديو مجاني للموسيقى بذكاء محلي",
    seoTitle: "مراجعة Remiqora: استوديو مجاني للموسيقى بذكاء محلي",
    intro: "Remiqora استوديو موسيقى مجاني برخصة MIT لأنظمة Windows وmacOS وLinux، يشغّل نماذج أغانٍ مفتوحة على حاسوبك مع فصل المسارات ومحرر متعدد المسارات. أحدث إصدار 0.10.0، وهو إصدار تجريبي بتاريخ 29 ديسمبر 2026 ([ملاحظات الإصدار](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "مراجعة Remiqora: استوديو موسيقى مجاني برخصة MIT على حاسوبك، يعيد منذ 0.10.0 غناء جزء من أغنية جاهزة. خطوات التثبيت ومتطلبات GPU.",
    twitterDescription: "مراجعة Remiqora: استوديو موسيقى مجاني برخصة MIT على حاسوبك، يعيد منذ 0.10.0 غناء جزء من أغنية جاهزة. خطوات التثبيت ومتطلبات GPU.",
    audience: "الموسيقيون وصنّاع المحتوى الذين يريدون توليد الأغاني محلياً ومعرفة التراخيص والعتاد وقيود المثبّتات أولاً.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "مراجعة remiqora",
      "مولد موسيقى بالذكاء الاصطناعي محلي",
      "تطبيق محلي yue2 ace-step",
      "مولد أغاني مع فصل المسارات دون اتصال",
      "بيع أغاني yue2"
    ],
    leadAnswerBlock: "**Remiqora استوديو موسيقى محلي مجاني يستطيع تعديل أغنية منتهية: منذ الإصدار 0.10.0 يمكن لمحرك ACE Music إعادة غناء جزء أو تغيير صوت المغني، وفق [ملاحظات الإصدار](https://github.com/inikolax/remiqora/releases/tag/v0.10.0).** كما يولّد الأغاني ويفصلها إلى مسارات ويرتبها في محرر متعدد المسارات.",
    quickAnswerTop: {
      ar: {
        question: "لماذا تجرّب Remiqora؟",
        answer: "تصنع الأغاني على حاسوبك وتفصل مساراتها وترتبها في تطبيق واحد، ويذكر المطوّر أن ACE Music يتيح إعادة غناء جزء من أغنية منتهية. أما حق بيع الأغنية فيتوقف على المحرك الذي أنتجها.",
        bullets: [
          "مجاني برخصة MIT وبلا حساب.",
          "يحتاج بطاقة NVIDIA RTX أو Mac بمعالج Apple Silicon.",
          "مثبّتات تجريبية غير موقّعة.",
          "حجم التنزيل من نحو 18 إلى 95 GB."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Remiqora",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Remiqora؟",
        anchor: "what-is-remiqora"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت Remiqora",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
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
            text: "Remiqora استوديو موسيقى مجاني يولّد الأغاني بنماذج ذكاء اصطناعي مفتوحة على حاسوبك ويتيح تحريرها في مسارات منفصلة."
          },
          {
            type: "plain-terms",
            text: "تكتب فكرة أو كلمات وتختار محركاً، فتحصل على محاولات يمكن فصلها إلى صوت وآلات وإعادة ترتيبها وتصديرها."
          }
        ],
        items: [
          "الإصدار 0.10.0، إصدار تجريبي بتاريخ 29 ديسمبر 2026.",
          "رخصة الشيفرة: MIT، ولكل نموذج رخصته.",
          "مثبّتات لنظام Windows (بطاقة NVIDIA) وأجهزة Mac بمعالج Apple Silicon، وعلى Linux يعمل من المصدر.",
          "المثبّتات غير موقّعة ويصفها المطوّر بالتجريبية.",
          "بحسب المطوّر تبقى الأوامر والمقاطع على جهازك ما لم تفعّل ACE Music عبر الإنترنت."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum تطبيق Remiqora عمليًا. تستند هذه المراجعة إلى الموقع والمستودع وصفحات الإصدارات ورخصة YuE، وقد قُرئت في 1 يناير 2027. وهذا ليس استشارة قانونية."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Remiqora",
        content: "**تحقق من رخصة المحرك قبل نشر أي مقطوعة أو بيعها.** هذا لا يُعد استشارة قانونية.",
        items: [
          "البيع: تمنح [رخصة نموذج YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) الأفراد حق تحقيق الدخل من أغاني YuE2، وتحتاج الشركات إلى ترخيص. أما الموقع فيقول إن YuE2 للاستخدام غير التجاري فقط. ووفق README فإن نسخة الرخصة على Hugging Face هي CC BY-NC 4.0 بلا هذا الإذن.",
          "محركات أخرى: يسمح Stable Audio 3 وACE Music V1 Flash بالاستخدام التجاري بشروط تتعلق بالإيرادات، ويحظر ACE Music تقليد مغنٍّ حقيقي دون موافقته وتدريب نماذج أخرى على مخرجاته. أوزان SheetSage2 وMuScriptor برخصة CC BY-NC 4.0. أما مُرمِّز الصوت الاختياري في ACE Music، اللازم لاستعارة صوت أو طابع أو لتعديل أغانٍ لم ينتجها ACE Music، فهو للبحث والتعلّم والاستخدام الشخصي فقط.",
          "العتاد: يحتاج Windows إلى NVIDIA RTX من الفئة 20 أو أحدث مع تعريف 580 أو أحدث، وأجهزة Mac بمعالج Intel غير مدعومة.",
          "المثبّتات: غير موقّعة، لذا يحذّر SmartScreen أو Gatekeeper، ويذكر README أن Smart App Control في Windows 11 يمنع المحركات. نزّل فقط من [صفحة الإصدارات](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) أو remiqora.com، إذ يحذّر المطوّر من النسخ المنشورة في أماكن أخرى.",
          "البدائل: [YoVoice](/ar/power-local-llm/yovoice-review) أو [Murmur](/ar/power-local-llm/murmur-review) أو [AudioSmith](/ar/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "ما هو Remiqora؟",
        content: [
          "**يجمع Remiqora عدة محركات موسيقية مفتوحة في واجهة واحدة: YuE2 وACE-Step 1.5 وStable Audio 3 وACE Music V1 Flash.** ويضيف فصل المسارات بـ Demucs ومحرر نوتات ومكتبة وأغلفة ألبومات ومحرراً متعدد المسارات مع موزّع بالذكاء الاصطناعي.",
          "المطوّر Nikolay Cherkashin. لم نجد عنوان شركة أو بياناً قانونياً في الموقع أو المستودع."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**نزّل Remiqora من [remiqora.com](https://remiqora.com) أو من صفحة الإصدارات على GitHub؛ وهو مجاني.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "Windows",
            "التفاصيل": "[مثبّت EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)؛ بطاقة NVIDIA RTX من الفئة 20 أو أحدث"
          },
          {
            "الخيار": "macOS",
            "التفاصيل": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)؛ Apple Silicon فقط"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "سكربت الإعداد من المستودع؛ دون مثبّت"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[remiqora.com](https://remiqora.com)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "لم نجد سياسة؛ يصف الموقع وREADME ما يبقى محلياً"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[مستودع GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "تأتي ملفات الإصدار مع قيم SHA-256، وكل الإصدارات حتى الآن مصنّفة تمهيدية."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Remiqora",
        content: [
          "**يقوم مثبّت سطح المكتب بتنزيل المحركات عند أول تشغيل.**"
        ],
        numberedItems: [
          "نزّل مثبّت Windows أو macOS من [صفحة الإصدار 0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0) وقارنه بملف SHA256SUMS.txt.",
          "افتحه. في Windows اختر «مزيد من المعلومات» ثم «التشغيل على أي حال»، وفي macOS من إعدادات النظام، الخصوصية والأمان، «الفتح على أي حال».",
          "دع التطبيق يفحص بطاقة الرسوم والتعريف ومساحة القرص والاتصال.",
          "اختر مجلدًا للنماذج والمشاريع، ولا يمكن نقله لاحقًا.",
          "حدّد المكونات الاختيارية مثل YuE2 وفصل المسارات وأغلفة الألبومات، ويُثبَّت ACE-Step والمحرر دائمًا.",
          "على Linux شغّل setup_linux.sh ثم prod_run_linux.sh، ويقول المطوّر إن هذه السكربتات من إسهام المجتمع."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**بطاقة الرسوميات تحدد المحركات والدقة المتاحة.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "NVIDIA RTX من الفئة 20 أو أحدث مع تعريف 580 أو أحدث"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon؛ اختبره المطوّر على M5 بذاكرة 24 غيغابايت"
          },
          {
            "البند": "ذاكرة الرسوميات",
            "ما تقوله المصادر": "YuE2 بصيغة q4_0 لبطاقات 8 غيغابايت وq8_0 نحو 9؛ ACE Music نحو 13؛ ACE-Step XL base ‏16"
          },
          {
            "البند": "مساحة القرص",
            "ما تقوله المصادر": "نحو 18 غيغابايت لـ ACE-Step وحتى نحو 95 للكل"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "لازم لتنزيل النماذج، ثم يعمل دون اتصال بحسب المطوّر"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المحرك",
          "ينتج",
          "الرخصة"
        ],
        rows: [
          {
            "المحرك": "YuE2-3B",
            "ينتج": "أغانٍ كاملة ومعزوفات ووضع النوتة أولًا",
            "الرخصة": "CC BY-NC 4.0 مع إذن المبدع"
          },
          {
            "المحرك": "ACE-Step 1.5",
            "ينتج": "أغانٍ وإعادة أداء وتعديل وتدريب LoRA",
            "الرخصة": "MIT"
          },
          {
            "المحرك": "ACE Music V1 Flash",
            "ينتج": "أغانٍ حتى 10 دقائق وتعديلها",
            "الرخصة": "رخصته المجتمعية"
          },
          {
            "المحرك": "Stable Audio 3",
            "ينتج": "معزوفات ومؤثرات صوتية",
            "الرخصة": "Stability Community License"
          }
        ],
        note: "يتولى Demucs فصل المسارات ويكتب Qwen3.5 الأوامر. يحتاج ACE Music نحو 13 GB من ذاكرة الفيديو، ولـ YuE2 نسخة q4_0 لبطاقات 8 GB."
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**يذكر المطوّر هذه الميزات في README وملاحظات الإصدار.**"
        ],
        items: [
          "**أغانٍ من عبارة واحدة** بمساعد أوامر محلي (Qwen3.5) يكتب النمط والكلمات.",
          "**أربعة محركات** للأغاني المغنّاة والمعزوفات والمؤثرات الصوتية.",
          "**تعديل الأغاني المنتهية** عبر ACE Music: استبدال جزء وتغيير الصوت وفحص الكلمات. وتقول ملاحظات 0.10.0 إنه لم يُختبر بعد على Mac.",
          "**فصل المسارات** وتفريغ MIDI.",
          "**محرر متعدد المسارات** بمؤثرات وبيانو رول وشبكة طبول وتصدير إلى WAV أو MP3 أو Reaper أو DAWproject.",
          "**موزّع بالذكاء الاصطناعي** يضيف الطبول والباس والوتريات أو مقطعًا جديدًا.",
          "**واجهة بـ21 لغة** كثير منها ترجمة آلية غير مراجعة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "اكتب فكرة بلغتك وولّد عدة نسخ وقارنها في المكتبة.",
          "افصل نسخة إلى غناء وآلات وأعد ترتيبها في المحرر وصدّر المسارات.",
          "أعد غناء سطر أو مقطع من أغنية منتهية عبر ACE Music.",
          "درّب LoRA لنموذج ACE-Step على تسجيلاتك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ترك Smart App Control مفعّلًا:** بحسب README لا تبدأ المحركات على Windows 11 (الخطأ 4551).",
          "**اختيار مجلد مؤقت:** لا يمكن نقل مجلد النماذج والمشاريع لاحقًا.",
          "**فتح الخادم على الشبكة دون حماية:** لا يوجد تسجيل دخول مدمج.",
          "**بيع شركة لأغاني YuE2:** يلزم ترخيص من الجهات المرخِّصة لـ YuE."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب الموقع لا يوجد حساب ولا قياس عن بُعد خاص بـ Remiqora، ولا يرفع تطبيق سطح المكتب شيئًا.** تبقى الأوامر والمقاطع على جهازك ما لم تفعّل ACE Music عبر الإنترنت.",
          "استخدام الشبكة: تنزيل النماذج، وفحص يومي للإصدار يمكن إيقافه، وخدمة ACE Music عبر الإنترنت المعطّلة افتراضيًا والتي ترسل النمط وكلمات الأغنية إلى الخدمة. يذكر README أن الخادم بلا تسجيل دخول، فلا تفتحه إلا لشبكة موثوقة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[YoVoice](/ar/power-local-llm/yovoice-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "استوديو مكتبي للصوت يكتب الأغاني أيضاً بنماذج محلية"
          },
          {
            "التطبيق": "[Murmur](/ar/power-local-llm/murmur-review)",
            "المنصات": "iOS",
            "السعر / الترخيص": "مجاني مع ميزات مدفوعة / مغلق المصدر",
            "الفرق الأساسي": "تطبيق iPhone يؤلف موسيقى آلية على الجهاز"
          },
          {
            "التطبيق": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "استوديو صوت لـ Mac بنماذج للكلام والدبلجة والموسيقى"
          }
        ],
        note: "تحقق من الأسعار والرخص الحالية في صفحة كل مطوّر."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكن بيع الموسيقى المنتجة عبر Remiqora؟",
            a: "يتوقف ذلك على المحرك. تتيح رخصة نموذج YuE للأفراد تحقيق الدخل من أغاني YuE2 وتشترط ترخيصًا للشركات، بينما يصف موقع Remiqora استخدام YuE2 بأنه غير تجاري. ACE-Step برخصة MIT. راجع كل رخصة قبل النشر."
          },
          {
            q: "هل Remiqora مجاني؟",
            a: "نعم. الشيفرة برخصة MIT بلا حساب أو اشتراك، والعتاد على حسابك."
          },
          {
            q: "هل يعمل على أجهزة Mac بمعالج Intel؟",
            a: "لا. يقول المطوّر إنه يحتاج Apple Silicon."
          },
          {
            q: "هل يوجد مثبّت لنظام Linux؟",
            a: "ليس بعد. على Linux مع بطاقة NVIDIA يعمل من المصدر بسكربتات من المجتمع."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يقدّم Remiqora مسار عمل موسيقياً محلياً واسعاً لتطبيق مجاني: عدة محركات ومسارات منفصلة ومحرر في مكان واحد. وقيوده واضحة أيضاً: إصدار تمهيدي بمثبّتات غير موقّعة، وبطاقة رسوميات قوية وتنزيلات كبيرة، وقواعد تجارية تختلف حسب المحرك. يناسب من يقرأ رخصة محركه؛ ومن يحتاج منتجاً مكتملاً وموقّعاً فلينتظر."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Remiqora](https://remiqora.com): الميزات والعتاد والرخص والخصوصية، قُرئ في 1 يناير 2027.",
          "[README](https://github.com/inikolax/remiqora): المحركات والتثبيت وحل المشكلات والرخص والتحذيرات، قُرئ في 1 يناير 2027.",
          "[الإصدار v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0): الميزات الجديدة، 29 ديسمبر 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE): إذن المبدعين الأفراد، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة YoVoice](/ar/power-local-llm/yovoice-review) — استوديو محلي للصوت والأغاني",
          "[مراجعة Murmur](/ar/power-local-llm/murmur-review) — موسيقى آلية على iPhone",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review) — استوديو صوت مفتوح المصدر لـ Mac",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    title: "Remiqora 리뷰: 무료 로컬 AI 음악 스튜디오",
    seoTitle: "Remiqora 리뷰: 무료 로컬 AI 음악 스튜디오",
    intro: "Remiqora는 Windows, macOS, Linux용 무료 MIT 음악 스튜디오로, 공개 노래 모델을 내 컴퓨터에서 실행하며 스템 분리와 멀티트랙 편집기를 제공합니다. 최신 버전은 2026년 12월 29일 프리릴리스인 0.10.0입니다([릴리스 노트](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)).",
    metaDescription: "Remiqora 리뷰: 내 컴퓨터에서 곡을 만드는 무료 MIT 음악 스튜디오로, 0.10.0부터 완성곡 일부를 다시 부를 수 있습니다. 설치 방법과 GPU 요건.",
    twitterDescription: "Remiqora 리뷰: 내 컴퓨터에서 곡을 만드는 무료 MIT 음악 스튜디오로, 0.10.0부터 완성곡 일부를 다시 부를 수 있습니다. 설치 방법과 GPU 요건.",
    audience: "로컬에서 곡을 만들되 라이선스, 하드웨어, 설치 파일의 한계를 먼저 알고 싶은 음악가와 창작자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "remiqora",
    targetKeywords: [
      "remiqora",
      "remiqora 리뷰",
      "로컬 AI 음악 생성기",
      "yue2 ace-step 로컬 앱",
      "오프라인 AI 작곡 스템 분리",
      "yue2 노래 판매 라이선스"
    ],
    leadAnswerBlock: "**Remiqora는 완성된 곡을 다시 손볼 수 있는 무료 로컬 음악 스튜디오입니다. [릴리스 노트](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)에 따르면 0.10.0부터 ACE Music 엔진으로 일부를 다시 부르거나 가창 목소리를 바꿀 수 있습니다.** 곡 생성, 스템 분리, 멀티트랙 편곡도 지원합니다.",
    quickAnswerTop: {
      ko: {
        question: "Remiqora를 써 볼 만한 이유는 무엇입니까?",
        answer: "내 컴퓨터에서 한 앱으로 곡을 만들고 스템을 분리해 편곡할 수 있으며, 개발자에 따르면 ACE Music으로 완성곡의 일부를 다시 부를 수도 있습니다. 곡 판매 가능 여부는 사용한 엔진에 따라 다릅니다.",
        bullets: [
          "MIT 라이선스로 무료이며 계정이 필요 없습니다.",
          "NVIDIA RTX 카드나 Apple Silicon Mac이 필요합니다.",
          "서명되지 않은 실험적 설치 파일입니다.",
          "다운로드는 약 18GB에서 95GB입니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Remiqora 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Remiqora란?",
        anchor: "what-is-remiqora"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Remiqora 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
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
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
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
            text: "Remiqora는 공개 AI 모델을 내 컴퓨터에서 실행해 노래를 만들고 스템으로 편집하는 무료 음악 스튜디오입니다."
          },
          {
            type: "plain-terms",
            text: "아이디어나 가사를 입력하고 엔진을 고르면, 보컬과 악기로 나눠 재구성하고 내보낼 수 있는 결과물이 나옵니다."
          }
        ],
        items: [
          "버전 0.10.0, 2026년 12월 29일 프리릴리스.",
          "코드는 MIT이며 모델마다 별도 라이선스가 있습니다.",
          "Windows(NVIDIA)와 Apple Silicon Mac용 설치 파일을 제공하며 Linux는 소스로 실행합니다.",
          "설치 파일은 서명되지 않았고 개발자는 실험적이라고 밝힙니다.",
          "개발자에 따르면 ACE Music 온라인을 켜지 않는 한 프롬프트와 곡은 기기에 남습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Remiqora를 직접 사용해 시험하지 않았습니다. 이 리뷰는 2027년 1월 1일에 확인한 웹사이트, 저장소, 릴리스 페이지, YuE 라이선스를 바탕으로 합니다. 법률 자문이 아닙니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Remiqora 설치 전에",
        content: "**곡을 공개하거나 판매하기 전에 사용한 엔진의 라이선스를 확인하세요.** 법률 자문이 아닙니다.",
        items: [
          "판매: [YuE 모델 라이선스](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)는 개인이 YuE2 곡으로 수익을 내는 것을 허용하며 기업은 라이선스가 필요합니다. 웹사이트는 YuE2를 비상업적 용도 전용이라고 밝힙니다. README에 따르면 Hugging Face의 라이선스 사본은 이 허용이 없는 일반 CC BY-NC 4.0입니다.",
          "다른 엔진: Stable Audio 3와 ACE Music V1 Flash는 매출 조건 아래 상업적 이용이 가능합니다. ACE Music은 동의 없이 실제 가수를 모방하거나 결과물로 다른 모델을 학습시키는 것을 금지합니다. SheetSage2와 MuScriptor 가중치는 CC BY-NC 4.0입니다. 목소리나 사운드를 가져오거나 ACE Music이 만들지 않은 곡을 편집할 때 필요한 ACE Music의 선택형 오디오 인코더는 연구·학습·개인 용도로만 사용할 수 있습니다.",
          "하드웨어: Windows는 20 시리즈 이상 NVIDIA RTX와 드라이버 580 이상이 필요하며 Intel Mac은 지원하지 않습니다.",
          "설치 파일: 서명이 없어 SmartScreen이나 Gatekeeper가 경고하며, README에 따르면 Windows 11의 Smart App Control은 엔진을 차단합니다. [릴리스 페이지](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)나 remiqora.com에서만 받으십시오. 개발자는 다른 곳의 복사본에 주의하라고 안내합니다.",
          "대안: [YoVoice](/ko/power-local-llm/yovoice-review), [Murmur](/ko/power-local-llm/murmur-review), [AudioSmith](/ko/power-local-llm/audiosmith-review)."
        ]
      },
      overview: {
        id: "what-is-remiqora",
        title: "Remiqora란?",
        content: [
          "**Remiqora는 YuE2, ACE-Step 1.5, Stable Audio 3, ACE Music V1 Flash 같은 공개 음악 엔진을 한 화면에 모았습니다.** Demucs 스템 분리, 악보 편집기, 라이브러리, 앨범 표지, AI 편곡 기능이 있는 멀티트랙 편집기도 제공합니다.",
          "개발자는 Nikolay Cherkashin입니다. 사이트와 저장소에서 회사 주소나 법적 고지를 찾지 못했습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Remiqora는 [remiqora.com](https://remiqora.com)이나 GitHub 릴리스 페이지에서 무료로 받을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "Windows",
            "내용": "[Setup EXE](https://github.com/inikolax/remiqora/releases/tag/v0.10.0), NVIDIA RTX 20 시리즈 이상"
          },
          {
            "항목": "macOS",
            "내용": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.10.0), Apple Silicon 전용"
          },
          {
            "항목": "Linux",
            "내용": "저장소의 설치 스크립트; 설치 파일 없음"
          },
          {
            "항목": "웹사이트",
            "내용": "[remiqora.com](https://remiqora.com)"
          },
          {
            "항목": "개인정보",
            "내용": "방침을 찾지 못함; 사이트와 README가 로컬에 남는 내용을 설명"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/inikolax/remiqora)"
          }
        ],
        note: "릴리스 파일에는 SHA-256 값이 제공됩니다. 지금까지의 릴리스는 모두 사전 출시로 표시됩니다."
      },
      setup: {
        id: "setup",
        title: "Remiqora 설치 방법",
        content: [
          "**데스크톱 설치 파일은 첫 실행 때 엔진을 내려받습니다.**"
        ],
        numberedItems: [
          "[0.10.0 릴리스 페이지](https://github.com/inikolax/remiqora/releases/tag/v0.10.0)에서 Windows 또는 macOS 설치 파일을 받고 SHA256SUMS.txt와 대조합니다.",
          "실행합니다. Windows는 \"추가 정보\" 후 \"실행\", macOS는 시스템 설정의 개인정보 보호 및 보안에서 \"그래도 열기\"를 선택합니다.",
          "앱이 그래픽 카드, 드라이버, 디스크 공간, 연결을 확인합니다.",
          "모델과 프로젝트 폴더를 고릅니다. 나중에 옮길 수 없습니다.",
          "YuE2, 스템 분리, 앨범 커버 등 선택 요소를 고릅니다. ACE-Step과 편집기는 항상 설치됩니다.",
          "Linux에서는 setup_linux.sh를 실행한 뒤 prod_run_linux.sh를 실행합니다. 개발자는 커뮤니티가 기여한 스크립트라고 밝힙니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        content: [
          "**쓸 수 있는 엔진과 정밀도는 그래픽 카드가 결정합니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "Windows",
            "출처의 설명": "20 시리즈 이상 NVIDIA RTX, 드라이버 580 이상"
          },
          {
            "항목": "Mac",
            "출처의 설명": "Apple Silicon; 개발자는 24GB M5에서 확인"
          },
          {
            "항목": "그래픽 메모리",
            "출처의 설명": "YuE2 q4_0은 8GB 카드용, q8_0은 약 9GB; ACE Music 약 13GB; ACE-Step XL base 16GB"
          },
          {
            "항목": "디스크 공간",
            "출처의 설명": "ACE-Step 약 18GB, 전부 설치 시 최대 약 95GB"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "모델 내려받기에 필요; 이후에는 개발자에 따르면 오프라인 동작"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "엔진",
          "생성물",
          "라이선스"
        ],
        rows: [
          {
            "엔진": "YuE2-3B",
            "생성물": "완곡, 연주곡, 악보 우선 모드",
            "라이선스": "CC BY-NC 4.0 및 창작자 허가"
          },
          {
            "엔진": "ACE-Step 1.5",
            "생성물": "노래, 커버, 부분 수정, LoRA 학습",
            "라이선스": "MIT"
          },
          {
            "엔진": "ACE Music V1 Flash",
            "생성물": "최대 10분 노래와 편집",
            "라이선스": "자체 커뮤니티 라이선스"
          },
          {
            "엔진": "Stable Audio 3",
            "생성물": "연주곡과 효과음",
            "라이선스": "Stability Community License"
          }
        ],
        note: "스템 분리는 Demucs, 프롬프트 작성은 Qwen3.5가 맡습니다. ACE Music은 VRAM 약 13GB가 필요하며 YuE2에는 8GB 카드용 q4_0 빌드가 있습니다."
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**개발자가 README와 릴리스 노트에 밝힌 기능입니다.**"
        ],
        items: [
          "**한 문장으로 곡 만들기**: 로컬 프롬프트 도우미(Qwen3.5)가 스타일과 가사를 작성합니다.",
          "**네 가지 엔진**으로 보컬곡, 연주곡, 효과음을 만듭니다.",
          "**완성곡 편집**(ACE Music): 일부 교체, 목소리 변경, 가사 확인. 0.10.0 노트에 따르면 이 버전은 아직 Mac에서 시험되지 않았습니다.",
          "**스템 분리**와 MIDI 전사.",
          "**멀티트랙 편집기**: 이펙트, 피아노 롤, 드럼 그리드, WAV·MP3·Reaper·DAWproject 내보내기.",
          "**AI 편곡자**가 드럼, 베이스, 현악 또는 새 구간을 더합니다.",
          "**21개 언어 UI**, 상당수는 검수되지 않은 기계 번역입니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "한국어로 아이디어를 입력해 여러 테이크를 만들고 라이브러리에서 비교합니다.",
          "테이크를 보컬과 악기로 분리해 편집기에서 재배치하고 스템을 내보냅니다.",
          "ACE Music으로 완성곡의 한 줄이나 한 구간을 다시 부릅니다.",
          "자신의 녹음으로 ACE-Step LoRA를 학습시킵니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**Smart App Control을 켜 둔 채 실행:** README에 따르면 Windows 11에서 엔진이 시작되지 않습니다(오류 4551).",
          "**임시 폴더 선택:** 모델과 프로젝트 폴더는 나중에 옮길 수 없습니다.",
          "**보호 없이 네트워크에 공개:** 내장 로그인이 없습니다.",
          "**기업이 YuE2 곡 판매:** YuE 라이선스 제공자의 허가가 필요합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**웹사이트에 따르면 계정도, Remiqora 자체 원격 측정도 없으며 데스크톱 앱은 아무것도 업로드하지 않습니다.** ACE Music 온라인을 켜지 않는 한 프롬프트와 곡은 기기에 남습니다.",
          "네트워크 사용: 모델 다운로드, 끌 수 있는 하루 1회 버전 확인, 그리고 기본적으로 꺼져 있는 ACE Music 온라인(스타일과 가사를 해당 서비스로 전송). README에 따르면 서버에는 로그인이 없으므로 신뢰하는 네트워크에만 여십시오."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[YoVoice](/ko/power-local-llm/yovoice-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "음성 작업용 데스크톱 스튜디오로, 로컬 모델로 노래도 작성"
          },
          {
            "앱": "[Murmur](/ko/power-local-llm/murmur-review)",
            "플랫폼": "iOS",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "기기에서 연주곡을 만드는 iPhone 앱"
          },
          {
            "앱": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "음성, 더빙, 음악 모델을 갖춘 Mac 음성 스튜디오"
          }
        ],
        note: "최신 가격과 라이선스는 각 개발사 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Remiqora로 만든 음악을 판매할 수 있습니까?",
            a: "엔진에 따라 다릅니다. YuE 모델 라이선스는 개인의 YuE2 곡 수익화를 허용하고 기업에는 라이선스를 요구하지만, Remiqora 웹사이트는 YuE2를 비상업용이라고 합니다. ACE-Step은 MIT입니다. 공개 전에 각 라이선스를 확인하십시오."
          },
          {
            q: "Remiqora는 무료입니까?",
            a: "예. 코드는 MIT이며 계정이나 구독이 필요 없습니다. 하드웨어는 직접 마련해야 합니다."
          },
          {
            q: "Intel Mac에서 실행됩니까?",
            a: "아니요. 개발자에 따르면 Apple Silicon이 필요합니다."
          },
          {
            q: "Linux 설치 파일이 있습니까?",
            a: "아직 없습니다. NVIDIA 카드가 있는 Linux에서는 커뮤니티 스크립트로 소스에서 실행합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Remiqora는 무료 앱치고는 폭넓은 로컬 음악 작업 흐름을 제공합니다. 여러 엔진, 스템, 편집기가 한곳에 있습니다. 한계도 분명합니다. 서명 없는 사전 출시 버전이고, 성능 좋은 그래픽 카드와 큰 내려받기가 필요하며, 상업적 이용 규칙은 엔진마다 다릅니다. 사용하는 엔진의 라이선스를 읽는 창작자에게 맞고, 서명된 완성품이 필요하다면 기다리는 편이 낫습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Remiqora 웹사이트](https://remiqora.com): 기능, 하드웨어, 라이선스, 개인정보 설명(2027년 1월 1일 확인).",
          "[README](https://github.com/inikolax/remiqora): 엔진, 설치, 문제 해결, 라이선스, 주의 사항(2027년 1월 1일 확인).",
          "[릴리스 v0.10.0](https://github.com/inikolax/remiqora/releases/tag/v0.10.0): 새 기능, 2026년 12월 29일.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE): 개인 창작자 허가(2027년 1월 1일 확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[YoVoice 리뷰](/ko/power-local-llm/yovoice-review) — 로컬 음성·노래 스튜디오",
          "[Murmur 리뷰](/ko/power-local-llm/murmur-review) — iPhone의 연주곡 생성",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review) — Mac용 오픈소스 음성 스튜디오",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  }
}
