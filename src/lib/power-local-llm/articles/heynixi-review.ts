// HeyNixi Review: free voice assistant and dictation for Windows, Mac and Linux beta (Blackwood Research Inc.)
// Slug: heynixi-review
// Companion to: voiceink-review, open-wispr-review, weesper-neon-flow-review, superwhisper-review
// Sources (read 2026-12-28, no hands-on testing): heynixi.app (home, privacy updated 2026-11-26, blog posts, voice-assistant-windows),
// GitHub releases of xbrxr03/heynixi-releases (v0.6.4, later v0.7.0, notes and assets), maker email 2026-12-28. Fact file: docs/name-search-facts/heynixi.md.
// 2027-01-01: updated for release v0.7.0 (31 December 2026, adds Linux); site and privacy page (updated 2026-12-28) re-read. The maker has not reviewed the 0.7.0 text.
// Closed source per the maker's email; licence agreement at https://heynixi.app/eula (read 2026-12-30).
// 2026-12-30: maker reply (Abrar Habib) applied: Mac download IS offered on heynixi.app (Download for Mac on a Mac; on Windows Download, then "Need it for a Mac?"),
// EULA exists, daily check-in cannot be turned off and neither installer is signed (both confirmed), fromTheMaker added (9 locales); founder-reviewed (owner instruction).
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://heynixi.app",
    nugget: {
      angle: "dictation and voice control with speech recognition on your computer",
      fact: "The 0.7 release notes list dictation with no word limit, clicking, typing and scrolling by voice, and say speech becomes text on your own computer.",
      sourceUrl: "https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "HeyNixi Review: Free Voice Typing and Voice Commands",
    seoTitle: "HeyNixi Review: Free Voice Typing and Voice Commands",
    intro: "HeyNixi (written Nixi on its own site) is a free voice assistant and dictation tool from Blackwood Research Inc. for Windows, Mac and Linux, in beta. Version [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), published on 31 December 2026, adds clicking, typing and scrolling by voice. This review is based on the maker's website, privacy policy, licence agreement, release notes and emails from the maker, read up to 1 January 2027; the maker reviewed an earlier version of it on 30 December 2026.",
    metaDescription: "HeyNixi is a free voice assistant for Windows, Mac and Linux (beta): dictate into any app with one key, or click, type and scroll by voice.",
    twitterDescription: "HeyNixi is a free voice assistant for Windows, Mac and Linux (beta): dictate into any app with one key, or click, type and scroll by voice.",
    audience: "People who want to dictate into other apps and control a Windows, Mac or Linux computer by voice, and want to check what runs locally, what is free and what the beta installer asks of them.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HeyNixi review",
    targetKeywords: [
      "heynixi review",
      "heynixi download",
      "heynixi mac",
      "heynixi privacy",
      "nixi voice assistant",
      "heynixi vs superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HeyNixi lets you dictate into the active app and, since version 0.7, click, type and scroll by voice.** The maker says speech recognition runs on your computer. It is a free beta for Windows, Mac and Linux.",
    quickAnswerTop: {
      en: {
        question: "Is HeyNixi free?",
        answer: "Yes, according to the maker: dictation has no word limit and everything in the free version stays free. A future subscription may add features or computing power.",
        bullets: [
          "Hold Right Alt (Right Option on a Mac), speak, and the text is typed into the focused field.",
          "Version 0.7 adds clicking, typing and scrolling by voice.",
          "Closed source, per the maker's email."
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
        label: "Before You Install HeyNixi",
        anchor: "before-you-install"
      },
      {
        label: "What Is HeyNixi?",
        anchor: "what-is-heynixi"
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
        label: "How to Set Up HeyNixi",
        anchor: "setup"
      },
      {
        label: "Features the Maker Lists",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
        label: "From the Maker",
        anchor: "from-the-maker"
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
            text: "HeyNixi is a proprietary, free beta voice assistant that does dictation and voice commands, with speech recognition and a built-in AI model running on your computer."
          },
          {
            type: "plain-terms",
            text: "You hold a key and talk; the app types your words or carries out a simple command such as opening an app or setting a timer."
          }
        ],
        items: [
          "Version: 0.7.0, published on GitHub on 31 December 2026.",
          "Price: free, with no paid plan found on the maker's pages.",
          "Maker: Blackwood Research Inc., based in Toronto, Canada, according to the maker's email.",
          "Platforms: Windows 10 or 11, Apple silicon Macs and Ubuntu 24.04, all in beta."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on published pages and maker emails; PromptQuorum has not hands-on tested HeyNixi."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install HeyNixi",
        content: "**Check the unsigned installers, the daily check-in and the closed-source licence first.**",
        items: [
          "Download: [heynixi.app](https://heynixi.app/) offers Windows, Mac and Linux builds, and the [v0.7.0 release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) lists all three files; the website asks for your email before a download.",
          "The installers are not code-signed, as the release notes say, so Windows and macOS show warnings, and Windows Smart App Control may block the installer completely.",
          "A once-a-day check-in sends the version and system; the [privacy page](https://heynixi.app/privacy) lists no setting to turn it off, and the maker confirmed this by email.",
          "The app is closed source, and the maker publishes a [licence agreement](https://heynixi.app/eula).",
          "Alternatives: [VoiceInk](/power-local-llm/voiceink-review), [Open Wispr](/power-local-llm/open-wispr-review) or [Weesper Neon Flow](/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-heynixi",
        title: "What Is HeyNixi?",
        content: [
          "**HeyNixi is a voice layer for your desktop that sits at the top of the screen.** The [maker's site](https://heynixi.app/) describes dictating into any focused text field, a drafting mode, and commands to open apps and websites, set timers and reminders, keep a list, find files and control music and volume.",
          "The site calls the product Nixi and cautions that some apps and some requests are beyond it. On Windows, version 0.7 can work through a whole job step by step in the window you have open."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**All three builds are offered on the maker's website and in its GitHub releases.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[heynixi.app](https://heynixi.app/)"
          },
          {
            Option: "Windows",
            "How to get it": "Download on [heynixi.app](https://heynixi.app/) (email asked first), or heynixi-windows-setup.exe from the [GitHub release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            Option: "Mac (Apple silicon)",
            "How to get it": "Download for Mac on [heynixi.app](https://heynixi.app/), or heynixi-mac.dmg from the same [GitHub release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            Option: "Linux (Ubuntu 24.04)",
            "How to get it": "heynixi-linux.deb from the [GitHub release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), installed with apt"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[heynixi.app privacy](https://heynixi.app/privacy)"
          },
          {
            Option: "Licence agreement",
            "How to get it": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            Option: "Price",
            "How to get it": "Free"
          }
        ],
        note: "On Windows click More info, then Run anyway; on Mac open System Settings, Privacy & Security, then Open Anyway. SHA-256 checksums are published in the release notes."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**Figures come from the home page and the 0.7 release notes.**"
        ],
        columns: [
          "Item",
          "What the maker says"
        ],
        rows: [
          {
            Item: "Windows",
            "What the maker says": "64-bit Windows 10 or 11 and a microphone"
          },
          {
            Item: "Mac",
            "What the maker says": "Apple silicon (M1 or later)"
          },
          {
            Item: "Linux",
            "What the maker says": "Ubuntu 24.04, 64-bit, signed in with Ubuntu on Xorg"
          },
          {
            Item: "Disk and memory",
            "What the maker says": "At least 4 GB free; 8 GB of memory suggested, 16 GB with many apps; a graphics card only speeds up the optional brain model"
          },
          {
            Item: "Internet",
            "What the maker says": "Core features work offline after setup; web search, updates and optional model downloads need it"
          }
        ],
        note: "By release file size the downloads are about 655 MB for Windows, 1.6 GB for Mac and 1.5 GB for Linux.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "How to Set Up HeyNixi",
        content: [
          "**The steps follow the 0.7 release notes.**"
        ],
        numberedItems: [
          "Download the file for your system from [heynixi.app](https://heynixi.app/) or the [v0.7.0 release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) and compare its SHA-256 checksum.",
          "Windows: run the installer, then More info and Run anyway if warned. Mac: drag heynixi into Applications, then allow it with Open Anyway.",
          "Linux: run `sudo apt install ./heynixi-linux.deb`, log out and choose Ubuntu on Xorg at the login screen.",
          "Allow the microphone, hold Right Alt (Right Option on a Mac) and speak into any text field.",
          "For questions and writing, pick a brain model in the settings."
        ]
      },
      features: {
        id: "key-features",
        title: "Features the Maker Lists",
        content: [
          "**From the maker's website and the 0.7 release notes; some features are on Windows first.**"
        ],
        items: [
          "**Dictation.** Hold Right Alt (Right Option on a Mac), speak, and the text is typed into the focused field; the maker says dictation is free with no word limit.",
          "**Control by voice.** Click, type and scroll in the open app, or, on Windows, hand over a whole job. It asks before pressing a Pay, Buy or Book now button, but sends or deletes when you tell it to.",
          "**Voice commands.** Open apps and websites, set timers and reminders, keep a list, find files and control music and volume.",
          "**Explain this.** Ask about what is on your screen.",
          "**Meeting notes and interview help (beta).** Notes are written on your computer; tell everyone before you start.",
          "**Extras.** 17 skills with their own switches, Home Assistant (beta) and \"Undo that\"."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Speech.** Dictation runs on your computer; an optional Whisper download adds languages.",
          "**Brain by graphics memory.** The site suggests Qwen3.5 0.8B up to 4 GB, Qwen3.5 2B for 6 to 10 GB and Bonsai 27B from 11 GB.",
          "**Mac.** For Macs from 16 GB of memory up, the site names Bonsai 27B as the usual pick.",
          "**Own server.** You can connect your own local model server."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Dictate.** Hold Right Alt (Right Option on a Mac) and speak an email or note into the focused field.",
          "**Control an app.** Say \"click File\", \"type hello there\" or \"scroll down\".",
          "**Ask about the screen.** Say \"explain this\".",
          "**Wake it hands-free.** Say \"Hey Nixi\"; you can turn that off in the settings."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting answers without a brain model.** Commands and dictation work without one; questions and writing need it.",
          "**Stopping at the Windows or Mac warning.** The builds are unsigned; check the checksum before you allow them.",
          "**Using Wayland on Linux.** For now Nixi needs the Ubuntu on Xorg session.",
          "**Missing permissions after a Mac update.** Allow the microphone and Accessibility again."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The maker says the app never uploads your audio, transcripts, screenshots or history to Nixi, per the [heynixi.app/privacy](https://heynixi.app/privacy) page updated 28 December 2026.** Speech recognition runs on your computer. If you choose an online brain such as ChatGPT or Claude, it receives your request and conversation, and can receive what Nixi knows, files and screen content.",
          "The daily check-in sends the version, system and whether it is the first check of the day, month or ever, with no ID. Crash reports are sent only if you choose. Web search (DuckDuckGo with fallbacks) can be switched off under Settings > Brain > Powers, and lyrics lookup through LRCLIB, on by default, under Settings > Notch."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Windows, Mac or Linux users who want free dictation and voice control** and accept a beta.",
          "**People who prefer speech recognition on their own computer** and are comfortable with an unsigned-installer warning.",
          "**Not for those who need source code or a signed installer.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        content: [
          "**Other dictation apps differ mainly in platforms, licence and how you pay.**"
        ],
        columns: [
          "App",
          "Price model",
          "Platforms",
          "Key difference"
        ],
        rows: [
          {
            App: "[VoiceInk](/power-local-llm/voiceink-review)",
            "Price model": "Paid, one time",
            Platforms: "macOS, iOS",
            "Key difference": "Published source code and local speech models"
          },
          {
            App: "[Open Wispr](/power-local-llm/open-wispr-review)",
            "Price model": "Free",
            Platforms: "macOS",
            "Key difference": "MIT-licensed, transcribes on the Mac"
          },
          {
            App: "[Weesper Neon Flow](/power-local-llm/weesper-neon-flow-review)",
            "Price model": "15-day trial, then paid or limited free plan",
            Platforms: "macOS, Windows",
            "Key difference": "The maker says recognition runs on your computer"
          },
          {
            App: "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Price model": "Freemium",
            Platforms: "macOS, Windows, Linux, iOS, Android",
            "Key difference": "Model choice, with an on-device option"
          }
        ],
        note: "Check each project page for current terms.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "From the Maker",
        content: [
          "Abrar Habib of Blackwood Research replied to this review with two corrections, both applied: [heynixi.app](https://heynixi.app/) does offer the Mac download, and a [licence agreement](https://heynixi.app/eula) is published (the app stays closed source). The maker also confirmed that the daily check-in cannot be turned off and that neither installer is signed yet. The note below is the maker's own words, not PromptQuorum's independent assessment. Version 0.7.0, announced as next in the note, was published on 31 December 2026.",
          "“I've been trying to build a real-life JARVIS since the start of 2026, one that runs fully on your own computer. Lots of people are making small AI models smarter. I wanted to build the face for them, something even my mom and dad can easily use. So I built HeyNixi: you talk, and it types for you, opens your apps and finds your files. It took months of work, on my own. The first public version came out on October 18, and I've put out 13 so far. A lot of the fixes came from people telling me what broke.”",
          "“Next is version 0.7, with meeting notes, better control of your apps by voice, and a first Linux version. After that I want every button and setting to work by voice. For 1.0 I plan to have signed installers, and personalities and voices to choose from.”"
        ],
        note: "— Abrar Habib, maker of HeyNixi"
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Why does Windows warn me when I run the installer?",
            a: "The installer is not code-signed. The release notes say to choose More info, then Run anyway; compare the SHA-256 checksum first. Smart App Control may block it completely."
          },
          {
            q: "Can I turn off the daily check-in?",
            a: "The privacy page describes it as always on and the maker confirmed by email that it cannot be turned off. It sends the version and system, with no ID."
          },
          {
            q: "Which AI model does it use?",
            a: "Dictation and commands need none. For questions and writing you can use a model HeyNixi downloads, your own local server or, for the agent on Windows, an online account; with an online brain, your requests go to that service."
          },
          {
            q: "Which languages does it understand?",
            a: "The site lists dictation in 25 languages, or 49 including Hindi with the optional Whisper download. Common commands also work in German, French, Spanish, Portuguese and Italian, and some in further languages."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "HeyNixi suits people who want free dictation and voice control on Windows, Mac or Linux, with speech recognition on their own computer according to the maker. Expect beta behaviour and unsigned installers; if you need open source or a signed installer, look at the alternatives."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[HeyNixi website](https://heynixi.app/), read 1 January 2027, and its [blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc), read 1 January 2027.",
          "[Privacy policy](https://heynixi.app/privacy), updated 28 December 2026.",
          "[GitHub release 0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), notes and assets, 31 December 2026.",
          "Emails from the maker, 28 and 30 December 2026: closed source, Blackwood Research, Toronto, corrections and maker notes.",
          "[Licence agreement](https://heynixi.app/eula), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[VoiceInk Review](/power-local-llm/voiceink-review)",
          "[Weesper Neon Flow Review](/power-local-llm/weesper-neon-flow-review)",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "HeyNixi Review: Free Voice Typing and Voice Commands",
      description: "HeyNixi is a free voice assistant for Windows, Mac and Linux (beta): dictate into any app with one key, or click, type and scroll by voice.",
      url: "https://www.promptquorum.com/power-local-llm/heynixi-review",
      inLanguage: "en",
      datePublished: "2026-12-28",
      dateModified: "2026-12-30",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Expert",
      audience: {
        "@type": "Audience",
        audienceType: "People choosing a voice assistant and dictation app for Windows, Mac and Linux"
      },
      about: [
        {
          "@type": "Thing",
          name: "HeyNixi"
        },
        {
          "@type": "Thing",
          name: "Dictation software"
        },
        {
          "@type": "Thing",
          name: "Voice assistant"
        },
        {
          "@type": "Thing",
          name: "Blackwood Research Inc."
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/heynixi-review"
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
          name: "HeyNixi Review",
          item: "https://www.promptquorum.com/power-local-llm/heynixi-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "HeyNixi Rezension: Kostenlos diktieren und Befehle geben",
    seoTitle: "HeyNixi Rezension: Kostenlos diktieren und Befehle geben",
    intro: "HeyNixi (auf der eigenen Website Nixi) ist ein kostenloser Sprachassistent mit Diktierfunktion von Blackwood Research Inc. für Windows, Mac und Linux, in der Beta. Version [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) vom 31. Dezember 2026 bringt Klicken, Tippen und Scrollen per Sprache. Grundlage sind Website, Datenschutzerklärung, Lizenzvereinbarung, Versionshinweise und E-Mails des Herstellers, gelesen bis zum 1. Januar 2027; eine frühere Fassung hat der Hersteller am 30. Dezember 2026 geprüft.",
    metaDescription: "HeyNixi ist ein kostenloser Sprachassistent für Windows, Mac und Linux (Beta): mit einer Taste diktieren oder per Sprache klicken und scrollen.",
    twitterDescription: "HeyNixi ist ein kostenloser Sprachassistent für Windows, Mac und Linux (Beta): mit einer Taste diktieren oder per Sprache klicken und scrollen.",
    audience: "Menschen, die in andere Apps diktieren und Windows, Mac oder Linux per Sprache steuern möchten und vorher klären wollen, was lokal läuft, was kostenlos ist und was der Beta-Installer verlangt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HeyNixi Test",
    targetKeywords: [
      "heynixi test",
      "heynixi download",
      "heynixi mac",
      "heynixi datenschutz",
      "nixi sprachassistent",
      "heynixi vs superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit HeyNixi diktieren Sie in die aktive App; seit Version 0.7 können Sie auch per Sprache klicken, tippen und scrollen.** Laut Hersteller läuft die Spracherkennung auf Ihrem Rechner. Es ist eine kostenlose Beta für Windows, Mac und Linux.",
    quickAnswerTop: {
      de: {
        question: "Ist HeyNixi kostenlos?",
        answer: "Ja, laut Hersteller: Diktieren ist ohne Wortlimit, und alles aus der kostenlosen Version bleibt kostenlos. Ein künftiges Abo könnte Funktionen oder Rechenleistung ergänzen.",
        bullets: [
          "Rechte Alt-Taste (Mac: rechte Wahltaste) halten, sprechen, und der Text erscheint im aktiven Feld.",
          "Version 0.7 ergänzt Klicken, Tippen und Scrollen per Sprache.",
          "Nicht quelloffen, laut E-Mail des Herstellers."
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
        label: "Vor der Installation von HeyNixi",
        anchor: "before-you-install"
      },
      {
        label: "Was ist HeyNixi?",
        anchor: "what-is-heynixi"
      },
      {
        label: "Download",
        anchor: "get-it"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "HeyNixi einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen laut Hersteller",
        anchor: "key-features"
      },
      {
        label: "Lokale Modelle",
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives"
      },
      {
        label: "Vom Hersteller",
        anchor: "from-the-maker"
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
            text: "HeyNixi ist ein proprietärer, kostenloser Beta-Sprachassistent für Diktat und Sprachbefehle, bei dem Spracherkennung und ein eingebautes KI-Modell auf Ihrem Rechner laufen."
          },
          {
            type: "plain-terms",
            text: "Sie halten eine Taste und sprechen; die App tippt Ihre Worte oder führt einen einfachen Befehl aus, etwa eine App öffnen oder einen Timer stellen."
          }
        ],
        items: [
          "Version: 0.7.0, am 31. Dezember 2026 auf GitHub veröffentlicht.",
          "Preis: kostenlos, auf den Seiten des Herstellers wurde kein Bezahlplan gefunden.",
          "Hersteller: Blackwood Research Inc. mit Sitz in Toronto, Kanada, laut E-Mail des Herstellers.",
          "Plattformen: Windows 10 oder 11, Macs mit Apple-Chip und Ubuntu 24.04, alle in der Beta."
        ],
        callouts: [
          {
            type: "note",
            text: "Beruht auf veröffentlichten Seiten und E-Mails des Herstellers; PromptQuorum hat HeyNixi nicht selbst ausprobiert."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von HeyNixi",
        content: "**Klären Sie zuerst die unsignierten Installer, die tägliche Rückmeldung und die Closed-Source-Lizenz.**",
        items: [
          "Download: [heynixi.app](https://heynixi.app/) bietet Builds für Windows, Mac und Linux, das [Release v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) listet alle drei Dateien; vor dem Download fragt die Website nach Ihrer E-Mail-Adresse.",
          "Die Installer sind laut Versionshinweisen nicht signiert, daher warnen Windows und macOS; Smart App Control unter Windows kann den Installer ganz blockieren.",
          "Einmal täglich werden Version und System gemeldet; die [Datenschutzerklärung](https://heynixi.app/privacy) nennt keinen Schalter dafür, und der Hersteller hat das per E-Mail bestätigt.",
          "Die App ist Closed Source, und der Hersteller veröffentlicht eine [Lizenzvereinbarung](https://heynixi.app/eula).",
          "Alternativen: [VoiceInk](/de/power-local-llm/voiceink-review), [Open Wispr](/de/power-local-llm/open-wispr-review) oder [Weesper Neon Flow](/de/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "Stand: 1. Januar 2027."
      },
      overview: {
        id: "what-is-heynixi",
        title: "Was ist HeyNixi?",
        content: [
          "**HeyNixi ist eine Sprachschicht für den Desktop, die am oberen Bildschirmrand sitzt.** Die [Website des Herstellers](https://heynixi.app/) beschreibt das Diktieren in jedes aktive Textfeld, einen Entwurfsmodus und Befehle, um Apps und Websites zu öffnen, Timer und Erinnerungen zu stellen, eine Liste zu führen, Dateien zu finden und Musik und Lautstärke zu steuern.",
          "Die Website nennt das Produkt Nixi und sagt, es könne nicht jede App bedienen oder jede Anfrage verstehen. Unter Windows kann Version 0.7 eine ganze Aufgabe Schritt für Schritt im geöffneten Fenster abarbeiten."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download",
        content: [
          "**Alle drei Builds gibt es auf der Website des Herstellers und in seinen GitHub-Releases.**"
        ],
        columns: [
          "Option",
          "So geht es"
        ],
        rows: [
          {
            Option: "Website",
            "So geht es": "[heynixi.app](https://heynixi.app/)"
          },
          {
            Option: "Windows",
            "So geht es": "Download auf [heynixi.app](https://heynixi.app/) (zuerst E-Mail-Abfrage) oder heynixi-windows-setup.exe aus dem [GitHub-Release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            Option: "Mac (Apple-Chip)",
            "So geht es": "Download for Mac auf [heynixi.app](https://heynixi.app/) oder heynixi-mac.dmg aus demselben [GitHub-Release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            Option: "Linux (Ubuntu 24.04)",
            "So geht es": "heynixi-linux.deb aus dem [GitHub-Release](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), Installation mit apt"
          },
          {
            Option: "Datenschutzerklärung",
            "So geht es": "[heynixi.app Datenschutz](https://heynixi.app/privacy)"
          },
          {
            Option: "Lizenzvereinbarung",
            "So geht es": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            Option: "Preis",
            "So geht es": "Kostenlos"
          }
        ],
        note: "Unter Windows „More info“ und dann „Run anyway“ wählen; auf dem Mac Systemeinstellungen, Datenschutz & Sicherheit, dann „Trotzdem öffnen“. SHA-256-Prüfsummen stehen in den Versionshinweisen."
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        content: [
          "**Die Angaben stammen von der Startseite und aus den Versionshinweisen zu 0.7.**"
        ],
        columns: [
          "Punkt",
          "Angabe des Herstellers"
        ],
        rows: [
          {
            Punkt: "Windows",
            "Angabe des Herstellers": "64-Bit-Windows 10 oder 11 und ein Mikrofon"
          },
          {
            Punkt: "Mac",
            "Angabe des Herstellers": "Apple-Chip (M1 oder neuer)"
          },
          {
            Punkt: "Linux",
            "Angabe des Herstellers": "Ubuntu 24.04, 64 Bit, Anmeldung mit „Ubuntu on Xorg“"
          },
          {
            Punkt: "Speicher und RAM",
            "Angabe des Herstellers": "Mindestens 4 GB frei; 8 GB RAM empfohlen, 16 GB bei vielen Apps; eine Grafikkarte beschleunigt nur das optionale Sprachmodell"
          },
          {
            Punkt: "Internet",
            "Angabe des Herstellers": "Kernfunktionen laufen nach der Einrichtung offline; Websuche, Updates und optionale Modell-Downloads brauchen es"
          }
        ],
        note: "Laut Dateigröße im Release sind die Downloads etwa 655 MB (Windows), 1,6 GB (Mac) und 1,5 GB (Linux) groß.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "HeyNixi einrichten",
        content: [
          "**Die Schritte folgen den Versionshinweisen zu 0.7.**"
        ],
        numberedItems: [
          "Laden Sie die Datei für Ihr System von [heynixi.app](https://heynixi.app/) oder aus dem [Release v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) und vergleichen Sie die SHA-256-Prüfsumme.",
          "Windows: Installer starten, bei Warnung „More info“ und „Run anyway“. Mac: heynixi in „Programme“ ziehen und mit „Trotzdem öffnen“ erlauben.",
          "Linux: `sudo apt install ./heynixi-linux.deb` ausführen, abmelden und am Anmeldebildschirm „Ubuntu on Xorg“ wählen.",
          "Mikrofon erlauben, rechte Alt-Taste (Mac: rechte Wahltaste) halten und in ein Textfeld sprechen.",
          "Für Fragen und Texte in den Einstellungen ein Modell wählen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Hersteller",
        content: [
          "**Aus Website und Versionshinweisen zu 0.7; manche Funktionen gibt es zuerst unter Windows.**"
        ],
        items: [
          "**Diktieren.** Rechte Alt-Taste (Mac: rechte Wahltaste) halten, sprechen, der Text landet im aktiven Feld; laut Hersteller kostenlos und ohne Wortlimit.",
          "**Steuern per Sprache.** In der geöffneten App klicken, tippen, scrollen oder unter Windows eine ganze Aufgabe übergeben. Vor Bezahl-, Kauf- oder Buchungsknöpfen fragt es nach; Senden und Löschen führt es auf Zuruf aus.",
          "**Sprachbefehle.** Apps und Websites öffnen, Timer und Erinnerungen setzen, Liste führen, Dateien finden, Musik und Lautstärke steuern.",
          "**Explain this.** Fragen zum Bildschirminhalt stellen.",
          "**Besprechungsnotizen und Interviewhilfe (Beta).** Notizen entstehen auf Ihrem Rechner; informieren Sie vorher alle Beteiligten.",
          "**Extras.** 17 Skills mit eigenem Schalter, Home Assistant (Beta) und „Undo that“."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        items: [
          "**Sprache.** Das Diktat läuft auf Ihrem Rechner; ein optionaler Whisper-Download ergänzt Sprachen.",
          "**Modell nach Grafikspeicher.** Die Website empfiehlt Qwen3.5 0.8B bis 4 GB, Qwen3.5 2B bei 6 bis 10 GB und Bonsai 27B ab 11 GB.",
          "**Mac.** Ab 16 GB Speicher empfiehlt die Website meist Bonsai 27B.",
          "**Eigener Server.** Sie können Ihren eigenen lokalen Modellserver anbinden."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Diktieren.** Rechte Alt-Taste (Mac: rechte Wahltaste) halten und eine E-Mail oder Notiz ins aktive Feld sprechen.",
          "**App steuern.** Sagen Sie „click File“, „type hello there“ oder „scroll down“.",
          "**Nach dem Bildschirm fragen.** Sagen Sie „explain this“.",
          "**Freihändig wecken.** Sagen Sie „Hey Nixi“; das lässt sich abschalten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Antworten ohne Sprachmodell erwarten.** Befehle und Diktat gehen ohne; Fragen und Texte brauchen eines.",
          "**Bei der Warnung abbrechen.** Die Builds sind unsigniert; prüfen Sie die Prüfsumme, bevor Sie sie erlauben.",
          "**Wayland unter Linux nutzen.** Vorerst braucht Nixi die Sitzung „Ubuntu on Xorg“.",
          "**Fehlende Rechte nach einem Mac-Update.** Mikrofon und Bedienungshilfen erneut erlauben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Hersteller lädt die App weder Audio, Transkripte, Screenshots noch Verlauf zu Nixi hoch ([heynixi.app/privacy](https://heynixi.app/privacy), Stand 28. Dezember 2026).** Die Spracherkennung läuft auf Ihrem Rechner. Wählen Sie ein Online-Modell wie ChatGPT oder Claude, erhält es Anfrage und Gespräch und kann auch Nixis Wissen, Dateien und Bildschirminhalte erhalten.",
          "Die tägliche Meldung enthält Version, System und ob es die erste Prüfung des Tages, Monats oder überhaupt ist, ohne ID. Absturzberichte gehen nur auf Ihren Wunsch raus. Die Websuche (DuckDuckGo mit Ausweichdiensten) lässt sich unter Settings > Brain > Powers abschalten, die standardmäßig aktive Songtextsuche über LRCLIB unter Settings > Notch."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Nutzer von Windows, Mac oder Linux, die kostenlos diktieren und per Sprache steuern wollen** und eine Beta akzeptieren.",
          "**Wer Spracherkennung auf dem eigenen Rechner bevorzugt** und mit der Warnung vor unsignierten Installern umgehen kann.",
          "**Nicht für alle, die Quellcode oder einen signierten Installer brauchen.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen im Vergleich",
        content: [
          "**Andere Diktier-Apps unterscheiden sich vor allem bei Plattformen, Lizenz und Bezahlmodell.**"
        ],
        columns: [
          "App",
          "Preismodell",
          "Plattformen",
          "Unterschied"
        ],
        rows: [
          {
            App: "[VoiceInk](/de/power-local-llm/voiceink-review)",
            Preismodell: "Kostenpflichtig, einmalig",
            Plattformen: "macOS, iOS",
            Unterschied: "Veröffentlichter Quellcode und lokale Sprachmodelle"
          },
          {
            App: "[Open Wispr](/de/power-local-llm/open-wispr-review)",
            Preismodell: "Kostenlos",
            Plattformen: "macOS",
            Unterschied: "MIT-lizenziert, transkribiert auf dem Mac"
          },
          {
            App: "[Weesper Neon Flow](/de/power-local-llm/weesper-neon-flow-review)",
            Preismodell: "15 Tage Test, dann bezahlt oder begrenzter Gratisplan",
            Plattformen: "macOS, Windows",
            Unterschied: "Laut Hersteller Erkennung auf dem Rechner"
          },
          {
            App: "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            Preismodell: "Freemium",
            Plattformen: "macOS, Windows, Linux, iOS, Android",
            Unterschied: "Modellwahl, auch auf dem Gerät"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen auf den Projektseiten.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Vom Hersteller",
        content: [
          "Abrar Habib von Blackwood Research hat auf diese Rezension mit zwei Korrekturen geantwortet, beide übernommen: [heynixi.app](https://heynixi.app/) bietet den Mac-Download an, und eine [Lizenzvereinbarung](https://heynixi.app/eula) ist veröffentlicht (die App bleibt Closed Source). Der Hersteller bestätigte außerdem, dass sich die tägliche Rückmeldung nicht abschalten lässt und beide Installer noch nicht signiert sind. Die folgende Notiz gibt die eigenen Worte des Herstellers wieder, nicht die unabhängige Einschätzung von PromptQuorum. Die in der Notiz als nächste angekündigte Version 0.7.0 erschien am 31. Dezember 2026.",
          "„Seit Anfang 2026 versuche ich, einen echten JARVIS zu bauen, der vollständig auf dem eigenen Computer läuft. Viele Leute machen kleine KI-Modelle schlauer. Ich wollte das Gesicht dafür bauen, etwas, das sogar meine Eltern leicht benutzen können. Also habe ich HeyNixi gebaut: Man spricht, und es tippt für einen, öffnet die Apps und findet die Dateien. Es hat Monate Arbeit gekostet, allein. Die erste öffentliche Version erschien am 18. Oktober, und bisher habe ich 13 herausgebracht. Viele Korrekturen kamen von Leuten, die mir sagten, was kaputt war.“",
          "„Als Nächstes kommt Version 0.7 mit Meeting-Notizen, besserer Sprachsteuerung der Apps und einer ersten Linux-Version. Danach soll jede Schaltfläche und jede Einstellung per Sprache funktionieren. Für 1.0 plane ich signierte Installer sowie Persönlichkeiten und Stimmen zur Auswahl.“"
        ],
        note: "— Abrar Habib, Entwickler von HeyNixi"
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Warum warnt Windows beim Start des Installers?",
            a: "Der Installer ist nicht signiert. Laut Versionshinweisen wählen Sie „More info“ und dann „Run anyway“; vergleichen Sie vorher die SHA-256-Prüfsumme. Smart App Control kann ihn ganz blockieren."
          },
          {
            q: "Kann ich die tägliche Meldung abschalten?",
            a: "Die Datenschutzerklärung nennt sie immer aktiv, und der Hersteller bestätigte per E-Mail, dass sie sich nicht abschalten lässt. Sie überträgt Version und System, ohne ID."
          },
          {
            q: "Welches KI-Modell nutzt es?",
            a: "Diktat und Befehle brauchen keines. Für Fragen und Texte nutzen Sie ein von HeyNixi geladenes Modell, Ihren eigenen lokalen Server oder, für den Agenten unter Windows, ein Online-Konto; bei einem Online-Modell gehen Ihre Anfragen an diesen Dienst."
          },
          {
            q: "Welche Sprachen versteht es?",
            a: "Die Website nennt Diktat in 25 Sprachen, mit dem optionalen Whisper-Download 49 inklusive Hindi. Gängige Befehle funktionieren auch auf Deutsch, Französisch, Spanisch, Portugiesisch und Italienisch, einige in weiteren Sprachen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "HeyNixi passt zu allen, die unter Windows, Mac oder Linux kostenlos diktieren und per Sprache steuern wollen, mit Spracherkennung laut Hersteller auf dem eigenen Rechner. Rechnen Sie mit Beta-Verhalten und unsignierten Installern; wer offenen Quellcode oder signierte Installer braucht, sieht sich die Alternativen an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[HeyNixi-Website](https://heynixi.app/), gelesen am 1. Januar 2027, und der [blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://heynixi.app/privacy), Stand 28. Dezember 2026.",
          "[GitHub-Release 0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), Hinweise und Dateien, 31. Dezember 2026.",
          "E-Mails des Herstellers vom 28. und 30. Dezember 2026: Closed Source, Blackwood Research, Toronto, Korrekturen und Herstellernotizen.",
          "[Lizenzvereinbarung](https://heynixi.app/eula), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[VoiceInk im Check](/de/power-local-llm/voiceink-review)",
          "[Weesper Neon Flow im Check](/de/power-local-llm/weesper-neon-flow-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "Avis HeyNixi : dictée et commandes vocales gratuites",
    seoTitle: "Avis HeyNixi : dictée et commandes vocales gratuites",
    intro: "HeyNixi (appelé Nixi sur son site) est un assistant vocal et un outil de dictée gratuit de Blackwood Research Inc. pour Windows, Mac et Linux, en bêta. La version [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), publiée le 31 décembre 2026, ajoute le clic, la saisie et le défilement à la voix. Cet avis repose sur le site, la politique de confidentialité, le contrat de licence, les notes de version et des courriels de l’éditeur, lus jusqu’au 1er janvier 2027 ; l’éditeur a relu une version antérieure le 30 décembre 2026.",
    metaDescription: "HeyNixi, assistant vocal gratuit pour Windows, Mac et Linux (bêta) : dictez dans toute application avec une touche, ou cliquez et défilez à la voix.",
    twitterDescription: "HeyNixi, assistant vocal gratuit pour Windows, Mac et Linux (bêta) : dictez dans toute application avec une touche, ou cliquez et défilez à la voix.",
    audience: "Les personnes qui veulent dicter dans d’autres applications et piloter à la voix un ordinateur Windows, Mac ou Linux, et savoir ce qui tourne en local, ce qui est gratuit et ce que demande l’installeur bêta.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis HeyNixi",
    targetKeywords: [
      "avis heynixi",
      "heynixi télécharger",
      "heynixi mac",
      "heynixi confidentialité",
      "assistant vocal nixi",
      "heynixi vs superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Avec HeyNixi, vous dictez dans l’application active et, depuis la version 0.7, vous cliquez, saisissez et faites défiler à la voix.** Selon l’éditeur, la reconnaissance vocale tourne sur votre ordinateur. C’est une bêta gratuite pour Windows, Mac et Linux.",
    quickAnswerTop: {
      fr: {
        question: "HeyNixi est-il gratuit ?",
        answer: "Oui, selon l’éditeur : la dictée est sans limite de mots et tout ce qui figure dans la version gratuite le restera. Un futur abonnement pourrait ajouter des fonctions ou de la puissance de calcul.",
        bullets: [
          "Maintenez Alt droit (Mac : Option droite), parlez : le texte s’écrit dans le champ actif.",
          "La version 0.7 ajoute le clic, la saisie et le défilement à la voix.",
          "Code fermé, selon le courriel de l’éditeur."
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
        label: "Avant d’installer HeyNixi",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que HeyNixi ?",
        anchor: "what-is-heynixi"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer HeyNixi",
        anchor: "setup"
      },
      {
        label: "Fonctions annoncées par l’éditeur",
        anchor: "key-features"
      },
      {
        label: "Modèles locaux pris en charge",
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
        label: "Flux des données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Le mot de l’éditeur",
        anchor: "from-the-maker"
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
            text: "HeyNixi est un assistant vocal propriétaire, gratuit et en bêta, qui permet la dictée et les commandes vocales, avec la reconnaissance vocale et un modèle d’IA intégré exécutés sur votre ordinateur."
          },
          {
            type: "plain-terms",
            text: "Vous maintenez une touche et parlez ; l’application saisit vos mots ou exécute une commande simple, comme ouvrir une application ou régler un minuteur."
          }
        ],
        items: [
          "Version : 0.7.0, publiée sur GitHub le 31 décembre 2026.",
          "Prix : gratuit, sans offre payante trouvée sur les pages de l’éditeur.",
          "Éditeur : Blackwood Research Inc., basé à Toronto, au Canada, d’après l’e-mail de l’éditeur.",
          "Plateformes : Windows 10 ou 11, Mac Apple silicon et Ubuntu 24.04, toutes en bêta."
        ],
        callouts: [
          {
            type: "note",
            text: "Basé sur des pages publiées et des courriels de l’éditeur ; PromptQuorum n’a pas essayé HeyNixi."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer HeyNixi",
        content: "**Vérifiez d’abord les installeurs non signés, la connexion quotidienne et la licence à code source fermé.**",
        items: [
          "Téléchargement : [heynixi.app](https://heynixi.app/) propose Windows, Mac et Linux, et la [version v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) contient les trois fichiers ; le site demande votre adresse e-mail avant le téléchargement.",
          "Les installeurs ne sont pas signés, selon les notes de version : Windows et macOS affichent des avertissements, et Smart App Control peut bloquer complètement l’installeur.",
          "Une vérification quotidienne envoie la version et le système ; la [page de confidentialité](https://heynixi.app/privacy) ne propose aucun réglage pour la couper, ce que l’éditeur a confirmé par courriel.",
          "L’application est à code source fermé, et l’éditeur publie un [contrat de licence](https://heynixi.app/eula).",
          "Alternatives : [VoiceInk](/fr/power-local-llm/voiceink-review), [Open Wispr](/fr/power-local-llm/open-wispr-review) ou [Weesper Neon Flow](/fr/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is-heynixi",
        title: "Qu’est-ce que HeyNixi ?",
        content: [
          "**HeyNixi est une couche vocale pour votre bureau, placée en haut de l’écran.** Le [site de l’éditeur](https://heynixi.app/) décrit la dictée dans n’importe quel champ de texte actif, un mode de rédaction, et des commandes pour ouvrir des applications et des sites, régler minuteurs et rappels, tenir une liste, chercher des fichiers et piloter la musique et le volume.",
          "Le site appelle le produit Nixi et indique qu’il ne peut pas piloter toutes les applications ni comprendre toutes les demandes. Sous Windows, la version 0.7 peut mener une tâche entière étape par étape dans la fenêtre ouverte."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**Les trois versions sont proposées sur le site de l’éditeur et dans ses publications GitHub.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[heynixi.app](https://heynixi.app/)"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Téléchargez sur [heynixi.app](https://heynixi.app/) (e-mail demandé) ou heynixi-windows-setup.exe depuis la [publication GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            Option: "Mac (Apple silicon)",
            "Comment l’obtenir": "Download for Mac sur [heynixi.app](https://heynixi.app/), ou heynixi-mac.dmg depuis la même [publication GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            Option: "Linux (Ubuntu 24.04)",
            "Comment l’obtenir": "heynixi-linux.deb depuis la [publication GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), installé avec apt"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[heynixi.app/privacy](https://heynixi.app/privacy)"
          },
          {
            Option: "Contrat de licence",
            "Comment l’obtenir": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit"
          }
        ],
        note: "Sous Windows, cliquez sur More info puis Run anyway ; sur Mac, ouvrez Réglages Système, Confidentialité et sécurité, puis Ouvrir quand même. Les sommes SHA-256 figurent dans les notes de version."
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**Les chiffres viennent de la page d’accueil et des notes de la version 0.7.**"
        ],
        columns: [
          "Élément",
          "Ce qu’indique l’éditeur"
        ],
        rows: [
          {
            "Élément": "Windows",
            "Ce qu’indique l’éditeur": "Windows 10 ou 11 64 bits et un micro"
          },
          {
            "Élément": "Mac",
            "Ce qu’indique l’éditeur": "Apple silicon (M1 ou plus récent)"
          },
          {
            "Élément": "Linux",
            "Ce qu’indique l’éditeur": "Ubuntu 24.04 64 bits, session Ubuntu on Xorg"
          },
          {
            "Élément": "Disque et mémoire",
            "Ce qu’indique l’éditeur": "Au moins 4 Go libres ; 8 Go de mémoire conseillés, 16 Go avec beaucoup d’applications ; la carte graphique n’accélère que le modèle facultatif"
          },
          {
            "Élément": "Internet",
            "Ce qu’indique l’éditeur": "Les fonctions de base marchent hors ligne après la configuration ; recherche web, mises à jour et modèles facultatifs exigent une connexion"
          }
        ],
        note: "D’après la taille des fichiers publiés : environ 655 Mo pour Windows, 1,6 Go pour Mac et 1,5 Go pour Linux.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Installer HeyNixi",
        content: [
          "**Les étapes suivent les notes de la version 0.7.**"
        ],
        numberedItems: [
          "Téléchargez le fichier de votre système depuis [heynixi.app](https://heynixi.app/) ou la [version v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) et comparez sa somme SHA-256.",
          "Windows : lancez l’installeur puis, en cas d’avertissement, More info et Run anyway. Mac : glissez heynixi dans Applications et autorisez-le avec Ouvrir quand même.",
          "Linux : lancez `sudo apt install ./heynixi-linux.deb`, déconnectez-vous et choisissez Ubuntu on Xorg à l’écran de connexion.",
          "Autorisez le micro, maintenez Alt droit (Mac : Option droite) et parlez dans un champ de texte.",
          "Pour les questions et la rédaction, choisissez un modèle dans les réglages."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions annoncées par l’éditeur",
        content: [
          "**D’après le site et les notes 0.7 ; certaines fonctions arrivent d’abord sous Windows.**"
        ],
        items: [
          "**Dictée.** Maintenez Alt droit (Mac : Option droite), parlez, le texte arrive dans le champ actif ; gratuit et sans limite de mots selon l’éditeur.",
          "**Contrôle vocal.** Cliquez, saisissez et faites défiler dans l’application ouverte, ou, sous Windows, confiez-lui une tâche entière. Il demande avant d’appuyer sur Payer, Acheter ou Réserver, mais envoie ou supprime si vous le dites.",
          "**Commandes vocales.** Ouvrir applications et sites, minuteurs et rappels, listes, recherche de fichiers, musique et volume.",
          "**Explain this.** Interrogez-le sur ce qui est à l’écran.",
          "**Notes de réunion et aide aux entretiens (bêta).** Les notes sont écrites sur votre ordinateur ; prévenez tout le monde avant.",
          "**Extras.** 17 compétences avec interrupteur, Home Assistant (bêta) et « Undo that »."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**Voix.** La dictée tourne sur votre ordinateur ; un téléchargement Whisper facultatif ajoute des langues.",
          "**Modèle selon la mémoire graphique.** Le site conseille Qwen3.5 0.8B jusqu’à 4 Go, Qwen3.5 2B de 6 à 10 Go et Bonsai 27B à partir de 11 Go.",
          "**Mac.** Avec 16 Go de mémoire ou plus, le site conseille en général Bonsai 27B.",
          "**Serveur personnel.** Vous pouvez brancher votre propre serveur de modèles local."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Dicter.** Maintenez Alt droit (Mac : Option droite) et dictez un e-mail ou une note dans le champ actif.",
          "**Piloter une application.** Dites « click File », « type hello there » ou « scroll down ».",
          "**Interroger l’écran.** Dites « explain this ».",
          "**L’activer mains libres.** Dites « Hey Nixi » ; cela se désactive."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre des réponses sans modèle.** Commandes et dictée fonctionnent sans ; questions et rédaction en ont besoin.",
          "**S’arrêter à l’avertissement.** Les versions ne sont pas signées ; vérifiez la somme avant de les autoriser.",
          "**Utiliser Wayland sous Linux.** Pour l’instant Nixi exige la session Ubuntu on Xorg.",
          "**Autorisations perdues après une mise à jour Mac.** Réautorisez le micro et l’accessibilité."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux des données et confidentialité",
        content: [
          "**L’éditeur affirme que l’application n’envoie jamais à Nixi votre audio, vos transcriptions, captures ou historique ([heynixi.app/privacy](https://heynixi.app/privacy), mise à jour le 28 décembre 2026).** La reconnaissance vocale tourne sur votre ordinateur. Si vous choisissez un modèle en ligne comme ChatGPT ou Claude, il reçoit votre demande et la conversation, et peut recevoir ce que Nixi sait, des fichiers et l’écran.",
          "La vérification quotidienne envoie version, système et s’il s’agit de la première du jour, du mois ou de toutes, sans identifiant. Les rapports de plantage ne partent que si vous le voulez. La recherche web (DuckDuckGo et solutions de repli) se coupe dans Settings > Brain > Powers, la recherche de paroles via LRCLIB, active par défaut, dans Settings > Notch."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les utilisateurs de Windows, Mac ou Linux qui veulent dictée et contrôle vocal gratuits** et acceptent une bêta.",
          "**Ceux qui préfèrent la reconnaissance vocale sur leur ordinateur** et acceptent l’avertissement d’un installeur non signé.",
          "**Pas pour qui a besoin du code source ou d’un installeur signé.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        content: [
          "**Les autres applications de dictée diffèrent surtout par les plateformes, la licence et le mode de paiement.**"
        ],
        columns: [
          "Application",
          "Tarif",
          "Plateformes",
          "Différence"
        ],
        rows: [
          {
            Application: "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            Tarif: "Payant, achat unique",
            Plateformes: "macOS, iOS",
            "Différence": "Code source publié et modèles vocaux locaux"
          },
          {
            Application: "[Open Wispr](/fr/power-local-llm/open-wispr-review)",
            Tarif: "Gratuit",
            Plateformes: "macOS",
            "Différence": "Licence MIT, transcrit sur le Mac"
          },
          {
            Application: "[Weesper Neon Flow](/fr/power-local-llm/weesper-neon-flow-review)",
            Tarif: "Essai 15 jours, puis payant ou offre gratuite limitée",
            Plateformes: "macOS, Windows",
            "Différence": "Selon l’éditeur, la reconnaissance s’exécute sur votre ordinateur"
          },
          {
            Application: "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            Tarif: "Freemium",
            Plateformes: "macOS, Windows, Linux, iOS, Android",
            "Différence": "Choix de modèles, dont sur l’appareil"
          }
        ],
        note: "Vérifiez les conditions actuelles sur la page de chaque projet.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Le mot de l’éditeur",
        content: [
          "Abrar Habib, de Blackwood Research, a répondu à cet avis avec deux corrections, toutes deux appliquées : [heynixi.app](https://heynixi.app/) propose bien le téléchargement Mac, et un [contrat de licence](https://heynixi.app/eula) est publié (l’application reste à code source fermé). L’éditeur a aussi confirmé que la connexion quotidienne ne peut pas être désactivée et qu’aucun des deux installeurs n’est encore signé. La note ci-dessous reprend les propres mots de l’éditeur, et non l’évaluation indépendante de PromptQuorum. La version 0.7.0, annoncée comme suivante dans la note, a été publiée le 31 décembre 2026.",
          "« Depuis début 2026, j’essaie de construire un vrai JARVIS, qui tourne entièrement sur votre propre ordinateur. Beaucoup de gens rendent les petits modèles d’IA plus intelligents. Je voulais construire le visage de ces modèles, quelque chose que même ma mère et mon père peuvent utiliser facilement. J’ai donc créé HeyNixi : vous parlez, et il tape à votre place, ouvre vos applications et retrouve vos fichiers. Cela a demandé des mois de travail, seul. La première version publique est sortie le 18 octobre, et j’en ai publié 13 jusqu’ici. Beaucoup de corrections viennent de personnes qui m’ont dit ce qui ne fonctionnait pas. »",
          "« La suite, c’est la version 0.7, avec des notes de réunion, un meilleur contrôle vocal de vos applications et une première version Linux. Ensuite, je veux que chaque bouton et chaque réglage fonctionne à la voix. Pour la 1.0, je prévois des installeurs signés, ainsi que des personnalités et des voix au choix. »"
        ],
        note: "— Abrar Habib, créateur de HeyNixi"
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Pourquoi Windows m’avertit-il au lancement de l’installeur ?",
            a: "L’installeur n’est pas signé. Les notes de version indiquent More info puis Run anyway ; comparez d’abord la somme SHA-256. Smart App Control peut le bloquer complètement."
          },
          {
            q: "Puis-je couper la vérification quotidienne ?",
            a: "La politique de confidentialité la décrit comme toujours active et l’éditeur a confirmé par courriel qu’on ne peut pas la couper. Elle envoie la version et le système, sans identifiant."
          },
          {
            q: "Quel modèle d’IA utilise-t-il ?",
            a: "La dictée et les commandes n’en ont pas besoin. Pour les questions et la rédaction : un modèle téléchargé par HeyNixi, votre serveur local ou, pour l’agent sous Windows, un compte en ligne ; avec un modèle en ligne, vos demandes vont à ce service."
          },
          {
            q: "Quelles langues comprend-il ?",
            a: "Le site annonce la dictée en 25 langues, ou 49 dont l’hindi avec le téléchargement Whisper facultatif. Les commandes courantes fonctionnent aussi en allemand, français, espagnol, portugais et italien, certaines dans d’autres langues."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "HeyNixi convient à qui veut dictée et contrôle vocal gratuits sous Windows, Mac ou Linux, avec la reconnaissance vocale sur son ordinateur selon l’éditeur. Attendez-vous à un comportement de bêta et à des installeurs non signés ; pour du code ouvert ou un installeur signé, regardez les alternatives."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site HeyNixi](https://heynixi.app/), lu le 1er janvier 2027, et son [blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc), lu le 1er janvier 2027.",
          "[Politique de confidentialité](https://heynixi.app/privacy), mise à jour le 28 décembre 2026.",
          "[Publication GitHub 0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), notes et fichiers, 31 décembre 2026.",
          "E-mails de l’éditeur, 28 et 30 décembre 2026 : code source fermé, Blackwood Research, Toronto, corrections et notes de l’éditeur.",
          "[Contrat de licence](https://heynixi.app/eula), consulté le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis VoiceInk](/fr/power-local-llm/voiceink-review)",
          "[Avis Weesper Neon Flow](/fr/power-local-llm/weesper-neon-flow-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "Reseña de HeyNixi: dictado y comandos de voz gratis",
    seoTitle: "Reseña de HeyNixi: dictado y comandos de voz gratis",
    intro: "HeyNixi (en su web, Nixi) es un asistente de voz y dictado gratuito de Blackwood Research Inc. para Windows, Mac y Linux, en beta. La versión [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), publicada el 31 de diciembre de 2026, permite hacer clic, escribir y desplazarse con la voz. Esta reseña se basa en la web, la política de privacidad, el acuerdo de licencia, las notas de versión y correos del fabricante, leídos hasta el 1 de enero de 2027; el fabricante revisó una versión anterior el 30 de diciembre de 2026.",
    metaDescription: "HeyNixi es un asistente de voz gratuito para Windows, Mac y Linux (beta): dicta en cualquier app con una tecla o haz clic y desplázate por voz.",
    twitterDescription: "HeyNixi es un asistente de voz gratuito para Windows, Mac y Linux (beta): dicta en cualquier app con una tecla o haz clic y desplázate por voz.",
    audience: "Quien quiera dictar en otras apps y controlar por voz un equipo con Windows, Mac o Linux, y saber qué se ejecuta en local, qué es gratis y qué exige el instalador beta.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de HeyNixi",
    targetKeywords: [
      "heynixi opiniones",
      "heynixi descargar",
      "heynixi mac",
      "heynixi privacidad",
      "nixi asistente de voz",
      "heynixi vs superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Con HeyNixi dictas en la app activa y, desde la versión 0.7, haces clic, escribes y te desplazas con la voz.** El fabricante dice que el reconocimiento de voz se ejecuta en tu equipo. Es una beta gratuita para Windows, Mac y Linux.",
    quickAnswerTop: {
      es: {
        question: "¿HeyNixi es gratis?",
        answer: "Sí, según el fabricante: el dictado no tiene límite de palabras y todo lo de la versión gratuita seguirá siendo gratis. Una futura suscripción podría añadir funciones o potencia de cálculo.",
        bullets: [
          "Mantén Alt derecho (Mac: Opción derecha), habla y el texto se escribe en el campo activo.",
          "La versión 0.7 añade clic, escritura y desplazamiento por voz.",
          "Código cerrado, según el correo del fabricante."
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
        label: "Antes de instalar HeyNixi",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es HeyNixi?",
        anchor: "what-is-heynixi"
      },
      {
        label: "Descarga",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar HeyNixi",
        anchor: "setup"
      },
      {
        label: "Funciones según el fabricante",
        anchor: "key-features"
      },
      {
        label: "Modelos locales compatibles",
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
        label: "Del fabricante",
        anchor: "from-the-maker"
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
            text: "HeyNixi es una beta gratuita y propietaria de asistente de voz que ofrece dictado y comandos de voz, con el reconocimiento de voz y un modelo de IA integrado ejecutándose en tu equipo."
          },
          {
            type: "plain-terms",
            text: "Mantienes una tecla y hablas; la app escribe tus palabras o ejecuta un comando sencillo, como abrir una app o poner un temporizador."
          }
        ],
        items: [
          "Versión: 0.7.0, publicada en GitHub el 31 de diciembre de 2026.",
          "Precio: gratis, sin ningún plan de pago en las páginas del fabricante.",
          "Fabricante: Blackwood Research Inc., con sede en Toronto (Canadá), según el correo del fabricante.",
          "Plataformas: Windows 10 u 11, Mac con Apple silicon y Ubuntu 24.04, todas en beta."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en páginas publicadas y correos del fabricante; PromptQuorum no ha probado HeyNixi."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar HeyNixi",
        content: "**Comprueba primero los instaladores sin firmar, la conexión diaria y la licencia de código cerrado.**",
        items: [
          "Descarga: [heynixi.app](https://heynixi.app/) ofrece versiones para Windows, Mac y Linux, y la [versión v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) incluye los tres archivos; la web pide tu correo antes de la descarga.",
          "Los instaladores no están firmados, según las notas de versión, así que Windows y macOS muestran avisos, y Smart App Control de Windows puede bloquear el instalador por completo.",
          "Una comprobación diaria envía la versión y el sistema; la [página de privacidad](https://heynixi.app/privacy) no ofrece opción para apagarla y el fabricante lo confirmó por correo.",
          "La app es de código cerrado, y el fabricante publica un [acuerdo de licencia](https://heynixi.app/eula).",
          "Alternativas: [VoiceInk](/es/power-local-llm/voiceink-review), [Open Wispr](/es/power-local-llm/open-wispr-review) o [Weesper Neon Flow](/es/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-heynixi",
        title: "¿Qué es HeyNixi?",
        content: [
          "**HeyNixi es una capa de voz para tu escritorio que se sitúa en la parte superior de la pantalla.** La [web del fabricante](https://heynixi.app/) describe dictar en cualquier campo de texto activo, un modo de redacción y comandos para abrir apps y sitios web, poner temporizadores y recordatorios, llevar una lista, buscar archivos y controlar la música y el volumen.",
          "La web llama al producto Nixi y dice que no puede manejar todas las apps ni entender cualquier petición. En Windows, la versión 0.7 puede realizar una tarea completa paso a paso en la ventana abierta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga",
        content: [
          "**Las tres versiones se ofrecen en la web del fabricante y en sus publicaciones de GitHub.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[heynixi.app](https://heynixi.app/)"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Descarga en [heynixi.app](https://heynixi.app/) (pide antes el correo) o heynixi-windows-setup.exe desde la [publicación de GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            "Opción": "Mac (Apple silicon)",
            "Cómo obtenerlo": "Download for Mac en [heynixi.app](https://heynixi.app/) o heynixi-mac.dmg desde la misma [publicación de GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            "Opción": "Linux (Ubuntu 24.04)",
            "Cómo obtenerlo": "heynixi-linux.deb desde la [publicación de GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), instalado con apt"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Privacidad de heynixi.app](https://heynixi.app/privacy)"
          },
          {
            "Opción": "Acuerdo de licencia",
            "Cómo obtenerlo": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis"
          }
        ],
        note: "En Windows pulsa More info y Run anyway; en Mac abre Ajustes del Sistema, Privacidad y seguridad, y Abrir igualmente. Las sumas SHA-256 están en las notas de versión."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Los datos proceden de la página principal y de las notas de la versión 0.7.**"
        ],
        columns: [
          "Elemento",
          "Lo que dice el fabricante"
        ],
        rows: [
          {
            Elemento: "Windows",
            "Lo que dice el fabricante": "Windows 10 u 11 de 64 bits y un micrófono"
          },
          {
            Elemento: "Mac",
            "Lo que dice el fabricante": "Apple silicon (M1 o posterior)"
          },
          {
            Elemento: "Linux",
            "Lo que dice el fabricante": "Ubuntu 24.04 de 64 bits, con sesión Ubuntu on Xorg"
          },
          {
            Elemento: "Disco y memoria",
            "Lo que dice el fabricante": "Al menos 4 GB libres; 8 GB de memoria sugeridos, 16 GB con muchas apps; la tarjeta gráfica solo acelera el modelo opcional"
          },
          {
            Elemento: "Internet",
            "Lo que dice el fabricante": "Las funciones principales funcionan sin conexión tras la configuración; la búsqueda web, las actualizaciones y las descargas opcionales de modelos la necesitan"
          }
        ],
        note: "Por tamaño de los archivos publicados, las descargas son de unos 655 MB (Windows), 1,6 GB (Mac) y 1,5 GB (Linux).",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Cómo instalar HeyNixi",
        content: [
          "**Los pasos siguen las notas de la versión 0.7.**"
        ],
        numberedItems: [
          "Descarga el archivo de tu sistema desde [heynixi.app](https://heynixi.app/) o la [versión v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) y compara su suma SHA-256.",
          "Windows: ejecuta el instalador y, si avisa, More info y Run anyway. Mac: arrastra heynixi a Aplicaciones y permítelo con Abrir igualmente.",
          "Linux: ejecuta `sudo apt install ./heynixi-linux.deb`, cierra sesión y elige Ubuntu on Xorg en la pantalla de inicio.",
          "Permite el micrófono, mantén Alt derecho (Mac: Opción derecha) y habla en cualquier campo de texto.",
          "Para preguntas y redacción, elige un modelo en los ajustes."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones según el fabricante",
        content: [
          "**Según la web y las notas de la 0.7; algunas funciones llegan primero a Windows.**"
        ],
        items: [
          "**Dictado.** Mantén Alt derecho (Mac: Opción derecha), habla y el texto va al campo activo; según el fabricante, gratis y sin límite de palabras.",
          "**Control por voz.** Haz clic, escribe y desplázate en la app abierta, o, en Windows, encarga una tarea entera. Pregunta antes de pulsar Pagar, Comprar o Reservar, pero envía o borra si se lo pides.",
          "**Comandos de voz.** Abrir apps y webs, temporizadores y recordatorios, listas, buscar archivos y controlar música y volumen.",
          "**Explain this.** Pregunta sobre lo que hay en pantalla.",
          "**Notas de reunión y ayuda en entrevistas (beta).** Las notas se escriben en tu equipo; avisa a todos antes de empezar.",
          "**Extras.** 17 habilidades con su interruptor, Home Assistant (beta) y «Undo that»."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        items: [
          "**Voz.** El dictado se ejecuta en tu equipo; una descarga opcional de Whisper añade idiomas.",
          "**Modelo según memoria gráfica.** La web sugiere Qwen3.5 0.8B hasta 4 GB, Qwen3.5 2B de 6 a 10 GB y Bonsai 27B desde 11 GB.",
          "**Mac.** Con 16 GB de memoria o más, la web suele sugerir Bonsai 27B.",
          "**Servidor propio.** Puedes conectar tu propio servidor local de modelos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Dictar.** Mantén Alt derecho (Mac: Opción derecha) y dicta un correo o una nota en el campo activo.",
          "**Controlar una app.** Di «click File», «type hello there» o «scroll down».",
          "**Preguntar por la pantalla.** Di «explain this».",
          "**Activarlo sin manos.** Di «Hey Nixi»; se puede desactivar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar respuestas sin modelo.** Comandos y dictado funcionan sin él; preguntas y redacción lo necesitan.",
          "**Detenerse ante el aviso.** Las versiones no están firmadas; comprueba la suma antes de permitirlas.",
          "**Usar Wayland en Linux.** De momento Nixi necesita la sesión Ubuntu on Xorg.",
          "**Permisos perdidos tras actualizar en Mac.** Vuelve a permitir micrófono y accesibilidad."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El fabricante dice que la app nunca sube a Nixi tu audio, transcripciones, capturas ni historial ([heynixi.app/privacy](https://heynixi.app/privacy), actualizada el 28 de diciembre de 2026).** El reconocimiento de voz se ejecuta en tu equipo. Si eliges un modelo en línea como ChatGPT o Claude, recibe tu petición y la conversación, y puede recibir lo que Nixi sabe, archivos y contenido de pantalla.",
          "La comprobación diaria envía versión, sistema y si es la primera del día, del mes o de siempre, sin identificador. Los informes de fallos solo se envían si quieres. La búsqueda web (DuckDuckGo con alternativas) se desactiva en Settings > Brain > Powers, y la búsqueda de letras con LRCLIB, activa por defecto, en Settings > Notch."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Windows, Mac o Linux que quieran dictado y control por voz gratis** y acepten una beta.",
          "**Quien prefiera el reconocimiento de voz en su propio equipo** y no tenga problema con el aviso de instalador sin firmar.",
          "**No es para quien necesite código fuente o un instalador firmado.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        content: [
          "**Otras apps de dictado se diferencian sobre todo en plataformas, licencia y forma de pago.**"
        ],
        columns: [
          "App",
          "Modelo de precio",
          "Plataformas",
          "Diferencia"
        ],
        rows: [
          {
            App: "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Modelo de precio": "De pago, único",
            Plataformas: "macOS, iOS",
            Diferencia: "Código fuente publicado y modelos de voz locales"
          },
          {
            App: "[Open Wispr](/es/power-local-llm/open-wispr-review)",
            "Modelo de precio": "Gratis",
            Plataformas: "macOS",
            Diferencia: "Licencia MIT, transcribe en el Mac"
          },
          {
            App: "[Weesper Neon Flow](/es/power-local-llm/weesper-neon-flow-review)",
            "Modelo de precio": "Prueba de 15 días; luego pago o plan gratis limitado",
            Plataformas: "macOS, Windows",
            Diferencia: "El fabricante dice que el reconocimiento se ejecuta en tu equipo"
          },
          {
            App: "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Modelo de precio": "Freemium",
            Plataformas: "macOS, Windows, Linux, iOS, Android",
            Diferencia: "Elección de modelos, con opción en el propio equipo"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Del fabricante",
        content: [
          "Abrar Habib, de Blackwood Research, respondió a este análisis con dos correcciones, ambas aplicadas: [heynixi.app](https://heynixi.app/) sí ofrece la descarga para Mac, y se publica un [acuerdo de licencia](https://heynixi.app/eula) (la app sigue siendo de código cerrado). El fabricante también confirmó que la conexión diaria no se puede desactivar y que ninguno de los dos instaladores está firmado todavía. La nota siguiente recoge las palabras del propio fabricante, no la valoración independiente de PromptQuorum. La versión 0.7.0, anunciada como siguiente en la nota, se publicó el 31 de diciembre de 2026.",
          "“Desde principios de 2026 intento construir un JARVIS de verdad, que funcione por completo en tu propio ordenador. Mucha gente está haciendo más inteligentes los modelos de IA pequeños. Yo quería construir la cara de esos modelos, algo que hasta mi madre y mi padre puedan usar con facilidad. Así que creé HeyNixi: hablas, y escribe por ti, abre tus apps y encuentra tus archivos. Me llevó meses de trabajo, yo solo. La primera versión pública salió el 18 de octubre y llevo publicadas 13. Muchas correcciones vinieron de personas que me contaron qué fallaba.”",
          "“Lo siguiente es la versión 0.7, con notas de reuniones, mejor control de tus apps por voz y una primera versión para Linux. Después quiero que cada botón y cada ajuste funcione por voz. Para la 1.0 planeo instaladores firmados y personalidades y voces para elegir.”"
        ],
        note: "— Abrar Habib, creador de HeyNixi"
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Por qué Windows me avisa al ejecutar el instalador?",
            a: "El instalador no está firmado. Las notas de versión dicen que pulses More info y Run anyway; compara antes la suma SHA-256. Smart App Control puede bloquearlo por completo."
          },
          {
            q: "¿Puedo apagar la comprobación diaria?",
            a: "La política de privacidad la describe como siempre activa y el fabricante confirmó por correo que no se puede apagar. Envía la versión y el sistema, sin identificador."
          },
          {
            q: "¿Qué modelo de IA usa?",
            a: "El dictado y los comandos no necesitan ninguno. Para preguntas y redacción puedes usar un modelo que descarga HeyNixi, tu propio servidor local o, para el agente en Windows, una cuenta en línea; con un modelo en línea, tus peticiones van a ese servicio."
          },
          {
            q: "¿Qué idiomas entiende?",
            a: "La web indica dictado en 25 idiomas, o 49 incluido el hindi con la descarga opcional de Whisper. Los comandos comunes funcionan también en alemán, francés, español, portugués e italiano, y algunos en otros idiomas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "HeyNixi encaja con quien quiera dictado y control por voz gratis en Windows, Mac o Linux, con el reconocimiento de voz en su propio equipo según el fabricante. Cuenta con comportamiento de beta e instaladores sin firmar; si necesitas código abierto o un instalador firmado, mira las alternativas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de HeyNixi](https://heynixi.app/), leída el 1 de enero de 2027, y su [blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc), leído el 1 de enero de 2027.",
          "[Política de privacidad](https://heynixi.app/privacy), actualizada el 28 de diciembre de 2026.",
          "[Publicación 0.7.0 en GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), notas y archivos, 31 de diciembre de 2026.",
          "Correos del fabricante, 28 y 30 de diciembre de 2026: código cerrado, Blackwood Research, Toronto, correcciones y notas del fabricante.",
          "[Acuerdo de licencia](https://heynixi.app/eula), consultado el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de VoiceInk](/es/power-local-llm/voiceink-review)",
          "[Análisis de Weesper Neon Flow](/es/power-local-llm/weesper-neon-flow-review)",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "Análise do HeyNixi: ditado e comandos de voz grátis",
    seoTitle: "Análise do HeyNixi: ditado e comandos de voz grátis",
    intro: "O HeyNixi (no próprio site, Nixi) é um assistente de voz e ditado gratuito da Blackwood Research Inc. para Windows, Mac e Linux, em beta. A versão [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), publicada em 31 de dezembro de 2026, permite clicar, digitar e rolar com a voz. Esta análise se baseia no site, na política de privacidade, no contrato de licença, nas notas de versão e em e-mails do fabricante, lidos até 1º de janeiro de 2027; o fabricante revisou uma versão anterior em 30 de dezembro de 2026.",
    metaDescription: "O HeyNixi é um assistente de voz grátis para Windows, Mac e Linux (beta): dite em qualquer app com uma tecla ou clique e role a tela por voz.",
    twitterDescription: "O HeyNixi é um assistente de voz grátis para Windows, Mac e Linux (beta): dite em qualquer app com uma tecla ou clique e role a tela por voz.",
    audience: "Quem quer ditar em outros apps e controlar por voz um computador com Windows, Mac ou Linux, e saber o que roda localmente, o que é grátis e o que o instalador beta exige.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do HeyNixi",
    targetKeywords: [
      "análise heynixi",
      "heynixi baixar",
      "heynixi mac",
      "heynixi privacidade",
      "assistente de voz nixi",
      "heynixi vs superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Com o HeyNixi você dita no app ativo e, desde a versão 0.7, clica, digita e rola com a voz.** O fabricante diz que o reconhecimento de fala roda no seu computador. É uma beta gratuita para Windows, Mac e Linux.",
    quickAnswerTop: {
      pt: {
        question: "O HeyNixi é grátis?",
        answer: "Sim, segundo o fabricante: o ditado não tem limite de palavras e tudo da versão grátis continuará grátis. Uma futura assinatura pode acrescentar recursos ou poder de computação.",
        bullets: [
          "Segure Alt direito (Mac: Option direito), fale, e o texto é digitado no campo ativo.",
          "A versão 0.7 adiciona clicar, digitar e rolar por voz.",
          "Código fechado, segundo o e-mail do fabricante."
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
        label: "Antes de instalar o HeyNixi",
        anchor: "before-you-install"
      },
      {
        label: "O que é o HeyNixi?",
        anchor: "what-is-heynixi"
      },
      {
        label: "Como baixar",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o HeyNixi",
        anchor: "setup"
      },
      {
        label: "Recursos informados pelo fabricante",
        anchor: "key-features"
      },
      {
        label: "Modelos locais compatíveis",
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
        label: "Do fabricante",
        anchor: "from-the-maker"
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
            text: "O HeyNixi é um assistente de voz proprietário, gratuito e em beta, que faz ditado e comandos de voz, com reconhecimento de voz e um modelo de IA embutido rodando no seu computador."
          },
          {
            type: "plain-terms",
            text: "Você segura uma tecla e fala; o app digita suas palavras ou executa um comando simples, como abrir um app ou definir um timer."
          }
        ],
        items: [
          "Versão: 0.7.0, publicada no GitHub em 31 de dezembro de 2026.",
          "Preço: grátis, sem plano pago nas páginas do fabricante.",
          "Fabricante: Blackwood Research Inc., de Toronto, Canadá, segundo o e-mail do fabricante.",
          "Plataformas: Windows 10 ou 11, Macs com Apple silicon e Ubuntu 24.04, todas em beta."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado em páginas publicadas e e-mails do fabricante; o PromptQuorum não testou o HeyNixi."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o HeyNixi",
        content: "**Confira primeiro os instaladores sem assinatura, a verificação diária e a licença de código fechado.**",
        items: [
          "Download: [heynixi.app](https://heynixi.app/) oferece versões para Windows, Mac e Linux, e a [versão v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) lista os três arquivos; o site pede seu e-mail antes do download.",
          "Os instaladores não são assinados, segundo as notas de versão, então Windows e macOS mostram avisos, e o Smart App Control pode bloquear totalmente o instalador.",
          "Uma verificação diária envia a versão e o sistema; a [página de privacidade](https://heynixi.app/privacy) não traz opção para desligar, o que o fabricante confirmou por e-mail.",
          "O app é de código fechado, e o fabricante publica um [contrato de licença](https://heynixi.app/eula).",
          "Alternativas: [VoiceInk](/pt/power-local-llm/voiceink-review), [Open Wispr](/pt/power-local-llm/open-wispr-review) ou [Weesper Neon Flow](/pt/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "Consultado em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-heynixi",
        title: "O que é o HeyNixi?",
        content: [
          "**O HeyNixi é uma camada de voz para o seu desktop, que fica no topo da tela.** O [site do fabricante](https://heynixi.app/) descreve ditado em qualquer campo de texto em foco, um modo de rascunho e comandos para abrir apps e sites, definir timers e lembretes, manter uma lista, achar arquivos e controlar música e volume.",
          "O site chama o produto de Nixi e diz que ele não opera todos os apps nem entende qualquer pedido. No Windows, a versão 0.7 consegue fazer uma tarefa inteira passo a passo na janela aberta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como baixar",
        content: [
          "**As três versões estão no site do fabricante e nas publicações do GitHub.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[heynixi.app](https://heynixi.app/)"
          },
          {
            "Opção": "Windows",
            "Como obter": "Baixe em [heynixi.app](https://heynixi.app/) (pede o e-mail antes) ou heynixi-windows-setup.exe na [publicação do GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            "Opção": "Mac (Apple silicon)",
            "Como obter": "Download for Mac em [heynixi.app](https://heynixi.app/) ou heynixi-mac.dmg na mesma [publicação do GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            "Opção": "Linux (Ubuntu 24.04)",
            "Como obter": "heynixi-linux.deb na [publicação do GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), instalado com apt"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[privacidade do heynixi.app](https://heynixi.app/privacy)"
          },
          {
            "Opção": "Contrato de licença",
            "Como obter": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis"
          }
        ],
        note: "No Windows clique em More info e Run anyway; no Mac abra Ajustes do Sistema, Privacidade e Segurança e Abrir Mesmo Assim. Os checksums SHA-256 estão nas notas de versão."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Os dados vêm da página inicial e das notas da versão 0.7.**"
        ],
        columns: [
          "Item",
          "O que diz o fabricante"
        ],
        rows: [
          {
            Item: "Windows",
            "O que diz o fabricante": "Windows 10 ou 11 de 64 bits e um microfone"
          },
          {
            Item: "Mac",
            "O que diz o fabricante": "Apple silicon (M1 ou mais novo)"
          },
          {
            Item: "Linux",
            "O que diz o fabricante": "Ubuntu 24.04 de 64 bits, na sessão Ubuntu on Xorg"
          },
          {
            Item: "Disco e memória",
            "O que diz o fabricante": "Pelo menos 4 GB livres; 8 GB de memória sugeridos, 16 GB com muitos apps; a placa de vídeo só acelera o modelo opcional"
          },
          {
            Item: "Internet",
            "O que diz o fabricante": "Os recursos principais funcionam offline após a configuração; busca na web, atualizações e downloads opcionais de modelos exigem internet"
          }
        ],
        note: "Pelo tamanho dos arquivos publicados, os downloads têm cerca de 655 MB (Windows), 1,6 GB (Mac) e 1,5 GB (Linux).",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Como instalar o HeyNixi",
        content: [
          "**Os passos seguem as notas da versão 0.7.**"
        ],
        numberedItems: [
          "Baixe o arquivo do seu sistema em [heynixi.app](https://heynixi.app/) ou na [versão v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) e compare o checksum SHA-256.",
          "Windows: rode o instalador e, se houver aviso, More info e Run anyway. Mac: arraste heynixi para Aplicativos e permita com Abrir Mesmo Assim.",
          "Linux: execute `sudo apt install ./heynixi-linux.deb`, saia da sessão e escolha Ubuntu on Xorg na tela de login.",
          "Permita o microfone, segure Alt direito (Mac: Option direito) e fale em um campo de texto.",
          "Para perguntas e redação, escolha um modelo nas configurações."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos informados pelo fabricante",
        content: [
          "**Do site e das notas da 0.7; alguns recursos chegam primeiro ao Windows.**"
        ],
        items: [
          "**Ditado.** Segure Alt direito (Mac: Option direito), fale, e o texto vai para o campo ativo; segundo o fabricante, grátis e sem limite de palavras.",
          "**Controle por voz.** Clique, digite e role no app aberto, ou, no Windows, entregue uma tarefa inteira. Ele pergunta antes de apertar Pagar, Comprar ou Reservar, mas envia ou apaga se você mandar.",
          "**Comandos de voz.** Abrir apps e sites, timers e lembretes, listas, buscar arquivos e controlar música e volume.",
          "**Explain this.** Pergunte sobre o que está na tela.",
          "**Notas de reunião e ajuda em entrevistas (beta).** As notas são escritas no seu computador; avise todos antes de começar.",
          "**Extras.** 17 habilidades com chave própria, Home Assistant (beta) e \"Undo that\"."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais compatíveis",
        items: [
          "**Fala.** O ditado roda no seu computador; um download opcional do Whisper acrescenta idiomas.",
          "**Modelo conforme a memória de vídeo.** O site sugere Qwen3.5 0.8B até 4 GB, Qwen3.5 2B de 6 a 10 GB e Bonsai 27B a partir de 11 GB.",
          "**Mac.** Com 16 GB de memória ou mais, o site costuma sugerir Bonsai 27B.",
          "**Servidor próprio.** Você pode conectar seu próprio servidor local de modelos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Ditar.** Segure Alt direito (Mac: Option direito) e dite um e-mail ou nota no campo ativo.",
          "**Controlar um app.** Diga \"click File\", \"type hello there\" ou \"scroll down\".",
          "**Perguntar sobre a tela.** Diga \"explain this\".",
          "**Ativar sem as mãos.** Diga \"Hey Nixi\"; dá para desligar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar respostas sem modelo.** Comandos e ditado funcionam sem ele; perguntas e redação precisam.",
          "**Parar no aviso.** As versões não são assinadas; confira o checksum antes de permitir.",
          "**Usar Wayland no Linux.** Por enquanto o Nixi exige a sessão Ubuntu on Xorg.",
          "**Permissões perdidas após atualizar no Mac.** Permita de novo microfone e acessibilidade."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O fabricante diz que o app nunca envia à Nixi seu áudio, transcrições, capturas ou histórico ([heynixi.app/privacy](https://heynixi.app/privacy), atualizada em 28 de dezembro de 2026).** O reconhecimento de fala roda no seu computador. Se você escolher um modelo online como ChatGPT ou Claude, ele recebe o pedido e a conversa e pode receber o que o Nixi sabe, arquivos e conteúdo da tela.",
          "A verificação diária envia versão, sistema e se é a primeira do dia, do mês ou de todas, sem identificador. Relatórios de falha só vão se você quiser. A busca na web (DuckDuckGo com alternativas) é desligada em Settings > Brain > Powers, e a busca de letras via LRCLIB, ativa por padrão, em Settings > Notch."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de Windows, Mac ou Linux que querem ditado e controle por voz grátis** e aceitam uma beta.",
          "**Quem prefere o reconhecimento de fala no próprio computador** e lida bem com o aviso de instalador não assinado.",
          "**Não serve para quem precisa de código-fonte ou de instalador assinado.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        content: [
          "**Outros apps de ditado diferem principalmente em plataformas, licença e forma de pagamento.**"
        ],
        columns: [
          "App",
          "Modelo de preço",
          "Plataformas",
          "Diferença"
        ],
        rows: [
          {
            App: "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Modelo de preço": "Pago, uma vez",
            Plataformas: "macOS, iOS",
            "Diferença": "Código-fonte publicado e modelos de voz locais"
          },
          {
            App: "[Open Wispr](/pt/power-local-llm/open-wispr-review)",
            "Modelo de preço": "Grátis",
            Plataformas: "macOS",
            "Diferença": "Licença MIT, transcreve no Mac"
          },
          {
            App: "[Weesper Neon Flow](/pt/power-local-llm/weesper-neon-flow-review)",
            "Modelo de preço": "Teste de 15 dias; depois pago ou plano grátis limitado",
            Plataformas: "macOS, Windows",
            "Diferença": "O fabricante diz que o reconhecimento roda no seu computador"
          },
          {
            App: "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Modelo de preço": "Freemium",
            Plataformas: "macOS, Windows, Linux, iOS, Android",
            "Diferença": "Escolha de modelos, com opção no aparelho"
          }
        ],
        note: "Confira os termos atuais na página de cada projeto.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Do fabricante",
        content: [
          "Abrar Habib, da Blackwood Research, respondeu a esta análise com duas correções, ambas aplicadas: o [heynixi.app](https://heynixi.app/) oferece, sim, o download para Mac, e um [contrato de licença](https://heynixi.app/eula) está publicado (o app continua de código fechado). O fabricante também confirmou que a verificação diária não pode ser desativada e que nenhum dos dois instaladores está assinado ainda. A nota abaixo traz as palavras do próprio fabricante, não a avaliação independente do PromptQuorum. A versão 0.7.0, anunciada como a próxima na nota, foi publicada em 31 de dezembro de 2026.",
          "“Desde o começo de 2026 tento construir um JARVIS de verdade, que rode totalmente no seu próprio computador. Muita gente está deixando os modelos de IA pequenos mais inteligentes. Eu queria construir a cara deles, algo que até minha mãe e meu pai consigam usar com facilidade. Então criei o HeyNixi: você fala, e ele digita por você, abre seus apps e encontra seus arquivos. Foram meses de trabalho, sozinho. A primeira versão pública saiu em 18 de outubro, e já lancei 13. Muitas correções vieram de pessoas que me contaram o que quebrou.”",
          "“A próxima é a versão 0.7, com notas de reunião, melhor controle dos seus apps por voz e uma primeira versão para Linux. Depois, quero que cada botão e cada configuração funcione por voz. Para a 1.0, planejo instaladores assinados e personalidades e vozes para escolher.”"
        ],
        note: "— Abrar Habib, criador do HeyNixi"
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Por que o Windows avisa ao rodar o instalador?",
            a: "O instalador não é assinado. As notas de versão dizem para clicar em More info e Run anyway; compare antes o checksum SHA-256. O Smart App Control pode bloqueá-lo por completo."
          },
          {
            q: "Posso desligar a verificação diária?",
            a: "A política de privacidade a descreve como sempre ativa e o fabricante confirmou por e-mail que não dá para desligar. Ela envia a versão e o sistema, sem identificador."
          },
          {
            q: "Qual modelo de IA ele usa?",
            a: "Ditado e comandos não precisam de nenhum. Para perguntas e redação há um modelo baixado pelo HeyNixi, seu próprio servidor local ou, para o agente no Windows, uma conta online; com modelo online, seus pedidos vão para esse serviço."
          },
          {
            q: "Quais idiomas ele entende?",
            a: "O site informa ditado em 25 idiomas, ou 49 incluindo hindi com o download opcional do Whisper. Comandos comuns também funcionam em alemão, francês, espanhol, português e italiano, e alguns em outros idiomas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O HeyNixi serve para quem quer ditado e controle por voz grátis no Windows, Mac ou Linux, com o reconhecimento de fala no próprio computador segundo o fabricante. Espere comportamento de beta e instaladores não assinados; se precisar de código aberto ou instalador assinado, veja as alternativas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do HeyNixi](https://heynixi.app/), lido em 1º de janeiro de 2027, e o [blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc), lido em 1º de janeiro de 2027.",
          "[Política de privacidade](https://heynixi.app/privacy), atualizada em 28 de dezembro de 2026.",
          "[Publicação 0.7.0 no GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0), notas e arquivos, 31 de dezembro de 2026.",
          "E-mails do fabricante, 28 e 30 de dezembro de 2026: código fechado, Blackwood Research, Toronto, correções e notas do fabricante.",
          "[Contrato de licença](https://heynixi.app/eula), consultado em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do VoiceInk](/pt/power-local-llm/voiceink-review)",
          "[Análise do Weesper Neon Flow](/pt/power-local-llm/weesper-neon-flow-review)",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "HeyNixiレビュー：無料の音声入力と音声コマンド",
    seoTitle: "HeyNixiレビュー：無料の音声入力と音声コマンド",
    intro: "HeyNixi（公式サイトではNixi）は、Blackwood Research Inc.によるWindows・Mac・Linux向けの無料の音声アシスタント兼音声入力ツール（ベータ版）です。2026年12月31日公開の[0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)では、音声でのクリック、入力、スクロールが加わりました。本レビューは2027年1月1日までに読んだ公式サイト、プライバシーポリシー、ライセンス契約、リリースノート、開発元のメールに基づきます。開発元は2026年12月30日に以前の版を確認しています。",
    metaDescription: "HeyNixiはWindows・Mac・Linux向けの無料音声アシスタント（ベータ）。キーひとつで任意のアプリに音声入力し、音声でクリックやスクロールもできます。",
    twitterDescription: "HeyNixiはWindows・Mac・Linux向けの無料音声アシスタント（ベータ）。キーひとつで任意のアプリに音声入力し、音声でクリックやスクロールもできます。",
    audience: "他のアプリに音声入力し、Windows・Mac・Linuxを音声で操作したい人で、ローカルで動く範囲、無料の範囲、ベータ版インストーラーに必要な操作を先に確認したい方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HeyNixi レビュー",
    targetKeywords: [
      "heynixi レビュー",
      "heynixi ダウンロード",
      "heynixi mac",
      "heynixi プライバシー",
      "nixi 音声アシスタント",
      "heynixi superwhisper 比較"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HeyNixiは使用中のアプリに音声入力でき、バージョン0.7からは音声でクリック、入力、スクロールもできます。** 開発元によると音声認識は手元のコンピューターで動きます。Windows・Mac・Linux向けの無料ベータ版です。",
    quickAnswerTop: {
      ja: {
        question: "HeyNixiは無料ですか？",
        answer: "はい。開発元によると音声入力に語数制限はなく、無料版の内容は今後も無料です。将来、機能や計算能力を追加する有料プランが出る可能性があります。",
        bullets: [
          "右Altキー（Macは右Optionキー）を押しながら話すと、入力中の欄に文字が入ります。",
          "0.7で音声のクリック、入力、スクロールが加わりました。",
          "開発元のメールによるとクローズドソースです。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "HeyNixiを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "HeyNixiとは",
        anchor: "what-is-heynixi"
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
        label: "HeyNixiの導入手順",
        anchor: "setup"
      },
      {
        label: "開発元が挙げる機能",
        anchor: "key-features"
      },
      {
        label: "対応するローカルモデル",
        anchor: "local-models"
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合・代替アプリ",
        anchor: "vs-alternatives"
      },
      {
        label: "開発元より",
        anchor: "from-the-maker"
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
            text: "HeyNixiは、音声入力と音声コマンドに対応するプロプライエタリな無料ベータ版の音声アシスタントで、音声認識と内蔵のAIモデルはお使いのコンピューター上で動作します。"
          },
          {
            type: "plain-terms",
            text: "キーを押したまま話すと、アプリが言葉を入力するか、アプリを開く、タイマーを設定するといった簡単なコマンドを実行します。"
          }
        ],
        items: [
          "バージョン: 0.7.0（2026年12月31日にGitHubで公開）。",
          "料金：無料。開発元のページに有料プランは見つかりませんでした。",
          "開発元：開発元のメールによると、カナダ・トロントのBlackwood Research Inc.。",
          "対応環境: Windows 10/11、Appleシリコン搭載Mac、Ubuntu 24.04。すべてベータ版です。"
        ],
        callouts: [
          {
            type: "note",
            text: "公開ページと開発元のメールに基づきます。PromptQuorumはHeyNixiの実機検証をしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "HeyNixiを入れる前に",
        content: "**まず未署名のインストーラー、1日1回の通信、クローズドソースのライセンスを確認してください。**",
        items: [
          "ダウンロード: [heynixi.app](https://heynixi.app/)でWindows・Mac・Linux版が提供され、[v0.7.0リリース](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)に3ファイルがあります。ダウンロード前にサイトでメールアドレスを求められます。",
          "リリースノートによるとインストーラーは未署名のため、WindowsとmacOSで警告が出ます。Smart App Controlが完全にブロックする場合もあります。",
          "1日1回、バージョンとOSを送信します。[プライバシーポリシー](https://heynixi.app/privacy)にオフにする設定はなく、開発元もメールで確認しています。",
          "アプリはクローズドソースで、開発元は[ライセンス契約](https://heynixi.app/eula)を公開しています。",
          "代替：[VoiceInk](/ja/power-local-llm/voiceink-review)、[Open Wispr](/ja/power-local-llm/open-wispr-review)、[Weesper Neon Flow](/ja/power-local-llm/weesper-neon-flow-review)。"
        ],
        note: "2027年1月1日確認。"
      },
      overview: {
        id: "what-is-heynixi",
        title: "HeyNixiとは",
        content: [
          "**HeyNixiは、画面の上部に常駐するデスクトップ用の音声レイヤーです。**[開発元のサイト](https://heynixi.app/)は、フォーカス中の入力欄への音声入力、下書きモード、アプリやWebサイトを開く、タイマーやリマインダーを設定する、リストを管理する、ファイルを探す、音楽や音量を操作するといったコマンドを説明しています。",
          "公式サイトは製品をNixiと呼び、すべてのアプリを操作できるわけでも、あらゆる依頼を理解できるわけでもないとしています。Windows版の0.7では開いているウィンドウで一連の作業を段階的に進められます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**3つの版は開発元のサイトとGitHubのリリースで提供されています。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "Webサイト",
            "入手先": "[heynixi.app](https://heynixi.app/)"
          },
          {
            "項目": "Windows",
            "入手先": "[heynixi.app](https://heynixi.app/)からダウンロード（先にメール入力）、または[GitHubリリース](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)のheynixi-windows-setup.exe"
          },
          {
            "項目": "Mac（Appleシリコン）",
            "入手先": "[heynixi.app](https://heynixi.app/)のDownload for Mac、または同じ[GitHubリリース](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)のheynixi-mac.dmg"
          },
          {
            "項目": "Linux (Ubuntu 24.04)",
            "入手先": "[GitHubリリース](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)のheynixi-linux.debをaptでインストール"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[heynixi.appのプライバシー](https://heynixi.app/privacy)"
          },
          {
            "項目": "ライセンス契約",
            "入手先": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            "項目": "料金",
            "入手先": "無料"
          }
        ],
        note: "WindowsはMore info、Run anywayの順に選びます。Macは「システム設定」の「プライバシーとセキュリティ」で「このまま開く」を選びます。SHA-256はリリースノートにあります。"
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        content: [
          "**数値はトップページと0.7のリリースノートによります。**"
        ],
        columns: [
          "項目",
          "開発元の説明"
        ],
        rows: [
          {
            "項目": "Windows",
            "開発元の説明": "64ビット版Windows 10/11とマイク"
          },
          {
            "項目": "Mac",
            "開発元の説明": "Appleシリコン（M1以降）"
          },
          {
            "項目": "Linux",
            "開発元の説明": "Ubuntu 24.04（64ビット）、Ubuntu on Xorgでログイン"
          },
          {
            "項目": "ディスクとメモリ",
            "開発元の説明": "空き容量4 GB以上。メモリは8 GB推奨（多数のアプリなら16 GB）。GPUは任意のAIモデルを速くするだけです"
          },
          {
            "項目": "インターネット",
            "開発元の説明": "セットアップ後、主要機能はオフラインで動作。Web検索、更新、任意のモデルのダウンロードには接続が必要"
          }
        ],
        note: "リリースのファイルサイズでは、Windows約655 MB、Mac約1.6 GB、Linux約1.5 GBです。",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "HeyNixiの導入手順",
        content: [
          "**手順は0.7のリリースノートに沿っています。**"
        ],
        numberedItems: [
          "[heynixi.app](https://heynixi.app/)か[v0.7.0リリース](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)からOS用のファイルをダウンロードし、SHA-256を照合します。",
          "Windows: インストーラーを実行し、警告が出たらMore info、Run anyway。Mac: heynixiを「アプリケーション」に移し、「このまま開く」で許可します。",
          "Linux: `sudo apt install ./heynixi-linux.deb` を実行してログアウトし、ログイン画面でUbuntu on Xorgを選びます。",
          "マイクを許可し、右Altキー（Macは右Optionキー）を押して任意の入力欄に話します。",
          "質問や文章作成には、設定でモデルを選びます。"
        ]
      },
      features: {
        id: "key-features",
        title: "開発元が挙げる機能",
        content: [
          "**公式サイトと0.7のリリースノートに基づきます。一部の機能はWindowsが先行します。**"
        ],
        items: [
          "**音声入力。** 右Altキー（Macは右Optionキー）を押して話すと入力欄に入ります。開発元によると無料で語数制限はありません。",
          "**音声操作。** 開いているアプリでクリック、入力、スクロールでき、Windowsでは作業を丸ごと任せることもできます。支払い・購入・予約のボタンは押す前に確認しますが、送信や削除は指示どおり実行します。",
          "**音声コマンド。** アプリやサイトを開く、タイマーやリマインダー、リスト、ファイル検索、音楽と音量の操作。",
          "**Explain this。** 画面の内容について質問できます。",
          "**会議メモと面接サポート（ベータ）。** メモは手元のコンピューターで作成されます。始める前に参加者全員に伝えてください。",
          "**その他。** 個別にオン・オフできる17のスキル、Home Assistant（ベータ）、「Undo that」。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデル",
        items: [
          "**音声。** 音声入力は手元で動き、任意のWhisperで言語が増えます。",
          "**GPUメモリ別のモデル。** 公式サイトは4 GBまでQwen3.5 0.8B、6〜10 GBでQwen3.5 2B、11 GB以上でBonsai 27Bを勧めています。",
          "**Mac。** メモリ16 GB以上なら通常はBonsai 27Bが推奨されます。",
          "**自分のサーバー。** 自分のローカルモデルサーバーを接続できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**音声入力。** 右Altキー（Macは右Optionキー）を押して、メールやメモを入力欄に話します。",
          "**アプリ操作。** 「click File」「type hello there」「scroll down」と言います。",
          "**画面について質問。** 「explain this」と言います。",
          "**ハンズフリー起動。** 「Hey Nixi」と呼びかけます。設定でオフにできます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**モデルなしで回答を期待する。** コマンドと音声入力はモデル不要ですが、質問や文章作成には必要です。",
          "**警告画面で止まる。** 未署名のため警告が出ます。許可する前にSHA-256を確認してください。",
          "**LinuxでWaylandを使う。** 現時点ではUbuntu on Xorgのセッションが必要です。",
          "**Macの更新後に権限が外れる。** マイクとアクセシビリティを再度許可します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**開発元によると、アプリは音声、文字起こし、スクリーンショット、履歴をNixiに送りません（[heynixi.app/privacy](https://heynixi.app/privacy)、2026年12月28日更新）。** 音声認識は手元で動きます。ChatGPTやClaudeなどのオンラインモデルを選ぶと、依頼と会話が送られ、Nixiが知っている情報、ファイル、画面内容が送られる場合もあります。",
          "1日1回の通信はバージョン、OS、その日・その月・通算で初回かどうかを送り、IDは含みません。クラッシュ報告は選んだ場合のみ送信されます。Web検索（DuckDuckGoと代替）はSettings > Brain > Powersで、初期状態でオンの歌詞検索（LRCLIB）はSettings > Notchでオフにできます。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**Windows・Mac・Linuxで無料の音声入力と音声操作を使いたく、**ベータ版を受け入れられる人。",
          "**手元のコンピューターでの音声認識を好み、**未署名インストーラーの警告に対応できる人。",
          "**ソースコードや署名済みインストーラーが必要な人には向きません。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合・代替アプリ",
        content: [
          "**他の音声入力アプリは、主に対応OS、ライセンス、支払い方が違います。**"
        ],
        columns: [
          "アプリ",
          "料金形態",
          "対応OS",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "料金形態": "有料（買い切り）",
            "対応OS": "macOS, iOS",
            "主な違い": "ソース公開と端末内の音声モデル"
          },
          {
            "アプリ": "[Open Wispr](/ja/power-local-llm/open-wispr-review)",
            "料金形態": "無料",
            "対応OS": "macOS",
            "主な違い": "MITライセンス、Mac上で文字起こし"
          },
          {
            "アプリ": "[Weesper Neon Flow](/ja/power-local-llm/weesper-neon-flow-review)",
            "料金形態": "15日間の試用後、有料または制限付き無料",
            "対応OS": "macOS・Windows",
            "主な違い": "開発元によると認識はPC上"
          },
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "料金形態": "フリーミアム",
            "対応OS": "macOS・Windows・Linux・iOS・Android",
            "主な違い": "端末内を含むモデル選択"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "開発元より",
        content: [
          "Blackwood ResearchのAbrar Habib氏がこのレビューに2点の訂正を寄せ、どちらも反映しました。[heynixi.app](https://heynixi.app/)はMac版のダウンロードを提供しており、[ライセンス契約](https://heynixi.app/eula)も公開されています（アプリはクローズドソースのままです）。開発元は、1日1回の通信をオフにできないこと、どちらのインストーラーもまだ署名されていないことも確認しました。以下のメモは開発元自身の言葉であり、PromptQuorumの独立した評価ではありません。 メモで次と予告されたバージョン0.7.0は、2026年12月31日に公開されました。",
          "「私は2026年の初めから、完全に自分のコンピューター上で動く、現実の「JARVIS」を作ろうとしてきました。多くの人が小さなAIモデルを賢くしています。私は、そのモデルの「顔」となる、両親でも簡単に使えるものを作りたかったのです。 そうして作ったのがHeyNixiです。話しかけると、代わりに入力し、アプリを開き、ファイルを探してくれます。 何か月もかけて、一人で作りました。最初の公開バージョンは10月18日に出て、これまでに13のバージョンを公開しました。修正の多くは、何が壊れたかを教えてくれた人たちのおかげです。」",
          "「次はバージョン0.7で、会議メモ、音声によるアプリ操作の改善、最初のLinux版を予定しています。その後は、すべてのボタンと設定を音声で操作できるようにしたいと考えています。1.0では、署名付きインストーラーと、選べる人格と音声を計画しています。」"
        ],
        note: "— HeyNixi開発者 Abrar Habib氏"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "インストーラー実行時にWindowsが警告するのはなぜですか？",
            a: "インストーラーが未署名だからです。リリースノートはMore info、Run anywayの順に選ぶよう案内しています。先にSHA-256を照合してください。Smart App Controlが完全にブロックする場合があります。"
          },
          {
            q: "1日1回の通信はオフにできますか？",
            a: "プライバシーポリシーは常時オンとしており、開発元もオフにできないとメールで確認しています。送るのはバージョンとOSで、IDはありません。"
          },
          {
            q: "どのAIモデルを使いますか？",
            a: "音声入力とコマンドにはモデル不要です。質問や文章作成には、HeyNixiがダウンロードするモデル、自分のローカルサーバーを使え、Windowsのエージェントではオンラインのアカウントも使えます。オンラインモデルでは依頼がそのサービスに送られます。"
          },
          {
            q: "対応言語は？",
            a: "公式サイトによると音声入力は25言語、任意のWhisperを追加するとヒンディー語を含む49言語です。よく使うコマンドはドイツ語、フランス語、スペイン語、ポルトガル語、イタリア語でも使え、一部は他の言語にも対応します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "HeyNixiは、Windows・Mac・Linuxで無料の音声入力と音声操作を使いたい人に向いています。開発元によると音声認識は手元で動きます。ベータらしい挙動と未署名インストーラーを想定し、オープンソースや署名付きが必要なら代替を検討してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[HeyNixi公式サイト](https://heynixi.app/)（2027年1月1日確認）と[blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc)（2027年1月1日確認）。",
          "[プライバシーポリシー](https://heynixi.app/privacy)（2026年12月28日更新）。",
          "[GitHubリリース0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)のノートとファイル（2026年12月31日）。",
          "開発元からのメール（2026年12月28日・30日）：クローズドソース、Blackwood Research、トロント、訂正と開発元のメモ。",
          "[ライセンス契約](https://heynixi.app/eula)、2027年1月1日閲覧。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[VoiceInkレビュー](/ja/power-local-llm/voiceink-review)",
          "[Weesper Neon Flowレビュー](/ja/power-local-llm/weesper-neon-flow-review)",
          "[ローカルAIソフト一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "HeyNixi 评测：免费语音输入与语音命令",
    seoTitle: "HeyNixi 评测：免费语音输入与语音命令",
    intro: "HeyNixi（官网称 Nixi）是 Blackwood Research Inc. 推出的免费语音助手与听写工具，支持 Windows、Mac 和 Linux，处于测试阶段。2026 年 12 月 31 日发布的 [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 版新增语音点击、输入和滚动。本评测依据截至 2027 年 1 月 1 日阅读的官网、隐私政策、许可协议、发布说明和开发商邮件；开发商于 2026 年 12 月 30 日审阅过较早版本。",
    metaDescription: "HeyNixi 是面向 Windows、Mac 和 Linux 的免费语音助手（测试版）：按一个键即可向任意应用听写，还能用语音点击和滚动。",
    twitterDescription: "HeyNixi 是面向 Windows、Mac 和 Linux 的免费语音助手（测试版）：按一个键即可向任意应用听写，还能用语音点击和滚动。",
    audience: "想向其他应用语音输入、用语音操控 Windows、Mac 或 Linux 电脑，并希望先弄清哪些在本地运行、哪些免费、测试版安装程序有何要求的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HeyNixi 评测",
    targetKeywords: [
      "heynixi 评测",
      "heynixi 下载",
      "heynixi mac",
      "heynixi 隐私",
      "nixi 语音助手",
      "heynixi 对比 superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HeyNixi 能向当前应用听写，从 0.7 版起还能用语音点击、输入和滚动。** 开发商称语音识别在你的电脑上运行。它是面向 Windows、Mac 和 Linux 的免费测试版。",
    quickAnswerTop: {
      zh: {
        question: "HeyNixi 免费吗？",
        answer: "是的。据开发商称，听写没有字数限制，免费版中的内容会一直免费。将来可能推出订阅，增加功能或算力。",
        bullets: [
          "按住右 Alt（Mac 为右 Option） 说话，文字输入到当前输入框。",
          "0.7 版新增语音点击、输入和滚动。",
          "据开发商邮件，闭源。"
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
        label: "安装 HeyNixi 之前",
        anchor: "before-you-install"
      },
      {
        label: "HeyNixi 是什么",
        anchor: "what-is-heynixi"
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
        label: "如何安装 HeyNixi",
        anchor: "setup"
      },
      {
        label: "开发商列出的功能",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "同类与替代工具",
        anchor: "vs-alternatives"
      },
      {
        label: "开发商的话",
        anchor: "from-the-maker"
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
            text: "HeyNixi 是一款专有的免费测试版语音助手，提供听写和语音指令，语音识别和内置 AI 模型在你的电脑上运行。"
          },
          {
            type: "plain-terms",
            text: "按住一个键说话，应用就会输入你说的话，或执行打开应用、设置计时器之类的简单指令。"
          }
        ],
        items: [
          "版本：0.7.0，2026 年 12 月 31 日在 GitHub 发布。",
          "价格：免费，开发商页面上没有找到付费方案。",
          "开发商：据开发商邮件，Blackwood Research Inc. 位于加拿大多伦多。",
          "平台：Windows 10/11、Apple 芯片 Mac 和 Ubuntu 24.04，均为测试版。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据公开页面和开发商邮件；PromptQuorum 未对 HeyNixi 做实机试用。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 HeyNixi 之前",
        content: "**请先确认安装程序未签名、每日联网检查以及闭源许可这几点。**",
        items: [
          "下载：[heynixi.app](https://heynixi.app/) 提供 Windows、Mac 和 Linux 版本，[v0.7.0 发布页](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 列出三个文件；下载前网站会要求填写邮箱。",
          "发布说明称安装程序未签名，因此 Windows 和 macOS 会弹出警告，Windows 的 Smart App Control 可能完全拦截安装程序。",
          "每天一次的联网检查会发送版本和系统信息；[隐私页面](https://heynixi.app/privacy) 未提供关闭选项，开发商也在邮件中确认。",
          "该应用为闭源软件，开发商公布了[许可协议](https://heynixi.app/eula)。",
          "替代工具：[VoiceInk](/zh/power-local-llm/voiceink-review)、[Open Wispr](/zh/power-local-llm/open-wispr-review) 或 [Weesper Neon Flow](/zh/power-local-llm/weesper-neon-flow-review)。"
        ],
        note: "2027 年 1 月 1 日查阅。"
      },
      overview: {
        id: "what-is-heynixi",
        title: "HeyNixi 是什么",
        content: [
          "**HeyNixi 是桌面上的一层语音交互，位于屏幕顶部。**[开发商官网](https://heynixi.app/)介绍了向任意光标所在的输入框听写、起草模式，以及打开应用和网站、设置计时器和提醒、记清单、查找文件、控制音乐和音量的指令。",
          "官网称该产品为 Nixi，并说明它无法操作所有应用，也不能理解所有请求。在 Windows 上，0.7 版可以在当前打开的窗口中逐步完成整项任务。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**三个版本均在开发商官网和 GitHub 发布页提供。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[heynixi.app](https://heynixi.app/)"
          },
          {
            "项目": "Windows",
            "获取方式": "在 [heynixi.app](https://heynixi.app/) 下载（需先填邮箱），或从 [GitHub 发布页](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 下载 heynixi-windows-setup.exe"
          },
          {
            "项目": "Mac（Apple 芯片）",
            "获取方式": "在 [heynixi.app](https://heynixi.app/) 点 Download for Mac，或从同一 [GitHub 发布页](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 下载 heynixi-mac.dmg"
          },
          {
            "项目": "Linux (Ubuntu 24.04)",
            "获取方式": "从 [GitHub 发布页](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 下载 heynixi-linux.deb，用 apt 安装"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[heynixi.app 隐私政策](https://heynixi.app/privacy)"
          },
          {
            "项目": "许可协议",
            "获取方式": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          }
        ],
        note: "Windows 上点 More info 再点 Run anyway；Mac 上打开“系统设置”的“隐私与安全性”，点“仍要打开”。发布说明中提供 SHA-256 校验值。"
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**数据来自官网首页和 0.7 发布说明。**"
        ],
        columns: [
          "项目",
          "开发商说明"
        ],
        rows: [
          {
            "项目": "Windows",
            "开发商说明": "64 位 Windows 10 或 11 及麦克风"
          },
          {
            "项目": "Mac",
            "开发商说明": "Apple 芯片（M1 或更新）"
          },
          {
            "项目": "Linux",
            "开发商说明": "64 位 Ubuntu 24.04，以 Ubuntu on Xorg 登录"
          },
          {
            "项目": "磁盘与内存",
            "开发商说明": "至少 4 GB 可用空间；建议 8 GB 内存，应用多时 16 GB；显卡只用于加速可选的模型"
          },
          {
            "项目": "网络",
            "开发商说明": "安装完成后核心功能可离线使用；网页搜索、更新和可选的模型下载需要联网"
          }
        ],
        note: "按发布文件大小，Windows 下载约 655 MB，Mac 约 1.6 GB，Linux 约 1.5 GB。",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "如何安装 HeyNixi",
        content: [
          "**步骤按照 0.7 发布说明排列。**"
        ],
        numberedItems: [
          "从 [heynixi.app](https://heynixi.app/) 或 [v0.7.0 发布页](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 下载对应系统的文件，并核对 SHA-256。",
          "Windows：运行安装程序，如有警告点 More info 和 Run anyway。Mac：把 heynixi 拖入“应用程序”，用“仍要打开”放行。",
          "Linux：运行 `sudo apt install ./heynixi-linux.deb`，注销后在登录界面选择 Ubuntu on Xorg。",
          "允许麦克风，按住右 Alt（Mac 为右 Option） 对任意输入框说话。",
          "提问和写作时，在设置中选择一个模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "开发商列出的功能",
        content: [
          "**依据官网和 0.7 发布说明；部分功能先在 Windows 上提供。**"
        ],
        items: [
          "**听写。** 按住右 Alt（Mac 为右 Option） 说话，文字进入当前输入框；开发商称免费且无字数限制。",
          "**语音操控。** 在打开的应用中点击、输入、滚动，在 Windows 上还可以交给它整项任务。按下支付、购买或预订按钮前会询问，但你让它发送或删除时它会照做。",
          "**语音命令。** 打开应用和网站、设置计时器和提醒、记清单、查找文件、控制音乐和音量。",
          "**Explain this。** 就屏幕内容提问。",
          "**会议记录与面试辅助（测试版）。** 记录写在你的电脑上；开始前请告知在场所有人。",
          "**其他。** 17 个可单独开关的技能、Home Assistant（测试版）和“Undo that”。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**语音。** 听写在本机运行；可选的 Whisper 下载增加语言。",
          "**按显存选模型。** 官网建议 4 GB 以内用 Qwen3.5 0.8B，6 到 10 GB 用 Qwen3.5 2B，11 GB 起用 Bonsai 27B。",
          "**Mac。** 内存 16 GB 及以上时官网通常建议 Bonsai 27B。",
          "**自有服务器。** 可以连接自己的本地模型服务器。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**听写。** 按住右 Alt（Mac 为右 Option），把邮件或笔记说进当前输入框。",
          "**操控应用。** 说“click File”、“type hello there”或“scroll down”。",
          "**询问屏幕内容。** 说“explain this”。",
          "**免手唤醒。** 说“Hey Nixi”，可在设置中关闭。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没有模型却期待回答。** 命令和听写无需模型；提问和写作需要。",
          "**停在警告界面。** 版本未签名；放行前先核对校验值。",
          "**在 Linux 上使用 Wayland。** 目前 Nixi 需要 Ubuntu on Xorg 会话。",
          "**Mac 更新后权限丢失。** 重新允许麦克风和辅助功能。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**开发商称应用从不向 Nixi 上传音频、转写、截图或历史记录（[heynixi.app/privacy](https://heynixi.app/privacy)，2026 年 12 月 28 日更新）。** 语音识别在本机运行。如果选择 ChatGPT 或 Claude 等在线模型，它会收到你的请求和对话，也可能收到 Nixi 掌握的信息、文件和屏幕内容。",
          "每日检查发送版本、系统以及是否为当日、当月或首次检查，不含 ID。崩溃报告只在你同意时发送。网页搜索（DuckDuckGo 及备用服务）可在 Settings > Brain > Powers 关闭，默认开启的 LRCLIB 歌词查询可在 Settings > Notch 关闭。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**想在 Windows、Mac 或 Linux 上免费听写和语音操控，**且能接受测试版的用户。",
          "**偏好在自己电脑上做语音识别，**能应对未签名安装程序警告的人。",
          "**需要源代码或已签名安装程序的人不适合。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类与替代工具",
        content: [
          "**其他听写应用的差别主要在平台、许可证和付费方式上。**"
        ],
        columns: [
          "应用",
          "收费方式",
          "平台",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "收费方式": "付费，一次性",
            "平台": "macOS, iOS",
            "主要区别": "公开源代码，使用本地语音模型"
          },
          {
            "应用": "[Open Wispr](/zh/power-local-llm/open-wispr-review)",
            "收费方式": "免费",
            "平台": "macOS",
            "主要区别": "MIT 许可证，在 Mac 上转写"
          },
          {
            "应用": "[Weesper Neon Flow](/zh/power-local-llm/weesper-neon-flow-review)",
            "收费方式": "15 天试用后付费，或使用受限免费版",
            "平台": "macOS、Windows",
            "主要区别": "开发商称识别在你的电脑上运行"
          },
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "收费方式": "免费增值",
            "平台": "macOS、Windows、Linux、iOS、Android",
            "主要区别": "可选模型，含设备端选项"
          }
        ],
        note: "最新条款请查看各项目页面。",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "开发商的话",
        content: [
          "Blackwood Research 的 Abrar Habib 就本评测提出了两处更正，均已采纳：[heynixi.app](https://heynixi.app/) 确实提供 Mac 版下载，并且公布了[许可协议](https://heynixi.app/eula)（该应用仍为闭源）。开发商还确认，每日联网检查无法关闭，且两个安装程序目前都未签名。以下留言是开发商本人的原话，不是 PromptQuorum 的独立评估。 留言中预告的下一版 0.7.0 已于 2026 年 12 月 31 日发布。",
          "“从2026年初开始，我一直想做一个现实版的 JARVIS，完全在你自己的电脑上运行。很多人在让小型 AI 模型变得更聪明，我想为它们做一个“门面”，让我的爸爸妈妈也能轻松使用。 于是我做了 HeyNixi：你开口说，它替你打字、打开你的应用、查找你的文件。 这花了我几个月的时间，都是我一个人完成的。第一个公开版本在10月18日发布，到目前为止我已经发布了13个版本。很多修复来自用户告诉我哪里出了问题。”",
          "“下一个是 0.7 版，将加入会议笔记、更好的语音控制应用功能，以及首个 Linux 版本。之后，我希望每个按钮和每项设置都能用语音操作。1.0 版计划提供签名的安装程序，以及可选择的个性和声音。”"
        ],
        note: "— HeyNixi 开发者 Abrar Habib"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "为什么运行安装程序时 Windows 会警告？",
            a: "因为安装程序未签名。发布说明让你点 More info 再点 Run anyway；请先核对 SHA-256。Smart App Control 可能完全拦截它。"
          },
          {
            q: "能关闭每日联网检查吗？",
            a: "隐私政策称其始终开启，开发商也在邮件中确认无法关闭。它发送版本和系统信息，不含 ID。"
          },
          {
            q: "它用哪个 AI 模型？",
            a: "听写和命令不需要模型。提问和写作可用 HeyNixi 下载的模型、自己的本地服务器，Windows 上的代理还可使用在线账户；使用在线模型时，请求会发给该服务。"
          },
          {
            q: "支持哪些语言？",
            a: "官网称听写支持 25 种语言，加装可选的 Whisper 后为 49 种（含印地语）。常用命令也支持德语、法语、西班牙语、葡萄牙语和意大利语，部分支持其他语言。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "HeyNixi 适合想在 Windows、Mac 或 Linux 上免费听写和语音操控的人，开发商称语音识别在本机进行。请预期测试版行为和未签名安装程序；如需开源或签名安装程序，请看替代产品。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[HeyNixi 官网](https://heynixi.app/)（2027 年 1 月 1 日查阅）及其[blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc)（2027 年 1 月 1 日查阅）。",
          "[隐私政策](https://heynixi.app/privacy)，2026 年 12 月 28 日更新。",
          "[GitHub 0.7.0 发布页](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)的说明与文件，2026 年 12 月 31 日。",
          "开发商2026年12月28日和30日的邮件：闭源，Blackwood Research，多伦多，更正和开发商留言。",
          "[许可协议](https://heynixi.app/eula)，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[VoiceInk 评测](/zh/power-local-llm/voiceink-review)",
          "[Weesper Neon Flow 评测](/zh/power-local-llm/weesper-neon-flow-review)",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة HeyNixi: إملاء وأوامر صوتية مجانية",
    seoTitle: "مراجعة HeyNixi: إملاء وأوامر صوتية مجانية",
    intro: "HeyNixi (يسمّيه موقعه Nixi) مساعد صوتي وأداة إملاء مجانية من Blackwood Research Inc. لأنظمة Windows وMac وLinux، في مرحلة تجريبية. يضيف الإصدار [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) المنشور في 31 ديسمبر 2026 النقر والكتابة والتمرير بالصوت. تستند هذه المراجعة إلى الموقع وسياسة الخصوصية واتفاقية الترخيص وملاحظات الإصدار ورسائل من المطوّر قُرئت حتى 1 يناير 2027؛ وقد راجع المطوّر نسخة أقدم منها في 30 ديسمبر 2026.",
    metaDescription: "HeyNixi مساعد صوتي مجاني لأنظمة Windows وMac وLinux (تجريبي): أملِ في أي تطبيق بمفتاح واحد، أو انقر ومرّر بصوتك.",
    twitterDescription: "HeyNixi مساعد صوتي مجاني لأنظمة Windows وMac وLinux (تجريبي): أملِ في أي تطبيق بمفتاح واحد، أو انقر ومرّر بصوتك.",
    audience: "من يريد الإملاء داخل تطبيقات أخرى والتحكم بصوته في حاسوب Windows أو Mac أو Linux، ويرغب في معرفة ما يعمل محليًا وما هو مجاني وما يطلبه مثبّت النسخة التجريبية.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة HeyNixi",
    targetKeywords: [
      "مراجعة heynixi",
      "تحميل heynixi",
      "heynixi لنظام mac",
      "خصوصية heynixi",
      "مساعد nixi الصوتي",
      "heynixi مقابل superwhisper"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح لك HeyNixi الإملاء في التطبيق النشط، ومنذ الإصدار 0.7 النقر والكتابة والتمرير بالصوت.** يقول المطوّر إن التعرف على الكلام يعمل على حاسوبك. وهو نسخة تجريبية مجانية لأنظمة Windows وMac وLinux.",
    quickAnswerTop: {
      ar: {
        question: "هل HeyNixi مجاني؟",
        answer: "نعم، بحسب المطوّر: الإملاء بلا حدّ للكلمات وكل ما في النسخة المجانية يبقى مجانيًا. وقد يضيف اشتراك مستقبلي ميزات أو قدرة حوسبة.",
        bullets: [
          "اضغط Alt الأيمن (على Mac: ‏Option الأيمن) وتحدّث فيُكتب النص في الحقل النشط.",
          "يضيف الإصدار 0.7 النقر والكتابة والتمرير بالصوت.",
          "مغلق المصدر، وفق رسالة المطوّر."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت HeyNixi",
        anchor: "before-you-install"
      },
      {
        label: "ما هو HeyNixi؟",
        anchor: "what-is-heynixi"
      },
      {
        label: "الحصول على التطبيق",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد HeyNixi",
        anchor: "setup"
      },
      {
        label: "الميزات التي يذكرها المطوّر",
        anchor: "key-features"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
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
        label: "من المطوّر",
        anchor: "from-the-maker"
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
        label: "مقالات ذات صلة",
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
            text: "HeyNixi مساعد صوتي مجاني ومغلق المصدر في مرحلة تجريبية، يوفّر الإملاء والأوامر الصوتية، ويعمل التعرف على الكلام ونموذج ذكاء اصطناعي مدمج على حاسوبك."
          },
          {
            type: "plain-terms",
            text: "تضغط مفتاحًا وتتكلم، فيكتب التطبيق كلامك أو ينفّذ أمرًا بسيطًا مثل فتح تطبيق أو ضبط مؤقت."
          }
        ],
        items: [
          "الإصدار: 0.7.0، نُشر على GitHub في 31 ديسمبر 2026.",
          "السعر: مجاني، ولم نجد خطة مدفوعة في صفحات المطوّر.",
          "المطوّر: Blackwood Research Inc.، ومقرها تورنتو في كندا بحسب رسالة المطوّر.",
          "المنصات: Windows 10 أو 11 وأجهزة Mac بمعالج Apple وUbuntu 24.04، وكلها تجريبية."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى صفحات منشورة ورسائل من المطوّر؛ لم تختبر PromptQuorum برنامج HeyNixi عمليًا."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت HeyNixi",
        content: "**تحقّق أولًا من المثبّتين غير الموقّعين والفحص اليومي والترخيص مغلق المصدر.**",
        items: [
          "التنزيل: يوفّر [heynixi.app](https://heynixi.app/) نسخ Windows وMac وLinux، ويضم [إصدار v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) الملفات الثلاثة؛ ويطلب الموقع بريدك قبل التنزيل.",
          "المثبّتات غير موقّعة بحسب ملاحظات الإصدار، لذا يعرض Windows وmacOS تحذيرات، وقد يحظر Smart App Control المثبّت تمامًا.",
          "يُرسل فحص يومي الإصدار والنظام؛ ولا تذكر [صفحة الخصوصية](https://heynixi.app/privacy) خيارًا لإيقافه، وقد أكد المطوّر ذلك بالبريد.",
          "التطبيق مغلق المصدر، وينشر المطوّر [اتفاقية ترخيص](https://heynixi.app/eula).",
          "البدائل: [VoiceInk](/ar/power-local-llm/voiceink-review) أو [Open Wispr](/ar/power-local-llm/open-wispr-review) أو [Weesper Neon Flow](/ar/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "قُرئ في 1 يناير 2027."
      },
      overview: {
        id: "what-is-heynixi",
        title: "ما هو HeyNixi؟",
        content: [
          "**HeyNixi طبقة صوتية لسطح المكتب تظهر في أعلى الشاشة.** يصف [موقع المطوّر](https://heynixi.app/) الإملاء في أي حقل نصي نشط، ووضع صياغة، وأوامر لفتح التطبيقات والمواقع وضبط المؤقتات والتذكيرات وحفظ قائمة والبحث عن الملفات والتحكم بالموسيقى والصوت.",
          "يسمّي الموقع المنتج Nixi ويقول إنه لا يستطيع تشغيل كل تطبيق ولا فهم كل طلب. وعلى Windows يمكن للإصدار 0.7 إنجاز مهمة كاملة خطوة بخطوة في النافذة المفتوحة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على التطبيق",
        content: [
          "**تتوفر النسخ الثلاث على موقع المطوّر وفي إصداراته على GitHub.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[heynixi.app](https://heynixi.app/)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "نزّل من [heynixi.app](https://heynixi.app/) (يُطلب البريد أولًا) أو heynixi-windows-setup.exe من [إصدار GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)"
          },
          {
            "الخيار": "Mac (معالج Apple)",
            "طريقة الحصول": "Download for Mac على [heynixi.app](https://heynixi.app/) أو heynixi-mac.dmg من [إصدار GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) نفسه"
          },
          {
            "الخيار": "Linux (Ubuntu 24.04)",
            "طريقة الحصول": "heynixi-linux.deb من [إصدار GitHub](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)، ويُثبّت بأداة apt"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[خصوصية heynixi.app](https://heynixi.app/privacy)"
          },
          {
            "الخيار": "اتفاقية الترخيص",
            "طريقة الحصول": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني"
          }
        ],
        note: "على Windows اختر More info ثم Run anyway؛ وعلى Mac افتح إعدادات النظام ثم الخصوصية والأمن ثم «فتح على أي حال». تتوفر بصمات SHA-256 في ملاحظات الإصدار."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**الأرقام من الصفحة الرئيسية وملاحظات الإصدار 0.7.**"
        ],
        columns: [
          "البند",
          "ما يذكره المطوّر"
        ],
        rows: [
          {
            "البند": "Windows",
            "ما يذكره المطوّر": "Windows 10 أو 11 بمعمارية 64 بت وميكروفون"
          },
          {
            "البند": "Mac",
            "ما يذكره المطوّر": "معالج Apple (M1 أو أحدث)"
          },
          {
            "البند": "Linux",
            "ما يذكره المطوّر": "Ubuntu 24.04 بمعمارية 64 بت، بجلسة Ubuntu on Xorg"
          },
          {
            "البند": "القرص والذاكرة",
            "ما يذكره المطوّر": "4 GB فارغة على الأقل؛ يُقترح 8 GB من الذاكرة و16 GB مع تطبيقات كثيرة؛ بطاقة الرسوميات تسرّع النموذج الاختياري فقط"
          },
          {
            "البند": "الإنترنت",
            "ما يذكره المطوّر": "تعمل الميزات الأساسية دون إنترنت بعد الإعداد؛ ويلزمه البحث على الويب والتحديثات وتنزيل النماذج الاختيارية"
          }
        ],
        note: "بحسب حجم ملفات الإصدار تبلغ التنزيلات نحو 655 MB لنظام Windows و1.6 GB لنظام Mac و1.5 GB لنظام Linux.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد HeyNixi",
        content: [
          "**الخطوات تتبع ملاحظات الإصدار 0.7.**"
        ],
        numberedItems: [
          "نزّل ملف نظامك من [heynixi.app](https://heynixi.app/) أو [إصدار v0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) وقارن بصمة SHA-256.",
          "Windows: شغّل المثبّت، وعند التحذير اختر More info ثم Run anyway. وعلى Mac اسحب heynixi إلى التطبيقات واسمح به عبر «فتح على أي حال».",
          "Linux: نفّذ `sudo apt install ./heynixi-linux.deb` ثم سجّل الخروج واختر Ubuntu on Xorg في شاشة الدخول.",
          "اسمح بالميكروفون، واضغط Alt الأيمن (على Mac: ‏Option الأيمن) وتحدّث في أي حقل نصي.",
          "للأسئلة والكتابة اختر نموذجًا من الإعدادات."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات التي يذكرها المطوّر",
        content: [
          "**من الموقع وملاحظات الإصدار 0.7؛ بعض الميزات تصل إلى Windows أولًا.**"
        ],
        items: [
          "**الإملاء.** اضغط Alt الأيمن (على Mac: ‏Option الأيمن) وتحدّث فيصل النص إلى الحقل النشط؛ ويقول المطوّر إنه مجاني بلا حدّ للكلمات.",
          "**التحكم بالصوت.** انقر واكتب ومرّر في التطبيق المفتوح، أو سلّمه على Windows مهمة كاملة. يسأل قبل الضغط على زر دفع أو شراء أو حجز، لكنه يرسل أو يحذف متى طلبت.",
          "**الأوامر الصوتية.** فتح التطبيقات والمواقع، المؤقتات والتذكيرات، القوائم، البحث عن الملفات، التحكم في الموسيقى والصوت.",
          "**Explain this.** اسأل عمّا يظهر على الشاشة.",
          "**محاضر الاجتماعات ومساعدة المقابلات (تجريبي).** تُكتب على حاسوبك؛ أبلغ الجميع قبل البدء.",
          "**إضافات.** 17 مهارة لكل منها مفتاح، وHome Assistant (تجريبي)، وأمر «Undo that»."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**الكلام.** يعمل الإملاء على حاسوبك، ويضيف تنزيل Whisper الاختياري لغات.",
          "**النموذج حسب ذاكرة الرسوميات.** يقترح الموقع Qwen3.5 0.8B حتى 4 GB، وQwen3.5 2B من 6 إلى 10 GB، وBonsai 27B من 11 GB.",
          "**Mac.** مع 16 GB من الذاكرة أو أكثر يقترح الموقع عادةً Bonsai 27B.",
          "**خادمك الخاص.** يمكنك ربط خادم نماذج محلي خاص بك."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**الإملاء.** اضغط Alt الأيمن (على Mac: ‏Option الأيمن) وأملِ بريدًا أو ملاحظة في الحقل النشط.",
          "**التحكم في تطبيق.** قل \"click File\" أو \"type hello there\" أو \"scroll down\".",
          "**السؤال عن الشاشة.** قل \"explain this\".",
          "**الإيقاظ دون يدين.** قل \"Hey Nixi\"، ويمكن إيقاف ذلك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع إجابات دون نموذج.** تعمل الأوامر والإملاء بدونه، أما الأسئلة والكتابة فتحتاجه.",
          "**التوقف عند التحذير.** النسخ غير موقّعة؛ تحقق من البصمة قبل السماح.",
          "**استخدام Wayland على Linux.** يحتاج Nixi حاليًا إلى جلسة Ubuntu on Xorg.",
          "**ضياع الأذونات بعد تحديث Mac.** اسمح بالميكروفون وتسهيلات الاستخدام من جديد."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**يقول المطوّر إن التطبيق لا يرفع إلى Nixi صوتك أو النصوص أو لقطات الشاشة أو السجل ([heynixi.app/privacy](https://heynixi.app/privacy)، محدّثة في 28 ديسمبر 2026).** يعمل التعرف على الكلام على حاسوبك. وإن اخترت نموذجًا عبر الإنترنت مثل ChatGPT أو Claude فإنه يتلقى طلبك والمحادثة، وقد يتلقى ما يعرفه Nixi وملفات ومحتوى الشاشة.",
          "يرسل الفحص اليومي الإصدار والنظام وما إذا كان الأول في اليوم أو الشهر أو على الإطلاق، دون معرّف. ولا تُرسل تقارير الأعطال إلا باختيارك. يمكن إيقاف البحث في الويب (DuckDuckGo مع بدائل) من Settings > Brain > Powers، وبحث كلمات الأغاني عبر LRCLIB المفعّل افتراضيًا من Settings > Notch."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Windows أو Mac أو Linux الذين يريدون إملاءً وتحكمًا صوتيًا مجانيين** ويقبلون نسخة تجريبية.",
          "**من يفضّل التعرف على الكلام على حاسوبه** ولا يمانع تحذير المثبّت غير الموقّع.",
          "**لا يناسب من يحتاجون إلى شيفرة مصدرية أو مثبّت موقّع.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        content: [
          "**تختلف تطبيقات الإملاء الأخرى أساسًا في المنصات والترخيص وطريقة الدفع.**"
        ],
        columns: [
          "التطبيق",
          "نموذج السعر",
          "المنصات",
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "نموذج السعر": "مدفوع، مرة واحدة",
            "المنصات": "macOS, iOS",
            "الفرق الأبرز": "شيفرة منشورة ونماذج كلام على الجهاز"
          },
          {
            "التطبيق": "[Open Wispr](/ar/power-local-llm/open-wispr-review)",
            "نموذج السعر": "مجاني",
            "المنصات": "macOS",
            "الفرق الأبرز": "ترخيص MIT، ويفرّغ الصوت على Mac"
          },
          {
            "التطبيق": "[Weesper Neon Flow](/ar/power-local-llm/weesper-neon-flow-review)",
            "نموذج السعر": "تجربة 15 يومًا ثم مدفوع أو خطة مجانية محدودة",
            "المنصات": "macOS وWindows",
            "الفرق الأبرز": "يقول المطوّر إن التعرف يعمل على حاسوبك"
          },
          {
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "نموذج السعر": "مجاني مع ترقية",
            "المنصات": "macOS وWindows وLinux وiOS وAndroid",
            "الفرق الأبرز": "اختيار النماذج ومنها على الجهاز"
          }
        ],
        note: "راجع الشروط الحالية في صفحة كل مشروع.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "من المطوّر",
        content: [
          "ردّ Abrar Habib من Blackwood Research على هذه المراجعة بتصحيحين، وقد طُبّقا معًا: يوفّر [heynixi.app](https://heynixi.app/) فعلًا تنزيل Mac، وتوجد [اتفاقية ترخيص](https://heynixi.app/eula) منشورة (والتطبيق يبقى مغلق المصدر). وأكد المطوّر أيضًا أن الفحص اليومي لا يمكن إيقافه وأن أيًّا من المثبّتين لم يُوقَّع بعد. الملاحظة أدناه من كلام المطوّر نفسه، وليست تقييم PromptQuorum المستقل. نُشر الإصدار 0.7.0، المعلن في الملاحظة بوصفه التالي، في 31 ديسمبر 2026.",
          "«أحاول منذ بداية 2026 أن أبني «جارفيس» حقيقيًا يعمل بالكامل على حاسوبك الخاص. يعمل كثيرون على جعل نماذج الذكاء الاصطناعي الصغيرة أذكى، وأردت أن أبني لها الواجهة، شيئًا يستطيع حتى أبي وأمي استخدامه بسهولة. فبنيت HeyNixi: تتكلم، فيكتب عنك، ويفتح تطبيقاتك، ويجد ملفاتك. استغرق الأمر شهورًا من العمل، وحدي. صدرت أول نسخة عامة في 18 أكتوبر، وأصدرت حتى الآن 13 نسخة. جاء كثير من الإصلاحات من أشخاص أخبروني بما تعطّل.»",
          "«التالي هو الإصدار 0.7، ويضم ملاحظات الاجتماعات وتحكمًا صوتيًا أفضل في تطبيقاتك ونسخة أولى لنظام Linux. بعد ذلك أريد أن يعمل كل زر وكل إعداد بالصوت. وفي الإصدار 1.0 أخطط لمثبّتات موقّعة وشخصيات وأصوات للاختيار منها.»"
        ],
        note: "— Abrar Habib، مطوّر HeyNixi"
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "لماذا يحذّرني Windows عند تشغيل المثبّت؟",
            a: "لأن المثبّت غير موقّع. تقول ملاحظات الإصدار اختر More info ثم Run anyway؛ وقارن بصمة SHA-256 أولًا. وقد يحظره Smart App Control تمامًا."
          },
          {
            q: "هل يمكنني إيقاف الفحص اليومي؟",
            a: "تصفه سياسة الخصوصية بأنه مفعّل دائمًا، وأكد المطوّر بالبريد أنه لا يمكن إيقافه. يرسل الإصدار والنظام دون معرّف."
          },
          {
            q: "أي نموذج ذكاء اصطناعي يستخدم؟",
            a: "لا يحتاج الإملاء والأوامر إلى أي نموذج. وللأسئلة والكتابة يمكنك استخدام نموذج ينزّله HeyNixi أو خادمك المحلي، أو حسابًا عبر الإنترنت للوكيل على Windows؛ ومع النموذج عبر الإنترنت تذهب طلباتك إلى تلك الخدمة."
          },
          {
            q: "ما اللغات التي يفهمها؟",
            a: "يذكر الموقع الإملاء بـ25 لغة، أو 49 منها الهندية مع تنزيل Whisper الاختياري. وتعمل الأوامر الشائعة أيضًا بالألمانية والفرنسية والإسبانية والبرتغالية والإيطالية، وبعضها بلغات أخرى."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب HeyNixi من يريد إملاءً وتحكمًا صوتيًا مجانيين على Windows أو Mac أو Linux، مع التعرف على الكلام على حاسوبه بحسب المطوّر. توقّع سلوك نسخة تجريبية ومثبّتات غير موقّعة؛ وإن احتجت مصدرًا مفتوحًا أو مثبّتًا موقّعًا فانظر البدائل."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع HeyNixi](https://heynixi.app/)، قُرئ في 1 يناير 2027، و[blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc)، قُرئت في 1 يناير 2027.",
          "[سياسة الخصوصية](https://heynixi.app/privacy)، محدّثة في 28 ديسمبر 2026.",
          "[إصدار GitHub 0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)، الملاحظات والملفات، 31 ديسمبر 2026.",
          "رسائل بريد من المطوّر، 28 و30 ديسمبر 2026: مغلق المصدر، Blackwood Research، تورنتو، تصحيحات وملاحظات المطوّر.",
          "[اتفاقية الترخيص](https://heynixi.app/eula)، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[مراجعة VoiceInk](/ar/power-local-llm/voiceink-review)",
          "[مراجعة Weesper Neon Flow](/ar/power-local-llm/weesper-neon-flow-review)",
          "[دليل برمجيات الذكاء الاصطناعي المحلية](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-30",
    next_refresh_due: "2027-06-28",
    theme: "Voice, Speech & Multimodal",
    title: "HeyNixi 리뷰: 무료 음성 입력과 음성 명령",
    seoTitle: "HeyNixi 리뷰: 무료 음성 입력과 음성 명령",
    intro: "HeyNixi(공식 사이트 표기는 Nixi)는 Blackwood Research Inc.의 Windows·Mac·Linux용 무료 음성 비서 겸 받아쓰기 도구(베타)입니다. 2026년 12월 31일 공개된 [0.7.0](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)은 음성 클릭, 입력, 스크롤을 추가했습니다. 이 리뷰는 2027년 1월 1일까지 확인한 공식 사이트, 개인정보 처리방침, 라이선스 계약, 릴리스 노트와 개발사 이메일을 바탕으로 하며, 개발사는 2026년 12월 30일에 이전 버전을 검토했습니다.",
    metaDescription: "HeyNixi는 Windows·Mac·Linux용 무료 음성 비서(베타)입니다. 키 하나로 어떤 앱에든 받아쓰고, 음성으로 클릭하고 스크롤할 수 있습니다.",
    twitterDescription: "HeyNixi는 Windows·Mac·Linux용 무료 음성 비서(베타)입니다. 키 하나로 어떤 앱에든 받아쓰고, 음성으로 클릭하고 스크롤할 수 있습니다.",
    audience: "다른 앱에 음성으로 입력하고 Windows·Mac·Linux를 음성으로 조작하려 하며, 로컬 실행 범위, 무료 범위, 베타 설치 파일의 요구 사항을 먼저 확인하려는 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HeyNixi 리뷰",
    targetKeywords: [
      "heynixi 리뷰",
      "heynixi 다운로드",
      "heynixi mac",
      "heynixi 개인정보",
      "nixi 음성 비서",
      "heynixi superwhisper 비교"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HeyNixi는 사용 중인 앱에 받아쓰고, 0.7 버전부터는 음성으로 클릭, 입력, 스크롤도 합니다.** 개발사에 따르면 음성 인식은 내 컴퓨터에서 실행됩니다. Windows·Mac·Linux용 무료 베타입니다.",
    quickAnswerTop: {
      ko: {
        question: "HeyNixi는 무료입니까?",
        answer: "네. 개발사에 따르면 받아쓰기에 단어 수 제한이 없고 무료 버전에 있는 것은 계속 무료입니다. 향후 구독이 기능이나 연산 능력을 추가할 수 있습니다.",
        bullets: [
          "오른쪽 Alt(Mac은 오른쪽 Option)를 누른 채 말하면 현재 입력란에 글이 입력됩니다.",
          "0.7은 음성 클릭, 입력, 스크롤을 추가합니다.",
          "개발사 이메일에 따르면 클로즈드 소스입니다."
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
        label: "HeyNixi 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "HeyNixi란?",
        anchor: "what-is-heynixi"
      },
      {
        label: "다운로드",
        anchor: "get-it"
      },
      {
        label: "시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "HeyNixi 설치 방법",
        anchor: "setup"
      },
      {
        label: "개발사가 밝힌 기능",
        anchor: "key-features"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 맞나",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 및 대안 앱",
        anchor: "vs-alternatives"
      },
      {
        label: "개발사 메모",
        anchor: "from-the-maker"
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
        label: "함께 읽기",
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
            text: "HeyNixi는 받아쓰기와 음성 명령을 제공하는 독점 무료 베타 음성 비서이며, 음성 인식과 내장 AI 모델이 사용자의 컴퓨터에서 실행됩니다."
          },
          {
            type: "plain-terms",
            text: "키를 누른 채 말하면 앱이 말한 내용을 입력하거나 앱 열기, 타이머 설정 같은 간단한 명령을 실행합니다."
          }
        ],
        items: [
          "버전: 0.7.0, 2026년 12월 31일 GitHub에 공개.",
          "가격: 무료이며 개발사 페이지에서 유료 요금제는 확인되지 않았습니다.",
          "개발사: 개발사의 이메일에 따르면 캐나다 토론토의 Blackwood Research Inc.입니다.",
          "플랫폼: Windows 10/11, Apple 실리콘 Mac, Ubuntu 24.04. 모두 베타입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "공개 페이지와 개발사 이메일을 바탕으로 하며 PromptQuorum은 HeyNixi를 직접 사용해 보지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "HeyNixi 설치 전에",
        content: "**먼저 서명되지 않은 설치 파일, 하루 한 번의 확인 통신, 클로즈드 소스 라이선스를 확인하십시오.**",
        items: [
          "다운로드: [heynixi.app](https://heynixi.app/)에서 Windows·Mac·Linux 버전을 제공하며 [v0.7.0 릴리스](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)에 세 파일이 있습니다. 다운로드 전에 사이트가 이메일을 요청합니다.",
          "릴리스 노트에 따르면 설치 파일은 서명되지 않아 Windows와 macOS가 경고를 표시하며, Smart App Control이 설치를 완전히 차단할 수 있습니다.",
          "하루 한 번 버전과 시스템을 전송합니다. [개인정보 페이지](https://heynixi.app/privacy)에는 끄는 설정이 없고 개발사도 이메일로 확인했습니다.",
          "앱은 클로즈드 소스이며 개발사는 [라이선스 계약](https://heynixi.app/eula)을 공개합니다.",
          "대안: [VoiceInk](/ko/power-local-llm/voiceink-review), [Open Wispr](/ko/power-local-llm/open-wispr-review), [Weesper Neon Flow](/ko/power-local-llm/weesper-neon-flow-review)."
        ],
        note: "2027년 1월 1일 확인."
      },
      overview: {
        id: "what-is-heynixi",
        title: "HeyNixi란?",
        content: [
          "**HeyNixi는 화면 상단에 자리 잡는 데스크톱용 음성 계층입니다.** [개발사 사이트](https://heynixi.app/)는 포커스된 모든 입력란에 받아쓰기, 초안 작성 모드, 앱과 웹사이트 열기, 타이머와 알림 설정, 목록 관리, 파일 검색, 음악과 볼륨 제어 명령을 설명합니다.",
          "사이트는 제품을 Nixi라고 부르며 모든 앱을 조작하거나 모든 요청을 이해하지는 못한다고 밝힙니다. Windows에서 0.7은 열린 창에서 작업 전체를 단계별로 진행할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**세 가지 버전은 개발사 사이트와 GitHub 릴리스에서 제공됩니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "받는 방법": "[heynixi.app](https://heynixi.app/)"
          },
          {
            "항목": "Windows",
            "받는 방법": "[heynixi.app](https://heynixi.app/)에서 다운로드(이메일 먼저 입력)하거나 [GitHub 릴리스](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)의 heynixi-windows-setup.exe"
          },
          {
            "항목": "Mac (Apple 실리콘)",
            "받는 방법": "[heynixi.app](https://heynixi.app/)의 Download for Mac 또는 같은 [GitHub 릴리스](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)의 heynixi-mac.dmg"
          },
          {
            "항목": "Linux (Ubuntu 24.04)",
            "받는 방법": "[GitHub 릴리스](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)의 heynixi-linux.deb를 apt로 설치"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[heynixi.app 개인정보](https://heynixi.app/privacy)"
          },
          {
            "항목": "라이선스 계약",
            "받는 방법": "[heynixi.app/eula](https://heynixi.app/eula)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          }
        ],
        note: "Windows에서는 More info, Run anyway를 선택하고, Mac에서는 시스템 설정의 개인정보 보호 및 보안에서 \"그래도 열기\"를 누릅니다. SHA-256 값은 릴리스 노트에 있습니다."
      },
      requirements: {
        id: "requirements",
        title: "시스템 요구 사항",
        content: [
          "**수치는 홈페이지와 0.7 릴리스 노트에서 가져왔습니다.**"
        ],
        columns: [
          "항목",
          "개발사 설명"
        ],
        rows: [
          {
            "항목": "Windows",
            "개발사 설명": "64비트 Windows 10 또는 11, 마이크"
          },
          {
            "항목": "Mac",
            "개발사 설명": "Apple 실리콘(M1 이상)"
          },
          {
            "항목": "Linux",
            "개발사 설명": "64비트 Ubuntu 24.04, Ubuntu on Xorg 세션"
          },
          {
            "항목": "디스크와 메모리",
            "개발사 설명": "여유 공간 최소 4 GB, 메모리 8 GB 권장(앱이 많으면 16 GB), 그래픽 카드는 선택 모델의 속도만 높입니다"
          },
          {
            "항목": "인터넷",
            "개발사 설명": "설정 후 핵심 기능은 오프라인 작동, 웹 검색·업데이트·선택 모델 다운로드는 필요"
          }
        ],
        note: "릴리스 파일 크기 기준 다운로드는 Windows 약 655 MB, Mac 약 1.6 GB, Linux 약 1.5 GB입니다.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "HeyNixi 설치 방법",
        content: [
          "**단계는 0.7 릴리스 노트를 따릅니다.**"
        ],
        numberedItems: [
          "[heynixi.app](https://heynixi.app/) 또는 [v0.7.0 릴리스](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0)에서 시스템에 맞는 파일을 받고 SHA-256을 비교합니다.",
          "Windows: 설치 파일을 실행하고 경고가 나오면 More info, Run anyway. Mac: heynixi를 응용 프로그램으로 옮기고 \"그래도 열기\"로 허용합니다.",
          "Linux: `sudo apt install ./heynixi-linux.deb`를 실행하고 로그아웃한 뒤 로그인 화면에서 Ubuntu on Xorg를 선택합니다.",
          "마이크를 허용하고 오른쪽 Alt(Mac은 오른쪽 Option)를 누른 채 입력란에 말합니다.",
          "질문과 글쓰기를 하려면 설정에서 모델을 고릅니다."
        ]
      },
      features: {
        id: "key-features",
        title: "개발사가 밝힌 기능",
        content: [
          "**공식 사이트와 0.7 릴리스 노트 기준이며, 일부 기능은 Windows에 먼저 제공됩니다.**"
        ],
        items: [
          "**받아쓰기.** 오른쪽 Alt(Mac은 오른쪽 Option)를 누른 채 말하면 현재 입력란에 입력됩니다. 개발사에 따르면 무료이며 단어 수 제한이 없습니다.",
          "**음성 조작.** 열린 앱에서 클릭, 입력, 스크롤하며, Windows에서는 작업 전체를 맡길 수도 있습니다. 결제·구매·예약 버튼은 누르기 전에 묻지만, 보내거나 삭제하라고 하면 실행합니다.",
          "**음성 명령.** 앱과 웹사이트 열기, 타이머와 알림, 목록, 파일 찾기, 음악과 볼륨 조절.",
          "**Explain this.** 화면 내용을 질문합니다.",
          "**회의 메모와 면접 도움(베타).** 메모는 내 컴퓨터에 작성됩니다. 시작 전에 모두에게 알리십시오.",
          "**기타.** 개별 스위치가 있는 17개 스킬, Home Assistant(베타), \"Undo that\"."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**음성.** 받아쓰기는 내 컴퓨터에서 실행되며 선택 Whisper 다운로드가 언어를 늘립니다.",
          "**그래픽 메모리별 모델.** 사이트는 4 GB까지 Qwen3.5 0.8B, 6~10 GB는 Qwen3.5 2B, 11 GB 이상은 Bonsai 27B를 권합니다.",
          "**Mac.** 메모리 16 GB 이상이면 대개 Bonsai 27B를 권합니다.",
          "**내 서버.** 자체 로컬 모델 서버를 연결할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**받아쓰기.** 오른쪽 Alt(Mac은 오른쪽 Option)를 누른 채 이메일이나 메모를 입력란에 말합니다.",
          "**앱 조작.** \"click File\", \"type hello there\", \"scroll down\"이라고 말합니다.",
          "**화면에 대해 묻기.** \"explain this\"라고 말합니다.",
          "**손 없이 깨우기.** \"Hey Nixi\"라고 부릅니다. 설정에서 끌 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**모델 없이 답변 기대하기.** 명령과 받아쓰기는 모델 없이 되지만 질문과 글쓰기에는 필요합니다.",
          "**경고 화면에서 멈추기.** 서명되지 않은 빌드입니다. 허용하기 전에 체크섬을 확인하십시오.",
          "**Linux에서 Wayland 사용.** 현재 Nixi에는 Ubuntu on Xorg 세션이 필요합니다.",
          "**Mac 업데이트 후 권한 해제.** 마이크와 손쉬운 사용을 다시 허용합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발사는 앱이 음성, 받아쓴 글, 스크린샷, 기록을 Nixi에 업로드하지 않는다고 밝힙니다([heynixi.app/privacy](https://heynixi.app/privacy), 2026년 12월 28일 갱신).** 음성 인식은 내 컴퓨터에서 실행됩니다. ChatGPT나 Claude 같은 온라인 모델을 고르면 요청과 대화가 전달되며, Nixi가 아는 정보, 파일, 화면 내용도 전달될 수 있습니다.",
          "하루 한 번 확인은 버전, 시스템, 당일·당월·최초 확인 여부를 ID 없이 보냅니다. 오류 보고는 선택한 경우에만 전송됩니다. 웹 검색(DuckDuckGo와 대체 서비스)은 Settings > Brain > Powers에서, 기본으로 켜진 LRCLIB 가사 검색은 Settings > Notch에서 끌 수 있습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 맞나",
        items: [
          "**Windows, Mac, Linux에서 무료 받아쓰기와 음성 조작을 원하고** 베타를 감수할 수 있는 사용자.",
          "**내 컴퓨터에서의 음성 인식을 선호하고** 서명되지 않은 설치 파일 경고에 대처할 수 있는 사람.",
          "**소스 코드나 서명된 설치 파일이 필요하면 맞지 않습니다.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 및 대안 앱",
        content: [
          "**다른 받아쓰기 앱은 주로 플랫폼, 라이선스, 결제 방식이 다릅니다.**"
        ],
        columns: [
          "앱",
          "요금 방식",
          "플랫폼",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "요금 방식": "유료(1회 결제)",
            "플랫폼": "macOS, iOS",
            "주요 차이": "공개된 소스 코드와 로컬 음성 모델"
          },
          {
            "앱": "[Open Wispr](/ko/power-local-llm/open-wispr-review)",
            "요금 방식": "무료",
            "플랫폼": "macOS",
            "주요 차이": "MIT 라이선스, Mac에서 전사"
          },
          {
            "앱": "[Weesper Neon Flow](/ko/power-local-llm/weesper-neon-flow-review)",
            "요금 방식": "15일 체험 후 유료 또는 제한된 무료 플랜",
            "플랫폼": "macOS·Windows",
            "주요 차이": "개발사에 따르면 컴퓨터에서 인식"
          },
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "요금 방식": "부분 유료",
            "플랫폼": "macOS·Windows·Linux·iOS·Android",
            "주요 차이": "기기 내를 포함한 모델 선택"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하십시오.",
        itemHeadings: true
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "개발사 메모",
        content: [
          "Blackwood Research의 Abrar Habib이 이 리뷰에 두 가지 정정을 보내 주었고 모두 반영했습니다. [heynixi.app](https://heynixi.app/)은 Mac 다운로드를 제공하며, [라이선스 계약](https://heynixi.app/eula)도 공개되어 있습니다(앱은 계속 클로즈드 소스입니다). 개발사는 하루 한 번의 확인 통신을 끌 수 없고 두 설치 파일 모두 아직 서명되지 않았다는 점도 확인했습니다. 아래 메모는 개발사 본인의 말이며 PromptQuorum의 독립적인 평가가 아닙니다. 메모에서 다음 버전으로 예고한 0.7.0은 2026년 12월 31일에 공개되었습니다.",
          "“저는 2026년 초부터 내 컴퓨터에서 완전히 실행되는 현실판 자비스(JARVIS)를 만들려고 해 왔습니다. 많은 사람들이 작은 AI 모델을 더 똑똑하게 만들고 있습니다. 저는 그 모델들의 얼굴이 될, 부모님도 쉽게 쓸 수 있는 무언가를 만들고 싶었습니다. 그렇게 HeyNixi를 만들었습니다. 말하면 대신 입력해 주고, 앱을 열고, 파일을 찾아 줍니다. 혼자서 몇 달에 걸쳐 만들었습니다. 첫 공개 버전은 10월 18일에 나왔고 지금까지 13개 버전을 내놓았습니다. 수정의 상당수는 무엇이 고장 났는지 알려 준 사용자들 덕분입니다.”",
          "“다음은 회의 메모, 더 나은 음성 앱 제어, 첫 Linux 버전을 담은 0.7 버전입니다. 그다음에는 모든 버튼과 설정을 음성으로 쓸 수 있게 하려 합니다. 1.0에서는 서명된 설치 파일과 선택 가능한 성격·음성을 계획하고 있습니다.”"
        ],
        note: "— HeyNixi 개발자 Abrar Habib"
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "설치 파일을 실행하면 Windows가 왜 경고합니까?",
            a: "설치 파일이 서명되지 않았기 때문입니다. 릴리스 노트는 More info, Run anyway를 선택하라고 안내합니다. 먼저 SHA-256을 비교하십시오. Smart App Control이 완전히 차단할 수 있습니다."
          },
          {
            q: "하루 한 번 확인 통신을 끌 수 있습니까?",
            a: "개인정보 처리방침은 항상 켜져 있다고 설명하며, 개발사도 끌 수 없다고 이메일로 확인했습니다. 버전과 시스템을 ID 없이 보냅니다."
          },
          {
            q: "어떤 AI 모델을 사용합니까?",
            a: "받아쓰기와 명령에는 모델이 필요 없습니다. 질문과 글쓰기에는 HeyNixi가 내려받는 모델, 내 로컬 서버를 쓸 수 있고, Windows의 에이전트는 온라인 계정도 쓸 수 있습니다. 온라인 모델을 쓰면 요청이 해당 서비스로 전송됩니다."
          },
          {
            q: "어떤 언어를 이해합니까?",
            a: "사이트에 따르면 받아쓰기는 25개 언어, 선택 Whisper를 내려받으면 힌디어를 포함해 49개 언어입니다. 자주 쓰는 명령은 독일어, 프랑스어, 스페인어, 포르투갈어, 이탈리아어에서도 되고 일부는 다른 언어도 지원합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "HeyNixi는 Windows, Mac, Linux에서 무료 받아쓰기와 음성 조작을 원하는 사람에게 맞으며, 개발사에 따르면 음성 인식은 내 컴퓨터에서 이뤄집니다. 베타 특유의 동작과 서명되지 않은 설치 파일을 감안하고, 오픈 소스나 서명된 설치 파일이 필요하면 대안을 살펴보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[HeyNixi 웹사이트](https://heynixi.app/)(2027년 1월 1일 확인)와 [blog](https://heynixi.app/blog/why-nixi-runs-on-your-pc)(2027년 1월 1일 확인).",
          "[개인정보 처리방침](https://heynixi.app/privacy), 2026년 12월 28일 갱신.",
          "[GitHub 0.7.0 릴리스](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0) 노트와 파일, 2026년 12월 31일.",
          "2026년 12월 28일·30일 개발사의 이메일: 클로즈드 소스, Blackwood Research, 토론토, 정정과 개발사 메모.",
          "[라이선스 계약](https://heynixi.app/eula), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review)",
          "[Weesper Neon Flow 리뷰](/ko/power-local-llm/weesper-neon-flow-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
