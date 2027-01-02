// AutoSubs Review (on-device subtitle generator by Tom Moroney, MIT)
// Slug: autosubs-review
// Companion to: subtitle-edit-review, buzz-captions-review, vibe-transcribe-review
// Sources (all read 2026-12-25, no hands-on testing): tom-moroney.com/auto-subs (robots.txt allows all), github.com/tmoroney/auto-subs
// (README, LICENSE, releases, release v3.11.0 source: languages.ts, translation_client.rs, engine.rs, main.rs, settings-store.ts, commits).
// No privacy policy or imprint found. No founder badge. Free app: no prices to localise.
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
    originalSource: "https://tom-moroney.com/auto-subs/",
    nugget: {
      angle: "captions straight into your editor",
      fact: "The official page says AutoSubs puts styled real text on a DaVinci Resolve timeline, caption tracks in Premiere Pro and text layers in After Effects, and transcribes without upload.",
      sourceUrl: "https://tom-moroney.com/auto-subs/",
      readDate: "2027-01-01"
    },
    title: "AutoSubs Review: Local Subtitles for Resolve and Premiere",
    seoTitle: "AutoSubs Review: Local Subtitles for Resolve and Premiere",
    intro: "AutoSubs is a free, MIT-licensed subtitle generator by Tom Moroney that transcribes on your computer and can send captions into DaVinci Resolve, Premiere Pro or After Effects. The [official page](https://tom-moroney.com/auto-subs/) says nothing leaves your machine; the source code shows an exception for many translations. The latest release is 3.11.0 of 29 September 2026, and the last commit on the main branch is dated 13 December 2026.",
    metaDescription: "AutoSubs review: free subtitle app that transcribes on your computer and feeds Resolve, Premiere Pro and After Effects. Which translations go to Google.",
    twitterDescription: "Free local subtitles that land in Resolve, Premiere Pro or After Effects. Many translations go to Google; here is which ones.",
    audience: "Video editors and creators who want local subtitles and need to know when text leaves the computer.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AutoSubs review",
    targetKeywords: [
      "autosubs review",
      "autosubs",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "autosubs download",
      "local subtitle generator",
      "autosubs translation"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubs transcribes on your own computer and sends styled captions straight into DaVinci Resolve, Premiere Pro or After Effects.** **Translation is different: in version 3.11.0, most translation routes send the transcript text to Google Translate.**",
    quickAnswerTop: {
      en: {
        question: "Does AutoSubs work without sending anything out?",
        answer: "For transcription, yes, per the project: it stays on your machine, and captions go straight into Resolve, Premiere Pro or After Effects. Translation depends: only Whisper into English and Canary between its supported languages translate on the device; other choices use Google Translate.",
        bullets: [
          "Free and MIT-licensed, for macOS, Windows and Linux.",
          "Release 3.11.0, dated 29 September 2026.",
          "Works alone or with Resolve, Premiere Pro and After Effects.",
          "The optional word-timing aligner is licensed for non-commercial use only."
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
        label: "Before You Install AutoSubs",
        anchor: "before-you-install"
      },
      {
        label: "What Is AutoSubs?",
        anchor: "what-is-autosubs"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up AutoSubs",
        anchor: "setup"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Requirements and Limits",
        anchor: "requirements"
      },
      {
        label: "Which Local Models AutoSubs Runs",
        anchor: "local-models"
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
            text: "AutoSubs is a free desktop app that turns audio or video into timed subtitles with speech models running on your computer."
          },
          {
            type: "plain-terms",
            text: "Turning speech into text happens on your machine; translating that text may go through Google."
          }
        ],
        items: [
          "Maintenance: release 3.11.0 (29 September 2026) and a commit on 13 December 2026.",
          "Models: Whisper, Parakeet, Canary, SenseVoice, Moonshine, Cohere, GigaAM and Omnilingual ASR, downloaded on demand.",
          "Speaker labels, subtitle formatting and export to SRT or text.",
          "Source code: public under the MIT licence; model weights have their own licences."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the official page and the version 3.11.0 source code, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked AutoSubs."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install AutoSubs",
        content: "**If your footage is confidential, check the translation setting before you use it.**",
        items: [
          "Not said up front: the [language rules in the code](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) route translation to Google unless Whisper translates into English or Canary handles both languages with a set source language.",
          "The app’s language picker marks Google Translate targets with a cloud icon.",
          "Licence: the optional word-timestamp aligner is CC BY-NC 4.0, so non-commercial only, per the [README](https://github.com/tmoroney/auto-subs#readme); it is off by default.",
          "Alternatives: [Subtitle Edit](/power-local-llm/subtitle-edit-review) for full subtitle editing, [Buzz Captions](/power-local-llm/buzz-captions-review) or [Vibe](/power-local-llm/vibe-transcribe-review) for plain transcription."
        ],
        note: "Read on 25 December 2026."
      },
      overview: {
        id: "what-is-autosubs",
        title: "What Is AutoSubs?",
        content: [
          "**AutoSubs takes an audio or video file, or a timeline from your editor, and produces subtitles with word timing and speaker labels.** You pick a model and a language, then edit the result and export it.",
          "Per the README it runs on Apple Silicon and Intel Macs, Windows and Linux, and includes a command-line interface."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**AutoSubs is a free download; the official page links the GitHub release files.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "macOS",
            Details: ".pkg for Apple Silicon or Intel, or Homebrew cask auto-subs"
          },
          {
            Item: "Windows",
            Details: "x86_64 .exe installer"
          },
          {
            Item: "Linux",
            Details: ".deb or .rpm package"
          },
          {
            Item: "Website",
            Details: "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            Item: "Source code",
            Details: "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs), MIT"
          },
          {
            Item: "Privacy policy",
            Details: "None found"
          }
        ],
        note: "Release 3.11.0 of 29 September 2026. Newer changes on the main branch, including a redesign, were not in a release when this was read."
      },
      setup: {
        id: "setup",
        title: "How to Set Up AutoSubs",
        content: [
          "**The order follows the README quick start.**"
        ],
        numberedItems: [
          "Download the installer for your system from the latest release, or on macOS run `brew install --cask auto-subs`.",
          "Standalone: open AutoSubs and select an audio or video file.",
          "Pick a model and the language or translation option; the model downloads when needed.",
          "Click Transcribe, then edit speakers and subtitles.",
          "Export as SRT or text, or copy to the clipboard.",
          "DaVinci Resolve instead: open Workspace, then Scripts, then AutoSubs."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**These are the functions the project page and README list.**"
        ],
        items: [
          "**On-device transcription** with several model families.",
          "**Speaker labels** that let each person have a separate caption style.",
          "**Editor integration:** styled text in DaVinci Resolve, caption tracks in Premiere Pro, text layers in After Effects.",
          "**Subtitle formatting** with line length and reading speed limits.",
          "**Speed, per the maker:** 30 minutes of audio in under 60 seconds with some models on an Apple M3 MacBook Pro."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements and Limits",
        content: [
          "**Disk and memory depend on the model you pick.**"
        ],
        items: [
          "The README lists model downloads from about 60 MB to 3.7 GB.",
          "It gives about 10 GB of RAM for Whisper large-v3 and about 2 GB for Parakeet; these figures are approximate.",
          "The Mac App Store version of DaVinci Resolve is not supported; the README points to the Blackmagic Design download.",
          "Editor modes need the host application you own; AutoSubs does not include it."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Which Local Models AutoSubs Runs",
        content: [
          "**All transcription models run on your device and are downloaded from the in-app Model Manager, per the [README](https://github.com/tmoroney/auto-subs#readme).**"
        ],
        items: [
          "**Whisper:** 80 MB to 3.1 GB, multilingual or English-only.",
          "**Parakeet and Orukeet:** about 672 to 700 MB, 25 languages.",
          "**SenseVoice:** about 230 MB, Chinese, English, Japanese, Korean and Cantonese.",
          "**Canary:** about 1 GB, 25 languages, with its own translation.",
          "**Moonshine, Cohere, GigaAM and Omni-ASR:** for single languages, 14 major languages, Russian and Central Asian speech, and 1,600+ languages."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Captions on a Resolve timeline.** Select the timeline and audio source, transcribe, then send styled subtitles back to Resolve.",
          "**Premiere Pro or After Effects.** The bundled extension exports timeline audio and imports the result as caption tracks or text layers.",
          "**Interviews.** Speaker labels let you give each person their own caption style.",
          "**Batch work.** The app includes a [command-line interface](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Speech recognition runs on your machine, and the official page states there is no upload, account or telemetry.** A search of the 3.11.0 app source found no analytics library. The app checks GitHub for a new version and downloads models when you need them.",
          "Translation is the exception. Where a model cannot translate by itself, the [translation client](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) sends the subtitle text, not the audio, to translate.googleapis.com, an endpoint the code calls unofficial. Leave translation off, or use one of the two on-device routes, for confidential material."
        ],
        callouts: [
          {
            type: "note",
            text: "This comes from reading the code, not from monitoring network traffic. The app also contains a promo card for SubSlate with an email sign-up that posts to a Google Form only if you submit it."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using the Mac App Store edition of Resolve.** The README says it is not supported.",
          "**Assuming translation is offline.** Check the cloud icon on the target language before translating confidential text.",
          "**Enabling the word aligner for paid work.** Its weights are CC BY-NC 4.0, for non-commercial use.",
          "**Expecting punctuation from Omni-ASR.** Its output is lowercase without punctuation."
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
            App: "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "A full subtitle editor with optional local Whisper-family engines"
          },
          {
            App: "[Buzz Captions](/power-local-llm/buzz-captions-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline transcription and translation with Whisper, exports subtitles"
          },
          {
            App: "[Vibe](/power-local-llm/vibe-transcribe-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop transcription with Whisper, Parakeet and Nemotron models"
          }
        ],
        note: "Check each app’s own privacy notes before use."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I use AutoSubs for paid client work?",
            a: "The app’s code is MIT-licensed. The optional MMS aligner is non-commercial, and each speech model has its own licence, so check the ones you enable."
          },
          {
            q: "Does AutoSubs need a GPU?",
            a: "The official page says no GPU is required for the speed example it gives with Parakeet, Orukeet and SenseVoice. Larger models need more memory and time."
          },
          {
            q: "Which languages can it transcribe?",
            a: "The README states more than 1,600 languages through Meta’s Omnilingual ASR model, whose output is lowercase without punctuation."
          },
          {
            q: "Do I need a video editor?",
            a: "No. It works as a standalone app and can copy or export the subtitles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "AutoSubs is a free and actively developed way to make subtitles locally, with unusually direct links into three editing programs. The main thing to know is that local does not cover every translation: most target languages go through Google. It suits editors who transcribe in the original language or translate with Whisper or Canary; for confidential footage that needs other target languages, translate with a separate tool you trust."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Official AutoSubs page](https://tom-moroney.com/auto-subs/), read 25 December 2026.",
          "[README](https://github.com/tmoroney/auto-subs#readme) and [release 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0), read 25 December 2026.",
          "[Language routing](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) and [translation client](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) in version 3.11.0, read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Subtitle Edit Review](/power-local-llm/subtitle-edit-review) — subtitle editor with local transcription.",
          "[Buzz Captions Review](/power-local-llm/buzz-captions-review) — offline Whisper transcription.",
          "[Vibe Review](/power-local-llm/vibe-transcribe-review) — desktop transcription app.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "AutoSubs Review: Local Subtitles for Resolve and Premiere",
      description: "AutoSubs review: free subtitle app that transcribes on your computer and feeds Resolve, Premiere Pro and After Effects. Which translations go to Google.",
      url: "https://www.promptquorum.com/power-local-llm/autosubs-review",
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
        audienceType: "Video editors who need subtitles"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "AutoSubs"
        },
        {
          "@type": "Thing",
          name: "Speech to text"
        },
        {
          "@type": "Thing",
          name: "Subtitles"
        },
        {
          "@type": "Thing",
          name: "DaVinci Resolve"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/autosubs-review"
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
          name: "AutoSubs Review",
          item: "https://www.promptquorum.com/power-local-llm/autosubs-review"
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
    title: "AutoSubs Review: Lokale Untertitel für Resolve & Premiere",
    seoTitle: "AutoSubs Review: Lokale Untertitel für Resolve & Premiere",
    intro: "AutoSubs ist ein kostenloser Untertitel-Generator von Tom Moroney unter MIT-Lizenz, der auf Ihrem Rechner transkribiert und Untertitel an DaVinci Resolve, Premiere Pro oder After Effects übergeben kann. Die [offizielle Seite](https://tom-moroney.com/auto-subs/) sagt, nichts verlasse Ihren Rechner; der Quellcode zeigt für viele Übersetzungen eine Ausnahme. Das neueste Release ist 3.11.0 vom 29. September 2026, der letzte Commit im Hauptzweig stammt vom 13. Dezember 2026.",
    metaDescription: "AutoSubs im Check: kostenlose Untertitel-App, transkribiert lokal für Resolve, Premiere Pro und After Effects. Welche Übersetzungen zu Google gehen.",
    twitterDescription: "Kostenlose lokale Untertitel direkt in Resolve, Premiere Pro oder After Effects. Viele Übersetzungen gehen an Google; hier steht, welche.",
    audience: "Für Cutterinnen, Cutter und Creator, die lokal untertiteln möchten und wissen müssen, wann Text den Rechner verlässt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AutoSubs Review",
    targetKeywords: [
      "autosubs review",
      "autosubs deutsch",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "autosubs download",
      "lokale untertitel software",
      "autosubs übersetzung"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubs transkribiert auf Ihrem Rechner und schickt gestaltete Untertitel direkt an DaVinci Resolve, Premiere Pro oder After Effects.** **Beim Übersetzen ist es anders: In Version 3.11.0 schicken die meisten Übersetzungswege den Text des Transkripts an Google Translate.**",
    quickAnswerTop: {
      de: {
        question: "Arbeitet AutoSubs, ohne etwas zu versenden?",
        answer: "Beim Transkribieren ja, laut Projekt: Es bleibt auf Ihrem Rechner, und die Untertitel gehen direkt an Resolve, Premiere Pro oder After Effects. Beim Übersetzen kommt es darauf an: Nur Whisper nach Englisch und Canary zwischen unterstützten Sprachen übersetzen auf dem Gerät; sonst wird Google Translate genutzt.",
        bullets: [
          "Kostenlos, MIT-Lizenz, für macOS, Windows und Linux.",
          "Release 3.11.0 vom 29. September 2026.",
          "Allein nutzbar oder mit Resolve, Premiere Pro und After Effects.",
          "Der optionale Aligner für Wortzeiten ist nur nicht kommerziell lizenziert."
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
        label: "Vor der Installation von AutoSubs",
        anchor: "before-you-install"
      },
      {
        label: "Was ist AutoSubs?",
        anchor: "what-is-autosubs"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "AutoSubs einrichten",
        anchor: "setup"
      },
      {
        label: "Wichtigste Funktionen",
        anchor: "key-features"
      },
      {
        label: "Voraussetzungen und Grenzen",
        anchor: "requirements"
      },
      {
        label: "Welche lokalen Modelle AutoSubs nutzt",
        anchor: "local-models"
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
            text: "AutoSubs ist eine kostenlose Desktop-App, die Audio oder Video mit Sprachmodellen auf Ihrem Rechner in zeitlich passende Untertitel verwandelt."
          },
          {
            type: "plain-terms",
            text: "Aus Sprache wird auf Ihrem Rechner Text; die Übersetzung dieses Textes kann über Google laufen."
          }
        ],
        items: [
          "Pflege: Release 3.11.0 (29. September 2026) und ein Commit vom 13. Dezember 2026.",
          "Modelle: Whisper, Parakeet, Canary, SenseVoice, Moonshine, Cohere, GigaAM und Omnilingual ASR, bei Bedarf geladen.",
          "Sprecherkennzeichnung, Untertitelformatierung und Export als SRT oder Text.",
          "Quellcode öffentlich unter MIT-Lizenz; die Modellgewichte haben eigene Lizenzen."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Übersicht stützt sich auf die offizielle Seite und den Quellcode von Version 3.11.0, gelesen am 25. Dezember 2026. PromptQuorum hat AutoSubs nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von AutoSubs",
        content: "**Bei vertraulichem Material prüfen Sie zuerst die Übersetzungseinstellung.**",
        items: [
          "Nicht sofort ersichtlich: Die [Sprachregeln im Code](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) leiten Übersetzungen an Google, außer Whisper übersetzt ins Englische oder Canary beherrscht beide Sprachen bei fest gewählter Ausgangssprache.",
          "Die Sprachauswahl der App markiert Ziele über Google Translate mit einem Wolkensymbol.",
          "Lizenz: Der optionale Aligner für Wortzeiten steht laut [README](https://github.com/tmoroney/auto-subs#readme) unter CC BY-NC 4.0, also nur nicht kommerziell; standardmäßig ist er aus.",
          "Alternativen: [Subtitle Edit](/de/power-local-llm/subtitle-edit-review) für vollständige Untertitelbearbeitung, [Buzz Captions](/de/power-local-llm/buzz-captions-review) oder [Vibe](/de/power-local-llm/vibe-transcribe-review) für reines Transkribieren."
        ],
        note: "Gelesen am 25. Dezember 2026."
      },
      overview: {
        id: "what-is-autosubs",
        title: "Was ist AutoSubs?",
        content: [
          "**AutoSubs nimmt eine Audio- oder Videodatei oder eine Timeline aus dem Schnittprogramm und erzeugt Untertitel mit Wortzeiten und Sprecherangaben.** Sie wählen Modell und Sprache, bearbeiten das Ergebnis und exportieren es.",
          "Laut README läuft es auf Macs mit Apple Silicon und Intel, unter Windows und Linux und bietet eine Kommandozeile."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**AutoSubs ist kostenlos; die offizielle Seite verlinkt die Release-Dateien bei GitHub.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "macOS",
            Angaben: ".pkg für Apple Silicon oder Intel, oder Homebrew-Cask auto-subs"
          },
          {
            Punkt: "Windows",
            Angaben: "Installer .exe für x86_64"
          },
          {
            Punkt: "Linux",
            Angaben: "Paket als .deb oder .rpm"
          },
          {
            Punkt: "Website",
            Angaben: "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            Punkt: "Quellcode",
            Angaben: "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs), MIT"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "Keine gefunden"
          }
        ],
        note: "Release 3.11.0 vom 29. September 2026. Neuere Änderungen im Hauptzweig, darunter ein neues Design, waren beim Lesen noch nicht veröffentlicht."
      },
      setup: {
        id: "setup",
        title: "AutoSubs einrichten",
        content: [
          "**Die Reihenfolge folgt dem Schnellstart im README.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Ihr System aus dem neuesten Release, unter macOS alternativ mit `brew install --cask auto-subs`.",
          "Eigenständig: AutoSubs öffnen und eine Audio- oder Videodatei wählen.",
          "Modell sowie Sprache oder Übersetzung wählen; das Modell wird bei Bedarf geladen.",
          "Auf „Transcribe“ klicken, dann Sprecher und Untertitel bearbeiten.",
          "Als SRT oder Text exportieren oder in die Zwischenablage kopieren.",
          "Für DaVinci Resolve: Workspace, dann Scripts, dann AutoSubs öffnen."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Diese Funktionen nennen Projektseite und README.**"
        ],
        items: [
          "**Transkription auf dem Gerät** mit mehreren Modellfamilien.",
          "**Sprecherkennzeichnung**, sodass jede Person einen eigenen Untertitelstil erhalten kann.",
          "**Anbindung an Schnittprogramme:** gestalteter Text in DaVinci Resolve, Untertitelspuren in Premiere Pro, Textebenen in After Effects.",
          "**Formatierung** mit Grenzen für Zeilenlänge und Lesetempo.",
          "**Tempo laut Entwickler:** 30 Minuten Audio in unter 60 Sekunden mit einigen Modellen auf einem MacBook Pro mit M3."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen und Grenzen",
        content: [
          "**Speicherplatz und Arbeitsspeicher hängen vom gewählten Modell ab.**"
        ],
        items: [
          "Die README nennt Modell-Downloads von etwa 60 MB bis 3,7 GB.",
          "Für Whisper large-v3 nennt sie rund 10 GB RAM, für Parakeet rund 2 GB; die Angaben sind ungefähr.",
          "Die Mac-App-Store-Version von DaVinci Resolve wird nicht unterstützt; die README verweist auf den Download bei Blackmagic Design.",
          "Für die Schnittprogramm-Modi brauchen Sie die jeweilige Software selbst."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Welche lokalen Modelle AutoSubs nutzt",
        content: [
          "**Alle Transkriptionsmodelle laufen laut [README](https://github.com/tmoroney/auto-subs#readme) auf Ihrem Gerät und werden über den Model Manager der App geladen.**"
        ],
        items: [
          "**Whisper:** 80 MB bis 3,1 GB, mehrsprachig oder nur Englisch.",
          "**Parakeet und Orukeet:** etwa 672 bis 700 MB, 25 Sprachen.",
          "**SenseVoice:** etwa 230 MB, Chinesisch, Englisch, Japanisch, Koreanisch und Kantonesisch.",
          "**Canary:** etwa 1 GB, 25 Sprachen, mit eigener Übersetzung.",
          "**Moonshine, Cohere, GigaAM und Omni-ASR:** für einzelne Sprachen, 14 große Sprachen, Russisch und zentralasiatische Sprachen sowie über 1.600 Sprachen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Untertitel auf der Resolve-Timeline.** Timeline und Audiospur wählen, transkribieren und die gestalteten Untertitel zurück an Resolve senden.",
          "**Premiere Pro oder After Effects.** Die mitgelieferte Erweiterung exportiert den Timeline-Ton und importiert das Ergebnis als Untertitelspuren oder Textebenen.",
          "**Interviews.** Mit Sprecherkennzeichnung bekommt jede Person einen eigenen Untertitelstil.",
          "**Stapelverarbeitung.** Es gibt eine [Kommandozeile](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die Spracherkennung läuft auf Ihrem Rechner; laut offizieller Seite gibt es keinen Upload, kein Konto und keine Telemetrie.** Eine Suche im App-Code von 3.11.0 fand keine Analyse-Bibliothek. Die App fragt bei GitHub nach neuen Versionen und lädt Modelle bei Bedarf.",
          "Die Ausnahme ist die Übersetzung. Kann ein Modell nicht selbst übersetzen, sendet der [Übersetzungs-Client](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) den Untertiteltext, nicht den Ton, an translate.googleapis.com, eine im Code als inoffiziell bezeichnete Schnittstelle. Lassen Sie bei vertraulichem Material die Übersetzung aus oder nutzen Sie einen der zwei Wege auf dem Gerät."
        ],
        callouts: [
          {
            type: "note",
            text: "Das ergibt sich aus dem Lesen des Codes, nicht aus einer Netzwerkmessung. Die App enthält außerdem eine Werbekarte für SubSlate mit E-Mail-Anmeldung, die nur beim Absenden an ein Google-Formular geht."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Resolve aus dem Mac App Store verwenden.** Laut README wird diese Version nicht unterstützt.",
          "**Übersetzung für offline halten.** Prüfen Sie vor dem Übersetzen vertraulicher Texte das Wolkensymbol an der Zielsprache.",
          "**Den Wort-Aligner für bezahlte Aufträge einschalten.** Seine Gewichte stehen unter CC BY-NC 4.0, nur nicht kommerziell.",
          "**Zeichensetzung von Omni-ASR erwarten.** Die Ausgabe ist klein geschrieben und ohne Satzzeichen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Vollständiger Untertitel-Editor mit optionalen lokalen Whisper-Engines"
          },
          {
            App: "[Buzz Captions](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Offline-Transkription und -Übersetzung mit Whisper, exportiert Untertitel"
          },
          {
            App: "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-Transkription mit Whisper-, Parakeet- und Nemotron-Modellen"
          }
        ],
        note: "Prüfen Sie vor der Nutzung die Datenschutzangaben jeder App."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Darf ich AutoSubs für bezahlte Kundenaufträge nutzen?",
            a: "Der Code steht unter MIT-Lizenz. Der optionale MMS-Aligner ist nicht kommerziell, und jedes Sprachmodell hat eine eigene Lizenz; prüfen Sie die aktivierten."
          },
          {
            q: "Braucht AutoSubs eine GPU?",
            a: "Laut offizieller Seite ist für das genannte Tempo-Beispiel mit Parakeet, Orukeet und SenseVoice keine GPU nötig. Größere Modelle brauchen mehr Speicher und Zeit."
          },
          {
            q: "Welche Sprachen kann es transkribieren?",
            a: "Die README nennt mehr als 1.600 Sprachen über Metas Modell Omnilingual ASR, dessen Ausgabe klein geschrieben und ohne Satzzeichen ist."
          },
          {
            q: "Brauche ich ein Schnittprogramm?",
            a: "Nein. Es arbeitet als eigenständige App und kann Untertitel kopieren oder exportieren."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "AutoSubs ist ein kostenloser, aktiv entwickelter Weg, lokal zu untertiteln, mit direkten Anbindungen an drei Schnittprogramme. Wichtig ist: Lokal gilt nicht für jede Übersetzung, die meisten Zielsprachen laufen über Google. Es passt zu allen, die in der Originalsprache transkribieren oder mit Whisper oder Canary übersetzen; vertrauliches Material in andere Sprachen übersetzen Sie besser mit einem separaten Werkzeug Ihres Vertrauens."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Offizielle AutoSubs-Seite](https://tom-moroney.com/auto-subs/), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/tmoroney/auto-subs#readme) und [Release 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0), gelesen am 25. Dezember 2026.",
          "[Sprachregeln](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) und [Übersetzungs-Client](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) in Version 3.11.0, gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Subtitle Edit Review](/de/power-local-llm/subtitle-edit-review) — Untertitel-Editor mit lokaler Transkription.",
          "[Buzz Captions Review](/de/power-local-llm/buzz-captions-review) — Offline-Transkription mit Whisper.",
          "[Vibe Review](/de/power-local-llm/vibe-transcribe-review) — Desktop-App für Transkription.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "AutoSubs, avis : sous-titres locaux pour Resolve/Premiere",
    seoTitle: "AutoSubs, avis : sous-titres locaux pour Resolve/Premiere",
    intro: "AutoSubs est un générateur de sous-titres gratuit sous licence MIT, créé par Tom Moroney, qui transcrit sur votre ordinateur et peut envoyer les sous-titres vers DaVinci Resolve, Premiere Pro ou After Effects. La [page officielle](https://tom-moroney.com/auto-subs/) affirme que rien ne quitte votre machine ; le code source montre une exception pour de nombreuses traductions. La dernière version est la 3.11.0 du 29 septembre 2026 et le dernier commit de la branche principale date du 13 décembre 2026.",
    metaDescription: "Avis AutoSubs : sous-titreur gratuit, transcription sur votre ordinateur pour Resolve, Premiere Pro et After Effects. Traductions envoyées à Google.",
    twitterDescription: "Des sous-titres locaux gratuits envoyés dans Resolve, Premiere Pro ou After Effects. Beaucoup de traductions passent par Google : voici lesquelles.",
    audience: "Pour les monteurs et créateurs qui veulent sous-titrer en local et savoir quand du texte quitte l’ordinateur.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis AutoSubs",
    targetKeywords: [
      "avis autosubs",
      "autosubs français",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "télécharger autosubs",
      "sous-titres en local",
      "autosubs traduction"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubs transcrit sur votre ordinateur et envoie des sous-titres mis en forme directement vers DaVinci Resolve, Premiere Pro ou After Effects.** **La traduction est différente : dans la version 3.11.0, la plupart des voies de traduction envoient le texte à Google Translate.**",
    quickAnswerTop: {
      fr: {
        question: "AutoSubs fonctionne-t-il sans rien envoyer ?",
        answer: "Pour la transcription, oui, selon le projet : elle reste sur votre machine, et les sous-titres vont directement dans Resolve, Premiere Pro ou After Effects. Pour la traduction, cela dépend : seuls Whisper vers l’anglais et Canary entre langues prises en charge traduisent sur l’appareil ; sinon Google Translate est utilisé.",
        bullets: [
          "Gratuit, licence MIT, pour macOS, Windows et Linux.",
          "Version 3.11.0 du 29 septembre 2026.",
          "Utilisable seul ou avec Resolve, Premiere Pro et After Effects.",
          "L’aligneur de mots optionnel est réservé à l’usage non commercial."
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
        label: "Avant d’installer AutoSubs",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que AutoSubs ?",
        anchor: "what-is-autosubs"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et utiliser AutoSubs",
        anchor: "setup"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Configuration et limites",
        anchor: "requirements"
      },
      {
        label: "Les modèles locaux d’AutoSubs",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Circulation des données et confidentialité",
        anchor: "privacy"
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
            text: "AutoSubs est une application de bureau gratuite qui transforme un audio ou une vidéo en sous-titres minutés avec des modèles exécutés sur votre ordinateur."
          },
          {
            type: "plain-terms",
            text: "La parole devient du texte sur votre machine ; la traduction de ce texte peut passer par Google."
          }
        ],
        items: [
          "Maintenance : version 3.11.0 (29 septembre 2026) et commit du 13 décembre 2026.",
          "Modèles : Whisper, Parakeet, Canary, SenseVoice, Moonshine, Cohere, GigaAM et Omnilingual ASR, téléchargés à la demande.",
          "Identification des intervenants, mise en forme et export en SRT ou texte.",
          "Code source public sous licence MIT ; les poids des modèles ont leurs propres licences."
        ],
        callouts: [
          {
            type: "note",
            text: "Cette fiche s’appuie sur la page officielle et le code de la version 3.11.0, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré AutoSubs."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer AutoSubs",
        content: "**Avec des images confidentielles, vérifiez d’abord le réglage de traduction.**",
        items: [
          "Peu visible au départ : les [règles de langues du code](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) envoient la traduction à Google, sauf si Whisper traduit vers l’anglais ou si Canary gère les deux langues avec une langue source fixée.",
          "Le sélecteur de langue de l’application marque les cibles Google Translate d’une icône de nuage.",
          "Licence : l’aligneur de mots optionnel est sous CC BY-NC 4.0, donc non commercial, selon le [README](https://github.com/tmoroney/auto-subs#readme) ; il est désactivé par défaut.",
          "Alternatives : [Subtitle Edit](/fr/power-local-llm/subtitle-edit-review) pour une édition complète des sous-titres, [Buzz Captions](/fr/power-local-llm/buzz-captions-review) ou [Vibe](/fr/power-local-llm/vibe-transcribe-review) pour la simple transcription."
        ],
        note: "Lu le 25 décembre 2026."
      },
      overview: {
        id: "what-is-autosubs",
        title: "Qu’est-ce que AutoSubs ?",
        content: [
          "**AutoSubs part d’un fichier audio ou vidéo, ou d’une timeline de votre logiciel de montage, et produit des sous-titres avec minutage des mots et intervenants.** Vous choisissez un modèle et une langue, corrigez puis exportez.",
          "D’après le README, il fonctionne sur Mac Apple Silicon et Intel, Windows et Linux, et propose une ligne de commande."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**AutoSubs est gratuit ; la page officielle renvoie aux fichiers publiés sur GitHub.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "macOS",
            "Détails": ".pkg Apple Silicon ou Intel, ou cask Homebrew auto-subs"
          },
          {
            "Élément": "Windows",
            "Détails": "Installateur .exe x86_64"
          },
          {
            "Élément": "Linux",
            "Détails": "Paquet .deb ou .rpm"
          },
          {
            "Élément": "Site web",
            "Détails": "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs), MIT"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Aucune trouvée"
          }
        ],
        note: "Version 3.11.0 du 29 septembre 2026. Des changements plus récents de la branche principale, dont une refonte, n’étaient pas encore publiés."
      },
      setup: {
        id: "setup",
        title: "Installer et utiliser AutoSubs",
        content: [
          "**L’ordre suit le démarrage rapide du README.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur de votre système depuis la dernière version, ou sous macOS lancez `brew install --cask auto-subs`.",
          "Mode autonome : ouvrez AutoSubs et choisissez un fichier audio ou vidéo.",
          "Choisissez le modèle et la langue ou la traduction ; le modèle se télécharge au besoin.",
          "Cliquez sur « Transcribe », puis corrigez locuteurs et sous-titres.",
          "Exportez en SRT ou en texte, ou copiez dans le presse-papiers.",
          "Avec DaVinci Resolve : ouvrez Workspace, puis Scripts, puis AutoSubs."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Voici les fonctions annoncées par la page du projet et le README.**"
        ],
        items: [
          "**Transcription sur l’appareil** avec plusieurs familles de modèles.",
          "**Intervenants identifiés**, chacun pouvant avoir son style de sous-titres.",
          "**Intégration au montage :** texte stylé dans DaVinci Resolve, pistes de sous-titres dans Premiere Pro, calques de texte dans After Effects.",
          "**Mise en forme** avec limites de longueur de ligne et de vitesse de lecture.",
          "**Vitesse selon l’auteur :** 30 minutes d’audio en moins de 60 secondes avec certains modèles sur un MacBook Pro M3."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration et limites",
        content: [
          "**Le disque et la mémoire nécessaires dépendent du modèle choisi.**"
        ],
        items: [
          "Le README indique des téléchargements de modèles d’environ 60 MB à 3.7 GB.",
          "Il donne environ 10 GB de RAM pour Whisper large-v3 et 2 GB pour Parakeet ; ce sont des ordres de grandeur.",
          "La version Mac App Store de DaVinci Resolve n’est pas prise en charge ; le README renvoie au téléchargement de Blackmagic Design.",
          "Les modes liés au montage exigent que vous ayez le logiciel concerné."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Les modèles locaux d’AutoSubs",
        content: [
          "**Tous les modèles de transcription tournent sur votre appareil et se téléchargent depuis le gestionnaire de modèles, selon le [README](https://github.com/tmoroney/auto-subs#readme).**"
        ],
        items: [
          "**Whisper :** de 80 Mo à 3,1 Go, multilingue ou anglais seul.",
          "**Parakeet et Orukeet :** environ 672 à 700 Mo, 25 langues.",
          "**SenseVoice :** environ 230 Mo, chinois, anglais, japonais, coréen et cantonais.",
          "**Canary :** environ 1 Go, 25 langues, avec sa propre traduction.",
          "**Moonshine, Cohere, GigaAM et Omni-ASR :** pour une langue précise, 14 grandes langues, le russe et l’Asie centrale, et plus de 1 600 langues."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Sous-titres sur une timeline Resolve.** Choisissez la timeline et la piste audio, transcrivez, puis renvoyez les sous-titres mis en forme vers Resolve.",
          "**Premiere Pro ou After Effects.** L’extension fournie exporte l’audio de la timeline et importe le résultat en pistes de sous-titres ou calques de texte.",
          "**Interviews.** L’identification des locuteurs permet un style par personne.",
          "**Traitement en série.** Une [interface en ligne de commande](https://github.com/tmoroney/auto-subs/blob/main/CLI.md) est incluse."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**La reconnaissance vocale se fait sur votre machine et la page officielle affirme qu’il n’y a ni envoi, ni compte, ni télémétrie.** Une recherche dans le code de la 3.11.0 n’a trouvé aucune bibliothèque d’analyse. L’application vérifie les nouvelles versions sur GitHub et télécharge les modèles au besoin.",
          "La traduction fait exception. Quand un modèle ne sait pas traduire seul, le [client de traduction](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) envoie le texte des sous-titres, pas le son, à translate.googleapis.com, une interface que le code qualifie de non officielle. Pour un contenu confidentiel, laissez la traduction désactivée ou utilisez l’une des deux voies locales."
        ],
        callouts: [
          {
            type: "note",
            text: "Cela résulte de la lecture du code, non d’une surveillance réseau. L’application contient aussi un encart pour SubSlate avec inscription par e-mail, envoyée vers un formulaire Google seulement si vous validez."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser Resolve du Mac App Store.** Le README indique qu’il n’est pas pris en charge.",
          "**Croire que la traduction est hors ligne.** Vérifiez l’icône de nuage de la langue cible avant de traduire un texte confidentiel.",
          "**Activer l’aligneur de mots pour un travail payé.** Ses poids sont sous CC BY-NC 4.0, usage non commercial.",
          "**Attendre de la ponctuation d’Omni-ASR.** Sa sortie est en minuscules, sans ponctuation."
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
            Application: "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Éditeur de sous-titres complet avec moteurs Whisper locaux optionnels"
          },
          {
            Application: "[Buzz Captions](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcription et traduction hors ligne avec Whisper, export de sous-titres"
          },
          {
            Application: "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcription de bureau avec modèles Whisper, Parakeet et Nemotron"
          }
        ],
        note: "Lisez les informations de confidentialité de chaque application avant de l’utiliser."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Puis-je utiliser AutoSubs pour un travail client payé ?",
            a: "Le code est sous licence MIT. L’aligneur MMS optionnel est non commercial et chaque modèle vocal a sa licence : vérifiez ceux que vous activez."
          },
          {
            q: "AutoSubs exige-t-il un GPU ?",
            a: "La page officielle dit qu’aucun GPU n’est requis pour son exemple de vitesse avec Parakeet, Orukeet et SenseVoice. Les gros modèles demandent plus de mémoire et de temps."
          },
          {
            q: "Quelles langues peut-il transcrire ?",
            a: "Le README annonce plus de 1 600 langues avec le modèle Omnilingual ASR de Meta, dont la sortie est en minuscules et sans ponctuation."
          },
          {
            q: "Faut-il un logiciel de montage ?",
            a: "Non. Il fonctionne seul et peut copier ou exporter les sous-titres."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "AutoSubs est un moyen gratuit et activement développé de sous-titrer en local, relié directement à trois logiciels de montage. L’essentiel à savoir : le traitement local ne couvre pas toutes les traductions, la plupart des langues cibles passent par Google. Il convient à qui transcrit dans la langue d’origine ou traduit avec Whisper ou Canary ; pour des images confidentielles vers d’autres langues, traduisez avec un outil séparé de confiance."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page officielle d’AutoSubs](https://tom-moroney.com/auto-subs/), lue le 25 décembre 2026.",
          "[README](https://github.com/tmoroney/auto-subs#readme) et [version 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0), lus le 25 décembre 2026.",
          "[Règles de langues](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) et [client de traduction](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) de la version 3.11.0, lus le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Subtitle Edit](/fr/power-local-llm/subtitle-edit-review) — éditeur de sous-titres avec transcription locale.",
          "[Avis Buzz Captions](/fr/power-local-llm/buzz-captions-review) — transcription Whisper hors ligne.",
          "[Avis Vibe](/fr/power-local-llm/vibe-transcribe-review) — application de transcription.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "AutoSubs, reseña: subtítulos locales en Resolve y Premiere",
    seoTitle: "AutoSubs, reseña: subtítulos locales en Resolve y Premiere",
    intro: "AutoSubs es un generador de subtítulos gratuito con licencia MIT, creado por Tom Moroney, que transcribe en tu equipo y puede enviar los subtítulos a DaVinci Resolve, Premiere Pro o After Effects. La [página oficial](https://tom-moroney.com/auto-subs/) dice que nada sale de tu equipo; el código fuente muestra una excepción en muchas traducciones. La última versión es la 3.11.0, del 29 de septiembre de 2026, y el último commit de la rama principal es del 13 de diciembre de 2026.",
    metaDescription: "Reseña de AutoSubs: subtitulador gratis que transcribe en tu equipo y alimenta Resolve, Premiere Pro y After Effects. Qué traducciones van a Google.",
    twitterDescription: "Subtítulos locales gratis directos a Resolve, Premiere Pro o After Effects. Muchas traducciones van a Google; aquí se indica cuáles.",
    audience: "Para editores y creadores que quieren subtitular en local y saber cuándo sale texto del equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de AutoSubs",
    targetKeywords: [
      "reseña autosubs",
      "autosubs español",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "descargar autosubs",
      "subtítulos en local",
      "autosubs traducción"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubs transcribe en tu equipo y envía subtítulos con estilo directamente a DaVinci Resolve, Premiere Pro o After Effects.** **La traducción es otra cosa: en la versión 3.11.0, la mayoría de las rutas de traducción envían el texto a Google Translate.**",
    quickAnswerTop: {
      es: {
        question: "¿AutoSubs funciona sin enviar nada fuera?",
        answer: "Para transcribir, sí, según el proyecto: se queda en tu equipo, y los subtítulos van directamente a Resolve, Premiere Pro o After Effects. Para traducir depende: solo Whisper al inglés y Canary entre los idiomas que admite traducen en el equipo; el resto usa Google Translate.",
        bullets: [
          "Gratis, licencia MIT, para macOS, Windows y Linux.",
          "Versión 3.11.0, del 29 de septiembre de 2026.",
          "Funciona solo o con Resolve, Premiere Pro y After Effects.",
          "El alineador opcional de palabras solo permite uso no comercial."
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
        label: "Antes de instalar AutoSubs",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es AutoSubs?",
        anchor: "what-is-autosubs"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar AutoSubs",
        anchor: "setup"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Requisitos y límites",
        anchor: "requirements"
      },
      {
        label: "Qué modelos locales usa AutoSubs",
        anchor: "local-models"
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
        label: "Errores comunes",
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
            text: "AutoSubs es una aplicación de escritorio gratuita que convierte audio o vídeo en subtítulos con tiempos usando modelos que se ejecutan en tu equipo."
          },
          {
            type: "plain-terms",
            text: "La voz se convierte en texto en tu equipo; la traducción de ese texto puede pasar por Google."
          }
        ],
        items: [
          "Mantenimiento: versión 3.11.0 (29 de septiembre de 2026) y commit del 13 de diciembre de 2026.",
          "Modelos: Whisper, Parakeet, Canary, SenseVoice, Moonshine, Cohere, GigaAM y Omnilingual ASR, descargados cuando hacen falta.",
          "Etiquetas de hablante, formato de subtítulos y exportación a SRT o texto.",
          "Código público con licencia MIT; los pesos de los modelos tienen sus propias licencias."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en la página oficial y el código de la versión 3.11.0, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido AutoSubs."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar AutoSubs",
        content: "**Si tu material es confidencial, revisa primero el ajuste de traducción.**",
        items: [
          "Lo que no se dice de entrada: las [reglas de idiomas del código](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) envían la traducción a Google salvo que Whisper traduzca al inglés o Canary admita ambos idiomas con el idioma de origen fijado.",
          "El selector de idioma de la aplicación marca con un icono de nube los destinos de Google Translate.",
          "Licencia: el alineador opcional de palabras es CC BY-NC 4.0, es decir, no comercial, según el [README](https://github.com/tmoroney/auto-subs#readme); viene desactivado.",
          "Alternativas: [Subtitle Edit](/es/power-local-llm/subtitle-edit-review) para editar subtítulos a fondo, [Buzz Captions](/es/power-local-llm/buzz-captions-review) o [Vibe](/es/power-local-llm/vibe-transcribe-review) para solo transcribir."
        ],
        note: "Consultado el 25 de diciembre de 2026."
      },
      overview: {
        id: "what-is-autosubs",
        title: "¿Qué es AutoSubs?",
        content: [
          "**AutoSubs toma un archivo de audio o vídeo, o una línea de tiempo de tu editor, y genera subtítulos con tiempos por palabra y hablantes.** Eliges modelo e idioma, corriges y exportas.",
          "Según el README funciona en Mac con Apple Silicon e Intel, Windows y Linux, e incluye línea de comandos."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**AutoSubs es gratis; la página oficial enlaza los archivos publicados en GitHub.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "macOS",
            Detalles: ".pkg para Apple Silicon o Intel, o cask de Homebrew auto-subs"
          },
          {
            Elemento: "Windows",
            Detalles: "Instalador .exe x86_64"
          },
          {
            Elemento: "Linux",
            Detalles: "Paquete .deb o .rpm"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs), MIT"
          },
          {
            Elemento: "Política de privacidad",
            Detalles: "No se encontró ninguna"
          }
        ],
        note: "Versión 3.11.0 del 29 de septiembre de 2026. Los cambios más nuevos de la rama principal, incluido un rediseño, aún no estaban publicados."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar AutoSubs",
        content: [
          "**El orden sigue el inicio rápido del README.**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema desde la última versión, o en macOS ejecuta `brew install --cask auto-subs`.",
          "Modo independiente: abre AutoSubs y elige un archivo de audio o vídeo.",
          "Elige el modelo y el idioma o la traducción; el modelo se descarga cuando hace falta.",
          "Pulsa «Transcribe» y corrige hablantes y subtítulos.",
          "Exporta como SRT o texto, o copia al portapapeles.",
          "Con DaVinci Resolve: abre Workspace, luego Scripts y AutoSubs."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Estas son las funciones que indican la página del proyecto y el README.**"
        ],
        items: [
          "**Transcripción en el equipo** con varias familias de modelos.",
          "**Etiquetas de hablante**, para que cada persona tenga su estilo de subtítulo.",
          "**Integración con editores:** texto con estilo en DaVinci Resolve, pistas de subtítulos en Premiere Pro y capas de texto en After Effects.",
          "**Formato** con límites de longitud de línea y velocidad de lectura.",
          "**Velocidad según el autor:** 30 minutos de audio en menos de 60 segundos con algunos modelos en un MacBook Pro M3."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos y límites",
        content: [
          "**El disco y la memoria dependen del modelo que elijas.**"
        ],
        items: [
          "El README cita descargas de modelos de unos 60 MB a 3.7 GB.",
          "Indica unos 10 GB de RAM para Whisper large-v3 y unos 2 GB para Parakeet; son cifras aproximadas.",
          "No se admite la versión de Mac App Store de DaVinci Resolve; el README remite a la descarga de Blackmagic Design.",
          "Los modos con editor requieren que tengas ese programa."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Qué modelos locales usa AutoSubs",
        content: [
          "**Todos los modelos de transcripción se ejecutan en tu equipo y se descargan desde el gestor de modelos, según el [README](https://github.com/tmoroney/auto-subs#readme).**"
        ],
        items: [
          "**Whisper:** de 80 MB a 3,1 GB, multilingüe o solo inglés.",
          "**Parakeet y Orukeet:** unos 672 a 700 MB, 25 idiomas.",
          "**SenseVoice:** unos 230 MB, chino, inglés, japonés, coreano y cantonés.",
          "**Canary:** 1 GB aproximadamente, 25 idiomas, con traducción propia.",
          "**Moonshine, Cohere, GigaAM y Omni-ASR:** para un idioma concreto, 14 idiomas principales, ruso y Asia Central, y más de 1.600 idiomas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Subtítulos en la línea de tiempo de Resolve.** Elige la línea de tiempo y el audio, transcribe y devuelve los subtítulos con estilo a Resolve.",
          "**Premiere Pro o After Effects.** La extensión incluida exporta el audio y importa el resultado como pistas de subtítulos o capas de texto.",
          "**Entrevistas.** Las etiquetas de hablante permiten un estilo para cada persona.",
          "**Trabajo por lotes.** Incluye una [interfaz de línea de comandos](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El reconocimiento de voz ocurre en tu equipo y la página oficial afirma que no hay subida, cuenta ni telemetría.** Una búsqueda en el código de la 3.11.0 no encontró bibliotecas de analítica. La aplicación consulta GitHub para ver si hay versiones nuevas y descarga modelos cuando hacen falta.",
          "La traducción es la excepción. Cuando un modelo no puede traducir por sí mismo, el [cliente de traducción](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) envía el texto de los subtítulos, no el audio, a translate.googleapis.com, una interfaz que el código llama no oficial. Con material confidencial, deja la traducción desactivada o usa una de las dos rutas locales."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto sale de leer el código, no de vigilar la red. La aplicación también incluye un anuncio de SubSlate con alta por correo que solo va a un formulario de Google si la envías."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar Resolve de la Mac App Store.** El README indica que no es compatible.",
          "**Suponer que la traducción es sin conexión.** Mira el icono de nube del idioma de destino antes de traducir texto confidencial.",
          "**Activar el alineador de palabras en trabajos pagados.** Sus pesos son CC BY-NC 4.0, solo uso no comercial.",
          "**Esperar puntuación de Omni-ASR.** Su salida va en minúsculas y sin puntuación."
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
          "Diferencia clave"
        ],
        rows: [
          {
            "Aplicación": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Editor de subtítulos completo con motores Whisper locales opcionales"
          },
          {
            "Aplicación": "[Buzz Captions](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcripción y traducción sin conexión con Whisper; exporta subtítulos"
          },
          {
            "Aplicación": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcripción de escritorio con modelos Whisper, Parakeet y Nemotron"
          }
        ],
        note: "Revisa la privacidad de cada aplicación antes de usarla."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo usar AutoSubs en trabajos pagados para clientes?",
            a: "El código tiene licencia MIT. El alineador MMS opcional es no comercial y cada modelo de voz tiene su licencia; revisa los que actives."
          },
          {
            q: "¿AutoSubs necesita GPU?",
            a: "La página oficial dice que su ejemplo de velocidad con Parakeet, Orukeet y SenseVoice no requiere GPU. Los modelos grandes piden más memoria y tiempo."
          },
          {
            q: "¿Qué idiomas puede transcribir?",
            a: "El README indica más de 1.600 idiomas con el modelo Omnilingual ASR de Meta, cuya salida va en minúsculas y sin puntuación."
          },
          {
            q: "¿Necesito un editor de vídeo?",
            a: "No. Funciona como aplicación independiente y permite copiar o exportar los subtítulos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "AutoSubs es una forma gratuita y activa de subtitular en local, con conexión directa a tres programas de edición. Lo principal: lo local no cubre todas las traducciones, y la mayoría de idiomas de destino pasan por Google. Encaja con quien transcribe en el idioma original o traduce con Whisper o Canary; para material confidencial en otros idiomas, traduce con otra herramienta de confianza."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página oficial de AutoSubs](https://tom-moroney.com/auto-subs/), consultada el 25 de diciembre de 2026.",
          "[README](https://github.com/tmoroney/auto-subs#readme) y [versión 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0), consultados el 25 de diciembre de 2026.",
          "[Reglas de idiomas](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) y [cliente de traducción](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) de la versión 3.11.0, consultados el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Subtitle Edit](/es/power-local-llm/subtitle-edit-review) — editor de subtítulos con transcripción local.",
          "[Reseña de Buzz Captions](/es/power-local-llm/buzz-captions-review) — transcripción Whisper sin conexión.",
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review) — aplicación de transcripción.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "AutoSubs, análise: legendas locais no Resolve e Premiere",
    seoTitle: "AutoSubs, análise: legendas locais no Resolve e Premiere",
    intro: "O AutoSubs é um gerador de legendas gratuito sob licença MIT, criado por Tom Moroney, que transcreve no seu computador e pode enviar as legendas ao DaVinci Resolve, Premiere Pro ou After Effects. A [página oficial](https://tom-moroney.com/auto-subs/) diz que nada sai da sua máquina; o código-fonte mostra uma exceção em muitas traduções. A versão mais recente é a 3.11.0, de 29 de setembro de 2026, e o último commit do ramo principal é de 13 de dezembro de 2026.",
    metaDescription: "Análise do AutoSubs: legendador grátis que transcreve no seu computador e alimenta Resolve, Premiere Pro e After Effects. Quais traduções vão ao Google.",
    twitterDescription: "Legendas locais grátis direto no Resolve, Premiere Pro ou After Effects. Muitas traduções vão para o Google; veja quais.",
    audience: "Para editores e criadores que querem legendar localmente e saber quando o texto sai do computador.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise AutoSubs",
    targetKeywords: [
      "análise autosubs",
      "autosubs português",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "baixar autosubs",
      "legendas locais",
      "autosubs tradução"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**O AutoSubs transcreve no seu computador e envia legendas estilizadas direto ao DaVinci Resolve, Premiere Pro ou After Effects.** **A tradução é diferente: na versão 3.11.0, a maioria dos caminhos de tradução envia o texto ao Google Translate.**",
    quickAnswerTop: {
      pt: {
        question: "O AutoSubs funciona sem enviar nada para fora?",
        answer: "Para transcrever, sim, segundo o projeto: fica no seu computador, e as legendas vão direto para o Resolve, Premiere Pro ou After Effects. Para traduzir depende: só o Whisper para inglês e o Canary entre os idiomas suportados traduzem no aparelho; o restante usa o Google Translate.",
        bullets: [
          "Gratuito, licença MIT, para macOS, Windows e Linux.",
          "Versão 3.11.0, de 29 de setembro de 2026.",
          "Funciona sozinho ou com Resolve, Premiere Pro e After Effects.",
          "O alinhador opcional de palavras só permite uso não comercial."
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
        label: "Antes de instalar o AutoSubs",
        anchor: "before-you-install"
      },
      {
        label: "O que é o AutoSubs?",
        anchor: "what-is-autosubs"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o AutoSubs",
        anchor: "setup"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Requisitos e limites",
        anchor: "requirements"
      },
      {
        label: "Quais modelos locais o AutoSubs usa",
        anchor: "local-models"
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
            text: "O AutoSubs é um aplicativo de desktop gratuito que transforma áudio ou vídeo em legendas com tempos usando modelos que rodam no seu computador."
          },
          {
            type: "plain-terms",
            text: "A fala vira texto na sua máquina; a tradução desse texto pode passar pelo Google."
          }
        ],
        items: [
          "Manutenção: versão 3.11.0 (29 de setembro de 2026) e commit de 13 de dezembro de 2026.",
          "Modelos: Whisper, Parakeet, Canary, SenseVoice, Moonshine, Cohere, GigaAM e Omnilingual ASR, baixados sob demanda.",
          "Identificação de falantes, formatação de legendas e exportação em SRT ou texto.",
          "Código público sob licença MIT; os pesos dos modelos têm licenças próprias."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia na página oficial e no código da versão 3.11.0, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o AutoSubs."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o AutoSubs",
        content: "**Se o material for confidencial, confira primeiro o ajuste de tradução.**",
        items: [
          "Não é dito de início: as [regras de idioma no código](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) enviam a tradução ao Google, a menos que o Whisper traduza para inglês ou o Canary suporte os dois idiomas com o idioma de origem definido.",
          "O seletor de idiomas do aplicativo marca com um ícone de nuvem os destinos do Google Translate.",
          "Licença: o alinhador opcional de palavras é CC BY-NC 4.0, ou seja, não comercial, segundo o [README](https://github.com/tmoroney/auto-subs#readme); vem desativado.",
          "Alternativas: [Subtitle Edit](/pt/power-local-llm/subtitle-edit-review) para edição completa de legendas, [Buzz Captions](/pt/power-local-llm/buzz-captions-review) ou [Vibe](/pt/power-local-llm/vibe-transcribe-review) para apenas transcrever."
        ],
        note: "Lido em 25 de dezembro de 2026."
      },
      overview: {
        id: "what-is-autosubs",
        title: "O que é o AutoSubs?",
        content: [
          "**O AutoSubs recebe um arquivo de áudio ou vídeo, ou uma linha do tempo do seu editor, e gera legendas com tempo por palavra e falantes.** Você escolhe modelo e idioma, corrige e exporta.",
          "Segundo o README, roda em Macs com Apple Silicon e Intel, Windows e Linux, e tem linha de comando."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O AutoSubs é gratuito; a página oficial aponta para os arquivos publicados no GitHub.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "macOS",
            Detalhes: ".pkg para Apple Silicon ou Intel, ou cask auto-subs do Homebrew"
          },
          {
            Item: "Windows",
            Detalhes: "Instalador .exe x86_64"
          },
          {
            Item: "Linux",
            Detalhes: "Pacote .deb ou .rpm"
          },
          {
            Item: "Site",
            Detalhes: "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs), MIT"
          },
          {
            Item: "Política de privacidade",
            Detalhes: "Nenhuma encontrada"
          }
        ],
        note: "Versão 3.11.0 de 29 de setembro de 2026. Mudanças mais novas do ramo principal, incluindo um redesenho, ainda não tinham sido lançadas."
      },
      setup: {
        id: "setup",
        title: "Como configurar o AutoSubs",
        content: [
          "**A ordem segue o início rápido do README.**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema na versão mais recente ou, no macOS, rode `brew install --cask auto-subs`.",
          "Modo independente: abra o AutoSubs e selecione um arquivo de áudio ou vídeo.",
          "Escolha o modelo e o idioma ou a tradução; o modelo é baixado quando necessário.",
          "Clique em “Transcribe” e ajuste falantes e legendas.",
          "Exporte como SRT ou texto, ou copie para a área de transferência.",
          "Com o DaVinci Resolve: abra Workspace, depois Scripts e AutoSubs."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Estes são os recursos listados na página do projeto e no README.**"
        ],
        items: [
          "**Transcrição no aparelho** com várias famílias de modelos.",
          "**Identificação de falantes**, para cada pessoa ter seu estilo de legenda.",
          "**Integração com editores:** texto estilizado no DaVinci Resolve, faixas de legendas no Premiere Pro e camadas de texto no After Effects.",
          "**Formatação** com limites de comprimento de linha e velocidade de leitura.",
          "**Velocidade segundo o autor:** 30 minutos de áudio em menos de 60 segundos com alguns modelos em um MacBook Pro M3."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos e limites",
        content: [
          "**Disco e memória dependem do modelo escolhido.**"
        ],
        items: [
          "O README cita downloads de modelos de cerca de 60 MB a 3.7 GB.",
          "Indica cerca de 10 GB de RAM para o Whisper large-v3 e 2 GB para o Parakeet; são valores aproximados.",
          "A versão da Mac App Store do DaVinci Resolve não é suportada; o README aponta para o download da Blackmagic Design.",
          "Os modos com editor exigem que você tenha o programa correspondente."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Quais modelos locais o AutoSubs usa",
        content: [
          "**Todos os modelos de transcrição rodam no seu computador e são baixados pelo gerenciador de modelos, segundo o [README](https://github.com/tmoroney/auto-subs#readme).**"
        ],
        items: [
          "**Whisper:** de 80 MB a 3,1 GB, multilíngue ou só inglês.",
          "**Parakeet e Orukeet:** cerca de 672 a 700 MB, 25 idiomas.",
          "**SenseVoice:** cerca de 230 MB, chinês, inglês, japonês, coreano e cantonês.",
          "**Canary:** cerca de 1 GB, 25 idiomas, com tradução própria.",
          "**Moonshine, Cohere, GigaAM e Omni-ASR:** para um idioma específico, 14 grandes idiomas, russo e Ásia Central, e mais de 1.600 idiomas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Legendas na timeline do Resolve.** Escolha a timeline e o áudio, transcreva e devolva as legendas estilizadas ao Resolve.",
          "**Premiere Pro ou After Effects.** A extensão incluída exporta o áudio e importa o resultado como faixas de legenda ou camadas de texto.",
          "**Entrevistas.** A identificação de falantes permite um estilo por pessoa.",
          "**Trabalho em lote.** Há uma [interface de linha de comando](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O reconhecimento de fala acontece na sua máquina, e a página oficial afirma que não há upload, conta nem telemetria.** Uma busca no código da 3.11.0 não encontrou biblioteca de análise de uso. O aplicativo verifica novas versões no GitHub e baixa modelos quando necessário.",
          "A tradução é a exceção. Quando o modelo não traduz sozinho, o [cliente de tradução](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) envia o texto das legendas, não o áudio, a translate.googleapis.com, uma interface que o código chama de não oficial. Com material confidencial, deixe a tradução desligada ou use um dos dois caminhos locais."
        ],
        callouts: [
          {
            type: "note",
            text: "Isso vem da leitura do código, não de monitoramento de rede. O aplicativo também traz um anúncio do SubSlate com cadastro por e-mail, que só vai para um formulário do Google se você enviar."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar o Resolve da Mac App Store.** O README informa que essa versão não é suportada.",
          "**Supor que a tradução é offline.** Veja o ícone de nuvem no idioma de destino antes de traduzir texto confidencial.",
          "**Ativar o alinhador de palavras em trabalho pago.** Os pesos são CC BY-NC 4.0, apenas uso não comercial.",
          "**Esperar pontuação do Omni-ASR.** A saída sai em minúsculas e sem pontuação."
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
            App: "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Editor de legendas completo com motores Whisper locais opcionais"
          },
          {
            App: "[Buzz Captions](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcrição e tradução offline com Whisper; exporta legendas"
          },
          {
            App: "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcrição de desktop com modelos Whisper, Parakeet e Nemotron"
          }
        ],
        note: "Confira a privacidade de cada aplicativo antes de usar."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso usar o AutoSubs em trabalhos pagos para clientes?",
            a: "O código é MIT. O alinhador MMS opcional é não comercial e cada modelo de fala tem sua licença; confira os que ativar."
          },
          {
            q: "O AutoSubs precisa de GPU?",
            a: "A página oficial diz que o exemplo de velocidade com Parakeet, Orukeet e SenseVoice não exige GPU. Modelos grandes pedem mais memória e tempo."
          },
          {
            q: "Quais idiomas ele transcreve?",
            a: "O README informa mais de 1.600 idiomas com o modelo Omnilingual ASR da Meta, cuja saída vem em minúsculas e sem pontuação."
          },
          {
            q: "Preciso de um editor de vídeo?",
            a: "Não. Ele funciona sozinho e permite copiar ou exportar as legendas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O AutoSubs é uma forma gratuita e ativa de legendar localmente, com ligação direta a três programas de edição. O principal a saber: o processamento local não cobre toda tradução, e a maioria dos idiomas de destino passa pelo Google. Serve a quem transcreve no idioma original ou traduz com Whisper ou Canary; para material confidencial em outros idiomas, traduza com outra ferramenta de confiança."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página oficial do AutoSubs](https://tom-moroney.com/auto-subs/), lida em 25 de dezembro de 2026.",
          "[README](https://github.com/tmoroney/auto-subs#readme) e [versão 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0), lidos em 25 de dezembro de 2026.",
          "[Regras de idioma](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) e [cliente de tradução](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) da versão 3.11.0, lidos em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Subtitle Edit](/pt/power-local-llm/subtitle-edit-review) — editor de legendas com transcrição local.",
          "[Análise do Buzz Captions](/pt/power-local-llm/buzz-captions-review) — transcrição Whisper offline.",
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review) — aplicativo de transcrição.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "AutoSubsレビュー：Resolve向けローカル字幕",
    seoTitle: "AutoSubsレビュー：Resolve向けローカル字幕",
    intro: "AutoSubsはTom Moroney氏が開発するMITライセンスの無料字幕生成アプリで、手元のパソコンで文字起こしし、DaVinci Resolve、Premiere Pro、After Effectsに字幕を渡せます。[公式ページ](https://tom-moroney.com/auto-subs/)は何も外に出ないと説明しますが、ソースコードを見ると多くの翻訳は例外です。最新版は2026年9月29日の3.11.0で、mainブランチの最後のコミットは2026年12月13日です。",
    metaDescription: "AutoSubsレビュー。手元で文字起こしし、Resolve、Premiere Pro、After Effectsへ字幕を渡せる無料アプリ。Googleに送られる翻訳も解説。",
    twitterDescription: "無料のローカル字幕をResolve、Premiere Pro、After Effectsへ直接。多くの翻訳はGoogleに送られるため、対象を解説します。",
    audience: "ローカルで字幕を作りたい編集者・制作者向けに、テキストがパソコンの外に出る場面をまとめます。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AutoSubs レビュー",
    targetKeywords: [
      "autosubs",
      "autosubs 使い方",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "autosubs ダウンロード",
      "ローカル 字幕生成",
      "autosubs 翻訳"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubsは手元のパソコンで文字起こしし、スタイル付きの字幕をDaVinci Resolve、Premiere Pro、After Effectsへ直接渡せます。** **翻訳は別で、3.11.0では大半の翻訳経路が文字起こしのテキストをGoogle Translateに送ります。**",
    quickAnswerTop: {
      ja: {
        question: "AutoSubsは何も送信せずに使えますか。",
        answer: "文字起こしは、プロジェクトによれば送信なしで行えます。端末内で完結し、字幕はResolve、Premiere Pro、After Effectsへ直接渡せます。翻訳は条件次第で、端末内で訳せるのはWhisperの英語への翻訳とCanaryの対応言語間だけで、ほかはGoogle Translateを使います。",
        bullets: [
          "無料、MITライセンス、macOS・Windows・Linux対応。",
          "3.11.0は2026年9月29日公開。",
          "単体でもResolve、Premiere Pro、After Effects連携でも使えます。",
          "任意の単語アライナーは非商用ライセンスです。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer"
      },
      {
        label: "AutoSubsを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "AutoSubsとは",
        anchor: "what-is-autosubs"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "AutoSubsの始め方",
        anchor: "setup"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "動作条件と制限",
        anchor: "requirements"
      },
      {
        label: "AutoSubsが使うローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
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
            text: "AutoSubsは、手元で動く音声モデルを使い、音声や動画を時間情報付き字幕にする無料のデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "音声の文字化はパソコン内で行われ、そのテキストの翻訳はGoogleを経由することがあります。"
          }
        ],
        items: [
          "保守状況：3.11.0（2026年9月29日）と2026年12月13日のコミット。",
          "モデル：Whisper、Parakeet、Canary、SenseVoice、Moonshine、Cohere、GigaAM、Omnilingual ASRを必要に応じて取得。",
          "話者ラベル、字幕の整形、SRTまたはテキストの書き出し。",
          "コードはMITで公開。モデルの重みには個別のライセンスがあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "本記事は2026年12月25日に確認した公式ページと3.11.0のソースコードに基づきます。PromptQuorumはAutoSubsを導入、実行、計測していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "AutoSubsを入れる前に",
        content: "**機密性のある映像を扱うなら、まず翻訳の設定を確認してください。**",
        items: [
          "最初には目立たない点：[コードの言語ルール](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts)では、Whisperが英語に訳す場合と、Canaryが両言語に対応し元の言語を指定した場合を除き、翻訳はGoogleに送られます。",
          "アプリの言語選択では、Google Translateを使う翻訳先に雲のアイコンが付きます。",
          "ライセンス：任意の単語タイムスタンプ用アライナーは[README](https://github.com/tmoroney/auto-subs#readme)によるとCC BY-NC 4.0（非商用）で、初期状態はオフです。",
          "代替：字幕を本格的に編集するなら[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)、文字起こし中心なら[Buzz Captions](/ja/power-local-llm/buzz-captions-review)や[Vibe](/ja/power-local-llm/vibe-transcribe-review)。",
          "日本語向け：READMEには日本語用のMoonshine tiny（約120 MB）とCJK向けのSenseVoiceが載っています。"
        ],
        note: "2026年12月25日に確認。"
      },
      overview: {
        id: "what-is-autosubs",
        title: "AutoSubsとは",
        content: [
          "**AutoSubsは音声・動画ファイルや編集ソフトのタイムラインから、単語ごとの時間と話者付きの字幕を作ります。** モデルと言語を選び、結果を直して書き出します。",
          "READMEによると、Apple SiliconとIntelのMac、Windows、Linuxで動き、コマンドライン版もあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**AutoSubsは無料で、公式ページはGitHubのリリースファイルにリンクしています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "macOS",
            "内容": "Apple SiliconまたはIntel用の.pkg、Homebrewのcask auto-subs"
          },
          {
            "項目": "Windows",
            "内容": "x86_64用の.exeインストーラー"
          },
          {
            "項目": "Linux",
            "内容": ".debまたは.rpm"
          },
          {
            "項目": "公式サイト",
            "内容": "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs)、MIT"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "見つかりません"
          }
        ],
        note: "3.11.0は2026年9月29日公開です。デザイン刷新などmainブランチの新しい変更は、確認時点で未リリースでした。"
      },
      setup: {
        id: "setup",
        title: "AutoSubsの始め方",
        content: [
          "**順番はREADMEのクイックスタートに沿っています。**"
        ],
        numberedItems: [
          "最新リリースからOS用のインストーラーを入手します。macOSでは`brew install --cask auto-subs`も使えます。",
          "単体利用：AutoSubsを開き、音声または動画ファイルを選びます。",
          "モデルと言語（または翻訳先）を選びます。モデルは必要に応じてダウンロードされます。",
          "「Transcribe」を押し、話者と字幕を修正します。",
          "SRTかテキストで書き出すか、クリップボードにコピーします。",
          "DaVinci Resolveで使う場合はWorkspace、Scripts、AutoSubsの順に開きます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**プロジェクトのページとREADMEが挙げる機能です。**"
        ],
        items: [
          "複数のモデル系列による**端末内の文字起こし**。",
          "**話者ラベル**で、人ごとに字幕スタイルを分けられます。",
          "**編集ソフト連携**：DaVinci Resolveに装飾テキスト、Premiere Proにキャプショントラック、After Effectsにテキストレイヤー。",
          "行の長さや読む速さの上限を設けた**字幕整形**。",
          "**開発者が示す速度**：Apple M3のMacBook Proで一部のモデルなら30分の音声が60秒未満。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作条件と制限",
        content: [
          "**必要なディスクとメモリは選ぶモデルによります。**"
        ],
        items: [
          "READMEによるとモデルは約60 MBから3.7 GBです。",
          "メモリの目安はWhisper large-v3が約10 GB、Parakeetが約2 GBです。",
          "Mac App Store版のDaVinci Resolveは非対応で、READMEはBlackmagic Designからの入手を案内しています。",
          "編集ソフト連携には、そのソフト自体が必要です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "AutoSubsが使うローカルモデル",
        content: [
          "**[README](https://github.com/tmoroney/auto-subs#readme)によると、文字起こしモデルはすべて端末内で動き、アプリのモデル管理画面から取得します。**"
        ],
        items: [
          "**Whisper：**80 MB〜3.1 GB。多言語版と英語専用版があります。",
          "**ParakeetとOrukeet：**約672〜700 MB、25言語。",
          "**SenseVoice：**約230 MB。中国語、英語、日本語、韓国語、広東語。",
          "**Canary：**約1 GB、25言語。翻訳機能を内蔵しています。",
          "**Moonshine、Cohere、GigaAM、Omni-ASR：**特定言語、主要14言語、ロシア語や中央アジアの言語、1,600以上の言語向けです。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**Resolveのタイムラインに字幕。**タイムラインと音声を選んで文字起こしし、スタイル付き字幕をResolveに戻します。",
          "**Premiere ProやAfter Effects。**付属の拡張機能がタイムラインの音声を書き出し、結果を字幕トラックやテキストレイヤーとして読み込みます。",
          "**インタビュー。**話者ラベルで人ごとに字幕スタイルを分けられます。",
          "**まとめて処理。**[コマンドライン版](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)があります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**音声認識は手元で実行され、公式ページはアップロード、アカウント、テレメトリーがないと述べています。** 3.11.0のアプリのコードを検索しても解析ライブラリは見つかりませんでした。新版の確認にGitHubへ接続し、必要に応じてモデルを取得します。",
          "例外は翻訳です。モデル自体で訳せない場合、[翻訳クライアント](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs)は音声ではなく字幕テキストをtranslate.googleapis.comへ送ります。コードはこれを非公式の接続先としています。機密素材では翻訳をオフにするか、端末内の2つの経路を使ってください。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはコードの確認によるもので、通信の監視ではありません。アプリにはSubSlateの案内とメール登録欄もあり、送信した場合のみGoogleフォームに届きます。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**Mac App Store版のResolveを使う。**READMEでは非対応です。",
          "**翻訳もオフラインだと思い込む。**機密の文章を訳す前に、翻訳先の雲アイコンを確認してください。",
          "**有償案件で単語アライナーを有効にする。**重みはCC BY-NC 4.0で非商用限定です。",
          "**Omni-ASRに句読点を期待する。**出力は小文字で句読点がありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルのWhisper系エンジンも使える本格的な字幕エディタ"
          },
          {
            "アプリ": "[Buzz Captions](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Whisperでオフラインの文字起こしと翻訳、字幕書き出し"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Whisper、Parakeet、Nemotronによるデスクトップ文字起こし"
          }
        ],
        note: "利用前に各アプリのプライバシー説明を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "有償の案件に使えますか。",
            a: "コードはMITです。任意のMMSアライナーは非商用で、音声モデルごとにライセンスがあるため、有効にするものを確認してください。"
          },
          {
            q: "GPUは必要ですか。",
            a: "公式ページはParakeet、Orukeet、SenseVoiceの速度例でGPU不要としています。大きいモデルはメモリと時間が増えます。"
          },
          {
            q: "どの言語を文字起こしできますか。",
            a: "READMEはMetaのOmnilingual ASRで1,600以上の言語としています。出力は小文字で句読点がありません。"
          },
          {
            q: "動画編集ソフトは必須ですか。",
            a: "いいえ。単体アプリとして使え、字幕のコピーや書き出しができます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "AutoSubsは、ローカルで字幕を作れる、開発が続く無料の選択肢で、3つの編集ソフトと直接つながります。注意点は、すべての翻訳がローカルではなく、多くの翻訳先はGoogleを経由することです。元の言語で文字起こしする人や、WhisperかCanaryで訳す人に向きます。機密映像をほかの言語にするなら、信頼できる別のツールで翻訳してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[AutoSubs公式ページ](https://tom-moroney.com/auto-subs/)、2026年12月25日確認。",
          "[README](https://github.com/tmoroney/auto-subs#readme)と[リリース3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0)、2026年12月25日確認。",
          "3.11.0の[言語ルール](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts)と[翻訳クライアント](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs)、2026年12月25日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Subtitle Editレビュー](/ja/power-local-llm/subtitle-edit-review) — ローカル文字起こし対応の字幕エディタ。",
          "[Buzz Captionsレビュー](/ja/power-local-llm/buzz-captions-review) — オフラインのWhisper文字起こし。",
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review) — デスクトップ文字起こしアプリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    title: "AutoSubs 评测：直达 Resolve 的本地字幕",
    seoTitle: "AutoSubs 评测：直达 Resolve 的本地字幕",
    intro: "AutoSubs 是 Tom Moroney 开发的免费字幕生成软件，采用 MIT 许可证，在本机转写，并可把字幕送入 DaVinci Resolve、Premiere Pro 或 After Effects。[官方页面](https://tom-moroney.com/auto-subs/)称任何内容都不离开你的电脑，但源代码显示许多翻译是例外。最新版本为 2026 年 9 月 29 日的 3.11.0，主分支最后一次提交在 2026 年 12 月 13 日。",
    metaDescription: "AutoSubs 评测：免费字幕软件，在本机转写，并把字幕送入 Resolve、Premiere Pro 和 After Effects。附哪些翻译会发送到 Google。",
    twitterDescription: "免费本地字幕直接进入 Resolve、Premiere Pro 或 After Effects。许多翻译会发送到 Google，本文说明是哪些。",
    audience: "适合想在本地制作字幕、需要知道文本何时离开电脑的剪辑师和创作者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AutoSubs 评测",
    targetKeywords: [
      "autosubs",
      "autosubs 教程",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "autosubs 下载",
      "本地字幕生成",
      "autosubs 翻译"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubs 在本机转写，并把带样式的字幕直接送入 DaVinci Resolve、Premiere Pro 或 After Effects。** **翻译则不同：在 3.11.0 版本中，多数翻译路径会把转写文本发送给 Google Translate。**",
    quickAnswerTop: {
      zh: {
        question: "AutoSubs 能否完全不外发数据？",
        answer: "就转写而言，按项目说明可以：转写在本机完成，字幕直接送入 Resolve、Premiere Pro 或 After Effects。翻译则视情况而定：只有 Whisper 译成英语、Canary 在其支持语言之间互译是在本机完成，其余使用 Google Translate。",
        bullets: [
          "免费、MIT 许可证，支持 macOS、Windows 和 Linux。",
          "3.11.0 发布于 2026 年 9 月 29 日。",
          "可单独使用，也可配合 Resolve、Premiere Pro 和 After Effects。",
          "可选的词级对齐器仅限非商业使用。"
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
        label: "安装 AutoSubs 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 AutoSubs？",
        anchor: "what-is-autosubs"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 AutoSubs",
        anchor: "setup"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "运行要求与限制",
        anchor: "requirements"
      },
      {
        label: "AutoSubs 使用哪些本地模型",
        anchor: "local-models"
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
        label: "常见错误",
        anchor: "common-mistakes"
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
        label: "资料来源",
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
            text: "AutoSubs 是一款免费桌面应用，用在本机运行的语音模型把音频或视频变成带时间轴的字幕。"
          },
          {
            type: "plain-terms",
            text: "语音转文字在你的电脑上完成，而这些文字的翻译可能经过 Google。"
          }
        ],
        items: [
          "维护情况：3.11.0（2026 年 9 月 29 日），2026 年 12 月 13 日仍有提交。",
          "模型：Whisper、Parakeet、Canary、SenseVoice、Moonshine、Cohere、GigaAM 和 Omnilingual ASR，按需下载。",
          "支持说话人标注、字幕排版，导出 SRT 或文本。",
          "源代码以 MIT 公开；模型权重各有自己的许可证。"
        ],
        callouts: [
          {
            type: "note",
            text: "本文依据官方页面和 3.11.0 版本源代码，查阅于 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测速 AutoSubs。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 AutoSubs 之前",
        content: "**如果素材涉及保密，请先检查翻译设置。**",
        items: [
          "不易第一时间看到：[代码中的语言规则](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts)规定，除 Whisper 译成英语，或 Canary 支持两种语言且指定了源语言外，翻译都交给 Google。",
          "应用的语言选择器会给使用 Google Translate 的目标语言标上云朵图标。",
          "许可：据 [README](https://github.com/tmoroney/auto-subs#readme)，可选的词级时间戳对齐器为 CC BY-NC 4.0，仅限非商业用途，默认关闭。",
          "替代方案：需要完整字幕编辑可看 [Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)，只需转写可看 [Buzz Captions](/zh/power-local-llm/buzz-captions-review) 或 [Vibe](/zh/power-local-llm/vibe-transcribe-review)。"
        ],
        note: "查阅于 2026 年 12 月 25 日。"
      },
      overview: {
        id: "what-is-autosubs",
        title: "什么是 AutoSubs？",
        content: [
          "**AutoSubs 读取音视频文件或剪辑软件的时间线，生成带逐词时间和说话人标注的字幕。** 选择模型和语言，修改后导出。",
          "据 README，它支持 Apple 芯片和 Intel Mac、Windows、Linux，并提供命令行界面。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**AutoSubs 免费下载，官方页面链接到 GitHub 上的发布文件。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "macOS",
            "说明": "Apple 芯片或 Intel 的 .pkg，或 Homebrew cask auto-subs"
          },
          {
            "项目": "Windows",
            "说明": "x86_64 的 .exe 安装程序"
          },
          {
            "项目": "Linux",
            "说明": ".deb 或 .rpm 包"
          },
          {
            "项目": "官网",
            "说明": "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            "项目": "源代码",
            "说明": "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs)，MIT"
          },
          {
            "项目": "隐私政策",
            "说明": "未找到"
          }
        ],
        note: "3.11.0 发布于 2026 年 9 月 29 日。主分支上更新的改动（含界面改版）在查阅时尚未发布。"
      },
      setup: {
        id: "setup",
        title: "如何设置 AutoSubs",
        content: [
          "**步骤顺序依据 README 的快速开始。**"
        ],
        numberedItems: [
          "从最新版本下载适合系统的安装包，macOS 也可运行 `brew install --cask auto-subs`。",
          "独立使用：打开 AutoSubs，选择音频或视频文件。",
          "选择模型和语言或翻译选项；模型按需下载。",
          "点击“Transcribe”，然后修改说话人和字幕。",
          "导出为 SRT 或文本，或复制到剪贴板。",
          "配合 DaVinci Resolve：依次打开 Workspace、Scripts、AutoSubs。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下是项目页面和 README 列出的功能。**"
        ],
        items: [
          "多个模型系列的**本机转写**。",
          "**说话人标注**，每个人可使用不同字幕样式。",
          "**剪辑软件集成**：DaVinci Resolve 中的样式文字、Premiere Pro 的字幕轨道、After Effects 的文字图层。",
          "限制每行长度和阅读速度的**字幕排版**。",
          "**作者给出的速度**：在 Apple M3 MacBook Pro 上，部分模型可在 60 秒内处理 30 分钟音频。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求与限制",
        content: [
          "**所需磁盘和内存取决于所选模型。**"
        ],
        items: [
          "README 列出的模型下载量约 60 MB 至 3.7 GB。",
          "Whisper large-v3 约需 10 GB 内存，Parakeet 约 2 GB，均为约数。",
          "不支持 Mac App Store 版 DaVinci Resolve；README 建议从 Blackmagic Design 下载。",
          "剪辑软件模式需要你本身拥有相应软件。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "AutoSubs 使用哪些本地模型",
        content: [
          "**据 [README](https://github.com/tmoroney/auto-subs#readme)，所有转写模型都在本机运行，从应用内的模型管理器下载。**"
        ],
        items: [
          "**Whisper：**80 MB 至 3.1 GB，多语言或仅英语。",
          "**Parakeet 和 Orukeet：**约 672 至 700 MB，25 种语言。",
          "**SenseVoice：**约 230 MB，中文、英语、日语、韩语和粤语。",
          "**Canary：**约 1 GB，25 种语言，自带翻译。",
          "**Moonshine、Cohere、GigaAM 和 Omni-ASR：**分别面向单一语言、14 种主要语言、俄语与中亚语言，以及 1,600 多种语言。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**在 Resolve 时间线上加字幕。**选择时间线和音频源，转写后把带样式的字幕发回 Resolve。",
          "**Premiere Pro 或 After Effects。**随附扩展导出时间线音频，并把结果作为字幕轨道或文本图层导入。",
          "**采访。**说话人标签可为每个人设置单独的字幕样式。",
          "**批量处理。**附带[命令行界面](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**语音识别在本机进行，官方页面称无上传、无账号、无遥测。** 在 3.11.0 应用代码中搜索，未发现分析统计库。应用会向 GitHub 检查新版本，并按需下载模型。",
          "翻译是例外。当模型无法自行翻译时，[翻译客户端](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs)会把字幕文本（不是音频）发送到 translate.googleapis.com，代码称其为非官方接口。处理保密素材时，请关闭翻译，或使用两种本机翻译路径之一。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上来自阅读代码，并非网络监测。应用还带有 SubSlate 的推广卡片和邮件登记框，只有提交时才会发往 Google 表单。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**使用 Mac App Store 版 Resolve。**README 称不支持。",
          "**以为翻译也是离线的。**翻译机密文本前，请查看目标语言旁的云图标。",
          "**在付费项目中启用单词对齐模型。**其权重为 CC BY-NC 4.0，仅限非商业用途。",
          "**期待 Omni-ASR 输出标点。**它的输出为小写且无标点。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "功能完整的字幕编辑器，可选本地 Whisper 系引擎"
          },
          {
            "应用": "[Buzz Captions](/zh/power-local-llm/buzz-captions-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "用 Whisper 离线转写和翻译，可导出字幕"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "用 Whisper、Parakeet、Nemotron 模型的桌面转写"
          }
        ],
        note: "使用前请阅读各应用的隐私说明。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能用于收费的客户项目吗？",
            a: "应用代码为 MIT。可选的 MMS 对齐器仅限非商业使用，各语音模型也有各自许可证，请核对启用的模型。"
          },
          {
            q: "需要 GPU 吗？",
            a: "官方页面称其 Parakeet、Orukeet、SenseVoice 的速度示例无需 GPU。大模型需要更多内存和时间。"
          },
          {
            q: "能转写哪些语言？",
            a: "README 称通过 Meta 的 Omnilingual ASR 支持 1600 多种语言，输出为小写且无标点。"
          },
          {
            q: "必须有剪辑软件吗？",
            a: "不必。它可独立运行，并能复制或导出字幕。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "AutoSubs 是一款免费且持续开发的本地字幕工具，能直接对接三款剪辑软件。要点在于：本地处理并不涵盖所有翻译，多数目标语言要经过 Google。适合按原语言转写，或用 Whisper、Canary 翻译的人；保密素材要译成其他语言时，应改用你信任的其他翻译工具。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[AutoSubs 官方页面](https://tom-moroney.com/auto-subs/)，查阅于 2026 年 12 月 25 日。",
          "[README](https://github.com/tmoroney/auto-subs#readme) 与 [3.11.0 版本](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0)，查阅于 2026 年 12 月 25 日。",
          "3.11.0 版本的[语言规则](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts)与[翻译客户端](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs)，查阅于 2026 年 12 月 25 日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Subtitle Edit 评测](/zh/power-local-llm/subtitle-edit-review) — 带本地转写的字幕编辑器。",
          "[Buzz Captions 评测](/zh/power-local-llm/buzz-captions-review) — 离线 Whisper 转写。",
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review) — 桌面转写应用。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    title: "مراجعة AutoSubs: ترجمات محلية إلى Resolve وPremiere",
    seoTitle: "مراجعة AutoSubs: ترجمات محلية إلى Resolve وPremiere",
    intro: "AutoSubs برنامج مجاني برخصة MIT لتوليد الترجمات المصاحبة من تطوير Tom Moroney، يفرّغ الكلام على حاسوبك ويمكنه إرسال النتيجة إلى DaVinci Resolve أو Premiere Pro أو After Effects. تقول [الصفحة الرسمية](https://tom-moroney.com/auto-subs/) إن لا شيء يغادر جهازك، لكن الشيفرة تُظهر استثناءً في ترجمات كثيرة. أحدث إصدار 3.11.0 بتاريخ 29 سبتمبر 2026، وآخر تعديل في الفرع الرئيسي بتاريخ 13 ديسمبر 2026.",
    metaDescription: "مراجعة AutoSubs: برنامج مجاني يفرّغ الكلام على حاسوبك ويرسل الترجمة المصاحبة إلى Resolve وPremiere Pro وAfter Effects، مع الترجمات المرسلة إلى Google.",
    twitterDescription: "ترجمات مصاحبة محلية ومجانية تصل مباشرة إلى Resolve أو Premiere Pro أو After Effects. كثير من الترجمات تمر عبر Google، وهنا التفاصيل.",
    audience: "لمحرري الفيديو وصنّاع المحتوى الذين يريدون ترجمات محلية ويحتاجون إلى معرفة متى يغادر النص الحاسوب.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة AutoSubs",
    targetKeywords: [
      "autosubs",
      "مراجعة autosubs",
      "autosubs davinci resolve",
      "autosubs premiere pro",
      "تحميل autosubs",
      "توليد ترجمة محليًا",
      "autosubs ترجمة"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**يفرّغ AutoSubs الكلام على حاسوبك ويرسل الترجمة المصاحبة المنسقة مباشرة إلى DaVinci Resolve أو Premiere Pro أو After Effects.** **أما الترجمة بين اللغات فمختلفة: في الإصدار 3.11.0 ترسل معظم مسارات الترجمة نص التفريغ إلى Google Translate.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل AutoSubs دون إرسال أي شيء؟",
        answer: "بالنسبة إلى التفريغ، نعم بحسب المشروع: يبقى على جهازك، وتذهب الترجمة المصاحبة مباشرة إلى Resolve أو Premiere Pro أو After Effects. أما الترجمة فتتوقف على الحالة: لا يترجم على الجهاز إلا Whisper إلى الإنجليزية وCanary بين لغاته المدعومة، وما عدا ذلك يستخدم Google Translate.",
        bullets: [
          "مجاني برخصة MIT لأنظمة macOS وWindows وLinux.",
          "الإصدار 3.11.0 بتاريخ 29 سبتمبر 2026.",
          "يعمل وحده أو مع Resolve وPremiere Pro وAfter Effects.",
          "أداة محاذاة الكلمات الاختيارية للاستخدام غير التجاري فقط."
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
        label: "قبل تثبيت AutoSubs",
        anchor: "before-you-install"
      },
      {
        label: "ما هو AutoSubs؟",
        anchor: "what-is-autosubs"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد AutoSubs",
        anchor: "setup"
      },
      {
        label: "أبرز الميزات",
        anchor: "key-features"
      },
      {
        label: "المتطلبات والقيود",
        anchor: "requirements"
      },
      {
        label: "النماذج المحلية التي يشغّلها AutoSubs",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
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
            text: "AutoSubs تطبيق مكتبي مجاني يحوّل الصوت أو الفيديو إلى ترجمات موقّتة بنماذج تعمل على حاسوبك."
          },
          {
            type: "plain-terms",
            text: "تحويل الكلام إلى نص يتم على جهازك، أما ترجمة ذلك النص فقد تمر عبر Google."
          }
        ],
        items: [
          "الصيانة: الإصدار 3.11.0 (29 سبتمبر 2026) وتعديل في 13 ديسمبر 2026.",
          "النماذج: Whisper وParakeet وCanary وSenseVoice وMoonshine وCohere وGigaAM وOmnilingual ASR، تُنزَّل عند الحاجة.",
          "تمييز المتحدثين وتنسيق الترجمات والتصدير بصيغة SRT أو نص.",
          "الشيفرة منشورة برخصة MIT، ولأوزان النماذج رخصها الخاصة."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المراجعة إلى الصفحة الرسمية وشيفرة الإصدار 3.11.0، وقُرئتا في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يشغّله ولم يقسه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت AutoSubs",
        content: "**إن كانت موادك سرية فتحقق أولًا من إعداد الترجمة.**",
        items: [
          "ما لا يظهر من البداية: [قواعد اللغات في الشيفرة](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) ترسل الترجمة إلى Google، إلا إذا ترجم Whisper إلى الإنجليزية أو دعم Canary اللغتين مع تحديد لغة المصدر.",
          "يميّز منتقي اللغة في التطبيق وجهات Google Translate بأيقونة سحابة.",
          "الرخصة: أداة محاذاة توقيت الكلمات الاختيارية برخصة CC BY-NC 4.0 أي غير تجارية بحسب [README](https://github.com/tmoroney/auto-subs#readme)، وهي متوقفة افتراضيًا.",
          "البدائل: [Subtitle Edit](/ar/power-local-llm/subtitle-edit-review) لتحرير كامل للترجمات، و[Buzz Captions](/ar/power-local-llm/buzz-captions-review) أو [Vibe](/ar/power-local-llm/vibe-transcribe-review) للتفريغ فقط."
        ],
        note: "قُرئ في 25 ديسمبر 2026."
      },
      overview: {
        id: "what-is-autosubs",
        title: "ما هو AutoSubs؟",
        content: [
          "**يأخذ AutoSubs ملف صوت أو فيديو أو خطًا زمنيًا من برنامج المونتاج، وينتج ترجمات بتوقيت للكلمات وتمييز للمتحدثين.** تختار النموذج واللغة ثم تصحّح وتصدّر.",
          "بحسب README يعمل على أجهزة Mac بمعالجات Apple Silicon وIntel وعلى Windows وLinux، وله واجهة سطر أوامر."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**AutoSubs مجاني، وتحيل الصفحة الرسمية إلى ملفات الإصدار على GitHub.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "macOS",
            "التفاصيل": "ملف .pkg لـ Apple Silicon أو Intel، أو cask باسم auto-subs في Homebrew"
          },
          {
            "البند": "Windows",
            "التفاصيل": "مثبّت .exe لمعمارية x86_64"
          },
          {
            "البند": "Linux",
            "التفاصيل": "حزمة .deb أو .rpm"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs)، MIT"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم توجد"
          }
        ],
        note: "الإصدار 3.11.0 بتاريخ 29 سبتمبر 2026. لم تكن تغييرات الفرع الرئيسي الأحدث، ومنها إعادة التصميم، قد صدرت وقت القراءة."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد AutoSubs",
        content: [
          "**يتبع الترتيب دليل البدء السريع في README.**"
        ],
        numberedItems: [
          "نزّل مثبّت نظامك من أحدث إصدار، أو نفّذ على macOS الأمر `brew install --cask auto-subs`.",
          "الوضع المستقل: افتح AutoSubs واختر ملف صوت أو فيديو.",
          "اختر النموذج واللغة أو خيار الترجمة؛ يُنزَّل النموذج عند الحاجة.",
          "اضغط «Transcribe» ثم عدّل المتحدثين والنصوص.",
          "صدّر بصيغة SRT أو نص، أو انسخ إلى الحافظة.",
          "مع DaVinci Resolve: افتح Workspace ثم Scripts ثم AutoSubs."
        ]
      },
      features: {
        id: "key-features",
        title: "أبرز الميزات",
        content: [
          "**هذه هي الوظائف التي تذكرها صفحة المشروع وREADME.**"
        ],
        items: [
          "**تفريغ على الجهاز** بعدة عائلات من النماذج.",
          "**تمييز المتحدثين** بحيث يكون لكل شخص نمط ترجمة.",
          "**تكامل مع المونتاج:** نص منسّق في DaVinci Resolve ومسارات ترجمة في Premiere Pro وطبقات نصية في After Effects.",
          "**تنسيق** بحدود لطول السطر وسرعة القراءة.",
          "**السرعة بحسب المطوّر:** 30 دقيقة صوت في أقل من 60 ثانية ببعض النماذج على MacBook Pro بمعالج M3."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات والقيود",
        content: [
          "**تعتمد مساحة التخزين والذاكرة على النموذج الذي تختاره.**"
        ],
        items: [
          "يذكر README تنزيلات نماذج من نحو 60 MB إلى 3.7 GB.",
          "ويقدّر الذاكرة بنحو 10 GB لنموذج Whisper large-v3 ونحو 2 GB لنموذج Parakeet.",
          "إصدار DaVinci Resolve من Mac App Store غير مدعوم، ويحيل README إلى تنزيله من Blackmagic Design.",
          "أوضاع المونتاج تتطلب امتلاكك البرنامج المعني."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية التي يشغّلها AutoSubs",
        content: [
          "**بحسب [README](https://github.com/tmoroney/auto-subs#readme) تعمل كل نماذج التفريغ على جهازك وتُنزَّل من مدير النماذج داخل البرنامج.**"
        ],
        items: [
          "**Whisper:** من 80 MB إلى 3.1 GB، متعدد اللغات أو للإنجليزية فقط.",
          "**Parakeet وOrukeet:** نحو 672 إلى 700 MB، و25 لغة.",
          "**SenseVoice:** نحو 230 MB، للصينية والإنجليزية واليابانية والكورية والكانتونية.",
          "**Canary:** نحو 1 GB، و25 لغة، مع ترجمة مدمجة.",
          "**Moonshine وCohere وGigaAM وOmni-ASR:** للغة بعينها، ولـ14 لغة رئيسية، وللروسية ولغات آسيا الوسطى، ولأكثر من 1600 لغة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**ترجمة على الخط الزمني في Resolve.** اختر الخط الزمني ومصدر الصوت، ثم فرّغ وأعد النصوص المنسقة إلى Resolve.",
          "**Premiere Pro أو After Effects.** تصدّر الإضافة المرفقة صوت الخط الزمني وتستورد النتيجة مسارات ترجمة أو طبقات نص.",
          "**المقابلات.** تتيح تسميات المتحدثين نمطًا خاصًا لكل شخص.",
          "**العمل على دفعات.** تتوفر [واجهة سطر أوامر](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**يتم التعرّف على الكلام على جهازك، وتقول الصفحة الرسمية إنه لا رفع ولا حساب ولا قياس استخدام.** لم يُظهر البحث في شيفرة التطبيق 3.11.0 أي مكتبة تحليلات. يتحقق التطبيق من الإصدارات الجديدة عبر GitHub وينزّل النماذج عند الحاجة.",
          "الاستثناء هو الترجمة. حين لا يستطيع النموذج الترجمة بنفسه يرسل [عميل الترجمة](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) نص الترجمات لا الصوت إلى translate.googleapis.com، وهي واجهة تصفها الشيفرة بأنها غير رسمية. مع المواد السرية أبقِ الترجمة متوقفة أو استخدم أحد المسارين المحليين."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا مستخلص من قراءة الشيفرة لا من مراقبة الشبكة. يتضمن التطبيق أيضًا بطاقة ترويجية لـ SubSlate مع تسجيل بالبريد لا يصل إلى نموذج Google إلا إذا أرسلته."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام Resolve من Mac App Store.** يذكر README أنه غير مدعوم.",
          "**الظن بأن الترجمة تعمل دون اتصال.** افحص أيقونة السحابة بجانب اللغة الهدف قبل ترجمة نص سري.",
          "**تفعيل محاذي الكلمات في عمل مدفوع.** أوزانه برخصة CC BY-NC 4.0 للاستخدام غير التجاري.",
          "**انتظار علامات ترقيم من Omni-ASR.** مخرجاته بأحرف صغيرة دون ترقيم."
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
            "التطبيق": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرّر ترجمات كامل بمحرّكات Whisper محلية اختيارية"
          },
          {
            "التطبيق": "[Buzz Captions](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ وترجمة دون اتصال باستخدام Whisper مع تصدير الترجمات"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ مكتبي بنماذج Whisper وParakeet وNemotron"
          }
        ],
        note: "راجع خصوصية كل تطبيق قبل استخدامه."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أستخدم AutoSubs في أعمال مدفوعة للعملاء؟",
            a: "الشيفرة برخصة MIT. أداة MMS الاختيارية غير تجارية ولكل نموذج صوتي رخصته، فراجع ما تفعّله."
          },
          {
            q: "هل يحتاج إلى GPU؟",
            a: "تقول الصفحة الرسمية إن مثال السرعة مع Parakeet وOrukeet وSenseVoice لا يتطلب GPU. النماذج الأكبر تحتاج ذاكرة ووقتًا أكثر."
          },
          {
            q: "ما اللغات التي يفرّغها؟",
            a: "يذكر README أكثر من 1600 لغة عبر نموذج Omnilingual ASR من Meta، ومخرجاته بلا علامات ترقيم."
          },
          {
            q: "هل أحتاج إلى برنامج مونتاج؟",
            a: "لا. يعمل تطبيقًا مستقلًا ويمكنه نسخ الترجمات أو تصديرها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "AutoSubs وسيلة مجانية ومستمرة التطوير لإنشاء الترجمات محليًا مع ربط مباشر بثلاثة برامج مونتاج. أهم ما يجب معرفته أن المعالجة المحلية لا تشمل كل ترجمة، فمعظم اللغات الهدف تمر عبر Google. يناسب من يفرّغ باللغة الأصلية أو يترجم بـ Whisper أو Canary، أما المواد السرية بلغات أخرى فترجمها بأداة منفصلة تثق بها."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة AutoSubs الرسمية](https://tom-moroney.com/auto-subs/)، قُرئت في 25 ديسمبر 2026.",
          "[README](https://github.com/tmoroney/auto-subs#readme) و[الإصدار 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0)، قُرئا في 25 ديسمبر 2026.",
          "[قواعد اللغات](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts) و[عميل الترجمة](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs) في الإصدار 3.11.0، قُرئا في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Subtitle Edit](/ar/power-local-llm/subtitle-edit-review) — محرّر ترجمات بتفريغ محلي.",
          "[مراجعة Buzz Captions](/ar/power-local-llm/buzz-captions-review) — تفريغ Whisper دون اتصال.",
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review) — تطبيق تفريغ مكتبي.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    title: "AutoSubs 리뷰: Resolve·Premiere용 로컬 자막",
    seoTitle: "AutoSubs 리뷰: Resolve·Premiere용 로컬 자막",
    intro: "AutoSubs는 Tom Moroney가 만든 MIT 라이선스의 무료 자막 생성기로, 내 컴퓨터에서 받아쓰기하고 DaVinci Resolve, Premiere Pro, After Effects로 자막을 보낼 수 있습니다. [공식 페이지](https://tom-moroney.com/auto-subs/)는 아무것도 기기를 벗어나지 않는다고 설명하지만, 소스 코드를 보면 많은 번역은 예외입니다. 최신 버전은 2026년 9월 29일의 3.11.0이며 메인 브랜치의 마지막 커밋은 2026년 12월 13일입니다.",
    metaDescription: "AutoSubs 리뷰: 내 컴퓨터에서 받아쓰고 Resolve, Premiere Pro, After Effects로 자막을 보내는 무료 앱. Google로 가는 번역도 정리합니다.",
    twitterDescription: "무료 로컬 자막을 Resolve, Premiere Pro, After Effects로 바로 보냅니다. 많은 번역은 Google로 전송되며 어떤 경우인지 설명합니다.",
    audience: "로컬에서 자막을 만들고 싶고 텍스트가 언제 컴퓨터를 벗어나는지 알아야 하는 편집자와 제작자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AutoSubs 리뷰",
    targetKeywords: [
      "autosubs",
      "autosubs 사용법",
      "autosubs 다빈치 리졸브",
      "autosubs premiere pro",
      "autosubs 다운로드",
      "로컬 자막 생성",
      "autosubs 번역"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet",
      "Canary",
      "SenseVoice",
      "Moonshine"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**AutoSubs는 내 컴퓨터에서 받아쓰기하고 스타일이 적용된 자막을 DaVinci Resolve, Premiere Pro, After Effects로 바로 보냅니다.** **번역은 다릅니다. 3.11.0에서는 대부분의 번역 경로가 받아쓴 텍스트를 Google Translate로 보냅니다.**",
    quickAnswerTop: {
      ko: {
        question: "AutoSubs는 아무것도 보내지 않고 쓸 수 있습니까?",
        answer: "받아쓰기는 프로젝트 설명상 그렇습니다. 기기에서 처리되며 자막은 Resolve, Premiere Pro, After Effects로 바로 보냅니다. 번역은 경우에 따라 다릅니다. Whisper의 영어 번역과 Canary의 지원 언어 간 번역만 기기에서 처리되고 나머지는 Google Translate를 씁니다.",
        bullets: [
          "무료, MIT 라이선스, macOS·Windows·Linux 지원.",
          "3.11.0, 2026년 9월 29일 출시.",
          "단독 사용 또는 Resolve, Premiere Pro, After Effects 연동.",
          "선택형 단어 정렬 모델은 비상업적 용도만 허용됩니다."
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
        label: "AutoSubs 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "AutoSubs란?",
        anchor: "what-is-autosubs"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "AutoSubs 설정 방법",
        anchor: "setup"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "요구 사항과 제한",
        anchor: "requirements"
      },
      {
        label: "AutoSubs가 실행하는 로컬 모델",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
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
        label: "총평",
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
            text: "AutoSubs는 내 컴퓨터에서 실행되는 음성 모델로 오디오나 영상을 시간 정보가 있는 자막으로 바꾸는 무료 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "음성을 글로 바꾸는 일은 내 컴퓨터에서 하고, 그 글의 번역은 Google을 거칠 수 있습니다."
          }
        ],
        items: [
          "유지 관리: 3.11.0(2026년 9월 29일), 2026년 12월 13일 커밋.",
          "모델: Whisper, Parakeet, Canary, SenseVoice, Moonshine, Cohere, GigaAM, Omnilingual ASR을 필요할 때 내려받습니다.",
          "화자 표시, 자막 서식, SRT 또는 텍스트 내보내기.",
          "소스 코드는 MIT로 공개되며 모델 가중치에는 각자의 라이선스가 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 글은 2026년 12월 25일에 확인한 공식 페이지와 3.11.0 소스 코드를 바탕으로 합니다. PromptQuorum은 AutoSubs를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "AutoSubs 설치 전 확인",
        content: "**기밀 영상이라면 먼저 번역 설정을 확인하십시오.**",
        items: [
          "처음에 잘 드러나지 않는 점: [코드의 언어 규칙](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts)에 따르면 Whisper가 영어로 번역하거나, Canary가 두 언어를 지원하고 원본 언어를 지정한 경우가 아니면 번역은 Google로 갑니다.",
          "앱의 언어 선택기는 Google Translate 대상 언어에 구름 아이콘을 표시합니다.",
          "라이선스: [README](https://github.com/tmoroney/auto-subs#readme)에 따르면 선택형 단어 타임스탬프 정렬 모델은 CC BY-NC 4.0(비상업용)이며 기본적으로 꺼져 있습니다.",
          "대안: 자막을 본격 편집하려면 [Subtitle Edit](/ko/power-local-llm/subtitle-edit-review), 받아쓰기만 필요하면 [Buzz Captions](/ko/power-local-llm/buzz-captions-review)나 [Vibe](/ko/power-local-llm/vibe-transcribe-review).",
          "한국어 사용자: README에는 한국어용 Moonshine tiny(약 120 MB)와 한중일에 맞는 SenseVoice가 있습니다."
        ],
        note: "2026년 12월 25일 확인."
      },
      overview: {
        id: "what-is-autosubs",
        title: "AutoSubs란?",
        content: [
          "**AutoSubs는 오디오·영상 파일이나 편집 프로그램의 타임라인에서 단어별 시간과 화자가 표시된 자막을 만듭니다.** 모델과 언어를 고르고 수정한 뒤 내보냅니다.",
          "README에 따르면 Apple Silicon과 Intel Mac, Windows, Linux에서 동작하며 명령줄 인터페이스가 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**AutoSubs는 무료이며 공식 페이지가 GitHub 릴리스 파일로 연결합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "macOS",
            "내용": "Apple Silicon 또는 Intel용 .pkg, 또는 Homebrew cask auto-subs"
          },
          {
            "항목": "Windows",
            "내용": "x86_64 .exe 설치 파일"
          },
          {
            "항목": "Linux",
            "내용": ".deb 또는 .rpm 패키지"
          },
          {
            "항목": "웹사이트",
            "내용": "[tom-moroney.com/auto-subs](https://tom-moroney.com/auto-subs/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "찾지 못함"
          }
        ],
        note: "3.11.0은 2026년 9월 29일 출시입니다. 디자인 개편을 포함한 메인 브랜치의 새 변경은 확인 시점에 아직 출시되지 않았습니다."
      },
      setup: {
        id: "setup",
        title: "AutoSubs 설정 방법",
        content: [
          "**순서는 README의 빠른 시작을 따릅니다.**"
        ],
        numberedItems: [
          "최신 릴리스에서 운영체제에 맞는 설치 파일을 받습니다. macOS에서는 `brew install --cask auto-subs`도 됩니다.",
          "단독 사용: AutoSubs를 열고 오디오 또는 동영상 파일을 선택합니다.",
          "모델과 언어 또는 번역 옵션을 고릅니다. 모델은 필요할 때 내려받습니다.",
          "「Transcribe」를 누른 뒤 화자와 자막을 수정합니다.",
          "SRT나 텍스트로 내보내거나 클립보드에 복사합니다.",
          "DaVinci Resolve에서는 Workspace, Scripts, AutoSubs 순서로 엽니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**프로젝트 페이지와 README에 나온 기능입니다.**"
        ],
        items: [
          "여러 모델 계열을 이용한 **기기 내 받아쓰기**.",
          "**화자 표시**로 사람마다 다른 자막 스타일 지정.",
          "**편집 프로그램 연동:** DaVinci Resolve의 스타일 텍스트, Premiere Pro의 캡션 트랙, After Effects의 텍스트 레이어.",
          "줄 길이와 읽기 속도 제한을 적용한 **자막 서식**.",
          "**개발자가 밝힌 속도:** Apple M3 MacBook Pro에서 일부 모델은 30분 오디오를 60초 이내에 처리."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항과 제한",
        content: [
          "**필요한 디스크와 메모리는 선택한 모델에 따라 다릅니다.**"
        ],
        items: [
          "README에 따르면 모델 다운로드는 약 60 MB에서 3.7 GB입니다.",
          "메모리는 Whisper large-v3 약 10 GB, Parakeet 약 2 GB로 안내합니다.",
          "Mac App Store판 DaVinci Resolve는 지원하지 않으며 README는 Blackmagic Design 다운로드를 안내합니다.",
          "편집 프로그램 모드는 해당 프로그램이 있어야 합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "AutoSubs가 실행하는 로컬 모델",
        content: [
          "**[README](https://github.com/tmoroney/auto-subs#readme)에 따르면 모든 받아쓰기 모델은 기기에서 실행되며 앱의 모델 관리자에서 내려받습니다.**"
        ],
        items: [
          "**Whisper:** 80 MB~3.1 GB, 다국어 또는 영어 전용.",
          "**Parakeet·Orukeet:** 약 672~700 MB, 25개 언어.",
          "**SenseVoice:** 약 230 MB, 중국어, 영어, 일본어, 한국어, 광둥어.",
          "**Canary:** 약 1 GB, 25개 언어, 자체 번역 지원.",
          "**Moonshine·Cohere·GigaAM·Omni-ASR:** 특정 언어, 주요 14개 언어, 러시아어와 중앙아시아 언어, 1,600개 이상의 언어용입니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**Resolve 타임라인 자막.** 타임라인과 오디오를 선택해 받아쓴 뒤 스타일 자막을 Resolve로 보냅니다.",
          "**Premiere Pro·After Effects.** 포함된 확장 기능이 타임라인 오디오를 내보내고 결과를 캡션 트랙이나 텍스트 레이어로 가져옵니다.",
          "**인터뷰.** 화자 표시로 사람마다 다른 자막 스타일을 줄 수 있습니다.",
          "**일괄 작업.** [명령줄 인터페이스](https://github.com/tmoroney/auto-subs/blob/main/CLI.md)가 포함됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**음성 인식은 내 컴퓨터에서 실행되며, 공식 페이지는 업로드·계정·원격 수집이 없다고 밝힙니다.** 3.11.0 앱 코드를 검색했을 때 분석 라이브러리는 없었습니다. 앱은 GitHub에서 새 버전을 확인하고 필요할 때 모델을 내려받습니다.",
          "예외는 번역입니다. 모델이 직접 번역하지 못하면 [번역 클라이언트](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs)가 음성이 아닌 자막 텍스트를 translate.googleapis.com으로 보냅니다. 코드는 이를 비공식 접점이라고 적고 있습니다. 기밀 자료라면 번역을 끄거나 기기 내 두 경로 중 하나를 쓰십시오."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 코드를 읽은 결과이며 네트워크를 감시한 것은 아닙니다. 앱에는 SubSlate 홍보 카드와 이메일 등록란도 있으며, 제출할 때만 Google 양식으로 전송됩니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**Mac App Store판 Resolve 사용.** README는 지원하지 않는다고 밝힙니다.",
          "**번역도 오프라인이라고 생각하기.** 기밀 텍스트를 번역하기 전에 대상 언어의 구름 아이콘을 확인하십시오.",
          "**유료 작업에 단어 정렬 모델 켜기.** 가중치는 CC BY-NC 4.0으로 비상업용입니다.",
          "**Omni-ASR에 문장부호 기대하기.** 출력은 문장부호 없는 소문자입니다."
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
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "선택형 로컬 Whisper 계열 엔진을 갖춘 본격 자막 편집기"
          },
          {
            "앱": "[Buzz Captions](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Whisper로 오프라인 받아쓰기와 번역, 자막 내보내기"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Whisper, Parakeet, Nemotron 모델의 데스크톱 받아쓰기"
          }
        ],
        note: "사용 전에 각 앱의 개인정보 설명을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "유료 고객 작업에 써도 됩니까?",
            a: "코드는 MIT입니다. 선택형 MMS 정렬 모델은 비상업용이고 음성 모델마다 라이선스가 있으므로 켜는 항목을 확인하십시오."
          },
          {
            q: "GPU가 필요합니까?",
            a: "공식 페이지는 Parakeet, Orukeet, SenseVoice 속도 예시에 GPU가 필요 없다고 합니다. 큰 모델은 메모리와 시간이 더 듭니다."
          },
          {
            q: "어떤 언어를 받아쓸 수 있습니까?",
            a: "README는 Meta의 Omnilingual ASR로 1,600개 이상 언어를 지원하며 출력은 소문자에 문장 부호가 없다고 밝힙니다."
          },
          {
            q: "영상 편집 프로그램이 꼭 필요합니까?",
            a: "아닙니다. 단독 앱으로 동작하며 자막을 복사하거나 내보낼 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "AutoSubs는 로컬에서 자막을 만드는 무료 도구로 개발이 계속되고 있으며 세 가지 편집 프로그램과 바로 연결됩니다. 핵심은 모든 번역이 로컬은 아니며 대부분의 대상 언어가 Google을 거친다는 점입니다. 원본 언어로 받아쓰거나 Whisper, Canary로 번역하는 분께 맞고, 기밀 영상을 다른 언어로 옮길 때는 신뢰하는 별도 도구를 쓰십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[AutoSubs 공식 페이지](https://tom-moroney.com/auto-subs/), 2026년 12월 25일 확인.",
          "[README](https://github.com/tmoroney/auto-subs#readme)와 [릴리스 3.11.0](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0), 2026년 12월 25일 확인.",
          "3.11.0의 [언어 규칙](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts)과 [번역 클라이언트](https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs), 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Subtitle Edit 리뷰](/ko/power-local-llm/subtitle-edit-review) — 로컬 받아쓰기를 지원하는 자막 편집기.",
          "[Buzz Captions 리뷰](/ko/power-local-llm/buzz-captions-review) — 오프라인 Whisper 받아쓰기.",
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 데스크톱 받아쓰기 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
