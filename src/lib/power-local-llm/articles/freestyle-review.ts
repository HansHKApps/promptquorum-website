// Freestyle Review: open-source desktop voice dictation with local or cloud models
// Slug: freestyle-review
// Companion to: whispering-review, openwhispr-review, hex-review, vocalinux-review
// Sources (all read 2026-12-25, no hands-on testing): freestylevoice.com (home, pricing, downloads, privacy, terms, contact),
// the freestyle-voice/freestyle repository (README, LICENSE, docs, source files, release 0.9.5). See docs/name-search-facts/freestyle.md.
// Plan prices are vendor-billed in US dollars; non-EN blocks carry the fallback note. No founder badge.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://freestylevoice.com",
    nugget: {
      angle: "text shaped for the active app",
      fact: "The website says output is shaped by the active app, such as a short chat reply or a longer email, with vocabulary and replacement rules.",
      sourceUrl: "https://freestylevoice.com/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Freestyle Review: Dictation That Adapts to Each App",
    seoTitle: "Freestyle Review: Dictation That Adapts to Each App",
    intro: "Freestyle is an MIT-licensed desktop app for macOS, Windows and Linux: hold a hotkey, speak, and the text is pasted where your cursor is. Speech can be transcribed by a model on your computer or by a cloud service. The latest release is 0.9.5 of 26 October 2026.",
    metaDescription: "Freestyle review: MIT-licensed dictation that shapes text for the app you are in, with Whisper models on your computer. Setup, downloads and plans.",
    twitterDescription: "Freestyle review: hold a key, speak, and get text shaped for the app you are in, with local or cloud speech models.",
    audience: "People who want hotkey dictation on a desktop and need to know which parts run on their machine, which need an account and what the free plan includes.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle review",
    targetKeywords: [
      "freestyle review",
      "freestyle voice dictation",
      "freestylevoice",
      "freestyle local dictation",
      "freestyle dictation app linux",
      "open source dictation app",
      "freestyle account required"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyle shapes your dictation for the app you are typing in, such as a short chat reply or a longer email, according to its [website](https://freestylevoice.com).** Speech can be transcribed by a model on your computer or by a cloud service you choose, and the code is MIT-licensed.",
    quickAnswerTop: {
      en: {
        question: "Does Freestyle work locally?",
        answer: "Yes, if you choose an on-device model. Its strength: the output can be shaped to the app you are typing in. The privacy policy says that with a local model such as whisper.cpp or Qwen3 ASR, transcription runs entirely on your machine and the audio never reaches Freestyle. Cloud transcription and the built-in agent work differently.",
        bullets: [
          "Version 0.9.5, released on 26 October 2026.",
          "Installers for macOS, Windows and Linux.",
          "Free plan and paid plans; the code is MIT-licensed."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Freestyle?",
        anchor: "what-is-freestyle"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Freestyle",
        anchor: "setup"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What It Does",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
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
            text: "Freestyle is a desktop dictation app with optional AI cleanup and an agent workspace."
          },
          {
            type: "plain-terms",
            text: "You hold a key, talk, and the words appear in the app you were typing in; you decide whether a model on your computer or an online service does the listening."
          }
        ],
        items: [
          "Standout: text shaped for the active app, plus your own vocabulary and replacement rules, per the website.",
          "Maintenance: version 0.9.5 of 26 October 2026 is the latest release, and the latest change on the main branch carries the same date.",
          "Local speech models: three Whisper sizes, plus MLX models on Apple Silicon Macs.",
          "Cloud options: Freestyle Cloud with a sign-in, or your own API key for an outside provider.",
          "Agent features: a workspace called Remix, scheduled tasks and connections to outside accounts, which use cloud models.",
          "License: MIT, with the source on GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Freestyle, so accuracy and speed are not assessed. This review rests on the official site, privacy policy, documentation and repository, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Freestyle",
        content: "**Decide first whether you want local or cloud transcription, because account, data flow and setup differ.**",
        items: [
          "Account: the [privacy policy](https://freestylevoice.com/privacy) says using Freestyle requires a free account, while the [setup screen in the source code](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx) offers local models or your own API keys with \"No Freestyle account needed\". Check this on first launch if it matters to you.",
          "Known limit: in the [source code](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts), Windows downloads a prebuilt Whisper program, while other systems build whisper.cpp with CMake if none is found.",
          "Known inconsistency: the [downloads page](https://freestylevoice.com/downloads) names both macOS 13 and macOS 12 as the minimum.",
          "Be careful: crash and performance diagnostics go to Sentry; the privacy policy says you can turn them off in the settings.",
          "Alternatives: [Whispering](/power-local-llm/whispering-review), [OpenWhispr](/power-local-llm/openwhispr-review) or [Hex](/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "What Is Freestyle?",
        content: [
          "**Freestyle turns speech into text in any desktop app and adds an assistant around it.** The [README](https://github.com/freestyle-voice/freestyle) describes an app for voice, writing and proactive work: it can check connected services on a schedule and prepares actions for your approval.",
          "The documentation start page leads with the vendor's own cloud transcription service, while the website also promotes on-device models. The project states that mobile apps for iOS and Android are coming; no release for them is offered."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Freestyle is a free download from its website, with paid plans for heavier use of the hosted features.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[Download page](https://freestylevoice.com/downloads): .dmg (universal) or Apple Silicon .zip"
          },
          {
            Option: "Windows",
            "How to get it": "[Download page](https://freestylevoice.com/downloads): .exe installer, Windows 10 (1809) or later"
          },
          {
            Option: "Linux",
            "How to get it": "[Download page](https://freestylevoice.com/downloads): .deb, or an AppImage on [GitHub Releases](https://github.com/freestyle-voice/freestyle/releases/latest); glibc 2.31 or later, X11 or Wayland"
          },
          {
            Option: "Plans",
            "How to get it": "[Pricing](https://freestylevoice.com/pricing): Free $0 with 3,000 dictated words and 50 Remix turns a week; Pro $9 a month billed annually or $12 monthly; Max $20 a month, announced as coming soon"
          },
          {
            Option: "Website",
            "How to get it": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy), last updated 16 August 2026"
          },
          {
            Option: "Source code",
            "How to get it": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle), MIT"
          }
        ],
        note: "Version 0.9.5, released on 26 October 2026 per GitHub. We found no statement on whether the weekly word limit of the free plan also applies to on-device models."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Freestyle",
        content: [
          "**Based on the [user guide](https://docs.freestylevoice.com/user-guide) and the app’s setup screen.**"
        ],
        numberedItems: [
          "Download the installer for your system from the [downloads page](https://freestylevoice.com/downloads) and start the app.",
          "Choose how speech is transcribed: a local model, your own API key, or a Freestyle sign-in for the vendor’s cloud.",
          "For a local model, download it and wait until it is ready.",
          "On macOS, grant the Accessibility permission so text can be pasted.",
          "Set the hotkey (default Fn on macOS, Ctrl+Alt+Space on Windows and Linux) and choose hold or toggle.",
          "Choose whether text is pasted into the app or copied to the clipboard."
        ]
      },
      hardware: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**Requirements depend on the system and on the speech model you pick.**"
        ],
        items: [
          "Windows 10 (1809) or later.",
          "Linux with glibc 2.31 or later, on X11 or Wayland.",
          "macOS: the [downloads page](https://freestylevoice.com/downloads) names both 12 and 13 as the minimum; MLX models need Apple Silicon.",
          "Whisper models are listed with roughly 1, 2 or 6 GB of RAM."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Dictation can run on your own computer; the assistant features use cloud models.**"
        ],
        items: [
          "**On-device models.** Whisper downloads of about 57 MB, 181 MB or 1.6 GB, listed with roughly 1, 2 and 6 GB of RAM. Qwen3 ASR, SenseVoice and Parakeet run through MLX on Apple Silicon only.",
          "**Cleanup.** An optional language model removes filler words and fixes punctuation. It can be a local LLM or a cloud model with your own key."
        ]
      },
      features: {
        id: "key-features",
        title: "What It Does",
        content: [
          "**These points come from the project’s website, documentation and source code.**"
        ],
        items: [
          "**Hotkey dictation.** Push-to-talk or toggle; the default is the Fn key on macOS and Ctrl+Alt+Space on Windows and Linux. Output is pasted or copied to the clipboard.",
          "**Cleanup.** An optional language model removes filler words and fixes punctuation. It can be a local LLM or a cloud model with your own key.",
          "**Vocabulary and formats.** Custom names, replacement rules and per-app output formats.",
          "**Server and plugins.** The backend can also run as a Docker container on port 4649. The [self-hosting page](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx) warns that it has no built-in authentication."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Hold the key and answer a chat message by voice.",
          "Dictate a longer email and let the cleanup step remove filler words.",
          "Add product names to the vocabulary so they are spelled your way.",
          "Pick an output language and switch on translation."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Nothing is pasted.** The user guide says to check Settings → Permissions.",
          "**Auto-paste misbehaves in one app.** Switch the output mode to Copy to clipboard.",
          "**Hold-to-talk does not work on Linux.** It needs access to the input device; otherwise the app uses toggle mode.",
          "**Assuming Remix runs locally.** The privacy policy says its model requests go through OpenRouter.",
          "**Exposing the Docker server.** The self-hosting page says it has no built-in authentication."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where your audio goes depends on the model you pick.** According to the privacy policy, local models keep the audio on your machine; audio sent to Freestyle Cloud is transcribed and discarded; with your own API key it goes from your device to that provider.",
          "The assistant is a different matter. The policy says its model requests are routed through OpenRouter, account connections are handled by Composio, hosting is on Cloudflare, and notes and conversations are stored on your account until you delete them. It also says user content is not used to train models."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Desktop users who type a lot** and want to choose between local and cloud transcription.",
          "**People who want one app for dictation and light agent tasks** and accept cloud processing for the agent part.",
          "**Not the first pick** if you want a tool without any vendor cloud or paid tier."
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
            App: "[Whispering](/power-local-llm/whispering-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Dictation shortcut with local models or a cloud service you choose"
          },
          {
            App: "[OpenWhispr](/power-local-llm/openwhispr-review)",
            Platforms: "macOS, Windows, Linux, iOS",
            "Price / license": "Free local dictation, paid plans; MIT",
            "Key difference": "Adds meeting notes to dictation"
          },
          {
            App: "[Hex](/power-local-llm/hex-review)",
            Platforms: "macOS, Windows, Linux, iOS, Android",
            "Price / license": "Free, MIT",
            "Key difference": "Push-to-talk on the device, with optional meeting transcripts"
          },
          {
            App: "[Vocalinux](/power-local-llm/vocalinux-review)",
            Platforms: "Linux",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Linux-only, with several local engines"
          }
        ],
        note: "Compare the current terms on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can Freestyle translate what I say?",
            a: "The README says you can select one output language and switch on translation. It does not say which model performs it in each setup."
          },
          {
            q: "What permissions does Freestyle need on a Mac or Linux?",
            a: "Pasting on macOS needs the Accessibility permission. On Linux pasting uses xdotool or wtype, and hold-to-talk needs access to the input device; otherwise the app falls back to toggle mode."
          },
          {
            q: "In which languages is the interface available?",
            a: "The repository holds interface translations for English, German, Spanish, French, Italian, Japanese and Portuguese. This is separate from the languages a speech model can transcribe."
          },
          {
            q: "Who makes Freestyle?",
            a: "The site gives no company name or address. It names matt@freestylevoice.com as contact, and the LICENSE file credits \"Freestyle\"."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Freestyle offers a real local path for dictation inside an actively released, MIT-licensed app, and it is open about which providers handle cloud requests. The weak points are unclear documentation on the account requirement, a free weekly allowance whose scope for local models is not stated, and an assistant that depends on cloud services. Try the local setup first if privacy is the reason you are looking."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Freestyle website](https://freestylevoice.com): home, pricing, downloads, privacy policy, terms and contact, read 1 January 2027.",
          "[Repository](https://github.com/freestyle-voice/freestyle): README, license, documentation and source files, read 1 January 2027.",
          "[Release 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5), 26 October 2026.",
          "[Interface translations](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Whispering Review](/power-local-llm/whispering-review): AGPL dictation with local or cloud models.",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review): dictation and meeting notes.",
          "[Hex Review](/power-local-llm/hex-review): MIT push-to-talk dictation.",
          "[Vocalinux Review](/power-local-llm/vocalinux-review): dictation for Linux.",
          "[Local AI directory](/directory): more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Freestyle Review: Dictation That Adapts to Each App",
      description: "Freestyle review: MIT-licensed dictation that shapes text for the app you are in, with Whisper models on your computer. Setup, downloads and plans.",
      url: "https://www.promptquorum.com/power-local-llm/freestyle-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Desktop users evaluating a voice dictation app"
      },
      about: [
        {
          "@type": "Thing",
          name: "Freestyle"
        },
        {
          "@type": "Thing",
          name: "Voice dictation"
        },
        {
          "@type": "Thing",
          name: "Local speech recognition"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/freestyle-review"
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
          name: "Freestyle Review",
          item: "https://www.promptquorum.com/power-local-llm/freestyle-review"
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
    title: "Freestyle Rezension: Diktat, das sich jeder App anpasst",
    seoTitle: "Freestyle Rezension: Diktat, das sich jeder App anpasst",
    intro: "Freestyle ist eine Desktop-App unter MIT-Lizenz für macOS, Windows und Linux: Hotkey halten, sprechen, und der Text erscheint an der Cursorposition. Transkribiert wird von einem Modell auf Ihrem Rechner oder von einem Cloud-Dienst. Das neueste Release ist 0.9.5 vom 26. Oktober 2026.",
    metaDescription: "Freestyle Rezension: MIT-Diktier-App, die Text an die aktive App anpasst, mit Whisper-Modellen auf dem eigenen Rechner. Einrichtung, Downloads und Tarife.",
    twitterDescription: "Freestyle Rezension: Taste halten, sprechen und Text passend zur aktiven App erhalten, mit lokalen oder Cloud-Sprachmodellen.",
    audience: "Menschen, die am Rechner per Tastendruck diktieren möchten und wissen wollen, was lokal läuft, was ein Konto braucht und was der Gratistarif umfasst.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle Review",
    targetKeywords: [
      "freestyle review",
      "freestyle diktieren",
      "freestylevoice",
      "freestyle lokale spracherkennung",
      "diktier app linux",
      "open source diktiersoftware",
      "freestyle konto nötig"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyle formt Ihr Diktat passend zur App, in der Sie schreiben, etwa als kurze Chatantwort oder längere E-Mail, so die [Website](https://freestylevoice.com).** Die Sprache transkribiert wahlweise ein Modell auf Ihrem Rechner oder ein Cloud-Dienst Ihrer Wahl, der Code steht unter MIT-Lizenz.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Freestyle lokal?",
        answer: "Ja, wenn Sie ein Modell auf dem Gerät wählen. Die Stärke: Die Ausgabe kann an die App angepasst werden, in der Sie schreiben. Laut Datenschutzerklärung läuft die Umschrift mit einem lokalen Modell wie whisper.cpp oder Qwen3 ASR vollständig auf Ihrem Rechner, und das Audio erreicht Freestyle nie. Cloud-Umschrift und der eingebaute Agent arbeiten anders.",
        bullets: [
          "Version 0.9.5, veröffentlicht am 26. Oktober 2026.",
          "Installationspakete für macOS, Windows und Linux.",
          "Gratistarif und Bezahltarife; der Code steht unter MIT-Lizenz."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Freestyle?",
        anchor: "what-is-freestyle"
      },
      {
        label: "Download",
        anchor: "get-it"
      },
      {
        label: "Freestyle einrichten",
        anchor: "setup"
      },
      {
        label: "Was Sie brauchen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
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
        label: "Alternativen im Vergleich",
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
        label: "Weiterführende Artikel",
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
            text: "Freestyle ist eine Diktier-App für den Desktop mit optionaler KI-Nachbearbeitung und einem Agenten-Arbeitsbereich."
          },
          {
            type: "plain-terms",
            text: "Sie halten eine Taste, sprechen, und die Wörter stehen in dem Programm, in dem Sie gerade tippen; ob ein Modell auf Ihrem Rechner oder ein Online-Dienst zuhört, entscheiden Sie."
          }
        ],
        items: [
          "Besonderheit: laut Website Text passend zur aktiven App, dazu eigenes Vokabular und Ersetzungsregeln.",
          "Pflege: Version 0.9.5 vom 26. Oktober 2026 ist die neueste Ausgabe; die letzte Änderung im Hauptzweig trägt dasselbe Datum.",
          "Lokale Sprachmodelle: drei Whisper-Größen, auf Apple-Silicon-Macs zusätzlich MLX-Modelle.",
          "Cloud-Wege: Freestyle Cloud mit Anmeldung oder ein eigener API-Schlüssel bei einem anderen Anbieter.",
          "Agentenfunktionen: der Arbeitsbereich Remix, geplante Aufgaben und Anbindungen an fremde Konten, die Cloud-Modelle nutzen.",
          "Lizenz: MIT, Quellcode auf GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Freestyle nicht selbst ausprobiert, Genauigkeit und Tempo werden daher nicht bewertet. Grundlage sind offizielle Website, Datenschutzerklärung, Dokumentation und Repository, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Freestyle",
        content: "**Entscheiden Sie zuerst, ob Sie lokal oder in der Cloud transkribieren möchten, denn Konto, Datenfluss und Einrichtung unterscheiden sich.**",
        items: [
          "Konto: Laut [Datenschutzerklärung](https://freestylevoice.com/privacy) braucht Freestyle ein kostenloses Konto, der [Einrichtungsbildschirm im Quellcode](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx) bietet dagegen lokale Modelle oder eigene API-Schlüssel mit „No Freestyle account needed“ an. Prüfen Sie das beim ersten Start, falls es Ihnen wichtig ist.",
          "Bekannte Grenze: Im [Quellcode](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts) lädt Windows ein fertiges Whisper-Programm, andere Systeme bauen whisper.cpp mit CMake, wenn keines gefunden wird.",
          "Bekannte Unstimmigkeit: Die [Download-Seite](https://freestylevoice.com/downloads) nennt sowohl macOS 13 als auch macOS 12 als Mindestversion.",
          "Vorsicht: Absturz- und Leistungsdaten gehen an Sentry; laut Datenschutzerklärung lässt sich das in den Einstellungen abschalten.",
          "Alternativen: [Whispering](/de/power-local-llm/whispering-review), [OpenWhispr](/de/power-local-llm/openwhispr-review) oder [Hex](/de/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "Was ist Freestyle?",
        content: [
          "**Freestyle macht in jeder Desktop-App aus Sprache Text und ergänzt das um einen Assistenten.** Die [README](https://github.com/freestyle-voice/freestyle) beschreibt eine App für Sprache, Schreiben und vorausschauendes Arbeiten: Sie kann verbundene Dienste nach Zeitplan prüfen und bereitet Aktionen zur Freigabe vor.",
          "Die Startseite der Dokumentation stellt den eigenen Cloud-Dienst des Anbieters in den Vordergrund, die Website wirbt zusätzlich mit Modellen auf dem Gerät. Mobile Apps für iOS und Android sind laut Projekt angekündigt; angeboten werden sie noch nicht."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download",
        content: [
          "**Freestyle wird kostenlos von der Website geladen; für stärkere Nutzung der gehosteten Funktionen gibt es Bezahltarife.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "macOS",
            Bezugsweg: "[Download-Seite](https://freestylevoice.com/downloads): .dmg (universal) oder .zip für Apple Silicon"
          },
          {
            Option: "Windows",
            Bezugsweg: "[Download-Seite](https://freestylevoice.com/downloads): .exe-Installer, Windows 10 (1809) oder neuer"
          },
          {
            Option: "Linux",
            Bezugsweg: "[Download-Seite](https://freestylevoice.com/downloads): .deb oder AppImage in den [GitHub Releases](https://github.com/freestyle-voice/freestyle/releases/latest); glibc 2.31 oder neuer, X11 oder Wayland"
          },
          {
            Option: "Tarife",
            Bezugsweg: "[Preisseite](https://freestylevoice.com/pricing): Free $0 mit 3.000 diktierten Wörtern und 50 Remix-Runden pro Woche; Pro $9 im Monat bei Jahreszahlung oder $12 monatlich; Max $20 im Monat, als „coming soon“ angekündigt. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            Option: "Website",
            Bezugsweg: "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            Option: "Datenschutz",
            Bezugsweg: "[freestylevoice.com/privacy](https://freestylevoice.com/privacy), Stand 16. August 2026"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle), MIT"
          }
        ],
        note: "Version 0.9.5, laut GitHub am 26. Oktober 2026 veröffentlicht. Ob das wöchentliche Wortlimit des Gratistarifs auch für lokale Modelle gilt, haben wir nirgends gefunden."
      },
      setup: {
        id: "setup",
        title: "Freestyle einrichten",
        content: [
          "**Nach dem [Benutzerhandbuch](https://docs.freestylevoice.com/user-guide) und dem Einrichtungsbildschirm der App.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Ihr System von der [Download-Seite](https://freestylevoice.com/downloads) und starten Sie die App.",
          "Wählen Sie die Transkription: lokales Modell, eigener API-Schlüssel oder Freestyle-Anmeldung für die Cloud des Anbieters.",
          "Laden Sie ein lokales Modell herunter und warten Sie, bis es bereit ist.",
          "Erteilen Sie unter macOS die Bedienungshilfen-Berechtigung, damit Text eingefügt werden kann.",
          "Legen Sie den Hotkey fest (Standard Fn unter macOS, Strg+Alt+Leertaste unter Windows und Linux) und wählen Sie Halten oder Umschalten.",
          "Wählen Sie, ob der Text in die App eingefügt oder in die Zwischenablage kopiert wird."
        ]
      },
      hardware: {
        id: "requirements",
        title: "Was Sie brauchen",
        content: [
          "**Die Anforderungen hängen vom System und vom gewählten Sprachmodell ab.**"
        ],
        items: [
          "Windows 10 (1809) oder neuer.",
          "Linux mit glibc 2.31 oder neuer, unter X11 oder Wayland.",
          "macOS: Die [Download-Seite](https://freestylevoice.com/downloads) nennt sowohl 12 als auch 13 als Minimum; MLX-Modelle brauchen Apple Silicon.",
          "Für die Whisper-Modelle werden etwa 1, 2 oder 6 GB RAM angegeben."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Das Diktat kann auf Ihrem Rechner laufen; die Assistentenfunktionen nutzen Cloud-Modelle.**"
        ],
        items: [
          "**Modelle auf dem Gerät.** Whisper-Downloads von etwa 57 MB, 181 MB oder 1,6 GB, angegeben mit rund 1, 2 und 6 GB RAM. Qwen3 ASR, SenseVoice und Parakeet laufen über MLX nur auf Apple Silicon.",
          "**Nachbearbeitung.** Ein optionales Sprachmodell entfernt Füllwörter und korrigiert die Zeichensetzung, als lokales LLM oder als Cloud-Modell mit eigenem Schlüssel."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Punkte stammen aus Website, Dokumentation und Quellcode des Projekts.**"
        ],
        items: [
          "**Diktat per Taste.** Halten oder Umschalten; voreingestellt sind die Fn-Taste unter macOS und Strg+Alt+Leertaste unter Windows und Linux. Der Text wird eingefügt oder in die Zwischenablage kopiert.",
          "**Nachbearbeitung.** Ein optionales Sprachmodell entfernt Füllwörter und korrigiert die Zeichensetzung, als lokales LLM oder als Cloud-Modell mit eigenem Schlüssel.",
          "**Vokabular und Formate.** Eigene Namen, Ersetzungsregeln und Ausgabeformate je nach Programm.",
          "**Server und Plugins.** Das Backend läuft auch als Docker-Container auf Port 4649. Die [Seite zum Selbsthosten](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx) warnt, dass es keine eigene Authentifizierung gibt."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Taste halten und eine Chatnachricht per Stimme beantworten.",
          "Eine längere E-Mail diktieren und Füllwörter von der Nachbearbeitung entfernen lassen.",
          "Produktnamen ins Vokabular aufnehmen, damit sie richtig geschrieben werden.",
          "Eine Ausgabesprache wählen und die Übersetzung einschalten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Es wird nichts eingefügt.** Laut Handbuch unter Einstellungen → Berechtigungen prüfen.",
          "**Automatisches Einfügen hakt in einer App.** Ausgabemodus auf Zwischenablage umstellen.",
          "**Halten zum Sprechen geht unter Linux nicht.** Dafür ist Zugriff auf das Eingabegerät nötig, sonst nutzt die App den Umschaltmodus.",
          "**Annehmen, Remix laufe lokal.** Laut Datenschutzerklärung gehen die Modellanfragen über OpenRouter.",
          "**Den Docker-Server offen erreichbar machen.** Laut Self-Hosting-Seite hat er keine eingebaute Anmeldung."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin Ihr Audio geht, hängt vom gewählten Modell ab.** Laut Datenschutzerklärung bleibt es bei lokalen Modellen auf Ihrem Rechner; an Freestyle Cloud gesendetes Audio wird transkribiert und verworfen; mit eigenem API-Schlüssel geht es von Ihrem Gerät an diesen Anbieter.",
          "Beim Assistenten sieht es anders aus. Laut Erklärung laufen seine Modellanfragen über OpenRouter, Kontoverbindungen über Composio, das Hosting über Cloudflare, und Notizen und Gespräche bleiben in Ihrem Konto, bis Sie sie löschen. Nutzerinhalte würden nicht zum Training verwendet."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Vielschreiber am Desktop**, die zwischen lokaler und Cloud-Umschrift wählen möchten.",
          "**Wer Diktat und leichte Agentenaufgaben in einer App will** und für den Agententeil Cloud-Verarbeitung akzeptiert.",
          "**Nicht die erste Wahl**, wenn Sie ein Werkzeug ohne Anbieter-Cloud und Bezahltarif suchen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Whispering](/de/power-local-llm/whispering-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Diktier-Tastenkürzel mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl"
          },
          {
            App: "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            Plattformen: "macOS, Windows, Linux, iOS",
            "Preis / Lizenz": "Lokales Diktat kostenlos, Bezahltarife; MIT",
            "Wichtigster Unterschied": "Ergänzt das Diktat um Meeting-Notizen"
          },
          {
            App: "[Hex](/de/power-local-llm/hex-review)",
            Plattformen: "macOS, Windows, Linux, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Push-to-talk auf dem Gerät, optional mit Meeting-Mitschriften"
          },
          {
            App: "[Vocalinux](/de/power-local-llm/vocalinux-review)",
            Plattformen: "Linux",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Nur für Linux, mit mehreren lokalen Engines"
          }
        ],
        note: "Vergleichen Sie die aktuellen Bedingungen auf der Seite jeder App."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Kann Freestyle das Gesprochene übersetzen?",
            a: "Laut README lässt sich eine Ausgabesprache wählen und die Übersetzung einschalten. Welches Modell das je nach Einrichtung übernimmt, steht dort nicht."
          },
          {
            q: "Welche Berechtigungen braucht Freestyle unter macOS oder Linux?",
            a: "Zum Einfügen braucht macOS die Berechtigung „Bedienungshilfen“. Unter Linux dienen xdotool oder wtype zum Einfügen, und Halten-zum-Sprechen braucht Zugriff auf das Eingabegerät; sonst wechselt die App in den Umschaltmodus."
          },
          {
            q: "In welchen Sprachen gibt es die Oberfläche?",
            a: "Im Repository liegen Übersetzungen für Englisch, Deutsch, Spanisch, Französisch, Italienisch, Japanisch und Portugiesisch. Das ist unabhängig davon, welche Sprachen ein Sprachmodell transkribiert."
          },
          {
            q: "Wer steckt hinter Freestyle?",
            a: "Die Website nennt weder Firmennamen noch Anschrift. Als Kontakt steht matt@freestylevoice.com dort, und die LICENSE-Datei nennt „Freestyle“."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Freestyle bietet beim Diktieren einen echten lokalen Weg in einer aktiv veröffentlichten App unter MIT-Lizenz und benennt, welche Anbieter Cloud-Anfragen verarbeiten. Schwach sind die unklaren Angaben zur Kontopflicht, ein Wochenkontingent ohne Aussage zu lokalen Modellen und ein Assistent, der auf Cloud-Dienste angewiesen ist. Wem Datenschutz wichtig ist, sollte zuerst die lokale Einrichtung ausprobieren."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von Freestyle](https://freestylevoice.com): Startseite, Preise, Downloads, Datenschutz, Bedingungen und Kontakt, gelesen am 1. Januar 2027.",
          "[Repository](https://github.com/freestyle-voice/freestyle): README, Lizenz, Dokumentation und Quelldateien, gelesen am 1. Januar 2027.",
          "[Release 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5) vom 26. Oktober 2026.",
          "[Übersetzungen der Oberfläche](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Whispering im Überblick](/de/power-local-llm/whispering-review): AGPL-Diktat mit lokalen oder Cloud-Modellen.",
          "[OpenWhispr im Überblick](/de/power-local-llm/openwhispr-review): Diktat und Meeting-Notizen.",
          "[Hex im Überblick](/de/power-local-llm/hex-review): Push-to-talk-Diktat unter MIT-Lizenz.",
          "[Vocalinux im Überblick](/de/power-local-llm/vocalinux-review): Diktieren unter Linux.",
          "[Verzeichnis für lokale KI](/de/directory): weitere Werkzeuge für lokale KI."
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
    title: "Freestyle Avis : la dictée qui s’adapte à chaque appli",
    seoTitle: "Freestyle Avis : la dictée qui s’adapte à chaque appli",
    intro: "Freestyle est une application de bureau sous licence MIT pour macOS, Windows et Linux : maintenez un raccourci, parlez, et le texte est collé à l’emplacement du curseur. La transcription est faite par un modèle sur votre ordinateur ou par un service cloud. La dernière version est la 0.9.5 du 26 octobre 2026.",
    metaDescription: "Avis Freestyle : dictée sous licence MIT qui adapte le texte à l’application active, avec modèles Whisper sur votre ordinateur. Installation et offres.",
    twitterDescription: "Avis Freestyle : maintenez une touche, parlez et obtenez un texte adapté à l’application active, en local ou via le cloud.",
    audience: "Les personnes qui veulent dicter au clavier sur ordinateur et savoir ce qui tourne en local, ce qui exige un compte et ce que couvre l'offre gratuite.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle avis",
    targetKeywords: [
      "freestyle avis",
      "freestyle dictée vocale",
      "freestylevoice",
      "freestyle dictée locale",
      "dictée vocale linux",
      "logiciel de dictée open source",
      "freestyle compte obligatoire"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyle met en forme votre dictée selon l’application dans laquelle vous écrivez, réponse courte dans un chat ou e-mail plus long, selon son [site](https://freestylevoice.com).** La transcription se fait par un modèle sur votre ordinateur ou par un service cloud de votre choix, et le code est sous licence MIT.",
    quickAnswerTop: {
      fr: {
        question: "Freestyle fonctionne-t-il en local ?",
        answer: "Oui, si vous choisissez un modèle sur l'appareil. Son atout : le texte peut être adapté à l’application dans laquelle vous écrivez. Selon la politique de confidentialité, avec un modèle local comme whisper.cpp ou Qwen3 ASR, la transcription se fait entièrement sur votre machine et l'audio n'atteint jamais Freestyle. La transcription cloud et l'agent intégré fonctionnent autrement.",
        bullets: [
          "Version 0.9.5, publiée le 26 octobre 2026.",
          "Installateurs pour macOS, Windows et Linux.",
          "Offre gratuite et offres payantes ; code sous licence MIT."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Freestyle ?",
        anchor: "what-is-freestyle"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Installer Freestyle",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Pour qui ?",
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
        label: "À lire aussi",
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
            text: "Freestyle est une application de dictée pour ordinateur avec nettoyage IA facultatif et un espace agent."
          },
          {
            type: "plain-terms",
            text: "Vous maintenez une touche, vous parlez et les mots apparaissent dans le logiciel où vous écriviez ; vous choisissez si l'écoute est faite par un modèle sur votre ordinateur ou par un service en ligne."
          }
        ],
        items: [
          "Point fort : selon le site, un texte adapté à l’application active, plus votre vocabulaire et vos règles de remplacement.",
          "Suivi : la version 0.9.5 du 26 octobre 2026 est la dernière, et le dernier changement de la branche principale porte la même date.",
          "Modèles vocaux locaux : trois tailles de Whisper, plus des modèles MLX sur les Mac Apple Silicon.",
          "Voies cloud : Freestyle Cloud avec connexion, ou votre propre clé API chez un autre fournisseur.",
          "Fonctions agent : l'espace Remix, des tâches planifiées et des connexions à des comptes externes, qui utilisent des modèles cloud.",
          "Licence : MIT, code sur GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main Freestyle : la précision et la vitesse ne sont donc pas évaluées. Cet article repose sur le site officiel, la politique de confidentialité, la documentation et le dépôt, consultés le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Freestyle",
        content: "**Décidez d’abord si vous voulez transcrire en local ou dans le cloud : compte, données et configuration diffèrent.**",
        items: [
          "Compte : selon la [politique de confidentialité](https://freestylevoice.com/privacy), Freestyle exige un compte gratuit, tandis que l’[écran de configuration du code source](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx) propose des modèles locaux ou vos clés API avec « No Freestyle account needed ». Vérifiez au premier lancement si cela compte pour vous.",
          "Limite connue : dans le [code source](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts), Windows télécharge un programme Whisper tout prêt, les autres systèmes compilent whisper.cpp avec CMake s'ils n'en trouvent pas.",
          "Incohérence connue : la [page de téléchargement](https://freestylevoice.com/downloads) cite à la fois macOS 13 et macOS 12 comme version minimale.",
          "Prudence : les diagnostics de plantage et de performance sont envoyés à Sentry ; la politique indique qu’on peut les désactiver dans les réglages.",
          "Alternatives : [Whispering](/fr/power-local-llm/whispering-review), [OpenWhispr](/fr/power-local-llm/openwhispr-review) ou [Hex](/fr/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "Qu’est-ce que Freestyle ?",
        content: [
          "**Freestyle transforme la parole en texte dans toute application de bureau et y ajoute un assistant.** Le [README](https://github.com/freestyle-voice/freestyle) décrit une application pour la voix, l'écriture et le travail proactif : elle peut consulter des services connectés selon un planning et prépare des actions soumises à votre accord.",
          "La page d'accueil de la documentation met en avant le service de transcription cloud de l'éditeur, tandis que le site vante aussi les modèles sur l'appareil. Le projet annonce des applications iOS et Android ; aucune n'est proposée pour l'instant."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**Freestyle se télécharge gratuitement sur son site, avec des offres payantes pour un usage intensif des fonctions hébergées.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[Page de téléchargement](https://freestylevoice.com/downloads) : .dmg (universel) ou .zip Apple Silicon"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "[Page de téléchargement](https://freestylevoice.com/downloads) : installateur .exe, Windows 10 (1809) ou plus récent"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "[Page de téléchargement](https://freestylevoice.com/downloads) : .deb, ou AppImage dans les [versions GitHub](https://github.com/freestyle-voice/freestyle/releases/latest) ; glibc 2.31 ou plus récent, X11 ou Wayland"
          },
          {
            Option: "Offres",
            "Comment l’obtenir": "[Tarifs](https://freestylevoice.com/pricing) : Free $0 avec 3 000 mots dictés et 50 échanges Remix par semaine ; Pro $9 par mois en paiement annuel ou $12 au mois ; Max $20 par mois, annoncé comme à venir. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            Option: "Site",
            "Comment l’obtenir": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy), mise à jour le 16 août 2026"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle), MIT"
          }
        ],
        note: "Version 0.9.5, publiée le 26 octobre 2026 selon GitHub. Nous n'avons trouvé aucune indication sur l'application de la limite hebdomadaire de mots aux modèles locaux."
      },
      setup: {
        id: "setup",
        title: "Installer Freestyle",
        content: [
          "**D’après le [guide d’utilisation](https://docs.freestylevoice.com/user-guide) et l’écran de configuration de l’application.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur de votre système sur la [page de téléchargement](https://freestylevoice.com/downloads) et lancez l’application.",
          "Choisissez la transcription : modèle local, votre clé API, ou connexion Freestyle pour le cloud de l’éditeur.",
          "Pour un modèle local, téléchargez-le et attendez qu’il soit prêt.",
          "Sous macOS, accordez l’autorisation d’accessibilité pour permettre le collage.",
          "Réglez le raccourci (Fn par défaut sur macOS, Ctrl+Alt+Espace sous Windows et Linux) et choisissez maintien ou bascule.",
          "Choisissez entre coller le texte dans l’application et le copier dans le presse-papiers."
        ]
      },
      hardware: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**Les exigences dépendent du système et du modèle vocal choisi.**"
        ],
        items: [
          "Windows 10 (1809) ou ultérieur.",
          "Linux avec glibc 2.31 ou ultérieure, sous X11 ou Wayland.",
          "macOS : la [page de téléchargement](https://freestylevoice.com/downloads) cite à la fois 12 et 13 comme minimum ; les modèles MLX exigent Apple Silicon.",
          "Les modèles Whisper sont indiqués avec environ 1, 2 ou 6 Go de RAM."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**La dictée peut tourner sur votre ordinateur ; les fonctions d’assistant utilisent des modèles cloud.**"
        ],
        items: [
          "**Modèles sur l’appareil.** Téléchargements Whisper d’environ 57 Mo, 181 Mo ou 1,6 Go, annoncés avec environ 1, 2 et 6 Go de RAM. Qwen3 ASR, SenseVoice et Parakeet passent par MLX, sur Apple Silicon seulement.",
          "**Nettoyage.** Un modèle de langage facultatif retire les hésitations et corrige la ponctuation, en LLM local ou en modèle cloud avec votre clé."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces points viennent du site, de la documentation et du code source du projet.**"
        ],
        items: [
          "**Dictée par raccourci.** Maintien ou bascule ; par défaut la touche Fn sur macOS et Ctrl+Alt+Espace sous Windows et Linux. Le texte est collé ou copié dans le presse-papiers.",
          "**Nettoyage.** Un modèle de langage facultatif retire les hésitations et corrige la ponctuation, en LLM local ou en modèle cloud avec votre clé.",
          "**Vocabulaire et formats.** Noms personnalisés, règles de remplacement et formats selon l’application.",
          "**Serveur et extensions.** Le moteur peut aussi tourner en conteneur Docker sur le port 4649. La [page d’auto-hébergement](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx) prévient qu’il n’a pas d’authentification intégrée."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Maintenir la touche et répondre à un message à la voix.",
          "Dicter un e-mail plus long et laisser le nettoyage retirer les hésitations.",
          "Ajouter des noms de produits au vocabulaire pour qu’ils soient bien écrits.",
          "Choisir une langue de sortie et activer la traduction."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Rien ne se colle.** Le guide conseille de vérifier Réglages → Autorisations.",
          "**Le collage automatique échoue dans une appli.** Passez le mode de sortie sur le presse-papiers.",
          "**Le maintien ne marche pas sous Linux.** Il faut l’accès au périphérique d’entrée, sinon l’application passe en mode bascule.",
          "**Croire que Remix tourne en local.** Selon la politique de confidentialité, ses requêtes passent par OpenRouter.",
          "**Exposer le serveur Docker.** La page d’auto-hébergement précise qu’il n’a pas d’authentification intégrée."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La destination de votre audio dépend du modèle choisi.** Selon la politique de confidentialité, les modèles locaux le gardent sur votre machine ; l'audio envoyé à Freestyle Cloud est transcrit puis supprimé ; avec votre propre clé API, il va de votre appareil au fournisseur.",
          "Pour l'assistant, c'est différent. La politique indique que ses requêtes passent par OpenRouter, les connexions de comptes par Composio, l'hébergement par Cloudflare, et que notes et conversations restent sur votre compte jusqu'à suppression. Elle affirme que vos contenus ne servent pas à entraîner des modèles."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui ?",
        items: [
          "**Les utilisateurs de bureau qui écrivent beaucoup** et veulent choisir entre transcription locale et cloud.",
          "**Ceux qui veulent dictée et petites tâches d’agent dans une seule application** et acceptent le cloud pour la partie agent.",
          "**Pas le premier choix** si vous cherchez un outil sans cloud éditeur ni offre payante."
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
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Whispering](/fr/power-local-llm/whispering-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Raccourci de dictée avec modèles locaux ou service cloud au choix"
          },
          {
            Application: "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            Plateformes: "macOS, Windows, Linux, iOS",
            "Prix / licence": "Dictée locale gratuite, offres payantes ; MIT",
            "Différence principale": "Ajoute les notes de réunion à la dictée"
          },
          {
            Application: "[Hex](/fr/power-local-llm/hex-review)",
            Plateformes: "macOS, Windows, Linux, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Appuyer pour parler sur l’appareil, transcriptions de réunion facultatives"
          },
          {
            Application: "[Vocalinux](/fr/power-local-llm/vocalinux-review)",
            Plateformes: "Linux",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Réservé à Linux, avec plusieurs moteurs locaux"
          }
        ],
        note: "Comparez les conditions actuelles sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Freestyle peut-il traduire ce que je dis ?",
            a: "Le README indique qu’on peut choisir une langue de sortie et activer la traduction. Il ne précise pas quel modèle s’en charge dans chaque configuration."
          },
          {
            q: "Quelles autorisations faut-il sur Mac ou Linux ?",
            a: "Le collage sur macOS exige l’autorisation d’accessibilité. Sous Linux, il passe par xdotool ou wtype, et le maintien pour parler requiert l’accès au périphérique d’entrée, sinon l’application bascule en mode bascule."
          },
          {
            q: "En quelles langues existe l’interface ?",
            a: "Le dépôt contient des traductions en anglais, allemand, espagnol, français, italien, japonais et portugais. C’est distinct des langues qu’un modèle vocal sait transcrire."
          },
          {
            q: "Qui édite Freestyle ?",
            a: "Le site ne donne ni raison sociale ni adresse. Il indique matt@freestylevoice.com comme contact, et le fichier LICENSE mentionne « Freestyle »."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Freestyle propose une vraie voie locale pour la dictée dans une application sous licence MIT activement publiée, et nomme les prestataires qui traitent les requêtes cloud. Points faibles : une documentation floue sur le compte obligatoire, un quota hebdomadaire dont la portée en local n'est pas précisée et un assistant dépendant du cloud. Si la confidentialité motive votre recherche, commencez par la configuration locale."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Freestyle](https://freestylevoice.com) : accueil, tarifs, téléchargements, confidentialité, conditions et contact, lus le 1er janvier 2027.",
          "[Dépôt](https://github.com/freestyle-voice/freestyle) : README, licence, documentation et fichiers sources, lus le 1er janvier 2027.",
          "[Version 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5) du 26 octobre 2026.",
          "[Traductions de l’interface](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Notre fiche Whispering](/fr/power-local-llm/whispering-review) : dictée AGPL avec modèles locaux ou cloud.",
          "[Notre fiche OpenWhispr](/fr/power-local-llm/openwhispr-review) : dictée et notes de réunion.",
          "[Notre fiche Hex](/fr/power-local-llm/hex-review) : dictée sous licence MIT.",
          "[Notre fiche Vocalinux](/fr/power-local-llm/vocalinux-review) : dictée pour Linux.",
          "[Annuaire de l’IA locale](/fr/directory) : d’autres outils d’IA locale."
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
    title: "Freestyle Reseña: dictado que se adapta a cada app",
    seoTitle: "Freestyle Reseña: dictado que se adapta a cada app",
    intro: "Freestyle es una app de escritorio con licencia MIT para macOS, Windows y Linux: mantén un atajo, habla y el texto se pega donde está el cursor. La transcripción la realiza un modelo en tu ordenador o un servicio en la nube. La última versión es la 0.9.5, del 26 de octubre de 2026.",
    metaDescription: "Reseña de Freestyle: dictado con licencia MIT que adapta el texto a la app activa, con modelos Whisper en tu ordenador. Instalación, descargas y planes.",
    twitterDescription: "Reseña de Freestyle: mantén una tecla, habla y obtén texto adaptado a la app activa, con modelos locales o en la nube.",
    audience: "Quien quiere dictar con una tecla en el ordenador y necesita saber qué se ejecuta en local, qué pide cuenta y qué incluye el plan gratuito.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle análisis",
    targetKeywords: [
      "freestyle análisis",
      "freestyle dictado por voz",
      "freestylevoice",
      "freestyle dictado local",
      "dictado por voz linux",
      "app de dictado de código abierto",
      "freestyle requiere cuenta"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyle adapta tu dictado a la app en la que escribes, una respuesta corta de chat o un correo más largo, según su [web](https://freestylevoice.com).** La transcripción la hace un modelo en tu ordenador o un servicio en la nube que elijas, y el código tiene licencia MIT.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Freestyle en local?",
        answer: "Sí, si eliges un modelo en el dispositivo. Su punto fuerte: el texto puede adaptarse a la app en la que escribes. Según la política de privacidad, con un modelo local como whisper.cpp o Qwen3 ASR la transcripción se hace por completo en tu máquina y el audio nunca llega a Freestyle. La transcripción en la nube y el agente integrado funcionan de otra forma.",
        bullets: [
          "Versión 0.9.5, publicada el 26 de octubre de 2026.",
          "Instaladores para macOS, Windows y Linux.",
          "Plan gratuito y planes de pago; código con licencia MIT."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Freestyle?",
        anchor: "what-is-freestyle"
      },
      {
        label: "Descarga",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Freestyle",
        anchor: "setup"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Freestyle es una app de dictado para escritorio con limpieza por IA opcional y un espacio de agente."
          },
          {
            type: "plain-terms",
            text: "Mantienes una tecla, hablas y las palabras aparecen en el programa en el que escribías; tú decides si escucha un modelo de tu equipo o un servicio en línea."
          }
        ],
        items: [
          "Destaca: según la web, texto adaptado a la app activa, además de vocabulario propio y reglas de sustitución.",
          "Mantenimiento: la versión 0.9.5 del 26 de octubre de 2026 es la más reciente, y el último cambio de la rama principal tiene la misma fecha.",
          "Modelos de voz locales: tres tamaños de Whisper, además de modelos MLX en Mac con Apple Silicon.",
          "Opciones en la nube: Freestyle Cloud con inicio de sesión o tu propia clave API de otro proveedor.",
          "Funciones de agente: el espacio Remix, tareas programadas y conexiones con cuentas externas, que usan modelos en la nube.",
          "Licencia: MIT, con el código en GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Freestyle de forma práctica, así que no valora precisión ni velocidad. Esta reseña se basa en la web oficial, la política de privacidad, la documentación y el repositorio, consultados el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Freestyle",
        content: "**Decide primero si quieres transcripción local o en la nube, porque la cuenta, los datos y la configuración cambian.**",
        items: [
          "Cuenta: según la [política de privacidad](https://freestylevoice.com/privacy), Freestyle requiere una cuenta gratuita, mientras que la [pantalla de configuración del código fuente](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx) ofrece modelos locales o tus claves API con «No Freestyle account needed». Compruébalo en el primer arranque si te importa.",
          "Límite conocido: en el [código fuente](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts), Windows descarga un programa Whisper ya compilado y los demás sistemas compilan whisper.cpp con CMake si no encuentran ninguno.",
          "Incoherencia conocida: la [página de descargas](https://freestylevoice.com/downloads) cita tanto macOS 13 como macOS 12 como mínimo.",
          "Precaución: los diagnósticos de fallos y rendimiento se envían a Sentry; la política dice que se pueden desactivar en los ajustes.",
          "Alternativas: [Whispering](/es/power-local-llm/whispering-review), [OpenWhispr](/es/power-local-llm/openwhispr-review) o [Hex](/es/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "¿Qué es Freestyle?",
        content: [
          "**Freestyle convierte la voz en texto en cualquier app de escritorio y le suma un asistente.** El [README](https://github.com/freestyle-voice/freestyle) describe una app para voz, escritura y trabajo proactivo: puede revisar servicios conectados según un horario y prepara acciones que tú apruebas.",
          "La portada de la documentación destaca el servicio de transcripción en la nube del propio proveedor, mientras que el sitio web también promociona los modelos en el dispositivo. El proyecto anuncia apps para iOS y Android; todavía no se ofrecen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga",
        content: [
          "**Freestyle se descarga gratis desde su web, con planes de pago para un uso más intenso de las funciones alojadas.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[Página de descargas](https://freestylevoice.com/downloads): .dmg (universal) o .zip para Apple Silicon"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Página de descargas](https://freestylevoice.com/downloads): instalador .exe, Windows 10 (1809) o posterior"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[Página de descargas](https://freestylevoice.com/downloads): .deb, o AppImage en [GitHub Releases](https://github.com/freestyle-voice/freestyle/releases/latest); glibc 2.31 o posterior, X11 o Wayland"
          },
          {
            "Opción": "Planes",
            "Cómo obtenerlo": "[Precios](https://freestylevoice.com/pricing): Free $0 con 3.000 palabras dictadas y 50 turnos de Remix por semana; Pro $9 al mes con pago anual o $12 mensuales; Max $20 al mes, anunciado como próximo. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy), actualizada el 16 de agosto de 2026"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle), MIT"
          }
        ],
        note: "Versión 0.9.5, publicada el 26 de octubre de 2026 según GitHub. No encontramos indicación de si el límite semanal de palabras también se aplica a los modelos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Freestyle",
        content: [
          "**Según la [guía de usuario](https://docs.freestylevoice.com/user-guide) y la pantalla de configuración de la app.**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema en la [página de descargas](https://freestylevoice.com/downloads) y abre la app.",
          "Elige la transcripción: modelo local, tu clave API o inicio de sesión de Freestyle para la nube del desarrollador.",
          "Si eliges modelo local, descárgalo y espera a que esté listo.",
          "En macOS, concede el permiso de Accesibilidad para que se pueda pegar el texto.",
          "Define el atajo (Fn por defecto en macOS, Ctrl+Alt+Espacio en Windows y Linux) y elige mantener o alternar.",
          "Elige entre pegar el texto en la app o copiarlo al portapapeles."
        ]
      },
      hardware: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**Los requisitos dependen del sistema y del modelo de voz elegido.**"
        ],
        items: [
          "Windows 10 (1809) o posterior.",
          "Linux con glibc 2.31 o posterior, en X11 o Wayland.",
          "macOS: la [página de descargas](https://freestylevoice.com/downloads) indica tanto 12 como 13 como mínimo; los modelos MLX necesitan Apple Silicon.",
          "Los modelos Whisper figuran con unos 1, 2 o 6 GB de RAM."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**El dictado puede ejecutarse en tu ordenador; las funciones de asistente usan modelos en la nube.**"
        ],
        items: [
          "**Modelos en el dispositivo.** Descargas de Whisper de unos 57 MB, 181 MB o 1,6 GB, indicadas con aproximadamente 1, 2 y 6 GB de RAM. Qwen3 ASR, SenseVoice y Parakeet usan MLX, solo en Apple Silicon.",
          "**Limpieza.** Un modelo de lenguaje opcional quita muletillas y corrige la puntuación, como LLM local o modelo en la nube con tu clave."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estos puntos vienen de la web, la documentación y el código fuente del proyecto.**"
        ],
        items: [
          "**Dictado con atajo.** Mantener o alternar; por defecto la tecla Fn en macOS y Ctrl+Alt+Espacio en Windows y Linux. El texto se pega o se copia al portapapeles.",
          "**Limpieza.** Un modelo de lenguaje opcional quita muletillas y corrige la puntuación, como LLM local o modelo en la nube con tu clave.",
          "**Vocabulario y formatos.** Nombres propios, reglas de sustitución y formatos según la aplicación.",
          "**Servidor y complementos.** El motor también funciona como contenedor Docker en el puerto 4649. La [página de autoalojamiento](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx) advierte que no tiene autenticación integrada."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Mantener la tecla y contestar un mensaje de chat con la voz.",
          "Dictar un correo largo y dejar que la limpieza quite las muletillas.",
          "Añadir nombres de productos al vocabulario para que se escriban bien.",
          "Elegir un idioma de salida y activar la traducción."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**No se pega nada.** La guía indica revisar Ajustes → Permisos.",
          "**El pegado automático falla en una app.** Cambia el modo de salida al portapapeles.",
          "**Mantener para hablar no funciona en Linux.** Necesita acceso al dispositivo de entrada; si no, la app usa el modo alternar.",
          "**Creer que Remix funciona en local.** Según la política de privacidad, sus peticiones pasan por OpenRouter.",
          "**Exponer el servidor Docker.** La página de autoalojamiento dice que no tiene autenticación integrada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Adónde va tu audio depende del modelo que elijas.** Según la política de privacidad, los modelos locales lo dejan en tu máquina; el audio enviado a Freestyle Cloud se transcribe y se descarta; con tu propia clave API va de tu dispositivo a ese proveedor.",
          "El asistente es otra cosa. La política indica que sus peticiones pasan por OpenRouter, las conexiones de cuentas por Composio, el alojamiento por Cloudflare, y que notas y conversaciones quedan en tu cuenta hasta que las borres. También afirma que tu contenido no se usa para entrenar modelos."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de escritorio que escriben mucho** y quieren elegir entre transcripción local y en la nube.",
          "**Quien busca dictado y tareas ligeras de agente en una sola app** y acepta la nube para la parte de agente.",
          "**No es la primera opción** si quieres una herramienta sin nube del proveedor ni plan de pago."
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
            App: "[Whispering](/es/power-local-llm/whispering-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Atajo de dictado con modelos locales o el servicio en la nube que elijas"
          },
          {
            App: "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            Plataformas: "macOS, Windows, Linux, iOS",
            "Precio / licencia": "Dictado local gratis, planes de pago; MIT",
            "Diferencia principal": "Añade notas de reuniones al dictado"
          },
          {
            App: "[Hex](/es/power-local-llm/hex-review)",
            Plataformas: "macOS, Windows, Linux, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Pulsar para hablar en el dispositivo, con transcripciones de reuniones opcionales"
          },
          {
            App: "[Vocalinux](/es/power-local-llm/vocalinux-review)",
            Plataformas: "Linux",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Solo para Linux, con varios motores locales"
          }
        ],
        note: "Compara las condiciones actuales en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede Freestyle traducir lo que digo?",
            a: "El README dice que puedes elegir un idioma de salida y activar la traducción. No indica qué modelo la realiza en cada configuración."
          },
          {
            q: "¿Qué permisos necesita en Mac o Linux?",
            a: "Para pegar, macOS requiere el permiso de Accesibilidad. En Linux se usa xdotool o wtype, y mantener para hablar necesita acceso al dispositivo de entrada; si no, la app pasa al modo alternar."
          },
          {
            q: "¿En qué idiomas está la interfaz?",
            a: "El repositorio contiene traducciones en inglés, alemán, español, francés, italiano, japonés y portugués. Es independiente de los idiomas que transcribe un modelo de voz."
          },
          {
            q: "¿Quién está detrás de Freestyle?",
            a: "El sitio no da nombre de empresa ni dirección. Indica matt@freestylevoice.com como contacto, y el archivo LICENSE menciona «Freestyle»."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Freestyle ofrece una vía local real para dictar dentro de una app con licencia MIT que se publica de forma activa, y nombra los proveedores que tratan las peticiones en la nube. Flaquea en la documentación poco clara sobre la cuenta, en una cuota semanal cuyo alcance con modelos locales no se indica y en un asistente que depende de la nube. Si buscas privacidad, prueba primero la configuración local."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Freestyle](https://freestylevoice.com): inicio, precios, descargas, privacidad, condiciones y contacto, leídos el 1 de enero de 2027.",
          "[Repositorio](https://github.com/freestyle-voice/freestyle): README, licencia, documentación y código, leídos el 1 de enero de 2027.",
          "[Versión 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5) del 26 de octubre de 2026.",
          "[Traducciones de la interfaz](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Whispering](/es/power-local-llm/whispering-review): dictado AGPL con modelos locales o en la nube.",
          "[Análisis de OpenWhispr](/es/power-local-llm/openwhispr-review): dictado y notas de reuniones.",
          "[Análisis de Hex](/es/power-local-llm/hex-review): dictado con licencia MIT.",
          "[Análisis de Vocalinux](/es/power-local-llm/vocalinux-review): dictado para Linux.",
          "[Directorio de IA local](/es/directory): más herramientas de IA local."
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
    title: "Freestyle Análise: ditado que se adapta a cada app",
    seoTitle: "Freestyle Análise: ditado que se adapta a cada app",
    intro: "O Freestyle é um app de desktop com licença MIT para macOS, Windows e Linux: segure um atalho, fale e o texto é colado onde está o cursor. A transcrição é feita por um modelo no seu computador ou por um serviço em nuvem. A versão mais recente é a 0.9.5, de 26 de outubro de 2026.",
    metaDescription: "Análise do Freestyle: ditado com licença MIT que adapta o texto ao app em uso, com modelos Whisper no seu computador. Instalação, downloads e planos.",
    twitterDescription: "Análise do Freestyle: segure uma tecla, fale e receba texto adaptado ao app em uso, com modelos locais ou em nuvem.",
    audience: "Quem quer ditar com uma tecla no computador e precisa saber o que roda localmente, o que pede conta e o que o plano gratuito inclui.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle análise",
    targetKeywords: [
      "freestyle análise",
      "freestyle ditado por voz",
      "freestylevoice",
      "freestyle ditado local",
      "ditado por voz linux",
      "app de ditado open source",
      "freestyle precisa de conta"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**O Freestyle ajusta seu ditado ao app em que você está escrevendo, como uma resposta curta de chat ou um e-mail mais longo, segundo o [site](https://freestylevoice.com).** A transcrição é feita por um modelo no seu computador ou por um serviço em nuvem à sua escolha, e o código tem licença MIT.",
    quickAnswerTop: {
      pt: {
        question: "O Freestyle funciona localmente?",
        answer: "Sim, se você escolher um modelo no dispositivo. O ponto forte: o texto pode ser ajustado ao app em que você escreve. Segundo a política de privacidade, com um modelo local como whisper.cpp ou Qwen3 ASR a transcrição roda inteiramente na sua máquina e o áudio nunca chega ao Freestyle. A transcrição na nuvem e o agente embutido funcionam de outro jeito.",
        bullets: [
          "Versão 0.9.5, lançada em 26 de outubro de 2026.",
          "Instaladores para macOS, Windows e Linux.",
          "Plano gratuito e planos pagos; código com licença MIT."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Freestyle?",
        anchor: "what-is-freestyle"
      },
      {
        label: "Download",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Freestyle",
        anchor: "setup"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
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
        label: "Para quem é",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Freestyle é um app de ditado para desktop com limpeza por IA opcional e um espaço de agente."
          },
          {
            type: "plain-terms",
            text: "Você segura uma tecla, fala e as palavras aparecem no programa em que estava digitando; você decide se quem escuta é um modelo no seu computador ou um serviço online."
          }
        ],
        items: [
          "Destaque: segundo o site, texto ajustado ao app em uso, além de vocabulário próprio e regras de substituição.",
          "Manutenção: a versão 0.9.5, de 26 de outubro de 2026, é a mais recente, e a última mudança no branch principal tem a mesma data.",
          "Modelos de voz locais: três tamanhos de Whisper, além de modelos MLX em Macs com Apple Silicon.",
          "Caminhos na nuvem: Freestyle Cloud com login ou sua própria chave de API em outro provedor.",
          "Recursos de agente: o espaço Remix, tarefas agendadas e conexões com contas externas, que usam modelos na nuvem.",
          "Licença: MIT, com o código no GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Freestyle na prática, por isso não avalia precisão nem velocidade. Esta análise se baseia no site oficial, na política de privacidade, na documentação e no repositório, consultados em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Freestyle",
        content: "**Decida primeiro se quer transcrição local ou na nuvem, porque conta, dados e configuração mudam.**",
        items: [
          "Conta: segundo a [política de privacidade](https://freestylevoice.com/privacy), o Freestyle exige uma conta gratuita, enquanto a [tela de configuração no código-fonte](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx) oferece modelos locais ou suas chaves de API com \"No Freestyle account needed\". Confira na primeira abertura se isso importa para você.",
          "Limite conhecido: no [código-fonte](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts), o Windows baixa um programa Whisper pronto, e os outros sistemas compilam o whisper.cpp com CMake se não encontrarem nenhum.",
          "Inconsistência conhecida: a [página de downloads](https://freestylevoice.com/downloads) cita tanto o macOS 13 quanto o macOS 12 como mínimo.",
          "Cuidado: diagnósticos de falhas e desempenho vão para o Sentry; a política diz que dá para desativar nas configurações.",
          "Alternativas: [Whispering](/pt/power-local-llm/whispering-review), [OpenWhispr](/pt/power-local-llm/openwhispr-review) ou [Hex](/pt/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "O que é o Freestyle?",
        content: [
          "**O Freestyle transforma fala em texto em qualquer app de desktop e acrescenta um assistente.** O [README](https://github.com/freestyle-voice/freestyle) descreve um app para voz, escrita e trabalho proativo: ele pode verificar serviços conectados em horários definidos e prepara ações para você aprovar.",
          "A página inicial da documentação destaca o serviço de transcrição na nuvem do próprio fornecedor, enquanto o site também divulga modelos no dispositivo. O projeto anuncia apps para iOS e Android; ainda não há versão oferecida."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download",
        content: [
          "**O Freestyle é baixado de graça no site, com planos pagos para uso mais intenso dos recursos hospedados.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[Página de download](https://freestylevoice.com/downloads): .dmg (universal) ou .zip para Apple Silicon"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Página de download](https://freestylevoice.com/downloads): instalador .exe, Windows 10 (1809) ou posterior"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Página de download](https://freestylevoice.com/downloads): .deb, ou AppImage nas [releases do GitHub](https://github.com/freestyle-voice/freestyle/releases/latest); glibc 2.31 ou posterior, X11 ou Wayland"
          },
          {
            "Opção": "Planos",
            "Como obter": "[Preços](https://freestylevoice.com/pricing): Free $0 com 3.000 palavras ditadas e 50 interações Remix por semana; Pro $9 por mês no plano anual ou $12 mensais; Max $20 por mês, anunciado como em breve. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "Opção": "Site",
            "Como obter": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy), atualizada em 16 de agosto de 2026"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle), MIT"
          }
        ],
        note: "Versão 0.9.5, lançada em 26 de outubro de 2026 segundo o GitHub. Não encontramos indicação sobre o limite semanal de palavras valer também para modelos locais."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Freestyle",
        content: [
          "**Conforme o [guia do usuário](https://docs.freestylevoice.com/user-guide) e a tela de configuração do app.**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema na [página de downloads](https://freestylevoice.com/downloads) e abra o app.",
          "Escolha a transcrição: modelo local, sua chave de API ou login do Freestyle para a nuvem do desenvolvedor.",
          "Para um modelo local, baixe-o e aguarde ficar pronto.",
          "No macOS, conceda a permissão de Acessibilidade para que o texto possa ser colado.",
          "Defina o atalho (Fn por padrão no macOS, Ctrl+Alt+Espaço no Windows e no Linux) e escolha segurar ou alternar.",
          "Escolha entre colar o texto no app ou copiá-lo para a área de transferência."
        ]
      },
      hardware: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**Os requisitos dependem do sistema e do modelo de voz escolhido.**"
        ],
        items: [
          "Windows 10 (1809) ou superior.",
          "Linux com glibc 2.31 ou superior, em X11 ou Wayland.",
          "macOS: a [página de downloads](https://freestylevoice.com/downloads) cita tanto 12 quanto 13 como mínimo; modelos MLX exigem Apple Silicon.",
          "Os modelos Whisper são listados com cerca de 1, 2 ou 6 GB de RAM."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O ditado pode rodar no seu computador; os recursos de assistente usam modelos em nuvem.**"
        ],
        items: [
          "**Modelos no dispositivo.** Downloads do Whisper de cerca de 57 MB, 181 MB ou 1,6 GB, indicados com cerca de 1, 2 e 6 GB de RAM. Qwen3 ASR, SenseVoice e Parakeet rodam via MLX, só em Apple Silicon.",
          "**Limpeza.** Um modelo de linguagem opcional remove vícios de fala e corrige a pontuação, como LLM local ou modelo na nuvem com sua chave."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estes pontos vêm do site, da documentação e do código-fonte do projeto.**"
        ],
        items: [
          "**Ditado por atalho.** Segurar ou alternar; o padrão é a tecla Fn no macOS e Ctrl+Alt+Espaço no Windows e no Linux. O texto é colado ou copiado para a área de transferência.",
          "**Limpeza.** Um modelo de linguagem opcional remove vícios de fala e corrige a pontuação, como LLM local ou modelo na nuvem com sua chave.",
          "**Vocabulário e formatos.** Nomes próprios, regras de substituição e formatos por aplicativo.",
          "**Servidor e plugins.** O backend também roda como contêiner Docker na porta 4649. A [página de auto-hospedagem](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx) avisa que não há autenticação embutida."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Segurar a tecla e responder a uma mensagem por voz.",
          "Ditar um e-mail mais longo e deixar a limpeza tirar os vícios de fala.",
          "Adicionar nomes de produtos ao vocabulário para saírem escritos certo.",
          "Escolher um idioma de saída e ativar a tradução."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Nada é colado.** O guia manda verificar Ajustes → Permissões.",
          "**A colagem automática falha em um app.** Mude o modo de saída para a área de transferência.",
          "**Segurar para falar não funciona no Linux.** É preciso acesso ao dispositivo de entrada; senão o app usa o modo alternar.",
          "**Achar que o Remix roda localmente.** Segundo a política de privacidade, os pedidos passam pela OpenRouter.",
          "**Expor o servidor Docker.** A página de auto-hospedagem diz que ele não tem autenticação embutida."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Para onde vai o seu áudio depende do modelo escolhido.** Segundo a política de privacidade, modelos locais o mantêm na sua máquina; áudio enviado ao Freestyle Cloud é transcrito e descartado; com chave própria, ele vai do seu dispositivo direto ao provedor.",
          "Com o assistente é diferente. A política diz que os pedidos ao modelo passam pelo OpenRouter, as conexões de contas pelo Composio, a hospedagem pelo Cloudflare, e que notas e conversas ficam na sua conta até você apagar. Também afirma que seu conteúdo não é usado para treinar modelos."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Quem escreve muito no computador** e quer escolher entre transcrição local e na nuvem.",
          "**Quem quer ditado e tarefas leves de agente em um só app** e aceita nuvem na parte do agente.",
          "**Não é a primeira escolha** se você busca uma ferramenta sem nuvem do fornecedor e sem plano pago."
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
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Whispering](/pt/power-local-llm/whispering-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Atalho de ditado com modelos locais ou o serviço na nuvem que você escolher"
          },
          {
            App: "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            Plataformas: "macOS, Windows, Linux, iOS",
            "Preço / licença": "Ditado local grátis, planos pagos; MIT",
            "Principal diferença": "Acrescenta notas de reunião ao ditado"
          },
          {
            App: "[Hex](/pt/power-local-llm/hex-review)",
            Plataformas: "macOS, Windows, Linux, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Apertar para falar no dispositivo, com transcrição de reuniões opcional"
          },
          {
            App: "[Vocalinux](/pt/power-local-llm/vocalinux-review)",
            Plataformas: "Linux",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Somente Linux, com vários motores locais"
          }
        ],
        note: "Compare as condições atuais na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Freestyle traduz o que eu falo?",
            a: "O README diz que dá para escolher um idioma de saída e ativar a tradução. Não informa qual modelo faz isso em cada configuração."
          },
          {
            q: "Que permissões ele pede no Mac ou no Linux?",
            a: "Para colar, o macOS exige a permissão de Acessibilidade. No Linux são usados xdotool ou wtype, e segurar para falar precisa de acesso ao dispositivo de entrada; sem isso o app passa para o modo de alternar."
          },
          {
            q: "Em quais idiomas está a interface?",
            a: "O repositório tem traduções em inglês, alemão, espanhol, francês, italiano, japonês e português. Isso é separado dos idiomas que um modelo de voz transcreve."
          },
          {
            q: "Quem faz o Freestyle?",
            a: "O site não informa razão social nem endereço. Indica matt@freestylevoice.com como contato, e o arquivo LICENSE cita “Freestyle”."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Freestyle oferece um caminho local de verdade para ditar em um app com licença MIT que segue recebendo versões, e informa quais empresas tratam os pedidos na nuvem. Os pontos fracos são a documentação confusa sobre a conta, uma cota semanal sem indicação de alcance para modelos locais e um assistente dependente da nuvem. Se a privacidade é o motivo, comece pela configuração local."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Freestyle](https://freestylevoice.com): início, preços, downloads, privacidade, termos e contato, lidos em 1º de janeiro de 2027.",
          "[Repositório](https://github.com/freestyle-voice/freestyle): README, licença, documentação e código, lidos em 1º de janeiro de 2027.",
          "[Versão 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5), de 26 de outubro de 2026.",
          "[Traduções da interface](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Whispering](/pt/power-local-llm/whispering-review): ditado AGPL com modelos locais ou na nuvem.",
          "[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review): ditado e notas de reunião.",
          "[Análise do Hex](/pt/power-local-llm/hex-review): ditado com licença MIT.",
          "[Análise do Vocalinux](/pt/power-local-llm/vocalinux-review): ditado no Linux.",
          "[Diretório de IA local](/pt/directory): mais ferramentas de IA local."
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
    title: "Freestyleレビュー：使うアプリに合う音声入力",
    seoTitle: "Freestyleレビュー：使うアプリに合う音声入力",
    intro: "FreestyleはmacOS、Windows、Linux向けのMITライセンスのデスクトップアプリです。ホットキーを押しながら話すと、カーソル位置に文章が貼り付けられます。文字起こしはパソコン上のモデルかクラウドサービスが行います。最新版は2026年10月26日の0.9.5です。",
    metaDescription: "Freestyleレビュー。入力中のアプリに合わせて文章を整えるMITライセンスの音声入力アプリ。パソコン上のWhisperモデルに対応。導入手順、ダウンロード、料金プランを紹介。",
    twitterDescription: "Freestyleレビュー：キーを押して話すと、使っているアプリに合った文章になります。ローカルかクラウドを選べます。",
    audience: "PCでホットキー音声入力を使いたく、何が手元で動き、何にアカウントが要るのか、無料プランに何が含まれるのかを知りたい方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle レビュー",
    targetKeywords: [
      "Freestyle レビュー",
      "Freestyle 音声入力",
      "freestylevoice",
      "Freestyle ローカル",
      "Linux 音声入力",
      "オープンソース 音声入力アプリ",
      "Freestyle アカウント"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyleは、チャットの短い返信や長めのメールなど、入力中のアプリに合わせて音声入力の文章を整えます（[公式サイト](https://freestylevoice.com)による）。** 文字起こしはパソコン上のモデルか選んだクラウドサービスで行い、コードはMITライセンスです。",
    quickAnswerTop: {
      ja: {
        question: "Freestyleはローカルで動きますか?",
        answer: "端末上のモデルを選べば動きます。強みは、入力中のアプリに合わせて文章を整えられる点です。プライバシーポリシーによると、whisper.cppやQwen3 ASRなどのローカルモデルでは文字起こしがすべて手元で実行され、音声はFreestyleに届きません。クラウド文字起こしと内蔵エージェントは別の仕組みです。",
        bullets: [
          "バージョン0.9.5、2026年10月26日公開。",
          "macOS、Windows、Linux向けのインストーラーあり。",
          "無料プランと有料プランがあり、コードはMITライセンス。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "結論",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "Freestyleとは",
        anchor: "what-is-freestyle"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Freestyleの導入手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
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
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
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
        label: "代替アプリとの比較",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Freestyleは、任意のAI整形とエージェント作業欄を備えたデスクトップ向け音声入力アプリです。"
          },
          {
            type: "plain-terms",
            text: "キーを押しながら話すと、入力中のアプリに文章が現れます。聞き取りを手元のモデルに任せるかオンラインサービスに任せるかは、自分で選べます。"
          }
        ],
        items: [
          "強み：公式サイトによると、使っているアプリに合わせた文章、独自の語彙と置換ルール。",
          "更新状況:最新版は2026年10月26日の0.9.5で、メインブランチの最終変更も同じ日です。",
          "ローカル音声モデル:Whisperの3サイズに加え、Apple Silicon搭載MacではMLXモデルも利用できます。",
          "クラウド利用:サインインするFreestyle Cloudか、他社のAPIキーを使います。",
          "エージェント機能:Remixという作業欄、定期タスク、外部アカウント連携があり、クラウドのモデルを使います。",
          "ライセンス:MIT。ソースコードはGitHubで公開されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはFreestyleを実機で試していないため、精度と速度は評価していません。このレビューは公式サイト、プライバシーポリシー、ドキュメント、リポジトリ（2027年1月1日確認）に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Freestyleをインストールする前に",
        content: "**アカウント、データの流れ、設定手順が変わるため、ローカルかクラウドかを先に決めてください。**",
        items: [
          "アカウント：[プライバシーポリシー](https://freestylevoice.com/privacy)は無料アカウントが必要としていますが、[ソースコードの初期設定画面](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx)はローカルモデルや自分のAPIキーを「No Freestyle account needed」として提示しています。気になる場合は初回起動時に確認してください。",
          "既知の制限:[ソースコード](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts)では、WindowsはビルドずみのWhisperをダウンロードし、他のOSは見つからない場合にCMakeでwhisper.cppをビルドします。",
          "表記の揺れ:[ダウンロードページ](https://freestylevoice.com/downloads)は最低バージョンとしてmacOS 13と12の両方を記載しています。",
          "注意:クラッシュと性能の診断情報はSentryに送られます。ポリシーによると設定でオフにできます。",
          "代替:[Whispering](/ja/power-local-llm/whispering-review)、[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[Hex](/ja/power-local-llm/hex-review)。"
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "Freestyleとは",
        content: [
          "**Freestyleは、どのデスクトップアプリでも音声を文章にし、さらにアシスタント機能を加えたアプリです。**[README](https://github.com/freestyle-voice/freestyle)は、音声、執筆、先回りした作業のためのアプリと説明しています。連携サービスを定期的に確認し、実行前に承認を求める操作案を用意します。",
          "ドキュメントのトップは自社のクラウド文字起こしを前面に出し、サイトは端末上のモデルも紹介しています。iOSとAndroid版は予定されていると案内されていますが、まだ提供されていません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Freestyleは公式サイトから無料でダウンロードでき、ホスト型機能を多く使う人向けに有料プランがあります。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手方法": "[ダウンロードページ](https://freestylevoice.com/downloads):.dmg(ユニバーサル)またはApple Silicon用.zip"
          },
          {
            "項目": "Windows",
            "入手方法": "[ダウンロードページ](https://freestylevoice.com/downloads):.exeインストーラー、Windows 10(1809)以降"
          },
          {
            "項目": "Linux",
            "入手方法": "[ダウンロードページ](https://freestylevoice.com/downloads):.deb、または[GitHub Releases](https://github.com/freestyle-voice/freestyle/releases/latest)のAppImage。glibc 2.31以降、X11かWayland"
          },
          {
            "項目": "料金",
            "入手方法": "[料金ページ](https://freestylevoice.com/pricing):Freeは$0で週3,000語の音声入力とRemix 50回。Proは年払いで月$9、月払いで$12。Maxは月$20で近日提供予定。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy)、2026年8月16日更新"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle)、MIT"
          }
        ],
        note: "バージョン0.9.5は、GitHubによると2026年10月26日公開です。無料プランの週間語数制限がローカルモデルにも適用されるかは、記載を見つけられませんでした。"
      },
      setup: {
        id: "setup",
        title: "Freestyleの導入手順",
        content: [
          "**[ユーザーガイド](https://docs.freestylevoice.com/user-guide)とアプリの初期設定画面に基づきます。**"
        ],
        numberedItems: [
          "[ダウンロードページ](https://freestylevoice.com/downloads)からOSに合うインストーラーを入手し、アプリを起動します。",
          "文字起こし方法を選びます。ローカルモデル、自分のAPIキー、または開発元クラウド用のFreestyleログイン。",
          "ローカルモデルはダウンロードし、準備が終わるまで待ちます。",
          "macOSでは貼り付けのためにアクセシビリティ権限を許可します。",
          "ホットキー（既定はmacOSがFn、WindowsとLinuxがCtrl+Alt+Space）を設定し、長押しか切り替えを選びます。",
          "文章をアプリに貼り付けるか、クリップボードにコピーするかを選びます。"
        ]
      },
      hardware: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**要件はOSと選ぶ音声モデルによって変わります。**"
        ],
        items: [
          "Windows 10（1809）以降。",
          "glibc 2.31以降のLinux（X11またはWayland）。",
          "macOS：[ダウンロードページ](https://freestylevoice.com/downloads)は最低要件として12と13の両方を記載しています。MLXモデルはApple Siliconが必要です。",
          "Whisperモデルの目安RAMは約1、2、6GBです。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**音声入力はパソコン上で実行できますが、アシスタント機能はクラウドモデルを使います。**"
        ],
        items: [
          "**端末上のモデル。**Whisperは約57 MB、181 MB、1.6 GBの3種で、RAMの目安は約1、2、6 GBです。Qwen3 ASR、SenseVoice、ParakeetはMLX経由でApple Siliconのみ対応します。",
          "**整形。**任意の言語モデルが言いよどみを除き、句読点を整えます。ローカルLLMか、自分のキーを使うクラウドモデルを選べます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はプロジェクトの公式サイト、ドキュメント、ソースコードに基づきます。**"
        ],
        items: [
          "**ホットキー入力。**押している間だけ、または切り替え式。初期設定はmacOSがFnキー、WindowsとLinuxがCtrl+Alt+Spaceです。貼り付けかクリップボードへのコピーを選べます。",
          "**整形。**任意の言語モデルが言いよどみを除き、句読点を整えます。ローカルLLMか、自分のキーを使うクラウドモデルを選べます。",
          "**語彙と形式。**固有名詞の登録、置換ルール、アプリごとの出力形式。",
          "**サーバーとプラグイン。**バックエンドはDockerコンテナとしてポート4649でも動きます。[セルフホストの説明](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx)は認証機能がないと警告しています。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "キーを押しながら、チャットに声で返信する。",
          "長めのメールを口述し、整形機能で言いよどみを取り除く。",
          "製品名を語彙に登録して、正しい表記で出力する。",
          "出力言語を選び、翻訳をオンにする。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**何も貼り付けられない。**ガイドは設定→権限の確認を案内しています。",
          "**特定のアプリで自動貼り付けがうまくいかない。**出力モードをクリップボードへのコピーに切り替えます。",
          "**Linuxで長押し入力ができない。**入力デバイスへのアクセスが必要で、ない場合は切り替えモードになります。",
          "**Remixがローカルで動くと思い込む。**プライバシーポリシーによるとリクエストはOpenRouterを経由します。",
          "**Dockerサーバーを公開する。**セルフホストの説明ページによると認証機能は内蔵されていません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**音声の行き先は選ぶモデルで変わります。**プライバシーポリシーによると、ローカルモデルでは音声は手元に残り、Freestyle Cloudに送った音声は文字起こし後に破棄され、自分のAPIキーを使う場合は端末からその事業者へ送られます。",
          "アシスタント機能は事情が異なります。モデルへの依頼はOpenRouter経由、アカウント連携はComposio、ホスティングはCloudflareで、メモと会話は削除するまでアカウントに保存されるとされています。内容をモデル学習に使わないとも記しています。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**PCで文章を多く書き**、ローカルとクラウドの文字起こしを選びたい人。",
          "**音声入力と軽いエージェント作業を1つのアプリで済ませたく**、エージェント部分のクラウド処理を受け入れる人。",
          "**提供元のクラウドや有料プランがないツールを探している場合**は、第一候補ではありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替アプリとの比較",
        columns: [
          "アプリ",
          "対応OS",
          "価格/ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Whispering](/ja/power-local-llm/whispering-review)",
            "対応OS": "macOS、Windows、Linux",
            "価格/ライセンス": "無料、AGPL-3.0",
            "主な違い": "ショートカット音声入力で、ローカルモデルか好みのクラウドを選択"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応OS": "macOS、Windows、Linux、iOS",
            "価格/ライセンス": "ローカル音声入力は無料、有料プランあり。MIT",
            "主な違い": "音声入力に会議メモを追加"
          },
          {
            "アプリ": "[Hex](/ja/power-local-llm/hex-review)",
            "対応OS": "macOS、Windows、Linux、iOS、Android",
            "価格/ライセンス": "無料、MIT",
            "主な違い": "端末上のプッシュ・トゥ・トーク。会議の文字起こしも任意で利用可"
          },
          {
            "アプリ": "[Vocalinux](/ja/power-local-llm/vocalinux-review)",
            "対応OS": "Linux",
            "価格/ライセンス": "無料、AGPL-3.0",
            "主な違い": "Linux専用で複数のローカルエンジンに対応"
          }
        ],
        note: "各アプリのページで最新の条件を比べてください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "日本語の画面で使えますか?",
            a: "リポジトリには英語、ドイツ語、スペイン語、フランス語、イタリア語、日本語、ポルトガル語の画面翻訳があります。音声モデルが聞き取れる言語とは別の話です。"
          },
          {
            q: "話した内容を翻訳できますか?",
            a: "READMEによると、出力言語を1つ選んで翻訳をオンにできます。構成ごとにどのモデルが翻訳するかは書かれていません。"
          },
          {
            q: "MacやLinuxではどの権限が必要ですか?",
            a: "macOSでの貼り付けにはアクセシビリティの許可が必要です。Linuxはxdotoolかwtypeを使い、押している間の入力には入力デバイスへのアクセスが必要で、できない場合は切り替え式になります。"
          },
          {
            q: "開発元はどこですか?",
            a: "サイトに会社名や住所の記載はありません。連絡先はmatt@freestylevoice.comで、LICENSEには「Freestyle」と記されています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "Freestyleは、継続的にリリースされているMITライセンスのアプリ内で、音声入力を実際にローカル処理できる経路を備え、クラウド処理を担う事業者名も示しています。一方、アカウント要否の説明が食い違い、週間上限がローカルに及ぶかは不明で、アシスタントはクラウドに依存します。プライバシー目的ならまずローカル設定を試すのがよいでしょう。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Freestyle公式サイト](https://freestylevoice.com):トップ、料金、ダウンロード、プライバシー、規約、問い合わせ。2027年1月1日確認。",
          "[リポジトリ](https://github.com/freestyle-voice/freestyle):README、ライセンス、ドキュメント、ソースコード。2027年1月1日確認。",
          "[リリース0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5)、2026年10月26日。",
          "[画面翻訳ファイル](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Whisperingレビュー](/ja/power-local-llm/whispering-review):ローカルとクラウドに対応するAGPLの音声入力。",
          "[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review):音声入力と会議メモ。",
          "[Hexレビュー](/ja/power-local-llm/hex-review):MITライセンスの音声入力。",
          "[Vocalinuxレビュー](/ja/power-local-llm/vocalinux-review):Linux向け音声入力。",
          "[ローカルAIディレクトリ](/ja/directory):ほかのローカルAIツール。"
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
    title: "Freestyle 评测：随应用调整文风的听写工具",
    seoTitle: "Freestyle 评测：随应用调整文风的听写工具",
    intro: "Freestyle 是面向 macOS、Windows 和 Linux 的 MIT 许可桌面应用：按住快捷键说话，文字就粘贴到光标处。转写可由本机模型或云服务完成。最新版本是 2026 年 10 月 26 日的 0.9.5。",
    metaDescription: "Freestyle 评测：MIT 许可的听写应用，会根据当前应用整理文字，支持在本机运行 Whisper 模型，也可使用云端服务。本文介绍安装步骤、下载方式、系统要求与收费方案。",
    twitterDescription: "Freestyle 评测：按住快捷键说话，得到适合当前应用的文字，可选本地或云端语音模型。",
    audience: "适合想在电脑上按键说话输入文字，并希望弄清哪些功能在本机运行、哪些需要账号、免费套餐包含什么的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle 点评",
    targetKeywords: [
      "Freestyle 点评",
      "Freestyle 语音输入",
      "freestylevoice",
      "Freestyle 本地转写",
      "Linux 语音输入",
      "开源听写软件",
      "Freestyle 账号"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyle 会根据你正在使用的应用整理听写内容，例如简短的聊天回复或较长的邮件（据其[官网](https://freestylevoice.com)）。** 转写可由本机模型或你选择的云服务完成，代码采用 MIT 许可。",
    quickAnswerTop: {
      zh: {
        question: "Freestyle 能在本地运行吗?",
        answer: "可以，只要选择设备端模型。它的长处是可以按你正在使用的应用来整理文字。隐私政策称，使用 whisper.cpp 或 Qwen3 ASR 等本地模型时，转写完全在你的电脑上进行，音频不会传给 Freestyle。云端转写和内置智能体的方式不同。",
        bullets: [
          "版本 0.9.5,于 2026年10月26日发布。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "有免费与付费套餐，代码采用 MIT 许可证。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Freestyle 是什么",
        anchor: "what-is-freestyle"
      },
      {
        label: "下载方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Freestyle",
        anchor: "setup"
      },
      {
        label: "运行要求",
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
        label: "参考来源",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Freestyle 是一款带可选 AI 润色和智能体工作区的桌面语音输入应用。"
          },
          {
            type: "plain-terms",
            text: "按住一个键说话，文字就出现在你正在输入的程序里;由本机模型还是在线服务来听写，由你决定。"
          }
        ],
        items: [
          "亮点：据官网，文字随当前应用调整，还支持自定义词汇和替换规则。",
          "维护情况:最新版本是 2026年10月26日的 0.9.5,主分支最后一次改动也在同一天。",
          "本地语音模型:三种大小的 Whisper,Apple Silicon Mac 还可用 MLX 模型。",
          "云端方式:登录使用 Freestyle Cloud,或填入其他服务商的 API 密钥。",
          "智能体功能:Remix 工作区、定时任务和外部账号连接，使用云端模型。",
          "许可证:MIT,代码在 GitHub 上公开。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Freestyle 做过上手实测，因此不评价准确率和速度。本评测依据官方网站、隐私政策、文档和代码仓库（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Freestyle 之前",
        content: "**先决定用本地还是云端转写，因为账号、数据流向和设置步骤都不同。**",
        items: [
          "账号：[隐私政策](https://freestylevoice.com/privacy)称使用 Freestyle 需要免费账号，而[源码中的初始设置界面](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx)提供本地模型或自有 API 密钥，并注明“No Freestyle account needed”。如果在意这一点，请在首次启动时确认。",
          "已知限制:按[源代码](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts),Windows 会下载编译好的 Whisper 程序，其他系统在找不到时用 CMake 编译 whisper.cpp。",
          "已知矛盾:[下载页面](https://freestylevoice.com/downloads)同时把 macOS 13 和 macOS 12 写作最低版本。",
          "需要留意:崩溃与性能诊断会发送给 Sentry;隐私政策称可在设置中关闭。",
          "替代方案:[Whispering](/zh/power-local-llm/whispering-review)、[OpenWhispr](/zh/power-local-llm/openwhispr-review) 或 [Hex](/zh/power-local-llm/hex-review)。"
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "Freestyle 是什么",
        content: [
          "**Freestyle 能在任意桌面应用中把语音变成文字，并附带一个助手。**[README](https://github.com/freestyle-voice/freestyle) 称它面向语音、写作和主动式工作:可以按计划检查已连接的服务，并准备好待你批准的操作。",
          "文档首页主推厂商自己的云端转写服务，官网同时宣传设备端模型。项目称 iOS 和 Android 版本即将推出，目前尚未提供。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "下载方式",
        content: [
          "**Freestyle 可从官网免费下载;大量使用托管功能的用户可选付费套餐。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "[下载页面](https://freestylevoice.com/downloads):.dmg(通用版)或 Apple Silicon 的 .zip"
          },
          {
            "项目": "Windows",
            "获取方式": "[下载页面](https://freestylevoice.com/downloads):.exe 安装程序,Windows 10(1809)及以上"
          },
          {
            "项目": "Linux",
            "获取方式": "[下载页面](https://freestylevoice.com/downloads):.deb,或 [GitHub Releases](https://github.com/freestyle-voice/freestyle/releases/latest) 中的 AppImage;需 glibc 2.31 及以上,X11 或 Wayland"
          },
          {
            "项目": "套餐",
            "获取方式": "[价格页面](https://freestylevoice.com/pricing):Free 为 $0,每周 3,000 个听写单词和 50 次 Remix;Pro 按年付每月 $9,按月付 $12;Max 每月 $20,标注为即将推出"
          },
          {
            "项目": "官网",
            "获取方式": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy),更新于 2026年8月16日"
          },
          {
            "项目": "源代码",
            "获取方式": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle),MIT"
          }
        ],
        note: "版本 0.9.5,据 GitHub 于 2026年10月26日发布。免费套餐的每周字数上限是否也适用于本地模型，我们没有找到说明。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Freestyle",
        content: [
          "**依据[用户指南](https://docs.freestylevoice.com/user-guide)和应用的初始设置界面。**"
        ],
        numberedItems: [
          "从[下载页](https://freestylevoice.com/downloads)获取对应系统的安装包并启动应用。",
          "选择转写方式：本地模型、自有 API 密钥，或登录 Freestyle 使用开发者的云服务。",
          "若用本地模型，下载后等待就绪。",
          "在 macOS 上授予辅助功能权限，以便粘贴文字。",
          "设置快捷键（macOS 默认 Fn，Windows 和 Linux 默认 Ctrl+Alt+Space），选择按住或切换模式。",
          "选择把文字粘贴到应用，还是复制到剪贴板。"
        ]
      },
      hardware: {
        id: "requirements",
        title: "运行要求",
        content: [
          "**要求取决于操作系统和所选语音模型。**"
        ],
        items: [
          "Windows 10（1809）或更高版本。",
          "glibc 2.31 或更高的 Linux，支持 X11 或 Wayland。",
          "macOS：[下载页](https://freestylevoice.com/downloads)同时写有 12 和 13 两个最低版本；MLX 模型需要 Apple Silicon。",
          "Whisper 模型标注的内存约为 1、2 或 6 GB。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**听写可以在本机运行；助手类功能使用云端模型。**"
        ],
        items: [
          "**设备端模型。**Whisper 下载约 57 MB、181 MB 或 1.6 GB,标注内存约 1、2、6 GB。Qwen3 ASR、SenseVoice 和 Parakeet 通过 MLX 运行，仅限 Apple Silicon。",
          "**润色。**可选的语言模型去掉口头语并修正标点，可用本地 LLM,或自带密钥的云端模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下内容来自项目官网、文档和源代码。**"
        ],
        items: [
          "**快捷键听写。**按住说话或切换模式;默认键在 macOS 上是 Fn,在 Windows 和 Linux 上是 Ctrl+Alt+Space。结果可粘贴或复制到剪贴板。",
          "**润色。**可选的语言模型去掉口头语并修正标点，可用本地 LLM,或自带密钥的云端模型。",
          "**词汇与格式。**自定义名称、替换规则和按应用区分的输出格式。",
          "**服务器与插件。**后端也可作为 Docker 容器在 4649 端口运行。[自托管说明](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx)提醒它没有内置身份验证。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "按住按键，用语音回复聊天消息。",
          "口述一封较长的邮件，让整理功能去掉语气词。",
          "把产品名称加入词汇表，保证拼写一致。",
          "选择输出语言并开启翻译。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没有任何文字粘贴出来。**指南建议检查“设置 → 权限”。",
          "**某个应用中自动粘贴异常。**把输出模式改为复制到剪贴板。",
          "**Linux 上无法按住说话。**需要访问输入设备，否则应用改用切换模式。",
          "**以为 Remix 在本地运行。**隐私政策称其模型请求经由 OpenRouter。",
          "**把 Docker 服务器暴露到外网。**自托管页面说明它没有内置身份验证。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**音频去哪里取决于你选的模型。**据隐私政策，本地模型让音频留在电脑上;发给 Freestyle Cloud 的音频转写后即丢弃;使用自己的 API 密钥时，音频从你的设备发往该服务商。",
          "助手部分则不同。政策称其模型请求经由 OpenRouter,账号连接由 Composio 处理，托管在 Cloudflare,笔记和对话保存在账号中直到你删除，并称用户内容不会用于训练模型。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**经常在电脑上打字**,希望在本地与云端转写之间自由选择的人。",
          "**想用一个应用完成听写和轻量智能体任务**,并接受智能体部分走云端的人。",
          "**如果你要找完全没有厂商云服务和付费档的工具**,它不是首选。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Whispering](/zh/power-local-llm/whispering-review)",
            "平台": "macOS、Windows、Linux",
            "价格/许可证": "免费,AGPL-3.0",
            "主要区别": "快捷键听写，可选本地模型或云服务"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "macOS、Windows、Linux、iOS",
            "价格/许可证": "本地听写免费，另有付费套餐;MIT",
            "主要区别": "在听写之外加入会议笔记"
          },
          {
            "应用": "[Hex](/zh/power-local-llm/hex-review)",
            "平台": "macOS、Windows、Linux、iOS、Android",
            "价格/许可证": "免费,MIT",
            "主要区别": "设备端按键说话，可选会议转写"
          },
          {
            "应用": "[Vocalinux](/zh/power-local-llm/vocalinux-review)",
            "平台": "Linux",
            "价格/许可证": "免费,AGPL-3.0",
            "主要区别": "仅支持 Linux,提供多种本地引擎"
          }
        ],
        note: "请在各应用自己的页面比较当前条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Freestyle 能翻译我说的话吗?",
            a: "README 称可以选择一种输出语言并开启翻译，但没有说明各种配置下由哪个模型完成。"
          },
          {
            q: "在 Mac 或 Linux 上需要哪些权限?",
            a: "macOS 上粘贴需要辅助功能权限。Linux 用 xdotool 或 wtype 粘贴，按住说话需要访问输入设备，否则会改用切换模式。"
          },
          {
            q: "界面支持哪些语言?",
            a: "仓库中有英语、德语、西班牙语、法语、意大利语、日语和葡萄牙语的界面翻译，没有中文。这与语音模型能转写的语言是两回事。"
          },
          {
            q: "Freestyle 由谁开发?",
            a: "官网没有给出公司名称或地址，联系邮箱为 matt@freestylevoice.com,LICENSE 文件署名“Freestyle”。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Freestyle 在一款持续发版的 MIT 应用中提供了真正的本地听写路径，也写明了处理云端请求的服务商。短板是账号要求的说法自相矛盾、每周额度是否涵盖本地模型没有交代，以及助手依赖云服务。如果你看重隐私，建议先试本地设置。"
      },
      sources: {
        id: "sources",
        title: "参考来源",
        items: [
          "[Freestyle 官网](https://freestylevoice.com):首页、价格、下载、隐私政策、条款与联系页面，查阅于 2027 年 1 月 1 日。",
          "[代码仓库](https://github.com/freestyle-voice/freestyle):README、许可证、文档与源文件，查阅于 2027 年 1 月 1 日。",
          "[0.9.5 版本](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5),2026年10月26日。",
          "[界面翻译文件](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Whispering 点评](/zh/power-local-llm/whispering-review):支持本地或云端模型的 AGPL 听写工具。",
          "[OpenWhispr 点评](/zh/power-local-llm/openwhispr-review):听写与会议笔记。",
          "[Hex 点评](/zh/power-local-llm/hex-review):MIT 许可的按键听写。",
          "[Vocalinux 点评](/zh/power-local-llm/vocalinux-review):Linux 听写工具。",
          "[本地 AI 目录](/zh/directory):更多本地 AI 工具。"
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
    title: "مراجعة Freestyle: إملاء صوتي يتكيّف مع كل تطبيق",
    seoTitle: "مراجعة Freestyle: إملاء صوتي يتكيّف مع كل تطبيق",
    intro: "Freestyle تطبيق سطح مكتب برخصة MIT لأنظمة macOS وWindows وLinux: اضغط اختصارًا وتحدّث فيُلصق النص حيث المؤشر. يتولى التفريغ نموذج على حاسوبك أو خدمة سحابية. أحدث إصدار هو 0.9.5 بتاريخ 26 أكتوبر 2026.",
    metaDescription: "مراجعة Freestyle: إملاء برخصة MIT يضبط النص حسب التطبيق الذي تكتب فيه، مع نماذج Whisper على حاسوبك. طريقة الإعداد والتنزيلات ومتطلبات التشغيل والخطط.",
    twitterDescription: "مراجعة Freestyle: اضغط مفتاحًا وتحدّث لتحصل على نص يناسب التطبيق المستخدم، بنماذج محلية أو سحابية.",
    audience: "لمن يريد الإملاء بمفتاح اختصار على الحاسوب ويحتاج إلى معرفة ما يعمل محليًا وما يتطلب حسابًا وما تشمله الخطة المجانية.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Freestyle",
    targetKeywords: [
      "مراجعة Freestyle",
      "Freestyle إملاء صوتي",
      "freestylevoice",
      "Freestyle إملاء محلي",
      "إملاء صوتي على Linux",
      "تطبيق إملاء مفتوح المصدر",
      "هل يتطلب Freestyle حسابًا"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**يضبط Freestyle ما تمليه حسب التطبيق الذي تكتب فيه، مثل رد محادثة قصير أو رسالة بريد أطول، بحسب [الموقع](https://freestylevoice.com).** ويتولى التفريغ نموذج على حاسوبك أو خدمة سحابية تختارها، والشفرة برخصة MIT.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Freestyle محليًا؟",
        answer: "نعم إذا اخترت نموذجًا على الجهاز. ونقطة قوته أن النص يمكن ضبطه حسب التطبيق الذي تكتب فيه. تقول سياسة الخصوصية إن التفريغ بنموذج محلي مثل whisper.cpp أو Qwen3 ASR يجري كله على جهازك ولا يصل الصوت إلى Freestyle. أما التفريغ السحابي والوكيل المدمج فيعملان بطريقة مختلفة.",
        bullets: [
          "الإصدار 0.9.5 الصادر في 26 أكتوبر 2026.",
          "حزم تثبيت لأنظمة macOS وWindows وLinux.",
          "خطة مجانية وخطط مدفوعة، والشيفرة برخصة MIT."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Freestyle؟",
        anchor: "what-is-freestyle"
      },
      {
        label: "الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Freestyle",
        anchor: "setup"
      },
      {
        label: "ما تحتاج إليه",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ما الذي يفعله",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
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
        label: "أسئلة شائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Freestyle تطبيق إملاء لسطح المكتب مع تنقيح اختياري بالذكاء الاصطناعي ومساحة عمل للوكيل."
          },
          {
            type: "plain-terms",
            text: "تضغط على مفتاح وتتحدث فتظهر الكلمات في البرنامج الذي كنت تكتب فيه، وأنت من يقرر هل يستمع نموذج على حاسوبك أم خدمة على الإنترنت."
          }
        ],
        items: [
          "الميزة الأبرز: بحسب الموقع، نص يناسب التطبيق المستخدم، إضافة إلى مفرداتك وقواعد الاستبدال.",
          "الصيانة: أحدث إصدار هو 0.9.5 بتاريخ 26 أكتوبر 2026، وآخر تغيير في الفرع الرئيسي يحمل التاريخ نفسه.",
          "نماذج الصوت المحلية: ثلاثة أحجام من Whisper، إضافة إلى نماذج MLX على أجهزة Mac بمعالج Apple Silicon.",
          "الخيارات السحابية: Freestyle Cloud بعد تسجيل الدخول، أو مفتاح API خاص بك لدى مزوّد آخر.",
          "وظائف الوكيل: مساحة Remix ومهام مجدولة وربط حسابات خارجية، وتستخدم نماذج سحابية.",
          "الرخصة: MIT، والشيفرة على GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum تطبيق Freestyle عمليًا، ولذلك لا تقيّم الدقة ولا السرعة. تستند هذه المراجعة إلى الموقع الرسمي وسياسة الخصوصية والوثائق والمستودع، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Freestyle",
        content: "**قرر أولًا هل تريد التفريغ محليًا أم سحابيًا، لأن الحساب ومسار البيانات وخطوات الإعداد تختلف.**",
        items: [
          "الحساب: تقول [سياسة الخصوصية](https://freestylevoice.com/privacy) إن استخدام Freestyle يتطلب حسابًا مجانيًا، بينما تعرض [شاشة الإعداد في الشفرة المصدرية](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx) نماذج محلية أو مفاتيح API الخاصة بك مع عبارة \"No Freestyle account needed\". تحقق من ذلك عند أول تشغيل إن كان يهمك.",
          "قيد معروف: في [الشيفرة المصدرية](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts) ينزّل Windows برنامج Whisper جاهزًا، وتبني الأنظمة الأخرى whisper.cpp باستخدام CMake إذا لم تجد نسخة.",
          "تناقض معروف: تذكر [صفحة التنزيل](https://freestylevoice.com/downloads) كلًا من macOS 13 وmacOS 12 بوصفه الحد الأدنى.",
          "انتبه: تُرسل بيانات الأعطال والأداء إلى Sentry، وتقول السياسة إنه يمكنك إيقافها من الإعدادات.",
          "بدائل: [Whispering](/ar/power-local-llm/whispering-review) أو [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [Hex](/ar/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "ما هو Freestyle؟",
        content: [
          "**يحوّل Freestyle الكلام إلى نص في أي تطبيق لسطح المكتب ويضيف إليه مساعدًا.** يصف [ملف README](https://github.com/freestyle-voice/freestyle) تطبيقًا للصوت والكتابة والعمل الاستباقي: يمكنه فحص الخدمات المتصلة وفق جدول ويجهّز إجراءات تنتظر موافقتك.",
          "تقدّم الصفحة الأولى للتوثيق خدمة التفريغ السحابية الخاصة بالمطوّر، بينما يروّج الموقع أيضًا للنماذج على الجهاز. ويعلن المشروع أن تطبيقات iOS وAndroid قادمة، ولم تُطرح بعد."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**يُنزَّل Freestyle مجانًا من موقعه، مع خطط مدفوعة للاستخدام المكثف للميزات المستضافة.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[صفحة التنزيل](https://freestylevoice.com/downloads): ملف .dmg (شامل) أو .zip لمعالج Apple Silicon"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[صفحة التنزيل](https://freestylevoice.com/downloads): مثبّت .exe، لنظام Windows 10 (1809) أو أحدث"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[صفحة التنزيل](https://freestylevoice.com/downloads): ملف .deb، أو AppImage في [إصدارات GitHub](https://github.com/freestyle-voice/freestyle/releases/latest)؛ glibc 2.31 أو أحدث، X11 أو Wayland"
          },
          {
            "الخيار": "الخطط",
            "طريقة الحصول": "[صفحة الأسعار](https://freestylevoice.com/pricing): Free بسعر $0 مع 3,000 كلمة مملاة و50 دورة Remix أسبوعيًا؛ Pro بسعر $9 شهريًا عند الدفع السنوي أو $12 شهريًا؛ Max بسعر $20 شهريًا ومعلن أنه قادم"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy)، حُدّثت في 16 أغسطس 2026"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle)، MIT"
          }
        ],
        note: "الإصدار 0.9.5 صدر في 26 أكتوبر 2026 وفق GitHub. لم نجد ما يبيّن هل ينطبق حد الكلمات الأسبوعي في الخطة المجانية على النماذج المحلية أيضًا."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Freestyle",
        content: [
          "**استنادًا إلى [دليل المستخدم](https://docs.freestylevoice.com/user-guide) وشاشة الإعداد في التطبيق.**"
        ],
        numberedItems: [
          "نزّل مثبّت نظامك من [صفحة التنزيل](https://freestylevoice.com/downloads) وشغّل التطبيق.",
          "اختر طريقة التفريغ: نموذج محلي، أو مفتاح API خاص بك، أو تسجيل الدخول إلى Freestyle لاستخدام سحابة المطوّر.",
          "إن اخترت نموذجًا محليًا فنزّله وانتظر حتى يصبح جاهزًا.",
          "على macOS امنح إذن تسهيلات الاستخدام كي يمكن لصق النص.",
          "اضبط الاختصار (الافتراضي Fn على macOS وCtrl+Alt+Space على Windows وLinux) واختر الضغط المستمر أو التبديل.",
          "اختر بين لصق النص في التطبيق أو نسخه إلى الحافظة."
        ]
      },
      hardware: {
        id: "requirements",
        title: "ما تحتاج إليه",
        content: [
          "**تتوقف المتطلبات على النظام وعلى نموذج الصوت المختار.**"
        ],
        items: [
          "Windows 10 (1809) أو أحدث.",
          "Linux مع glibc 2.31 أو أحدث، على X11 أو Wayland.",
          "macOS: تذكر [صفحة التنزيل](https://freestylevoice.com/downloads) الإصدارين 12 و13 كحد أدنى، وتحتاج نماذج MLX إلى Apple Silicon.",
          "تُذكر نماذج Whisper مع ذاكرة تقارب 1 أو 2 أو 6 جيجابايت."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يمكن أن يعمل الإملاء على حاسوبك، أما وظائف المساعد فتستخدم نماذج سحابية.**"
        ],
        items: [
          "**نماذج على الجهاز.** تنزيلات Whisper بحجم نحو 57 MB أو 181 MB أو 1.6 GB، مع ذاكرة تقارب 1 و2 و6 GB. تعمل Qwen3 ASR وSenseVoice وParakeet عبر MLX على Apple Silicon فقط.",
          "**التنقيح.** نموذج لغوي اختياري يزيل كلمات الحشو ويصلح الترقيم، إما LLM محلي أو نموذج سحابي بمفتاحك."
        ]
      },
      features: {
        id: "key-features",
        title: "ما الذي يفعله",
        content: [
          "**هذه النقاط مأخوذة من موقع المشروع ووثائقه وشفرته المصدرية.**"
        ],
        items: [
          "**الإملاء بمفتاح اختصار.** بالضغط المستمر أو بالتبديل؛ الافتراضي مفتاح Fn على macOS وCtrl+Alt+Space على Windows وLinux. يُلصق النص أو يُنسخ إلى الحافظة.",
          "**التنقيح.** نموذج لغوي اختياري يزيل كلمات الحشو ويصلح الترقيم، إما LLM محلي أو نموذج سحابي بمفتاحك.",
          "**المفردات والتنسيقات.** أسماء مخصصة وقواعد استبدال وتنسيقات بحسب التطبيق.",
          "**الخادم والإضافات.** يمكن تشغيل الخلفية أيضًا كحاوية Docker على المنفذ 4649. تحذر [صفحة الاستضافة الذاتية](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx) من غياب المصادقة المدمجة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "اضغط المفتاح ورد على رسالة محادثة بصوتك.",
          "أملِ رسالة بريد أطول ودع التنقيح يزيل كلمات الحشو.",
          "أضف أسماء المنتجات إلى المفردات لتُكتب كما تريد.",
          "اختر لغة الإخراج وفعّل الترجمة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**لا يُلصق شيء.** يوجّه الدليل إلى فحص الإعدادات ← الأذونات.",
          "**اللصق التلقائي لا يعمل جيدًا في تطبيق ما.** غيّر وضع الإخراج إلى النسخ إلى الحافظة.",
          "**الضغط المستمر لا يعمل على Linux.** يحتاج إلى الوصول إلى جهاز الإدخال، وإلا استخدم التطبيق وضع التبديل.",
          "**الظن أن Remix يعمل محليًا.** تقول سياسة الخصوصية إن طلباته تمر عبر OpenRouter.",
          "**إتاحة خادم Docker للخارج.** تذكر صفحة الاستضافة الذاتية أنه لا يتضمن مصادقة مدمجة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**وجهة صوتك تعتمد على النموذج الذي تختاره.** وفق سياسة الخصوصية، تبقيه النماذج المحلية على جهازك؛ والصوت المرسل إلى Freestyle Cloud يُفرَّغ ثم يُحذف؛ ومع مفتاح API خاص بك يذهب من جهازك إلى ذلك المزوّد.",
          "أما المساعد فأمره مختلف. تقول السياسة إن طلباته إلى النماذج تمر عبر OpenRouter، وربط الحسابات عبر Composio، والاستضافة على Cloudflare، وإن الملاحظات والمحادثات تبقى في حسابك حتى تحذفها. وتذكر أن محتواك لا يُستخدم لتدريب النماذج."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يكتب كثيرًا على الحاسوب** ويريد الاختيار بين التفريغ المحلي والسحابي.",
          "**من يريد الإملاء ومهام الوكيل الخفيفة في تطبيق واحد** ويقبل المعالجة السحابية لجزء الوكيل.",
          "**ليس الخيار الأول** إن كنت تريد أداة بلا سحابة للمطوّر وبلا خطة مدفوعة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "الأنظمة",
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Whispering](/ar/power-local-llm/whispering-review)",
            "الأنظمة": "macOS وWindows وLinux",
            "السعر / الرخصة": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "اختصار إملاء بنماذج محلية أو خدمة سحابية تختارها"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "الأنظمة": "macOS وWindows وLinux وiOS",
            "السعر / الرخصة": "إملاء محلي مجاني وخطط مدفوعة؛ MIT",
            "الفرق الأساسي": "يضيف ملاحظات الاجتماعات إلى الإملاء"
          },
          {
            "التطبيق": "[Hex](/ar/power-local-llm/hex-review)",
            "الأنظمة": "macOS وWindows وLinux وiOS وAndroid",
            "السعر / الرخصة": "مجاني، MIT",
            "الفرق الأساسي": "اضغط للتحدث على الجهاز مع تفريغ اختياري للاجتماعات"
          },
          {
            "التطبيق": "[Vocalinux](/ar/power-local-llm/vocalinux-review)",
            "الأنظمة": "Linux",
            "السعر / الرخصة": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "مخصص لـ Linux وبعدة محركات محلية"
          }
        ],
        note: "قارن الشروط الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل يترجم Freestyle ما أقوله؟",
            a: "يقول ملف README إنه يمكنك اختيار لغة إخراج واحدة وتفعيل الترجمة، ولا يحدد النموذج الذي يقوم بها في كل إعداد."
          },
          {
            q: "ما الأذونات المطلوبة على Mac أو Linux؟",
            a: "يتطلب اللصق على macOS إذن تسهيلات الاستخدام. وعلى Linux يُستخدم xdotool أو wtype، ويحتاج الضغط للتحدث إلى الوصول إلى جهاز الإدخال وإلا انتقل التطبيق إلى وضع التبديل."
          },
          {
            q: "بأي لغات تتوفر الواجهة؟",
            a: "يحتوي المستودع على ترجمات للواجهة بالإنجليزية والألمانية والإسبانية والفرنسية والإيطالية واليابانية والبرتغالية، ولا توجد العربية. وهذا منفصل عن اللغات التي يفرّغها نموذج الصوت."
          },
          {
            q: "من يطوّر Freestyle؟",
            a: "لا يذكر الموقع اسم شركة أو عنوانًا. يورد matt@freestylevoice.com للتواصل، ويذكر ملف LICENSE اسم «Freestyle»."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يوفر Freestyle مسارًا محليًا فعليًا للإملاء ضمن تطبيق برخصة MIT تصدر له نسخ بانتظام، ويسمّي المزوّدين الذين يعالجون الطلبات السحابية. نقاط الضعف هي تضارب المعلومات عن اشتراط الحساب، وحصة أسبوعية لا يُذكر مداها مع النماذج المحلية، ومساعد يعتمد على السحابة. إن كانت الخصوصية دافعك فابدأ بالإعداد المحلي."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Freestyle](https://freestylevoice.com): الرئيسية والأسعار والتنزيل والخصوصية والشروط والتواصل، قُرئت في 1 يناير 2027.",
          "[المستودع](https://github.com/freestyle-voice/freestyle): README والرخصة والتوثيق وملفات المصدر، قُرئت في 1 يناير 2027.",
          "[الإصدار 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5) بتاريخ 26 أكتوبر 2026.",
          "[ملفات ترجمة الواجهة](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Whispering](/ar/power-local-llm/whispering-review): إملاء برخصة AGPL بنماذج محلية أو سحابية.",
          "[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review): إملاء وملاحظات اجتماعات.",
          "[مراجعة Hex](/ar/power-local-llm/hex-review): إملاء برخصة MIT.",
          "[مراجعة Vocalinux](/ar/power-local-llm/vocalinux-review): إملاء على Linux.",
          "[دليل الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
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
    title: "Freestyle 리뷰: 앱에 맞춰 다듬는 음성 입력",
    seoTitle: "Freestyle 리뷰: 앱에 맞춰 다듬는 음성 입력",
    intro: "Freestyle은 macOS, Windows, Linux용 MIT 라이선스 데스크톱 앱입니다. 단축키를 누른 채 말하면 커서 위치에 글이 붙여 넣어집니다. 전사는 내 컴퓨터의 모델이나 클라우드 서비스가 합니다. 최신 버전은 2026년 10월 26일의 0.9.5입니다.",
    metaDescription: "Freestyle 리뷰: 사용 중인 앱에 맞게 글을 다듬는 MIT 라이선스 받아쓰기 앱. 내 컴퓨터의 Whisper 모델을 지원하며 설치 단계, 다운로드, 요금제를 정리했습니다.",
    twitterDescription: "Freestyle 리뷰: 키를 누르고 말하면 사용 중인 앱에 맞는 글이 됩니다. 로컬과 클라우드를 고를 수 있습니다.",
    audience: "컴퓨터에서 단축키로 받아쓰기를 하려는 사람 중 무엇이 로컬에서 돌고, 무엇에 계정이 필요하며, 무료 요금제에 무엇이 포함되는지 알고 싶은 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Freestyle 리뷰",
    targetKeywords: [
      "Freestyle 리뷰",
      "Freestyle 받아쓰기",
      "freestylevoice",
      "Freestyle 로컬 음성 인식",
      "리눅스 받아쓰기",
      "오픈소스 음성 입력 앱",
      "Freestyle 계정"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen3-ASR",
      "Parakeet",
      "SenseVoice"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Freestyle은 짧은 채팅 답장이나 긴 이메일처럼, 글을 쓰는 앱에 맞춰 받아쓴 내용을 다듬습니다([웹사이트](https://freestylevoice.com) 기준).** 전사는 내 컴퓨터의 모델이나 선택한 클라우드 서비스가 하며, 코드는 MIT 라이선스입니다.",
    quickAnswerTop: {
      ko: {
        question: "Freestyle은 로컬에서 동작합니까?",
        answer: "기기 내 모델을 고르면 그렇습니다. 강점은 글을 쓰는 앱에 맞게 결과를 다듬을 수 있다는 점입니다. 개인정보 처리방침에 따르면 whisper.cpp나 Qwen3 ASR 같은 로컬 모델을 쓰면 받아쓰기가 전부 내 컴퓨터에서 이뤄지고 음성은 Freestyle에 전달되지 않습니다. 클라우드 받아쓰기와 내장 에이전트는 방식이 다릅니다.",
        bullets: [
          "버전 0.9.5, 2026년 10월 26일 출시.",
          "macOS, Windows, Linux용 설치 파일 제공.",
          "무료·유료 요금제가 있으며 코드는 MIT 라이선스입니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Freestyle이란",
        anchor: "what-is-freestyle"
      },
      {
        label: "다운로드",
        anchor: "get-it"
      },
      {
        label: "Freestyle 설치 방법",
        anchor: "setup"
      },
      {
        label: "필요한 환경",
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
        label: "사용 예",
        anchor: "usage"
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
        label: "누구에게 맞는가",
        anchor: "who-should-use"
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
        label: "관련 글",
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
            text: "Freestyle은 선택형 AI 다듬기와 에이전트 작업 공간을 갖춘 데스크톱 받아쓰기 앱입니다."
          },
          {
            type: "plain-terms",
            text: "키를 누르고 말하면 입력 중이던 프로그램에 글이 나타납니다. 내 컴퓨터의 모델이 들을지 온라인 서비스가 들을지는 직접 정합니다."
          }
        ],
        items: [
          "강점: 웹사이트에 따르면 사용 중인 앱에 맞춘 글, 사용자 어휘와 치환 규칙.",
          "유지보수: 최신 버전은 2026년 10월 26일의 0.9.5이며, 메인 브랜치의 마지막 변경도 같은 날입니다.",
          "로컬 음성 모델: Whisper 세 가지 크기와 Apple Silicon Mac용 MLX 모델.",
          "클라우드 방식: 로그인해 쓰는 Freestyle Cloud 또는 다른 업체의 본인 API 키.",
          "에이전트 기능: Remix 작업 공간, 예약 작업, 외부 계정 연결이며 클라우드 모델을 사용합니다.",
          "라이선스: MIT, 코드는 GitHub에 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Freestyle을 직접 테스트하지 않았으므로 정확도와 속도는 평가하지 않습니다. 이 리뷰는 공식 웹사이트, 개인정보 처리방침, 문서, 저장소(2027년 1월 1일 확인)를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Freestyle 설치 전 확인",
        content: "**계정, 데이터 흐름, 설정 과정이 달라지므로 로컬과 클라우드 중 무엇을 쓸지 먼저 정하십시오.**",
        items: [
          "계정: [개인정보 처리방침](https://freestylevoice.com/privacy)은 무료 계정이 필요하다고 하지만, [소스 코드의 설정 화면](https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx)은 로컬 모델이나 본인 API 키를 \"No Freestyle account needed\"라고 안내합니다. 중요하다면 처음 실행할 때 확인하십시오.",
          "알려진 제약: [소스 코드](https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts) 기준으로 Windows는 빌드된 Whisper를 내려받고, 다른 운영체제는 찾지 못하면 CMake로 whisper.cpp를 빌드합니다.",
          "알려진 불일치: [다운로드 페이지](https://freestylevoice.com/downloads)는 최소 버전으로 macOS 13과 macOS 12를 모두 적고 있습니다.",
          "주의: 오류·성능 진단 정보가 Sentry로 전송되며, 처리방침은 설정에서 끌 수 있다고 안내합니다.",
          "대안: [Whispering](/ko/power-local-llm/whispering-review), [OpenWhispr](/ko/power-local-llm/openwhispr-review), [Hex](/ko/power-local-llm/hex-review)."
        ]
      },
      overview: {
        id: "what-is-freestyle",
        title: "Freestyle이란",
        content: [
          "**Freestyle은 어떤 데스크톱 앱에서든 말을 글로 바꾸고 도우미 기능을 더한 앱입니다.** [README](https://github.com/freestyle-voice/freestyle)는 음성, 글쓰기, 선제적 작업을 위한 앱이라고 설명합니다. 연결한 서비스를 일정에 따라 확인하고 승인 후 실행할 작업을 준비합니다.",
          "문서 첫 화면은 개발사의 클라우드 받아쓰기를 앞세우고, 웹사이트는 기기 내 모델도 소개합니다. 프로젝트는 iOS와 Android 앱이 곧 나온다고 밝혔지만 아직 제공되지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**Freestyle은 공식 사이트에서 무료로 내려받으며, 호스팅 기능을 많이 쓰려면 유료 요금제가 있습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[다운로드 페이지](https://freestylevoice.com/downloads): .dmg(유니버설) 또는 Apple Silicon용 .zip"
          },
          {
            "항목": "Windows",
            "받는 방법": "[다운로드 페이지](https://freestylevoice.com/downloads): .exe 설치 파일, Windows 10(1809) 이상"
          },
          {
            "항목": "Linux",
            "받는 방법": "[다운로드 페이지](https://freestylevoice.com/downloads): .deb 또는 [GitHub Releases](https://github.com/freestyle-voice/freestyle/releases/latest)의 AppImage, glibc 2.31 이상, X11 또는 Wayland"
          },
          {
            "항목": "요금제",
            "받는 방법": "[요금 페이지](https://freestylevoice.com/pricing): Free $0에 주 3,000단어 받아쓰기와 Remix 50회, Pro는 연간 결제 시 월 $9 또는 월 결제 $12, Max는 월 $20로 출시 예정. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[freestylevoice.com](https://freestylevoice.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[freestylevoice.com/privacy](https://freestylevoice.com/privacy), 2026년 8월 16일 갱신"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[freestyle-voice/freestyle](https://github.com/freestyle-voice/freestyle), MIT"
          }
        ],
        note: "버전 0.9.5는 GitHub 기준 2026년 10월 26일에 출시됐습니다. 무료 요금제의 주간 단어 한도가 로컬 모델에도 적용되는지는 설명을 찾지 못했습니다."
      },
      setup: {
        id: "setup",
        title: "Freestyle 설치 방법",
        content: [
          "**[사용자 가이드](https://docs.freestylevoice.com/user-guide)와 앱 설정 화면을 따릅니다.**"
        ],
        numberedItems: [
          "[다운로드 페이지](https://freestylevoice.com/downloads)에서 운영체제용 설치 파일을 받아 앱을 실행합니다.",
          "전사 방식을 고릅니다. 로컬 모델, 본인 API 키, 또는 개발사 클라우드용 Freestyle 로그인.",
          "로컬 모델은 내려받고 준비될 때까지 기다립니다.",
          "macOS에서는 붙여넣기를 위해 손쉬운 사용 권한을 허용합니다.",
          "단축키(기본값 macOS는 Fn, Windows와 Linux는 Ctrl+Alt+Space)를 정하고 길게 누르기나 전환 방식을 고릅니다.",
          "글을 앱에 붙여 넣을지 클립보드에 복사할지 선택합니다."
        ]
      },
      hardware: {
        id: "requirements",
        title: "필요한 환경",
        content: [
          "**요구 사항은 운영체제와 선택한 음성 모델에 따라 다릅니다.**"
        ],
        items: [
          "Windows 10(1809) 이상.",
          "glibc 2.31 이상의 Linux(X11 또는 Wayland).",
          "macOS: [다운로드 페이지](https://freestylevoice.com/downloads)는 최소 버전으로 12와 13을 모두 표기합니다. MLX 모델은 Apple Silicon이 필요합니다.",
          "Whisper 모델의 안내 RAM은 약 1, 2, 6GB입니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**받아쓰기는 내 컴퓨터에서 실행할 수 있고, 어시스턴트 기능은 클라우드 모델을 사용합니다.**"
        ],
        items: [
          "**기기 내 모델.** Whisper 다운로드는 약 57 MB, 181 MB, 1.6 GB이며 RAM은 약 1, 2, 6 GB로 안내됩니다. Qwen3 ASR, SenseVoice, Parakeet은 MLX를 통해 Apple Silicon에서만 동작합니다.",
          "**다듬기.** 선택형 언어 모델이 군말을 지우고 문장부호를 고칩니다. 로컬 LLM이나 본인 키를 쓰는 클라우드 모델을 고를 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음 내용은 프로젝트의 웹사이트, 문서, 소스 코드에 근거합니다.**"
        ],
        items: [
          "**단축키 받아쓰기.** 누르고 말하기 또는 전환 방식입니다. 기본 키는 macOS가 Fn, Windows와 Linux가 Ctrl+Alt+Space이며, 결과는 붙여넣거나 클립보드에 복사합니다.",
          "**다듬기.** 선택형 언어 모델이 군말을 지우고 문장부호를 고칩니다. 로컬 LLM이나 본인 키를 쓰는 클라우드 모델을 고를 수 있습니다.",
          "**어휘와 형식.** 고유명사 등록, 치환 규칙, 앱별 출력 형식.",
          "**서버와 플러그인.** 백엔드는 Docker 컨테이너로 4649 포트에서도 실행됩니다. [셀프 호스팅 안내](https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx)는 자체 인증이 없다고 경고합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "키를 누른 채 채팅 메시지에 음성으로 답장하기.",
          "긴 이메일을 구술하고 정리 기능으로 군말 제거하기.",
          "제품 이름을 어휘에 추가해 원하는 표기로 쓰기.",
          "출력 언어를 고르고 번역 켜기."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**아무것도 붙여 넣어지지 않음.** 가이드는 설정 → 권한을 확인하라고 안내합니다.",
          "**특정 앱에서 자동 붙여넣기가 이상함.** 출력 방식을 클립보드 복사로 바꾸십시오.",
          "**Linux에서 길게 눌러 말하기가 안 됨.** 입력 장치 접근 권한이 필요하며, 없으면 전환 방식이 됩니다.",
          "**Remix가 로컬에서 돈다고 가정.** 개인정보 처리방침에 따르면 요청은 OpenRouter를 거칩니다.",
          "**Docker 서버를 외부에 노출.** 자체 호스팅 안내에 따르면 내장 인증이 없습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**음성이 어디로 가는지는 고른 모델에 달렸습니다.** 개인정보 처리방침에 따르면 로컬 모델은 음성을 내 컴퓨터에 두고, Freestyle Cloud로 보낸 음성은 받아쓴 뒤 폐기하며, 본인 API 키를 쓰면 기기에서 해당 업체로 직접 전송됩니다.",
          "도우미 기능은 다릅니다. 처리방침은 모델 요청이 OpenRouter를 거치고, 계정 연결은 Composio, 호스팅은 Cloudflare가 담당하며, 메모와 대화는 삭제할 때까지 계정에 저장된다고 설명합니다. 사용자 콘텐츠를 모델 학습에 쓰지 않는다고도 밝힙니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 맞는가",
        items: [
          "**컴퓨터로 글을 많이 쓰고** 로컬과 클라우드 받아쓰기를 골라 쓰려는 사람.",
          "**받아쓰기와 가벼운 에이전트 작업을 한 앱에서 하려 하고** 에이전트 부분의 클라우드 처리를 받아들이는 사람.",
          "**개발사 클라우드나 유료 요금제가 없는 도구를 원한다면** 우선 선택지는 아닙니다."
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
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Whispering](/ko/power-local-llm/whispering-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "핵심 차이": "단축키 받아쓰기, 로컬 모델이나 원하는 클라우드 선택"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "macOS, Windows, Linux, iOS",
            "가격 / 라이선스": "로컬 받아쓰기 무료, 유료 요금제; MIT",
            "핵심 차이": "받아쓰기에 회의 노트 추가"
          },
          {
            "앱": "[Hex](/ko/power-local-llm/hex-review)",
            "플랫폼": "macOS, Windows, Linux, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "기기 내 눌러서 말하기, 회의 녹취 선택 가능"
          },
          {
            "앱": "[Vocalinux](/ko/power-local-llm/vocalinux-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "핵심 차이": "Linux 전용, 여러 로컬 엔진"
          }
        ],
        note: "각 앱의 페이지에서 현재 조건을 비교하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "한국어 화면을 지원합니까?",
            a: "저장소에는 영어, 독일어, 스페인어, 프랑스어, 이탈리아어, 일본어, 포르투갈어 화면 번역만 있고 한국어는 없습니다. 음성 모델이 받아쓸 수 있는 언어와는 별개입니다."
          },
          {
            q: "말한 내용을 번역할 수 있습니까?",
            a: "README에 따르면 출력 언어 하나를 고르고 번역을 켤 수 있습니다. 구성별로 어떤 모델이 번역하는지는 적혀 있지 않습니다."
          },
          {
            q: "Mac이나 Linux에서 어떤 권한이 필요합니까?",
            a: "macOS에서 붙여넣으려면 손쉬운 사용 권한이 필요합니다. Linux는 xdotool이나 wtype으로 붙여넣고, 누르고 말하기에는 입력 장치 접근이 필요하며 안 되면 전환 방식으로 바뀝니다."
          },
          {
            q: "누가 만듭니까?",
            a: "사이트에는 회사명이나 주소가 없습니다. 연락처는 matt@freestylevoice.com이며 LICENSE 파일에는 “Freestyle”로 표기돼 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Freestyle은 꾸준히 릴리스되는 MIT 앱 안에서 실제로 쓸 수 있는 로컬 받아쓰기 경로를 제공하고, 클라우드 요청을 처리하는 업체도 밝힙니다. 계정 요구에 대한 설명이 엇갈리고, 주간 한도가 로컬에도 적용되는지 알 수 없으며, 도우미가 클라우드에 의존하는 점은 약점입니다. 개인정보가 이유라면 로컬 설정부터 써 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Freestyle 웹사이트](https://freestylevoice.com): 홈, 요금, 다운로드, 개인정보, 약관, 문의. 2027년 1월 1일 확인.",
          "[저장소](https://github.com/freestyle-voice/freestyle): README, 라이선스, 문서, 소스 파일. 2027년 1월 1일 확인.",
          "[릴리스 0.9.5](https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5), 2026년 10월 26일.",
          "[화면 번역 파일](https://github.com/freestyle-voice/freestyle/tree/main/apps/electron/src/renderer/src/locales)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Whispering 리뷰](/ko/power-local-llm/whispering-review): 로컬·클라우드 모델을 쓰는 AGPL 받아쓰기.",
          "[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review): 받아쓰기와 회의 노트.",
          "[Hex 리뷰](/ko/power-local-llm/hex-review): MIT 라이선스 받아쓰기.",
          "[Vocalinux 리뷰](/ko/power-local-llm/vocalinux-review): Linux용 받아쓰기.",
          "[로컬 AI 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
