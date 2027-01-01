// Vocello Review: local text-to-speech and voice cloning app for Apple Silicon Mac and iPhone (PowerBeef/Vocello, formerly QwenVoice)
// Slug: vocello-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/PowerBeef/Vocello (README, docs/releases/v3.2.1.md, releases, commits),
// vocello.vercel.app (home, /privacy, /terms, /support), Apple's iTunes lookup for app id 6794692745. No founder badge. No pictures (owner rule 2026-12-25).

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
    title: "Vocello Review: Design or Clone Voices on Mac and iPhone",
    seoTitle: "Vocello Review: Design or Clone Voices on Mac and iPhone",
    intro: "Vocello is a voice studio for Apple Silicon Macs and iPhone that turns a script into speech on the device with the Qwen3-TTS model; it was called QwenVoice before version 2.2.0. This review is based on the official site, repository and release notes. Version 3.2.1 was released on 9 December 2026 and the newest code change is dated 1 January 2027.",
    metaDescription: "Vocello review: a free Mac voice studio that designs a voice from one sentence and clones permitted voices on device. Setup, limits and alternatives.",
    twitterDescription: "Describe a voice in one sentence and Vocello speaks your script with it, on your own Mac or iPhone. Setup, requirements, watermark and alternatives.",
    audience: "Mac and iPhone users who want local text to speech or a clone of their own voice and want to know the requirements and limits before installing.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Vocello review",
    targetKeywords: [
      "vocello",
      "vocello review",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "voice design mac",
      "local text to speech mac",
      "voice cloning iphone offline",
      "vocello watermark",
      "vocello requirements"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    originalSource: "https://vocello.vercel.app",
    nugget: {
      angle: "design a voice from one sentence or clone a permitted one on Mac and iPhone",
      fact: "Vocello’s README describes Voice Design (describe a voice in plain words) and Voice Cloning of a voice you own or may use, running on your own Apple Silicon with no account.",
      sourceUrl: "https://github.com/PowerBeef/Vocello#readme",
      readDate: "2027-01-01"
    },
    leadAnswerBlock: "**With Vocello you can design a new voice from one sentence, or clone a voice you are permitted to use, right on an Apple Silicon Mac or iPhone, with no account.** It is a free, MIT-licensed voice studio; **according to the maker, every WAV it saves carries an inaudible watermark that marks it as AI-generated.**",
    quickAnswerTop: {
      en: {
        question: "Is Vocello free?",
        answer: "The Mac app and command line are free. The iPhone app is free to download; exporting Voice Design and Voice Cloning audio there needs an optional one-time purchase, while built-in voice exports are free. Its standout: describe a voice in one sentence and the app creates it on your device.",
        bullets: [
          "The Mac version needs macOS 26 or newer and Apple Silicon.",
          "The iPhone version needs an iPhone 15 Pro or newer and iOS 26."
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
        label: "Before You Install Vocello",
        anchor: "before-you-install"
      },
      {
        label: "What Is Vocello?",
        anchor: "what-is-vocello"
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
        label: "How to Set Up Vocello on a Mac",
        anchor: "setup"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What the Project Describes",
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
        label: "Voice Consent, Watermark and Data",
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
            text: "Vocello turns written scripts into speech on your Mac or iPhone using a built-in, described or cloned voice."
          },
          {
            type: "plain-terms",
            text: "You install the app, download a voice model once, type a script and save the audio, with no account."
          }
        ],
        items: [
          "Maintenance: version 3.2.1 dates from 9 December 2026; the newest code change is from 1 January 2027.",
          "Licence: MIT for the app’s own code; the Qwen3-TTS model is Apache 2.0.",
          "Languages: ten, including English, German, Japanese, Chinese and Korean.",
          "Next version: the README gives no release date for 4.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not run Vocello or judged its voices. Quality and speed statements on this page come from the project."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Vocello",
        content: "**Check your macOS version and read the known limits first.**",
        items: [
          "Not on older systems: macOS 15 users are pointed to the old QwenVoice 1.2.3 release.",
          "Models are separate downloads from Hugging Face, about 2.2 GB per mode.",
          "Known limit in the release notes: long Korean projects still stop on about half the scripts in automated screens; Resume continues with a new take.",
          "The maker states take quality in 3.2.1 was checked by automated tests, not by human listening."
        ],
        note: "Sources: release notes 3.2.1 and README."
      },
      overview: {
        id: "what-is-vocello",
        title: "What Is Vocello?",
        content: [
          "**Vocello is a text-to-speech app with three ways to get a voice.** You can pick one of nine built-in speakers, describe a new voice in words, or clone a voice from a short recording or audio file.",
          "Long scripts are split into segments that play while the rest is generated and are then joined into one file. A command line and an MCP server for AI agents come as a separate installer package."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Mac downloads are on GitHub Releases, the iPhone app is on the App Store.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Mac app",
            Details: "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            Option: "Command line",
            Details: "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            Option: "iPhone",
            Details: "[App Store](https://apps.apple.com/app/vocello/id6794692745), free with an optional one-time export purchase"
          },
          {
            Option: "Website",
            Details: "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            Option: "Privacy policy",
            Details: "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            Option: "Source code",
            Details: "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "Version reviewed: 3.2.1. The release notes say both DMGs and the command-line package are signed with Developer ID and notarized. We did not record the price of the iPhone purchase."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Vocello runs only on recent Apple hardware and software.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Mac",
            "What the sources say": "Apple Silicon, macOS 26.0 or newer, 8 GB of memory (16 GB or more for long projects)"
          },
          {
            Item: "iPhone and iPad",
            "What the sources say": "iPhone 15 Pro or newer, or an eligible iPad with 8 GB or more, on iOS 26.0 or newer"
          },
          {
            Item: "Model files",
            "What the sources say": "About 2.2 GB per mode, downloaded once"
          },
          {
            Item: "Windows, Linux, Android",
            "What the sources say": "Not offered"
          }
        ],
        note: "The project says generated speech can still skip a word or miss the requested delivery, so listen before you use it."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Vocello on a Mac",
        content: [
          "**The order follows the project README.**"
        ],
        numberedItems: [
          "Check for macOS 26 or newer and an Apple Silicon chip with at least 8 GB of memory.",
          "Download Vocello-macos26.dmg from the [3.2.1 release](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1), drag the app to Applications and open it.",
          "Open Settings > Models & Files and download the model for each mode you want to use (about 2.2 GB each, from Hugging Face).",
          "Pick Built-in Voice, Voice Design or Voice Cloning and type or paste your script.",
          "Listen to the take before you use it, and generate again if a word is missing."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        itemHeadings: true,
        columns: [
          "Item",
          "What the project states"
        ],
        rows: [
          {
            Item: "Speech model",
            "What the project states": "Qwen3-TTS, 1.7 billion parameters per mode"
          },
          {
            Item: "Where it runs",
            "What the project states": "On your Apple Silicon, without Python or a server"
          },
          {
            Item: "Download",
            "What the project states": "Once per mode from Hugging Face, about 2.2 GB"
          },
          {
            Item: "Other models",
            "What the project states": "The 3.2.1 README lists no option to add your own"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "What the Project Describes",
        content: [
          "**Four things the project describes.**"
        ],
        items: [
          "**Built-in Voice.** Nine speakers in ten languages with delivery presets such as calm or whisper.",
          "**Voice Design.** A one-sentence description shapes a new voice that you can save.",
          "**Voice Cloning.** Record or import WAV, MP3, AIFF or M4A; the app can transcribe the clip on the device.",
          "**Command line and MCP.** Scripts and agents such as Claude Code can generate speech on a Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Narrator from a description.** In Voice Design, type “a warm, clear narrator with a gentle British accent”, listen and save the voice.",
          "**A whole chapter.** Paste it in: the app splits it into segments that play while the rest is generated, then joins them into one file.",
          "**From Terminal.** After installing the command-line package, run `vocello models install pro_custom_speed`, then `vocello custom --text \"The train left at dawn.\" --play`.",
          "**Let an agent speak.** Register the MCP server with `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Installing on macOS 15.** Version 3.2.1 needs macOS 26; the project points older Macs to QwenVoice 1.2.3.",
          "**Skipping the listen.** The release notes say take quality was checked by automated tests, not by human listening.",
          "**Looking for terminal takes in History.** The release notes say command-line takes are saved as files but do not appear in History yet.",
          "**A take runs on in silence.** The release notes describe this as rare: Vocello refuses the take, so generate again."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Voice Consent, Watermark and Data",
        content: [
          "**The terms of use allow cloning only your own voice or a voice whose owner gave explicit permission.** They forbid impersonating real people or organisations without authorisation and deceptive or harassing audio, and ask you to disclose AI audio where law or platform rules require it, naming Article 50(4) of the EU AI Act. The terms also forbid removing the watermark to pass synthetic speech off as human.",
          "According to the privacy policy (updated 29 November 2026), there is no account, analytics or advertising, and scripts, recordings and audio are not sent off the device by Vocello. The network is used to download models from Hugging Face, to check GitHub for Mac updates if you allow it, and for App Store purchases. The policy says the watermark holds no personal identifier."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements. Re-encoding or heavy compression may weaken watermark detection, the maker says. This page is not legal advice."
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
            App: "[Voicebox](/power-local-llm/voicebox-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Runs on Windows and Linux too, with several speech engines and dictation"
          },
          {
            App: "[MLX-Audio](/power-local-llm/mlx-audio-review)",
            Platforms: "Mac",
            "Price / license": "Free / MIT",
            "Key difference": "A library and server for developers rather than a finished studio app"
          }
        ],
        note: "Choose Voicebox if you need Windows or Linux, MLX-Audio if you want to build your own pipeline."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Which languages does it speak?",
            a: "Chinese, English, Japanese, Korean, German, French, Russian, Portuguese, Spanish and Italian."
          },
          {
            q: "Does anything get uploaded?",
            a: "The maker says no script or audio leaves the device. If you connect an AI agent through MCP, that agent sees what you let it read, and its own privacy terms apply."
          },
          {
            q: "Can old QwenVoice users keep their voices?",
            a: "The project says history, saved voices and settings carry over, while older models are replaced by one model per mode."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vocello is a focused, free Mac voice studio with clear consent terms and unusually open limitation notes. It suits people with a current Apple Silicon Mac or iPhone 15 Pro who want local narration or their own cloned voice and accept watermarked files. Skip it on Windows, Linux or macOS 15, and test long Korean text before relying on it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — features, iPhone app and samples, read 25 December 2026",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, releases and commits",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — signing and known limitations",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — data flows and watermark, updated 29 November 2026",
          "[Terms of use](https://vocello.vercel.app/terms/) — consent and disclosure rules"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Voicebox Review](/power-local-llm/voicebox-review) — a cross-platform local voice studio with cloning.",
          "[MLX-Audio Review](/power-local-llm/mlx-audio-review) — speech models on Apple Silicon for developers.",
          "[Local AI software directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Vocello Review: Design or Clone Voices on Mac and iPhone",
      description: "Vocello review: a free Mac voice studio that designs a voice from one sentence and clones permitted voices on device. Setup, limits and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/vocello-review",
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
      audience: {
        "@type": "Audience",
        audienceType: "Apple Silicon Mac and iPhone users who want local text to speech"
      },
      about: [
        {
          "@type": "Thing",
          name: "Vocello"
        },
        {
          "@type": "Thing",
          name: "Text-to-speech"
        },
        {
          "@type": "Thing",
          name: "Voice cloning"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vocello-review"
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
          name: "Vocello Review",
          item: "https://www.promptquorum.com/power-local-llm/vocello-review"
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
    title: "Vocello Review: Stimmen entwerfen und klonen auf dem Mac",
    seoTitle: "Vocello Review: Stimmen entwerfen und klonen auf dem Mac",
    intro: "Vocello ist ein Sprachstudio für Macs mit Apple Silicon und iPhone, das ein Skript mit dem Modell Qwen3-TTS direkt auf dem Gerät in Sprache umwandelt; vor Version 2.2.0 hieß es QwenVoice. Diese Rezension stützt sich auf die offizielle Website, das Repository und die Release Notes. Version 3.2.1 erschien am 9. Dezember 2026, die neueste Code-Änderung stammt vom 1. Januar 2027.",
    metaDescription: "Vocello Review: kostenloses Sprachstudio für den Mac, das Stimmen aus einem Satz entwirft und erlaubte Stimmen lokal klont. Einrichtung und Grenzen.",
    twitterDescription: "Beschreiben Sie eine Stimme in einem Satz, und Vocello spricht Ihr Skript damit, auf Mac oder iPhone. Einrichtung, Anforderungen, Wasserzeichen, Alternativen.",
    audience: "Mac- und iPhone-Nutzer, die lokale Sprachausgabe oder einen Klon der eigenen Stimme wollen und vorher Anforderungen und Grenzen kennen möchten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Vocello Review",
    targetKeywords: [
      "vocello review",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "lokale sprachausgabe mac",
      "stimme klonen iphone offline",
      "vocello wasserzeichen",
      "vocello voraussetzungen"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Mit Vocello entwerfen Sie eine neue Stimme aus einem einzigen Satz oder klonen eine Stimme, deren Nutzung Ihnen erlaubt ist, direkt auf einem Apple-Silicon-Mac oder iPhone, ohne Konto.** Es ist ein kostenloses Sprachstudio unter MIT-Lizenz; **laut Hersteller trägt jede gespeicherte WAV-Datei ein unhörbares Wasserzeichen, das sie als KI-erzeugt kennzeichnet.**",
    quickAnswerTop: {
      de: {
        question: "Ist Vocello kostenlos?",
        answer: "Mac-App und Kommandozeile sind kostenlos. Die iPhone-App ist gratis; der Export von Voice-Design- und Voice-Cloning-Audio erfordert dort einen optionalen Einmalkauf, Exporte mit den eingebauten Stimmen sind frei. Die Stärke: Sie beschreiben eine Stimme in einem Satz, und die App erzeugt sie auf Ihrem Gerät.",
        bullets: [
          "Die Mac-Version braucht macOS 26 oder neuer und Apple Silicon.",
          "Die iPhone-Version braucht ein iPhone 15 Pro oder neuer mit iOS 26."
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
        label: "Vor der Installation von Vocello",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Vocello?",
        anchor: "what-is-vocello"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Vocello auf dem Mac einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modellunterstützung",
        anchor: "local-models"
      },
      {
        label: "Was das Projekt beschreibt",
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
        label: "Einwilligung, Wasserzeichen und Daten",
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
            text: "Vocello macht aus geschriebenen Skripten auf Mac oder iPhone Sprache, mit eingebauter, beschriebener oder geklonter Stimme."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, laden einmal ein Stimmmodell, tippen ein Skript und speichern das Audio, ohne Konto."
          }
        ],
        items: [
          "Pflege: Version 3.2.1 stammt vom 9. Dezember 2026, die neueste Code-Änderung vom 1. Januar 2027.",
          "Lizenz: MIT für den eigenen Code; das Modell Qwen3-TTS steht unter Apache 2.0.",
          "Sprachen: zehn, darunter Englisch, Deutsch, Japanisch, Chinesisch und Koreanisch.",
          "Nächste Version: Die README nennt keinen Termin für 4.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert: PromptQuorum hat Vocello nicht ausgeführt und seine Stimmen nicht beurteilt. Aussagen zu Qualität und Tempo auf dieser Seite stammen vom Projekt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Vocello",
        content: "**Prüfen Sie zuerst Ihre macOS-Version und die bekannten Grenzen.**",
        items: [
          "Nicht für ältere Systeme: Nutzer von macOS 15 werden auf die alte Version QwenVoice 1.2.3 verwiesen.",
          "Modelle werden separat von Hugging Face geladen, etwa 2,2 GB pro Modus.",
          "Bekannte Grenze laut Release Notes: Lange koreanische Projekte brechen in automatischen Prüfungen noch bei etwa der Hälfte der Skripte ab; „Resume“ macht mit einem neuen Take weiter.",
          "Laut Hersteller wurde die Qualität der Takes in 3.2.1 automatisch geprüft, nicht durch menschliches Zuhören."
        ],
        note: "Quellen: Release Notes 3.2.1 und README."
      },
      overview: {
        id: "what-is-vocello",
        title: "Was ist Vocello?",
        content: [
          "**Vocello ist eine Text-to-Speech-App mit drei Wegen zu einer Stimme.** Sie wählen eine von neun eingebauten Stimmen, beschreiben eine neue in Worten oder klonen eine Stimme aus einer kurzen Aufnahme oder Audiodatei.",
          "Lange Skripte werden in Abschnitte geteilt, die schon abgespielt werden, während der Rest entsteht, und danach zu einer Datei verbunden. Kommandozeile und MCP-Server für KI-Agenten gibt es als eigenes Installationspaket."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Mac-Downloads liegen in den GitHub Releases, die iPhone-App im App Store.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "Mac-App",
            Angaben: "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            Punkt: "Kommandozeile",
            Angaben: "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            Punkt: "iPhone",
            Angaben: "[App Store](https://apps.apple.com/app/vocello/id6794692745), kostenlos mit optionalem Einmalkauf für den Export"
          },
          {
            Punkt: "Website",
            Angaben: "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            Punkt: "Quellcode",
            Angaben: "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "Betrachtete Version: 3.2.1. Laut Release Notes sind beide DMGs und das Kommandozeilenpaket mit Developer ID signiert und notarisiert. Den Preis des iPhone-Kaufs haben wir nicht erfasst."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Vocello läuft nur auf aktueller Apple-Hardware und -Software.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Mac",
            "Laut Quellen": "Apple Silicon, macOS 26.0 oder neuer, 8 GB Speicher (16 GB oder mehr für lange Projekte)"
          },
          {
            Punkt: "iPhone und iPad",
            "Laut Quellen": "iPhone 15 Pro oder neuer bzw. geeignetes iPad mit mindestens 8 GB, iOS 26.0 oder neuer"
          },
          {
            Punkt: "Modelldateien",
            "Laut Quellen": "Etwa 2,2 GB pro Modus, einmaliger Download"
          },
          {
            Punkt: "Windows, Linux, Android",
            "Laut Quellen": "Nicht angeboten"
          }
        ],
        note: "Laut Projekt kann erzeugte Sprache weiterhin ein Wort auslassen oder den gewünschten Ton verfehlen; hören Sie vor der Nutzung hinein."
      },
      setup: {
        id: "setup",
        title: "Vocello auf dem Mac einrichten",
        content: [
          "**Die Reihenfolge folgt der README des Projekts.**"
        ],
        numberedItems: [
          "Prüfen Sie, ob macOS 26 oder neuer und ein Apple-Silicon-Chip mit mindestens 8 GB Arbeitsspeicher vorhanden sind.",
          "Laden Sie Vocello-macos26.dmg aus dem [Release 3.2.1](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1), ziehen Sie die App in „Programme“ und öffnen Sie sie.",
          "Öffnen Sie Settings > Models & Files und laden Sie das Modell jedes Modus, den Sie nutzen möchten (je etwa 2,2 GB von Hugging Face).",
          "Wählen Sie Built-in Voice, Voice Design oder Voice Cloning und geben Sie Ihr Skript ein.",
          "Hören Sie den Take an, bevor Sie ihn verwenden, und erzeugen Sie ihn neu, wenn ein Wort fehlt."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modellunterstützung",
        itemHeadings: true,
        columns: [
          "Punkt",
          "Angabe des Projekts"
        ],
        rows: [
          {
            Punkt: "Sprachmodell",
            "Angabe des Projekts": "Qwen3-TTS, 1,7 Milliarden Parameter je Modus"
          },
          {
            Punkt: "Wo es läuft",
            "Angabe des Projekts": "Auf Apple Silicon, ohne Python und Server"
          },
          {
            Punkt: "Download",
            "Angabe des Projekts": "Einmal je Modus von Hugging Face, ca. 2,2 GB"
          },
          {
            Punkt: "Andere Modelle",
            "Angabe des Projekts": "Laut README 3.2.1 keine Option für eigene"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Was das Projekt beschreibt",
        content: [
          "**Vier Dinge, die das Projekt beschreibt.**"
        ],
        items: [
          "**Built-in Voice.** Neun Stimmen in zehn Sprachen mit Vorgaben wie ruhig oder geflüstert.",
          "**Voice Design.** Eine Beschreibung in einem Satz formt eine neue, speicherbare Stimme.",
          "**Voice Cloning.** WAV, MP3, AIFF oder M4A aufnehmen oder importieren; die App kann den Clip auf dem Gerät transkribieren.",
          "**Kommandozeile und MCP.** Skripte und Agenten wie Claude Code können auf dem Mac Sprache erzeugen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Erzähler nach Beschreibung.** In Voice Design „a warm, clear narrator with a gentle British accent“ eingeben, anhören und die Stimme speichern.",
          "**Ein ganzes Kapitel.** Text einfügen: Die App teilt ihn in Abschnitte, die schon laufen, während der Rest entsteht, und fügt sie zu einer Datei zusammen.",
          "**Im Terminal.** Nach Installation des Kommandozeilenpakets `vocello models install pro_custom_speed` ausführen, dann `vocello custom --text \"The train left at dawn.\" --play`.",
          "**Einen Agenten sprechen lassen.** Den MCP-Server mit `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp` registrieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Installation auf macOS 15.** Version 3.2.1 braucht macOS 26; für ältere Macs verweist das Projekt auf QwenVoice 1.2.3.",
          "**Nicht anhören.** Laut Release Notes wurde die Qualität der Takes automatisch geprüft, nicht durch menschliches Zuhören.",
          "**Terminal-Takes im Verlauf suchen.** Laut Release Notes werden sie als Dateien gespeichert, erscheinen aber noch nicht in History.",
          "**Ein Take läuft stumm weiter.** Laut Release Notes selten: Vocello verwirft ihn, erzeugen Sie neu."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Einwilligung, Wasserzeichen und Daten",
        content: [
          "**Die Nutzungsbedingungen erlauben das Klonen nur der eigenen Stimme oder mit ausdrücklicher Zustimmung der betreffenden Person.** Sie verbieten, ohne Erlaubnis echte Personen oder Organisationen nachzuahmen, sowie täuschende oder belästigende Audios und verlangen die Offenlegung von KI-Audio, wo Gesetz oder Plattform es fordern, mit Verweis auf Artikel 50 Absatz 4 der EU-KI-Verordnung. Auch das Entfernen des Wasserzeichens, um synthetische Sprache als menschlich auszugeben, ist untersagt.",
          "Laut Datenschutzerklärung (Stand 29. November 2026) gibt es weder Konto noch Analyse oder Werbung, und Vocello sendet Skripte, Aufnahmen und Audios nicht vom Gerät. Das Netzwerk dient dem Modell-Download von Hugging Face, der erlaubten Update-Prüfung bei GitHub auf dem Mac und App-Store-Käufen. Das Wasserzeichen enthält demnach keine persönliche Kennung."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers. Neukodierung oder starke Kompression kann laut Hersteller die Erkennung des Wasserzeichens schwächen. Diese Seite ist keine Rechtsberatung."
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
            App: "[Voicebox](/de/power-local-llm/voicebox-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Läuft auch unter Windows und Linux, mit mehreren Sprach-Engines und Diktat"
          },
          {
            App: "[MLX-Audio](/de/power-local-llm/mlx-audio-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Bibliothek und Server für Entwickler statt fertiger Studio-App"
          }
        ],
        note: "Voicebox, wenn Sie Windows oder Linux brauchen; MLX-Audio, wenn Sie eine eigene Pipeline bauen."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Welche Sprachen spricht die App?",
            a: "Chinesisch, Englisch, Japanisch, Koreanisch, Deutsch, Französisch, Russisch, Portugiesisch, Spanisch und Italienisch."
          },
          {
            q: "Wird etwas hochgeladen?",
            a: "Laut Hersteller verlässt weder Skript noch Audio das Gerät. Verbinden Sie einen KI-Agenten per MCP, sieht dieser, was Sie ihm erlauben, und es gelten seine Datenschutzregeln."
          },
          {
            q: "Bleiben die Stimmen aus QwenVoice erhalten?",
            a: "Laut Projekt werden Verlauf, gespeicherte Stimmen und Einstellungen übernommen, ältere Modelle durch eines pro Modus ersetzt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Vocello ist ein fokussiertes, kostenloses Sprachstudio für den Mac mit klaren Einwilligungsregeln und ungewöhnlich offenen Angaben zu Grenzen. Es passt zu Besitzern eines aktuellen Apple-Silicon-Macs oder iPhone 15 Pro, die lokal vertonen oder die eigene Stimme klonen wollen und markierte Dateien akzeptieren. Unter Windows, Linux oder macOS 15 kommt es nicht infrage; lange koreanische Texte sollten Sie vorher ausprobieren."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — Funktionen, iPhone-App und Hörproben, gelesen am 25. Dezember 2026",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, Releases und Commits",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — Signierung und bekannte Grenzen",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — Datenflüsse und Wasserzeichen, Stand 29. November 2026",
          "[Terms of use](https://vocello.vercel.app/terms/) — Einwilligung und Offenlegung"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Voicebox Review](/de/power-local-llm/voicebox-review) — plattformübergreifendes lokales Sprachstudio mit Klonen.",
          "[MLX-Audio Review](/de/power-local-llm/mlx-audio-review) — Sprachmodelle auf Apple Silicon für Entwickler.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de Vocello: crea y clona voces en Mac y iPhone",
    seoTitle: "Reseña de Vocello: crea y clona voces en Mac y iPhone",
    intro: "Vocello es un estudio de voz para Mac con Apple Silicon y iPhone que convierte un guion en habla en el propio dispositivo con el modelo Qwen3-TTS; antes de la versión 2.2.0 se llamaba QwenVoice. Esta reseña se basa en la web oficial, el repositorio y las notas de versión. La versión 3.2.1 salió el 9 de diciembre de 2026 y el último cambio de código es del 1 de enero de 2027.",
    metaDescription: "Reseña de Vocello: estudio de voz gratuito para Mac que crea una voz con una frase y clona en local las voces autorizadas. Instalación y límites.",
    twitterDescription: "Describe una voz en una frase y Vocello lee tu guion con ella, en tu Mac o iPhone. Instalación, requisitos, marca de agua y alternativas.",
    audience: "Usuarios de Mac y iPhone que quieren voz sintética local o un clon de su propia voz y desean conocer requisitos y límites antes de instalar.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Vocello",
    targetKeywords: [
      "vocello reseña",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "texto a voz local mac",
      "clonar voz iphone sin conexión",
      "vocello marca de agua",
      "requisitos de vocello"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Con Vocello puedes crear una voz nueva a partir de una sola frase, o clonar una voz que tengas permiso para usar, en un Mac con Apple Silicon o un iPhone, sin cuenta.** Es un estudio de voz gratuito con licencia MIT; **según el desarrollador, cada WAV que guarda lleva una marca de agua inaudible que lo identifica como generado por IA.**",
    quickAnswerTop: {
      es: {
        question: "¿Vocello es gratis?",
        answer: "La app de Mac y la línea de comandos son gratuitas. La app de iPhone se descarga gratis; exportar audio de Voice Design y Voice Cloning requiere una compra única opcional, y las voces integradas se exportan gratis. Su punto fuerte: describes una voz en una frase y la app la crea en tu dispositivo.",
        bullets: [
          "La versión de Mac exige macOS 26 o posterior y Apple Silicon.",
          "La de iPhone exige un iPhone 15 Pro o posterior con iOS 26."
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
        label: "Antes de instalar Vocello",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Vocello?",
        anchor: "what-is-vocello"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Vocello en Mac",
        anchor: "setup"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Lo que describe el proyecto",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Consentimiento, marca de agua y datos",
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
            text: "Vocello convierte guiones escritos en habla en tu Mac o iPhone con una voz integrada, descrita o clonada."
          },
          {
            type: "plain-terms",
            text: "Instalas la app, descargas una vez un modelo de voz, escribes un guion y guardas el audio, sin cuenta."
          }
        ],
        items: [
          "Mantenimiento: la versión 3.2.1 es del 9 de diciembre de 2026; el último cambio de código, del 1 de enero de 2027.",
          "Licencia: MIT para el código propio; el modelo Qwen3-TTS usa Apache 2.0.",
          "Idiomas: diez, entre ellos inglés, español, japonés, chino y coreano.",
          "Próxima versión: el README no da fecha para la 4.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: PromptQuorum no ha ejecutado Vocello ni ha juzgado sus voces. Las afirmaciones sobre calidad y velocidad de esta página son del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Vocello",
        content: "**Comprueba tu versión de macOS y los límites conocidos.**",
        items: [
          "No sirve en sistemas antiguos: a quien usa macOS 15 se le remite a la antigua QwenVoice 1.2.3.",
          "Los modelos se descargan aparte desde Hugging Face, unos 2,2 GB por modo.",
          "Límite conocido en las notas: los proyectos largos en coreano aún se detienen en cerca de la mitad de los guiones en pruebas automáticas; Resume continúa con una toma nueva.",
          "El creador indica que la calidad de las tomas de la 3.2.1 se comprobó con pruebas automáticas, no escuchando."
        ],
        note: "Fuentes: notas de la versión 3.2.1 y README."
      },
      overview: {
        id: "what-is-vocello",
        title: "¿Qué es Vocello?",
        content: [
          "**Vocello es una app de texto a voz con tres formas de conseguir una voz.** Puedes elegir una de nueve voces integradas, describir una nueva con palabras o clonar una a partir de una grabación corta o un archivo.",
          "Los guiones largos se dividen en fragmentos que suenan mientras se genera el resto y luego se unen en un archivo. La línea de comandos y un servidor MCP para agentes van en un instalador aparte."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Las descargas para Mac están en GitHub Releases y la app de iPhone en la App Store.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "App para Mac",
            Detalles: "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            "Opción": "Línea de comandos",
            Detalles: "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            "Opción": "iPhone",
            Detalles: "[App Store](https://apps.apple.com/app/vocello/id6794692745), gratis con compra única opcional para exportar"
          },
          {
            "Opción": "Sitio web",
            Detalles: "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            "Opción": "Política de privacidad",
            Detalles: "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            "Opción": "Código fuente",
            Detalles: "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "Versión revisada: 3.2.1. Las notas dicen que ambos DMG y el paquete de línea de comandos van firmados con Developer ID y notarizados. No registramos el precio de la compra en iPhone."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Vocello solo funciona en hardware y software recientes de Apple.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Mac",
            "Lo que dicen las fuentes": "Apple Silicon, macOS 26.0 o posterior, 8 GB de memoria (16 GB o más para proyectos largos)"
          },
          {
            Elemento: "iPhone y iPad",
            "Lo que dicen las fuentes": "iPhone 15 Pro o posterior, o un iPad compatible con 8 GB o más, con iOS 26.0"
          },
          {
            Elemento: "Archivos de modelo",
            "Lo que dicen las fuentes": "Unos 2,2 GB por modo, descarga única"
          },
          {
            Elemento: "Windows, Linux, Android",
            "Lo que dicen las fuentes": "No disponibles"
          }
        ],
        note: "El proyecto advierte que el habla generada puede saltarse una palabra o no lograr el tono pedido; escúchala antes de usarla."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Vocello en Mac",
        content: [
          "**El orden sigue el README del proyecto.**"
        ],
        numberedItems: [
          "Comprueba que tienes macOS 26 o posterior y un chip Apple Silicon con al menos 8 GB de memoria.",
          "Descarga Vocello-macos26.dmg de la [versión 3.2.1](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1), arrastra la app a Aplicaciones y ábrela.",
          "Abre Settings > Models & Files y descarga el modelo de cada modo que vayas a usar (unos 2,2 GB cada uno, desde Hugging Face).",
          "Elige Built-in Voice, Voice Design o Voice Cloning y escribe tu guion.",
          "Escucha la toma antes de usarla y genérala de nuevo si falta una palabra."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        itemHeadings: true,
        columns: [
          "Aspecto",
          "Lo que indica el proyecto"
        ],
        rows: [
          {
            Aspecto: "Modelo de voz",
            "Lo que indica el proyecto": "Qwen3-TTS, 1.700 millones de parámetros por modo"
          },
          {
            Aspecto: "Dónde corre",
            "Lo que indica el proyecto": "En Apple Silicon, sin Python ni servidor"
          },
          {
            Aspecto: "Descarga",
            "Lo que indica el proyecto": "Una vez por modo desde Hugging Face, unos 2,2 GB"
          },
          {
            Aspecto: "Otros modelos",
            "Lo que indica el proyecto": "El README 3.2.1 no permite añadir los tuyos"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Lo que describe el proyecto",
        content: [
          "**Cuatro funciones que describe el proyecto.**"
        ],
        items: [
          "**Built-in Voice.** Nueve voces en diez idiomas con estilos como calma o susurro.",
          "**Voice Design.** Una frase de descripción crea una voz nueva que se puede guardar.",
          "**Voice Cloning.** Graba o importa WAV, MP3, AIFF o M4A; la app puede transcribir el clip en el dispositivo.",
          "**Línea de comandos y MCP.** Scripts y agentes como Claude Code pueden generar voz en un Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Un narrador por descripción.** En Voice Design escribe «a warm, clear narrator with a gentle British accent», escucha y guarda la voz.",
          "**Un capítulo entero.** Pégalo: la app lo divide en segmentos que suenan mientras se genera el resto y los une en un archivo.",
          "**Desde la Terminal.** Tras instalar el paquete de línea de comandos, ejecuta `vocello models install pro_custom_speed` y luego `vocello custom --text \"The train left at dawn.\" --play`.",
          "**Que hable un agente.** Registra el servidor MCP con `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Instalar en macOS 15.** La 3.2.1 exige macOS 26; para Mac antiguos el proyecto remite a QwenVoice 1.2.3.",
          "**No escuchar la toma.** Según las notas, la calidad se comprobó con pruebas automáticas, no escuchando.",
          "**Buscar en History las tomas de la Terminal.** Según las notas, se guardan como archivos pero aún no aparecen allí.",
          "**Una toma sigue en silencio.** Es raro según las notas: Vocello la rechaza, genérala de nuevo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Consentimiento, marca de agua y datos",
        content: [
          "**Las condiciones de uso solo permiten clonar tu propia voz o la de quien te haya dado permiso expreso.** Prohíben suplantar sin autorización a personas u organizaciones reales y el audio engañoso o de acoso, y piden declarar el audio de IA cuando la ley o la plataforma lo exijan, citando el artículo 50(4) del Reglamento de IA de la UE. También prohíben quitar la marca de agua para hacer pasar por humana una voz sintética.",
          "Según la política de privacidad (actualizada el 29 de noviembre de 2026), no hay cuenta, analítica ni publicidad, y Vocello no envía guiones, grabaciones ni audios fuera del dispositivo. La red sirve para descargar modelos de Hugging Face, buscar actualizaciones de Mac en GitHub si lo permites y las compras de la App Store. La marca de agua no contiene identificadores personales, según la política."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del creador. Según él, recodificar o comprimir mucho puede dificultar la detección de la marca de agua. Esta página no es asesoramiento legal."
          }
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
            App: "[Voicebox](/es/power-local-llm/voicebox-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Funciona también en Windows y Linux, con varios motores y dictado"
          },
          {
            App: "[MLX-Audio](/es/power-local-llm/mlx-audio-review)",
            Plataformas: "Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Biblioteca y servidor para desarrolladores, no un estudio terminado"
          }
        ],
        note: "Voicebox si necesitas Windows o Linux; MLX-Audio si quieres montar tu propio flujo."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qué idiomas habla?",
            a: "Chino, inglés, japonés, coreano, alemán, francés, ruso, portugués, español e italiano."
          },
          {
            q: "¿Se sube algo?",
            a: "Según el creador, ni guiones ni audio salen del dispositivo. Si conectas un agente por MCP, verá lo que le dejes leer y se aplican sus condiciones de privacidad."
          },
          {
            q: "¿Conservan sus voces los usuarios de QwenVoice?",
            a: "El proyecto indica que historial, voces guardadas y ajustes se mantienen, y los modelos antiguos se sustituyen por uno por modo."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vocello es un estudio de voz para Mac gratuito y centrado, con reglas de consentimiento claras y notas de limitaciones muy abiertas. Encaja con quien tiene un Mac Apple Silicon reciente o un iPhone 15 Pro, quiere narrar en local o clonar su voz y acepta archivos marcados. No sirve en Windows, Linux ni macOS 15, y conviene probar antes los textos largos en coreano."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — funciones, app de iPhone y muestras, leído el 25 de diciembre de 2026",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, versiones y cambios",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — firma y límites conocidos",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — flujos de datos y marca de agua, actualizada el 29 de noviembre de 2026",
          "[Terms of use](https://vocello.vercel.app/terms/) — consentimiento y divulgación"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — estudio de voz local multiplataforma con clonación.",
          "[Reseña de MLX-Audio](/es/power-local-llm/mlx-audio-review) — modelos de voz en Apple Silicon para desarrolladores.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis Vocello : créer ou cloner des voix sur Mac et iPhone",
    seoTitle: "Avis Vocello : créer ou cloner des voix sur Mac et iPhone",
    intro: "Vocello est un studio vocal pour Mac Apple Silicon et iPhone qui transforme un script en parole sur l’appareil avec le modèle Qwen3-TTS ; avant la version 2.2.0, il s’appelait QwenVoice. Cet avis repose sur le site officiel, le dépôt et les notes de version. La version 3.2.1 date du 9 décembre 2026 et la dernière modification du code du 1er janvier 2027.",
    metaDescription: "Avis Vocello : studio vocal Mac gratuit qui crée une voix à partir d’une phrase et clone en local les voix autorisées. Installation et limites.",
    twitterDescription: "Décrivez une voix en une phrase et Vocello lit votre script avec elle, sur Mac ou iPhone. Installation, prérequis, tatouage et alternatives.",
    audience: "Les utilisateurs de Mac et d’iPhone qui veulent une synthèse vocale locale ou un clone de leur voix et connaître d’abord les exigences et limites.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Vocello",
    targetKeywords: [
      "vocello avis",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "synthèse vocale locale mac",
      "clonage vocal iphone hors ligne",
      "vocello tatouage audio",
      "configuration vocello"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Avec Vocello, vous créez une nouvelle voix à partir d’une seule phrase, ou clonez une voix que vous avez le droit d’utiliser, directement sur un Mac Apple Silicon ou un iPhone, sans compte.** C’est un studio vocal gratuit sous licence MIT ; **selon l’éditeur, chaque WAV enregistré porte un tatouage inaudible qui l’identifie comme produit par une IA.**",
    quickAnswerTop: {
      fr: {
        question: "Vocello est-il gratuit ?",
        answer: "L’app Mac et la ligne de commande sont gratuites. L’app iPhone se télécharge gratuitement ; l’export des audios Voice Design et Voice Cloning y demande un achat unique facultatif, les voix intégrées s’exportant gratuitement. Son atout : vous décrivez une voix en une phrase et l’app la crée sur votre appareil.",
        bullets: [
          "La version Mac exige macOS 26 ou plus récent et Apple Silicon.",
          "La version iPhone exige un iPhone 15 Pro ou plus récent sous iOS 26."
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
        label: "Avant d’installer Vocello",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Vocello ?",
        anchor: "what-is-vocello"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Vocello sur Mac",
        anchor: "setup"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Ce que décrit le projet",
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
        label: "Consentement, tatouage et données",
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
            text: "Vocello transforme des scripts écrits en parole sur Mac ou iPhone, avec une voix intégrée, décrite ou clonée."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’app, téléchargez une fois un modèle vocal, tapez un script et enregistrez l’audio, sans compte."
          }
        ],
        items: [
          "Maintenance : la version 3.2.1 date du 9 décembre 2026 ; dernière modification du code le 1er janvier 2027.",
          "Licence : MIT pour le code propre ; le modèle Qwen3-TTS est sous Apache 2.0.",
          "Langues : dix, dont l’anglais, le français, le japonais, le chinois et le coréen.",
          "Version suivante : le README ne donne pas de date pour la 4.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Non essayé en pratique : PromptQuorum n’a pas exécuté Vocello ni jugé ses voix. Les affirmations sur la qualité et la vitesse viennent du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Vocello",
        content: "**Vérifiez votre version de macOS et les limites connues.**",
        items: [
          "Pas pour les anciens systèmes : sous macOS 15, le projet renvoie à l’ancienne QwenVoice 1.2.3.",
          "Les modèles se téléchargent à part depuis Hugging Face, environ 2,2 Go par mode.",
          "Limite connue dans les notes : les longs projets en coréen s’arrêtent encore sur environ la moitié des scripts lors des contrôles automatiques ; Resume relance une nouvelle prise.",
          "L’auteur indique que la qualité des prises de la 3.2.1 a été contrôlée par des tests automatiques, pas à l’écoute."
        ],
        note: "Sources : notes de version 3.2.1 et README."
      },
      overview: {
        id: "what-is-vocello",
        title: "Qu’est-ce que Vocello ?",
        content: [
          "**Vocello est une application de synthèse vocale qui offre trois façons d’obtenir une voix.** Choisissez l’une des neuf voix intégrées, décrivez-en une nouvelle en mots ou clonez-en une à partir d’un court enregistrement ou d’un fichier.",
          "Les longs scripts sont découpés en segments lus pendant que la suite est générée, puis réunis en un fichier. La ligne de commande et un serveur MCP pour agents sont fournis par un installateur distinct."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Les téléchargements Mac sont sur GitHub Releases, l’app iPhone sur l’App Store.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "App Mac",
            "Détails": "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            Option: "Ligne de commande",
            "Détails": "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            Option: "iPhone",
            "Détails": "[App Store](https://apps.apple.com/app/vocello/id6794692745), gratuit avec achat unique facultatif pour l’export"
          },
          {
            Option: "Site web",
            "Détails": "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            Option: "Politique de confidentialité",
            "Détails": "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            Option: "Code source",
            "Détails": "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "Version examinée : 3.2.1. Les notes indiquent que les deux DMG et le paquet en ligne de commande sont signés Developer ID et notarisés. Nous n’avons pas relevé le prix de l’achat iPhone."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Vocello ne fonctionne que sur du matériel et des logiciels Apple récents.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple Silicon, macOS 26.0 ou plus récent, 8 Go de mémoire (16 Go ou plus pour les longs projets)"
          },
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iPhone 15 Pro ou plus récent, ou iPad compatible de 8 Go ou plus, sous iOS 26.0"
          },
          {
            "Élément": "Fichiers de modèle",
            "Ce que disent les sources": "Environ 2,2 Go par mode, téléchargement unique"
          },
          {
            "Élément": "Windows, Linux, Android",
            "Ce que disent les sources": "Non proposés"
          }
        ],
        note: "Le projet précise que la parole générée peut encore sauter un mot ou manquer le ton demandé ; écoutez avant de l’utiliser."
      },
      setup: {
        id: "setup",
        title: "Installer Vocello sur Mac",
        content: [
          "**L’ordre suit le README du projet.**"
        ],
        numberedItems: [
          "Vérifiez que vous avez macOS 26 ou plus récent et une puce Apple Silicon avec au moins 8 Go de mémoire.",
          "Téléchargez Vocello-macos26.dmg depuis la [version 3.2.1](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1), glissez l’app dans Applications et ouvrez-la.",
          "Ouvrez Settings > Models & Files et téléchargez le modèle de chaque mode utile (environ 2,2 Go chacun, depuis Hugging Face).",
          "Choisissez Built-in Voice, Voice Design ou Voice Cloning et saisissez votre script.",
          "Écoutez la prise avant de l’utiliser et régénérez-la s’il manque un mot."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        itemHeadings: true,
        columns: [
          "Élément",
          "Ce qu’indique le projet"
        ],
        rows: [
          {
            "Élément": "Modèle vocal",
            "Ce qu’indique le projet": "Qwen3-TTS, 1,7 milliard de paramètres par mode"
          },
          {
            "Élément": "Exécution",
            "Ce qu’indique le projet": "Sur Apple Silicon, sans Python ni serveur"
          },
          {
            "Élément": "Téléchargement",
            "Ce qu’indique le projet": "Une fois par mode, Hugging Face, env. 2,2 Go"
          },
          {
            "Élément": "Autres modèles",
            "Ce qu’indique le projet": "Le README 3.2.1 n’en propose pas d’ajouter"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que décrit le projet",
        content: [
          "**Quatre fonctions décrites par le projet.**"
        ],
        items: [
          "**Built-in Voice.** Neuf voix en dix langues avec des styles comme calme ou chuchoté.",
          "**Voice Design.** Une phrase de description façonne une nouvelle voix à conserver.",
          "**Voice Cloning.** Enregistrez ou importez WAV, MP3, AIFF ou M4A ; l’app peut transcrire l’extrait sur l’appareil.",
          "**Ligne de commande et MCP.** Des scripts et agents comme Claude Code peuvent générer de la voix sur Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Un narrateur sur description.** Dans Voice Design, saisissez « a warm, clear narrator with a gentle British accent », écoutez puis enregistrez la voix.",
          "**Un chapitre entier.** Collez-le : l’app le découpe en segments lus pendant la génération du reste, puis les réunit en un fichier.",
          "**Depuis le Terminal.** Après le paquet en ligne de commande, lancez `vocello models install pro_custom_speed`, puis `vocello custom --text \"The train left at dawn.\" --play`.",
          "**Faire parler un agent.** Déclarez le serveur MCP avec `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Installer sur macOS 15.** La 3.2.1 exige macOS 26 ; le projet oriente les anciens Mac vers QwenVoice 1.2.3.",
          "**Ne pas réécouter.** Selon les notes, la qualité des prises a été contrôlée par des tests automatiques, pas à l’écoute.",
          "**Chercher les prises du Terminal dans History.** Selon les notes, elles sont enregistrées en fichiers mais n’y apparaissent pas encore.",
          "**Une prise se prolonge en silence.** Rare selon les notes : Vocello la refuse, régénérez-la."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Consentement, tatouage et données",
        content: [
          "**Les conditions d’utilisation n’autorisent le clonage que de votre propre voix ou avec l’autorisation explicite de la personne.** Elles interdisent d’imiter sans autorisation des personnes ou organisations réelles et les audios trompeurs ou harcelants, et demandent de signaler l’audio d’IA lorsque la loi ou la plateforme l’exige, en citant l’article 50(4) du règlement européen sur l’IA. Retirer le tatouage pour faire passer une voix synthétique pour humaine est aussi interdit.",
          "Selon la politique de confidentialité (mise à jour le 29 novembre 2026), pas de compte, d’analyse ni de publicité, et Vocello n’envoie ni scripts, ni enregistrements, ni audio hors de l’appareil. Le réseau sert au téléchargement des modèles depuis Hugging Face, à la vérification des mises à jour Mac sur GitHub si vous l’autorisez et aux achats App Store. Le tatouage ne contient aucun identifiant personnel, selon cette politique."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’auteur. Selon lui, un réencodage ou une forte compression peut gêner la détection du tatouage. Cette page n’est pas un conseil juridique."
          }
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
            Appli: "[Voicebox](/fr/power-local-llm/voicebox-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Fonctionne aussi sous Windows et Linux, avec plusieurs moteurs et la dictée"
          },
          {
            Appli: "[MLX-Audio](/fr/power-local-llm/mlx-audio-review)",
            Plateformes: "Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque et serveur pour développeurs plutôt qu’un studio prêt à l’emploi"
          }
        ],
        note: "Voicebox si vous avez besoin de Windows ou Linux ; MLX-Audio pour bâtir votre propre chaîne."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quelles langues parle-t-il ?",
            a: "Chinois, anglais, japonais, coréen, allemand, français, russe, portugais, espagnol et italien."
          },
          {
            q: "Des données sont-elles envoyées ?",
            a: "Selon l’auteur, ni script ni audio ne quittent l’appareil. Un agent relié par MCP voit ce que vous lui laissez lire, et ses propres conditions s’appliquent."
          },
          {
            q: "Les utilisateurs de QwenVoice gardent-ils leurs voix ?",
            a: "Le projet indique que l’historique, les voix enregistrées et les réglages sont repris, les anciens modèles étant remplacés par un par mode."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vocello est un studio vocal Mac gratuit et ciblé, aux règles de consentement nettes et aux limites exposées avec une rare franchise. Il convient aux détenteurs d’un Mac Apple Silicon récent ou d’un iPhone 15 Pro qui veulent narrer en local ou cloner leur voix et acceptent des fichiers marqués. À écarter sous Windows, Linux ou macOS 15 ; testez d’abord les longs textes coréens."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — fonctions, app iPhone et extraits, consulté le 25 décembre 2026",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, versions et commits",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — signature et limites connues",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — flux de données et tatouage, mise à jour du 29 novembre 2026",
          "[Terms of use](https://vocello.vercel.app/terms/) — consentement et divulgation"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Voicebox](/fr/power-local-llm/voicebox-review) — studio vocal local multiplateforme avec clonage.",
          "[Avis sur MLX-Audio](/fr/power-local-llm/mlx-audio-review) — des modèles vocaux sur Apple Silicon pour développeurs.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Vocelloレビュー：一文で声を作れる音声アプリ",
    seoTitle: "Vocelloレビュー：一文で声を作れる音声アプリ",
    intro: "VocelloはApple Silicon搭載MacとiPhone向けの音声スタジオで、Qwen3-TTSモデルを使い台本を端末上で音声にします。2.2.0より前はQwenVoiceという名前でした。本記事は公式サイト、リポジトリ、リリースノートに基づきます。バージョン3.2.1は2026年12月9日公開、最新のコード変更は2027年1月1日です。",
    metaDescription: "Vocelloレビュー：一文の説明から声を作り、許可された声を端末上で複製できる無料のMac向け音声スタジオ。導入手順、必要環境、透かし、代替アプリを解説します。",
    twitterDescription: "声を一文で説明すると、Vocelloがその声でMacやiPhone上で台本を読み上げます。導入手順、必要環境、透かし、代替アプリを整理します。",
    audience: "ローカルの読み上げや自分の声の複製を使いたいMac・iPhoneユーザーで、先に要件と制限を知りたい人。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Vocello レビュー",
    targetKeywords: [
      "vocello レビュー",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "ローカル 読み上げ mac",
      "音声クローン iphone オフライン",
      "vocello 透かし",
      "vocello 必要環境"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Vocelloなら、一文の説明から新しい声を作ったり、使用許可のある声を複製したりすることが、Apple Silicon MacやiPhone上でアカウントなしにできます。** 無料でMITライセンスの音声スタジオです。**開発元によると、保存するWAVには必ず、AI生成と分かる聞こえない透かしが入ります。**",
    quickAnswerTop: {
      ja: {
        question: "Vocelloは無料ですか。",
        answer: "Mac版アプリとコマンドラインは無料です。iPhone版も無料で入手できますが、Voice DesignとVoice Cloningの音声を書き出すには任意の買い切り購入が必要です。内蔵音声の書き出しは無料です。強みは、声を一文で説明するだけで、アプリが端末上でその声を作ることです。",
        bullets: [
          "Mac版はmacOS 26以降とApple Siliconが必要です。",
          "iPhone版はiPhone 15 Pro以降とiOS 26が必要です。"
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
        label: "Vocelloをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Vocelloとは",
        anchor: "what-is-vocello"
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
        label: "MacでのVocelloの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "プロジェクトが説明する機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "声の同意、透かし、データ",
        anchor: "privacy"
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
            text: "Vocelloは内蔵の声、説明から作る声、複製した声で、MacやiPhone上で台本を読み上げます。"
          },
          {
            type: "plain-terms",
            text: "アプリを入れて音声モデルを一度ダウンロードし、台本を入力して音声を保存します。アカウントは不要です。"
          }
        ],
        items: [
          "更新状況：3.2.1は2026年12月9日公開、最新のコード変更は2027年1月1日です。",
          "ライセンス：独自コードはMIT、Qwen3-TTSモデルはApache 2.0です。",
          "言語：日本語、英語、中国語、韓国語を含む10言語。",
          "次期版：READMEは4.0.0の公開日を示していません。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では未検証です。PromptQuorumはVocelloを実行しておらず、声も評価していません。本ページの品質と速度の記述はプロジェクトによるものです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vocelloをインストールする前に",
        content: "**まずmacOSのバージョンと既知の制限を確認してください。**",
        items: [
          "古いシステム非対応：macOS 15の利用者には旧版QwenVoice 1.2.3が案内されています。",
          "モデルは別途Hugging Faceから取得し、モードごとに約2.2GBです。",
          "リリースノートの既知の制限：長い韓国語の台本は、自動検査で約半数がまだ途中停止します。Resumeで新しいテイクとして再開できます。",
          "開発者は、3.2.1のテイク品質は自動検査で確認したもので、人の耳では確認していないとしています。"
        ],
        note: "出典：3.2.1のリリースノートとREADME。"
      },
      overview: {
        id: "what-is-vocello",
        title: "Vocelloとは",
        content: [
          "**Vocelloは声の作り方が3通りある読み上げアプリです。** 9種類の内蔵話者から選ぶ、言葉で新しい声を説明する、短い録音や音声ファイルから声を複製する、のいずれかです。",
          "長い台本は区切って生成し、残りを作りながら再生して、最後に1ファイルにまとめます。コマンドラインとAIエージェント向けMCPサーバーは別のインストーラーです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Mac版はGitHub Releases、iPhone版はApp Storeで配布されています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "Macアプリ",
            "内容": "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            "項目": "コマンドライン",
            "内容": "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            "項目": "iPhone",
            "内容": "[App Store](https://apps.apple.com/app/vocello/id6794692745)。無料、書き出し用の任意の買い切りあり"
          },
          {
            "項目": "公式サイト",
            "内容": "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "確認したバージョン：3.2.1。リリースノートによると、両DMGとコマンドライン版はDeveloper IDで署名・公証されています。iPhoneの購入価格は記録していません。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**Vocelloは新しいApple製のハードウェアとOSでのみ動きます。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "Mac",
            "出典の記載": "Apple Silicon、macOS 26.0以降、メモリ8GB（長いプロジェクトは16GB以上）"
          },
          {
            "項目": "iPhone・iPad",
            "出典の記載": "iPhone 15 Pro以降、または8GB以上の対応iPad、iOS 26.0以降"
          },
          {
            "項目": "モデル",
            "出典の記載": "モードごとに約2.2GB、初回のみ"
          },
          {
            "項目": "Windows・Linux・Android",
            "出典の記載": "非対応"
          }
        ],
        note: "プロジェクトは、生成音声が単語を飛ばしたり指定の話し方にならない場合があるため、使う前に聴くよう勧めています。"
      },
      setup: {
        id: "setup",
        title: "MacでのVocelloの導入手順",
        content: [
          "**手順はプロジェクトのREADMEに沿っています。**"
        ],
        numberedItems: [
          "macOS 26以降と、メモリ8GB以上のApple Silicon Macであることを確認します。",
          "[3.2.1のリリース](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1)からVocello-macos26.dmgを取得し、アプリケーションに移して開きます。",
          "Settings > Models & Filesを開き、使うモードごとのモデルをダウンロードします（各約2.2GB、Hugging Faceから）。",
          "Built-in Voice、Voice Design、Voice Cloningのいずれかを選び、台本を入力します。",
          "使う前に必ず聴き、語が抜けていれば生成し直します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        itemHeadings: true,
        columns: [
          "項目",
          "プロジェクトの記載"
        ],
        rows: [
          {
            "項目": "音声モデル",
            "プロジェクトの記載": "Qwen3-TTS、モードごとに17億パラメーター"
          },
          {
            "項目": "実行場所",
            "プロジェクトの記載": "Apple Silicon上。Pythonもサーバーも不要"
          },
          {
            "項目": "ダウンロード",
            "プロジェクトの記載": "モードごとに一度、Hugging Faceから約2.2GB"
          },
          {
            "項目": "他のモデル",
            "プロジェクトの記載": "3.2.1のREADMEに追加する機能の記載はない"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "プロジェクトが説明する機能",
        content: [
          "**プロジェクトが説明する4つの機能です。**"
        ],
        items: [
          "**Built-in Voice。** 10言語の9話者を、落ち着いた声やささやきなどの指定で使えます。",
          "**Voice Design。** 一文の説明から新しい声を作り、保存できます。",
          "**Voice Cloning。** WAV、MP3、AIFF、M4Aを録音または取り込み、端末上で文字起こしできます。",
          "**コマンドラインとMCP。** スクリプトやClaude CodeなどのエージェントがMacで音声を生成できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**説明から語り手を作る。** Voice Designに「a warm, clear narrator with a gentle British accent」と入力し、聴いてから保存します。",
          "**一章まるごと。** 貼り付けると分割され、残りの生成中に順に再生されたのち1つのファイルにまとまります。",
          "**ターミナルから。** コマンドライン版を入れたら `vocello models install pro_custom_speed`、続けて `vocello custom --text \"The train left at dawn.\" --play` を実行します。",
          "**エージェントに話させる。** `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp` でMCPサーバーを登録します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**macOS 15に入れようとする。** 3.2.1はmacOS 26が必要で、古いMacにはQwenVoice 1.2.3が案内されています。",
          "**聴かずに使う。** リリースノートによると、テイク品質は自動検査で確認したもので、人の耳では確認していません。",
          "**ターミナルのテイクを履歴で探す。** ファイルには保存されますが、Historyにはまだ表示されないとされます。",
          "**無音が続くテイク。** まれに起こるとされ、Vocelloは破棄するので生成し直します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "声の同意、透かし、データ",
        content: [
          "**利用規約は、自分の声か、本人の明確な許可がある声の複製だけを認めています。** 許可なく実在の人物や組織になりすますこと、欺く音声や嫌がらせを禁じ、法律やプラットフォームが求める場合はAI音声と開示するよう定め、EU AI法第50条4項にも触れています。合成音声を人の声と偽るために透かしを取り除くことも禁止です。",
          "プライバシーポリシー（2026年11月29日更新）によると、アカウント、解析、広告はなく、Vocelloは台本、録音、音声を端末外に送りません。通信はHugging Faceからのモデル取得、許可した場合のGitHubでのMac版更新確認、App Storeでの購入だけです。透かしには個人識別子が含まれないとされています。日本で他人の声を使う場合は、本人の同意を文書で残してください。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明です。再エンコードや強い圧縮で透かしを検出しにくくなる場合があるとされます。本記事は法的助言ではありません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "WindowsとLinuxでも動き、複数の音声エンジンと音声入力がある"
          },
          {
            "アプリ": "[MLX-Audio](/ja/power-local-llm/mlx-audio-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "完成した制作アプリではなく開発者向けのライブラリとサーバー"
          }
        ],
        note: "WindowsやLinuxが必要ならVoicebox、自分で処理を組むならMLX-Audioです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "対応言語は何ですか。",
            a: "中国語、英語、日本語、韓国語、ドイツ語、フランス語、ロシア語、ポルトガル語、スペイン語、イタリア語です。"
          },
          {
            q: "何かアップロードされますか。",
            a: "開発者によると台本も音声も端末から出ません。MCPでAIエージェントをつなぐ場合、許可した内容はエージェントが参照でき、そのサービスの規約が適用されます。"
          },
          {
            q: "QwenVoiceの声は引き継げますか。",
            a: "履歴、保存した声、設定は引き継がれ、古いモデルはモードごとに1つのモデルに置き換わるとされています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Vocelloは無料で目的の明確なMac向け音声スタジオで、同意のルールが分かりやすく、制限も率直に公開されています。新しいApple Silicon MacかiPhone 15 Proがあり、ローカルでのナレーションや自分の声の複製をしたく、透かし入りファイルを受け入れられる人向けです。Windows、Linux、macOS 15では使えません。長い韓国語は事前に確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — 機能、iPhone版、サンプル（2026年12月25日確認）",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README、リリース、コミット",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — 署名と既知の制限",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — データの流れと透かし（2026年11月29日更新）",
          "[Terms of use](https://vocello.vercel.app/terms/) — 同意と開示の規定"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Voicebox レビュー](/ja/power-local-llm/voicebox-review) — 複製に対応したクロスプラットフォームの音声スタジオ。",
          "[MLX-Audio レビュー](/ja/power-local-llm/mlx-audio-review) — 開発者向けのApple Silicon音声モデル。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Análise do Vocello: crie e clone vozes no Mac e iPhone",
    seoTitle: "Análise do Vocello: crie e clone vozes no Mac e iPhone",
    intro: "O Vocello é um estúdio de voz para Macs com Apple Silicon e iPhone que transforma um roteiro em fala no próprio aparelho com o modelo Qwen3-TTS; antes da versão 2.2.0 se chamava QwenVoice. Esta análise se baseia no site oficial, no repositório e nas notas de versão. A versão 3.2.1 saiu em 9 de dezembro de 2026 e a mudança de código mais recente é de 1º de janeiro de 2027.",
    metaDescription: "Análise do Vocello: estúdio de voz grátis para Mac que cria uma voz com uma frase e clona localmente vozes autorizadas. Instalação, limites e alternativas.",
    twitterDescription: "Descreva uma voz em uma frase e o Vocello lê seu roteiro com ela, no Mac ou iPhone. Instalação, requisitos, marca d’água e alternativas.",
    audience: "Usuários de Mac e iPhone que querem voz sintética local ou um clone da própria voz e desejam conhecer requisitos e limites antes.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Vocello",
    targetKeywords: [
      "vocello análise",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "texto para voz local mac",
      "clonar voz iphone offline",
      "vocello marca d’água",
      "requisitos do vocello"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Com o Vocello você cria uma voz nova a partir de uma única frase, ou clona uma voz que tem permissão para usar, em um Mac com Apple Silicon ou iPhone, sem conta.** É um estúdio de voz gratuito com licença MIT; **segundo o desenvolvedor, todo WAV salvo leva uma marca d’água inaudível que o identifica como gerado por IA.**",
    quickAnswerTop: {
      pt: {
        question: "O Vocello é gratuito?",
        answer: "O app para Mac e a linha de comando são grátis. O app de iPhone é gratuito para baixar; exportar áudio de Voice Design e Voice Cloning exige uma compra única opcional, e as vozes embutidas são exportadas de graça. O destaque: você descreve uma voz em uma frase e o app a cria no seu aparelho.",
        bullets: [
          "A versão para Mac exige macOS 26 ou mais novo e Apple Silicon.",
          "A de iPhone exige um iPhone 15 Pro ou mais novo com iOS 26."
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
        label: "Antes de instalar o Vocello",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Vocello?",
        anchor: "what-is-vocello"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Vocello no Mac",
        anchor: "setup"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que o projeto descreve",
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
        label: "Consentimento, marca d’água e dados",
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
            text: "O Vocello transforma roteiros em fala no Mac ou iPhone com voz embutida, descrita ou clonada."
          },
          {
            type: "plain-terms",
            text: "Você instala o app, baixa um modelo de voz uma vez, digita o roteiro e salva o áudio, sem conta."
          }
        ],
        items: [
          "Manutenção: a versão 3.2.1 é de 9 de dezembro de 2026; a mudança de código mais recente, de 1º de janeiro de 2027.",
          "Licença: MIT para o código próprio; o modelo Qwen3-TTS é Apache 2.0.",
          "Idiomas: dez, entre eles inglês, português, japonês, chinês e coreano.",
          "Próxima versão: o README não informa data para a 4.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático: o PromptQuorum não executou o Vocello nem avaliou suas vozes. As afirmações sobre qualidade e velocidade desta página são do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Vocello",
        content: "**Confira sua versão do macOS e os limites conhecidos.**",
        items: [
          "Sem suporte a sistemas antigos: quem usa macOS 15 é direcionado à antiga QwenVoice 1.2.3.",
          "Os modelos são baixados à parte do Hugging Face, cerca de 2,2 GB por modo.",
          "Limite conhecido nas notas: projetos longos em coreano ainda param em cerca de metade dos roteiros nos testes automáticos; Resume continua com uma nova tomada.",
          "O criador informa que a qualidade das tomadas da 3.2.1 foi verificada por testes automáticos, não por audição humana."
        ],
        note: "Fontes: notas da versão 3.2.1 e README."
      },
      overview: {
        id: "what-is-vocello",
        title: "O que é o Vocello?",
        content: [
          "**O Vocello é um app de texto para voz com três formas de obter uma voz.** Dá para escolher uma das nove vozes embutidas, descrever uma nova em palavras ou clonar uma voz a partir de uma gravação curta ou arquivo.",
          "Roteiros longos são divididos em trechos que tocam enquanto o resto é gerado e depois unidos em um arquivo. A linha de comando e um servidor MCP para agentes vêm em um instalador separado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Os downloads para Mac estão no GitHub Releases e o app de iPhone na App Store.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "App para Mac",
            Detalhes: "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            "Opção": "Linha de comando",
            Detalhes: "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            "Opção": "iPhone",
            Detalhes: "[App Store](https://apps.apple.com/app/vocello/id6794692745), grátis com compra única opcional para exportar"
          },
          {
            "Opção": "Site",
            Detalhes: "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            "Opção": "Política de privacidade",
            Detalhes: "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            Detalhes: "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "Versão analisada: 3.2.1. As notas dizem que os dois DMG e o pacote de linha de comando são assinados com Developer ID e notarizados. Não registramos o preço da compra no iPhone."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Vocello só roda em hardware e software recentes da Apple.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Mac",
            "O que dizem as fontes": "Apple Silicon, macOS 26.0 ou mais novo, 8 GB de memória (16 GB ou mais para projetos longos)"
          },
          {
            Item: "iPhone e iPad",
            "O que dizem as fontes": "iPhone 15 Pro ou mais novo, ou iPad compatível com 8 GB ou mais, com iOS 26.0"
          },
          {
            Item: "Arquivos de modelo",
            "O que dizem as fontes": "Cerca de 2,2 GB por modo, download único"
          },
          {
            Item: "Windows, Linux, Android",
            "O que dizem as fontes": "Não oferecidos"
          }
        ],
        note: "O projeto avisa que a fala gerada ainda pode pular uma palavra ou errar o tom pedido; ouça antes de usar."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Vocello no Mac",
        content: [
          "**A ordem segue o README do projeto.**"
        ],
        numberedItems: [
          "Confira se você tem macOS 26 ou mais novo e um chip Apple Silicon com pelo menos 8 GB de memória.",
          "Baixe o Vocello-macos26.dmg da [versão 3.2.1](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1), arraste o app para Aplicativos e abra.",
          "Abra Settings > Models & Files e baixe o modelo de cada modo que for usar (cerca de 2,2 GB cada, do Hugging Face).",
          "Escolha Built-in Voice, Voice Design ou Voice Cloning e digite seu roteiro.",
          "Ouça a tomada antes de usar e gere de novo se faltar uma palavra."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        itemHeadings: true,
        columns: [
          "Item",
          "O que o projeto informa"
        ],
        rows: [
          {
            Item: "Modelo de voz",
            "O que o projeto informa": "Qwen3-TTS, 1,7 bilhão de parâmetros por modo"
          },
          {
            Item: "Onde roda",
            "O que o projeto informa": "No Apple Silicon, sem Python nem servidor"
          },
          {
            Item: "Download",
            "O que o projeto informa": "Uma vez por modo, do Hugging Face, ~2,2 GB"
          },
          {
            Item: "Outros modelos",
            "O que o projeto informa": "O README 3.2.1 não oferece adicionar os seus"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "O que o projeto descreve",
        content: [
          "**Quatro recursos descritos pelo projeto.**"
        ],
        items: [
          "**Built-in Voice.** Nove vozes em dez idiomas com estilos como calmo ou sussurro.",
          "**Voice Design.** Uma frase de descrição cria uma voz nova que pode ser salva.",
          "**Voice Cloning.** Grave ou importe WAV, MP3, AIFF ou M4A; o app pode transcrever o trecho no aparelho.",
          "**Linha de comando e MCP.** Scripts e agentes como o Claude Code podem gerar voz em um Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Um narrador por descrição.** Em Voice Design, digite “a warm, clear narrator with a gentle British accent”, ouça e salve a voz.",
          "**Um capítulo inteiro.** Cole o texto: o app divide em segmentos que tocam enquanto o resto é gerado e junta tudo em um arquivo.",
          "**Pelo Terminal.** Depois de instalar o pacote de linha de comando, rode `vocello models install pro_custom_speed` e então `vocello custom --text \"The train left at dawn.\" --play`.",
          "**Fazer um agente falar.** Registre o servidor MCP com `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Instalar no macOS 15.** A 3.2.1 exige macOS 26; para Macs antigos o projeto indica a QwenVoice 1.2.3.",
          "**Não ouvir a tomada.** Segundo as notas, a qualidade foi verificada por testes automáticos, não por audição humana.",
          "**Procurar no History as tomadas do Terminal.** Segundo as notas, elas são salvas como arquivos, mas ainda não aparecem lá.",
          "**Uma tomada continua em silêncio.** É raro segundo as notas: o Vocello a recusa, gere de novo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Consentimento, marca d’água e dados",
        content: [
          "**Os termos de uso só permitem clonar a própria voz ou a de quem deu permissão explícita.** Proíbem se passar sem autorização por pessoas ou organizações reais e áudio enganoso ou de assédio, e pedem que o áudio de IA seja declarado quando a lei ou a plataforma exigir, citando o artigo 50(4) do regulamento europeu de IA. Também proíbem remover a marca d’água para fazer voz sintética passar por humana.",
          "Segundo a política de privacidade (atualizada em 29 de novembro de 2026), não há conta, análise nem publicidade, e o Vocello não envia roteiros, gravações ou áudios para fora do aparelho. A rede serve para baixar modelos do Hugging Face, checar atualizações do Mac no GitHub se você permitir e compras na App Store. A marca d’água não traz identificador pessoal, segundo a política."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do criador. Segundo ele, recodificar ou comprimir muito pode atrapalhar a detecção da marca d’água. Esta página não é aconselhamento jurídico."
          }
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
            App: "[Voicebox](/pt/power-local-llm/voicebox-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Roda também no Windows e Linux, com vários motores e ditado"
          },
          {
            App: "[MLX-Audio](/pt/power-local-llm/mlx-audio-review)",
            Plataformas: "Mac",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca e servidor para desenvolvedores, não um estúdio pronto"
          }
        ],
        note: "Voicebox se precisar de Windows ou Linux; MLX-Audio para montar seu próprio fluxo."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Que idiomas ele fala?",
            a: "Chinês, inglês, japonês, coreano, alemão, francês, russo, português, espanhol e italiano."
          },
          {
            q: "Algo é enviado?",
            a: "Segundo o criador, roteiro e áudio não saem do aparelho. Se você conectar um agente por MCP, ele vê o que você permitir e valem os termos de privacidade dele."
          },
          {
            q: "Quem usava o QwenVoice mantém as vozes?",
            a: "O projeto diz que histórico, vozes salvas e ajustes são mantidos, e os modelos antigos são trocados por um por modo."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Vocello é um estúdio de voz para Mac gratuito e focado, com regras de consentimento claras e limitações divulgadas com franqueza. Serve a quem tem um Mac Apple Silicon recente ou iPhone 15 Pro, quer narrar localmente ou clonar a própria voz e aceita arquivos marcados. Não serve no Windows, Linux ou macOS 15, e vale testar antes textos longos em coreano."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — recursos, app de iPhone e amostras, lido em 25 de dezembro de 2026",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, versões e commits",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — assinatura e limites conhecidos",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — fluxos de dados e marca d’água, atualizada em 29 de novembro de 2026",
          "[Terms of use](https://vocello.vercel.app/terms/) — consentimento e divulgação"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — estúdio de voz local multiplataforma com clonagem.",
          "[Análise do MLX-Audio](/pt/power-local-llm/mlx-audio-review) — modelos de voz no Apple Silicon para desenvolvedores.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "Vocello 评测：一句话就能设计声音",
    seoTitle: "Vocello 评测：一句话就能设计声音",
    intro: "Vocello 是面向 Apple Silicon Mac 和 iPhone 的语音工作室，使用 Qwen3-TTS 模型在设备上把脚本转成语音；2.2.0 之前名为 QwenVoice。本文依据官网、代码仓库和版本说明撰写。3.2.1 版发布于 2026年12月9日，最新代码改动为 2027年1月1日。",
    metaDescription: "Vocello 评测：免费的 Mac 语音工作室，可用一句话设计声音，并在设备上克隆获授权的声音。介绍安装步骤、系统要求、水印说明、常见问题与同类替代应用。",
    twitterDescription: "用一句话描述声音，Vocello 就在你的 Mac 或 iPhone 上用它朗读脚本。本文说明安装步骤、系统要求、水印和替代应用。",
    audience: "想在本地朗读或克隆自己声音的 Mac 和 iPhone 用户，希望安装前了解要求和限制。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Vocello 评测",
    targetKeywords: [
      "vocello 评测",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "mac 本地文字转语音",
      "iphone 离线声音克隆",
      "vocello 水印",
      "vocello 系统要求"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**用 Vocello，你可以在 Apple Silicon Mac 或 iPhone 上仅凭一句话设计全新声音，或克隆你有权使用的声音，无需账号。** 它是一款免费、MIT 许可的语音工作室；**开发者表示，它保存的每个 WAV 文件都带有不可闻的水印，标明由 AI 生成。**",
    quickAnswerTop: {
      zh: {
        question: "Vocello 免费吗？",
        answer: "Mac 应用和命令行免费。iPhone 应用可免费下载；导出 Voice Design 和 Voice Cloning 音频需要可选的一次性购买，内置声音导出免费。它的亮点是：用一句话描述声音，应用就在设备上生成这个声音。",
        bullets: [
          "Mac 版需要 macOS 26 或更新版本和 Apple Silicon。",
          "iPhone 版需要 iPhone 15 Pro 或更新机型及 iOS 26。"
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
        label: "安装 Vocello 之前",
        anchor: "before-you-install"
      },
      {
        label: "Vocello 是什么？",
        anchor: "what-is-vocello"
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
        label: "在 Mac 上安装 Vocello",
        anchor: "setup"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "项目描述的功能",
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
        label: "声音授权、水印与数据",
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
            text: "Vocello 用内置、描述生成或克隆的声音，在 Mac 或 iPhone 上把脚本读出来。"
          },
          {
            type: "plain-terms",
            text: "安装应用，下载一次语音模型，输入脚本并保存音频，无需账号。"
          }
        ],
        items: [
          "维护情况：3.2.1 版发布于 2026年12月9日，最新代码改动为 2027年1月1日。",
          "许可证：自有代码为 MIT，Qwen3-TTS 模型为 Apache 2.0。",
          "语言：共十种，包括中文、英语、日语和韩语。",
          "下一版本：README 未给出 4.0.0 的发布日期。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：PromptQuorum 没有运行过 Vocello，也未评价其声音。本页关于质量和速度的说法来自项目方。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Vocello 之前",
        content: "**请先确认 macOS 版本和已知限制。**",
        items: [
          "不支持旧系统：macOS 15 用户被引导使用旧版 QwenVoice 1.2.3。",
          "模型需另行从 Hugging Face 下载，每种模式约 2.2 GB。",
          "版本说明中的已知限制：自动检查中约一半的长篇韩语项目仍会中途停止，点击 Resume 会以新的一版继续。",
          "开发者称 3.2.1 的成品质量由自动测试检查，并非人工试听。"
        ],
        note: "来源：3.2.1 版本说明和 README。"
      },
      overview: {
        id: "what-is-vocello",
        title: "Vocello 是什么？",
        content: [
          "**Vocello 是一款文字转语音应用，有三种获得声音的方式。** 可从九个内置说话人中选择、用文字描述一个新声音，或用简短录音或音频文件克隆声音。",
          "长脚本会分段生成，边生成边播放，最后合并为一个文件。命令行工具和面向 AI 代理的 MCP 服务器由单独的安装包提供。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Mac 版在 GitHub Releases 下载，iPhone 版在 App Store 下载。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "Mac 应用",
            "说明": "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            "项目": "命令行",
            "说明": "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            "项目": "iPhone",
            "说明": "[App Store](https://apps.apple.com/app/vocello/id6794692745)，免费，导出功能可选一次性购买"
          },
          {
            "项目": "官网",
            "说明": "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            "项目": "源代码",
            "说明": "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "评测版本：3.2.1。版本说明称两个 DMG 和命令行包均用 Developer ID 签名并经过公证。我们未记录 iPhone 内购价格。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**Vocello 只能在较新的苹果硬件和系统上运行。**"
        ],
        columns: [
          "项目",
          "来源说法"
        ],
        rows: [
          {
            "项目": "Mac",
            "来源说法": "Apple Silicon，macOS 26.0 及以上，8 GB 内存（长项目建议 16 GB 以上）"
          },
          {
            "项目": "iPhone 和 iPad",
            "来源说法": "iPhone 15 Pro 及以上，或内存 8 GB 以上的支持机型 iPad，iOS 26.0 及以上"
          },
          {
            "项目": "模型文件",
            "来源说法": "每种模式约 2.2 GB，只下载一次"
          },
          {
            "项目": "Windows、Linux、Android",
            "来源说法": "不提供"
          }
        ],
        note: "项目方提示生成的语音仍可能漏词或偏离指定语气，使用前请先试听。"
      },
      setup: {
        id: "setup",
        title: "在 Mac 上安装 Vocello",
        content: [
          "**步骤顺序依照项目 README。**"
        ],
        numberedItems: [
          "确认系统为 macOS 26 或更新版本，且是内存不少于 8 GB 的 Apple Silicon 机型。",
          "从 [3.2.1 发布页](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1)下载 Vocello-macos26.dmg，拖入“应用程序”后打开。",
          "打开 Settings > Models & Files，下载要用的各模式模型（每个约 2.2 GB，来自 Hugging Face）。",
          "选择 Built-in Voice、Voice Design 或 Voice Cloning，输入脚本。",
          "使用前先试听，若漏字就重新生成。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        itemHeadings: true,
        columns: [
          "项目",
          "项目方说明"
        ],
        rows: [
          {
            "项目": "语音模型",
            "项目方说明": "Qwen3-TTS，每种模式 17 亿参数"
          },
          {
            "项目": "运行位置",
            "项目方说明": "在 Apple Silicon 上，无需 Python 或服务器"
          },
          {
            "项目": "下载",
            "项目方说明": "每种模式下载一次，来自 Hugging Face，约 2.2 GB"
          },
          {
            "项目": "其他模型",
            "项目方说明": "3.2.1 的 README 未列出添加自有模型的功能"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "项目描述的功能",
        content: [
          "**项目介绍的四项功能。**"
        ],
        items: [
          "**Built-in Voice。** 十种语言的九个说话人，可设定平静、耳语等语气。",
          "**Voice Design。** 一句话描述即可生成新声音并保存。",
          "**Voice Cloning。** 录制或导入 WAV、MP3、AIFF、M4A，应用可在设备上转写片段。",
          "**命令行与 MCP。** 脚本和 Claude Code 等代理可在 Mac 上生成语音。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**按描述生成旁白声音。** 在 Voice Design 输入 “a warm, clear narrator with a gentle British accent”，试听后保存。",
          "**整章朗读。** 粘贴全文，应用分段生成、边生成边播放，最后合并为一个文件。",
          "**在终端使用。** 装好命令行包后运行 `vocello models install pro_custom_speed`，再运行 `vocello custom --text \"The train left at dawn.\" --play`。",
          "**让代理开口说话。** 用 `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp` 注册 MCP 服务器。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**装在 macOS 15 上。** 3.2.1 需要 macOS 26，项目方让旧系统用户使用 QwenVoice 1.2.3。",
          "**不试听就使用。** 版本说明称成品质量由自动测试检查，并非人工试听。",
          "**在历史记录里找终端生成的音频。** 版本说明称它们会保存为文件，但暂不出现在 History 中。",
          "**生成后一直静音。** 版本说明称很少见：Vocello 会拒收，请重新生成。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "声音授权、水印与数据",
        content: [
          "**使用条款只允许克隆你自己的声音，或经本人明确许可的声音。** 条款禁止未经授权冒充真实个人或组织，禁止欺骗或骚扰性音频，并要求在法律或平台规定时说明为 AI 音频，提到欧盟《人工智能法》第 50 条第 4 款；也禁止去除水印以便把合成语音冒充真人。",
          "据 2026年11月29日更新的隐私政策，应用没有账号、分析或广告，Vocello 不会把脚本、录音或音频发出设备。联网仅用于从 Hugging Face 下载模型、经你允许后在 GitHub 检查 Mac 版更新，以及 App Store 购买。政策称水印不含个人标识。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说明。开发者称重新编码或高度压缩可能影响水印检测。本页不构成法律意见。"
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
          "价格/许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "平台": "Mac, Windows, Linux",
            "价格/许可证": "免费 / MIT",
            "主要区别": "同时支持 Windows 和 Linux，提供多种语音引擎和听写"
          },
          {
            "应用": "[MLX-Audio](/zh/power-local-llm/mlx-audio-review)",
            "平台": "Mac",
            "价格/许可证": "免费 / MIT",
            "主要区别": "面向开发者的库和服务器，而非成品工作室"
          }
        ],
        note: "需要 Windows 或 Linux 选 Voicebox，想自己搭建流程选 MLX-Audio。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "支持哪些语言？",
            a: "中文、英语、日语、韩语、德语、法语、俄语、葡萄牙语、西班牙语和意大利语。"
          },
          {
            q: "会上传数据吗？",
            a: "开发者称脚本和音频不离开设备。若通过 MCP 连接 AI 代理，代理能看到你允许读取的内容，并适用其自身隐私条款。"
          },
          {
            q: "QwenVoice 用户的声音还在吗？",
            a: "项目称历史记录、保存的声音和设置会保留，旧模型被每种模式一个的新模型替换。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Vocello 是一款免费、定位清晰的 Mac 语音工作室，授权规则明确，限制说明也很坦率。适合拥有较新 Apple Silicon Mac 或 iPhone 15 Pro、想本地配音或克隆自己声音并接受带水印文件的人。Windows、Linux 和 macOS 15 无法使用；长篇韩语请先测试。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — 功能、iPhone 版与试听样本，查阅于 2026年12月25日",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README、版本与提交记录",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — 签名与已知限制",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — 数据流向与水印，2026年11月29日更新",
          "[Terms of use](https://vocello.vercel.app/terms/) — 授权与披露规定"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 支持克隆的跨平台本地语音工作室。",
          "[MLX-Audio 评测](/zh/power-local-llm/mlx-audio-review) — 面向开发者的 Apple Silicon 语音模型。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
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
    title: "مراجعة Vocello: صمّم الأصوات واستنسخها على Mac",
    seoTitle: "مراجعة Vocello: صمّم الأصوات واستنسخها على Mac",
    intro: "Vocello استوديو صوت لأجهزة Mac بمعالجات Apple Silicon وهواتف iPhone يحوّل النص إلى كلام على الجهاز بنموذج Qwen3-TTS، وكان اسمه QwenVoice قبل الإصدار 2.2.0. تستند هذه المراجعة إلى الموقع الرسمي والمستودع وملاحظات الإصدار. صدر الإصدار 3.2.1 في 9 ديسمبر 2026، وأحدث تغيير في الشيفرة مؤرخ في 1 يناير 2027.",
    metaDescription: "مراجعة Vocello: استوديو صوت مجاني لأجهزة Mac يصمم صوتًا من جملة واحدة ويستنسخ الأصوات المأذون بها على الجهاز. التثبيت والمتطلبات والحدود والبدائل.",
    twitterDescription: "صف صوتًا بجملة واحدة فيقرأ Vocello نصك به على Mac أو iPhone. خطوات التثبيت والمتطلبات والعلامة المائية والبدائل.",
    audience: "مستخدمو Mac وiPhone الذين يريدون قراءة محلية أو نسخة من صوتهم ويريدون معرفة المتطلبات والحدود قبل التثبيت.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Vocello",
    targetKeywords: [
      "مراجعة vocello",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "تحويل النص إلى كلام محليًا mac",
      "استنساخ الصوت على iphone دون اتصال",
      "علامة مائية vocello",
      "متطلبات vocello"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**مع Vocello يمكنك تصميم صوت جديد من جملة واحدة، أو استنساخ صوت يحق لك استخدامه، على Mac بمعالج Apple Silicon أو على iPhone دون حساب.** وهو استوديو صوت مجاني بترخيص MIT؛ **ووفقًا للمطوّر، كل ملف WAV يحفظه يحمل علامة مائية غير مسموعة تعرّفه بأنه من إنتاج الذكاء الاصطناعي.**",
    quickAnswerTop: {
      ar: {
        question: "هل Vocello مجاني؟",
        answer: "تطبيق Mac وسطر الأوامر مجانيان. تطبيق iPhone يُنزَّل مجانًا، لكن تصدير صوت Voice Design وVoice Cloning يتطلب عملية شراء اختيارية لمرة واحدة، أما الأصوات المدمجة فتصديرها مجاني. وأبرز ما فيه أنك تصف صوتًا بجملة فينشئه التطبيق على جهازك.",
        bullets: [
          "إصدار Mac يتطلب macOS 26 أو أحدث ومعالج Apple Silicon.",
          "إصدار iPhone يتطلب iPhone 15 Pro أو أحدث مع iOS 26."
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
        label: "قبل تثبيت Vocello",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Vocello؟",
        anchor: "what-is-vocello"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "تثبيت Vocello على Mac",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ما يصفه المشروع",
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
        label: "الموافقة والعلامة المائية والبيانات",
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
            text: "يحوّل Vocello النصوص إلى كلام على Mac أو iPhone بصوت مدمج أو موصوف أو مستنسخ."
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتنزّل نموذج صوت مرة واحدة وتكتب النص وتحفظ الملف دون حساب."
          }
        ],
        items: [
          "الصيانة: الإصدار 3.2.1 مؤرخ في 9 ديسمبر 2026، وأحدث تغيير في الشيفرة في 1 يناير 2027.",
          "الترخيص: MIT للشيفرة الخاصة، ونموذج Qwen3-TTS بترخيص Apache 2.0.",
          "اللغات: عشر، منها الإنجليزية واليابانية والصينية والكورية.",
          "الإصدار التالي: لا يذكر README موعدًا للإصدار 4.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا: لم يشغّل PromptQuorum تطبيق Vocello ولم يقيّم أصواته. ما يرد هنا عن الجودة والسرعة مصدره المشروع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Vocello",
        content: "**تحقق من إصدار macOS ومن الحدود المعروفة أولًا.**",
        items: [
          "لا يعمل على الأنظمة القديمة: يُوجَّه مستخدمو macOS 15 إلى الإصدار القديم QwenVoice 1.2.3.",
          "تُنزَّل النماذج منفصلة من Hugging Face، بنحو 2.2 GB لكل وضع.",
          "قيد معروف في ملاحظات الإصدار: ما زالت نحو نصف النصوص الكورية الطويلة تتوقف في الفحوص الآلية، ويتابع Resume بمحاولة جديدة.",
          "يذكر المطوّر أن جودة المقاطع في 3.2.1 فُحصت آليًا لا بالاستماع البشري."
        ],
        note: "المصادر: ملاحظات الإصدار 3.2.1 وملف README."
      },
      overview: {
        id: "what-is-vocello",
        title: "ما هو Vocello؟",
        content: [
          "**Vocello تطبيق لتحويل النص إلى كلام بثلاث طرق للحصول على صوت.** تختار أحد تسعة متحدثين مدمجين، أو تصف صوتًا جديدًا بالكلمات، أو تستنسخ صوتًا من تسجيل قصير أو ملف صوتي.",
          "تُقسَّم النصوص الطويلة إلى مقاطع تُشغَّل بينما يُولَّد الباقي ثم تُدمج في ملف واحد. ويأتي سطر الأوامر وخادم MCP لوكلاء الذكاء الاصطناعي في حزمة تثبيت منفصلة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تنزيلات Mac على GitHub Releases، وتطبيق iPhone في App Store.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "تطبيق Mac",
            "التفاصيل": "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            "الخيار": "سطر الأوامر",
            "التفاصيل": "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            "الخيار": "iPhone",
            "التفاصيل": "[App Store](https://apps.apple.com/app/vocello/id6794692745)، مجاني مع شراء اختياري لمرة واحدة للتصدير"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "الإصدار المراجَع: 3.2.1. تذكر ملاحظات الإصدار أن ملفي DMG وحزمة سطر الأوامر موقّعة بمعرّف Developer ID وموثّقة. لم نسجّل سعر الشراء على iPhone."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**لا يعمل Vocello إلا على عتاد وأنظمة Apple الحديثة.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon وmacOS 26.0 أو أحدث و8 GB ذاكرة (16 GB فأكثر للمشاريع الطويلة)"
          },
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iPhone 15 Pro أو أحدث، أو iPad مؤهل بذاكرة 8 GB فأكثر، مع iOS 26.0"
          },
          {
            "البند": "ملفات النموذج",
            "ما تقوله المصادر": "نحو 2.2 GB لكل وضع، تُنزَّل مرة واحدة"
          },
          {
            "البند": "Windows وLinux وAndroid",
            "ما تقوله المصادر": "غير متاحة"
          }
        ],
        note: "ينبّه المشروع إلى أن الكلام المولّد قد يُسقط كلمة أو يخطئ الأسلوب المطلوب، فاستمع إليه قبل استخدامه."
      },
      setup: {
        id: "setup",
        title: "تثبيت Vocello على Mac",
        content: [
          "**الترتيب يتبع ملف README للمشروع.**"
        ],
        numberedItems: [
          "تأكد من وجود macOS 26 أو أحدث ومعالج Apple Silicon بذاكرة 8 GB على الأقل.",
          "نزّل Vocello-macos26.dmg من [الإصدار 3.2.1](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1)، واسحب التطبيق إلى مجلد التطبيقات ثم افتحه.",
          "افتح Settings > Models & Files ونزّل نموذج كل وضع تريده (نحو 2.2 GB لكل منها من Hugging Face).",
          "اختر Built-in Voice أو Voice Design أو Voice Cloning واكتب نصك.",
          "استمع إلى المقطع قبل استخدامه، وأعد توليده إن سقطت كلمة."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        itemHeadings: true,
        columns: [
          "البند",
          "ما يذكره المشروع"
        ],
        rows: [
          {
            "البند": "نموذج الكلام",
            "ما يذكره المشروع": "Qwen3-TTS، 1.7 مليار معامل لكل وضع"
          },
          {
            "البند": "مكان التشغيل",
            "ما يذكره المشروع": "على Apple Silicon دون Python أو خادم"
          },
          {
            "البند": "التنزيل",
            "ما يذكره المشروع": "مرة لكل وضع من Hugging Face، نحو 2.2 GB"
          },
          {
            "البند": "نماذج أخرى",
            "ما يذكره المشروع": "لا يذكر README 3.2.1 إمكانية إضافة نماذجك"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "ما يصفه المشروع",
        content: [
          "**أربع ميزات يصفها المشروع.**"
        ],
        items: [
          "**Built-in Voice.** تسعة أصوات بعشر لغات مع أساليب مثل الهدوء أو الهمس.",
          "**Voice Design.** جملة وصف واحدة تصنع صوتًا جديدًا يمكن حفظه.",
          "**Voice Cloning.** سجّل أو استورد WAV أو MP3 أو AIFF أو M4A، ويستطيع التطبيق تفريغ المقطع على الجهاز.",
          "**سطر الأوامر وMCP.** يمكن للبرامج ووكلاء مثل Claude Code توليد الصوت على Mac."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**راوٍ من وصف.** في Voice Design اكتب “a warm, clear narrator with a gentle British accent” واستمع ثم احفظ الصوت.",
          "**فصل كامل.** الصقه فيقسّمه التطبيق إلى مقاطع تُشغَّل أثناء توليد الباقي ثم يجمعها في ملف واحد.",
          "**من الطرفية.** بعد تثبيت حزمة سطر الأوامر نفّذ `vocello models install pro_custom_speed` ثم `vocello custom --text \"The train left at dawn.\" --play`.",
          "**اجعل وكيلًا يتكلم.** سجّل خادم MCP بالأمر `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**التثبيت على macOS 15.** يتطلب 3.2.1 نظام macOS 26، ويوجّه المشروع الأجهزة الأقدم إلى QwenVoice 1.2.3.",
          "**الاستخدام دون استماع.** تذكر ملاحظات الإصدار أن الجودة فُحصت آليًا لا بالاستماع البشري.",
          "**البحث في History عن مقاطع الطرفية.** تذكر الملاحظات أنها تُحفظ ملفات لكنها لا تظهر هناك بعد.",
          "**مقطع يستمر صامتًا.** تصفه الملاحظات بأنه نادر: يرفضه Vocello، فأعد التوليد."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الموافقة والعلامة المائية والبيانات",
        content: [
          "**تسمح شروط الاستخدام باستنساخ صوتك أنت أو صوت من منحك إذنًا صريحًا فقط.** وتحظر انتحال أشخاص أو مؤسسات حقيقية دون تصريح والصوت المضلل أو المسيء، وتطلب الإفصاح عن صوت الذكاء الاصطناعي حيث يقتضي القانون أو قواعد المنصة، وتذكر المادة 50(4) من قانون الذكاء الاصطناعي الأوروبي. كما تحظر إزالة العلامة المائية لتقديم الصوت الاصطناعي على أنه بشري.",
          "بحسب سياسة الخصوصية (المحدّثة في 29 نوفمبر 2026) لا حساب ولا تحليلات ولا إعلانات، ولا يرسل Vocello النصوص أو التسجيلات أو الصوت خارج الجهاز. تُستخدم الشبكة لتنزيل النماذج من Hugging Face، ولفحص تحديثات Mac على GitHub بإذنك، ولمشتريات App Store. وتقول السياسة إن العلامة المائية لا تحمل معرّفًا شخصيًا."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر. ويقول إن إعادة الترميز أو الضغط الشديد قد يضعف كشف العلامة المائية. هذه الصفحة ليست مشورة قانونية."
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
            "التطبيق": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يعمل أيضًا على Windows وLinux بعدة محركات صوت وإملاء"
          },
          {
            "التطبيق": "[MLX-Audio](/ar/power-local-llm/mlx-audio-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مكتبة وخادم للمطوّرين لا استوديو جاهز"
          }
        ],
        note: "اختر Voicebox إن احتجت Windows أو Linux، وMLX-Audio إن أردت بناء مسارك الخاص."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما اللغات التي يتحدثها؟",
            a: "الصينية والإنجليزية واليابانية والكورية والألمانية والفرنسية والروسية والبرتغالية والإسبانية والإيطالية."
          },
          {
            q: "هل يُرفع شيء؟",
            a: "يقول المطوّر إن النص والصوت لا يغادران الجهاز. وإذا وصلت وكيل ذكاء اصطناعي عبر MCP فإنه يرى ما تسمح له بقراءته وتسري عليه شروط خصوصيته."
          },
          {
            q: "هل يحتفظ مستخدمو QwenVoice بأصواتهم؟",
            a: "يذكر المشروع أن السجل والأصوات المحفوظة والإعدادات تنتقل، وتُستبدل النماذج القديمة بنموذج واحد لكل وضع."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Vocello استوديو صوت مجاني ومحدد الغرض لأجهزة Mac، بقواعد موافقة واضحة وصراحة لافتة في ذكر القيود. يناسب من لديه Mac حديث بمعالج Apple Silicon أو iPhone 15 Pro ويريد سردًا محليًا أو استنساخ صوته ويقبل ملفات موسومة. لا يناسب Windows أو Linux أو macOS 15، واختبر النصوص الكورية الطويلة مسبقًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — الميزات وتطبيق iPhone والعينات، قُرئ في 25 ديسمبر 2026",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README والإصدارات والتغييرات",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — التوقيع والقيود المعروفة",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — تدفقات البيانات والعلامة المائية، محدّثة في 29 نوفمبر 2026",
          "[Terms of use](https://vocello.vercel.app/terms/) — الموافقة والإفصاح"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوت محلي متعدد المنصات مع الاستنساخ.",
          "[مراجعة MLX-Audio](/ar/power-local-llm/mlx-audio-review) — نماذج صوت على Apple Silicon للمطوّرين.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Vocello 리뷰: 한 문장으로 목소리를 만드는 음성 앱",
    seoTitle: "Vocello 리뷰: 한 문장으로 목소리를 만드는 음성 앱",
    intro: "Vocello는 Apple Silicon Mac과 iPhone용 음성 스튜디오로, Qwen3-TTS 모델을 사용해 기기에서 원고를 음성으로 바꿉니다. 2.2.0 이전 이름은 QwenVoice였습니다. 이 글은 공식 사이트, 저장소, 릴리스 노트를 바탕으로 합니다. 3.2.1 버전은 2026년 12월 9일에 출시되었고 가장 최근 코드 변경은 2027년 1월 1일입니다.",
    metaDescription: "Vocello 리뷰: 한 문장 설명으로 목소리를 만들고 허락된 목소리를 기기에서 복제하는 무료 Mac 음성 스튜디오입니다. 설치, 요구 사항, 워터마크와 대안을 정리했습니다.",
    twitterDescription: "목소리를 한 문장으로 설명하면 Vocello가 Mac이나 iPhone에서 그 목소리로 원고를 읽습니다. 설치, 요구 사항, 워터마크, 대안을 정리했습니다.",
    audience: "로컬 낭독이나 내 목소리 복제를 원하는 Mac·iPhone 사용자로, 설치 전에 요구 사항과 제한을 알고 싶은 분.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Vocello 리뷰",
    targetKeywords: [
      "vocello 리뷰",
      "vocello qwen3 tts",
      "qwenvoice mac",
      "맥 로컬 TTS",
      "아이폰 오프라인 음성 복제",
      "vocello 워터마크",
      "vocello 요구 사양"
    ],
    current_models_mentioned: [
      "Qwen3-TTS"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Vocello를 쓰면 Apple Silicon Mac이나 iPhone에서 계정 없이 한 문장만으로 새 목소리를 만들거나, 사용 허락을 받은 목소리를 복제할 수 있습니다.** 무료 MIT 라이선스 음성 스튜디오입니다. **제작자에 따르면 저장하는 모든 WAV에는 AI 생성임을 알리는 들리지 않는 워터마크가 들어갑니다.**",
    quickAnswerTop: {
      ko: {
        question: "Vocello는 무료입니까?",
        answer: "Mac 앱과 명령줄은 무료입니다. iPhone 앱도 무료로 받지만 Voice Design과 Voice Cloning 음성을 내보내려면 선택형 1회 구매가 필요하고, 기본 음성 내보내기는 무료입니다. 강점은 목소리를 한 문장으로 설명하면 앱이 기기에서 바로 만들어 준다는 점입니다.",
        bullets: [
          "Mac 버전은 macOS 26 이상과 Apple Silicon이 필요합니다.",
          "iPhone 버전은 iPhone 15 Pro 이상과 iOS 26이 필요합니다."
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
        label: "Vocello 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "Vocello란?",
        anchor: "what-is-vocello"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "Mac에 Vocello 설치하기",
        anchor: "setup"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "프로젝트가 설명하는 기능",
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
        label: "음성 동의, 워터마크, 데이터",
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
            text: "Vocello는 기본 음성, 설명으로 만든 음성, 복제한 음성으로 Mac이나 iPhone에서 원고를 읽습니다."
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 음성 모델을 한 번 받은 뒤 원고를 입력해 저장하면 되며 계정은 필요 없습니다."
          }
        ],
        items: [
          "유지 관리: 3.2.1 버전은 2026년 12월 9일 출시, 최근 코드 변경은 2027년 1월 1일입니다.",
          "라이선스: 자체 코드는 MIT, Qwen3-TTS 모델은 Apache 2.0입니다.",
          "언어: 한국어, 영어, 일본어, 중국어를 포함한 10개.",
          "다음 버전: README는 4.0.0의 출시일을 밝히지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. PromptQuorum은 Vocello를 실행하지 않았고 목소리도 평가하지 않았습니다. 이 페이지의 품질과 속도 설명은 프로젝트의 것입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vocello 설치 전 확인 사항",
        content: "**먼저 macOS 버전과 알려진 제한을 확인하세요.**",
        items: [
          "구형 시스템 미지원: macOS 15 사용자는 이전 버전 QwenVoice 1.2.3으로 안내됩니다.",
          "모델은 Hugging Face에서 따로 받으며 모드당 약 2.2GB입니다.",
          "릴리스 노트의 알려진 제한: 자동 검사에서 긴 한국어 프로젝트의 약 절반이 아직 중간에 멈춥니다. Resume을 누르면 새 테이크로 이어집니다.",
          "개발자는 3.2.1의 결과물 품질을 자동 검사로 확인했으며 사람이 듣고 확인하지는 않았다고 밝힙니다."
        ],
        note: "출처: 3.2.1 릴리스 노트와 README."
      },
      overview: {
        id: "what-is-vocello",
        title: "Vocello란?",
        content: [
          "**Vocello는 목소리를 얻는 방법이 세 가지인 TTS 앱입니다.** 기본 화자 9명 중에서 고르거나, 새 목소리를 말로 설명하거나, 짧은 녹음이나 음성 파일로 목소리를 복제합니다.",
          "긴 원고는 구간으로 나눠 나머지를 만드는 동안 먼저 재생하고, 마지막에 한 파일로 합칩니다. 명령줄과 AI 에이전트용 MCP 서버는 별도 설치 패키지입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Mac용은 GitHub Releases, iPhone 앱은 App Store에서 받습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "Mac 앱",
            "내용": "[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)"
          },
          {
            "항목": "명령줄",
            "내용": "[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)"
          },
          {
            "항목": "iPhone",
            "내용": "[App Store](https://apps.apple.com/app/vocello/id6794692745), 무료이며 내보내기용 선택형 1회 구매"
          },
          {
            "항목": "공식 사이트",
            "내용": "[vocello.vercel.app](https://vocello.vercel.app/)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)"
          }
        ],
        note: "검토 버전: 3.2.1. 릴리스 노트에 따르면 두 DMG와 명령줄 패키지는 Developer ID 서명과 공증을 받았습니다. iPhone 구매 가격은 기록하지 않았습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**Vocello는 최신 Apple 하드웨어와 OS에서만 작동합니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "Mac",
            "출처의 설명": "Apple Silicon, macOS 26.0 이상, 메모리 8GB (긴 프로젝트는 16GB 이상)"
          },
          {
            "항목": "iPhone·iPad",
            "출처의 설명": "iPhone 15 Pro 이상 또는 8GB 이상의 지원 iPad, iOS 26.0 이상"
          },
          {
            "항목": "모델 파일",
            "출처의 설명": "모드당 약 2.2GB, 한 번만 다운로드"
          },
          {
            "항목": "Windows·Linux·Android",
            "출처의 설명": "제공하지 않음"
          }
        ],
        note: "프로젝트는 생성 음성이 단어를 빠뜨리거나 원하는 말투를 놓칠 수 있으니 사용 전에 들어 보라고 안내합니다. 한국어로 긴 원고를 쓸 때는 짧게 나눠 확인하세요."
      },
      setup: {
        id: "setup",
        title: "Mac에 Vocello 설치하기",
        content: [
          "**순서는 프로젝트 README를 따릅니다.**"
        ],
        numberedItems: [
          "macOS 26 이상이며 메모리 8GB 이상의 Apple Silicon Mac인지 확인합니다.",
          "[3.2.1 릴리스](https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1)에서 Vocello-macos26.dmg를 받아 응용 프로그램 폴더로 옮긴 뒤 실행합니다.",
          "Settings > Models & Files에서 사용할 모드의 모델을 내려받습니다(각 약 2.2GB, Hugging Face).",
          "Built-in Voice, Voice Design, Voice Cloning 중 하나를 고르고 원고를 입력합니다.",
          "사용하기 전에 들어 보고, 단어가 빠졌으면 다시 생성합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        itemHeadings: true,
        columns: [
          "항목",
          "프로젝트 설명"
        ],
        rows: [
          {
            "항목": "음성 모델",
            "프로젝트 설명": "Qwen3-TTS, 모드당 17억 파라미터"
          },
          {
            "항목": "실행 위치",
            "프로젝트 설명": "Apple Silicon, Python이나 서버 불필요"
          },
          {
            "항목": "다운로드",
            "프로젝트 설명": "모드당 한 번, Hugging Face에서 약 2.2GB"
          },
          {
            "항목": "다른 모델",
            "프로젝트 설명": "3.2.1 README에는 직접 추가 기능이 없음"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "프로젝트가 설명하는 기능",
        content: [
          "**프로젝트가 설명하는 네 가지 기능입니다.**"
        ],
        items: [
          "**Built-in Voice.** 10개 언어의 화자 9명을 차분하게, 속삭임 같은 말투로 씁니다.",
          "**Voice Design.** 한 문장 설명으로 새 목소리를 만들어 저장합니다.",
          "**Voice Cloning.** WAV, MP3, AIFF, M4A를 녹음하거나 가져오며, 기기에서 전사할 수 있습니다.",
          "**명령줄과 MCP.** 스크립트와 Claude Code 같은 에이전트가 Mac에서 음성을 만듭니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**설명으로 내레이터 만들기.** Voice Design에 “a warm, clear narrator with a gentle British accent”를 입력해 들어 본 뒤 저장합니다.",
          "**한 장 전체.** 붙여 넣으면 구간으로 나눠 나머지를 만드는 동안 재생하고 하나의 파일로 합칩니다.",
          "**터미널에서.** 명령줄 패키지를 설치한 뒤 `vocello models install pro_custom_speed`, 이어서 `vocello custom --text \"The train left at dawn.\" --play`를 실행합니다.",
          "**에이전트가 말하게 하기.** `claude mcp add --scope user vocello -- /usr/local/bin/vocello mcp`로 MCP 서버를 등록합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**macOS 15에 설치.** 3.2.1은 macOS 26이 필요하며, 이전 Mac에는 QwenVoice 1.2.3이 안내됩니다.",
          "**듣지 않고 사용.** 릴리스 노트에 따르면 결과물 품질은 자동 검사로 확인했고 사람이 들어 보지는 않았습니다.",
          "**터미널 결과를 History에서 찾기.** 파일로 저장되지만 아직 History에는 나타나지 않는다고 합니다.",
          "**무음이 계속되는 결과.** 드물게 발생하며 Vocello가 거부하므로 다시 생성합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "음성 동의, 워터마크, 데이터",
        content: [
          "**이용약관은 내 목소리 또는 당사자의 명시적 허락이 있는 목소리의 복제만 허용합니다.** 허가 없이 실존 인물이나 조직을 사칭하는 것, 속이거나 괴롭히는 음성을 금지하며, 법이나 플랫폼 규정이 요구하면 AI 음성임을 밝히도록 하고 EU AI법 제50조 4항을 언급합니다. 합성 음성을 사람 목소리로 속이려고 워터마크를 없애는 것도 금지됩니다.",
          "개인정보처리방침(2026년 11월 29일 갱신)에 따르면 계정, 분석, 광고가 없으며 Vocello는 원고, 녹음, 음성을 기기 밖으로 보내지 않습니다. 통신은 Hugging Face 모델 다운로드, 허용 시 GitHub의 Mac 업데이트 확인, App Store 구매에만 쓰입니다. 워터마크에는 개인 식별자가 없다고 합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다. 재인코딩이나 강한 압축은 워터마크 탐지를 약화시킬 수 있다고 합니다. 이 페이지는 법률 자문이 아닙니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Windows와 Linux에서도 작동하며 여러 음성 엔진과 받아쓰기를 지원"
          },
          {
            "앱": "[MLX-Audio](/ko/power-local-llm/mlx-audio-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "완성된 스튜디오가 아닌 개발자용 라이브러리와 서버"
          }
        ],
        note: "Windows나 Linux가 필요하면 Voicebox, 직접 파이프라인을 만들려면 MLX-Audio가 맞습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "어떤 언어를 지원합니까?",
            a: "중국어, 영어, 일본어, 한국어, 독일어, 프랑스어, 러시아어, 포르투갈어, 스페인어, 이탈리아어입니다."
          },
          {
            q: "업로드되는 것이 있습니까?",
            a: "개발자에 따르면 원고와 음성은 기기를 벗어나지 않습니다. MCP로 AI 에이전트를 연결하면 허용한 내용을 에이전트가 읽을 수 있고 해당 서비스의 약관이 적용됩니다."
          },
          {
            q: "QwenVoice에서 만든 목소리는 유지됩니까?",
            a: "프로젝트는 기록, 저장한 목소리, 설정이 이어지고 예전 모델은 모드별 새 모델로 바뀐다고 안내합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Vocello는 무료이며 목적이 분명한 Mac용 음성 스튜디오로, 동의 규칙이 명확하고 제한 사항을 솔직하게 공개합니다. 최신 Apple Silicon Mac이나 iPhone 15 Pro가 있고 로컬 내레이션이나 내 목소리 복제를 원하며 워터마크 파일을 받아들일 수 있는 분에게 맞습니다. Windows, Linux, macOS 15에서는 쓸 수 없고, 긴 한국어 원고는 미리 시험해 보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Vocello website](https://vocello.vercel.app/) — 기능, iPhone 앱, 샘플, 2026년 12월 25일 확인",
          "[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, 릴리스, 커밋",
          "[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — 서명과 알려진 제한",
          "[Privacy policy](https://vocello.vercel.app/privacy/) — 데이터 흐름과 워터마크, 2026년 11월 29일 갱신",
          "[Terms of use](https://vocello.vercel.app/terms/) — 동의와 고지 규정"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 복제를 지원하는 멀티플랫폼 로컬 음성 스튜디오.",
          "[MLX-Audio 리뷰](/ko/power-local-llm/mlx-audio-review) — 개발자를 위한 Apple Silicon 음성 모델.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
