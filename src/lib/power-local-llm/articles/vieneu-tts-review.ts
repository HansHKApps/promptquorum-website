// VieNeu-TTS Review (Vietnamese/English on-device TTS by Pham Nguyen Ngoc Bao, Apache-2.0)
// Slug: vieneu-tts-review
// Companion to: voicebox-review, piper-tts-review, fish-speech-review
// Sources (all read 2026-12-25, no hands-on testing): vieneu.io (robots.txt allows all), llms.txt, privacy policy, service terms,
// download page, site footer (operator DARKLY TECHNOLOGIES COMPANY LIMITED, Ho Chi Minh City), github.com/pnnbao97/VieNeu-TTS
// (README, releases, src, pyproject), huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo model card.
// No founder badge. No prices quoted.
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
    "originalSource": "https://www.vieneu.io/",
    "nugget": {
      "angle": "open v3, closed v4",
      "fact": "The open-source repository ships VieNeu-TTS v3 Turbo; the newer v4 model is proprietary and only available through the vieneu.io web app and API.",
      "sourceUrl": "https://github.com/pnnbao97/VieNeu-TTS#readme",
      "readDate": "2026-12-25"
    },
    "title": "VieNeu-TTS Review: Local Is v3, v4 Is Cloud Only",
    "seoTitle": "VieNeu-TTS Review: Local Is v3, v4 Is Cloud Only",
    "intro": "VieNeu-TTS is a Vietnamese and English text-to-speech model with voice cloning, published under Apache-2.0 by Pham Nguyen Ngoc Bao. The open [repository](https://github.com/pnnbao97/VieNeu-TTS) ships v3 Turbo, which runs on your own computer; the newer v4 is proprietary and offered only through [vieneu.io](https://www.vieneu.io/). The latest package release is 3.9.1 of 23 December 2026. PromptQuorum has read the repository, model card and site but has not installed or tested VieNeu-TTS.",
    "metaDescription": "VieNeu-TTS review: Vietnamese text-to-speech on your own computer. What the open v3 model does, what stays cloud-only in v4, licences and needs.",
    "twitterDescription": "VieNeu-TTS: the open v3 model runs locally, the newer v4 is cloud-only. What that means for privacy.",
    "audience": "Developers and creators who need Vietnamese speech and want to know which part runs locally.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VieNeu-TTS review",
    "targetKeywords": [
      "vieneu tts review",
      "vieneu",
      "vietnamese text to speech",
      "vieneu-tts local",
      "vietnamese voice cloning",
      "vieneu v4",
      "vieneu download"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTS runs Vietnamese speech synthesis on your own computer, but only up to the v3 model.** **The v4 model the maker promotes is closed and works through VieNeu’s servers.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does VieNeu-TTS work offline?",
        "answer": "The open v3 Turbo package runs on your machine after the model is downloaded. The v4 model is available only through the vieneu.io web app and API, so text and samples go to VieNeu’s servers there.",
        "bullets": [
          "Apache-2.0 code and v3 Turbo model.",
          "Vietnamese and English, with 25 preset voices.",
          "Cloning from a 3 to 8 second clip.",
          "Release 3.9.1, dated 23 December 2026."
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
        "label": "Before You Install VieNeu-TTS",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is VieNeu-TTS?",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS is an open text-to-speech model and SDK for Vietnamese and English that can clone a voice from a short clip."
          },
          {
            "type": "plain-terms",
            "text": "You type text and it reads it aloud, on your computer if you use the open v3 version."
          }
        ],
        "items": [
          "Maintenance: release 3.9.1 (23 December 2026), so no stale-project warning applies.",
          "Open model: v3 Turbo on CPU or NVIDIA GPU; v3 Nano preview for weak hardware.",
          "Closed model: v4, only through vieneu.io and its API.",
          "Licence: Apache-2.0 for the repository and the v3 Turbo model package."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the repository, the model card and the vieneu.io pages, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked VieNeu-TTS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install VieNeu-TTS",
        "content": "**Decide first whether your text may leave your computer.**",
        "items": [
          "Not said up front: the v4 quality shown on the site is not in the download; the [README](https://github.com/pnnbao97/VieNeu-TTS#readme) says v4 is proprietary and will not be open-sourced.",
          "Audio watermarking is optional in the open package: the [code](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py) applies it only if the separate watermark extra is installed.",
          "Clone only your own voice or one you have permission for; the [model card](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) makes this your responsibility.",
          "On older CPUs without VNNI, the README warns that the faster int8 mode can produce garbled audio.",
          "Alternatives: [Piper TTS](/power-local-llm/piper-tts-review) for lightweight CPU speech, [Voicebox](/power-local-llm/voicebox-review) for a desktop voice studio."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "What Is VieNeu-TTS?",
        "content": [
          "**VieNeu-TTS turns text into speech, with preset voices or a voice cloned from a short reference clip.** It includes a Python SDK, a browser interface and an OpenAI-compatible streaming server.",
          "The maker also offers a VieNeu desktop app for Windows. The site says a free version exists and a paid licence unlocks all voices and features; the app is separate from the open repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The open package is free; install it with pip or from the repository.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Python package",
            "Details": "pip install vieneu"
          },
          {
            "Item": "From source",
            "Details": "uv sync, then uv run vieneu-web"
          },
          {
            "Item": "Docker",
            "Details": "CPU and GPU profiles"
          },
          {
            "Item": "Windows app",
            "Details": "[Download page](https://www.vieneu.io/#/download); release 0.19.8 on GitHub"
          },
          {
            "Item": "Source code",
            "Details": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), Apache-2.0"
          },
          {
            "Item": "Model",
            "Details": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache-2.0"
          },
          {
            "Item": "Operator of vieneu.io",
            "Details": "Darkly Technologies Company Limited, Ho Chi Minh City"
          },
          {
            "Item": "Privacy policy",
            "Details": "[vieneu.io](https://www.vieneu.io/#/legal/privacy), in Vietnamese"
          }
        ],
        "note": "Package release 3.9.1; the [desktop release notes](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8) name Darkly Technologies as the signing publisher."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the README and model card; none has been tested here.**"
        ],
        "items": [
          "**25 preset voices** covering northern, central and southern Vietnamese accents.",
          "**Voice cloning** from a 3 to 8 second clip with denoising.",
          "**Streaming server** compatible with OpenAI’s speech endpoint.",
          "**Emotion cues** such as laughter or sighs, marked experimental.",
          "**LoRA fine-tuning** of your own voice on one graphics card."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**A CPU is enough; an NVIDIA GPU is much faster.**"
        ],
        "items": [
          "The maker reports a real-time factor of about 0.5, roughly twice as fast as real time, on a 12th generation Intel Core i5.",
          "On an RTX 3060 it reports about 115 ms to first audio and a real-time factor near 0.02 for batched work.",
          "The GPU path needs PyTorch and CUDA; the CPU path runs on ONNX Runtime without PyTorch.",
          "The maker notes that v3 Nano trades quality for speed, mostly on English text."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The open package synthesises on your machine; a search of its source found no analytics library.** Model files are downloaded from Hugging Face.",
          "The web app and API are different. Per the [privacy policy](https://www.vieneu.io/#/legal/privacy), text and cloning samples are sent to VieNeu’s processing servers, output is stored in your library, and some features pass content to outside language model providers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the sources, not from monitoring network traffic. The desktop app was not examined at code level because it is not part of the repository."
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
            "App": "[Voicebox](/power-local-llm/voicebox-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop voice studio with several engines, dictation and cloning"
          },
          {
            "App": "[Piper TTS](/power-local-llm/piper-tts-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Light multilingual speech that runs on a CPU"
          },
          {
            "App": "[Fish Speech](/power-local-llm/fish-speech-review)",
            "Platforms": "Linux, WSL",
            "Price / license": "Fish Audio licence",
            "Key difference": "Expressive speech and cloning under a research licence"
          }
        ],
        "note": "Check which languages each project supports; none was tested against VieNeu-TTS."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use the voices commercially?",
            "a": "The model card says the preset voices and their output may be used commercially under Apache-2.0. Voices you clone need the speaker’s permission."
          },
          {
            "q": "Do I need a GPU?",
            "a": "No. The maker says the torch-free CPU install runs v3 Turbo faster than real time."
          },
          {
            "q": "Is v4 open source?",
            "a": "No. The maker says v4 is proprietary because of the risk of misuse of its cloning."
          },
          {
            "q": "Which languages are covered?",
            "a": "Vietnamese and English, including mixed sentences."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VieNeu-TTS is an actively developed, Apache-2.0 option for Vietnamese speech that runs on ordinary hardware. The thing to keep straight is the split: v3 is yours to run, v4 is a hosted service with its own privacy terms. Use the open package for private text, and judge its quality on your own material before relying on it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) and [release 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1), read 25 December 2026.",
          "[Model card](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) and [watermark code](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py), read 25 December 2026.",
          "[vieneu.io](https://www.vieneu.io/) with [privacy policy](https://www.vieneu.io/#/legal/privacy) and [desktop release notes](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Voicebox Review](/power-local-llm/voicebox-review) — local voice studio.",
          "[Piper TTS Review](/power-local-llm/piper-tts-review) — lightweight speech.",
          "[Fish Speech Review](/power-local-llm/fish-speech-review) — expressive speech model.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "VieNeu-TTS Review: Local Is v3, v4 Is Cloud Only",
    "description": "VieNeu-TTS review: Vietnamese text-to-speech on your own computer. What the open v3 model does, what stays cloud-only in v4, licences and needs.",
    "url": "https://www.promptquorum.com/power-local-llm/vieneu-tts-review",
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
      "audienceType": "Developers and creators who need Vietnamese speech"
    },
    "about": [
      {
        "@type": "SoftwareApplication",
        "name": "VieNeu-TTS"
      },
      {
        "@type": "Thing",
        "name": "Text to speech"
      },
      {
        "@type": "Thing",
        "name": "Voice cloning"
      },
      {
        "@type": "Thing",
        "name": "Vietnamese language"
      }
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.promptquorum.com/power-local-llm/vieneu-tts-review"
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
        "name": "VieNeu-TTS Review",
        "item": "https://www.promptquorum.com/power-local-llm/vieneu-tts-review"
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
    "title": "VieNeu-TTS Review: lokal nur v3, v4 aus der Cloud",
    "seoTitle": "VieNeu-TTS Review: lokal nur v3, v4 aus der Cloud",
    "intro": "VieNeu-TTS ist ein Sprachsynthese-Modell für Vietnamesisch und Englisch mit Stimmklonen, unter Apache-2.0 veröffentlicht von Pham Nguyen Ngoc Bao. Das offene [Repository](https://github.com/pnnbao97/VieNeu-TTS) enthält v3 Turbo, das auf Ihrem Rechner läuft; das neuere v4 ist proprietär und nur über [vieneu.io](https://www.vieneu.io/) verfügbar. Das neueste Paket-Release ist 3.9.1 vom 23. Dezember 2026. PromptQuorum hat Repository, Modellkarte und Website gelesen, VieNeu-TTS aber weder installiert noch getestet.",
    "metaDescription": "VieNeu-TTS Review: vietnamesische Sprachausgabe auf dem eigenen Rechner. Was das offene v3 kann, was bei v4 nur in der Cloud läuft, Lizenzen, Bedarf.",
    "twitterDescription": "VieNeu-TTS: Das offene v3 läuft lokal, das neuere v4 nur in der Cloud. Was das für den Datenschutz heißt.",
    "audience": "Für Entwickler und Creator, die vietnamesische Sprachausgabe brauchen und wissen wollen, was lokal läuft.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VieNeu-TTS Review",
    "targetKeywords": [
      "vieneu tts review",
      "vieneu",
      "vietnamesische sprachausgabe",
      "vieneu-tts lokal",
      "vietnamesisch stimme klonen",
      "vieneu v4",
      "vieneu download"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTS erzeugt vietnamesische Sprache auf Ihrem Rechner, aber nur bis zum Modell v3.** **Das beworbene v4 ist geschlossen und läuft über die Server von VieNeu.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert VieNeu-TTS offline?",
        "answer": "Das offene Paket v3 Turbo läuft nach dem Modell-Download auf Ihrem Gerät. v4 gibt es nur über Web-App und API von vieneu.io; dort gehen Text und Stimmproben an die Server von VieNeu.",
        "bullets": [
          "Code und Modell v3 Turbo unter Apache-2.0.",
          "Vietnamesisch und Englisch, 25 Stimmen.",
          "Klonen aus 3 bis 8 Sekunden Audio.",
          "Release 3.9.1 vom 23. Dezember 2026."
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
        "label": "Vor der Installation von VieNeu-TTS",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist VieNeu-TTS?",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS ist ein offenes Sprachsynthese-Modell mit SDK für Vietnamesisch und Englisch, das eine Stimme aus einem kurzen Ausschnitt klonen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben Text ein und hören ihn vorgelesen, mit dem offenen v3 auf Ihrem eigenen Rechner."
          }
        ],
        "items": [
          "Pflege: Release 3.9.1 (23. Dezember 2026), daher keine Warnung vor einem stillen Projekt.",
          "Offenes Modell: v3 Turbo auf CPU oder NVIDIA-GPU; v3 Nano als Vorschau für schwache Hardware.",
          "Geschlossenes Modell: v4, nur über vieneu.io und dessen API.",
          "Lizenz: Apache-2.0 für Repository und Modellpaket v3 Turbo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Übersicht stützt sich auf Repository, Modellkarte und die Seiten von vieneu.io, gelesen am 25. Dezember 2026. PromptQuorum hat VieNeu-TTS nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von VieNeu-TTS",
        "content": "**Entscheiden Sie zuerst, ob Ihr Text den Rechner verlassen darf.**",
        "items": [
          "Nicht sofort ersichtlich: Die auf der Website gezeigte v4-Qualität steckt nicht im Download; laut [README](https://github.com/pnnbao97/VieNeu-TTS#readme) ist v4 proprietär und wird nicht offengelegt.",
          "Das Wasserzeichen ist im offenen Paket optional: Der [Code](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py) setzt es nur, wenn das separate Extra watermark installiert ist.",
          "Klonen Sie nur die eigene Stimme oder eine mit Erlaubnis; die [Modellkarte](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) legt die Verantwortung bei Ihnen ab.",
          "Auf älteren CPUs ohne VNNI kann laut README der schnellere int8-Modus verzerrtes Audio erzeugen.",
          "Alternativen: [Piper TTS](/de/power-local-llm/piper-tts-review) für leichte CPU-Sprache, [Voicebox](/de/power-local-llm/voicebox-review) als Desktop-Stimmstudio."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "Was ist VieNeu-TTS?",
        "content": [
          "**VieNeu-TTS macht aus Text Sprache, mit fertigen Stimmen oder einer aus einem kurzen Ausschnitt geklonten.** Dazu gehören ein Python-SDK, eine Browser-Oberfläche und ein OpenAI-kompatibler Streaming-Server.",
          "Der Anbieter hat außerdem eine VieNeu-Desktop-App für Windows. Laut Website gibt es eine kostenlose Version, eine Lizenz schaltet alle Stimmen und Funktionen frei; die App gehört nicht zum offenen Repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Das offene Paket ist kostenlos; Installation per pip oder aus dem Repository.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Python-Paket",
            "Angaben": "pip install vieneu"
          },
          {
            "Punkt": "Aus dem Quellcode",
            "Angaben": "uv sync, dann uv run vieneu-web"
          },
          {
            "Punkt": "Docker",
            "Angaben": "Profile für CPU und GPU"
          },
          {
            "Punkt": "Windows-App",
            "Angaben": "[Download-Seite](https://www.vieneu.io/#/download); Release 0.19.8 auf GitHub"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), Apache-2.0"
          },
          {
            "Punkt": "Modell",
            "Angaben": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache-2.0"
          },
          {
            "Punkt": "Betreiber von vieneu.io",
            "Angaben": "Darkly Technologies Company Limited, Ho-Chi-Minh-Stadt"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[vieneu.io](https://www.vieneu.io/#/legal/privacy), auf Vietnamesisch"
          }
        ],
        "note": "Paket-Release 3.9.1; die [Hinweise zum Desktop-Release](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8) nennen Darkly Technologies als signierenden Herausgeber."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen aus README und Modellkarte; keine wurde hier getestet.**"
        ],
        "items": [
          "**25 fertige Stimmen** mit nord-, mittel- und südvietnamesischem Akzent.",
          "**Stimmklonen** aus 3 bis 8 Sekunden mit Rauschentfernung.",
          "**Streaming-Server**, kompatibel zum Sprach-Endpunkt von OpenAI.",
          "**Emotionssignale** wie Lachen oder Seufzen, als experimentell markiert.",
          "**LoRA-Feintuning** einer eigenen Stimme auf einer Grafikkarte."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Eine CPU genügt; eine NVIDIA-GPU ist deutlich schneller.**"
        ],
        "items": [
          "Der Entwickler nennt etwa einen Echtzeitfaktor von 0,5 auf einem Intel Core i5 der 12. Generation.",
          "Auf einer RTX 3060 nennt er etwa 115 ms bis zum ersten Ton und einen Echtzeitfaktor nahe 0,02 im Stapelbetrieb.",
          "Der GPU-Weg braucht PyTorch und CUDA; der CPU-Weg läuft mit ONNX Runtime ohne PyTorch.",
          "Laut Entwickler opfert v3 Nano Qualität für Tempo, vor allem bei englischem Text."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Das offene Paket synthetisiert auf Ihrem Rechner; eine Suche im Quellcode fand keine Analyse-Bibliothek.** Modelldateien kommen von Hugging Face.",
          "Web-App und API sind etwas anderes. Laut [Datenschutzerklärung](https://www.vieneu.io/#/legal/privacy) gehen Text und Klonproben an die Verarbeitungsserver von VieNeu, Ergebnisse liegen in Ihrer Bibliothek, und manche Funktionen geben Inhalte an externe Sprachmodell-Anbieter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das ergibt sich aus den Quellen, nicht aus einer Netzwerkmessung. Die Desktop-App wurde nicht auf Code-Ebene geprüft, da sie nicht im Repository liegt."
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
            "App": "[Voicebox](/de/power-local-llm/voicebox-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-Stimmstudio mit mehreren Engines, Diktat und Klonen"
          },
          {
            "App": "[Piper TTS](/de/power-local-llm/piper-tts-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Leichte mehrsprachige Sprache auf der CPU"
          },
          {
            "App": "[Fish Speech](/de/power-local-llm/fish-speech-review)",
            "Plattformen": "Linux, WSL",
            "Preis / Lizenz": "Fish Audio Lizenz",
            "Wichtigster Unterschied": "Ausdrucksstarke Sprache und Klonen unter Forschungslizenz"
          }
        ],
        "note": "Prüfen Sie die unterstützten Sprachen; keines wurde gegen VieNeu-TTS getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Darf ich die Stimmen kommerziell nutzen?",
            "a": "Laut Modellkarte dürfen die fertigen Stimmen und ihre Ausgaben unter Apache-2.0 kommerziell genutzt werden. Für geklonte Stimmen brauchen Sie die Erlaubnis der Person."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Nein. Laut Entwickler läuft v3 Turbo mit der CPU-Installation ohne PyTorch schneller als in Echtzeit."
          },
          {
            "q": "Ist v4 quelloffen?",
            "a": "Nein. Der Entwickler nennt v4 proprietär, wegen der Missbrauchsgefahr seines Klonens."
          },
          {
            "q": "Welche Sprachen gibt es?",
            "a": "Vietnamesisch und Englisch, auch gemischt in einem Satz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "VieNeu-TTS ist eine aktiv entwickelte Option unter Apache-2.0 für vietnamesische Sprache auf gewöhnlicher Hardware. Wichtig ist die Trennung: v3 betreiben Sie selbst, v4 ist ein gehosteter Dienst mit eigenen Datenschutzregeln. Für vertrauliche Texte nehmen Sie das offene Paket und prüfen die Qualität an eigenem Material."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) und [Release 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1), gelesen am 25. Dezember 2026.",
          "[Modellkarte](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) und [Wasserzeichen-Code](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py), gelesen am 25. Dezember 2026.",
          "[vieneu.io](https://www.vieneu.io/) mit [Datenschutzerklärung](https://www.vieneu.io/#/legal/privacy) und [Desktop-Release-Hinweisen](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Voicebox Review](/de/power-local-llm/voicebox-review) — lokales Stimmstudio.",
          "[Piper TTS Review](/de/power-local-llm/piper-tts-review) — leichte Sprachausgabe.",
          "[Fish Speech Review](/de/power-local-llm/fish-speech-review) — ausdrucksstarkes Sprachmodell.",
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
    "title": "VieNeu-TTS : v3 en local, v4 seulement en cloud",
    "seoTitle": "Avis VieNeu-TTS : v3 en local, v4 en cloud seulement",
    "intro": "VieNeu-TTS est un modèle de synthèse vocale vietnamien et anglais avec clonage de voix, publié sous Apache-2.0 par Pham Nguyen Ngoc Bao. Le [dépôt](https://github.com/pnnbao97/VieNeu-TTS) ouvert contient la v3 Turbo, qui tourne sur votre ordinateur ; la v4, plus récente, est propriétaire et proposée uniquement via [vieneu.io](https://www.vieneu.io/). La dernière version du paquet est la 3.9.1 du 23 décembre 2026. PromptQuorum a lu le dépôt, la fiche du modèle et le site, sans installer ni tester VieNeu-TTS.",
    "metaDescription": "Avis VieNeu-TTS : voix vietnamienne sur votre ordinateur. Ce que fait la v3 ouverte, ce qui reste en cloud avec la v4, licences et configuration.",
    "twitterDescription": "VieNeu-TTS : la v3 ouverte tourne en local, la v4 seulement en cloud. Ce que cela change pour vos données.",
    "audience": "Pour les développeurs et créateurs qui ont besoin de voix vietnamienne et veulent savoir ce qui tourne en local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis VieNeu-TTS",
    "targetKeywords": [
      "avis vieneu tts",
      "vieneu",
      "synthèse vocale vietnamienne",
      "vieneu-tts en local",
      "cloner une voix vietnamienne",
      "vieneu v4",
      "télécharger vieneu"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTS produit de la voix vietnamienne sur votre ordinateur, mais seulement jusqu’au modèle v3.** **La v4 mise en avant est fermée et passe par les serveurs de VieNeu.**",
    "quickAnswerTop": {
      "fr": {
        "question": "VieNeu-TTS fonctionne-t-il hors ligne ?",
        "answer": "Le paquet ouvert v3 Turbo tourne sur votre machine une fois le modèle téléchargé. La v4 n’existe que via l’application web et l’API de vieneu.io : texte et échantillons y partent vers les serveurs de VieNeu.",
        "bullets": [
          "Code et modèle v3 Turbo sous Apache-2.0.",
          "Vietnamien et anglais, 25 voix prêtes.",
          "Clonage à partir de 3 à 8 secondes.",
          "Version 3.9.1 du 23 décembre 2026."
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
        "label": "Avant d’installer VieNeu-TTS",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que VieNeu-TTS ?",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS est un modèle et un SDK de synthèse vocale ouverts pour le vietnamien et l’anglais, capables de cloner une voix à partir d’un court extrait."
          },
          {
            "type": "plain-terms",
            "text": "Vous tapez du texte et il est lu à voix haute, sur votre ordinateur avec la version ouverte v3."
          }
        ],
        "items": [
          "Maintenance : version 3.9.1 (23 décembre 2026), donc pas d’avertissement de projet inactif.",
          "Modèle ouvert : v3 Turbo sur CPU ou GPU NVIDIA ; v3 Nano en préversion pour matériel modeste.",
          "Modèle fermé : v4, uniquement via vieneu.io et son API.",
          "Licence : Apache-2.0 pour le dépôt et le paquet du modèle v3 Turbo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette fiche s’appuie sur le dépôt, la fiche du modèle et les pages de vieneu.io, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré VieNeu-TTS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer VieNeu-TTS",
        "content": "**Décidez d’abord si votre texte peut quitter votre ordinateur.**",
        "items": [
          "Peu visible au départ : la qualité v4 montrée sur le site n’est pas dans le téléchargement ; selon le [README](https://github.com/pnnbao97/VieNeu-TTS#readme), la v4 est propriétaire et ne sera pas ouverte.",
          "Le tatouage audio est optionnel dans le paquet ouvert : le [code](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py) ne l’applique que si l’extra watermark est installé.",
          "Ne clonez que votre voix ou une voix autorisée ; la [fiche du modèle](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) vous en laisse la responsabilité.",
          "Sur les anciens CPU sans VNNI, le README avertit que le mode int8 plus rapide peut produire un son brouillé.",
          "Alternatives : [Piper TTS](/fr/power-local-llm/piper-tts-review) pour une voix légère sur CPU, [Voicebox](/fr/power-local-llm/voicebox-review) pour un studio vocal de bureau."
        ],
        "note": "Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "Qu’est-ce que VieNeu-TTS ?",
        "content": [
          "**VieNeu-TTS transforme du texte en parole, avec des voix prêtes ou une voix clonée à partir d’un court extrait.** Il comprend un SDK Python, une interface web et un serveur de streaming compatible OpenAI.",
          "L’auteur propose aussi une application VieNeu pour Windows. Le site indique une version gratuite et une licence payante qui débloque toutes les voix et fonctions ; elle ne fait pas partie du dépôt ouvert."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Le paquet ouvert est gratuit ; installation avec pip ou depuis le dépôt.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Paquet Python",
            "Détails": "pip install vieneu"
          },
          {
            "Élément": "Depuis les sources",
            "Détails": "uv sync, puis uv run vieneu-web"
          },
          {
            "Élément": "Docker",
            "Détails": "Profils CPU et GPU"
          },
          {
            "Élément": "Application Windows",
            "Détails": "[Page de téléchargement](https://www.vieneu.io/#/download) ; version 0.19.8 sur GitHub"
          },
          {
            "Élément": "Code source",
            "Détails": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), Apache-2.0"
          },
          {
            "Élément": "Modèle",
            "Détails": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache-2.0"
          },
          {
            "Élément": "Exploitant de vieneu.io",
            "Détails": "Darkly Technologies Company Limited, Hô Chi Minh-Ville"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[vieneu.io](https://www.vieneu.io/#/legal/privacy), en vietnamien"
          }
        ],
        "note": "Paquet 3.9.1 ; les [notes de la version de bureau](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8) désignent Darkly Technologies comme éditeur signataire."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent du README et de la fiche du modèle ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**25 voix prêtes** aux accents du nord, du centre et du sud du Vietnam.",
          "**Clonage** à partir de 3 à 8 secondes avec débruitage.",
          "**Serveur de streaming** compatible avec l’API vocale d’OpenAI.",
          "**Indications d’émotion** comme le rire ou le soupir, jugées expérimentales.",
          "**Affinage LoRA** de votre propre voix sur une carte graphique."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration et limites",
        "content": [
          "**Un CPU suffit ; un GPU NVIDIA est bien plus rapide.**"
        ],
        "items": [
          "L’auteur annonce un facteur temps réel d’environ 0,5 sur un Intel Core i5 de 12e génération.",
          "Sur une RTX 3060, environ 115 ms avant le premier son et un facteur proche de 0,02 par lots.",
          "La voie GPU exige PyTorch et CUDA ; la voie CPU utilise ONNX Runtime sans PyTorch.",
          "L’auteur précise que la v3 Nano sacrifie la qualité à la vitesse, surtout en anglais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Le paquet ouvert synthétise sur votre machine ; une recherche dans le code n’a trouvé aucune bibliothèque d’analyse.** Les fichiers du modèle viennent de Hugging Face.",
          "L’application web et l’API sont différentes. Selon la [politique de confidentialité](https://www.vieneu.io/#/legal/privacy), textes et échantillons de clonage vont aux serveurs de VieNeu, les résultats sont conservés dans votre bibliothèque et certaines fonctions transmettent du contenu à des fournisseurs de modèles de langage externes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cela résulte de la lecture des sources, non d’une surveillance réseau. L’application de bureau n’a pas été examinée au niveau du code, car elle n’est pas dans le dépôt."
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
            "Application": "[Voicebox](/fr/power-local-llm/voicebox-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Studio vocal de bureau avec plusieurs moteurs, dictée et clonage"
          },
          {
            "Application": "[Piper TTS](/fr/power-local-llm/piper-tts-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Voix multilingue légère sur CPU"
          },
          {
            "Application": "[Fish Speech](/fr/power-local-llm/fish-speech-review)",
            "Plateformes": "Linux, WSL",
            "Prix / licence": "Fish Audio (licence)",
            "Différence principale": "Voix expressive et clonage sous licence de recherche"
          }
        ],
        "note": "Vérifiez les langues prises en charge ; aucun n’a été testé face à VieNeu-TTS."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser les voix à des fins commerciales ?",
            "a": "La fiche du modèle indique que les voix prêtes et leur audio sont utilisables commercialement sous Apache-2.0. Une voix clonée exige l’accord de la personne."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Non. L’auteur indique que l’installation CPU sans PyTorch fait tourner la v3 Turbo plus vite que le temps réel."
          },
          {
            "q": "La v4 est-elle open source ?",
            "a": "Non. L’auteur la dit propriétaire en raison du risque d’abus de son clonage."
          },
          {
            "q": "Quelles langues ?",
            "a": "Vietnamien et anglais, y compris mélangés dans une phrase."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VieNeu-TTS est une option activement développée sous Apache-2.0 pour la voix vietnamienne sur du matériel courant. Le point à retenir est la séparation : la v3 tourne chez vous, la v4 est un service hébergé avec ses propres règles de confidentialité. Pour un texte sensible, utilisez le paquet ouvert et jugez la qualité sur vos contenus."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) et [version 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1), lus le 25 décembre 2026.",
          "[Fiche du modèle](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) et [code du tatouage](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py), lus le 25 décembre 2026.",
          "[vieneu.io](https://www.vieneu.io/) avec [politique de confidentialité](https://www.vieneu.io/#/legal/privacy) et [notes de la version de bureau](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8), lus le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Voicebox](/fr/power-local-llm/voicebox-review) — studio vocal local.",
          "[Avis Piper TTS](/fr/power-local-llm/piper-tts-review) — synthèse vocale légère.",
          "[Avis Fish Speech](/fr/power-local-llm/fish-speech-review) — modèle vocal expressif.",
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
    "title": "VieNeu-TTS: v3 en local, v4 solo en la nube",
    "seoTitle": "Reseña VieNeu-TTS: v3 en local, v4 solo en la nube",
    "intro": "VieNeu-TTS es un modelo de síntesis de voz en vietnamita e inglés con clonación, publicado bajo Apache-2.0 por Pham Nguyen Ngoc Bao. El [repositorio](https://github.com/pnnbao97/VieNeu-TTS) abierto incluye v3 Turbo, que funciona en tu equipo; la v4, más nueva, es propietaria y solo se ofrece en [vieneu.io](https://www.vieneu.io/). La última versión del paquete es la 3.9.1, del 23 de diciembre de 2026. PromptQuorum ha leído el repositorio, la ficha del modelo y la web, pero no ha instalado ni probado VieNeu-TTS.",
    "metaDescription": "Reseña de VieNeu-TTS: voz en vietnamita en tu equipo. Qué hace la v3 abierta, qué queda en la nube con la v4, licencias y requisitos de hardware.",
    "twitterDescription": "VieNeu-TTS: la v3 abierta funciona en local y la v4 solo en la nube. Qué implica para tu privacidad.",
    "audience": "Para desarrolladores y creadores que necesitan voz en vietnamita y quieren saber qué funciona en local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de VieNeu-TTS",
    "targetKeywords": [
      "reseña vieneu tts",
      "vieneu",
      "texto a voz vietnamita",
      "vieneu-tts en local",
      "clonar voz vietnamita",
      "vieneu v4",
      "descargar vieneu"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTS genera voz en vietnamita en tu equipo, pero solo hasta el modelo v3.** **La v4 que se promociona es cerrada y pasa por los servidores de VieNeu.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿VieNeu-TTS funciona sin conexión?",
        "answer": "El paquete abierto v3 Turbo funciona en tu equipo una vez descargado el modelo. La v4 solo está en la web y la API de vieneu.io, donde el texto y las muestras van a los servidores de VieNeu.",
        "bullets": [
          "Código y modelo v3 Turbo bajo Apache-2.0.",
          "Vietnamita e inglés, con 25 voces.",
          "Clonación con un clip de 3 a 8 segundos.",
          "Versión 3.9.1, del 23 de diciembre de 2026."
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
        "label": "Antes de instalar VieNeu-TTS",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es VieNeu-TTS?",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS es un modelo y SDK abiertos de texto a voz para vietnamita e inglés que puede clonar una voz a partir de un clip corto."
          },
          {
            "type": "plain-terms",
            "text": "Escribes texto y lo lee en voz alta, en tu equipo si usas la v3 abierta."
          }
        ],
        "items": [
          "Mantenimiento: versión 3.9.1 (23 de diciembre de 2026), así que no hay aviso de proyecto parado.",
          "Modelo abierto: v3 Turbo en CPU o GPU NVIDIA; v3 Nano en vista previa para equipos modestos.",
          "Modelo cerrado: v4, solo a través de vieneu.io y su API.",
          "Licencia: Apache-2.0 para el repositorio y el paquete del modelo v3 Turbo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el repositorio, la ficha del modelo y las páginas de vieneu.io, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido VieNeu-TTS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar VieNeu-TTS",
        "content": "**Decide primero si tu texto puede salir de tu equipo.**",
        "items": [
          "Lo que no se dice de entrada: la calidad v4 que muestra la web no está en la descarga; según el [README](https://github.com/pnnbao97/VieNeu-TTS#readme), la v4 es propietaria y no se abrirá.",
          "La marca de agua es opcional en el paquete abierto: el [código](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py) solo la aplica si está instalado el extra watermark.",
          "Clona solo tu voz o una con permiso; la [ficha del modelo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) deja la responsabilidad en ti.",
          "En CPU antiguas sin VNNI, el README advierte que el modo int8, más rápido, puede dar audio distorsionado.",
          "Alternativas: [Piper TTS](/es/power-local-llm/piper-tts-review) para voz ligera en CPU y [Voicebox](/es/power-local-llm/voicebox-review) como estudio de voz de escritorio."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "¿Qué es VieNeu-TTS?",
        "content": [
          "**VieNeu-TTS convierte texto en voz, con voces incluidas o una clonada de un clip corto.** Trae un SDK de Python, una interfaz web y un servidor de streaming compatible con OpenAI.",
          "El autor ofrece además una aplicación VieNeu para Windows. La web indica que hay versión gratuita y una licencia de pago que desbloquea todas las voces y funciones; no forma parte del repositorio abierto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El paquete abierto es gratis; se instala con pip o desde el repositorio.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Paquete de Python",
            "Detalles": "pip install vieneu"
          },
          {
            "Elemento": "Desde el código",
            "Detalles": "uv sync y luego uv run vieneu-web"
          },
          {
            "Elemento": "Docker",
            "Detalles": "Perfiles de CPU y GPU"
          },
          {
            "Elemento": "App para Windows",
            "Detalles": "[Página de descarga](https://www.vieneu.io/#/download); versión 0.19.8 en GitHub"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), Apache-2.0"
          },
          {
            "Elemento": "Modelo",
            "Detalles": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache-2.0"
          },
          {
            "Elemento": "Operador de vieneu.io",
            "Detalles": "Darkly Technologies Company Limited, Ciudad Ho Chi Minh"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[vieneu.io](https://www.vieneu.io/#/legal/privacy), en vietnamita"
          }
        ],
        "note": "Paquete 3.9.1; las [notas de la versión de escritorio](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8) citan a Darkly Technologies como editor firmante."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Estas funciones proceden del README y la ficha del modelo; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**25 voces incluidas** con acentos del norte, centro y sur de Vietnam.",
          "**Clonación** con un clip de 3 a 8 segundos y reducción de ruido.",
          "**Servidor de streaming** compatible con la API de voz de OpenAI.",
          "**Señales de emoción** como risa o suspiro, marcadas como experimentales.",
          "**Ajuste LoRA** de tu propia voz con una tarjeta gráfica."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**Basta una CPU; una GPU NVIDIA es mucho más rápida.**"
        ],
        "items": [
          "El autor indica un factor de tiempo real de unos 0,5 en un Intel Core i5 de 12.ª generación.",
          "En una RTX 3060, unos 115 ms hasta el primer audio y un factor cercano a 0,02 por lotes.",
          "La ruta con GPU necesita PyTorch y CUDA; la de CPU usa ONNX Runtime sin PyTorch.",
          "El autor señala que v3 Nano sacrifica calidad por velocidad, sobre todo en inglés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El paquete abierto sintetiza en tu equipo; una búsqueda en el código no halló bibliotecas de analítica.** Los archivos del modelo se descargan de Hugging Face.",
          "La web y la API son distintas. Según la [política de privacidad](https://www.vieneu.io/#/legal/privacy), el texto y las muestras de clonación van a los servidores de VieNeu, los resultados se guardan en tu biblioteca y algunas funciones envían contenido a proveedores externos de modelos de lenguaje."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto sale de leer las fuentes, no de vigilar la red. La aplicación de escritorio no se revisó a nivel de código porque no está en el repositorio."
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
            "Aplicación": "[Voicebox](/es/power-local-llm/voicebox-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Estudio de voz de escritorio con varios motores, dictado y clonación"
          },
          {
            "Aplicación": "[Piper TTS](/es/power-local-llm/piper-tts-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Voz multilingüe ligera que funciona en CPU"
          },
          {
            "Aplicación": "[Fish Speech](/es/power-local-llm/fish-speech-review)",
            "Plataformas": "Linux, WSL",
            "Precio / licencia": "Fish Audio (licencia)",
            "Diferencia clave": "Voz expresiva y clonación con licencia de investigación"
          }
        ],
        "note": "Comprueba qué idiomas admite cada uno; ninguno se probó frente a VieNeu-TTS."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar las voces con fines comerciales?",
            "a": "La ficha del modelo dice que las voces incluidas y su audio pueden usarse comercialmente bajo Apache-2.0. Las voces clonadas requieren permiso de la persona."
          },
          {
            "q": "¿Necesito GPU?",
            "a": "No. El autor indica que la instalación para CPU sin PyTorch ejecuta v3 Turbo más rápido que el tiempo real."
          },
          {
            "q": "¿La v4 es de código abierto?",
            "a": "No. El autor la declara propietaria por el riesgo de abuso de su clonación."
          },
          {
            "q": "¿Qué idiomas cubre?",
            "a": "Vietnamita e inglés, también mezclados en una frase."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "VieNeu-TTS es una opción activa bajo Apache-2.0 para voz en vietnamita en hardware corriente. Lo que conviene tener claro es la división: la v3 la ejecutas tú y la v4 es un servicio alojado con sus propias normas de privacidad. Para texto sensible usa el paquete abierto y juzga la calidad con tu propio material."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) y [versión 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1), consultados el 25 de diciembre de 2026.",
          "[Ficha del modelo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) y [código de marca de agua](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py), consultados el 25 de diciembre de 2026.",
          "[vieneu.io](https://www.vieneu.io/) con [política de privacidad](https://www.vieneu.io/#/legal/privacy) y [notas de la versión de escritorio](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8), consultados el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — estudio de voz local.",
          "[Reseña de Piper TTS](/es/power-local-llm/piper-tts-review) — voz ligera.",
          "[Reseña de Fish Speech](/es/power-local-llm/fish-speech-review) — modelo de voz expresivo.",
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
    "title": "VieNeu-TTS: v3 no computador, v4 só na nuvem",
    "seoTitle": "Análise VieNeu-TTS: v3 no computador, v4 na nuvem",
    "intro": "O VieNeu-TTS é um modelo de síntese de voz em vietnamita e inglês com clonagem, publicado sob Apache-2.0 por Pham Nguyen Ngoc Bao. O [repositório](https://github.com/pnnbao97/VieNeu-TTS) aberto traz o v3 Turbo, que roda no seu computador; o v4, mais novo, é proprietário e oferecido só em [vieneu.io](https://www.vieneu.io/). A versão mais recente do pacote é a 3.9.1, de 23 de dezembro de 2026. O PromptQuorum leu o repositório, a ficha do modelo e o site, mas não instalou nem testou o VieNeu-TTS.",
    "metaDescription": "Análise do VieNeu-TTS: voz em vietnamita no seu computador. O que faz o v3 aberto, o que fica só na nuvem com o v4, as licenças e os requisitos.",
    "twitterDescription": "VieNeu-TTS: o v3 aberto roda localmente e o v4 só na nuvem. O que isso muda para a privacidade.",
    "audience": "Para desenvolvedores e criadores que precisam de voz em vietnamita e querem saber o que roda localmente.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise VieNeu-TTS",
    "targetKeywords": [
      "análise vieneu tts",
      "vieneu",
      "texto para voz vietnamita",
      "vieneu-tts local",
      "clonar voz vietnamita",
      "vieneu v4",
      "baixar vieneu"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**O VieNeu-TTS gera voz em vietnamita no seu computador, mas só até o modelo v3.** **O v4 divulgado é fechado e passa pelos servidores da VieNeu.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O VieNeu-TTS funciona offline?",
        "answer": "O pacote aberto v3 Turbo roda na sua máquina depois de baixar o modelo. O v4 só existe no app web e na API de vieneu.io, onde texto e amostras vão para os servidores da VieNeu.",
        "bullets": [
          "Código e modelo v3 Turbo sob Apache-2.0.",
          "Vietnamita e inglês, com 25 vozes.",
          "Clonagem a partir de 3 a 8 segundos.",
          "Versão 3.9.1, de 23 de dezembro de 2026."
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
        "label": "Antes de instalar o VieNeu-TTS",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o VieNeu-TTS?",
        "anchor": "what-is-vieneu-tts"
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
            "text": "O VieNeu-TTS é um modelo e SDK abertos de texto para voz em vietnamita e inglês que pode clonar uma voz a partir de um trecho curto."
          },
          {
            "type": "plain-terms",
            "text": "Você digita o texto e ele é lido em voz alta, no seu computador se usar o v3 aberto."
          }
        ],
        "items": [
          "Manutenção: versão 3.9.1 (23 de dezembro de 2026), portanto sem aviso de projeto parado.",
          "Modelo aberto: v3 Turbo em CPU ou GPU NVIDIA; v3 Nano em prévia para hardware fraco.",
          "Modelo fechado: v4, só por vieneu.io e sua API.",
          "Licença: Apache-2.0 para o repositório e o pacote do modelo v3 Turbo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório, na ficha do modelo e nas páginas de vieneu.io, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o VieNeu-TTS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o VieNeu-TTS",
        "content": "**Decida primeiro se o seu texto pode sair do computador.**",
        "items": [
          "Não é dito de início: a qualidade v4 mostrada no site não vem no download; segundo o [README](https://github.com/pnnbao97/VieNeu-TTS#readme), o v4 é proprietário e não será aberto.",
          "A marca d’água é opcional no pacote aberto: o [código](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py) só a aplica se o extra watermark estiver instalado.",
          "Clone apenas a sua voz ou uma com permissão; a [ficha do modelo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) deixa a responsabilidade com você.",
          "Em CPUs antigas sem VNNI, o README avisa que o modo int8, mais rápido, pode gerar áudio distorcido.",
          "Alternativas: [Piper TTS](/pt/power-local-llm/piper-tts-review) para voz leve na CPU e [Voicebox](/pt/power-local-llm/voicebox-review) como estúdio de voz de desktop."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "O que é o VieNeu-TTS?",
        "content": [
          "**O VieNeu-TTS transforma texto em fala, com vozes prontas ou uma clonada de um trecho curto.** Inclui um SDK em Python, uma interface web e um servidor de streaming compatível com a OpenAI.",
          "O autor também oferece um app VieNeu para Windows. O site informa uma versão gratuita e uma licença paga que libera todas as vozes e funções; ele não faz parte do repositório aberto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O pacote aberto é gratuito; instale com pip ou a partir do repositório.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Pacote Python",
            "Detalhes": "pip install vieneu"
          },
          {
            "Item": "A partir do código",
            "Detalhes": "uv sync e depois uv run vieneu-web"
          },
          {
            "Item": "Docker",
            "Detalhes": "Perfis de CPU e GPU"
          },
          {
            "Item": "App para Windows",
            "Detalhes": "[Página de download](https://www.vieneu.io/#/download); versão 0.19.8 no GitHub"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), Apache-2.0"
          },
          {
            "Item": "Modelo",
            "Detalhes": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache-2.0"
          },
          {
            "Item": "Operador do vieneu.io",
            "Detalhes": "Darkly Technologies Company Limited, Cidade de Ho Chi Minh"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[vieneu.io](https://www.vieneu.io/#/legal/privacy), em vietnamita"
          }
        ],
        "note": "Pacote 3.9.1; as [notas da versão de desktop](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8) citam a Darkly Technologies como publicadora que assina."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Estas funções vêm do README e da ficha do modelo; nenhuma foi testada aqui.**"
        ],
        "items": [
          "**25 vozes prontas** com sotaques do norte, centro e sul do Vietnã.",
          "**Clonagem** a partir de 3 a 8 segundos com redução de ruído.",
          "**Servidor de streaming** compatível com a API de voz da OpenAI.",
          "**Marcas de emoção** como riso ou suspiro, marcadas como experimentais.",
          "**Ajuste LoRA** da sua própria voz em uma placa de vídeo."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**Uma CPU basta; uma GPU NVIDIA é bem mais rápida.**"
        ],
        "items": [
          "O autor informa fator de tempo real de cerca de 0,5 em um Intel Core i5 de 12ª geração.",
          "Numa RTX 3060, cerca de 115 ms até o primeiro som e fator próximo de 0,02 em lotes.",
          "O caminho com GPU exige PyTorch e CUDA; o de CPU usa ONNX Runtime sem PyTorch.",
          "O autor diz que o v3 Nano troca qualidade por velocidade, sobretudo em inglês."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O pacote aberto sintetiza na sua máquina; uma busca no código não encontrou biblioteca de análise de uso.** Os arquivos do modelo vêm do Hugging Face.",
          "O app web e a API são outra coisa. Segundo a [política de privacidade](https://www.vieneu.io/#/legal/privacy), texto e amostras de clonagem vão para os servidores da VieNeu, os resultados ficam na sua biblioteca e algumas funções enviam conteúdo a provedores externos de modelos de linguagem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isso vem da leitura das fontes, não de monitoramento de rede. O app de desktop não foi examinado no código porque não está no repositório."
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
            "App": "[Voicebox](/pt/power-local-llm/voicebox-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Estúdio de voz de desktop com vários motores, ditado e clonagem"
          },
          {
            "App": "[Piper TTS](/pt/power-local-llm/piper-tts-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Voz multilíngue leve que roda na CPU"
          },
          {
            "App": "[Fish Speech](/pt/power-local-llm/fish-speech-review)",
            "Plataformas": "Linux, WSL",
            "Preço / licença": "Fish Audio (licença)",
            "Principal diferença": "Voz expressiva e clonagem sob licença de pesquisa"
          }
        ],
        "note": "Confira os idiomas de cada um; nenhum foi testado contra o VieNeu-TTS."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar as vozes comercialmente?",
            "a": "A ficha do modelo diz que as vozes prontas e o áudio gerado podem ser usados comercialmente sob Apache-2.0. Vozes clonadas exigem permissão da pessoa."
          },
          {
            "q": "Preciso de GPU?",
            "a": "Não. O autor diz que a instalação para CPU sem PyTorch roda o v3 Turbo mais rápido que o tempo real."
          },
          {
            "q": "O v4 é de código aberto?",
            "a": "Não. O autor o declara proprietário pelo risco de abuso da clonagem."
          },
          {
            "q": "Quais idiomas?",
            "a": "Vietnamita e inglês, inclusive misturados na mesma frase."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O VieNeu-TTS é uma opção ativa sob Apache-2.0 para voz em vietnamita em hardware comum. O ponto a guardar é a divisão: o v3 você executa, o v4 é um serviço hospedado com regras próprias de privacidade. Para texto sensível, use o pacote aberto e julgue a qualidade com seu próprio material."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) e [versão 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1), lidos em 25 de dezembro de 2026.",
          "[Ficha do modelo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) e [código de marca d’água](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py), lidos em 25 de dezembro de 2026.",
          "[vieneu.io](https://www.vieneu.io/) com [política de privacidade](https://www.vieneu.io/#/legal/privacy) e [notas da versão de desktop](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8), lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — estúdio de voz local.",
          "[Análise do Piper TTS](/pt/power-local-llm/piper-tts-review) — voz leve.",
          "[Análise do Fish Speech](/pt/power-local-llm/fish-speech-review) — modelo de voz expressivo.",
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
    "title": "VieNeu-TTSレビュー：ローカルはv3、v4はクラウド",
    "seoTitle": "VieNeu-TTSレビュー：ローカルはv3、v4はクラウド",
    "intro": "VieNeu-TTSはPham Nguyen Ngoc Bao氏がApache-2.0で公開する、声の複製に対応したベトナム語・英語の音声合成モデルです。公開[リポジトリ](https://github.com/pnnbao97/VieNeu-TTS)にあるのは手元で動くv3 Turboで、新しいv4は非公開モデルで[vieneu.io](https://www.vieneu.io/)経由のみの提供です。パッケージの最新版は2026年12月23日の3.9.1です。PromptQuorumはリポジトリ、モデルカード、サイトを確認しましたが、VieNeu-TTSを導入も検証もしていません。",
    "metaDescription": "VieNeu-TTSレビュー。手元で動くベトナム語の音声合成で、公開版v3でできること、v4がクラウド限定である点、ライセンスと動作条件を解説します。",
    "twitterDescription": "VieNeu-TTSは公開版v3がローカル、新しいv4はクラウド限定。データの扱いへの影響をまとめます。",
    "audience": "ベトナム語の読み上げが必要で、どこまで手元で動くかを知りたい開発者や制作者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VieNeu-TTS レビュー",
    "targetKeywords": [
      "vieneu",
      "vieneu tts",
      "ベトナム語 音声合成",
      "ベトナム語 読み上げ ローカル",
      "ベトナム語 声 クローン",
      "vieneu v4",
      "vieneu ダウンロード"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTSはベトナム語の音声合成を手元で実行できますが、対応するのはv3モデルまでです。** **宣伝されるv4は非公開で、VieNeuのサーバーで動きます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "VieNeu-TTSはオフラインで使えますか。",
        "answer": "公開版v3 Turboは、モデルを取得すれば手元の機器で動きます。v4はvieneu.ioのWebアプリとAPIのみで、テキストや声のサンプルはVieNeuのサーバーに送られます。",
        "bullets": [
          "コードとv3 TurboはApache-2.0。",
          "ベトナム語と英語、25の音声。",
          "3〜8秒の音声から複製。",
          "3.9.1は2026年12月23日公開。"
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
        "label": "VieNeu-TTSを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "VieNeu-TTSとは",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTSは、短い音声から声を複製できる、ベトナム語と英語の公開音声合成モデル兼SDKです。"
          },
          {
            "type": "plain-terms",
            "text": "文章を入力すると読み上げます。公開版v3なら手元のパソコンで動きます。"
          }
        ],
        "items": [
          "保守状況：3.9.1（2026年12月23日）があり、停滞の警告は不要です。",
          "公開モデル：CPUまたはNVIDIA GPUで動くv3 Turbo。非力な機器向けのv3 Nanoはプレビュー。",
          "非公開モデル：v4はvieneu.ioとAPIのみ。",
          "ライセンス：リポジトリとv3 TurboのモデルはApache-2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は2026年12月25日に確認したリポジトリ、モデルカード、vieneu.ioのページに基づきます。PromptQuorumはVieNeu-TTSを導入、実行、計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "VieNeu-TTSを入れる前に",
        "content": "**まず、テキストを外に出してよいかを決めてください。**",
        "items": [
          "最初には目立たない点：サイトで示されるv4の品質はダウンロード版にはありません。[README](https://github.com/pnnbao97/VieNeu-TTS#readme)によるとv4は非公開で、今後も公開されません。",
          "公開版の電子透かしは任意です。[コード](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py)は追加のwatermarkを入れた場合にのみ適用します。",
          "複製してよいのは自分の声か許可を得た声だけです。[モデルカード](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)はその責任を利用者に置いています。",
          "VNNI非対応の古いCPUでは、高速なint8モードで音が崩れることがあるとREADMEは注意しています。",
          "代替：軽いCPU読み上げなら[Piper TTS](/ja/power-local-llm/piper-tts-review)、デスクトップの音声スタジオなら[Voicebox](/ja/power-local-llm/voicebox-review)。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "VieNeu-TTSとは",
        "content": [
          "**VieNeu-TTSは、用意された音声か短い音声から複製した声で文章を読み上げます。** Python SDK、ブラウザ画面、OpenAI互換のストリーミングサーバーがあります。",
          "開発者はWindows向けのVieNeuアプリも提供しています。サイトによると無料版があり、有料ライセンスで全音声と全機能が使えます。公開リポジトリには含まれません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**公開パッケージは無料で、pipかリポジトリから導入します。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Pythonパッケージ",
            "内容": "pip install vieneu"
          },
          {
            "項目": "ソースから",
            "内容": "uv sync の後 uv run vieneu-web"
          },
          {
            "項目": "Docker",
            "内容": "CPU用とGPU用の構成"
          },
          {
            "項目": "Windowsアプリ",
            "内容": "[ダウンロードページ](https://www.vieneu.io/#/download)、GitHubに0.19.8"
          },
          {
            "項目": "ソースコード",
            "内容": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS)、Apache-2.0"
          },
          {
            "項目": "モデル",
            "内容": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)、Apache-2.0"
          },
          {
            "項目": "vieneu.ioの運営",
            "内容": "Darkly Technologies Company Limited（ホーチミン市）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[vieneu.io](https://www.vieneu.io/#/legal/privacy)（ベトナム語）"
          }
        ],
        "note": "パッケージは3.9.1です。[デスクトップ版の告知](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8)は署名者をDarkly Technologiesとしています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が説明する機能",
        "content": [
          "**以下はREADMEとモデルカードに基づく機能で、本サイトでは検証していません。**"
        ],
        "items": [
          "北部・中部・南部の発音を含む**25の音声**。",
          "ノイズ除去付きで3〜8秒から**声を複製**。",
          "OpenAIの音声APIと互換の**ストリーミングサーバー**。",
          "笑いやため息などの**感情表現**（実験的）。",
          "1枚のグラフィックカードで自分の声を**LoRA追加学習**。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作条件と制限",
        "content": [
          "**CPUだけでも動き、NVIDIA GPUならずっと高速です。**"
        ],
        "items": [
          "開発者は第12世代Core i5で実時間係数約0.5としています。",
          "RTX 3060では最初の音まで約115ミリ秒、一括処理の実時間係数は約0.02としています。",
          "GPU版はPyTorchとCUDAが必要で、CPU版はPyTorchなしのONNX Runtimeで動きます。",
          "v3 Nanoは速度と引き換えに品質が下がり、特に英語で顕著と開発者は述べています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**公開パッケージの合成は手元で行われ、ソースを検索しても解析ライブラリは見つかりませんでした。** モデルはHugging Faceから取得します。",
          "WebアプリとAPIは別です。[プライバシーポリシー](https://www.vieneu.io/#/legal/privacy)によると、テキストと複製用の音声はVieNeuの処理サーバーに送られ、結果はライブラリに保存され、一部の機能は外部の言語モデル事業者に内容を渡します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは資料の確認によるもので、通信の監視ではありません。デスクトップアプリはリポジトリにないため、コードは確認していません。"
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
            "アプリ": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "複数エンジン、音声入力、複製に対応するデスクトップ音声スタジオ"
          },
          {
            "アプリ": "[Piper TTS](/ja/power-local-llm/piper-tts-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / GPL-3.0",
            "主な違い": "CPUで動く軽量な多言語読み上げ"
          },
          {
            "アプリ": "[Fish Speech](/ja/power-local-llm/fish-speech-review)",
            "対応OS": "Linux, WSL",
            "価格／ライセンス": "Fish Audio （独自）",
            "主な違い": "研究ライセンスの表現力の高い音声と複製"
          }
        ],
        "note": "対応言語は各自で確認してください。VieNeu-TTSとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "音声を商用利用できますか。",
            "a": "モデルカードによると、用意された音声と出力はApache-2.0で商用利用できます。複製した声は本人の許可が必要です。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "いいえ。開発者によると、PyTorch不要のCPU版でもv3 Turboは実時間より速く動きます。"
          },
          {
            "q": "v4はオープンソースですか。",
            "a": "いいえ。開発者は複製の悪用の恐れから非公開としています。"
          },
          {
            "q": "対応言語は。",
            "a": "ベトナム語と英語で、混在した文にも対応します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "VieNeu-TTSは、一般的な機器でベトナム語を読み上げられる、開発が続くApache-2.0の選択肢です。要点は区分です。v3は自分で動かし、v4は独自のプライバシー条件を持つ提供サービスです。機密の文章は公開パッケージを使い、品質は自分の素材で確かめてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme)と[リリース3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1)、2026年12月25日確認。",
          "[モデルカード](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)と[透かしのコード](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py)、2026年12月25日確認。",
          "[vieneu.io](https://www.vieneu.io/)、[プライバシーポリシー](https://www.vieneu.io/#/legal/privacy)、[デスクトップ版の告知](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8)、2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Voiceboxレビュー](/ja/power-local-llm/voicebox-review) — ローカル音声スタジオ。",
          "[Piper TTSレビュー](/ja/power-local-llm/piper-tts-review) — 軽量な読み上げ。",
          "[Fish Speechレビュー](/ja/power-local-llm/fish-speech-review) — 表現力の高い音声モデル。",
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
    "title": "VieNeu-TTS 评测：本地只到 v3，v4 仅限云端",
    "seoTitle": "VieNeu-TTS 评测：本地只到 v3，v4 仅限云端",
    "intro": "VieNeu-TTS 是 Pham Nguyen Ngoc Bao 以 Apache-2.0 发布的越南语和英语语音合成模型，支持声音克隆。公开的[代码仓库](https://github.com/pnnbao97/VieNeu-TTS)提供可在本机运行的 v3 Turbo；更新的 v4 为专有模型，只通过 [vieneu.io](https://www.vieneu.io/) 提供。最新软件包版本为 2026 年 12 月 23 日的 3.9.1。PromptQuorum 阅读了仓库、模型卡和网站，未安装或测试 VieNeu-TTS。",
    "metaDescription": "VieNeu-TTS 评测：可在本机运行的越南语语音合成。本文说明公开的 v3 能做什么、v4 为何只能在云端使用、相关许可证、隐私政策，以及所需硬件配置。",
    "twitterDescription": "VieNeu-TTS：公开的 v3 在本机运行，新版 v4 仅限云端。对隐私有何影响。",
    "audience": "适合需要越南语语音、并想弄清哪些部分能在本地运行的开发者和创作者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VieNeu-TTS 评测",
    "targetKeywords": [
      "vieneu",
      "vieneu tts",
      "越南语语音合成",
      "越南语文字转语音 本地",
      "越南语声音克隆",
      "vieneu v4",
      "vieneu 下载"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTS 可以在你的电脑上合成越南语语音，但只限 v3 模型。** **官方主推的 v4 不开源，通过 VieNeu 的服务器运行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "VieNeu-TTS 能离线使用吗？",
        "answer": "公开的 v3 Turbo 软件包在下载模型后可在本机运行。v4 只能通过 vieneu.io 的网页应用和 API 使用，文本和声音样本会发到 VieNeu 的服务器。",
        "bullets": [
          "代码和 v3 Turbo 模型为 Apache-2.0。",
          "越南语和英语，内置 25 种声音。",
          "用 3 至 8 秒音频克隆声音。",
          "3.9.1 发布于 2026 年 12 月 23 日。"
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
        "label": "安装 VieNeu-TTS 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 VieNeu-TTS？",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS 是开放的越南语和英语语音合成模型与 SDK，可用一小段录音克隆声音。"
          },
          {
            "type": "plain-terms",
            "text": "输入文字，它读出来；使用公开的 v3 时就在你的电脑上完成。"
          }
        ],
        "items": [
          "维护情况：3.9.1（2026 年 12 月 23 日），因此不显示停更警告。",
          "开放模型：v3 Turbo 可用 CPU 或 NVIDIA GPU；v3 Nano 为面向低配硬件的预览版。",
          "封闭模型：v4 仅通过 vieneu.io 及其 API。",
          "许可证：仓库和 v3 Turbo 模型包为 Apache-2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据代码仓库、模型卡和 vieneu.io 页面，查阅于 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测速 VieNeu-TTS。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 VieNeu-TTS 之前",
        "content": "**先决定你的文本能否离开本机。**",
        "items": [
          "不易第一时间看到：网站展示的 v4 音质并不在下载版中；据 [README](https://github.com/pnnbao97/VieNeu-TTS#readme)，v4 为专有模型且不会开源。",
          "公开软件包的音频水印是可选的：[代码](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py)只在安装了 watermark 附加组件时才添加。",
          "只克隆自己的声音或已获许可的声音；[模型卡](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)将此责任交给使用者。",
          "README 提醒，在不支持 VNNI 的旧 CPU 上，更快的 int8 模式可能产生失真音频。",
          "替代方案：轻量 CPU 朗读可看 [Piper TTS](/zh/power-local-llm/piper-tts-review)，桌面语音工作室可看 [Voicebox](/zh/power-local-llm/voicebox-review)。"
        ],
        "note": "查阅于 2026 年 12 月 25 日。"
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "什么是 VieNeu-TTS？",
        "content": [
          "**VieNeu-TTS 把文字转成语音，可用内置声音，也可用短录音克隆的声音。** 附带 Python SDK、浏览器界面和兼容 OpenAI 的流式服务器。",
          "开发者还提供 Windows 版 VieNeu 应用。网站称有免费版，付费许可解锁全部声音和功能；它不在公开仓库中。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**公开软件包免费，可用 pip 或从仓库安装。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Python 软件包",
            "说明": "pip install vieneu"
          },
          {
            "项目": "源码安装",
            "说明": "uv sync 后执行 uv run vieneu-web"
          },
          {
            "项目": "Docker",
            "说明": "CPU 与 GPU 配置"
          },
          {
            "项目": "Windows 应用",
            "说明": "[下载页](https://www.vieneu.io/#/download)；GitHub 上为 0.19.8"
          },
          {
            "项目": "源代码",
            "说明": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS)，Apache-2.0"
          },
          {
            "项目": "模型",
            "说明": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)，Apache-2.0"
          },
          {
            "项目": "vieneu.io 运营方",
            "说明": "Darkly Technologies Company Limited（胡志明市）"
          },
          {
            "项目": "隐私政策",
            "说明": "[vieneu.io](https://www.vieneu.io/#/legal/privacy)，越南语"
          }
        ],
        "note": "软件包为 3.9.1；[桌面版发布说明](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8)称签名发布者为 Darkly Technologies。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下功能来自 README 和模型卡，本站均未测试。**"
        ],
        "items": [
          "**25 种内置声音**，涵盖越南北部、中部和南部口音。",
          "用 3 至 8 秒录音**克隆声音**，带降噪。",
          "兼容 OpenAI 语音接口的**流式服务器**。",
          "笑声、叹气等**情绪标记**（标为实验性）。",
          "用一张显卡对自己的声音做 **LoRA 微调**。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**只用 CPU 即可运行，NVIDIA GPU 快得多。**"
        ],
        "items": [
          "作者称在第 12 代 Intel Core i5 上实时率约 0.5。",
          "在 RTX 3060 上首段音频约 115 毫秒，批量实时率接近 0.02。",
          "GPU 路径需要 PyTorch 和 CUDA；CPU 路径使用不含 PyTorch 的 ONNX Runtime。",
          "作者称 v3 Nano 以质量换速度，英语文本尤其明显。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**公开软件包在本机合成，检索源代码未发现分析统计库。** 模型文件从 Hugging Face 下载。",
          "网页应用和 API 则不同。据[隐私政策](https://www.vieneu.io/#/legal/privacy)，文本和克隆样本会发送到 VieNeu 的处理服务器，结果保存在你的资料库中，部分功能会把内容交给外部语言模型服务商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上来自阅读资料，并非网络监测。桌面应用不在仓库中，因此未做代码层面的检查。"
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
            "应用": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "支持多引擎、听写和克隆的桌面语音工作室"
          },
          {
            "应用": "[Piper TTS](/zh/power-local-llm/piper-tts-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / GPL-3.0",
            "主要区别": "可在 CPU 上运行的轻量多语言朗读"
          },
          {
            "应用": "[Fish Speech](/zh/power-local-llm/fish-speech-review)",
            "平台": "Linux, WSL",
            "价格／许可证": "Fish Audio 许可证",
            "主要区别": "研究许可下的高表现力语音与克隆"
          }
        ],
        "note": "请自行确认各项目支持的语言；均未与 VieNeu-TTS 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "内置声音能商用吗？",
            "a": "模型卡称内置声音及其输出可按 Apache-2.0 商用。克隆的声音需要本人许可。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "不需要。作者称无 PyTorch 的 CPU 版运行 v3 Turbo 快于实时。"
          },
          {
            "q": "v4 开源吗？",
            "a": "不开源。作者称因其克隆能力有被滥用的风险而保持专有。"
          },
          {
            "q": "支持哪些语言？",
            "a": "越南语和英语，包括混合句子。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "VieNeu-TTS 是持续开发中的 Apache-2.0 越南语语音方案，普通硬件即可运行。需要分清的是：v3 由你自己运行，v4 是有独立隐私条款的托管服务。敏感文本请用公开软件包，并用自己的素材评估音质。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) 与 [3.9.1 版本](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1)，查阅于 2026 年 12 月 25 日。",
          "[模型卡](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) 与[水印代码](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py)，查阅于 2026 年 12 月 25 日。",
          "[vieneu.io](https://www.vieneu.io/)、[隐私政策](https://www.vieneu.io/#/legal/privacy)与[桌面版发布说明](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8)，查阅于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 本地语音工作室。",
          "[Piper TTS 评测](/zh/power-local-llm/piper-tts-review) — 轻量朗读。",
          "[Fish Speech 评测](/zh/power-local-llm/fish-speech-review) — 高表现力语音模型。",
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
    "title": "مراجعة VieNeu-TTS: الإصدار v3 محليًا وv4 سحابي فقط",
    "seoTitle": "مراجعة VieNeu-TTS: الإصدار v3 محليًا وv4 سحابي فقط",
    "intro": "VieNeu-TTS نموذج لتحويل النص إلى كلام بالفيتنامية والإنجليزية مع استنساخ الصوت، نشره Pham Nguyen Ngoc Bao برخصة Apache-2.0. يضم [المستودع](https://github.com/pnnbao97/VieNeu-TTS) المفتوح الإصدار v3 Turbo الذي يعمل على حاسوبك، أما v4 الأحدث فمغلق ولا يُقدَّم إلا عبر [vieneu.io](https://www.vieneu.io/). أحدث إصدار للحزمة 3.9.1 بتاريخ 23 ديسمبر 2026. قرأ PromptQuorum المستودع وبطاقة النموذج والموقع، ولم يثبّت VieNeu-TTS ولم يختبره.",
    "metaDescription": "مراجعة VieNeu-TTS: توليد كلام فيتنامي على حاسوبك. ما يقدمه v3 المفتوح، وما يبقى سحابيًا في v4، والرخص ومتطلبات العتاد.",
    "twitterDescription": "VieNeu-TTS: الإصدار v3 المفتوح يعمل محليًا، وv4 الأحدث سحابي فقط. ماذا يعني ذلك لخصوصيتك.",
    "audience": "للمطورين وصنّاع المحتوى الذين يحتاجون إلى كلام فيتنامي ويريدون معرفة ما يعمل محليًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة VieNeu-TTS",
    "targetKeywords": [
      "vieneu",
      "vieneu tts",
      "تحويل النص إلى كلام بالفيتنامية",
      "vieneu-tts محليًا",
      "استنساخ صوت فيتنامي",
      "vieneu v4",
      "تحميل vieneu"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**يولّد VieNeu-TTS الكلام الفيتنامي على حاسوبك، لكن حتى النموذج v3 فقط.** **النموذج v4 الذي يُروَّج له مغلق ويعمل عبر خوادم VieNeu.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل VieNeu-TTS دون اتصال؟",
        "answer": "تعمل حزمة v3 Turbo المفتوحة على جهازك بعد تنزيل النموذج. أما v4 فلا يتوفر إلا عبر تطبيق الويب وواجهة API في vieneu.io، حيث تُرسل النصوص وعينات الصوت إلى خوادم VieNeu.",
        "bullets": [
          "الشيفرة ونموذج v3 Turbo برخصة Apache-2.0.",
          "الفيتنامية والإنجليزية مع 25 صوتًا.",
          "الاستنساخ من مقطع من 3 إلى 8 ثوانٍ.",
          "الإصدار 3.9.1 بتاريخ 23 ديسمبر 2026."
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
        "label": "قبل تثبيت VieNeu-TTS",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو VieNeu-TTS؟",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS نموذج ومجموعة أدوات مفتوحة لتحويل النص إلى كلام بالفيتنامية والإنجليزية، ويمكنه استنساخ صوت من مقطع قصير."
          },
          {
            "type": "plain-terms",
            "text": "تكتب النص فيقرؤه بصوت مسموع، وعلى حاسوبك إن استخدمت v3 المفتوح."
          }
        ],
        "items": [
          "الصيانة: الإصدار 3.9.1 (23 ديسمبر 2026)، لذا لا تحذير من توقف المشروع.",
          "النموذج المفتوح: v3 Turbo على CPU أو GPU من NVIDIA، وv3 Nano بنسخة تجريبية للأجهزة الضعيفة.",
          "النموذج المغلق: v4 عبر vieneu.io وواجهته فقط.",
          "الرخصة: Apache-2.0 للمستودع وحزمة نموذج v3 Turbo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى المستودع وبطاقة النموذج وصفحات vieneu.io، وقُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يشغّله ولم يقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت VieNeu-TTS",
        "content": "**قرّر أولًا هل يجوز أن يغادر نصك حاسوبك.**",
        "items": [
          "ما لا يظهر من البداية: جودة v4 المعروضة في الموقع ليست ضمن التنزيل، فبحسب [README](https://github.com/pnnbao97/VieNeu-TTS#readme) النموذج v4 مغلق ولن يُنشر.",
          "العلامة المائية اختيارية في الحزمة المفتوحة: [الشيفرة](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py) لا تضيفها إلا عند تثبيت الإضافة watermark.",
          "لا تستنسخ إلا صوتك أو صوتًا لديك إذن به، و[بطاقة النموذج](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) تجعل المسؤولية عليك.",
          "يحذّر README من أن وضع int8 الأسرع قد يعطي صوتًا مشوهًا على المعالجات القديمة دون VNNI.",
          "البدائل: [Piper TTS](/ar/power-local-llm/piper-tts-review) لكلام خفيف على CPU، و[Voicebox](/ar/power-local-llm/voicebox-review) استوديو صوتي مكتبي."
        ],
        "note": "قُرئ في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "ما هو VieNeu-TTS؟",
        "content": [
          "**يحوّل VieNeu-TTS النص إلى كلام بأصوات جاهزة أو بصوت مستنسخ من مقطع قصير.** ويتضمن SDK بلغة Python وواجهة متصفح وخادم بث متوافقًا مع OpenAI.",
          "يقدّم المطوّر أيضًا تطبيق VieNeu لنظام Windows. يذكر الموقع وجود نسخة مجانية ورخصة مدفوعة تفتح كل الأصوات والوظائف، وهو ليس جزءًا من المستودع المفتوح."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**الحزمة المفتوحة مجانية وتُثبَّت عبر pip أو من المستودع.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "حزمة Python",
            "التفاصيل": "pip install vieneu"
          },
          {
            "البند": "من الشيفرة",
            "التفاصيل": "uv sync ثم uv run vieneu-web"
          },
          {
            "البند": "Docker",
            "التفاصيل": "إعدادات لـ CPU وGPU"
          },
          {
            "البند": "تطبيق Windows",
            "التفاصيل": "[صفحة التنزيل](https://www.vieneu.io/#/download)، والإصدار 0.19.8 على GitHub"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS)، Apache-2.0"
          },
          {
            "البند": "النموذج",
            "التفاصيل": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)، Apache-2.0"
          },
          {
            "البند": "مشغّل vieneu.io",
            "التفاصيل": "Darkly Technologies Company Limited، مدينة هو تشي منه"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[vieneu.io](https://www.vieneu.io/#/legal/privacy) بالفيتنامية"
          }
        ],
        "note": "إصدار الحزمة 3.9.1، وتذكر [ملاحظات إصدار سطح المكتب](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8) أن Darkly Technologies هي الناشر الموقِّع."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها المصادر",
        "content": [
          "**هذه الوظائف من README وبطاقة النموذج، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**25 صوتًا جاهزًا** بلهجات شمال فيتنام ووسطها وجنوبها.",
          "**استنساخ الصوت** من مقطع من 3 إلى 8 ثوانٍ مع إزالة الضجيج.",
          "**خادم بث** متوافق مع واجهة الصوت لدى OpenAI.",
          "**إشارات انفعالية** كالضحك والتنهد، موصوفة بأنها تجريبية.",
          "**ضبط LoRA** لصوتك على بطاقة رسوميات واحدة."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**يكفي CPU، ومعالج رسوميات NVIDIA أسرع بكثير.**"
        ],
        "items": [
          "يذكر المطوّر معامل زمن حقيقي يقارب 0.5 على Intel Core i5 من الجيل الثاني عشر.",
          "على RTX 3060 يذكر نحو 115 مللي ثانية حتى أول صوت ومعاملًا يقارب 0.02 للمعالجة المجمّعة.",
          "مسار GPU يحتاج PyTorch وCUDA، ومسار CPU يعمل بـ ONNX Runtime دون PyTorch.",
          "يقول المطوّر إن v3 Nano يضحّي بالجودة مقابل السرعة خاصة في الإنجليزية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**الحزمة المفتوحة تولّد الصوت على جهازك، ولم يُظهر البحث في الشيفرة أي مكتبة تحليلات.** وتُنزَّل ملفات النموذج من Hugging Face.",
          "تطبيق الويب وواجهة API أمر مختلف. بحسب [سياسة الخصوصية](https://www.vieneu.io/#/legal/privacy) تُرسل النصوص وعينات الاستنساخ إلى خوادم VieNeu، وتُحفظ النتائج في مكتبتك، وتمرر بعض الوظائف المحتوى إلى مزوّدي نماذج لغوية خارجيين."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا مستخلص من قراءة المصادر لا من مراقبة الشبكة. لم يُفحص تطبيق سطح المكتب على مستوى الشيفرة لأنه ليس في المستودع."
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
            "التطبيق": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "استوديو صوتي مكتبي بعدة محركات وإملاء واستنساخ"
          },
          {
            "التطبيق": "[Piper TTS](/ar/power-local-llm/piper-tts-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "كلام خفيف متعدد اللغات يعمل على CPU"
          },
          {
            "التطبيق": "[Fish Speech](/ar/power-local-llm/fish-speech-review)",
            "المنصات": "Linux, WSL",
            "السعر / الترخيص": "Fish Audio (رخصة)",
            "الفرق الأساسي": "كلام معبّر واستنساخ برخصة بحثية"
          }
        ],
        "note": "تحقق من اللغات التي يدعمها كل مشروع، ولم يُختبر أي منها مقارنةً بـ VieNeu-TTS."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستخدم الأصوات تجاريًا؟",
            "a": "تقول بطاقة النموذج إن الأصوات الجاهزة ومخرجاتها تُستخدم تجاريًا برخصة Apache-2.0. أما الصوت المستنسخ فيحتاج إذن صاحبه."
          },
          {
            "q": "هل أحتاج إلى GPU؟",
            "a": "لا. يقول المطوّر إن تثبيت CPU دون PyTorch يشغّل v3 Turbo أسرع من الزمن الحقيقي."
          },
          {
            "q": "هل v4 مفتوح المصدر؟",
            "a": "لا. يقول المطوّر إنه مغلق بسبب خطر إساءة استخدام الاستنساخ."
          },
          {
            "q": "ما اللغات المدعومة؟",
            "a": "الفيتنامية والإنجليزية، ولو امتزجتا في جملة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "VieNeu-TTS خيار مستمر التطوير برخصة Apache-2.0 للكلام الفيتنامي على عتاد عادي. المهم هو التمييز: v3 تشغّله بنفسك، وv4 خدمة مستضافة لها شروط خصوصية خاصة. للنصوص الحساسة استخدم الحزمة المفتوحة وقيّم الجودة على موادك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme) و[الإصدار 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1)، قُرئا في 25 ديسمبر 2026.",
          "[بطاقة النموذج](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) و[شيفرة العلامة المائية](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py)، قُرئتا في 25 ديسمبر 2026.",
          "[vieneu.io](https://www.vieneu.io/) مع [سياسة الخصوصية](https://www.vieneu.io/#/legal/privacy) و[ملاحظات إصدار سطح المكتب](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8)، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوتي محلي.",
          "[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) — كلام خفيف.",
          "[مراجعة Fish Speech](/ar/power-local-llm/fish-speech-review) — نموذج صوت معبّر.",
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
    "title": "VieNeu-TTS 리뷰: 로컬은 v3, v4는 클라우드",
    "seoTitle": "VieNeu-TTS 리뷰: 로컬은 v3, v4는 클라우드 전용",
    "intro": "VieNeu-TTS는 Pham Nguyen Ngoc Bao가 Apache-2.0으로 공개한 베트남어·영어 음성 합성 모델로, 음성 복제를 지원합니다. 공개 [저장소](https://github.com/pnnbao97/VieNeu-TTS)에는 내 컴퓨터에서 돌아가는 v3 Turbo가 있고, 더 새로운 v4는 비공개 모델이며 [vieneu.io](https://www.vieneu.io/)에서만 제공됩니다. 패키지 최신 버전은 2026년 12월 23일의 3.9.1입니다. PromptQuorum은 저장소, 모델 카드, 사이트를 읽었을 뿐 VieNeu-TTS를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "VieNeu-TTS 리뷰: 내 컴퓨터에서 돌리는 베트남어 음성 합성. 공개 v3의 기능, v4가 클라우드 전용인 점, 라이선스와 필요 사양을 설명합니다.",
    "twitterDescription": "VieNeu-TTS: 공개된 v3는 로컬, 새 v4는 클라우드 전용. 개인정보에 미치는 영향을 정리했습니다.",
    "audience": "베트남어 음성이 필요하고 어느 부분이 로컬에서 도는지 알고 싶은 개발자와 제작자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VieNeu-TTS 리뷰",
    "targetKeywords": [
      "vieneu",
      "vieneu tts",
      "베트남어 음성 합성",
      "베트남어 tts 로컬",
      "베트남어 음성 복제",
      "vieneu v4",
      "vieneu 다운로드"
    ],
    "current_models_mentioned": [
      "VieNeu-TTS v3 Turbo",
      "VieNeu-TTS v3 Nano"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "NVIDIA GPU",
      "RTX 3060"
    ],
    "leadAnswerBlock": "**VieNeu-TTS는 베트남어 음성을 내 컴퓨터에서 만들지만 v3 모델까지만입니다.** **홍보되는 v4는 비공개이며 VieNeu 서버에서 동작합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "VieNeu-TTS는 오프라인에서 됩니까?",
        "answer": "공개된 v3 Turbo 패키지는 모델을 내려받은 뒤 내 기기에서 돌아갑니다. v4는 vieneu.io 웹 앱과 API에서만 쓸 수 있어 텍스트와 음성 샘플이 VieNeu 서버로 전송됩니다.",
        "bullets": [
          "코드와 v3 Turbo 모델은 Apache-2.0.",
          "베트남어와 영어, 25개 음성.",
          "3~8초 음성으로 복제.",
          "3.9.1, 2026년 12월 23일 출시."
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
        "label": "VieNeu-TTS 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "VieNeu-TTS란?",
        "anchor": "what-is-vieneu-tts"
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
            "text": "VieNeu-TTS는 짧은 녹음으로 목소리를 복제할 수 있는 베트남어·영어 공개 음성 합성 모델 겸 SDK입니다."
          },
          {
            "type": "plain-terms",
            "text": "글을 입력하면 소리 내어 읽어 줍니다. 공개 v3를 쓰면 내 컴퓨터에서 처리됩니다."
          }
        ],
        "items": [
          "유지 관리: 3.9.1(2026년 12월 23일)이 있어 중단 경고는 해당하지 않습니다.",
          "공개 모델: CPU 또는 NVIDIA GPU용 v3 Turbo, 저사양용 v3 Nano 미리 보기.",
          "비공개 모델: v4는 vieneu.io와 API에서만.",
          "라이선스: 저장소와 v3 Turbo 모델 패키지는 Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2026년 12월 25일에 확인한 저장소, 모델 카드, vieneu.io 페이지를 바탕으로 합니다. PromptQuorum은 VieNeu-TTS를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "VieNeu-TTS 설치 전 확인",
        "content": "**먼저 텍스트가 컴퓨터를 벗어나도 되는지 정하십시오.**",
        "items": [
          "처음에 잘 드러나지 않는 점: 사이트에 소개된 v4 품질은 내려받는 버전에 없습니다. [README](https://github.com/pnnbao97/VieNeu-TTS#readme)에 따르면 v4는 비공개이며 공개되지 않습니다.",
          "공개 패키지의 워터마크는 선택 사항입니다. [코드](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py)는 watermark 추가 구성을 설치했을 때만 적용합니다.",
          "본인 목소리나 허락받은 목소리만 복제하십시오. [모델 카드](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)는 그 책임을 사용자에게 둡니다.",
          "README는 VNNI가 없는 구형 CPU에서 더 빠른 int8 모드가 깨진 소리를 낼 수 있다고 경고합니다.",
          "대안: 가벼운 CPU 음성은 [Piper TTS](/ko/power-local-llm/piper-tts-review), 데스크톱 음성 스튜디오는 [Voicebox](/ko/power-local-llm/voicebox-review)."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-vieneu-tts",
        "title": "VieNeu-TTS란?",
        "content": [
          "**VieNeu-TTS는 내장 음성이나 짧은 녹음에서 복제한 음성으로 글을 읽습니다.** Python SDK, 브라우저 화면, OpenAI 호환 스트리밍 서버를 제공합니다.",
          "개발자는 Windows용 VieNeu 앱도 제공합니다. 사이트에 따르면 무료 버전이 있고 유료 라이선스로 모든 음성과 기능이 열립니다. 공개 저장소에는 포함되지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**공개 패키지는 무료이며 pip 또는 저장소에서 설치합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Python 패키지",
            "내용": "pip install vieneu"
          },
          {
            "항목": "소스에서",
            "내용": "uv sync 후 uv run vieneu-web"
          },
          {
            "항목": "Docker",
            "내용": "CPU 및 GPU 구성"
          },
          {
            "항목": "Windows 앱",
            "내용": "[다운로드 페이지](https://www.vieneu.io/#/download), GitHub에 0.19.8"
          },
          {
            "항목": "소스 코드",
            "내용": "[pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), Apache-2.0"
          },
          {
            "항목": "모델",
            "내용": "[VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache-2.0"
          },
          {
            "항목": "vieneu.io 운영사",
            "내용": "Darkly Technologies Company Limited(호찌민시)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[vieneu.io](https://www.vieneu.io/#/legal/privacy), 베트남어"
          }
        ],
        "note": "패키지는 3.9.1이며 [데스크톱 릴리스 안내](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8)는 서명 게시자를 Darkly Technologies로 적습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 기능은 README와 모델 카드에 근거하며 여기서는 시험하지 않았습니다.**"
        ],
        "items": [
          "베트남 북부·중부·남부 억양의 **내장 음성 25개**.",
          "잡음 제거를 포함한 3~8초 **음성 복제**.",
          "OpenAI 음성 API와 호환되는 **스트리밍 서버**.",
          "웃음, 한숨 같은 **감정 표시**(실험적).",
          "그래픽 카드 한 장으로 내 목소리 **LoRA 미세 조정**."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**CPU만으로 동작하며 NVIDIA GPU는 훨씬 빠릅니다.**"
        ],
        "items": [
          "개발자는 12세대 Intel Core i5에서 실시간 계수 약 0.5라고 밝힙니다.",
          "RTX 3060에서 첫 소리까지 약 115ms, 일괄 처리 실시간 계수 약 0.02라고 밝힙니다.",
          "GPU 경로는 PyTorch와 CUDA가 필요하고 CPU 경로는 PyTorch 없이 ONNX Runtime으로 동작합니다.",
          "개발자는 v3 Nano가 속도를 위해 품질을 낮추며 특히 영어에서 그렇다고 밝힙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**공개 패키지는 내 컴퓨터에서 합성하며, 소스를 검색했을 때 분석 라이브러리는 없었습니다.** 모델 파일은 Hugging Face에서 받습니다.",
          "웹 앱과 API는 다릅니다. [개인정보 처리방침](https://www.vieneu.io/#/legal/privacy)에 따르면 텍스트와 복제용 샘플은 VieNeu 처리 서버로 전송되고 결과는 보관함에 저장되며, 일부 기능은 내용을 외부 언어 모델 업체에 전달합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 자료를 읽은 결과이며 네트워크를 감시한 것은 아닙니다. 데스크톱 앱은 저장소에 없어 코드 수준으로 살피지 않았습니다."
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
            "앱": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "여러 엔진, 받아쓰기, 복제를 갖춘 데스크톱 음성 스튜디오"
          },
          {
            "앱": "[Piper TTS](/ko/power-local-llm/piper-tts-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "CPU에서 돌아가는 가벼운 다국어 음성"
          },
          {
            "앱": "[Fish Speech](/ko/power-local-llm/fish-speech-review)",
            "플랫폼": "Linux, WSL",
            "가격 / 라이선스": "Fish Audio 라이선스",
            "주요 차이": "연구용 라이선스의 표현력 있는 음성과 복제"
          }
        ],
        "note": "지원 언어는 각 프로젝트에서 확인하십시오. VieNeu-TTS와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "음성을 상업적으로 써도 됩니까?",
            "a": "모델 카드는 내장 음성과 출력물을 Apache-2.0에 따라 상업적으로 쓸 수 있다고 밝힙니다. 복제한 목소리는 당사자 허락이 필요합니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "아닙니다. 개발자는 PyTorch 없는 CPU 설치로도 v3 Turbo가 실시간보다 빠르다고 밝힙니다."
          },
          {
            "q": "v4는 오픈 소스입니까?",
            "a": "아닙니다. 개발자는 복제 기능의 오용 위험 때문에 비공개라고 밝힙니다."
          },
          {
            "q": "어떤 언어를 지원합니까?",
            "a": "베트남어와 영어이며 섞인 문장도 됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "VieNeu-TTS는 일반 하드웨어에서 베트남어 음성을 만드는, 개발이 계속되는 Apache-2.0 선택지입니다. 핵심은 구분입니다. v3는 직접 돌리고 v4는 별도의 개인정보 조건을 가진 호스팅 서비스입니다. 민감한 글은 공개 패키지를 쓰고 품질은 자신의 자료로 판단하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/pnnbao97/VieNeu-TTS#readme)와 [릴리스 3.9.1](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1), 2026년 12월 25일 확인.",
          "[모델 카드](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo)와 [워터마크 코드](https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py), 2026년 12월 25일 확인.",
          "[vieneu.io](https://www.vieneu.io/), [개인정보 처리방침](https://www.vieneu.io/#/legal/privacy), [데스크톱 릴리스 안내](https://github.com/pnnbao97/VieNeu-TTS/releases/tag/app-v0.19.8), 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 로컬 음성 스튜디오.",
          "[Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review) — 가벼운 음성 합성.",
          "[Fish Speech 리뷰](/ko/power-local-llm/fish-speech-review) — 표현력 있는 음성 모델.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
