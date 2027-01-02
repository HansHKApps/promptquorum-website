// Spokenly Review: cloud models by default, on-device models optional
// Slug: spokenly-review
// Sources read 2026-12-25 (no hands-on testing): spokenly.app home, /pricing, /about, /privacy, /terms, /download, /windows, /android, llms.txt, llms-full.txt, release pages (Mac 2.36.17, iOS 1.16.20, Windows 1.5.20), App Store lookup.
// Prices are vendor-billed USD plans; de/fr/es/ja/pt/ko keep the canonical fallback note (ar/zh stay USD).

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
    originalSource: "https://spokenly.app/",
    nugget: {
      angle: "on-device dictation on five platforms",
      fact: "The free plan gives unlimited on-device transcription with no account, on Mac, Windows, Linux, iPhone and Android.",
      sourceUrl: "https://spokenly.app/llms.txt",
      readDate: "2027-01-01"
    },
    title: "Spokenly Review: Dictation on 5 Platforms, Local-Only Mode",
    seoTitle: "Spokenly Review: Dictation on 5 Platforms, Local-Only Mode",
    intro: "Spokenly is a dictation app for Mac, Windows, Linux, iPhone and Android. Its own documentation says it uses cloud models by default and offers free on-device Whisper and Parakeet models as an option; the operator, LLP Inviral Tech, is registered in Kazakhstan. This review uses the maker’s website, documentation, release notes, privacy policy and Terms, read on 25 December 2026. The release details were checked on 1 January 2027.",
    metaDescription: "Spokenly gives unlimited on-device dictation with no account on Mac, Windows, Linux, iPhone and Android. Cloud is the default; setup and limits inside.",
    twitterDescription: "Spokenly review: free on-device dictation on five platforms, plus a Local Only Mode that blocks its internet connections. Cloud models are the default.",
    audience: "People who want a dictation app on several platforms and need to know when Spokenly keeps their audio on the device.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly review",
    targetKeywords: [
      "Spokenly review",
      "spokenly offline",
      "spokenly local only mode",
      "spokenly privacy",
      "spokenly free plan"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**Spokenly’s free plan gives unlimited on-device dictation with no account on Mac, Windows, Linux, iPhone and Android, according to the maker.** **Cloud models are the default, so select an on-device model to keep audio local.**",
    quickAnswerTop: {
      en: {
        question: "Does Spokenly work offline?",
        answer: "Yes, with an on-device model selected, according to the maker. Local Only Mode then blocks its internet connections; cloud models, and the default ElevenLabs Scribe model, stop working in that mode until you select a local one. Its free plan includes unlimited on-device dictation without an account, per the maker.",
        bullets: [
          "Apps for Mac, Windows, Linux, iPhone and Android.",
          "On-device models include Whisper, Parakeet and Cohere Transcribe 2.",
          "Local Only Mode is available on every plan."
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
        label: "Before You Install Spokenly",
        anchor: "before-you-install"
      },
      {
        label: "What Is Spokenly?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up Spokenly for On-Device Dictation",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware"
      },
      {
        label: "On-Device Models, Plans and Local Only Mode",
        anchor: "details"
      },
      {
        label: "Ways to Use It",
        anchor: "usage"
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
        label: "Limits to Know",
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
            text: "Spokenly is a dictation app that types what you say into the app you are using, with on-device or cloud speech models."
          },
          {
            type: "plain-terms",
            text: "You press a shortcut, speak, and the text appears; whether your audio leaves the device depends on the model you chose."
          }
        ],
        items: [
          "Latest versions on the maker’s release pages: Mac 2.36.21 and iPhone 1.16.22, both dated 31 December 2026.",
          "A free plan with on-device models exists; Local+ is a one-time purchase and Pro is a subscription with managed cloud models.",
          "Closed source: the maker states there is no public source repository.",
          "Operator: LLP Inviral Tech, a company registered in Kazakhstan."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the maker’s pages read on 25 December 2026. PromptQuorum did not install or test Spokenly, so accuracy and speed are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Spokenly",
        content: "**Know which mode you are in: out of the box Spokenly uses cloud models, and its privacy promise applies to the on-device ones.**",
        items: [
          "Default setting: per the maker’s [llms.txt](https://spokenly.app/llms.txt) it uses cloud models by default; on-device models are an optional download and Local Only Mode is a setting you turn on.",
          "Known limit: the Mac App Store build cannot paste automatically (you press ⌘V), and Intel Macs cannot use several newer on-device models, per the [documentation](https://spokenly.app/llms-full.txt).",
          "Be careful with AI modes: the [privacy policy](https://spokenly.app/privacy) says a Mode with AI Instructions may send your transcription to AI services, and in-house analytics collect usage and crash data.",
          "Alternatives: [Superwhisper](/power-local-llm/superwhisper-review), [VoiceInk](/power-local-llm/voiceink-review) or [Handy](/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Spokenly?",
        content: [
          "**Spokenly is a voice-to-text dictation app that types into whichever app has focus.** Besides dictation it offers meeting recording on the Mac, file transcription with speaker labels and subtitle export (not on Android), AI modes that clean up or rewrite text, and voice input for Claude Code, Codex and Cursor on the Mac through MCP.",
          "It is proprietary: the maker says it has no public repository and relies on local models and Local Only Mode for privacy instead of source visibility."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Spokenly ships native apps for five platforms; the Mac and Windows apps come from the maker’s site or the stores.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Website",
            Details: "[spokenly.app](https://spokenly.app/)"
          },
          {
            Option: "Mac",
            Details: "[Download](https://spokenly.app/download) (about 26 MB, universal), Homebrew (brew install spokenly) or the [App Store listing](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); macOS 13.3 or later"
          },
          {
            Option: "Windows",
            Details: "Microsoft Store or direct installer on [spokenly.app/windows](https://spokenly.app/windows); Windows 10 or 11, 64-bit"
          },
          {
            Option: "Linux",
            Details: "[deb, rpm or AppImage](https://spokenly.app/linux); x86_64 or ARM64"
          },
          {
            Option: "iPhone and iPad",
            Details: "[App Store listing](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); iOS 16.4 or later"
          },
          {
            Option: "Android",
            Details: "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android); Android 13 or later"
          },
          {
            Option: "Price",
            Details: "Free plan $0; Local+ $39 one time; Pro $12 a month billed yearly ($144 a year)"
          },
          {
            Option: "Release notes",
            Details: "[Release notes](https://spokenly.app/releases/macos)"
          },
          {
            Option: "Terms",
            Details: "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            Option: "Privacy policy",
            Details: "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "Prices in US dollars as listed on the website, checked 1 January 2027. Latest versions: Mac 2.36.21 and iPhone 1.16.22, both dated 31 December 2026 ([release notes](https://spokenly.app/releases/macos))."
      },
      setup: {
        id: "setup",
        title: "Set Up Spokenly for On-Device Dictation",
        numberedItems: [
          "Install Spokenly from the [download page](https://spokenly.app/download) or your platform’s store.",
          "Open AI Models, then Local Models, and download a model.",
          "Select the downloaded model for dictation.",
          "Turn on Local Only Mode under Settings, Privacy & Updates on a computer, or Settings, Privacy on a phone; on a Mac, restart the app.",
          "Press your shortcut, speak, and the text is typed into the app you are using."
        ]
      },
      hardware: {
        id: "hardware",
        title: "System Requirements",
        items: [
          "**Mac:** macOS 13.3 or later, Apple silicon or Intel.",
          "**Windows:** Windows 10 or 11, 64-bit (x64 or ARM64).",
          "**Linux:** x86_64 or ARM64; the deb and rpm packages need glibc 2.39 or later, the AppImage is x86_64 only.",
          "**Phones:** iOS or iPadOS 16.4 or later; Android 13 or later."
        ]
      },
      details: {
        id: "details",
        title: "On-Device Models, Plans and Local Only Mode",
        content: [
          "**Your plan and your model choice decide where your audio goes.**"
        ],
        items: [
          "**Free plan.** Unlimited on-device transcription with no account; your own API keys add no Spokenly fee, but the provider bills you.",
          "**Local+ and Pro.** Local+ adds Mobile Dictation, settings sync and priority support without managed cloud models; Pro adds managed cloud models and hosted text processing.",
          "**On-device models.** Whisper, Parakeet, Cohere Transcribe 2 and others, from about 75 MB (Whisper Tiny) to about 2.9 GB (Whisper Large v3), per the documentation.",
          "**Languages on device.** The documentation says Parakeet does not support Chinese, Japanese or Korean; for those use a Cohere Transcribe model or a Whisper model that is not English-only.",
          "**Local Only Mode.** It blocks Spokenly’s internet connections, including cloud models, sync, analytics and crash reports, while allowing localhost, private-network addresses and model downloads.",
          "**Local Model Cleanup.** An optional small language model that runs on the device after each dictation; it works best in English and needs Apple silicon and macOS 15 or later on a Mac."
        ]
      },
      usage: {
        id: "usage",
        title: "Ways to Use It",
        items: [
          "**Dictate anywhere:** hold the shortcut or press it to toggle, then speak into the browser, editor, mail or chat window.",
          "**Transcribe files:** on Mac, Windows and Linux you can label speakers and export text or subtitles.",
          "**Record meetings:** Mac with macOS 14.4 or later captures microphone and system audio without a bot.",
          "**Talk to coding agents:** Claude Code, Codex and Cursor can ask for spoken answers through MCP in the Mac app from spokenly.app."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Turning on Local Only Mode with the default model.** ElevenLabs Scribe runs in the cloud, so select a local model first.",
          "**Expecting automatic paste from the Mac App Store build.** It cannot type into other apps; press ⌘V, or use the build from spokenly.app with Accessibility turned on.",
          "**Using Parakeet for Chinese, Japanese or Korean.** Choose a Cohere Transcribe model or a Whisper model that is not English-only.",
          "**Shortcut silent on Linux.** The documentation says Spokenly needs access to the input devices through a udev rule."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The privacy policy says audio recordings and transcriptions never leave your device when speech-to-text runs locally.** Cloud models send audio for processing, and a Mode with AI Instructions may send your transcription and optional context to AI services for text processing.",
          "The policy lists an email address for sign-in, in-house usage, performance and crash data, IP addresses in server logs and purchase records; audio and text sent with your own API key go directly to the provider you chose."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements. The privacy policy names no company or country, while the Terms name LLP Inviral Tech, registered in Kazakhstan."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Users on several platforms** who want one dictation app and will download an on-device model first.",
          "**Privacy-minded users** who will switch on Local Only Mode and accept that cloud features then stop working.",
          "**People who run Ollama or LM Studio** and want voice modes that use their own server."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Default behavior.** Cloud models are the default; only a selected on-device model keeps audio local.",
          "**Source code and audits.** Closed source; we found no public repository and no third-party audit.",
          "**Operator details.** The Terms give a registration in Kazakhstan but no address or governing law."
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
            App: "[Superwhisper](/power-local-llm/superwhisper-review)",
            Platforms: "Mac, Win, Linux, iOS, Android",
            "Price / license": "Freemium / closed",
            "Key difference": "Same five platforms, with a free plan and on-device models"
          },
          {
            App: "[VoiceInk](/power-local-llm/voiceink-review)",
            Platforms: "Mac",
            "Price / license": "One-time purchase / GPL-3.0 source",
            "Key difference": "Mac only, with public source code and a one-time price"
          },
          {
            App: "[Handy](/power-local-llm/handy-review)",
            Platforms: "Mac, Win, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free, open-source local transcription started by a shortcut"
          }
        ],
        note: "Check current prices and terms on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can Spokenly run on an Intel Mac?",
            a: "Yes, with cloud models, your own API keys and most on-device models; Local Model Cleanup, Apple Intelligence and several newer on-device models need Apple silicon, per the documentation."
          },
          {
            q: "Does Spokenly work with Ollama or LM Studio?",
            a: "For AI modes, yes: the documentation lists both as local providers on Mac, Windows and Linux; in Local Only Mode a mode that uses a cloud provider skips the AI step."
          },
          {
            q: "Does the Mac App Store version differ?",
            a: "Yes. The documentation says it cannot paste automatically and the maker recommends the build from its own site."
          },
          {
            q: "Who runs Spokenly?",
            a: "The Terms say LLP Inviral Tech, a company registered in Kazakhstan (BIN 240940004935); the About page describes an indie developer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Spokenly is a closed-source dictation app on five platforms whose free plan can run on-device Whisper, Parakeet and Cohere models, while its documentation says cloud models are the default. It suits users who will download a local model, switch on Local Only Mode and check the operator details in the Terms; anyone expecting local processing without changing settings should read the data-flow section first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Spokenly](https://spokenly.app/) — homepage, read 25 December 2026",
          "[llms.txt](https://spokenly.app/llms.txt) — product summary and system requirements, read 1 January 2027",
          "[Full documentation](https://spokenly.app/llms-full.txt) — models, Local Only Mode and limitations, read 1 January 2027",
          "[Pricing](https://spokenly.app/pricing) — plans, read 1 January 2027",
          "[Release notes](https://spokenly.app/releases/macos) — Mac, iPhone and Windows versions, read 1 January 2027",
          "[Privacy policy](https://spokenly.app/privacy) — data handling, read 25 December 2026",
          "[Terms](https://spokenly.app/terms) — operator and refunds, read 25 December 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Superwhisper Review](/power-local-llm/superwhisper-review) — Same five platforms, with a free plan and on-device models",
          "[VoiceInk Review](/power-local-llm/voiceink-review) — Mac only, with public source code and a one-time price",
          "[Handy Review](/power-local-llm/handy-review) — Free, open-source local transcription started by a shortcut",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Spokenly Review: Dictation on 5 Platforms, Local-Only Mode",
      description: "Spokenly gives unlimited on-device dictation with no account on Mac, Windows, Linux, iPhone and Android. Cloud is the default; setup and limits inside.",
      url: "https://www.promptquorum.com/power-local-llm/spokenly-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "Thing",
          name: "Spokenly"
        },
        {
          "@type": "Thing",
          name: "Dictation software"
        },
        {
          "@type": "Thing",
          name: "On-device speech recognition"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/spokenly-review"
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
          name: "Spokenly Review",
          item: "https://www.promptquorum.com/power-local-llm/spokenly-review"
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
    title: "Spokenly Rezension: Diktat auf 5 Systemen, auch nur lokal",
    seoTitle: "Spokenly Rezension: Diktat auf 5 Systemen, auch nur lokal",
    intro: "Spokenly ist eine Diktat-App für Mac, Windows, Linux, iPhone und Android. Laut eigener Dokumentation nutzt sie standardmäßig Cloud-Modelle und bietet kostenlose Whisper- und Parakeet-Modelle auf dem Gerät als Option; der Betreiber, LLP Inviral Tech, ist in Kasachstan eingetragen. Grundlage sind Website, Dokumentation, Versionshinweise, Datenschutzerklärung und Nutzungsbedingungen, gelesen am 25. Dezember 2026. Die Angaben zur Version wurden am 1. Januar 2027 geprüft.",
    metaDescription: "Spokenly bietet laut Hersteller unbegrenztes Diktat auf dem Gerät ohne Konto, auf Mac, Windows, Linux, iPhone und Android. Standard ist die Cloud.",
    twitterDescription: "Spokenly: kostenloses Diktat auf dem Gerät auf fünf Plattformen, dazu ein Local Only Mode, der Internetverbindungen sperrt. Standard sind Cloud-Modelle.",
    audience: "Menschen, die eine Diktat-App für mehrere Plattformen suchen und wissen wollen, wann Spokenly ihr Audio auf dem Gerät behält.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly Überblick",
    targetKeywords: [
      "Spokenly Überblick",
      "spokenly offline",
      "spokenly local only mode",
      "spokenly datenschutz",
      "spokenly kostenlos"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**Der Gratis-Tarif von Spokenly bietet laut Hersteller unbegrenztes Diktat auf dem Gerät ohne Konto, auf Mac, Windows, Linux, iPhone und Android.** **Standard sind Cloud-Modelle; laden und wählen Sie ein Modell auf dem Gerät, damit das Audio lokal bleibt.**",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Spokenly offline?",
        answer: "Ja, mit einem gewählten Modell auf dem Gerät, laut Hersteller. Der Local Only Mode sperrt dann die Internetverbindungen; Cloud-Modelle und das Standardmodell ElevenLabs Scribe funktionieren in diesem Modus erst wieder nach Auswahl eines lokalen Modells. Laut Hersteller umfasst der Gratisplan unbegrenztes Diktieren auf dem Gerät ohne Konto.",
        bullets: [
          "Apps für Mac, Windows, Linux, iPhone und Android.",
          "Lokale Modelle: unter anderem Whisper, Parakeet und Cohere Transcribe 2.",
          "Der Local Only Mode ist in jedem Tarif verfügbar."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Spokenly",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Spokenly?",
        anchor: "what-is"
      },
      {
        label: "Download und Bezug",
        anchor: "get-it"
      },
      {
        label: "Spokenly für lokales Diktat einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware"
      },
      {
        label: "Lokale Modelle, Tarife und Local Only Mode",
        anchor: "details"
      },
      {
        label: "So nutzen Sie die App",
        anchor: "usage"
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
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "who-should-not-use"
      },
      {
        label: "Wettbewerber und Alternativen",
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
            text: "Spokenly ist eine Diktat-App, die Gesprochenes in die gerade genutzte App tippt, mit Sprachmodellen auf dem Gerät oder in der Cloud."
          },
          {
            type: "plain-terms",
            text: "Sie drücken ein Tastenkürzel, sprechen, und der Text erscheint; ob Ihr Audio das Gerät verlässt, hängt vom gewählten Modell ab."
          }
        ],
        items: [
          "Neueste Versionen auf den Versionsseiten des Herstellers: Mac 2.36.21 und iPhone 1.16.22, beide vom 31. Dezember 2026.",
          "Es gibt einen kostenlosen Tarif mit lokalen Modellen; Local+ ist ein Einmalkauf, Pro ein Abo mit verwalteten Cloud-Modellen.",
          "Closed Source: Laut Hersteller gibt es kein öffentliches Quellcode-Repository.",
          "Betreiber: LLP Inviral Tech, in Kasachstan eingetragen."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Herstellerseiten vom 25. Dezember 2026. PromptQuorum hat Spokenly nicht installiert oder getestet; Genauigkeit und Tempo sind nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Spokenly",
        content: "**Wissen Sie, in welchem Modus Sie sind: Spokenly nutzt ab Werk Cloud-Modelle, und das Datenschutzversprechen gilt für die lokalen.**",
        items: [
          "Voreinstellung: Laut [llms.txt](https://spokenly.app/llms.txt) des Herstellers nutzt Spokenly standardmäßig Cloud-Modelle; lokale Modelle sind ein optionaler Download, und der Local Only Mode ist eine Einstellung, die Sie einschalten.",
          "Bekannte Grenze: Die Mac-App-Store-Version kann nicht automatisch einfügen (Sie drücken ⌘V), und Intel-Macs können mehrere neuere lokale Modelle nicht nutzen, laut [Dokumentation](https://spokenly.app/llms-full.txt).",
          "Vorsicht bei KI-Modi: Laut [Datenschutzerklärung](https://spokenly.app/privacy) kann ein Modus mit KI-Anweisungen Ihr Transkript an KI-Dienste senden, und hauseigene Analysen erfassen Nutzungs- und Absturzdaten.",
          "Alternativen: [Superwhisper](/de/power-local-llm/superwhisper-review), [VoiceInk](/de/power-local-llm/voiceink-review) oder [Handy](/de/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Spokenly?",
        content: [
          "**Spokenly ist eine Sprache-zu-Text-App, die in die gerade fokussierte App tippt.** Neben dem Diktat gibt es Meeting-Aufnahmen am Mac, Dateitranskription mit Sprecherlabels und Untertitel-Export (nicht auf Android), KI-Modi zum Bereinigen oder Umschreiben von Text und Spracheingabe für Claude Code, Codex und Cursor am Mac über MCP.",
          "Die App ist proprietär: Der Hersteller sagt, es gebe kein öffentliches Repository, und setzt für den Datenschutz auf lokale Modelle und den Local Only Mode statt auf offenen Quellcode."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Bezug",
        content: [
          "**Spokenly bietet native Apps für fünf Plattformen; die Mac- und Windows-Apps kommen von der Hersteller-Website oder aus den Stores.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Website",
            Angaben: "[spokenly.app](https://spokenly.app/)"
          },
          {
            Option: "Mac",
            Angaben: "[Download](https://spokenly.app/download) (rund 26 MB, universell), Homebrew (brew install spokenly) oder der [App-Store-Eintrag](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); macOS 13.3 oder neuer"
          },
          {
            Option: "Windows",
            Angaben: "Microsoft Store oder direkter Installer auf [spokenly.app/windows](https://spokenly.app/windows); Windows 10 oder 11, 64 Bit"
          },
          {
            Option: "Linux",
            Angaben: "[deb, rpm oder AppImage](https://spokenly.app/linux); x86_64 oder ARM64"
          },
          {
            Option: "iPhone und iPad",
            Angaben: "[App-Store-Eintrag](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); iOS 16.4 oder neuer"
          },
          {
            Option: "Android",
            Angaben: "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android); Android 13 oder neuer"
          },
          {
            Option: "Preis",
            Angaben: "Gratis-Tarif 0 $; Local+ 39 $ einmalig; Pro 12 $ pro Monat bei jährlicher Zahlung (144 $ pro Jahr)"
          },
          {
            Option: "Versionshinweise",
            Angaben: "[Versionshinweise](https://spokenly.app/releases/macos)"
          },
          {
            Option: "Nutzungsbedingungen",
            Angaben: "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "Preise in US-Dollar laut Website, geprüft am 1. Januar 2027; die Preise in Deutschland können abweichen. Neueste Versionen: Mac 2.36.21 und iPhone 1.16.22, beide vom 31. Dezember 2026 ([Versionshinweise](https://spokenly.app/releases/macos))."
      },
      setup: {
        id: "setup",
        title: "Spokenly für lokales Diktat einrichten",
        numberedItems: [
          "Spokenly über die [Download-Seite](https://spokenly.app/download) oder den Store Ihrer Plattform installieren.",
          "AI Models und dann Local Models öffnen und ein Modell herunterladen.",
          "Das geladene Modell für das Diktat auswählen.",
          "Local Only Mode einschalten: am Computer unter Settings, Privacy & Updates, am Telefon unter Settings, Privacy; am Mac die App neu starten.",
          "Tastenkürzel drücken, sprechen, und der Text erscheint in der genutzten App."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen",
        items: [
          "**Mac:** macOS 13.3 oder neuer, Apple Silicon oder Intel.",
          "**Windows:** Windows 10 oder 11, 64 Bit (x64 oder ARM64).",
          "**Linux:** x86_64 oder ARM64; die deb- und rpm-Pakete brauchen glibc 2.39 oder neuer, das AppImage gibt es nur für x86_64.",
          "**Smartphones:** iOS oder iPadOS 16.4 oder neuer; Android 13 oder neuer."
        ]
      },
      details: {
        id: "details",
        title: "Lokale Modelle, Tarife und Local Only Mode",
        content: [
          "**Tarif und Modellwahl entscheiden, wohin Ihr Audio geht.**"
        ],
        items: [
          "**Gratis-Tarif.** Unbegrenzte Transkription auf dem Gerät ohne Konto; eigene API-Schlüssel kosten bei Spokenly nichts extra, der Anbieter berechnet Ihnen aber die Nutzung.",
          "**Local+ und Pro.** Local+ ergänzt Mobile Dictation, Synchronisierung der Einstellungen und Prioritäts-Support ohne verwaltete Cloud-Modelle; Pro ergänzt verwaltete Cloud-Modelle und gehostete Textverarbeitung.",
          "**Lokale Modelle.** Whisper, Parakeet, Cohere Transcribe 2 und weitere, laut Dokumentation von rund 75 MB (Whisper Tiny) bis rund 2,9 GB (Whisper Large v3).",
          "**Sprachen auf dem Gerät.** Laut Dokumentation unterstützt Parakeet kein Chinesisch, Japanisch und Koreanisch; dafür ein Cohere-Transcribe-Modell oder ein nicht rein englisches Whisper-Modell nutzen.",
          "**Local Only Mode.** Er sperrt die Internetverbindungen von Spokenly, darunter Cloud-Modelle, Synchronisierung, Analyse und Absturzberichte, und erlaubt localhost, Adressen im privaten Netz und Modell-Downloads.",
          "**Local Model Cleanup.** Ein optionales kleines Sprachmodell, das nach jedem Diktat auf dem Gerät läuft; es arbeitet am besten auf Englisch und braucht am Mac Apple Silicon und macOS 15 oder neuer."
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie die App",
        items: [
          "**Überall diktieren:** Kürzel halten oder zum Umschalten drücken und in Browser, Editor, Mail oder Chat sprechen.",
          "**Dateien transkribieren:** auf Mac, Windows und Linux mit Sprecherlabels und Export als Text oder Untertitel.",
          "**Meetings aufnehmen:** Am Mac ab macOS 14.4 werden Mikrofon- und Systemton ohne Bot erfasst.",
          "**Mit Coding-Agenten sprechen:** Claude Code, Codex und Cursor können in der Mac-App von spokenly.app über MCP gesprochene Antworten anfordern."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Local Only Mode mit dem Standardmodell einschalten.** ElevenLabs Scribe läuft in der Cloud; wählen Sie zuerst ein lokales Modell.",
          "**Automatisches Einfügen von der Mac-App-Store-Version erwarten.** Sie kann nicht in andere Apps tippen; drücken Sie ⌘V oder nutzen Sie die Version von spokenly.app mit aktivierten Bedienungshilfen.",
          "**Parakeet für Chinesisch, Japanisch oder Koreanisch nutzen.** Wählen Sie ein Cohere-Transcribe-Modell oder ein nicht rein englisches Whisper-Modell.",
          "**Kürzel reagiert unter Linux nicht.** Laut Dokumentation braucht Spokenly über eine udev-Regel Zugriff auf die Eingabegeräte."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung verlassen Audioaufnahmen und Transkripte Ihr Gerät nie, wenn die Spracherkennung lokal läuft.** Cloud-Modelle senden Audio zur Verarbeitung, und ein Modus mit KI-Anweisungen kann Ihr Transkript und optionalen Kontext zur Textverarbeitung an KI-Dienste senden.",
          "Die Erklärung nennt E-Mail-Adresse für die Anmeldung, hauseigene Nutzungs-, Leistungs- und Absturzdaten, IP-Adressen in Server-Logs und Kaufdaten; Audio und Text, die mit Ihrem eigenen API-Schlüssel gesendet werden, gehen direkt an den gewählten Anbieter."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers. Die Datenschutzerklärung nennt weder Firma noch Land, die Nutzungsbedingungen nennen LLP Inviral Tech mit Eintragung in Kasachstan."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Nutzer auf mehreren Plattformen**, die eine Diktat-App wollen und zuerst ein Modell auf dem Gerät laden.",
          "**Datenschutzbewusste Nutzer**, die den Local Only Mode einschalten und akzeptieren, dass Cloud-Funktionen dann ausfallen.",
          "**Menschen mit Ollama oder LM Studio**, die Sprachmodi mit dem eigenen Server nutzen wollen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Standardverhalten.** Cloud-Modelle sind Standard; nur ein gewähltes Modell auf dem Gerät hält das Audio lokal.",
          "**Quellcode und Audits.** Closed Source; wir haben weder ein öffentliches Repository noch ein unabhängiges Audit gefunden.",
          "**Angaben zum Betreiber.** Die Bedingungen nennen eine Eintragung in Kasachstan, aber keine Adresse und kein anwendbares Recht."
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
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            Plattformen: "Mac, Win, Linux, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            Hauptunterschied: "Gleiche fünf Plattformen, mit Gratis-Tarif und lokalen Modellen"
          },
          {
            App: "[VoiceInk](/de/power-local-llm/voiceink-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Einmalkauf / GPL-3.0-Quellcode",
            Hauptunterschied: "Nur Mac, mit öffentlichem Quellcode und Einmalpreis"
          },
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            Plattformen: "Mac, Win, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Kostenlose, quelloffene lokale Transkription per Tastenkürzel"
          }
        ],
        note: "Aktuelle Preise und Bedingungen auf den Seiten der Anbieter prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft Spokenly auf einem Intel-Mac?",
            a: "Ja, mit Cloud-Modellen, eigenen API-Schlüsseln und den meisten lokalen Modellen; Local Model Cleanup, Apple Intelligence und mehrere neuere lokale Modelle brauchen laut Dokumentation Apple Silicon."
          },
          {
            q: "Funktioniert Spokenly mit Ollama oder LM Studio?",
            a: "Für KI-Modi ja: Die Dokumentation nennt beide als lokale Anbieter auf Mac, Windows und Linux; im Local Only Mode überspringt ein Modus mit Cloud-Anbieter den KI-Schritt."
          },
          {
            q: "Unterscheidet sich die Mac-App-Store-Version?",
            a: "Ja. Laut Dokumentation kann sie nicht automatisch einfügen, und der Hersteller empfiehlt die Version von seiner eigenen Website."
          },
          {
            q: "Wer betreibt Spokenly?",
            a: "Laut Nutzungsbedingungen LLP Inviral Tech, in Kasachstan eingetragen (BIN 240940004935); die Über-uns-Seite beschreibt einen Indie-Entwickler."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Spokenly ist eine Closed-Source-Diktat-App auf fünf Plattformen, deren Gratis-Tarif Whisper-, Parakeet- und Cohere-Modelle auf dem Gerät ausführen kann, während laut Dokumentation Cloud-Modelle der Standard sind. Sie passt zu Nutzern, die ein lokales Modell laden, den Local Only Mode einschalten und die Betreiberangaben in den Bedingungen prüfen; wer lokale Verarbeitung ohne Einstellungen erwartet, liest zuerst den Datenfluss."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Spokenly](https://spokenly.app/) — Startseite, gelesen am 25. Dezember 2026",
          "[llms.txt](https://spokenly.app/llms.txt) — Produktzusammenfassung und Systemanforderungen, gelesen am 1. Januar 2027",
          "[Vollständige Dokumentation](https://spokenly.app/llms-full.txt) — Modelle, Local Only Mode und Einschränkungen, gelesen am 1. Januar 2027",
          "[Preise](https://spokenly.app/pricing) — Tarife, gelesen am 1. Januar 2027",
          "[Versionshinweise](https://spokenly.app/releases/macos) — Versionen für Mac, iPhone und Windows, gelesen am 1. Januar 2027",
          "[Datenschutzerklärung](https://spokenly.app/privacy) — Datenverarbeitung, gelesen am 25. Dezember 2026",
          "[Nutzungsbedingungen](https://spokenly.app/terms) — Betreiber und Erstattungen, gelesen am 25. Dezember 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Superwhisper Überblick](/de/power-local-llm/superwhisper-review) — Gleiche fünf Plattformen, mit Gratis-Tarif und lokalen Modellen",
          "[VoiceInk Überblick](/de/power-local-llm/voiceink-review) — Nur Mac, mit öffentlichem Quellcode und Einmalpreis",
          "[Handy Überblick](/de/power-local-llm/handy-review) — Kostenlose, quelloffene lokale Transkription per Tastenkürzel",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — alle Tools für lokale KI."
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
    title: "Reseña de Spokenly: dictado en 5 sistemas, también local",
    seoTitle: "Reseña de Spokenly: dictado en 5 sistemas, también local",
    intro: "Spokenly es una app de dictado para Mac, Windows, Linux, iPhone y Android. Según su propia documentación, usa modelos en la nube por defecto y ofrece como opción modelos Whisper y Parakeet gratuitos en el dispositivo; el operador, LLP Inviral Tech, está registrado en Kazajistán. Este análisis se basa en el sitio del fabricante, la documentación, las notas de versión, la política de privacidad y los términos, leídos el 25 de diciembre de 2026. Los datos de la versión se comprobaron el 1 de enero de 2027.",
    metaDescription: "Spokenly ofrece, según su creador, dictado ilimitado en el dispositivo sin cuenta en Mac, Windows, Linux, iPhone y Android. La nube es el valor inicial.",
    twitterDescription: "Spokenly: dictado gratuito en el dispositivo en cinco plataformas y un modo Local Only que bloquea sus conexiones. Los modelos en la nube vienen activados.",
    audience: "Personas que quieren una app de dictado en varias plataformas y necesitan saber cuándo Spokenly mantiene su audio en el dispositivo.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly análisis",
    targetKeywords: [
      "Spokenly análisis",
      "spokenly sin conexión",
      "spokenly local only mode",
      "spokenly privacidad",
      "spokenly gratis"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**El plan gratuito de Spokenly ofrece, según el creador, dictado ilimitado en el dispositivo sin cuenta en Mac, Windows, Linux, iPhone y Android.** **Por defecto usa modelos en la nube: descarga y elige un modelo local para que el audio no salga del equipo.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Spokenly sin conexión?",
        answer: "Sí, con un modelo en el dispositivo seleccionado, según el fabricante. El modo Local Only bloquea entonces sus conexiones a internet; los modelos en la nube y el modelo predeterminado ElevenLabs Scribe dejan de funcionar en ese modo hasta que elijas uno local. Según el fabricante, el plan gratuito incluye dictado ilimitado en el dispositivo sin cuenta.",
        bullets: [
          "Apps para Mac, Windows, Linux, iPhone y Android.",
          "Modelos locales: Whisper, Parakeet y Cohere Transcribe 2, entre otros.",
          "El modo Local Only está disponible en todos los planes."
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
        label: "Antes de instalar Spokenly",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Spokenly?",
        anchor: "what-is"
      },
      {
        label: "Descarga y acceso",
        anchor: "get-it"
      },
      {
        label: "Configurar Spokenly para dictado local",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware"
      },
      {
        label: "Modelos locales, planes y Local Only Mode",
        anchor: "details"
      },
      {
        label: "Formas de uso",
        anchor: "usage"
      },
      {
        label: "Errores habituales",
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
        label: "Límites que conviene conocer",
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
            text: "Spokenly es una app de dictado que escribe lo que dices en la app que usas, con modelos de voz en el dispositivo o en la nube."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo, hablas y aparece el texto; que tu audio salga o no del dispositivo depende del modelo que elijas."
          }
        ],
        items: [
          "Versiones más recientes en las páginas del creador: Mac 2.36.21 y iPhone 1.16.22, ambas del 31 de diciembre de 2026.",
          "Existe un plan gratuito con modelos locales; Local+ es una compra única y Pro una suscripción con modelos en la nube gestionados.",
          "Código cerrado: el fabricante afirma que no hay repositorio de código público.",
          "Operador: LLP Inviral Tech, empresa registrada en Kazajistán."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en las páginas del fabricante leídas el 25 de diciembre de 2026. PromptQuorum no instaló ni probó Spokenly, por lo que no se evalúan la precisión ni la velocidad."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Spokenly",
        content: "**Sabe en qué modo estás: Spokenly usa modelos en la nube de serie, y su promesa de privacidad vale para los modelos locales.**",
        items: [
          "Ajuste predeterminado: según el [llms.txt](https://spokenly.app/llms.txt) del fabricante, usa modelos en la nube por defecto; los modelos locales son una descarga opcional y el modo Local Only es un ajuste que debes activar.",
          "Límite conocido: la versión del Mac App Store no puede pegar automáticamente (pulsas ⌘V), y los Mac con Intel no pueden usar varios modelos locales recientes, según la [documentación](https://spokenly.app/llms-full.txt).",
          "Cuidado con los modos de IA: según la [política de privacidad](https://spokenly.app/privacy), un modo con instrucciones de IA puede enviar tu transcripción a servicios de IA, y análisis propios recogen datos de uso y fallos.",
          "Alternativas: [Superwhisper](/es/power-local-llm/superwhisper-review), [VoiceInk](/es/power-local-llm/voiceink-review) o [Handy](/es/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Spokenly?",
        content: [
          "**Spokenly es una app de voz a texto que escribe en la app con el foco.** Además del dictado ofrece grabación de reuniones en Mac, transcripción de archivos con etiquetas de hablantes y exportación de subtítulos (no en Android), modos de IA que limpian o reescriben el texto y entrada de voz para Claude Code, Codex y Cursor en Mac mediante MCP.",
          "Es propietaria: el fabricante dice que no tiene repositorio público y confía en los modelos locales y en el modo Local Only para la privacidad, en lugar de en el código visible."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga y acceso",
        content: [
          "**Spokenly ofrece apps nativas para cinco plataformas; las de Mac y Windows vienen del sitio del fabricante o de las tiendas.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            Detalles: "[spokenly.app](https://spokenly.app/)"
          },
          {
            "Opción": "Mac",
            Detalles: "[Descarga](https://spokenly.app/download) (unos 26 MB, universal), Homebrew (brew install spokenly) o la [ficha del App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); macOS 13.3 o posterior"
          },
          {
            "Opción": "Windows",
            Detalles: "Microsoft Store o instalador directo en [spokenly.app/windows](https://spokenly.app/windows); Windows 10 u 11, de 64 bits"
          },
          {
            "Opción": "Linux",
            Detalles: "[deb, rpm o AppImage](https://spokenly.app/linux); x86_64 o ARM64"
          },
          {
            "Opción": "iPhone y iPad",
            Detalles: "[Ficha del App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); iOS 16.4 o posterior"
          },
          {
            "Opción": "Android",
            Detalles: "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android); Android 13 o posterior"
          },
          {
            "Opción": "Precio",
            Detalles: "Plan gratuito 0 $; Local+ 39 $ una vez; Pro 12 $ al mes con facturación anual (144 $ al año)"
          },
          {
            "Opción": "Notas de versión",
            Detalles: "[Notas de versión](https://spokenly.app/releases/macos)"
          },
          {
            "Opción": "Términos",
            Detalles: "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            "Opción": "Política de privacidad",
            Detalles: "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "Precios en dólares según la web, comprobados el 1 de enero de 2027; los precios en tu país pueden variar según impuestos locales. Versiones más recientes: Mac 2.36.21 y iPhone 1.16.22, del 31 de diciembre de 2026 ([notas de versión](https://spokenly.app/releases/macos))."
      },
      setup: {
        id: "setup",
        title: "Configurar Spokenly para dictado local",
        numberedItems: [
          "Instala Spokenly desde la [página de descargas](https://spokenly.app/download) o la tienda de tu plataforma.",
          "Abre AI Models, después Local Models, y descarga un modelo.",
          "Selecciona ese modelo para dictar.",
          "Activa Local Only Mode en Settings, Privacy & Updates en el ordenador, o en Settings, Privacy en el teléfono; en Mac, reinicia la app.",
          "Pulsa el atajo, habla y el texto se escribe en la app que estés usando."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos del sistema",
        items: [
          "**Mac:** macOS 13.3 o posterior, Apple silicon o Intel.",
          "**Windows:** Windows 10 u 11 de 64 bits (x64 o ARM64).",
          "**Linux:** x86_64 o ARM64; los paquetes deb y rpm requieren glibc 2.39 o posterior, y la AppImage es solo x86_64.",
          "**Teléfonos:** iOS o iPadOS 16.4 o posterior; Android 13 o posterior."
        ]
      },
      details: {
        id: "details",
        title: "Modelos locales, planes y Local Only Mode",
        content: [
          "**Tu plan y tu elección de modelo deciden adónde va tu audio.**"
        ],
        items: [
          "**Plan gratuito.** Transcripción ilimitada en el dispositivo sin cuenta; tus propias claves API no suman coste en Spokenly, pero el proveedor te cobra el uso.",
          "**Local+ y Pro.** Local+ añade Mobile Dictation, sincronización de ajustes y soporte prioritario sin modelos en la nube gestionados; Pro añade modelos en la nube gestionados y procesamiento de texto alojado.",
          "**Modelos locales.** Whisper, Parakeet, Cohere Transcribe 2 y otros, de unos 75 MB (Whisper Tiny) a unos 2.9 GB (Whisper Large v3), según la documentación.",
          "**Idiomas en el dispositivo.** Según la documentación, Parakeet no admite chino, japonés ni coreano; para ellos usa un modelo Cohere Transcribe o un modelo Whisper que no sea solo inglés.",
          "**Local Only Mode.** Bloquea las conexiones a internet de Spokenly, incluidos modelos en la nube, sincronización, analítica e informes de fallos, y permite localhost, direcciones de red privada y descargas de modelos.",
          "**Local Model Cleanup.** Un pequeño modelo de lenguaje opcional que se ejecuta en el dispositivo tras cada dictado; funciona mejor en inglés y en Mac requiere Apple Silicon y macOS 15 o posterior."
        ]
      },
      usage: {
        id: "usage",
        title: "Formas de uso",
        items: [
          "**Dictar en cualquier sitio:** mantén el atajo o púlsalo para alternar y habla en el navegador, el editor, el correo o el chat.",
          "**Transcribir archivos:** en Mac, Windows y Linux, con etiquetas de hablante y exportación a texto o subtítulos.",
          "**Grabar reuniones:** en Mac con macOS 14.4 o posterior se capturan micrófono y audio del sistema sin bot.",
          "**Hablar con agentes de código:** en la app de Mac de spokenly.app, Claude Code, Codex y Cursor pueden pedir respuestas habladas por MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Activar Local Only Mode con el modelo inicial.** ElevenLabs Scribe funciona en la nube; elige antes un modelo local.",
          "**Esperar pegado automático en la versión del Mac App Store.** No puede escribir en otras apps; pulsa ⌘V o usa la versión de spokenly.app con Accesibilidad activada.",
          "**Usar Parakeet para chino, japonés o coreano.** Elige un modelo Cohere Transcribe o un Whisper que no sea solo en inglés.",
          "**El atajo no responde en Linux.** Según la documentación, Spokenly necesita acceso a los dispositivos de entrada mediante una regla udev."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La política de privacidad dice que las grabaciones de audio y las transcripciones nunca salen de tu dispositivo cuando el reconocimiento de voz se ejecuta en local.** Los modelos en la nube envían el audio para procesarlo, y un modo con instrucciones de IA puede enviar tu transcripción y contexto opcional a servicios de IA para procesar el texto.",
          "La política menciona un correo para el inicio de sesión, datos propios de uso, rendimiento y fallos, direcciones IP en los registros del servidor y datos de compra; el audio y el texto enviados con tu propia clave API van directamente al proveedor que elegiste."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del creador. La política de privacidad no nombra empresa ni país, mientras que los términos nombran a LLP Inviral Tech, registrada en Kazajistán."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios en varias plataformas** que quieren una sola app de dictado y descargarán antes un modelo local.",
          "**Usuarios atentos a la privacidad** que activarán el modo Local Only y aceptan que las funciones en la nube dejen de funcionar.",
          "**Personas que usan Ollama o LM Studio** y quieren modos de voz con su propio servidor."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene conocer",
        items: [
          "**Comportamiento inicial.** Los modelos en la nube vienen activados; solo un modelo local seleccionado mantiene el audio en el equipo.",
          "**Código y auditorías.** Código cerrado; no encontramos repositorio público ni auditoría independiente.",
          "**Datos del operador.** Los términos indican un registro en Kazajistán, sin dirección ni ley aplicable."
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
            App: "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Win, Linux, iOS, Android",
            "Precio / licencia": "Freemium / propietario",
            "Diferencia principal": "Las mismas cinco plataformas, con plan gratuito y modelos locales"
          },
          {
            App: "[VoiceInk](/es/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Precio / licencia": "Compra única / código GPL-3.0",
            "Diferencia principal": "Solo Mac, con código público y precio único"
          },
          {
            App: "[Handy](/es/power-local-llm/handy-review)",
            Plataformas: "Mac, Win, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Transcripción local gratuita y de código abierto con un atajo"
          }
        ],
        note: "Comprueba los precios y condiciones actuales en la página de cada aplicación."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona Spokenly en un Mac con Intel?",
            a: "Sí, con modelos en la nube, tus propias claves API y la mayoría de los modelos locales; Local Model Cleanup, Apple Intelligence y varios modelos locales recientes requieren Apple Silicon, según la documentación."
          },
          {
            q: "¿Funciona Spokenly con Ollama o LM Studio?",
            a: "Para los modos de IA, sí: la documentación cita ambos como proveedores locales en Mac, Windows y Linux; en Local Only Mode, un modo con proveedor en la nube omite el paso de IA."
          },
          {
            q: "¿Difiere la versión del Mac App Store?",
            a: "Sí. Según la documentación, no puede pegar automáticamente, y el fabricante recomienda la versión de su propio sitio."
          },
          {
            q: "¿Quién opera Spokenly?",
            a: "Según los términos, LLP Inviral Tech, empresa registrada en Kazajistán (BIN 240940004935); la página Acerca de describe a un desarrollador independiente."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Spokenly es una app de dictado de código cerrado en cinco plataformas cuyo plan gratuito puede ejecutar modelos Whisper, Parakeet y Cohere en el dispositivo, aunque según su documentación los modelos en la nube son el valor por defecto. Encaja con quien descargue un modelo local, active el modo Local Only y revise los datos del operador en los términos; quien espere procesamiento local sin cambiar ajustes debería leer antes el flujo de datos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Spokenly](https://spokenly.app/) — página principal, leída el 25 de diciembre de 2026",
          "[llms.txt](https://spokenly.app/llms.txt) — resumen del producto y requisitos, leídos el 1 de enero de 2027",
          "[Documentación completa](https://spokenly.app/llms-full.txt) — modelos, Local Only Mode y limitaciones, leídos el 1 de enero de 2027",
          "[Precios](https://spokenly.app/pricing) — planes, leídos el 1 de enero de 2027",
          "[Notas de versión](https://spokenly.app/releases/macos) — versiones de Mac, iPhone y Windows, leídas el 1 de enero de 2027",
          "[Política de privacidad](https://spokenly.app/privacy) — tratamiento de datos, leída el 25 de diciembre de 2026",
          "[Términos](https://spokenly.app/terms) — operador y reembolsos, leídos el 25 de diciembre de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Superwhisper Análisis](/es/power-local-llm/superwhisper-review) — Las mismas cinco plataformas, con plan gratuito y modelos locales",
          "[VoiceInk Análisis](/es/power-local-llm/voiceink-review) — Solo Mac, con código público y precio único",
          "[Handy Análisis](/es/power-local-llm/handy-review) — Transcripción local gratuita y de código abierto con un atajo",
          "[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis Spokenly : la dictée sur 5 plateformes, même en local",
    seoTitle: "Avis Spokenly : la dictée sur 5 plateformes, même en local",
    intro: "Spokenly est une appli de dictée pour Mac, Windows, Linux, iPhone et Android. Selon sa propre documentation, elle utilise par défaut des modèles cloud et propose en option des modèles Whisper et Parakeet gratuits sur l’appareil ; l’exploitant, LLP Inviral Tech, est enregistré au Kazakhstan. Cette présentation s’appuie sur le site, la documentation, les notes de version, la politique de confidentialité et les conditions, lus le 25 décembre 2026. Les informations sur la version ont été vérifiées le 1er janvier 2027.",
    metaDescription: "Spokenly offre, selon son éditeur, une dictée illimitée sur l’appareil sans compte sur Mac, Windows, Linux, iPhone et Android. Le cloud est par défaut.",
    twitterDescription: "Spokenly : dictée gratuite sur l’appareil sur cinq plateformes, avec un mode Local Only qui bloque ses connexions internet. Le cloud est par défaut.",
    audience: "Personnes qui cherchent une appli de dictée multiplateforme et veulent savoir quand Spokenly garde leur audio sur l’appareil.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly présentation",
    targetKeywords: [
      "Spokenly avis",
      "spokenly hors ligne",
      "spokenly local only mode",
      "spokenly confidentialité",
      "spokenly gratuit"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**L’offre gratuite de Spokenly donne, selon l’éditeur, une dictée illimitée sur l’appareil sans compte sur Mac, Windows, Linux, iPhone et Android.** **Les modèles cloud sont actifs par défaut : téléchargez et sélectionnez un modèle local pour que l’audio reste sur l’appareil.**",
    quickAnswerTop: {
      fr: {
        question: "Spokenly fonctionne-t-il hors ligne ?",
        answer: "Oui, avec un modèle sur l’appareil sélectionné, selon l’éditeur. Le mode Local Only bloque alors ses connexions internet ; les modèles cloud et le modèle par défaut ElevenLabs Scribe ne fonctionnent plus dans ce mode tant que vous n’en choisissez pas un local. Selon l’éditeur, l’offre gratuite inclut la dictée illimitée sur l’appareil, sans compte.",
        bullets: [
          "Applis pour Mac, Windows, Linux, iPhone et Android.",
          "Modèles locaux, dont Whisper, Parakeet et Cohere Transcribe 2.",
          "Le mode Local Only est disponible dans chaque offre."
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
        label: "Avant d’installer Spokenly",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Spokenly ?",
        anchor: "what-is"
      },
      {
        label: "Téléchargement et accès",
        anchor: "get-it"
      },
      {
        label: "Configurer Spokenly pour la dictée locale",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux, offres et mode Local Only",
        anchor: "details"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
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
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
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
            text: "Spokenly est une appli de dictée qui saisit ce que vous dites dans l’appli utilisée, avec des modèles vocaux sur l’appareil ou dans le cloud."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci, vous parlez, le texte apparaît ; que votre audio quitte ou non l’appareil dépend du modèle choisi."
          }
        ],
        items: [
          "Dernières versions sur les pages de l’éditeur : Mac 2.36.21 et iPhone 1.16.22, toutes deux datées du 31 décembre 2026.",
          "Une offre gratuite avec modèles locaux existe ; Local+ est un achat unique et Pro un abonnement avec modèles cloud gérés.",
          "Code fermé : l’éditeur indique qu’il n’existe pas de dépôt de code public.",
          "Exploitant : LLP Inviral Tech, société enregistrée au Kazakhstan."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur les pages de l’éditeur lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Spokenly ; la précision et la vitesse ne sont pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Spokenly",
        content: "**Sachez dans quel mode vous êtes : Spokenly utilise des modèles cloud d’emblée, et sa promesse de confidentialité vaut pour les modèles locaux.**",
        items: [
          "Réglage par défaut : selon le [llms.txt](https://spokenly.app/llms.txt) de l’éditeur, Spokenly utilise des modèles cloud par défaut ; les modèles locaux sont un téléchargement optionnel et le mode Local Only est un réglage à activer.",
          "Limite connue : la version du Mac App Store ne peut pas coller automatiquement (vous appuyez sur ⌘V), et les Mac Intel ne peuvent pas utiliser plusieurs modèles locaux récents, selon la [documentation](https://spokenly.app/llms-full.txt).",
          "Prudence avec les modes IA : selon la [politique de confidentialité](https://spokenly.app/privacy), un mode avec instructions IA peut envoyer votre transcription à des services d’IA, et des analyses internes collectent des données d’usage et de plantage.",
          "Alternatives : [Superwhisper](/fr/power-local-llm/superwhisper-review), [VoiceInk](/fr/power-local-llm/voiceink-review) ou [Handy](/fr/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Spokenly ?",
        content: [
          "**Spokenly est une appli de dictée qui saisit le texte dans l’appli active.** Outre la dictée, elle propose l’enregistrement de réunions sur Mac, la transcription de fichiers avec étiquettes de locuteurs et export de sous-titres (hors Android), des modes IA pour nettoyer ou réécrire le texte, et la saisie vocale pour Claude Code, Codex et Cursor sur Mac via MCP.",
          "Elle est propriétaire : l’éditeur dit qu’il n’y a pas de dépôt public et mise, pour la confidentialité, sur les modèles locaux et le mode Local Only plutôt que sur un code visible."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement et accès",
        content: [
          "**Spokenly propose des applis natives pour cinq plateformes ; les applis Mac et Windows viennent du site de l’éditeur ou des boutiques.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Site web",
            "Détails": "[spokenly.app](https://spokenly.app/)"
          },
          {
            Option: "Mac",
            "Détails": "[Téléchargement](https://spokenly.app/download) (environ 26 Mo, universel), Homebrew (brew install spokenly) ou la [fiche App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592) ; macOS 13.3 ou plus récent"
          },
          {
            Option: "Windows",
            "Détails": "Microsoft Store ou installateur direct sur [spokenly.app/windows](https://spokenly.app/windows) ; Windows 10 ou 11, 64 bits"
          },
          {
            Option: "Linux",
            "Détails": "[deb, rpm ou AppImage](https://spokenly.app/linux) ; x86_64 ou ARM64"
          },
          {
            Option: "iPhone et iPad",
            "Détails": "[Fiche App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592) ; iOS 16.4 ou plus récent"
          },
          {
            Option: "Android",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android) ; Android 13 ou plus récent"
          },
          {
            Option: "Prix",
            "Détails": "Offre gratuite 0 $ ; Local+ 39 $ en une fois ; Pro 12 $ par mois facturés annuellement (144 $ par an)"
          },
          {
            Option: "Notes de version",
            "Détails": "[Notes de version](https://spokenly.app/releases/macos)"
          },
          {
            Option: "Conditions",
            "Détails": "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            Option: "Politique de confidentialité",
            "Détails": "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "Prix en dollars US affichés sur le site, vérifiés le 1er janvier 2027 ; les prix en France peuvent varier. Dernières versions : Mac 2.36.21 et iPhone 1.16.22, datées du 31 décembre 2026 ([notes de version](https://spokenly.app/releases/macos))."
      },
      setup: {
        id: "setup",
        title: "Configurer Spokenly pour la dictée locale",
        numberedItems: [
          "Installez Spokenly depuis la [page de téléchargement](https://spokenly.app/download) ou la boutique de votre plateforme.",
          "Ouvrez AI Models, puis Local Models, et téléchargez un modèle.",
          "Sélectionnez ce modèle pour la dictée.",
          "Activez Local Only Mode dans Settings, Privacy & Updates sur ordinateur, ou Settings, Privacy sur téléphone ; sur Mac, redémarrez l’application.",
          "Appuyez sur le raccourci, parlez, et le texte s’inscrit dans l’application utilisée."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise",
        items: [
          "**Mac :** macOS 13.3 ou plus récent, puce Apple ou Intel.",
          "**Windows :** Windows 10 ou 11, 64 bits (x64 ou ARM64).",
          "**Linux :** x86_64 ou ARM64 ; les paquets deb et rpm demandent glibc 2.39 ou plus récent, l’AppImage est uniquement x86_64.",
          "**Téléphones :** iOS ou iPadOS 16.4 ou plus récent ; Android 13 ou plus récent."
        ]
      },
      details: {
        id: "details",
        title: "Modèles locaux, offres et mode Local Only",
        content: [
          "**Votre offre et votre choix de modèle décident de la destination de votre audio.**"
        ],
        items: [
          "**Offre gratuite.** Transcription illimitée sur l’appareil sans compte ; vos propres clés API n’ajoutent aucun frais chez Spokenly, mais le fournisseur vous facture l’usage.",
          "**Local+ et Pro.** Local+ ajoute Mobile Dictation, la synchronisation des réglages et l’assistance prioritaire sans modèles cloud gérés ; Pro ajoute des modèles cloud gérés et un traitement de texte hébergé.",
          "**Modèles locaux.** Whisper, Parakeet, Cohere Transcribe 2 et d’autres, d’environ 75 Mo (Whisper Tiny) à environ 2,9 Go (Whisper Large v3), selon la documentation.",
          "**Langues sur l’appareil.** Selon la documentation, Parakeet ne gère pas le chinois, le japonais ni le coréen ; pour ces langues, utilisez un modèle Cohere Transcribe ou un modèle Whisper qui n’est pas réservé à l’anglais.",
          "**Mode Local Only.** Il bloque les connexions internet de Spokenly, dont modèles cloud, synchronisation, analyses et rapports de plantage, tout en autorisant localhost, les adresses de réseau privé et les téléchargements de modèles.",
          "**Local Model Cleanup.** Un petit modèle de langage optionnel qui tourne sur l’appareil après chaque dictée ; il fonctionne mieux en anglais et exige sur Mac Apple Silicon et macOS 15 ou plus récent."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Dicter partout :** maintenez le raccourci ou appuyez pour basculer, puis parlez dans le navigateur, l’éditeur, la messagerie ou le chat.",
          "**Transcrire des fichiers :** sur Mac, Windows et Linux, avec étiquettes d’intervenants et export en texte ou sous-titres.",
          "**Enregistrer des réunions :** sur Mac avec macOS 14.4 ou plus récent, micro et son système sont captés sans bot.",
          "**Parler aux agents de code :** dans l’app Mac de spokenly.app, Claude Code, Codex et Cursor peuvent demander une réponse orale via MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Activer Local Only Mode avec le modèle par défaut.** ElevenLabs Scribe fonctionne dans le cloud ; sélectionnez d’abord un modèle local.",
          "**Attendre le collage automatique de la version Mac App Store.** Elle ne peut pas écrire dans d’autres applications ; appuyez sur ⌘V, ou utilisez la version de spokenly.app avec l’Accessibilité activée.",
          "**Utiliser Parakeet pour le chinois, le japonais ou le coréen.** Choisissez un modèle Cohere Transcribe ou un modèle Whisper non limité à l’anglais.",
          "**Raccourci muet sous Linux.** Selon la documentation, Spokenly doit accéder aux périphériques d’entrée via une règle udev."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La politique de confidentialité indique que les enregistrements audio et les transcriptions ne quittent jamais votre appareil lorsque la reconnaissance vocale s’exécute en local.** Les modèles cloud envoient l’audio pour traitement, et un mode avec instructions IA peut envoyer votre transcription et un contexte optionnel à des services d’IA pour le traitement du texte.",
          "La politique cite une adresse e-mail pour la connexion, des données internes d’usage, de performance et de plantage, des adresses IP dans les journaux serveur et des données d’achat ; l’audio et le texte envoyés avec votre propre clé API vont directement au fournisseur choisi."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur. La politique de confidentialité ne nomme ni société ni pays, tandis que les conditions d’utilisation nomment LLP Inviral Tech, enregistrée au Kazakhstan."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Utilisateurs sur plusieurs plateformes** qui veulent une seule appli de dictée et téléchargeront d’abord un modèle local.",
          "**Utilisateurs soucieux de confidentialité** qui activeront le mode Local Only et acceptent que les fonctions cloud s’arrêtent.",
          "**Personnes qui font tourner Ollama ou LM Studio** et veulent des modes vocaux utilisant leur propre serveur."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Comportement par défaut.** Les modèles cloud sont actifs par défaut ; seul un modèle local sélectionné garde l’audio sur l’appareil.",
          "**Code source et audits.** Logiciel fermé ; nous n’avons trouvé ni dépôt public ni audit tiers.",
          "**Informations sur l’exploitant.** Les conditions indiquent un enregistrement au Kazakhstan, sans adresse ni droit applicable."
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
            Appli: "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            Plateformes: "Mac, Win, Linux, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Mêmes cinq plateformes, avec offre gratuite et modèles locaux"
          },
          {
            Appli: "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            Plateformes: "Mac",
            "Prix / licence": "Achat unique / code GPL-3.0",
            "Différence principale": "Mac seulement, avec code source public et prix unique"
          },
          {
            Appli: "[Handy](/fr/power-local-llm/handy-review)",
            Plateformes: "Mac, Win, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcription locale gratuite et open source lancée par raccourci"
          }
        ],
        note: "Vérifiez les prix et conditions actuels sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Spokenly fonctionne-t-il sur un Mac Intel ?",
            a: "Oui, avec les modèles cloud, vos propres clés API et la plupart des modèles locaux ; Local Model Cleanup, Apple Intelligence et plusieurs modèles locaux récents exigent Apple Silicon, selon la documentation."
          },
          {
            q: "Spokenly fonctionne-t-il avec Ollama ou LM Studio ?",
            a: "Pour les modes IA, oui : la documentation cite les deux comme fournisseurs locaux sur Mac, Windows et Linux ; en mode Local Only, un mode avec fournisseur cloud saute l’étape IA."
          },
          {
            q: "La version du Mac App Store diffère-t-elle ?",
            a: "Oui. Selon la documentation, elle ne peut pas coller automatiquement, et l’éditeur recommande la version de son propre site."
          },
          {
            q: "Qui exploite Spokenly ?",
            a: "Selon les conditions, LLP Inviral Tech, société enregistrée au Kazakhstan (BIN 240940004935) ; la page À propos décrit un développeur indépendant."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Spokenly est une appli de dictée à code fermé sur cinq plateformes, dont l’offre gratuite peut exécuter des modèles Whisper, Parakeet et Cohere sur l’appareil, alors que, selon la documentation, les modèles cloud sont la valeur par défaut. Elle convient à ceux qui téléchargent un modèle local, activent le mode Local Only et vérifient les informations sur l’exploitant dans les conditions ; qui attend un traitement local sans réglage lira d’abord le flux de données."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Spokenly](https://spokenly.app/) — accueil, lu le 25 décembre 2026",
          "[llms.txt](https://spokenly.app/llms.txt) — résumé du produit et prérequis, lus le 1er janvier 2027",
          "[Documentation complète](https://spokenly.app/llms-full.txt) — modèles, mode Local Only et limites, lus le 1er janvier 2027",
          "[Tarifs](https://spokenly.app/pricing) — offres, lus le 1er janvier 2027",
          "[Notes de version](https://spokenly.app/releases/macos) — versions Mac, iPhone et Windows, lues le 1er janvier 2027",
          "[Politique de confidentialité](https://spokenly.app/privacy) — traitement des données, lue le 25 décembre 2026",
          "[Conditions](https://spokenly.app/terms) — exploitant et remboursements, lus le 25 décembre 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Superwhisper Présentation](/fr/power-local-llm/superwhisper-review) — Mêmes cinq plateformes, avec offre gratuite et modèles locaux",
          "[VoiceInk Présentation](/fr/power-local-llm/voiceink-review) — Mac seulement, avec code source public et prix unique",
          "[Handy Présentation](/fr/power-local-llm/handy-review) — Transcription locale gratuite et open source lancée par raccourci",
          "[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Spokenlyレビュー：5つのOSの音声入力とローカル限定",
    seoTitle: "Spokenlyレビュー：5つのOSの音声入力とローカル限定",
    intro: "Spokenlyは、Mac、Windows、Linux、iPhone、Android向けの音声入力アプリです。公式ドキュメントによれば既定ではクラウドモデルを使い、無料のWhisper・Parakeetモデルを端末内で動かす方法は任意の選択肢です。運営元のLLP Inviral Techはカザフスタンに登録されています。2026年12月25日に確認した公式サイト、ドキュメント、リリースノート、プライバシーポリシー、利用規約に基づく内容です。バージョン情報は2027年1月1日に確認しました。",
    metaDescription: "開発元によれば、Spokenlyは無料プランでアカウント不要の端末内音声入力が無制限。Mac・Windows・Linux・iPhone・Androidに対応し、既定はクラウドです。",
    twitterDescription: "Spokenly：5つのOSで使える無料の端末内音声入力と、通信を遮断するLocal Only Mode。既定はクラウドモデルです。",
    audience: "複数の環境で使える音声入力アプリを探していて、Spokenlyがいつ音声を端末内にとどめるのかを知りたい方。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly レビュー",
    targetKeywords: [
      "Spokenly レビュー",
      "spokenly オフライン",
      "spokenly local only mode",
      "spokenly プライバシー",
      "spokenly 無料"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**開発元によれば、Spokenlyの無料プランはアカウント不要で端末内の音声入力が無制限で、Mac、Windows、Linux、iPhone、Androidに対応します。** **既定はクラウドモデルのため、音声を端末内にとどめるには端末内モデルをダウンロードして選んでください。**",
    quickAnswerTop: {
      ja: {
        question: "Spokenlyはオフラインで使えますか？",
        answer: "開発元によれば、端末内モデルを選べば使えます。その状態でLocal Only Modeを有効にするとインターネット接続が遮断され、クラウドモデルと既定のElevenLabs Scribeモデルはローカルモデルを選ぶまで動作しません。開発元によると、無料プランには端末内での無制限の音声入力がアカウントなしで含まれます。",
        bullets: [
          "Mac、Windows、Linux、iPhone、Android向けのアプリ。",
          "端末内モデルにはWhisper、Parakeet、Cohere Transcribe 2などがある。",
          "Local Only Modeはすべてのプランで利用できる。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "結論",
        anchor: "quick-answer"
      },
      {
        label: "Spokenlyをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Spokenlyとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "端末内音声入力の設定手順",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware"
      },
      {
        label: "端末内モデル、プラン、Local Only Mode",
        anchor: "details"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある間違い",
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
        label: "知っておきたい制限",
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
            text: "Spokenlyは、話した内容を使用中のアプリに入力する音声入力アプリで、端末内またはクラウドの音声モデルを使います。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して話すと文字が入力されます。音声が端末の外に出るかどうかは、選んだモデルで決まります。"
          }
        ],
        items: [
          "開発元のリリースページの最新版は、Mac 2.36.21とiPhone 1.16.22（いずれも2026年12月31日付）です。",
          "端末内モデルを使える無料プランがあり、Local+は買い切り、Proは管理されたクラウドモデルを含むサブスクリプションです。",
          "クローズドソース：開発元は公開のソースリポジトリがないと述べています。",
          "運営元：カザフスタンに登録されたLLP Inviral Tech。"
        ],
        callouts: [
          {
            type: "note",
            text: "2026年12月25日に確認した開発元のページに基づきます。PromptQuorumはSpokenlyを導入・検証していないため、精度と速度は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Spokenlyをインストールする前に",
        content: "**今どのモードかを把握してください。Spokenlyは初期状態でクラウドモデルを使い、プライバシーの約束は端末内モデルに当てはまります。**",
        items: [
          "初期設定：開発元の[llms.txt](https://spokenly.app/llms.txt)によれば既定はクラウドモデルで、端末内モデルは任意のダウンロード、Local Only Modeは自分でオンにする設定です。",
          "既知の制限：[ドキュメント](https://spokenly.app/llms-full.txt)によれば、Mac App Store版は自動貼り付けができず（⌘Vを押します）、Intel Macでは新しい端末内モデルの一部を使えません。",
          "AIモードに注意：[プライバシーポリシー](https://spokenly.app/privacy)によれば、AI指示を使うモードでは文字起こしがAIサービスに送られる場合があり、自社分析で利用状況とクラッシュのデータが収集されます。",
          "代替アプリ：[Superwhisper](/ja/power-local-llm/superwhisper-review)、[VoiceInk](/ja/power-local-llm/voiceink-review)、[Handy](/ja/power-local-llm/handy-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Spokenlyとは",
        content: [
          "**Spokenlyは、フォーカス中のアプリに文字を入力する音声テキスト変換アプリです。** 音声入力のほか、Macでの会議録音、話者ラベル付きのファイル文字起こしと字幕の書き出し（Androidを除く）、文章を整える・書き換えるAIモード、MCP経由でMac上のClaude Code・Codex・Cursorに音声で入力する機能があります。",
          "プロプライエタリで、開発元は公開リポジトリがないと述べ、ソースの公開ではなくローカルモデルとLocal Only Modeでプライバシーを確保するとしています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Spokenlyは5つの環境向けのネイティブアプリを提供し、Mac版とWindows版は開発元のサイトまたはストアから入手します。**"
        ],
        columns: [
          "項目",
          "詳細"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "詳細": "[spokenly.app](https://spokenly.app/)"
          },
          {
            "項目": "Mac",
            "詳細": "[ダウンロード](https://spokenly.app/download)（約26 MB、ユニバーサル）、Homebrew（brew install spokenly）、または[App Storeの掲載ページ](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592)。macOS 13.3以降"
          },
          {
            "項目": "Windows",
            "詳細": "Microsoft Storeまたは[spokenly.app/windows](https://spokenly.app/windows)の直接インストーラー。Windows 10または11、64ビット"
          },
          {
            "項目": "Linux",
            "詳細": "[deb、rpm、AppImage](https://spokenly.app/linux)。x86_64またはARM64"
          },
          {
            "項目": "iPhone・iPad",
            "詳細": "[App Storeの掲載ページ](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592)。iOS 16.4以降"
          },
          {
            "項目": "Android",
            "詳細": "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android)。Android 13以降"
          },
          {
            "項目": "価格",
            "詳細": "無料プラン $0、Local+ $39（買い切り）、Pro 月$12（年払い、年$144）"
          },
          {
            "項目": "リリースノート",
            "詳細": "[リリースノート](https://spokenly.app/releases/macos)"
          },
          {
            "項目": "利用規約",
            "詳細": "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            "項目": "プライバシーポリシー",
            "詳細": "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "価格は公式サイトの米ドル表記で、2027年1月1日に確認しました。日本での価格は地域や販売店によって異なります。最新版はMac 2.36.21とiPhone 1.16.22（2026年12月31日付、[リリースノート](https://spokenly.app/releases/macos)）です。"
      },
      setup: {
        id: "setup",
        title: "端末内音声入力の設定手順",
        numberedItems: [
          "[ダウンロードページ](https://spokenly.app/download)か各OSのストアからSpokenlyを入れます。",
          "AI Models、続いてLocal Modelsを開き、モデルをダウンロードします。",
          "ダウンロードしたモデルを音声入力用に選びます。",
          "パソコンではSettingsのPrivacy & Updates、スマートフォンではSettingsのPrivacyでLocal Only Modeをオンにします。Macではアプリを再起動します。",
          "ショートカットを押して話すと、使用中のアプリに文字が入力されます。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作環境",
        items: [
          "**Mac：** macOS 13.3以降、Apple SiliconまたはIntel。",
          "**Windows：** Windows 10または11の64ビット（x64またはARM64）。",
          "**Linux：** x86_64またはARM64。debとrpmはglibc 2.39以降が必要で、AppImageはx86_64のみです。",
          "**スマートフォン：** iOS・iPadOS 16.4以降、Android 13以降。"
        ]
      },
      details: {
        id: "details",
        title: "端末内モデル、プラン、Local Only Mode",
        content: [
          "**プランとモデルの選択によって、音声の行き先が決まります。**"
        ],
        items: [
          "**無料プラン。** アカウント不要で端末内の文字起こしが無制限。自分のAPIキーを使ってもSpokenlyへの追加料金はありませんが、提供元が利用分を請求します。",
          "**Local+とPro。** Local+はMobile Dictation、設定の同期、優先サポートを追加し、管理されたクラウドモデルは含みません。Proは管理されたクラウドモデルとホスト型のテキスト処理を追加します。",
          "**端末内モデル。** ドキュメントによれば、Whisper、Parakeet、Cohere Transcribe 2などがあり、サイズは約75 MB（Whisper Tiny）から約2.9 GB（Whisper Large v3）までです。",
          "**端末内で使える言語。** ドキュメントによればParakeetは中国語・日本語・韓国語に対応しないため、これらの言語ではCohere Transcribeモデル、または英語専用でないWhisperモデルを使います。",
          "**Local Only Mode。** クラウドモデル、同期、利用状況の分析、クラッシュレポートを含むSpokenlyのインターネット接続を遮断し、localhost、プライベートネットワークのアドレス、モデルのダウンロードは許可します。",
          "**Local Model Cleanup。** 音声入力のたびに端末内で動く任意の小型言語モデルで、英語で最も良く動作し、MacではApple SiliconとmacOS 15以降が必要です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**どこでも音声入力：** ショートカットを押し続けるか切り替えで起動し、ブラウザ、エディタ、メール、チャットに話しかけます。",
          "**ファイルの文字起こし：** Mac、Windows、Linuxでは話者ラベルを付けてテキストや字幕を書き出せます。",
          "**会議の録音：** macOS 14.4以降のMacでは、ボットなしでマイクとシステム音声を録音します。",
          "**コーディングエージェントと対話：** spokenly.app版のMacアプリでは、Claude Code、Codex、CursorがMCP経由で音声の回答を求められます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**既定モデルのままLocal Only Modeをオンにする。** ElevenLabs Scribeはクラウドで動くため、先にローカルモデルを選びます。",
          "**Mac App Store版に自動貼り付けを期待する。** 他のアプリに入力できないため、⌘Vを押すか、spokenly.app版でアクセシビリティを許可します。",
          "**日本語にParakeetを使う。** Parakeetは日本語・中国語・韓国語に対応しないため、Cohere Transcribeモデルか英語専用でないWhisperモデルを選びます。",
          "**Linuxでショートカットが反応しない。** ドキュメントによれば、udevルールで入力デバイスへのアクセスを許可する必要があります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーポリシーによれば、音声認識がローカルで動作する場合、録音と文字起こしは端末の外に出ません。** クラウドモデルは処理のため音声を送信し、AI指示を使うモードでは文字起こしと任意のコンテキストがテキスト処理のためAIサービスに送られる場合があります。",
          "ポリシーには、ログイン用のメールアドレス、自社の利用状況・性能・クラッシュのデータ、サーバーログのIPアドレス、購入記録が挙げられています。自分のAPIキーで送る音声とテキストは、選んだ提供元に直接送られます。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の説明です。プライバシーポリシーは会社名も国も示しておらず、利用規約がカザフスタン登録のLLP Inviral Techを示しています。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**複数の環境で使う方**で、音声入力アプリを1つにまとめたく、先に端末内モデルをダウンロードできる方。",
          "**プライバシー重視の方**で、Local Only Modeをオンにしてクラウド機能が止まることを受け入れられる方。",
          "**OllamaやLM Studioを使っている方**で、自分のサーバーを使う音声モードを試したい方。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**既定の動作。** 既定はクラウドモデルで、選んだ端末内モデルだけが音声を端末内にとどめます。",
          "**ソースコードと監査。** クローズドソースで、公開リポジトリも第三者監査も見つかりませんでした。",
          "**運営元の情報。** 利用規約はカザフスタンでの登録を示しますが、所在地と準拠法は示していません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応環境": "Mac、Win、Linux、iOS、Android",
            "価格／ライセンス": "フリーミアム／プロプライエタリ",
            "主な違い": "同じ5環境に対応し、無料プランと端末内モデルがある"
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "買い切り／GPL-3.0のソース公開",
            "主な違い": "Macのみで、ソースコードが公開され買い切り"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "Mac、Win、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "無料のオープンソースで、ショートカットからローカル文字起こし"
          }
        ],
        note: "最新の価格と条件は各アプリの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Intel MacでSpokenlyは使えますか？",
            a: "はい。クラウドモデル、自分のAPIキー、端末内モデルの大半が使えます。ドキュメントによれば、Local Model Cleanup、Apple Intelligence、新しい端末内モデルの一部にはApple Siliconが必要です。"
          },
          {
            q: "SpokenlyはOllamaやLM Studioと使えますか？",
            a: "AIモードでは使えます。ドキュメントはMac、Windows、Linuxの両方をローカルの提供元として挙げており、Local Only Modeではクラウド提供元を使うモードはAI処理の手順を飛ばします。"
          },
          {
            q: "Mac App Store版は違いますか？",
            a: "はい。ドキュメントによれば自動貼り付けができず、開発元は自社サイトのビルドを勧めています。"
          },
          {
            q: "Spokenlyを運営しているのは誰ですか？",
            a: "利用規約によれば、カザフスタンに登録されたLLP Inviral Tech（BIN 240940004935）です。概要ページはインディー開発者によるものと説明しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Spokenlyは5つの環境で使えるクローズドソースの音声入力アプリで、無料プランならWhisper・Parakeet・Cohereのモデルを端末内で動かせますが、ドキュメントによれば既定はクラウドモデルです。ローカルモデルをダウンロードしてLocal Only Modeをオンにし、利用規約の運営元情報を確認する方に向いています。設定を変えずにローカル処理を期待する方は、先にデータの流れの節を読んでください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Spokenly](https://spokenly.app/) — トップページ（2026年12月25日確認）",
          "[llms.txt](https://spokenly.app/llms.txt) — 製品概要と動作要件（2027年1月1日確認）",
          "[ドキュメント全文](https://spokenly.app/llms-full.txt) — モデル、Local Only Mode、制限事項（2027年1月1日確認）",
          "[料金](https://spokenly.app/pricing) — プラン（2027年1月1日確認）",
          "[リリースノート](https://spokenly.app/releases/macos) — Mac、iPhone、Windowsのバージョン（2027年1月1日確認）",
          "[プライバシーポリシー](https://spokenly.app/privacy) — データの取り扱い（2026年12月25日確認）",
          "[利用規約](https://spokenly.app/terms) — 運営元と返金（2026年12月25日確認）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Superwhisper レビュー](/ja/power-local-llm/superwhisper-review) — 同じ5環境に対応し、無料プランと端末内モデルがある",
          "[VoiceInk レビュー](/ja/power-local-llm/voiceink-review) — Macのみで、ソースコードが公開され買い切り",
          "[Handy レビュー](/ja/power-local-llm/handy-review) — 無料のオープンソースで、ショートカットからローカル文字起こし",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Análise do Spokenly: ditado em 5 plataformas, também local",
    seoTitle: "Análise do Spokenly: ditado em 5 plataformas, também local",
    intro: "O Spokenly é um app de ditado para Mac, Windows, Linux, iPhone e Android. Segundo a própria documentação, ele usa modelos na nuvem por padrão e oferece como opção modelos Whisper e Parakeet gratuitos no dispositivo; a operadora, LLP Inviral Tech, é registrada no Cazaquistão. Esta análise usa o site do fabricante, a documentação, as notas de versão, a política de privacidade e os termos, lidos em 25 de dezembro de 2026. Os dados da versão foram verificados em 1º de janeiro de 2027.",
    metaDescription: "Segundo o criador, o Spokenly oferece ditado ilimitado no aparelho, sem conta, no Mac, Windows, Linux, iPhone e Android. A nuvem é o padrão.",
    twitterDescription: "Spokenly: ditado gratuito no aparelho em cinco plataformas e um modo Local Only que bloqueia suas conexões. Modelos na nuvem vêm ativados por padrão.",
    audience: "Pessoas que querem um app de ditado em várias plataformas e precisam saber quando o Spokenly mantém o áudio no dispositivo.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly análise",
    targetKeywords: [
      "Spokenly análise",
      "spokenly offline",
      "spokenly local only mode",
      "spokenly privacidade",
      "spokenly grátis"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**O plano gratuito do Spokenly oferece, segundo o criador, ditado ilimitado no aparelho sem conta no Mac, Windows, Linux, iPhone e Android.** **O padrão são modelos na nuvem: baixe e selecione um modelo local para o áudio ficar no aparelho.**",
    quickAnswerTop: {
      pt: {
        question: "O Spokenly funciona offline?",
        answer: "Sim, com um modelo no dispositivo selecionado, segundo o fabricante. O modo Local Only então bloqueia suas conexões de internet; os modelos na nuvem e o modelo padrão ElevenLabs Scribe deixam de funcionar nesse modo até você escolher um local. Segundo o fabricante, o plano gratuito inclui ditado ilimitado no aparelho, sem conta.",
        bullets: [
          "Apps para Mac, Windows, Linux, iPhone e Android.",
          "Modelos locais incluem Whisper, Parakeet e Cohere Transcribe 2.",
          "O modo Local Only está disponível em todos os planos."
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
        label: "Antes de instalar o Spokenly",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Spokenly?",
        anchor: "what-is"
      },
      {
        label: "Download e acesso",
        anchor: "get-it"
      },
      {
        label: "Configurar o Spokenly para ditado local",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware"
      },
      {
        label: "Modelos locais, planos e Local Only Mode",
        anchor: "details"
      },
      {
        label: "Formas de uso",
        anchor: "usage"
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
        label: "Limites que vale conhecer",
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
            text: "O Spokenly é um app de ditado que digita o que você fala no app em uso, com modelos de voz no dispositivo ou na nuvem."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho, fala e o texto aparece; se o áudio sai ou não do dispositivo depende do modelo escolhido."
          }
        ],
        items: [
          "Versões mais recentes nas páginas do criador: Mac 2.36.21 e iPhone 1.16.22, ambas de 31 de dezembro de 2026.",
          "Há um plano gratuito com modelos locais; o Local+ é compra única e o Pro é uma assinatura com modelos na nuvem gerenciados.",
          "Código fechado: o fabricante afirma que não há repositório público de código.",
          "Operadora: LLP Inviral Tech, empresa registrada no Cazaquistão."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado nas páginas do fabricante lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Spokenly, então precisão e velocidade não são avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Spokenly",
        content: "**Saiba em que modo você está: o Spokenly usa modelos na nuvem de fábrica, e a promessa de privacidade vale para os modelos locais.**",
        items: [
          "Configuração padrão: segundo o [llms.txt](https://spokenly.app/llms.txt) do fabricante, ele usa modelos na nuvem por padrão; os modelos locais são um download opcional e o modo Local Only é um ajuste que você ativa.",
          "Limite conhecido: a versão da Mac App Store não cola automaticamente (você aperta ⌘V), e Macs Intel não conseguem usar vários modelos locais recentes, segundo a [documentação](https://spokenly.app/llms-full.txt).",
          "Cuidado com os modos de IA: segundo a [política de privacidade](https://spokenly.app/privacy), um modo com instruções de IA pode enviar sua transcrição a serviços de IA, e análises próprias coletam dados de uso e falhas.",
          "Alternativas: [Superwhisper](/pt/power-local-llm/superwhisper-review), [VoiceInk](/pt/power-local-llm/voiceink-review) ou [Handy](/pt/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Spokenly?",
        content: [
          "**O Spokenly é um app de voz para texto que digita no app em foco.** Além do ditado, oferece gravação de reuniões no Mac, transcrição de arquivos com rótulos de falantes e exportação de legendas (não no Android), modos de IA que limpam ou reescrevem o texto e entrada de voz para Claude Code, Codex e Cursor no Mac via MCP.",
          "É proprietário: o fabricante diz que não há repositório público e apoia a privacidade em modelos locais e no modo Local Only, e não em código visível."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download e acesso",
        content: [
          "**O Spokenly tem apps nativos para cinco plataformas; os de Mac e Windows vêm do site do fabricante ou das lojas.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Site",
            Detalhes: "[spokenly.app](https://spokenly.app/)"
          },
          {
            "Opção": "Mac",
            Detalhes: "[Download](https://spokenly.app/download) (cerca de 26 MB, universal), Homebrew (brew install spokenly) ou a [página da App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); macOS 13.3 ou superior"
          },
          {
            "Opção": "Windows",
            Detalhes: "Microsoft Store ou instalador direto em [spokenly.app/windows](https://spokenly.app/windows); Windows 10 ou 11, 64 bits"
          },
          {
            "Opção": "Linux",
            Detalhes: "[deb, rpm ou AppImage](https://spokenly.app/linux); x86_64 ou ARM64"
          },
          {
            "Opção": "iPhone e iPad",
            Detalhes: "[Página da App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592); iOS 16.4 ou superior"
          },
          {
            "Opção": "Android",
            Detalhes: "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android); Android 13 ou superior"
          },
          {
            "Opção": "Preço",
            Detalhes: "Plano gratuito US$ 0; Local+ US$ 39 uma vez; Pro US$ 12 por mês com cobrança anual (US$ 144 por ano)"
          },
          {
            "Opção": "Notas de versão",
            Detalhes: "[Notas de versão](https://spokenly.app/releases/macos)"
          },
          {
            "Opção": "Termos",
            Detalhes: "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            "Opção": "Política de privacidade",
            Detalhes: "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "Preços em dólares conforme o site, conferidos em 1º de janeiro de 2027. Os preços no Brasil podem variar bastante devido a impostos de importação. Versões mais recentes: Mac 2.36.21 e iPhone 1.16.22, de 31 de dezembro de 2026 ([notas de versão](https://spokenly.app/releases/macos))."
      },
      setup: {
        id: "setup",
        title: "Configurar o Spokenly para ditado local",
        numberedItems: [
          "Instale o Spokenly pela [página de download](https://spokenly.app/download) ou pela loja da sua plataforma.",
          "Abra AI Models, depois Local Models, e baixe um modelo.",
          "Selecione esse modelo para o ditado.",
          "Ative o Local Only Mode em Settings, Privacy & Updates no computador, ou em Settings, Privacy no celular; no Mac, reinicie o app.",
          "Pressione o atalho, fale, e o texto aparece no app que você está usando."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do sistema",
        items: [
          "**Mac:** macOS 13.3 ou mais recente, Apple silicon ou Intel.",
          "**Windows:** Windows 10 ou 11 de 64 bits (x64 ou ARM64).",
          "**Linux:** x86_64 ou ARM64; os pacotes deb e rpm exigem glibc 2.39 ou mais recente, e o AppImage é só x86_64.",
          "**Celulares:** iOS ou iPadOS 16.4 ou mais recente; Android 13 ou mais recente."
        ]
      },
      details: {
        id: "details",
        title: "Modelos locais, planos e Local Only Mode",
        content: [
          "**Seu plano e sua escolha de modelo decidem para onde vai seu áudio.**"
        ],
        items: [
          "**Plano gratuito.** Transcrição ilimitada no dispositivo sem conta; suas próprias chaves de API não geram custo no Spokenly, mas o provedor cobra pelo uso.",
          "**Local+ e Pro.** O Local+ acrescenta Mobile Dictation, sincronização de ajustes e suporte prioritário sem modelos na nuvem gerenciados; o Pro acrescenta modelos na nuvem gerenciados e processamento de texto hospedado.",
          "**Modelos locais.** Whisper, Parakeet, Cohere Transcribe 2 e outros, de cerca de 75 MB (Whisper Tiny) a cerca de 2.9 GB (Whisper Large v3), segundo a documentação.",
          "**Idiomas no dispositivo.** Segundo a documentação, o Parakeet não oferece suporte a chinês, japonês nem coreano; para eles, use um modelo Cohere Transcribe ou um modelo Whisper que não seja só inglês.",
          "**Local Only Mode.** Bloqueia as conexões de internet do Spokenly, incluindo modelos na nuvem, sincronização, análises e relatórios de falhas, e permite localhost, endereços de rede privada e downloads de modelos.",
          "**Local Model Cleanup.** Um pequeno modelo de linguagem opcional que roda no dispositivo após cada ditado; funciona melhor em inglês e, no Mac, exige Apple Silicon e macOS 15 ou superior."
        ]
      },
      usage: {
        id: "usage",
        title: "Formas de uso",
        items: [
          "**Ditar em qualquer lugar:** segure o atalho ou pressione para alternar e fale no navegador, editor, e-mail ou chat.",
          "**Transcrever arquivos:** no Mac, Windows e Linux, com rótulos de falantes e exportação em texto ou legendas.",
          "**Gravar reuniões:** no Mac com macOS 14.4 ou mais recente, o microfone e o áudio do sistema são capturados sem bot.",
          "**Falar com agentes de código:** no app de Mac do spokenly.app, Claude Code, Codex e Cursor podem pedir respostas faladas via MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ativar o Local Only Mode com o modelo padrão.** O ElevenLabs Scribe roda na nuvem; selecione antes um modelo local.",
          "**Esperar colagem automática na versão da Mac App Store.** Ela não digita em outros apps; pressione ⌘V ou use a versão do spokenly.app com Acessibilidade ativada.",
          "**Usar o Parakeet para chinês, japonês ou coreano.** Escolha um modelo Cohere Transcribe ou um Whisper que não seja só em inglês.",
          "**Atalho sem resposta no Linux.** Segundo a documentação, o Spokenly precisa de acesso aos dispositivos de entrada por uma regra udev."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A política de privacidade diz que gravações de áudio e transcrições nunca saem do seu dispositivo quando o reconhecimento de voz roda localmente.** Os modelos na nuvem enviam o áudio para processamento, e um modo com instruções de IA pode enviar sua transcrição e contexto opcional a serviços de IA para processar o texto.",
          "A política lista e-mail para login, dados próprios de uso, desempenho e falhas, endereços IP em logs do servidor e dados de compra; áudio e texto enviados com sua própria chave de API vão direto ao provedor escolhido."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do criador. A política de privacidade não cita empresa nem país, enquanto os termos citam a LLP Inviral Tech, registrada no Cazaquistão."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de várias plataformas** que querem um só app de ditado e vão baixar antes um modelo local.",
          "**Usuários atentos à privacidade** que ativarão o modo Local Only e aceitam que os recursos na nuvem parem de funcionar.",
          "**Quem usa Ollama ou LM Studio** e quer modos de voz com o próprio servidor."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites que vale conhecer",
        items: [
          "**Comportamento padrão.** Modelos na nuvem vêm ativados; só um modelo local selecionado mantém o áudio no aparelho.",
          "**Código e auditorias.** Código fechado; não encontramos repositório público nem auditoria independente.",
          "**Dados do operador.** Os termos informam um registro no Cazaquistão, sem endereço nem lei aplicável."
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
            App: "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Win, Linux, iOS, Android",
            "Preço / licença": "Freemium / proprietário",
            "Diferença principal": "As mesmas cinco plataformas, com plano gratuito e modelos locais"
          },
          {
            App: "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Preço / licença": "Compra única / código GPL-3.0",
            "Diferença principal": "Só Mac, com código público e preço único"
          },
          {
            App: "[Handy](/pt/power-local-llm/handy-review)",
            Plataformas: "Mac, Win, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Transcrição local gratuita e de código aberto por atalho"
          }
        ],
        note: "Confira preços e condições atuais na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Spokenly roda em um Mac Intel?",
            a: "Sim, com modelos na nuvem, suas próprias chaves de API e a maioria dos modelos locais; Local Model Cleanup, Apple Intelligence e vários modelos locais recentes exigem Apple Silicon, segundo a documentação."
          },
          {
            q: "O Spokenly funciona com Ollama ou LM Studio?",
            a: "Para os modos de IA, sim: a documentação cita ambos como provedores locais no Mac, Windows e Linux; no Local Only Mode, um modo com provedor na nuvem pula a etapa de IA."
          },
          {
            q: "A versão da Mac App Store é diferente?",
            a: "Sim. Segundo a documentação, ela não cola automaticamente, e o fabricante recomenda a versão do próprio site."
          },
          {
            q: "Quem opera o Spokenly?",
            a: "Segundo os termos, a LLP Inviral Tech, empresa registrada no Cazaquistão (BIN 240940004935); a página Sobre descreve um desenvolvedor independente."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Spokenly é um app de ditado de código fechado em cinco plataformas cujo plano gratuito pode rodar modelos Whisper, Parakeet e Cohere no dispositivo, embora, segundo a documentação, os modelos na nuvem sejam o padrão. Serve a quem baixa um modelo local, ativa o modo Local Only e confere os dados da operadora nos termos; quem espera processamento local sem mudar ajustes deve ler antes o fluxo de dados."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Spokenly](https://spokenly.app/) — página inicial, lida em 25 de dezembro de 2026",
          "[llms.txt](https://spokenly.app/llms.txt) — resumo do produto e requisitos, lidos em 1º de janeiro de 2027",
          "[Documentação completa](https://spokenly.app/llms-full.txt) — modelos, Local Only Mode e limitações, lidos em 1º de janeiro de 2027",
          "[Preços](https://spokenly.app/pricing) — planos, lidos em 1º de janeiro de 2027",
          "[Notas de versão](https://spokenly.app/releases/macos) — versões de Mac, iPhone e Windows, lidas em 1º de janeiro de 2027",
          "[Política de privacidade](https://spokenly.app/privacy) — tratamento de dados, lida em 25 de dezembro de 2026",
          "[Termos](https://spokenly.app/terms) — operadora e reembolsos, lidos em 25 de dezembro de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Superwhisper Análise](/pt/power-local-llm/superwhisper-review) — As mesmas cinco plataformas, com plano gratuito e modelos locais",
          "[VoiceInk Análise](/pt/power-local-llm/voiceink-review) — Só Mac, com código público e preço único",
          "[Handy Análise](/pt/power-local-llm/handy-review) — Transcrição local gratuita e de código aberto por atalho",
          "[Diretório de software de LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Spokenly: إملاء على 5 منصات مع وضع محلي فقط",
    seoTitle: "مراجعة Spokenly: إملاء على 5 منصات مع وضع محلي فقط",
    intro: "Spokenly تطبيق إملاء لأنظمة Mac وWindows وLinux وiPhone وAndroid. بحسب وثائقه فهو يستخدم النماذج السحابية افتراضيًا ويوفّر كخيار نماذج Whisper وParakeet مجانية على الجهاز؛ والجهة المشغِّلة LLP Inviral Tech مسجلة في كازاخستان. تستند هذه المراجعة إلى موقع الجهة المطورة ووثائقها وملاحظات الإصدارات وسياسة الخصوصية والشروط التي قُرئت في 25 ديسمبر 2026. وقد جرى التحقق من بيانات الإصدار في 1 يناير 2027.",
    metaDescription: "بحسب المطور، يوفر Spokenly إملاءً غير محدود على الجهاز دون حساب على Mac وWindows وLinux وiPhone وAndroid، والنماذج السحابية هي الافتراضية.",
    twitterDescription: "Spokenly: إملاء مجاني على الجهاز في خمس منصات، ووضع Local Only يمنع اتصالاته بالإنترنت. النماذج السحابية هي الافتراضية.",
    audience: "من يريدون تطبيق إملاء على عدة منصات ويحتاجون إلى معرفة متى يُبقي Spokenly صوتهم على الجهاز.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Spokenly",
    targetKeywords: [
      "مراجعة Spokenly",
      "spokenly دون اتصال",
      "spokenly local only mode",
      "spokenly الخصوصية",
      "spokenly مجاني"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**تتيح الخطة المجانية في Spokenly، بحسب المطور، إملاءً غير محدود على الجهاز دون حساب على Mac وWindows وLinux وiPhone وAndroid.** **النماذج السحابية هي الافتراضية، لذا نزّل نموذجًا محليًا واختره كي يبقى الصوت على جهازك.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Spokenly دون اتصال؟",
        answer: "نعم مع اختيار نموذج على الجهاز، بحسب الجهة المطورة. عندها يحجب وضع Local Only اتصالاته بالإنترنت؛ وتتوقف النماذج السحابية والنموذج الافتراضي ElevenLabs Scribe في هذا الوضع إلى أن تختار نموذجًا محليًا. وبحسب الجهة المطورة، تشمل الخطة المجانية إملاءً غير محدود على الجهاز دون حساب.",
        bullets: [
          "تطبيقات لأنظمة Mac وWindows وLinux وiPhone وAndroid.",
          "من النماذج على الجهاز: Whisper وParakeet وCohere Transcribe 2.",
          "وضع Local Only متاح في كل الخطط."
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
        label: "قبل تثبيت Spokenly",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Spokenly؟",
        anchor: "what-is"
      },
      {
        label: "التنزيل والحصول عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد Spokenly للإملاء المحلي",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "النماذج المحلية والخطط ووضع Local Only",
        anchor: "details"
      },
      {
        label: "طرق الاستخدام",
        anchor: "usage"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "قيود تستحق المعرفة",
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
            text: "Spokenly تطبيق إملاء يكتب ما تقوله في التطبيق الذي تستخدمه، بنماذج صوتية على الجهاز أو في السحابة."
          },
          {
            type: "plain-terms",
            text: "تضغط على اختصار وتتحدث فيظهر النص؛ وما إذا كان صوتك يغادر الجهاز يتوقف على النموذج الذي اخترته."
          }
        ],
        items: [
          "أحدث الإصدارات على صفحات المطور: Mac 2.36.21 وiPhone 1.16.22، وكلاهما بتاريخ 31 ديسمبر 2026.",
          "توجد خطة مجانية بنماذج محلية؛ وLocal+ شراء لمرة واحدة وPro اشتراك بنماذج سحابية مُدارة.",
          "مغلق المصدر: تذكر الجهة المطورة أنه لا يوجد مستودع شيفرة عام.",
          "الجهة المشغِّلة: LLP Inviral Tech، شركة مسجلة في كازاخستان."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى صفحات الجهة المطورة التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Spokenly ولم تختبره، لذلك لا تُقيَّم الدقة ولا السرعة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Spokenly",
        content: "**اعرف في أي وضع أنت: يستخدم Spokenly النماذج السحابية افتراضيًا، ووعد الخصوصية ينطبق على النماذج المحلية.**",
        items: [
          "الإعداد الافتراضي: بحسب ملف [llms.txt](https://spokenly.app/llms.txt) الخاص بالجهة المطورة يستخدم التطبيق النماذج السحابية افتراضيًا؛ والنماذج المحلية تنزيل اختياري ووضع Local Only إعداد تفعّله بنفسك.",
          "حد معروف: بحسب [الوثائق](https://spokenly.app/llms-full.txt) لا يستطيع إصدار Mac App Store اللصق تلقائيًا (تضغط ⌘V)، ولا تستطيع أجهزة Mac بمعالج Intel استخدام عدة نماذج محلية أحدث.",
          "احذر من أوضاع الذكاء الاصطناعي: بحسب [سياسة الخصوصية](https://spokenly.app/privacy) قد يرسل وضع يحتوي تعليمات ذكاء اصطناعي نص التفريغ إلى خدمات ذكاء اصطناعي، وتجمع تحليلات داخلية بيانات الاستخدام والأعطال.",
          "البدائل: [Superwhisper](/ar/power-local-llm/superwhisper-review) أو [VoiceInk](/ar/power-local-llm/voiceink-review) أو [Handy](/ar/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Spokenly؟",
        content: [
          "**Spokenly تطبيق تحويل كلام إلى نص يكتب في التطبيق النشط.** إلى جانب الإملاء يوفّر تسجيل الاجتماعات على Mac، وتفريغ الملفات مع تمييز المتحدثين وتصدير الترجمات (ليس على Android)، وأوضاع ذكاء اصطناعي تنظّف النص أو تعيد صياغته، وإدخالًا صوتيًا إلى Claude Code وCodex وCursor على Mac عبر MCP.",
          "التطبيق مملوك: تقول الجهة المطورة إنه لا يوجد مستودع عام، وتعتمد في الخصوصية على النماذج المحلية ووضع Local Only بدلًا من الشيفرة المكشوفة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "التنزيل والحصول عليه",
        content: [
          "**يوفّر Spokenly تطبيقات أصلية لخمس منصات؛ وتأتي تطبيقات Mac وWindows من موقع الجهة المطورة أو من المتاجر.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "التفاصيل": "[spokenly.app](https://spokenly.app/)"
          },
          {
            "الخيار": "Mac",
            "التفاصيل": "[التنزيل](https://spokenly.app/download) (نحو 26 MB، شامل)، أو Homebrew (brew install spokenly)، أو [صفحة App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592)؛ macOS 13.3 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "Microsoft Store أو مثبّت مباشر في [spokenly.app/windows](https://spokenly.app/windows)؛ Windows 10 أو 11، 64 بت"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "[deb وrpm وAppImage](https://spokenly.app/linux)؛ x86_64 أو ARM64"
          },
          {
            "الخيار": "iPhone وiPad",
            "التفاصيل": "[صفحة App Store](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592)؛ iOS 16.4 أو أحدث"
          },
          {
            "الخيار": "Android",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android)؛ Android 13 أو أحدث"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "خطة مجانية $0؛ Local+ بسعر $39 لمرة واحدة؛ Pro بسعر $12 شهريًا بفوترة سنوية ($144 سنويًا)"
          },
          {
            "الخيار": "ملاحظات الإصدار",
            "التفاصيل": "[ملاحظات الإصدار](https://spokenly.app/releases/macos)"
          },
          {
            "الخيار": "الشروط",
            "التفاصيل": "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "الأسعار بالدولار الأمريكي كما يعرضها الموقع، وقد تحققنا منها في 1 يناير 2027، وتختلف الأسعار المحلية بحسب السوق والضرائب. أحدث الإصدارات: Mac 2.36.21 وiPhone 1.16.22 بتاريخ 31 ديسمبر 2026 ([ملاحظات الإصدار](https://spokenly.app/releases/macos))."
      },
      setup: {
        id: "setup",
        title: "إعداد Spokenly للإملاء المحلي",
        numberedItems: [
          "ثبّت Spokenly من [صفحة التنزيل](https://spokenly.app/download) أو من متجر منصتك.",
          "افتح AI Models ثم Local Models ونزّل نموذجًا.",
          "اختر النموذج المنزّل للإملاء.",
          "فعّل Local Only Mode من Settings ثم Privacy & Updates على الحاسوب، أو Settings ثم Privacy على الهاتف، وعلى Mac أعد تشغيل التطبيق.",
          "اضغط الاختصار وتحدث، فيُكتب النص في التطبيق الذي تستخدمه."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات النظام",
        items: [
          "**Mac:** ‏macOS 13.3 أو أحدث، بمعالج Apple أو Intel.",
          "**Windows:** ‏Windows 10 أو 11 بنسخة 64 بت (x64 أو ARM64).",
          "**Linux:** ‏x86_64 أو ARM64، وتتطلب حزمتا deb وrpm مكتبة glibc 2.39 أو أحدث، وملف AppImage لمعمارية x86_64 فقط.",
          "**الهواتف:** iOS أو iPadOS 16.4 أو أحدث، وAndroid 13 أو أحدث."
        ]
      },
      details: {
        id: "details",
        title: "النماذج المحلية والخطط ووضع Local Only",
        content: [
          "**خطتك واختيارك للنموذج يحددان وجهة صوتك.**"
        ],
        items: [
          "**الخطة المجانية.** تفريغ غير محدود على الجهاز دون حساب؛ ومفاتيح API الخاصة بك لا تضيف رسومًا لدى Spokenly لكن المزوّد يحاسبك على الاستخدام.",
          "**Local+ وPro.** يضيف Local+ ميزة Mobile Dictation ومزامنة الإعدادات ودعمًا ذا أولوية دون نماذج سحابية مُدارة؛ ويضيف Pro نماذج سحابية مُدارة ومعالجة نصوص مستضافة.",
          "**النماذج على الجهاز.** Whisper وParakeet وCohere Transcribe 2 وغيرها، بأحجام من نحو 75 MB (Whisper Tiny) إلى نحو 2.9 GB (Whisper Large v3) بحسب الوثائق.",
          "**اللغات على الجهاز.** بحسب الوثائق لا يدعم Parakeet الصينية واليابانية والكورية؛ لهذه اللغات استخدم نموذج Cohere Transcribe أو نموذج Whisper غير المقتصر على الإنجليزية.",
          "**وضع Local Only.** يحجب اتصالات Spokenly بالإنترنت، ومنها النماذج السحابية والمزامنة والتحليلات وتقارير الأعطال، ويسمح بـlocalhost وعناوين الشبكة الخاصة وتنزيل النماذج.",
          "**Local Model Cleanup.** نموذج لغوي صغير اختياري يعمل على الجهاز بعد كل إملاء؛ وهو أفضل بالإنجليزية ويتطلب على Mac معالج Apple Silicon وmacOS 15 أو أحدث."
        ]
      },
      usage: {
        id: "usage",
        title: "طرق الاستخدام",
        items: [
          "**الإملاء في أي مكان:** اضغط الاختصار باستمرار أو اضغطه للتبديل، ثم تحدث في المتصفح أو المحرر أو البريد أو المحادثة.",
          "**تفريغ الملفات:** على Mac وWindows وLinux مع تسمية المتحدثين وتصدير النص أو الترجمات.",
          "**تسجيل الاجتماعات:** على Mac بنظام macOS 14.4 أو أحدث يُلتقط صوت الميكروفون والنظام دون روبوت.",
          "**التحدث مع وكلاء البرمجة:** في تطبيق Mac من spokenly.app يمكن لـ Claude Code وCodex وCursor طلب إجابات صوتية عبر MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تفعيل Local Only Mode مع النموذج الافتراضي.** يعمل ElevenLabs Scribe في السحابة، فاختر نموذجًا محليًا أولًا.",
          "**انتظار اللصق التلقائي من نسخة Mac App Store.** لا يمكنها الكتابة في تطبيقات أخرى، فاضغط ⌘V أو استخدم نسخة spokenly.app مع تفعيل إمكانية الوصول.",
          "**استخدام Parakeet للصينية أو اليابانية أو الكورية.** اختر نموذج Cohere Transcribe أو نموذج Whisper غير مقصور على الإنجليزية.",
          "**الاختصار لا يستجيب على Linux.** تقول الوثائق إن Spokenly يحتاج إلى الوصول إلى أجهزة الإدخال عبر قاعدة udev."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول سياسة الخصوصية إن التسجيلات الصوتية والنصوص المفرّغة لا تغادر جهازك أبدًا عندما يعمل التعرف على الكلام محليًا.** وترسل النماذج السحابية الصوت للمعالجة، وقد يرسل وضع يحتوي تعليمات ذكاء اصطناعي نص التفريغ وسياقًا اختياريًا إلى خدمات ذكاء اصطناعي لمعالجة النص.",
          "تذكر السياسة بريدًا إلكترونيًا لتسجيل الدخول وبيانات استخدام وأداء وأعطال داخلية وعناوين IP في سجلات الخادم وسجلات الشراء؛ أما الصوت والنص المرسلان بمفتاح API الخاص بك فيذهبان مباشرة إلى المزوّد الذي اخترته."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطور. لا تذكر سياسة الخصوصية شركة ولا دولة، بينما تذكر شروط الاستخدام LLP Inviral Tech المسجلة في كازاخستان."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو منصات متعددة** يريدون تطبيق إملاء واحدًا وسينزّلون نموذجًا محليًا أولًا.",
          "**المهتمون بالخصوصية** الذين سيفعّلون وضع Local Only ويقبلون توقف الميزات السحابية.",
          "**من يشغّلون Ollama أو LM Studio** ويريدون أوضاعًا صوتية تستخدم خادمهم."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "قيود تستحق المعرفة",
        items: [
          "**السلوك الافتراضي.** النماذج السحابية هي الافتراضية، ولا يُبقي الصوت محليًا إلا نموذج محلي تختاره.",
          "**الشيفرة والتدقيق.** البرنامج مغلق المصدر، ولم نجد مستودعًا عامًا ولا تدقيقًا من طرف ثالث.",
          "**بيانات المشغّل.** تذكر الشروط تسجيلًا في كازاخستان دون عنوان ولا قانون واجب التطبيق."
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
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWin وLinux وiOS وAndroid",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق",
            "الفرق الرئيسي": "المنصات الخمس نفسها، مع خطة مجانية ونماذج على الجهاز"
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "شراء لمرة واحدة / مصدر GPL-3.0",
            "الفرق الرئيسي": "Mac فقط، مع شيفرة مصدرية عامة وسعر لمرة واحدة"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWin وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تفريغ محلي مجاني مفتوح المصدر يُشغَّل باختصار"
          }
        ],
        note: "تحقق من الأسعار والشروط الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Spokenly على Mac بمعالج Intel؟",
            a: "نعم، مع النماذج السحابية ومفاتيح API الخاصة بك ومعظم النماذج المحلية؛ أما Local Model Cleanup وApple Intelligence وعدة نماذج محلية أحدث فتتطلب Apple Silicon بحسب الوثائق."
          },
          {
            q: "هل يعمل Spokenly مع Ollama أو LM Studio؟",
            a: "في أوضاع الذكاء الاصطناعي نعم: تذكر الوثائق كليهما كمزوّدين محليين على Mac وWindows وLinux؛ وفي وضع Local Only يتخطى الوضع الذي يستخدم مزوّدًا سحابيًا خطوة الذكاء الاصطناعي."
          },
          {
            q: "هل يختلف إصدار Mac App Store؟",
            a: "نعم. بحسب الوثائق لا يستطيع اللصق تلقائيًا، وتوصي الجهة المطورة بالإصدار الموجود في موقعها."
          },
          {
            q: "من يشغّل Spokenly؟",
            a: "بحسب الشروط LLP Inviral Tech، شركة مسجلة في كازاخستان (BIN 240940004935)؛ وتصف صفحة «حول» مطورًا مستقلًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Spokenly تطبيق إملاء مغلق المصدر على خمس منصات، تستطيع خطته المجانية تشغيل نماذج Whisper وParakeet وCohere على الجهاز، بينما تقول وثائقه إن النماذج السحابية هي الافتراضية. يناسب من ينزّل نموذجًا محليًا ويفعّل وضع Local Only ويراجع بيانات الجهة المشغِّلة في الشروط؛ ومن يتوقع معالجة محلية دون تغيير الإعدادات فليقرأ قسم تدفق البيانات أولًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Spokenly](https://spokenly.app/) — الصفحة الرئيسية، قُرئت في 25 ديسمبر 2026",
          "[llms.txt](https://spokenly.app/llms.txt) — ملخص المنتج والمتطلبات، قُرئ في 1 يناير 2027",
          "[الوثائق الكاملة](https://spokenly.app/llms-full.txt) — النماذج ووضع Local Only والقيود، قُرئت في 1 يناير 2027",
          "[الأسعار](https://spokenly.app/pricing) — الخطط، قُرئت في 1 يناير 2027",
          "[ملاحظات الإصدار](https://spokenly.app/releases/macos) — إصدارات Mac وiPhone وWindows، قُرئت في 1 يناير 2027",
          "[سياسة الخصوصية](https://spokenly.app/privacy) — معالجة البيانات، قُرئت في 25 ديسمبر 2026",
          "[الشروط](https://spokenly.app/terms) — الجهة المشغِّلة والاسترداد، قُرئت في 25 ديسمبر 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Superwhisper مراجعة](/ar/power-local-llm/superwhisper-review) — المنصات الخمس نفسها، مع خطة مجانية ونماذج على الجهاز",
          "[VoiceInk مراجعة](/ar/power-local-llm/voiceink-review) — Mac فقط، مع شيفرة مصدرية عامة وسعر لمرة واحدة",
          "[Handy مراجعة](/ar/power-local-llm/handy-review) — تفريغ محلي مجاني مفتوح المصدر يُشغَّل باختصار",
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
    title: "Spokenly 评测：五大平台听写，支持仅本地模式",
    seoTitle: "Spokenly 评测：五大平台听写，支持仅本地模式",
    intro: "Spokenly 是一款支持 Mac、Windows、Linux、iPhone 和 Android 的听写应用。据其文档，默认使用云端模型，并把免费的设备端 Whisper 和 Parakeet 模型作为可选项；运营方 LLP Inviral Tech 在哈萨克斯坦注册。本文依据厂商官网、文档、发布说明、隐私政策和条款，阅读日期为 2026 年 12 月 25 日。版本信息核对于 2027年1月1日。",
    metaDescription: "开发者称，Spokenly 免费版无需账号即可在设备上不限量听写，支持 Mac、Windows、Linux、iPhone 和 Android；默认使用云端模型。",
    twitterDescription: "Spokenly：五个平台的免费设备端听写，Local Only Mode 可阻断联网；默认使用云端模型。",
    audience: "想要跨平台听写应用、并需要弄清 Spokenly 何时把音频留在设备上的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly 评测",
    targetKeywords: [
      "Spokenly 评测",
      "spokenly 离线",
      "spokenly local only mode",
      "spokenly 隐私",
      "spokenly 免费"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**开发者称，Spokenly 免费版无需账号即可在设备上不限量听写，支持 Mac、Windows、Linux、iPhone 和 Android。** **默认使用云端模型，若想让音频留在设备上，请先下载并选择本地模型。**",
    quickAnswerTop: {
      zh: {
        question: "Spokenly 能离线使用吗？",
        answer: "据厂商称，选用设备端模型后可以。随后 Local Only Mode 会阻止它的联网；在该模式下，云端模型和默认的 ElevenLabs Scribe 模型无法使用，直到你选择本地模型。厂商称其免费版无需账号即可在设备端无限听写。",
        bullets: [
          "提供 Mac、Windows、Linux、iPhone 和 Android 应用。",
          "设备端模型包括 Whisper、Parakeet 和 Cohere Transcribe 2。",
          "所有方案都提供 Local Only Mode。"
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
        label: "安装 Spokenly 之前",
        anchor: "before-you-install"
      },
      {
        label: "Spokenly 是什么",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置 Spokenly 本地听写",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware"
      },
      {
        label: "设备端模型、方案与 Local Only Mode",
        anchor: "details"
      },
      {
        label: "使用示例",
        anchor: "usage"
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
        label: "适合谁用",
        anchor: "who-should-use"
      },
      {
        label: "需要了解的限制",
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
            text: "Spokenly 是一款听写应用，把你说的话输入到正在使用的应用中，可用设备端或云端语音模型。"
          },
          {
            type: "plain-terms",
            text: "按下快捷键说话，文字就会出现；音频是否离开设备，取决于你所选的模型。"
          }
        ],
        items: [
          "开发者发布页上的最新版本为 Mac 2.36.21 和 iPhone 1.16.22，日期均为 2026年12月31日。",
          "有可使用设备端模型的免费方案；Local+ 为一次性购买，Pro 为含托管云端模型的订阅。",
          "闭源：厂商表示没有公开的源代码仓库。",
          "运营方：在哈萨克斯坦注册的 LLP Inviral Tech。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2026 年 12 月 25 日阅读的厂商页面。PromptQuorum 未安装或测试 Spokenly，因此未评估准确度和速度。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Spokenly 之前",
        content: "**先弄清自己处于哪种模式：Spokenly 开箱即用的是云端模型，其隐私承诺适用于设备端模型。**",
        items: [
          "默认设置：据厂商的 [llms.txt](https://spokenly.app/llms.txt)，默认使用云端模型；设备端模型是可选下载，Local Only Mode 需要自己打开。",
          "已知局限：据[文档](https://spokenly.app/llms-full.txt)，Mac App Store 版无法自动粘贴（需按 ⌘V），Intel Mac 也无法使用多个较新的设备端模型。",
          "使用 AI 模式需留意：据[隐私政策](https://spokenly.app/privacy)，带 AI 指令的模式可能把转写文本发送给 AI 服务，自有分析会收集使用和崩溃数据。",
          "替代方案：[Superwhisper](/zh/power-local-llm/superwhisper-review)、[VoiceInk](/zh/power-local-llm/voiceink-review) 或 [Handy](/zh/power-local-llm/handy-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Spokenly 是什么",
        content: [
          "**Spokenly 是一款语音转文字应用，把文字输入到当前焦点所在的应用。** 除听写外，它还提供 Mac 上的会议录音、带说话人标签和字幕导出的文件转写（Android 除外）、用于清理或改写文本的 AI 模式，以及通过 MCP 在 Mac 上为 Claude Code、Codex 和 Cursor 提供语音输入。",
          "它是专有软件：厂商表示没有公开仓库，并以本地模型和 Local Only Mode 而非公开源码来保障隐私。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Spokenly 为五个平台提供原生应用；Mac 和 Windows 版来自厂商官网或应用商店。**"
        ],
        columns: [
          "选项",
          "详情"
        ],
        rows: [
          {
            "选项": "官网",
            "详情": "[spokenly.app](https://spokenly.app/)"
          },
          {
            "选项": "Mac",
            "详情": "[下载](https://spokenly.app/download)（约 26 MB，通用版）、Homebrew（brew install spokenly）或 [App Store 页面](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592)；macOS 13.3 或更高"
          },
          {
            "选项": "Windows",
            "详情": "Microsoft Store 或 [spokenly.app/windows](https://spokenly.app/windows) 上的直接安装包；Windows 10 或 11，64 位"
          },
          {
            "选项": "Linux",
            "详情": "[deb、rpm 或 AppImage](https://spokenly.app/linux)；x86_64 或 ARM64"
          },
          {
            "选项": "iPhone 和 iPad",
            "详情": "[App Store 页面](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592)；iOS 16.4 或更高"
          },
          {
            "选项": "Android",
            "详情": "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android)；Android 13 或更高"
          },
          {
            "选项": "价格",
            "详情": "免费方案 $0；Local+ $39 一次性；Pro 每月 $12（按年计费，每年 $144）"
          },
          {
            "选项": "发布说明",
            "详情": "[发布说明](https://spokenly.app/releases/macos)"
          },
          {
            "选项": "条款",
            "详情": "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            "选项": "隐私政策",
            "详情": "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "价格以官网美元标价为准，2027年1月1日核对。最新版本为 Mac 2.36.21 和 iPhone 1.16.22（2026年12月31日，[发布说明](https://spokenly.app/releases/macos)）。"
      },
      setup: {
        id: "setup",
        title: "设置 Spokenly 本地听写",
        numberedItems: [
          "从[下载页](https://spokenly.app/download)或所在平台的应用商店安装 Spokenly。",
          "打开 AI Models，再进入 Local Models，下载一个模型。",
          "将下载的模型选为听写模型。",
          "在电脑上进入 Settings 的 Privacy & Updates，手机上进入 Settings 的 Privacy，开启 Local Only Mode；Mac 上需重启应用。",
          "按下快捷键说话，文字即写入当前使用的应用。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "系统要求",
        items: [
          "**Mac：** macOS 13.3 及以上，Apple 芯片或 Intel。",
          "**Windows：** 64 位 Windows 10 或 11（x64 或 ARM64）。",
          "**Linux：** x86_64 或 ARM64；deb 和 rpm 包需要 glibc 2.39 及以上，AppImage 仅支持 x86_64。",
          "**手机：** iOS 或 iPadOS 16.4 及以上；Android 13 及以上。"
        ]
      },
      details: {
        id: "details",
        title: "设备端模型、方案与 Local Only Mode",
        content: [
          "**你的方案和模型选择决定音频的去向。**"
        ],
        items: [
          "**免费方案。** 无需账号即可无限次设备端转写；使用自己的 API 密钥不会增加 Spokenly 的费用，但服务商会按用量向你收费。",
          "**Local+ 与 Pro。** Local+ 增加 Mobile Dictation、设置同步和优先支持，不含托管云端模型；Pro 增加托管云端模型和托管文本处理。",
          "**设备端模型。** 据文档，包括 Whisper、Parakeet、Cohere Transcribe 2 等，大小从约 75 MB（Whisper Tiny）到约 2.9 GB（Whisper Large v3）。",
          "**设备端支持的语言。** 据文档，Parakeet 不支持中文、日语和韩语；这些语言请使用 Cohere Transcribe 模型或非纯英语的 Whisper 模型。",
          "**Local Only Mode。** 它会阻止 Spokenly 的联网，包括云端模型、同步、分析和崩溃报告，同时允许 localhost、私有网络地址和模型下载。",
          "**Local Model Cleanup。** 一个可选的小型语言模型，每次听写后在设备上运行；英语效果最好，在 Mac 上需要 Apple Silicon 和 macOS 15 或更高版本。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**随处听写：** 按住快捷键或按一下切换，然后对浏览器、编辑器、邮件或聊天窗口说话。",
          "**转写文件：** Mac、Windows 和 Linux 可标记说话人并导出文本或字幕。",
          "**会议录音：** macOS 14.4 及以上的 Mac 无需机器人即可录制麦克风和系统声音。",
          "**与编程代理对话：** 在 spokenly.app 下载的 Mac 版中，Claude Code、Codex 和 Cursor 可通过 MCP 请求语音回答。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用默认模型直接开启 Local Only Mode。** ElevenLabs Scribe 在云端运行，请先选择本地模型。",
          "**期待 Mac App Store 版自动粘贴。** 该版本无法向其他应用输入文字，请按 ⌘V，或使用 spokenly.app 版并开启辅助功能权限。",
          "**用 Parakeet 听写中文、日语或韩语。** 请改用 Cohere Transcribe 模型或非纯英语的 Whisper 模型。",
          "**Linux 上快捷键无反应。** 文档称需通过 udev 规则让 Spokenly 访问输入设备。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**隐私政策称，语音识别在本地运行时，录音和转写文本不会离开你的设备。** 云端模型会发送音频进行处理，带 AI 指令的模式可能把转写文本和可选上下文发送给 AI 服务做文本处理。",
          "政策列出用于登录的邮箱、自有的使用、性能和崩溃数据、服务器日志中的 IP 地址以及购买记录；通过你自己的 API 密钥发送的音频和文本直接发给你选择的服务商。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者的说明。隐私政策未写明公司和国家，使用条款写明运营方为在哈萨克斯坦注册的 LLP Inviral Tech。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁用",
        items: [
          "**跨多个平台使用的用户**，想要一款统一的听写应用，并愿意先下载设备端模型。",
          "**注重隐私的用户**，会打开 Local Only Mode，并接受云端功能随之停用。",
          "**运行 Ollama 或 LM Studio 的人**，想让语音模式使用自己的服务器。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**默认行为。** 默认使用云端模型，只有选定的设备端模型才让音频留在本机。",
          "**源代码与审计。** 闭源；我们未发现公开代码仓库或第三方审计。",
          "**运营方信息。** 条款仅写明在哈萨克斯坦注册，未给出地址和适用法律。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Win、Linux、iOS、Android",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "平台相同，同样有免费方案和设备端模型"
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格 / 许可": "一次性买断 / GPL-3.0 源码",
            "主要区别": "仅限 Mac，源码公开且一次性定价"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Win、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "免费开源，用快捷键触发本地转写"
          }
        ],
        note: "请在各应用官方页面核对当前价格和条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Spokenly 能在 Intel Mac 上运行吗？",
            a: "可以，可使用云端模型、自带 API 密钥和大多数设备端模型；据文档，Local Model Cleanup、Apple Intelligence 和多个较新的设备端模型需要 Apple Silicon。"
          },
          {
            q: "Spokenly 能配合 Ollama 或 LM Studio 吗？",
            a: "AI 模式可以：文档把两者列为 Mac、Windows 和 Linux 上的本地服务商；在 Local Only Mode 下，使用云端服务商的模式会跳过 AI 步骤。"
          },
          {
            q: "Mac App Store 版有区别吗？",
            a: "有。据文档，它无法自动粘贴，厂商推荐使用其官网的版本。"
          },
          {
            q: "谁在运营 Spokenly？",
            a: "据条款是 LLP Inviral Tech，在哈萨克斯坦注册（BIN 240940004935）；“关于”页面把它描述为一位独立开发者。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Spokenly 是一款覆盖五个平台的闭源听写应用，免费方案可在设备上运行 Whisper、Parakeet 和 Cohere 模型，但其文档称默认使用云端模型。它适合会下载本地模型、打开 Local Only Mode 并核对条款中运营方信息的用户；期望不改设置就实现本地处理的用户，应先读数据流向一节。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Spokenly](https://spokenly.app/) — 主页，阅读于 2026 年 12 月 25 日",
          "[llms.txt](https://spokenly.app/llms.txt) — 产品摘要和系统要求，阅读于 2027年1月1日",
          "[完整文档](https://spokenly.app/llms-full.txt) — 模型、Local Only Mode 和限制，阅读于 2027年1月1日",
          "[价格](https://spokenly.app/pricing) — 方案，阅读于 2027年1月1日",
          "[发布说明](https://spokenly.app/releases/macos) — Mac、iPhone 和 Windows 版本，阅读于 2027年1月1日",
          "[隐私政策](https://spokenly.app/privacy) — 数据处理，阅读于 2026 年 12 月 25 日",
          "[条款](https://spokenly.app/terms) — 运营方和退款，阅读于 2026 年 12 月 25 日"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Superwhisper 评测](/zh/power-local-llm/superwhisper-review) — 平台相同，同样有免费方案和设备端模型",
          "[VoiceInk 评测](/zh/power-local-llm/voiceink-review) — 仅限 Mac，源码公开且一次性定价",
          "[Handy 评测](/zh/power-local-llm/handy-review) — 免费开源，用快捷键触发本地转写",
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
    title: "Spokenly 리뷰: 5개 플랫폼 받아쓰기와 로컬 전용 모드",
    seoTitle: "Spokenly 리뷰: 5개 플랫폼 받아쓰기와 로컬 전용 모드",
    intro: "Spokenly는 Mac, Windows, Linux, iPhone, Android용 받아쓰기 앱입니다. 자체 문서에 따르면 기본적으로 클라우드 모델을 쓰고, 무료 기기 내 Whisper·Parakeet 모델은 선택 사항입니다. 운영사 LLP Inviral Tech는 카자흐스탄에 등록되어 있습니다. 2026년 12월 25일에 읽은 공식 사이트, 문서, 릴리스 노트, 개인정보 처리방침, 이용약관을 바탕으로 했습니다. 버전 정보는 2027년 1월 1일에 확인했습니다.",
    metaDescription: "개발사에 따르면 Spokenly는 Mac, Windows, Linux, iPhone, Android에서 계정 없이 기기 내 받아쓰기를 무제한 제공합니다. 기본값은 클라우드입니다.",
    twitterDescription: "Spokenly: 5개 플랫폼의 무료 기기 내 받아쓰기와 인터넷 연결을 차단하는 Local Only Mode. 기본값은 클라우드 모델입니다.",
    audience: "여러 플랫폼에서 쓸 받아쓰기 앱을 찾고 있으며, Spokenly가 언제 음성을 기기 안에 두는지 알고 싶은 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Spokenly 리뷰",
    targetKeywords: [
      "Spokenly 리뷰",
      "spokenly 오프라인",
      "spokenly local only mode",
      "spokenly 개인정보",
      "spokenly 무료"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux",
      "iPhone",
      "Android"
    ],
    leadAnswerBlock: "**개발사에 따르면 Spokenly 무료 요금제는 Mac, Windows, Linux, iPhone, Android에서 계정 없이 기기 내 받아쓰기를 무제한 제공합니다.** **기본값은 클라우드 모델이므로 음성을 기기에 남기려면 로컬 모델을 내려받아 선택해야 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Spokenly는 오프라인에서 작동합니까?",
        answer: "제작사에 따르면 기기 내 모델을 선택하면 가능합니다. 그 상태에서 Local Only Mode를 켜면 인터넷 연결이 차단되며, 클라우드 모델과 기본 ElevenLabs Scribe 모델은 로컬 모델을 고를 때까지 이 모드에서 작동하지 않습니다. 제작사에 따르면 무료 요금제에는 계정 없이 쓰는 기기 내 받아쓰기가 무제한으로 포함됩니다.",
        bullets: [
          "Mac, Windows, Linux, iPhone, Android용 앱.",
          "기기 내 모델에는 Whisper, Parakeet, Cohere Transcribe 2 등이 있습니다.",
          "Local Only Mode는 모든 요금제에서 쓸 수 있습니다."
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
        label: "Spokenly 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Spokenly란 무엇인가",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "로컬 받아쓰기 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "기기 내 모델, 요금제, Local Only Mode",
        anchor: "details"
      },
      {
        label: "활용 예",
        anchor: "usage"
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
        label: "이런 분께 적합",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 제한 사항",
        anchor: "who-should-not-use"
      },
      {
        label: "경쟁 앱과 대안",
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
            text: "Spokenly는 말한 내용을 사용 중인 앱에 입력하는 받아쓰기 앱으로, 기기 내 또는 클라우드 음성 모델을 사용합니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말하면 텍스트가 나타나며, 음성이 기기를 떠나는지는 선택한 모델에 달려 있습니다."
          }
        ],
        items: [
          "개발사 릴리스 페이지의 최신 버전은 Mac 2.36.21과 iPhone 1.16.22이며 모두 2026년 12월 31일자입니다.",
          "기기 내 모델을 쓰는 무료 요금제가 있으며 Local+는 1회 구매, Pro는 관리형 클라우드 모델이 포함된 구독입니다.",
          "비공개 소스: 제작사는 공개 소스 저장소가 없다고 밝힙니다.",
          "운영사: 카자흐스탄에 등록된 LLP Inviral Tech."
        ],
        callouts: [
          {
            type: "note",
            text: "2026년 12월 25일에 읽은 제작사 페이지를 바탕으로 합니다. PromptQuorum은 Spokenly를 설치하거나 시험하지 않았으므로 정확도와 속도는 평가하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Spokenly 설치 전에",
        content: "**지금 어떤 모드인지 알고 쓰십시오. Spokenly는 기본으로 클라우드 모델을 쓰며, 개인정보 약속은 기기 내 모델에 적용됩니다.**",
        items: [
          "기본 설정: 제작사의 [llms.txt](https://spokenly.app/llms.txt)에 따르면 기본값은 클라우드 모델이며, 기기 내 모델은 선택 다운로드이고 Local Only Mode는 직접 켜야 하는 설정입니다.",
          "알려진 한계: [문서](https://spokenly.app/llms-full.txt)에 따르면 Mac App Store 버전은 자동 붙여넣기가 되지 않아 ⌘V를 눌러야 하고, Intel Mac에서는 최신 기기 내 모델 여러 개를 쓸 수 없습니다.",
          "AI 모드 주의: [개인정보 처리방침](https://spokenly.app/privacy)에 따르면 AI 지침이 있는 모드는 전사본을 AI 서비스로 보낼 수 있으며, 자체 분석이 사용 및 충돌 데이터를 수집합니다.",
          "대안: [Superwhisper](/ko/power-local-llm/superwhisper-review), [VoiceInk](/ko/power-local-llm/voiceink-review), [Handy](/ko/power-local-llm/handy-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Spokenly란 무엇인가",
        content: [
          "**Spokenly는 포커스가 있는 앱에 텍스트를 입력하는 음성 텍스트 변환 앱입니다.** 받아쓰기 외에 Mac의 회의 녹음, 화자 라벨과 자막 내보내기가 있는 파일 전사(Android 제외), 텍스트를 정리하거나 다시 쓰는 AI 모드, MCP를 통한 Mac의 Claude Code·Codex·Cursor 음성 입력을 제공합니다.",
          "독점 소프트웨어입니다. 제작사는 공개 저장소가 없다고 밝히며, 소스 공개 대신 로컬 모델과 Local Only Mode로 개인정보를 지킨다고 설명합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Spokenly는 다섯 플랫폼용 네이티브 앱을 제공하며, Mac과 Windows 앱은 제작사 사이트나 스토어에서 받습니다.**"
        ],
        columns: [
          "항목",
          "상세"
        ],
        rows: [
          {
            "항목": "공식 사이트",
            "상세": "[spokenly.app](https://spokenly.app/)"
          },
          {
            "항목": "Mac",
            "상세": "[다운로드](https://spokenly.app/download)(약 26 MB, 유니버설), Homebrew(brew install spokenly) 또는 [App Store 페이지](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592), macOS 13.3 이상"
          },
          {
            "항목": "Windows",
            "상세": "Microsoft Store 또는 [spokenly.app/windows](https://spokenly.app/windows)의 직접 설치 파일, Windows 10 또는 11, 64비트"
          },
          {
            "항목": "Linux",
            "상세": "[deb, rpm, AppImage](https://spokenly.app/linux), x86_64 또는 ARM64"
          },
          {
            "항목": "iPhone·iPad",
            "상세": "[App Store 페이지](https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592), iOS 16.4 이상"
          },
          {
            "항목": "Android",
            "상세": "[Google Play](https://play.google.com/store/apps/details?id=app.spokenly.android), Android 13 이상"
          },
          {
            "항목": "가격",
            "상세": "무료 요금제 $0, Local+ $39(1회), Pro 월 $12(연 결제, 연 $144)"
          },
          {
            "항목": "릴리스 노트",
            "상세": "[릴리스 노트](https://spokenly.app/releases/macos)"
          },
          {
            "항목": "이용약관",
            "상세": "[spokenly.app/terms](https://spokenly.app/terms)"
          },
          {
            "항목": "개인정보 처리방침",
            "상세": "[spokenly.app/privacy](https://spokenly.app/privacy)"
          }
        ],
        note: "가격은 웹사이트의 미국 달러 표기이며 2027년 1월 1일에 확인했습니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 최신 버전은 Mac 2.36.21과 iPhone 1.16.22(2026년 12월 31일, [릴리스 노트](https://spokenly.app/releases/macos))입니다."
      },
      setup: {
        id: "setup",
        title: "로컬 받아쓰기 설정 방법",
        numberedItems: [
          "[다운로드 페이지](https://spokenly.app/download)나 플랫폼 스토어에서 Spokenly를 설치합니다.",
          "AI Models에서 Local Models를 열고 모델을 내려받습니다.",
          "내려받은 모델을 받아쓰기 모델로 선택합니다.",
          "컴퓨터는 Settings의 Privacy & Updates, 휴대전화는 Settings의 Privacy에서 Local Only Mode를 켭니다. Mac에서는 앱을 다시 시작합니다.",
          "단축키를 누르고 말하면 사용 중인 앱에 글이 입력됩니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "시스템 요구 사항",
        items: [
          "**Mac:** macOS 13.3 이상, Apple Silicon 또는 Intel.",
          "**Windows:** 64비트 Windows 10 또는 11(x64 또는 ARM64).",
          "**Linux:** x86_64 또는 ARM64. deb와 rpm은 glibc 2.39 이상이 필요하고 AppImage는 x86_64 전용입니다.",
          "**휴대전화:** iOS·iPadOS 16.4 이상, Android 13 이상."
        ]
      },
      details: {
        id: "details",
        title: "기기 내 모델, 요금제, Local Only Mode",
        content: [
          "**요금제와 모델 선택이 음성의 행선지를 정합니다.**"
        ],
        items: [
          "**무료 요금제.** 계정 없이 기기 내 전사를 무제한으로 쓸 수 있으며, 본인의 API 키를 써도 Spokenly 추가 요금은 없지만 제공업체가 사용량을 청구합니다.",
          "**Local+와 Pro.** Local+는 Mobile Dictation, 설정 동기화, 우선 지원을 더하며 관리형 클라우드 모델은 없습니다. Pro는 관리형 클라우드 모델과 호스팅 텍스트 처리를 더합니다.",
          "**기기 내 모델.** 문서에 따르면 Whisper, Parakeet, Cohere Transcribe 2 등이 있으며 크기는 약 75 MB(Whisper Tiny)에서 약 2.9 GB(Whisper Large v3)까지입니다.",
          "**기기에서 쓸 수 있는 언어.** 문서에 따르면 Parakeet는 중국어·일본어·한국어를 지원하지 않으므로, 이 언어에는 Cohere Transcribe 모델이나 영어 전용이 아닌 Whisper 모델을 쓰십시오.",
          "**Local Only Mode.** 클라우드 모델, 동기화, 분석, 충돌 보고를 포함한 Spokenly의 인터넷 연결을 차단하고, localhost, 사설망 주소, 모델 다운로드는 허용합니다.",
          "**Local Model Cleanup.** 받아쓰기마다 기기에서 실행되는 선택 사항인 소형 언어 모델로, 영어에서 가장 잘 작동하며 Mac에서는 Apple Silicon과 macOS 15 이상이 필요합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예",
        items: [
          "**어디서나 받아쓰기:** 단축키를 누르고 있거나 눌러 전환한 뒤 브라우저, 편집기, 메일, 채팅에 말합니다.",
          "**파일 전사:** Mac, Windows, Linux에서 화자 라벨을 붙여 텍스트나 자막으로 내보냅니다. 한국어 음성은 Parakeet이 아닌 모델을 고릅니다.",
          "**회의 녹음:** macOS 14.4 이상의 Mac은 봇 없이 마이크와 시스템 소리를 녹음합니다.",
          "**코딩 에이전트와 대화:** spokenly.app에서 받은 Mac 앱에서는 Claude Code, Codex, Cursor가 MCP로 음성 답변을 요청할 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**기본 모델 상태로 Local Only Mode 켜기.** ElevenLabs Scribe는 클라우드에서 동작하므로 먼저 로컬 모델을 선택합니다.",
          "**Mac App Store 버전의 자동 붙여넣기 기대.** 다른 앱에 입력할 수 없으므로 ⌘V를 누르거나 spokenly.app 버전에서 손쉬운 사용 권한을 켭니다.",
          "**한국어에 Parakeet 사용.** Parakeet은 한국어·중국어·일본어를 지원하지 않으므로 Cohere Transcribe 모델이나 영어 전용이 아닌 Whisper 모델을 고릅니다.",
          "**Linux에서 단축키 무반응.** 문서에 따르면 udev 규칙으로 입력 장치 접근 권한을 줘야 합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개인정보 처리방침은 음성 인식이 로컬에서 실행될 때 녹음과 전사본이 기기를 떠나지 않는다고 밝힙니다.** 클라우드 모델은 처리를 위해 음성을 보내며, AI 지침이 있는 모드는 전사본과 선택적 맥락을 텍스트 처리를 위해 AI 서비스로 보낼 수 있습니다.",
          "방침에는 로그인용 이메일, 자체 사용·성능·충돌 데이터, 서버 로그의 IP 주소, 구매 기록이 나와 있으며, 본인의 API 키로 보내는 음성과 텍스트는 선택한 제공업체로 직접 갑니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 설명입니다. 개인정보처리방침에는 회사명과 국가가 없고, 이용약관에는 카자흐스탄에 등록된 LLP Inviral Tech가 명시되어 있습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합",
        items: [
          "**여러 플랫폼에서 쓰는 사용자**로, 받아쓰기 앱을 하나로 통일하고 먼저 기기 내 모델을 내려받을 분.",
          "**개인정보를 중시하는 사용자**로, Local Only Mode를 켜고 클라우드 기능이 멈추는 것을 감수할 분.",
          "**Ollama나 LM Studio를 쓰는 분**으로, 자신의 서버를 쓰는 음성 모드를 원하는 분."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한 사항",
        items: [
          "**기본 동작.** 기본값은 클라우드 모델이며, 선택한 로컬 모델만 음성을 기기에 남깁니다.",
          "**소스 코드와 감사.** 비공개 소스이며, 공개 저장소나 제3자 감사를 찾지 못했습니다.",
          "**운영사 정보.** 약관에는 카자흐스탄 등록만 있고 주소와 준거법은 없습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Win, Linux, iOS, Android",
            "가격 / 라이선스": "프리미엄 / 비공개",
            "주요 차이": "같은 다섯 플랫폼에 무료 요금제와 기기 내 모델 제공"
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "1회 구매 / GPL-3.0 소스",
            "주요 차이": "Mac 전용이며 소스 코드 공개와 1회 가격"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "단축키로 시작하는 무료 오픈소스 로컬 전사"
          }
        ],
        note: "최신 가격과 조건은 각 앱의 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Intel Mac에서 Spokenly를 쓸 수 있습니까?",
            a: "예. 클라우드 모델, 본인의 API 키, 대부분의 기기 내 모델을 쓸 수 있으며, 문서에 따르면 Local Model Cleanup, Apple Intelligence, 최신 기기 내 모델 일부는 Apple Silicon이 필요합니다."
          },
          {
            q: "Spokenly는 Ollama나 LM Studio와 함께 쓸 수 있습니까?",
            a: "AI 모드에서는 가능합니다. 문서는 둘 다 Mac, Windows, Linux의 로컬 제공업체로 꼽으며, Local Only Mode에서는 클라우드 제공업체를 쓰는 모드가 AI 단계를 건너뜁니다."
          },
          {
            q: "Mac App Store 버전은 다릅니까?",
            a: "예. 문서에 따르면 자동 붙여넣기가 되지 않으며, 제작사는 자사 사이트의 빌드를 권합니다."
          },
          {
            q: "Spokenly는 누가 운영합니까?",
            a: "이용약관에 따르면 카자흐스탄에 등록된 LLP Inviral Tech(BIN 240940004935)이며, 소개 페이지는 인디 개발자라고 설명합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Spokenly는 다섯 플랫폼에서 쓰는 비공개 소스 받아쓰기 앱으로, 무료 요금제에서 Whisper·Parakeet·Cohere 모델을 기기에서 실행할 수 있지만 문서에 따르면 기본값은 클라우드 모델입니다. 로컬 모델을 내려받고 Local Only Mode를 켜며 이용약관의 운영사 정보를 확인할 사용자에게 맞고, 설정을 바꾸지 않고 로컬 처리를 기대한다면 먼저 데이터 흐름을 읽으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Spokenly](https://spokenly.app/) — 홈페이지, 2026년 12월 25일 확인",
          "[llms.txt](https://spokenly.app/llms.txt) — 제품 요약과 시스템 요구 사항, 2027년 1월 1일 확인",
          "[전체 문서](https://spokenly.app/llms-full.txt) — 모델, Local Only Mode, 제한 사항, 2027년 1월 1일 확인",
          "[요금](https://spokenly.app/pricing) — 요금제, 2027년 1월 1일 확인",
          "[릴리스 노트](https://spokenly.app/releases/macos) — Mac, iPhone, Windows 버전, 2027년 1월 1일 확인",
          "[개인정보 처리방침](https://spokenly.app/privacy) — 데이터 처리, 2026년 12월 25일 확인",
          "[이용약관](https://spokenly.app/terms) — 운영사와 환불, 2026년 12월 25일 확인"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review) — 같은 다섯 플랫폼에 무료 요금제와 기기 내 모델 제공",
          "[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review) — Mac 전용이며 소스 코드 공개와 1회 가격",
          "[Handy 리뷰](/ko/power-local-llm/handy-review) — 단축키로 시작하는 무료 오픈소스 로컬 전사",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
