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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://neuralnote.co/",
    "nugget": {
      "angle": "free code, non-commercial model",
      "fact": "NeuralNote code is Apache-2.0, but the MuScriptor model weights it downloads are CC BY-NC 4.0 and may only be used non-commercially.",
      "sourceUrl": "https://github.com/DamRsn/NeuralNote#readme",
      "readDate": "2026-12-25"
    },
    "title": "NeuralNote Review: Free Code, Non-Commercial Model",
    "seoTitle": "NeuralNote Review: Free Code, Non-Commercial Model",
    "intro": "NeuralNote is a free plug-in (VST3, AU) and standalone app by Damien Ronssin that turns recordings into MIDI notes on your own computer. Its code is Apache-2.0, but the [README](https://github.com/DamRsn/NeuralNote#readme) says the transcription model may only be used non-commercially. The latest release is 2.2.1 of 29 November 2026, and the last commit on the main branch is dated 25 December 2026. PromptQuorum has read the site, code and model pages but has not installed or tested NeuralNote.",
    "metaDescription": "NeuralNote review: free local audio-to-MIDI plug-in. Why its model is non-commercial only, the Intel Mac GPU issue, model sizes and requirements.",
    "twitterDescription": "NeuralNote turns audio into MIDI on your computer. The code is open, but the model is non-commercial only.",
    "audience": "Musicians and producers who want MIDI from recordings without uploading audio, and need to know the licence limit.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "NeuralNote review",
    "targetKeywords": [
      "neuralnote review",
      "neuralnote",
      "audio to midi plugin",
      "neuralnote vst3",
      "neuralnote download",
      "audio to midi free",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNote turns audio into MIDI on your own computer, but its model is licensed for non-commercial use only.** **The Apache-2.0 licence covers the program code, not the weights.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I use NeuralNote for commercial music work?",
        "answer": "The project says the MuScriptor model weights may only be used non-commercially. The code is Apache-2.0, but transcription needs those weights. Ask the rights holders if your use may be commercial.",
        "bullets": [
          "Free plug-in (VST3, AU) and standalone app.",
          "Release 2.2.1, dated 29 November 2026.",
          "Model download from about 210 MB to 2.7 GB.",
          "Audio stays on your computer, per the project."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install NeuralNote",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is NeuralNote?",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote is a free audio plug-in and app that transcribes recordings, including full mixes, into MIDI notes sorted by instrument."
          },
          {
            "type": "plain-terms",
            "text": "You give it a recording and it writes down the notes for you as MIDI, on your own machine."
          }
        ],
        "items": [
          "Maintenance: release 2.2.1 (29 November 2026) and a commit on 25 December 2026, so no stale-project warning applies.",
          "Model: MuScriptor from Kyutai and Mirelo in three sizes, downloaded from inside the app.",
          "Formats: VST3, AU and standalone; MIDI drag-and-drop or file export.",
          "Licences: code Apache-2.0; model weights CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the official site, the repository and the model pages, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked NeuralNote."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install NeuralNote",
        "content": "**Check two things first: what you want to do with the MIDI, and which Mac you have.**",
        "items": [
          "Not said up front: the model weights are CC BY-NC 4.0, so non-commercial only, per the [README](https://github.com/DamRsn/NeuralNote#readme).",
          "The original model makers also add conditions of use, including that you need the rights to the music you transcribe. The [download NeuralNote uses](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) quotes them for information and states it grants the files under CC BY-NC 4.0 alone.",
          "Intel Macs: a [change merged on 25 December 2026](https://github.com/DamRsn/NeuralNote/pull/291) says GPU transcription gives wrong notes there. It was not in release 2.2.1, so select the CPU under Settings, Compute device.",
          "The Windows installer is not code signed, so Windows may warn you on first run.",
          "Alternatives: [Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) splits a mix into stems first; it does not produce MIDI."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "What Is NeuralNote?",
        "content": [
          "**NeuralNote takes recorded audio, from a file, an input or a DAW track, and produces MIDI notes grouped by instrument.** You pick the instruments or let it detect them, then play back, mix and export.",
          "Version 2 replaced Spotify’s Basic Pitch with MuScriptor. The project states it does not estimate velocity, tempo, time signature or key, and does not transcribe live input in real time."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**NeuralNote is free to download from the official site, which links the GitHub release files.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS 11 or later",
            "Details": ".pkg for Apple Silicon or Intel: standalone, VST3, AU"
          },
          {
            "Item": "Windows x64",
            "Details": ".exe installer: standalone and VST3"
          },
          {
            "Item": "Linux x64",
            "Details": ".tar.gz with install.sh; glibc 2.35 or later"
          },
          {
            "Item": "Website",
            "Details": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "Item": "Source code",
            "Details": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            "Item": "Model files",
            "Details": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "None found"
          }
        ],
        "note": "Release 2.2.1 of 29 November 2026. Changes on the main branch after it were not in a release when this was read."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the project’s site and README; none has been tested here.**"
        ],
        "items": [
          "**Multi-instrument transcription** with 35 instrument groups.",
          "**Piano roll and built-in synth** to check notes against the original recording.",
          "**DAW workflow:** drag MIDI out, one track per instrument, or save a file.",
          "**GPU or CPU:** Metal on macOS, Vulkan on Windows and Linux, or the processor.",
          "**Pause and resume** a transcription, also after reopening the session."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**The model is not included and must be downloaded once.**"
        ],
        "items": [
          "Downloads are about 210 MB (small), 620 MB (medium) or 2.7 GB (large).",
          "The maker measured about 3.5 times real time for the small model on an Apple M1 Pro GPU and about 0.5 times for the large one.",
          "A GPU is strongly recommended for medium and large; the large model is not recommended on CPU.",
          "The maker says only a few machines and GPUs have been tested, and open issues report GPU crashes on some cards."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the project, transcription runs on your machine and your audio never leaves it.** The app goes online to download models and to check for updates; a search of the 2.2.1 source found the update check against GitHub and no analytics library.",
          "The site also links a hosted demo of the model by Kyutai. That demo runs on their servers, so it is not the same as the local app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the sources, not from monitoring network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Stem separation; no MIDI output"
          },
          {
            "App": "[Remiqora](/power-local-llm/remiqora-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local music studio with stems and a multitrack editor"
          },
          {
            "App": "[Neural Amp Modeler](/power-local-llm/neural-amp-modeler-review)",
            "Platforms": "macOS, Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Amp and pedal modelling plug-in; a different job"
          }
        ],
        "note": "These are related audio tools, not direct audio-to-MIDI replacements. None was tested against NeuralNote."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is NeuralNote free?",
            "a": "Yes, the program is free. The model weights it needs are free for non-commercial use under CC BY-NC 4.0."
          },
          {
            "q": "Does it work in my DAW?",
            "a": "It comes as VST3 on macOS, Windows and Linux, as AU on macOS, and as a standalone app."
          },
          {
            "q": "Does it detect tempo or velocity?",
            "a": "No. The project says the model predicts note start, end, pitch and instrument only."
          },
          {
            "q": "Are older versions different?",
            "a": "Version 1 used Spotify’s Basic Pitch for one instrument at a time. Its releases are still on GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "NeuralNote is a free, actively developed way to get multi-instrument MIDI from a recording without uploading it. The limit that matters is the model licence: it suits hobby, study and other non-commercial work, and commercial users should clear the terms first. Intel Mac owners should use the CPU until a fixed release appears."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NeuralNote website](https://neuralnote.co/), read 25 December 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [release 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) and [change for Intel Macs](https://github.com/DamRsn/NeuralNote/pull/291), read 25 December 2026.",
          "[Model files](https://huggingface.co/DamRsn/muscriptor-gguf) and [attribution and conditions](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review) — stem separation on your computer.",
          "[Remiqora Review](/power-local-llm/remiqora-review) — local music studio.",
          "[Neural Amp Modeler Review](/power-local-llm/neural-amp-modeler-review) — amp modelling plug-in.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "NeuralNote Review: Free Code, Non-Commercial Model",
    "description": "NeuralNote review: free local audio-to-MIDI plug-in. Why its model is non-commercial only, the Intel Mac GPU issue, model sizes and requirements.",
    "url": "https://www.promptquorum.com/power-local-llm/neuralnote-review",
    "inLanguage": "en",
    "datePublished": "2026-12-25",
    "dateModified": "2026-12-25",
    "author": authorPerson(),
    "publisher": {
      "@type": "Organization",
      "name": "PromptQuorum",
      "url": "https://www.promptquorum.com"
    },
    "educationalLevel": "Beginner",
    "proficiencyLevel": "Beginner",
    "audience": {
      "@type": "Audience",
      "audienceType": "Musicians and producers who need MIDI from audio"
    },
    "about": [
      {
        "@type": "SoftwareApplication",
        "name": "NeuralNote"
      },
      {
        "@type": "Thing",
        "name": "Music transcription"
      },
      {
        "@type": "Thing",
        "name": "MIDI"
      },
      {
        "@type": "Thing",
        "name": "Audio plug-in"
      }
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.promptquorum.com/power-local-llm/neuralnote-review"
    }
  },
    "breadcrumbSchema": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.promptquorum.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Power Local LLM",
        "item": "https://www.promptquorum.com/power-local-llm"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "NeuralNote Review",
        "item": "https://www.promptquorum.com/power-local-llm/neuralnote-review"
      }
    ]
  }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNote Review: freier Code, Modell nicht kommerziell",
    "seoTitle": "NeuralNote Review: freier Code, Modell nicht kommerziell",
    "intro": "NeuralNote ist ein kostenloses Plug-in (VST3, AU) und eine eigenständige App von Damien Ronssin, die Aufnahmen auf Ihrem Rechner in MIDI-Noten verwandelt. Der Code steht unter Apache-2.0, laut [README](https://github.com/DamRsn/NeuralNote#readme) darf das Transkriptionsmodell aber nur nicht kommerziell genutzt werden. Das neueste Release ist 2.2.1 vom 29. November 2026, der letzte Commit im Hauptzweig vom 25. Dezember 2026. PromptQuorum hat Website, Code und Modellseiten gelesen, NeuralNote aber weder installiert noch getestet.",
    "metaDescription": "NeuralNote Review: kostenloses lokales Audio-zu-MIDI-Plug-in. Warum das Modell nicht kommerziell nutzbar ist, Intel-Mac-Problem, Größen und Systeme.",
    "twitterDescription": "NeuralNote macht aus Audio auf Ihrem Rechner MIDI. Der Code ist offen, das Modell nur nicht kommerziell nutzbar.",
    "audience": "Für Musikerinnen, Musiker und Produzenten, die MIDI ohne Upload wollen und die Lizenzgrenze kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "NeuralNote Review",
    "targetKeywords": [
      "neuralnote review",
      "neuralnote deutsch",
      "audio zu midi plugin",
      "neuralnote vst3",
      "neuralnote download",
      "audio in midi umwandeln kostenlos",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNote macht aus Audio auf Ihrem Rechner MIDI, das Modell ist aber nur für nicht kommerzielle Nutzung lizenziert.** **Die Apache-2.0-Lizenz gilt für den Programmcode, nicht für die Gewichte.**",
    "quickAnswerTop": {
      "de": {
        "question": "Darf ich NeuralNote für kommerzielle Musikarbeit nutzen?",
        "answer": "Laut Projekt dürfen die MuScriptor-Gewichte nur nicht kommerziell verwendet werden. Der Code ist Apache-2.0, die Transkription braucht aber diese Gewichte. Klären Sie kommerzielle Fälle mit den Rechteinhabern.",
        "bullets": [
          "Kostenloses Plug-in (VST3, AU) und eigenständige App.",
          "Release 2.2.1 vom 29. November 2026.",
          "Modell-Download etwa 210 MB bis 2,7 GB.",
          "Das Audio bleibt laut Projekt auf Ihrem Rechner."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von NeuralNote",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist NeuralNote?",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote ist ein kostenloses Audio-Plug-in und Programm, das Aufnahmen, auch komplette Mixe, in nach Instrumenten sortierte MIDI-Noten überträgt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben eine Aufnahme hinein und erhalten die Noten als MIDI, auf Ihrem eigenen Gerät."
          }
        ],
        "items": [
          "Pflege: Release 2.2.1 (29. November 2026) und ein Commit vom 25. Dezember 2026, daher keine Warnung vor einem stillen Projekt.",
          "Modell: MuScriptor von Kyutai und Mirelo in drei Größen, Download aus der App.",
          "Formate: VST3, AU und eigenständige App; MIDI per Ziehen oder als Datei.",
          "Lizenzen: Code Apache-2.0; Modellgewichte CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Übersicht stützt sich auf Website, Repository und Modellseiten, gelesen am 25. Dezember 2026. PromptQuorum hat NeuralNote nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von NeuralNote",
        "content": "**Klären Sie zwei Dinge: wofür Sie das MIDI brauchen und welchen Mac Sie haben.**",
        "items": [
          "Nicht sofort ersichtlich: Die Modellgewichte stehen laut [README](https://github.com/DamRsn/NeuralNote#readme) unter CC BY-NC 4.0, also nur nicht kommerziell.",
          "Die ursprünglichen Modellanbieter ergänzen Nutzungsbedingungen, unter anderem, dass Sie die Rechte an der transkribierten Musik brauchen. Der [von NeuralNote genutzte Download](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) zitiert sie zur Information und nennt CC BY-NC 4.0 als einzige Lizenz der Dateien.",
          "Intel-Macs: Eine [am 25. Dezember 2026 übernommene Änderung](https://github.com/DamRsn/NeuralNote/pull/291) sagt, dass die GPU-Transkription dort falsche Noten liefert. In Release 2.2.1 fehlt sie; wählen Sie unter Settings, Compute device die CPU.",
          "Der Windows-Installer ist nicht signiert; Windows kann beim ersten Start warnen.",
          "Alternative: [Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) trennt einen Mix vorher in Spuren, erzeugt aber kein MIDI."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "Was ist NeuralNote?",
        "content": [
          "**NeuralNote nimmt aufgenommenes Audio aus Datei, Eingang oder DAW-Spur und erzeugt MIDI-Noten nach Instrumenten.** Sie wählen Instrumente oder lassen sie erkennen, hören ab, mischen und exportieren.",
          "Version 2 ersetzte Spotifys Basic Pitch durch MuScriptor. Laut Projekt werden Anschlagstärke, Tempo, Taktart und Tonart nicht geschätzt, und Live-Eingang wird nicht in Echtzeit transkribiert."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**NeuralNote ist auf der offiziellen Website kostenlos; sie verlinkt die Release-Dateien bei GitHub.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "macOS 11 oder neuer",
            "Angaben": ".pkg für Apple Silicon oder Intel: App, VST3, AU"
          },
          {
            "Punkt": "Windows x64",
            "Angaben": "Installer .exe: App und VST3"
          },
          {
            "Punkt": "Linux x64",
            "Angaben": ".tar.gz mit install.sh; glibc 2.35 oder neuer"
          },
          {
            "Punkt": "Website",
            "Angaben": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            "Punkt": "Modelldateien",
            "Angaben": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "Keine gefunden"
          }
        ],
        "note": "Release 2.2.1 vom 29. November 2026. Spätere Änderungen im Hauptzweig waren beim Lesen noch nicht veröffentlicht."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen von Website und README; keine wurde hier getestet.**"
        ],
        "items": [
          "**Mehrinstrument-Transkription** mit 35 Instrumentengruppen.",
          "**Piano-Roll und eingebauter Synthesizer** zum Vergleich mit der Aufnahme.",
          "**DAW-Ablauf:** MIDI herausziehen, eine Spur je Instrument, oder speichern.",
          "**GPU oder CPU:** Metal unter macOS, Vulkan unter Windows und Linux, oder der Prozessor.",
          "**Pausieren und fortsetzen**, auch nach erneutem Öffnen des Projekts."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Das Modell ist nicht enthalten und muss einmal geladen werden.**"
        ],
        "items": [
          "Downloads: etwa 210 MB (small), 620 MB (medium) oder 2,7 GB (large).",
          "Der Entwickler maß auf der GPU eines Apple M1 Pro etwa 3,5-fache Echtzeit mit dem kleinen und etwa 0,5-fache mit dem großen Modell.",
          "Für medium und large wird eine GPU dringend empfohlen; large auf der CPU nicht.",
          "Laut Entwickler sind erst wenige Rechner und GPUs getestet; offene Meldungen berichten von GPU-Abstürzen auf einigen Karten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt läuft die Transkription auf Ihrem Rechner, und Ihr Audio verlässt ihn nicht.** Online geht die App zum Laden der Modelle und zur Update-Prüfung; eine Suche im Code von 2.2.1 fand die Prüfung bei GitHub und keine Analyse-Bibliothek.",
          "Die Website verlinkt zudem eine gehostete Demo des Modells von Kyutai. Sie läuft auf deren Servern und ist nicht die lokale App."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das ergibt sich aus den Quellen, nicht aus einer Netzwerkmessung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Trennt Spuren; kein MIDI"
          },
          {
            "App": "[Remiqora](/de/power-local-llm/remiqora-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokales Musikstudio mit Stems und Mehrspur-Editor"
          },
          {
            "App": "[Neural Amp Modeler](/de/power-local-llm/neural-amp-modeler-review)",
            "Plattformen": "macOS, Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Plug-in für Verstärker- und Pedalmodelle; andere Aufgabe"
          }
        ],
        "note": "Verwandte Audiowerkzeuge, kein direkter Ersatz für Audio-zu-MIDI. Keines wurde gegen NeuralNote getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist NeuralNote kostenlos?",
            "a": "Ja, das Programm ist kostenlos. Die nötigen Gewichte sind nach CC BY-NC 4.0 für nicht kommerzielle Nutzung frei."
          },
          {
            "q": "Läuft es in meiner DAW?",
            "a": "Es gibt VST3 für macOS, Windows und Linux, AU für macOS und eine eigenständige App."
          },
          {
            "q": "Erkennt es Tempo oder Anschlagstärke?",
            "a": "Nein. Laut Projekt sagt das Modell nur Notenbeginn, Ende, Tonhöhe und Instrument voraus."
          },
          {
            "q": "Sind alte Versionen anders?",
            "a": "Version 1 nutzte Spotifys Basic Pitch für ein Instrument. Ihre Releases liegen noch bei GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "NeuralNote ist ein kostenloser, aktiv entwickelter Weg, aus Aufnahmen Mehrinstrument-MIDI zu gewinnen, ohne sie hochzuladen. Entscheidend ist die Modelllizenz: Es passt zu Hobby, Lernen und anderer nicht kommerzieller Arbeit; gewerbliche Nutzer sollten die Bedingungen vorher klären. Auf Intel-Macs nutzen Sie bis zu einem korrigierten Release die CPU."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[NeuralNote-Website](https://neuralnote.co/), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [Release 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) und [Änderung für Intel-Macs](https://github.com/DamRsn/NeuralNote/pull/291), gelesen am 25. Dezember 2026.",
          "[Modelldateien](https://huggingface.co/DamRsn/muscriptor-gguf) und [Namensnennung und Bedingungen](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Ultimate Vocal Remover Review](/de/power-local-llm/ultimate-vocal-remover-review) — Spurentrennung auf dem Rechner.",
          "[Remiqora Review](/de/power-local-llm/remiqora-review) — lokales Musikstudio.",
          "[Neural Amp Modeler Review](/de/power-local-llm/neural-amp-modeler-review) — Plug-in für Verstärkermodelle.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNote : code libre, modèle non commercial",
    "seoTitle": "Avis NeuralNote : code libre, modèle non commercial",
    "intro": "NeuralNote est un plug-in gratuit (VST3, AU) et une application autonome de Damien Ronssin qui transforme des enregistrements en notes MIDI sur votre ordinateur. Le code est sous Apache-2.0, mais le [README](https://github.com/DamRsn/NeuralNote#readme) indique que le modèle de transcription ne peut servir qu’à des fins non commerciales. La dernière version est la 2.2.1 du 29 novembre 2026 et le dernier commit de la branche principale date du 25 décembre 2026. PromptQuorum a lu le site, le code et les pages du modèle, sans installer ni tester NeuralNote.",
    "metaDescription": "Avis NeuralNote : plug-in gratuit audio vers MIDI en local. Pourquoi le modèle est non commercial, le souci sur Mac Intel, tailles et configuration.",
    "twitterDescription": "NeuralNote transforme l’audio en MIDI sur votre ordinateur. Le code est ouvert, le modèle reste non commercial.",
    "audience": "Pour les musiciens et producteurs qui veulent du MIDI sans envoyer leur audio et connaître la limite de licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis NeuralNote",
    "targetKeywords": [
      "avis neuralnote",
      "neuralnote français",
      "plugin audio vers midi",
      "neuralnote vst3",
      "télécharger neuralnote",
      "convertir audio en midi gratuit",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNote convertit l’audio en MIDI sur votre ordinateur, mais son modèle n’est licencié que pour un usage non commercial.** **La licence Apache-2.0 couvre le code, pas les poids.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je utiliser NeuralNote pour un travail musical commercial ?",
        "answer": "Le projet indique que les poids MuScriptor sont réservés à l’usage non commercial. Le code est sous Apache-2.0, mais la transcription exige ces poids. Pour un usage commercial, interrogez les ayants droit.",
        "bullets": [
          "Plug-in gratuit (VST3, AU) et application autonome.",
          "Version 2.2.1 du 29 novembre 2026.",
          "Téléchargement du modèle d’environ 210 MB à 2.7 GB.",
          "L’audio reste sur votre ordinateur, selon le projet."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer NeuralNote",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que NeuralNote ?",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Configuration et limites",
        "anchor": "requirements"
      },
      {
        "label": "Circulation des données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote est un plug-in audio et une application gratuits qui transcrivent des enregistrements, mixages complets compris, en notes MIDI classées par instrument."
          },
          {
            "type": "plain-terms",
            "text": "Vous donnez un enregistrement et l’outil écrit les notes en MIDI, sur votre machine."
          }
        ],
        "items": [
          "Maintenance : version 2.2.1 (29 novembre 2026) et commit du 25 décembre 2026, donc pas d’avertissement de projet inactif.",
          "Modèle : MuScriptor de Kyutai et Mirelo, en trois tailles, téléchargé depuis l’application.",
          "Formats : VST3, AU et autonome ; glisser-déposer ou export du MIDI.",
          "Licences : code Apache-2.0 ; poids du modèle CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette fiche s’appuie sur le site, le dépôt et les pages du modèle, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré NeuralNote."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer NeuralNote",
        "content": "**Vérifiez deux points : l’usage prévu du MIDI et le type de votre Mac.**",
        "items": [
          "Peu visible au départ : les poids du modèle sont sous CC BY-NC 4.0, donc non commerciaux, selon le [README](https://github.com/DamRsn/NeuralNote#readme).",
          "Les auteurs du modèle ajoutent des conditions d’utilisation, dont l’obligation de détenir les droits sur la musique transcrite. Le [téléchargement utilisé par NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) les cite pour information et indique n’accorder que la licence CC BY-NC 4.0.",
          "Mac Intel : une [modification fusionnée le 25 décembre 2026](https://github.com/DamRsn/NeuralNote/pull/291) indique que la transcription sur GPU y produit de fausses notes. Elle n’est pas dans la 2.2.1 ; choisissez le processeur dans Settings, Compute device.",
          "L’installateur Windows n’est pas signé ; Windows peut afficher un avertissement au premier lancement.",
          "Alternative : [Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) sépare d’abord un mix en pistes, sans produire de MIDI."
        ],
        "note": "Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "Qu’est-ce que NeuralNote ?",
        "content": [
          "**NeuralNote part d’un audio enregistré, depuis un fichier, une entrée ou une piste de DAW, et produit des notes MIDI groupées par instrument.** Vous choisissez les instruments ou la détection, écoutez, mixez et exportez.",
          "La version 2 a remplacé Basic Pitch de Spotify par MuScriptor. Le projet précise qu’il n’estime ni la vélocité, ni le tempo, ni la mesure, ni la tonalité, et ne transcrit pas en temps réel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**NeuralNote se télécharge gratuitement sur le site officiel, qui renvoie aux fichiers publiés sur GitHub.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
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
        "note": "Version 2.2.1 du 29 novembre 2026. Les changements ultérieurs de la branche principale n’étaient pas encore publiés."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent du site et du README ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Transcription multi-instrument** avec 35 groupes d’instruments.",
          "**Piano roll et synthétiseur intégré** pour comparer avec l’enregistrement.",
          "**Travail en DAW :** glissez le MIDI, une piste par instrument, ou enregistrez un fichier.",
          "**GPU ou CPU :** Metal sur macOS, Vulkan sur Windows et Linux, ou le processeur.",
          "**Pause et reprise**, même après réouverture de la session."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration et limites",
        "content": [
          "**Le modèle n’est pas inclus et doit être téléchargé une fois.**"
        ],
        "items": [
          "Téléchargements d’environ 210 MB (small), 620 MB (medium) ou 2.7 GB (large).",
          "L’auteur a mesuré environ 3,5 fois le temps réel avec le petit modèle sur le GPU d’un Apple M1 Pro, et 0,5 fois avec le grand.",
          "Un GPU est fortement recommandé pour medium et large ; large est déconseillé sur CPU.",
          "L’auteur dit que peu de machines et de GPU ont été testés ; des tickets ouverts signalent des plantages GPU sur certaines cartes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon le projet, la transcription se fait sur votre machine et l’audio n’en sort pas.** L’application se connecte pour télécharger les modèles et chercher les mises à jour ; dans le code 2.2.1, on trouve la vérification sur GitHub et aucune bibliothèque d’analyse.",
          "Le site renvoie aussi à une démo hébergée du modèle chez Kyutai. Elle tourne sur leurs serveurs, ce n’est pas l’application locale."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cela résulte de la lecture des sources, non d’une surveillance réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Séparation de pistes ; pas de MIDI"
          },
          {
            "Application": "[Remiqora](/fr/power-local-llm/remiqora-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Studio musical local avec stems et multipiste"
          },
          {
            "Application": "[Neural Amp Modeler](/fr/power-local-llm/neural-amp-modeler-review)",
            "Plateformes": "macOS, Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Plug-in de modélisation d’amplis et pédales ; autre usage"
          }
        ],
        "note": "Outils audio voisins, pas des remplaçants directs. Aucun n’a été testé face à NeuralNote."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "NeuralNote est-il gratuit ?",
            "a": "Oui, le programme est gratuit. Les poids nécessaires le sont pour un usage non commercial (CC BY-NC 4.0)."
          },
          {
            "q": "Fonctionne-t-il dans mon DAW ?",
            "a": "Il existe en VST3 sur macOS, Windows et Linux, en AU sur macOS et en application autonome."
          },
          {
            "q": "Détecte-t-il le tempo ou la vélocité ?",
            "a": "Non. Selon le projet, le modèle prédit seulement début, fin, hauteur et instrument."
          },
          {
            "q": "Les anciennes versions diffèrent-elles ?",
            "a": "La version 1 utilisait Basic Pitch, un instrument à la fois. Ses versions restent sur GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "NeuralNote est un moyen gratuit et activement développé d’obtenir du MIDI multi-instrument sans envoyer son audio. La limite décisive est la licence du modèle : il convient au loisir, à l’étude et au non commercial, et un usage commercial doit être clarifié avant. Sur Mac Intel, utilisez le processeur jusqu’à une version corrigée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de NeuralNote](https://neuralnote.co/), lu le 25 décembre 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [version 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) et [correctif pour Mac Intel](https://github.com/DamRsn/NeuralNote/pull/291), lus le 25 décembre 2026.",
          "[Fichiers du modèle](https://huggingface.co/DamRsn/muscriptor-gguf) et [attribution et conditions](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), lus le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — séparation de pistes en local.",
          "[Avis Remiqora](/fr/power-local-llm/remiqora-review) — studio musical local.",
          "[Avis Neural Amp Modeler](/fr/power-local-llm/neural-amp-modeler-review) — plug-in d’amplis.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNote: código libre, modelo no comercial",
    "seoTitle": "Reseña NeuralNote: código libre, modelo no comercial",
    "intro": "NeuralNote es un plugin gratuito (VST3, AU) y una aplicación independiente de Damien Ronssin que convierte grabaciones en notas MIDI en tu equipo. El código es Apache-2.0, pero el [README](https://github.com/DamRsn/NeuralNote#readme) indica que el modelo de transcripción solo puede usarse sin fines comerciales. La última versión es la 2.2.1, del 29 de noviembre de 2026, y el último commit de la rama principal es del 25 de diciembre de 2026. PromptQuorum ha leído la web, el código y las páginas del modelo, pero no ha instalado ni probado NeuralNote.",
    "metaDescription": "Reseña de NeuralNote: plugin gratuito de audio a MIDI en local. Por qué el modelo es no comercial, el fallo en Mac Intel, tamaños y requisitos.",
    "twitterDescription": "NeuralNote convierte audio en MIDI en tu equipo. El código es abierto, pero el modelo es solo no comercial.",
    "audience": "Para músicos y productores que quieren MIDI sin subir su audio y conocer el límite de la licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de NeuralNote",
    "targetKeywords": [
      "reseña neuralnote",
      "neuralnote español",
      "plugin audio a midi",
      "neuralnote vst3",
      "descargar neuralnote",
      "convertir audio a midi gratis",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNote convierte audio en MIDI en tu equipo, pero su modelo solo tiene licencia para uso no comercial.** **La licencia Apache-2.0 cubre el código, no los pesos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar NeuralNote en trabajos musicales comerciales?",
        "answer": "El proyecto indica que los pesos de MuScriptor solo pueden usarse sin fines comerciales. El código es Apache-2.0, pero la transcripción necesita esos pesos. Consulta a los titulares si tu uso es comercial.",
        "bullets": [
          "Plugin gratuito (VST3, AU) y aplicación independiente.",
          "Versión 2.2.1, del 29 de noviembre de 2026.",
          "Descarga del modelo de unos 210 MB a 2.7 GB.",
          "Según el proyecto, el audio no sale de tu equipo."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar NeuralNote",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es NeuralNote?",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote es un plugin de audio y una aplicación gratuitos que transcriben grabaciones, incluso mezclas completas, a notas MIDI ordenadas por instrumento."
          },
          {
            "type": "plain-terms",
            "text": "Le das una grabación y te escribe las notas en MIDI, en tu propio equipo."
          }
        ],
        "items": [
          "Mantenimiento: versión 2.2.1 (29 de noviembre de 2026) y commit del 25 de diciembre de 2026, así que no hay aviso de proyecto parado.",
          "Modelo: MuScriptor de Kyutai y Mirelo en tres tamaños, descargado desde la app.",
          "Formatos: VST3, AU e independiente; MIDI arrastrando o como archivo.",
          "Licencias: código Apache-2.0; pesos del modelo CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en la web, el repositorio y las páginas del modelo, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido NeuralNote."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar NeuralNote",
        "content": "**Comprueba dos cosas: para qué quieres el MIDI y qué Mac tienes.**",
        "items": [
          "Lo que no se dice de entrada: los pesos del modelo son CC BY-NC 4.0, es decir, no comerciales, según el [README](https://github.com/DamRsn/NeuralNote#readme).",
          "Los creadores del modelo añaden condiciones de uso, entre ellas tener los derechos de la música que transcribas. La [descarga que usa NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) las cita a título informativo e indica que concede los archivos solo bajo CC BY-NC 4.0.",
          "Mac Intel: un [cambio fusionado el 25 de diciembre de 2026](https://github.com/DamRsn/NeuralNote/pull/291) dice que la transcripción con GPU da notas erróneas. No está en la 2.2.1; elige la CPU en Settings, Compute device.",
          "El instalador de Windows no está firmado; Windows puede avisar en el primer arranque.",
          "Alternativa: [Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) separa antes una mezcla en pistas; no genera MIDI."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "¿Qué es NeuralNote?",
        "content": [
          "**NeuralNote toma audio grabado, de un archivo, una entrada o una pista del DAW, y genera notas MIDI agrupadas por instrumento.** Eliges los instrumentos o dejas que los detecte, escuchas, mezclas y exportas.",
          "La versión 2 sustituyó Basic Pitch de Spotify por MuScriptor. El proyecto indica que no estima velocidad de pulsación, tempo, compás ni tonalidad, y que no transcribe en tiempo real."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**NeuralNote se descarga gratis desde la web oficial, que enlaza los archivos publicados en GitHub.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS 11 o posterior",
            "Detalles": ".pkg para Apple Silicon o Intel: app, VST3, AU"
          },
          {
            "Elemento": "Windows x64",
            "Detalles": "Instalador .exe: app y VST3"
          },
          {
            "Elemento": "Linux x64",
            "Detalles": ".tar.gz con install.sh; glibc 2.35 o posterior"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            "Elemento": "Archivos del modelo",
            "Detalles": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "No se encontró ninguna"
          }
        ],
        "note": "Versión 2.2.1 del 29 de noviembre de 2026. Los cambios posteriores de la rama principal aún no estaban publicados."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Estas funciones proceden de la web y el README; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Transcripción multiinstrumento** con 35 grupos de instrumentos.",
          "**Piano roll y sintetizador integrado** para comparar con la grabación.",
          "**Trabajo en el DAW:** arrastra el MIDI, una pista por instrumento, o guarda un archivo.",
          "**GPU o CPU:** Metal en macOS, Vulkan en Windows y Linux, o el procesador.",
          "**Pausar y continuar**, también tras reabrir la sesión."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**El modelo no viene incluido y hay que descargarlo una vez.**"
        ],
        "items": [
          "Descargas de unos 210 MB (small), 620 MB (medium) o 2.7 GB (large).",
          "El autor midió unas 3,5 veces el tiempo real con el modelo pequeño en la GPU de un Apple M1 Pro y 0,5 veces con el grande.",
          "Se recomienda mucho una GPU para medium y large; large no se recomienda en CPU.",
          "El autor dice que se han probado pocos equipos y GPU; hay incidencias abiertas sobre cierres con GPU en algunas tarjetas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, la transcripción se hace en tu equipo y el audio no sale de él.** La app se conecta para descargar modelos y buscar actualizaciones; en el código 2.2.1 está la comprobación en GitHub y ninguna biblioteca de analítica.",
          "La web enlaza además una demo alojada del modelo por Kyutai. Funciona en sus servidores, no es la app local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto sale de leer las fuentes, no de vigilar la red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Separación de pistas; sin MIDI"
          },
          {
            "Aplicación": "[Remiqora](/es/power-local-llm/remiqora-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Estudio musical local con stems y multipista"
          },
          {
            "Aplicación": "[Neural Amp Modeler](/es/power-local-llm/neural-amp-modeler-review)",
            "Plataformas": "macOS, Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Plugin de modelado de amplificadores y pedales; otra tarea"
          }
        ],
        "note": "Son herramientas de audio relacionadas, no sustitutos directos. Ninguna se probó frente a NeuralNote."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿NeuralNote es gratis?",
            "a": "Sí, el programa es gratis. Los pesos necesarios lo son para uso no comercial (CC BY-NC 4.0)."
          },
          {
            "q": "¿Funciona en mi DAW?",
            "a": "Existe como VST3 en macOS, Windows y Linux, como AU en macOS y como app independiente."
          },
          {
            "q": "¿Detecta tempo o velocidad de pulsación?",
            "a": "No. Según el proyecto, el modelo predice solo inicio, final, altura e instrumento."
          },
          {
            "q": "¿Las versiones antiguas son distintas?",
            "a": "La versión 1 usaba Basic Pitch, un instrumento cada vez. Sus versiones siguen en GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "NeuralNote es una forma gratuita y activa de sacar MIDI multiinstrumento de una grabación sin subirla. El límite decisivo es la licencia del modelo: sirve para afición, estudio y trabajo no comercial, y el uso comercial debe aclararse antes. En Mac Intel, usa la CPU hasta que salga una versión corregida."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de NeuralNote](https://neuralnote.co/), consultada el 25 de diciembre de 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [versión 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) y [cambio para Mac Intel](https://github.com/DamRsn/NeuralNote/pull/291), consultados el 25 de diciembre de 2026.",
          "[Archivos del modelo](https://huggingface.co/DamRsn/muscriptor-gguf) y [atribución y condiciones](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), consultados el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — separación de pistas en local.",
          "[Reseña de Remiqora](/es/power-local-llm/remiqora-review) — estudio musical local.",
          "[Reseña de Neural Amp Modeler](/es/power-local-llm/neural-amp-modeler-review) — plugin de amplificadores.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNote: código aberto, modelo não comercial",
    "seoTitle": "Análise NeuralNote: código aberto, modelo restrito",
    "intro": "O NeuralNote é um plugin gratuito (VST3, AU) e um aplicativo independente de Damien Ronssin que transforma gravações em notas MIDI no seu computador. O código é Apache-2.0, mas o [README](https://github.com/DamRsn/NeuralNote#readme) diz que o modelo de transcrição só pode ser usado sem fins comerciais. A versão mais recente é a 2.2.1, de 29 de novembro de 2026, e o último commit do ramo principal é de 25 de dezembro de 2026. O PromptQuorum leu o site, o código e as páginas do modelo, mas não instalou nem testou o NeuralNote.",
    "metaDescription": "Análise do NeuralNote: plugin gratuito de áudio para MIDI local. Por que o modelo é não comercial, a falha em Mac Intel, tamanhos e requisitos.",
    "twitterDescription": "O NeuralNote transforma áudio em MIDI no seu computador. O código é aberto, mas o modelo é só não comercial.",
    "audience": "Para músicos e produtores que querem MIDI sem enviar o áudio e conhecer o limite da licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise NeuralNote",
    "targetKeywords": [
      "análise neuralnote",
      "neuralnote português",
      "plugin áudio para midi",
      "neuralnote vst3",
      "baixar neuralnote",
      "converter áudio em midi grátis",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O NeuralNote converte áudio em MIDI no seu computador, mas o modelo só é licenciado para uso não comercial.** **A licença Apache-2.0 cobre o código, não os pesos.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso usar o NeuralNote em trabalhos musicais comerciais?",
        "answer": "O projeto informa que os pesos do MuScriptor só podem ser usados sem fins comerciais. O código é Apache-2.0, mas a transcrição precisa desses pesos. Para uso comercial, consulte os titulares.",
        "bullets": [
          "Plugin gratuito (VST3, AU) e aplicativo independente.",
          "Versão 2.2.1, de 29 de novembro de 2026.",
          "Download do modelo de cerca de 210 MB a 2.7 GB.",
          "Segundo o projeto, o áudio não sai do computador."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o NeuralNote",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o NeuralNote?",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O NeuralNote é um plugin de áudio e aplicativo gratuito que transcreve gravações, inclusive mixagens completas, em notas MIDI organizadas por instrumento."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega uma gravação e ele escreve as notas em MIDI, na sua própria máquina."
          }
        ],
        "items": [
          "Manutenção: versão 2.2.1 (29 de novembro de 2026) e commit de 25 de dezembro de 2026, portanto sem aviso de projeto parado.",
          "Modelo: MuScriptor da Kyutai e Mirelo em três tamanhos, baixado pelo aplicativo.",
          "Formatos: VST3, AU e independente; MIDI arrastado ou salvo em arquivo.",
          "Licenças: código Apache-2.0; pesos do modelo CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, no repositório e nas páginas do modelo, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o NeuralNote."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o NeuralNote",
        "content": "**Confira duas coisas: para que quer o MIDI e qual Mac você tem.**",
        "items": [
          "Não é dito de início: os pesos do modelo são CC BY-NC 4.0, ou seja, não comerciais, segundo o [README](https://github.com/DamRsn/NeuralNote#readme).",
          "Os criadores do modelo acrescentam condições de uso, entre elas ter os direitos da música transcrita. O [download usado pelo NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) as cita a título informativo e diz conceder os arquivos apenas sob CC BY-NC 4.0.",
          "Macs Intel: uma [mudança aceita em 25 de dezembro de 2026](https://github.com/DamRsn/NeuralNote/pull/291) diz que a transcrição na GPU gera notas erradas. Ela não está na 2.2.1; escolha a CPU em Settings, Compute device.",
          "O instalador para Windows não é assinado; o Windows pode alertar na primeira execução.",
          "Alternativa: o [Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) separa antes a mixagem em faixas; não gera MIDI."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "O que é o NeuralNote?",
        "content": [
          "**O NeuralNote recebe áudio gravado, de arquivo, entrada ou faixa do DAW, e gera notas MIDI agrupadas por instrumento.** Você escolhe os instrumentos ou deixa detectar, ouve, mistura e exporta.",
          "A versão 2 trocou o Basic Pitch do Spotify pelo MuScriptor. O projeto informa que não estima intensidade, andamento, compasso nem tom, e não transcreve em tempo real."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O NeuralNote é baixado de graça no site oficial, que aponta para os arquivos publicados no GitHub.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS 11 ou mais",
            "Detalhes": ".pkg para Apple Silicon ou Intel: app, VST3, AU"
          },
          {
            "Item": "Windows x64",
            "Detalhes": "Instalador .exe: app e VST3"
          },
          {
            "Item": "Linux x64",
            "Detalhes": ".tar.gz com install.sh; glibc 2.35 ou mais"
          },
          {
            "Item": "Site",
            "Detalhes": "[neuralnote.co](https://neuralnote.co/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[DamRsn/NeuralNote](https://github.com/DamRsn/NeuralNote), Apache-2.0"
          },
          {
            "Item": "Arquivos do modelo",
            "Detalhes": "[DamRsn/muscriptor-gguf](https://huggingface.co/DamRsn/muscriptor-gguf), CC BY-NC 4.0"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "Nenhuma encontrada"
          }
        ],
        "note": "Versão 2.2.1 de 29 de novembro de 2026. Mudanças posteriores do ramo principal ainda não tinham sido lançadas."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Estas funções vêm do site e do README; nenhuma foi testada aqui.**"
        ],
        "items": [
          "**Transcrição de vários instrumentos** com 35 grupos.",
          "**Piano roll e sintetizador embutido** para comparar com a gravação.",
          "**Fluxo no DAW:** arraste o MIDI, uma faixa por instrumento, ou salve um arquivo.",
          "**GPU ou CPU:** Metal no macOS, Vulkan no Windows e Linux, ou o processador.",
          "**Pausar e retomar**, mesmo depois de reabrir a sessão."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**O modelo não vem junto e precisa ser baixado uma vez.**"
        ],
        "items": [
          "Downloads de cerca de 210 MB (small), 620 MB (medium) ou 2.7 GB (large).",
          "O autor mediu cerca de 3,5 vezes o tempo real com o modelo pequeno na GPU de um Apple M1 Pro e 0,5 vez com o grande.",
          "Uma GPU é muito recomendada para medium e large; large não é recomendado na CPU.",
          "O autor diz que poucas máquinas e GPUs foram testadas; há relatos abertos de travamentos de GPU em algumas placas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, a transcrição roda na sua máquina e o áudio não sai dela.** O aplicativo se conecta para baixar modelos e verificar atualizações; no código 2.2.1 há a checagem no GitHub e nenhuma biblioteca de análise de uso.",
          "O site também aponta para uma demonstração hospedada do modelo pela Kyutai. Ela roda nos servidores deles, não é o app local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isso vem da leitura das fontes, não de monitoramento de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Separação de faixas; sem MIDI"
          },
          {
            "App": "[Remiqora](/pt/power-local-llm/remiqora-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Estúdio musical local com stems e multipistas"
          },
          {
            "App": "[Neural Amp Modeler](/pt/power-local-llm/neural-amp-modeler-review)",
            "Plataformas": "macOS, Windows",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Plugin de modelagem de amplificadores e pedais; outra tarefa"
          }
        ],
        "note": "Ferramentas de áudio relacionadas, não substitutos diretos. Nenhuma foi testada contra o NeuralNote."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O NeuralNote é gratuito?",
            "a": "Sim, o programa é gratuito. Os pesos necessários são livres para uso não comercial (CC BY-NC 4.0)."
          },
          {
            "q": "Funciona no meu DAW?",
            "a": "Há VST3 no macOS, Windows e Linux, AU no macOS e um app independente."
          },
          {
            "q": "Detecta andamento ou intensidade?",
            "a": "Não. Segundo o projeto, o modelo prevê só início, fim, altura e instrumento."
          },
          {
            "q": "Versões antigas são diferentes?",
            "a": "A versão 1 usava o Basic Pitch, um instrumento por vez. Suas versões seguem no GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O NeuralNote é um jeito gratuito e ativo de tirar MIDI de vários instrumentos de uma gravação sem enviá-la. O limite decisivo é a licença do modelo: serve a hobby, estudo e trabalho não comercial, e uso comercial deve ser esclarecido antes. Em Macs Intel, use a CPU até sair uma versão corrigida."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do NeuralNote](https://neuralnote.co/), lido em 25 de dezembro de 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [versão 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) e [mudança para Macs Intel](https://github.com/DamRsn/NeuralNote/pull/291), lidos em 25 de dezembro de 2026.",
          "[Arquivos do modelo](https://huggingface.co/DamRsn/muscriptor-gguf) e [atribuição e condições](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — separação de faixas no computador.",
          "[Análise do Remiqora](/pt/power-local-llm/remiqora-review) — estúdio musical local.",
          "[Análise do Neural Amp Modeler](/pt/power-local-llm/neural-amp-modeler-review) — plugin de amplificadores.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNoteレビュー：コードは自由、モデルは非商用",
    "seoTitle": "NeuralNoteレビュー：コードは自由、モデルは非商用",
    "intro": "NeuralNoteはDamien Ronssin氏の無料プラグイン（VST3、AU）兼単体アプリで、録音を手元のパソコンでMIDIノートに変換します。コードはApache-2.0ですが、[README](https://github.com/DamRsn/NeuralNote#readme)は文字起こしモデルを非商用のみとしています。最新版は2026年11月29日の2.2.1で、mainブランチの最後のコミットは2026年12月25日です。PromptQuorumはサイト、コード、モデルのページを確認しましたが、NeuralNoteを導入も検証もしていません。",
    "metaDescription": "NeuralNoteレビュー。無料のローカル音声MIDI変換プラグインで、モデルが非商用限定である点、Intel Macの不具合、サイズと動作条件を解説します。",
    "twitterDescription": "NeuralNoteは手元で音声をMIDIに変換します。コードは公開ですが、モデルは非商用限定です。",
    "audience": "音声を外に送らずにMIDI化したい演奏者・制作者向けに、ライセンスの制限をまとめます。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "NeuralNote レビュー",
    "targetKeywords": [
      "neuralnote",
      "neuralnote 使い方",
      "音声 midi 変換 プラグイン",
      "neuralnote vst3",
      "neuralnote ダウンロード",
      "耳コピ 自動 無料",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNoteは手元で音声をMIDIにしますが、モデルは非商用利用のみのライセンスです。** **Apache-2.0はプログラムのコードに適用され、重みには及びません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "商用の音楽制作に使えますか。",
        "answer": "プロジェクトによると、MuScriptorの重みは非商用のみです。コードはApache-2.0ですが、変換にはこの重みが必要です。商用の可能性がある場合は権利者に確認してください。",
        "bullets": [
          "無料のプラグイン（VST3、AU）と単体アプリ。",
          "2.2.1は2026年11月29日公開。",
          "モデルは約210 MBから2.7 GB。",
          "プロジェクトによれば音声は外に出ません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "要点の回答",
        "anchor": "quick-answer"
      },
      {
        "label": "NeuralNoteを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "NeuralNoteとは",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "動作条件と制限",
        "anchor": "requirements"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNoteは、完成したミックスを含む録音を楽器別のMIDIノートに変換する無料のオーディオプラグイン兼アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音を読み込ませると、手元の機器で音符をMIDIにしてくれます。"
          }
        ],
        "items": [
          "保守状況：2.2.1（2026年11月29日）と12月25日のコミットがあり、停滞の警告は不要です。",
          "モデル：KyutaiとMireloのMuScriptorを3サイズ、アプリ内で取得。",
          "形式：VST3、AU、単体アプリ。MIDIはドラッグか保存。",
          "ライセンス：コードはApache-2.0、モデルはCC BY-NC 4.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は2026年12月25日に確認した公式サイト、リポジトリ、モデルのページに基づきます。PromptQuorumはNeuralNoteを導入、実行、計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "NeuralNoteを入れる前に",
        "content": "**確認すべきは、MIDIの用途とお使いのMacの種類です。**",
        "items": [
          "最初には目立たない点：[README](https://github.com/DamRsn/NeuralNote#readme)によると、モデルの重みはCC BY-NC 4.0（非商用）です。",
          "元のモデル提供者は、変換する音楽の権利を持つことなどの利用条件を追加しています。[NeuralNoteが使う配布ページ](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)はこれを参考として引用し、ファイルはCC BY-NC 4.0のみで提供するとしています。",
          "Intel Mac：[2026年12月25日に取り込まれた変更](https://github.com/DamRsn/NeuralNote/pull/291)は、GPUでは誤った音符になるとしています。2.2.1には含まれないため、Settings、Compute deviceでCPUを選んでください。",
          "Windows版インストーラーは署名されておらず、初回に警告が出ることがあります。",
          "代替：[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)はミックスを先にパート分けしますが、MIDIは作りません。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "NeuralNoteとは",
        "content": [
          "**NeuralNoteはファイル、入力、DAWトラックの録音から、楽器ごとのMIDIノートを作ります。** 楽器を選ぶか自動検出し、試聴して調整し、書き出します。",
          "バージョン2はSpotifyのBasic PitchをMuScriptorに置き換えました。プロジェクトによると、ベロシティ、テンポ、拍子、調は推定せず、ライブ入力のリアルタイム変換はしません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**NeuralNoteは公式サイトから無料で入手でき、GitHubのリリースファイルにリンクしています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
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
        "note": "2.2.1は2026年11月29日公開です。以後のmainブランチの変更は確認時点で未リリースでした。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が説明する機能",
        "content": [
          "**以下はサイトとREADMEに基づく機能で、本サイトでは検証していません。**"
        ],
        "items": [
          "35の楽器グループに対応する**複数楽器の採譜**。",
          "録音と比べられる**ピアノロールと内蔵シンセ**。",
          "**DAW連携**：楽器ごとに1トラックでMIDIをドラッグ、または保存。",
          "**GPUまたはCPU**：macOSはMetal、WindowsとLinuxはVulkan、またはCPU。",
          "セッションを開き直しても**中断と再開**が可能。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作条件と制限",
        "content": [
          "**モデルは同梱されず、一度ダウンロードします。**"
        ],
        "items": [
          "ダウンロードは約210 MB（small）、620 MB（medium）、2.7 GB（large）。",
          "開発者はApple M1 ProのGPUで、smallが約3.5倍速、largeが約0.5倍速と計測しています。",
          "mediumとlargeはGPUが強く推奨され、largeはCPUでは非推奨です。",
          "開発者によると検証済みの機種は少なく、一部のGPUでの異常終了がissueに報告されています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによると、変換は手元で実行され、音声は外に出ません。** モデル取得と更新確認のためにだけ通信します。2.2.1のコードにはGitHubへの更新確認があり、解析ライブラリは見つかりませんでした。",
          "公式サイトはKyutaiのオンライン版デモにもリンクしています。これは先方のサーバーで動くもので、ローカルアプリとは別です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはソースの確認によるもので、通信の監視ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "関連する音声ツールであり、直接の代替ではありません。NeuralNoteとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか。",
            "a": "はい、プログラムは無料です。必要な重みはCC BY-NC 4.0で非商用利用が無料です。"
          },
          {
            "q": "DAWで使えますか。",
            "a": "macOS、Windows、LinuxのVST3、macOSのAU、単体アプリがあります。"
          },
          {
            "q": "テンポやベロシティは検出しますか。",
            "a": "いいえ。プロジェクトによると、開始、終了、音高、楽器のみを推定します。"
          },
          {
            "q": "旧版との違いは。",
            "a": "バージョン1はSpotifyのBasic Pitchで1楽器ずつでした。旧リリースはGitHubにあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "NeuralNoteは、音声を送らずに複数楽器のMIDIを得られる、開発が続く無料の選択肢です。決め手はモデルのライセンスで、趣味や学習などの非商用向きです。商用は条件を先に確認してください。Intel Macでは修正版が出るまでCPUを使いましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[NeuralNote公式サイト](https://neuralnote.co/)、2026年12月25日確認。",
          "[README](https://github.com/DamRsn/NeuralNote#readme)、[リリース2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1)、[Intel Mac向け変更](https://github.com/DamRsn/NeuralNote/pull/291)、2026年12月25日確認。",
          "[モデルファイル](https://huggingface.co/DamRsn/muscriptor-gguf)と[帰属と条件](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)、2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review) — 手元でのパート分離。",
          "[Remiqoraレビュー](/ja/power-local-llm/remiqora-review) — ローカル音楽スタジオ。",
          "[Neural Amp Modelerレビュー](/ja/power-local-llm/neural-amp-modeler-review) — アンプモデリングプラグイン。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNote 评测：代码开源，模型仅限非商用",
    "seoTitle": "NeuralNote 评测：代码开源，模型仅限非商用",
    "intro": "NeuralNote 是 Damien Ronssin 开发的免费插件（VST3、AU）兼独立应用，可在本机把录音转成 MIDI 音符。代码采用 Apache-2.0，但 [README](https://github.com/DamRsn/NeuralNote#readme) 说明其转写模型只能用于非商业用途。最新版本为 2026 年 11 月 29 日的 2.2.1，主分支最后一次提交在 2026 年 12 月 25 日。PromptQuorum 阅读了官网、代码和模型页面，未安装或测试 NeuralNote。",
    "metaDescription": "NeuralNote 评测：免费的本地音频转 MIDI 插件。本文说明模型为何仅限非商业使用、Intel Mac 上的显卡问题、三种模型大小，以及安装运行所需配置。",
    "twitterDescription": "NeuralNote 在本机把音频转成 MIDI。代码开源，但模型仅限非商业使用。",
    "audience": "适合不想上传音频、又需要 MIDI 的音乐人和制作人，并需了解许可限制。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "NeuralNote 评测",
    "targetKeywords": [
      "neuralnote",
      "neuralnote 教程",
      "音频转 midi 插件",
      "neuralnote vst3",
      "neuralnote 下载",
      "音频转 midi 免费",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNote 在本机把音频转成 MIDI，但其模型仅获非商业用途许可。** **Apache-2.0 只覆盖程序代码，不覆盖模型权重。**",
    "quickAnswerTop": {
      "zh": {
        "question": "能用于商业音乐制作吗？",
        "answer": "项目说明 MuScriptor 权重仅限非商业使用。代码为 Apache-2.0，但转写必须用这些权重。如涉及商业用途，请向权利人确认。",
        "bullets": [
          "免费插件（VST3、AU）和独立应用。",
          "2.2.1 发布于 2026 年 11 月 29 日。",
          "模型下载约 210 MB 至 2.7 GB。",
          "项目称音频不会离开你的电脑。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 NeuralNote 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 NeuralNote？",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote 是免费的音频插件兼应用，可把录音（包括完整混音）按乐器转成 MIDI 音符。"
          },
          {
            "type": "plain-terms",
            "text": "给它一段录音，它在你的电脑上把音符写成 MIDI。"
          }
        ],
        "items": [
          "维护情况：2.2.1（2026 年 11 月 29 日），12 月 25 日仍有提交，因此不显示停更警告。",
          "模型：Kyutai 与 Mirelo 的 MuScriptor，三种大小，在应用内下载。",
          "格式：VST3、AU、独立应用；MIDI 可拖出或保存。",
          "许可：代码 Apache-2.0；模型权重 CC BY-NC 4.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据官网、代码仓库和模型页面，查阅于 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测速 NeuralNote。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 NeuralNote 之前",
        "content": "**先确认两件事：MIDI 的用途，以及你的 Mac 类型。**",
        "items": [
          "不易第一时间看到：据 [README](https://github.com/DamRsn/NeuralNote#readme)，模型权重为 CC BY-NC 4.0，仅限非商业用途。",
          "原模型提供方另加了使用条件，其中要求你拥有所转写音乐的权利。[NeuralNote 使用的下载页](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)将其引用作参考，并称文件仅按 CC BY-NC 4.0 授权。",
          "Intel Mac：[2026 年 12 月 25 日合并的改动](https://github.com/DamRsn/NeuralNote/pull/291)称 GPU 转写会得出错误音符。该改动不在 2.2.1 中，请在 Settings、Compute device 中选择 CPU。",
          "Windows 安装程序未做代码签名，首次运行时 Windows 可能提示。",
          "替代：[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) 可先把混音分轨，但不生成 MIDI。"
        ],
        "note": "查阅于 2026 年 12 月 25 日。"
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "什么是 NeuralNote？",
        "content": [
          "**NeuralNote 读取文件、输入或 DAW 轨道上的录音，按乐器生成 MIDI 音符。** 可指定乐器或自动识别，然后试听、调整并导出。",
          "第 2 版用 MuScriptor 取代了 Spotify 的 Basic Pitch。项目说明不估计力度、速度、拍号或调性，也不对实时输入即时转写。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**NeuralNote 可从官网免费下载，官网链接到 GitHub 发布文件。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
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
        "note": "2.2.1 发布于 2026 年 11 月 29 日。此后主分支的改动在查阅时尚未发布。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下功能来自官网和 README，本站均未测试。**"
        ],
        "items": [
          "支持 35 个乐器组的**多乐器转写**。",
          "**钢琴卷帘和内置合成器**，便于对照原录音。",
          "**DAW 流程**：按乐器分轨拖出 MIDI，或保存文件。",
          "**GPU 或 CPU**：macOS 用 Metal，Windows 和 Linux 用 Vulkan，或处理器。",
          "转写可**暂停和继续**，重新打开工程后也可以。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**模型不随附，需要先下载一次。**"
        ],
        "items": [
          "下载量约 210 MB（small）、620 MB（medium）或 2.7 GB（large）。",
          "作者在 Apple M1 Pro 的 GPU 上测得 small 约 3.5 倍实时，large 约 0.5 倍。",
          "medium 和 large 强烈建议用 GPU；large 不建议用 CPU。",
          "作者称只测试过少量机器和显卡，已有未解决的问题报告部分显卡会崩溃。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称转写在本机完成，音频不会离开电脑。** 应用联网用于下载模型和检查更新；在 2.2.1 代码中可见对 GitHub 的更新检查，未发现分析统计库。",
          "官网还链接了 Kyutai 托管的模型在线演示，它在对方服务器上运行，并非本地应用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上来自阅读资料，并非网络监测。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "属相关音频工具，并非直接替代；均未与 NeuralNote 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "NeuralNote 免费吗？",
            "a": "程序免费。所需权重按 CC BY-NC 4.0 可免费用于非商业用途。"
          },
          {
            "q": "能在我的 DAW 里用吗？",
            "a": "提供 macOS、Windows、Linux 的 VST3，macOS 的 AU，以及独立应用。"
          },
          {
            "q": "能识别速度或力度吗？",
            "a": "不能。项目说明模型只预测音符起止、音高和乐器。"
          },
          {
            "q": "旧版本有何不同？",
            "a": "第 1 版用 Spotify 的 Basic Pitch，一次只处理一种乐器，旧版仍在 GitHub 上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "NeuralNote 是免费且持续开发的工具，无需上传即可从录音中得到多乐器 MIDI。关键限制是模型许可：适合爱好、学习等非商业用途，商用应先厘清条款。Intel Mac 用户在修复版发布前请使用 CPU。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[NeuralNote 官网](https://neuralnote.co/)，查阅于 2026 年 12 月 25 日。",
          "[README](https://github.com/DamRsn/NeuralNote#readme)、[2.2.1 版本](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) 和 [Intel Mac 改动](https://github.com/DamRsn/NeuralNote/pull/291)，查阅于 2026 年 12 月 25 日。",
          "[模型文件](https://huggingface.co/DamRsn/muscriptor-gguf) 与 [署名及条件](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)，查阅于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review) — 本机分轨。",
          "[Remiqora 评测](/zh/power-local-llm/remiqora-review) — 本地音乐工作室。",
          "[Neural Amp Modeler 评测](/zh/power-local-llm/neural-amp-modeler-review) — 音箱建模插件。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة NeuralNote: شيفرة مفتوحة ونموذج غير تجاري",
    "seoTitle": "مراجعة NeuralNote: شيفرة مفتوحة ونموذج غير تجاري",
    "intro": "NeuralNote إضافة مجانية (VST3 وAU) وتطبيق مستقل من Damien Ronssin يحوّل التسجيلات إلى نوتات MIDI على حاسوبك. الشيفرة برخصة Apache-2.0، لكن [README](https://github.com/DamRsn/NeuralNote#readme) يذكر أن نموذج التفريغ للاستخدام غير التجاري فقط. أحدث إصدار 2.2.1 بتاريخ 29 نوفمبر 2026، وآخر تعديل في الفرع الرئيسي بتاريخ 25 ديسمبر 2026. قرأ PromptQuorum الموقع والشيفرة وصفحات النموذج، ولم يثبّت البرنامج ولم يختبره.",
    "metaDescription": "مراجعة NeuralNote: إضافة مجانية لتحويل الصوت إلى MIDI محليًا. لماذا النموذج غير تجاري، ومشكلة أجهزة Intel Mac، والأحجام والمتطلبات.",
    "twitterDescription": "يحوّل NeuralNote الصوت إلى MIDI على حاسوبك. الشيفرة مفتوحة لكن النموذج للاستخدام غير التجاري فقط.",
    "audience": "للموسيقيين والمنتجين الذين يريدون MIDI دون رفع الصوت ويحتاجون إلى معرفة قيد الرخصة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة NeuralNote",
    "targetKeywords": [
      "neuralnote",
      "مراجعة neuralnote",
      "إضافة تحويل الصوت إلى midi",
      "neuralnote vst3",
      "تحميل neuralnote",
      "تحويل الصوت إلى midi مجانًا",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**يحوّل NeuralNote الصوت إلى MIDI على حاسوبك، لكن رخصة نموذجه للاستخدام غير التجاري فقط.** **رخصة Apache-2.0 تشمل شيفرة البرنامج لا أوزان النموذج.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل أستخدمه في أعمال موسيقية تجارية؟",
        "answer": "يذكر المشروع أن أوزان MuScriptor للاستخدام غير التجاري فقط. الشيفرة Apache-2.0 لكن التفريغ يحتاج تلك الأوزان. إن كان استخدامك تجاريًا فراجع أصحاب الحقوق.",
        "bullets": [
          "إضافة مجانية (VST3 وAU) وتطبيق مستقل.",
          "الإصدار 2.2.1 بتاريخ 29 نوفمبر 2026.",
          "تنزيل النموذج من نحو 210 MB إلى 2.7 GB.",
          "بحسب المشروع لا يغادر الصوت حاسوبك."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت NeuralNote",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو NeuralNote؟",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote إضافة صوتية وتطبيق مجاني يحوّل التسجيلات، حتى المزج الكامل، إلى نوتات MIDI مرتبة حسب الآلة."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه تسجيلًا فيكتب لك النوتات بصيغة MIDI على جهازك."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.2.1 (29 نوفمبر 2026) وتعديل في 25 ديسمبر 2026، لذا لا تحذير من توقف المشروع.",
          "النموذج: MuScriptor من Kyutai وMirelo بثلاثة أحجام تُنزَّل من داخل التطبيق.",
          "الصيغ: VST3 وAU وتطبيق مستقل، مع سحب MIDI أو حفظه.",
          "الرخص: الشيفرة Apache-2.0، وأوزان النموذج CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى الموقع والمستودع وصفحات النموذج، وقُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يشغّله ولم يقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت NeuralNote",
        "content": "**تحقق من أمرين: ماذا ستفعل بملفات MIDI، وأي Mac لديك.**",
        "items": [
          "ما لا يظهر من البداية: أوزان النموذج برخصة CC BY-NC 4.0 أي غير تجارية بحسب [README](https://github.com/DamRsn/NeuralNote#readme).",
          "يضيف مطوّرو النموذج الأصلي شروط استخدام، منها أن تملك حقوق الموسيقى التي تفرّغها. [صفحة التنزيل التي يستخدمها NeuralNote](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md) تقتبسها للعلم وتقول إنها تمنح الملفات برخصة CC BY-NC 4.0 وحدها.",
          "أجهزة Intel Mac: يذكر [تعديل دُمج في 25 ديسمبر 2026](https://github.com/DamRsn/NeuralNote/pull/291) أن التفريغ على معالج الرسوميات يعطي نوتات خاطئة. لم يدخل في 2.2.1، فاختر CPU من Settings ثم Compute device.",
          "مثبّت Windows غير موقّع، وقد يظهر تحذير عند أول تشغيل.",
          "بديل: [Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) يفصل المزج إلى مسارات أولًا ولا ينتج MIDI."
        ],
        "note": "قُرئ في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "ما هو NeuralNote؟",
        "content": [
          "**يأخذ NeuralNote صوتًا مسجلًا من ملف أو مدخل أو مسار في برنامج الصوت، وينتج نوتات MIDI مجمّعة حسب الآلة.** تختار الآلات أو تدعه يكتشفها، ثم تستمع وتمزج وتصدّر.",
          "استبدل الإصدار 2 نموذج Basic Pitch من Spotify بنموذج MuScriptor. يذكر المشروع أنه لا يقدّر شدة العزف ولا السرعة ولا الميزان ولا المقام، ولا يفرّغ الإدخال الحي فوريًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**NeuralNote مجاني من الموقع الرسمي الذي يحيل إلى ملفات الإصدار على GitHub.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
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
        "note": "الإصدار 2.2.1 بتاريخ 29 نوفمبر 2026. تغييرات الفرع الرئيسي اللاحقة لم تكن قد صدرت وقت القراءة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها المصادر",
        "content": [
          "**هذه الوظائف من الموقع وREADME، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**تفريغ متعدد الآلات** بـ 35 مجموعة آلات.",
          "**لفافة بيانو ومولّد صوت مدمج** للمقارنة بالتسجيل.",
          "**العمل مع برنامج الصوت:** اسحب MIDI بمسار لكل آلة أو احفظه في ملف.",
          "**GPU أو CPU:** Metal على macOS وVulkan على Windows وLinux أو المعالج.",
          "**إيقاف مؤقت واستئناف** حتى بعد إعادة فتح المشروع."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**النموذج غير مرفق ويُنزَّل مرة واحدة.**"
        ],
        "items": [
          "أحجام التنزيل نحو 210 MB (small) و620 MB (medium) و2.7 GB (large).",
          "قاس المطوّر على GPU في Apple M1 Pro نحو 3.5 أضعاف الزمن الحقيقي للنموذج الصغير و0.5 للكبير.",
          "يُنصح بشدة بمعالج رسوميات لنموذجي medium وlarge، ولا يُنصح بالكبير على CPU.",
          "يقول المطوّر إن أجهزة قليلة اختُبرت، وتوجد بلاغات مفتوحة عن أعطال GPU على بعض البطاقات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**بحسب المشروع يعمل التفريغ على جهازك ولا يغادره الصوت.** يتصل التطبيق لتنزيل النماذج والتحقق من التحديثات، وفي شيفرة 2.2.1 فحص التحديث عبر GitHub ولا مكتبة تحليلات.",
          "يحيل الموقع أيضًا إلى عرض تجريبي مستضاف للنموذج لدى Kyutai يعمل على خوادمهم، وهو ليس التطبيق المحلي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا مستخلص من قراءة المصادر لا من مراقبة الشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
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
        "note": "أدوات صوتية قريبة لا بدائل مباشرة، ولم يُختبر أي منها مقارنةً بـ NeuralNote."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل NeuralNote مجاني؟",
            "a": "نعم، البرنامج مجاني. والأوزان اللازمة مجانية للاستخدام غير التجاري وفق CC BY-NC 4.0."
          },
          {
            "q": "هل يعمل في برنامج الصوت لدي؟",
            "a": "يتوفر VST3 على macOS وWindows وLinux، وAU على macOS، وتطبيق مستقل."
          },
          {
            "q": "هل يكتشف السرعة أو شدة العزف؟",
            "a": "لا. بحسب المشروع يتنبأ النموذج ببداية النوتة ونهايتها وطبقتها وآلتها فقط."
          },
          {
            "q": "هل تختلف الإصدارات القديمة؟",
            "a": "استخدم الإصدار 1 نموذج Basic Pitch لآلة واحدة كل مرة، ولا تزال إصداراته على GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "NeuralNote وسيلة مجانية ومستمرة التطوير للحصول على MIDI متعدد الآلات من تسجيل دون رفعه. القيد الحاسم هو رخصة النموذج: يناسب الهواية والتعلّم والعمل غير التجاري، وعلى المستخدم التجاري توضيح الشروط أولًا. على أجهزة Intel Mac استخدم CPU حتى يصدر إصدار مصحح."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع NeuralNote](https://neuralnote.co/)، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/DamRsn/NeuralNote#readme) و[الإصدار 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1) و[تعديل أجهزة Intel Mac](https://github.com/DamRsn/NeuralNote/pull/291)، قُرئت في 25 ديسمبر 2026.",
          "[ملفات النموذج](https://huggingface.co/DamRsn/muscriptor-gguf) و[النسبة والشروط](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — فصل المسارات على جهازك.",
          "[مراجعة Remiqora](/ar/power-local-llm/remiqora-review) — استوديو موسيقى محلي.",
          "[مراجعة Neural Amp Modeler](/ar/power-local-llm/neural-amp-modeler-review) — إضافة لنمذجة المضخمات.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "NeuralNote 리뷰: 코드는 공개, 모델은 비상업",
    "seoTitle": "NeuralNote 리뷰: 코드는 공개, 모델은 비상업용",
    "intro": "NeuralNote는 Damien Ronssin이 만든 무료 플러그인(VST3, AU) 겸 단독 앱으로, 녹음을 내 컴퓨터에서 MIDI 노트로 바꿉니다. 코드는 Apache-2.0이지만 [README](https://github.com/DamRsn/NeuralNote#readme)는 채보 모델을 비상업적 용도로만 쓸 수 있다고 밝힙니다. 최신 버전은 2026년 11월 29일의 2.2.1이며 메인 브랜치의 마지막 커밋은 2026년 12월 25일입니다. PromptQuorum은 사이트, 코드, 모델 페이지를 읽었을 뿐 NeuralNote를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "NeuralNote 리뷰: 무료 로컬 오디오 MIDI 변환 플러그인. 모델이 비상업용인 이유, Intel Mac GPU 문제, 모델 크기와 요구 사항을 설명합니다.",
    "twitterDescription": "NeuralNote는 내 컴퓨터에서 오디오를 MIDI로 바꿉니다. 코드는 공개지만 모델은 비상업용입니다.",
    "audience": "오디오를 올리지 않고 MIDI가 필요한 연주자와 제작자를 위해 라이선스 제한을 정리합니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "NeuralNote 리뷰",
    "targetKeywords": [
      "neuralnote",
      "neuralnote 사용법",
      "오디오 midi 변환 플러그인",
      "neuralnote vst3",
      "neuralnote 다운로드",
      "음원 midi 변환 무료",
      "muscriptor"
    ],
    "current_models_mentioned": [
      "MuScriptor"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**NeuralNote는 내 컴퓨터에서 오디오를 MIDI로 바꾸지만 모델은 비상업적 용도로만 허용됩니다.** **Apache-2.0은 프로그램 코드에만 적용되고 가중치에는 적용되지 않습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "상업 음악 작업에 써도 됩니까?",
        "answer": "프로젝트는 MuScriptor 가중치를 비상업적으로만 쓸 수 있다고 밝힙니다. 코드는 Apache-2.0이지만 채보에는 이 가중치가 필요합니다. 상업적 사용이라면 권리자에게 확인하십시오.",
        "bullets": [
          "무료 플러그인(VST3, AU)과 단독 앱.",
          "2.2.1, 2026년 11월 29일 출시.",
          "모델 다운로드 약 210 MB~2.7 GB.",
          "프로젝트에 따르면 오디오는 기기를 벗어나지 않습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "NeuralNote 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "NeuralNote란?",
        "anchor": "what-is-neuralnote"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 설명된 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NeuralNote는 완성된 믹스를 포함한 녹음을 악기별 MIDI 노트로 채보하는 무료 오디오 플러그인 겸 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 넣으면 내 기기에서 음표를 MIDI로 적어 줍니다."
          }
        ],
        "items": [
          "유지 관리: 2.2.1(2026년 11월 29일)과 12월 25일 커밋이 있어 중단 경고는 해당하지 않습니다.",
          "모델: Kyutai와 Mirelo의 MuScriptor 세 가지 크기를 앱에서 내려받습니다.",
          "형식: VST3, AU, 단독 앱. MIDI는 끌어 놓거나 저장.",
          "라이선스: 코드 Apache-2.0, 모델 가중치 CC BY-NC 4.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2026년 12월 25일에 확인한 사이트, 저장소, 모델 페이지를 바탕으로 합니다. PromptQuorum은 NeuralNote를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "NeuralNote 설치 전 확인",
        "content": "**두 가지를 먼저 확인하십시오. MIDI의 용도와 사용 중인 Mac 종류입니다.**",
        "items": [
          "처음에 잘 드러나지 않는 점: [README](https://github.com/DamRsn/NeuralNote#readme)에 따르면 모델 가중치는 CC BY-NC 4.0(비상업용)입니다.",
          "원 모델 제작자는 채보하는 음악의 권리를 보유해야 한다는 등의 사용 조건을 덧붙였습니다. [NeuralNote가 쓰는 배포 페이지](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md)는 이를 참고로 인용하며 파일은 CC BY-NC 4.0만으로 제공한다고 밝힙니다.",
          "Intel Mac: [2026년 12월 25일 반영된 변경](https://github.com/DamRsn/NeuralNote/pull/291)에 따르면 GPU 채보 시 음이 틀리게 나옵니다. 2.2.1에는 없으므로 Settings, Compute device에서 CPU를 고르십시오.",
          "Windows 설치 파일은 코드 서명이 없어 처음 실행할 때 경고가 뜰 수 있습니다.",
          "대안: [Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)는 먼저 믹스를 분리하지만 MIDI는 만들지 않습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-neuralnote",
        "title": "NeuralNote란?",
        "content": [
          "**NeuralNote는 파일, 입력, DAW 트랙의 녹음에서 악기별 MIDI 노트를 만듭니다.** 악기를 고르거나 자동 감지한 뒤 들어 보고 조정해 내보냅니다.",
          "버전 2는 Spotify의 Basic Pitch를 MuScriptor로 바꿨습니다. 프로젝트에 따르면 벨로시티, 템포, 박자, 조성은 추정하지 않으며 실시간 입력을 즉시 채보하지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**NeuralNote는 공식 사이트에서 무료로 받을 수 있고 GitHub 릴리스 파일로 연결합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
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
        "note": "2.2.1은 2026년 11월 29일 출시입니다. 이후 메인 브랜치 변경은 확인 시점에 아직 출시되지 않았습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 기능은 사이트와 README에 근거하며 여기서는 시험하지 않았습니다.**"
        ],
        "items": [
          "35개 악기 그룹의 **다중 악기 채보**.",
          "녹음과 비교하는 **피아노 롤과 내장 신시사이저**.",
          "**DAW 작업:** 악기별 트랙으로 MIDI를 끌어 놓거나 파일로 저장.",
          "**GPU 또는 CPU:** macOS는 Metal, Windows와 Linux는 Vulkan, 또는 CPU.",
          "세션을 다시 열어도 **일시 정지와 재개** 가능."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**모델은 포함되지 않아 한 번 내려받아야 합니다.**"
        ],
        "items": [
          "다운로드는 약 210 MB(small), 620 MB(medium), 2.7 GB(large)입니다.",
          "개발자는 Apple M1 Pro GPU에서 small 약 3.5배속, large 약 0.5배속을 측정했습니다.",
          "medium과 large는 GPU를 강력히 권장하며 large는 CPU 비권장입니다.",
          "개발자는 시험한 기기와 GPU가 적다고 밝히며, 일부 카드의 GPU 충돌이 열린 이슈로 보고되어 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**프로젝트에 따르면 채보는 내 컴퓨터에서 실행되고 오디오는 벗어나지 않습니다.** 모델 다운로드와 업데이트 확인에만 접속하며, 2.2.1 코드에는 GitHub 업데이트 확인이 있고 분석 라이브러리는 없었습니다.",
          "사이트는 Kyutai가 호스팅하는 모델 데모도 연결합니다. 그 데모는 상대 서버에서 동작하며 로컬 앱이 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 자료를 읽은 결과이며 네트워크를 감시한 것은 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "관련 오디오 도구일 뿐 직접 대체재는 아닙니다. NeuralNote와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "NeuralNote는 무료입니까?",
            "a": "네, 프로그램은 무료입니다. 필요한 가중치는 CC BY-NC 4.0에 따라 비상업적 용도로 무료입니다."
          },
          {
            "q": "내 DAW에서 됩니까?",
            "a": "macOS, Windows, Linux용 VST3, macOS용 AU, 단독 앱이 있습니다."
          },
          {
            "q": "템포나 벨로시티를 감지합니까?",
            "a": "아닙니다. 프로젝트에 따르면 음의 시작, 끝, 높이, 악기만 예측합니다."
          },
          {
            "q": "이전 버전은 다릅니까?",
            "a": "버전 1은 Spotify의 Basic Pitch로 한 번에 한 악기였고 릴리스는 GitHub에 남아 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "NeuralNote는 녹음을 올리지 않고 다중 악기 MIDI를 얻는 무료 도구로 개발이 계속되고 있습니다. 핵심 제한은 모델 라이선스입니다. 취미, 학습 등 비상업 작업에 맞으며 상업 사용자는 조건을 먼저 확인해야 합니다. Intel Mac에서는 수정판이 나올 때까지 CPU를 쓰십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[NeuralNote 웹사이트](https://neuralnote.co/), 2026년 12월 25일 확인.",
          "[README](https://github.com/DamRsn/NeuralNote#readme), [릴리스 2.2.1](https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1), [Intel Mac 변경](https://github.com/DamRsn/NeuralNote/pull/291), 2026년 12월 25일 확인.",
          "[모델 파일](https://huggingface.co/DamRsn/muscriptor-gguf)과 [저작자 표시 및 조건](https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md), 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review) — 내 컴퓨터에서 트랙 분리.",
          "[Remiqora 리뷰](/ko/power-local-llm/remiqora-review) — 로컬 음악 스튜디오.",
          "[Neural Amp Modeler 리뷰](/ko/power-local-llm/neural-amp-modeler-review) — 앰프 모델링 플러그인.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
