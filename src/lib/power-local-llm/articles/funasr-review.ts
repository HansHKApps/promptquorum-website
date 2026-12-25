// FunASR Review: open-source speech recognition toolkit (offline, streaming, edge)
// Sources read 2026-12-25; no hands-on testing. No pictures (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://www.funasr.com/en/",
    "nugget": {
      "angle": "model licences and server without authentication",
      "fact": "The toolkit is MIT, but pretrained weights are licensed per model, and the shipped API server has no authentication and listens on 0.0.0.0 by default.",
      "sourceUrl": "https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md",
      "readDate": "2026-12-25"
    },
    "title": "FunASR: Check Model Licences and Server Auth First",
    "seoTitle": "FunASR: Check Model Licences and Server Auth First",
    "intro": "FunASR is an open-source speech recognition toolkit in the ModelScope organization, covering file and live transcription, voice activity detection, punctuation and speaker labels. Release 1.4.30 is dated 21 December 2026. This review is based on the repository, website, security guide and licence files; PromptQuorum has not installed or tested FunASR.",
    "metaDescription": "FunASR review: local speech recognition with streaming and speaker labels. Weights carry separate licences and the API server has no built-in login.",
    "twitterDescription": "FunASR review: local speech to text with speaker labels. Check the model licence and the server default before you deploy.",
    "audience": "Developers who want to run speech recognition on their own hardware and need to know the licence and server defaults first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR review",
    "targetKeywords": [
      "FunASR review",
      "FunASR install",
      "FunASR speech recognition",
      "SenseVoice local",
      "FunASR OpenAI API",
      "FunASR speaker diarization"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR is a speech recognition toolkit you run on your own computer or server.** **Its code is MIT-licensed, but the model weights have their own licences, and the bundled API server has no authentication.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can FunASR run without a GPU?",
        "answer": "Yes. The README shows a CPU recipe with SenseVoiceSmall and prebuilt llama.cpp binaries for CPU and edge devices. Some larger models target NVIDIA GPUs.",
        "bullets": [
          "Install with pip after PyTorch and torchaudio.",
          "An OpenAI-compatible server is included.",
          "Speaker labels are anonymous numbers within one recording.",
          "Models are downloaded on first use."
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
        "label": "Before You Install FunASR",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is FunASR?",
        "anchor": "what-is-funasr"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "FunASR is a Python toolkit and runtime set for transcribing audio locally with a choice of models."
          },
          {
            "type": "plain-terms",
            "text": "You install it, pick a model, and it turns recordings or a live stream into text on your machine."
          }
        ],
        "items": [
          "Latest release: 1.4.30, dated 21 December 2026, last commit on 23 December 2026, so no stale-project warning applies.",
          "Price: free; toolkit source under MIT.",
          "Models: SenseVoiceSmall (five languages), Fun-ASR-Nano, the 31-language MLT-Nano and a streaming Paraformer for Chinese and English.",
          "Speakers: the pipeline with CAM++ gives anonymous indices, not identities.",
          "Platforms: the website lists Linux, macOS and Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on project sources read on 25 December 2026. PromptQuorum has not installed or tested FunASR."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install FunASR",
        "content": "**Read the licence of the model you plan to use, and keep the server on your own machine.**",
        "items": [
          "Not said up front: the MIT licence covers the toolkit code; each model card states its own licence. SenseVoiceSmall uses the [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE), which requires attribution and model names and says its licences are forfeited by unjustified denigration or smearing of the software.",
          "Known limit: support in one model does not mean support in every serving backend, per the README.",
          "Be careful: per the [security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md), the example server and `funasr-server` have no gateway authentication or upload size limit and listen on 0.0.0.0 by default.",
          "Alternatives: [faster-whisper](/power-local-llm/faster-whisper-review), [WhisperX](/power-local-llm/whisperx-review) or [SpeechBrain](/power-local-llm/speechbrain-review).",
          "What this page adds: licence split and server defaults next to the install steps."
        ],
        "note": "This page is not legal advice; have the model licence checked for commercial use."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "What Is FunASR?",
        "content": [
          "**FunASR is a toolkit where you choose the task, the model and the runtime separately.** The README lists file transcription, chunked live transcription, emotion and audio-event tags, and speaker-aware pipelines.",
          "It is published at [modelscope/FunASR](https://github.com/modelscope/FunASR). The Model License names Alibaba Group as copyright holder."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Installation goes through pip, or through prebuilt llama.cpp binaries.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Python package",
            "How to get it": "`python -m pip install torch torchaudio` then `python -m pip install funasr`, see [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "Option": "CPU and edge binaries",
            "How to get it": "[GitHub releases](https://github.com/modelscope/FunASR/releases) with Linux, macOS and Windows archives"
          },
          {
            "Option": "Container",
            "How to get it": "A Docker streaming image is listed in the README"
          },
          {
            "Option": "Website",
            "How to get it": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/modelscope/FunASR)"
          }
        ],
        "note": "These are terminal tools; no desktop installer is listed."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Requirements vary with the model and runtime.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Python",
            "What the sources say": "3.8 or later per the README"
          },
          {
            "Item": "Libraries",
            "What the sources say": "PyTorch and torchaudio first; CUDA wheels for NVIDIA GPUs"
          },
          {
            "Item": "Hardware",
            "What the sources say": "CPU is enough for the SenseVoiceSmall example"
          },
          {
            "Item": "Server",
            "What the sources say": "Python 3.11 in the documented CPU service recipe"
          }
        ],
        "note": "The sources read give no single RAM or VRAM floor."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The points below come from the repository and were not tested.**"
        ],
        "items": [
          "**Command line.** Transcripts as text, JSON or SRT subtitles, with batch processing.",
          "**Live audio.** A streaming checkpoint processes chunks with a session cache.",
          "**API.** An OpenAI-compatible transcription endpoint and an MCP server example.",
          "**Speed-up.** vLLM for batch processing of Fun-ASR-Nano.",
          "**Training.** Guides for training and fine-tuning are included."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Audio is processed by the models you load on your own hardware.** The toolkit downloads model weights from hubs such as ModelScope or Hugging Face.",
          "The code calls PyPI to check for a newer version unless `disable_update` is set. The shipped server needs a reverse proxy with TLS and authentication before others reach it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No privacy policy was found on funasr.com. These points come from the repository; network traffic was not captured."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers building transcription services** who can run Python.",
          "**Teams that need Chinese or multilingual speech recognition** on their own servers.",
          "**Edge device users** who want a binary without Python."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** Project benchmarks were not reproduced.",
          "**Network behaviour.** No traffic capture was made.",
          "**Model licence interpretation.** The licence text leaves the governing law as an unfilled placeholder; get advice before commercial use."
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
            "App": "[faster-whisper](/power-local-llm/faster-whisper-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Whisper inference with CTranslate2"
          },
          {
            "App": "[WhisperX](/power-local-llm/whisperx-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / BSD-2-Clause",
            "Key difference": "Word timestamps and speaker labels for Whisper"
          },
          {
            "App": "[SpeechBrain](/power-local-llm/speechbrain-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "PyTorch toolkit for speech tasks and training"
          }
        ],
        "note": "None of these was tested against FunASR."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does FunASR cover?",
            "a": "It depends on the checkpoint: SenseVoiceSmall covers Chinese, English, Japanese, Korean and Cantonese, while MLT-Nano covers 31 languages."
          },
          {
            "q": "Can FunASR identify speakers by name?",
            "a": "No. The README says speaker indices are local to one recording and are not known-person identities."
          },
          {
            "q": "Is there a graphical app?",
            "a": "The sources read describe Python, command line, server and binaries; FunClip, a related tool, is linked on the website."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "FunASR suits developers who want local transcription with a wide choice of models and runtimes. Check the licence on the model card and place authentication in front of the server. PromptQuorum ran no tests."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — read on 25 December 2026",
          "[FunASR README](https://github.com/modelscope/FunASR) — read on 25 December 2026",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — read on 25 December 2026",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — read on 25 December 2026",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — read on 25 December 2026",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — read on 25 December 2026",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — read on 25 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[faster-whisper Review](/power-local-llm/faster-whisper-review) — Whisper inference with CTranslate2",
          "[WhisperX Review](/power-local-llm/whisperx-review) — Word timestamps and speaker labels for Whisper",
          "[SpeechBrain Review](/power-local-llm/speechbrain-review) — PyTorch toolkit for speech tasks and training",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "FunASR: Check Model Licences and Server Auth First",
      "description": "FunASR review: local speech recognition with streaming and speaker labels. Weights carry separate licences and the API server has no built-in login.",
      "url": "https://www.promptquorum.com/power-local-llm/funasr-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who want to run speech recognition on their own hardware and need to know the licence and server defaults first."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "FunASR"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "Speaker diarization"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted API"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/funasr-review"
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
          "name": "FunASR Review",
          "item": "https://www.promptquorum.com/power-local-llm/funasr-review"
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
    "title": "FunASR: Modelllizenzen und Server-Login vorab prüfen",
    "seoTitle": "FunASR: Modelllizenzen und Server-Login vorab prüfen",
    "intro": "FunASR ist ein Open-Source-Toolkit für Spracherkennung in der ModelScope-Organisation: Datei- und Live-Transkription, Sprachaktivitätserkennung, Zeichensetzung und Sprecherlabels. Version 1.4.30 ist vom 21. Dezember 2026. Grundlage sind Repository, Website, Sicherheitsleitfaden und Lizenzdateien; PromptQuorum hat FunASR nicht installiert oder getestet.",
    "metaDescription": "FunASR-Rezension: lokale Spracherkennung mit Streaming und Sprecherlabels. Modellgewichte sind eigens lizenziert, der API-Server hat keinen Login.",
    "twitterDescription": "FunASR-Rezension: lokale Spracherkennung mit Sprecherlabels. Modelllizenz und Server-Standard vor dem Einsatz prüfen.",
    "audience": "Entwickler, die Spracherkennung auf eigener Hardware betreiben wollen und zuerst Lizenz und Server-Voreinstellungen kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR Rezension",
    "targetKeywords": [
      "FunASR Rezension",
      "FunASR installieren",
      "FunASR Spracherkennung",
      "SenseVoice lokal",
      "FunASR OpenAI API",
      "FunASR Sprechererkennung"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR ist ein Spracherkennungs-Toolkit für Ihren eigenen Rechner oder Server.** **Der Code steht unter MIT, die Modellgewichte haben eigene Lizenzen, und der mitgelieferte API-Server hat keine Authentifizierung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft FunASR ohne GPU?",
        "answer": "Ja. Das README zeigt ein CPU-Rezept mit SenseVoiceSmall und fertige llama.cpp-Binärdateien für CPU und Edge-Geräte. Manche größeren Modelle zielen auf NVIDIA-GPUs.",
        "bullets": [
          "Installation per pip nach PyTorch und torchaudio.",
          "Ein OpenAI-kompatibler Server ist enthalten.",
          "Sprecherlabels sind anonyme Nummern innerhalb einer Aufnahme.",
          "Modelle werden beim ersten Einsatz geladen."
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
        "label": "Bevor Sie FunASR installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist FunASR?",
        "anchor": "what-is-funasr"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "FunASR ist ein Python-Toolkit mit Laufzeitoptionen, um Audio lokal mit wählbaren Modellen zu transkribieren."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es, wählen ein Modell, und es wandelt Aufnahmen oder einen Live-Stream auf Ihrem Gerät in Text um."
          }
        ],
        "items": [
          "Neueste Version 1.4.30 vom 21. Dezember 2026, letzter Commit am 23. Dezember 2026, daher keine Warnung zu veralteten Projekten.",
          "Preis: kostenlos; der Toolkit-Code steht unter MIT.",
          "Modelle: SenseVoiceSmall (fünf Sprachen), Fun-ASR-Nano, das MLT-Nano mit 31 Sprachen und ein Streaming-Paraformer für Chinesisch und Englisch.",
          "Sprecher: Die Pipeline mit CAM++ liefert anonyme Nummern, keine Identitäten.",
          "Plattformen: Die Website nennt Linux, macOS und Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Projektquellen, gelesen am 25. Dezember 2026. PromptQuorum hat FunASR nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie FunASR installieren",
        "content": "**Lesen Sie die Lizenz Ihres Modells und halten Sie den Server auf dem eigenen Rechner.**",
        "items": [
          "Nicht vorab gesagt: Die MIT-Lizenz deckt den Toolkit-Code; jede Modellkarte nennt ihre eigene Lizenz. SenseVoiceSmall nutzt die [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE); sie verlangt Quellenangabe und Modellnamen und erklärt, dass Lizenzen bei ungerechtfertigter Herabsetzung oder Verunglimpfung der Software entfallen.",
          "Bekannte Grenze: Laut README bedeutet Unterstützung in einem Modell nicht Unterstützung in jedem Serving-Backend.",
          "Vorsicht: Laut [Sicherheitsleitfaden](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) haben Beispielserver und `funasr-server` weder Gateway-Authentifizierung noch Upload-Limit und lauschen standardmäßig auf 0.0.0.0.",
          "Alternativen: [faster-whisper](/de/power-local-llm/faster-whisper-review), [WhisperX](/de/power-local-llm/whisperx-review) oder [SpeechBrain](/de/power-local-llm/speechbrain-review).",
          "Was diese Seite ergänzt: Lizenztrennung und Server-Voreinstellungen neben der Installation."
        ],
        "note": "Diese Seite ist keine Rechtsberatung; lassen Sie die Modelllizenz bei kommerzieller Nutzung prüfen."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "Was ist FunASR?",
        "content": [
          "**Bei FunASR wählen Sie Aufgabe, Modell und Laufzeit getrennt.** Das README nennt Dateitranskription, stückweise Live-Transkription, Tags für Emotionen und Audioereignisse sowie Pipelines mit Sprecherlabels.",
          "Veröffentlicht unter [modelscope/FunASR](https://github.com/modelscope/FunASR). Die Model License nennt die Alibaba Group als Rechteinhaberin."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Installiert wird per pip oder mit fertigen llama.cpp-Binärdateien.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Python-Paket",
            "So erhalten Sie es": "`python -m pip install torch torchaudio`, dann `python -m pip install funasr`, siehe [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "Option": "CPU- und Edge-Binärdateien",
            "So erhalten Sie es": "[GitHub-Releases](https://github.com/modelscope/FunASR/releases) mit Archiven für Linux, macOS und Windows"
          },
          {
            "Option": "Container",
            "So erhalten Sie es": "Das README nennt ein Docker-Streaming-Image"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/modelscope/FunASR)"
          }
        ],
        "note": "Es handelt sich um Terminal-Werkzeuge; ein Desktop-Installer ist nicht aufgeführt."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Anforderungen hängen von Modell und Laufzeit ab.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Python",
            "Was die Quellen sagen": "laut README 3.8 oder neuer"
          },
          {
            "Punkt": "Bibliotheken",
            "Was die Quellen sagen": "zuerst PyTorch und torchaudio; CUDA-Wheels für NVIDIA-GPUs"
          },
          {
            "Punkt": "Hardware",
            "Was die Quellen sagen": "Für das SenseVoiceSmall-Beispiel reicht die CPU"
          },
          {
            "Punkt": "Server",
            "Was die Quellen sagen": "Python 3.11 im dokumentierten CPU-Dienst"
          }
        ],
        "note": "Die gelesenen Quellen nennen keine einheitliche RAM- oder VRAM-Untergrenze."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "content": [
          "**Die folgenden Punkte stammen aus dem Repository und wurden nicht getestet.**"
        ],
        "items": [
          "**Kommandozeile.** Ausgabe als Text, JSON oder SRT-Untertitel, auch als Stapel.",
          "**Live-Audio.** Ein Streaming-Checkpoint verarbeitet Blöcke mit Sitzungs-Cache.",
          "**API.** Ein OpenAI-kompatibler Transkriptions-Endpunkt und ein MCP-Server-Beispiel.",
          "**Beschleunigung.** vLLM für die Stapelverarbeitung mit Fun-ASR-Nano.",
          "**Training.** Anleitungen zum Training und Fine-Tuning sind enthalten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Audio wird von den Modellen auf Ihrer Hardware verarbeitet.** Das Toolkit lädt Gewichte von Hubs wie ModelScope oder Hugging Face.",
          "Der Code fragt bei PyPI nach einer neueren Version, sofern `disable_update` nicht gesetzt ist. Vor Fremdzugriff braucht der Server einen Reverse-Proxy mit TLS und Authentifizierung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Auf funasr.com wurde keine Datenschutzerklärung gefunden. Die Angaben stammen aus dem Repository; der Netzwerkverkehr wurde nicht mitgeschnitten."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler von Transkriptionsdiensten** mit Python-Erfahrung.",
          "**Teams mit chinesischer oder mehrsprachiger Spracherkennung** auf eigenen Servern.",
          "**Edge-Nutzer,** die eine Binärdatei ohne Python wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** Die Benchmarks des Projekts wurden nicht nachgestellt.",
          "**Netzwerkverhalten.** Es gab keinen Mitschnitt.",
          "**Auslegung der Modelllizenz.** Im Lizenztext ist das anwendbare Recht ein unausgefüllter Platzhalter; vor kommerzieller Nutzung Rat einholen."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[faster-whisper](/de/power-local-llm/faster-whisper-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Whisper-Inferenz mit CTranslate2"
          },
          {
            "App": "[WhisperX](/de/power-local-llm/whisperx-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / BSD-2-Clause",
            "Wesentlicher Unterschied": "Wort-Zeitstempel und Sprecherlabels für Whisper"
          },
          {
            "App": "[SpeechBrain](/de/power-local-llm/speechbrain-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "PyTorch-Toolkit für Sprachaufgaben und Training"
          }
        ],
        "note": "Keines davon wurde gegen FunASR getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen deckt FunASR ab?",
            "a": "Das hängt vom Checkpoint ab: SenseVoiceSmall kann Chinesisch, Englisch, Japanisch, Koreanisch und Kantonesisch, MLT-Nano 31 Sprachen."
          },
          {
            "q": "Erkennt FunASR Sprecher namentlich?",
            "a": "Nein. Laut README gelten die Sprechernummern nur innerhalb einer Aufnahme und sind keine Personenidentitäten."
          },
          {
            "q": "Gibt es eine grafische App?",
            "a": "Die gelesenen Quellen beschreiben Python, Kommandozeile, Server und Binärdateien; die Website verlinkt das verwandte Werkzeug FunClip."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "FunASR passt zu Entwicklern, die lokal transkribieren und zwischen vielen Modellen und Laufzeiten wählen wollen. Prüfen Sie die Lizenz auf der Modellkarte und setzen Sie Authentifizierung vor den Server. PromptQuorum hat nichts getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — gelesen am 25. Dezember 2026",
          "[FunASR README](https://github.com/modelscope/FunASR) — gelesen am 25. Dezember 2026",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — gelesen am 25. Dezember 2026",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — gelesen am 25. Dezember 2026",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — gelesen am 25. Dezember 2026",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — gelesen am 25. Dezember 2026",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — gelesen am 25. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[faster-whisper Rezension](/de/power-local-llm/faster-whisper-review) — Whisper-Inferenz mit CTranslate2",
          "[WhisperX Rezension](/de/power-local-llm/whisperx-review) — Wort-Zeitstempel und Sprecherlabels für Whisper",
          "[SpeechBrain Rezension](/de/power-local-llm/speechbrain-review) — PyTorch-Toolkit für Sprachaufgaben und Training",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "title": "FunASR: revisa licencias y acceso al servidor",
    "seoTitle": "FunASR: revisa las licencias y el acceso al servidor",
    "intro": "FunASR es un kit de reconocimiento de voz de código abierto de la organización ModelScope: transcripción de archivos y en directo, detección de voz, puntuación y etiquetas de hablantes. La versión 1.4.30 es del 21 de diciembre de 2026. Se basa en el repositorio, la web, la guía de seguridad y las licencias; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Análisis de FunASR: voz a texto local con directo y hablantes. Los pesos tienen licencias propias y el servidor de API no trae autenticación.",
    "twitterDescription": "FunASR: transcripción local con etiquetas de hablantes. Revisa la licencia del modelo y la configuración del servidor antes de desplegar.",
    "audience": "Desarrolladores que quieren reconocimiento de voz en su propio hardware y necesitan conocer antes licencias y valores del servidor.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR análisis",
    "targetKeywords": [
      "FunASR análisis",
      "instalar FunASR",
      "reconocimiento de voz local",
      "SenseVoice local",
      "FunASR API OpenAI",
      "FunASR diarización"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR es un kit de reconocimiento de voz que ejecutas en tu ordenador o servidor.** **El código es MIT, los pesos tienen sus propias licencias y el servidor de API incluido no tiene autenticación.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona FunASR sin GPU?",
        "answer": "Sí. El README muestra una receta en CPU con SenseVoiceSmall y binarios llama.cpp para CPU y dispositivos edge. Algunos modelos grandes están pensados para GPU NVIDIA.",
        "bullets": [
          "Se instala con pip tras PyTorch y torchaudio.",
          "Incluye un servidor compatible con OpenAI.",
          "Las etiquetas de hablante son números anónimos dentro de cada grabación.",
          "Los modelos se descargan en el primer uso."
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
        "label": "Antes de instalar FunASR",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es FunASR?",
        "anchor": "what-is-funasr"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "FunASR es un kit de Python para transcribir audio en local con varios modelos a elegir."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas, eliges un modelo y convierte grabaciones o audio en directo en texto en tu equipo."
          }
        ],
        "items": [
          "Última versión 1.4.30, del 21 de diciembre de 2026, último cambio el 23 de diciembre de 2026, así que no hay aviso de proyecto parado.",
          "Precio: gratis; el código del kit es MIT.",
          "Modelos: SenseVoiceSmall (cinco idiomas), Fun-ASR-Nano, MLT-Nano de 31 idiomas y un Paraformer en directo para chino e inglés.",
          "Hablantes: la cadena con CAM++ da índices anónimos, no identidades.",
          "Plataformas: la web indica Linux, macOS y Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes del proyecto consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado FunASR."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar FunASR",
        "content": "**Lee la licencia del modelo que uses y deja el servidor en tu propio equipo.**",
        "items": [
          "No se dice de entrada: MIT cubre el código del kit; cada ficha de modelo indica su licencia. SenseVoiceSmall usa la [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE), que exige atribución y nombres de modelo y dice que las licencias se pierden por denigración o difamación injustificada del software.",
          "Límite conocido: según el README, que un modelo admita algo no implica que lo admita cada backend.",
          "Precaución: según la [guía de seguridad](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md), el servidor de ejemplo y `funasr-server` no tienen autenticación ni límite de subida y escuchan en 0.0.0.0 por defecto.",
          "Alternativas: [faster-whisper](/es/power-local-llm/faster-whisper-review), [WhisperX](/es/power-local-llm/whisperx-review) o [SpeechBrain](/es/power-local-llm/speechbrain-review).",
          "Lo que añade esta página: licencias y valores por defecto del servidor junto a la instalación."
        ],
        "note": "Esta página no es asesoramiento legal; consulta la licencia del modelo para uso comercial."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "¿Qué es FunASR?",
        "content": [
          "**En FunASR eliges por separado la tarea, el modelo y el entorno de ejecución.** El README cita transcripción de archivos, en directo por bloques, etiquetas de emoción y eventos de audio y cadenas con hablantes.",
          "Se publica en [modelscope/FunASR](https://github.com/modelscope/FunASR). La Model License nombra a Alibaba Group como titular de los derechos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Se instala con pip o con binarios llama.cpp ya compilados.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Paquete Python",
            "Cómo obtenerlo": "`python -m pip install torch torchaudio` y luego `python -m pip install funasr`, ver [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "Opción": "Binarios CPU y edge",
            "Cómo obtenerlo": "[Versiones en GitHub](https://github.com/modelscope/FunASR/releases) con archivos para Linux, macOS y Windows"
          },
          {
            "Opción": "Contenedor",
            "Cómo obtenerlo": "El README cita una imagen Docker para streaming"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/modelscope/FunASR)"
          }
        ],
        "note": "Son herramientas de terminal; no figura un instalador de escritorio."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Los requisitos dependen del modelo y del entorno.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Python",
            "Qué dicen las fuentes": "3.8 o posterior según el README"
          },
          {
            "Aspecto": "Bibliotecas",
            "Qué dicen las fuentes": "primero PyTorch y torchaudio; ruedas CUDA para GPU NVIDIA"
          },
          {
            "Aspecto": "Hardware",
            "Qué dicen las fuentes": "Para el ejemplo de SenseVoiceSmall basta la CPU"
          },
          {
            "Aspecto": "Servidor",
            "Qué dicen las fuentes": "Python 3.11 en la receta de servicio en CPU"
          }
        ],
        "note": "Las fuentes consultadas no fijan un mínimo único de RAM o VRAM."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Lo siguiente sale del repositorio y no se ha probado.**"
        ],
        "items": [
          "**Línea de comandos.** Texto, JSON o subtítulos SRT, también por lotes.",
          "**Audio en directo.** Un modelo en streaming procesa bloques con caché de sesión.",
          "**API.** Endpoint de transcripción compatible con OpenAI y ejemplo de servidor MCP.",
          "**Aceleración.** vLLM para procesar lotes con Fun-ASR-Nano.",
          "**Entrenamiento.** Hay guías de entrenamiento y ajuste fino."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El audio lo procesan los modelos en tu hardware.** El kit descarga pesos de repositorios como ModelScope o Hugging Face.",
          "El código consulta PyPI por si hay versión nueva salvo que se use `disable_update`. Antes de abrir el servidor a otros, hace falta un proxy inverso con TLS y autenticación."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No se encontró política de privacidad en funasr.com. Los datos salen del repositorio; no se capturó el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores de servicios de transcripción** que manejan Python.",
          "**Equipos que necesitan voz en chino o multilingüe** en servidores propios.",
          "**Usuarios edge** que quieren un binario sin Python."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** No se reprodujeron las pruebas del proyecto.",
          "**Comportamiento de red.** No hubo captura de tráfico.",
          "**Interpretación de la licencia.** En el texto, la ley aplicable es un campo sin rellenar; pide asesoramiento antes de uso comercial."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[faster-whisper](/es/power-local-llm/faster-whisper-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Inferencia de Whisper con CTranslate2"
          },
          {
            "Aplicación": "[WhisperX](/es/power-local-llm/whisperx-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / BSD-2-Clause",
            "Diferencia principal": "Marcas por palabra y hablantes para Whisper"
          },
          {
            "Aplicación": "[SpeechBrain](/es/power-local-llm/speechbrain-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Kit PyTorch para tareas de voz y entrenamiento"
          }
        ],
        "note": "Ninguno se ha probado frente a FunASR."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas cubre FunASR?",
            "a": "Depende del modelo: SenseVoiceSmall cubre chino, inglés, japonés, coreano y cantonés, y MLT-Nano 31 idiomas."
          },
          {
            "q": "¿Identifica a los hablantes por nombre?",
            "a": "No. Según el README, los índices son locales a cada grabación y no identifican personas."
          },
          {
            "q": "¿Tiene una aplicación gráfica?",
            "a": "Las fuentes describen Python, línea de comandos, servidor y binarios; la web enlaza la herramienta relacionada FunClip."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "FunASR encaja con quien desarrolla transcripción local y quiere elegir entre muchos modelos y entornos. Revisa la licencia de la ficha del modelo y pon autenticación delante del servidor. PromptQuorum no ha hecho pruebas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — consultado el 25 de diciembre de 2026",
          "[FunASR README](https://github.com/modelscope/FunASR) — consultado el 25 de diciembre de 2026",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — consultado el 25 de diciembre de 2026",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — consultado el 25 de diciembre de 2026",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — consultado el 25 de diciembre de 2026",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — consultado el 25 de diciembre de 2026",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — consultado el 25 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[faster-whisper Análisis](/es/power-local-llm/faster-whisper-review) — Inferencia de Whisper con CTranslate2",
          "[WhisperX Análisis](/es/power-local-llm/whisperx-review) — Marcas por palabra y hablantes para Whisper",
          "[SpeechBrain Análisis](/es/power-local-llm/speechbrain-review) — Kit PyTorch para tareas de voz y entrenamiento",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "FunASR : vérifiez licences et accès au serveur",
    "seoTitle": "FunASR : vérifiez les licences et l’accès au serveur",
    "intro": "FunASR est une boîte à outils open source de reconnaissance vocale de l’organisation ModelScope : fichiers et direct, détection de la voix, ponctuation et étiquettes de locuteurs. La version 1.4.30 date du 21 décembre 2026. Cette analyse repose sur le dépôt, le site, le guide de sécurité et les licences ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "FunASR : transcription locale en direct avec locuteurs. Les poids ont leurs propres licences et le serveur d’API n’a pas d’authentification.",
    "twitterDescription": "FunASR : transcription locale avec locuteurs. Vérifiez la licence du modèle et les réglages du serveur avant de déployer.",
    "audience": "Développeurs voulant la reconnaissance vocale sur leur matériel, qui doivent d’abord connaître licences et réglages par défaut.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR avis",
    "targetKeywords": [
      "FunASR avis",
      "installer FunASR",
      "reconnaissance vocale locale",
      "SenseVoice local",
      "FunASR API OpenAI",
      "FunASR diarisation"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR est une boîte à outils de reconnaissance vocale qui tourne sur votre ordinateur ou serveur.** **Le code est sous MIT, les poids ont leurs propres licences et le serveur d’API fourni n’a pas d’authentification.**",
    "quickAnswerTop": {
      "fr": {
        "question": "FunASR fonctionne-t-il sans GPU ?",
        "answer": "Oui. Le README propose une recette CPU avec SenseVoiceSmall et des binaires llama.cpp pour CPU et appareils embarqués. Certains grands modèles visent les GPU NVIDIA.",
        "bullets": [
          "Installation par pip après PyTorch et torchaudio.",
          "Un serveur compatible OpenAI est inclus.",
          "Les locuteurs sont des numéros anonymes propres à un enregistrement.",
          "Les modèles sont téléchargés à la première utilisation."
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
        "label": "Avant d’installer FunASR",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que FunASR ?",
        "anchor": "what-is-funasr"
      },
      {
        "label": "Se procurer le logiciel",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "FunASR est une boîte à outils Python pour transcrire de l’audio en local avec des modèles au choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, choisissez un modèle, et il transforme enregistrements ou direct en texte sur votre machine."
          }
        ],
        "items": [
          "Dernière version 1.4.30 du 21 décembre 2026, dernier commit le 23 décembre 2026 : pas d’avertissement de projet à l’arrêt.",
          "Prix : gratuit ; le code de la boîte à outils est sous MIT.",
          "Modèles : SenseVoiceSmall (cinq langues), Fun-ASR-Nano, MLT-Nano à 31 langues et un Paraformer en direct pour le chinois et l’anglais.",
          "Locuteurs : la chaîne avec CAM++ donne des indices anonymes, pas des identités.",
          "Plateformes : le site indique Linux, macOS et Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources du projet consultées le 25 décembre 2026. PromptQuorum n’a pas installé ni testé FunASR."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer FunASR",
        "content": "**Lisez la licence du modèle choisi et gardez le serveur sur votre machine.**",
        "items": [
          "Pas dit d’emblée : la licence MIT couvre le code ; chaque fiche de modèle indique la sienne. SenseVoiceSmall utilise la [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE), qui impose l’attribution et les noms de modèles et prévoit la perte des licences en cas de dénigrement ou diffamation injustifiés du logiciel.",
          "Limite connue : selon le README, la prise en charge par un modèle ne vaut pas pour tous les backends.",
          "Attention : d’après le [guide de sécurité](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md), le serveur d’exemple et `funasr-server` n’ont ni authentification ni limite d’envoi et écoutent sur 0.0.0.0 par défaut.",
          "Alternatives : [faster-whisper](/fr/power-local-llm/faster-whisper-review), [WhisperX](/fr/power-local-llm/whisperx-review) ou [SpeechBrain](/fr/power-local-llm/speechbrain-review).",
          "Ce que cette page ajoute : licences et réglages du serveur à côté de l’installation."
        ],
        "note": "Cette page n’est pas un avis juridique ; faites vérifier la licence du modèle pour un usage commercial."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "Qu’est-ce que FunASR ?",
        "content": [
          "**Avec FunASR, tâche, modèle et moteur se choisissent séparément.** Le README cite la transcription de fichiers, le direct par blocs, des étiquettes d’émotion et d’événements sonores et des chaînes avec locuteurs.",
          "Publié sur [modelscope/FunASR](https://github.com/modelscope/FunASR). La Model License désigne Alibaba Group comme titulaire des droits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer le logiciel",
        "content": [
          "**L’installation passe par pip ou par des binaires llama.cpp prêts à l’emploi.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Paquet Python",
            "Comment l’obtenir": "`python -m pip install torch torchaudio` puis `python -m pip install funasr`, voir [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "Option": "Binaires CPU et embarqués",
            "Comment l’obtenir": "[Versions GitHub](https://github.com/modelscope/FunASR/releases) avec archives Linux, macOS et Windows"
          },
          {
            "Option": "Conteneur",
            "Comment l’obtenir": "Le README cite une image Docker de streaming"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/modelscope/FunASR)"
          }
        ],
        "note": "Ce sont des outils en terminal ; aucun installateur de bureau n’est indiqué."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les prérequis dépendent du modèle et du moteur.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.8 ou plus selon le README"
          },
          {
            "Élément": "Bibliothèques",
            "Ce que disent les sources": "d’abord PyTorch et torchaudio ; paquets CUDA pour les GPU NVIDIA"
          },
          {
            "Élément": "Matériel",
            "Ce que disent les sources": "Le CPU suffit pour l’exemple SenseVoiceSmall"
          },
          {
            "Élément": "Serveur",
            "Ce que disent les sources": "Python 3.11 dans la recette de service CPU"
          }
        ],
        "note": "Les sources lues ne donnent pas de minimum unique de RAM ou de VRAM."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du dépôt et n’ont pas été testés.**"
        ],
        "items": [
          "**Ligne de commande.** Texte, JSON ou sous-titres SRT, en lot également.",
          "**Audio en direct.** Un modèle en streaming traite des blocs avec cache de session.",
          "**API.** Point d’accès de transcription compatible OpenAI et exemple de serveur MCP.",
          "**Accélération.** vLLM pour les lots avec Fun-ASR-Nano.",
          "**Entraînement.** Des guides d’entraînement et d’ajustement sont fournis."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’audio est traité par les modèles sur votre matériel.** Les poids sont téléchargés depuis des hubs tels que ModelScope ou Hugging Face.",
          "Le code interroge PyPI pour une nouvelle version sauf si `disable_update` est activé. Avant d’ouvrir le serveur à d’autres, placez un proxy inverse avec TLS et authentification."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Aucune politique de confidentialité trouvée sur funasr.com. Ces informations viennent du dépôt ; aucun trafic n’a été capturé."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Développeurs de services de transcription** à l’aise avec Python.",
          "**Équipes ayant besoin de reconnaissance chinoise ou multilingue** sur leurs serveurs.",
          "**Utilisateurs embarqués** voulant un binaire sans Python."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** Les benchmarks du projet n’ont pas été reproduits.",
          "**Comportement réseau.** Aucune capture n’a été faite.",
          "**Interprétation de la licence.** Dans le texte, le droit applicable est un champ non renseigné ; demandez conseil avant usage commercial."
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
            "Application": "[faster-whisper](/fr/power-local-llm/faster-whisper-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Inférence Whisper avec CTranslate2"
          },
          {
            "Application": "[WhisperX](/fr/power-local-llm/whisperx-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / BSD-2-Clause",
            "Différence principale": "Horodatage des mots et locuteurs pour Whisper"
          },
          {
            "Application": "[SpeechBrain](/fr/power-local-llm/speechbrain-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Boîte à outils PyTorch pour la voix et l’entraînement"
          }
        ],
        "note": "Aucun n’a été testé face à FunASR."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues FunASR couvre-t-il ?",
            "a": "Cela dépend du modèle : SenseVoiceSmall gère chinois, anglais, japonais, coréen et cantonais, MLT-Nano 31 langues."
          },
          {
            "q": "Identifie-t-il les locuteurs par leur nom ?",
            "a": "Non. Selon le README, les numéros sont propres à un enregistrement et ne sont pas des identités."
          },
          {
            "q": "Existe-t-il une application graphique ?",
            "a": "Les sources décrivent Python, ligne de commande, serveur et binaires ; le site renvoie vers l’outil voisin FunClip."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "FunASR convient aux développeurs qui veulent transcrire en local avec un large choix de modèles et de moteurs. Vérifiez la licence de la fiche modèle et mettez une authentification devant le serveur. PromptQuorum n’a rien testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — consulté le 25 décembre 2026",
          "[FunASR README](https://github.com/modelscope/FunASR) — consulté le 25 décembre 2026",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — consulté le 25 décembre 2026",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — consulté le 25 décembre 2026",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — consulté le 25 décembre 2026",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — consulté le 25 décembre 2026",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — consulté le 25 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[faster-whisper Test et analyse](/fr/power-local-llm/faster-whisper-review) — Inférence Whisper avec CTranslate2",
          "[WhisperX Test et analyse](/fr/power-local-llm/whisperx-review) — Horodatage des mots et locuteurs pour Whisper",
          "[SpeechBrain Test et analyse](/fr/power-local-llm/speechbrain-review) — Boîte à outils PyTorch pour la voix et l’entraînement",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "FunASR：モデルのライセンスとサーバー認証を確認",
    "seoTitle": "FunASR：モデルのライセンスとサーバー認証を確認",
    "intro": "FunASRはModelScope組織が公開するオープンソースの音声認識ツールキットです。ファイルと生音声の文字起こし、発話区間検出、句読点、話者ラベルに対応します。バージョン1.4.30は2026年12月21日付です。本稿はリポジトリ、公式サイト、セキュリティ指針、ライセンス文書に基づき、PromptQuorumは検証していません。",
    "metaDescription": "FunASRレビュー：ストリーミングと話者ラベル対応のローカル音声認識。重みは別ライセンスで、APIサーバーに認証機能はありません。導入前の確認点です。",
    "twitterDescription": "FunASRレビュー：話者ラベル付きのローカル文字起こし。導入前にモデルのライセンスとサーバーの初期設定を確認。",
    "audience": "自分の機器で音声認識を動かしたく、先にライセンスとサーバーの初期値を知りたい開発者です。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR レビュー",
    "targetKeywords": [
      "FunASR レビュー",
      "FunASR インストール",
      "FunASR 音声認識",
      "SenseVoice ローカル",
      "FunASR OpenAI API",
      "FunASR 話者分離"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASRは手元のPCやサーバーで動かす音声認識ツールキットです。** **コードはMITですが重みは個別ライセンスで、同梱のAPIサーバーには認証がありません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "GPUなしでもFunASRは動きますか？",
        "answer": "動きます。READMEにはSenseVoiceSmallのCPU手順と、CPUや組み込み向けのllama.cppバイナリがあります。大きなモデルの一部はNVIDIA GPU向けです。",
        "bullets": [
          "PyTorchとtorchaudioの後にpipで導入します。",
          "OpenAI互換サーバーを同梱します。",
          "話者ラベルは録音内の匿名番号です。",
          "モデルは初回利用時にダウンロードされます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "FunASRをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "FunASRとは",
        "anchor": "what-is-funasr"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "資料で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "FunASRは複数のモデルを選んで音声をローカルで文字起こしするPythonツールキットです。"
          },
          {
            "type": "plain-terms",
            "text": "導入してモデルを選ぶと、録音や生音声を自分の端末でテキストに変換します。"
          }
        ],
        "items": [
          "最新版は2026年12月21日の1.4.30で、最終コミットは2026年12月23日で、放置警告はありません。",
          "価格は無料で、ツールキットのコードはMITです。",
          "SenseVoiceSmall（5言語）、Fun-ASR-Nano、31言語のMLT-Nano、中英向けストリーミングParaformerがあります。",
          "CAM++を使う構成の話者番号は匿名で、人物の特定ではありません。",
          "公式サイトはLinux、macOS、Windowsを挙げています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式資料に基づきます。PromptQuorumはFunASRを検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "FunASRをインストールする前に",
        "content": "**使うモデルのライセンスを読み、サーバーは自分の端末内に留めましょう。**",
        "items": [
          "前面に出ない点：MITはコードのみで、重みはモデルカードごとに定められます。SenseVoiceSmallは[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE)で、出典表示とモデル名の保持が必要で、不当な中傷をした場合はライセンスが失効すると記されています。",
          "制限：READMEは、あるモデルの対応がすべての推論基盤で使えるとは限らないとしています。",
          "注意：[セキュリティ指針](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md)によると、サンプルサーバーと`funasr-server`はゲートウェイ認証もアップロード上限もなく、初期状態で0.0.0.0で待ち受けます。",
          "代替：[faster-whisper](/ja/power-local-llm/faster-whisper-review)、[WhisperX](/ja/power-local-llm/whisperx-review)、[SpeechBrain](/ja/power-local-llm/speechbrain-review)。",
          "本ページの追加点：ライセンスの区分とサーバー初期値を導入手順と並べて示します。"
        ],
        "note": "本ページは法的助言ではありません。商用利用ではモデルのライセンス確認を依頼してください。"
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "FunASRとは",
        "content": [
          "**FunASRは用途、モデル、実行環境を別々に選びます。** READMEはファイル文字起こし、分割ストリーミング、感情や音イベントのタグ、話者付き処理を挙げています。",
          "公開先は[modelscope/FunASR](https://github.com/modelscope/FunASR)です。Model Licenseは著作権者をAlibaba Groupとしています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**pipか、ビルド済みのllama.cppバイナリで導入します。**"
        ],
        "columns": [
          "項目",
          "入手先・方法"
        ],
        "rows": [
          {
            "項目": "Pythonパッケージ",
            "入手先・方法": "`python -m pip install torch torchaudio`の後に`python -m pip install funasr`。[PyPI](https://pypi.org/project/funasr/)を参照"
          },
          {
            "項目": "CPU・組み込み向けバイナリ",
            "入手先・方法": "[GitHubのリリース](https://github.com/modelscope/FunASR/releases)にLinux、macOS、Windows用があります"
          },
          {
            "項目": "コンテナ",
            "入手先・方法": "READMEにストリーミング用Dockerイメージがあります"
          },
          {
            "項目": "公式サイト",
            "入手先・方法": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[GitHub](https://github.com/modelscope/FunASR/blob/main/README_ja.md)"
          }
        ],
        "note": "端末で使うツールで、デスクトップ用インストーラーは掲載されていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**要件はモデルと実行環境で変わります。**"
        ],
        "columns": [
          "要件",
          "資料の記載"
        ],
        "rows": [
          {
            "要件": "Python",
            "資料の記載": "READMEでは3.8以上"
          },
          {
            "要件": "ライブラリ",
            "資料の記載": "先にPyTorchとtorchaudio。NVIDIA GPUではCUDA版"
          },
          {
            "要件": "ハードウェア",
            "資料の記載": "SenseVoiceSmallの例はCPUで動きます"
          },
          {
            "要件": "サーバー",
            "資料の記載": "CPUサービス手順はPython 3.11"
          }
        ],
        "note": "確認した資料に一律のRAMやVRAMの下限はありません。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できる機能",
        "content": [
          "**以下はリポジトリの記載で、動作は未検証です。**"
        ],
        "items": [
          "**コマンドライン。** テキスト、JSON、SRT字幕の出力と一括処理。",
          "**生音声。** ストリーミング用モデルがキャッシュを使い分割処理します。",
          "**API。** OpenAI互換の文字起こし窓口とMCPサーバーの例。",
          "**高速化。** Fun-ASR-Nanoの一括処理にvLLM。",
          "**学習。** 学習と追加学習の手引きがあります。",
          "**日本語。** SenseVoiceSmallは日本語を含む5言語、Fun-ASR-Nanoは日本語にも対応し、READMEには日本語版があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**音声は自分の機器で読み込んだモデルが処理します。** 重みはModelScopeやHugging Faceから取得します。",
          "コードは`disable_update`を指定しない限りPyPIで新版を確認します。他者に公開する前に、TLSと認証を備えたリバースプロキシが必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "funasr.comにプライバシーポリシーは見つかりませんでした。記載はリポジトリに基づき、通信は記録していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Pythonが使える**文字起こしサービスの開発者。",
          "**中国語や多言語の認識**を自社サーバーで行いたいチーム。",
          "**Pythonなしのバイナリ**が欲しい組み込み利用者。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**精度と速度。** 公式ベンチマークは再現していません。",
          "**通信の挙動。** 通信記録は取っていません。",
          "**ライセンス解釈。** 本文の準拠法欄は未記入です。商用利用前に専門家へ相談してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[faster-whisper](/ja/power-local-llm/faster-whisper-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "CTranslate2によるWhisper推論"
          },
          {
            "アプリ": "[WhisperX](/ja/power-local-llm/whisperx-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／BSD-2-Clause",
            "主な違い": "Whisperの単語時刻と話者ラベル"
          },
          {
            "アプリ": "[SpeechBrain](/ja/power-local-llm/speechbrain-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "音声処理と学習用のPyTorchツールキット"
          }
        ],
        "note": "FunASRと比較検証したものではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "どの言語に対応しますか？",
            "a": "モデルにより異なります。SenseVoiceSmallは中英日韓と広東語、MLT-Nanoは31言語です。"
          },
          {
            "q": "話者を名前で識別できますか？",
            "a": "できません。READMEによると番号は録音内だけのもので、人物の特定ではありません。"
          },
          {
            "q": "画面付きのアプリはありますか？",
            "a": "資料はPython、コマンド、サーバー、バイナリを説明し、サイトは関連ツールFunClipを紹介しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "FunASRは多くのモデルと実行環境から選んでローカル文字起こしを作る開発者に向きます。モデルカードのライセンスを確認し、サーバーの前に認証を置いてください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — 2026年12月25日に確認",
          "[FunASR README](https://github.com/modelscope/FunASR) — 2026年12月25日に確認",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — 2026年12月25日に確認",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — 2026年12月25日に確認",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — 2026年12月25日に確認",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — 2026年12月25日に確認",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — 2026年12月25日に確認"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[faster-whisper レビュー](/ja/power-local-llm/faster-whisper-review) — CTranslate2によるWhisper推論",
          "[WhisperX レビュー](/ja/power-local-llm/whisperx-review) — Whisperの単語時刻と話者ラベル",
          "[SpeechBrain レビュー](/ja/power-local-llm/speechbrain-review) — 音声処理と学習用のPyTorchツールキット",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "FunASR: confira licenças e acesso ao servidor",
    "seoTitle": "FunASR: confira as licenças e o acesso ao servidor",
    "intro": "O FunASR é um kit de reconhecimento de fala de código aberto da organização ModelScope: arquivos e tempo real, detecção de voz, pontuação e rótulos de falantes. A versão 1.4.30 é de 21 de dezembro de 2026. A análise se baseia no repositório, no site, no guia de segurança e nas licenças; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "FunASR: transcrição local em tempo real com falantes. Os pesos têm licenças próprias e o servidor de API não vem com nenhuma autenticação nativa.",
    "twitterDescription": "FunASR: transcrição local com rótulos de falantes. Confira a licença do modelo e o padrão do servidor antes de implantar.",
    "audience": "Desenvolvedores que querem reconhecimento de fala no próprio hardware e precisam conhecer antes licenças e padrões do servidor.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR análise",
    "targetKeywords": [
      "FunASR análise",
      "instalar FunASR",
      "reconhecimento de fala local",
      "SenseVoice local",
      "FunASR API OpenAI",
      "FunASR diarização"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O FunASR é um kit de reconhecimento de fala que roda no seu computador ou servidor.** **O código é MIT, os pesos têm licenças próprias e o servidor de API incluído não tem autenticação.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O FunASR funciona sem GPU?",
        "answer": "Sim. O README traz uma receita em CPU com SenseVoiceSmall e binários llama.cpp para CPU e dispositivos de borda. Alguns modelos grandes são voltados a GPUs NVIDIA.",
        "bullets": [
          "Instala com pip depois do PyTorch e torchaudio.",
          "Inclui servidor compatível com OpenAI.",
          "Os rótulos de falante são números anônimos dentro de cada gravação.",
          "Os modelos são baixados no primeiro uso."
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
        "label": "Antes de instalar o FunASR",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o FunASR?",
        "anchor": "what-is-funasr"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O FunASR é um kit em Python para transcrever áudio localmente com modelos à escolha."
          },
          {
            "type": "plain-terms",
            "text": "Você instala, escolhe um modelo e ele transforma gravações ou áudio ao vivo em texto na sua máquina."
          }
        ],
        "items": [
          "Versão atual 1.4.30, de 21 de dezembro de 2026, último commit em 23 de dezembro de 2026, sem aviso de projeto parado.",
          "Preço: gratuito; o código do kit é MIT.",
          "Modelos: SenseVoiceSmall (cinco idiomas), Fun-ASR-Nano, MLT-Nano com 31 idiomas e um Paraformer em tempo real para chinês e inglês.",
          "Falantes: o fluxo com CAM++ gera índices anônimos, não identidades.",
          "Plataformas: o site lista Linux, macOS e Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado em fontes do projeto consultadas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o FunASR."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o FunASR",
        "content": "**Leia a licença do modelo que vai usar e mantenha o servidor na sua máquina.**",
        "items": [
          "Não é dito de cara: o MIT cobre o código; cada ficha de modelo informa a sua licença. O SenseVoiceSmall usa a [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE), que exige atribuição e nomes dos modelos e diz que as licenças se perdem com depreciação ou difamação injustificada do software.",
          "Limite conhecido: segundo o README, o suporte em um modelo não vale para todo backend.",
          "Cuidado: segundo o [guia de segurança](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md), o servidor de exemplo e o `funasr-server` não têm autenticação nem limite de envio e escutam em 0.0.0.0 por padrão.",
          "Alternativas: [faster-whisper](/pt/power-local-llm/faster-whisper-review), [WhisperX](/pt/power-local-llm/whisperx-review) ou [SpeechBrain](/pt/power-local-llm/speechbrain-review).",
          "O que esta página acrescenta: licenças e padrões do servidor ao lado da instalação."
        ],
        "note": "Esta página não é orientação jurídica; verifique a licença do modelo para uso comercial."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "O que é o FunASR?",
        "content": [
          "**No FunASR, tarefa, modelo e ambiente são escolhidos separadamente.** O README cita transcrição de arquivos, ao vivo em blocos, rótulos de emoção e eventos sonoros e fluxos com falantes.",
          "É publicado em [modelscope/FunASR](https://github.com/modelscope/FunASR). A Model License indica o Alibaba Group como titular dos direitos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instala-se com pip ou com binários llama.cpp prontos.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Pacote Python",
            "Como obter": "`python -m pip install torch torchaudio` e depois `python -m pip install funasr`, veja o [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "Opção": "Binários para CPU e borda",
            "Como obter": "[Versões no GitHub](https://github.com/modelscope/FunASR/releases) com pacotes para Linux, macOS e Windows"
          },
          {
            "Opção": "Contêiner",
            "Como obter": "O README cita uma imagem Docker de streaming"
          },
          {
            "Opção": "Site",
            "Como obter": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/modelscope/FunASR)"
          }
        ],
        "note": "São ferramentas de terminal; não há instalador de desktop listado."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Os requisitos variam com o modelo e o ambiente.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Python",
            "O que as fontes dizem": "3.8 ou mais, segundo o README"
          },
          {
            "Item": "Bibliotecas",
            "O que as fontes dizem": "primeiro PyTorch e torchaudio; pacotes CUDA para GPUs NVIDIA"
          },
          {
            "Item": "Hardware",
            "O que as fontes dizem": "Para o exemplo do SenseVoiceSmall basta a CPU"
          },
          {
            "Item": "Servidor",
            "O que as fontes dizem": "Python 3.11 na receita de serviço em CPU"
          }
        ],
        "note": "As fontes lidas não trazem um mínimo único de RAM ou VRAM."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os pontos abaixo vêm do repositório e não foram testados.**"
        ],
        "items": [
          "**Linha de comando.** Texto, JSON ou legendas SRT, também em lote.",
          "**Áudio ao vivo.** Um modelo de streaming processa blocos com cache de sessão.",
          "**API.** Endpoint de transcrição compatível com OpenAI e exemplo de servidor MCP.",
          "**Aceleração.** vLLM para lotes com o Fun-ASR-Nano.",
          "**Treinamento.** Há guias de treinamento e ajuste fino."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O áudio é processado pelos modelos no seu hardware.** O kit baixa os pesos de hubs como ModelScope ou Hugging Face.",
          "O código consulta o PyPI por versão nova, a menos que `disable_update` esteja ativo. Antes de expor o servidor, coloque um proxy reverso com TLS e autenticação."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não foi encontrada política de privacidade em funasr.com. As informações vêm do repositório; o tráfego não foi capturado."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores de serviços de transcrição** que usam Python.",
          "**Equipes que precisam de fala em chinês ou multilíngue** em servidores próprios.",
          "**Usuários de borda** que querem um binário sem Python."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** Os benchmarks do projeto não foram reproduzidos.",
          "**Comportamento de rede.** Não houve captura.",
          "**Interpretação da licença.** No texto, a lei aplicável é um campo não preenchido; consulte um especialista antes do uso comercial."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[faster-whisper](/pt/power-local-llm/faster-whisper-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Inferência de Whisper com CTranslate2"
          },
          {
            "Aplicativo": "[WhisperX](/pt/power-local-llm/whisperx-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / BSD-2-Clause",
            "Principal diferença": "Marcação por palavra e falantes para Whisper"
          },
          {
            "Aplicativo": "[SpeechBrain](/pt/power-local-llm/speechbrain-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Kit PyTorch para tarefas de fala e treinamento"
          }
        ],
        "note": "Nenhum foi testado contra o FunASR."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas o FunASR cobre?",
            "a": "Depende do modelo: o SenseVoiceSmall cobre chinês, inglês, japonês, coreano e cantonês, e o MLT-Nano, 31 idiomas."
          },
          {
            "q": "Ele identifica falantes pelo nome?",
            "a": "Não. Segundo o README, os índices valem só na gravação e não identificam pessoas."
          },
          {
            "q": "Há um aplicativo gráfico?",
            "a": "As fontes descrevem Python, linha de comando, servidor e binários; o site aponta a ferramenta relacionada FunClip."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O FunASR serve a quem desenvolve transcrição local e quer escolher entre muitos modelos e ambientes. Confira a licença na ficha do modelo e coloque autenticação à frente do servidor. A PromptQuorum não fez testes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — consultado em 25 de dezembro de 2026",
          "[FunASR README](https://github.com/modelscope/FunASR) — consultado em 25 de dezembro de 2026",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — consultado em 25 de dezembro de 2026",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — consultado em 25 de dezembro de 2026",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — consultado em 25 de dezembro de 2026",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — consultado em 25 de dezembro de 2026",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — consultado em 25 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[faster-whisper Análise](/pt/power-local-llm/faster-whisper-review) — Inferência de Whisper com CTranslate2",
          "[WhisperX Análise](/pt/power-local-llm/whisperx-review) — Marcação por palavra e falantes para Whisper",
          "[SpeechBrain Análise](/pt/power-local-llm/speechbrain-review) — Kit PyTorch para tarefas de fala e treinamento",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "FunASR: تحقق من تراخيص النماذج وحماية الخادم",
    "seoTitle": "FunASR: تحقق من تراخيص النماذج وحماية الخادم أولًا",
    "intro": "FunASR مجموعة أدوات مفتوحة المصدر للتعرف على الكلام تنشرها منظمة ModelScope: تفريغ الملفات والبث المباشر وكشف نشاط الصوت وعلامات الترقيم وتمييز المتحدثين. الإصدار 1.4.30 بتاريخ 21 ديسمبر 2026. تعتمد المراجعة على المستودع والموقع ودليل الأمان وملفات الترخيص؛ ولم تثبّتها PromptQuorum أو تختبرها.",
    "metaDescription": "مراجعة FunASR: تفريغ صوتي محلي مع البث وتمييز المتحدثين. للأوزان تراخيص مستقلة، وخادم API المرفق لا يتضمن مصادقة.",
    "twitterDescription": "مراجعة FunASR: تفريغ محلي مع علامات المتحدثين. تحقق من ترخيص النموذج وإعدادات الخادم قبل النشر.",
    "audience": "المطورون الذين يريدون التعرف على الكلام على عتادهم ويحتاجون أولًا إلى معرفة التراخيص وإعدادات الخادم.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة FunASR",
    "targetKeywords": [
      "مراجعة FunASR",
      "تثبيت FunASR",
      "التعرف على الكلام محليًا",
      "SenseVoice محلي",
      "FunASR OpenAI API",
      "تمييز المتحدثين FunASR"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR مجموعة أدوات للتعرف على الكلام تعمل على حاسوبك أو خادمك.** **الشيفرة بترخيص MIT، لكن للأوزان تراخيصها، وخادم API المرفق بلا مصادقة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل FunASR دون GPU؟",
        "answer": "نعم. يعرض README طريقة على CPU باستخدام SenseVoiceSmall وملفات llama.cpp جاهزة للمعالجات والأجهزة الطرفية. وبعض النماذج الكبيرة موجهة لبطاقات NVIDIA.",
        "bullets": [
          "يثبت عبر pip بعد PyTorch وtorchaudio.",
          "يتضمن خادمًا متوافقًا مع OpenAI.",
          "علامات المتحدثين أرقام مجهولة داخل التسجيل الواحد.",
          "تُنزَّل النماذج عند أول استخدام."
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
        "label": "قبل تثبيت FunASR",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو FunASR؟",
        "anchor": "what-is-funasr"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "FunASR مجموعة أدوات Python لتفريغ الصوت محليًا بنماذج تختارها."
          },
          {
            "type": "plain-terms",
            "text": "تثبتها وتختار نموذجًا فتحول التسجيلات أو البث إلى نص على جهازك."
          }
        ],
        "items": [
          "الإصدار 1.4.30 بتاريخ 21 ديسمبر 2026 وآخر تعديل في 23 ديسمبر 2026، فلا ينطبق تنبيه المشروع المتوقف.",
          "السعر: مجاني، وشيفرة الأدوات بترخيص MIT.",
          "النماذج: SenseVoiceSmall (خمس لغات) وFun-ASR-Nano وMLT-Nano بـ31 لغة وParaformer للبث بالصينية والإنجليزية.",
          "المتحدثون: سلسلة CAM++ تعطي أرقامًا مجهولة لا هويات.",
          "المنصات: يذكر الموقع Linux وmacOS وWindows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على مصادر المشروع المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة FunASR أو تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت FunASR",
        "content": "**اقرأ ترخيص النموذج الذي ستستخدمه وأبقِ الخادم على جهازك.**",
        "items": [
          "ما لا يُقال في البداية: ترخيص MIT يشمل الشيفرة، ولكل بطاقة نموذج ترخيصها. يستخدم SenseVoiceSmall [ترخيص FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) الذي يشترط ذكر المصدر وأسماء النماذج وينص على سقوط التراخيص عند الإساءة أو التشهير غير المبرر بالبرنامج.",
          "قيد معروف: دعم ميزة في نموذج لا يعني دعمها في كل محرك تشغيل، وفق README.",
          "انتبه: بحسب [دليل الأمان](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) لا يملك الخادم التجريبي ولا `funasr-server` مصادقة ولا حدًا لحجم الرفع، ويستمعان على 0.0.0.0 افتراضيًا.",
          "البدائل: [faster-whisper](/ar/power-local-llm/faster-whisper-review) أو [WhisperX](/ar/power-local-llm/whisperx-review) أو [SpeechBrain](/ar/power-local-llm/speechbrain-review).",
          "ما تضيفه هذه الصفحة: تقسيم التراخيص وإعدادات الخادم بجانب خطوات التثبيت."
        ],
        "note": "هذه الصفحة ليست استشارة قانونية؛ راجع ترخيص النموذج مع مختص قبل الاستخدام التجاري."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "ما هو FunASR؟",
        "content": [
          "**في FunASR تختار المهمة والنموذج ومحرك التشغيل كلًا على حدة.** يذكر README تفريغ الملفات والبث المقطّع ووسوم المشاعر والأحداث الصوتية وسلاسل المتحدثين.",
          "منشور في [modelscope/FunASR](https://github.com/modelscope/FunASR). ويسمي ترخيص النموذج Alibaba Group مالكة للحقوق."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يثبت عبر pip أو عبر ملفات llama.cpp الجاهزة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "حزمة Python",
            "طريقة الحصول": "`python -m pip install torch torchaudio` ثم `python -m pip install funasr`، راجع [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "الخيار": "ملفات CPU والأجهزة الطرفية",
            "طريقة الحصول": "[إصدارات GitHub](https://github.com/modelscope/FunASR/releases) بحزم لـ Linux وmacOS وWindows"
          },
          {
            "الخيار": "حاوية",
            "طريقة الحصول": "يذكر README صورة Docker للبث"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/modelscope/FunASR/blob/main/README_ar.md)"
          }
        ],
        "note": "هذه أدوات تعمل من الطرفية، ولا يوجد مثبت لسطح المكتب في القائمة."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تختلف المتطلبات حسب النموذج ومحرك التشغيل.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.8 أو أحدث حسب README"
          },
          {
            "البند": "المكتبات",
            "ما تقوله المصادر": "PyTorch وtorchaudio أولًا، ونسخ CUDA لبطاقات NVIDIA"
          },
          {
            "البند": "العتاد",
            "ما تقوله المصادر": "يكفي المعالج لمثال SenseVoiceSmall"
          },
          {
            "البند": "الخادم",
            "ما تقوله المصادر": "Python 3.11 في وصفة خدمة CPU"
          }
        ],
        "note": "لا تحدد المصادر المقروءة حدًا أدنى موحدًا للذاكرة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**النقاط التالية من المستودع ولم تُختبر.**"
        ],
        "items": [
          "**سطر الأوامر.** نص أو JSON أو ترجمة SRT، مع المعالجة الدفعية.",
          "**الصوت المباشر.** نموذج بث يعالج المقاطع مع ذاكرة للجلسة.",
          "**API.** نقطة تفريغ متوافقة مع OpenAI ومثال لخادم MCP.",
          "**التسريع.** vLLM لمعالجة دفعات Fun-ASR-Nano.",
          "**التدريب.** أدلة للتدريب والضبط الدقيق."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تعالج النماذج الصوت على عتادك.** وتنزّل الأدوات الأوزان من منصات مثل ModelScope أو Hugging Face.",
          "تتصل الشيفرة بـ PyPI للتحقق من إصدار أحدث ما لم تضبط `disable_update`. وقبل إتاحة الخادم للآخرين ضع وكيلًا عكسيًا مع TLS ومصادقة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نعثر على سياسة خصوصية في funasr.com. المعلومات من المستودع، ولم تُلتقط حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورو خدمات التفريغ** الذين يستخدمون Python.",
          "**فرق تحتاج إلى الصينية أو تعدد اللغات** على خوادمها.",
          "**مستخدمو الأجهزة الطرفية** الذين يريدون ملفًا تنفيذيًا دون Python."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** لم تُعد اختبارات المشروع.",
          "**سلوك الشبكة.** لم تُلتقط الحزم.",
          "**تفسير الترخيص.** خانة القانون الحاكم في النص غير مملوءة؛ استشر مختصًا قبل الاستخدام التجاري."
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
            "التطبيق": "[faster-whisper](/ar/power-local-llm/faster-whisper-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "استدلال Whisper عبر CTranslate2"
          },
          {
            "التطبيق": "[WhisperX](/ar/power-local-llm/whisperx-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / BSD-2-Clause",
            "الفرق الأساسي": "توقيت الكلمات وتمييز المتحدثين لـ Whisper"
          },
          {
            "التطبيق": "[SpeechBrain](/ar/power-local-llm/speechbrain-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "أدوات PyTorch لمهام الكلام والتدريب"
          }
        ],
        "note": "لم يُختبر أي منها مقابل FunASR."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي يغطيها FunASR؟",
            "a": "يتوقف على النموذج: يغطي SenseVoiceSmall الصينية والإنجليزية واليابانية والكورية والكانتونية، ويغطي MLT-Nano 31 لغة."
          },
          {
            "q": "هل يعرف المتحدثين بأسمائهم؟",
            "a": "لا. يقول README إن الأرقام محلية لكل تسجيل وليست هويات أشخاص."
          },
          {
            "q": "هل له تطبيق رسومي؟",
            "a": "تصف المصادر Python وسطر الأوامر والخادم والملفات التنفيذية، ويشير الموقع إلى الأداة القريبة FunClip."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب FunASR المطورين الذين يريدون تفريغًا محليًا مع خيارات واسعة من النماذج ومحركات التشغيل. تحقق من ترخيص بطاقة النموذج وضع مصادقة أمام الخادم. لم تُجرِ PromptQuorum أي اختبار."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — اطُّلع عليه في 25 ديسمبر 2026",
          "[FunASR README](https://github.com/modelscope/FunASR) — اطُّلع عليه في 25 ديسمبر 2026",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — اطُّلع عليه في 25 ديسمبر 2026",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — اطُّلع عليه في 25 ديسمبر 2026",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — اطُّلع عليه في 25 ديسمبر 2026",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — اطُّلع عليه في 25 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[faster-whisper مراجعة](/ar/power-local-llm/faster-whisper-review) — استدلال Whisper عبر CTranslate2",
          "[WhisperX مراجعة](/ar/power-local-llm/whisperx-review) — توقيت الكلمات وتمييز المتحدثين لـ Whisper",
          "[SpeechBrain مراجعة](/ar/power-local-llm/speechbrain-review) — أدوات PyTorch لمهام الكلام والتدريب",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "FunASR：部署前先查模型许可与认证",
    "seoTitle": "FunASR：部署前先查模型许可与服务器身份认证",
    "intro": "FunASR 是 ModelScope 组织发布的开源语音识别工具包，支持文件与实时转写、语音活动检测、标点和说话人标签。1.4.30 版本日期为 2026年12月21日。本文依据仓库、官网、安全指南和许可文件撰写；PromptQuorum 没有安装或测试 FunASR。",
    "metaDescription": "FunASR 评测：支持流式与说话人标签的本地语音识别。模型权重另有许可，内置 API 服务器没有身份认证，默认监听所有网卡，部署前请确认。",
    "twitterDescription": "FunASR 评测：带说话人标签的本地转写。部署前先检查模型许可和服务器默认设置。",
    "audience": "想在自己硬件上运行语音识别、并需要先了解许可和服务器默认值的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR 评测",
    "targetKeywords": [
      "FunASR 评测",
      "FunASR 安装",
      "FunASR 语音识别",
      "SenseVoice 本地部署",
      "FunASR OpenAI API",
      "FunASR 说话人分离"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR 是运行在自己电脑或服务器上的语音识别工具包。** **代码采用 MIT 许可，但模型权重各有许可，自带的 API 服务器没有身份认证。**",
    "quickAnswerTop": {
      "zh": {
        "question": "没有 GPU 能运行 FunASR 吗？",
        "answer": "可以。README 提供用 SenseVoiceSmall 的 CPU 示例，以及面向 CPU 和边缘设备的 llama.cpp 预编译程序。部分大模型面向 NVIDIA GPU。",
        "bullets": [
          "先装 PyTorch 和 torchaudio，再用 pip 安装。",
          "内置兼容 OpenAI 的服务器。",
          "说话人标签只是单段录音内的匿名编号。",
          "模型在首次使用时下载。"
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
        "label": "安装 FunASR 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "FunASR 是什么？",
        "anchor": "what-is-funasr"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "资料可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "label": "总结",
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
            "text": "FunASR 是可自选模型、在本地转写音频的 Python 工具包。"
          },
          {
            "type": "plain-terms",
            "text": "安装后选一个模型，它就在你的机器上把录音或实时音频转成文字。"
          }
        ],
        "items": [
          "最新版本为 2026年12月21日的 1.4.30，最后一次提交为 2026年12月23日，不触发停滞警告。",
          "价格：免费；工具包代码为 MIT。",
          "模型包括五语种的 SenseVoiceSmall、Fun-ASR-Nano、31 语种的 MLT-Nano 和中英流式 Paraformer。",
          "CAM++ 流程给出的是匿名编号，不识别真实身份。",
          "官网列出 Linux、macOS 和 Windows。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日查阅的项目资料。PromptQuorum 未安装或测试 FunASR。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 FunASR 之前",
        "content": "**先读所用模型的许可，并让服务器只在本机运行。**",
        "items": [
          "不易注意：MIT 仅覆盖工具包代码，权重许可见各模型卡。SenseVoiceSmall 采用 [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE)，要求注明出处并保留模型名称，还写明无端诋毁、污蔑软件会导致许可自动失效。",
          "已知限制：README 指出某个模型支持的功能并非每种推理后端都支持。",
          "注意：据[安全指南](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md)，示例服务器和 `funasr-server` 没有网关认证和上传大小限制，默认监听 0.0.0.0。",
          "替代选择：[faster-whisper](/zh/power-local-llm/faster-whisper-review)、[WhisperX](/zh/power-local-llm/whisperx-review) 或 [SpeechBrain](/zh/power-local-llm/speechbrain-review)。",
          "本页补充：把许可划分和服务器默认值与安装步骤放在一起。"
        ],
        "note": "本页不是法律意见；商业使用前请让专业人士审查模型许可。"
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "FunASR 是什么？",
        "content": [
          "**在 FunASR 中，任务、模型和运行时分开选择。** README 列出文件转写、分块实时转写、情绪与音频事件标签以及带说话人的流程。",
          "发布在 [modelscope/FunASR](https://github.com/modelscope/FunASR)。模型许可写明版权方为 Alibaba Group。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过 pip 或预编译的 llama.cpp 程序安装。**"
        ],
        "columns": [
          "选项",
          "获取途径"
        ],
        "rows": [
          {
            "选项": "Python 包",
            "获取途径": "先执行 `python -m pip install torch torchaudio`，再执行 `python -m pip install funasr`，见 [PyPI](https://pypi.org/project/funasr/)"
          },
          {
            "选项": "CPU 与边缘程序",
            "获取途径": "[GitHub 发布页](https://github.com/modelscope/FunASR/releases)提供 Linux、macOS、Windows 压缩包"
          },
          {
            "选项": "容器",
            "获取途径": "README 列出流式 Docker 镜像"
          },
          {
            "选项": "官方网站",
            "获取途径": "[www.funasr.com](https://www.funasr.com/)"
          },
          {
            "选项": "源代码",
            "获取途径": "[GitHub](https://github.com/modelscope/FunASR/blob/main/README_zh.md)"
          }
        ],
        "note": "这些是终端工具，未列出桌面安装程序。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**要求随模型和运行时而变。**"
        ],
        "columns": [
          "项目",
          "资料的说法"
        ],
        "rows": [
          {
            "项目": "Python",
            "资料的说法": "README 要求 3.8 及以上"
          },
          {
            "项目": "依赖库",
            "资料的说法": "先装 PyTorch 与 torchaudio；NVIDIA GPU 用 CUDA 版本"
          },
          {
            "项目": "硬件",
            "资料的说法": "SenseVoiceSmall 示例用 CPU 即可"
          },
          {
            "项目": "服务器",
            "资料的说法": "CPU 服务示例使用 Python 3.11"
          }
        ],
        "note": "所查资料没有统一的内存或显存下限。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下内容来自仓库，未经测试。**"
        ],
        "items": [
          "**命令行。** 输出文本、JSON 或 SRT 字幕，支持批量。",
          "**实时音频。** 流式模型结合会话缓存分块处理。",
          "**API。** 兼容 OpenAI 的转写接口和 MCP 服务器示例。",
          "**加速。** 用 vLLM 批量运行 Fun-ASR-Nano。",
          "**训练。** 提供训练与微调指南。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**音频由你硬件上的模型处理。** 权重从 ModelScope 或 Hugging Face 等平台下载。",
          "除非设置 `disable_update`，代码会访问 PyPI 检查新版本。开放给他人前，需用带 TLS 和认证的反向代理保护服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "funasr.com 上未找到隐私政策。内容来自仓库，未抓取网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**会用 Python** 的转写服务开发者。",
          "**需要中文或多语种识别**并自建服务器的团队。",
          "**边缘设备用户**，想要无需 Python 的程序。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率与速度。** 未复现项目的基准测试。",
          "**网络行为。** 未做抓包。",
          "**许可解释。** 许可正文的适用法律一栏未填写，商业使用前请咨询专业人士。"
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
            "应用": "[faster-whisper](/zh/power-local-llm/faster-whisper-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "基于 CTranslate2 的 Whisper 推理"
          },
          {
            "应用": "[WhisperX](/zh/power-local-llm/whisperx-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／BSD-2-Clause",
            "主要区别": "为 Whisper 提供词级时间戳和说话人标签"
          },
          {
            "应用": "[SpeechBrain](/zh/power-local-llm/speechbrain-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "用于语音任务与训练的 PyTorch 工具包"
          }
        ],
        "note": "以上均未与 FunASR 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "FunASR 支持哪些语言？",
            "a": "取决于模型：SenseVoiceSmall 支持中、英、日、韩和粤语，MLT-Nano 支持 31 种语言。"
          },
          {
            "q": "能按姓名识别说话人吗？",
            "a": "不能。README 说明编号仅在单段录音内有效，不代表身份。"
          },
          {
            "q": "有图形界面应用吗？",
            "a": "资料介绍的是 Python、命令行、服务器和程序包；官网链接了相关工具 FunClip。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "总结",
        "content": "FunASR 适合想在本地做转写、并在多种模型和运行时之间挑选的开发者。请查看模型卡许可，并在服务器前加认证。PromptQuorum 没有做任何测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[FunASR website](https://www.funasr.com/) — 2026年12月25日查阅",
          "[FunASR README](https://github.com/modelscope/FunASR) — 2026年12月25日查阅",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — 2026年12月25日查阅",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — 2026年12月25日查阅",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — 2026年12月25日查阅",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — 2026年12月25日查阅",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — 2026年12月25日查阅"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[faster-whisper 评测](/zh/power-local-llm/faster-whisper-review) — 基于 CTranslate2 的 Whisper 推理",
          "[WhisperX 评测](/zh/power-local-llm/whisperx-review) — 为 Whisper 提供词级时间戳和说话人标签",
          "[SpeechBrain 评测](/zh/power-local-llm/speechbrain-review) — 用于语音任务与训练的 PyTorch 工具包",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "FunASR: 모델 라이선스와 서버 인증 먼저 확인",
    "seoTitle": "FunASR: 모델 라이선스와 서버 인증을 먼저 확인하기",
    "intro": "FunASR은 ModelScope 조직이 공개한 오픈소스 음성 인식 툴킷입니다. 파일·실시간 전사, 음성 구간 검출, 문장 부호, 화자 라벨을 다룹니다. 버전 1.4.30은 2026년 12월 21일 자입니다. 이 글은 저장소, 웹사이트, 보안 안내, 라이선스 파일을 바탕으로 하며 PromptQuorum은 테스트하지 않았습니다.",
    "metaDescription": "FunASR 리뷰: 스트리밍과 화자 라벨을 지원하는 로컬 음성 인식. 가중치는 별도 라이선스이며 API 서버에는 인증이 없습니다.",
    "twitterDescription": "FunASR 리뷰: 화자 라벨이 있는 로컬 전사. 배포 전에 모델 라이선스와 서버 기본값을 확인하십시오.",
    "audience": "자체 하드웨어에서 음성 인식을 돌리려 하며 라이선스와 서버 기본값을 먼저 알아야 하는 개발자입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FunASR 리뷰",
    "targetKeywords": [
      "FunASR 리뷰",
      "FunASR 설치",
      "FunASR 음성 인식",
      "SenseVoice 로컬",
      "FunASR OpenAI API",
      "FunASR 화자 분리"
    ],
    "current_models_mentioned": [
      "Fun-ASR-Nano",
      "SenseVoiceSmall",
      "Paraformer"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**FunASR은 내 컴퓨터나 서버에서 실행하는 음성 인식 툴킷입니다.** **코드는 MIT이지만 가중치는 개별 라이선스이고, 동봉 API 서버에는 인증이 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "GPU 없이도 FunASR을 쓸 수 있습니까?",
        "answer": "가능합니다. README에는 SenseVoiceSmall CPU 예제와 CPU·엣지용 llama.cpp 실행 파일이 있습니다. 일부 대형 모델은 NVIDIA GPU를 대상으로 합니다.",
        "bullets": [
          "PyTorch와 torchaudio 설치 후 pip로 설치합니다.",
          "OpenAI 호환 서버가 포함됩니다.",
          "화자 라벨은 녹음 안의 익명 번호입니다.",
          "모델은 처음 사용할 때 내려받습니다."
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
        "label": "FunASR 설치 전에 확인할 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "FunASR란 무엇인가",
        "anchor": "what-is-funasr"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "자료로 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "FunASR은 여러 모델을 골라 음성을 로컬에서 전사하는 Python 툴킷입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치하고 모델을 고르면 녹음이나 실시간 음성을 내 기기에서 글로 바꿉니다."
          }
        ],
        "items": [
          "최신 버전은 2026년 12월 21일의 1.4.30이며 마지막 커밋은 2026년 12월 23일이어서 방치 경고 대상이 아닙니다.",
          "가격은 무료이고 툴킷 코드는 MIT입니다.",
          "모델은 SenseVoiceSmall(5개 언어), Fun-ASR-Nano, 31개 언어의 MLT-Nano, 중국어·영어 스트리밍 Paraformer입니다.",
          "CAM++ 구성의 화자 번호는 익명이며 신원 식별이 아닙니다.",
          "웹사이트는 Linux, macOS, Windows를 안내합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 프로젝트 자료 기준이며 PromptQuorum은 FunASR을 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "FunASR 설치 전에 확인할 사항",
        "content": "**사용할 모델의 라이선스를 읽고 서버는 내 컴퓨터 안에 두십시오.**",
        "items": [
          "눈에 띄지 않는 점: MIT는 코드에만 적용되고 가중치는 모델 카드마다 다릅니다. SenseVoiceSmall은 [FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE)를 쓰며 출처 표시와 모델명 유지를 요구하고, 부당한 비방을 하면 라이선스가 상실된다고 명시합니다.",
          "알려진 제한: README에 따르면 한 모델의 지원이 모든 서빙 백엔드의 지원을 뜻하지 않습니다.",
          "주의: [보안 안내](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md)에 따르면 예제 서버와 `funasr-server`는 게이트웨이 인증과 업로드 크기 제한이 없고 기본적으로 0.0.0.0에서 대기합니다.",
          "대안: [faster-whisper](/ko/power-local-llm/faster-whisper-review), [WhisperX](/ko/power-local-llm/whisperx-review), [SpeechBrain](/ko/power-local-llm/speechbrain-review).",
          "이 글이 더하는 것: 라이선스 구분과 서버 기본값을 설치 방법과 함께 정리했습니다."
        ],
        "note": "이 글은 법률 자문이 아닙니다. 상업적으로 쓰기 전에 모델 라이선스를 검토받으십시오."
      },
      "overview": {
        "id": "what-is-funasr",
        "title": "FunASR란 무엇인가",
        "content": [
          "**FunASR은 작업, 모델, 실행 환경을 따로 고릅니다.** README는 파일 전사, 분할 실시간 전사, 감정·음향 이벤트 태그, 화자 처리 구성을 소개합니다.",
          "[modelscope/FunASR](https://github.com/modelscope/FunASR)에서 공개합니다. 모델 라이선스는 저작권자를 Alibaba Group으로 적습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**pip 또는 미리 빌드한 llama.cpp 실행 파일로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "Python 패키지",
            "받는 곳": "`python -m pip install torch torchaudio` 후 `python -m pip install funasr`, [PyPI](https://pypi.org/project/funasr/) 참고"
          },
          {
            "항목": "CPU·엣지 실행 파일",
            "받는 곳": "[GitHub 릴리스](https://github.com/modelscope/FunASR/releases)에 Linux, macOS, Windows 압축 파일"
          },
          {
            "항목": "컨테이너",
            "받는 곳": "README에 스트리밍 Docker 이미지 안내"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳": "[www.funasr.com/en](https://www.funasr.com/en/)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/modelscope/FunASR/blob/main/README_ko.md)"
          }
        ],
        "note": "터미널용 도구이며 데스크톱 설치 프로그램은 안내되어 있지 않습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**요건은 모델과 실행 환경에 따라 다릅니다.**"
        ],
        "columns": [
          "구분",
          "자료의 설명"
        ],
        "rows": [
          {
            "구분": "Python",
            "자료의 설명": "README 기준 3.8 이상"
          },
          {
            "구분": "라이브러리",
            "자료의 설명": "PyTorch와 torchaudio 먼저, NVIDIA GPU는 CUDA 빌드"
          },
          {
            "구분": "하드웨어",
            "자료의 설명": "SenseVoiceSmall 예제는 CPU로 충분합니다"
          },
          {
            "구분": "서버",
            "자료의 설명": "CPU 서비스 예제는 Python 3.11"
          }
        ],
        "note": "확인한 자료에는 통일된 RAM·VRAM 하한이 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**다음은 저장소 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**명령줄.** 텍스트, JSON, SRT 자막 출력과 일괄 처리.",
          "**실시간 음성.** 스트리밍 모델이 세션 캐시로 구간을 처리합니다.",
          "**API.** OpenAI 호환 전사 엔드포인트와 MCP 서버 예제.",
          "**가속.** Fun-ASR-Nano 일괄 처리용 vLLM.",
          "**학습.** 학습과 미세 조정 안내가 있습니다.",
          "**한국어.** SenseVoiceSmall은 한국어를 포함한 5개 언어를 지원하며 README는 한국어판이 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**음성은 내 하드웨어의 모델이 처리합니다.** 가중치는 ModelScope나 Hugging Face 같은 허브에서 받습니다.",
          "`disable_update`를 설정하지 않으면 코드가 PyPI에서 새 버전을 확인합니다. 외부에 열기 전에 TLS와 인증을 갖춘 리버스 프록시가 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "funasr.com에서 개인정보 처리방침을 찾지 못했습니다. 내용은 저장소 기준이며 트래픽은 캡처하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**Python을 다룰 수 있는** 전사 서비스 개발자.",
          "**중국어나 다국어 인식**이 필요한 자체 서버 팀.",
          "**Python 없는 실행 파일**을 원하는 엣지 사용자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** 프로젝트 벤치마크를 재현하지 않았습니다.",
          "**네트워크 동작.** 패킷을 캡처하지 않았습니다.",
          "**라이선스 해석.** 본문의 준거법 항목이 비어 있으니 상업 이용 전에 자문을 받으십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격／라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[faster-whisper](/ko/power-local-llm/faster-whisper-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "무료／MIT",
            "주요 차이": "CTranslate2 기반 Whisper 추론"
          },
          {
            "앱": "[WhisperX](/ko/power-local-llm/whisperx-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "무료／BSD-2-Clause",
            "주요 차이": "Whisper의 단어 시간 정보와 화자 라벨"
          },
          {
            "앱": "[SpeechBrain](/ko/power-local-llm/speechbrain-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "무료／Apache-2.0",
            "주요 차이": "음성 작업과 학습용 PyTorch 툴킷"
          }
        ],
        "note": "FunASR과 비교 테스트한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 언어를 지원합니까?",
            "a": "체크포인트에 따라 다릅니다. SenseVoiceSmall은 중국어, 영어, 일본어, 한국어, 광둥어를, MLT-Nano는 31개 언어를 지원합니다."
          },
          {
            "q": "화자를 이름으로 식별합니까?",
            "a": "아닙니다. README에 따르면 번호는 녹음 안에서만 유효하며 신원이 아닙니다."
          },
          {
            "q": "그래픽 앱이 있습니까?",
            "a": "자료는 Python, 명령줄, 서버, 실행 파일을 설명하며 웹사이트는 관련 도구 FunClip을 링크합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "FunASR은 여러 모델과 실행 환경 중에서 골라 로컬 전사를 만드는 개발자에게 맞습니다. 모델 카드의 라이선스를 확인하고 서버 앞에 인증을 두십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[FunASR website](https://www.funasr.com/en/) — 2026년 12월 25일 확인",
          "[FunASR README](https://github.com/modelscope/FunASR) — 2026년 12월 25일 확인",
          "[API server security guide](https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md) — 2026년 12월 25일 확인",
          "[FunASR Model License](https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE) — 2026년 12월 25일 확인",
          "[SenseVoiceSmall model card](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) — 2026년 12월 25일 확인",
          "[llama.cpp runtime notes](https://github.com/modelscope/FunASR/blob/main/runtime/llama.cpp/README.md) — 2026년 12월 25일 확인",
          "[Release 1.4.30](https://github.com/modelscope/FunASR/releases/tag/v1.4.30) — 2026년 12월 25일 확인"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[faster-whisper 리뷰](/ko/power-local-llm/faster-whisper-review) — CTranslate2 기반 Whisper 추론",
          "[WhisperX 리뷰](/ko/power-local-llm/whisperx-review) — Whisper의 단어 시간 정보와 화자 라벨",
          "[SpeechBrain 리뷰](/ko/power-local-llm/speechbrain-review) — 음성 작업과 학습용 PyTorch 툴킷",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
