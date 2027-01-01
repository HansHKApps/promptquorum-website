// NeuralNote Review (audio-to-MIDI plugin and standalone app by Damien Ronssin, Apache-2.0)
// Slug: neuralnote-review
// Companion to: ultimate-vocal-remover-review, remiqora-review, neural-amp-modeler-review
// Sources (all read 2026-12-25, no hands-on testing): neuralnote.co (no robots.txt), github.com/DamRsn/NeuralNote (README, LICENSE,
// releases, commits, PR #291, issues, v2.2.1 source), huggingface.co/DamRsn/muscriptor-gguf (card, NOTICE.md), MuScriptor model card.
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
    originalSource: "https://neuralnote.co/",
    nugget: {
      angle: "transcribes full mixes into instrument-sorted MIDI locally",
      fact: "NeuralNote transcribes full mixes, not just one instrument at a time, into notes grouped by instrument, with transcription running on the user’s own machine (README).",
      sourceUrl: "https://github.com/DamRsn/NeuralNote#readme",
      readDate: "2027-01-01"
    },
    title: "NeuralNote Review: Free Local Audio-to-MIDI for Full Mixes",
    seoTitle: "NeuralNote Review: Free Local Audio-to-MIDI for Full Mixes",
    intro: "NeuralNote is a free plug-in (VST3, AU) and standalone app by Damien Ronssin that turns recordings, full mixes included, into MIDI notes on your own computer. Its code is Apache-2.0, and the [README](https://github.com/DamRsn/NeuralNote#readme) says the MuScriptor model may only be used non-commercially. The latest release is 2.2.1 of 29 November 2026, and the main branch had a commit on 30 December 2026.",
    metaDescription: "NeuralNote review: free local audio-to-MIDI plug-in that sorts full mixes by instrument. Setup, model sizes, model licence and requirements.",
    twitterDescription: "NeuralNote review: turn full mixes into MIDI sorted by instrument, on your computer. Setup, models and licence.",
    audience: "Musicians and producers who want MIDI from recordings without uploading audio, and need to know the licence limit.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NeuralNote review",
    targetKeywords: [
      "neuralnote review",
      "neuralnote",
      "audio to midi plugin",
      "neuralnote vst3",
      "neuralnote download",
      "audio to midi free",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**NeuralNote turns full mixes into MIDI notes grouped by instrument, on your own computer, according to its [README](https://github.com/DamRsn/NeuralNote#readme).** **The Apache-2.0 licence covers the program code; the MuScriptor weights are CC BY-NC 4.0, for non-commercial use.**",
    quickAnswerTop: {
      en: {
        question: "Can I use NeuralNote for commercial music work?",
        answer: "The project says the MuScriptor model weights may only be used non-commercially. Within that limit, NeuralNote turns full mixes into MIDI sorted by instrument on your own computer. Ask the rights holders if your use may be commercial.",
        bullets: [
          "Free plug-in (VST3, AU) and standalone app.",
          "Release 2.2.1, dated 29 November 2026.",
          "Model download from about 210 MB to 2.7 GB.",
          "Audio stays on your computer, per the project."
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
        label: "Before You Install NeuralNote",
        anchor: "before-you-install"
      },
      {
        label: "What Is NeuralNote?",
        anchor: "what-is-neuralnote"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up NeuralNote",
        anchor: "setup"
      },
      {
        label: "Features the Sources Describe",
        anchor: "key-features"
      },
      {
        label: "Requirements and Limits",
        anchor: "requirements"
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
            text: "NeuralNote is a free audio plug-in and app that transcribes recordings, including full mixes, into MIDI notes sorted by instrument."
          },
          {
            type: "plain-terms",
            text: "You give it a recording and it writes down the notes for you as MIDI, on your own machine."
          }
        ],
        items: [
          "Maintenance: release 2.2.1 (29 November 2026) and a commit on 30 December 2026.",
          "Model: MuScriptor from Kyutai and Mirelo in three sizes, downloaded from inside the app.",
          "Formats: VST3, AU and standalone; MIDI drag-and-drop or file export.",
          "Licences: code Apache-2.0; model weights CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested NeuralNote. This review rests on the official site, repository and model pages."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install NeuralNote",
        content: "**Check two things first: what you want to do with the MIDI, and which Mac you have.**",
        items: [
          "Licence: the model weights are CC BY-NC 4.0, so non-commercial only, per the [README](https://github.com/DamRsn/NeuralNote#readme).",
          "The original model makers also add conditions of use, including that you need the rights to the music you transcribe. The [download NeuralNote uses](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) quotes them for information and states it grants the files under CC BY-NC 4.0 alone.",
          "Intel Macs: a [change merged on 25 December 2026](https://github.com/DamRsn/NeuralNote/pull/291) says GPU transcription gives wrong notes there. It was not in release 2.2.1, so select the CPU under Settings, Compute device.",
          "The Windows installer is not code signed, so Windows may warn you on first run.",
          "Alternatives: [Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) splits a mix into stems first; it does not produce MIDI."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "What Is NeuralNote?",
        content: [
          "**NeuralNote takes recorded audio, from a file, an input or a DAW track, and produces MIDI notes grouped by instrument.** You pick the instruments or let it detect them, then play back, mix and export.",
          "Version 2 replaced Spotify’s Basic Pitch with MuScriptor. Release 2.2.1 does not estimate velocity, tempo, time signature or key, and does not transcribe live input in real time. A [change merged on 30 December 2026](https://github.com/DamRsn/NeuralNote/pull/297) adds velocity estimates on the main branch, not yet in a release."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**NeuralNote is free to download from the official site, which links the GitHub release files.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "macOS 11 or later",
            Details: ".pkg for Apple Silicon or Intel: standalone, VST3, AU"
          },
          {
            Item: "Windows x64",
            Details: ".exe installer: standalone and VST3"
          },
          {
            Item: "Linux x64",
            Details: ".tar.gz with install.sh; glibc 2.35 or later"
          },
          {
            Item: "Website",
            Details: "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            Item: "Source code",
            Details: "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            Item: "Model files",
            Details: "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            Item: "Privacy policy",
            Details: "None found"
          }
        ],
        note: "Release 2.2.1 of 29 November 2026. Changes on the main branch after it were not in a release when this was read."
      },
      setup: {
        id: "setup",
        title: "How to Set Up NeuralNote",
        content: [
          "**The order follows the README.**"
        ],
        numberedItems: [
          "Download the installer for your system from [neuralnote.co](https://neuralnote.co/) and install it; on Linux run `./install.sh`.",
          "Open NeuralNote and download a model from inside the app.",
          "Record audio from an input or DAW track, or drop a file (.wav, .aiff, .flac, .mp3, .ogg; .m4a on macOS).",
          "Select the instruments or choose Automatic, then click Transcribe.",
          "Play back the result, then drag the MIDI onto a track or save the file."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**From the project’s site and README.**"
        ],
        items: [
          "**Multi-instrument transcription** with 35 instrument groups.",
          "**Piano roll and built-in synth** to check notes against the original recording.",
          "**DAW workflow:** drag MIDI out, one track per instrument, or save a file.",
          "**GPU or CPU:** Metal on macOS, Vulkan on Windows and Linux, or the processor.",
          "**Pause and resume** a transcription, also after reopening the session."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements and Limits",
        content: [
          "**The model is not included and must be downloaded once.**"
        ],
        items: [
          "Downloads are about 210 MB (small), 620 MB (medium) or 2.7 GB (large).",
          "The maker measured about 3.5 times real time for the small model on an Apple M1 Pro GPU and about 0.5 times for the large one.",
          "A GPU is strongly recommended for medium and large; the large model is not recommended on CPU.",
          "The maker says only a few machines and GPUs have been tested, and open issues report GPU crashes on some cards."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Transcription runs locally with MuScriptor, in small, medium or large.**"
        ],
        items: [
          "Switch, download and open models with the Model button.",
          "Models folder: `~/Library/NeuralNote/models` (macOS), `%APPDATA%\\NeuralNote\\models` (Windows), `~/.config/NeuralNote/models` (Linux).",
          "The [README](https://github.com/DamRsn/NeuralNote#readme) of the main branch also describes a second model, Dettato (74 MB, Apache-2.0 weights); the 2.2.1 release notes do not mention it."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Learn a part by ear.** Drop in a song, then solo one instrument in the built-in synth.",
          "**Rebuild an arrangement in a DAW.** Drag the MIDI out, one track per instrument.",
          "**Check accuracy.** Blend the source audio with the synthesized notes and compare.",
          "**Long files.** Pause a transcription and resume it, also after reopening the session."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using the GPU on an Intel Mac with 2.2.1.** Select the CPU; see above.",
          "**Renaming model files.** NeuralNote only picks up files whose name and size match its downloads.",
          "**Leaving instruments on Automatic when you know them.** The README says naming the right ones tends to give better results.",
          "**Assuming every GPU works.** A user reports crashes on an RTX 5090 that continued with 2.2.0 ([issue 247](https://github.com/DamRsn/NeuralNote/issues/247)); if that happens, try CPU under Settings, Compute device."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the project, transcription runs on your machine and your audio never leaves it.** The app goes online to download models and to check for updates; a search of the 2.2.1 source found the update check against GitHub and no analytics library.",
          "The site also links a hosted demo of the model by Kyutai. That demo runs on their servers, so it is not the same as the local app."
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
            App: "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Stem separation; no MIDI output"
          },
          {
            App: "[Remiqora](/power-local-llm/remiqora-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local music studio with stems and a multitrack editor"
          },
          {
            App: "[Neural Amp Modeler](/power-local-llm/neural-amp-modeler-review)",
            Platforms: "macOS, Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Amp and pedal modelling plug-in; a different job"
          }
        ],
        note: "These are related audio tools, not direct audio-to-MIDI replacements."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is NeuralNote free?",
            a: "Yes, the program is free. The model weights it needs are free for non-commercial use under CC BY-NC 4.0."
          },
          {
            q: "Does it work in my DAW?",
            a: "It comes as VST3 on macOS, Windows and Linux, as AU on macOS, and as a standalone app."
          },
          {
            q: "Does it detect tempo or velocity?",
            a: "Not in release 2.2.1: the project says the model predicts note start, end, pitch and instrument. Velocity estimates were merged on the main branch on 30 December 2026."
          },
          {
            q: "Are older versions different?",
            a: "Version 1 used Spotify’s Basic Pitch for one instrument at a time. Its releases are still on GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NeuralNote is a free, actively developed way to get multi-instrument MIDI from a recording without uploading it. The limit that matters is the model licence: it suits hobby, study and other non-commercial work, and commercial users should clear the terms first. Intel Mac owners should use the CPU until a fixed release appears."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[NeuralNote website](https://neuralnote.co/), read 25 December 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [release 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) and [change for Intel Macs](https://github.com/DamRsn/NeuralNote/pull/291), read 25 December 2026.",
          "[Model files](https://huggingface.co/DamRsn/muscriptor-gguf) and [attribution and conditions](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), read 25 December 2026.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review) — stem separation on your computer.",
          "[Remiqora Review](/power-local-llm/remiqora-review) — local music studio.",
          "[Neural Amp Modeler Review](/power-local-llm/neural-amp-modeler-review) — amp modelling plug-in.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "NeuralNote Review: Free Local Audio-to-MIDI for Full Mixes",
      description: "NeuralNote review: free local audio-to-MIDI plug-in that sorts full mixes by instrument. Setup, model sizes, model licence and requirements.",
      url: "https://www.promptquorum.com/power-local-llm/neuralnote-review",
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
        audienceType: "Musicians and producers who need MIDI from audio"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "NeuralNote"
        },
        {
          "@type": "Thing",
          name: "Music transcription"
        },
        {
          "@type": "Thing",
          name: "MIDI"
        },
        {
          "@type": "Thing",
          name: "Audio plug-in"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/neuralnote-review"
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
          name: "NeuralNote Review",
          item: "https://www.promptquorum.com/power-local-llm/neuralnote-review"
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
    title: "NeuralNote Review: Lokales Audio-zu-MIDI für ganze Mixe",
    seoTitle: "NeuralNote Review: Lokales Audio-zu-MIDI für ganze Mixe",
    intro: "NeuralNote ist ein kostenloses Plug-in (VST3, AU) und eine eigenständige App von Damien Ronssin, die Aufnahmen samt ganzer Mixe auf Ihrem Rechner in MIDI-Noten verwandelt. Der Code steht unter Apache-2.0, und laut [README](https://github.com/DamRsn/NeuralNote#readme) darf das MuScriptor-Modell nur nicht kommerziell genutzt werden. Das neueste Release ist 2.2.1 vom 29. November 2026, im Hauptzweig gab es am 30. Dezember 2026 einen Commit.",
    metaDescription: "NeuralNote Review: kostenloses lokales Audio-zu-MIDI-Plug-in, das ganze Mixe nach Instrumenten sortiert. Einrichtung, Modelle, Lizenz, Anforderungen.",
    twitterDescription: "NeuralNote Review: ganze Mixe nach Instrumenten in MIDI verwandeln, auf dem eigenen Rechner. Einrichtung, Modelle und Lizenz.",
    audience: "Für Musikerinnen, Musiker und Produzenten, die MIDI ohne Upload wollen und die Lizenzgrenze kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NeuralNote Review",
    targetKeywords: [
      "neuralnote review",
      "neuralnote deutsch",
      "audio zu midi plugin",
      "neuralnote vst3",
      "neuralnote download",
      "audio in midi umwandeln kostenlos",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**NeuralNote verwandelt laut [README](https://github.com/DamRsn/NeuralNote#readme) ganze Mixe auf dem eigenen Rechner in nach Instrumenten gruppierte MIDI-Noten.** **Apache-2.0 gilt für den Programmcode; die MuScriptor-Gewichte stehen unter CC BY-NC 4.0, also für nicht kommerzielle Nutzung.**",
    quickAnswerTop: {
      de: {
        question: "Darf ich NeuralNote für kommerzielle Musikarbeit nutzen?",
        answer: "Laut Projekt dürfen die MuScriptor-Gewichte nur nicht kommerziell verwendet werden. Innerhalb dieser Grenze verwandelt NeuralNote ganze Mixe auf Ihrem Rechner in nach Instrumenten sortiertes MIDI. Klären Sie kommerzielle Fälle mit den Rechteinhabern.",
        bullets: [
          "Kostenloses Plug-in (VST3, AU) und eigenständige App.",
          "Release 2.2.1 vom 29. November 2026.",
          "Modell-Download etwa 210 MB bis 2,7 GB.",
          "Das Audio bleibt laut Projekt auf Ihrem Rechner."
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
        label: "Vor der Installation von NeuralNote",
        anchor: "before-you-install"
      },
      {
        label: "Was ist NeuralNote?",
        anchor: "what-is-neuralnote"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "NeuralNote einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen laut den Quellen",
        anchor: "key-features"
      },
      {
        label: "Voraussetzungen und Grenzen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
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
            text: "NeuralNote ist ein kostenloses Audio-Plug-in und Programm, das Aufnahmen, auch komplette Mixe, in nach Instrumenten sortierte MIDI-Noten überträgt."
          },
          {
            type: "plain-terms",
            text: "Sie geben eine Aufnahme hinein und erhalten die Noten als MIDI, auf Ihrem eigenen Gerät."
          }
        ],
        items: [
          "Pflege: Release 2.2.1 (29. November 2026) und ein Commit vom 30. Dezember 2026.",
          "Modell: MuScriptor von Kyutai und Mirelo in drei Größen, Download aus der App.",
          "Formate: VST3, AU und eigenständige App; MIDI per Ziehen oder als Datei.",
          "Lizenzen: Code Apache-2.0; Modellgewichte CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat NeuralNote nicht praktisch getestet. Diese Rezension stützt sich auf Website, Repository und Modellseiten."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von NeuralNote",
        content: "**Klären Sie zwei Dinge: wofür Sie das MIDI brauchen und welchen Mac Sie haben.**",
        items: [
          "Lizenz: Die Modellgewichte stehen laut [README](https://github.com/DamRsn/NeuralNote#readme) unter CC BY-NC 4.0, also nur nicht kommerziell.",
          "Die ursprünglichen Modellanbieter ergänzen Nutzungsbedingungen, unter anderem, dass Sie die Rechte an der transkribierten Musik brauchen. Der [von NeuralNote genutzte Download](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) zitiert sie zur Information und nennt CC BY-NC 4.0 als einzige Lizenz der Dateien.",
          "Intel-Macs: Eine [am 25. Dezember 2026 übernommene Änderung](https://github.com/DamRsn/NeuralNote/pull/291) sagt, dass die GPU-Transkription dort falsche Noten liefert. In Release 2.2.1 fehlt sie; wählen Sie unter Settings, Compute device die CPU.",
          "Der Windows-Installer ist nicht signiert; Windows kann beim ersten Start warnen.",
          "Alternative: [Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) trennt einen Mix vorher in Spuren, erzeugt aber kein MIDI."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "Was ist NeuralNote?",
        content: [
          "**NeuralNote nimmt aufgenommenes Audio aus Datei, Eingang oder DAW-Spur und erzeugt MIDI-Noten nach Instrumenten.** Sie wählen Instrumente oder lassen sie erkennen, hören ab, mischen und exportieren.",
          "Version 2 ersetzte Spotifys Basic Pitch durch MuScriptor. Release 2.2.1 schätzt weder Anschlagstärke noch Tempo, Taktart oder Tonart und transkribiert Live-Eingang nicht in Echtzeit. Eine [am 30. Dezember 2026 übernommene Änderung](https://github.com/DamRsn/NeuralNote/pull/297) ergänzt im Hauptzweig Anschlagstärken, noch in keinem Release."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**NeuralNote ist auf der offiziellen Website kostenlos; sie verlinkt die Release-Dateien bei GitHub.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "macOS 11 oder neuer",
            Angaben: ".pkg für Apple Silicon oder Intel: App, VST3, AU"
          },
          {
            Punkt: "Windows x64",
            Angaben: "Installer .exe: App und VST3"
          },
          {
            Punkt: "Linux x64",
            Angaben: ".tar.gz mit install.sh; glibc 2.35 oder neuer"
          },
          {
            Punkt: "Website",
            Angaben: "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            Punkt: "Quellcode",
            Angaben: "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            Punkt: "Modelldateien",
            Angaben: "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "Keine gefunden"
          }
        ],
        note: "Release 2.2.1 vom 29. November 2026. Spätere Änderungen im Hauptzweig waren beim Lesen noch nicht veröffentlicht."
      },
      setup: {
        id: "setup",
        title: "NeuralNote einrichten",
        content: [
          "**Die Reihenfolge folgt der README.**"
        ],
        numberedItems: [
          "Das Installationspaket für Ihr System von [neuralnote.co](https://neuralnote.co/) laden und installieren; unter Linux `./install.sh` ausführen.",
          "NeuralNote öffnen und in der App ein Modell herunterladen.",
          "Audio von einem Eingang oder einer DAW-Spur aufnehmen oder eine Datei ablegen (.wav, .aiff, .flac, .mp3, .ogg; unter macOS .m4a).",
          "Instrumente wählen oder „Automatic“, dann auf „Transcribe“ klicken.",
          "Ergebnis anhören, dann MIDI auf eine Spur ziehen oder als Datei speichern."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Laut Website und README des Projekts.**"
        ],
        items: [
          "**Mehrinstrument-Transkription** mit 35 Instrumentengruppen.",
          "**Piano-Roll und eingebauter Synthesizer** zum Vergleich mit der Aufnahme.",
          "**DAW-Ablauf:** MIDI herausziehen, eine Spur je Instrument, oder speichern.",
          "**GPU oder CPU:** Metal unter macOS, Vulkan unter Windows und Linux, oder der Prozessor.",
          "**Pausieren und fortsetzen**, auch nach erneutem Öffnen des Projekts."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen und Grenzen",
        content: [
          "**Das Modell ist nicht enthalten und muss einmal geladen werden.**"
        ],
        items: [
          "Downloads: etwa 210 MB (small), 620 MB (medium) oder 2,7 GB (large).",
          "Der Entwickler maß auf der GPU eines Apple M1 Pro etwa 3,5-fache Echtzeit mit dem kleinen und etwa 0,5-fache mit dem großen Modell.",
          "Für medium und large wird eine GPU dringend empfohlen; large auf der CPU nicht.",
          "Laut Entwickler sind erst wenige Rechner und GPUs getestet; offene Meldungen berichten von GPU-Abstürzen auf einigen Karten."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Die Transkription läuft lokal mit MuScriptor in den Größen small, medium oder large.**"
        ],
        items: [
          "Über die Schaltfläche „Model“ wechseln, laden und Ordner öffnen.",
          "Modellordner: `~/Library/NeuralNote/models` (macOS), `%APPDATA%\\NeuralNote\\models` (Windows), `~/.config/NeuralNote/models` (Linux).",
          "Die [README](https://github.com/DamRsn/NeuralNote#readme) des Hauptzweigs beschreibt zudem ein zweites Modell, Dettato (74 MB, Gewichte unter Apache-2.0); die Release Notes zu 2.2.1 erwähnen es nicht."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Stimme heraushören.** Song laden und im eingebauten Synthesizer ein Instrument solo schalten.",
          "**Arrangement in der DAW nachbauen.** MIDI herausziehen, eine Spur je Instrument.",
          "**Genauigkeit prüfen.** Originalaudio und synthetisierte Noten mischen und vergleichen.",
          "**Lange Dateien.** Transkription pausieren und fortsetzen, auch nach erneutem Öffnen des Projekts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Die GPU auf einem Intel-Mac mit 2.2.1 nutzen.** CPU wählen, siehe oben.",
          "**Modelldateien umbenennen.** NeuralNote erkennt nur Dateien, deren Name und Größe zu seinen Downloads passen.",
          "**„Automatic“ lassen, obwohl man die Instrumente kennt.** Laut README liefert die richtige Auswahl tendenziell bessere Ergebnisse.",
          "**Annehmen, jede GPU funktioniere.** Ein Nutzer berichtet von Abstürzen auf einer RTX 5090, auch mit 2.2.0 ([Issue 247](https://github.com/DamRsn/NeuralNote/issues/247)); dann unter Settings, Compute device die CPU probieren."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Projekt läuft die Transkription auf Ihrem Rechner, und Ihr Audio verlässt ihn nicht.** Online geht die App zum Laden der Modelle und zur Update-Prüfung; eine Suche im Code von 2.2.1 fand die Prüfung bei GitHub und keine Analyse-Bibliothek.",
          "Die Website verlinkt zudem eine gehostete Demo des Modells von Kyutai. Sie läuft auf deren Servern und ist nicht die lokale App."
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
            App: "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Trennt Spuren; kein MIDI"
          },
          {
            App: "[Remiqora](/de/power-local-llm/remiqora-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokales Musikstudio mit Stems und Mehrspur-Editor"
          },
          {
            App: "[Neural Amp Modeler](/de/power-local-llm/neural-amp-modeler-review)",
            Plattformen: "macOS, Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Plug-in für Verstärker- und Pedalmodelle; andere Aufgabe"
          }
        ],
        note: "Verwandte Audiowerkzeuge, kein direkter Ersatz für Audio-zu-MIDI."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist NeuralNote kostenlos?",
            a: "Ja, das Programm ist kostenlos. Die nötigen Gewichte sind nach CC BY-NC 4.0 für nicht kommerzielle Nutzung frei."
          },
          {
            q: "Läuft es in meiner DAW?",
            a: "Es gibt VST3 für macOS, Windows und Linux, AU für macOS und eine eigenständige App."
          },
          {
            q: "Erkennt es Tempo oder Anschlagstärke?",
            a: "Nicht in Release 2.2.1: Laut Projekt sagt das Modell Beginn, Ende, Tonhöhe und Instrument jeder Note voraus. Schätzungen der Anschlagstärke kamen am 30. Dezember 2026 in den Hauptzweig."
          },
          {
            q: "Sind alte Versionen anders?",
            a: "Version 1 nutzte Spotifys Basic Pitch für ein Instrument. Ihre Releases liegen noch bei GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "NeuralNote ist ein kostenloser, aktiv entwickelter Weg, aus Aufnahmen Mehrinstrument-MIDI zu gewinnen, ohne sie hochzuladen. Entscheidend ist die Modelllizenz: Es passt zu Hobby, Lernen und anderer nicht kommerzieller Arbeit; gewerbliche Nutzer sollten die Bedingungen vorher klären. Auf Intel-Macs nutzen Sie bis zu einem korrigierten Release die CPU."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[NeuralNote-Website](https://neuralnote.co/), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [Release 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) und [Änderung für Intel-Macs](https://github.com/DamRsn/NeuralNote/pull/291), gelesen am 25. Dezember 2026.",
          "[Modelldateien](https://huggingface.co/DamRsn/muscriptor-gguf) und [Namensnennung und Bedingungen](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), gelesen am 25. Dezember 2026.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Ultimate Vocal Remover Review](/de/power-local-llm/ultimate-vocal-remover-review) — Spurentrennung auf dem Rechner.",
          "[Remiqora Review](/de/power-local-llm/remiqora-review) — lokales Musikstudio.",
          "[Neural Amp Modeler Review](/de/power-local-llm/neural-amp-modeler-review) — Plug-in für Verstärkermodelle.",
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
    title: "NeuralNote Avis : audio vers MIDI local pour mix complets",
    seoTitle: "NeuralNote Avis : audio vers MIDI local pour mix complets",
    intro: "NeuralNote est un plug-in gratuit (VST3, AU) et une application autonome de Damien Ronssin qui transforme des enregistrements, mix complets compris, en notes MIDI sur votre ordinateur. Le code est sous Apache-2.0, et selon le [README](https://github.com/DamRsn/NeuralNote#readme) le modèle MuScriptor n’est utilisable qu’à des fins non commerciales. La dernière version est la 2.2.1 du 29 novembre 2026 ; la branche principale a reçu un commit le 30 décembre 2026.",
    metaDescription: "NeuralNote, avis : plug-in local gratuit audio vers MIDI qui trie les mix complets par instrument. Installation, modèles, licence et configuration.",
    twitterDescription: "NeuralNote, avis : des mix complets en MIDI triés par instrument, sur votre ordinateur. Installation, modèles et licence.",
    audience: "Pour les musiciens et producteurs qui veulent du MIDI sans envoyer leur audio et connaître la limite de licence.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis NeuralNote",
    targetKeywords: [
      "avis neuralnote",
      "neuralnote français",
      "plugin audio vers midi",
      "neuralnote vst3",
      "télécharger neuralnote",
      "convertir audio en midi gratuit",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Selon son [README](https://github.com/DamRsn/NeuralNote#readme), NeuralNote transforme des mix complets en notes MIDI groupées par instrument, sur votre ordinateur.** **La licence Apache-2.0 couvre le code ; les poids MuScriptor sont sous CC BY-NC 4.0, pour un usage non commercial.**",
    quickAnswerTop: {
      fr: {
        question: "Puis-je utiliser NeuralNote pour un travail musical commercial ?",
        answer: "Le projet indique que les poids MuScriptor ne peuvent servir qu’à des fins non commerciales. Dans cette limite, NeuralNote transforme des mix complets en MIDI trié par instrument sur votre ordinateur. Pour un usage possiblement commercial, interrogez les ayants droit.",
        bullets: [
          "Plug-in gratuit (VST3, AU) et application autonome.",
          "Version 2.2.1 du 29 novembre 2026.",
          "Téléchargement du modèle d’environ 210 MB à 2.7 GB.",
          "L’audio reste sur votre ordinateur, selon le projet."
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
        label: "Avant d’installer NeuralNote",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que NeuralNote ?",
        anchor: "what-is-neuralnote"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer NeuralNote",
        anchor: "setup"
      },
      {
        label: "Fonctions décrites par les sources",
        anchor: "key-features"
      },
      {
        label: "Configuration et limites",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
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
        label: "Circulation des données et confidentialité",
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
            text: "NeuralNote est un plug-in audio et une application gratuits qui transcrivent des enregistrements, mixages complets compris, en notes MIDI classées par instrument."
          },
          {
            type: "plain-terms",
            text: "Vous donnez un enregistrement et l’outil écrit les notes en MIDI, sur votre machine."
          }
        ],
        items: [
          "Maintenance : version 2.2.1 (29 novembre 2026) et un commit le 30 décembre 2026.",
          "Modèle : MuScriptor de Kyutai et Mirelo, en trois tailles, téléchargé depuis l’application.",
          "Formats : VST3, AU et autonome ; glisser-déposer ou export du MIDI.",
          "Licences : code Apache-2.0 ; poids du modèle CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé NeuralNote en main propre. Cet avis s’appuie sur le site officiel, le dépôt et les pages du modèle."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer NeuralNote",
        content: "**Vérifiez deux points : l’usage prévu du MIDI et le type de votre Mac.**",
        items: [
          "Licence : selon le [README](https://github.com/DamRsn/NeuralNote#readme), les poids du modèle sont sous CC BY-NC 4.0, donc non commercial.",
          "Les auteurs du modèle ajoutent des conditions d’utilisation, dont l’obligation de détenir les droits sur la musique transcrite. Le [téléchargement utilisé par NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) les cite pour information et indique n’accorder que la licence CC BY-NC 4.0.",
          "Mac Intel : une [modification fusionnée le 25 décembre 2026](https://github.com/DamRsn/NeuralNote/pull/291) indique que la transcription sur GPU y produit de fausses notes. Elle n’est pas dans la 2.2.1 ; choisissez le processeur dans Settings, Compute device.",
          "L’installateur Windows n’est pas signé ; Windows peut afficher un avertissement au premier lancement.",
          "Alternative : [Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) sépare d’abord un mix en pistes, sans produire de MIDI."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "Qu’est-ce que NeuralNote ?",
        content: [
          "**NeuralNote part d’un audio enregistré, depuis un fichier, une entrée ou une piste de DAW, et produit des notes MIDI groupées par instrument.** Vous choisissez les instruments ou la détection, écoutez, mixez et exportez.",
          "La version 2 a remplacé Basic Pitch de Spotify par MuScriptor. La 2.2.1 n’estime ni la vélocité, ni le tempo, ni la mesure, ni la tonalité, et ne transcrit pas une entrée en direct en temps réel. Une [modification intégrée le 30 décembre 2026](https://github.com/DamRsn/NeuralNote/pull/297) ajoute l’estimation de vélocité sur la branche principale, pas encore publiée."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**NeuralNote se télécharge gratuitement sur le site officiel, qui renvoie aux fichiers publiés sur GitHub.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "macOS 11 ou plus",
            "Détails": ".pkg Apple Silicon ou Intel : application, VST3, AU"
          },
          {
            "Élément": "Windows x64",
            "Détails": "Installateur .exe : application et VST3"
          },
          {
            "Élément": "Linux x64",
            "Détails": ".tar.gz avec install.sh ; glibc 2.35 ou plus"
          },
          {
            "Élément": "Site web",
            "Détails": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            "Élément": "Fichiers du modèle",
            "Détails": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Aucune trouvée"
          }
        ],
        note: "Version 2.2.1 du 29 novembre 2026. Les changements ultérieurs de la branche principale n’étaient pas encore publiés."
      },
      setup: {
        id: "setup",
        title: "Installer NeuralNote",
        content: [
          "**L’ordre suit le README.**"
        ],
        numberedItems: [
          "Téléchargez l’installeur de votre système sur [neuralnote.co](https://neuralnote.co/) ; sous Linux, lancez `./install.sh`.",
          "Ouvrez NeuralNote et téléchargez un modèle depuis l’application.",
          "Enregistrez une entrée ou une piste de DAW, ou déposez un fichier (.wav, .aiff, .flac, .mp3, .ogg ; .m4a sous macOS).",
          "Choisissez les instruments ou « Automatic », puis cliquez sur « Transcribe ».",
          "Écoutez le résultat, puis glissez le MIDI sur une piste ou enregistrez le fichier."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités",
        content: [
          "**D’après le site et le README du projet.**"
        ],
        items: [
          "**Transcription multi-instrument** avec 35 groupes d’instruments.",
          "**Piano roll et synthétiseur intégré** pour comparer avec l’enregistrement.",
          "**Travail en DAW :** glissez le MIDI, une piste par instrument, ou enregistrez un fichier.",
          "**GPU ou CPU :** Metal sur macOS, Vulkan sur Windows et Linux, ou le processeur.",
          "**Pause et reprise**, même après réouverture de la session."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration et limites",
        content: [
          "**Le modèle n’est pas inclus et doit être téléchargé une fois.**"
        ],
        items: [
          "Téléchargements d’environ 210 MB (small), 620 MB (medium) ou 2.7 GB (large).",
          "L’auteur a mesuré environ 3,5 fois le temps réel avec le petit modèle sur le GPU d’un Apple M1 Pro, et 0,5 fois avec le grand.",
          "Un GPU est fortement recommandé pour medium et large ; large est déconseillé sur CPU.",
          "L’auteur dit que peu de machines et de GPU ont été testés ; des tickets ouverts signalent des plantages GPU sur certaines cartes."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**La transcription se fait en local avec MuScriptor, en tailles small, medium ou large.**"
        ],
        items: [
          "Le bouton « Model » permet de changer, télécharger et ouvrir le dossier.",
          "Dossier : `~/Library/NeuralNote/models` (macOS), `%APPDATA%\\NeuralNote\\models` (Windows), `~/.config/NeuralNote/models` (Linux).",
          "Le [README](https://github.com/DamRsn/NeuralNote#readme) de la branche principale décrit aussi un second modèle, Dettato (74 Mo, poids Apache-2.0) ; les notes de la 2.2.1 ne le mentionnent pas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Relever une partie.** Déposez un morceau puis isolez un instrument dans le synthé intégré.",
          "**Reconstruire un arrangement.** Glissez le MIDI, une piste par instrument.",
          "**Vérifier la précision.** Mélangez l’audio source et les notes synthétisées pour comparer.",
          "**Fichiers longs.** Mettez la transcription en pause puis reprenez, même après réouverture du projet."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser le GPU d’un Mac Intel en 2.2.1.** Choisissez le CPU, voir plus haut.",
          "**Renommer les fichiers de modèle.** NeuralNote ne reconnaît que les fichiers dont le nom et la taille correspondent à ses téléchargements.",
          "**Laisser « Automatic » alors que les instruments sont connus.** Selon le README, les indiquer donne en général de meilleurs résultats.",
          "**Croire que tout GPU fonctionne.** Un utilisateur signale des plantages sur RTX 5090, encore avec la 2.2.0 ([issue 247](https://github.com/DamRsn/NeuralNote/issues/247)) ; essayez alors le CPU dans Settings, Compute device."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**Selon le projet, la transcription se fait sur votre machine et l’audio n’en sort pas.** L’application se connecte pour télécharger les modèles et chercher les mises à jour ; dans le code 2.2.1, on trouve la vérification sur GitHub et aucune bibliothèque d’analyse.",
          "Le site renvoie aussi à une démo hébergée du modèle chez Kyutai. Elle tourne sur leurs serveurs, ce n’est pas l’application locale."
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
            Application: "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Séparation de pistes ; pas de MIDI"
          },
          {
            Application: "[Remiqora](/fr/power-local-llm/remiqora-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Studio musical local avec stems et multipiste"
          },
          {
            Application: "[Neural Amp Modeler](/fr/power-local-llm/neural-amp-modeler-review)",
            Plateformes: "macOS, Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Plug-in de modélisation d’amplis et pédales ; autre usage"
          }
        ],
        note: "Ce sont des outils audio voisins, pas des remplaçants directs pour la conversion audio vers MIDI."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "NeuralNote est-il gratuit ?",
            a: "Oui, le programme est gratuit. Les poids nécessaires le sont pour un usage non commercial (CC BY-NC 4.0)."
          },
          {
            q: "Fonctionne-t-il dans mon DAW ?",
            a: "Il existe en VST3 sur macOS, Windows et Linux, en AU sur macOS et en application autonome."
          },
          {
            q: "Détecte-t-il le tempo ou la vélocité ?",
            a: "Pas dans la version 2.2.1 : le projet indique que le modèle prédit le début, la fin, la hauteur et l’instrument de chaque note. L’estimation de vélocité a été intégrée à la branche principale le 30 décembre 2026."
          },
          {
            q: "Les anciennes versions diffèrent-elles ?",
            a: "La version 1 utilisait Basic Pitch, un instrument à la fois. Ses versions restent sur GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NeuralNote est un moyen gratuit et activement développé d’obtenir du MIDI multi-instrument sans envoyer son audio. La limite décisive est la licence du modèle : il convient au loisir, à l’étude et au non commercial, et un usage commercial doit être clarifié avant. Sur Mac Intel, utilisez le processeur jusqu’à une version corrigée."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de NeuralNote](https://neuralnote.co/), lu le 25 décembre 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [version 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) et [correctif pour Mac Intel](https://github.com/DamRsn/NeuralNote/pull/291), lus le 25 décembre 2026.",
          "[Fichiers du modèle](https://huggingface.co/DamRsn/muscriptor-gguf) et [attribution et conditions](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), lus le 25 décembre 2026.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — séparation de pistes en local.",
          "[Avis Remiqora](/fr/power-local-llm/remiqora-review) — studio musical local.",
          "[Avis Neural Amp Modeler](/fr/power-local-llm/neural-amp-modeler-review) — plug-in d’amplis.",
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
    title: "NeuralNote Reseña: audio a MIDI local para mezclas",
    seoTitle: "NeuralNote Reseña: audio a MIDI local para mezclas",
    intro: "NeuralNote es un plugin gratuito (VST3, AU) y una app independiente de Damien Ronssin que convierte grabaciones, mezclas completas incluidas, en notas MIDI en tu propio equipo. El código es Apache-2.0 y, según el [README](https://github.com/DamRsn/NeuralNote#readme), el modelo MuScriptor solo puede usarse sin fines comerciales. La última versión es la 2.2.1 del 29 de noviembre de 2026 y la rama principal tuvo un commit el 30 de diciembre de 2026.",
    metaDescription: "Reseña de NeuralNote: plugin local gratuito de audio a MIDI que ordena mezclas completas por instrumento. Instalación, modelos, licencia y requisitos.",
    twitterDescription: "Reseña de NeuralNote: mezclas completas a MIDI ordenado por instrumento, en tu equipo. Instalación, modelos y licencia.",
    audience: "Para músicos y productores que quieren MIDI sin subir su audio y conocer el límite de la licencia.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de NeuralNote",
    targetKeywords: [
      "reseña neuralnote",
      "neuralnote español",
      "plugin audio a midi",
      "neuralnote vst3",
      "descargar neuralnote",
      "convertir audio a midi gratis",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Según su [README](https://github.com/DamRsn/NeuralNote#readme), NeuralNote convierte mezclas completas en notas MIDI agrupadas por instrumento, en tu propio equipo.** **La licencia Apache-2.0 cubre el código; los pesos de MuScriptor son CC BY-NC 4.0, para uso no comercial.**",
    quickAnswerTop: {
      es: {
        question: "¿Puedo usar NeuralNote en trabajos musicales comerciales?",
        answer: "El proyecto dice que los pesos de MuScriptor solo pueden usarse sin fines comerciales. Dentro de ese límite, NeuralNote convierte mezclas completas en MIDI ordenado por instrumento en tu equipo. Si tu uso puede ser comercial, consulta a los titulares.",
        bullets: [
          "Plugin gratuito (VST3, AU) y aplicación independiente.",
          "Versión 2.2.1, del 29 de noviembre de 2026.",
          "Descarga del modelo de unos 210 MB a 2.7 GB.",
          "Según el proyecto, el audio no sale de tu equipo."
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
        label: "Antes de instalar NeuralNote",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es NeuralNote?",
        anchor: "what-is-neuralnote"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar NeuralNote",
        anchor: "setup"
      },
      {
        label: "Funciones que describen las fuentes",
        anchor: "key-features"
      },
      {
        label: "Requisitos y límites",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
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
            text: "NeuralNote es un plugin de audio y una aplicación gratuitos que transcriben grabaciones, incluso mezclas completas, a notas MIDI ordenadas por instrumento."
          },
          {
            type: "plain-terms",
            text: "Le das una grabación y te escribe las notas en MIDI, en tu propio equipo."
          }
        ],
        items: [
          "Mantenimiento: versión 2.2.1 (29 de noviembre de 2026) y un commit el 30 de diciembre de 2026.",
          "Modelo: MuScriptor de Kyutai y Mirelo en tres tamaños, descargado desde la app.",
          "Formatos: VST3, AU e independiente; MIDI arrastrando o como archivo.",
          "Licencias: código Apache-2.0; pesos del modelo CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado NeuralNote de primera mano. Esta reseña se basa en el sitio oficial, el repositorio y las páginas del modelo."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar NeuralNote",
        content: "**Comprueba dos cosas: para qué quieres el MIDI y qué Mac tienes.**",
        items: [
          "Licencia: según el [README](https://github.com/DamRsn/NeuralNote#readme), los pesos del modelo son CC BY-NC 4.0, solo uso no comercial.",
          "Los creadores del modelo añaden condiciones de uso, entre ellas tener los derechos de la música que transcribas. La [descarga que usa NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) las cita a título informativo e indica que concede los archivos solo bajo CC BY-NC 4.0.",
          "Mac Intel: un [cambio fusionado el 25 de diciembre de 2026](https://github.com/DamRsn/NeuralNote/pull/291) dice que la transcripción con GPU da notas erróneas. No está en la 2.2.1; elige la CPU en Settings, Compute device.",
          "El instalador de Windows no está firmado; Windows puede avisar en el primer arranque.",
          "Alternativa: [Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) separa antes una mezcla en pistas; no genera MIDI."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "¿Qué es NeuralNote?",
        content: [
          "**NeuralNote toma audio grabado, de un archivo, una entrada o una pista del DAW, y genera notas MIDI agrupadas por instrumento.** Eliges los instrumentos o dejas que los detecte, escuchas, mezclas y exportas.",
          "La versión 2 sustituyó Basic Pitch de Spotify por MuScriptor. La 2.2.1 no estima velocidad de pulsación, tempo, compás ni tonalidad, y no transcribe en tiempo real la entrada en directo. Un [cambio integrado el 30 de diciembre de 2026](https://github.com/DamRsn/NeuralNote/pull/297) añade la estimación de velocidad en la rama principal, aún sin publicar."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**NeuralNote se descarga gratis desde la web oficial, que enlaza los archivos publicados en GitHub.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "macOS 11 o posterior",
            Detalles: ".pkg para Apple Silicon o Intel: app, VST3, AU"
          },
          {
            Elemento: "Windows x64",
            Detalles: "Instalador .exe: app y VST3"
          },
          {
            Elemento: "Linux x64",
            Detalles: ".tar.gz con install.sh; glibc 2.35 o posterior"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            Elemento: "Archivos del modelo",
            Detalles: "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            Elemento: "Política de privacidad",
            Detalles: "No se encontró ninguna"
          }
        ],
        note: "Versión 2.2.1 del 29 de noviembre de 2026. Los cambios posteriores de la rama principal aún no estaban publicados."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar NeuralNote",
        content: [
          "**El orden sigue el README.**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema desde [neuralnote.co](https://neuralnote.co/); en Linux ejecuta `./install.sh`.",
          "Abre NeuralNote y descarga un modelo desde la app.",
          "Graba desde una entrada o pista del DAW, o arrastra un archivo (.wav, .aiff, .flac, .mp3, .ogg; .m4a en macOS).",
          "Elige los instrumentos o «Automatic» y pulsa «Transcribe».",
          "Escucha el resultado y arrastra el MIDI a una pista o guarda el archivo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Según el sitio y el README del proyecto.**"
        ],
        items: [
          "**Transcripción multiinstrumento** con 35 grupos de instrumentos.",
          "**Piano roll y sintetizador integrado** para comparar con la grabación.",
          "**Trabajo en el DAW:** arrastra el MIDI, una pista por instrumento, o guarda un archivo.",
          "**GPU o CPU:** Metal en macOS, Vulkan en Windows y Linux, o el procesador.",
          "**Pausar y continuar**, también tras reabrir la sesión."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos y límites",
        content: [
          "**El modelo no viene incluido y hay que descargarlo una vez.**"
        ],
        items: [
          "Descargas de unos 210 MB (small), 620 MB (medium) o 2.7 GB (large).",
          "El autor midió unas 3,5 veces el tiempo real con el modelo pequeño en la GPU de un Apple M1 Pro y 0,5 veces con el grande.",
          "Se recomienda mucho una GPU para medium y large; large no se recomienda en CPU.",
          "El autor dice que se han probado pocos equipos y GPU; hay incidencias abiertas sobre cierres con GPU en algunas tarjetas."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**La transcripción se ejecuta en local con MuScriptor, en tamaños small, medium o large.**"
        ],
        items: [
          "El botón «Model» permite cambiar, descargar y abrir la carpeta.",
          "Carpeta: `~/Library/NeuralNote/models` (macOS), `%APPDATA%\\NeuralNote\\models` (Windows), `~/.config/NeuralNote/models` (Linux).",
          "El [README](https://github.com/DamRsn/NeuralNote#readme) de la rama principal describe además un segundo modelo, Dettato (74 MB, pesos Apache-2.0); las notas de la 2.2.1 no lo mencionan."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Sacar una parte de oído.** Carga una canción y deja en solo un instrumento en el sinte integrado.",
          "**Reconstruir un arreglo en el DAW.** Arrastra el MIDI, una pista por instrumento.",
          "**Comprobar la precisión.** Mezcla el audio original con las notas sintetizadas y compara.",
          "**Archivos largos.** Pausa la transcripción y reanúdala, incluso tras reabrir el proyecto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar la GPU en un Mac Intel con la 2.2.1.** Elige la CPU, como se indica arriba.",
          "**Renombrar los archivos del modelo.** NeuralNote solo reconoce archivos cuyo nombre y tamaño coinciden con sus descargas.",
          "**Dejar «Automatic» cuando conoces los instrumentos.** Según el README, indicarlos suele dar mejores resultados.",
          "**Suponer que cualquier GPU funciona.** Un usuario informa de cierres con una RTX 5090 también en la 2.2.0 ([issue 247](https://github.com/DamRsn/NeuralNote/issues/247)); en ese caso prueba la CPU en Settings, Compute device."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el proyecto, la transcripción se hace en tu equipo y el audio no sale de él.** La app se conecta para descargar modelos y buscar actualizaciones; en el código 2.2.1 está la comprobación en GitHub y ninguna biblioteca de analítica.",
          "La web enlaza además una demo alojada del modelo por Kyutai. Funciona en sus servidores, no es la app local."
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
            "Aplicación": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Separación de pistas; sin MIDI"
          },
          {
            "Aplicación": "[Remiqora](/es/power-local-llm/remiqora-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Estudio musical local con stems y multipista"
          },
          {
            "Aplicación": "[Neural Amp Modeler](/es/power-local-llm/neural-amp-modeler-review)",
            Plataformas: "macOS, Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Plugin de modelado de amplificadores y pedales; otra tarea"
          }
        ],
        note: "Son herramientas de audio relacionadas, no sustitutos directos de audio a MIDI."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿NeuralNote es gratis?",
            a: "Sí, el programa es gratis. Los pesos necesarios lo son para uso no comercial (CC BY-NC 4.0)."
          },
          {
            q: "¿Funciona en mi DAW?",
            a: "Existe como VST3 en macOS, Windows y Linux, como AU en macOS y como app independiente."
          },
          {
            q: "¿Detecta tempo o velocidad de pulsación?",
            a: "No en la versión 2.2.1: el proyecto dice que el modelo predice inicio, fin, altura e instrumento de cada nota. La estimación de velocidad se integró en la rama principal el 30 de diciembre de 2026."
          },
          {
            q: "¿Las versiones antiguas son distintas?",
            a: "La versión 1 usaba Basic Pitch, un instrumento cada vez. Sus versiones siguen en GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "NeuralNote es una forma gratuita y activa de sacar MIDI multiinstrumento de una grabación sin subirla. El límite decisivo es la licencia del modelo: sirve para afición, estudio y trabajo no comercial, y el uso comercial debe aclararse antes. En Mac Intel, usa la CPU hasta que salga una versión corregida."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de NeuralNote](https://neuralnote.co/), consultada el 25 de diciembre de 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [versión 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) y [cambio para Mac Intel](https://github.com/DamRsn/NeuralNote/pull/291), consultados el 25 de diciembre de 2026.",
          "[Archivos del modelo](https://huggingface.co/DamRsn/muscriptor-gguf) y [atribución y condiciones](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), consultados el 25 de diciembre de 2026.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — separación de pistas en local.",
          "[Reseña de Remiqora](/es/power-local-llm/remiqora-review) — estudio musical local.",
          "[Reseña de Neural Amp Modeler](/es/power-local-llm/neural-amp-modeler-review) — plugin de amplificadores.",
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
    title: "NeuralNote Análise: áudio para MIDI local em mixagens",
    seoTitle: "NeuralNote Análise: áudio para MIDI local em mixagens",
    intro: "O NeuralNote é um plugin gratuito (VST3, AU) e app independente de Damien Ronssin que transforma gravações, inclusive mixagens completas, em notas MIDI no seu computador. O código é Apache-2.0 e, segundo o [README](https://github.com/DamRsn/NeuralNote#readme), o modelo MuScriptor só pode ser usado sem fins comerciais. A versão mais recente é a 2.2.1, de 29 de novembro de 2026, e o ramo principal teve um commit em 30 de dezembro de 2026.",
    metaDescription: "Análise do NeuralNote: plugin local gratuito de áudio para MIDI que separa mixagens completas por instrumento. Instalação, modelos, licença, requisitos.",
    twitterDescription: "Análise do NeuralNote: mixagens completas em MIDI separado por instrumento, no seu computador. Instalação, modelos e licença.",
    audience: "Para músicos e produtores que querem MIDI sem enviar o áudio e conhecer o limite da licença.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise NeuralNote",
    targetKeywords: [
      "análise neuralnote",
      "neuralnote português",
      "plugin áudio para midi",
      "neuralnote vst3",
      "baixar neuralnote",
      "converter áudio em midi grátis",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Segundo o [README](https://github.com/DamRsn/NeuralNote#readme), o NeuralNote transforma mixagens completas em notas MIDI agrupadas por instrumento, no seu computador.** **A licença Apache-2.0 cobre o código; os pesos do MuScriptor são CC BY-NC 4.0, para uso não comercial.**",
    quickAnswerTop: {
      pt: {
        question: "Posso usar o NeuralNote em trabalhos musicais comerciais?",
        answer: "O projeto diz que os pesos do MuScriptor só podem ser usados sem fins comerciais. Dentro desse limite, o NeuralNote transforma mixagens completas em MIDI separado por instrumento no seu computador. Se o uso puder ser comercial, consulte os detentores dos direitos.",
        bullets: [
          "Plugin gratuito (VST3, AU) e aplicativo independente.",
          "Versão 2.2.1, de 29 de novembro de 2026.",
          "Download do modelo de cerca de 210 MB a 2.7 GB.",
          "Segundo o projeto, o áudio não sai do computador."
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
        label: "Antes de instalar o NeuralNote",
        anchor: "before-you-install"
      },
      {
        label: "O que é o NeuralNote?",
        anchor: "what-is-neuralnote"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o NeuralNote",
        anchor: "setup"
      },
      {
        label: "Recursos descritos pelas fontes",
        anchor: "key-features"
      },
      {
        label: "Requisitos e limites",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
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
            text: "O NeuralNote é um plugin de áudio e aplicativo gratuito que transcreve gravações, inclusive mixagens completas, em notas MIDI organizadas por instrumento."
          },
          {
            type: "plain-terms",
            text: "Você entrega uma gravação e ele escreve as notas em MIDI, na sua própria máquina."
          }
        ],
        items: [
          "Manutenção: versão 2.2.1 (29 de novembro de 2026) e um commit em 30 de dezembro de 2026.",
          "Modelo: MuScriptor da Kyutai e Mirelo em três tamanhos, baixado pelo aplicativo.",
          "Formatos: VST3, AU e independente; MIDI arrastado ou salvo em arquivo.",
          "Licenças: código Apache-2.0; pesos do modelo CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não fez teste prático do NeuralNote. Esta análise se baseia no site oficial, no repositório e nas páginas do modelo."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o NeuralNote",
        content: "**Confira duas coisas: para que quer o MIDI e qual Mac você tem.**",
        items: [
          "Licença: segundo o [README](https://github.com/DamRsn/NeuralNote#readme), os pesos do modelo são CC BY-NC 4.0, apenas uso não comercial.",
          "Os criadores do modelo acrescentam condições de uso, entre elas ter os direitos da música transcrita. O [download usado pelo NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) as cita a título informativo e diz conceder os arquivos apenas sob CC BY-NC 4.0.",
          "Macs Intel: uma [mudança aceita em 25 de dezembro de 2026](https://github.com/DamRsn/NeuralNote/pull/291) diz que a transcrição na GPU gera notas erradas. Ela não está na 2.2.1; escolha a CPU em Settings, Compute device.",
          "O instalador para Windows não é assinado; o Windows pode alertar na primeira execução.",
          "Alternativa: o [Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) separa antes a mixagem em faixas; não gera MIDI."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "O que é o NeuralNote?",
        content: [
          "**O NeuralNote recebe áudio gravado, de arquivo, entrada ou faixa do DAW, e gera notas MIDI agrupadas por instrumento.** Você escolhe os instrumentos ou deixa detectar, ouve, mistura e exporta.",
          "A versão 2 trocou o Basic Pitch do Spotify pelo MuScriptor. A 2.2.1 não estima intensidade (velocity), andamento, compasso nem tonalidade e não transcreve entrada ao vivo em tempo real. Uma [mudança incorporada em 30 de dezembro de 2026](https://github.com/DamRsn/NeuralNote/pull/297) adiciona a estimativa de velocity no ramo principal, ainda sem versão."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O NeuralNote é baixado de graça no site oficial, que aponta para os arquivos publicados no GitHub.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "macOS 11 ou mais",
            Detalhes: ".pkg para Apple Silicon ou Intel: app, VST3, AU"
          },
          {
            Item: "Windows x64",
            Detalhes: "Instalador .exe: app e VST3"
          },
          {
            Item: "Linux x64",
            Detalhes: ".tar.gz com install.sh; glibc 2.35 ou mais"
          },
          {
            Item: "Site",
            Detalhes: "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            Item: "Arquivos do modelo",
            Detalhes: "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            Item: "Política de privacidade",
            Detalhes: "Nenhuma encontrada"
          }
        ],
        note: "Versão 2.2.1 de 29 de novembro de 2026. Mudanças posteriores do ramo principal ainda não tinham sido lançadas."
      },
      setup: {
        id: "setup",
        title: "Como configurar o NeuralNote",
        content: [
          "**A ordem segue o README.**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema em [neuralnote.co](https://neuralnote.co/); no Linux, execute `./install.sh`.",
          "Abra o NeuralNote e baixe um modelo dentro do app.",
          "Grave de uma entrada ou faixa da DAW, ou arraste um arquivo (.wav, .aiff, .flac, .mp3, .ogg; .m4a no macOS).",
          "Escolha os instrumentos ou “Automatic” e clique em “Transcribe”.",
          "Ouça o resultado e arraste o MIDI para uma faixa ou salve o arquivo."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Conforme o site e o README do projeto.**"
        ],
        items: [
          "**Transcrição de vários instrumentos** com 35 grupos.",
          "**Piano roll e sintetizador embutido** para comparar com a gravação.",
          "**Fluxo no DAW:** arraste o MIDI, uma faixa por instrumento, ou salve um arquivo.",
          "**GPU ou CPU:** Metal no macOS, Vulkan no Windows e Linux, ou o processador.",
          "**Pausar e retomar**, mesmo depois de reabrir a sessão."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos e limites",
        content: [
          "**O modelo não vem junto e precisa ser baixado uma vez.**"
        ],
        items: [
          "Downloads de cerca de 210 MB (small), 620 MB (medium) ou 2.7 GB (large).",
          "O autor mediu cerca de 3,5 vezes o tempo real com o modelo pequeno na GPU de um Apple M1 Pro e 0,5 vez com o grande.",
          "Uma GPU é muito recomendada para medium e large; large não é recomendado na CPU.",
          "O autor diz que poucas máquinas e GPUs foram testadas; há relatos abertos de travamentos de GPU em algumas placas."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**A transcrição roda localmente com o MuScriptor, nos tamanhos small, medium ou large.**"
        ],
        items: [
          "O botão “Model” permite trocar, baixar e abrir a pasta.",
          "Pasta: `~/Library/NeuralNote/models` (macOS), `%APPDATA%\\NeuralNote\\models` (Windows), `~/.config/NeuralNote/models` (Linux).",
          "O [README](https://github.com/DamRsn/NeuralNote#readme) do ramo principal descreve ainda um segundo modelo, Dettato (74 MB, pesos Apache-2.0); as notas da 2.2.1 não o mencionam."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Tirar uma parte de ouvido.** Carregue uma música e deixe um instrumento em solo no sintetizador interno.",
          "**Reconstruir um arranjo na DAW.** Arraste o MIDI, uma faixa por instrumento.",
          "**Conferir a precisão.** Misture o áudio original com as notas sintetizadas e compare.",
          "**Arquivos longos.** Pause a transcrição e retome, mesmo após reabrir o projeto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar a GPU em um Mac Intel com a 2.2.1.** Escolha a CPU, como indicado acima.",
          "**Renomear os arquivos do modelo.** O NeuralNote só reconhece arquivos cujo nome e tamanho batem com os downloads dele.",
          "**Deixar “Automatic” quando você sabe os instrumentos.** Segundo o README, indicá-los tende a dar resultados melhores.",
          "**Supor que toda GPU funciona.** Um usuário relata travamentos em uma RTX 5090 também na 2.2.0 ([issue 247](https://github.com/DamRsn/NeuralNote/issues/247)); nesse caso, tente a CPU em Settings, Compute device."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o projeto, a transcrição roda na sua máquina e o áudio não sai dela.** O aplicativo se conecta para baixar modelos e verificar atualizações; no código 2.2.1 há a checagem no GitHub e nenhuma biblioteca de análise de uso.",
          "O site também aponta para uma demonstração hospedada do modelo pela Kyutai. Ela roda nos servidores deles, não é o app local."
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
            App: "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Separação de faixas; sem MIDI"
          },
          {
            App: "[Remiqora](/pt/power-local-llm/remiqora-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Estúdio musical local com stems e multipistas"
          },
          {
            App: "[Neural Amp Modeler](/pt/power-local-llm/neural-amp-modeler-review)",
            Plataformas: "macOS, Windows",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Plugin de modelagem de amplificadores e pedais; outra tarefa"
          }
        ],
        note: "São ferramentas de áudio relacionadas, não substitutos diretos de áudio para MIDI."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O NeuralNote é gratuito?",
            a: "Sim, o programa é gratuito. Os pesos necessários são livres para uso não comercial (CC BY-NC 4.0)."
          },
          {
            q: "Funciona no meu DAW?",
            a: "Há VST3 no macOS, Windows e Linux, AU no macOS e um app independente."
          },
          {
            q: "Detecta andamento ou intensidade?",
            a: "Não na versão 2.2.1: o projeto diz que o modelo prevê início, fim, altura e instrumento de cada nota. A estimativa de velocity entrou no ramo principal em 30 de dezembro de 2026."
          },
          {
            q: "Versões antigas são diferentes?",
            a: "A versão 1 usava o Basic Pitch, um instrumento por vez. Suas versões seguem no GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O NeuralNote é um jeito gratuito e ativo de tirar MIDI de vários instrumentos de uma gravação sem enviá-la. O limite decisivo é a licença do modelo: serve a hobby, estudo e trabalho não comercial, e uso comercial deve ser esclarecido antes. Em Macs Intel, use a CPU até sair uma versão corrigida."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do NeuralNote](https://neuralnote.co/), lido em 25 de dezembro de 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [versão 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) e [mudança para Macs Intel](https://github.com/DamRsn/NeuralNote/pull/291), lidos em 25 de dezembro de 2026.",
          "[Arquivos do modelo](https://huggingface.co/DamRsn/muscriptor-gguf) e [atribuição e condições](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), lidos em 25 de dezembro de 2026.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — separação de faixas no computador.",
          "[Análise do Remiqora](/pt/power-local-llm/remiqora-review) — estúdio musical local.",
          "[Análise do Neural Amp Modeler](/pt/power-local-llm/neural-amp-modeler-review) — plugin de amplificadores.",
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
    title: "NeuralNoteレビュー：ミックスを楽器別MIDIに",
    seoTitle: "NeuralNoteレビュー：ミックスを楽器別MIDIに",
    intro: "NeuralNoteはDamien Ronssin氏の無料プラグイン（VST3、AU）兼単体アプリで、完成ミックスを含む録音を手元のパソコンでMIDIノートに変換します。コードはApache-2.0で、[README](https://github.com/DamRsn/NeuralNote#readme)によるとMuScriptorモデルは非商用に限られます。最新版は2026年11月29日の2.2.1で、mainブランチには2026年12月30日のコミットがあります。",
    metaDescription: "NeuralNoteレビュー：完成ミックスを楽器別に採譜する無料のローカル音声-MIDIプラグイン。設定手順、モデル容量、モデルのライセンス、動作条件。",
    twitterDescription: "NeuralNoteレビュー：完成ミックスを手元で楽器別のMIDIに。設定、モデル、ライセンス。",
    audience: "音声を外に送らずにMIDI化したい演奏者・制作者向けに、ライセンスの制限をまとめます。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NeuralNote レビュー",
    targetKeywords: [
      "neuralnote",
      "neuralnote 使い方",
      "音声 midi 変換 プラグイン",
      "neuralnote vst3",
      "neuralnote ダウンロード",
      "耳コピ 自動 無料",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**[README](https://github.com/DamRsn/NeuralNote#readme)によると、NeuralNoteは完成ミックスを手元で楽器ごとにまとめたMIDIノートに変換します。** **Apache-2.0はプログラムのコードが対象で、MuScriptorの重みはCC BY-NC 4.0（非商用）です。**",
    quickAnswerTop: {
      ja: {
        question: "商用の音楽制作に使えますか。",
        answer: "プロジェクトによると、MuScriptorの重みは非商用のみです。その範囲内なら、NeuralNoteは完成ミックスを手元で楽器別のMIDIに変換します。商用の可能性がある場合は権利者に確認してください。",
        bullets: [
          "無料のプラグイン（VST3、AU）と単体アプリ。",
          "2.2.1は2026年11月29日公開。",
          "モデルは約210 MBから2.7 GB。",
          "プロジェクトによれば音声は外に出ません。"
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
        label: "NeuralNoteを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "NeuralNoteとは",
        anchor: "what-is-neuralnote"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "NeuralNoteの設定手順",
        anchor: "setup"
      },
      {
        label: "情報源が説明する機能",
        anchor: "key-features"
      },
      {
        label: "動作条件と制限",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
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
        label: "データの流れとプライバシー",
        anchor: "privacy"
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
            text: "NeuralNoteは、完成したミックスを含む録音を楽器別のMIDIノートに変換する無料のオーディオプラグイン兼アプリです。"
          },
          {
            type: "plain-terms",
            text: "録音を読み込ませると、手元の機器で音符をMIDIにしてくれます。"
          }
        ],
        items: [
          "保守状況：2.2.1（2026年11月29日）と2026年12月30日のコミット。",
          "モデル：KyutaiとMireloのMuScriptorを3サイズ、アプリ内で取得。",
          "形式：VST3、AU、単体アプリ。MIDIはドラッグか保存。",
          "ライセンス：コードはApache-2.0、モデルはCC BY-NC 4.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはNeuralNoteを実機で検証していません。本レビューは公式サイト、リポジトリ、モデルのページに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "NeuralNoteを入れる前に",
        content: "**確認すべきは、MIDIの用途とお使いのMacの種類です。**",
        items: [
          "ライセンス：[README](https://github.com/DamRsn/NeuralNote#readme)によると、モデルの重みはCC BY-NC 4.0で非商用のみです。",
          "元のモデル提供者は、変換する音楽の権利を持つことなどの利用条件を追加しています。[NeuralNoteが使う配布ページ](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)はこれを参考として引用し、ファイルはCC BY-NC 4.0のみで提供するとしています。",
          "Intel Mac：[2026年12月25日に取り込まれた変更](https://github.com/DamRsn/NeuralNote/pull/291)は、GPUでは誤った音符になるとしています。2.2.1には含まれないため、Settings、Compute deviceでCPUを選んでください。",
          "Windows版インストーラーは署名されておらず、初回に警告が出ることがあります。",
          "代替：[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)はミックスを先にパート分けしますが、MIDIは作りません。"
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "NeuralNoteとは",
        content: [
          "**NeuralNoteはファイル、入力、DAWトラックの録音から、楽器ごとのMIDIノートを作ります。** 楽器を選ぶか自動検出し、試聴して調整し、書き出します。",
          "バージョン2でSpotifyのBasic PitchからMuScriptorに置き換わりました。2.2.1はベロシティ、テンポ、拍子、キーを推定せず、ライブ入力のリアルタイム採譜もしません。[2026年12月30日に取り込まれた変更](https://github.com/DamRsn/NeuralNote/pull/297)でmainブランチにベロシティ推定が加わりましたが、リリースには未収録です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**NeuralNoteは公式サイトから無料で入手でき、GitHubのリリースファイルにリンクしています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "macOS 11以降",
            "内容": "Apple SiliconまたはIntel用.pkg：単体、VST3、AU"
          },
          {
            "項目": "Windows x64",
            "内容": ".exeインストーラー：単体とVST3"
          },
          {
            "項目": "Linux x64",
            "内容": "install.sh付き.tar.gz、glibc 2.35以降"
          },
          {
            "項目": "公式サイト",
            "内容": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote)、Apache-2.0"
          },
          {
            "項目": "モデルファイル",
            "内容": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf)、CC BY-NC 4.0"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "見つかりません"
          }
        ],
        note: "2.2.1は2026年11月29日公開です。以後のmainブランチの変更は確認時点で未リリースでした。"
      },
      setup: {
        id: "setup",
        title: "NeuralNoteの設定手順",
        content: [
          "**順序はREADMEに沿っています。**"
        ],
        numberedItems: [
          "[neuralnote.co](https://neuralnote.co/)からお使いのOS用を入手してインストールします。Linuxは`./install.sh`を実行します。",
          "NeuralNoteを開き、アプリ内でモデルをダウンロードします。",
          "入力やDAWのトラックから録音するか、ファイルをドロップします（.wav、.aiff、.flac、.mp3、.ogg、macOSは.m4a）。",
          "楽器を選ぶか「Automatic」にして「Transcribe」を押します。",
          "再生して確認し、MIDIをトラックにドラッグするか保存します。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**プロジェクトのサイトとREADMEに基づきます。**"
        ],
        items: [
          "35の楽器グループに対応する**複数楽器の採譜**。",
          "録音と比べられる**ピアノロールと内蔵シンセ**。",
          "**DAW連携**：楽器ごとに1トラックでMIDIをドラッグ、または保存。",
          "**GPUまたはCPU**：macOSはMetal、WindowsとLinuxはVulkan、またはCPU。",
          "セッションを開き直しても**中断と再開**が可能。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作条件と制限",
        content: [
          "**モデルは同梱されず、一度ダウンロードします。**"
        ],
        items: [
          "ダウンロードは約210 MB（small）、620 MB（medium）、2.7 GB（large）。",
          "開発者はApple M1 ProのGPUで、smallが約3.5倍速、largeが約0.5倍速と計測しています。",
          "mediumとlargeはGPUが強く推奨され、largeはCPUでは非推奨です。",
          "開発者によると検証済みの機種は少なく、一部のGPUでの異常終了がissueに報告されています。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**採譜はMuScriptor（small、medium、large）で手元で実行します。**"
        ],
        items: [
          "「Model」ボタンで切り替え、ダウンロード、フォルダを開く操作ができます。",
          "モデルの場所：`~/Library/NeuralNote/models`（macOS）、`%APPDATA%\\NeuralNote\\models`（Windows）、`~/.config/NeuralNote/models`（Linux）。",
          "mainブランチの[README](https://github.com/DamRsn/NeuralNote#readme)には第2のモデルDettato（74 MB、重みはApache-2.0）も記載されています。2.2.1のリリースノートには記載がありません。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**耳コピ。** 曲を読み込み、内蔵シンセで1つの楽器をソロにします。",
          "**DAWで編曲を再構成。** 楽器ごとに1トラックでMIDIをドラッグします。",
          "**精度の確認。** 元の音声と合成音を混ぜて聴き比べます。",
          "**長いファイル。** 採譜を一時停止し、セッションを開き直しても再開できます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**2.2.1でIntel MacのGPUを使う。** 上記のとおりCPUを選びます。",
          "**モデルファイルの名前を変える。** NeuralNoteは自分のダウンロードと名前・サイズが一致するファイルだけを認識します。",
          "**楽器が分かっているのに「Automatic」のままにする。** READMEは、正しく指定すると結果が良くなる傾向があるとしています。",
          "**どのGPUでも動くと考える。** RTX 5090で2.2.0でも異常終了が続くという報告があります（[issue 247](https://github.com/DamRsn/NeuralNote/issues/247)）。その場合はSettings、Compute deviceでCPUを試してください。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プロジェクトによると、変換は手元で実行され、音声は外に出ません。** モデル取得と更新確認のためにだけ通信します。2.2.1のコードにはGitHubへの更新確認があり、解析ライブラリは見つかりませんでした。",
          "公式サイトはKyutaiのオンライン版デモにもリンクしています。これは先方のサーバーで動くもので、ローカルアプリとは別です。"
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
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "パート分離。MIDI出力なし"
          },
          {
            "アプリ": "[Remiqora](/ja/power-local-llm/remiqora-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "ステムとマルチトラック編集のローカル音楽スタジオ"
          },
          {
            "アプリ": "[Neural Amp Modeler](/ja/power-local-llm/neural-amp-modeler-review)",
            "対応OS": "macOS, Windows",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "アンプとペダルのモデリング。用途が異なります"
          }
        ],
        note: "関連する音声ツールであり、音声-MIDI変換の直接の代替ではありません。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "無料ですか。",
            a: "はい、プログラムは無料です。必要な重みはCC BY-NC 4.0で非商用利用が無料です。"
          },
          {
            q: "DAWで使えますか。",
            a: "macOS、Windows、LinuxのVST3、macOSのAU、単体アプリがあります。"
          },
          {
            q: "テンポやベロシティは検出しますか。",
            a: "2.2.1では推定しません。プロジェクトによるとモデルは各ノートの開始、終了、音高、楽器を予測します。ベロシティ推定は2026年12月30日にmainブランチへ取り込まれました。"
          },
          {
            q: "旧版との違いは。",
            a: "バージョン1はSpotifyのBasic Pitchで1楽器ずつでした。旧リリースはGitHubにあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "NeuralNoteは、音声を送らずに複数楽器のMIDIを得られる、開発が続く無料の選択肢です。決め手はモデルのライセンスで、趣味や学習などの非商用向きです。商用は条件を先に確認してください。Intel Macでは修正版が出るまでCPUを使いましょう。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[NeuralNote公式サイト](https://neuralnote.co/)、2026年12月25日確認。",
          "[README](https://github.com/DamRsn/NeuralNote#readme)、[リリース2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1)、[Intel Mac向け変更](https://github.com/DamRsn/NeuralNote/pull/291)、2026年12月25日確認。",
          "[モデルファイル](https://huggingface.co/DamRsn/muscriptor-gguf)と[帰属と条件](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)、2026年12月25日確認。",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review) — 手元でのパート分離。",
          "[Remiqoraレビュー](/ja/power-local-llm/remiqora-review) — ローカル音楽スタジオ。",
          "[Neural Amp Modelerレビュー](/ja/power-local-llm/neural-amp-modeler-review) — アンプモデリングプラグイン。",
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
    title: "NeuralNote评测：整首混音本地转 MIDI",
    seoTitle: "NeuralNote评测：整首混音本地转 MIDI",
    intro: "NeuralNote 是 Damien Ronssin 开发的免费插件（VST3、AU）和独立应用，可在本机把录音（包括整首混音）转成 MIDI 音符。代码采用 Apache-2.0，而 [README](https://github.com/DamRsn/NeuralNote#readme) 称 MuScriptor 模型仅限非商业使用。最新版本为 2026 年 11 月 29 日的 2.2.1，主分支在 2026 年 12 月 30 日仍有提交。",
    metaDescription: "NeuralNote评测：免费本地音频转 MIDI 插件，可将整首混音按乐器分轨转写。含安装步骤、模型大小、模型许可证与硬件要求。",
    twitterDescription: "NeuralNote评测：在本机把整首混音转成按乐器分类的 MIDI。安装、模型与许可证。",
    audience: "适合不想上传音频、又需要 MIDI 的音乐人和制作人，并需了解许可限制。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NeuralNote 评测",
    targetKeywords: [
      "neuralnote",
      "neuralnote 教程",
      "音频转 midi 插件",
      "neuralnote vst3",
      "neuralnote 下载",
      "音频转 midi 免费",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**据 [README](https://github.com/DamRsn/NeuralNote#readme)，NeuralNote 可在本机把整首混音转成按乐器分组的 MIDI 音符。** **Apache-2.0 覆盖程序代码；MuScriptor 权重为 CC BY-NC 4.0，仅限非商业使用。**",
    quickAnswerTop: {
      zh: {
        question: "能用于商业音乐制作吗？",
        answer: "项目称 MuScriptor 权重仅限非商业使用。在此范围内，NeuralNote 可在本机把整首混音转成按乐器分类的 MIDI。若可能涉及商业用途，请向权利方确认。",
        bullets: [
          "免费插件（VST3、AU）和独立应用。",
          "2.2.1 发布于 2026 年 11 月 29 日。",
          "模型下载约 210 MB 至 2.7 GB。",
          "项目称音频不会离开你的电脑。"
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
        label: "安装 NeuralNote 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 NeuralNote？",
        anchor: "what-is-neuralnote"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 NeuralNote",
        anchor: "setup"
      },
      {
        label: "资料中描述的功能",
        anchor: "key-features"
      },
      {
        label: "运行要求与限制",
        anchor: "requirements"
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
            text: "NeuralNote 是免费的音频插件兼应用，可把录音（包括完整混音）按乐器转成 MIDI 音符。"
          },
          {
            type: "plain-terms",
            text: "给它一段录音，它在你的电脑上把音符写成 MIDI。"
          }
        ],
        items: [
          "维护情况：2.2.1（2026 年 11 月 29 日），2026 年 12 月 30 日有提交。",
          "模型：Kyutai 与 Mirelo 的 MuScriptor，三种大小，在应用内下载。",
          "格式：VST3、AU、独立应用；MIDI 可拖出或保存。",
          "许可：代码 Apache-2.0；模型权重 CC BY-NC 4.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未亲自动手测试 NeuralNote。本评测依据官方网站、代码仓库和模型页面。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 NeuralNote 之前",
        content: "**先确认两件事：MIDI 的用途，以及你的 Mac 类型。**",
        items: [
          "许可证：据 [README](https://github.com/DamRsn/NeuralNote#readme)，模型权重为 CC BY-NC 4.0，仅限非商业使用。",
          "原模型提供方另加了使用条件，其中要求你拥有所转写音乐的权利。[NeuralNote 使用的下载页](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)将其引用作参考，并称文件仅按 CC BY-NC 4.0 授权。",
          "Intel Mac：[2026 年 12 月 25 日合并的改动](https://github.com/DamRsn/NeuralNote/pull/291)称 GPU 转写会得出错误音符。该改动不在 2.2.1 中，请在 Settings、Compute device 中选择 CPU。",
          "Windows 安装程序未做代码签名，首次运行时 Windows 可能提示。",
          "替代：[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) 可先把混音分轨，但不生成 MIDI。"
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "什么是 NeuralNote？",
        content: [
          "**NeuralNote 读取文件、输入或 DAW 轨道上的录音，按乐器生成 MIDI 音符。** 可指定乐器或自动识别，然后试听、调整并导出。",
          "第 2 版以 MuScriptor 取代了 Spotify 的 Basic Pitch。2.2.1 版不估计力度、速度、拍号或调性，也不对实时输入进行实时转写。[2026 年 12 月 30 日合并的改动](https://github.com/DamRsn/NeuralNote/pull/297)在主分支加入力度估计，尚未发布。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**NeuralNote 可从官网免费下载，官网链接到 GitHub 发布文件。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "macOS 11 及以上",
            "说明": "Apple 芯片或 Intel 的 .pkg：独立应用、VST3、AU"
          },
          {
            "项目": "Windows x64",
            "说明": ".exe 安装程序：独立应用和 VST3"
          },
          {
            "项目": "Linux x64",
            "说明": "含 install.sh 的 .tar.gz，glibc 2.35 及以上"
          },
          {
            "项目": "官网",
            "说明": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "项目": "源代码",
            "说明": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote)，Apache-2.0"
          },
          {
            "项目": "模型文件",
            "说明": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf)，CC BY-NC 4.0"
          },
          {
            "项目": "隐私政策",
            "说明": "未找到"
          }
        ],
        note: "2.2.1 发布于 2026 年 11 月 29 日。此后主分支的改动在查阅时尚未发布。"
      },
      setup: {
        id: "setup",
        title: "如何设置 NeuralNote",
        content: [
          "**步骤依照 README。**"
        ],
        numberedItems: [
          "从 [neuralnote.co](https://neuralnote.co/) 下载对应系统的安装包并安装；Linux 运行 `./install.sh`。",
          "打开 NeuralNote，在应用内下载模型。",
          "从输入或 DAW 音轨录音，或拖入文件（.wav、.aiff、.flac、.mp3、.ogg，macOS 支持 .m4a）。",
          "选择乐器或 “Automatic”，点击 “Transcribe”。",
          "试听结果后，把 MIDI 拖到音轨或保存为文件。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**依据项目网站和 README。**"
        ],
        items: [
          "支持 35 个乐器组的**多乐器转写**。",
          "**钢琴卷帘和内置合成器**，便于对照原录音。",
          "**DAW 流程**：按乐器分轨拖出 MIDI，或保存文件。",
          "**GPU 或 CPU**：macOS 用 Metal，Windows 和 Linux 用 Vulkan，或处理器。",
          "转写可**暂停和继续**，重新打开工程后也可以。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求与限制",
        content: [
          "**模型不随附，需要先下载一次。**"
        ],
        items: [
          "下载量约 210 MB（small）、620 MB（medium）或 2.7 GB（large）。",
          "作者在 Apple M1 Pro 的 GPU 上测得 small 约 3.5 倍实时，large 约 0.5 倍。",
          "medium 和 large 强烈建议用 GPU；large 不建议用 CPU。",
          "作者称只测试过少量机器和显卡，已有未解决的问题报告部分显卡会崩溃。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**转写在本机用 MuScriptor 运行，提供 small、medium、large 三种大小。**"
        ],
        items: [
          "用 “Model” 按钮切换、下载模型或打开文件夹。",
          "模型目录：`~/Library/NeuralNote/models`（macOS）、`%APPDATA%\\NeuralNote\\models`（Windows）、`~/.config/NeuralNote/models`（Linux）。",
          "主分支的 [README](https://github.com/DamRsn/NeuralNote#readme) 还介绍了第二个模型 Dettato（74 MB，权重为 Apache-2.0）；2.2.1 的发布说明未提及它。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**扒谱。**拖入一首歌，在内置合成器中单独播放某一乐器。",
          "**在 DAW 中重建编曲。**拖出 MIDI，每种乐器一轨。",
          "**核对准确度。**把原音频与合成音符混合对比。",
          "**长文件。**暂停转写，重新打开工程后仍可继续。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在 Intel Mac 上用 GPU 运行 2.2.1。**请按上文选择 CPU。",
          "**重命名模型文件。**NeuralNote 只识别名称和大小与其下载文件一致的文件。",
          "**明知乐器却保留 “Automatic”。**README 称指定正确乐器往往效果更好。",
          "**以为所有 GPU 都能用。**有用户反馈 RTX 5090 在 2.2.0 上仍会崩溃（[issue 247](https://github.com/DamRsn/NeuralNote/issues/247)）；遇到时可在 Settings、Compute device 中改用 CPU。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**项目称转写在本机完成，音频不会离开电脑。** 应用联网用于下载模型和检查更新；在 2.2.1 代码中可见对 GitHub 的更新检查，未发现分析统计库。",
          "官网还链接了 Kyutai 托管的模型在线演示，它在对方服务器上运行，并非本地应用。"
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
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "分轨；不输出 MIDI"
          },
          {
            "应用": "[Remiqora](/zh/power-local-llm/remiqora-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "带分轨和多轨编辑器的本地音乐工作室"
          },
          {
            "应用": "[Neural Amp Modeler](/zh/power-local-llm/neural-amp-modeler-review)",
            "平台": "macOS, Windows",
            "价格／许可证": "免费 / MIT",
            "主要区别": "音箱与踏板建模插件；用途不同"
          }
        ],
        note: "这些是相关音频工具，并非音频转 MIDI 的直接替代品。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "NeuralNote 免费吗？",
            a: "程序免费。所需权重按 CC BY-NC 4.0 可免费用于非商业用途。"
          },
          {
            q: "能在我的 DAW 里用吗？",
            a: "提供 macOS、Windows、Linux 的 VST3，macOS 的 AU，以及独立应用。"
          },
          {
            q: "能识别速度或力度吗？",
            a: "2.2.1 版不支持：项目称模型预测每个音符的起止、音高和乐器。力度估计于 2026 年 12 月 30 日合并到主分支。"
          },
          {
            q: "旧版本有何不同？",
            a: "第 1 版用 Spotify 的 Basic Pitch，一次只处理一种乐器，旧版仍在 GitHub 上。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "NeuralNote 是免费且持续开发的工具，无需上传即可从录音中得到多乐器 MIDI。关键限制是模型许可：适合爱好、学习等非商业用途，商用应先厘清条款。Intel Mac 用户在修复版发布前请使用 CPU。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[NeuralNote 官网](https://neuralnote.co/)，查阅于 2026 年 12 月 25 日。",
          "[README](https://github.com/DamRsn/NeuralNote#readme)、[2.2.1 版本](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) 和 [Intel Mac 改动](https://github.com/DamRsn/NeuralNote/pull/291)，查阅于 2026 年 12 月 25 日。",
          "[模型文件](https://huggingface.co/DamRsn/muscriptor-gguf) 与 [署名及条件](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)，查阅于 2026 年 12 月 25 日。",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review) — 本机分轨。",
          "[Remiqora 评测](/zh/power-local-llm/remiqora-review) — 本地音乐工作室。",
          "[Neural Amp Modeler 评测](/zh/power-local-llm/neural-amp-modeler-review) — 音箱建模插件。",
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
    title: "مراجعة NeuralNote: تحويل المزج الكامل إلى MIDI محليًا",
    seoTitle: "مراجعة NeuralNote: تحويل المزج الكامل إلى MIDI محليًا",
    intro: "NeuralNote إضافة مجانية (VST3 وAU) وتطبيق مستقل من Damien Ronssin يحوّل التسجيلات، بما فيها المزج الكامل، إلى نوتات MIDI على جهازك. الشيفرة برخصة Apache-2.0، ويقول [README](https://github.com/DamRsn/NeuralNote#readme) إن نموذج MuScriptor للاستخدام غير التجاري فقط. أحدث إصدار هو 2.2.1 بتاريخ 29 نوفمبر 2026، وفي الفرع الرئيسي التزام بتاريخ 30 ديسمبر 2026.",
    metaDescription: "مراجعة NeuralNote: إضافة مجانية محلية تحوّل المزج الكامل إلى MIDI مرتّبًا حسب الآلة. الإعداد وأحجام النماذج ورخصة النموذج والمتطلبات.",
    twitterDescription: "مراجعة NeuralNote: حوّل المزج الكامل إلى MIDI حسب الآلة على جهازك. الإعداد والنماذج والرخصة.",
    audience: "للموسيقيين والمنتجين الذين يريدون MIDI دون رفع الصوت ويحتاجون إلى معرفة قيد الرخصة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة NeuralNote",
    targetKeywords: [
      "neuralnote",
      "مراجعة neuralnote",
      "إضافة تحويل الصوت إلى midi",
      "neuralnote vst3",
      "تحميل neuralnote",
      "تحويل الصوت إلى midi مجانًا",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**وفق [README](https://github.com/DamRsn/NeuralNote#readme)، يحوّل NeuralNote المزج الكامل إلى نوتات MIDI مجمّعة حسب الآلة على جهازك.** **رخصة Apache-2.0 تغطي شيفرة البرنامج؛ وأوزان MuScriptor برخصة CC BY-NC 4.0 للاستخدام غير التجاري.**",
    quickAnswerTop: {
      ar: {
        question: "هل أستخدمه في أعمال موسيقية تجارية؟",
        answer: "يقول المشروع إن أوزان MuScriptor للاستخدام غير التجاري فقط. ضمن هذا الحد يحوّل NeuralNote المزج الكامل إلى MIDI مرتّب حسب الآلة على جهازك. إن كان استخدامك قد يكون تجاريًا فاسأل أصحاب الحقوق.",
        bullets: [
          "إضافة مجانية (VST3 وAU) وتطبيق مستقل.",
          "الإصدار 2.2.1 بتاريخ 29 نوفمبر 2026.",
          "تنزيل النموذج من نحو 210 MB إلى 2.7 GB.",
          "بحسب المشروع لا يغادر الصوت حاسوبك."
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
        label: "قبل تثبيت NeuralNote",
        anchor: "before-you-install"
      },
      {
        label: "ما هو NeuralNote؟",
        anchor: "what-is-neuralnote"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد NeuralNote",
        anchor: "setup"
      },
      {
        label: "الميزات التي تصفها المصادر",
        anchor: "key-features"
      },
      {
        label: "المتطلبات والقيود",
        anchor: "requirements"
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
            text: "NeuralNote إضافة صوتية وتطبيق مجاني يحوّل التسجيلات، حتى المزج الكامل، إلى نوتات MIDI مرتبة حسب الآلة."
          },
          {
            type: "plain-terms",
            text: "تعطيه تسجيلًا فيكتب لك النوتات بصيغة MIDI على جهازك."
          }
        ],
        items: [
          "الصيانة: الإصدار 2.2.1 (29 نوفمبر 2026) والتزام في 30 ديسمبر 2026.",
          "النموذج: MuScriptor من Kyutai وMirelo بثلاثة أحجام تُنزَّل من داخل التطبيق.",
          "الصيغ: VST3 وAU وتطبيق مستقل، مع سحب MIDI أو حفظه.",
          "الرخص: الشيفرة Apache-2.0، وأوزان النموذج CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum برنامج NeuralNote عمليًا. تستند هذه المراجعة إلى الموقع الرسمي والمستودع وصفحات النموذج."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت NeuralNote",
        content: "**تحقق من أمرين: ماذا ستفعل بملفات MIDI، وأي Mac لديك.**",
        items: [
          "الرخصة: وفق [README](https://github.com/DamRsn/NeuralNote#readme) أوزان النموذج برخصة CC BY-NC 4.0، أي للاستخدام غير التجاري فقط.",
          "يضيف مطوّرو النموذج الأصلي شروط استخدام، منها أن تملك حقوق الموسيقى التي تفرّغها. [صفحة التنزيل التي يستخدمها NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) تقتبسها للعلم وتقول إنها تمنح الملفات برخصة CC BY-NC 4.0 وحدها.",
          "أجهزة Intel Mac: يذكر [تعديل دُمج في 25 ديسمبر 2026](https://github.com/DamRsn/NeuralNote/pull/291) أن التفريغ على معالج الرسوميات يعطي نوتات خاطئة. لم يدخل في 2.2.1، فاختر CPU من Settings ثم Compute device.",
          "مثبّت Windows غير موقّع، وقد يظهر تحذير عند أول تشغيل.",
          "بديل: [Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) يفصل المزج إلى مسارات أولًا ولا ينتج MIDI."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "ما هو NeuralNote؟",
        content: [
          "**يأخذ NeuralNote صوتًا مسجلًا من ملف أو مدخل أو مسار في برنامج الصوت، وينتج نوتات MIDI مجمّعة حسب الآلة.** تختار الآلات أو تدعه يكتشفها، ثم تستمع وتمزج وتصدّر.",
          "استبدل الإصدار 2 نموذج Basic Pitch من Spotify بنموذج MuScriptor. الإصدار 2.2.1 لا يقدّر شدة العزف ولا السرعة ولا الميزان ولا المقام، ولا يفرّغ الإدخال المباشر لحظيًا. يضيف [تغيير دُمج في 30 ديسمبر 2026](https://github.com/DamRsn/NeuralNote/pull/297) تقدير الشدة في الفرع الرئيسي، ولم يصدر بعد."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**NeuralNote مجاني من الموقع الرسمي الذي يحيل إلى ملفات الإصدار على GitHub.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "macOS 11 أو أحدث",
            "التفاصيل": "ملف .pkg لـ Apple Silicon أو Intel: تطبيق وVST3 وAU"
          },
          {
            "البند": "Windows x64",
            "التفاصيل": "مثبّت .exe: تطبيق وVST3"
          },
          {
            "البند": "Linux x64",
            "التفاصيل": "ملف .tar.gz مع install.sh، ويتطلب glibc 2.35 أو أحدث"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote)، Apache-2.0"
          },
          {
            "البند": "ملفات النموذج",
            "التفاصيل": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf)، CC BY-NC 4.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم توجد"
          }
        ],
        note: "الإصدار 2.2.1 بتاريخ 29 نوفمبر 2026. تغييرات الفرع الرئيسي اللاحقة لم تكن قد صدرت وقت القراءة."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد NeuralNote",
        content: [
          "**يتبع الترتيب ملف README.**"
        ],
        numberedItems: [
          "نزّل مثبّت نظامك من [neuralnote.co](https://neuralnote.co/) وثبّته؛ وعلى Linux شغّل `./install.sh`.",
          "افتح NeuralNote ونزّل نموذجًا من داخل التطبيق.",
          "سجّل من مدخل أو مسار في DAW، أو أفلت ملفًا (.wav و.aiff و.flac و.mp3 و.ogg، و.m4a على macOS).",
          "اختر الآلات أو «Automatic» ثم انقر «Transcribe».",
          "استمع إلى النتيجة ثم اسحب MIDI إلى مسار أو احفظ الملف."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**وفق موقع المشروع وملف README.**"
        ],
        items: [
          "**تفريغ متعدد الآلات** بـ 35 مجموعة آلات.",
          "**لفافة بيانو ومولّد صوت مدمج** للمقارنة بالتسجيل.",
          "**العمل مع برنامج الصوت:** اسحب MIDI بمسار لكل آلة أو احفظه في ملف.",
          "**GPU أو CPU:** Metal على macOS وVulkan على Windows وLinux أو المعالج.",
          "**إيقاف مؤقت واستئناف** حتى بعد إعادة فتح المشروع."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات والقيود",
        content: [
          "**النموذج غير مرفق ويُنزَّل مرة واحدة.**"
        ],
        items: [
          "أحجام التنزيل نحو 210 MB (small) و620 MB (medium) و2.7 GB (large).",
          "قاس المطوّر على GPU في Apple M1 Pro نحو 3.5 أضعاف الزمن الحقيقي للنموذج الصغير و0.5 للكبير.",
          "يُنصح بشدة بمعالج رسوميات لنموذجي medium وlarge، ولا يُنصح بالكبير على CPU.",
          "يقول المطوّر إن أجهزة قليلة اختُبرت، وتوجد بلاغات مفتوحة عن أعطال GPU على بعض البطاقات."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يجري التفريغ محليًا بنموذج MuScriptor بأحجام small وmedium وlarge.**"
        ],
        items: [
          "زر «Model» للتبديل والتنزيل وفتح المجلد.",
          "مجلد النماذج: `~/Library/NeuralNote/models` (macOS)، `%APPDATA%\\NeuralNote\\models` (Windows)، `~/.config/NeuralNote/models` (Linux).",
          "يصف [README](https://github.com/DamRsn/NeuralNote#readme) في الفرع الرئيسي أيضًا نموذجًا ثانيًا هو Dettato (74 ميجابايت، أوزانه Apache-2.0)؛ ولا تذكره ملاحظات الإصدار 2.2.1."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**تعلّم جزء بالسمع.** أفلت أغنية ثم اعزل آلة واحدة في المُركِّب المدمج.",
          "**إعادة بناء التوزيع في DAW.** اسحب MIDI بمسار لكل آلة.",
          "**التحقق من الدقة.** امزج الصوت الأصلي مع النوتات المُركَّبة وقارن.",
          "**الملفات الطويلة.** أوقف التفريغ مؤقتًا ثم استأنفه، حتى بعد إعادة فتح المشروع."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام GPU على Mac بمعالج Intel مع 2.2.1.** اختر CPU كما ورد أعلاه.",
          "**إعادة تسمية ملفات النموذج.** لا يتعرف NeuralNote إلا على الملفات المطابقة لاسم تنزيلاته وحجمها.",
          "**ترك «Automatic» مع معرفتك بالآلات.** يقول README إن تحديدها الصحيح يعطي غالبًا نتائج أفضل.",
          "**افتراض أن كل GPU يعمل.** يبلّغ مستخدم عن انهيارات على RTX 5090 استمرت مع 2.2.0 ([issue 247](https://github.com/DamRsn/NeuralNote/issues/247))؛ وعندها جرّب CPU من Settings، Compute device."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**بحسب المشروع يعمل التفريغ على جهازك ولا يغادره الصوت.** يتصل التطبيق لتنزيل النماذج والتحقق من التحديثات، وفي شيفرة 2.2.1 فحص التحديث عبر GitHub ولا مكتبة تحليلات.",
          "يحيل الموقع أيضًا إلى عرض تجريبي مستضاف للنموذج لدى Kyutai يعمل على خوادمهم، وهو ليس التطبيق المحلي."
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
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "فصل المسارات دون MIDI"
          },
          {
            "التطبيق": "[Remiqora](/ar/power-local-llm/remiqora-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "استوديو موسيقى محلي مع فصل ومحرر متعدد المسارات"
          },
          {
            "التطبيق": "[Neural Amp Modeler](/ar/power-local-llm/neural-amp-modeler-review)",
            "المنصات": "macOS, Windows",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "إضافة لنمذجة المضخمات والدواسات، ووظيفتها مختلفة"
          }
        ],
        note: "هذه أدوات صوتية ذات صلة، وليست بدائل مباشرة لتحويل الصوت إلى MIDI."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل NeuralNote مجاني؟",
            a: "نعم، البرنامج مجاني. والأوزان اللازمة مجانية للاستخدام غير التجاري وفق CC BY-NC 4.0."
          },
          {
            q: "هل يعمل في برنامج الصوت لدي؟",
            a: "يتوفر VST3 على macOS وWindows وLinux، وAU على macOS، وتطبيق مستقل."
          },
          {
            q: "هل يكتشف السرعة أو شدة العزف؟",
            a: "ليس في الإصدار 2.2.1: يقول المشروع إن النموذج يتنبأ ببداية كل نوتة ونهايتها وطبقتها وآلتها. دُمج تقدير الشدة في الفرع الرئيسي في 30 ديسمبر 2026."
          },
          {
            q: "هل تختلف الإصدارات القديمة؟",
            a: "استخدم الإصدار 1 نموذج Basic Pitch لآلة واحدة كل مرة، ولا تزال إصداراته على GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "NeuralNote وسيلة مجانية ومستمرة التطوير للحصول على MIDI متعدد الآلات من تسجيل دون رفعه. القيد الحاسم هو رخصة النموذج: يناسب الهواية والتعلّم والعمل غير التجاري، وعلى المستخدم التجاري توضيح الشروط أولًا. على أجهزة Intel Mac استخدم CPU حتى يصدر إصدار مصحح."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع NeuralNote](https://neuralnote.co/)، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme) و[الإصدار 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) و[تعديل أجهزة Intel Mac](https://github.com/DamRsn/NeuralNote/pull/291)، قُرئت في 25 ديسمبر 2026.",
          "[ملفات النموذج](https://huggingface.co/DamRsn/muscriptor-gguf) و[النسبة والشروط](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)، قُرئت في 25 ديسمبر 2026.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — فصل المسارات على جهازك.",
          "[مراجعة Remiqora](/ar/power-local-llm/remiqora-review) — استوديو موسيقى محلي.",
          "[مراجعة Neural Amp Modeler](/ar/power-local-llm/neural-amp-modeler-review) — إضافة لنمذجة المضخمات.",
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
    title: "NeuralNote 리뷰: 믹스를 악기별 MIDI로",
    seoTitle: "NeuralNote 리뷰: 믹스를 악기별 MIDI로",
    intro: "NeuralNote는 Damien Ronssin이 만든 무료 플러그인(VST3, AU)이자 단독 앱으로, 완성 믹스를 포함한 녹음을 내 컴퓨터에서 MIDI 노트로 바꿉니다. 코드는 Apache-2.0이며, [README](https://github.com/DamRsn/NeuralNote#readme)에 따르면 MuScriptor 모델은 비상업적 용도로만 쓸 수 있습니다. 최신 릴리스는 2026년 11월 29일의 2.2.1이고, 메인 브랜치에는 2026년 12월 30일 커밋이 있습니다.",
    metaDescription: "NeuralNote 리뷰: 완성 믹스를 악기별로 채보하는 무료 로컬 오디오-MIDI 플러그인. 설치, 모델 용량, 모델 라이선스, 요구 사항.",
    twitterDescription: "NeuralNote 리뷰: 완성 믹스를 내 컴퓨터에서 악기별 MIDI로. 설치, 모델, 라이선스.",
    audience: "오디오를 올리지 않고 MIDI가 필요한 연주자와 제작자를 위해 라이선스 제한을 정리합니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NeuralNote 리뷰",
    targetKeywords: [
      "neuralnote",
      "neuralnote 사용법",
      "오디오 midi 변환 플러그인",
      "neuralnote vst3",
      "neuralnote 다운로드",
      "음원 midi 변환 무료",
      "muscriptor"
    ],
    current_models_mentioned: [
      "MuScriptor"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**[README](https://github.com/DamRsn/NeuralNote#readme)에 따르면 NeuralNote는 완성 믹스를 내 컴퓨터에서 악기별로 묶은 MIDI 노트로 바꿉니다.** **Apache-2.0은 프로그램 코드에 적용되며, MuScriptor 가중치는 CC BY-NC 4.0(비상업적 용도)입니다.**",
    quickAnswerTop: {
      ko: {
        question: "상업 음악 작업에 써도 됩니까?",
        answer: "프로젝트에 따르면 MuScriptor 가중치는 비상업적 용도로만 쓸 수 있습니다. 그 범위 안에서 NeuralNote는 완성 믹스를 내 컴퓨터에서 악기별 MIDI로 바꿉니다. 상업적 사용 가능성이 있으면 권리자에게 확인하세요.",
        bullets: [
          "무료 플러그인(VST3, AU)과 단독 앱.",
          "2.2.1, 2026년 11월 29일 출시.",
          "모델 다운로드 약 210 MB~2.7 GB.",
          "프로젝트에 따르면 오디오는 기기를 벗어나지 않습니다."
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
        label: "NeuralNote 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "NeuralNote란?",
        anchor: "what-is-neuralnote"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "NeuralNote 설정 방법",
        anchor: "setup"
      },
      {
        label: "자료에 설명된 기능",
        anchor: "key-features"
      },
      {
        label: "요구 사항과 제한",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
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
            text: "NeuralNote는 완성된 믹스를 포함한 녹음을 악기별 MIDI 노트로 채보하는 무료 오디오 플러그인 겸 앱입니다."
          },
          {
            type: "plain-terms",
            text: "녹음을 넣으면 내 기기에서 음표를 MIDI로 적어 줍니다."
          }
        ],
        items: [
          "유지 관리: 2.2.1(2026년 11월 29일), 2026년 12월 30일 커밋.",
          "모델: Kyutai와 Mirelo의 MuScriptor 세 가지 크기를 앱에서 내려받습니다.",
          "형식: VST3, AU, 단독 앱. MIDI는 끌어 놓거나 저장.",
          "라이선스: 코드 Apache-2.0, 모델 가중치 CC BY-NC 4.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 NeuralNote를 직접 테스트하지 않았습니다. 이 리뷰는 공식 사이트, 저장소, 모델 페이지를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "NeuralNote 설치 전 확인",
        content: "**두 가지를 먼저 확인하십시오. MIDI의 용도와 사용 중인 Mac 종류입니다.**",
        items: [
          "라이선스: [README](https://github.com/DamRsn/NeuralNote#readme)에 따르면 모델 가중치는 CC BY-NC 4.0으로 비상업적 용도만 가능합니다.",
          "원 모델 제작자는 채보하는 음악의 권리를 보유해야 한다는 등의 사용 조건을 덧붙였습니다. [NeuralNote가 쓰는 배포 페이지](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)는 이를 참고로 인용하며 파일은 CC BY-NC 4.0만으로 제공한다고 밝힙니다.",
          "Intel Mac: [2026년 12월 25일 반영된 변경](https://github.com/DamRsn/NeuralNote/pull/291)에 따르면 GPU 채보 시 음이 틀리게 나옵니다. 2.2.1에는 없으므로 Settings, Compute device에서 CPU를 고르십시오.",
          "Windows 설치 파일은 코드 서명이 없어 처음 실행할 때 경고가 뜰 수 있습니다.",
          "대안: [Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)는 먼저 믹스를 분리하지만 MIDI는 만들지 않습니다."
        ]
      },
      overview: {
        id: "what-is-neuralnote",
        title: "NeuralNote란?",
        content: [
          "**NeuralNote는 파일, 입력, DAW 트랙의 녹음에서 악기별 MIDI 노트를 만듭니다.** 악기를 고르거나 자동 감지한 뒤 들어 보고 조정해 내보냅니다.",
          "버전 2는 Spotify의 Basic Pitch를 MuScriptor로 바꿨습니다. 2.2.1은 벨로시티, 템포, 박자, 조성을 추정하지 않으며 라이브 입력을 실시간으로 채보하지 않습니다. [2026년 12월 30일 병합된 변경](https://github.com/DamRsn/NeuralNote/pull/297)이 메인 브랜치에 벨로시티 추정을 추가했으나 아직 릴리스되지 않았습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**NeuralNote는 공식 사이트에서 무료로 받을 수 있고 GitHub 릴리스 파일로 연결합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "macOS 11 이상",
            "내용": "Apple Silicon 또는 Intel용 .pkg: 앱, VST3, AU"
          },
          {
            "항목": "Windows x64",
            "내용": ".exe 설치 파일: 앱과 VST3"
          },
          {
            "항목": "Linux x64",
            "내용": "install.sh가 든 .tar.gz, glibc 2.35 이상"
          },
          {
            "항목": "웹사이트",
            "내용": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            "항목": "모델 파일",
            "내용": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "찾지 못함"
          }
        ],
        note: "2.2.1은 2026년 11월 29일 출시입니다. 이후 메인 브랜치 변경은 확인 시점에 아직 출시되지 않았습니다."
      },
      setup: {
        id: "setup",
        title: "NeuralNote 설정 방법",
        content: [
          "**순서는 README를 따릅니다.**"
        ],
        numberedItems: [
          "[neuralnote.co](https://neuralnote.co/)에서 운영체제에 맞는 설치 파일을 받아 설치합니다. Linux는 `./install.sh`를 실행합니다.",
          "NeuralNote를 열고 앱 안에서 모델을 내려받습니다.",
          "입력이나 DAW 트랙에서 녹음하거나 파일을 끌어다 놓습니다(.wav, .aiff, .flac, .mp3, .ogg, macOS는 .m4a).",
          "악기를 고르거나 “Automatic”을 선택하고 “Transcribe”를 누릅니다.",
          "결과를 들어 본 뒤 MIDI를 트랙에 끌어다 놓거나 저장합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**프로젝트 사이트와 README 기준입니다.**"
        ],
        items: [
          "35개 악기 그룹의 **다중 악기 채보**.",
          "녹음과 비교하는 **피아노 롤과 내장 신시사이저**.",
          "**DAW 작업:** 악기별 트랙으로 MIDI를 끌어 놓거나 파일로 저장.",
          "**GPU 또는 CPU:** macOS는 Metal, Windows와 Linux는 Vulkan, 또는 CPU.",
          "세션을 다시 열어도 **일시 정지와 재개** 가능."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항과 제한",
        content: [
          "**모델은 포함되지 않아 한 번 내려받아야 합니다.**"
        ],
        items: [
          "다운로드는 약 210 MB(small), 620 MB(medium), 2.7 GB(large)입니다.",
          "개발자는 Apple M1 Pro GPU에서 small 약 3.5배속, large 약 0.5배속을 측정했습니다.",
          "medium과 large는 GPU를 강력히 권장하며 large는 CPU 비권장입니다.",
          "개발자는 시험한 기기와 GPU가 적다고 밝히며, 일부 카드의 GPU 충돌이 열린 이슈로 보고되어 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**채보는 MuScriptor(small, medium, large)로 로컬에서 실행됩니다.**"
        ],
        items: [
          "“Model” 버튼으로 전환, 다운로드, 폴더 열기를 합니다.",
          "모델 폴더: `~/Library/NeuralNote/models`(macOS), `%APPDATA%\\NeuralNote\\models`(Windows), `~/.config/NeuralNote/models`(Linux).",
          "메인 브랜치 [README](https://github.com/DamRsn/NeuralNote#readme)에는 두 번째 모델 Dettato(74 MB, 가중치 Apache-2.0)도 설명되어 있습니다. 2.2.1 릴리스 노트에는 언급이 없습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**귀로 따기.** 곡을 넣고 내장 신시사이저에서 한 악기만 솔로로 듣습니다.",
          "**DAW에서 편곡 재구성.** 악기별 한 트랙으로 MIDI를 끌어옵니다.",
          "**정확도 확인.** 원본 오디오와 합성 노트를 섞어 비교합니다.",
          "**긴 파일.** 채보를 일시 정지하고 세션을 다시 연 뒤에도 이어서 합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**2.2.1에서 Intel Mac의 GPU 사용.** 위 안내대로 CPU를 선택하세요.",
          "**모델 파일 이름 바꾸기.** NeuralNote는 자체 다운로드와 이름과 크기가 일치하는 파일만 인식합니다.",
          "**악기를 알면서 “Automatic”으로 두기.** README는 정확히 지정하면 결과가 대체로 더 좋다고 설명합니다.",
          "**모든 GPU가 작동한다고 가정하기.** RTX 5090에서 2.2.0에서도 충돌이 계속된다는 보고가 있습니다([이슈 247](https://github.com/DamRsn/NeuralNote/issues/247)). 그럴 때는 Settings, Compute device에서 CPU를 사용해 보세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**프로젝트에 따르면 채보는 내 컴퓨터에서 실행되고 오디오는 벗어나지 않습니다.** 모델 다운로드와 업데이트 확인에만 접속하며, 2.2.1 코드에는 GitHub 업데이트 확인이 있고 분석 라이브러리는 없었습니다.",
          "사이트는 Kyutai가 호스팅하는 모델 데모도 연결합니다. 그 데모는 상대 서버에서 동작하며 로컬 앱이 아닙니다."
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
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "트랙 분리, MIDI 없음"
          },
          {
            "앱": "[Remiqora](/ko/power-local-llm/remiqora-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스템과 멀티트랙 편집기를 갖춘 로컬 음악 스튜디오"
          },
          {
            "앱": "[Neural Amp Modeler](/ko/power-local-llm/neural-amp-modeler-review)",
            "플랫폼": "macOS, Windows",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "앰프·페달 모델링 플러그인, 용도가 다름"
          }
        ],
        note: "관련 오디오 도구이며, 오디오-MIDI 변환의 직접 대체품은 아닙니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "NeuralNote는 무료입니까?",
            a: "네, 프로그램은 무료입니다. 필요한 가중치는 CC BY-NC 4.0에 따라 비상업적 용도로 무료입니다."
          },
          {
            q: "내 DAW에서 됩니까?",
            a: "macOS, Windows, Linux용 VST3, macOS용 AU, 단독 앱이 있습니다."
          },
          {
            q: "템포나 벨로시티를 감지합니까?",
            a: "2.2.1에서는 하지 않습니다. 프로젝트에 따르면 모델은 각 노트의 시작, 끝, 음높이, 악기를 예측합니다. 벨로시티 추정은 2026년 12월 30일 메인 브랜치에 병합되었습니다."
          },
          {
            q: "이전 버전은 다릅니까?",
            a: "버전 1은 Spotify의 Basic Pitch로 한 번에 한 악기였고 릴리스는 GitHub에 남아 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "NeuralNote는 녹음을 올리지 않고 다중 악기 MIDI를 얻는 무료 도구로 개발이 계속되고 있습니다. 핵심 제한은 모델 라이선스입니다. 취미, 학습 등 비상업 작업에 맞으며 상업 사용자는 조건을 먼저 확인해야 합니다. Intel Mac에서는 수정판이 나올 때까지 CPU를 쓰십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[NeuralNote 웹사이트](https://neuralnote.co/), 2026년 12월 25일 확인.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [릴리스 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1), [Intel Mac 변경](https://github.com/DamRsn/NeuralNote/pull/291), 2026년 12월 25일 확인.",
          "[모델 파일](https://huggingface.co/DamRsn/muscriptor-gguf)과 [저작자 표시 및 조건](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), 2026년 12월 25일 확인.",
          "[Pull request 297](https://github.com/DamRsn/NeuralNote/pull/297), [issue 247](https://github.com/DamRsn/NeuralNote/issues/247)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review) — 내 컴퓨터에서 트랙 분리.",
          "[Remiqora 리뷰](/ko/power-local-llm/remiqora-review) — 로컬 음악 스튜디오.",
          "[Neural Amp Modeler 리뷰](/ko/power-local-llm/neural-amp-modeler-review) — 앰프 모델링 플러그인.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
