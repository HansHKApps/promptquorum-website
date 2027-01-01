// WhisperX Review: BSD-2-Clause speech-to-text with word timestamps and speaker labels (command line and Python)
// Slug: whisperx-review
// Sources (read 2026-12-25, no hands-on testing): github.com/m-bain/whisperX (README, pyproject.toml at v3.8.6 and main, commits),
// pypi.org/project/whisperx, pyannote-audio telemetry config.yaml and README, huggingface.co/pyannote/speaker-diarization-community-1.
// No website of its own. Free: no prices, no currency rows. Speed and memory figures are the maker's, not measured here.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/m-bain/whisperX",
    "nugget": {
      "angle": "word-level timestamps and speaker labels",
      "fact": "WhisperX adds word-level timestamps through wav2vec2 alignment and speaker labels through pyannote-audio on top of Whisper; the maker states 70x realtime with large-v2.",
      "sourceUrl": "https://github.com/m-bain/whisperX",
      "readDate": "2027-01-01"
    },
    "title": "WhisperX Review: Word-Level Timestamps and Speaker Labels",
    "seoTitle": "WhisperX Review: Word Timestamps and Speaker Labels",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX) is a free BSD-licensed tool by Max Bain that transcribes audio with word-level timestamps and can label who is speaking. You run it from the command line or from Python.",
    "metaDescription": "WhisperX is worth it if you need word-level timestamps and speaker labels: free local transcription built on Whisper, 70x realtime per the maker.",
    "twitterDescription": "WhisperX is worth it if you need word-level timestamps and speaker labels: free local transcription built on Whisper, 70x realtime per the maker.",
    "audience": "People who transcribe interviews, meetings or video on their own hardware and are comfortable with Python or a terminal.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisperX review",
    "targetKeywords": [
      "whisperx review",
      "whisperx diarization",
      "whisperx telemetry",
      "whisperx word timestamps",
      "whisperx local transcription",
      "whisperx install",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperX gives every word its own timestamp and can label who is speaking, on your own computer.** It is free and BSD-licensed, and its maker states 70x realtime transcription with the large-v2 model.",
    "quickAnswerTop": {
      "en": {
        "question": "Is WhisperX worth it?",
        "answer": "Yes if you need timings per word or speaker labels: it transcribes with Whisper, aligns each word and runs on your own GPU or CPU. One setting for private recordings: pyannote-audio, used for speaker labels, reports usage details (not the audio) unless you set `PYANNOTE_METRICS_ENABLED=0`.",
        "bullets": [
          "Set `PYANNOTE_METRICS_ENABLED=0` before running to switch the metrics off.",
          "Speaker labels need a free Hugging Face token and acceptance of the model agreement.",
          "Without `--diarize`, WhisperX does not label speakers."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is WhisperX?",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up WhisperX",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "features"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Telemetry and Privacy",
        "anchor": "data-and-licences"
      },
      {
        "label": "Who It Fits and Who Should Skip It",
        "anchor": "who-should-use"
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
            "text": "WhisperX is a free command-line and Python tool that turns speech into text with word timings and optional speaker labels on your own hardware."
          },
          {
            "type": "plain-terms",
            "text": "It listens to a recording, writes what was said with a time for each word, and can mark which speaker said it."
          }
        ],
        "items": [
          "Latest stable release 3.8.6; the latest upstream commit is dated 24 December 2026.",
          "Installs with pip or uvx; Python 3.10 to 3.13.",
          "A GPU needs the CUDA 12.8 toolkit; CPU and Mac runs use int8.",
          "There is no dedicated website; the project lives on GitHub and PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the README, package files and library source read on 25 December 2026. PromptQuorum has not run WhisperX or captured its network traffic, so speed and accuracy are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Telemetry:** set `PYANNOTE_METRICS_ENABLED=0` if you do not want usage metrics sent during diarization.",
          "**Account:** diarization needs a Hugging Face token and acceptance of the gated model agreement (CC-BY-4.0).",
          "**Limits:** the README says diarization is far from perfect and overlapping speech is handled poorly.",
          "**Alternative:** if you want an app with buttons, see the comparison below."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "What Is WhisperX?",
        "content": [
          "**WhisperX builds on OpenAI's Whisper using a faster-whisper backend, voice activity detection and forced alignment.** Alignment with wav2vec2 models gives each word its own time.",
          "The author is Max Bain. The README carries a sponsor notice for Recall.ai and links cloud demos on Replicate, which are separate from a local install."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install WhisperX from [PyPI](https://pypi.org/project/whisperx/) with `pip install whisperx`, or run it with `uvx whisperx`.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "pip",
            "How to get it": "`pip install whisperx`"
          },
          {
            "Option": "uvx",
            "How to get it": "`uvx whisperx path/to/audio.wav`"
          },
          {
            "Option": "Faster alignment",
            "How to get it": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "Option": "Website",
            "How to get it": "No dedicated website; use the repository"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "Free under the BSD-2-Clause licence. Whisper, alignment and diarization models are downloaded separately and carry their own licences."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up WhisperX",
        "content": [
          "**Install once, then add a token only if you want speaker labels.**"
        ],
        "numberedItems": [
          "For a GPU on Linux or Windows, install the CUDA 12.8 toolkit first; skip this for CPU use.",
          "Install with `pip install whisperx`, or run it with `uvx whisperx`.",
          "Run a first file: `whisperx path/to/audio.wav`.",
          "For speaker labels, create a read token at [Hugging Face](https://huggingface.co/settings/tokens) and accept the [model agreement](https://huggingface.co/pyannote/speaker-diarization-community-1).",
          "Add `--diarize` and `--hf_token` with your token."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**The figures below are the project's own statements.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Python",
            "What the sources say": "3.10 to 3.13"
          },
          {
            "Item": "GPU memory",
            "What the sources say": "Under 8 GB for large-v2, beam size 5"
          },
          {
            "Item": "GPU toolkit",
            "What the sources say": "CUDA 12.8 on Linux or Windows"
          },
          {
            "Item": "CPU or Mac",
            "What the sources say": "`--compute_type int8 --device cpu`"
          },
          {
            "Item": "Extra tools",
            "What the sources say": "ffmpeg may be needed"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Step",
          "Model used"
        ],
        "rows": [
          {
            "Step": "Transcription",
            "Model used": "Whisper models such as small or large-v2, via faster-whisper"
          },
          {
            "Step": "Word alignment",
            "Model used": "A wav2vec2 model per language"
          },
          {
            "Step": "Speaker labels",
            "Model used": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "The models are downloaded to your computer; each has its own licence."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Subtitles with word highlighting and speakers:** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**No graphics card, or a Mac:** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**Other language:** add `--language de` and use a larger model."
        ]
      },
      "features": {
        "id": "features",
        "title": "What the Sources Confirm",
        "content": [
          "**These functions are documented in the README.**"
        ],
        "items": [
          "**Batched transcription:** the maker states 70x realtime with the large-v2 model.",
          "**Word timestamps** through wav2vec2 alignment; default models for English, French, German, Spanish and Italian, others from Hugging Face.",
          "**Speaker labels** with `--diarize`, optionally with a minimum and maximum speaker count.",
          "**Voice activity detection** before transcription, which the maker says reduces made-up text."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Speaker labels without the token.** `--diarize` needs a Hugging Face token and the accepted model agreement.",
          "**Running out of GPU memory.** The README advises a smaller `--batch_size`, a smaller model or `--compute_type int8`.",
          "**Expecting a time for every item.** Words such as \"2014.\" may get no timestamp.",
          "**Trusting speaker labels unchecked.** The README says diarization is far from perfect."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Telemetry and Privacy",
        "content": [
          "**Speaker labelling uses pyannote-audio, whose [telemetry settings file](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) has metrics enabled and points to otel.pyannote.ai.** The [pyannote README](https://github.com/pyannote/pyannote-audio#telemetry) calls the feature optional and anonymous and lists what it records, including model or pipeline name, file duration and speaker counts.",
          "Setting `PYANNOTE_METRICS_ENABLED=0` turns it off. We found no place where WhisperX sets this itself."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who It Fits and Who Should Skip It",
        "items": [
          "**Fits:** people who need word timings or speaker labels in scripts or research.",
          "**Check first:** anyone with confidential recordings, who should set the telemetry variable and review network rules.",
          "**Skip:** if you want a desktop app with no Python setup."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[faster-whisper](/power-local-llm/faster-whisper-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "The speech engine WhisperX builds on, without its alignment step"
          },
          {
            "App": "[whisper.cpp](/power-local-llm/whisper-cpp-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "C/C++ Whisper engine with few dependencies"
          },
          {
            "App": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Graphical app with live transcription and speaker labels"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop app for file transcription; models licensed separately"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can WhisperX run without a GPU?",
            "a": "Yes. The README gives `--compute_type int8 --device cpu`, also for macOS; it will be slower."
          },
          {
            "q": "Why do some words have no timestamp?",
            "a": "The README says words with characters the alignment model does not know, such as years or prices, cannot be aligned."
          },
          {
            "q": "Which languages does it align?",
            "a": "Defaults exist for English, French, German, Spanish and Italian; more come from Hugging Face."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WhisperX is a practical choice if you script transcription and need word timings or speaker labels. Set up the Hugging Face token, switch off the diarization metrics if that matters to you, and check the labels by hand."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WhisperX README](https://github.com/m-bain/whisperX) — install, usage, speed claims and limitations.",
          "[WhisperX on PyPI](https://pypi.org/project/whisperx/) — release 3.8.6.",
          "[pyannote telemetry config](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — default value and endpoint.",
          "[pyannote README, telemetry](https://github.com/pyannote/pyannote-audio#telemetry) — what is recorded and how to disable it.",
          "[Diarization model page](https://huggingface.co/pyannote/speaker-diarization-community-1) — access agreement and licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[faster-whisper Review](/power-local-llm/faster-whisper-review) — the engine underneath.",
          "[whisper.cpp Review](/power-local-llm/whisper-cpp-review) — a small C/C++ alternative.",
          "[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review) — an app with speaker labels.",
          "[Vibe Review](/power-local-llm/vibe-transcribe-review) — a desktop transcription app.",
          "[Local Whisper speech-to-text compared](/power-local-llm/local-whisper-stt-comparison) — how local speech-to-text engines compare.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "WhisperX Review: Word-Level Timestamps and Speaker Labels",
      "description": "WhisperX is worth it if you need word-level timestamps and speaker labels: free local transcription built on Whisper, 70x realtime per the maker.",
      "url": "https://www.promptquorum.com/power-local-llm/whisperx-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "WhisperX"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whisperx-review"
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
          "name": "WhisperX Review: Word-Level Timestamps and Speaker Labels",
          "item": "https://www.promptquorum.com/power-local-llm/whisperx-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperX Review: Wort-Zeitstempel und Sprecherlabels",
    "seoTitle": "WhisperX Review: Wort-Zeitstempel und Sprecherlabels",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX) ist ein kostenloses, BSD-lizenziertes Werkzeug von Max Bain, das Audio mit Zeitstempeln pro Wort transkribiert und Sprecher kennzeichnen kann. Man nutzt es in der Kommandozeile oder aus Python.",
    "metaDescription": "WhisperX lohnt sich, wenn Sie Zeitstempel pro Wort und Sprecherlabels brauchen: kostenlose lokale Transkription auf Whisper-Basis.",
    "twitterDescription": "WhisperX lohnt sich, wenn Sie Zeitstempel pro Wort und Sprecherlabels brauchen: kostenlose lokale Transkription auf Whisper-Basis.",
    "audience": "Alle, die Interviews, Meetings oder Videos auf eigener Hardware transkribieren und mit Python oder Terminal umgehen können.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisperX Rezension",
    "targetKeywords": [
      "whisperx rezension",
      "whisperx sprechertrennung",
      "whisperx telemetrie",
      "whisperx wortzeitstempel",
      "transkription lokal",
      "whisperx installieren",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperX gibt jedem Wort einen eigenen Zeitstempel und kann kennzeichnen, wer spricht, auf Ihrem eigenen Rechner.** Es ist kostenlos unter BSD-Lizenz, und der Entwickler nennt 70-fache Echtzeit mit dem Modell large-v2.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich WhisperX?",
        "answer": "Ja, wenn Sie Zeiten pro Wort oder Sprecherlabels brauchen: Es transkribiert mit Whisper, richtet jedes Wort aus und läuft auf eigener GPU oder CPU. Eine Einstellung für vertrauliche Aufnahmen: pyannote-audio, zuständig für die Sprecherlabels, meldet Nutzungsdaten (nicht das Audio), solange Sie nicht `PYANNOTE_METRICS_ENABLED=0` setzen.",
        "bullets": [
          "Mit `PYANNOTE_METRICS_ENABLED=0` vor dem Start werden die Metriken abgeschaltet.",
          "Sprecherlabels brauchen ein kostenloses Hugging-Face-Token und die Zustimmung zum Modellvertrag.",
          "Ohne `--diarize` werden keine Sprecher gekennzeichnet."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist WhisperX?",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "WhisperX einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Was die Quellen bestätigen",
        "anchor": "features"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Telemetrie und Datenschutz",
        "anchor": "data-and-licences"
      },
      {
        "label": "Für wen es passt und für wen nicht",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "WhisperX ist ein kostenloses Kommandozeilen- und Python-Werkzeug, das Sprache mit Wortzeiten und optionalen Sprecherlabels auf eigener Hardware in Text wandelt."
          },
          {
            "type": "plain-terms",
            "text": "Es hört eine Aufnahme, schreibt das Gesagte mit Zeitangabe je Wort auf und kann markieren, wer gesprochen hat."
          }
        ],
        "items": [
          "Neueste stabile Version 3.8.6; letzter Commit im Projekt vom 24. Dezember 2026.",
          "Installation per pip oder uvx; Python 3.10 bis 3.13.",
          "Für die GPU ist das CUDA-Toolkit 12.8 nötig; CPU und Mac rechnen mit int8.",
          "Eine eigene Website gibt es nicht; das Projekt liegt auf GitHub und PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind README, Paketdateien und Bibliotheksquellcode, gelesen am 25. Dezember 2026. PromptQuorum hat WhisperX nicht ausgeführt und keinen Netzwerkverkehr mitgeschnitten."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Telemetrie:** `PYANNOTE_METRICS_ENABLED=0` setzen, wenn bei der Sprechertrennung keine Metriken gesendet werden sollen.",
          "**Konto:** Die Sprechertrennung braucht ein Hugging-Face-Token und die Zustimmung zum zugangsbeschränkten Modell (CC-BY-4.0).",
          "**Grenzen:** Laut README ist die Sprechertrennung bei Weitem nicht perfekt, überlappende Sprache wird schlecht erkannt.",
          "**Alternative:** Wer eine App mit Bedienoberfläche will, sieht unten im Vergleich nach."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "Was ist WhisperX?",
        "content": [
          "**WhisperX baut auf Whisper von OpenAI auf, mit faster-whisper als Backend, Sprachaktivitätserkennung (VAD) und erzwungenem Alignment.** Das Alignment mit wav2vec2-Modellen gibt jedem Wort eine eigene Zeit.",
          "Autor ist Max Bain. Die README enthält einen Sponsorhinweis für Recall.ai und verlinkt Cloud-Demos auf Replicate, die von der lokalen Installation getrennt sind."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie WhisperX über [PyPI](https://pypi.org/project/whisperx/) mit `pip install whisperx` oder starten Sie es mit `uvx whisperx`.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "pip",
            "So bekommen Sie es": "`pip install whisperx`"
          },
          {
            "Option": "uvx",
            "So bekommen Sie es": "`uvx whisperx pfad/zur/audio.wav`"
          },
          {
            "Option": "Schnelleres Alignment",
            "So bekommen Sie es": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "Keine eigene Website; Repository nutzen"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "Kostenlos unter BSD-2-Clause. Whisper-, Alignment- und Sprechermodelle werden separat geladen und haben eigene Lizenzen."
      },
      "setup": {
        "id": "setup",
        "title": "WhisperX einrichten",
        "content": [
          "**Einmal installieren; ein Token ist nur für Sprecherlabels nötig.**"
        ],
        "numberedItems": [
          "Für eine GPU unter Linux oder Windows zuerst das CUDA-Toolkit 12.8 installieren; bei CPU-Betrieb entfällt das.",
          "Mit `pip install whisperx` installieren oder mit `uvx whisperx` starten.",
          "Eine erste Datei verarbeiten: `whisperx path/to/audio.wav`.",
          "Für Sprecherlabels ein Lese-Token bei [Hugging Face](https://huggingface.co/settings/tokens) anlegen und der [Modellvereinbarung](https://huggingface.co/pyannote/speaker-diarization-community-1) zustimmen.",
          "`--diarize` und `--hf_token` mit Ihrem Token ergänzen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "itemHeadings": true,
        "content": [
          "**Die folgenden Werte sind Angaben des Projekts.**"
        ],
        "columns": [
          "Punkt",
          "Angabe der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Python",
            "Angabe der Quellen": "3.10 bis 3.13"
          },
          {
            "Punkt": "GPU-Speicher",
            "Angabe der Quellen": "Unter 8 GB für large-v2, Beam 5"
          },
          {
            "Punkt": "GPU-Toolkit",
            "Angabe der Quellen": "CUDA 12.8 unter Linux oder Windows"
          },
          {
            "Punkt": "CPU oder Mac",
            "Angabe der Quellen": "`--compute_type int8 --device cpu`"
          },
          {
            "Punkt": "Zusatzprogramme",
            "Angabe der Quellen": "ffmpeg kann nötig sein"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Schritt",
          "Verwendetes Modell"
        ],
        "rows": [
          {
            "Schritt": "Transkription",
            "Verwendetes Modell": "Whisper-Modelle wie small oder large-v2 über faster-whisper"
          },
          {
            "Schritt": "Wortausrichtung",
            "Verwendetes Modell": "Ein wav2vec2-Modell je Sprache"
          },
          {
            "Schritt": "Sprecherlabels",
            "Verwendetes Modell": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "Die Modelle werden auf Ihren Rechner geladen und haben eigene Lizenzen."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Untertitel mit Worthervorhebung und Sprechern:** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**Ohne Grafikkarte oder am Mac:** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**Andere Sprache:** `--language de` ergänzen und ein größeres Modell wählen."
        ]
      },
      "features": {
        "id": "features",
        "title": "Was die Quellen bestätigen",
        "content": [
          "**Diese Funktionen sind in der README dokumentiert.**"
        ],
        "items": [
          "**Gebündelte Transkription:** Der Autor nennt 70-fache Echtzeit mit dem Modell large-v2.",
          "**Wortzeiten** über wav2vec2-Alignment; Standardmodelle für Englisch, Französisch, Deutsch, Spanisch und Italienisch, weitere von Hugging Face.",
          "**Sprecherlabels** mit `--diarize`, optional mit Mindest- und Höchstzahl der Sprecher.",
          "**Sprachaktivitätserkennung** vor der Transkription, laut Autor mit weniger erfundenem Text."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Sprecherlabels ohne Token.** `--diarize` braucht ein Hugging-Face-Token und die akzeptierte Modellvereinbarung.",
          "**Grafikspeicher läuft voll.** Das README rät zu kleinerem `--batch_size`, kleinerem Modell oder `--compute_type int8`.",
          "**Zeitstempel für alles erwarten.** Wörter wie „2014.\" bleiben teils ohne Zeit.",
          "**Sprecherlabels ungeprüft übernehmen.** Laut README ist die Sprechertrennung weit von perfekt."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Telemetrie und Datenschutz",
        "content": [
          "**Die Sprechertrennung nutzt pyannote-audio, dessen [Telemetrie-Konfiguration](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) Metriken einschaltet und auf otel.pyannote.ai zeigt.** Die [pyannote-README](https://github.com/pyannote/pyannote-audio#telemetry) nennt die Funktion optional und anonym und listet auf, was erfasst wird, etwa Modell- oder Pipeline-Name, Dateidauer und Sprecherzahl.",
          "`PYANNOTE_METRICS_ENABLED=0` schaltet sie ab. Eine Stelle, an der WhisperX das selbst setzt, haben wir nicht gefunden."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** für alle, die in Skripten oder in der Forschung Wortzeiten oder Sprecherlabels brauchen.",
          "**Vorher prüfen:** bei vertraulichen Aufnahmen die Telemetrie-Variable setzen und Netzwerkregeln prüfen.",
          "**Nicht passend:** wenn Sie eine Desktop-App ohne Python-Einrichtung wollen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[faster-whisper](/de/power-local-llm/faster-whisper-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Die Engine unter WhisperX, ohne dessen Alignment-Schritt"
          },
          {
            "App": "[whisper.cpp](/de/power-local-llm/whisper-cpp-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Whisper in C/C++ mit wenigen Abhängigkeiten"
          },
          {
            "App": "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Grafische App mit Live-Transkription und Sprecherlabels"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Desktop-App für Dateien; Modelle separat lizenziert"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft WhisperX ohne GPU?",
            "a": "Ja. Die README nennt `--compute_type int8 --device cpu`, auch für macOS; es ist dann langsamer."
          },
          {
            "q": "Warum fehlen bei manchen Wörtern die Zeiten?",
            "a": "Laut README lassen sich Wörter mit Zeichen, die das Alignment-Modell nicht kennt, etwa Jahreszahlen oder Preise, nicht zuordnen."
          },
          {
            "q": "Für welche Sprachen gibt es Alignment?",
            "a": "Standardmäßig Englisch, Französisch, Deutsch, Spanisch und Italienisch; weitere kommen von Hugging Face."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "WhisperX ist eine praktische Wahl, wenn Sie Transkription per Skript betreiben und Wortzeiten oder Sprecherlabels brauchen. Token einrichten, Metriken bei Bedarf abschalten und die Zuordnung von Hand prüfen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[WhisperX-README](https://github.com/m-bain/whisperX) — Installation, Nutzung, Tempoangaben und Grenzen.",
          "[WhisperX auf PyPI](https://pypi.org/project/whisperx/) — Version 3.8.6.",
          "[pyannote-Telemetriekonfiguration](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — Standardwert und Endpunkt.",
          "[pyannote-README, Telemetrie](https://github.com/pyannote/pyannote-audio#telemetry) — was erfasst wird und wie man es abschaltet.",
          "[Seite des Sprechermodells](https://huggingface.co/pyannote/speaker-diarization-community-1) — Zugangsbedingungen und Lizenz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[faster-whisper-Rezension](/de/power-local-llm/faster-whisper-review) — die Engine darunter.",
          "[whisper.cpp-Rezension](/de/power-local-llm/whisper-cpp-review) — eine schlanke Alternative in C/C++.",
          "[TranscriptionSuite-Rezension](/de/power-local-llm/transcriptionsuite-review) — eine App mit Sprecherlabels.",
          "[Vibe-Rezension](/de/power-local-llm/vibe-transcribe-review) — eine Desktop-App zum Transkribieren.",
          "[Lokale Whisper-Spracherkennung im Vergleich](/de/power-local-llm/local-whisper-stt-comparison) — lokale Spracherkennungs-Engines im Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperX Review : horodatage par mot et locuteurs",
    "seoTitle": "WhisperX Review : horodatage par mot et locuteurs",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX) est un outil gratuit sous licence BSD, de Max Bain, qui transcrit l’audio avec un horodatage par mot et peut indiquer qui parle. Il s’utilise en ligne de commande ou depuis Python.",
    "metaDescription": "WhisperX vaut le détour pour l’horodatage mot à mot et l’identification des locuteurs : transcription locale gratuite basée sur Whisper.",
    "twitterDescription": "WhisperX vaut le détour pour l’horodatage mot à mot et l’identification des locuteurs : transcription locale gratuite basée sur Whisper.",
    "audience": "Celles et ceux qui transcrivent entretiens, réunions ou vidéos sur leur matériel et sont à l’aise avec Python ou un terminal.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test WhisperX",
    "targetKeywords": [
      "whisperx avis",
      "whisperx diarisation",
      "whisperx télémétrie",
      "whisperx horodatage des mots",
      "transcription locale",
      "whisperx installation",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperX donne à chaque mot son horodatage et peut indiquer qui parle, sur votre propre ordinateur.** Il est gratuit sous licence BSD, et son auteur annonce 70 fois le temps réel avec le modèle large-v2.",
    "quickAnswerTop": {
      "fr": {
        "question": "WhisperX vaut-il le coup ?",
        "answer": "Oui si vous avez besoin de temps par mot ou de locuteurs : il transcrit avec Whisper, aligne chaque mot et tourne sur votre GPU ou CPU. Un réglage pour les enregistrements privés : pyannote-audio, utilisé pour les locuteurs, envoie des données d’usage (pas l’audio) tant que `PYANNOTE_METRICS_ENABLED=0` n’est pas défini.",
        "bullets": [
          "Définissez `PYANNOTE_METRICS_ENABLED=0` avant de lancer pour couper ces mesures.",
          "La diarisation exige un jeton Hugging Face gratuit et l’acceptation de l’accord du modèle.",
          "Sans `--diarize`, aucun locuteur n’est indiqué."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que WhisperX ?",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Installer WhisperX",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Ce que les sources confirment",
        "anchor": "features"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Télémétrie et confidentialité",
        "anchor": "data-and-licences"
      },
      {
        "label": "Pour qui, et pour qui pas",
        "anchor": "who-should-use"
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
            "text": "WhisperX est un outil gratuit en ligne de commande et en Python qui transforme la parole en texte avec horodatage des mots et locuteurs en option, sur votre matériel."
          },
          {
            "type": "plain-terms",
            "text": "Il écoute un enregistrement, écrit ce qui est dit avec l’heure de chaque mot et peut signaler qui parle."
          }
        ],
        "items": [
          "Dernière version stable 3.8.6 ; le dernier commit du projet date du 24 décembre 2026.",
          "Installation avec pip ou uvx ; Python 3.10 à 3.13.",
          "Sur GPU, il faut CUDA 12.8 ; sur CPU et Mac, on utilise int8.",
          "Pas de site dédié : le projet vit sur GitHub et PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le README, les fichiers du paquet et le code des bibliothèques lus le 25 décembre 2026. PromptQuorum n’a pas exécuté WhisperX ni capturé son trafic réseau."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Télémétrie :** définissez `PYANNOTE_METRICS_ENABLED=0` si vous ne voulez pas d’envoi de mesures pendant la diarisation.",
          "**Compte :** la diarisation demande un jeton Hugging Face et l’acceptation du modèle à accès contrôlé (CC-BY-4.0).",
          "**Limites :** le README dit la diarisation loin d’être parfaite et la parole superposée mal gérée.",
          "**Alternative :** pour une application avec boutons, voyez le comparatif ci-dessous."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "Qu’est-ce que WhisperX ?",
        "content": [
          "**WhisperX s’appuie sur Whisper d’OpenAI avec le moteur faster-whisper, une détection d’activité vocale et un alignement forcé.** L’alignement wav2vec2 donne à chaque mot son propre horodatage.",
          "L’auteur est Max Bain. Le README affiche un sponsor, Recall.ai, et des démos cloud sur Replicate, distinctes d’une installation locale."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Installez WhisperX depuis [PyPI](https://pypi.org/project/whisperx/) avec `pip install whisperx`, ou lancez-le avec `uvx whisperx`.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "pip",
            "Comment l’obtenir": "`pip install whisperx`"
          },
          {
            "Option": "uvx",
            "Comment l’obtenir": "`uvx whisperx chemin/audio.wav`"
          },
          {
            "Option": "Alignement rapide",
            "Comment l’obtenir": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "Aucun site dédié ; voir le dépôt"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "Gratuit sous licence BSD-2-Clause. Les modèles Whisper, d’alignement et de diarisation se téléchargent à part, avec leurs propres licences."
      },
      "setup": {
        "id": "setup",
        "title": "Installer WhisperX",
        "content": [
          "**Une installation, puis un jeton seulement pour les locuteurs.**"
        ],
        "numberedItems": [
          "Pour un GPU sous Linux ou Windows, installez d’abord CUDA 12.8 ; inutile en CPU.",
          "Installez avec `pip install whisperx` ou lancez `uvx whisperx`.",
          "Traitez un premier fichier : `whisperx path/to/audio.wav`.",
          "Pour les locuteurs, créez un jeton de lecture sur [Hugging Face](https://huggingface.co/settings/tokens) et acceptez l’[accord du modèle](https://huggingface.co/pyannote/speaker-diarization-community-1).",
          "Ajoutez `--diarize` et `--hf_token` avec votre jeton."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Les valeurs ci-dessous sont celles annoncées par le projet.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.10 à 3.13"
          },
          {
            "Élément": "Mémoire GPU",
            "Ce que disent les sources": "Moins de 8 Go pour large-v2, beam 5"
          },
          {
            "Élément": "Outils GPU",
            "Ce que disent les sources": "CUDA 12.8 sous Linux ou Windows"
          },
          {
            "Élément": "CPU ou Mac",
            "Ce que disent les sources": "`--compute_type int8 --device cpu`"
          },
          {
            "Élément": "Compléments",
            "Ce que disent les sources": "ffmpeg peut être nécessaire"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Étape",
          "Modèle utilisé"
        ],
        "rows": [
          {
            "Étape": "Transcription",
            "Modèle utilisé": "Modèles Whisper comme small ou large-v2, via faster-whisper"
          },
          {
            "Étape": "Alignement des mots",
            "Modèle utilisé": "Un modèle wav2vec2 par langue"
          },
          {
            "Étape": "Locuteurs",
            "Modèle utilisé": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "Les modèles sont téléchargés sur votre machine et ont chacun leur licence."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Sous-titres avec mots surlignés et locuteurs :** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**Sans carte graphique ou sur Mac :** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**Autre langue :** ajoutez `--language de` et prenez un modèle plus grand."
        ]
      },
      "features": {
        "id": "features",
        "title": "Ce que les sources confirment",
        "content": [
          "**Ces fonctions sont documentées dans le README.**"
        ],
        "items": [
          "**Transcription par lots :** l’auteur annonce 70 fois le temps réel avec large-v2.",
          "**Horodatage des mots** par alignement wav2vec2 ; modèles par défaut pour l’anglais, le français, l’allemand, l’espagnol et l’italien, les autres via Hugging Face.",
          "**Locuteurs** avec `--diarize`, avec en option un nombre minimal et maximal.",
          "**Détection d’activité vocale** avant la transcription, qui selon l’auteur réduit le texte inventé."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Locuteurs sans jeton.** `--diarize` exige un jeton Hugging Face et l’accord du modèle accepté.",
          "**Mémoire GPU saturée.** Le README conseille un `--batch_size` plus petit, un modèle plus léger ou `--compute_type int8`.",
          "**Attendre un temps pour tout.** Des éléments comme « 2014. » peuvent rester sans horodatage.",
          "**Se fier aux locuteurs sans vérifier.** Le README juge la diarisation loin d’être parfaite."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Télémétrie et confidentialité",
        "content": [
          "**La diarisation utilise pyannote-audio, dont le [fichier de télémétrie](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) active les mesures et pointe vers otel.pyannote.ai.** Le [README de pyannote](https://github.com/pyannote/pyannote-audio#telemetry) la dit facultative et anonyme et liste ce qui est enregistré, dont le nom du modèle ou du pipeline, la durée du fichier et le nombre de locuteurs.",
          "`PYANNOTE_METRICS_ENABLED=0` la désactive. Nous n’avons trouvé aucun endroit où WhisperX le fait lui-même."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui pas",
        "items": [
          "**Convient :** à qui a besoin d’horodatages ou de locuteurs dans des scripts ou pour la recherche.",
          "**À vérifier :** pour des enregistrements confidentiels, définissez la variable et contrôlez vos règles réseau.",
          "**Pas pour vous :** si vous voulez une application de bureau sans installer Python."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[faster-whisper](/fr/power-local-llm/faster-whisper-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Le moteur sous WhisperX, sans son étape d’alignement"
          },
          {
            "Application": "[whisper.cpp](/fr/power-local-llm/whisper-cpp-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Whisper en C/C++ avec peu de dépendances"
          },
          {
            "Application": "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Application graphique avec direct et locuteurs"
          },
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Appli de bureau pour fichiers ; modèles à part"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "WhisperX fonctionne-t-il sans GPU ?",
            "a": "Oui. Le README indique `--compute_type int8 --device cpu`, aussi pour macOS ; ce sera plus lent."
          },
          {
            "q": "Pourquoi certains mots n’ont-ils pas d’horodatage ?",
            "a": "Selon le README, les mots contenant des caractères inconnus du modèle d’alignement, comme des années ou des prix, ne peuvent pas être alignés."
          },
          {
            "q": "Quelles langues sont alignées ?",
            "a": "Par défaut l’anglais, le français, l’allemand, l’espagnol et l’italien ; d’autres viennent de Hugging Face."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WhisperX est un choix pratique si vous automatisez la transcription et avez besoin d’horodatages ou de locuteurs. Préparez le jeton, coupez les mesures si cela compte pour vous et relisez les attributions."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de WhisperX](https://github.com/m-bain/whisperX) — installation, usage, vitesse annoncée et limites.",
          "[WhisperX sur PyPI](https://pypi.org/project/whisperx/) — version 3.8.6.",
          "[Configuration de télémétrie pyannote](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — valeur par défaut et destination.",
          "[README de pyannote, télémétrie](https://github.com/pyannote/pyannote-audio#telemetry) — données enregistrées et désactivation.",
          "[Page du modèle de diarisation](https://huggingface.co/pyannote/speaker-diarization-community-1) — accès et licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur faster-whisper](/fr/power-local-llm/faster-whisper-review) — le moteur sous-jacent.",
          "[Avis sur whisper.cpp](/fr/power-local-llm/whisper-cpp-review) — une alternative légère en C/C++.",
          "[Avis sur TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — une application avec locuteurs.",
          "[Avis sur Vibe](/fr/power-local-llm/vibe-transcribe-review) — une application de transcription.",
          "[Reconnaissance vocale Whisper locale comparée](/fr/power-local-llm/local-whisper-stt-comparison) — comparaison des moteurs de reconnaissance locaux.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperX Review: marcas de tiempo por palabra y hablantes",
    "seoTitle": "WhisperX Review: tiempos por palabra y hablantes",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX) es una herramienta gratuita con licencia BSD, de Max Bain, que transcribe audio con marcas de tiempo por palabra y puede indicar quién habla. Se usa en la terminal o desde Python.",
    "metaDescription": "WhisperX merece la pena si necesitas tiempos por palabra y etiquetas de hablante: transcripción local gratuita basada en Whisper.",
    "twitterDescription": "WhisperX merece la pena si necesitas tiempos por palabra y etiquetas de hablante: transcripción local gratuita basada en Whisper.",
    "audience": "Quienes transcriben entrevistas, reuniones o vídeos en su propio hardware y se manejan con Python o la terminal.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de WhisperX",
    "targetKeywords": [
      "whisperx análisis",
      "whisperx diarización",
      "whisperx telemetría",
      "whisperx marcas de tiempo",
      "transcripción local",
      "whisperx instalar",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperX da a cada palabra su propia marca de tiempo y puede indicar quién habla, en tu propio equipo.** Es gratuito con licencia BSD y su autor declara 70 veces el tiempo real con el modelo large-v2.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena WhisperX?",
        "answer": "Sí, si necesitas tiempos por palabra o hablantes: transcribe con Whisper, alinea cada palabra y funciona en tu GPU o CPU. Un ajuste para grabaciones privadas: pyannote-audio, usado para los hablantes, envía datos de uso (no el audio) salvo que definas `PYANNOTE_METRICS_ENABLED=0`.",
        "bullets": [
          "Define `PYANNOTE_METRICS_ENABLED=0` antes de ejecutar para apagar las métricas.",
          "La diarización requiere un token gratuito de Hugging Face y aceptar el acuerdo del modelo.",
          "Sin `--diarize` no se marcan hablantes."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es WhisperX?",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar WhisperX",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "features"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Telemetría y privacidad",
        "anchor": "data-and-licences"
      },
      {
        "label": "Para quién es y para quién no",
        "anchor": "who-should-use"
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
            "text": "WhisperX es una herramienta gratuita de terminal y Python que convierte voz en texto con tiempos por palabra y hablantes opcionales en tu propio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Escucha una grabación, escribe lo que se dice con la hora de cada palabra y puede señalar quién habla."
          }
        ],
        "items": [
          "Última versión estable 3.8.6; el último commit del proyecto es del 24 de diciembre de 2026.",
          "Se instala con pip o uvx; Python 3.10 a 3.13.",
          "Con GPU hace falta CUDA 12.8; en CPU y Mac se usa int8.",
          "No tiene web propia: el proyecto está en GitHub y PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el README, los archivos del paquete y el código de las bibliotecas leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado WhisperX ni capturado su tráfico de red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Telemetría:** define `PYANNOTE_METRICS_ENABLED=0` si no quieres que se envíen métricas durante la diarización.",
          "**Cuenta:** la diarización pide un token de Hugging Face y aceptar el modelo de acceso restringido (CC-BY-4.0).",
          "**Límites:** el README dice que la diarización dista mucho de ser perfecta y que el habla superpuesta se trata mal.",
          "**Alternativa:** si quieres una app con botones, mira la comparación de abajo."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "¿Qué es WhisperX?",
        "content": [
          "**WhisperX se apoya en Whisper de OpenAI con el motor faster-whisper, detección de actividad de voz y alineación forzada.** La alineación con modelos wav2vec2 da a cada palabra su propio tiempo.",
          "El autor es Max Bain. El README incluye un aviso de patrocinio de Recall.ai y enlaza demos en la nube en Replicate, ajenas a una instalación local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instala WhisperX desde [PyPI](https://pypi.org/project/whisperx/) con `pip install whisperx`, o ejecútalo con `uvx whisperx`.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "pip",
            "Cómo obtenerlo": "`pip install whisperx`"
          },
          {
            "Opción": "uvx",
            "Cómo obtenerlo": "`uvx whisperx ruta/audio.wav`"
          },
          {
            "Opción": "Alineación rápida",
            "Cómo obtenerlo": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "Sin web propia; usa el repositorio"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "Gratis con licencia BSD-2-Clause. Los modelos de Whisper, alineación y diarización se descargan aparte y tienen sus propias licencias."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar WhisperX",
        "content": [
          "**Se instala una vez; el token solo hace falta para los hablantes.**"
        ],
        "numberedItems": [
          "Para usar GPU en Linux o Windows, instala antes CUDA 12.8; en CPU no hace falta.",
          "Instala con `pip install whisperx` o ejecútalo con `uvx whisperx`.",
          "Procesa un primer archivo: `whisperx path/to/audio.wav`.",
          "Para los hablantes, crea un token de lectura en [Hugging Face](https://huggingface.co/settings/tokens) y acepta el [acuerdo del modelo](https://huggingface.co/pyannote/speaker-diarization-community-1).",
          "Añade `--diarize` y `--hf_token` con tu token."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Las cifras siguientes son las que declara el proyecto.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Python",
            "Qué dicen las fuentes": "3.10 a 3.13"
          },
          {
            "Elemento": "Memoria de GPU",
            "Qué dicen las fuentes": "Menos de 8 GB para large-v2, beam 5"
          },
          {
            "Elemento": "Kit de GPU",
            "Qué dicen las fuentes": "CUDA 12.8 en Linux o Windows"
          },
          {
            "Elemento": "CPU o Mac",
            "Qué dicen las fuentes": "`--compute_type int8 --device cpu`"
          },
          {
            "Elemento": "Extras",
            "Qué dicen las fuentes": "Puede hacer falta ffmpeg"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Paso",
          "Modelo usado"
        ],
        "rows": [
          {
            "Paso": "Transcripción",
            "Modelo usado": "Modelos Whisper como small o large-v2, con faster-whisper"
          },
          {
            "Paso": "Alineación de palabras",
            "Modelo usado": "Un modelo wav2vec2 por idioma"
          },
          {
            "Paso": "Hablantes",
            "Modelo usado": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "Los modelos se descargan en tu equipo y cada uno tiene su licencia."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Subtítulos con palabra resaltada y hablantes:** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**Sin tarjeta gráfica o en Mac:** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**Otro idioma:** añade `--language de` y usa un modelo más grande."
        ]
      },
      "features": {
        "id": "features",
        "title": "Lo que confirman las fuentes",
        "content": [
          "**Estas funciones están documentadas en el README.**"
        ],
        "items": [
          "**Transcripción por lotes:** el autor indica 70 veces el tiempo real con large-v2.",
          "**Tiempos por palabra** mediante alineación wav2vec2; modelos por defecto para inglés, francés, alemán, español e italiano y el resto desde Hugging Face.",
          "**Hablantes** con `--diarize`, con número mínimo y máximo opcional.",
          "**Detección de actividad de voz** antes de transcribir, que según el autor reduce el texto inventado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Hablantes sin token.** `--diarize` requiere un token de Hugging Face y aceptar el acuerdo del modelo.",
          "**Quedarse sin memoria de GPU.** El README aconseja un `--batch_size` menor, un modelo más pequeño o `--compute_type int8`.",
          "**Esperar tiempo para todo.** Elementos como «2014.» pueden quedar sin marca.",
          "**Dar por buenos los hablantes.** El README dice que la diarización está lejos de ser perfecta."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Telemetría y privacidad",
        "content": [
          "**La diarización usa pyannote-audio, cuyo [archivo de telemetría](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) activa las métricas y apunta a otel.pyannote.ai.** El [README de pyannote](https://github.com/pyannote/pyannote-audio#telemetry) la llama opcional y anónima y detalla lo que registra, como el nombre del modelo o canalización, la duración del archivo y el número de hablantes.",
          "`PYANNOTE_METRICS_ENABLED=0` la apaga. No hemos encontrado ningún punto en que WhisperX lo haga por sí mismo."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** con quien necesita tiempos por palabra o hablantes en scripts o investigación.",
          "**Revísalo antes:** con grabaciones confidenciales, define la variable y revisa tus reglas de red.",
          "**No es para ti:** si quieres una app de escritorio sin instalar Python."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[faster-whisper](/es/power-local-llm/faster-whisper-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "El motor bajo WhisperX, sin su paso de alineación"
          },
          {
            "App": "[whisper.cpp](/es/power-local-llm/whisper-cpp-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Whisper en C/C++ con pocas dependencias"
          },
          {
            "App": "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "App gráfica con transcripción en vivo y hablantes"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App de escritorio para archivos; modelos aparte"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿WhisperX funciona sin GPU?",
            "a": "Sí. El README indica `--compute_type int8 --device cpu`, también para macOS; irá más lento."
          },
          {
            "q": "¿Por qué algunas palabras no tienen tiempo?",
            "a": "Según el README, las palabras con caracteres que el modelo de alineación no conoce, como años o precios, no se pueden alinear."
          },
          {
            "q": "¿Qué idiomas alinea?",
            "a": "Por defecto inglés, francés, alemán, español e italiano; otros vienen de Hugging Face."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "WhisperX es una opción práctica si automatizas transcripciones y necesitas tiempos o hablantes. Prepara el token, apaga las métricas si te importa y revisa las asignaciones."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de WhisperX](https://github.com/m-bain/whisperX) — instalación, uso, velocidad declarada y límites.",
          "[WhisperX en PyPI](https://pypi.org/project/whisperx/) — versión 3.8.6.",
          "[Configuración de telemetría de pyannote](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — valor por defecto y destino.",
          "[README de pyannote, telemetría](https://github.com/pyannote/pyannote-audio#telemetry) — qué se registra y cómo desactivarlo.",
          "[Página del modelo de diarización](https://huggingface.co/pyannote/speaker-diarization-community-1) — acceso y licencia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de faster-whisper](/es/power-local-llm/faster-whisper-review) — el motor que hay debajo.",
          "[Análisis de whisper.cpp](/es/power-local-llm/whisper-cpp-review) — una alternativa ligera en C/C++.",
          "[Análisis de TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — una app con hablantes.",
          "[Análisis de Vibe](/es/power-local-llm/vibe-transcribe-review) — una app de transcripción.",
          "[Reconocimiento de voz Whisper local comparado](/es/power-local-llm/local-whisper-stt-comparison) — comparativa de motores de voz locales.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperX Review: tempo por palavra e identificação de falantes",
    "seoTitle": "WhisperX Review: tempo por palavra e falantes",
    "intro": "O [WhisperX](https://github.com/m-bain/whisperX) é uma ferramenta gratuita com licença BSD, de Max Bain, que transcreve áudio com marcação de tempo por palavra e pode indicar quem fala. É usado pela linha de comando ou pelo Python.",
    "metaDescription": "WhisperX vale a pena para quem precisa de tempo por palavra e rótulos de falante: transcrição local gratuita baseada no Whisper.",
    "twitterDescription": "WhisperX vale a pena para quem precisa de tempo por palavra e rótulos de falante: transcrição local gratuita baseada no Whisper.",
    "audience": "Quem transcreve entrevistas, reuniões ou vídeos no próprio hardware e lida bem com Python ou terminal.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do WhisperX",
    "targetKeywords": [
      "whisperx análise",
      "whisperx diarização",
      "whisperx telemetria",
      "whisperx tempo por palavra",
      "transcrição local",
      "whisperx instalar",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**O WhisperX dá a cada palavra sua própria marcação de tempo e pode indicar quem está falando, no seu computador.** É gratuito, sob licença BSD, e o autor informa 70 vezes o tempo real com o modelo large-v2.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o WhisperX?",
        "answer": "Sim, se você precisa de tempo por palavra ou de falantes: ele transcreve com Whisper, alinha cada palavra e roda na sua GPU ou CPU. Um ajuste para gravações privadas: o pyannote-audio, usado nos falantes, envia dados de uso (não o áudio) a menos que você defina `PYANNOTE_METRICS_ENABLED=0`.",
        "bullets": [
          "Defina `PYANNOTE_METRICS_ENABLED=0` antes de rodar para desligar as métricas.",
          "A diarização exige um token gratuito do Hugging Face e aceitar o acordo do modelo.",
          "Sem `--diarize`, os falantes não são marcados."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o WhisperX?",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o WhisperX",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "features"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Telemetria e privacidade",
        "anchor": "data-and-licences"
      },
      {
        "label": "Para quem serve e para quem não serve",
        "anchor": "who-should-use"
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
        "label": "Leia também",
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
            "text": "O WhisperX é uma ferramenta gratuita de terminal e Python que transforma fala em texto com tempo por palavra e falantes opcionais no seu hardware."
          },
          {
            "type": "plain-terms",
            "text": "Ele ouve uma gravação, escreve o que foi dito com a hora de cada palavra e pode marcar quem falou."
          }
        ],
        "items": [
          "Versão estável mais recente 3.8.6; o último commit do projeto é de 24 de dezembro de 2026.",
          "Instalação com pip ou uvx; Python 3.10 a 3.13.",
          "Com GPU é preciso o CUDA 12.8; em CPU e Mac usa-se int8.",
          "Não há site próprio: o projeto fica no GitHub e no PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no README, nos arquivos do pacote e no código das bibliotecas lidos em 25 de dezembro de 2026. A PromptQuorum não executou o WhisperX nem capturou o tráfego de rede."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Telemetria:** defina `PYANNOTE_METRICS_ENABLED=0` se não quiser envio de métricas durante a diarização.",
          "**Conta:** a diarização pede um token do Hugging Face e a aceitação do modelo de acesso restrito (CC-BY-4.0).",
          "**Limites:** o README diz que a diarização está longe de ser perfeita e que falas sobrepostas são mal tratadas.",
          "**Alternativa:** se quiser um app com botões, veja a comparação abaixo."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "O que é o WhisperX?",
        "content": [
          "**O WhisperX se baseia no Whisper da OpenAI, com o motor faster-whisper, detecção de atividade de voz e alinhamento forçado.** O alinhamento com modelos wav2vec2 dá a cada palavra o próprio tempo.",
          "O autor é Max Bain. O README traz um aviso de patrocínio da Recall.ai e links para demos na nuvem no Replicate, separadas de uma instalação local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale o WhisperX pelo [PyPI](https://pypi.org/project/whisperx/) com `pip install whisperx`, ou rode com `uvx whisperx`.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "pip",
            "Como obter": "`pip install whisperx`"
          },
          {
            "Opção": "uvx",
            "Como obter": "`uvx whisperx caminho/audio.wav`"
          },
          {
            "Opção": "Alinhamento rápido",
            "Como obter": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "Opção": "Site",
            "Como obter": "Sem site próprio; use o repositório"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "Gratuito sob BSD-2-Clause. Os modelos Whisper, de alinhamento e de diarização são baixados à parte e têm licenças próprias."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o WhisperX",
        "content": [
          "**Instale uma vez; o token só é necessário para os falantes.**"
        ],
        "numberedItems": [
          "Para GPU no Linux ou Windows, instale antes o CUDA 12.8; em CPU não precisa.",
          "Instale com `pip install whisperx` ou rode com `uvx whisperx`.",
          "Processe um primeiro arquivo: `whisperx path/to/audio.wav`.",
          "Para os falantes, crie um token de leitura no [Hugging Face](https://huggingface.co/settings/tokens) e aceite o [acordo do modelo](https://huggingface.co/pyannote/speaker-diarization-community-1).",
          "Acrescente `--diarize` e `--hf_token` com seu token."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Os valores abaixo são os informados pelo projeto.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Python",
            "O que dizem as fontes": "3.10 a 3.13"
          },
          {
            "Item": "Memória de GPU",
            "O que dizem as fontes": "Menos de 8 GB para large-v2, beam 5"
          },
          {
            "Item": "Kit de GPU",
            "O que dizem as fontes": "CUDA 12.8 no Linux ou Windows"
          },
          {
            "Item": "CPU ou Mac",
            "O que dizem as fontes": "`--compute_type int8 --device cpu`"
          },
          {
            "Item": "Extras",
            "O que dizem as fontes": "Pode ser preciso o ffmpeg"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Etapa",
          "Modelo usado"
        ],
        "rows": [
          {
            "Etapa": "Transcrição",
            "Modelo usado": "Modelos Whisper como small ou large-v2, via faster-whisper"
          },
          {
            "Etapa": "Alinhamento das palavras",
            "Modelo usado": "Um modelo wav2vec2 por idioma"
          },
          {
            "Etapa": "Falantes",
            "Modelo usado": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "Os modelos são baixados no seu computador e cada um tem sua licença."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Legendas com palavra destacada e falantes:** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**Sem placa de vídeo ou no Mac:** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**Outro idioma:** acrescente `--language de` e use um modelo maior."
        ]
      },
      "features": {
        "id": "features",
        "title": "O que as fontes confirmam",
        "content": [
          "**Estes recursos estão documentados no README.**"
        ],
        "items": [
          "**Transcrição em lote:** o autor informa 70 vezes o tempo real com o large-v2.",
          "**Tempo por palavra** via alinhamento wav2vec2; modelos padrão para inglês, francês, alemão, espanhol e italiano e os demais no Hugging Face.",
          "**Falantes** com `--diarize`, com número mínimo e máximo opcional.",
          "**Detecção de atividade de voz** antes da transcrição, que segundo o autor reduz texto inventado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Falantes sem token.** `--diarize` exige um token do Hugging Face e o acordo do modelo aceito.",
          "**Falta de memória na GPU.** O README sugere `--batch_size` menor, modelo menor ou `--compute_type int8`.",
          "**Esperar tempo para tudo.** Itens como \"2014.\" podem ficar sem marcação.",
          "**Confiar nos falantes sem conferir.** O README diz que a diarização está longe de perfeita."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Telemetria e privacidade",
        "content": [
          "**A diarização usa o pyannote-audio, cujo [arquivo de telemetria](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) liga as métricas e aponta para otel.pyannote.ai.** O [README do pyannote](https://github.com/pyannote/pyannote-audio#telemetry) chama o recurso de opcional e anônimo e lista o que registra, como o nome do modelo ou pipeline, a duração do arquivo e o número de falantes.",
          "`PYANNOTE_METRICS_ENABLED=0` desliga. Não encontramos nenhum ponto em que o WhisperX faça isso sozinho."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não serve",
        "items": [
          "**Serve:** para quem precisa de tempos por palavra ou falantes em scripts ou pesquisa.",
          "**Confira antes:** com gravações confidenciais, defina a variável e revise as regras de rede.",
          "**Não é para você:** se quiser um app de desktop sem instalar Python."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[faster-whisper](/pt/power-local-llm/faster-whisper-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "O motor por baixo do WhisperX, sem o alinhamento"
          },
          {
            "App": "[whisper.cpp](/pt/power-local-llm/whisper-cpp-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Whisper em C/C++ com poucas dependências"
          },
          {
            "App": "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "App gráfico com transcrição ao vivo e falantes"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de desktop para arquivos; modelos à parte"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O WhisperX roda sem GPU?",
            "a": "Sim. O README indica `--compute_type int8 --device cpu`, inclusive no macOS; fica mais lento."
          },
          {
            "q": "Por que algumas palavras ficam sem tempo?",
            "a": "Segundo o README, palavras com caracteres que o modelo de alinhamento não conhece, como anos ou preços, não podem ser alinhadas."
          },
          {
            "q": "Quais idiomas ele alinha?",
            "a": "Por padrão inglês, francês, alemão, espanhol e italiano; outros vêm do Hugging Face."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O WhisperX é uma escolha prática para quem automatiza transcrições e precisa de tempos ou falantes. Prepare o token, desligue as métricas se isso importar e revise as atribuições."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do WhisperX](https://github.com/m-bain/whisperX) — instalação, uso, velocidade declarada e limites.",
          "[WhisperX no PyPI](https://pypi.org/project/whisperx/) — versão 3.8.6.",
          "[Configuração de telemetria do pyannote](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — valor padrão e destino.",
          "[README do pyannote, telemetria](https://github.com/pyannote/pyannote-audio#telemetry) — o que é registrado e como desligar.",
          "[Página do modelo de diarização](https://huggingface.co/pyannote/speaker-diarization-community-1) — acesso e licença."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do faster-whisper](/pt/power-local-llm/faster-whisper-review) — o motor por baixo.",
          "[Análise do whisper.cpp](/pt/power-local-llm/whisper-cpp-review) — uma alternativa leve em C/C++.",
          "[Análise do TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — um app com falantes.",
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review) — um app de transcrição.",
          "[Reconhecimento de fala Whisper local comparado](/pt/power-local-llm/local-whisper-stt-comparison) — comparativo de motores de voz locais.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperXレビュー：単語ごとの時刻と話者ラベル",
    "seoTitle": "WhisperXレビュー：単語時刻と話者ラベル",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX)は、Max Bain氏がBSDライセンスで公開する無料ツールで、単語ごとの時刻つきで音声を文字にし、話者も区別できます。コマンドラインかPythonから使います。本レビューはREADMEとソースに基づきます。",
    "metaDescription": "単語ごとのタイムスタンプと話者ラベルが必要ならWhisperXは使う価値あり。Whisperを基盤にした無料のローカル文字起こしです。",
    "twitterDescription": "単語ごとのタイムスタンプと話者ラベルが必要ならWhisperXは使う価値あり。Whisperを基盤にした無料のローカル文字起こしです。",
    "audience": "取材や会議、動画を手元の環境で文字起こししたく、Pythonやターミナルを使える方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisperX レビュー",
    "targetKeywords": [
      "whisperx レビュー",
      "whisperx 話者分離",
      "whisperx テレメトリ",
      "whisperx 単語タイムスタンプ",
      "ローカル 文字起こし",
      "whisperx インストール",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperXは自分のPC上で、単語ごとに時刻を付け、誰が話しているかのラベルも付けられます。** BSDライセンスの無料ツールで、開発者はlarge-v2モデルで実時間の70倍としています。",
    "quickAnswerTop": {
      "ja": {
        "question": "WhisperXは使う価値がありますか。",
        "answer": "単語ごとの時刻や話者ラベルが必要なら、あります。Whisperで文字起こしして単語を整列し、自分のGPUやCPUで動きます。非公開の録音では一つ設定を：話者ラベルに使うpyannote-audioは、`PYANNOTE_METRICS_ENABLED=0`を指定しない限り利用情報（音声ではありません）を送ります。",
        "bullets": [
          "実行前に`PYANNOTE_METRICS_ENABLED=0`を設定すると送信を止められます。",
          "話者分離には無料のHugging Faceトークンとモデル利用規約への同意が必要です。",
          "`--diarize`なしでは話者は区別されません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "WhisperXとは？",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "WhisperXの導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "情報源で確認できること",
        "anchor": "features"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "テレメトリとプライバシー",
        "anchor": "data-and-licences"
      },
      {
        "label": "向いている人・向かない人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "WhisperXは、手元の機器で音声を単語時刻つきの文字にし、必要に応じて話者を区別する無料のコマンドライン／Pythonツールです。"
          },
          {
            "type": "plain-terms",
            "text": "録音を聞いて発言を書き起こし、単語ごとの時刻と、誰が話したかを示せます。"
          }
        ],
        "items": [
          "最新の安定版は3.8.6、プロジェクトの最新コミットは2026年12月24日です。",
          "pipまたはuvxで導入し、Python 3.10〜3.13に対応します。",
          "GPUにはCUDA 12.8が必要で、CPUやMacではint8を使います。",
          "専用の公式サイトはなく、GitHubとPyPIで公開されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に読んだREADME、パッケージ定義、ライブラリのソースに基づきます。PromptQuorumは実行も通信の記録もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**テレメトリ：**話者分離中に指標を送りたくない場合は`PYANNOTE_METRICS_ENABLED=0`を設定します。",
          "**アカウント：**話者分離にはHugging Faceトークンと、申請制モデル（CC-BY-4.0）への同意が必要です。",
          "**限界：**READMEは話者分離は完璧にはほど遠く、重なった発話は苦手だとしています。",
          "**代替：**画面操作のアプリが欲しい場合は下の比較をご覧ください。"
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "WhisperXとは？",
        "content": [
          "**WhisperXはOpenAIのWhisperを土台に、faster-whisperエンジン、音声区間検出、強制アライメントを組み合わせます。**wav2vec2モデルで単語ごとの時刻を求めます。",
          "作者はMax Bain氏です。READMEにはRecall.aiのスポンサー表示と、Replicate上のクラウドデモへのリンクがあり、ローカル導入とは別です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[PyPI](https://pypi.org/project/whisperx/)から`pip install whisperx`で導入するか、`uvx whisperx`で実行します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "pip",
            "入手方法": "`pip install whisperx`"
          },
          {
            "項目": "uvx",
            "入手方法": "`uvx whisperx path/to/audio.wav`"
          },
          {
            "項目": "高速アライメント",
            "入手方法": "`pip install \"whisperx[fast]\"`（Numba）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "専用サイトなし。リポジトリを参照"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "BSD-2-Clauseで無料です。Whisper、アライメント、話者分離の各モデルは別途取得し、それぞれのライセンスがあります。"
      },
      "setup": {
        "id": "setup",
        "title": "WhisperXの導入手順",
        "content": [
          "**インストールは一度だけ。トークンは話者ラベルを使う場合のみ必要です。**"
        ],
        "numberedItems": [
          "LinuxやWindowsでGPUを使うなら先にCUDA 12.8を入れます。CPUのみなら不要です。",
          "`pip install whisperx`で導入するか、`uvx whisperx`で実行します。",
          "最初のファイルを処理します：`whisperx path/to/audio.wav`。",
          "話者ラベルには[Hugging Face](https://huggingface.co/settings/tokens)で読み取りトークンを作り、[モデルの利用規約](https://huggingface.co/pyannote/speaker-diarization-community-1)に同意します。",
          "`--diarize`と`--hf_token`（自分のトークン）を付けます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**以下の数値はプロジェクトの説明です。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Python",
            "情報源の記載": "3.10〜3.13"
          },
          {
            "項目": "GPUメモリ",
            "情報源の記載": "large-v2（beam 5）で8GB未満"
          },
          {
            "項目": "GPU環境",
            "情報源の記載": "LinuxかWindowsでCUDA 12.8"
          },
          {
            "項目": "CPU・Mac",
            "情報源の記載": "`--compute_type int8 --device cpu`"
          },
          {
            "項目": "追加ツール",
            "情報源の記載": "ffmpegが必要な場合あり"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "処理",
          "使うモデル"
        ],
        "rows": [
          {
            "処理": "文字起こし",
            "使うモデル": "faster-whisper経由のWhisperモデル（smallやlarge-v2など）"
          },
          {
            "処理": "単語の整列",
            "使うモデル": "言語ごとのwav2vec2モデル"
          },
          {
            "処理": "話者ラベル",
            "使うモデル": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "モデルは手元にダウンロードされ、それぞれ独自のライセンスがあります。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**単語ハイライトと話者付きの字幕：**`whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`。",
          "**GPUなしやMac：**`whisperx path/to/audio.wav --compute_type int8 --device cpu`。",
          "**日本語の音声：**`--language ja`を指定し、大きめのモデルを使います。整列モデルはHugging Faceから取得します。"
        ]
      },
      "features": {
        "id": "features",
        "title": "情報源で確認できること",
        "content": [
          "**以下はREADMEに記載された機能です。**"
        ],
        "items": [
          "**バッチ文字起こし：**作者はlarge-v2で実時間の70倍としています。",
          "**単語タイムスタンプ：**wav2vec2で付与。英仏独西伊は既定モデルがあり、他はHugging Faceから取得します。",
          "**話者ラベル：**`--diarize`で有効化し、話者数の下限と上限も指定できます。",
          "**音声区間検出：**文字起こしの前に行い、作者は誤った創作文が減るとしています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**トークンなしで話者ラベル。**`--diarize`にはHugging Faceトークンと規約への同意が必要です。",
          "**GPUメモリ不足。**READMEは`--batch_size`を下げる、小さいモデルや`--compute_type int8`を勧めています。",
          "**すべてに時刻が付くと考える。**「2014.」のような語には付かないことがあります。",
          "**話者ラベルを確認せず使う。**READMEは話者分離は完璧にはほど遠いとしています。"
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "テレメトリとプライバシー",
        "content": [
          "**話者分離はpyannote-audioを使い、その[テレメトリ設定ファイル](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml)は指標の送信を有効にし、送信先をotel.pyannote.aiとしています。**[pyannoteのREADME](https://github.com/pyannote/pyannote-audio#telemetry)は任意の匿名機能とし、モデルやパイプライン名、ファイルの長さ、話者数などの記録項目を挙げています。",
          "`PYANNOTE_METRICS_ENABLED=0`で無効にできます。WhisperX側がこれを設定する箇所は見つかりませんでした。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向かない人",
        "items": [
          "**向いている：**スクリプトや研究で単語時刻や話者ラベルが必要な方。",
          "**要確認：**機密の録音を扱う場合は、環境変数を設定しネットワーク規則も確認してください。",
          "**不向き：**Pythonを準備せずにデスクトップアプリを使いたい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[faster-whisper](/ja/power-local-llm/faster-whisper-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "WhisperXの土台のエンジン。アライメントはなし"
          },
          {
            "アプリ": "[whisper.cpp](/ja/power-local-llm/whisper-cpp-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "依存の少ないC/C++版Whisper"
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "ライブ文字起こしと話者ラベルのGUIアプリ"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ファイル向けアプリ。モデルは別ライセンス"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GPUなしで動きますか？",
            "a": "はい。READMEは`--compute_type int8 --device cpu`を示しており、macOSもこの方法です。速度は落ちます。"
          },
          {
            "q": "時刻が付かない単語があるのはなぜ？",
            "a": "READMEによると、年号や価格など、アライメントモデルが扱えない文字を含む単語は位置合わせできません。"
          },
          {
            "q": "どの言語に対応しますか？",
            "a": "英仏独西伊は既定で、そのほかはHugging Faceのモデルを使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "WhisperXは、文字起こしを自動化し、単語時刻や話者ラベルが必要な人に実用的な選択です。トークンを用意し、気になる場合は指標送信を止め、話者の割り当ては目で確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[WhisperXのREADME](https://github.com/m-bain/whisperX) — 導入、使い方、速度の主張、限界。",
          "[PyPIのWhisperX](https://pypi.org/project/whisperx/) — 3.8.6。",
          "[pyannoteのテレメトリ設定](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — 既定値と送信先。",
          "[pyannoteのREADME（テレメトリ）](https://github.com/pyannote/pyannote-audio#telemetry) — 記録内容と無効化。",
          "[話者分離モデルのページ](https://huggingface.co/pyannote/speaker-diarization-community-1) — 利用条件とライセンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[faster-whisperレビュー](/ja/power-local-llm/faster-whisper-review) — 土台となるエンジン。",
          "[whisper.cppレビュー](/ja/power-local-llm/whisper-cpp-review) — 軽量なC/C++の代替。",
          "[TranscriptionSuiteレビュー](/ja/power-local-llm/transcriptionsuite-review) — 話者ラベル対応のアプリ。",
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review) — 文字起こし用デスクトップアプリ。",
          "[ローカルWhisper音声認識の比較](/ja/power-local-llm/local-whisper-stt-comparison) — ローカル音声認識エンジンの比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ローカルAIツールの一覧。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperX 评测：逐词时间戳与说话人标注",
    "seoTitle": "WhisperX 评测：逐词时间戳与说话人标注",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX) 是 Max Bain 以 BSD 许可发布的免费工具，转写音频时给出逐词时间戳，并可区分说话人，可从命令行或 Python 使用。",
    "metaDescription": "需要逐词时间戳和说话人标注时，WhisperX 值得使用：基于 Whisper 的免费本地转写工具。",
    "twitterDescription": "需要逐词时间戳和说话人标注时，WhisperX 值得使用：基于 Whisper 的免费本地转写工具。",
    "audience": "在自己的硬件上转写访谈、会议或视频，并熟悉 Python 或终端的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisperX 评测",
    "targetKeywords": [
      "whisperx 评测",
      "whisperx 说话人分离",
      "whisperx 遥测",
      "whisperx 逐词时间戳",
      "本地 语音转文字",
      "whisperx 安装",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperX 在你自己的电脑上为每个词打时间戳，并可标注是谁在说话。** 它以 BSD 许可免费提供，开发者称用 large-v2 模型可达实时速度的 70 倍。",
    "quickAnswerTop": {
      "zh": {
        "question": "WhisperX 值得用吗？",
        "answer": "如果需要逐词时间或说话人标注，值得：它用 Whisper 转写，对齐每个词，在自己的 GPU 或 CPU 上运行。处理私密录音时注意一个设置：用于说话人标注的 pyannote-audio 默认会上报使用信息（不是音频），设置 `PYANNOTE_METRICS_ENABLED=0` 即可关闭。",
        "bullets": [
          "运行前设置 `PYANNOTE_METRICS_ENABLED=0` 即可关闭指标。",
          "说话人分离需要免费的 Hugging Face 令牌，并接受模型协议。",
          "不加 `--diarize` 就不区分说话人。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "WhisperX是什么？",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 WhisperX",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "features"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "遥测与隐私",
        "anchor": "data-and-licences"
      },
      {
        "label": "适合与不适合的人",
        "anchor": "who-should-use"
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
        "label": "来源",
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
            "text": "WhisperX 是免费的命令行与 Python 工具，在自己的硬件上把语音转成带逐词时间的文字，并可标注说话人。"
          },
          {
            "type": "plain-terms",
            "text": "它听一段录音，写下内容和每个词的时间，还能标出是谁在说。"
          }
        ],
        "items": [
          "最新稳定版 3.8.6，项目最新提交日期为 2026年12月24日。",
          "用 pip 或 uvx 安装，支持 Python 3.10 至 3.13。",
          "GPU 需要 CUDA 12.8；CPU 和 Mac 使用 int8。",
          "没有独立官网，项目托管在 GitHub 和 PyPI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日读取的 README、安装包定义和库源代码。PromptQuorum 未运行过它，也未抓取网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**遥测：**若不想在说话人分离时发送指标，请设置 `PYANNOTE_METRICS_ENABLED=0`。",
          "**账号：**说话人分离需要 Hugging Face 令牌，并接受受限访问模型（CC-BY-4.0）。",
          "**局限：**README 称说话人分离远非完美，重叠语音处理较差。",
          "**替代方案：**想要图形界面应用请看下面的对比。"
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "WhisperX是什么？",
        "content": [
          "**WhisperX 以 OpenAI 的 Whisper 为基础，结合 faster-whisper 引擎、语音活动检测和强制对齐。**通过 wav2vec2 模型对齐，每个词都有自己的时间。",
          "作者是 Max Bain。README 标有 Recall.ai 的赞助信息，并链接 Replicate 上的云端演示，这些与本地安装无关。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**用 `pip install whisperx` 从 [PyPI](https://pypi.org/project/whisperx/) 安装，或用 `uvx whisperx` 运行。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "pip",
            "获取方式": "`pip install whisperx`"
          },
          {
            "项目": "uvx",
            "获取方式": "`uvx whisperx path/to/audio.wav`"
          },
          {
            "项目": "加速对齐",
            "获取方式": "`pip install \"whisperx[fast]\"`（Numba）"
          },
          {
            "项目": "官网",
            "获取方式": "无独立官网，请看仓库"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "BSD-2-Clause 许可，免费。Whisper、对齐和说话人分离模型需另行下载，各有许可。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 WhisperX",
        "content": [
          "**安装一次即可；只有说话人标注需要令牌。**"
        ],
        "numberedItems": [
          "在 Linux 或 Windows 上使用 GPU 时先安装 CUDA 12.8；仅用 CPU 则跳过。",
          "用 `pip install whisperx` 安装，或用 `uvx whisperx` 运行。",
          "处理第一个文件：`whisperx path/to/audio.wav`。",
          "标注说话人需在 [Hugging Face](https://huggingface.co/settings/tokens) 创建只读令牌，并接受[模型协议](https://huggingface.co/pyannote/speaker-diarization-community-1)。",
          "加上 `--diarize` 和带令牌的 `--hf_token`。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "itemHeadings": true,
        "content": [
          "**以下数值为项目自己的说明。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Python",
            "来源说明": "3.10 至 3.13"
          },
          {
            "项目": "显存",
            "来源说明": "large-v2（beam 5）低于 8 GB"
          },
          {
            "项目": "GPU 工具包",
            "来源说明": "Linux 或 Windows 上的 CUDA 12.8"
          },
          {
            "项目": "CPU 或 Mac",
            "来源说明": "`--compute_type int8 --device cpu`"
          },
          {
            "项目": "额外工具",
            "来源说明": "可能需要 ffmpeg"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "步骤",
          "使用的模型"
        ],
        "rows": [
          {
            "步骤": "转写",
            "使用的模型": "经 faster-whisper 调用的 Whisper 模型，如 small 或 large-v2"
          },
          {
            "步骤": "词级对齐",
            "使用的模型": "按语言选用的 wav2vec2 模型"
          },
          {
            "步骤": "说话人标注",
            "使用的模型": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "模型下载到本机，各有自己的许可证。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**带逐词高亮和说话人的字幕：**`whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`。",
          "**没有独立显卡或用 Mac：**`whisperx path/to/audio.wav --compute_type int8 --device cpu`。",
          "**中文音频：**指定 `--language zh` 并使用较大的模型；对齐模型从 Hugging Face 获取。"
        ]
      },
      "features": {
        "id": "features",
        "title": "来源可确认的功能",
        "content": [
          "**以下功能见于 README。**"
        ],
        "items": [
          "**批量转写：**作者称 large-v2 模型可达实时的 70 倍。",
          "**逐词时间戳：**用 wav2vec2 对齐；英法德西意有默认模型，其他语言来自 Hugging Face。",
          "**说话人标签：**用 `--diarize` 开启，可指定最少和最多人数。",
          "**语音活动检测：**在转写前进行，作者称可减少凭空生成的文字。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**没有令牌就标注说话人。**`--diarize` 需要 Hugging Face 令牌并接受模型协议。",
          "**GPU 显存不足。**README 建议调小 `--batch_size`、换小模型或用 `--compute_type int8`。",
          "**以为每项都有时间。**像“2014.”这样的内容可能没有时间戳。",
          "**不核对就采用说话人标注。**README 称说话人分离远非完美。"
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "遥测与隐私",
        "content": [
          "**说话人分离使用 pyannote-audio，其[遥测配置文件](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml)默认启用指标，并指向 otel.pyannote.ai。**[pyannote 的 README](https://github.com/pyannote/pyannote-audio#telemetry) 称该功能为可选且匿名，并列出记录项目，如模型或流水线名称、文件时长和说话人数。",
          "设置 `PYANNOTE_METRICS_ENABLED=0` 即可关闭。我们没有发现 WhisperX 自己做这项设置。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人",
        "items": [
          "**适合：**在脚本或研究中需要逐词时间或说话人标签的人。",
          "**先核实：**处理保密录音时，请设置该变量并检查网络规则。",
          "**不适合：**不想配置 Python、只想要桌面应用的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[faster-whisper](/zh/power-local-llm/faster-whisper-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "WhisperX 底层引擎，不含对齐步骤"
          },
          {
            "应用": "[whisper.cpp](/zh/power-local-llm/whisper-cpp-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "依赖很少的 C/C++ 版 Whisper"
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／GPL-3.0",
            "主要区别": "带实时转写和说话人标签的图形应用"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "转写文件的桌面应用，模型另有许可"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "没有 GPU 能运行吗？",
            "a": "可以。README 给出 `--compute_type int8 --device cpu`，macOS 也用此法，但速度较慢。"
          },
          {
            "q": "为什么有些词没有时间戳？",
            "a": "README 称，含对齐模型不认识的字符的词（如年份或价格）无法对齐。"
          },
          {
            "q": "支持哪些语言的对齐？",
            "a": "默认支持英法德西意，其他语言使用 Hugging Face 上的模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果要用脚本做转写并需要逐词时间或说话人标签，WhisperX 是实用的选择。先备好令牌，在意的话关闭指标发送，并人工核对说话人归属。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[WhisperX README](https://github.com/m-bain/whisperX) — 安装、用法、速度说法与局限。",
          "[PyPI 上的 WhisperX](https://pypi.org/project/whisperx/) — 3.8.6 版。",
          "[pyannote 遥测配置](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — 默认值与发送地址。",
          "[pyannote README 遥测部分](https://github.com/pyannote/pyannote-audio#telemetry) — 记录内容与关闭方法。",
          "[说话人分离模型页面](https://huggingface.co/pyannote/speaker-diarization-community-1) — 访问协议与许可。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[faster-whisper 评测](/zh/power-local-llm/faster-whisper-review) — 底层引擎。",
          "[whisper.cpp 评测](/zh/power-local-llm/whisper-cpp-review) — 轻量的 C/C++ 替代。",
          "[TranscriptionSuite 评测](/zh/power-local-llm/transcriptionsuite-review) — 带说话人标签的应用。",
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review) — 桌面转写应用。",
          "[本地 Whisper 语音转文字对比](/zh/power-local-llm/local-whisper-stt-comparison) — 本地语音识别引擎对比。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة WhisperX: توقيت لكل كلمة وتمييز المتحدثين",
    "seoTitle": "مراجعة WhisperX: توقيت الكلمات وتمييز المتحدثين",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX) أداة مجانية بترخيص BSD من Max Bain تفرّغ الصوت مع توقيت لكل كلمة ويمكنها تمييز المتحدثين، وتُستخدم من سطر الأوامر أو Python.",
    "metaDescription": "يستحق WhisperX إن احتجت توقيتاً لكل كلمة وتمييز المتحدثين: تفريغ صوتي محلي مجاني مبني على Whisper.",
    "twitterDescription": "يستحق WhisperX إن احتجت توقيتاً لكل كلمة وتمييز المتحدثين: تفريغ صوتي محلي مجاني مبني على Whisper.",
    "audience": "من يفرّغ المقابلات والاجتماعات والفيديو على عتاده الخاص ويجيد Python أو الطرفية.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة WhisperX",
    "targetKeywords": [
      "مراجعة whisperx",
      "whisperx فصل المتحدثين",
      "whisperx القياس عن بعد",
      "whisperx توقيت الكلمات",
      "تفريغ صوتي محلي",
      "whisperx التثبيت",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**يمنح WhisperX كل كلمة توقيتها الخاص ويمكنه تحديد المتحدث، على حاسوبك أنت.** وهو مجاني برخصة BSD، ويذكر مطوّره سرعة تبلغ 70 ضعف الزمن الحقيقي مع نموذج large-v2.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق WhisperX الاستخدام؟",
        "answer": "نعم إن احتجت توقيت الكلمات أو تمييز المتحدثين: يفرّغ الصوت بـ Whisper ويحاذي كل كلمة ويعمل على معالجك الرسومي أو المركزي. إعداد واحد للتسجيلات الخاصة: تُرسل pyannote-audio المستخدمة في تمييز المتحدثين تفاصيل استخدام (لا الصوت) ما لم تضبط `PYANNOTE_METRICS_ENABLED=0`.",
        "bullets": [
          "اضبط `PYANNOTE_METRICS_ENABLED=0` قبل التشغيل لإيقاف القياس.",
          "يتطلب تمييز المتحدثين رمز Hugging Face مجانيًا والموافقة على اتفاقية النموذج.",
          "دون `--diarize` لا يُميَّز المتحدثون."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو WhisperX؟",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد WhisperX",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "features"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "القياس عن بُعد والخصوصية",
        "anchor": "data-and-licences"
      },
      {
        "label": "لمن يناسب ولمن لا يناسب",
        "anchor": "who-should-use"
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
        "label": "مقالات ذات صلة",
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
            "text": "WhisperX أداة مجانية من سطر الأوامر وPython تحوّل الكلام إلى نص بتوقيت الكلمات وتمييز اختياري للمتحدثين على عتادك."
          },
          {
            "type": "plain-terms",
            "text": "تستمع إلى التسجيل وتكتب ما قيل مع وقت كل كلمة وتشير إلى من تحدث."
          }
        ],
        "items": [
          "أحدث إصدار مستقر 3.8.6، وآخر commit في المشروع بتاريخ 24 ديسمبر 2026.",
          "يُثبَّت بـ pip أو uvx ويدعم Python من 3.10 إلى 3.13.",
          "يحتاج المعالج الرسومي إلى CUDA 12.8، وعلى CPU وMac يُستخدم int8.",
          "لا يوجد موقع مخصص؛ المشروع على GitHub وPyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "بالاستناد إلى README وملفات الحزمة وشفرة المكتبات المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum الأداة ولم تلتقط حركة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**القياس:** اضبط `PYANNOTE_METRICS_ENABLED=0` إن كنت لا تريد إرسال بيانات أثناء تمييز المتحدثين.",
          "**الحساب:** يحتاج تمييز المتحدثين إلى رمز Hugging Face وقبول النموذج مقيّد الوصول (CC-BY-4.0).",
          "**حدود:** يقول README إن تمييز المتحدثين بعيد عن الكمال وإن تداخل الكلام يُعالج بضعف.",
          "**بديل:** لتطبيق بأزرار انظر المقارنة أدناه."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "ما هو WhisperX؟",
        "content": [
          "**يبني WhisperX على Whisper من OpenAI مع محرك faster-whisper وكشف النشاط الصوتي والمحاذاة القسرية.** تمنح المحاذاة بنماذج wav2vec2 كل كلمة توقيتها.",
          "المؤلف Max Bain. يحمل README إشعار رعاية من Recall.ai وروابط عروض سحابية على Replicate منفصلة عن التثبيت المحلي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّت WhisperX من [PyPI](https://pypi.org/project/whisperx/) بالأمر `pip install whisperx` أو شغّله بـ `uvx whisperx`.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "pip",
            "طريقة الحصول": "`pip install whisperx`"
          },
          {
            "الخيار": "uvx",
            "طريقة الحصول": "`uvx whisperx path/to/audio.wav`"
          },
          {
            "الخيار": "محاذاة أسرع",
            "طريقة الحصول": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "لا يوجد موقع مخصص؛ استخدم المستودع"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "مجاني بترخيص BSD-2-Clause. تُنزَّل نماذج Whisper والمحاذاة وتمييز المتحدثين منفصلة ولكل منها ترخيصه."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد WhisperX",
        "content": [
          "**تثبيت مرة واحدة، والرمز مطلوب فقط لتمييز المتحدثين.**"
        ],
        "numberedItems": [
          "لاستخدام معالج رسومي على Linux أو Windows ثبّت CUDA 12.8 أولاً، ولا حاجة له مع المعالج المركزي.",
          "ثبّت بالأمر `pip install whisperx` أو شغّله بـ `uvx whisperx`.",
          "عالج ملفاً أول: `whisperx path/to/audio.wav`.",
          "لتمييز المتحدثين أنشئ رمز قراءة في [Hugging Face](https://huggingface.co/settings/tokens) واقبل [اتفاقية النموذج](https://huggingface.co/pyannote/speaker-diarization-community-1).",
          "أضف `--diarize` و`--hf_token` مع رمزك."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**الأرقام التالية هي ما يعلنه المشروع.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Python",
            "ما تقوله المصادر": "من 3.10 إلى 3.13"
          },
          {
            "البند": "ذاكرة GPU",
            "ما تقوله المصادر": "أقل من 8 GB لـ large-v2 مع beam 5"
          },
          {
            "البند": "أدوات GPU",
            "ما تقوله المصادر": "CUDA 12.8 على Linux أو Windows"
          },
          {
            "البند": "CPU أو Mac",
            "ما تقوله المصادر": "`--compute_type int8 --device cpu`"
          },
          {
            "البند": "أدوات إضافية",
            "ما تقوله المصادر": "قد تحتاج ffmpeg"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "الخطوة",
          "النموذج المستخدم"
        ],
        "rows": [
          {
            "الخطوة": "التفريغ",
            "النموذج المستخدم": "نماذج Whisper مثل small أو large-v2 عبر faster-whisper"
          },
          {
            "الخطوة": "محاذاة الكلمات",
            "النموذج المستخدم": "نموذج wav2vec2 لكل لغة"
          },
          {
            "الخطوة": "تمييز المتحدثين",
            "النموذج المستخدم": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "تُنزَّل النماذج إلى جهازك ولكل منها رخصته."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**ترجمة نصية مع إبراز الكلمات والمتحدثين:** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**دون بطاقة رسوميات أو على Mac:** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**لغة أخرى:** أضف `--language ar` واستخدم نموذجاً أكبر، ويُجلب نموذج المحاذاة من Hugging Face."
        ]
      },
      "features": {
        "id": "features",
        "title": "ما تؤكده المصادر",
        "content": [
          "**هذه الوظائف موثقة في README.**"
        ],
        "items": [
          "**تفريغ على دفعات:** يذكر المؤلف سرعة 70 ضعف الزمن الحقيقي مع large-v2.",
          "**توقيت الكلمات** بمحاذاة wav2vec2، مع نماذج افتراضية للإنجليزية والفرنسية والألمانية والإسبانية والإيطالية وغيرها من Hugging Face.",
          "**تمييز المتحدثين** بالخيار `--diarize` مع حد أدنى وأقصى اختياري.",
          "**كشف النشاط الصوتي** قبل التفريغ، ويقول المؤلف إنه يقلل النص المختلق."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تمييز المتحدثين دون رمز.** يتطلب `--diarize` رمز Hugging Face وقبول اتفاقية النموذج.",
          "**نفاد ذاكرة الرسوميات.** ينصح README بتقليل `--batch_size` أو نموذج أصغر أو `--compute_type int8`.",
          "**توقع توقيت لكل شيء.** عناصر مثل «2014.» قد تبقى دون توقيت.",
          "**اعتماد المتحدثين دون مراجعة.** يذكر README أن فصل المتحدثين بعيد عن الكمال."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "القياس عن بُعد والخصوصية",
        "content": [
          "**يستخدم تمييز المتحدثين مكتبة pyannote-audio التي يفعّل [ملف إعدادات القياس](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) فيها المقاييس ويشير إلى otel.pyannote.ai.** ويصف [ملف README لـ pyannote](https://github.com/pyannote/pyannote-audio#telemetry) الميزة بأنها اختيارية ومجهولة الهوية ويسرد ما تسجله، مثل اسم النموذج أو المسار ومدة الملف وعدد المتحدثين.",
          "يوقفها `PYANNOTE_METRICS_ENABLED=0`. ولم نجد موضعًا يضبط فيه WhisperX ذلك بنفسه."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**يناسب:** من يحتاج إلى توقيت الكلمات أو تمييز المتحدثين في البرمجة أو البحث.",
          "**تحقّق أولًا:** مع التسجيلات السرية اضبط المتغير وراجع قواعد الشبكة.",
          "**لا يناسب:** من يريد تطبيقًا مكتبيًا دون إعداد Python."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[faster-whisper](/ar/power-local-llm/faster-whisper-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "المحرك الذي يقوم عليه WhisperX دون خطوة المحاذاة"
          },
          {
            "التطبيق": "[whisper.cpp](/ar/power-local-llm/whisper-cpp-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "Whisper بلغة C/C++ باعتماديات قليلة"
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "تطبيق رسومي بتفريغ مباشر وتمييز متحدثين"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق مكتبي للملفات؛ النماذج بتراخيص مستقلة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل WhisperX دون GPU؟",
            "a": "نعم. يذكر README الأمر `--compute_type int8 --device cpu` وكذلك لنظام macOS، لكنه أبطأ."
          },
          {
            "q": "لماذا تخلو بعض الكلمات من التوقيت؟",
            "a": "وفق README لا يمكن محاذاة الكلمات التي تحتوي رموزًا لا يعرفها نموذج المحاذاة، مثل السنوات أو الأسعار."
          },
          {
            "q": "ما اللغات المدعومة في المحاذاة؟",
            "a": "الإنجليزية والفرنسية والألمانية والإسبانية والإيطالية افتراضيًا، وغيرها من Hugging Face."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "WhisperX خيار عملي لمن يؤتمت التفريغ ويحتاج إلى توقيت الكلمات أو تمييز المتحدثين. جهّز الرمز وأوقف القياس إن كان يهمك وراجع نسبة الكلام يدويًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README لـ WhisperX](https://github.com/m-bain/whisperX) — التثبيت والاستخدام والسرعة المعلنة والحدود.",
          "[WhisperX على PyPI](https://pypi.org/project/whisperx/) — الإصدار 3.8.6.",
          "[إعدادات القياس في pyannote](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — القيمة الافتراضية والوجهة.",
          "[القياس في README لـ pyannote](https://github.com/pyannote/pyannote-audio#telemetry) — ما يُسجَّل وكيف يُعطَّل.",
          "[صفحة نموذج تمييز المتحدثين](https://huggingface.co/pyannote/speaker-diarization-community-1) — شروط الوصول والترخيص."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة faster-whisper](/ar/power-local-llm/faster-whisper-review) — المحرك الأساسي.",
          "[مراجعة whisper.cpp](/ar/power-local-llm/whisper-cpp-review) — بديل خفيف بلغة C/C++.",
          "[مراجعة TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تطبيق يميّز المتحدثين.",
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review) — تطبيق تفريغ مكتبي.",
          "[مقارنة تفريغ Whisper المحلي](/ar/power-local-llm/local-whisper-stt-comparison) — مقارنة محركات التعرف المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisperX 리뷰: 단어별 타임스탬프와 화자 구분",
    "seoTitle": "WhisperX 리뷰: 단어별 시간과 화자 구분",
    "intro": "[WhisperX](https://github.com/m-bain/whisperX)는 Max Bain이 BSD 라이선스로 공개한 무료 도구로, 단어별 시각과 함께 음성을 전사하고 화자를 구분할 수 있습니다. 명령줄이나 Python에서 씁니다.",
    "metaDescription": "단어별 타임스탬프와 화자 구분이 필요하면 WhisperX를 쓸 만합니다. Whisper 기반의 무료 로컬 전사 도구입니다.",
    "twitterDescription": "단어별 타임스탬프와 화자 구분이 필요하면 WhisperX를 쓸 만합니다. Whisper 기반의 무료 로컬 전사 도구입니다.",
    "audience": "인터뷰, 회의, 영상을 자기 장비에서 전사하며 Python이나 터미널에 익숙한 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisperX 리뷰",
    "targetKeywords": [
      "whisperx 리뷰",
      "whisperx 화자 분리",
      "whisperx 텔레메트리",
      "whisperx 단어 타임스탬프",
      "로컬 음성 전사",
      "whisperx 설치",
      "whisperx cpu mac"
    ],
    "current_models_mentioned": [
      "Whisper large-v2",
      "wav2vec2",
      "pyannote speaker-diarization-community-1"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**WhisperX는 내 컴퓨터에서 단어마다 타임스탬프를 붙이고 누가 말하는지도 표시할 수 있습니다.** BSD 라이선스의 무료 도구이며, 개발자는 large-v2 모델로 실시간의 70배를 제시합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "WhisperX는 쓸 만합니까?",
        "answer": "단어별 시간이나 화자 구분이 필요하다면 그렇습니다. Whisper로 전사하고 단어를 정렬하며 내 GPU나 CPU에서 동작합니다. 비공개 녹음에는 설정 하나를 확인하세요. 화자 구분에 쓰는 pyannote-audio는 `PYANNOTE_METRICS_ENABLED=0`을 지정하지 않으면 사용 정보(음성 아님)를 보냅니다.",
        "bullets": [
          "실행 전에 `PYANNOTE_METRICS_ENABLED=0`을 설정하면 지표가 꺼집니다.",
          "화자 분리에는 무료 Hugging Face 토큰과 모델 약관 동의가 필요합니다.",
          "`--diarize`가 없으면 화자를 표시하지 않습니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "WhisperX란?",
        "anchor": "what-is-whisperx"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "WhisperX 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자료로 확인되는 기능",
        "anchor": "features"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "텔레메트리와 개인정보",
        "anchor": "data-and-licences"
      },
      {
        "label": "적합한 사용자와 그렇지 않은 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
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
            "text": "WhisperX는 내 장비에서 음성을 단어별 시각이 있는 글로 바꾸고 선택적으로 화자를 표시하는 무료 명령줄·Python 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 듣고 말한 내용을 단어별 시간과 함께 적으며 누가 말했는지 표시할 수 있습니다."
          }
        ],
        "items": [
          "최신 안정 버전은 3.8.6이며 프로젝트의 최신 커밋은 2026년 12월 24일입니다.",
          "pip 또는 uvx로 설치하며 Python 3.10~3.13을 지원합니다.",
          "GPU에는 CUDA 12.8이 필요하고 CPU와 Mac은 int8을 씁니다.",
          "전용 웹사이트는 없고 GitHub와 PyPI에서 배포됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 README, 패키지 정의, 라이브러리 소스를 바탕으로 합니다. PromptQuorum은 실행하거나 네트워크 트래픽을 수집하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**텔레메트리:** 화자 분리 중 지표 전송을 원치 않으면 `PYANNOTE_METRICS_ENABLED=0`을 설정하세요.",
          "**계정:** 화자 분리에는 Hugging Face 토큰과 접근 제한 모델(CC-BY-4.0) 동의가 필요합니다.",
          "**한계:** README는 화자 분리가 완벽과는 거리가 멀고 겹치는 발화에 약하다고 밝힙니다.",
          "**대안:** 버튼으로 쓰는 앱이 필요하면 아래 비교를 보세요."
        ]
      },
      "overview": {
        "id": "what-is-whisperx",
        "title": "WhisperX란?",
        "content": [
          "**WhisperX는 OpenAI의 Whisper를 바탕으로 faster-whisper 엔진, 음성 구간 검출, 강제 정렬을 결합합니다.** wav2vec2 모델 정렬로 단어마다 시각이 붙습니다.",
          "작성자는 Max Bain입니다. README에는 Recall.ai 후원 안내와 Replicate의 클라우드 데모 링크가 있으며 로컬 설치와는 별개입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[PyPI](https://pypi.org/project/whisperx/)에서 `pip install whisperx`로 설치하거나 `uvx whisperx`로 실행하세요.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "pip",
            "받는 방법": "`pip install whisperx`"
          },
          {
            "항목": "uvx",
            "받는 방법": "`uvx whisperx path/to/audio.wav`"
          },
          {
            "항목": "빠른 정렬",
            "받는 방법": "`pip install \"whisperx[fast]\"` (Numba)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "전용 사이트 없음, 저장소 참고"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/m-bain/whisperX](https://github.com/m-bain/whisperX)"
          }
        ],
        "note": "BSD-2-Clause 라이선스로 무료입니다. Whisper, 정렬, 화자 분리 모델은 따로 내려받으며 각자 라이선스가 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "WhisperX 설정 방법",
        "content": [
          "**한 번 설치하면 되고, 토큰은 화자 구분에만 필요합니다.**"
        ],
        "numberedItems": [
          "Linux나 Windows에서 GPU를 쓰려면 먼저 CUDA 12.8을 설치합니다. CPU만 쓰면 생략합니다.",
          "`pip install whisperx`로 설치하거나 `uvx whisperx`로 실행합니다.",
          "첫 파일을 처리합니다: `whisperx path/to/audio.wav`.",
          "화자 구분에는 [Hugging Face](https://huggingface.co/settings/tokens)에서 읽기 토큰을 만들고 [모델 이용 동의](https://huggingface.co/pyannote/speaker-diarization-community-1)를 수락합니다.",
          "`--diarize`와 토큰을 넣은 `--hf_token`을 추가합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**아래 수치는 프로젝트의 설명입니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "Python",
            "자료의 설명": "3.10~3.13"
          },
          {
            "항목": "GPU 메모리",
            "자료의 설명": "large-v2(beam 5) 8GB 미만"
          },
          {
            "항목": "GPU 도구",
            "자료의 설명": "Linux·Windows의 CUDA 12.8"
          },
          {
            "항목": "CPU·Mac",
            "자료의 설명": "`--compute_type int8 --device cpu`"
          },
          {
            "항목": "추가 도구",
            "자료의 설명": "ffmpeg가 필요할 수 있음"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "단계",
          "사용 모델"
        ],
        "rows": [
          {
            "단계": "전사",
            "사용 모델": "faster-whisper를 통한 small, large-v2 등 Whisper 모델"
          },
          {
            "단계": "단어 정렬",
            "사용 모델": "언어별 wav2vec2 모델"
          },
          {
            "단계": "화자 구분",
            "사용 모델": "pyannote speaker-diarization-community-1"
          }
        ],
        "note": "모델은 내 컴퓨터에 내려받으며 각각 라이선스가 있습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**단어 강조와 화자가 있는 자막:** `whisperx path/to/audio.wav --model large-v2 --diarize --highlight_words True`.",
          "**그래픽 카드가 없거나 Mac:** `whisperx path/to/audio.wav --compute_type int8 --device cpu`.",
          "**한국어 음성:** `--language ko`를 지정하고 큰 모델을 쓰세요. 정렬 모델은 Hugging Face에서 받습니다."
        ]
      },
      "features": {
        "id": "features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**아래 기능은 README에 문서화되어 있습니다.**"
        ],
        "items": [
          "**배치 전사:** 작성자는 large-v2에서 실시간의 70배라고 밝힙니다.",
          "**단어 타임스탬프:** wav2vec2 정렬을 사용하며 영어·프랑스어·독일어·스페인어·이탈리아어는 기본 모델, 그 외는 Hugging Face에서 받습니다.",
          "**화자 표시:** `--diarize`로 켜며 최소·최대 화자 수를 지정할 수 있습니다.",
          "**음성 구간 검출:** 전사 전에 수행하며 작성자는 지어낸 문장이 줄어든다고 설명합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**토큰 없이 화자 구분.** `--diarize`에는 Hugging Face 토큰과 모델 동의가 필요합니다.",
          "**GPU 메모리 부족.** README는 `--batch_size` 축소, 작은 모델, `--compute_type int8`을 권합니다.",
          "**모든 항목에 시간이 있다고 기대.** \"2014.\" 같은 표기는 시간이 없을 수 있습니다.",
          "**화자 표시를 확인 없이 사용.** README는 화자 분리가 완벽과는 거리가 멀다고 밝힙니다."
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "텔레메트리와 개인정보",
        "content": [
          "**화자 분리는 pyannote-audio를 사용하며 그 [텔레메트리 설정 파일](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml)은 지표를 켜고 otel.pyannote.ai를 가리킵니다.** [pyannote README](https://github.com/pyannote/pyannote-audio#telemetry)는 선택적이고 익명인 기능이라 하며 모델·파이프라인 이름, 파일 길이, 화자 수 등 기록 항목을 나열합니다.",
          "`PYANNOTE_METRICS_ENABLED=0`으로 끌 수 있습니다. WhisperX가 직접 이를 설정하는 곳은 찾지 못했습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자와 그렇지 않은 사용자",
        "items": [
          "**적합:** 스크립트나 연구에서 단어별 시각이나 화자 표시가 필요한 분.",
          "**먼저 확인:** 기밀 녹음을 다룬다면 변수를 설정하고 네트워크 규칙을 확인하세요.",
          "**부적합:** Python 설정 없이 데스크톱 앱을 원하는 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[faster-whisper](/ko/power-local-llm/faster-whisper-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "WhisperX의 기반 엔진, 정렬 단계 없음"
          },
          {
            "앱": "[whisper.cpp](/ko/power-local-llm/whisper-cpp-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "의존성이 적은 C/C++ Whisper"
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "실시간 전사와 화자 표시가 있는 GUI 앱"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "파일 전사용 데스크톱 앱, 모델은 별도 라이선스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GPU 없이 실행되나요?",
            "a": "네. README는 `--compute_type int8 --device cpu`를 안내하며 macOS도 같습니다. 대신 느립니다."
          },
          {
            "q": "일부 단어에 시각이 없는 이유는?",
            "a": "README에 따르면 연도나 가격처럼 정렬 모델이 모르는 문자가 있는 단어는 정렬할 수 없습니다."
          },
          {
            "q": "어떤 언어를 정렬하나요?",
            "a": "영어·프랑스어·독일어·스페인어·이탈리아어는 기본이고 나머지는 Hugging Face 모델을 씁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "WhisperX는 전사를 스크립트로 자동화하고 단어별 시각이나 화자 표시가 필요한 사람에게 실용적인 선택입니다. 토큰을 준비하고, 필요하면 지표 전송을 끄고, 화자 배정은 직접 확인하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[WhisperX README](https://github.com/m-bain/whisperX) — 설치, 사용법, 속도 주장, 한계.",
          "[PyPI의 WhisperX](https://pypi.org/project/whisperx/) — 3.8.6.",
          "[pyannote 텔레메트리 설정](https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml) — 기본값과 전송 대상.",
          "[pyannote README 텔레메트리](https://github.com/pyannote/pyannote-audio#telemetry) — 기록 내용과 끄는 방법.",
          "[화자 분리 모델 페이지](https://huggingface.co/pyannote/speaker-diarization-community-1) — 접근 조건과 라이선스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[faster-whisper 리뷰](/ko/power-local-llm/faster-whisper-review) — 기반 엔진.",
          "[whisper.cpp 리뷰](/ko/power-local-llm/whisper-cpp-review) — 가벼운 C/C++ 대안.",
          "[TranscriptionSuite 리뷰](/ko/power-local-llm/transcriptionsuite-review) — 화자 표시 앱.",
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 데스크톱 전사 앱.",
          "[로컬 Whisper 음성 인식 비교](/ko/power-local-llm/local-whisper-stt-comparison) — 로컬 음성 인식 엔진 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
