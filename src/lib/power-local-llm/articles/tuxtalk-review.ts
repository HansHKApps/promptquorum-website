// TuxTalk Review: admin password, keyboard helper, language limits and data flow (FeatureAppPost)
// Slug: tuxtalk-review
// Companion to: handy-review, whispering-review, vocalinux-review
// Sources (all read 2026-12-26, no hands-on testing): tuxtalk.app (home, install, features, privacy, about; robots.txt allows all), the
// ronb1964/TuxTalk GitHub repository (README, MIT license, release v0.29.0 published 2026-12-22 with notes and asset list, open issue 84).
// Facts and sources: docs/name-search-facts/tuxtalk.md. The privacy page names no company address or country: no HQ flag.
// Free app, no currency figures, so no currency localisation. geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://tuxtalk.app",
    nugget: {
      angle: "say “no wait” and dictation fixes it",
      fact: "An optional local AI model applies spoken corrections such as “no wait”; per the maker, if it changes anything else, the words are typed as said.",
      sourceUrl: "https://github.com/ronb1964/TuxTalk",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "TuxTalk Review: Say “No Wait” and Linux Dictation Fixes It",
    seoTitle: "TuxTalk Review: Offline Linux Dictation That Fixes Slips",
    intro: "TuxTalk is a free, MIT-licensed voice dictation app for Linux. Hold a key, talk and let go, and the text is typed into the app you are using. This review covers setup, models, hardware, privacy and common problems, based on the project’s website, README, release notes and issue list read on 1 January 2027.",
    metaDescription: "TuxTalk review: free offline Linux dictation. An optional local AI fixes “no wait” slips. Setup, models, hardware, privacy and common fixes.",
    twitterDescription: "TuxTalk review: free offline Linux dictation. An optional local AI fixes “no wait” slips. Setup, models, hardware, privacy and common fixes.",
    audience: "Linux users who want to know what TuxTalk installs and asks for, which languages and hardware it handles, what leaves the machine, and which claims the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TuxTalk review",
    targetKeywords: [
      "tuxtalk review",
      "tuxtalk",
      "tuxtalk linux",
      "tuxtalk dictation",
      "tuxtalk offline speech to text",
      "linux voice dictation parakeet whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**TuxTalk’s standout feature is self-correction: say “three, no wait, four” and an optional AI model on your own computer keeps only the correction, per its maker.** It is a free, MIT-licensed, offline dictation app for 64-bit Linux on Wayland and X11. The stable version is 0.29.0 of 22 December 2026, and test build 0.30.0b1 followed on 27 December.",
    quickAnswerTop: {
      en: {
        question: "What makes TuxTalk different from other Linux dictation apps?",
        answer: "It can fix your sentence when you change your mind: with the optional local AI turned on, “no wait” corrections are applied, and the maker says any other change by the AI is thrown out and your words are typed as you said them.",
        bullets: [
          "Runs offline once the speech models are downloaded, with no account.",
          "Parakeet is the default model for English and 24 other European languages; Whisper covers 99 languages, per the maker.",
          "The first run asks for your admin password once, for a small hotkey helper.",
          "AppImage, .deb, .rpm, a dnf repository and AUR packages for x86_64."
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
        label: "Before You Install TuxTalk",
        anchor: "before-you-install"
      },
      {
        label: "What Is TuxTalk?",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up TuxTalk",
        anchor: "setup"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Models",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes and Fixes",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "TuxTalk is a free Linux app that, per its maker, turns speech into text on your own computer and types it into whatever app has focus."
          },
          {
            type: "plain-terms",
            text: "You hold a key such as F8, talk, let go, and the text appears where your cursor is, according to the maker; it needs a one-time admin password at setup."
          }
        ],
        items: [
          "Standout: optional local AI that applies spoken corrections such as “no wait”.",
          "Install: AppImage, .deb or .rpm for 64-bit PCs, a dnf repository for Fedora and AUR packages for Arch; no Flatpak yet.",
          "Models: Parakeet by default, Whisper for other languages, the correction model off until you turn it on.",
          "Latest: stable 0.29.0 (22 December 2026) and test build 0.30.0b1 (27 December 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run TuxTalk. Speed, accuracy and privacy statements are the maker’s own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install TuxTalk",
        content: "**TuxTalk needs your admin password once and adds a small service that reads hotkeys, so know what it does before you allow it.**",
        items: [
          "Admin password: per the [install page](https://tuxtalk.app/install.html), the first run asks once to set up the hotkey helper, the only part that reads the keyboard, and the permission to type into other apps. Without systemd it uses the input group instead and then needs a restart.",
          "Keyboard: the [privacy page](https://tuxtalk.app/privacy.html) says the helper passes on F-keys, Esc, Pause, Scroll Lock, Right Ctrl, Right Alt and shortcuts held with Ctrl, Left Alt or Super, never the letters or numbers you type, with one exception when a keyboard option makes one of those keys your AltGr key.",
          "Security: the [README](https://github.com/ronb1964/TuxTalk) notes that access to the virtual keyboard device lets any program you run type into any window, the lock screen included.",
          "Limits: packages are for x86_64 only, there is no Flatpak yet, and Parakeet does not cover Chinese, Japanese, Korean or Arabic, which need Whisper.",
          "Alternatives: [Handy](/power-local-llm/handy-review), [Whispering](/power-local-llm/whispering-review) or [Vocalinux](/power-local-llm/vocalinux-review)."
        ],
        note: "Sources read on 1 January 2027."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "What Is TuxTalk?",
        content: [
          "**TuxTalk is a dictation app for Linux that, per its website, runs offline on your own computer with no account and no cloud.** You hold F8 to talk and release it to type, or tap F9 to start and stop for longer text, and a double tap on F9 goes hands-free. It also transcribes audio and video files, and its settings include a word list for names and part numbers.",
          "The code is on GitHub as [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) under the MIT license, and the site is [tuxtalk.app](https://tuxtalk.app). The about page names Ron Brand, who says he builds custom camper vans for a living and is not a programmer. The project describes voice control, voice editing and on-screen words as Labs features that stay off until you turn them on."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**TuxTalk is downloaded from GitHub Releases or installed from a repository, with the same app in every package.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Any Linux (x86-64)",
            "How to get it": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            Option: "Ubuntu, Mint, Debian",
            "How to get it": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            Option: "Fedora, RHEL, openSUSE",
            "How to get it": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), or a dnf repository on Fedora"
          },
          {
            Option: "Arch",
            "How to get it": "AUR package tuxtalk-appimage, or tuxtalk built from source"
          },
          {
            Option: "Website",
            "How to get it": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            Option: "Privacy page",
            "How to get it": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "Stable version: 0.29.0, published on 22 December 2026 per the GitHub release page. Test build 0.30.0b1 (AppImage only) followed on 27 December 2026, and the maker expects 0.30 around 4 January. The 0.29.0 AppImage is about 133 MB and the .deb and .rpm about 146 MB; speech models download separately. TuxTalk is free."
      },
      setup: {
        id: "setup",
        title: "Set Up TuxTalk",
        content: "**Setup takes one package and one admin password prompt.**",
        numberedItems: [
          "Pick a package on the [install page](https://tuxtalk.app/install.html): for the AppImage run chmod +x TuxTalk-v*.AppImage and then ./TuxTalk-v*.AppImage; for .deb run sudo apt install ./tuxtalk_*_amd64.deb; on Arch run yay -S tuxtalk-appimage.",
          "Start TuxTalk and enter your admin password once for the hotkey helper and typing permission.",
          "Let the first-run setup pick a speech model for your computer and the languages you speak.",
          "Click into any app, hold F8, speak and release.",
          "For spoken corrections, turn on the AI in Preferences, Text; the model downloads once."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and System Requirements",
        content: [
          "**The README lists a Linux desktop on Wayland or X11, a working microphone and an admin password at first run; the graphics card is optional.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Linux on Wayland or X11, with GNOME, KDE Plasma, COSMIC, Sway, Hyprland, Cinnamon and others named; 64-bit PCs only"
          },
          {
            Item: "Permissions",
            "What the sources say": "Admin password once at first run for the hotkey helper and typing permission"
          },
          {
            Item: "Audio",
            "What the sources say": "A working microphone"
          },
          {
            Item: "Graphics card",
            "What the sources say": "Optional: NVIDIA, AMD or Intel through Vulkan, or CUDA on NVIDIA for Whisper models"
          },
          {
            Item: "Optional AI corrections",
            "What the sources say": "About 3 GB of memory while on (about 1.5 GB with the smaller model chosen on computers with under 12 GB)"
          },
          {
            Item: "Speed",
            "What the sources say": "About 2 seconds per minute of speech on the processor and 0.2 seconds on an RTX 4070 Super, timed by the maker"
          }
        ],
        note: "No minimum RAM or CPU is published for dictation itself, so speed on your computer is unknown."
      },
      localModels: {
        id: "local-models",
        title: "Local Models",
        content: "**All speech recognition runs locally; you choose the model.**",
        items: [
          "**Parakeet** (default): English and 24 other European languages, fast on an ordinary processor per the maker.",
          "**Whisper**: Tiny up to Large-v3, 99 languages, including Chinese, Japanese, Korean and Arabic.",
          "**Correction AI** (optional): Qwen3.5-4B, about 2.8 GB to download and about 3 GB of memory while on; computers with under 12 GB get Qwen2.5-1.5B (about 1.1 GB, about 1.5 GB of memory), which the maker says makes more mistakes when rewriting."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Short message:** hold F8, say “see you at noon press enter”, and the message is typed and sent.",
          "**Long text:** tap F9 to start and stop; double-tap F9 for hands-free dictation that stops when you go quiet.",
          "**Addresses:** say “send the plans to john at gmail dot com” and it is written as an email address.",
          "**Recordings:** Transcribe a File turns MP3, M4A, WAV, MP4 or MKV into text or subtitles; the maker says subtitle timing can be a second or two off.",
          "**Wrong window:** press Ctrl+Alt+P to type the last dictation again."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The features below are described in the project’s website and README.**"
        ],
        items: [
          "**Keys.** F8 to hold and talk, F9 to tap for long text with a hands-free double tap, and other keys you can pick in Preferences.",
          "**Models.** Parakeet by default for English and 24 other European languages, with Whisper from Tiny to Large-v3 for other languages; first run picks a setup for your computer.",
          "**Your Words and snippets.** A word list for names and part numbers, a “fix that word” command and text shortcuts.",
          "**Transcribe a File.** Audio and video files to text or subtitles, with subtitle timing that the maker says can be a second or two off.",
          "**Optional local AI.** A model of about 2.8 GB that fixes mid-sentence corrections such as “no wait”, off until you turn it on.",
          "**Labs.** Voice editing, voice control of apps and windows, click by voice and a mouse grid, off by default and described by the maker as not finished.",
          "**Voice commands in other languages.** German voice commands, with Spanish and French described as first attempts."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the privacy page, the speech model runs on your computer, your audio and text are never sent anywhere, and there is no account or cloud.** Recent dictations are held in memory only, and the log does not record what you say unless you switch that on. To fit a dictation into the sentence, TuxTalk reads a few characters around your cursor from the app you type in; per the page they stay in memory.",
          "TuxTalk does go online to download models (Parakeet from its GitHub releases, Whisper and the optional AI model from Hugging Face), the graphics engine, and once a day to ask GitHub for a newer version, which you can turn off. On Wayland it pastes through the clipboard by default; Keystroke Typing (No Clipboard) avoids that."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes and Fixes",
        items: [
          "**No hotkey works:** open Preferences, System, Show system check and click Fix Typing Permissions (README).",
          "**Hotkey does nothing:** another app may use F8 or F9; pick other keys in Preferences (README).",
          "**Letters go missing on a slow computer:** add key_delay = 6 or higher to ~/.config/tuxtalk/config.toml and restart (README).",
          "**AppImage will not start:** install the fuse3 package (install page).",
          "**User report:** a microphone “Error opening InputStream” on Arch ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)) was open on 1 January 2027; the 0.30 test build notes say another program recording from the microphone no longer stops dictation on such setups.",
          "**User report:** hotkeys can stop for up to an hour after the system clock is set back ([issue 99](https://github.com/ronb1964/TuxTalk/issues/99), open on 1 January 2027)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Linux desktop users** who want free offline dictation with a hold-to-talk key on Wayland or X11.",
          "**People who write many messages or notes** and want text typed into any app, with a word list for names.",
          "**Users with a graphics card or without one**, since the maker says Parakeet is fast on the processor."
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
            App: "[Handy](/power-local-llm/handy-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop app that pastes local Whisper or Parakeet transcripts through a shortcut on all three systems"
          },
          {
            App: "[Whispering](/power-local-llm/whispering-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source dictation app that can use local models or cloud transcription services"
          },
          {
            App: "[Vocalinux](/power-local-llm/vocalinux-review)",
            Platforms: "Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Linux dictation with several engines such as whisper.cpp, VOSK and Parakeet"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does TuxTalk work without internet?",
            a: "Yes for dictation once the speech models are downloaded, per the privacy page. Downloading models and the daily update check need a connection."
          },
          {
            q: "Why does TuxTalk ask for my admin password?",
            a: "To set up the hotkey helper, a small system service that reads the keyboard so hold-to-talk works in every app, and to allow typing into other apps, per the install page."
          },
          {
            q: "Does TuxTalk need a graphics card?",
            a: "No. The maker says Parakeet takes about 2 seconds per minute of speech on his processor, and 0.2 seconds on an RTX 4070 Super."
          },
          {
            q: "Which languages does TuxTalk handle?",
            a: "Parakeet covers English and 24 other European languages; Whisper covers 99 languages, including Chinese, Japanese, Korean and Arabic, per the README."
          },
          {
            q: "What is the latest version of TuxTalk?",
            a: "The stable release is [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0) of 22 December 2026; the test build v0.30.0b1 was published on 27 December 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "TuxTalk is worth a look if you want free offline dictation on Linux that can correct your sentence when you change your mind. Before you install it, note that it needs your admin password once for a keyboard helper, ships for x86_64 only and has no Flatpak yet. Read the privacy page, then try it on a non-sensitive text."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[TuxTalk website](https://tuxtalk.app) — product summary and packages.",
          "[TuxTalk install page](https://tuxtalk.app/install.html) — packages, first-run permission and uninstall.",
          "[TuxTalk privacy page](https://tuxtalk.app/privacy.html) — data flow, downloads and the keyboard helper.",
          "[TuxTalk on GitHub](https://github.com/ronb1964/TuxTalk) — README, MIT license, releases and open issues.",
          "[TuxTalk about page](https://tuxtalk.app/about.html) — who makes it."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Handy Review](/power-local-llm/handy-review) — a free dictation app for Mac, Windows and Linux.",
          "[Whispering Review](/power-local-llm/whispering-review) — an open-source dictation app with local or cloud transcription.",
          "[Vocalinux Review](/power-local-llm/vocalinux-review) — a Linux dictation app with several local engines.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "TuxTalk Review: Say “No Wait” and Linux Dictation Fixes It",
      description: "TuxTalk review: free offline Linux dictation. An optional local AI fixes “no wait” slips. Setup, models, hardware, privacy and common fixes.",
      url: "https://www.promptquorum.com/power-local-llm/tuxtalk-review",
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
        audienceType: "Linux users evaluating an offline voice dictation app"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "TuxTalk",
          url: "https://tuxtalk.app",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Linux",
          softwareVersion: "0.29.0",
          license: "https://opensource.org/licenses/MIT",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tuxtalk-review"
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
          name: "TuxTalk Review",
          item: "https://www.promptquorum.com/power-local-llm/tuxtalk-review"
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
    title: "TuxTalk-Rezension: „No wait“ sagen, und das Diktat korrigiert",
    seoTitle: "TuxTalk-Rezension: Offline-Diktat für Linux mit lokaler KI",
    intro: "TuxTalk ist eine kostenlose, MIT-lizenzierte Spracheingabe für Linux. Taste halten, sprechen, loslassen, und der Text steht in der App, die Sie gerade nutzen. Diese Rezension behandelt Einrichtung, Modelle, Hardware, Datenschutz und häufige Probleme und stützt sich auf Website, README, Release-Notizen und Issue-Liste des Projekts, gelesen am 1. Januar 2027.",
    metaDescription: "TuxTalk-Rezension: kostenloses Offline-Diktat für Linux. Eine optionale lokale KI korrigiert Versprecher. Einrichtung, Modelle, Datenschutz.",
    twitterDescription: "TuxTalk-Rezension: kostenloses Offline-Diktat für Linux. Eine optionale lokale KI korrigiert Versprecher. Einrichtung, Modelle, Datenschutz.",
    audience: "Linux-Nutzer, die wissen möchten, was TuxTalk installiert und anfordert, welche Sprachen und Hardware es abdeckt, was den Rechner verlässt und welche Angaben die Quellen unbestätigt lassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TuxTalk Rezension",
    targetKeywords: [
      "tuxtalk rezension",
      "tuxtalk linux",
      "tuxtalk spracheingabe",
      "tuxtalk.app",
      "tuxtalk offline sprache zu text",
      "tuxtalk admin passwort tastatur dienst",
      "linux diktat parakeet whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**Das Besondere an TuxTalk ist die Selbstkorrektur: Sagen Sie (so das englische Beispiel des Herstellers) „three, no wait, four“, und ein optionales KI-Modell auf Ihrem Rechner behält laut Hersteller nur die Korrektur.** Die App ist eine kostenlose, MIT-lizenzierte Offline-Spracheingabe für 64-Bit-Linux unter Wayland und X11. Stabil ist Version 0.29.0 vom 22. Dezember 2026; am 27. Dezember folgte der Testbuild 0.30.0b1.",
    quickAnswerTop: {
      de: {
        question: "Was unterscheidet TuxTalk von anderen Linux-Diktier-Apps?",
        answer: "Die App kann Ihren Satz korrigieren, wenn Sie es sich anders überlegen: Mit eingeschalteter lokaler KI werden Korrekturen mit englischen Wendungen wie „no wait“ übernommen, und laut Hersteller wird jede andere Änderung der KI verworfen und Ihr Wortlaut getippt.",
        bullets: [
          "Läuft nach dem Download der Sprachmodelle offline, ohne Konto.",
          "Standardmodell ist Parakeet für Englisch und 24 weitere europäische Sprachen; Whisper deckt laut Hersteller 99 Sprachen ab.",
          "Beim ersten Start wird einmal das Admin-Passwort für einen kleinen Hotkey-Dienst verlangt.",
          "AppImage, .deb, .rpm, ein dnf-Repository und AUR-Pakete für x86_64."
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
        label: "Vor der Installation von TuxTalk",
        anchor: "before-you-install"
      },
      {
        label: "Was ist TuxTalk?",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "TuxTalk einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler und Abhilfen",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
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
            text: "TuxTalk ist eine kostenlose Linux-App, die laut Hersteller Sprache auf dem eigenen Rechner in Text umwandelt und in die App mit Fokus tippt."
          },
          {
            type: "plain-terms",
            text: "Laut Hersteller halten Sie eine Taste wie F8, sprechen, lassen los, und der Text erscheint am Cursor; bei der Einrichtung ist einmal ein Admin-Passwort nötig."
          }
        ],
        items: [
          "Besonderheit: optionale lokale KI, die gesprochene Korrekturen wie „no wait“ umsetzt.",
          "Installation: AppImage, .deb oder .rpm für 64-Bit-PCs, ein dnf-Repository für Fedora und AUR-Pakete für Arch; noch kein Flatpak.",
          "Modelle: standardmäßig Parakeet, Whisper für andere Sprachen, das Korrekturmodell bleibt bis zum Einschalten aus.",
          "Aktuell: stabil 0.29.0 (22. Dezember 2026) und Testbuild 0.30.0b1 (27. Dezember 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat TuxTalk weder installiert noch ausgeführt. Angaben zu Tempo, Genauigkeit und Datenschutz stammen vom Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von TuxTalk",
        content: "**TuxTalk braucht einmal Ihr Admin-Passwort und ergänzt einen kleinen Dienst, der Tastenkürzel liest; wissen Sie vorher, was er tut.**",
        items: [
          "Admin-Passwort: Laut [Installationsseite](https://tuxtalk.app/install.html) fragt der erste Start einmal danach, um den Hotkey-Dienst einzurichten, den einzigen Teil, der die Tastatur liest, und um das Tippen in andere Apps zu erlauben. Ohne systemd nutzt die App stattdessen die Gruppe input und braucht dann einen Neustart.",
          "Tastatur: Laut [Datenschutzseite](https://tuxtalk.app/privacy.html) gibt der Dienst F-Tasten, Esc, Pause, Rollen, Strg rechts, Alt rechts und Kürzel mit Strg, Alt links oder Super weiter, nie die getippten Buchstaben oder Ziffern; eine Ausnahme gilt, wenn eine Tastaturoption eine dieser Tasten zur AltGr-Taste macht.",
          "Sicherheit: Die [README](https://github.com/ronb1964/TuxTalk) weist darauf hin, dass der Zugriff auf das virtuelle Tastaturgerät jedem von Ihnen gestarteten Programm erlaubt, in jedes Fenster zu tippen, auch in den Sperrbildschirm.",
          "Grenzen: Pakete gibt es nur für x86_64, ein Flatpak fehlt noch, und Parakeet deckt kein Chinesisch, Japanisch, Koreanisch oder Arabisch ab; dafür braucht es Whisper.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review), [Whispering](/de/power-local-llm/whispering-review) oder [Vocalinux](/de/power-local-llm/vocalinux-review)."
        ],
        note: "Quellen gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "Was ist TuxTalk?",
        content: [
          "**TuxTalk ist eine Diktier-App für Linux, die laut Website offline auf dem eigenen Rechner läuft, ohne Konto und ohne Cloud.** Sie halten F8 zum Sprechen und lassen zum Tippen los, oder tippen F9 zum Starten und Stoppen längerer Texte; ein Doppeltipp auf F9 schaltet auf freihändig. Außerdem transkribiert die App Audio- und Videodateien, und die Einstellungen enthalten eine Wortliste für Namen und Teilenummern.",
          "Der Code liegt unter der MIT-Lizenz auf GitHub als [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk), die Website ist [tuxtalk.app](https://tuxtalk.app). Die Über-Seite nennt Ron Brand, der sagt, er baue beruflich Camper-Vans aus und sei kein Programmierer. Sprachsteuerung, Sprachbearbeitung und eingeblendete Wörter beschreibt das Projekt als Labs-Funktionen, die aus bleiben, bis Sie sie einschalten."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**TuxTalk lässt sich von GitHub Releases laden oder aus einem Repository installieren; in jedem Paket steckt dieselbe App.**"
        ],
        columns: [
          "Möglichkeit",
          "So erhalten Sie es"
        ],
        rows: [
          {
            "Möglichkeit": "Beliebiges Linux (x86-64)",
            "So erhalten Sie es": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "Möglichkeit": "Ubuntu, Mint, Debian",
            "So erhalten Sie es": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "Möglichkeit": "Fedora, RHEL, openSUSE",
            "So erhalten Sie es": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm) oder ein dnf-Repository unter Fedora"
          },
          {
            "Möglichkeit": "Arch",
            "So erhalten Sie es": "AUR-Paket tuxtalk-appimage oder tuxtalk aus dem Quelltext"
          },
          {
            "Möglichkeit": "Website",
            "So erhalten Sie es": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "Möglichkeit": "Datenschutzseite",
            "So erhalten Sie es": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "Möglichkeit": "Quellcode",
            "So erhalten Sie es": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "Stabile Version: 0.29.0, laut GitHub-Release-Seite am 22. Dezember 2026 veröffentlicht. Am 27. Dezember 2026 folgte der Testbuild 0.30.0b1 (nur AppImage); der Hersteller erwartet 0.30 um den 4. Januar. Das AppImage von 0.29.0 ist etwa 133 MB groß, .deb und .rpm etwa 146 MB; Sprachmodelle werden separat geladen. TuxTalk ist kostenlos."
      },
      setup: {
        id: "setup",
        title: "TuxTalk einrichten",
        content: "**Zur Einrichtung genügen ein Paket und eine Abfrage des Admin-Passworts.**",
        numberedItems: [
          "Wählen Sie ein Paket auf der [Installationsseite](https://tuxtalk.app/install.html): beim AppImage chmod +x TuxTalk-v*.AppImage und dann ./TuxTalk-v*.AppImage ausführen; beim .deb sudo apt install ./tuxtalk_*_amd64.deb; unter Arch yay -S tuxtalk-appimage.",
          "Starten Sie TuxTalk und geben Sie einmal das Admin-Passwort für Hotkey-Dienst und Tipp-Berechtigung ein.",
          "Lassen Sie die Ersteinrichtung ein Sprachmodell für Ihren Rechner und Ihre Sprachen wählen.",
          "Klicken Sie in eine beliebige App, halten Sie F8, sprechen Sie und lassen Sie los.",
          "Für gesprochene Korrekturen schalten Sie die KI unter Preferences, Text ein; das Modell wird einmal geladen."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware- und Systemanforderungen",
        content: [
          "**Die README nennt einen Linux-Desktop mit Wayland oder X11, ein funktionierendes Mikrofon und beim ersten Start ein Admin-Passwort; die Grafikkarte ist optional.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Was die Quellen sagen": "Linux unter Wayland oder X11, genannt werden unter anderem GNOME, KDE Plasma, COSMIC, Sway, Hyprland und Cinnamon; nur 64-Bit-PCs"
          },
          {
            Punkt: "Berechtigungen",
            "Was die Quellen sagen": "Einmal das Admin-Passwort beim ersten Start für den Hotkey-Dienst und die Tipp-Berechtigung"
          },
          {
            Punkt: "Audio",
            "Was die Quellen sagen": "Ein funktionierendes Mikrofon"
          },
          {
            Punkt: "Grafikkarte",
            "Was die Quellen sagen": "Optional: NVIDIA, AMD oder Intel über Vulkan, oder CUDA bei NVIDIA für Whisper-Modelle"
          },
          {
            Punkt: "Optionale KI-Korrekturen",
            "Was die Quellen sagen": "Etwa 3 GB Arbeitsspeicher im Betrieb (etwa 1,5 GB beim kleineren Modell, das auf Rechnern mit unter 12 GB gewählt wird)"
          },
          {
            Punkt: "Tempo",
            "Was die Quellen sagen": "Etwa 2 Sekunden pro Minute Sprache auf dem Prozessor und 0,2 Sekunden auf einer RTX 4070 Super, vom Hersteller gemessen"
          }
        ],
        note: "Für das Diktat selbst sind weder Mindest-RAM noch Mindest-CPU veröffentlicht; das Tempo auf Ihrem Rechner ist daher unbekannt."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: "**Die gesamte Spracherkennung läuft lokal; das Modell wählen Sie.**",
        items: [
          "**Parakeet** (Standard): Englisch und 24 weitere europäische Sprachen, laut Hersteller auf einem normalen Prozessor schnell.",
          "**Whisper**: Tiny bis Large-v3, 99 Sprachen, darunter Chinesisch, Japanisch, Koreanisch und Arabisch.",
          "**Korrektur-KI** (optional): Qwen3.5-4B, etwa 2,8 GB Download und etwa 3 GB Arbeitsspeicher im Betrieb; Rechner mit unter 12 GB erhalten Qwen2.5-1.5B (etwa 1,1 GB, etwa 1,5 GB Speicher), das laut Hersteller beim Umformulieren mehr Fehler macht."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Kurze Nachricht:** F8 halten, „see you at noon press enter“ sagen, und die Nachricht wird getippt und gesendet (bei englischen Sprachbefehlen).",
          "**Langer Text:** F9 tippen zum Starten und Stoppen; ein Doppeltipp auf F9 startet das freihändige Diktat, das bei Stille endet.",
          "**Adressen:** Sprechen Sie eine E-Mail-Adresse mit „at“ und „dot“, und sie wird als Adresse geschrieben.",
          "**Aufnahmen:** „Transcribe a File“ macht aus MP3, M4A, WAV, MP4 oder MKV Text oder Untertitel; laut Hersteller können die Untertitelzeiten um ein bis zwei Sekunden abweichen.",
          "**Falsches Fenster:** Strg+Alt+P tippt das letzte Diktat noch einmal."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die folgenden Funktionen beschreiben Website und README des Projekts.**"
        ],
        items: [
          "**Tasten.** F8 halten zum Sprechen, F9 tippen für lange Texte mit freihändigem Doppeltipp, dazu andere Tasten, die Sie in den Einstellungen wählen.",
          "**Modelle.** Standardmäßig Parakeet für Englisch und 24 weitere europäische Sprachen, Whisper von Tiny bis Large-v3 für andere Sprachen; der erste Start wählt eine Konfiguration für Ihren Rechner.",
          "**Eigene Wörter und Textbausteine.** Eine Wortliste für Namen und Teilenummern, der Befehl „fix that word“ und Text-Kürzel.",
          "**Datei transkribieren.** Audio- und Videodateien zu Text oder Untertiteln; die Untertitel-Zeiten können laut Hersteller um ein bis zwei Sekunden abweichen.",
          "**Optionale lokale KI.** Ein Modell von etwa 2,8 GB, das Korrekturen mitten im Satz wie „no wait“ behebt und bis zum Einschalten aus bleibt.",
          "**Labs.** Sprachbearbeitung, Sprachsteuerung von Apps und Fenstern, Klicken per Sprache und ein Mausraster, standardmäßig aus und vom Hersteller als unfertig beschrieben.",
          "**Sprachbefehle in anderen Sprachen.** Deutsche Sprachbefehle, Spanisch und Französisch gelten als erste Versuche."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzseite läuft das Sprachmodell auf Ihrem Rechner, Audio und Text werden nirgendwohin gesendet, und es gibt weder Konto noch Cloud.** Letzte Diktate liegen nur im Arbeitsspeicher, und das Protokoll hält nicht fest, was Sie sagen, solange Sie das nicht einschalten. Um ein Diktat in den Satz einzupassen, liest TuxTalk einige Zeichen rund um den Cursor aus der App, in die Sie tippen; laut Seite bleiben sie im Arbeitsspeicher.",
          "TuxTalk geht ins Netz, um Modelle zu laden (Parakeet aus den eigenen GitHub-Releases, Whisper und das optionale KI-Modell von Hugging Face), außerdem für die Grafik-Engine und einmal täglich für die Frage nach einer neuen Version bei GitHub, was sich abschalten lässt. Unter Wayland fügt die App standardmäßig über die Zwischenablage ein; „Keystroke Typing (No Clipboard)“ vermeidet das."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler und Abhilfen",
        items: [
          "**Kein Hotkey reagiert:** Preferences, System, Show system check öffnen und „Fix Typing Permissions“ anklicken (README).",
          "**Hotkey ohne Wirkung:** Eine andere App belegt vielleicht F8 oder F9; wählen Sie andere Tasten (README).",
          "**Fehlende Buchstaben auf langsamen Rechnern:** key_delay = 6 oder höher in ~/.config/tuxtalk/config.toml eintragen und neu starten (README).",
          "**AppImage startet nicht:** das Paket fuse3 installieren (Installationsseite).",
          "**Nutzermeldung:** Ein Mikrofonfehler „Error opening InputStream“ unter Arch ([Issue 84](https://github.com/ronb1964/TuxTalk/issues/84)) war am 1. Januar 2027 offen; laut den Notizen zum 0.30-Testbuild stoppt ein zweites aufnehmendes Programm das Diktat in solchen Setups nicht mehr.",
          "**Nutzermeldung:** Deutsche Sprachbefehle mit Parakeet hinterlassen zusätzliche Satzzeichen ([Issue 98](https://github.com/ronb1964/TuxTalk/issues/98), am 1. Januar 2027 offen)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Linux-Desktop-Nutzer**, die ein kostenloses Offline-Diktat mit Halte-zum-Sprechen-Taste unter Wayland oder X11 möchten.",
          "**Menschen, die viele Nachrichten oder Notizen schreiben** und Text in jede App tippen lassen wollen, mit einer Wortliste für Namen.",
          "**Nutzer mit oder ohne Grafikkarte**, denn laut Hersteller ist Parakeet auch auf dem Prozessor schnell."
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
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-App, die lokale Whisper- oder Parakeet-Texte per Tastenkürzel auf allen drei Systemen einfügt"
          },
          {
            App: "[Whispering](/de/power-local-llm/whispering-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Open-Source-Diktier-App mit lokalen Modellen oder Cloud-Transkription"
          },
          {
            App: "[Vocalinux](/de/power-local-llm/vocalinux-review)",
            Plattformen: "Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Linux-Diktat mit mehreren Engines wie whisper.cpp, VOSK und Parakeet"
          }
        ],
        note: "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen in der jeweiligen Listung."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert TuxTalk ohne Internet?",
            a: "Ja, das Diktat läuft laut Datenschutzseite offline, sobald die Sprachmodelle geladen sind. Für Modell-Downloads und die tägliche Update-Prüfung braucht es eine Verbindung."
          },
          {
            q: "Warum fragt TuxTalk nach meinem Admin-Passwort?",
            a: "Laut Installationsseite, um den Hotkey-Dienst einzurichten, einen kleinen Systemdienst, der die Tastatur liest, damit Halten-zum-Sprechen in jeder App klappt, und um das Tippen in andere Apps zu erlauben."
          },
          {
            q: "Braucht TuxTalk eine Grafikkarte?",
            a: "Nein. Laut Hersteller braucht Parakeet auf seinem Prozessor etwa 2 Sekunden pro Minute Sprache und auf einer RTX 4070 Super 0,2 Sekunden."
          },
          {
            q: "Welche Sprachen beherrscht TuxTalk?",
            a: "Laut README deckt Parakeet Englisch und 24 weitere europäische Sprachen ab, Whisper 99 Sprachen, darunter Chinesisch, Japanisch, Koreanisch und Arabisch."
          },
          {
            q: "Was ist die aktuelle Version von TuxTalk?",
            a: "Stabil ist [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0) vom 22. Dezember 2026; der Testbuild v0.30.0b1 erschien am 27. Dezember 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "TuxTalk lohnt einen Blick, wenn Sie unter Linux ein kostenloses Offline-Diktat suchen, das Ihren Satz korrigiert, wenn Sie es sich anders überlegen. Beachten Sie vor der Installation: Die App braucht einmal Ihr Admin-Passwort für einen Tastatur-Dienst, erscheint nur für x86_64 und hat noch kein Flatpak. Lesen Sie die Datenschutzseite und probieren Sie die App dann an einem unkritischen Text aus."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[TuxTalk-Website](https://tuxtalk.app) — Produktüberblick und Pakete.",
          "[TuxTalk-Installationsseite](https://tuxtalk.app/install.html) — Pakete, Berechtigung beim ersten Start und Deinstallation.",
          "[TuxTalk-Datenschutzseite](https://tuxtalk.app/privacy.html) — Datenfluss, Downloads und Tastatur-Dienst.",
          "[TuxTalk auf GitHub](https://github.com/ronb1964/TuxTalk) — README, MIT-Lizenz, Releases und offene Issues.",
          "[TuxTalk-Über-Seite](https://tuxtalk.app/about.html) — wer es entwickelt."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Handy-Rezension](/de/power-local-llm/handy-review) — eine kostenlose Diktier-App für Mac, Windows und Linux.",
          "[Whispering-Rezension](/de/power-local-llm/whispering-review) — eine Open-Source-Diktier-App mit lokaler oder Cloud-Transkription.",
          "[Vocalinux-Rezension](/de/power-local-llm/vocalinux-review) — eine Linux-Diktier-App mit mehreren lokalen Engines.",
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
    theme: "Voice, Speech & Multimodal",
    title: "Reseña de TuxTalk: di “no wait” y el dictado lo corrige",
    seoTitle: "Reseña de TuxTalk: dictado Linux sin conexión con IA local",
    intro: "TuxTalk es una app gratuita de dictado por voz para Linux con licencia MIT. Mantén una tecla, habla y suéltala: el texto se escribe en la app que estés usando. Esta reseña cubre instalación, modelos, hardware, privacidad y problemas habituales, según el sitio web, el README, las notas de versión y la lista de incidencias del proyecto, leídos el 1 de enero de 2027.",
    metaDescription: "Reseña de TuxTalk: dictado gratuito y sin conexión para Linux. Una IA local opcional corrige tus rectificaciones. Instalación, modelos y datos.",
    twitterDescription: "Reseña de TuxTalk: dictado gratuito y sin conexión para Linux. Una IA local opcional corrige tus rectificaciones. Instalación, modelos y datos.",
    audience: "Usuarios de Linux que quieren saber qué instala y qué pide TuxTalk, qué idiomas y hardware admite, qué sale del equipo y qué afirmaciones las fuentes dejan sin confirmar.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de TuxTalk",
    targetKeywords: [
      "reseña tuxtalk",
      "tuxtalk linux",
      "tuxtalk dictado por voz",
      "tuxtalk.app",
      "tuxtalk voz a texto sin conexión",
      "tuxtalk contraseña administrador teclado",
      "dictado linux parakeet whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**Lo más destacado de TuxTalk es la autocorrección: di, como en el ejemplo en inglés del creador, “three, no wait, four” y un modelo de IA opcional en tu propio equipo se queda solo con la corrección, según su creador.** Es un dictado sin conexión, gratuito y con licencia MIT, para Linux de 64 bits en Wayland y X11. La versión estable es la 0.29.0 del 22 de diciembre de 2026; el 27 de diciembre siguió la compilación de prueba 0.30.0b1.",
    quickAnswerTop: {
      es: {
        question: "¿En qué se diferencia TuxTalk de otras apps de dictado para Linux?",
        answer: "Puede corregir tu frase cuando cambias de idea: con la IA local activada se aplican rectificaciones con frases en inglés como “no wait”, y el creador indica que cualquier otro cambio de la IA se descarta y se escriben tus palabras tal cual.",
        bullets: [
          "Funciona sin conexión una vez descargados los modelos de voz, sin cuenta.",
          "Parakeet es el modelo por defecto para el inglés y otros 24 idiomas europeos; Whisper cubre 99 idiomas, según el creador.",
          "El primer arranque pide una vez la contraseña de administrador para un pequeño servicio de atajos.",
          "AppImage, .deb, .rpm, repositorio dnf y paquetes AUR para x86_64."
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
        label: "Antes de instalar TuxTalk",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es TuxTalk?",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Instalar TuxTalk",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes y soluciones",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "TuxTalk es una app gratuita para Linux que, según el creador, convierte la voz en texto en tu propio equipo y lo escribe en la app que tiene el foco."
          },
          {
            type: "plain-terms",
            text: "Según el creador, mantienes una tecla como F8, hablas, la sueltas y el texto aparece donde está el cursor; la instalación necesita una vez la contraseña de administrador."
          }
        ],
        items: [
          "Destaca: una IA local opcional que aplica correcciones habladas como “no wait”.",
          "Instalación: AppImage, .deb o .rpm para PC de 64 bits, repositorio dnf para Fedora y paquetes AUR para Arch; aún no hay Flatpak.",
          "Modelos: Parakeet por defecto, Whisper para otros idiomas, el modelo de corrección apagado hasta que lo actives.",
          "Últimas versiones: estable 0.29.0 (22 de diciembre de 2026) y de prueba 0.30.0b1 (27 de diciembre de 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado TuxTalk. Los datos de velocidad, precisión y privacidad son del creador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar TuxTalk",
        content: "**TuxTalk pide una vez tu contraseña de administrador y añade un pequeño servicio que lee atajos: conoce lo que hace antes de permitirlo.**",
        items: [
          "Contraseña: según la [página de instalación](https://tuxtalk.app/install.html), el primer arranque la pide una vez para configurar el servicio de atajos, la única parte que lee el teclado, y permitir escribir en otras apps. Sin systemd usa en su lugar el grupo input y entonces requiere reiniciar.",
          "Teclado: la [página de privacidad](https://tuxtalk.app/privacy.html) indica que el servicio transmite teclas F, Esc, Pausa, Bloq Despl, Ctrl derecho, Alt derecho y atajos con Ctrl, Alt izquierdo o Super, nunca las letras o números que escribes, con una excepción cuando una opción de teclado convierte una de esas teclas en tu AltGr.",
          "Seguridad: el [README](https://github.com/ronb1964/TuxTalk) señala que el acceso al dispositivo de teclado virtual permite que cualquier programa que ejecutes escriba en cualquier ventana, incluida la pantalla de bloqueo.",
          "Límites: solo hay paquetes para x86_64, aún no hay Flatpak, y Parakeet no cubre chino, japonés, coreano ni árabe, que requieren Whisper.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review), [Whispering](/es/power-local-llm/whispering-review) o [Vocalinux](/es/power-local-llm/vocalinux-review)."
        ],
        note: "Fuentes leídas el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "¿Qué es TuxTalk?",
        content: [
          "**TuxTalk es una app de dictado para Linux que, según su web, funciona sin conexión en tu propio equipo, sin cuenta y sin nube.** Mantienes F8 para hablar y lo sueltas para escribir, o pulsas F9 para empezar y parar textos largos; una doble pulsación de F9 activa el modo manos libres. También transcribe archivos de audio y vídeo, y sus ajustes incluyen una lista de palabras para nombres y números de pieza.",
          "El código está en GitHub como [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) con licencia MIT, y la web es [tuxtalk.app](https://tuxtalk.app). La página «Acerca de» nombra a Ron Brand, que dice que construye furgonetas camper para ganarse la vida y que no es programador. El proyecto describe el control por voz, la edición por voz y las palabras en pantalla como funciones de Labs que siguen desactivadas hasta que las actives."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**TuxTalk se descarga de GitHub Releases o se instala desde un repositorio; todos los paquetes llevan la misma app.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "Cualquier Linux (x86-64)",
            "Cómo conseguirla": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "Opción": "Ubuntu, Mint, Debian",
            "Cómo conseguirla": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "Opción": "Fedora, RHEL, openSUSE",
            "Cómo conseguirla": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), o un repositorio dnf en Fedora"
          },
          {
            "Opción": "Arch",
            "Cómo conseguirla": "Paquete AUR tuxtalk-appimage, o tuxtalk compilado desde el código fuente"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "Opción": "Página de privacidad",
            "Cómo conseguirla": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirla": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "Versión estable: 0.29.0, publicada el 22 de diciembre de 2026 según la página de versiones de GitHub. El 27 de diciembre de 2026 siguió la compilación de prueba 0.30.0b1 (solo AppImage); el creador prevé la 0.30 hacia el 4 de enero. El AppImage 0.29.0 ocupa unos 133 MB y el .deb y el .rpm unos 146 MB; los modelos de voz se descargan aparte. TuxTalk es gratuito."
      },
      setup: {
        id: "setup",
        title: "Instalar TuxTalk",
        content: "**La instalación se resume en un paquete y una petición de contraseña de administrador.**",
        numberedItems: [
          "Elige un paquete en la [página de instalación](https://tuxtalk.app/install.html): para el AppImage ejecuta chmod +x TuxTalk-v*.AppImage y luego ./TuxTalk-v*.AppImage; para .deb, sudo apt install ./tuxtalk_*_amd64.deb; en Arch, yay -S tuxtalk-appimage.",
          "Abre TuxTalk e introduce una vez la contraseña de administrador para el servicio de atajos y el permiso de escritura.",
          "Deja que la configuración inicial elija un modelo para tu equipo y los idiomas que hablas.",
          "Haz clic en cualquier app, mantén F8, habla y suelta.",
          "Para las correcciones habladas, activa la IA en Preferences, Text; el modelo se descarga una vez."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware y sistema",
        content: [
          "**El README indica un escritorio Linux con Wayland o X11, un micrófono que funcione y la contraseña de administrador en el primer arranque; la tarjeta gráfica es opcional.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Qué dicen las fuentes": "Linux con Wayland o X11; se citan GNOME, KDE Plasma, COSMIC, Sway, Hyprland y Cinnamon, entre otros; solo PC de 64 bits"
          },
          {
            Elemento: "Permisos",
            "Qué dicen las fuentes": "Contraseña de administrador una vez en el primer arranque para el servicio de atajos y el permiso de escritura"
          },
          {
            Elemento: "Audio",
            "Qué dicen las fuentes": "Un micrófono que funcione"
          },
          {
            Elemento: "Tarjeta gráfica",
            "Qué dicen las fuentes": "Opcional: NVIDIA, AMD o Intel mediante Vulkan, o CUDA en NVIDIA para los modelos Whisper"
          },
          {
            Elemento: "Correcciones con IA opcionales",
            "Qué dicen las fuentes": "Unos 3 GB de memoria mientras están activas (unos 1,5 GB con el modelo menor que se elige en equipos con menos de 12 GB)"
          },
          {
            Elemento: "Velocidad",
            "Qué dicen las fuentes": "Unos 2 segundos por minuto de voz en el procesador y 0,2 segundos en una RTX 4070 Super, medidos por el creador"
          }
        ],
        note: "No se publica un mínimo de RAM ni de procesador para el dictado en sí, así que se desconoce la velocidad en tu equipo."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: "**Todo el reconocimiento de voz es local; tú eliges el modelo.**",
        items: [
          "**Parakeet** (por defecto): inglés y otros 24 idiomas europeos, rápido en un procesador corriente según el creador.",
          "**Whisper**: de Tiny a Large-v3, 99 idiomas, incluidos chino, japonés, coreano y árabe.",
          "**IA de corrección** (opcional): Qwen3.5-4B, unos 2,8 GB de descarga y unos 3 GB de memoria mientras está activa; con menos de 12 GB se usa Qwen2.5-1.5B (unos 1,1 GB y 1,5 GB de memoria), que según el creador comete más errores al reescribir."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Mensaje corto:** mantén F8, di “see you at noon press enter” (comandos en inglés) y el mensaje se escribe y se envía.",
          "**Texto largo:** pulsa F9 para empezar y parar; con doble pulsación dictas sin manos y se detiene cuando callas.",
          "**Direcciones:** dicta un correo con “at” y “dot” y se escribe como dirección.",
          "**Grabaciones:** “Transcribe a File” convierte MP3, M4A, WAV, MP4 o MKV en texto o subtítulos; según el creador, el tiempo de los subtítulos puede variar uno o dos segundos.",
          "**Ventana equivocada:** Ctrl+Alt+P vuelve a escribir el último dictado."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Las funciones siguientes están descritas en el sitio web y el README del proyecto.**"
        ],
        items: [
          "**Teclas.** F8 mantenida para hablar, F9 pulsada para textos largos con doble pulsación en manos libres, y otras teclas que eliges en Preferencias.",
          "**Modelos.** Parakeet por defecto para inglés y otros 24 idiomas europeos, con Whisper de Tiny a Large-v3 para otros idiomas; el primer arranque elige una configuración para tu equipo.",
          "**Tus palabras y fragmentos.** Una lista de palabras para nombres y números de pieza, el comando «fix that word» y atajos de texto.",
          "**Transcribir un archivo.** Archivos de audio y vídeo a texto o subtítulos; el creador dice que la sincronización de los subtítulos puede desviarse uno o dos segundos.",
          "**IA local opcional.** Un modelo de unos 2,8 GB que corrige cambios de idea a mitad de frase como «no wait», desactivado hasta que lo actives.",
          "**Labs.** Edición por voz, control de apps y ventanas por voz, clic por voz y una cuadrícula de ratón, desactivados por defecto y descritos por el creador como no terminados.",
          "**Comandos de voz en otros idiomas.** Comandos de voz en alemán, mientras que el español y el francés se describen como primeros intentos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la página de privacidad, el modelo de voz se ejecuta en tu equipo, tu audio y tu texto no se envían a ningún sitio y no hay cuenta ni nube.** Los dictados recientes quedan solo en memoria y el registro no guarda lo que dices salvo que lo actives. Para encajar un dictado en la frase, TuxTalk lee unos caracteres alrededor del cursor en la app donde escribes; según la página, permanecen en memoria.",
          "TuxTalk se conecta para descargar modelos (Parakeet desde sus versiones en GitHub, Whisper y el modelo de IA opcional desde Hugging Face), el motor gráfico y, una vez al día, para preguntar a GitHub por una versión nueva, algo que puedes desactivar. En Wayland pega por defecto mediante el portapapeles; “Keystroke Typing (No Clipboard)” lo evita."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes y soluciones",
        items: [
          "**Ningún atajo responde:** abre Preferences, System, Show system check y pulsa “Fix Typing Permissions” (README).",
          "**El atajo no hace nada:** puede que otra app use F8 o F9; elige otras teclas (README).",
          "**Faltan letras en un equipo lento:** añade key_delay = 6 o más en ~/.config/tuxtalk/config.toml y reinicia (README).",
          "**El AppImage no arranca:** instala el paquete fuse3 (página de instalación).",
          "**Informe de usuario:** un error de micrófono “Error opening InputStream” en Arch ([incidencia 84](https://github.com/ronb1964/TuxTalk/issues/84)) seguía abierto el 1 de enero de 2027; las notas de la compilación de prueba 0.30 indican que otro programa grabando ya no detiene el dictado en esos equipos.",
          "**Informe de usuario:** los atajos pueden no responder hasta una hora después de atrasar el reloj del sistema ([incidencia 99](https://github.com/ronb1964/TuxTalk/issues/99), abierta el 1 de enero de 2027)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de escritorio Linux** que quieren dictado gratuito sin conexión con una tecla de mantener para hablar en Wayland o X11.",
          "**Personas que escriben muchos mensajes o notas** y quieren que el texto se escriba en cualquier app, con una lista de palabras para nombres.",
          "**Usuarios con o sin tarjeta gráfica**, ya que según el creador Parakeet es rápido también en el procesador."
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
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Handy](/es/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de escritorio que pega transcripciones locales de Whisper o Parakeet con un atajo en los tres sistemas"
          },
          {
            App: "[Whispering](/es/power-local-llm/whispering-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "App de dictado de código abierto con modelos locales o transcripción en la nube"
          },
          {
            App: "[Vocalinux](/es/power-local-llm/vocalinux-review)",
            Plataformas: "Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Dictado para Linux con varios motores como whisper.cpp, VOSK y Parakeet"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona TuxTalk sin internet?",
            a: "Sí para dictar una vez descargados los modelos de voz, según la página de privacidad. Descargar modelos y la comprobación diaria de actualizaciones necesitan conexión."
          },
          {
            q: "¿Por qué TuxTalk pide mi contraseña de administrador?",
            a: "Para configurar el servicio de atajos, un pequeño servicio del sistema que lee el teclado para que mantener la tecla funcione en todas las apps, y para permitir escribir en otras apps, según la página de instalación."
          },
          {
            q: "¿TuxTalk necesita tarjeta gráfica?",
            a: "No. Según el creador, Parakeet tarda unos 2 segundos por minuto de voz en su procesador y 0,2 segundos en una RTX 4070 Super."
          },
          {
            q: "¿Qué idiomas admite TuxTalk?",
            a: "Según el README, Parakeet cubre el inglés y otros 24 idiomas europeos; Whisper cubre 99 idiomas, incluidos chino, japonés, coreano y árabe."
          },
          {
            q: "¿Cuál es la última versión de TuxTalk?",
            a: "La estable es la [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0) del 22 de diciembre de 2026; la compilación de prueba v0.30.0b1 se publicó el 27 de diciembre de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "TuxTalk merece una prueba si buscas en Linux un dictado gratuito y sin conexión que corrija tu frase cuando cambias de idea. Antes de instalarlo, ten en cuenta que pide una vez la contraseña de administrador para un servicio de teclado, solo existe para x86_64 y aún no tiene Flatpak. Lee la página de privacidad y pruébalo con un texto sin datos sensibles."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de TuxTalk](https://tuxtalk.app) — resumen del producto y paquetes.",
          "[Página de instalación de TuxTalk](https://tuxtalk.app/install.html) — paquetes, permiso del primer arranque y desinstalación.",
          "[Página de privacidad de TuxTalk](https://tuxtalk.app/privacy.html) — flujo de datos, descargas y servicio de teclado.",
          "[TuxTalk en GitHub](https://github.com/ronb1964/TuxTalk) — README, licencia MIT, versiones e incidencias abiertas.",
          "[Página “About” de TuxTalk](https://tuxtalk.app/about.html) — quién lo desarrolla."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Handy](/es/power-local-llm/handy-review): una app gratuita de dictado para Mac, Windows y Linux.",
          "[Reseña de Whispering](/es/power-local-llm/whispering-review): una app de dictado de código abierto con transcripción local o en la nube.",
          "[Reseña de Vocalinux](/es/power-local-llm/vocalinux-review): una app de dictado para Linux con varios motores locales.",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    title: "Avis TuxTalk : dites « no wait » et la dictée se corrige",
    seoTitle: "Avis TuxTalk : dictée Linux hors ligne avec IA locale",
    intro: "TuxTalk est une application de dictée vocale gratuite pour Linux, sous licence MIT. Maintenez une touche, parlez, relâchez : le texte s’écrit dans l’application en cours. Cet avis couvre l’installation, les modèles, le matériel, la confidentialité et les problèmes courants, d’après le site, le README, les notes de version et la liste des tickets du projet, lus le 1er janvier 2027.",
    metaDescription: "Avis TuxTalk : dictée Linux gratuite et hors ligne. Une IA locale facultative corrige vos reprises. Installation, modèles, données et dépannage.",
    twitterDescription: "Avis TuxTalk : dictée Linux gratuite et hors ligne. Une IA locale facultative corrige vos reprises. Installation, modèles, données et dépannage.",
    audience: "Utilisateurs de Linux qui veulent savoir ce que TuxTalk installe et demande, quelles langues et quel matériel il gère, ce qui quitte l’ordinateur et quelles affirmations les sources laissent non confirmées.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis TuxTalk",
    targetKeywords: [
      "avis tuxtalk",
      "tuxtalk linux",
      "tuxtalk dictée vocale",
      "tuxtalk.app",
      "tuxtalk reconnaissance vocale hors ligne",
      "tuxtalk mot de passe administrateur service clavier",
      "dictée linux parakeet whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**L’atout de TuxTalk est l’autocorrection : dites, selon l’exemple anglais du créateur, « three, no wait, four » et un modèle d’IA facultatif, sur votre propre ordinateur, ne garde que la correction, selon son créateur.** C’est une dictée hors ligne gratuite, sous licence MIT, pour Linux 64 bits sous Wayland et X11. La version stable est la 0.29.0 du 22 décembre 2026 ; la version d’essai 0.30.0b1 a suivi le 27 décembre.",
    quickAnswerTop: {
      fr: {
        question: "Qu’est-ce qui distingue TuxTalk des autres dictées pour Linux ?",
        answer: "Il peut corriger votre phrase quand vous changez d’avis : avec l’IA locale activée, les reprises avec des formules anglaises comme « no wait » sont appliquées, et le créateur indique que toute autre modification de l’IA est écartée au profit de vos mots exacts.",
        bullets: [
          "Fonctionne hors ligne une fois les modèles vocaux téléchargés, sans compte.",
          "Parakeet est le modèle par défaut pour l’anglais et 24 autres langues européennes ; Whisper couvre 99 langues, selon le créateur.",
          "Le premier lancement demande une fois votre mot de passe administrateur pour un petit service de raccourcis.",
          "AppImage, .deb, .rpm, dépôt dnf et paquets AUR pour x86_64."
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
        label: "Avant d’installer TuxTalk",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que TuxTalk ?",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer TuxTalk",
        anchor: "setup"
      },
      {
        label: "Matériel et configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes et solutions",
        anchor: "common-mistakes"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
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
            text: "TuxTalk est une application Linux gratuite qui, selon son auteur, transforme la voix en texte sur votre propre ordinateur et le saisit dans l’application active."
          },
          {
            type: "plain-terms",
            text: "Selon l’auteur, vous maintenez une touche comme F8, vous parlez, vous relâchez, et le texte apparaît au curseur ; l’installation demande une fois un mot de passe administrateur."
          }
        ],
        items: [
          "Atout : une IA locale facultative qui applique les corrections dites à voix haute, comme « no wait ».",
          "Installation : AppImage, .deb ou .rpm pour PC 64 bits, dépôt dnf pour Fedora et paquets AUR pour Arch ; pas encore de Flatpak.",
          "Modèles : Parakeet par défaut, Whisper pour les autres langues, modèle de correction désactivé tant que vous ne l’activez pas.",
          "Dernières versions : stable 0.29.0 (22 décembre 2026) et essai 0.30.0b1 (27 décembre 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté TuxTalk. Les indications de vitesse, de précision et de confidentialité viennent du créateur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer TuxTalk",
        content: "**TuxTalk demande une fois votre mot de passe administrateur et ajoute un petit service qui lit les raccourcis : sachez ce qu’il fait avant de l’autoriser.**",
        items: [
          "Mot de passe : selon la [page d’installation](https://tuxtalk.app/install.html), le premier lancement le demande une fois pour installer le service de raccourcis, seule partie qui lit le clavier, et autoriser la saisie dans les autres applications. Sans systemd, l’application utilise le groupe input et exige alors un redémarrage.",
          "Clavier : la [page de confidentialité](https://tuxtalk.app/privacy.html) indique que le service transmet les touches F, Échap, Pause, Arrêt défil, Ctrl droit, Alt droit et les raccourcis avec Ctrl, Alt gauche ou Super, jamais les lettres ni les chiffres tapés, avec une exception quand une option clavier fait de l’une de ces touches votre AltGr.",
          "Sécurité : le [README](https://github.com/ronb1964/TuxTalk) signale que l’accès au périphérique de clavier virtuel permet à tout programme que vous lancez de taper dans n’importe quelle fenêtre, écran de verrouillage compris.",
          "Limites : paquets pour x86_64 uniquement, pas encore de Flatpak, et Parakeet ne couvre ni le chinois, ni le japonais, ni le coréen, ni l’arabe, qui demandent Whisper.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review), [Whispering](/fr/power-local-llm/whispering-review) ou [Vocalinux](/fr/power-local-llm/vocalinux-review)."
        ],
        note: "Sources lues le 1er janvier 2027."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "Qu’est-ce que TuxTalk ?",
        content: [
          "**TuxTalk est une application de dictée pour Linux qui, selon son site, fonctionne hors ligne sur votre propre ordinateur, sans compte et sans cloud.** Vous maintenez F8 pour parler et relâchez pour saisir, ou vous appuyez sur F9 pour démarrer et arrêter les textes longs ; un double appui sur F9 passe en mains libres. Elle transcrit aussi des fichiers audio et vidéo, et ses réglages comprennent une liste de mots pour les noms et les références de pièces.",
          "Le code est sur GitHub sous le nom [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) avec la licence MIT, et le site est [tuxtalk.app](https://tuxtalk.app). La page « À propos » nomme Ron Brand, qui dit aménager des vans pour vivre et n’être pas programmeur. Le projet décrit la commande vocale, l’édition vocale et l’affichage des mots à l’écran comme des fonctions Labs qui restent désactivées tant que vous ne les activez pas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**TuxTalk se télécharge depuis GitHub Releases ou s’installe depuis un dépôt ; chaque paquet contient la même application.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Tout Linux (x86-64)",
            "Comment l’obtenir": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            Option: "Ubuntu, Mint, Debian",
            "Comment l’obtenir": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            Option: "Fedora, RHEL, openSUSE",
            "Comment l’obtenir": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), ou un dépôt dnf sous Fedora"
          },
          {
            Option: "Arch",
            "Comment l’obtenir": "Paquet AUR tuxtalk-appimage, ou tuxtalk compilé depuis les sources"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            Option: "Page de confidentialité",
            "Comment l’obtenir": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "Version stable : 0.29.0, publiée le 22 décembre 2026 selon la page des versions GitHub. La version d’essai 0.30.0b1 (AppImage seule) a suivi le 27 décembre 2026 ; le créateur attend la 0.30 vers le 4 janvier. L’AppImage 0.29.0 pèse environ 133 Mo, les .deb et .rpm environ 146 Mo ; les modèles vocaux se téléchargent à part. TuxTalk est gratuit."
      },
      setup: {
        id: "setup",
        title: "Installer TuxTalk",
        content: "**L’installation tient à un paquet et une demande de mot de passe administrateur.**",
        numberedItems: [
          "Choisissez un paquet sur la [page d’installation](https://tuxtalk.app/install.html) : pour l’AppImage, lancez chmod +x TuxTalk-v*.AppImage puis ./TuxTalk-v*.AppImage ; pour le .deb, sudo apt install ./tuxtalk_*_amd64.deb ; sous Arch, yay -S tuxtalk-appimage.",
          "Lancez TuxTalk et saisissez une fois votre mot de passe administrateur pour le service de raccourcis et la saisie.",
          "Laissez l’assistant du premier lancement choisir un modèle adapté à votre ordinateur et à vos langues.",
          "Cliquez dans une application, maintenez F8, parlez et relâchez.",
          "Pour les corrections vocales, activez l’IA dans Preferences, Text ; le modèle se télécharge une fois."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et configuration requise",
        content: [
          "**Le README indique un bureau Linux sous Wayland ou X11, un micro qui fonctionne et le mot de passe administrateur au premier lancement ; la carte graphique est facultative.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système d’exploitation",
            "Ce que disent les sources": "Linux sous Wayland ou X11, avec notamment GNOME, KDE Plasma, COSMIC, Sway, Hyprland et Cinnamon cités ; PC 64 bits uniquement"
          },
          {
            "Élément": "Autorisations",
            "Ce que disent les sources": "Mot de passe administrateur une fois au premier lancement pour le service de raccourcis et l’autorisation de saisie"
          },
          {
            "Élément": "Audio",
            "Ce que disent les sources": "Un micro qui fonctionne"
          },
          {
            "Élément": "Carte graphique",
            "Ce que disent les sources": "Facultative : NVIDIA, AMD ou Intel via Vulkan, ou CUDA sur NVIDIA pour les modèles Whisper"
          },
          {
            "Élément": "Corrections par IA facultatives",
            "Ce que disent les sources": "Environ 3 Go de mémoire lorsqu’elles sont actives (environ 1,5 Go avec le modèle plus petit choisi sur les ordinateurs de moins de 12 Go)"
          },
          {
            "Élément": "Vitesse",
            "Ce que disent les sources": "Environ 2 secondes par minute de parole sur le processeur et 0,2 seconde sur une RTX 4070 Super, mesurées par l’auteur"
          }
        ],
        note: "Aucune configuration minimale de RAM ou de processeur n’est publiée pour la dictée elle-même ; la vitesse sur votre ordinateur est donc inconnue."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: "**Toute la reconnaissance vocale est locale ; vous choisissez le modèle.**",
        items: [
          "**Parakeet** (par défaut) : anglais et 24 autres langues européennes, rapide sur un processeur ordinaire selon le créateur.",
          "**Whisper** : de Tiny à Large-v3, 99 langues, dont le chinois, le japonais, le coréen et l’arabe.",
          "**IA de correction** (facultative) : Qwen3.5-4B, environ 2,8 Go à télécharger et 3 Go de mémoire en service ; sous 12 Go de mémoire, l’application retient Qwen2.5-1.5B (environ 1,1 Go, 1,5 Go de mémoire), qui fait davantage d’erreurs en reformulation selon le créateur."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Message court :** maintenez F8, dictez « see you at noon press enter » (commandes anglaises) et le message est écrit puis envoyé.",
          "**Texte long :** appuyez sur F9 pour démarrer et arrêter ; un double appui lance la dictée mains libres, qui s’arrête quand vous vous taisez.",
          "**Adresses :** dictez une adresse e-mail avec « at » et « dot » et elle est écrite comme une adresse.",
          "**Enregistrements :** « Transcribe a File » convertit MP3, M4A, WAV, MP4 ou MKV en texte ou en sous-titres ; selon le créateur, le calage peut être décalé d’une à deux secondes.",
          "**Mauvaise fenêtre :** Ctrl+Alt+P retape la dernière dictée."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les fonctions ci-dessous sont décrites par le site et le README du projet.**"
        ],
        items: [
          "**Touches.** F8 maintenue pour parler, F9 en appui pour les textes longs avec double appui en mains libres, et d’autres touches à choisir dans les Préférences.",
          "**Modèles.** Parakeet par défaut pour l’anglais et 24 autres langues européennes, avec Whisper de Tiny à Large-v3 pour les autres langues ; le premier lancement choisit une configuration pour votre ordinateur.",
          "**Vos mots et extraits.** Une liste de mots pour les noms et références de pièces, la commande « fix that word » et des raccourcis de texte.",
          "**Transcrire un fichier.** Fichiers audio et vidéo vers du texte ou des sous-titres ; selon l’auteur, le minutage des sous-titres peut être décalé d’une à deux secondes.",
          "**IA locale facultative.** Un modèle d’environ 2,8 Go qui corrige les changements d’avis en pleine phrase comme « no wait », désactivé tant que vous ne l’activez pas.",
          "**Labs.** Édition vocale, commande vocale des applications et fenêtres, clic à la voix et grille de souris, désactivés par défaut et décrits par l’auteur comme inachevés.",
          "**Commandes vocales dans d’autres langues.** Commandes vocales en allemand, l’espagnol et le français étant décrits comme de premiers essais."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la page de confidentialité, le modèle vocal tourne sur votre ordinateur, votre audio et votre texte ne sont envoyés nulle part, et il n’y a ni compte ni cloud.** Les dernières dictées restent en mémoire, et le journal n’enregistre pas vos paroles tant que vous ne l’activez pas. Pour insérer une dictée dans la phrase, TuxTalk lit quelques caractères autour du curseur dans l’application visée ; selon la page, ils restent en mémoire.",
          "TuxTalk se connecte pour télécharger les modèles (Parakeet depuis ses versions GitHub, Whisper et le modèle d’IA facultatif depuis Hugging Face), le moteur graphique, et une fois par jour pour demander à GitHub s’il existe une version plus récente, ce qui se désactive. Sous Wayland, il colle par défaut via le presse-papiers ; « Keystroke Typing (No Clipboard) » l’évite."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes et solutions",
        items: [
          "**Aucun raccourci ne répond :** ouvrez Preferences, System, Show system check et cliquez sur « Fix Typing Permissions » (README).",
          "**Raccourci sans effet :** une autre application utilise peut-être F8 ou F9 ; choisissez d’autres touches (README).",
          "**Lettres manquantes sur un PC lent :** ajoutez key_delay = 6 ou plus dans ~/.config/tuxtalk/config.toml et redémarrez (README).",
          "**L’AppImage ne démarre pas :** installez le paquet fuse3 (page d’installation).",
          "**Signalement d’utilisateur :** une erreur de micro « Error opening InputStream » sous Arch ([ticket 84](https://github.com/ronb1964/TuxTalk/issues/84)) était ouverte le 1er janvier 2027 ; les notes de la version d’essai 0.30 indiquent qu’un autre programme enregistrant n’arrête plus la dictée dans ces configurations.",
          "**Signalement d’utilisateur :** les raccourcis peuvent rester muets jusqu’à une heure après un recul de l’horloge système ([ticket 99](https://github.com/ronb1964/TuxTalk/issues/99), ouvert le 1er janvier 2027)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Utilisateurs d’un bureau Linux** qui veulent une dictée gratuite hors ligne avec une touche à maintenir pour parler sous Wayland ou X11.",
          "**Personnes qui écrivent beaucoup de messages ou de notes** et veulent que le texte soit saisi dans n’importe quelle application, avec une liste de mots pour les noms.",
          "**Utilisateurs avec ou sans carte graphique**, puisque, selon l’auteur, Parakeet est rapide aussi sur le processeur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[Handy](/fr/power-local-llm/handy-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Application de bureau qui colle des transcriptions locales Whisper ou Parakeet via un raccourci sur les trois systèmes"
          },
          {
            Application: "[Whispering](/fr/power-local-llm/whispering-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Application de dictée open source avec modèles locaux ou transcription dans le cloud"
          },
          {
            Application: "[Vocalinux](/fr/power-local-llm/vocalinux-review)",
            Plateformes: "Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Dictée pour Linux avec plusieurs moteurs comme whisper.cpp, VOSK et Parakeet"
          }
        ],
        note: "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur leur propre page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "TuxTalk fonctionne-t-il sans Internet ?",
            a: "Oui pour la dictée une fois les modèles vocaux téléchargés, selon la page de confidentialité. Le téléchargement des modèles et la vérification quotidienne des mises à jour demandent une connexion."
          },
          {
            q: "Pourquoi TuxTalk demande-t-il mon mot de passe administrateur ?",
            a: "Pour installer le service de raccourcis, un petit service système qui lit le clavier afin que la touche à maintenir fonctionne partout, et pour autoriser la saisie dans les autres applications, selon la page d’installation."
          },
          {
            q: "TuxTalk exige-t-il une carte graphique ?",
            a: "Non. Selon le créateur, Parakeet prend environ 2 secondes par minute de parole sur son processeur et 0,2 seconde sur une RTX 4070 Super."
          },
          {
            q: "Quelles langues TuxTalk gère-t-il ?",
            a: "D’après le README, Parakeet couvre l’anglais et 24 autres langues européennes ; Whisper couvre 99 langues, dont le chinois, le japonais, le coréen et l’arabe."
          },
          {
            q: "Quelle est la dernière version de TuxTalk ?",
            a: "La version stable est la [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0) du 22 décembre 2026 ; la version d’essai v0.30.0b1 a été publiée le 27 décembre 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "TuxTalk mérite un essai si vous cherchez une dictée gratuite et hors ligne sous Linux qui corrige votre phrase quand vous changez d’avis. Avant de l’installer, notez qu’elle demande une fois votre mot de passe administrateur pour un service clavier, n’existe qu’en x86_64 et n’a pas encore de Flatpak. Lisez la page de confidentialité, puis essayez-la sur un texte non sensible."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de TuxTalk](https://tuxtalk.app) — présentation et paquets.",
          "[Page d’installation de TuxTalk](https://tuxtalk.app/install.html) — paquets, autorisation au premier lancement et désinstallation.",
          "[Page de confidentialité de TuxTalk](https://tuxtalk.app/privacy.html) — flux de données, téléchargements et service clavier.",
          "[TuxTalk sur GitHub](https://github.com/ronb1964/TuxTalk) — README, licence MIT, versions et tickets ouverts.",
          "[Page À propos de TuxTalk](https://tuxtalk.app/about.html) — qui le développe."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Handy](/fr/power-local-llm/handy-review) — une application de dictée gratuite pour Mac, Windows et Linux.",
          "[Avis sur Whispering](/fr/power-local-llm/whispering-review) — une application de dictée open source avec transcription locale ou dans le cloud.",
          "[Avis sur Vocalinux](/fr/power-local-llm/vocalinux-review) — une application de dictée pour Linux avec plusieurs moteurs locaux.",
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
    title: "TuxTalkレビュー：ローカルAI搭載のLinux音声入力",
    seoTitle: "TuxTalkレビュー：ローカルAI搭載の音声入力",
    intro: "TuxTalkは、MITライセンスの無料Linux向け音声入力アプリです。キーを押しながら話して離すと、使用中のアプリに文字が入力されます。本レビューでは、導入、モデル、ハードウェア、プライバシー、よくある問題を扱います。内容は2027年1月1日に確認した公式サイト、README、リリースノート、課題一覧に基づきます。",
    metaDescription: "TuxTalkレビュー。Linux向けの無料オフライン音声入力で、任意のローカルAIが言い直しを反映します。導入手順、モデル、プライバシー、対処法を解説。",
    twitterDescription: "TuxTalkレビュー。Linux向けの無料オフライン音声入力で、任意のローカルAIが言い直しを反映します。導入手順、モデル、プライバシー、対処法を解説。",
    audience: "TuxTalkが何をインストールし何を要求するか、対応する言語とハードウェア、パソコンから外に出る情報、情報源で確認できていない点を知りたいLinuxユーザー。",
    readTime: "約7分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TuxTalk レビュー",
    targetKeywords: [
      "TuxTalk レビュー",
      "TuxTalk Linux",
      "TuxTalk 音声入力",
      "tuxtalk.app",
      "TuxTalk オフライン 文字起こし",
      "TuxTalk 管理者パスワード",
      "Linux 音声入力 Parakeet Whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**TuxTalkの特長は言い直しの反映です。開発者が示す英語の例「three, no wait, four」のように言い直すと、自分のPC上の任意のAIモデルが訂正後だけを残します（開発者による説明）。** 64ビットLinuxのWaylandとX11で動く、無料でMITライセンスのオフライン音声入力です。安定版は2026年12月22日の0.29.0で、12月27日にテスト版0.30.0b1が公開されました。",
    quickAnswerTop: {
      ja: {
        question: "TuxTalkは他のLinux音声入力アプリと何が違いますか？",
        answer: "考えを変えたときに文を直せる点です。ローカルAIを有効にすると、英語の「no wait」などの言い直しが反映され、開発者によると、それ以外の変更をAIが加えた場合は破棄され、話したとおりに入力されます。",
        bullets: [
          "音声モデルのダウンロード後はオフラインで動作し、アカウントは不要です。",
          "標準モデルのParakeetは英語と欧州24言語に対応し、日本語にはWhisper（99言語）を使います。",
          "初回起動時に一度だけ、ホットキー補助サービス用に管理者パスワードを求めます。",
          "x86_64向けにAppImage、.deb、.rpm、dnfリポジトリ、AURパッケージがあります。"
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
        label: "TuxTalkをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "TuxTalkとは？",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "TuxTalkの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェアとシステム要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある問題と対処",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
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
        label: "総評",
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
            text: "TuxTalkは、開発者によると音声を自分のパソコン上でテキストに変換し、フォーカスのあるアプリに入力する無料のLinuxアプリです。"
          },
          {
            type: "plain-terms",
            text: "開発者によると、F8などのキーを押したまま話して離すとカーソル位置にテキストが現れ、セットアップ時に一度だけ管理者パスワードが必要です。"
          }
        ],
        items: [
          "特長：「no wait」などの言い直しを反映する任意のローカルAI。",
          "導入：64ビットPC向けのAppImage、.deb、.rpm、Fedora向けdnfリポジトリ、Arch向けAUR。Flatpakはまだありません。",
          "モデル：標準はParakeet、日本語など他の言語はWhisper、訂正用モデルは有効にするまでオフ。",
          "最新：安定版0.29.0（2026年12月22日）とテスト版0.30.0b1（2026年12月27日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはTuxTalkをインストール・実行していないため、速度、精度、プライバシーの記述は開発者の説明です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TuxTalkをインストールする前に",
        content: "**TuxTalkは一度だけ管理者パスワードを求め、ホットキーを読む小さなサービスを追加します。許可する前に内容を確認してください。**",
        items: [
          "管理者パスワード：[インストールページ](https://tuxtalk.app/install.html)によると、初回起動時に一度だけ、キーボードを読む唯一の部分であるホットキー補助と、他のアプリへの入力許可を設定します。systemdがない場合はinputグループを使い、再起動が必要です。",
          "キーボード：[プライバシーページ](https://tuxtalk.app/privacy.html)では、補助サービスはFキー、Esc、Pause、Scroll Lock、右Ctrl、右Alt、およびCtrl・左Alt・Superを押した組み合わせのみを渡し、入力した文字や数字は渡さないとしています。キーボード設定でこれらのキーがAltGrになる場合は例外です。",
          "セキュリティ：[README](https://github.com/ronb1964/TuxTalk)は、仮想キーボードデバイスへのアクセスにより、実行中のどのプログラムもロック画面を含むあらゆるウィンドウに入力できると注意しています。",
          "制限：パッケージはx86_64のみ、Flatpakは未提供で、Parakeetは中国語、日本語、韓国語、アラビア語に対応しないためWhisperが必要です。",
          "代替：[Handy](/ja/power-local-llm/handy-review)、[Whispering](/ja/power-local-llm/whispering-review)、[Vocalinux](/ja/power-local-llm/vocalinux-review)。"
        ],
        note: "出典は2027年1月1日に確認しました。"
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "TuxTalkとは？",
        content: [
          "**TuxTalkはLinux向けの音声入力アプリで、公式サイトによるとアカウントやクラウドなしで自分のパソコン上でオフライン動作します。** F8を押している間話して離すと入力され、F9を一度押して開始、もう一度押して停止する方法は長い文章向けで、F9のダブルタップでハンズフリーになります。音声・動画ファイルの文字起こしもでき、設定には名前や部品番号用の単語リストがあります。",
          "コードはMITライセンスでGitHubの[ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)に公開され、サイトは[tuxtalk.app](https://tuxtalk.app)です。紹介ページにはRon Brand氏の名前があり、本人はキャンピングバンの製作を生業としプログラマーではないと述べています。音声操作、音声編集、画面上の単語表示はLabs機能とされ、オンにするまでオフのままです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**TuxTalkはGitHub Releasesからダウンロードするか、リポジトリからインストールします。どのパッケージも同じアプリです。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "任意のLinux（x86-64）",
            "入手先": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "方法": "Ubuntu、Mint、Debian",
            "入手先": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "方法": "Fedora、RHEL、openSUSE",
            "入手先": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm)、またはFedoraのdnfリポジトリ"
          },
          {
            "方法": "Arch",
            "入手先": "AURパッケージtuxtalk-appimage、またはソースからビルドするtuxtalk"
          },
          {
            "方法": "公式サイト",
            "入手先": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "方法": "プライバシーページ",
            "入手先": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "安定版は0.29.0で、GitHubのリリースページによると2026年12月22日公開です。12月27日にテスト版0.30.0b1（AppImageのみ）が公開され、開発者は1月4日ごろの0.30正式版を見込んでいます。0.29.0のAppImageは約133MB、.debと.rpmは約146MBで、音声モデルは別途ダウンロードします。TuxTalkは無料です。"
      },
      setup: {
        id: "setup",
        title: "TuxTalkの導入手順",
        content: "**パッケージを1つ入れ、管理者パスワードを1回入力すれば完了します。**",
        numberedItems: [
          "[インストールページ](https://tuxtalk.app/install.html)でパッケージを選びます。AppImageはchmod +x TuxTalk-v*.AppImageの後に./TuxTalk-v*.AppImage、.debはsudo apt install ./tuxtalk_*_amd64.deb、Archはyay -S tuxtalk-appimageです。",
          "TuxTalkを起動し、ホットキー補助と入力許可のために管理者パスワードを一度入力します。",
          "初回セットアップで、PCと話す言語に合う音声モデルを選ばせます。日本語を話す場合はWhisperになることを確認してください。",
          "任意のアプリをクリックし、F8を押しながら話して離します。",
          "言い直しを使うには、Preferences、TextでAIを有効にします。モデルは一度だけダウンロードされます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "ハードウェアとシステム要件",
        content: [
          "**READMEが挙げる条件は、WaylandまたはX11のLinuxデスクトップ、動作するマイク、初回起動時の管理者パスワードで、グラフィックスカードは任意です。**"
        ],
        columns: [
          "項目",
          "情報源の記述"
        ],
        rows: [
          {
            "項目": "OS",
            "情報源の記述": "WaylandまたはX11のLinux。GNOME、KDE Plasma、COSMIC、Sway、Hyprland、Cinnamonなどが挙げられ、64ビットPCのみ"
          },
          {
            "項目": "権限",
            "情報源の記述": "ホットキーヘルパーと入力権限のため、初回起動時に一度だけ管理者パスワード"
          },
          {
            "項目": "音声",
            "情報源の記述": "動作するマイク"
          },
          {
            "項目": "グラフィックスカード",
            "情報源の記述": "任意：Vulkan経由のNVIDIA、AMD、Intel、またはNVIDIAでWhisperモデル用のCUDA"
          },
          {
            "項目": "任意のAI修正",
            "情報源の記述": "オン時に約3GBのメモリ（12GB未満のパソコンで選ばれる小さいモデルでは約1.5GB）"
          },
          {
            "項目": "速度",
            "情報源の記述": "開発者の計測で、音声1分あたりプロセッサで約2秒、RTX 4070 Superで0.2秒"
          }
        ],
        note: "音声入力そのものに必要な最小RAMやCPUは公開されていないため、お使いのパソコンでの速度は不明です。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        content: "**音声認識はすべてローカルで行われ、モデルを選べます。**",
        items: [
          "**Parakeet**（標準）：英語と欧州24言語。一般的なCPUでも高速と開発者は説明しています。日本語には対応しません。",
          "**Whisper**：TinyからLarge-v3まで99言語。日本語、中国語、韓国語、アラビア語を含みます。",
          "**訂正用AI**（任意）：Qwen3.5-4B（約2.8GB、使用中は約3GBのメモリ）。メモリ12GB未満ではQwen2.5-1.5B（約1.1GB、約1.5GB）で、開発者によると書き換えの誤りが増えます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**短いメッセージ：** F8を押しながら話して離すと入力されます。英語の音声コマンド「press enter」で送信もできます。",
          "**長い文章：** F9を1回押して開始・停止。2回押すとハンズフリーになり、黙ると止まります。",
          "**アドレス：** 「at」「dot」を使って話すとメールアドレスとして入力されます。",
          "**録音データ：** 「Transcribe a File」でMP3、M4A、WAV、MP4、MKVを文字や字幕に変換します。開発者によると字幕の時刻は1～2秒ずれることがあります。",
          "**別のウィンドウに入った場合：** Ctrl+Alt+Pで直前の入力をもう一度打てます。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下の機能は、公式サイトとREADMEの記載です。**"
        ],
        items: [
          "**キー。** 押している間話すF8、長い文章向けに押して開始・停止するF9（ダブルタップでハンズフリー）、設定で選べるその他のキー。",
          "**モデル。** 既定は英語と他の欧州24言語向けのParakeet、他の言語にはTinyからLarge-v3までのWhisper。初回起動でパソコンに合う構成が選ばれます。",
          "**単語リストとスニペット。** 名前や部品番号用の単語リスト、「fix that word」コマンド、テキストのショートカット。",
          "**ファイルの文字起こし。** 音声・動画ファイルをテキストまたは字幕に変換。開発者によると字幕のタイミングは1〜2秒ずれることがあります。",
          "**任意のローカルAI。** 「no wait」のような言い直しを修正する約2.8GBのモデルで、オンにするまでオフです。",
          "**Labs。** 音声編集、アプリやウィンドウの音声操作、音声クリック、マウスグリッド。既定はオフで、開発者は未完成と説明しています。",
          "**他の言語の音声コマンド。** ドイツ語の音声コマンドがあり、スペイン語とフランス語は最初の試みとされています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーページによると、音声モデルは自分のPCで動き、音声とテキストはどこにも送信されず、アカウントもクラウドもありません。** 直近の入力はメモリにのみ保持され、有効にしない限り発話内容はログに残りません。文に合わせて入力するため、TuxTalkは入力先アプリのカーソル周辺の数文字を読み取りますが、ページによるとメモリ内にとどまります。",
          "TuxTalkは、モデル（ParakeetはGitHubリリース、Whisperと任意のAIモデルはHugging Face）やグラフィックエンジンのダウンロード、および1日1回の新版確認（無効化できます）のために接続します。Waylandでは標準でクリップボード経由で貼り付けます。「Keystroke Typing (No Clipboard)」を選ぶと回避できます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある問題と対処",
        items: [
          "**ホットキーが一切効かない：** Preferences、System、Show system checkから「Fix Typing Permissions」を実行します（README）。",
          "**ホットキーが反応しない：** 他のアプリがF8やF9を使っている場合は、別のキーを選びます（README）。",
          "**遅いPCで文字が抜ける：** ~/.config/tuxtalk/config.tomlにkey_delay = 6以上を追加して再起動します（README）。",
          "**AppImageが起動しない：** fuse3パッケージを入れます（インストールページ）。",
          "**ユーザー報告：** Archでマイクの「Error opening InputStream」（[課題84](https://github.com/ronb1964/TuxTalk/issues/84)）は2027年1月1日時点で未解決です。0.30テスト版のノートは、別のプログラムが録音中でも該当環境で入力が止まらなくなったとしています。",
          "**ユーザー報告：** システム時計を戻すと、最大1時間ホットキーが反応しないことがあります（[課題99](https://github.com/ronb1964/TuxTalk/issues/99)、2027年1月1日時点で未解決）。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**Linuxデスクトップのユーザー**で、WaylandやX11で押している間話すキーを使う無料のオフライン音声入力が欲しい人。",
          "**メッセージやメモを多く書く人**で、どのアプリにもテキストを入力させ、名前用の単語リストも使いたい人。",
          "**グラフィックスカードの有無を問わない人**。開発者によるとParakeetはプロセッサ上でも高速です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルのWhisperやParakeetの文字起こしを、3つのOSでショートカットで貼り付けるデスクトップアプリ"
          },
          {
            "アプリ": "[Whispering](/ja/power-local-llm/whispering-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ローカルモデルまたはクラウドの文字起こしを使えるオープンソースの音声入力アプリ"
          },
          {
            "アプリ": "[Vocalinux](/ja/power-local-llm/vocalinux-review)",
            "対応OS": "Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "whisper.cpp、VOSK、Parakeetなど複数のエンジンを使うLinux音声入力"
          }
        ],
        note: "競合の情報は変わりやすいため、価格、ライセンス、対応環境は各公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "TuxTalkはインターネットなしで使えますか？",
            a: "はい。プライバシーページによると、音声モデルを一度ダウンロードすれば入力はオフラインで行えます。モデルの取得と毎日の更新確認には接続が必要です。"
          },
          {
            q: "なぜ管理者パスワードが必要なのですか？",
            a: "インストールページによると、キーボードを読む小さなシステムサービス（ホットキー補助）を設定して、どのアプリでも押しながら話せるようにし、他のアプリへの入力を許可するためです。"
          },
          {
            q: "グラフィックボードは必要ですか？",
            a: "不要です。開発者によると、Parakeetは開発者のCPUで発話1分あたり約2秒、RTX 4070 Superでは0.2秒です。"
          },
          {
            q: "日本語に対応していますか？",
            a: "READMEによると、Parakeetは日本語に対応せず、Whisperを使えば99言語の一つとして日本語も利用できます。"
          },
          {
            q: "TuxTalkの最新版は？",
            a: "安定版は2026年12月22日の[v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0)で、テスト版v0.30.0b1は12月27日に公開されました。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "言い直しにも対応する無料のオフライン音声入力をLinuxで使いたいなら、TuxTalkは試す価値があります。導入前に、キーボード補助のために一度管理者パスワードが必要なこと、x86_64のみでFlatpakがないことを確認してください。プライバシーページを読んだうえで、機密でない文章から試すのがおすすめです。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[TuxTalk公式サイト](https://tuxtalk.app) — 製品概要とパッケージ。",
          "[TuxTalkインストールページ](https://tuxtalk.app/install.html) — パッケージ、初回の権限、アンインストール。",
          "[TuxTalkプライバシーページ](https://tuxtalk.app/privacy.html) — データの流れ、ダウンロード、キーボード補助。",
          "[GitHubのTuxTalk](https://github.com/ronb1964/TuxTalk) — README、MITライセンス、リリース、課題。",
          "[TuxTalkのAboutページ](https://tuxtalk.app/about.html) — 開発者について。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Handyレビュー](/ja/power-local-llm/handy-review) — Mac、Windows、Linux向けの無料音声入力アプリ。",
          "[Whisperingレビュー](/ja/power-local-llm/whispering-review) — ローカルまたはクラウドで文字起こしできるオープンソースの音声入力アプリ。",
          "[Vocalinuxレビュー](/ja/power-local-llm/vocalinux-review) — 複数のローカルエンジンを使うLinux音声入力アプリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    title: "Análise do TuxTalk: diga “no wait” e o ditado corrige",
    seoTitle: "Análise do TuxTalk: ditado offline no Linux com IA local",
    intro: "O TuxTalk é um app gratuito de ditado por voz para Linux, com licença MIT. Segure uma tecla, fale e solte: o texto é digitado no app que você está usando. Esta análise cobre instalação, modelos, hardware, privacidade e problemas comuns, com base no site, no README, nas notas de versão e na lista de issues do projeto, lidos em 1 de janeiro de 2027.",
    metaDescription: "Análise do TuxTalk: ditado grátis e offline no Linux. Uma IA local opcional corrige suas reformulações. Instalação, modelos e privacidade.",
    twitterDescription: "Análise do TuxTalk: ditado grátis e offline no Linux. Uma IA local opcional corrige suas reformulações. Instalação, modelos e privacidade.",
    audience: "Usuários de Linux que querem saber o que o TuxTalk instala e solicita, quais idiomas e hardware ele atende, o que sai do computador e quais afirmações as fontes deixam sem confirmação.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise TuxTalk",
    targetKeywords: [
      "análise tuxtalk",
      "tuxtalk linux",
      "tuxtalk ditado por voz",
      "tuxtalk.app",
      "tuxtalk voz para texto offline",
      "tuxtalk senha de administrador teclado",
      "ditado linux parakeet whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**O destaque do TuxTalk é a autocorreção: diga, como no exemplo em inglês do criador, “three, no wait, four” e um modelo de IA opcional no seu próprio computador fica só com a correção, segundo o criador.** É um ditado offline, gratuito e com licença MIT, para Linux de 64 bits no Wayland e no X11. A versão estável é a 0.29.0, de 22 de dezembro de 2026; em 27 de dezembro saiu a versão de teste 0.30.0b1.",
    quickAnswerTop: {
      pt: {
        question: "O que diferencia o TuxTalk de outros apps de ditado para Linux?",
        answer: "Ele consegue corrigir sua frase quando você muda de ideia: com a IA local ligada, correções com frases em inglês como “no wait” são aplicadas, e o criador informa que qualquer outra mudança da IA é descartada e suas palavras são digitadas como foram ditas.",
        bullets: [
          "Funciona offline depois de baixados os modelos de voz, sem conta.",
          "O Parakeet é o modelo padrão para inglês e mais 24 idiomas europeus; o Whisper cobre 99 idiomas, segundo o criador.",
          "No primeiro uso, pede uma vez a senha de administrador para um pequeno serviço de atalhos.",
          "AppImage, .deb, .rpm, repositório dnf e pacotes AUR para x86_64."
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
        label: "Antes de instalar o TuxTalk",
        anchor: "before-you-install"
      },
      {
        label: "O que é o TuxTalk?",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Instalar o TuxTalk",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns e soluções",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
            text: "O TuxTalk é um app gratuito para Linux que, segundo o criador, converte voz em texto no seu próprio computador e digita no app em foco."
          },
          {
            type: "plain-terms",
            text: "Segundo o criador, você segura uma tecla como F8, fala, solta, e o texto aparece onde está o cursor; a configuração exige uma vez a senha de administrador."
          }
        ],
        items: [
          "Destaque: IA local opcional que aplica correções faladas, como “no wait”.",
          "Instalação: AppImage, .deb ou .rpm para PCs de 64 bits, repositório dnf para Fedora e pacotes AUR para Arch; ainda sem Flatpak.",
          "Modelos: Parakeet por padrão, Whisper para outros idiomas, modelo de correção desligado até você ativar.",
          "Versões mais recentes: estável 0.29.0 (22 de dezembro de 2026) e teste 0.30.0b1 (27 de dezembro de 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o TuxTalk. Os dados de velocidade, precisão e privacidade são do criador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o TuxTalk",
        content: "**O TuxTalk pede uma vez a senha de administrador e adiciona um pequeno serviço que lê atalhos: saiba o que ele faz antes de permitir.**",
        items: [
          "Senha: segundo a [página de instalação](https://tuxtalk.app/install.html), o primeiro uso a pede uma vez para configurar o serviço de atalhos, a única parte que lê o teclado, e permitir digitar em outros apps. Sem systemd, o app usa o grupo input e então exige reiniciar.",
          "Teclado: a [página de privacidade](https://tuxtalk.app/privacy.html) diz que o serviço repassa teclas F, Esc, Pause, Scroll Lock, Ctrl direito, Alt direito e atalhos com Ctrl, Alt esquerdo ou Super, nunca as letras ou números que você digita, com uma exceção quando uma opção de teclado torna uma dessas teclas a sua AltGr.",
          "Segurança: o [README](https://github.com/ronb1964/TuxTalk) avisa que o acesso ao dispositivo de teclado virtual permite que qualquer programa que você executar digite em qualquer janela, inclusive na tela de bloqueio.",
          "Limites: só há pacotes para x86_64, ainda não há Flatpak, e o Parakeet não cobre chinês, japonês, coreano nem árabe, que exigem Whisper.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review), [Whispering](/pt/power-local-llm/whispering-review) ou [Vocalinux](/pt/power-local-llm/vocalinux-review)."
        ],
        note: "Fontes lidas em 1 de janeiro de 2027."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "O que é o TuxTalk?",
        content: [
          "**O TuxTalk é um app de ditado para Linux que, segundo o site, funciona offline no seu próprio computador, sem conta e sem nuvem.** Você segura F8 para falar e solta para digitar, ou toca F9 para iniciar e parar textos longos; um toque duplo em F9 ativa o modo mãos livres. Ele também transcreve arquivos de áudio e vídeo, e as configurações incluem uma lista de palavras para nomes e números de peças.",
          "O código está no GitHub como [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) sob a licença MIT, e o site é [tuxtalk.app](https://tuxtalk.app). A página “Sobre” cita Ron Brand, que diz montar vans camper para viver e não ser programador. O projeto descreve o comando por voz, a edição por voz e as palavras na tela como recursos do Labs, que ficam desligados até você ativá-los."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O TuxTalk é baixado do GitHub Releases ou instalado a partir de um repositório; todos os pacotes trazem o mesmo app.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Qualquer Linux (x86-64)",
            "Como obter": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "Opção": "Ubuntu, Mint, Debian",
            "Como obter": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "Opção": "Fedora, RHEL, openSUSE",
            "Como obter": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), ou um repositório dnf no Fedora"
          },
          {
            "Opção": "Arch",
            "Como obter": "Pacote AUR tuxtalk-appimage, ou tuxtalk compilado do código-fonte"
          },
          {
            "Opção": "Site",
            "Como obter": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "Opção": "Página de privacidade",
            "Como obter": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "Versão estável: 0.29.0, publicada em 22 de dezembro de 2026 segundo a página de versões do GitHub. Em 27 de dezembro de 2026 saiu a versão de teste 0.30.0b1 (somente AppImage); o criador prevê a 0.30 por volta de 4 de janeiro. O AppImage 0.29.0 tem cerca de 133 MB e o .deb e o .rpm cerca de 146 MB; os modelos de voz são baixados à parte. O TuxTalk é gratuito."
      },
      setup: {
        id: "setup",
        title: "Instalar o TuxTalk",
        content: "**A instalação se resume a um pacote e um pedido de senha de administrador.**",
        numberedItems: [
          "Escolha um pacote na [página de instalação](https://tuxtalk.app/install.html): para o AppImage, rode chmod +x TuxTalk-v*.AppImage e depois ./TuxTalk-v*.AppImage; para .deb, sudo apt install ./tuxtalk_*_amd64.deb; no Arch, yay -S tuxtalk-appimage.",
          "Abra o TuxTalk e informe uma vez a senha de administrador para o serviço de atalhos e a permissão de digitação.",
          "Deixe a configuração inicial escolher um modelo para o seu computador e os idiomas que você fala.",
          "Clique em qualquer app, segure F8, fale e solte.",
          "Para correções faladas, ligue a IA em Preferences, Text; o modelo é baixado uma vez."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware e sistema",
        content: [
          "**O README indica um desktop Linux com Wayland ou X11, um microfone funcionando e a senha de administrador no primeiro uso; a placa de vídeo é opcional.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Linux com Wayland ou X11; citam-se GNOME, KDE Plasma, COSMIC, Sway, Hyprland e Cinnamon, entre outros; só PCs de 64 bits"
          },
          {
            Item: "Permissões",
            "O que dizem as fontes": "Senha de administrador uma vez no primeiro uso para o serviço de atalhos e a permissão de digitação"
          },
          {
            Item: "Áudio",
            "O que dizem as fontes": "Um microfone funcionando"
          },
          {
            Item: "Placa de vídeo",
            "O que dizem as fontes": "Opcional: NVIDIA, AMD ou Intel via Vulkan, ou CUDA na NVIDIA para os modelos Whisper"
          },
          {
            Item: "Correções com IA opcionais",
            "O que dizem as fontes": "Cerca de 3 GB de memória enquanto ativas (cerca de 1,5 GB com o modelo menor escolhido em computadores com menos de 12 GB)"
          },
          {
            Item: "Velocidade",
            "O que dizem as fontes": "Cerca de 2 segundos por minuto de fala no processador e 0,2 segundo em uma RTX 4070 Super, medidos pelo criador"
          }
        ],
        note: "Não há mínimo publicado de RAM nem de processador para o ditado em si, então a velocidade no seu computador é desconhecida."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: "**Todo o reconhecimento de voz é local; você escolhe o modelo.**",
        items: [
          "**Parakeet** (padrão): inglês e mais 24 idiomas europeus, rápido em um processador comum segundo o criador.",
          "**Whisper**: de Tiny a Large-v3, 99 idiomas, incluindo chinês, japonês, coreano e árabe.",
          "**IA de correção** (opcional): Qwen3.5-4B, cerca de 2,8 GB de download e 3 GB de memória enquanto ligada; com menos de 12 GB, o app usa o Qwen2.5-1.5B (cerca de 1,1 GB e 1,5 GB de memória), que, segundo o criador, erra mais ao reescrever."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Mensagem curta:** segure F8, diga “see you at noon press enter” (comandos em inglês) e a mensagem é digitada e enviada.",
          "**Texto longo:** toque F9 para começar e parar; com toque duplo, o ditado é mãos livres e para quando você se cala.",
          "**Endereços:** dite um e-mail com “at” e “dot” e ele é escrito como endereço.",
          "**Gravações:** “Transcribe a File” transforma MP3, M4A, WAV, MP4 ou MKV em texto ou legendas; segundo o criador, o tempo das legendas pode variar um ou dois segundos.",
          "**Janela errada:** Ctrl+Alt+P digita o último ditado de novo."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Os recursos abaixo são descritos no site e no README do projeto.**"
        ],
        items: [
          "**Teclas.** F8 segurada para falar, F9 tocada para textos longos com toque duplo em mãos livres, e outras teclas à sua escolha nas Preferências.",
          "**Modelos.** Parakeet por padrão para inglês e outros 24 idiomas europeus, com Whisper do Tiny ao Large-v3 para outros idiomas; o primeiro uso escolhe uma configuração para o seu computador.",
          "**Suas palavras e trechos.** Uma lista de palavras para nomes e números de peças, o comando “fix that word” e atalhos de texto.",
          "**Transcrever um arquivo.** Arquivos de áudio e vídeo para texto ou legendas; o criador diz que a sincronia das legendas pode variar um ou dois segundos.",
          "**IA local opcional.** Um modelo de cerca de 2,8 GB que corrige mudanças de ideia no meio da frase, como “no wait”, desligado até você ativá-lo.",
          "**Labs.** Edição por voz, controle de apps e janelas por voz, clique por voz e uma grade do mouse, desligados por padrão e descritos pelo criador como inacabados.",
          "**Comandos de voz em outros idiomas.** Comandos de voz em alemão, enquanto espanhol e francês são descritos como primeiras tentativas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a página de privacidade, o modelo de voz roda no seu computador, seu áudio e texto não são enviados a lugar nenhum e não há conta nem nuvem.** Os ditados recentes ficam apenas na memória e o log não registra o que você diz, a menos que você ative. Para encaixar um ditado na frase, o TuxTalk lê alguns caracteres ao redor do cursor no app em que você digita; segundo a página, eles ficam na memória.",
          "O TuxTalk se conecta para baixar modelos (Parakeet das próprias versões no GitHub, Whisper e o modelo de IA opcional do Hugging Face), o mecanismo gráfico e, uma vez por dia, para perguntar ao GitHub se há versão nova, o que pode ser desligado. No Wayland ele cola pela área de transferência por padrão; “Keystroke Typing (No Clipboard)” evita isso."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns e soluções",
        items: [
          "**Nenhum atalho responde:** abra Preferences, System, Show system check e clique em “Fix Typing Permissions” (README).",
          "**O atalho não faz nada:** outro app pode usar F8 ou F9; escolha outras teclas (README).",
          "**Faltam letras em um computador lento:** adicione key_delay = 6 ou mais em ~/.config/tuxtalk/config.toml e reinicie (README).",
          "**O AppImage não abre:** instale o pacote fuse3 (página de instalação).",
          "**Relato de usuário:** um erro de microfone “Error opening InputStream” no Arch ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)) estava aberto em 1 de janeiro de 2027; as notas da versão de teste 0.30 dizem que outro programa gravando não interrompe mais o ditado nesses casos.",
          "**Relato de usuário:** os atalhos podem parar por até uma hora depois que o relógio do sistema é atrasado ([issue 99](https://github.com/ronb1964/TuxTalk/issues/99), aberta em 1 de janeiro de 2027)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de desktop Linux** que querem ditado gratuito offline com uma tecla de segurar para falar no Wayland ou X11.",
          "**Pessoas que escrevem muitas mensagens ou anotações** e querem o texto digitado em qualquer app, com uma lista de palavras para nomes.",
          "**Usuários com ou sem placa de vídeo**, pois, segundo o criador, o Parakeet é rápido também no processador."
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
            App: "[Handy](/pt/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App de desktop que cola transcrições locais de Whisper ou Parakeet por atalho nos três sistemas"
          },
          {
            App: "[Whispering](/pt/power-local-llm/whispering-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "App de ditado de código aberto com modelos locais ou transcrição na nuvem"
          },
          {
            App: "[Vocalinux](/pt/power-local-llm/vocalinux-review)",
            Plataformas: "Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Ditado para Linux com vários mecanismos como whisper.cpp, VOSK e Parakeet"
          }
        ],
        note: "Os dados de concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O TuxTalk funciona sem internet?",
            a: "Sim para ditar, depois de baixados os modelos de voz, segundo a página de privacidade. Baixar modelos e a verificação diária de atualização precisam de conexão."
          },
          {
            q: "Por que o TuxTalk pede minha senha de administrador?",
            a: "Para configurar o serviço de atalhos, um pequeno serviço do sistema que lê o teclado para a tecla de segurar funcionar em todos os apps, e para permitir digitar em outros apps, segundo a página de instalação."
          },
          {
            q: "O TuxTalk precisa de placa de vídeo?",
            a: "Não. Segundo o criador, o Parakeet leva cerca de 2 segundos por minuto de fala no processador dele e 0,2 segundo em uma RTX 4070 Super."
          },
          {
            q: "Quais idiomas o TuxTalk entende?",
            a: "Segundo o README, o Parakeet cobre inglês e mais 24 idiomas europeus; o Whisper cobre 99 idiomas, incluindo chinês, japonês, coreano e árabe."
          },
          {
            q: "Qual é a versão mais recente do TuxTalk?",
            a: "A estável é a [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0), de 22 de dezembro de 2026; a versão de teste v0.30.0b1 saiu em 27 de dezembro de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vale experimentar o TuxTalk se você quer no Linux um ditado gratuito e offline que corrige a frase quando você muda de ideia. Antes de instalar, saiba que ele pede uma vez a senha de administrador para um serviço de teclado, só existe para x86_64 e ainda não tem Flatpak. Leia a página de privacidade e teste com um texto sem dados sensíveis."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do TuxTalk](https://tuxtalk.app) — visão geral e pacotes.",
          "[Página de instalação do TuxTalk](https://tuxtalk.app/install.html) — pacotes, permissão do primeiro uso e desinstalação.",
          "[Página de privacidade do TuxTalk](https://tuxtalk.app/privacy.html) — fluxo de dados, downloads e serviço de teclado.",
          "[TuxTalk no GitHub](https://github.com/ronb1964/TuxTalk) — README, licença MIT, versões e issues abertas.",
          "[Página “About” do TuxTalk](https://tuxtalk.app/about.html) — quem desenvolve."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Handy](/pt/power-local-llm/handy-review): um app gratuito de ditado para Mac, Windows e Linux.",
          "[Análise do Whispering](/pt/power-local-llm/whispering-review): um app de ditado de código aberto com transcrição local ou na nuvem.",
          "[Análise do Vocalinux](/pt/power-local-llm/vocalinux-review): um app de ditado para Linux com vários mecanismos locais.",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة TuxTalk: إملاء على Linux دون اتصال مع ذكاء محلي",
    seoTitle: "مراجعة TuxTalk: إملاء Linux دون اتصال مع ذكاء محلي",
    intro: "TuxTalk تطبيق إملاء صوتي مجاني لنظام Linux بترخيص MIT. اضغط مفتاحًا وتحدّث ثم أفلته فيُكتب النص في التطبيق الذي تستخدمه. تتناول هذه المراجعة الإعداد والنماذج والعتاد والخصوصية والمشكلات الشائعة، استنادًا إلى موقع المشروع وملف README وملاحظات الإصدار وقائمة المشكلات، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة TuxTalk: إملاء صوتي مجاني دون اتصال على Linux، مع ذكاء محلي اختياري يصحّح ما تعدّله أثناء الكلام. الإعداد والنماذج والخصوصية.",
    twitterDescription: "مراجعة TuxTalk: إملاء صوتي مجاني دون اتصال على Linux، مع ذكاء محلي اختياري يصحّح ما تعدّله أثناء الكلام. الإعداد والنماذج والخصوصية.",
    audience: "مستخدمو Linux الذين يريدون معرفة ما يثبّته TuxTalk وما يطلبه، واللغات والعتاد التي يدعمها، وما يغادر الجهاز، وما تترك المصادر دعواه دون تأكيد.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة TuxTalk",
    targetKeywords: [
      "مراجعة tuxtalk",
      "tuxtalk linux",
      "tuxtalk إملاء صوتي",
      "tuxtalk.app",
      "tuxtalk تحويل الكلام إلى نص دون اتصال",
      "tuxtalk كلمة مرور المسؤول",
      "إملاء Linux Parakeet Whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**أبرز ما في TuxTalk هو التصحيح الذاتي: قل، كما في مثال المطوّر الإنجليزي، “three, no wait, four” فيحتفظ نموذج ذكاء اصطناعي اختياري على جهازك بالتصحيح وحده، بحسب مطوّره.** وهو إملاء مجاني يعمل دون اتصال بترخيص MIT على Linux بمعمارية 64 بت مع Wayland وX11. الإصدار المستقر هو 0.29.0 بتاريخ 22 ديسمبر 2026، وتلاه في 27 ديسمبر الإصدار التجريبي 0.30.0b1.",
    quickAnswerTop: {
      ar: {
        question: "ما الذي يميّز TuxTalk عن تطبيقات الإملاء الأخرى على Linux؟",
        answer: "يستطيع تصحيح جملتك عندما تغيّر رأيك: عند تفعيل الذكاء المحلي تُطبَّق التصحيحات بعبارات إنجليزية مثل “no wait”، ويقول المطوّر إن أي تغيير آخر يجريه النموذج يُلغى وتُكتب كلماتك كما قلتها.",
        bullets: [
          "يعمل دون اتصال بعد تنزيل نماذج الصوت، ومن دون حساب.",
          "النموذج الافتراضي Parakeet للإنجليزية و24 لغة أوروبية أخرى؛ أما العربية فتحتاج إلى Whisper (99 لغة).",
          "يطلب أول تشغيل كلمة مرور المسؤول مرة واحدة لخدمة صغيرة للاختصارات.",
          "حزم AppImage و.deb و.rpm ومستودع dnf وحزم AUR لمعمارية x86_64."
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
        label: "قبل تثبيت TuxTalk",
        anchor: "before-you-install"
      },
      {
        label: "ما هو TuxTalk؟",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد TuxTalk",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "requirements"
      },
      {
        label: "النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة وحلولها",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "TuxTalk تطبيق Linux مجاني يحوّل، بحسب مطوّره، الكلام إلى نص على حاسوبك نفسه ويكتبه في التطبيق الذي عليه التركيز."
          },
          {
            type: "plain-terms",
            text: "بحسب المطوّر، تضغط مفتاحًا مثل F8 مع الاستمرار وتتحدث ثم تتركه فيظهر النص عند المؤشر؛ ويلزم إدخال كلمة مرور المسؤول مرة واحدة عند الإعداد."
          }
        ],
        items: [
          "الميزة: ذكاء محلي اختياري يطبّق التصحيحات المنطوقة مثل “no wait”.",
          "التثبيت: AppImage أو .deb أو .rpm لأجهزة 64 بت، ومستودع dnf لـ Fedora وحزم AUR لـ Arch؛ ولا يوجد Flatpak بعد.",
          "النماذج: Parakeet افتراضيًا، وWhisper للعربية وغيرها، ونموذج التصحيح متوقف حتى تفعّله.",
          "أحدث الإصدارات: المستقر 0.29.0 (22 ديسمبر 2026) والتجريبي 0.30.0b1 (27 ديسمبر 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum تطبيق TuxTalk ولم تشغّله. ما ورد عن السرعة والدقة والخصوصية هو كلام المطوّر."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت TuxTalk",
        content: "**يحتاج TuxTalk إلى كلمة مرور المسؤول مرة واحدة ويضيف خدمة صغيرة تقرأ الاختصارات، فاعرف ما تفعله قبل السماح بها.**",
        items: [
          "كلمة المرور: بحسب [صفحة التثبيت](https://tuxtalk.app/install.html) يطلبها أول تشغيل مرة واحدة لإعداد خدمة الاختصارات، وهي الجزء الوحيد الذي يقرأ لوحة المفاتيح، وللسماح بالكتابة في التطبيقات الأخرى. وعلى الأنظمة بلا systemd يستخدم مجموعة input ويحتاج حينها إلى إعادة تشغيل.",
          "لوحة المفاتيح: تقول [صفحة الخصوصية](https://tuxtalk.app/privacy.html) إن الخدمة تمرّر مفاتيح F وEsc وPause وScroll Lock وCtrl الأيمن وAlt الأيمن والاختصارات مع Ctrl أو Alt الأيسر أو Super، ولا تمرّر الحروف أو الأرقام التي تكتبها، مع استثناء واحد حين يجعل خيار في لوحة المفاتيح أحد تلك المفاتيح مفتاح AltGr.",
          "الأمان: ينبّه [ملف README](https://github.com/ronb1964/TuxTalk) إلى أن الوصول إلى جهاز لوحة المفاتيح الافتراضية يتيح لأي برنامج تشغّله الكتابة في أي نافذة، بما فيها شاشة القفل.",
          "القيود: الحزم لمعمارية x86_64 فقط، ولا يوجد Flatpak بعد، ولا يدعم Parakeet العربية أو الصينية أو اليابانية أو الكورية فتحتاج إلى Whisper.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) أو [Whispering](/ar/power-local-llm/whispering-review) أو [Vocalinux](/ar/power-local-llm/vocalinux-review)."
        ],
        note: "قُرئت المصادر في 1 يناير 2027."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "ما هو TuxTalk؟",
        content: [
          "**TuxTalk تطبيق إملاء لنظام Linux يعمل، بحسب موقعه، دون اتصال على حاسوبك نفسه، بلا حساب وبلا سحابة.** تضغط F8 مع الاستمرار وتتحدث ثم تتركه ليُكتب النص، أو تنقر F9 للبدء وتنقره مرة أخرى للإيقاف في النصوص الطويلة، والنقر المزدوج على F9 يفعّل وضع اليدين الحرتين. كما ينسخ ملفات الصوت والفيديو إلى نص، وتتضمن إعداداته قائمة كلمات للأسماء وأرقام القطع.",
          "الشيفرة على GitHub باسم [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) بترخيص MIT، والموقع هو [tuxtalk.app](https://tuxtalk.app). تذكر صفحة «حول» اسم Ron Brand الذي يقول إنه يجهّز شاحنات التخييم لكسب رزقه وإنه ليس مبرمجًا. ويصف المشروع التحكم الصوتي والتحرير الصوتي وعرض الكلمات على الشاشة بأنها ميزات Labs تبقى مُعطَّلة حتى تشغّلها."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُنزَّل TuxTalk من GitHub Releases أو يُثبَّت من مستودع، والتطبيق نفسه في كل حزمة.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "أي Linux (x86-64)",
            "كيف تحصل عليه": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "الخيار": "Ubuntu وMint وDebian",
            "كيف تحصل عليه": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "الخيار": "Fedora وRHEL وopenSUSE",
            "كيف تحصل عليه": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm) أو مستودع dnf على Fedora"
          },
          {
            "الخيار": "Arch",
            "كيف تحصل عليه": "حزمة AUR باسم tuxtalk-appimage أو tuxtalk المبنية من المصدر"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "الخيار": "صفحة الخصوصية",
            "كيف تحصل عليه": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "الإصدار المستقر 0.29.0 نُشر في 22 ديسمبر 2026 بحسب صفحة إصدارات GitHub. وفي 27 ديسمبر 2026 صدر الإصدار التجريبي 0.30.0b1 (بصيغة AppImage فقط)، ويتوقع المطوّر إصدار 0.30 قرابة 4 يناير. حجم AppImage للإصدار 0.29.0 نحو 133 MB وحزمتَي .deb و.rpm نحو 146 MB، وتُنزَّل نماذج الصوت منفصلة. التطبيق مجاني."
      },
      setup: {
        id: "setup",
        title: "إعداد TuxTalk",
        content: "**يكفي للإعداد حزمة واحدة وإدخال كلمة مرور المسؤول مرة.**",
        numberedItems: [
          "اختر حزمة من [صفحة التثبيت](https://tuxtalk.app/install.html): للـ AppImage نفّذ chmod +x TuxTalk-v*.AppImage ثم ./TuxTalk-v*.AppImage، وللـ .deb نفّذ sudo apt install ./tuxtalk_*_amd64.deb، وعلى Arch نفّذ yay -S tuxtalk-appimage.",
          "شغّل TuxTalk وأدخل كلمة مرور المسؤول مرة واحدة لخدمة الاختصارات وإذن الكتابة.",
          "دع الإعداد الأول يختار نموذج الصوت المناسب لجهازك ولغاتك، وتأكد من اختيار Whisper إن كنت تتحدث العربية.",
          "انقر داخل أي تطبيق واضغط F8 مطوّلًا وتحدّث ثم أفلته.",
          "للتصحيحات المنطوقة فعّل الذكاء من Preferences ثم Text؛ ويُنزَّل النموذج مرة واحدة."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد والنظام",
        content: [
          "**يذكر README سطح مكتب Linux بنظام Wayland أو X11 وميكروفونًا يعمل وكلمة مرور المسؤول عند أول تشغيل؛ وبطاقة الرسوميات اختيارية.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Linux بنظام Wayland أو X11، وتُذكر بيئات منها GNOME وKDE Plasma وCOSMIC وSway وHyprland وCinnamon؛ حواسيب 64 بت فقط"
          },
          {
            "البند": "الأذونات",
            "ما تقوله المصادر": "كلمة مرور المسؤول مرة واحدة عند أول تشغيل لمساعد المفاتيح السريعة وإذن الكتابة"
          },
          {
            "البند": "الصوت",
            "ما تقوله المصادر": "ميكروفون يعمل"
          },
          {
            "البند": "بطاقة الرسوميات",
            "ما تقوله المصادر": "اختيارية: NVIDIA أو AMD أو Intel عبر Vulkan، أو CUDA على NVIDIA لنماذج Whisper"
          },
          {
            "البند": "تصحيحات الذكاء الاصطناعي الاختيارية",
            "ما تقوله المصادر": "نحو 3 غيغابايت من الذاكرة أثناء التشغيل (نحو 1.5 غيغابايت مع النموذج الأصغر الذي يُختار على الحواسيب ذات ذاكرة أقل من 12 غيغابايت)"
          },
          {
            "البند": "السرعة",
            "ما تقوله المصادر": "نحو ثانيتين لكل دقيقة كلام على المعالج و0.2 ثانية على RTX 4070 Super، بحسب قياس المطوّر"
          }
        ],
        note: "لا يُنشر حد أدنى للذاكرة أو المعالج للإملاء نفسه، لذا فإن السرعة على حاسوبك غير معروفة."
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية",
        content: "**التعرّف على الصوت يجري محليًا بالكامل، والنموذج من اختيارك.**",
        items: [
          "**Parakeet** (الافتراضي): الإنجليزية و24 لغة أوروبية أخرى، ويقول المطوّر إنه سريع على معالج عادي، لكنه لا يدعم العربية.",
          "**Whisper**: من Tiny إلى Large-v3، ويغطي 99 لغة منها العربية والصينية واليابانية والكورية.",
          "**ذكاء التصحيح** (اختياري): Qwen3.5-4B بتنزيل نحو 2.8 GB ونحو 3 GB من الذاكرة أثناء تشغيله؛ والأجهزة التي تقل ذاكرتها عن 12 GB تحصل على Qwen2.5-1.5B (نحو 1.1 GB ونحو 1.5 GB ذاكرة)، ويقول المطوّر إنه يخطئ أكثر عند إعادة الصياغة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        items: [
          "**رسالة قصيرة:** اضغط F8 مطوّلًا وتحدّث ثم أفلت فيُكتب النص، ويمكن إرساله بالأمر الإنجليزي “press enter”.",
          "**نص طويل:** اضغط F9 للبدء والإيقاف، وبنقرتين متتاليتين يصبح الإملاء دون استخدام اليدين ويتوقف عند الصمت.",
          "**العناوين:** انطق البريد الإلكتروني بـ “at” و“dot” فيُكتب بصيغة العنوان.",
          "**التسجيلات:** يحوّل “Transcribe a File” ملفات MP3 وM4A وWAV وMP4 وMKV إلى نص أو ترجمة مصاحبة، ويقول المطوّر إن توقيت الترجمة قد ينحرف ثانية أو ثانيتين.",
          "**نافذة خاطئة:** اضغط Ctrl+Alt+P لكتابة الإملاء الأخير من جديد."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**الميزات التالية كما يصفها موقع المشروع وملف README.**"
        ],
        items: [
          "**المفاتيح.** F8 بالضغط المستمر للتحدث، وF9 بالنقر للنصوص الطويلة مع نقر مزدوج لوضع اليدين الحرتين، ومفاتيح أخرى تختارها من التفضيلات.",
          "**النماذج.** Parakeet افتراضيًا للإنجليزية و24 لغة أوروبية أخرى، وWhisper من Tiny إلى Large-v3 للغات الأخرى؛ ويختار أول تشغيل إعدادًا مناسبًا لحاسوبك.",
          "**كلماتك ومقتطفاتك.** قائمة كلمات للأسماء وأرقام القطع، وأمر «fix that word»، واختصارات نصية.",
          "**نسخ ملف إلى نص.** ملفات الصوت والفيديو إلى نص أو ترجمات مرافقة؛ ويقول المطوّر إن توقيت الترجمات قد يختلف بثانية أو ثانيتين.",
          "**ذكاء اصطناعي محلي اختياري.** نموذج بنحو 2.8 غيغابايت يصحح تغيير الرأي في منتصف الجملة مثل «no wait»، ويبقى مُعطَّلًا حتى تشغّله.",
          "**Labs.** التحرير الصوتي، والتحكم الصوتي بالتطبيقات والنوافذ، والنقر بالصوت، وشبكة الفأرة؛ وهي مُعطَّلة افتراضيًا ويصفها المطوّر بأنها غير مكتملة.",
          "**أوامر صوتية بلغات أخرى.** أوامر صوتية بالألمانية، أما الإسبانية والفرنسية فتوصفان بأنهما محاولة أولى."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب صفحة الخصوصية يعمل نموذج الصوت على جهازك، ولا يُرسل صوتك أو نصك إلى أي مكان، ولا يوجد حساب ولا سحابة.** تبقى الإملاءات الأخيرة في الذاكرة فقط، ولا يسجّل السجل ما تقوله ما لم تفعّل ذلك. ولملاءمة الإملاء مع الجملة يقرأ TuxTalk بضعة أحرف حول المؤشر من التطبيق الذي تكتب فيه، وتقول الصفحة إنها تبقى في الذاكرة.",
          "يتصل TuxTalk بالإنترنت لتنزيل النماذج (Parakeet من إصدارات GitHub الخاصة به، وWhisper ونموذج الذكاء الاختياري من Hugging Face) ومحرك الرسوميات، ومرة يوميًا لسؤال GitHub عن إصدار أحدث، ويمكن إيقاف ذلك. وعلى Wayland يلصق عبر الحافظة افتراضيًا، وخيار “Keystroke Typing (No Clipboard)” يتجنّب ذلك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة وحلولها",
        items: [
          "**لا يعمل أي اختصار:** افتح Preferences ثم System ثم Show system check وانقر “Fix Typing Permissions” (README).",
          "**الاختصار لا يستجيب:** قد يستخدم تطبيق آخر F8 أو F9، فاختر مفاتيح أخرى (README).",
          "**تسقط حروف على جهاز بطيء:** أضف key_delay = 6 أو أكثر في ~/.config/tuxtalk/config.toml وأعد التشغيل (README).",
          "**لا يبدأ AppImage:** ثبّت حزمة fuse3 (صفحة التثبيت).",
          "**بلاغ مستخدم:** خطأ الميكروفون “Error opening InputStream” على Arch ([المشكلة 84](https://github.com/ronb1964/TuxTalk/issues/84)) كان مفتوحًا في 1 يناير 2027؛ وتقول ملاحظات الإصدار التجريبي 0.30 إن تسجيل برنامج آخر لم يعد يوقف الإملاء في مثل هذه الأنظمة.",
          "**بلاغ مستخدم:** قد تتوقف الاختصارات مدة تصل إلى ساعة بعد إرجاع ساعة النظام إلى الوراء ([المشكلة 99](https://github.com/ronb1964/TuxTalk/issues/99)، مفتوحة في 1 يناير 2027)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو سطح مكتب Linux** الذين يريدون إملاءً مجانيًا دون اتصال بمفتاح اضغط للتحدث على Wayland أو X11.",
          "**من يكتبون رسائل أو ملاحظات كثيرة** ويريدون كتابة النص في أي تطبيق مع قائمة كلمات للأسماء.",
          "**مستخدمون بوجود بطاقة رسوميات أو دونها**، إذ يقول المطوّر إن Parakeet سريع على المعالج أيضًا."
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
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق سطح مكتب يلصق نصوص Whisper أو Parakeet المحلية باختصار على الأنظمة الثلاثة"
          },
          {
            "التطبيق": "[Whispering](/ar/power-local-llm/whispering-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "تطبيق إملاء مفتوح المصدر يمكنه استخدام نماذج محلية أو نسخًا سحابيًا"
          },
          {
            "التطبيق": "[Vocalinux](/ar/power-local-llm/vocalinux-review)",
            "المنصات": "Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "إملاء لنظام Linux بعدة محركات مثل whisper.cpp وVOSK وParakeet"
          }
        ],
        note: "تتغير بيانات المنافسين كثيرًا، فتحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل TuxTalk دون إنترنت؟",
            a: "نعم للإملاء بعد تنزيل نماذج الصوت، بحسب صفحة الخصوصية. ويحتاج تنزيل النماذج وفحص التحديثات اليومي إلى اتصال."
          },
          {
            q: "لماذا يطلب TuxTalk كلمة مرور المسؤول؟",
            a: "بحسب صفحة التثبيت لإعداد خدمة الاختصارات، وهي خدمة نظام صغيرة تقرأ لوحة المفاتيح كي يعمل الضغط للتحدث في كل التطبيقات، وللسماح بالكتابة في التطبيقات الأخرى."
          },
          {
            q: "هل يحتاج TuxTalk إلى بطاقة رسوميات؟",
            a: "لا. يقول المطوّر إن Parakeet يستغرق على معالجه نحو ثانيتين لكل دقيقة كلام، و0.2 ثانية على RTX 4070 Super."
          },
          {
            q: "هل يدعم TuxTalk العربية؟",
            a: "بحسب README لا يدعم Parakeet العربية، ويدعمها Whisper الذي يغطي 99 لغة."
          },
          {
            q: "ما أحدث إصدار من TuxTalk؟",
            a: "المستقر هو [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0) بتاريخ 22 ديسمبر 2026، ونُشر التجريبي v0.30.0b1 في 27 ديسمبر 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق TuxTalk التجربة إن أردت على Linux إملاءً مجانيًا يعمل دون اتصال ويصحّح جملتك عندما تغيّر رأيك. قبل تثبيته اعلم أنه يطلب كلمة مرور المسؤول مرة لخدمة لوحة المفاتيح، ويتوفر لمعمارية x86_64 فقط، ولا يوجد له Flatpak بعد. اقرأ صفحة الخصوصية ثم جرّبه على نص غير حساس."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع TuxTalk](https://tuxtalk.app) — نظرة على المنتج والحزم.",
          "[صفحة تثبيت TuxTalk](https://tuxtalk.app/install.html) — الحزم وإذن أول تشغيل وإلغاء التثبيت.",
          "[صفحة خصوصية TuxTalk](https://tuxtalk.app/privacy.html) — تدفق البيانات والتنزيلات وخدمة لوحة المفاتيح.",
          "[TuxTalk على GitHub](https://github.com/ronb1964/TuxTalk) — README وترخيص MIT والإصدارات والمشكلات المفتوحة.",
          "[صفحة التعريف في TuxTalk](https://tuxtalk.app/about.html) — من يطوّره."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني لأنظمة Mac وWindows وLinux.",
          "[مراجعة Whispering](/ar/power-local-llm/whispering-review) — تطبيق إملاء مفتوح المصدر بنسخ محلي أو سحابي.",
          "[مراجعة Vocalinux](/ar/power-local-llm/vocalinux-review) — تطبيق إملاء لنظام Linux بعدة محركات محلية.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "TuxTalk 评测：带本地 AI 的 Linux 离线语音输入",
    seoTitle: "TuxTalk 评测：带本地 AI 的离线听写",
    intro: "TuxTalk 是一款采用 MIT 许可的免费 Linux 语音听写应用。按住按键说话，松开后文字就输入到当前应用中。本文介绍安装、模型、硬件、隐私和常见问题，内容依据 2027 年 1 月 1 日查阅的官网、README、版本说明和问题列表。",
    metaDescription: "TuxTalk 评测：免费的 Linux 离线语音听写，可选本地 AI 处理改口。介绍安装步骤、模型、硬件、隐私和常见问题解决办法。",
    twitterDescription: "TuxTalk 评测：免费的 Linux 离线语音听写，可选本地 AI 处理改口。介绍安装步骤、模型、硬件、隐私和常见问题解决办法。",
    audience: "想了解 TuxTalk 会安装什么、要求什么权限、支持哪些语言和硬件、哪些数据会离开电脑，以及哪些说法来源尚未证实的 Linux 用户。",
    readTime: "约 7 分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TuxTalk 评测",
    targetKeywords: [
      "TuxTalk 评测",
      "TuxTalk Linux",
      "TuxTalk 语音听写",
      "tuxtalk.app",
      "TuxTalk 离线语音转文字",
      "TuxTalk 管理员密码 键盘服务",
      "Linux 语音听写 Parakeet Whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**TuxTalk 的亮点是自动处理改口：按开发者给出的英文示例说“three, no wait, four”，你电脑上的可选 AI 模型只保留更正后的内容（开发者说明）。** 它是适用于 64 位 Linux（Wayland 与 X11）的免费离线听写工具，采用 MIT 许可。稳定版为 2026 年 12 月 22 日的 0.29.0，12 月 27 日又发布了测试版 0.30.0b1。",
    quickAnswerTop: {
      zh: {
        question: "TuxTalk 和其他 Linux 听写应用有什么不同？",
        answer: "它能在你改口时修正句子：开启本地 AI 后，“no wait”之类的英文更正说法会被应用；开发者称，如果 AI 还改动了别的内容，该结果会被丢弃，按你的原话输入。",
        bullets: [
          "语音模型下载完成后可离线使用，无需账号。",
          "默认模型 Parakeet 支持英语和另外 24 种欧洲语言；中文需使用 Whisper（99 种语言）。",
          "首次运行会要求输入一次管理员密码，用于安装热键辅助服务。",
          "提供 x86_64 的 AppImage、.deb、.rpm、dnf 软件源和 AUR 软件包。"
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
        label: "安装 TuxTalk 之前",
        anchor: "before-you-install"
      },
      {
        label: "TuxTalk 是什么？",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装 TuxTalk",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见问题与解决办法",
        anchor: "common-mistakes"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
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
            text: "TuxTalk 是一款免费的 Linux 应用，据开发者介绍，它在你自己的电脑上把语音转成文字，并输入到当前焦点所在的应用。"
          },
          {
            type: "plain-terms",
            text: "据开发者介绍，你按住 F8 之类的键说话，松开后文字就出现在光标处；安装设置时需要输入一次管理员密码。"
          }
        ],
        items: [
          "亮点：可选的本地 AI 能处理“no wait”这类口头更正。",
          "安装：64 位电脑可用 AppImage、.deb、.rpm，Fedora 有 dnf 软件源，Arch 有 AUR 包；暂无 Flatpak。",
          "模型：默认 Parakeet，中文等其他语言用 Whisper，更正模型默认关闭。",
          "最新版本：稳定版 0.29.0（2026 年 12 月 22 日），测试版 0.30.0b1（2026 年 12 月 27 日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：PromptQuorum 没有安装或运行过 TuxTalk，速度、准确率和隐私方面的描述均来自开发者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 TuxTalk 之前",
        content: "**TuxTalk 需要输入一次管理员密码，并添加一个读取热键的小型服务，授权前请先了解它做什么。**",
        items: [
          "管理员密码：[安装页面](https://tuxtalk.app/install.html)称，首次运行只询问一次，用于安装热键辅助服务（唯一读取键盘的部分）并授予向其他应用输入的权限。没有 systemd 的系统会改用 input 用户组，并需要重启。",
          "键盘：[隐私页面](https://tuxtalk.app/privacy.html)称，该服务只传递 F 键、Esc、Pause、Scroll Lock、右 Ctrl、右 Alt 以及按住 Ctrl、左 Alt 或 Super 的组合键，从不传递你输入的字母或数字；当键盘设置把其中某个键设为 AltGr 时例外。",
          "安全：[README](https://github.com/ronb1964/TuxTalk)指出，虚拟键盘设备的访问权限让你运行的任何程序都能向任意窗口（包括锁屏界面）输入。",
          "限制：仅提供 x86_64 软件包，暂无 Flatpak；Parakeet 不支持中文、日语、韩语和阿拉伯语，需用 Whisper。",
          "替代方案：[Handy](/zh/power-local-llm/handy-review)、[Whispering](/zh/power-local-llm/whispering-review) 或 [Vocalinux](/zh/power-local-llm/vocalinux-review)。"
        ],
        note: "资料查阅日期：2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "TuxTalk 是什么？",
        content: [
          "**TuxTalk 是一款 Linux 听写应用，据其官网介绍，它在你自己的电脑上离线运行，无需账号，也不用云端。** 按住 F8 说话、松开即输入；也可以点按 F9 开始、再点按一次停止，适合较长的文字，双击 F9 则进入免提模式。它还能转写音频和视频文件，设置中有用于姓名和零件号的词表。",
          "代码以 MIT 许可发布在 GitHub 的 [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)，官网是 [tuxtalk.app](https://tuxtalk.app)。“关于”页面写的是 Ron Brand，他自称以改装露营车为生，不是程序员。语音控制、语音编辑和屏幕上显示文字被项目归为 Labs 功能，开启前保持关闭。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**TuxTalk 可从 GitHub Releases 下载，或从软件源安装；各个安装包里是同一个应用。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "任意 Linux（x86-64）",
            "获取途径": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "方式": "Ubuntu、Mint、Debian",
            "获取途径": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "方式": "Fedora、RHEL、openSUSE",
            "获取途径": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm)，或 Fedora 上的 dnf 软件源"
          },
          {
            "方式": "Arch",
            "获取途径": "AUR 包 tuxtalk-appimage，或从源码构建的 tuxtalk"
          },
          {
            "方式": "官网",
            "获取途径": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "方式": "隐私页面",
            "获取途径": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "稳定版 0.29.0，据 GitHub 发布页于 2026 年 12 月 22 日发布。2026 年 12 月 27 日发布了测试版 0.30.0b1（仅 AppImage），开发者预计 0.30 正式版在 1 月 4 日前后。0.29.0 的 AppImage 约 133 MB，.deb 和 .rpm 约 146 MB；语音模型另行下载。TuxTalk 免费。"
      },
      setup: {
        id: "setup",
        title: "安装 TuxTalk",
        content: "**安装只需一个软件包和一次管理员密码。**",
        numberedItems: [
          "在[安装页面](https://tuxtalk.app/install.html)选择软件包：AppImage 先执行 chmod +x TuxTalk-v*.AppImage，再运行 ./TuxTalk-v*.AppImage；.deb 执行 sudo apt install ./tuxtalk_*_amd64.deb；Arch 执行 yay -S tuxtalk-appimage。",
          "启动 TuxTalk，输入一次管理员密码以安装热键辅助服务并授予输入权限。",
          "让首次设置根据你的电脑和语言选择语音模型；说中文请确认选用 Whisper。",
          "点击任意应用，按住 F8 说话，然后松开。",
          "如需口头更正，在 Preferences、Text 中开启 AI，模型只需下载一次。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与系统要求",
        content: [
          "**README 列出的条件是使用 Wayland 或 X11 的 Linux 桌面、一个能用的麦克风，以及首次运行时的管理员密码；显卡是可选的。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "操作系统",
            "来源的说法": "使用 Wayland 或 X11 的 Linux，提到 GNOME、KDE Plasma、COSMIC、Sway、Hyprland、Cinnamon 等；仅限 64 位电脑"
          },
          {
            "项目": "权限",
            "来源的说法": "首次运行时输入一次管理员密码，用于热键辅助服务和输入权限"
          },
          {
            "项目": "音频",
            "来源的说法": "一个能用的麦克风"
          },
          {
            "项目": "显卡",
            "来源的说法": "可选：通过 Vulkan 使用 NVIDIA、AMD 或 Intel，或在 NVIDIA 上用 CUDA 运行 Whisper 模型"
          },
          {
            "项目": "可选的 AI 修正",
            "来源的说法": "开启时约占 3 GB 内存（内存不足 12 GB 的电脑会选用较小模型，约 1.5 GB）"
          },
          {
            "项目": "速度",
            "来源的说法": "据开发者计时，每分钟语音在处理器上约 2 秒，在 RTX 4070 Super 上为 0.2 秒"
          }
        ],
        note: "听写本身没有公布最低内存或处理器要求，所以在你的电脑上速度如何并不清楚。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型",
        content: "**语音识别全部在本地进行，模型可选。**",
        items: [
          "**Parakeet**（默认）：英语和另外 24 种欧洲语言，开发者称在普通处理器上就很快，但不支持中文。",
          "**Whisper**：从 Tiny 到 Large-v3，支持 99 种语言，包括中文、日语、韩语和阿拉伯语。",
          "**更正 AI**（可选）：Qwen3.5-4B，下载约 2.8 GB，启用时约占 3 GB 内存；内存不足 12 GB 的电脑使用 Qwen2.5-1.5B（约 1.1 GB，约占 1.5 GB 内存），开发者称其改写时错误更多。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**短消息：** 按住 F8 说话后松开即可输入；用英文语音命令“press enter”还能直接发送。",
          "**长文本：** 按 F9 开始和停止；双击 F9 进入免提模式，安静后自动停止。",
          "**地址：** 用“at”和“dot”说出邮箱，会按邮箱地址写出。",
          "**录音文件：** “Transcribe a File”可把 MP3、M4A、WAV、MP4、MKV 转成文字或字幕；开发者称字幕时间可能偏差一两秒。",
          "**输错窗口：** 按 Ctrl+Alt+P 可再次输入上一条听写。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自项目官网和 README 的说明。**"
        ],
        items: [
          "**按键。** 按住 F8 说话，点按 F9 用于长文本（双击进入免提），也可在设置中选择其他按键。",
          "**模型。** 默认 Parakeet，支持英语和另外 24 种欧洲语言；其他语言使用从 Tiny 到 Large-v3 的 Whisper；首次运行会为你的电脑选择一套配置。",
          "**自定义词表和文本片段。** 为姓名和零件号准备的词表、“fix that word”命令和文本快捷方式。",
          "**转写文件。** 把音频和视频文件转成文字或字幕；开发者表示字幕时间可能有一两秒的偏差。",
          "**可选的本地 AI。** 约 2.8 GB 的模型，用于修正“no wait”这类说到一半改口的情况，开启前保持关闭。",
          "**Labs。** 语音编辑、用语音控制应用和窗口、语音点击和鼠标网格，默认关闭，开发者称其尚未完成。",
          "**其他语言的语音命令。** 有德语语音命令，西班牙语和法语被描述为初步尝试。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**隐私页面称，语音模型在你的电脑上运行，音频和文字不会发送到任何地方，也没有账号和云端。** 最近的听写只保留在内存中，除非你开启，日志不记录所说内容。为了让听写内容衔接句子，TuxTalk 会读取你正在输入的应用中光标附近的少量字符；页面称这些内容只存于内存。",
          "TuxTalk 会联网下载模型（Parakeet 来自其 GitHub 发布页，Whisper 和可选 AI 模型来自 Hugging Face）和图形引擎，并且每天向 GitHub 查询一次新版本（可关闭）。在 Wayland 上默认通过剪贴板粘贴，选择“Keystroke Typing (No Clipboard)”可避免。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与解决办法",
        items: [
          "**所有热键无效：** 打开 Preferences、System、Show system check，点击“Fix Typing Permissions”（README）。",
          "**热键没反应：** 其他应用可能占用了 F8 或 F9，请改用别的按键（README）。",
          "**慢速电脑漏字：** 在 ~/.config/tuxtalk/config.toml 中加入 key_delay = 6 或更大值并重启（README）。",
          "**AppImage 无法启动：** 安装 fuse3 软件包（安装页面）。",
          "**用户反馈：** Arch 上麦克风报错“Error opening InputStream”（[问题 84](https://github.com/ronb1964/TuxTalk/issues/84)），2027 年 1 月 1 日仍未关闭；0.30 测试版说明称，此类环境下其他程序录音不再会中断听写。",
          "**用户反馈：** 系统时钟被调回后，热键可能最长一小时无响应（[问题 99](https://github.com/ronb1964/TuxTalk/issues/99)，2027 年 1 月 1 日仍未关闭）。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**Linux 桌面用户**：想在 Wayland 或 X11 下使用免费的离线听写，并带有按住说话的按键。",
          "**经常写消息或笔记的人**：希望文字能输入到任何应用，并用词表处理姓名。",
          "**有或没有显卡的用户**：据开发者介绍，Parakeet 在处理器上也很快。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "桌面应用，在三个系统上通过快捷键粘贴本地 Whisper 或 Parakeet 的转写结果"
          },
          {
            "应用": "[Whispering](/zh/power-local-llm/whispering-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可": "免费／AGPL-3.0",
            "主要区别": "开源听写应用，可使用本地模型或云端转写"
          },
          {
            "应用": "[Vocalinux](/zh/power-local-llm/vocalinux-review)",
            "平台": "Linux",
            "价格／许可": "免费／AGPL-3.0",
            "主要区别": "Linux 听写工具，支持 whisper.cpp、VOSK 和 Parakeet 等多种引擎"
          }
        ],
        note: "竞品信息经常变化，请以各应用官方页面的价格、许可和平台信息为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "TuxTalk 不联网能用吗？",
            a: "能。隐私页面称，语音模型下载后即可离线听写；下载模型和每日检查更新需要联网。"
          },
          {
            q: "为什么 TuxTalk 要求管理员密码？",
            a: "安装页面称，是为了安装热键辅助服务（读取键盘的小型系统服务，让按住说话在任何应用中可用），并允许向其他应用输入。"
          },
          {
            q: "TuxTalk 需要显卡吗？",
            a: "不需要。开发者称，Parakeet 在其处理器上每分钟语音约需 2 秒，在 RTX 4070 Super 上约 0.2 秒。"
          },
          {
            q: "TuxTalk 支持中文吗？",
            a: "README 称，Parakeet 不支持中文，需要使用 Whisper（支持包括中文在内的 99 种语言）。"
          },
          {
            q: "TuxTalk 最新版本是什么？",
            a: "稳定版是 2026 年 12 月 22 日的 [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0)；测试版 v0.30.0b1 于 2026 年 12 月 27 日发布。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在 Linux 上用一款免费、离线、改口也能处理的听写工具，TuxTalk 值得一试。安装前请注意：它需要输入一次管理员密码来安装键盘服务，只有 x86_64 版本，暂无 Flatpak。先读隐私页面，再用不敏感的文字试用。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[TuxTalk 官网](https://tuxtalk.app) — 产品介绍与软件包。",
          "[TuxTalk 安装页面](https://tuxtalk.app/install.html) — 软件包、首次运行权限与卸载。",
          "[TuxTalk 隐私页面](https://tuxtalk.app/privacy.html) — 数据流向、下载内容与键盘服务。",
          "[GitHub 上的 TuxTalk](https://github.com/ronb1964/TuxTalk) — README、MIT 许可、版本发布与未关闭问题。",
          "[TuxTalk 关于页面](https://tuxtalk.app/about.html) — 开发者信息。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Handy 评测](/zh/power-local-llm/handy-review) — 适用于 Mac、Windows 和 Linux 的免费听写应用。",
          "[Whispering 评测](/zh/power-local-llm/whispering-review) — 可用本地或云端转写的开源听写应用。",
          "[Vocalinux 评测](/zh/power-local-llm/vocalinux-review) — 支持多种本地引擎的 Linux 听写应用。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    title: "TuxTalk 리뷰: 로컬 AI를 갖춘 Linux 오프라인 받아쓰기",
    seoTitle: "TuxTalk 리뷰: 로컬 AI를 갖춘 Linux 받아쓰기",
    intro: "TuxTalk는 MIT 라이선스의 무료 Linux 음성 받아쓰기 앱입니다. 키를 누른 채 말하고 떼면 사용 중인 앱에 글자가 입력됩니다. 이 리뷰는 설치, 모델, 하드웨어, 개인정보, 자주 생기는 문제를 다루며, 2027년 1월 1일에 확인한 공식 사이트, README, 릴리스 노트, 이슈 목록을 바탕으로 합니다.",
    metaDescription: "TuxTalk 리뷰: Linux용 무료 오프라인 음성 받아쓰기. 선택형 로컬 AI가 고쳐 말한 내용을 반영합니다. 설치, 모델, 개인정보, 문제 해결 안내.",
    twitterDescription: "TuxTalk 리뷰: Linux용 무료 오프라인 음성 받아쓰기. 선택형 로컬 AI가 고쳐 말한 내용을 반영합니다. 설치, 모델, 개인정보, 문제 해결 안내.",
    audience: "TuxTalk이 무엇을 설치하고 요구하는지, 어떤 언어와 하드웨어를 지원하는지, 무엇이 컴퓨터 밖으로 나가는지, 출처로 확인되지 않은 내용이 무엇인지 알고 싶은 Linux 사용자.",
    readTime: "약 7분",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TuxTalk 리뷰",
    targetKeywords: [
      "TuxTalk 리뷰",
      "TuxTalk Linux",
      "TuxTalk 음성 받아쓰기",
      "tuxtalk.app",
      "TuxTalk 오프라인 음성 인식",
      "TuxTalk 관리자 비밀번호",
      "Linux 받아쓰기 Parakeet Whisper"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "NVIDIA GPU",
      "RTX 4070 Super"
    ],
    leadAnswerBlock: "**TuxTalk의 강점은 스스로 고치는 기능입니다. 개발자의 영어 예시처럼 “three, no wait, four”라고 말하면 내 컴퓨터의 선택형 AI 모델이 고친 내용만 남깁니다(개발자 설명).** 64비트 Linux의 Wayland와 X11에서 동작하는 MIT 라이선스 무료 오프라인 받아쓰기입니다. 안정 버전은 2026년 12월 22일의 0.29.0이며, 12월 27일에 테스트 빌드 0.30.0b1이 나왔습니다.",
    quickAnswerTop: {
      ko: {
        question: "TuxTalk는 다른 Linux 받아쓰기 앱과 무엇이 다릅니까?",
        answer: "생각을 바꾸면 문장을 고쳐 줍니다. 로컬 AI를 켜면 “no wait” 같은 영어 정정 표현이 반영되며, 개발자에 따르면 AI가 그 밖의 부분까지 바꾸면 결과를 버리고 말한 그대로 입력합니다.",
        bullets: [
          "음성 모델을 내려받은 뒤에는 오프라인으로 동작하며 계정이 필요 없습니다.",
          "기본 모델 Parakeet은 영어와 유럽 24개 언어를 지원하며, 한국어는 Whisper(99개 언어)를 사용합니다.",
          "처음 실행할 때 단축키 도우미 서비스용으로 관리자 비밀번호를 한 번 요청합니다.",
          "x86_64용 AppImage, .deb, .rpm, dnf 저장소, AUR 패키지를 제공합니다."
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
        label: "TuxTalk을 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "TuxTalk이란?",
        anchor: "what-is-tuxtalk"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "TuxTalk 설치하기",
        anchor: "setup"
      },
      {
        label: "하드웨어 및 시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "자주 생기는 문제와 해결",
        anchor: "common-mistakes"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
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
            text: "TuxTalk은 제작자에 따르면 음성을 내 컴퓨터에서 텍스트로 바꿔 포커스가 있는 앱에 입력해 주는 무료 Linux 앱입니다."
          },
          {
            type: "plain-terms",
            text: "제작자에 따르면 F8 같은 키를 누른 채 말하고 떼면 커서 위치에 텍스트가 나타나며, 설정할 때 관리자 비밀번호가 한 번 필요합니다."
          }
        ],
        items: [
          "강점: “no wait” 같은 말로 한 정정을 반영하는 선택형 로컬 AI.",
          "설치: 64비트 PC용 AppImage, .deb, .rpm, Fedora용 dnf 저장소, Arch용 AUR 패키지. Flatpak은 아직 없습니다.",
          "모델: 기본은 Parakeet, 한국어 등은 Whisper, 정정 모델은 켜기 전까지 꺼져 있습니다.",
          "최신: 안정 0.29.0(2026년 12월 22일), 테스트 0.30.0b1(2026년 12월 27일)."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 TuxTalk를 설치하거나 실행하지 않았으며, 속도·정확도·개인정보에 관한 설명은 개발자의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TuxTalk을 설치하기 전에",
        content: "**TuxTalk는 관리자 비밀번호를 한 번 요구하고 단축키를 읽는 작은 서비스를 추가하므로, 허용하기 전에 무엇을 하는지 확인하십시오.**",
        items: [
          "관리자 비밀번호: [설치 페이지](https://tuxtalk.app/install.html)에 따르면 처음 실행할 때 한 번만 요청하며, 키보드를 읽는 유일한 부분인 단축키 도우미와 다른 앱에 입력할 권한을 설정합니다. systemd가 없는 시스템은 input 그룹을 사용하며 재부팅이 필요합니다.",
          "키보드: [개인정보 페이지](https://tuxtalk.app/privacy.html)는 도우미가 F 키, Esc, Pause, Scroll Lock, 오른쪽 Ctrl, 오른쪽 Alt, 그리고 Ctrl·왼쪽 Alt·Super를 누른 조합만 전달하고 입력한 글자나 숫자는 전달하지 않는다고 설명합니다. 키보드 설정에서 이 키 중 하나가 AltGr인 경우는 예외입니다.",
          "보안: [README](https://github.com/ronb1964/TuxTalk)는 가상 키보드 장치에 접근할 수 있으면 실행하는 모든 프로그램이 잠금 화면을 포함한 어느 창에나 입력할 수 있다고 알립니다.",
          "제한: 패키지는 x86_64 전용이고 Flatpak은 아직 없으며, Parakeet은 한국어·중국어·일본어·아랍어를 지원하지 않아 Whisper가 필요합니다.",
          "대안: [Handy](/ko/power-local-llm/handy-review), [Whispering](/ko/power-local-llm/whispering-review), [Vocalinux](/ko/power-local-llm/vocalinux-review)."
        ],
        note: "출처 확인일: 2027년 1월 1일."
      },
      overview: {
        id: "what-is-tuxtalk",
        title: "TuxTalk이란?",
        content: [
          "**TuxTalk은 Linux용 받아쓰기 앱으로, 공식 사이트에 따르면 계정이나 클라우드 없이 내 컴퓨터에서 오프라인으로 동작합니다.** F8을 누른 채 말하고 떼면 입력되고, 긴 글에는 F9를 눌러 시작하고 다시 눌러 멈추며, F9를 두 번 누르면 핸즈프리 모드가 됩니다. 오디오와 영상 파일도 받아쓸 수 있고, 설정에는 이름과 부품 번호를 위한 단어 목록이 있습니다.",
          "코드는 MIT 라이선스로 GitHub의 [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)에 공개되어 있고 사이트는 [tuxtalk.app](https://tuxtalk.app)입니다. 소개 페이지에는 Ron Brand가 나오는데, 본인은 캠퍼 밴을 만드는 일을 하며 프로그래머는 아니라고 밝힙니다. 음성 제어, 음성 편집, 화면에 단어 표시는 Labs 기능으로 분류되며 켜기 전까지 꺼져 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**TuxTalk은 GitHub Releases에서 내려받거나 저장소에서 설치하며, 모든 패키지가 같은 앱입니다.**"
        ],
        columns: [
          "방법",
          "입수 방법"
        ],
        rows: [
          {
            "방법": "모든 Linux(x86-64)",
            "입수 방법": "[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)"
          },
          {
            "방법": "Ubuntu, Mint, Debian",
            "입수 방법": "[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)"
          },
          {
            "방법": "Fedora, RHEL, openSUSE",
            "입수 방법": "[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm) 또는 Fedora의 dnf 저장소"
          },
          {
            "방법": "Arch",
            "입수 방법": "AUR 패키지 tuxtalk-appimage 또는 소스에서 빌드하는 tuxtalk"
          },
          {
            "방법": "웹사이트",
            "입수 방법": "[tuxtalk.app](https://tuxtalk.app)"
          },
          {
            "방법": "개인정보 페이지",
            "입수 방법": "[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)"
          },
          {
            "방법": "소스 코드",
            "입수 방법": "[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)"
          }
        ],
        note: "안정 버전 0.29.0은 GitHub 릴리스 페이지 기준 2026년 12월 22일에 공개되었습니다. 2026년 12월 27일에 테스트 빌드 0.30.0b1(AppImage 전용)이 나왔고, 개발자는 0.30을 1월 4일경으로 예상합니다. 0.29.0의 AppImage는 약 133MB, .deb와 .rpm은 약 146MB이며 음성 모델은 따로 내려받습니다. TuxTalk는 무료입니다."
      },
      setup: {
        id: "setup",
        title: "TuxTalk 설치하기",
        content: "**패키지 하나와 관리자 비밀번호 입력 한 번이면 설치가 끝납니다.**",
        numberedItems: [
          "[설치 페이지](https://tuxtalk.app/install.html)에서 패키지를 고릅니다. AppImage는 chmod +x TuxTalk-v*.AppImage 후 ./TuxTalk-v*.AppImage, .deb는 sudo apt install ./tuxtalk_*_amd64.deb, Arch는 yay -S tuxtalk-appimage를 실행합니다.",
          "TuxTalk를 실행하고 단축키 도우미와 입력 권한을 위해 관리자 비밀번호를 한 번 입력합니다.",
          "초기 설정이 컴퓨터와 사용 언어에 맞는 음성 모델을 고르게 하고, 한국어를 쓴다면 Whisper인지 확인합니다.",
          "아무 앱이나 클릭하고 F8을 누른 채 말한 뒤 뗍니다.",
          "말로 고치기를 쓰려면 Preferences의 Text에서 AI를 켭니다. 모델은 한 번만 내려받습니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 및 시스템 요구 사항",
        content: [
          "**README가 제시하는 조건은 Wayland 또는 X11의 Linux 데스크톱, 작동하는 마이크, 처음 실행할 때의 관리자 비밀번호이며, 그래픽 카드는 선택 사항입니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처의 설명": "Wayland 또는 X11의 Linux. GNOME, KDE Plasma, COSMIC, Sway, Hyprland, Cinnamon 등이 언급되며 64비트 PC 전용"
          },
          {
            "항목": "권한",
            "출처의 설명": "단축키 도우미와 입력 권한을 위해 처음 실행할 때 관리자 비밀번호 한 번"
          },
          {
            "항목": "오디오",
            "출처의 설명": "작동하는 마이크"
          },
          {
            "항목": "그래픽 카드",
            "출처의 설명": "선택 사항: Vulkan을 통한 NVIDIA, AMD, Intel, 또는 NVIDIA에서 Whisper 모델용 CUDA"
          },
          {
            "항목": "선택 사항인 AI 교정",
            "출처의 설명": "켜져 있을 때 메모리 약 3GB(12GB 미만 컴퓨터에서 선택되는 더 작은 모델은 약 1.5GB)"
          },
          {
            "항목": "속도",
            "출처의 설명": "제작자 측정으로 음성 1분당 프로세서에서 약 2초, RTX 4070 Super에서 0.2초"
          }
        ],
        note: "받아쓰기 자체에 필요한 최소 RAM이나 프로세서는 공개되어 있지 않아 내 컴퓨터에서의 속도는 알 수 없습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델",
        content: "**음성 인식은 모두 로컬에서 이루어지며 모델을 고를 수 있습니다.**",
        items: [
          "**Parakeet**(기본): 영어와 유럽 24개 언어. 개발자에 따르면 일반 CPU에서도 빠르지만 한국어는 지원하지 않습니다.",
          "**Whisper**: Tiny부터 Large-v3까지 99개 언어로, 한국어·중국어·일본어·아랍어를 포함합니다.",
          "**정정 AI**(선택): Qwen3.5-4B, 다운로드 약 2.8GB, 사용 중 메모리 약 3GB. 메모리 12GB 미만 컴퓨터는 Qwen2.5-1.5B(약 1.1GB, 메모리 약 1.5GB)를 쓰며, 개발자에 따르면 다시 쓰기에서 실수가 더 많습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**짧은 메시지:** F8을 누른 채 말하고 떼면 입력됩니다. 영어 명령 “press enter”로 바로 보낼 수도 있습니다.",
          "**긴 글:** F9로 시작하고 멈춥니다. 두 번 누르면 손을 떼고 받아쓰며 조용해지면 멈춥니다.",
          "**주소:** “at”과 “dot”을 말하면 이메일 주소로 씁니다.",
          "**녹음 파일:** “Transcribe a File”은 MP3, M4A, WAV, MP4, MKV를 텍스트나 자막으로 바꿉니다. 개발자에 따르면 자막 시간은 1~2초 어긋날 수 있습니다.",
          "**다른 창에 입력된 경우:** Ctrl+Alt+P로 마지막 받아쓰기를 다시 입력합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 기능은 공식 사이트와 README의 설명입니다.**"
        ],
        items: [
          "**키.** 누른 채 말하는 F8, 긴 글을 위해 눌러서 시작·정지하는 F9(두 번 누르면 핸즈프리), 환경설정에서 고를 수 있는 다른 키.",
          "**모델.** 기본은 영어와 다른 유럽 24개 언어를 위한 Parakeet이고, 다른 언어에는 Tiny부터 Large-v3까지의 Whisper를 씁니다. 처음 실행할 때 컴퓨터에 맞는 구성이 선택됩니다.",
          "**내 단어와 스니펫.** 이름과 부품 번호를 위한 단어 목록, “fix that word” 명령, 텍스트 단축 입력.",
          "**파일 받아쓰기.** 오디오와 영상 파일을 텍스트나 자막으로 변환합니다. 제작자는 자막 타이밍이 1~2초 어긋날 수 있다고 말합니다.",
          "**선택 사항인 로컬 AI.** “no wait” 같은 말 바꿈을 교정하는 약 2.8GB 모델로, 켜기 전까지 꺼져 있습니다.",
          "**Labs.** 음성 편집, 앱과 창의 음성 제어, 음성 클릭, 마우스 격자. 기본은 꺼짐이며 제작자는 아직 완성되지 않았다고 설명합니다.",
          "**다른 언어의 음성 명령.** 독일어 음성 명령이 있고, 스페인어와 프랑스어는 첫 시도로 설명됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**개인정보 페이지에 따르면 음성 모델은 내 컴퓨터에서 실행되고, 음성과 텍스트는 어디에도 전송되지 않으며, 계정도 클라우드도 없습니다.** 최근 받아쓰기는 메모리에만 남고, 켜지 않는 한 로그에 말한 내용이 기록되지 않습니다. 문장에 자연스럽게 넣기 위해 TuxTalk는 입력 중인 앱의 커서 주변 몇 글자를 읽으며, 페이지에 따르면 메모리에만 보관합니다.",
          "TuxTalk는 모델(Parakeet은 자체 GitHub 릴리스, Whisper와 선택형 AI 모델은 Hugging Face)과 그래픽 엔진을 내려받을 때, 그리고 하루 한 번 새 버전을 GitHub에 확인할 때 인터넷에 접속합니다(끌 수 있습니다). Wayland에서는 기본적으로 클립보드를 통해 붙여 넣으며, “Keystroke Typing (No Clipboard)”로 피할 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 생기는 문제와 해결",
        items: [
          "**단축키가 전혀 안 됨:** Preferences, System, Show system check에서 “Fix Typing Permissions”를 누릅니다(README).",
          "**단축키가 반응하지 않음:** 다른 앱이 F8이나 F9를 쓸 수 있으니 다른 키를 고릅니다(README).",
          "**느린 컴퓨터에서 글자 누락:** ~/.config/tuxtalk/config.toml에 key_delay = 6 이상을 추가하고 다시 시작합니다(README).",
          "**AppImage가 실행되지 않음:** fuse3 패키지를 설치합니다(설치 페이지).",
          "**사용자 신고:** Arch의 마이크 오류 “Error opening InputStream”([이슈 84](https://github.com/ronb1964/TuxTalk/issues/84))은 2027년 1월 1일 현재 열려 있습니다. 0.30 테스트 빌드 노트는 이런 환경에서 다른 프로그램이 녹음해도 받아쓰기가 끊기지 않는다고 적고 있습니다.",
          "**사용자 신고:** 시스템 시계를 뒤로 돌리면 최대 한 시간 동안 단축키가 작동하지 않을 수 있습니다([이슈 99](https://github.com/ronb1964/TuxTalk/issues/99), 2027년 1월 1일 현재 열림)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**Linux 데스크톱 사용자**로, Wayland나 X11에서 누르고 말하는 키가 있는 무료 오프라인 받아쓰기를 원하는 분.",
          "**메시지나 메모를 많이 쓰는 분**으로, 어떤 앱에든 텍스트를 입력하고 이름용 단어 목록을 쓰고 싶은 분.",
          "**그래픽 카드가 있든 없든** 쓰고 싶은 분. 제작자에 따르면 Parakeet은 프로세서에서도 빠릅니다."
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
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "세 운영체제에서 단축키로 로컬 Whisper나 Parakeet 변환 결과를 붙여넣는 데스크톱 앱"
          },
          {
            "앱": "[Whispering](/ko/power-local-llm/whispering-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "로컬 모델 또는 클라우드 음성 인식을 쓸 수 있는 오픈소스 받아쓰기 앱"
          },
          {
            "앱": "[Vocalinux](/ko/power-local-llm/vocalinux-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "whisper.cpp, VOSK, Parakeet 등 여러 엔진을 쓰는 Linux 받아쓰기"
          }
        ],
        note: "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "TuxTalk는 인터넷 없이 작동합니까?",
            a: "네. 개인정보 페이지에 따르면 음성 모델을 내려받은 뒤에는 오프라인으로 받아쓸 수 있습니다. 모델 다운로드와 매일의 업데이트 확인에는 연결이 필요합니다."
          },
          {
            q: "왜 관리자 비밀번호를 요구합니까?",
            a: "설치 페이지에 따르면 어느 앱에서나 누르고 말하기가 되도록 키보드를 읽는 작은 시스템 서비스(단축키 도우미)를 설정하고, 다른 앱에 입력할 수 있게 하기 위해서입니다."
          },
          {
            q: "그래픽카드가 필요합니까?",
            a: "아닙니다. 개발자에 따르면 Parakeet은 개발자의 CPU에서 음성 1분당 약 2초, RTX 4070 Super에서는 0.2초입니다."
          },
          {
            q: "TuxTalk는 한국어를 지원합니까?",
            a: "README에 따르면 Parakeet은 한국어를 지원하지 않으며, 한국어를 포함한 99개 언어의 Whisper를 사용해야 합니다."
          },
          {
            q: "TuxTalk 최신 버전은 무엇입니까?",
            a: "안정 버전은 2026년 12월 22일의 [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0)이며, 테스트 빌드 v0.30.0b1은 2026년 12월 27일에 공개되었습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Linux에서 말을 바꿔도 알아서 고쳐 주는 무료 오프라인 받아쓰기를 원한다면 TuxTalk는 써 볼 만합니다. 설치 전에 키보드 서비스를 위해 관리자 비밀번호가 한 번 필요하고, x86_64만 지원하며 Flatpak이 아직 없다는 점을 확인하십시오. 개인정보 페이지를 읽은 뒤 민감하지 않은 글로 시험해 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[TuxTalk 공식 사이트](https://tuxtalk.app) — 제품 개요와 패키지.",
          "[TuxTalk 설치 페이지](https://tuxtalk.app/install.html) — 패키지, 첫 실행 권한, 제거 방법.",
          "[TuxTalk 개인정보 페이지](https://tuxtalk.app/privacy.html) — 데이터 흐름, 다운로드, 키보드 서비스.",
          "[GitHub의 TuxTalk](https://github.com/ronb1964/TuxTalk) — README, MIT 라이선스, 릴리스, 열린 이슈.",
          "[TuxTalk 소개 페이지](https://tuxtalk.app/about.html) — 만든 사람."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Handy 리뷰](/ko/power-local-llm/handy-review) — Mac, Windows, Linux용 무료 받아쓰기 앱.",
          "[Whispering 리뷰](/ko/power-local-llm/whispering-review) — 로컬 또는 클라우드 음성 인식을 쓰는 오픈소스 받아쓰기 앱.",
          "[Vocalinux 리뷰](/ko/power-local-llm/vocalinux-review) — 여러 로컬 엔진을 쓰는 Linux 받아쓰기 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
