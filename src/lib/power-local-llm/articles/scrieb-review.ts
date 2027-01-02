// Scrieb Review: local meeting recording and transcription for Mac and Windows
// Slug: scrieb-review. Companion to: meetily-review, humla-review, openscribe-review
// Sources (read 2026-12-25, no hands-on testing): scrieb.com, /download/ (changelog), /security/, /privacy/, /terms/, /impressum/, /opensource/, /de/ (EUR prices).
// USD prices from the English page; EUR from the German page. ja/pt/ko keep USD with the fallback note (vendor-billed subscription). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://scrieb.com",
    nugget: {
      angle: "chat across all your meeting recordings",
      fact: "The maker says chat can run across all recordings and names the recordings it used, with transcription, summaries and chat processed on the Mac or PC; the free plan covers one hour of audio a day without an account and includes it.",
      sourceUrl: "https://scrieb.com/",
      readDate: "2027-01-01"
    },
    title: "Scrieb Review: Chat With All Your Meetings Locally",
    seoTitle: "Scrieb Review: Chat With All Your Meetings Locally",
    intro: "Scrieb is a Mac and Windows app that records meetings, calls and interviews without a bot in the call. Its standout, according to its maker: you can ask questions across all your recordings, and the chat runs on your own computer.",
    metaDescription: "Scrieb review: ask questions across all your meeting recordings on your own Mac or PC. Free hour a day, setup, hardware, prices and server data.",
    twitterDescription: "Scrieb review: search and chat across meeting recordings on your own computer. Free plan, setup, hardware, prices and data flow.",
    audience: "Mac and Windows users who want meeting transcripts, summaries and chat processed on their own computer, and want to know what still reaches a server.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "scrieb review",
    targetKeywords: [
      "scrieb review",
      "scrieb transcription app",
      "scrieb offline transcription",
      "scrieb pricing",
      "local meeting transcription windows mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**With Scrieb you can ask questions across all your meeting recordings on your own Mac or PC, and the answers name the recordings used, according to [its maker](https://scrieb.com/).** The free plan covers one hour of audio a day without an account, with speaker labels, summaries and chat.",
    quickAnswerTop: {
      en: {
        question: "Is Scrieb worth trying?",
        answer: "It is worth trying if you want searchable meeting notes made on your own computer: the free plan gives you one hour of audio a day without an account, per the maker.",
        bullets: [
          "Chat works on one recording or all of them.",
          "Pro is US$19.99 a month; a one-time licence is US$279.99.",
          "Mac with Apple Silicon, or Windows 10 and 11."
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
        label: "Before You Install Scrieb",
        anchor: "before-you-install"
      },
      {
        label: "What Is Scrieb?",
        anchor: "what-is-scrieb"
      },
      {
        label: "Getting Started and Downloads",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Scrieb",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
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
            text: "Scrieb is a desktop recorder and transcriber that labels speakers, summarizes and answers questions about your recordings locally."
          },
          {
            type: "plain-terms",
            text: "You record a meeting or drop in a file, and the computer itself turns it into text and a summary; the maker says the audio is never uploaded."
          }
        ],
        items: [
          "Standout: questions can run across all recordings, and answers name the ones used.",
          "Free: one hour of audio a day, with speaker labels, summaries, chat and every export format.",
          "Capture: app audio plus microphone, microphone only, or imported audio and video files.",
          "Version 1.2.8 is dated 24 December 2026.",
          "Maker: Aleksandr Kozhevnikov, self-employed in Tarragona, Spain; Smart Technologies d.o.o. (Serbia) publishes it."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Scrieb. This review rests on the maker’s published pages, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Scrieb",
        content: "**Your audio stays on your computer, the maker says; some account and usage data does not.**",
        items: [
          "Free plan: before each transcription, a SHA-256 hash and the length of the audio file, plus a hash of the computer ID, go to the server, per the [security page](https://scrieb.com/security/).",
          "Switched on by default: usage statistics and crash reports, which the maker says carry no audio or transcript text. You can turn them off.",
          "Offline: the free plan checks with the server. Without a connection, up to 20 minutes a day still transcribe if Scrieb was online earlier that day. The “Never connect to the internet” setting belongs to Pro.",
          "Recording consent is your responsibility, and the [terms](https://scrieb.com/terms/) warn that AI output can omit or misattribute words. This is not legal advice.",
          "Scrieb’s own code is not open source. [Meetily](/power-local-llm/meetily-review) and [Humla](/power-local-llm/humla-review) are open-source alternatives, compared below."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "What Is Scrieb?",
        content: [
          "**Scrieb records on your own machine, so no meeting bot appears in Zoom, Teams or Meet calls.** It runs speech recognition with Whisper Large v3 Turbo, Small or Medium, plus speaker identification, summaries and chat on your CPU or GPU.",
          "Scrieb’s own code is not open source. It uses open-source libraries and models, and the maker publishes the source of the LGPL libraries. Summary types include interview, meeting, lecture and voice memo, or one you write."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Getting Started and Downloads",
        content: [
          "**Installers for macOS, Windows x64 and Windows on ARM are on the maker’s download page; one licence covers Mac and Windows.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Download",
            Details: "[scrieb.com/download](https://scrieb.com/download/)"
          },
          {
            Option: "Mac",
            Details: "Apple Silicon, macOS 13 or later; no Intel Macs"
          },
          {
            Option: "Windows",
            Details: "Windows 10 (1903+) or 11, x64 and ARM64"
          },
          {
            Option: "Memory",
            Details: "8 GB recommended, 16 GB comfortable for the large model"
          },
          {
            Option: "Pro subscription",
            Details: "US$19.99 a month, US$79.99 / 6 months, US$139.99 a year"
          },
          {
            Option: "One-time licence",
            Details: "US$279.99, current major version"
          },
          {
            Option: "Website",
            Details: "[scrieb.com](https://scrieb.com/)"
          },
          {
            Option: "Privacy policy",
            Details: "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "Prices as listed on scrieb.com on 1 January 2027. One licence is for one person on up to three computers; an organisation needs one per user, per the terms. The maker offers a refund if you ask within 14 days of purchase."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Scrieb",
        content: [
          "**The order follows the maker’s [download page](https://scrieb.com/download/).**"
        ],
        numberedItems: [
          "Download the installer for macOS, Windows x64 or Windows on ARM64 and install it. The free plan needs no account.",
          "Let the speech model download; Scrieb picks one for your computer. This step needs the internet.",
          "Record a call or the microphone, or drop in a file. You can record while the model is still downloading.",
          "Open the transcript, correct names, then write or regenerate the summary.",
          "Pro only: switch on “Never connect to the internet” under Settings → Account."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**A graphics card is optional.**"
        ],
        items: [
          "**Mac:** Apple Silicon (M1 or later) with macOS 13 or later.",
          "**Windows:** Windows 10 (1903 or later) or 11; Snapdragon laptops have a native ARM64 build.",
          "**Memory:** 8 GB recommended; 16 GB is comfortable for Whisper Large v3 Turbo.",
          "**Graphics:** NVIDIA RTX 20-series or later, AMD and Intel Arc can speed things up.",
          "**Processor only:** Scrieb uses Whisper Small; the maker says one hour of audio takes roughly an hour on an older laptop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Task",
          "Model",
          "Runs"
        ],
        rows: [
          {
            Task: "Speech to text",
            Model: "Whisper Large v3 Turbo",
            Runs: "Mac; PC with 6 GB GPU and 16 GB RAM"
          },
          {
            Task: "Speech to text",
            Model: "Whisper Small",
            Runs: "Other PCs, on GPU or CPU"
          },
          {
            Task: "Speech to text",
            Model: "Whisper Medium",
            Runs: "Selectable in settings"
          },
          {
            Task: "Summaries and chat",
            Model: "Built-in local model",
            Runs: "On your computer"
          }
        ],
        note: "Models download from Hugging Face. The maker says model files can also be installed from files copied by hand."
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**Beyond transcription, the maker describes these tools.**"
        ],
        items: [
          "**Live text.** A small menu-bar or tray window shows the transcript while you record.",
          "**Search and chat.** Questions can run across one recording or all of them, and answers name the recordings used.",
          "**Vocabulary.** You can list names and acronyms so new transcripts spell them your way.",
          "**Editing.** You correct the transcript and the summary is written from your edited version.",
          "**Encryption.** The local database can be encrypted with a key in the system keychain."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**After a client meeting:** record the call, then export the summary and transcript as DOCX.",
          "**At the end of the week:** switch the chat to “All recordings” and ask what is due.",
          "**Interviews and research:** import the audio files and export transcripts as TXT or Markdown for your analysis software.",
          "**Voice memos:** drop in a phone note and turn it into text and a to-do list."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These points come from the maker’s own documentation.**"
        ],
        items: [
          "Installing the x64 file on a Snapdragon laptop: it runs under emulation and is many times slower. Take the ARM64 build.",
          "Expecting an Intel Mac or Linux version: neither is offered.",
          "Starting on a network that blocks the model download: the maker says you can fetch the file over another connection and choose the local file.",
          "Expecting the free plan to work offline without limit: it checks with the server.",
          "Recording without telling participants: Scrieb does not announce itself in a call."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [security page](https://scrieb.com/security/) says audio, transcripts, summaries and notes are created, processed and stored locally and not transmitted to anyone.** Models download from Hugging Face, the app checks for updates at launch and for notices about every 30 minutes, and signing in adds licence checks.",
          "The [privacy policy](https://scrieb.com/privacy/) lists what an account and a purchase add: email address, a device ID, licence and payment records handled by Stripe, and IP addresses at sign-up and purchase. Its servers are with DigitalOcean in Frankfurt, according to the policy.",
          "The Mac App Store version differs: Apple handles purchases, and the free-plan check sends Apple’s app transaction ID instead of a computer ID hash, per the security page. An optional setting encrypts the local database."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s declarations. Its statements about regulated professions are not a compliance assessment."
          }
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
            App: "[Meetily](/power-local-llm/meetily-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "MIT free edition, paid Pro tier",
            "Key difference": "Open-source meeting assistant; summaries through Ollama"
          },
          {
            App: "[Humla](/power-local-llm/humla-review)",
            Platforms: "Mac (Apple Silicon)",
            "Price / license": "MIT, free; paid cloud sync",
            "Key difference": "Open-source meeting notepad; offline with Ollama"
          },
          {
            App: "[OpenScribe](/power-local-llm/openscribe-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "MIT, free",
            "Key difference": "Medical scribe; default note model is hosted"
          }
        ],
        note: "Compare price, licence and platforms on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Scrieb free?",
            a: "Partly. The free plan covers one hour of audio a day without a card. Paid plans remove the daily limit: US$19.99 a month, US$79.99 for six months, US$139.99 a year, or a US$279.99 one-time licence."
          },
          {
            q: "Can I use Scrieb offline?",
            a: "With Pro, yes, after the one-time model download. The free plan checks with the server; without a connection it transcribes up to 20 minutes a day if it was online earlier that day."
          },
          {
            q: "Which languages does the interface have?",
            a: "Sixteen, including English, German, French, Spanish, Portuguese, Japanese, Korean and Simplified Chinese."
          },
          {
            q: "Can I check a transcript against the audio?",
            a: "Yes. A player plays the recording, you edit the text, and you can re-transcribe with another model; the old version is kept."
          },
          {
            q: "Does Scrieb announce itself in a call?",
            a: "No. It does not join the call, so tell participants you are recording and get consent where the law requires it."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Yes, try Scrieb if you want one Mac and Windows app that records calls without a bot, transcribes with speaker labels and lets you question your whole archive on your own computer. Start with the free hour a day. Choose Pro if nothing may contact a server, and look at Meetily or Humla if you need open source."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Scrieb website](https://scrieb.com/): features, plans, prices and FAQ, read 1 January 2027.",
          "[Download page](https://scrieb.com/download/): requirements, setup and changelog.",
          "[Security page](https://scrieb.com/security/): what reaches the server.",
          "[Privacy policy](https://scrieb.com/privacy/), [terms](https://scrieb.com/terms/) and [legal notice](https://scrieb.com/impressum/).",
          "[Open-source notice](https://scrieb.com/opensource/): licensing of components."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Meetily Review](/power-local-llm/meetily-review): open-source local meeting assistant.",
          "[Humla Review](/power-local-llm/humla-review): meeting notepad for Apple Silicon.",
          "[OpenScribe Review](/power-local-llm/openscribe-review): open-source medical scribe.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Scrieb Review: Chat With All Your Meetings Locally",
      description: "Scrieb review: ask questions across all your meeting recordings on your own Mac or PC. Free hour a day, setup, hardware, prices and server data.",
      url: "https://www.promptquorum.com/power-local-llm/scrieb-review",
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
      about: [
        {
          "@type": "Thing",
          name: "Scrieb"
        },
        {
          "@type": "Thing",
          name: "Meeting transcription"
        },
        {
          "@type": "Thing",
          name: "Whisper"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/scrieb-review"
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
          name: "Scrieb Review",
          item: "https://www.promptquorum.com/power-local-llm/scrieb-review"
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
    title: "Scrieb Review: Alle Meetings lokal per Chat befragen",
    seoTitle: "Scrieb Review: Alle Meetings lokal per Chat befragen",
    intro: "Scrieb ist eine App für Mac und Windows, die Meetings, Anrufe und Interviews ohne Bot im Gespräch aufnimmt. Ihre Stärke laut Hersteller: Sie können Fragen über alle Aufnahmen hinweg stellen, und der Chat läuft auf Ihrem eigenen Rechner.",
    metaDescription: "Scrieb im Review: Fragen an alle Meeting-Aufnahmen auf dem eigenen Mac oder PC. Gratisstunde pro Tag, Einrichtung, Hardware, Preise und Datenfluss.",
    twitterDescription: "Scrieb im Review: Meeting-Aufnahmen lokal durchsuchen und befragen. Gratisplan, Einrichtung, Hardware, Preise und Datenfluss.",
    audience: "Nutzer von Mac und Windows, die Transkripte, Zusammenfassungen und Chat auf dem eigenen Rechner wollen und wissen möchten, was an einen Server geht.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "scrieb review",
    targetKeywords: [
      "scrieb review",
      "scrieb transkription app",
      "scrieb offline transkription",
      "scrieb preise",
      "meetings lokal transkribieren windows mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**Mit Scrieb befragen Sie alle Meeting-Aufnahmen auf Ihrem eigenen Mac oder PC, und die Antworten nennen die genutzten Aufnahmen, so [der Hersteller](https://scrieb.com/de/).** Der Gratisplan umfasst eine Stunde Audio pro Tag ohne Konto, mit Sprechererkennung, Zusammenfassungen und Chat.",
    quickAnswerTop: {
      de: {
        question: "Lohnt sich Scrieb?",
        answer: "Ein Versuch lohnt sich, wenn Sie durchsuchbare Meeting-Notizen auf dem eigenen Rechner wollen: Der Gratisplan bietet laut Hersteller eine Stunde Audio pro Tag ohne Konto.",
        bullets: [
          "Der Chat fragt eine oder alle Aufnahmen ab.",
          "Pro kostet 18,99 € im Monat, die Einmallizenz 269,99 €.",
          "Mac mit Apple Silicon oder Windows 10 und 11."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Scrieb",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Scrieb?",
        anchor: "what-is-scrieb"
      },
      {
        label: "Erste Schritte und Downloads",
        anchor: "get-it"
      },
      {
        label: "Scrieb einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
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
            text: "Scrieb ist ein Desktop-Rekorder, der Aufnahmen lokal transkribiert, Sprecher kennzeichnet, zusammenfasst und Fragen dazu beantwortet."
          },
          {
            type: "plain-terms",
            text: "Sie nehmen ein Meeting auf oder ziehen eine Datei hinein, und der Rechner selbst macht daraus Text und Zusammenfassung; laut Hersteller wird das Audio nie hochgeladen."
          }
        ],
        items: [
          "Stärke: Fragen gehen an alle Aufnahmen, und die Antworten nennen die genutzten.",
          "Gratis: eine Stunde Audio pro Tag, mit Sprechererkennung, Zusammenfassungen, Chat und allen Exportformaten.",
          "Aufnahme: App-Ton plus Mikrofon, nur Mikrofon oder importierte Audio- und Videodateien.",
          "Version 1.2.8 ist auf den 24. Dezember 2026 datiert.",
          "Anbieter: Aleksandr Kozhevnikov, selbstständig in Tarragona, Spanien; Smart Technologies d.o.o. (Serbien) veröffentlicht die App."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Scrieb nicht selbst getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Herstellers, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Scrieb",
        content: "**Ihr Audio bleibt laut Hersteller auf dem Rechner, manche Konto- und Nutzungsdaten nicht.**",
        items: [
          "Gratisplan: Vor jeder Transkription gehen ein SHA-256-Hash und die Länge der Audiodatei sowie ein Hash der Rechner-ID an den Server, laut [Sicherheitsseite](https://scrieb.com/security/).",
          "Ab Werk aktiv: Nutzungsstatistik und Absturzberichte, laut Anbieter ohne Audio oder Transkripttext. Sie lassen sich abschalten.",
          "Offline: Der Gratisplan fragt beim Server an. Ohne Verbindung werden bis zu 20 Minuten pro Tag transkribiert, wenn Scrieb am selben Tag schon online war. Die Einstellung „Never connect to the internet“ gehört zu Pro.",
          "Die Einwilligung zur Aufnahme holen Sie selbst ein; die [Bedingungen](https://scrieb.com/terms/) warnen, dass die KI Wörter auslassen oder falsch zuordnen kann. Das ist keine Rechtsberatung.",
          "Der eigene Code von Scrieb ist nicht Open Source. [Meetily](/de/power-local-llm/meetily-review) und [Humla](/de/power-local-llm/humla-review) sind offene Alternativen, unten verglichen."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "Was ist Scrieb?",
        content: [
          "**Scrieb nimmt auf Ihrem eigenen Gerät auf, sodass in Zoom, Teams oder Meet kein Bot auftaucht.** Spracherkennung mit Whisper Large v3 Turbo, Small oder Medium sowie Sprechererkennung, Zusammenfassungen und Chat laufen auf CPU oder GPU.",
          "Der eigene Code von Scrieb ist nicht Open Source. Die App nutzt offene Bibliotheken und Modelle, und der Anbieter stellt den Quellcode der LGPL-Bibliotheken bereit. Zusammenfassungstypen sind Interview, Meeting, Vorlesung, Sprachnotiz oder ein eigener."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Erste Schritte und Downloads",
        content: [
          "**Installer für macOS, Windows x64 und Windows on ARM stehen auf der Download-Seite; eine Lizenz gilt für Mac und Windows.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Download",
            Angaben: "[scrieb.com/download](https://scrieb.com/de/download/)"
          },
          {
            Option: "Mac",
            Angaben: "Apple Silicon, ab macOS 13; keine Intel-Macs"
          },
          {
            Option: "Windows",
            Angaben: "Windows 10 (1903+) oder 11, x64 und ARM64"
          },
          {
            Option: "Speicher",
            Angaben: "8 GB empfohlen, 16 GB für das große Modell"
          },
          {
            Option: "Pro-Abo",
            Angaben: "18,99 € / Monat, 74,99 € / 6 Monate, 134,99 € / Jahr"
          },
          {
            Option: "Einmallizenz",
            Angaben: "269,99 €, aktuelle Hauptversion"
          },
          {
            Option: "Website",
            Angaben: "[scrieb.com](https://scrieb.com/de/)"
          },
          {
            Option: "Datenschutz",
            Angaben: "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "Preise inkl. MwSt. laut scrieb.com am 1. Januar 2027. Eine Lizenz gilt für eine Person auf bis zu drei Rechnern; Organisationen brauchen laut Bedingungen eine pro Nutzer. Der Anbieter erstattet auf Anfrage innerhalb von 14 Tagen nach dem Kauf."
      },
      setup: {
        id: "setup",
        title: "Scrieb einrichten",
        content: [
          "**Die Reihenfolge folgt der [Download-Seite](https://scrieb.com/de/download/) des Herstellers.**"
        ],
        numberedItems: [
          "Installer für macOS, Windows x64 oder Windows on ARM64 laden und installieren. Der Gratisplan braucht kein Konto.",
          "Das Sprachmodell laden lassen; Scrieb wählt eines passend zum Rechner. Dafür ist Internet nötig.",
          "Anruf oder Mikrofon aufnehmen oder eine Datei hineinziehen. Aufnehmen geht schon während des Modell-Downloads.",
          "Transkript öffnen, Namen korrigieren, dann die Zusammenfassung erzeugen oder neu erzeugen.",
          "Nur Pro: unter Settings → Account „Never connect to the internet“ einschalten."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Eine Grafikkarte ist optional.**"
        ],
        items: [
          "**Mac:** Apple Silicon (M1 oder neuer) mit macOS 13 oder neuer.",
          "**Windows:** Windows 10 (ab 1903) oder 11; für Snapdragon-Laptops gibt es eine native ARM64-Version.",
          "**Arbeitsspeicher:** 8 GB empfohlen; 16 GB sind für Whisper Large v3 Turbo komfortabel.",
          "**Grafik:** NVIDIA ab RTX 20, AMD und Intel Arc können beschleunigen.",
          "**Nur Prozessor:** Scrieb nutzt Whisper Small; laut Hersteller dauert eine Stunde Audio auf älteren Laptops etwa eine Stunde."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        columns: [
          "Aufgabe",
          "Modell",
          "Läuft"
        ],
        rows: [
          {
            Aufgabe: "Sprache zu Text",
            Modell: "Whisper Large v3 Turbo",
            "Läuft": "Mac; PC mit 6-GB-GPU und 16 GB RAM"
          },
          {
            Aufgabe: "Sprache zu Text",
            Modell: "Whisper Small",
            "Läuft": "Andere PCs, GPU oder CPU"
          },
          {
            Aufgabe: "Sprache zu Text",
            Modell: "Whisper Medium",
            "Läuft": "In den Einstellungen wählbar"
          },
          {
            Aufgabe: "Zusammenfassung und Chat",
            Modell: "Integriertes lokales Modell",
            "Läuft": "Auf Ihrem Rechner"
          }
        ],
        note: "Die Modelle kommen von Hugging Face. Laut Hersteller lassen sie sich auch aus von Hand kopierten Dateien installieren."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Neben der Transkription beschreibt der Anbieter diese Werkzeuge.**"
        ],
        items: [
          "**Live-Text.** Ein kleines Fenster in Menüleiste oder Tray zeigt das Transkript während der Aufnahme.",
          "**Suche und Chat.** Fragen gehen an eine oder alle Aufnahmen; die Antworten nennen die genutzten Aufnahmen.",
          "**Wortliste.** Namen und Abkürzungen lassen sich hinterlegen, damit neue Transkripte sie richtig schreiben.",
          "**Bearbeiten.** Sie korrigieren das Transkript, die Zusammenfassung entsteht aus Ihrer Fassung.",
          "**Verschlüsselung.** Die lokale Datenbank lässt sich mit einem Schlüssel im Schlüsselbund verschlüsseln."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Nach einem Kundentermin:** den Anruf aufnehmen und Zusammenfassung samt Transkript als DOCX exportieren.",
          "**Zum Wochenende:** den Chat auf „Alle Aufnahmen“ stellen und fragen, was fällig ist.",
          "**Interviews und Forschung:** Audiodateien importieren und Transkripte als TXT oder Markdown für die Analyse-Software exportieren.",
          "**Sprachnotizen:** eine Handy-Notiz hineinziehen und in Text und To-do-Liste verwandeln."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese Punkte stammen aus der Dokumentation des Herstellers.**"
        ],
        items: [
          "Die x64-Datei auf einem Snapdragon-Laptop installieren: Sie läuft emuliert und um ein Vielfaches langsamer. Nehmen Sie die ARM64-Version.",
          "Eine Version für Intel-Macs oder Linux erwarten: Beides gibt es nicht.",
          "In einem Netzwerk starten, das den Modell-Download blockiert: Laut Hersteller können Sie die Datei über eine andere Verbindung holen und als lokale Datei wählen.",
          "Erwarten, dass der Gratisplan unbegrenzt offline läuft: Er fragt beim Server an.",
          "Aufnehmen, ohne die Teilnehmenden zu informieren: Scrieb meldet sich im Anruf nicht."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Sicherheitsseite](https://scrieb.com/security/) werden Audio, Transkripte, Zusammenfassungen und Notizen lokal erstellt, verarbeitet und gespeichert und an niemanden übertragen.** Modelle kommen von Hugging Face, die App prüft beim Start auf Updates und etwa alle 30 Minuten auf Hinweise; mit Anmeldung kommen Lizenzprüfungen hinzu.",
          "Die [Datenschutzerklärung](https://scrieb.com/privacy/) nennt, was Konto und Kauf hinzufügen: E-Mail-Adresse, Geräte-ID, Lizenz- und Zahlungsdaten über Stripe sowie IP-Adressen bei Anmeldung und Kauf. Die Server stehen laut Erklärung bei DigitalOcean in Frankfurt.",
          "Die Version aus dem Mac App Store weicht ab: Apple wickelt Käufe ab, und die Gratisplan-Prüfung sendet laut Sicherheitsseite Apples App-Transaktions-ID statt eines Hashs der Rechner-ID. Die lokale Datenbank lässt sich optional verschlüsseln."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Anbieters. Seine Aussagen zu regulierten Berufen sind keine Compliance-Prüfung."
          }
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
            App: "[Meetily](/de/power-local-llm/meetily-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT gratis, Pro kostenpflichtig",
            "Wichtigster Unterschied": "Offener Meeting-Assistent; Zusammenfassung via Ollama"
          },
          {
            App: "[Humla](/de/power-local-llm/humla-review)",
            Plattformen: "Mac (Apple Silicon)",
            "Preis / Lizenz": "MIT, gratis; Cloud-Sync kostet",
            "Wichtigster Unterschied": "Offener Meeting-Notizblock; offline mit Ollama"
          },
          {
            App: "[OpenScribe](/de/power-local-llm/openscribe-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT, gratis",
            "Wichtigster Unterschied": "Arztbrief-Assistent; Notizmodell standardmäßig extern"
          }
        ],
        note: "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Scrieb kostenlos?",
            a: "Teilweise. Der Gratisplan umfasst eine Stunde Audio pro Tag ohne Kreditkarte. Bezahltarife heben die Tagesgrenze auf: 18,99 € im Monat, 74,99 € für sechs Monate, 134,99 € im Jahr oder 269,99 € als Einmallizenz."
          },
          {
            q: "Kann ich Scrieb offline nutzen?",
            a: "Mit Pro ja, nach dem einmaligen Modell-Download. Der Gratisplan fragt beim Server an; ohne Verbindung transkribiert er bis zu 20 Minuten pro Tag, wenn er am selben Tag schon online war."
          },
          {
            q: "In welchen Sprachen gibt es die Oberfläche?",
            a: "In sechzehn, darunter Deutsch, Englisch, Französisch, Spanisch, Portugiesisch, Japanisch, Koreanisch und vereinfachtes Chinesisch."
          },
          {
            q: "Kann ich ein Transkript mit dem Audio abgleichen?",
            a: "Ja. Ein Player spielt die Aufnahme ab, Sie korrigieren den Text und können mit einem anderen Modell neu transkribieren; die alte Fassung bleibt."
          },
          {
            q: "Meldet sich Scrieb im Anruf?",
            a: "Nein. Die App tritt nicht bei; informieren Sie die Teilnehmenden und holen Sie nötige Einwilligungen ein."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Ja, probieren Sie Scrieb aus, wenn Sie eine App für Mac und Windows wollen, die Anrufe ohne Bot aufnimmt, mit Sprechererkennung transkribiert und Fragen an Ihr ganzes Archiv auf dem eigenen Rechner beantwortet. Beginnen Sie mit der Gratisstunde. Darf nichts einen Server erreichen, wählen Sie Pro; wer Open Source braucht, sieht sich Meetily oder Humla an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von Scrieb](https://scrieb.com/de/): Funktionen, Tarife, Europreise und FAQ, gelesen am 1. Januar 2027.",
          "[Download-Seite](https://scrieb.com/de/download/): Anforderungen, Einrichtung und Changelog.",
          "[Sicherheitsseite](https://scrieb.com/security/): was den Server erreicht.",
          "[Datenschutzerklärung](https://scrieb.com/privacy/), [Bedingungen](https://scrieb.com/terms/) und [Impressum](https://scrieb.com/impressum/).",
          "[Open-Source-Hinweis](https://scrieb.com/opensource/): Lizenzen der Bausteine."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Meetily Review](/de/power-local-llm/meetily-review): offener lokaler Meeting-Assistent.",
          "[Humla Review](/de/power-local-llm/humla-review): Meeting-Notizblock für Apple Silicon.",
          "[OpenScribe Review](/de/power-local-llm/openscribe-review): offener Dokumentationsassistent für Praxen.",
          "[Verzeichnis für lokale KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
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
    title: "Scrieb avis : interrogez toutes vos réunions en local",
    seoTitle: "Scrieb avis : interrogez toutes vos réunions en local",
    intro: "Scrieb est une application Mac et Windows qui enregistre réunions, appels et entretiens sans bot dans l’appel. Son atout selon l’éditeur : vous pouvez interroger l’ensemble de vos enregistrements, et le chat tourne sur votre ordinateur.",
    metaDescription: "Avis Scrieb : interrogez tous vos enregistrements de réunion sur votre Mac ou PC. Une heure gratuite par jour, installation, matériel, prix et données.",
    twitterDescription: "Avis Scrieb : recherchez et interrogez vos réunions sur votre propre ordinateur. Offre gratuite, installation, matériel, prix et données.",
    audience: "Utilisateurs Mac et Windows qui veulent transcriptions, résumés et chat sur leur ordinateur, et savoir ce qui atteint tout de même un serveur.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "scrieb avis",
    targetKeywords: [
      "scrieb avis",
      "scrieb application transcription",
      "scrieb transcription hors ligne",
      "scrieb prix",
      "transcrire une réunion en local windows mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**Avec Scrieb, vous interrogez tous vos enregistrements de réunion sur votre Mac ou PC, et les réponses nomment les enregistrements utilisés, selon [l’éditeur](https://scrieb.com/fr/).** L’offre gratuite couvre une heure d’audio par jour sans compte, avec identification des interlocuteurs, résumés et chat.",
    quickAnswerTop: {
      fr: {
        question: "Scrieb vaut-il la peine d’être essayé ?",
        answer: "Il vaut l’essai si vous voulez des notes de réunion consultables créées sur votre ordinateur : l’offre gratuite donne une heure d’audio par jour sans compte, selon l’éditeur.",
        bullets: [
          "Le chat porte sur un enregistrement ou sur tous.",
          "Pro coûte 18,99 € par mois ; la licence à paiement unique 269,99 €.",
          "Mac Apple Silicon ou Windows 10 et 11."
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
        label: "Avant d’installer Scrieb",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Scrieb ?",
        anchor: "what-is-scrieb"
      },
      {
        label: "Démarrage et téléchargements",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Scrieb",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctionnalités",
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
            text: "Scrieb est un enregistreur de bureau qui transcrit en local, identifie les intervenants, résume et répond aux questions sur vos enregistrements."
          },
          {
            type: "plain-terms",
            text: "Vous enregistrez une réunion ou déposez un fichier, et l’ordinateur en tire lui-même texte et résumé ; l’éditeur dit que l’audio n’est jamais envoyé."
          }
        ],
        items: [
          "Atout : les questions portent sur tous les enregistrements et les réponses nomment ceux utilisés.",
          "Gratuit : une heure d’audio par jour, avec interlocuteurs, résumés, chat et tous les formats d’export.",
          "Capture : son de l’application et micro, micro seul, ou fichiers audio et vidéo importés.",
          "La version 1.2.8 est datée du 24 décembre 2026.",
          "Éditeur : Aleksandr Kozhevnikov, indépendant à Tarragone (Espagne) ; Smart Technologies d.o.o. (Serbie) publie l’application."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Scrieb en pratique. Cet avis s’appuie sur les pages publiées par l’éditeur, consultées le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Scrieb",
        content: "**Selon l’éditeur, votre audio reste sur votre ordinateur ; certaines données de compte et d’usage non.**",
        items: [
          "Offre gratuite : avant chaque transcription, un hash SHA-256 et la durée du fichier audio, plus un hash de l’identifiant de l’ordinateur, partent au serveur, selon la [page sécurité](https://scrieb.com/security/).",
          "Activés par défaut : statistiques d’usage et rapports de plantage, sans audio ni texte de transcription selon l’éditeur. Vous pouvez les désactiver.",
          "Hors ligne : l’offre gratuite consulte le serveur. Sans connexion, jusqu’à 20 minutes par jour sont encore transcrites si Scrieb a été en ligne plus tôt ce jour-là. Le réglage « Never connect to the internet » relève de Pro.",
          "Le consentement à l’enregistrement vous incombe, et les [conditions](https://scrieb.com/terms/) avertissent que l’IA peut omettre ou mal attribuer des mots. Ceci n’est pas un conseil juridique.",
          "Le code propre à Scrieb n’est pas open source. [Meetily](/fr/power-local-llm/meetily-review) et [Humla](/fr/power-local-llm/humla-review) sont des alternatives open source, comparées plus bas."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "Qu’est-ce que Scrieb ?",
        content: [
          "**Scrieb enregistre sur votre machine : aucun robot n’apparaît dans les appels Zoom, Teams ou Meet.** La reconnaissance avec Whisper Large v3 Turbo, Small ou Medium, l’identification des voix, les résumés et le chat tournent sur le CPU ou le GPU.",
          "Le code de Scrieb n’est pas open source. L’application s’appuie sur des bibliothèques et modèles ouverts, et l’éditeur publie le code des bibliothèques LGPL. Les résumés suivent les types entretien, réunion, cours, mémo vocal ou un modèle à vous."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Démarrage et téléchargements",
        content: [
          "**Les installateurs macOS, Windows x64 et Windows ARM sont sur la page de téléchargement ; une licence couvre Mac et Windows.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Téléchargement",
            "Détails": "[scrieb.com/download](https://scrieb.com/fr/download/)"
          },
          {
            Option: "Mac",
            "Détails": "Apple Silicon, macOS 13 ou plus ; pas de Mac Intel"
          },
          {
            Option: "Windows",
            "Détails": "Windows 10 (1903+) ou 11, x64 et ARM64"
          },
          {
            Option: "Mémoire",
            "Détails": "8 Go recommandés, 16 Go pour le grand modèle"
          },
          {
            Option: "Abonnement Pro",
            "Détails": "18,99 € / mois, 74,99 € / 6 mois, 134,99 € / an"
          },
          {
            Option: "Licence unique",
            "Détails": "269,99 €, version majeure actuelle"
          },
          {
            Option: "Site web",
            "Détails": "[scrieb.com](https://scrieb.com/fr/)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "Prix affichés sur scrieb.com le 1er janvier 2027. Une licence vaut pour une personne sur trois ordinateurs au plus ; une organisation en a besoin d’une par utilisateur, selon les conditions. L’éditeur rembourse sur demande dans les 14 jours suivant l’achat."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Scrieb",
        content: [
          "**L’ordre suit la [page de téléchargement](https://scrieb.com/fr/download/) de l’éditeur.**"
        ],
        numberedItems: [
          "Téléchargez l’installeur pour macOS, Windows x64 ou Windows ARM64 et installez-le. L’offre gratuite ne demande pas de compte.",
          "Laissez le modèle vocal se télécharger ; Scrieb en choisit un selon l’ordinateur. Internet est nécessaire.",
          "Enregistrez un appel ou le micro, ou déposez un fichier. Vous pouvez enregistrer pendant le téléchargement.",
          "Ouvrez la transcription, corrigez les noms, puis générez ou régénérez le résumé.",
          "Pro seulement : activez « Never connect to the internet » dans Settings → Account."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**La carte graphique est facultative.**"
        ],
        items: [
          "**Mac :** Apple Silicon (M1 ou plus récent) avec macOS 13 ou plus.",
          "**Windows :** Windows 10 (1903+) ou 11 ; version ARM64 native pour les portables Snapdragon.",
          "**Mémoire :** 8 Go recommandés ; 16 Go sont confortables pour Whisper Large v3 Turbo.",
          "**Graphique :** NVIDIA RTX 20 ou plus, AMD et Intel Arc peuvent accélérer.",
          "**Processeur seul :** Scrieb utilise Whisper Small ; selon l’éditeur, une heure d’audio prend environ une heure sur un portable ancien."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        columns: [
          "Tâche",
          "Modèle",
          "Exécution"
        ],
        rows: [
          {
            "Tâche": "Parole vers texte",
            "Modèle": "Whisper Large v3 Turbo",
            "Exécution": "Mac ; PC avec GPU 6 Go et 16 Go de RAM"
          },
          {
            "Tâche": "Parole vers texte",
            "Modèle": "Whisper Small",
            "Exécution": "Autres PC, GPU ou CPU"
          },
          {
            "Tâche": "Parole vers texte",
            "Modèle": "Whisper Medium",
            "Exécution": "Au choix dans les réglages"
          },
          {
            "Tâche": "Résumés et chat",
            "Modèle": "Modèle local intégré",
            "Exécution": "Sur votre ordinateur"
          }
        ],
        note: "Les modèles viennent de Hugging Face. Selon l’éditeur, ils peuvent aussi être installés à partir de fichiers copiés à la main."
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités",
        content: [
          "**Au-delà de la transcription, l’éditeur décrit ces outils.**"
        ],
        items: [
          "**Texte en direct.** Une petite fenêtre dans la barre de menus affiche la transcription pendant l’enregistrement.",
          "**Recherche et chat.** Les questions portent sur un enregistrement ou tous, et les réponses citent ceux utilisés.",
          "**Vocabulaire.** Vous listez noms et sigles pour qu’ils soient bien écrits.",
          "**Correction.** Vous corrigez la transcription et le résumé part de votre version.",
          "**Chiffrement.** La base locale peut être chiffrée avec une clé du trousseau système."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Après un rendez-vous client :** enregistrez l’appel puis exportez résumé et transcription en DOCX.",
          "**En fin de semaine :** passez le chat sur « Tous les enregistrements » et demandez ce qui est attendu.",
          "**Entretiens et recherche :** importez les fichiers audio et exportez en TXT ou Markdown vers votre logiciel d’analyse.",
          "**Mémos vocaux :** déposez une note du téléphone pour obtenir un texte et une liste de tâches."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Ces points viennent de la documentation de l’éditeur.**"
        ],
        items: [
          "Installer le fichier x64 sur un portable Snapdragon : il tourne en émulation, bien plus lentement. Prenez la version ARM64.",
          "Attendre une version pour Mac Intel ou Linux : aucune n’est proposée.",
          "Démarrer sur un réseau qui bloque le téléchargement du modèle : selon l’éditeur, récupérez le fichier par une autre connexion et choisissez le fichier local.",
          "Croire que l’offre gratuite fonctionne hors ligne sans limite : elle consulte le serveur.",
          "Enregistrer sans prévenir les participants : Scrieb ne s’annonce pas dans l’appel."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [page sécurité](https://scrieb.com/security/) indique que l’audio, les transcriptions, les résumés et les notes sont créés, traités et stockés en local, sans transmission à quiconque.** Les modèles viennent de Hugging Face, l’application cherche des mises à jour au lancement et des notifications environ toutes les 30 minutes ; la connexion au compte ajoute des contrôles de licence.",
          "La [politique de confidentialité](https://scrieb.com/privacy/) précise ce qu’ajoutent compte et achat : adresse e-mail, identifiant d’appareil, données de licence et de paiement via Stripe, adresses IP à l’inscription et à l’achat. Les serveurs sont chez DigitalOcean à Francfort, selon ce texte.",
          "La version du Mac App Store diffère : Apple gère les achats, et la vérification de l’offre gratuite envoie l’identifiant de transaction d’Apple au lieu d’un hash de l’identifiant de l’ordinateur, selon la page sécurité. La base locale peut être chiffrée en option."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s’agit des déclarations de l’éditeur. Ses propos sur les professions réglementées ne valent pas évaluation de conformité."
          }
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
            Application: "[Meetily](/fr/power-local-llm/meetily-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Édition MIT gratuite, offre Pro",
            "Différence principale": "Assistant de réunion ouvert ; résumés via Ollama"
          },
          {
            Application: "[Humla](/fr/power-local-llm/humla-review)",
            Plateformes: "Mac (puce Apple)",
            "Prix / licence": "MIT, gratuit ; synchro payante",
            "Différence principale": "Carnet de réunion ouvert ; hors ligne avec Ollama"
          },
          {
            Application: "[OpenScribe](/fr/power-local-llm/openscribe-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "MIT, gratuit",
            "Différence principale": "Scribe médical ; modèle de notes hébergé par défaut"
          }
        ],
        note: "Comparez prix, licence et plateformes sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Scrieb est-il gratuit ?",
            a: "En partie. L’offre gratuite couvre une heure d’audio par jour sans carte. Les formules payantes lèvent la limite : 18,99 € par mois, 74,99 € pour six mois, 134,99 € par an ou 269,99 € en paiement unique."
          },
          {
            q: "Peut-on utiliser Scrieb hors ligne ?",
            a: "Avec Pro, oui, après le téléchargement unique du modèle. L’offre gratuite consulte le serveur ; sans connexion elle transcrit jusqu’à 20 minutes par jour si elle a été en ligne plus tôt ce jour-là."
          },
          {
            q: "En combien de langues est l’interface ?",
            a: "Seize, dont le français, l’anglais, l’allemand, l’espagnol, le portugais, le japonais, le coréen et le chinois simplifié."
          },
          {
            q: "Peut-on vérifier une transcription avec l’audio ?",
            a: "Oui. Un lecteur rejoue l’enregistrement, vous corrigez le texte et pouvez retranscrire avec un autre modèle ; l’ancienne version est conservée."
          },
          {
            q: "Scrieb se signale-t-il dans l’appel ?",
            a: "Non. Il ne rejoint pas l’appel : prévenez les participants et recueillez le consentement requis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Oui, essayez Scrieb si vous voulez une application Mac et Windows qui enregistre les appels sans bot, transcrit avec les interlocuteurs et répond à vos questions sur toute votre archive depuis votre ordinateur. Commencez par l’heure gratuite. Si rien ne doit contacter un serveur, prenez Pro ; si vous voulez de l’open source, regardez Meetily ou Humla."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Scrieb](https://scrieb.com/fr/) : fonctions, formules, prix en euros et FAQ, consulté le 1er janvier 2027.",
          "[Page de téléchargement](https://scrieb.com/fr/download/) : configuration, installation et journal des versions.",
          "[Page sécurité](https://scrieb.com/security/) : ce qui atteint le serveur.",
          "[Politique de confidentialité](https://scrieb.com/privacy/), [conditions](https://scrieb.com/terms/) et [mentions légales](https://scrieb.com/impressum/).",
          "[Notice open source](https://scrieb.com/opensource/) : licences des composants."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Meetily : notre avis](/fr/power-local-llm/meetily-review) : assistant de réunion local open source.",
          "[Humla : notre avis](/fr/power-local-llm/humla-review) : bloc-notes de réunion pour Apple Silicon.",
          "[OpenScribe : notre avis](/fr/power-local-llm/openscribe-review) : assistant de notes médicales open source.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) : d’autres outils."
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
    title: "Scrieb reseña: pregunta a todas tus reuniones en local",
    seoTitle: "Scrieb reseña: pregunta a todas tus reuniones en local",
    intro: "Scrieb es una app para Mac y Windows que graba reuniones, llamadas y entrevistas sin bot en la llamada. Su punto fuerte según el fabricante: puedes preguntar sobre todas tus grabaciones y el chat se ejecuta en tu ordenador.",
    metaDescription: "Reseña de Scrieb: pregunta a todas tus reuniones grabadas en tu Mac o PC. Una hora gratis al día, instalación, hardware, precios y qué llega al servidor.",
    twitterDescription: "Reseña de Scrieb: busca y pregunta en tus reuniones grabadas desde tu ordenador. Plan gratis, instalación, hardware, precios y datos.",
    audience: "Usuarios de Mac y Windows que quieren transcripciones, resúmenes y chat en su propio ordenador y saber qué llega aun así a un servidor.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "scrieb opiniones",
    targetKeywords: [
      "scrieb opiniones",
      "scrieb app de transcripción",
      "scrieb transcripción sin conexión",
      "scrieb precios",
      "transcribir reuniones en local windows mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**Con Scrieb puedes preguntar sobre todas tus reuniones grabadas en tu Mac o PC, y las respuestas citan las grabaciones usadas, según [el fabricante](https://scrieb.com/es/).** El plan gratuito cubre una hora de audio al día sin cuenta, con identificación de hablantes, resúmenes y chat.",
    quickAnswerTop: {
      es: {
        question: "¿Merece la pena probar Scrieb?",
        answer: "Merece la pena si quieres notas de reuniones consultables creadas en tu ordenador: el plan gratuito da una hora de audio al día sin cuenta, según el fabricante.",
        bullets: [
          "El chat consulta una grabación o todas.",
          "Pro cuesta 18,99 € al mes; la licencia de pago único, 269,99 €.",
          "Mac con Apple Silicon o Windows 10 y 11."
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
        label: "Antes de instalar Scrieb",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Scrieb?",
        anchor: "what-is-scrieb"
      },
      {
        label: "Primeros pasos y descargas",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar y configurar Scrieb",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Soporte de modelos locales",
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
            text: "Scrieb es una grabadora de escritorio que transcribe en local, identifica hablantes, resume y responde preguntas sobre tus grabaciones."
          },
          {
            type: "plain-terms",
            text: "Grabas una reunión o sueltas un archivo y el propio ordenador lo convierte en texto y resumen; según el desarrollador, el audio nunca se sube."
          }
        ],
        items: [
          "Punto fuerte: las preguntas abarcan todas las grabaciones y las respuestas citan las usadas.",
          "Gratis: una hora de audio al día, con hablantes, resúmenes, chat y todos los formatos de exportación.",
          "Captura: audio de la app y micrófono, solo micrófono o archivos de audio y vídeo importados.",
          "La versión 1.2.8 tiene fecha del 24 de diciembre de 2026.",
          "Fabricante: Aleksandr Kozhevnikov, autónomo en Tarragona, España; Smart Technologies d.o.o. (Serbia) publica la app."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Scrieb de forma práctica. Esta reseña se basa en las páginas publicadas por el fabricante, consultadas el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Scrieb",
        content: "**Según el fabricante, tu audio se queda en el ordenador; algunos datos de cuenta y uso no.**",
        items: [
          "Plan gratuito: antes de cada transcripción se envían al servidor un hash SHA-256 y la duración del archivo de audio, más un hash del identificador del equipo, según la [página de seguridad](https://scrieb.com/security/).",
          "Activados por defecto: estadísticas de uso e informes de fallos, sin audio ni texto transcrito según el fabricante. Puedes desactivarlos.",
          "Sin conexión: el plan gratuito consulta al servidor. Sin conexión aún transcribe hasta 20 minutos al día si Scrieb estuvo en línea antes ese día. El ajuste «Never connect to the internet» es de Pro.",
          "El consentimiento para grabar es tu responsabilidad, y los [términos](https://scrieb.com/terms/) avisan de que la IA puede omitir o atribuir mal palabras. Esto no es asesoramiento legal.",
          "El código propio de Scrieb no es de código abierto. [Meetily](/es/power-local-llm/meetily-review) y [Humla](/es/power-local-llm/humla-review) son alternativas abiertas, comparadas más abajo."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "¿Qué es Scrieb?",
        content: [
          "**Scrieb graba en tu equipo, así que ningún bot aparece en Zoom, Teams o Meet.** El reconocimiento con Whisper Large v3 Turbo, Small o Medium, la identificación de voces, los resúmenes y el chat se ejecutan en la CPU o la GPU.",
          "El código propio de Scrieb no es abierto. Usa bibliotecas y modelos abiertos, y el desarrollador publica el código de las bibliotecas LGPL. Hay resúmenes de entrevista, reunión, clase, nota de voz o uno propio."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Primeros pasos y descargas",
        content: [
          "**Los instaladores para macOS, Windows x64 y Windows ARM están en la página de descarga; una licencia cubre Mac y Windows.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Descarga",
            Detalles: "[scrieb.com/download](https://scrieb.com/es/download/)"
          },
          {
            "Opción": "Mac",
            Detalles: "Apple Silicon, macOS 13 o posterior; sin Mac Intel"
          },
          {
            "Opción": "Windows",
            Detalles: "Windows 10 (1903+) u 11, x64 y ARM64"
          },
          {
            "Opción": "Memoria",
            Detalles: "8 GB recomendados, 16 GB para el modelo grande"
          },
          {
            "Opción": "Suscripción Pro",
            Detalles: "18,99 € al mes, 74,99 € / 6 meses, 134,99 € al año"
          },
          {
            "Opción": "Licencia única",
            Detalles: "269,99 €, versión principal actual"
          },
          {
            "Opción": "Web",
            Detalles: "[scrieb.com](https://scrieb.com/es/)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "Precios en euros según scrieb.com el 1 de enero de 2027. Los precios en tu país pueden variar según impuestos locales. Una licencia es para una persona en hasta tres equipos; una organización necesita una por usuario, según los términos. El fabricante reembolsa si lo pides en los 14 días siguientes a la compra."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar y configurar Scrieb",
        content: [
          "**El orden sigue la [página de descarga](https://scrieb.com/es/download/) del fabricante.**"
        ],
        numberedItems: [
          "Descarga el instalador para macOS, Windows x64 o Windows ARM64 e instálalo. El plan gratuito no pide cuenta.",
          "Deja que se descargue el modelo de voz; Scrieb elige uno según el equipo. Hace falta internet.",
          "Graba una llamada o el micrófono, o arrastra un archivo. Puedes grabar mientras se descarga el modelo.",
          "Abre la transcripción, corrige nombres y genera o regenera el resumen.",
          "Solo Pro: activa «Never connect to the internet» en Settings → Account."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**La tarjeta gráfica es opcional.**"
        ],
        items: [
          "**Mac:** Apple Silicon (M1 o posterior) con macOS 13 o posterior.",
          "**Windows:** Windows 10 (1903+) u 11; hay versión ARM64 nativa para portátiles Snapdragon.",
          "**Memoria:** 8 GB recomendados; 16 GB van holgados para Whisper Large v3 Turbo.",
          "**Gráficos:** NVIDIA RTX 20 o posterior, AMD e Intel Arc pueden acelerar.",
          "**Solo procesador:** Scrieb usa Whisper Small; según el fabricante, una hora de audio tarda cerca de una hora en un portátil antiguo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Soporte de modelos locales",
        columns: [
          "Tarea",
          "Modelo",
          "Dónde"
        ],
        rows: [
          {
            Tarea: "Voz a texto",
            Modelo: "Whisper Large v3 Turbo",
            "Dónde": "Mac; PC con GPU de 6 GB y 16 GB de RAM"
          },
          {
            Tarea: "Voz a texto",
            Modelo: "Whisper Small",
            "Dónde": "Otros PC, GPU o CPU"
          },
          {
            Tarea: "Voz a texto",
            Modelo: "Whisper Medium",
            "Dónde": "Seleccionable en ajustes"
          },
          {
            Tarea: "Resúmenes y chat",
            Modelo: "Modelo local integrado",
            "Dónde": "En tu ordenador"
          }
        ],
        note: "Los modelos se descargan de Hugging Face. Según el fabricante, también se pueden instalar desde archivos copiados a mano."
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Además de transcribir, el fabricante describe estas herramientas.**"
        ],
        items: [
          "**Texto en directo.** Una ventana pequeña en la barra de menús muestra la transcripción mientras grabas.",
          "**Búsqueda y chat.** Las preguntas pueden abarcar una grabación o todas, y las respuestas citan las usadas.",
          "**Vocabulario.** Puedes listar nombres y siglas para que se escriban bien.",
          "**Edición.** Corriges la transcripción y el resumen parte de tu versión.",
          "**Cifrado.** La base de datos local puede cifrarse con una clave del llavero del sistema."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Tras una reunión con un cliente:** graba la llamada y exporta resumen y transcripción en DOCX.",
          "**Al final de la semana:** pon el chat en «Todas las grabaciones» y pregunta qué vence.",
          "**Entrevistas e investigación:** importa los audios y exporta en TXT o Markdown para tu software de análisis.",
          "**Notas de voz:** arrastra una nota del móvil y obtén texto y lista de tareas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Estos puntos salen de la documentación del fabricante.**"
        ],
        items: [
          "Instalar el archivo x64 en un portátil Snapdragon: funciona emulado y mucho más lento. Usa la versión ARM64.",
          "Esperar una versión para Mac Intel o Linux: no existe.",
          "Empezar en una red que bloquea la descarga del modelo: según el fabricante, descarga el archivo por otra conexión y elige el archivo local.",
          "Esperar que el plan gratuito funcione sin conexión sin límite: consulta al servidor.",
          "Grabar sin avisar a los participantes: Scrieb no se anuncia en la llamada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [página de seguridad](https://scrieb.com/security/) afirma que audio, transcripciones, resúmenes y notas se crean, procesan y guardan en local y no se transmiten a nadie.** Los modelos se descargan de Hugging Face, la app busca actualizaciones al abrirse y avisos cada 30 minutos aproximadamente; iniciar sesión añade comprobaciones de licencia.",
          "La [política de privacidad](https://scrieb.com/privacy/) detalla lo que añaden cuenta y compra: correo, identificador del dispositivo, datos de licencia y pago vía Stripe, e IP al registrarse y comprar. Los servidores están en DigitalOcean, en Fráncfort, según la política.",
          "La versión de Mac App Store es distinta: Apple gestiona las compras y la comprobación del plan gratuito envía el identificador de transacción de Apple en lugar de un hash del equipo, según la página de seguridad. La base de datos local se puede cifrar de forma opcional."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del fabricante. Lo que dice sobre profesiones reguladas no es una evaluación de cumplimiento."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Edición MIT gratis, plan Pro",
            "Diferencia principal": "Asistente de reuniones abierto; resúmenes con Ollama"
          },
          {
            "Aplicación": "[Humla](/es/power-local-llm/humla-review)",
            Plataformas: "Mac (Apple Silicon)",
            "Precio / licencia": "MIT, gratis; sincronización de pago",
            "Diferencia principal": "Bloc de reuniones abierto; sin conexión con Ollama"
          },
          {
            "Aplicación": "[OpenScribe](/es/power-local-llm/openscribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "MIT, gratis",
            "Diferencia principal": "Escriba médico; modelo de notas alojado por defecto"
          }
        ],
        note: "Compara precio, licencia y plataformas en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Scrieb es gratis?",
            a: "En parte. El plan gratuito cubre una hora de audio al día sin tarjeta. Los planes de pago quitan el límite: 18,99 € al mes, 74,99 € por seis meses, 134,99 € al año o 269,99 € en un pago único."
          },
          {
            q: "¿Puedo usar Scrieb sin conexión?",
            a: "Con Pro sí, tras descargar el modelo una vez. El plan gratuito consulta al servidor; sin conexión transcribe hasta 20 minutos al día si estuvo en línea antes ese día."
          },
          {
            q: "¿En qué idiomas está la interfaz?",
            a: "En dieciséis, entre ellos español, inglés, alemán, francés, portugués, japonés, coreano y chino simplificado."
          },
          {
            q: "¿Puedo cotejar la transcripción con el audio?",
            a: "Sí. Un reproductor vuelve a sonar la grabación, corriges el texto y puedes transcribir con otro modelo; la versión anterior se conserva."
          },
          {
            q: "¿Scrieb se anuncia en la llamada?",
            a: "No. No entra en ella: avisa a los participantes y pide el consentimiento que exija la ley."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Sí, prueba Scrieb si quieres una app para Mac y Windows que grabe llamadas sin bot, transcriba con hablantes y responda sobre todo tu archivo desde tu ordenador. Empieza con la hora gratis. Si nada debe contactar con un servidor, elige Pro; si necesitas código abierto, mira Meetily o Humla."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Scrieb](https://scrieb.com/es/): funciones, planes, precios en euros y preguntas, consultada el 1 de enero de 2027.",
          "[Página de descarga](https://scrieb.com/es/download/): requisitos, instalación y registro de cambios.",
          "[Página de seguridad](https://scrieb.com/security/): qué llega al servidor.",
          "[Política de privacidad](https://scrieb.com/privacy/), [términos](https://scrieb.com/terms/) y [aviso legal](https://scrieb.com/impressum/).",
          "[Aviso de código abierto](https://scrieb.com/opensource/): licencias de los componentes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Meetily](/es/power-local-llm/meetily-review): asistente de reuniones local y abierto.",
          "[Reseña de Humla](/es/power-local-llm/humla-review): bloc de reuniones para Apple Silicon.",
          "[Reseña de OpenScribe](/es/power-local-llm/openscribe-review): asistente de notas médicas abierto.",
          "[Directorio de software de IA local](/es/directory): más herramientas."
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
    title: "Scrieb análise: pergunte a todas as reuniões localmente",
    seoTitle: "Scrieb análise: pergunte a todas as reuniões localmente",
    intro: "O Scrieb é um app para Mac e Windows que grava reuniões, chamadas e entrevistas sem bot na chamada. O destaque, segundo o fabricante: você pode fazer perguntas sobre todas as gravações, e o chat roda no seu computador.",
    metaDescription: "Análise do Scrieb: pergunte a todas as reuniões gravadas no seu Mac ou PC. Uma hora grátis por dia, instalação, hardware, preços e o que vai ao servidor.",
    twitterDescription: "Análise do Scrieb: pesquise e pergunte sobre reuniões gravadas no seu computador. Plano grátis, instalação, hardware, preços e dados.",
    audience: "Usuários de Mac e Windows que querem transcrições, resumos e chat no próprio computador e saber o que ainda chega a um servidor.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "scrieb análise",
    targetKeywords: [
      "scrieb análise",
      "scrieb app de transcrição",
      "scrieb transcrição offline",
      "scrieb preço",
      "transcrever reuniões localmente windows mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**Com o Scrieb você pergunta sobre todas as reuniões gravadas no seu Mac ou PC, e as respostas citam as gravações usadas, segundo [o fabricante](https://scrieb.com/pt/).** O plano grátis cobre uma hora de áudio por dia sem conta, com identificação de falantes, resumos e chat.",
    quickAnswerTop: {
      pt: {
        question: "Vale a pena testar o Scrieb?",
        answer: "Vale a pena se você quer notas de reunião pesquisáveis feitas no seu computador: o plano grátis dá uma hora de áudio por dia sem conta, segundo o fabricante.",
        bullets: [
          "O chat consulta uma gravação ou todas.",
          "O Pro custa US$ 19,99 por mês; a licença única, US$ 279,99.",
          "Mac com Apple Silicon ou Windows 10 e 11."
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
        label: "Antes de instalar o Scrieb",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Scrieb?",
        anchor: "what-is-scrieb"
      },
      {
        label: "Primeiros passos e downloads",
        anchor: "get-it"
      },
      {
        label: "Como instalar e configurar o Scrieb",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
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
            text: "O Scrieb é um gravador de mesa que transcreve localmente, identifica quem fala, resume e responde perguntas sobre as gravações."
          },
          {
            type: "plain-terms",
            text: "Você grava uma reunião ou solta um arquivo e o próprio computador gera texto e resumo; segundo o desenvolvedor, o áudio nunca é enviado."
          }
        ],
        items: [
          "Destaque: as perguntas abrangem todas as gravações e as respostas citam as usadas.",
          "Grátis: uma hora de áudio por dia, com falantes, resumos, chat e todos os formatos de exportação.",
          "Captura: áudio do app e microfone, só microfone ou arquivos de áudio e vídeo importados.",
          "A versão 1.2.8 é datada de 24 de dezembro de 2026.",
          "Fabricante: Aleksandr Kozhevnikov, autônomo em Tarragona, Espanha; a Smart Technologies d.o.o. (Sérvia) publica o app."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Scrieb na prática. Esta análise se baseia nas páginas publicadas pelo fabricante, consultadas em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Scrieb",
        content: "**Segundo o fabricante, seu áudio fica no computador; alguns dados de conta e uso não.**",
        items: [
          "Plano grátis: antes de cada transcrição, um hash SHA-256 e a duração do arquivo de áudio, mais um hash do ID do computador, vão ao servidor, segundo a [página de segurança](https://scrieb.com/security/).",
          "Ativados por padrão: estatísticas de uso e relatórios de falha, sem áudio nem texto transcrito segundo o fabricante. Você pode desativá-los.",
          "Offline: o plano grátis consulta o servidor. Sem conexão, ainda transcreve até 20 minutos por dia se o Scrieb esteve on-line antes no mesmo dia. A opção “Never connect to the internet” é do Pro.",
          "O consentimento para gravar é sua responsabilidade, e os [termos](https://scrieb.com/terms/) avisam que a IA pode omitir ou atribuir palavras errado. Isto não é aconselhamento jurídico.",
          "O código próprio do Scrieb não é aberto. [Meetily](/pt/power-local-llm/meetily-review) e [Humla](/pt/power-local-llm/humla-review) são alternativas de código aberto, comparadas abaixo."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "O que é o Scrieb?",
        content: [
          "**O Scrieb grava na sua máquina, então nenhum bot aparece no Zoom, Teams ou Meet.** O reconhecimento com Whisper Large v3 Turbo, Small ou Medium, a identificação de vozes, os resumos e o chat rodam na CPU ou GPU.",
          "O código do próprio Scrieb não é aberto. Ele usa bibliotecas e modelos abertos, e o desenvolvedor publica o código das bibliotecas LGPL. Há resumos de entrevista, reunião, aula, nota de voz ou um seu."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Primeiros passos e downloads",
        content: [
          "**Os instaladores para macOS, Windows x64 e Windows ARM estão na página de download; uma licença cobre Mac e Windows.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Download",
            Detalhes: "[scrieb.com/download](https://scrieb.com/pt/download/)"
          },
          {
            "Opção": "Mac",
            Detalhes: "Apple Silicon, macOS 13 ou superior; sem Macs Intel"
          },
          {
            "Opção": "Windows",
            Detalhes: "Windows 10 (1903+) ou 11, x64 e ARM64"
          },
          {
            "Opção": "Memória",
            Detalhes: "8 GB recomendados, 16 GB para o modelo grande"
          },
          {
            "Opção": "Assinatura Pro",
            Detalhes: "US$ 19,99 por mês, US$ 79,99 / 6 meses, US$ 139,99 por ano"
          },
          {
            "Opção": "Licença única",
            Detalhes: "US$ 279,99, versão principal atual"
          },
          {
            "Opção": "Site",
            Detalhes: "[scrieb.com](https://scrieb.com/pt/)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "Preços listados em scrieb.com em 1º de janeiro de 2027, e o registro de versões indica cobrança em dólares para países sem moeda local listada, como o Brasil. Os preços no Brasil podem variar bastante devido a impostos de importação. Uma licença vale para uma pessoa em até três computadores; organizações precisam de uma por usuário, segundo os termos. O fabricante reembolsa se você pedir em até 14 dias após a compra."
      },
      setup: {
        id: "setup",
        title: "Como instalar e configurar o Scrieb",
        content: [
          "**A ordem segue a [página de download](https://scrieb.com/pt/download/) do fabricante.**"
        ],
        numberedItems: [
          "Baixe o instalador para macOS, Windows x64 ou Windows ARM64 e instale. O plano grátis não exige conta.",
          "Deixe o modelo de voz baixar; o Scrieb escolhe um conforme o computador. É preciso internet.",
          "Grave uma chamada ou o microfone, ou arraste um arquivo. Dá para gravar enquanto o modelo baixa.",
          "Abra a transcrição, corrija os nomes e gere ou regere o resumo.",
          "Só no Pro: ative “Never connect to the internet” em Settings → Account."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**A placa de vídeo é opcional.**"
        ],
        items: [
          "**Mac:** Apple Silicon (M1 ou superior) com macOS 13 ou superior.",
          "**Windows:** Windows 10 (1903+) ou 11; há versão ARM64 nativa para notebooks Snapdragon.",
          "**Memória:** 8 GB recomendados; 16 GB são confortáveis para o Whisper Large v3 Turbo.",
          "**Gráficos:** NVIDIA RTX 20 ou superior, AMD e Intel Arc podem acelerar.",
          "**Só processador:** o Scrieb usa Whisper Small; segundo o fabricante, uma hora de áudio leva cerca de uma hora num notebook antigo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        columns: [
          "Tarefa",
          "Modelo",
          "Onde roda"
        ],
        rows: [
          {
            Tarefa: "Fala para texto",
            Modelo: "Whisper Large v3 Turbo",
            "Onde roda": "Mac; PC com GPU de 6 GB e 16 GB de RAM"
          },
          {
            Tarefa: "Fala para texto",
            Modelo: "Whisper Small",
            "Onde roda": "Outros PCs, GPU ou CPU"
          },
          {
            Tarefa: "Fala para texto",
            Modelo: "Whisper Medium",
            "Onde roda": "Selecionável nos ajustes"
          },
          {
            Tarefa: "Resumos e chat",
            Modelo: "Modelo local integrado",
            "Onde roda": "No seu computador"
          }
        ],
        note: "Os modelos vêm do Hugging Face. Segundo o fabricante, também podem ser instalados a partir de arquivos copiados manualmente."
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Além de transcrever, o fabricante descreve estas ferramentas.**"
        ],
        items: [
          "**Texto ao vivo.** Uma pequena janela na barra de menus mostra a transcrição durante a gravação.",
          "**Busca e chat.** As perguntas podem abranger uma gravação ou todas, e as respostas citam as usadas.",
          "**Vocabulário.** Você lista nomes e siglas para serem escritos corretamente.",
          "**Edição.** Você corrige a transcrição e o resumo parte da sua versão.",
          "**Criptografia.** O banco local pode ser criptografado com uma chave do chaveiro do sistema."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Depois de uma reunião com cliente:** grave a chamada e exporte resumo e transcrição em DOCX.",
          "**No fim da semana:** coloque o chat em “Todas as gravações” e pergunte o que vence.",
          "**Entrevistas e pesquisa:** importe os áudios e exporte em TXT ou Markdown para o software de análise.",
          "**Notas de voz:** arraste uma nota do celular e obtenha texto e lista de tarefas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Estes pontos vêm da documentação do fabricante.**"
        ],
        items: [
          "Instalar o arquivo x64 num notebook Snapdragon: ele roda emulado e muito mais lento. Use a versão ARM64.",
          "Esperar versão para Mac Intel ou Linux: não existe.",
          "Começar numa rede que bloqueia o download do modelo: segundo o fabricante, baixe o arquivo por outra conexão e escolha o arquivo local.",
          "Esperar que o plano grátis funcione offline sem limite: ele consulta o servidor.",
          "Gravar sem avisar os participantes: o Scrieb não se anuncia na chamada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [página de segurança](https://scrieb.com/security/) afirma que áudio, transcrições, resumos e notas são criados, processados e guardados localmente e não são transmitidos a ninguém.** Os modelos vêm do Hugging Face, o app procura atualizações ao abrir e avisos a cada 30 minutos aproximadamente; entrar na conta acrescenta verificações de licença.",
          "A [política de privacidade](https://scrieb.com/privacy/) mostra o que conta e compra acrescentam: e-mail, ID do aparelho, dados de licença e pagamento via Stripe e IP no cadastro e na compra. Os servidores ficam na DigitalOcean, em Frankfurt, segundo a política.",
          "A versão da Mac App Store é diferente: a Apple cuida das compras, e a verificação do plano grátis envia o ID de transação do app da Apple em vez de um hash do computador, segundo a página de segurança. O banco de dados local pode ser criptografado opcionalmente."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do fabricante. O que ele diz sobre profissões regulamentadas não é uma avaliação de conformidade."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Meetily](/pt/power-local-llm/meetily-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Edição MIT grátis, plano Pro",
            "Principal diferença": "Assistente de reuniões aberto; resumos via Ollama"
          },
          {
            Aplicativo: "[Humla](/pt/power-local-llm/humla-review)",
            Plataformas: "Mac (Apple Silicon)",
            "Preço / licença": "MIT, grátis; sincronização paga",
            "Principal diferença": "Bloco de reuniões aberto; offline com Ollama"
          },
          {
            Aplicativo: "[OpenScribe](/pt/power-local-llm/openscribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "MIT, grátis",
            "Principal diferença": "Escriba médico; modelo de notas hospedado por padrão"
          }
        ],
        note: "Compare preço, licença e plataformas na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Scrieb é grátis?",
            a: "Em parte. O plano grátis cobre uma hora de áudio por dia sem cartão. Os planos pagos tiram o limite: US$ 19,99 por mês, US$ 79,99 por seis meses, US$ 139,99 por ano ou US$ 279,99 em pagamento único."
          },
          {
            q: "Posso usar o Scrieb offline?",
            a: "Com o Pro, sim, depois de baixar o modelo uma vez. O plano grátis consulta o servidor; sem conexão transcreve até 20 minutos por dia se esteve on-line antes no mesmo dia."
          },
          {
            q: "Em quais idiomas está a interface?",
            a: "Em dezesseis, entre eles português, inglês, alemão, francês, espanhol, japonês, coreano e chinês simplificado."
          },
          {
            q: "Posso conferir a transcrição com o áudio?",
            a: "Sim. Um player toca a gravação, você corrige o texto e pode transcrever com outro modelo; a versão antiga é mantida."
          },
          {
            q: "O Scrieb se anuncia na chamada?",
            a: "Não. Ele não entra nela: avise os participantes e obtenha o consentimento exigido por lei."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Sim, experimente o Scrieb se quiser um app para Mac e Windows que grave chamadas sem bot, transcreva com falantes e responda sobre todo o seu arquivo no próprio computador. Comece pela hora grátis. Se nada puder contatar um servidor, escolha o Pro; se precisar de código aberto, veja Meetily ou Humla."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Scrieb](https://scrieb.com/pt/): recursos, planos e perguntas, consultado em 1º de janeiro de 2027; os preços em dólar vêm de [scrieb.com](https://scrieb.com/).",
          "[Página de download](https://scrieb.com/pt/download/): requisitos, instalação e registro de versões.",
          "[Página de segurança](https://scrieb.com/security/): o que chega ao servidor.",
          "[Política de privacidade](https://scrieb.com/privacy/), [termos](https://scrieb.com/terms/) e [aviso legal](https://scrieb.com/impressum/).",
          "[Aviso de código aberto](https://scrieb.com/opensource/): licenças dos componentes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review): assistente de reuniões local e aberto.",
          "[Análise do Humla](/pt/power-local-llm/humla-review): bloco de reuniões para Apple Silicon.",
          "[Análise do OpenScribe](/pt/power-local-llm/openscribe-review): assistente de notas médicas aberto.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas."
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
    title: "Scriebレビュー：全会議の録音に手元で質問できる",
    seoTitle: "Scriebレビュー：全会議の録音に手元で質問できる",
    intro: "Scriebは、通話にボットを入れずに会議、通話、インタビューを録音するMac・Windows向けアプリです。提供元によると最大の特長は、すべての録音を横断して質問でき、そのチャットが自分のパソコン上で動くことです。",
    metaDescription: "Scriebレビュー。Mac・PC上で全録音に横断して質問できます。無料プランは1日1時間。導入手順、必要な機器、料金、サーバーに届く情報をまとめました。",
    twitterDescription: "Scriebレビュー。会議録音を自分のパソコンで検索して質問。無料プラン、導入手順、必要な機器、料金、データの流れ。",
    audience: "文字起こし、要約、チャットを自分のパソコンで処理したく、サーバーに届く情報も知りたいMac・Windows利用者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Scrieb レビュー",
    targetKeywords: [
      "Scrieb レビュー",
      "Scrieb 文字起こしアプリ",
      "Scrieb オフライン 文字起こし",
      "Scrieb 料金",
      "会議 ローカル 文字起こし Windows Mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**ScriebではMacやPC上ですべての会議録音に質問でき、回答には参照した録音が示されます（[提供元](https://scrieb.com/ja/)による）。** 無料プランはアカウント不要で1日1時間分の音声に対応し、話者識別、要約、チャットを使えます。",
    quickAnswerTop: {
      ja: {
        question: "Scriebは試す価値がありますか？",
        answer: "自分のパソコンで作る検索できる会議メモがほしいなら試す価値があります。提供元によると無料プランはアカウント不要で1日1時間分使えます。",
        bullets: [
          "チャットは1件でも全録音でも質問できます。",
          "Proは月￥2,380、買い切りライセンスは￥33,200です。",
          "Apple SiliconのMac、またはWindows 10と11。"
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
        label: "Scriebを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Scriebとは？",
        anchor: "what-is-scrieb"
      },
      {
        label: "はじめ方とダウンロード",
        anchor: "get-it"
      },
      {
        label: "Scriebの導入手順",
        anchor: "setup"
      },
      {
        label: "必要な機器",
        anchor: "hardware-requirements"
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
            text: "Scriebは録音をローカルで文字起こしし、話者を区別し、要約して質問にも答えるデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "会議を録音するかファイルを入れると、パソコン自身が文章と要約を作ります。提供元は音声をアップロードしないとしています。"
          }
        ],
        items: [
          "特長：全録音を横断して質問でき、回答に参照した録音が示されます。",
          "無料：1日1時間分。話者識別、要約、チャット、全書き出し形式を含みます。",
          "録音：アプリの音声とマイク、マイクのみ、音声・動画ファイルの取り込み。",
          "バージョン1.2.8の日付は2026年12月24日です。",
          "提供者：スペイン・タラゴナの個人事業主Aleksandr Kozhevnikov。配布はSmart Technologies d.o.o.（セルビア）。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはScriebを実機テストしていません。本レビューは提供元の公開ページ（2027年1月1日に確認）に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Scriebを入れる前に",
        content: "**提供元によると音声は手元に残りますが、アカウントや利用状況の一部は外へ送られます。**",
        items: [
          "無料プラン：文字起こしのたびに、音声ファイルのSHA-256ハッシュと長さ、PCのIDのハッシュがサーバーに送られます（[セキュリティページ](https://scrieb.com/security/)）。",
          "初期状態でオン：利用統計とクラッシュ報告です。提供元は音声や文字起こし本文を含まないとしており、オフにできます。",
          "オフライン：無料プランはサーバーに確認します。接続がなくても、その日に一度オンラインになっていれば1日20分まで文字起こしできます。「Never connect to the internet」設定はProの機能です。",
          "録音の同意を得るのは利用者の責任です。[利用規約](https://scrieb.com/terms/)はAIが語を落としたり話者を誤ったりする可能性を注意しています。これは法的助言ではありません。",
          "Scrieb本体のコードはオープンソースではありません。オープンな代替の[Meetily](/ja/power-local-llm/meetily-review)と[Humla](/ja/power-local-llm/humla-review)は下で比較します。"
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "Scriebとは？",
        content: [
          "**Scriebは手元の端末で録音するため、Zoom、Teams、Meetにボットは現れません。** Whisper Large v3 Turbo、Small、Mediumによる認識、話者識別、要約、チャットはCPUかGPUで動きます。",
          "Scrieb本体のコードはオープンソースではありません。オープンなライブラリとモデルを使い、LGPLライブラリのソースは公開されています。インターフェースは日本語を含む16言語で、要約は録音の言語で作られます。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "はじめ方とダウンロード",
        content: [
          "**macOS、Windows x64、Windows ARMのインストーラーがダウンロードページにあり、1ライセンスでMacとWindowsを使えます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "ダウンロード",
            "内容": "[scrieb.com/download](https://scrieb.com/ja/download/)"
          },
          {
            "項目": "Mac",
            "内容": "Apple Silicon、macOS 13以降。Intel Macは非対応"
          },
          {
            "項目": "Windows",
            "内容": "Windows 10（1903以降）か11、x64とARM64"
          },
          {
            "項目": "メモリ",
            "内容": "8 GB推奨、大型モデルは16 GBが快適"
          },
          {
            "項目": "Proサブスク",
            "内容": "月￥2,380、6か月￥9,580、年￥16,580"
          },
          {
            "項目": "買い切り",
            "内容": "￥33,200（現行メジャー版）"
          },
          {
            "項目": "公式サイト",
            "内容": "[scrieb.com](https://scrieb.com/ja/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "価格は2027年1月1日時点のscrieb.com日本語ページの表示です。利用規約では、ライセンスは1人につき3台まで、組織は利用者ごとに1つ必要です。購入から14日以内の依頼で返金されます。画面と要約の見出しは日本語に対応しています。"
      },
      setup: {
        id: "setup",
        title: "Scriebの導入手順",
        content: [
          "**順番は提供元の[ダウンロードページ](https://scrieb.com/ja/download/)に沿っています。**"
        ],
        numberedItems: [
          "macOS、Windows x64、Windows ARM64のインストーラーを入手して導入します。無料プランはアカウント不要です。",
          "音声認識モデルをダウンロードします。Scriebが機器に合うものを選びます。ここはネット接続が必要です。",
          "通話かマイクを録音するか、ファイルを入れます。モデルのダウンロード中も録音できます。",
          "文字起こしを開いて名前を直し、要約を作成または再作成します。",
          "Proのみ：Settings → Accountで「Never connect to the internet」をオンにします。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要な機器",
        content: [
          "**グラフィックカードは任意です。**"
        ],
        items: [
          "**Mac：** Apple Silicon（M1以降）とmacOS 13以降。",
          "**Windows：** Windows 10（1903以降）か11。Snapdragon搭載ノート向けにARM64版があります。",
          "**メモリ：** 8 GB推奨。Whisper Large v3 Turboには16 GBが快適です。",
          "**GPU：** NVIDIA RTX 20以降、AMD、Intel Arcで高速化できます。",
          "**CPUのみ：** Whisper Smallを使います。提供元によると古いノートPCでは1時間の音声に約1時間かかります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        columns: [
          "用途",
          "モデル",
          "実行環境"
        ],
        rows: [
          {
            "用途": "音声認識",
            "モデル": "Whisper Large v3 Turbo",
            "実行環境": "Mac、6 GB GPUと16 GB RAMのPC"
          },
          {
            "用途": "音声認識",
            "モデル": "Whisper Small",
            "実行環境": "その他のPC（GPUかCPU）"
          },
          {
            "用途": "音声認識",
            "モデル": "Whisper Medium",
            "実行環境": "設定で選択可能"
          },
          {
            "用途": "要約とチャット",
            "モデル": "内蔵ローカルモデル",
            "実行環境": "自分のパソコン"
          }
        ],
        note: "モデルはHugging Faceから取得します。提供元によると、手動でコピーしたファイルからも導入できます。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**文字起こし以外に、提供元は次の機能を説明しています。**"
        ],
        items: [
          "**ライブ表示。** メニューバーやトレイの小窓で、録音中に文字が出ます。",
          "**検索とチャット。** 1件または全録音に質問でき、答えには参照した録音が示されます。",
          "**語彙登録。** 名前や略語を登録して表記をそろえられます。",
          "**編集。** 文字起こしを直すと、要約は修正版から作られます。",
          "**暗号化。** ローカルのデータベースはOSのキーチェーンの鍵で暗号化できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**顧客との打ち合わせ後：** 通話を録音し、要約と文字起こしをDOCXで書き出します。",
          "**週末の確認：** チャットを「すべての録音」にして、期限のある作業を尋ねます。",
          "**インタビューと調査：** 音声を取り込み、TXTやMarkdownで分析ソフトへ渡します。",
          "**音声メモ：** スマホのメモを入れて、文章とToDoリストにします。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        content: [
          "**以下は提供元の資料に基づきます。**"
        ],
        items: [
          "Snapdragon搭載ノートにx64版を入れる：エミュレーションになり大幅に遅くなります。ARM64版を使います。",
          "Intel MacやLinux版を期待する：どちらもありません。",
          "モデルの取得がブロックされるネットワークで始める：提供元によると、別の回線でファイルを取得し、ローカルファイルを選べます。",
          "無料プランが無制限にオフラインで動くと考える：サーバーへの確認があります。",
          "参加者に伝えずに録音する：Scriebは通話内で自分を知らせません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[セキュリティページ](https://scrieb.com/security/)は、音声、文字起こし、要約、メモはローカルで作成・処理・保存され、外部に送らないとしています。** モデルはHugging Faceから取得し、起動時に更新、約30分ごとに通知を確認します。サインインするとライセンス確認が加わります。",
          "[プライバシーポリシー](https://scrieb.com/privacy/)によると、アカウントと購入ではメールアドレス、端末ID、Stripeで扱うライセンスと支払いの記録、登録・購入時のIPアドレスが加わります。サーバーはフランクフルトのDigitalOceanです。",
          "Mac App Store版は異なります。購入はAppleが扱い、無料プランの確認ではPCのIDのハッシュの代わりにAppleのアプリ取引IDが送られます（セキュリティページ）。ローカルのデータベースは任意で暗号化できます。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは提供元の申告です。規制職種に関する同社の記述は適合性の評価ではありません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替手段",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "MIT無料版と有料Pro",
            "主な違い": "オープンな会議アシスタント。要約はOllama"
          },
          {
            "アプリ": "[Humla](/ja/power-local-llm/humla-review)",
            "対応環境": "Mac（Apple Silicon）",
            "価格 / ライセンス": "MIT、無料。同期は有料",
            "主な違い": "オープンな会議ノート。Ollamaでオフライン"
          },
          {
            "アプリ": "[OpenScribe](/ja/power-local-llm/openscribe-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "MIT、無料",
            "主な違い": "医療向け記録支援。既定の要約モデルは外部"
          }
        ],
        note: "価格・ライセンス・対応環境は各アプリのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Scriebは無料ですか？",
            a: "一部は無料です。無料プランはカード不要で1日1時間分です。有料プランは上限がなくなり、月￥2,380、6か月￥9,580、年￥16,580、買い切り￥33,200です。"
          },
          {
            q: "Scriebはオフラインで使えますか？",
            a: "Proなら、モデルを一度ダウンロードした後はオフラインで使えます。無料プランはサーバーに確認し、その日に一度オンラインになっていれば接続なしで1日20分まで文字起こしできます。"
          },
          {
            q: "画面の表示言語は？",
            a: "日本語、英語、ドイツ語、フランス語、韓国語、簡体字中国語などを含む16言語です。"
          },
          {
            q: "音声と照らして確認できますか？",
            a: "できます。再生して本文を直し、別のモデルで再文字起こしも可能で、旧版は残ります。"
          },
          {
            q: "通話で録音中だと通知されますか？",
            a: "されません。通話には参加しないため、相手に録音を伝え、必要な同意を得てください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "ボットなしで通話を録音し、話者付きで文字起こしして、録音全体への質問に自分のパソコンで答えるMac・Windowsアプリを求めるなら、Scriebは試すのがおすすめです。まず無料の1日1時間から始めてください。何もサーバーに接続させたくないならPro、オープンソースが必要ならMeetilyやHumlaを検討してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Scrieb公式サイト](https://scrieb.com/ja/)：機能、プラン、円価格、よくある質問（2027年1月1日確認）。",
          "[ダウンロードページ](https://scrieb.com/ja/download/)：動作要件、導入手順、変更履歴。",
          "[セキュリティページ](https://scrieb.com/security/)：サーバーに届く情報。",
          "[プライバシーポリシー](https://scrieb.com/privacy/)、[利用規約](https://scrieb.com/terms/)、[法的表示](https://scrieb.com/impressum/)。",
          "[オープンソース表示](https://scrieb.com/opensource/)：構成要素のライセンス。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review)：ローカル動作のオープンな会議アシスタント。",
          "[Humlaレビュー](/ja/power-local-llm/humla-review)：Apple Silicon向け会議ノート。",
          "[OpenScribeレビュー](/ja/power-local-llm/openscribe-review)：オープンソースの医療記録支援。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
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
    title: "Scrieb 评测：在自己电脑上向全部会议录音提问",
    seoTitle: "Scrieb 评测：在自己电脑上向全部会议录音提问",
    intro: "Scrieb 是一款 Mac 和 Windows 应用，录制会议、通话和访谈时不会让机器人加入通话。厂商称其亮点是可以跨全部录音提问，而且聊天功能在您自己的电脑上运行。",
    metaDescription: "Scrieb 评测：在自己的 Mac 或电脑上向全部会议录音提问。免费版每天 1 小时，含安装步骤、硬件要求、价格，以及哪些信息会发送到服务器。",
    twitterDescription: "Scrieb 评测：在自己的电脑上搜索并询问会议录音。免费版、安装步骤、硬件要求、价格与数据流向。",
    audience: "希望在自己电脑上完成转写、摘要和对话，并想知道哪些信息仍会到达服务器的 Mac 和 Windows 用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Scrieb 评测",
    targetKeywords: [
      "Scrieb 评测",
      "Scrieb 转写软件",
      "Scrieb 离线转写",
      "Scrieb 价格",
      "本地会议转写 Windows Mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**据[厂商](https://scrieb.com/zh/)介绍，Scrieb 让您在自己的 Mac 或电脑上向全部会议录音提问，回答会注明引用了哪些录音。** 免费版无需账户，每天可处理 1 小时音频，包含说话人识别、摘要和 AI 对话。",
    quickAnswerTop: {
      zh: {
        question: "Scrieb 值得一试吗？",
        answer: "如果您想要在自己电脑上生成、可搜索的会议记录，值得一试：厂商称免费版无需账户，每天可处理 1 小时音频。",
        bullets: [
          "对话可针对单条录音或全部录音。",
          "Pro 每月 US$19.99，一次性许可 US$279.99。",
          "Apple Silicon Mac，或 Windows 10 和 11。"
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
        label: "安装 Scrieb 之前",
        anchor: "before-you-install"
      },
      {
        label: "Scrieb 是什么？",
        anchor: "what-is-scrieb"
      },
      {
        label: "上手与下载",
        anchor: "get-it"
      },
      {
        label: "如何安装和设置 Scrieb",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "功能",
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
            text: "Scrieb 是一款桌面录音转写工具，在本地识别发言人、生成摘要并回答关于录音的问题。"
          },
          {
            type: "plain-terms",
            text: "录一场会议或拖入一个文件，电脑自己把它变成文字和摘要；厂商称音频从不上传。"
          }
        ],
        items: [
          "亮点：可跨全部录音提问，回答注明引用的录音。",
          "免费：每天 1 小时音频，含说话人识别、摘要、对话和全部导出格式。",
          "录音：应用声音加麦克风、仅麦克风，或导入音视频文件。",
          "1.2.8 版的日期为 2026 年 12 月 24 日。",
          "厂商：西班牙塔拉戈纳的个体经营者 Aleksandr Kozhevnikov；由 Smart Technologies d.o.o.（塞尔维亚）发布。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Scrieb 做实际上手测试。本评测依据厂商公开页面（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Scrieb 之前",
        content: "**厂商称音频留在您的电脑上，但部分账户和使用数据会发送出去。**",
        items: [
          "免费版：据[安全页面](https://scrieb.com/security/)，每次转写前会向服务器发送音频文件的 SHA-256 哈希和时长，以及电脑 ID 的哈希。",
          "默认开启：使用统计和崩溃报告，厂商称不含音频或转写文字，可以关闭。",
          "离线：免费版需向服务器核对。没有网络时，如果当天此前联过网，每天仍可转写最多 20 分钟。“Never connect to the internet”设置属于 Pro。",
          "录音须由您自行取得同意；[使用条款](https://scrieb.com/terms/)提醒 AI 可能遗漏或错误归属词语。本文不构成法律建议。",
          "Scrieb 自有代码并非开源。开源替代品 [Meetily](/zh/power-local-llm/meetily-review) 和 [Humla](/zh/power-local-llm/humla-review) 见下文对比。"
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "Scrieb 是什么？",
        content: [
          "**Scrieb 在本机录音，因此 Zoom、Teams 或 Meet 里不会出现机器人。** Whisper Large v3 Turbo、Small 或 Medium 的识别，以及发言人区分、摘要和对话都在 CPU 或 GPU 上运行。",
          "Scrieb 自身代码并非开源。它使用开源库和模型，厂商公开了 LGPL 库的源码。摘要类型有访谈、会议、讲座、语音备忘或自定义，并以录音所用语言输出。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "上手与下载",
        content: [
          "**下载页提供 macOS、Windows x64 和 Windows ARM 安装包，一个许可同时用于 Mac 和 Windows。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "下载",
            "说明": "[scrieb.com/download](https://scrieb.com/zh/download/)"
          },
          {
            "项目": "Mac",
            "说明": "Apple Silicon，macOS 13 及以上；不支持 Intel Mac"
          },
          {
            "项目": "Windows",
            "说明": "Windows 10（1903+）或 11，x64 与 ARM64"
          },
          {
            "项目": "内存",
            "说明": "建议 8 GB，大模型用 16 GB 更从容"
          },
          {
            "项目": "Pro 订阅",
            "说明": "每月 US$19.99，6 个月 US$79.99，每年 US$139.99"
          },
          {
            "项目": "一次性许可",
            "说明": "US$279.99，当前主版本"
          },
          {
            "项目": "官网",
            "说明": "[scrieb.com](https://scrieb.com/zh/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "价格为 scrieb.com 英文页面 2027 年 1 月 1 日所列的美元价。中文页面另列有人民币通行证：1 个月 ¥118、6 个月 ¥468、12 个月 ¥768、永久 ¥1,898，中国大陆可用微信支付。据条款，一个许可供一人在最多三台电脑上使用，机构需按用户购买。购买后 14 天内可申请退款。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 Scrieb",
        content: [
          "**步骤顺序依据厂商的[下载页面](https://scrieb.com/zh/download/)。**"
        ],
        numberedItems: [
          "下载 macOS、Windows x64 或 Windows ARM64 安装程序并安装。免费版无需账户。",
          "等待语音模型下载，Scrieb 会按电脑选择模型。此步需要联网；厂商称在中国大陆会自动从镜像下载。",
          "录制通话或麦克风，或拖入文件。模型下载期间也可以录音。",
          "打开转写稿，改正人名，再生成或重新生成摘要。",
          "仅 Pro：在 Settings → Account 中打开“Never connect to the internet”。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**显卡不是必需的。**"
        ],
        items: [
          "**Mac：** Apple Silicon（M1 及以上），macOS 13 及以上。",
          "**Windows：** Windows 10（1903+）或 11；Snapdragon 笔记本有原生 ARM64 版。",
          "**内存：** 建议 8 GB；运行 Whisper Large v3 Turbo 时 16 GB 更从容。",
          "**显卡：** NVIDIA RTX 20 系列及以上、AMD、Intel Arc 可加速。",
          "**仅处理器：** 使用 Whisper Small；厂商称旧笔记本处理 1 小时音频约需 1 小时。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "任务",
          "模型",
          "运行位置"
        ],
        rows: [
          {
            "任务": "语音转文字",
            "模型": "Whisper Large v3 Turbo",
            "运行位置": "Mac；6 GB 显卡和 16 GB 内存的电脑"
          },
          {
            "任务": "语音转文字",
            "模型": "Whisper Small",
            "运行位置": "其他电脑，显卡或处理器"
          },
          {
            "任务": "语音转文字",
            "模型": "Whisper Medium",
            "运行位置": "可在设置中选择"
          },
          {
            "任务": "摘要与对话",
            "模型": "内置本地模型",
            "运行位置": "您的电脑上"
          }
        ],
        note: "模型从 Hugging Face 下载。厂商称也可用手动复制的文件安装。"
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**除转写外，厂商还介绍了以下工具。**"
        ],
        items: [
          "**实时文字。** 菜单栏或托盘的小窗口在录音时显示文字。",
          "**搜索与对话。** 可针对单条或全部录音提问，回答会注明所用录音。",
          "**自定义词汇。** 可登记人名和缩写，让新转写按你的写法。",
          "**编辑。** 修改转写稿后，摘要依据修改版生成。",
          "**加密。** 本地数据库可用系统钥匙串中的密钥加密。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**客户会议后：** 录下通话，把摘要和转写稿导出为 DOCX。",
          "**周末回顾：** 把对话切换到“全部录音”，询问有哪些到期事项。",
          "**访谈与研究：** 导入音频，导出 TXT 或 Markdown 供分析软件使用。",
          "**语音备忘：** 拖入手机录音，得到文字和待办清单。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下内容来自厂商文档。**"
        ],
        items: [
          "在 Snapdragon 笔记本上安装 x64 版：只能模拟运行，速度慢很多。请用 ARM64 版。",
          "以为有 Intel Mac 或 Linux 版：两者都没有。",
          "在屏蔽模型下载的网络上开始：厂商称可换一个网络下载文件，再选择本地文件。",
          "以为免费版可以无限离线使用：它需要向服务器核对。",
          "未告知与会者就录音：Scrieb 不会在通话中自行提示。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[安全页面](https://scrieb.com/security/)称音频、转写、摘要和笔记都在本地生成、处理和保存，不向任何方传输。** 模型从 Hugging Face 下载，应用启动时检查更新、约每 30 分钟检查通知，登录后还会核验许可。",
          "[隐私政策](https://scrieb.com/privacy/)列出账户和购买带来的数据：邮箱、设备 ID、经 Stripe 处理的许可与付款记录，以及注册和购买时的 IP。政策称服务器为 DigitalOcean 法兰克福。",
          "Mac App Store 版有所不同：购买由 Apple 处理，据安全页面，免费版核对发送的是 Apple 的应用交易 ID，而非电脑 ID 哈希。本地数据库可选择加密。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为厂商声明。其关于受监管行业的说法不等于合规评估。"
          }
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
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "MIT 免费版，另有付费 Pro",
            "主要区别": "开源会议助手，摘要用 Ollama"
          },
          {
            "应用": "[Humla](/zh/power-local-llm/humla-review)",
            "平台": "Mac（Apple 芯片）",
            "价格 / 许可": "MIT 免费；云同步收费",
            "主要区别": "开源会议笔记，配合 Ollama 可离线"
          },
          {
            "应用": "[OpenScribe](/zh/power-local-llm/openscribe-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "MIT，免费",
            "主要区别": "医疗记录助手，默认笔记模型为托管服务"
          }
        ],
        note: "价格、许可和平台请以各应用自己的页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Scrieb 免费吗？",
            a: "部分免费。免费版无需银行卡，每天可处理 1 小时音频。付费方案取消每日上限：每月 US$19.99、6 个月 US$79.99、每年 US$139.99，或一次性 US$279.99。"
          },
          {
            q: "Scrieb 能离线使用吗？",
            a: "Pro 可以，在一次性下载模型之后即可。免费版需向服务器核对；如果当天此前联过网，断网时每天仍可转写最多 20 分钟。"
          },
          {
            q: "界面支持哪些语言？",
            a: "共 16 种，包括简体中文、英语、德语、法语、西班牙语、日语和韩语。"
          },
          {
            q: "能对照音频核对文字吗？",
            a: "可以。播放录音、修改文字，也可换模型重新转写，旧版本会保留。"
          },
          {
            q: "Scrieb 会在通话中提示自己吗？",
            a: "不会。它不加入通话，请告知参与者正在录音并取得法律要求的同意。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果您想要一款 Mac 和 Windows 应用，录通话时不加机器人、转写时区分说话人，并在自己电脑上回答关于全部录音的问题，值得试试 Scrieb。先从每天 1 小时的免费版开始。若任何内容都不得连接服务器，请选 Pro；若需要开源，请看 Meetily 或 Humla。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Scrieb 官网](https://scrieb.com/zh/)：功能、方案与常见问题（2027 年 1 月 1 日查阅）；美元价格见[英文页面](https://scrieb.com/)。",
          "[下载页面](https://scrieb.com/zh/download/)：系统要求、安装步骤和更新日志。",
          "[安全页面](https://scrieb.com/security/)：哪些信息到达服务器。",
          "[隐私政策](https://scrieb.com/privacy/)、[使用条款](https://scrieb.com/terms/)和[法律声明](https://scrieb.com/impressum/)。",
          "[开源声明](https://scrieb.com/opensource/)：组件许可。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Meetily 评测](/zh/power-local-llm/meetily-review)：开源本地会议助手。",
          "[Humla 评测](/zh/power-local-llm/humla-review)：Apple Silicon 会议笔记。",
          "[OpenScribe 评测](/zh/power-local-llm/openscribe-review)：开源医疗记录助手。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    title: "مراجعة Scrieb: اسأل كل اجتماعاتك على حاسوبك",
    seoTitle: "مراجعة Scrieb: اسأل كل اجتماعاتك على حاسوبك",
    intro: "Scrieb تطبيق لـ Mac وWindows يسجل الاجتماعات والمكالمات والمقابلات دون روبوت داخل المكالمة. وأبرز ما يميزه بحسب المطور: يمكنك طرح الأسئلة عبر جميع تسجيلاتك، وتعمل المحادثة على حاسوبك.",
    metaDescription: "مراجعة Scrieb: اسأل جميع تسجيلات اجتماعاتك على حاسوبك. ساعة مجانية يومياً، وخطوات الإعداد والعتاد والأسعار وما يصل إلى الخادم.",
    twitterDescription: "مراجعة Scrieb: ابحث واسأل في تسجيلات اجتماعاتك على حاسوبك. الخطة المجانية والإعداد والعتاد والأسعار وتدفق البيانات.",
    audience: "مستخدمو Mac وWindows الذين يريدون التفريغ والملخصات والمحادثة على حواسيبهم، ويريدون معرفة ما يصل مع ذلك إلى الخادم.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Scrieb",
    targetKeywords: [
      "مراجعة Scrieb",
      "تطبيق Scrieb للتفريغ",
      "تفريغ صوتي دون اتصال",
      "أسعار Scrieb",
      "تفريغ الاجتماعات محلياً Windows Mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**يتيح لك Scrieb طرح الأسئلة عبر جميع تسجيلات اجتماعاتك على حاسوبك، وتذكر الإجابات التسجيلات المستخدمة، بحسب [المطور](https://scrieb.com/).** تغطي الخطة المجانية ساعة صوت يومياً دون حساب، مع تمييز المتحدثين والملخصات والمحادثة.",
    quickAnswerTop: {
      ar: {
        question: "هل يستحق Scrieb التجربة؟",
        answer: "يستحق التجربة إذا أردت ملاحظات اجتماعات قابلة للبحث تُنشأ على حاسوبك: تمنحك الخطة المجانية ساعة صوت يومياً دون حساب، بحسب المطور.",
        bullets: [
          "تعمل المحادثة على تسجيل واحد أو على الكل.",
          "Pro بسعر US$19.99 شهرياً، ورخصة الدفع مرة واحدة US$279.99.",
          "Mac بمعالج Apple Silicon أو Windows 10 و11."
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
        label: "قبل تثبيت Scrieb",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Scrieb؟",
        anchor: "what-is-scrieb"
      },
      {
        label: "البدء والتنزيل",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Scrieb",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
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
            text: "Scrieb مسجّل لسطح المكتب يفرّغ محلياً ويميز المتحدثين ويلخص ويجيب عن أسئلة حول تسجيلاتك."
          },
          {
            type: "plain-terms",
            text: "تسجل اجتماعاً أو تُفلت ملفاً فيحوله الحاسوب نفسه إلى نص وملخص، ويقول المطوّر إن الصوت لا يُرفع أبداً."
          }
        ],
        items: [
          "الميزة: تشمل الأسئلة جميع التسجيلات وتذكر الإجابات ما استُخدم منها.",
          "مجاناً: ساعة صوت يومياً مع تمييز المتحدثين والملخصات والمحادثة وكل صيغ التصدير.",
          "التسجيل: صوت التطبيق مع الميكروفون، أو الميكروفون وحده، أو استيراد ملفات صوت وفيديو.",
          "تاريخ الإصدار 1.2.8 هو 24 ديسمبر 2026.",
          "المطور: Aleksandr Kozhevnikov، يعمل لحسابه في تاراغونا بإسبانيا؛ وتنشر التطبيق شركة Smart Technologies d.o.o. (صربيا)."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Scrieb عملياً. تستند هذه المراجعة إلى صفحات المطور المنشورة، وقُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Scrieb",
        content: "**يقول المطور إن الصوت يبقى على حاسوبك، لكن بعض بيانات الحساب والاستخدام لا تبقى.**",
        items: [
          "الخطة المجانية: قبل كل تفريغ تُرسل إلى الخادم بصمة SHA-256 ومدة الملف الصوتي وبصمة لمعرّف الحاسوب، بحسب [صفحة الأمان](https://scrieb.com/security/).",
          "مفعّلة افتراضياً: إحصاءات الاستخدام وتقارير الأعطال، ويقول المطور إنها لا تحمل صوتاً ولا نص تفريغ، ويمكنك إيقافها.",
          "دون اتصال: الخطة المجانية تتحقق من الخادم. دون اتصال يبقى التفريغ ممكناً حتى 20 دقيقة يومياً إذا كان Scrieb متصلاً في وقت سابق من اليوم نفسه. إعداد «Never connect to the internet» خاص بـ Pro.",
          "الحصول على الموافقة على التسجيل مسؤوليتك، وتنبّه [الشروط](https://scrieb.com/terms/) إلى أن الذكاء الاصطناعي قد يحذف كلمات أو ينسبها خطأ. هذا ليس استشارة قانونية.",
          "شيفرة Scrieb الخاصة ليست مفتوحة المصدر. [Meetily](/ar/power-local-llm/meetily-review) و[Humla](/ar/power-local-llm/humla-review) بديلان مفتوحان تجري مقارنتهما أدناه."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "ما هو Scrieb؟",
        content: [
          "**يسجل Scrieb على جهازك، فلا يظهر روبوت في مكالمات Zoom أو Teams أو Meet.** ويعمل التعرف على الكلام بنماذج Whisper Large v3 Turbo أو Small أو Medium، مع تمييز المتحدثين والملخصات والمحادثة على CPU أو GPU.",
          "شيفرة Scrieb نفسه ليست مفتوحة المصدر. وهو يستخدم مكتبات ونماذج مفتوحة، وينشر المطوّر مصدر مكتبات LGPL. ومن أنواع الملخصات المقابلة والاجتماع والمحاضرة والملاحظة الصوتية أو نوع تكتبه بنفسك."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "البدء والتنزيل",
        content: [
          "**مثبّتات macOS وWindows x64 وWindows ARM متاحة في صفحة التنزيل، ورخصة واحدة تغطي Mac وWindows.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "التنزيل",
            "التفاصيل": "[scrieb.com/download](https://scrieb.com/download/)"
          },
          {
            "الخيار": "Mac",
            "التفاصيل": "Apple Silicon وmacOS 13 أو أحدث؛ لا دعم لأجهزة Intel"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "Windows 10 (1903+) أو 11، بمعماريتي x64 وARM64"
          },
          {
            "الخيار": "الذاكرة",
            "التفاصيل": "يوصى بـ 8 GB، و16 GB مريحة للنموذج الكبير"
          },
          {
            "الخيار": "اشتراك Pro",
            "التفاصيل": "US$19.99 شهرياً، US$79.99 لستة أشهر، US$139.99 سنوياً"
          },
          {
            "الخيار": "رخصة لمرة واحدة",
            "التفاصيل": "US$279.99 للإصدار الرئيسي الحالي"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[scrieb.com](https://scrieb.com/)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "الأسعار كما وردت في scrieb.com في 1 يناير 2027. الرخصة لشخص واحد على ثلاثة حواسيب كحد أقصى، وتحتاج المؤسسات إلى رخصة لكل مستخدم بحسب الشروط. يرد المطور المبلغ عند الطلب خلال 14 يوماً من الشراء."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Scrieb",
        content: [
          "**الترتيب بحسب [صفحة التنزيل](https://scrieb.com/download/) لدى المطور.**"
        ],
        numberedItems: [
          "نزّل المثبّت لنظام macOS أو Windows x64 أو Windows ARM64 وثبّته. الخطة المجانية لا تتطلب حساباً.",
          "انتظر تنزيل نموذج الكلام؛ يختار Scrieb نموذجاً يناسب حاسوبك. تلزم هنا شبكة الإنترنت.",
          "سجّل مكالمة أو الميكروفون أو أسقط ملفاً. يمكنك التسجيل أثناء تنزيل النموذج.",
          "افتح التفريغ وصحح الأسماء ثم أنشئ الملخص أو أعد إنشاءه.",
          "في Pro فقط: فعّل «Never connect to the internet» من Settings → Account."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**بطاقة الرسوميات اختيارية.**"
        ],
        items: [
          "**Mac:** معالج Apple Silicon (M1 أو أحدث) مع macOS 13 أو أحدث.",
          "**Windows:** الإصدار 10 (1903+) أو 11؛ وهناك نسخة ARM64 أصلية لحواسيب Snapdragon.",
          "**الذاكرة:** يوصى بـ 8 GB، و16 GB مريحة لنموذج Whisper Large v3 Turbo.",
          "**الرسوميات:** يمكن لبطاقات NVIDIA RTX 20 وما بعدها وAMD وIntel Arc تسريع العمل.",
          "**المعالج وحده:** يستخدم Scrieb نموذج Whisper Small؛ ويقول المطور إن ساعة صوت تستغرق نحو ساعة على حاسوب محمول قديم."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المهمة",
          "النموذج",
          "مكان التشغيل"
        ],
        rows: [
          {
            "المهمة": "تحويل الكلام إلى نص",
            "النموذج": "Whisper Large v3 Turbo",
            "مكان التشغيل": "Mac؛ وحاسوب ببطاقة 6 GB وذاكرة 16 GB"
          },
          {
            "المهمة": "تحويل الكلام إلى نص",
            "النموذج": "Whisper Small",
            "مكان التشغيل": "الحواسيب الأخرى، بالبطاقة أو المعالج"
          },
          {
            "المهمة": "تحويل الكلام إلى نص",
            "النموذج": "Whisper Medium",
            "مكان التشغيل": "يُختار من الإعدادات"
          },
          {
            "المهمة": "الملخصات والمحادثة",
            "النموذج": "نموذج محلي مدمج",
            "مكان التشغيل": "على حاسوبك"
          }
        ],
        note: "تُنزّل النماذج من Hugging Face. ويقول المطور إنه يمكن أيضاً تثبيتها من ملفات منسوخة يدوياً."
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**إلى جانب التفريغ، يصف المطور هذه الأدوات.**"
        ],
        items: [
          "**نص مباشر.** نافذة صغيرة في شريط القوائم تعرض النص أثناء التسجيل.",
          "**بحث ومحادثة.** يمكن السؤال عن تسجيل واحد أو الكل، وتذكر الإجابات التسجيلات المستخدمة.",
          "**مفردات مخصصة.** تضيف الأسماء والاختصارات لتُكتب بطريقتك.",
          "**التحرير.** تصحح النص فيُكتب الملخص من نسختك.",
          "**التشفير.** يمكن تشفير قاعدة البيانات المحلية بمفتاح في سلسلة مفاتيح النظام."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**بعد اجتماع مع عميل:** سجّل المكالمة ثم صدّر الملخص والتفريغ بصيغة DOCX.",
          "**في نهاية الأسبوع:** حوّل المحادثة إلى «كل التسجيلات» واسأل عن المستحق.",
          "**المقابلات والبحث:** استورد الملفات الصوتية وصدّر النص بصيغة TXT أو Markdown لبرنامج التحليل.",
          "**المذكرات الصوتية:** أسقط ملاحظة من الهاتف لتحصل على نص وقائمة مهام."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**هذه النقاط مأخوذة من وثائق المطور.**"
        ],
        items: [
          "تثبيت ملف x64 على حاسوب Snapdragon: يعمل بالمحاكاة وأبطأ بكثير. استخدم نسخة ARM64.",
          "انتظار نسخة لأجهزة Mac بمعالج Intel أو لنظام Linux: لا توجد أي منهما.",
          "البدء على شبكة تحجب تنزيل النموذج: يقول المطور إنه يمكنك تنزيل الملف عبر اتصال آخر ثم اختيار الملف المحلي.",
          "توقع أن تعمل الخطة المجانية دون اتصال بلا حدود: فهي تتحقق من الخادم.",
          "التسجيل دون إبلاغ المشاركين: لا يعلن Scrieb عن نفسه في المكالمة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [صفحة الأمان](https://scrieb.com/security/) إن الصوت والنصوص والملخصات والملاحظات تُنشأ وتُعالج وتُحفظ محلياً ولا تُرسَل إلى أحد.** وتُنزَّل النماذج من Hugging Face، ويتحقق التطبيق من التحديثات عند التشغيل ومن الإشعارات كل 30 دقيقة تقريباً، ويضيف تسجيل الدخول فحوص الترخيص.",
          "وتذكر [سياسة الخصوصية](https://scrieb.com/privacy/) ما يضيفه الحساب والشراء: البريد الإلكتروني ومعرّف الجهاز وسجلات الترخيص والدفع عبر Stripe وعنوان IP عند التسجيل والشراء. والخوادم لدى DigitalOcean في فرانكفورت بحسب السياسة.",
          "تختلف نسخة Mac App Store: تتولى Apple المشتريات، ويرسل فحص الخطة المجانية معرّف معاملة التطبيق من Apple بدلاً من بصمة معرّف الحاسوب، بحسب صفحة الأمان. ويمكن اختيارياً تشفير قاعدة البيانات المحلية."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطور، وما يقوله عن المهن الخاضعة للتنظيم ليس تقييماً للامتثال."
          }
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
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "إصدار MIT مجاني وخطة Pro",
            "الفرق الأساسي": "مساعد اجتماعات مفتوح؛ ملخصات عبر Ollama"
          },
          {
            "التطبيق": "[Humla](/ar/power-local-llm/humla-review)",
            "المنصات": "Mac (Apple Silicon)",
            "السعر / الترخيص": "MIT مجاني؛ المزامنة مدفوعة",
            "الفرق الأساسي": "دفتر اجتماعات مفتوح؛ دون اتصال مع Ollama"
          },
          {
            "التطبيق": "[OpenScribe](/ar/power-local-llm/openscribe-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "MIT، مجاني",
            "الفرق الأساسي": "مدوّن طبي؛ نموذج الملاحظات مستضاف افتراضياً"
          }
        ],
        note: "قارن السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Scrieb مجاني؟",
            a: "جزئياً. تغطي الخطة المجانية ساعة صوت يومياً دون بطاقة. وترفع الخطط المدفوعة الحد: US$19.99 شهرياً، أو US$79.99 لستة أشهر، أو US$139.99 سنوياً، أو US$279.99 لمرة واحدة."
          },
          {
            q: "هل يمكن استخدام Scrieb دون اتصال؟",
            a: "مع Pro نعم، بعد تنزيل النموذج مرة واحدة. الخطة المجانية تتحقق من الخادم؛ ودون اتصال تفرّغ حتى 20 دقيقة يومياً إذا كانت متصلة في وقت سابق من اليوم نفسه."
          },
          {
            q: "ما لغات الواجهة؟",
            a: "ست عشرة لغة، منها الإنجليزية والألمانية والفرنسية والإسبانية والبرتغالية واليابانية والكورية والصينية المبسطة، ولم ترد العربية."
          },
          {
            q: "هل يمكنني مطابقة النص مع الصوت؟",
            a: "نعم. يشغّل المشغّل التسجيل فتصحح النص، ويمكن إعادة التفريغ بنموذج آخر مع الاحتفاظ بالنسخة السابقة."
          },
          {
            q: "هل يعلن Scrieb عن نفسه في المكالمة؟",
            a: "لا. إنه لا ينضم إليها، فأبلغ المشاركين واحصل على الموافقة التي يشترطها القانون."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "نعم، جرّب Scrieb إذا أردت تطبيقاً لـ Mac وWindows يسجل المكالمات دون روبوت، ويفرّغها مع تمييز المتحدثين، ويجيب عن أسئلتك حول أرشيفك كله على حاسوبك. ابدأ بالساعة المجانية. وإذا كان يجب ألا يتصل أي شيء بخادم فاختر Pro، وإذا احتجت إلى المصدر المفتوح فاطّلع على Meetily أو Humla."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Scrieb](https://scrieb.com/): الميزات والخطط والأسعار والأسئلة الشائعة، وقُرئ في 1 يناير 2027.",
          "[صفحة التنزيل](https://scrieb.com/download/): المتطلبات والإعداد وسجل التغييرات.",
          "[صفحة الأمان](https://scrieb.com/security/): ما يصل إلى الخادم.",
          "[سياسة الخصوصية](https://scrieb.com/privacy/) و[الشروط](https://scrieb.com/terms/) و[الإشعار القانوني](https://scrieb.com/impressum/).",
          "[إشعار المصدر المفتوح](https://scrieb.com/opensource/): تراخيص المكونات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review): مساعد اجتماعات محلي مفتوح المصدر.",
          "[مراجعة Humla](/ar/power-local-llm/humla-review): دفتر اجتماعات لأجهزة Apple Silicon.",
          "[مراجعة OpenScribe](/ar/power-local-llm/openscribe-review): مساعد توثيق طبي مفتوح المصدر.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى."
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
    title: "Scrieb 리뷰: 모든 회의 녹음에 내 PC에서 질문",
    seoTitle: "Scrieb 리뷰: 모든 회의 녹음에 내 PC에서 질문",
    intro: "Scrieb는 통화에 봇을 넣지 않고 회의, 통화, 인터뷰를 녹음하는 Mac·Windows 앱입니다. 개발사에 따르면 가장 큰 강점은 모든 녹음을 대상으로 질문할 수 있고, 그 채팅이 내 컴퓨터에서 실행된다는 점입니다.",
    metaDescription: "Scrieb 리뷰: 내 Mac이나 PC에서 모든 회의 녹음에 질문하세요. 하루 1시간 무료, 설정 단계, 하드웨어, 가격, 서버로 가는 정보를 정리했습니다.",
    twitterDescription: "Scrieb 리뷰: 내 컴퓨터에서 회의 녹음을 검색하고 질문합니다. 무료 플랜, 설정, 하드웨어, 가격, 데이터 흐름.",
    audience: "받아쓰기, 요약, 채팅을 내 컴퓨터에서 처리하고, 그래도 서버에 전달되는 정보를 알고 싶은 Mac·Windows 사용자를 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Scrieb 리뷰",
    targetKeywords: [
      "Scrieb 리뷰",
      "Scrieb 받아쓰기 앱",
      "Scrieb 오프라인 전사",
      "Scrieb 가격",
      "회의 로컬 전사 Windows Mac"
    ],
    current_models_mentioned: [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    leadAnswerBlock: "**[개발사](https://scrieb.com/ko/)에 따르면 Scrieb로는 내 Mac이나 PC에서 모든 회의 녹음에 질문할 수 있고, 답변에는 사용한 녹음이 표시됩니다.** 무료 플랜은 계정 없이 하루 1시간의 음성을 지원하며 화자 분리, 요약, 채팅이 포함됩니다.",
    quickAnswerTop: {
      ko: {
        question: "Scrieb는 써 볼 만합니까?",
        answer: "내 컴퓨터에서 만들어지는 검색 가능한 회의 기록을 원한다면 써 볼 만합니다. 개발사에 따르면 무료 플랜은 계정 없이 하루 1시간을 제공합니다.",
        bullets: [
          "채팅은 녹음 하나 또는 전체를 대상으로 합니다.",
          "Pro는 월 US$19.99, 일회성 라이선스는 US$279.99입니다.",
          "Apple Silicon Mac 또는 Windows 10, 11."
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
        label: "Scrieb 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "Scrieb란 무엇입니까?",
        anchor: "what-is-scrieb"
      },
      {
        label: "시작하기와 다운로드",
        anchor: "get-it"
      },
      {
        label: "Scrieb 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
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
            text: "Scrieb은 녹음을 로컬에서 받아쓰고 화자를 구분해 요약하며 질문에도 답하는 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "회의를 녹음하거나 파일을 넣으면 컴퓨터가 직접 글과 요약을 만듭니다. 개발사는 오디오를 올리지 않는다고 합니다."
          }
        ],
        items: [
          "강점: 모든 녹음을 대상으로 질문하며 답변에 사용한 녹음이 표시됩니다.",
          "무료: 하루 1시간, 화자 분리, 요약, 채팅, 모든 내보내기 형식 포함.",
          "녹음: 앱 소리와 마이크, 마이크만, 또는 음성·영상 파일 가져오기.",
          "1.2.8 버전의 날짜는 2026년 12월 24일입니다.",
          "개발자: 스페인 타라고나의 개인 사업자 Aleksandr Kozhevnikov. 배포는 Smart Technologies d.o.o.(세르비아)가 맡습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Scrieb를 직접 실사용 테스트하지 않았습니다. 이 리뷰는 2027년 1월 1일에 읽은 개발사의 공개 페이지를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Scrieb 설치 전 확인 사항",
        content: "**개발사에 따르면 음성은 내 컴퓨터에 남지만, 일부 계정·사용 데이터는 전송됩니다.**",
        items: [
          "무료 플랜: [보안 페이지](https://scrieb.com/security/)에 따르면 받아쓰기 전마다 음성 파일의 SHA-256 해시와 길이, 컴퓨터 ID의 해시가 서버로 전송됩니다.",
          "기본 설정으로 켜짐: 사용 통계와 충돌 보고서입니다. 개발사는 음성이나 받아쓰기 본문이 없다고 하며, 끌 수 있습니다.",
          "오프라인: 무료 플랜은 서버에 확인합니다. 연결이 없어도 그날 먼저 온라인이었다면 하루 20분까지 받아쓸 수 있습니다. “Never connect to the internet” 설정은 Pro 기능입니다.",
          "녹음 동의를 받는 것은 사용자의 책임이며, [이용 약관](https://scrieb.com/terms/)은 AI가 단어를 빠뜨리거나 잘못 귀속할 수 있다고 알립니다. 법률 자문이 아닙니다.",
          "Scrieb 자체 코드는 오픈 소스가 아닙니다. 오픈 소스 대안인 [Meetily](/ko/power-local-llm/meetily-review)와 [Humla](/ko/power-local-llm/humla-review)는 아래에서 비교합니다."
        ]
      },
      overview: {
        id: "what-is-scrieb",
        title: "Scrieb란 무엇입니까?",
        content: [
          "**Scrieb은 내 기기에서 녹음하므로 Zoom, Teams, Meet에 봇이 나타나지 않습니다.** Whisper Large v3 Turbo, Small, Medium 인식과 화자 구분, 요약, 채팅이 CPU나 GPU에서 실행됩니다.",
          "Scrieb 자체 코드는 오픈소스가 아닙니다. 공개 라이브러리와 모델을 쓰며 LGPL 라이브러리 소스는 공개합니다. 화면 언어에 한국어가 있고 한국어 녹음의 요약 제목도 한국어로 나옵니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "시작하기와 다운로드",
        content: [
          "**macOS, Windows x64, Windows ARM 설치 파일이 다운로드 페이지에 있으며 라이선스 하나로 Mac과 Windows를 씁니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "다운로드",
            "내용": "[scrieb.com/download](https://scrieb.com/ko/download/)"
          },
          {
            "항목": "Mac",
            "내용": "Apple Silicon, macOS 13 이상. Intel Mac 미지원"
          },
          {
            "항목": "Windows",
            "내용": "Windows 10(1903+) 또는 11, x64·ARM64"
          },
          {
            "항목": "메모리",
            "내용": "8 GB 권장, 대형 모델은 16 GB가 여유롭습니다"
          },
          {
            "항목": "Pro 구독",
            "내용": "월 US$19.99, 6개월 US$79.99, 연 US$139.99"
          },
          {
            "항목": "일회성 라이선스",
            "내용": "US$279.99, 현재 주 버전"
          },
          {
            "항목": "웹사이트",
            "내용": "[scrieb.com](https://scrieb.com/ko/)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        note: "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다(2027년 1월 1일 scrieb.com 한국어 페이지 기준; 변경 내역에는 한국에서 원화 표시가 추가되었다고 되어 있습니다). 약관상 라이선스는 1인이 최대 3대에서 사용하며, 조직은 사용자마다 필요합니다. 구매 후 14일 안에 요청하면 환불됩니다. 앱 화면과 한국어 녹음의 요약 제목, Windows 설치 프로그램이 한국어를 지원합니다."
      },
      setup: {
        id: "setup",
        title: "Scrieb 설정 방법",
        content: [
          "**순서는 개발사의 [다운로드 페이지](https://scrieb.com/ko/download/)를 따릅니다.**"
        ],
        numberedItems: [
          "macOS, Windows x64 또는 Windows ARM64 설치 파일을 받아 설치합니다. 무료 플랜은 계정이 필요 없습니다.",
          "음성 모델을 내려받습니다. Scrieb가 컴퓨터에 맞는 모델을 고릅니다. 이 단계에는 인터넷이 필요합니다.",
          "통화나 마이크를 녹음하거나 파일을 끌어다 놓습니다. 모델을 받는 동안에도 녹음할 수 있습니다.",
          "받아쓰기를 열어 이름을 고친 뒤 요약을 만들거나 다시 만듭니다.",
          "Pro 전용: Settings → Account에서 “Never connect to the internet”을 켭니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**그래픽 카드는 선택 사항입니다.**"
        ],
        items: [
          "**Mac:** Apple Silicon(M1 이상)과 macOS 13 이상.",
          "**Windows:** Windows 10(1903+) 또는 11. Snapdragon 노트북용 ARM64 버전이 있습니다.",
          "**메모리:** 8 GB 권장. Whisper Large v3 Turbo에는 16 GB가 여유롭습니다.",
          "**그래픽:** NVIDIA RTX 20 이상, AMD, Intel Arc로 가속할 수 있습니다.",
          "**CPU만 사용:** Whisper Small을 씁니다. 개발사에 따르면 구형 노트북에서는 1시간 음성에 약 1시간이 걸립니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "작업",
          "모델",
          "실행 위치"
        ],
        rows: [
          {
            "작업": "음성 인식",
            "모델": "Whisper Large v3 Turbo",
            "실행 위치": "Mac, 6 GB GPU와 16 GB RAM PC"
          },
          {
            "작업": "음성 인식",
            "모델": "Whisper Small",
            "실행 위치": "그 밖의 PC, GPU 또는 CPU"
          },
          {
            "작업": "음성 인식",
            "모델": "Whisper Medium",
            "실행 위치": "설정에서 선택"
          },
          {
            "작업": "요약과 채팅",
            "모델": "내장 로컬 모델",
            "실행 위치": "내 컴퓨터"
          }
        ],
        note: "모델은 Hugging Face에서 내려받습니다. 개발사에 따르면 직접 복사한 파일로도 설치할 수 있습니다."
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**받아쓰기 외에 개발사는 다음 도구를 설명합니다.**"
        ],
        items: [
          "**실시간 글.** 메뉴 막대나 트레이의 작은 창에 녹음 중 글이 표시됩니다.",
          "**검색과 채팅.** 한 건 또는 전체 녹음에 질문하면 사용한 녹음이 표시됩니다.",
          "**사용자 어휘.** 이름과 약어를 등록해 표기를 맞춥니다.",
          "**편집.** 받아쓴 글을 고치면 요약이 수정본에서 만들어집니다.",
          "**암호화.** 로컬 데이터베이스를 시스템 키체인의 키로 암호화할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**고객 미팅 후:** 통화를 녹음하고 요약과 받아쓰기를 DOCX로 내보냅니다.",
          "**주말 점검:** 채팅을 “모든 녹음”으로 바꾸고 마감할 일을 묻습니다.",
          "**인터뷰와 연구:** 음성 파일을 가져와 TXT나 Markdown으로 분석 프로그램에 넘깁니다.",
          "**음성 메모:** 휴대폰 메모를 넣어 글과 할 일 목록으로 만듭니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**개발사 문서를 바탕으로 한 항목입니다.**"
        ],
        items: [
          "Snapdragon 노트북에 x64 파일을 설치하는 것: 에뮬레이션으로 실행되어 훨씬 느립니다. ARM64 버전을 받으십시오.",
          "Intel Mac이나 Linux 버전을 기대하는 것: 둘 다 없습니다.",
          "모델 다운로드가 막힌 네트워크에서 시작하는 것: 개발사에 따르면 다른 연결로 파일을 받아 로컬 파일로 선택할 수 있습니다.",
          "무료 플랜이 제한 없이 오프라인으로 작동한다고 생각하는 것: 서버에 확인합니다.",
          "참석자에게 알리지 않고 녹음하는 것: Scrieb는 통화에서 스스로 알리지 않습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[보안 페이지](https://scrieb.com/security/)는 오디오, 받아쓴 글, 요약, 메모가 로컬에서 생성·처리·저장되며 누구에게도 전송되지 않는다고 합니다.** 모델은 Hugging Face에서 내려받고, 실행 시 업데이트를, 약 30분마다 알림을 확인하며, 로그인하면 라이선스 확인이 추가됩니다.",
          "[개인정보처리방침](https://scrieb.com/privacy/)에 따르면 계정과 구매에는 이메일, 기기 ID, Stripe가 처리하는 라이선스·결제 기록, 가입·구매 시 IP가 추가됩니다. 서버는 프랑크푸르트의 DigitalOcean입니다.",
          "Mac App Store 버전은 다릅니다. 구매는 Apple이 처리하며, 보안 페이지에 따르면 무료 플랜 확인 시 컴퓨터 ID 해시 대신 Apple의 앱 거래 ID를 보냅니다. 로컬 데이터베이스는 선택적으로 암호화할 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발사의 설명입니다. 규제 직종에 관한 개발사의 언급은 규정 준수 평가가 아닙니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT 무료판, 유료 Pro",
            "주요 차이": "오픈 회의 도우미, 요약은 Ollama"
          },
          {
            "앱": "[Humla](/ko/power-local-llm/humla-review)",
            "지원 환경": "Mac(Apple Silicon)",
            "가격 / 라이선스": "MIT 무료, 동기화 유료",
            "주요 차이": "오픈 회의 노트, Ollama로 오프라인"
          },
          {
            "앱": "[OpenScribe](/ko/power-local-llm/openscribe-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT, 무료",
            "주요 차이": "진료 기록 도우미, 기본 요약 모델은 외부 호스팅"
          }
        ],
        note: "가격, 라이선스, 지원 환경은 각 앱의 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Scrieb는 무료입니까?",
            a: "일부 무료입니다. 무료 플랜은 카드 없이 하루 1시간을 지원합니다. 유료 플랜은 한도가 없으며 월 US$19.99, 6개월 US$79.99, 연 US$139.99, 또는 일회성 US$279.99입니다."
          },
          {
            q: "Scrieb를 오프라인으로 쓸 수 있습니까?",
            a: "Pro는 모델을 한 번 내려받은 뒤 가능합니다. 무료 플랜은 서버에 확인하며, 그날 먼저 온라인이었다면 연결 없이 하루 20분까지 받아쓸 수 있습니다."
          },
          {
            q: "화면 언어는 무엇입니까?",
            a: "한국어, 영어, 독일어, 프랑스어, 일본어, 중국어 간체 등 16개 언어입니다."
          },
          {
            q: "오디오와 대조해 확인할 수 있습니까?",
            a: "가능합니다. 녹음을 재생해 글을 고치고 다른 모델로 다시 받아쓸 수 있으며 이전 버전은 남습니다."
          },
          {
            q: "통화에서 녹음 중이라고 알립니까?",
            a: "알리지 않습니다. 통화에 참여하지 않으므로 참가자에게 알리고 필요한 동의를 받으십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "봇 없이 통화를 녹음하고, 화자를 구분해 받아쓰며, 내 컴퓨터에서 전체 녹음에 대한 질문에 답하는 Mac·Windows 앱을 원한다면 Scrieb를 써 보시기 바랍니다. 하루 1시간 무료로 시작하십시오. 서버 연결이 전혀 없어야 하면 Pro를, 오픈 소스가 필요하면 Meetily나 Humla를 살펴보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Scrieb 웹사이트](https://scrieb.com/ko/): 기능, 요금제, 가격, 자주 묻는 질문(2027년 1월 1일 확인).",
          "[다운로드 페이지](https://scrieb.com/ko/download/): 요구 사항, 설정, 변경 내역.",
          "[보안 페이지](https://scrieb.com/security/): 서버에 전달되는 정보.",
          "[개인정보 처리방침](https://scrieb.com/privacy/), [약관](https://scrieb.com/terms/), [법적 고지](https://scrieb.com/impressum/).",
          "[오픈 소스 고지](https://scrieb.com/opensource/): 구성 요소 라이선스."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review): 오픈 소스 로컬 회의 도우미.",
          "[Humla 리뷰](/ko/power-local-llm/humla-review): Apple Silicon용 회의 노트.",
          "[OpenScribe 리뷰](/ko/power-local-llm/openscribe-review): 오픈 소스 의료 기록 도우미.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
