// ebook2audiobook Review: Apache-2.0 eBook-to-audiobook converter with a local web UI; default voice models are non-commercial
// Slug: ebook2audiobook-review
// Sources (read 2026-12-25, no hands-on testing): github.com/DrewThomasson/ebook2audiobook (README, app.py, lib/conf.py, lib/conf_models.py,
// lib/classes/bug_reporter.py, releases), pypi.org/project/ebook2audiobook, coqui/XTTS-v2 LICENSE.txt, facebook/mms-tts model card.
// No website of its own. Free: no prices, no currency rows. Hardware and language figures are the maker's, not measured here.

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
    "originalSource": "https://github.com/DrewThomasson/ebook2audiobook",
    "nugget": {
      "angle": "Default voice engines are non-commercial",
      "fact": "The command-line default engine is XTTSv2, whose Coqui Public Model License allows only non-commercial use of the model and its outputs; the web app starts with Fairseq MMS models, licensed CC BY-NC 4.0.",
      "sourceUrl": "https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt",
      "readDate": "2026-12-25"
    },
    "title": "ebook2audiobook Review: XTTS Output Is Non-Commercial",
    "seoTitle": "ebook2audiobook Review: XTTS Output Is Non-Commercial",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) is a free tool that converts eBooks into audiobooks with chapters, using text-to-speech on your own hardware. It runs as a local web app or from the command line. This review is based on the project's README and source code; PromptQuorum has not installed or tested it.",
    "metaDescription": "ebook2audiobook turns eBooks into audiobooks on your computer. The code is Apache-2.0, but the default voice models allow non-commercial use only.",
    "twitterDescription": "ebook2audiobook: local audiobooks from your eBooks, with a licence catch in the default voices.",
    "audience": "Readers who want to listen to their own DRM-free eBooks, and anyone who needs to know whether the audio may be published or sold.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ebook2audiobook review",
    "targetKeywords": [
      "ebook2audiobook review",
      "ebook2audiobook license",
      "ebook to audiobook local",
      "xtts non-commercial",
      "ebook2audiobook install",
      "ebook2audiobook docker",
      "ebook2audiobook voice cloning"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobook turns eBooks into audiobooks on your own computer and its code is Apache-2.0.** **The catch: the default voice models are not. XTTSv2 allows [only non-commercial use of the model and its output](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt).**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I sell audiobooks made with ebook2audiobook?",
        "answer": "Not with the default voices. XTTSv2 and the Fairseq MMS models are licensed for non-commercial use; you also need rights to the book text and any cloned voice.",
        "bullets": [
          "The README says to use only non-DRM, legally acquired eBooks.",
          "Other engines in the list have their own licences; read each one before publishing.",
          "Anonymised crash reports are on by default; `DO_NOT_TRACK=1` turns them off."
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
        "label": "What Is ebook2audiobook?",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "features"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Voice Licences and Crash Reports",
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
            "text": "ebook2audiobook is a free Apache-2.0 tool that converts eBooks into audiobooks with local text-to-speech engines."
          },
          {
            "type": "plain-terms",
            "text": "You give it a book file and it reads it aloud into an audio file; the voice model decides what you may do with that audio."
          }
        ],
        "items": [
          "Version 26.12.25 was released on 24 December 2026; the latest upstream commit is dated 25 December 2026.",
          "The maker lists 1696 languages and many speech engines.",
          "Minimum 2 GB RAM and 1 GB VRAM per README; CPU-only runs are very slow with modern engines.",
          "There is no dedicated website; the project lives on GitHub and PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the README, source code and model licences read on 25 December 2026. PromptQuorum has not run ebook2audiobook, so voice quality and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Licence:** the default voice models are non-commercial. Check the engine you select before publishing audio.",
          "**Rights:** use only books you may convert, and clone a voice only with that person's permission.",
          "**Disk:** the first start installs programs and models of several gigabytes into its own folder.",
          "**Sharing:** the `--share` option creates a public web link to your interface; leave it off unless you need it."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "What Is ebook2audiobook?",
        "content": [
          "**ebook2audiobook converts books to audio with metadata and chapters.** It reads EPUB, MOBI, PDF, TXT, HTML and other formats, uses OCR for scanned pages and writes M4B, MP3 and more.",
          "It is developed in the DrewThomasson repository on GitHub. The README describes SML tags for pauses and voice changes and optional voice cloning from your own recording."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it from [PyPI](https://pypi.org/project/ebook2audiobook/) with `pipx install ebook2audiobook`, or clone the [repository](https://github.com/DrewThomasson/ebook2audiobook) and run the launcher.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "pipx or pip",
            "How to get it": "`pipx install ebook2audiobook`"
          },
          {
            "Option": "Linux and macOS",
            "How to get it": "Clone, then `./ebook2audiobook.command`"
          },
          {
            "Option": "Windows",
            "How to get it": "Clone, then `ebook2audiobook.cmd`"
          },
          {
            "Option": "Docker",
            "How to get it": "`athomasson2/ebook2audiobook` images"
          },
          {
            "Option": "Website",
            "How to get it": "No dedicated website; use the repository"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Free under Apache-2.0. The web app opens at localhost:7860. On macOS the launcher installs Homebrew programs, on Windows it installs Scoop."
      },
      "features": {
        "id": "features",
        "title": "What the Sources Confirm",
        "content": [
          "**These functions are documented in the README.**"
        ],
        "items": [
          "**Input:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML and images with OCR; EPUB and MOBI work best.",
          "**Output:** M4B, MP3, FLAC, OGG, WAV and other formats, mono or stereo.",
          "**Engines:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox and others.",
          "**Extras:** optional voice cloning, SML tags and a headless command-line mode."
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
            "Item": "RAM",
            "What the sources say": "2 GB minimum, 8 GB recommended"
          },
          {
            "Item": "GPU memory",
            "What the sources say": "1 GB minimum, 4 GB recommended"
          },
          {
            "Item": "CPU only",
            "What the sources say": "Very slow with modern engines"
          },
          {
            "Item": "pip command",
            "What the sources say": "Python 3.8 or newer"
          },
          {
            "Item": "Windows Docker",
            "What the sources say": "Virtualization enabled"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Voice Licences and Crash Reports",
        "content": [
          "**The command-line default is [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py), under the [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt), which allows non-commercial use only.** The web app's [starting engine setting](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) is Fairseq, whose [MMS models](https://huggingface.co/facebook/mms-tts) are CC BY-NC 4.0, and it may switch engines by language.",
          "**Anonymised crash and exception reports are [enabled by default](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) and sent to radsl.net.** The [reporter code](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) removes book names, output folders and voice names and adds system details. Setting `DO_NOT_TRACK=1` turns it off; a text search of the README found no mention. The same configuration switches off pyannote and Gradio analytics."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading source code and licence texts; PromptQuorum has not monitored network traffic. It is not legal advice."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who It Fits and Who Should Skip It",
        "items": [
          "**Fits:** people making audiobooks for their own listening from books they own without DRM.",
          "**Check first:** authors or publishers, who need an engine whose licence allows commercial output.",
          "**Skip:** if you want a finished app with no large downloads or terminal steps."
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
            "App": "[TTS WebUI](/power-local-llm/tts-webui-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT code",
            "Key difference": "Web interface for many speech models, not book-focused"
          },
          {
            "App": "[Coqui TTS](/power-local-llm/coqui-tts-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MPL 2.0",
            "Key difference": "Speech toolkit you script yourself"
          },
          {
            "App": "[Voicebox](/power-local-llm/voicebox-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop voice studio with cloning"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does my book leave my computer?",
            "a": "Conversion runs locally. The optional Hugging Face Space and Colab versions run on remote servers."
          },
          {
            "q": "Which engine should I use for commercial audio?",
            "a": "Pick one whose model licence allows it and read that licence; this review does not clear any engine."
          },
          {
            "q": "How do I remove it completely?",
            "a": "The README says to run the built-in uninstaller first; removing the pip package alone leaves the folder and models."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ebook2audiobook is a capable option for turning your own DRM-free books into personal audiobooks on your hardware. Do not publish or sell the output of the default voices. Set `DO_NOT_TRACK=1` if you want no crash reports. PromptQuorum has not judged voice quality."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook) — install, formats, hardware and limits.",
          "[Releases](https://github.com/DrewThomasson/ebook2audiobook/releases) — version 26.12.25.",
          "[XTTS-v2 licence](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — non-commercial terms.",
          "[MMS TTS model card](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Configuration file](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — crash report default and endpoint.",
          "[Crash reporter code](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — what is redacted."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[TTS WebUI Review](/power-local-llm/tts-webui-review) — many speech models behind one interface.",
          "[Coqui TTS Review](/power-local-llm/coqui-tts-review) — the speech toolkit behind XTTS.",
          "[Voicebox Review](/power-local-llm/voicebox-review) — a local voice studio.",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared) — how local voice tools compare.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ebook2audiobook Review: XTTS Output Is Non-Commercial",
      "description": "ebook2audiobook turns eBooks into audiobooks on your computer. The code is Apache-2.0, but the default voice models allow non-commercial use only.",
      "url": "https://www.promptquorum.com/power-local-llm/ebook2audiobook-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
          "name": "ebook2audiobook"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ebook2audiobook-review"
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
          "name": "ebook2audiobook Review",
          "item": "https://www.promptquorum.com/power-local-llm/ebook2audiobook-review"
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
    "title": "ebook2audiobook: XTTS-Audio ist nicht für Kommerz frei",
    "seoTitle": "ebook2audiobook: XTTS-Audio nicht kommerziell nutzbar",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) ist ein kostenloses Werkzeug, das E-Books mit Kapiteln in Hörbücher umwandelt, mit Sprachsynthese auf eigener Hardware. Es läuft als lokale Web-App oder in der Kommandozeile. Diese Rezension beruht auf README und Quellcode; PromptQuorum hat es weder installiert noch getestet.",
    "metaDescription": "ebook2audiobook macht auf dem eigenen Rechner Hörbücher aus E-Books. Der Code ist Apache-2.0, die Standardstimmen erlauben nur nicht kommerzielle Nutzung.",
    "twitterDescription": "ebook2audiobook: lokale Hörbücher aus E-Books, mit Lizenzhaken bei den Standardstimmen.",
    "audience": "Alle, die eigene DRM-freie E-Books hören wollen, und alle, die wissen müssen, ob das Audio veröffentlicht oder verkauft werden darf.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ebook2audiobook Rezension",
    "targetKeywords": [
      "ebook2audiobook rezension",
      "ebook2audiobook lizenz",
      "ebook in hörbuch umwandeln lokal",
      "xtts nicht kommerziell",
      "ebook2audiobook installieren",
      "ebook2audiobook docker",
      "ebook2audiobook stimme klonen"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobook macht auf dem eigenen Rechner Hörbücher aus E-Books, der Code steht unter Apache-2.0.** **Der Haken: Die Standardstimmen nicht. XTTSv2 erlaubt [nur nicht kommerzielle Nutzung von Modell und Ausgabe](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt).**",
    "quickAnswerTop": {
      "de": {
        "question": "Darf ich Hörbücher aus ebook2audiobook verkaufen?",
        "answer": "Nicht mit den Standardstimmen. XTTSv2 und die Fairseq-MMS-Modelle sind nur für nicht kommerzielle Nutzung lizenziert; außerdem brauchen Sie Rechte am Buchtext und an geklonten Stimmen.",
        "bullets": [
          "Laut README nur DRM-freie, rechtmäßig erworbene E-Books verwenden.",
          "Andere Engines haben eigene Lizenzen; vor einer Veröffentlichung jede prüfen.",
          "Anonymisierte Absturzberichte sind standardmäßig an; `DO_NOT_TRACK=1` schaltet sie ab."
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
        "label": "Was ist ebook2audiobook?",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Was die Quellen bestätigen",
        "anchor": "features"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Stimmlizenzen und Absturzberichte",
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
            "text": "ebook2audiobook ist ein kostenloses Apache-2.0-Werkzeug, das E-Books mit lokalen Sprachsynthese-Engines in Hörbücher umwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben eine Buchdatei hinein und erhalten sie vorgelesen als Audiodatei; das Stimmmodell entscheidet, was Sie damit dürfen."
          }
        ],
        "items": [
          "Version 26.12.25 erschien am 24. Dezember 2026; der letzte Commit im Projekt stammt vom 25. Dezember 2026.",
          "Der Autor nennt 1696 Sprachen und zahlreiche Sprach-Engines.",
          "Laut README mindestens 2 GB RAM und 1 GB VRAM; nur auf der CPU sind moderne Engines sehr langsam.",
          "Eine eigene Website gibt es nicht; das Projekt liegt auf GitHub und PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind README, Quellcode und Modelllizenzen, gelesen am 25. Dezember 2026. PromptQuorum hat ebook2audiobook nicht ausgeführt, Stimmqualität und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Lizenz:** Die Standardstimmen sind nicht kommerziell. Vor einer Veröffentlichung die gewählte Engine prüfen.",
          "**Rechte:** Nur Bücher umwandeln, die Sie umwandeln dürfen, und Stimmen nur mit Erlaubnis der Person klonen.",
          "**Speicher:** Der erste Start installiert Programme und Modelle im Umfang mehrerer Gigabyte in einen eigenen Ordner.",
          "**Freigabe:** Die Option `--share` erzeugt einen öffentlichen Weblink zur Oberfläche; nur bei Bedarf nutzen."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "Was ist ebook2audiobook?",
        "content": [
          "**ebook2audiobook wandelt Bücher mit Metadaten und Kapiteln in Audio um.** Es liest EPUB, MOBI, PDF, TXT, HTML und weitere Formate, nutzt OCR für gescannte Seiten und schreibt M4B, MP3 und mehr.",
          "Entwickelt wird es im Repository von DrewThomasson auf GitHub. Die README beschreibt SML-Tags für Pausen und Stimmwechsel und optionales Klonen der Stimme aus eigener Aufnahme."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie es über [PyPI](https://pypi.org/project/ebook2audiobook/) mit `pipx install ebook2audiobook` oder klonen Sie das [Repository](https://github.com/DrewThomasson/ebook2audiobook) und starten das Skript.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "pipx oder pip",
            "So bekommen Sie es": "`pipx install ebook2audiobook`"
          },
          {
            "Option": "Linux und macOS",
            "So bekommen Sie es": "Klonen, dann `./ebook2audiobook.command`"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "Klonen, dann `ebook2audiobook.cmd`"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "Images `athomasson2/ebook2audiobook`"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "Keine eigene Website; Repository nutzen"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Kostenlos unter Apache-2.0. Die Web-App läuft unter localhost:7860. Unter macOS installiert der Starter Homebrew-Programme, unter Windows Scoop."
      },
      "features": {
        "id": "features",
        "title": "Was die Quellen bestätigen",
        "content": [
          "**Diese Funktionen sind in der README dokumentiert.**"
        ],
        "items": [
          "**Eingabe:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML und Bilder mit OCR; EPUB und MOBI funktionieren am besten.",
          "**Ausgabe:** M4B, MP3, FLAC, OGG, WAV und weitere, mono oder stereo.",
          "**Engines:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox und andere.",
          "**Extras:** optionales Stimmklonen, SML-Tags und ein Headless-Modus für die Kommandozeile."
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
            "Punkt": "RAM",
            "Angabe der Quellen": "Mindestens 2 GB, 8 GB empfohlen"
          },
          {
            "Punkt": "GPU-Speicher",
            "Angabe der Quellen": "Mindestens 1 GB, 4 GB empfohlen"
          },
          {
            "Punkt": "Nur CPU",
            "Angabe der Quellen": "Mit modernen Engines sehr langsam"
          },
          {
            "Punkt": "pip-Befehl",
            "Angabe der Quellen": "Python 3.8 oder neuer"
          },
          {
            "Punkt": "Docker unter Windows",
            "Angabe der Quellen": "Virtualisierung aktiviert"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Stimmlizenzen und Absturzberichte",
        "content": [
          "**Standard in der Kommandozeile ist [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py) unter der [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt), die nur nicht kommerzielle Nutzung erlaubt.** Die [Start-Engine der Web-App](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) ist Fairseq, dessen [MMS-Modelle](https://huggingface.co/facebook/mms-tts) unter CC BY-NC 4.0 stehen; je nach Sprache kann die Engine wechseln.",
          "**Anonymisierte Absturz- und Fehlerberichte sind [standardmäßig aktiviert](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) und gehen an radsl.net.** Der [Berichtscode](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) entfernt Buchnamen, Ausgabeordner und Stimmnamen und ergänzt Systemangaben. `DO_NOT_TRACK=1` schaltet das ab; eine Textsuche in der README ergab keinen Hinweis darauf. Dieselbe Konfiguration deaktiviert die Analysen von pyannote und Gradio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies stammt aus Quellcode und Lizenztexten; PromptQuorum hat keinen Netzwerkverkehr überwacht. Es ist keine Rechtsberatung."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** für Hörbücher zum eigenen Gebrauch aus DRM-freien Büchern, die Ihnen gehören.",
          "**Vorher prüfen:** Autoren und Verlage brauchen eine Engine, deren Lizenz kommerzielle Ausgabe erlaubt.",
          "**Nicht passend:** wenn Sie eine fertige App ohne große Downloads oder Terminal wollen."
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
            "App": "[TTS WebUI](/de/power-local-llm/tts-webui-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT-Code",
            "Hauptunterschied": "Weboberfläche für viele Sprachmodelle, nicht für Bücher"
          },
          {
            "App": "[Coqui TTS](/de/power-local-llm/coqui-tts-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MPL 2.0",
            "Hauptunterschied": "Sprach-Toolkit zum Selbstskripten"
          },
          {
            "App": "[Voicebox](/de/power-local-llm/voicebox-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Desktop-Stimmstudio mit Klonen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Verlässt mein Buch den Rechner?",
            "a": "Die Umwandlung läuft lokal. Die optionalen Versionen als Hugging Face Space und Colab laufen auf fremden Servern."
          },
          {
            "q": "Welche Engine für kommerzielles Audio?",
            "a": "Eine, deren Modelllizenz das erlaubt, und diese Lizenz lesen; diese Rezension gibt keine Engine frei."
          },
          {
            "q": "Wie entferne ich alles?",
            "a": "Laut README zuerst den eingebauten Deinstallierer starten; das Entfernen nur des pip-Pakets lässt Ordner und Modelle zurück."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "ebook2audiobook ist eine leistungsfähige Wahl, um eigene DRM-freie Bücher auf eigener Hardware zu privaten Hörbüchern zu machen. Ausgaben der Standardstimmen weder veröffentlichen noch verkaufen. Wer keine Absturzberichte will, setzt `DO_NOT_TRACK=1`. Die Stimmqualität hat PromptQuorum nicht beurteilt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README von ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — Installation, Formate, Hardware und Grenzen.",
          "[Releases](https://github.com/DrewThomasson/ebook2audiobook/releases) — Version 26.12.25.",
          "[XTTS-v2-Lizenz](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — nicht kommerzielle Bedingungen.",
          "[Modellkarte MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Konfigurationsdatei](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — Standard und Ziel der Absturzberichte.",
          "[Code des Berichtsmoduls](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — was unkenntlich gemacht wird."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[TTS WebUI-Rezension](/de/power-local-llm/tts-webui-review) — viele Sprachmodelle in einer Oberfläche.",
          "[Coqui TTS-Rezension](/de/power-local-llm/coqui-tts-review) — das Toolkit hinter XTTS.",
          "[Voicebox-Rezension](/de/power-local-llm/voicebox-review) — ein lokales Stimmstudio.",
          "[Lokale Sprach- und Audiowerkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — lokale Sprachwerkzeuge im Vergleich.",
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
    "title": "Test d’ebook2audiobook : voix XTTS non commerciales",
    "seoTitle": "Test d’ebook2audiobook : voix XTTS non commerciales",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) est un outil gratuit qui transforme des ebooks en livres audio avec chapitres, grâce à la synthèse vocale sur votre matériel. Il s’utilise en application web locale ou en ligne de commande. Ce test repose sur le README et le code source ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "ebook2audiobook crée des livres audio à partir d’ebooks sur votre ordinateur. Code Apache-2.0, mais les voix par défaut excluent l’usage commercial.",
    "twitterDescription": "ebook2audiobook : livres audio en local, avec un piège de licence sur les voix par défaut.",
    "audience": "Les lecteurs qui veulent écouter leurs ebooks sans DRM, et quiconque doit savoir si l’audio peut être publié ou vendu.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test ebook2audiobook",
    "targetKeywords": [
      "ebook2audiobook avis",
      "ebook2audiobook licence",
      "ebook en livre audio local",
      "xtts non commercial",
      "ebook2audiobook installation",
      "ebook2audiobook docker",
      "ebook2audiobook clonage de voix"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobook transforme des ebooks en livres audio sur votre ordinateur ; son code est sous Apache-2.0.** **Le revers : pas les voix par défaut. XTTSv2 n’autorise qu’un [usage non commercial du modèle et de ses sorties](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt).**",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je vendre des livres audio créés avec ebook2audiobook ?",
        "answer": "Pas avec les voix par défaut. XTTSv2 et les modèles Fairseq MMS sont sous licence non commerciale ; il faut aussi les droits sur le texte et sur toute voix clonée.",
        "bullets": [
          "Le README demande de n’utiliser que des ebooks sans DRM, acquis légalement.",
          "Les autres moteurs ont leurs propres licences ; lisez chacune avant de publier.",
          "Les rapports de plantage anonymisés sont activés par défaut ; `DO_NOT_TRACK=1` les coupe."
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
        "label": "Qu’est-ce que ebook2audiobook ?",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Ce que les sources confirment",
        "anchor": "features"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Licences des voix et rapports de plantage",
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
            "text": "ebook2audiobook est un outil gratuit sous Apache-2.0 qui transforme des ebooks en livres audio avec des moteurs de synthèse vocale locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez un fichier de livre et il le lit dans un fichier audio ; le modèle de voix décide de ce que vous pouvez en faire."
          }
        ],
        "items": [
          "La version 26.12.25 est sortie le 24 décembre 2026 ; le dernier commit du projet date du 25 décembre 2026.",
          "L’auteur annonce 1696 langues et de nombreux moteurs vocaux.",
          "Selon le README, 2 Go de RAM et 1 Go de VRAM au minimum ; sur CPU seul, les moteurs récents sont très lents.",
          "Pas de site dédié : le projet vit sur GitHub et PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le README, le code source et les licences des modèles lus le 25 décembre 2026. PromptQuorum n’a pas exécuté ebook2audiobook : ni qualité des voix ni vitesse ne sont évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Licence :** les voix par défaut sont non commerciales. Vérifiez le moteur choisi avant de publier.",
          "**Droits :** ne convertissez que les livres que vous avez le droit de convertir, et ne clonez une voix qu’avec l’accord de la personne.",
          "**Disque :** le premier lancement installe des programmes et des modèles de plusieurs gigaoctets dans son dossier.",
          "**Partage :** l’option `--share` crée un lien web public vers l’interface ; à éviter sans besoin."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "Qu’est-ce que ebook2audiobook ?",
        "content": [
          "**ebook2audiobook convertit des livres en audio avec métadonnées et chapitres.** Il lit EPUB, MOBI, PDF, TXT, HTML et d’autres formats, utilise l’OCR pour les pages scannées et écrit M4B, MP3 et plus.",
          "Il est développé dans le dépôt de DrewThomasson sur GitHub. Le README décrit des balises SML pour les pauses et les changements de voix, et le clonage facultatif à partir de votre enregistrement."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Installez-le depuis [PyPI](https://pypi.org/project/ebook2audiobook/) avec `pipx install ebook2audiobook`, ou clonez le [dépôt](https://github.com/DrewThomasson/ebook2audiobook) et lancez le script.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "pipx ou pip",
            "Comment l’obtenir": "`pipx install ebook2audiobook`"
          },
          {
            "Option": "Linux et macOS",
            "Comment l’obtenir": "Cloner puis `./ebook2audiobook.command`"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Cloner puis `ebook2audiobook.cmd`"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "Images `athomasson2/ebook2audiobook`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "Aucun site dédié ; voir le dépôt"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Gratuit sous Apache-2.0. L’application web s’ouvre sur localhost:7860. Sur macOS le lanceur installe des programmes Homebrew, sur Windows Scoop."
      },
      "features": {
        "id": "features",
        "title": "Ce que les sources confirment",
        "content": [
          "**Ces fonctions sont documentées dans le README.**"
        ],
        "items": [
          "**Entrée :** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML et images avec OCR ; EPUB et MOBI donnent les meilleurs résultats.",
          "**Sortie :** M4B, MP3, FLAC, OGG, WAV et autres, en mono ou stéréo.",
          "**Moteurs :** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox et d’autres.",
          "**En plus :** clonage de voix facultatif, balises SML et mode sans interface en ligne de commande."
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
            "Élément": "RAM",
            "Ce que disent les sources": "2 Go minimum, 8 Go conseillés"
          },
          {
            "Élément": "Mémoire GPU",
            "Ce que disent les sources": "1 Go minimum, 4 Go conseillés"
          },
          {
            "Élément": "CPU seul",
            "Ce que disent les sources": "Très lent avec les moteurs récents"
          },
          {
            "Élément": "Commande pip",
            "Ce que disent les sources": "Python 3.8 ou plus"
          },
          {
            "Élément": "Docker sous Windows",
            "Ce que disent les sources": "Virtualisation activée"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licences des voix et rapports de plantage",
        "content": [
          "**Par défaut en ligne de commande, c’est [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py), sous la [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt), qui n’autorise que l’usage non commercial.** Le [moteur de départ de l’application web](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) est Fairseq, dont les [modèles MMS](https://huggingface.co/facebook/mms-tts) sont sous CC BY-NC 4.0 ; le moteur peut changer selon la langue.",
          "**Les rapports de plantage et d’erreur anonymisés sont [activés par défaut](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) et envoyés à radsl.net.** Le [code du rapporteur](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) retire noms de livres, dossiers de sortie et noms de voix et ajoute des détails système. `DO_NOT_TRACK=1` le désactive ; une recherche dans le README n’a trouvé aucune mention. La même configuration coupe les statistiques de pyannote et de Gradio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ces éléments viennent de la lecture du code et des licences ; PromptQuorum n’a pas surveillé le trafic réseau. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui pas",
        "items": [
          "**Convient :** pour des livres audio à usage personnel à partir de livres sans DRM qui vous appartiennent.",
          "**À vérifier :** auteurs et éditeurs doivent choisir un moteur dont la licence autorise un usage commercial.",
          "**Pas pour vous :** si vous voulez une application prête sans gros téléchargements ni terminal."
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
            "Application": "[TTS WebUI](/fr/power-local-llm/tts-webui-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / code MIT",
            "Différence principale": "Interface web pour de nombreux modèles vocaux"
          },
          {
            "Application": "[Coqui TTS](/fr/power-local-llm/coqui-tts-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MPL 2.0",
            "Différence principale": "Boîte à outils vocale à scripter"
          },
          {
            "Application": "[Voicebox](/fr/power-local-llm/voicebox-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Studio de voix de bureau avec clonage"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Mon livre quitte-t-il mon ordinateur ?",
            "a": "La conversion est locale. Les versions facultatives Hugging Face Space et Colab tournent sur des serveurs distants."
          },
          {
            "q": "Quel moteur pour un usage commercial ?",
            "a": "Un moteur dont la licence du modèle l’autorise, licence à lire ; ce test n’en valide aucun."
          },
          {
            "q": "Comment tout supprimer ?",
            "a": "Le README demande de lancer d’abord le désinstalleur intégré ; retirer seulement le paquet pip laisse le dossier et les modèles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ebook2audiobook est une option solide pour transformer vos livres sans DRM en livres audio personnels sur votre matériel. Ne publiez ni ne vendez les sorties des voix par défaut. Définissez `DO_NOT_TRACK=1` si vous ne voulez pas de rapports de plantage. PromptQuorum n’a pas jugé la qualité des voix."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README d’ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — installation, formats, matériel et limites.",
          "[Versions](https://github.com/DrewThomasson/ebook2audiobook/releases) — version 26.12.25.",
          "[Licence XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — conditions non commerciales.",
          "[Fiche MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Fichier de configuration](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — valeur par défaut et destination des rapports.",
          "[Code du rapporteur](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — ce qui est masqué."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de TTS WebUI](/fr/power-local-llm/tts-webui-review) — de nombreux modèles derrière une interface.",
          "[Test de Coqui TTS](/fr/power-local-llm/coqui-tts-review) — la boîte à outils derrière XTTS.",
          "[Test de Voicebox](/fr/power-local-llm/voicebox-review) — un studio de voix local.",
          "[Outils de voix et d’audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — comparaison des outils vocaux locaux.",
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
    "title": "Análisis de ebook2audiobook: voces XTTS no comerciales",
    "seoTitle": "Análisis de ebook2audiobook: voz XTTS no comercial",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) es una herramienta gratuita que convierte ebooks en audiolibros con capítulos mediante síntesis de voz en tu propio hardware. Funciona como aplicación web local o desde la terminal. Este análisis se basa en el README y el código fuente; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "ebook2audiobook convierte ebooks en audiolibros en tu equipo. El código es Apache-2.0, pero las voces por defecto no permiten el uso comercial.",
    "twitterDescription": "ebook2audiobook: audiolibros en local, con una trampa de licencia en las voces por defecto.",
    "audience": "Quienes quieren escuchar sus ebooks sin DRM y cualquiera que deba saber si el audio se puede publicar o vender.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de ebook2audiobook",
    "targetKeywords": [
      "ebook2audiobook análisis",
      "ebook2audiobook licencia",
      "convertir ebook en audiolibro local",
      "xtts no comercial",
      "ebook2audiobook instalar",
      "ebook2audiobook docker",
      "ebook2audiobook clonar voz"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobook convierte ebooks en audiolibros en tu equipo y su código es Apache-2.0.** **La pega: las voces por defecto no. XTTSv2 solo permite el [uso no comercial del modelo y de su resultado](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt).**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo vender audiolibros creados con ebook2audiobook?",
        "answer": "No con las voces por defecto. XTTSv2 y los modelos Fairseq MMS tienen licencia no comercial; además necesitas derechos sobre el texto y sobre cualquier voz clonada.",
        "bullets": [
          "El README pide usar solo ebooks sin DRM obtenidos legalmente.",
          "Los demás motores tienen sus propias licencias; lee cada una antes de publicar.",
          "Los informes de fallos anonimizados vienen activados; `DO_NOT_TRACK=1` los apaga."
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
        "label": "¿Qué es ebook2audiobook?",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "features"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Licencias de voz e informes de fallos",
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
            "text": "ebook2audiobook es una herramienta gratuita Apache-2.0 que convierte ebooks en audiolibros con motores de voz locales."
          },
          {
            "type": "plain-terms",
            "text": "Le das el archivo de un libro y lo lee en voz alta a un archivo de audio; el modelo de voz decide qué puedes hacer con él."
          }
        ],
        "items": [
          "La versión 26.12.25 salió el 24 de diciembre de 2026; el último commit del proyecto es del 25 de diciembre de 2026.",
          "El autor indica 1696 idiomas y muchos motores de voz.",
          "Según el README, mínimo 2 GB de RAM y 1 GB de VRAM; solo con CPU los motores modernos son muy lentos.",
          "No tiene web propia: el proyecto está en GitHub y PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el README, el código fuente y las licencias de los modelos leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado ebook2audiobook: no valora la calidad de voz ni la velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Licencia:** las voces por defecto no son comerciales. Revisa el motor elegido antes de publicar.",
          "**Derechos:** convierte solo libros que puedas convertir y clona una voz solo con permiso de esa persona.",
          "**Disco:** el primer arranque instala programas y modelos de varios gigabytes en su carpeta.",
          "**Compartir:** la opción `--share` crea un enlace web público a la interfaz; no la uses sin necesidad."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "¿Qué es ebook2audiobook?",
        "content": [
          "**ebook2audiobook convierte libros en audio con metadatos y capítulos.** Lee EPUB, MOBI, PDF, TXT, HTML y otros formatos, usa OCR en páginas escaneadas y escribe M4B, MP3 y más.",
          "Se desarrolla en el repositorio de DrewThomasson en GitHub. El README describe etiquetas SML para pausas y cambios de voz y la clonación opcional a partir de tu grabación."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instálalo desde [PyPI](https://pypi.org/project/ebook2audiobook/) con `pipx install ebook2audiobook`, o clona el [repositorio](https://github.com/DrewThomasson/ebook2audiobook) y ejecuta el lanzador.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "pipx o pip",
            "Cómo obtenerlo": "`pipx install ebook2audiobook`"
          },
          {
            "Opción": "Linux y macOS",
            "Cómo obtenerlo": "Clonar y ejecutar `./ebook2audiobook.command`"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Clonar y ejecutar `ebook2audiobook.cmd`"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "Imágenes `athomasson2/ebook2audiobook`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "Sin web propia; usa el repositorio"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Gratis con Apache-2.0. La web se abre en localhost:7860. En macOS el lanzador instala programas con Homebrew y en Windows Scoop."
      },
      "features": {
        "id": "features",
        "title": "Lo que confirman las fuentes",
        "content": [
          "**Estas funciones están documentadas en el README.**"
        ],
        "items": [
          "**Entrada:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML e imágenes con OCR; EPUB y MOBI dan los mejores resultados.",
          "**Salida:** M4B, MP3, FLAC, OGG, WAV y otros, en mono o estéreo.",
          "**Motores:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox y otros.",
          "**Extras:** clonación de voz opcional, etiquetas SML y modo sin interfaz desde la terminal."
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
            "Elemento": "RAM",
            "Qué dicen las fuentes": "Mínimo 2 GB, recomendados 8 GB"
          },
          {
            "Elemento": "Memoria de GPU",
            "Qué dicen las fuentes": "Mínimo 1 GB, recomendados 4 GB"
          },
          {
            "Elemento": "Solo CPU",
            "Qué dicen las fuentes": "Muy lento con motores modernos"
          },
          {
            "Elemento": "Comando pip",
            "Qué dicen las fuentes": "Python 3.8 o superior"
          },
          {
            "Elemento": "Docker en Windows",
            "Qué dicen las fuentes": "Virtualización activada"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licencias de voz e informes de fallos",
        "content": [
          "**Por defecto en la terminal se usa [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py), con la [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt), que solo permite uso no comercial.** El [motor inicial de la web](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) es Fairseq, cuyos [modelos MMS](https://huggingface.co/facebook/mms-tts) son CC BY-NC 4.0, y puede cambiar según el idioma.",
          "**Los informes anonimizados de fallos y excepciones vienen [activados por defecto](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) y se envían a radsl.net.** El [código del informador](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) elimina nombres de libros, carpetas de salida y nombres de voces y añade datos del sistema. `DO_NOT_TRACK=1` lo apaga; una búsqueda en el README no encontró mención. La misma configuración desactiva la analítica de pyannote y Gradio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto sale de leer el código y las licencias; PromptQuorum no ha vigilado el tráfico de red. No es asesoramiento legal."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** para audiolibros de uso personal a partir de libros sin DRM que tengas.",
          "**Revísalo antes:** autores y editoriales necesitan un motor cuya licencia permita el resultado comercial.",
          "**No es para ti:** si quieres una app lista sin grandes descargas ni terminal."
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
            "App": "[TTS WebUI](/es/power-local-llm/tts-webui-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / código MIT",
            "Diferencia principal": "Interfaz web para muchos modelos de voz"
          },
          {
            "App": "[Coqui TTS](/es/power-local-llm/coqui-tts-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MPL 2.0",
            "Diferencia principal": "Kit de voz que programas tú"
          },
          {
            "App": "[Voicebox](/es/power-local-llm/voicebox-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Estudio de voz de escritorio con clonación"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Mi libro sale de mi equipo?",
            "a": "La conversión es local. Las versiones opcionales en Hugging Face Space y Colab se ejecutan en servidores remotos."
          },
          {
            "q": "¿Qué motor uso para audio comercial?",
            "a": "Uno cuya licencia de modelo lo permita, y léela; este análisis no autoriza ninguno."
          },
          {
            "q": "¿Cómo lo elimino todo?",
            "a": "El README pide ejecutar primero el desinstalador incluido; quitar solo el paquete pip deja la carpeta y los modelos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "ebook2audiobook es una opción capaz para convertir tus libros sin DRM en audiolibros personales en tu hardware. No publiques ni vendas lo que salga de las voces por defecto. Usa `DO_NOT_TRACK=1` si no quieres informes de fallos. PromptQuorum no ha valorado la calidad de las voces."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — instalación, formatos, hardware y límites.",
          "[Versiones](https://github.com/DrewThomasson/ebook2audiobook/releases) — versión 26.12.25.",
          "[Licencia de XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — condiciones no comerciales.",
          "[Ficha de MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Archivo de configuración](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — valor por defecto y destino de los informes.",
          "[Código del informador](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — qué se oculta."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de TTS WebUI](/es/power-local-llm/tts-webui-review) — muchos modelos de voz en una interfaz.",
          "[Análisis de Coqui TTS](/es/power-local-llm/coqui-tts-review) — el kit de voz detrás de XTTS.",
          "[Análisis de Voicebox](/es/power-local-llm/voicebox-review) — un estudio de voz local.",
          "[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — comparativa de herramientas de voz locales.",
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
    "title": "Análise do ebook2audiobook: voz XTTS não comercial",
    "seoTitle": "Análise do ebook2audiobook: voz XTTS não comercial",
    "intro": "O [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) é uma ferramenta gratuita que converte ebooks em audiolivros com capítulos por meio de síntese de voz no seu hardware. Funciona como aplicativo web local ou pela linha de comando. Esta análise se baseia no README e no código-fonte; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O ebook2audiobook transforma ebooks em audiolivros no seu computador. O código é Apache-2.0, mas as vozes padrão não permitem uso comercial.",
    "twitterDescription": "ebook2audiobook: audiolivros locais, com uma armadilha de licença nas vozes padrão.",
    "audience": "Quem quer ouvir os próprios ebooks sem DRM e quem precisa saber se o áudio pode ser publicado ou vendido.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do ebook2audiobook",
    "targetKeywords": [
      "ebook2audiobook análise",
      "ebook2audiobook licença",
      "converter ebook em audiolivro local",
      "xtts não comercial",
      "ebook2audiobook instalar",
      "ebook2audiobook docker",
      "ebook2audiobook clonar voz"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O ebook2audiobook transforma ebooks em audiolivros no seu computador e o código é Apache-2.0.** **O porém: as vozes padrão não. O XTTSv2 permite apenas o [uso não comercial do modelo e do resultado](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt).**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso vender audiolivros feitos com o ebook2audiobook?",
        "answer": "Não com as vozes padrão. O XTTSv2 e os modelos Fairseq MMS têm licença não comercial; você também precisa de direitos sobre o texto e sobre qualquer voz clonada.",
        "bullets": [
          "O README pede para usar só ebooks sem DRM obtidos legalmente.",
          "Os outros motores têm licenças próprias; leia cada uma antes de publicar.",
          "Relatórios de falha anonimizados vêm ligados; `DO_NOT_TRACK=1` desliga."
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
        "label": "O que é o ebook2audiobook?",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "features"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Licenças de voz e relatórios de falha",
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
            "text": "O ebook2audiobook é uma ferramenta gratuita Apache-2.0 que converte ebooks em audiolivros com motores de voz locais."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega o arquivo de um livro e ele o lê para um arquivo de áudio; o modelo de voz decide o que você pode fazer com ele."
          }
        ],
        "items": [
          "A versão 26.12.25 saiu em 24 de dezembro de 2026; o último commit do projeto é de 25 de dezembro de 2026.",
          "O autor informa 1696 idiomas e muitos motores de voz.",
          "Segundo o README, mínimo de 2 GB de RAM e 1 GB de VRAM; só na CPU os motores modernos são muito lentos.",
          "Não há site próprio: o projeto fica no GitHub e no PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no README, no código-fonte e nas licenças dos modelos lidos em 25 de dezembro de 2026. A PromptQuorum não executou o ebook2audiobook: não avalia a qualidade da voz nem a velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Licença:** as vozes padrão não são comerciais. Confira o motor escolhido antes de publicar.",
          "**Direitos:** converta só livros que você possa converter e clone uma voz apenas com permissão da pessoa.",
          "**Disco:** a primeira execução instala programas e modelos de vários gigabytes na própria pasta.",
          "**Compartilhamento:** a opção `--share` cria um link web público para a interface; evite sem necessidade."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "O que é o ebook2audiobook?",
        "content": [
          "**O ebook2audiobook converte livros em áudio com metadados e capítulos.** Lê EPUB, MOBI, PDF, TXT, HTML e outros formatos, usa OCR em páginas digitalizadas e grava M4B, MP3 e mais.",
          "É desenvolvido no repositório de DrewThomasson no GitHub. O README descreve tags SML para pausas e trocas de voz e a clonagem opcional a partir da sua gravação."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale pelo [PyPI](https://pypi.org/project/ebook2audiobook/) com `pipx install ebook2audiobook`, ou clone o [repositório](https://github.com/DrewThomasson/ebook2audiobook) e rode o inicializador.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "pipx ou pip",
            "Como obter": "`pipx install ebook2audiobook`"
          },
          {
            "Opção": "Linux e macOS",
            "Como obter": "Clonar e rodar `./ebook2audiobook.command`"
          },
          {
            "Opção": "Windows",
            "Como obter": "Clonar e rodar `ebook2audiobook.cmd`"
          },
          {
            "Opção": "Docker",
            "Como obter": "Imagens `athomasson2/ebook2audiobook`"
          },
          {
            "Opção": "Site",
            "Como obter": "Sem site próprio; use o repositório"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Gratuito sob Apache-2.0. O app web abre em localhost:7860. No macOS o inicializador instala programas com Homebrew e no Windows o Scoop."
      },
      "features": {
        "id": "features",
        "title": "O que as fontes confirmam",
        "content": [
          "**Estes recursos estão documentados no README.**"
        ],
        "items": [
          "**Entrada:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML e imagens com OCR; EPUB e MOBI funcionam melhor.",
          "**Saída:** M4B, MP3, FLAC, OGG, WAV e outros, mono ou estéreo.",
          "**Motores:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox e outros.",
          "**Extras:** clonagem de voz opcional, tags SML e modo sem interface pelo terminal."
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
            "Item": "RAM",
            "O que dizem as fontes": "Mínimo 2 GB, recomendados 8 GB"
          },
          {
            "Item": "Memória de GPU",
            "O que dizem as fontes": "Mínimo 1 GB, recomendados 4 GB"
          },
          {
            "Item": "Só CPU",
            "O que dizem as fontes": "Muito lento com motores modernos"
          },
          {
            "Item": "Comando pip",
            "O que dizem as fontes": "Python 3.8 ou superior"
          },
          {
            "Item": "Docker no Windows",
            "O que dizem as fontes": "Virtualização ativada"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licenças de voz e relatórios de falha",
        "content": [
          "**O padrão na linha de comando é o [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py), sob a [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt), que só permite uso não comercial.** O [motor inicial do app web](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) é o Fairseq, cujos [modelos MMS](https://huggingface.co/facebook/mms-tts) são CC BY-NC 4.0, e ele pode mudar conforme o idioma.",
          "**Relatórios anonimizados de falhas e exceções vêm [ativados por padrão](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) e são enviados a radsl.net.** O [código do relator](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) remove nomes de livros, pastas de saída e nomes de vozes e acrescenta dados do sistema. `DO_NOT_TRACK=1` desliga; uma busca no README não encontrou menção. A mesma configuração desativa a análise do pyannote e do Gradio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isso vem da leitura do código e das licenças; a PromptQuorum não monitorou o tráfego de rede. Não é orientação jurídica."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não serve",
        "items": [
          "**Serve:** para audiolivros de uso pessoal a partir de livros sem DRM que você tem.",
          "**Confira antes:** autores e editoras precisam de um motor cuja licença permita resultado comercial.",
          "**Não é para você:** se quiser um app pronto sem grandes downloads nem terminal."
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
            "App": "[TTS WebUI](/pt/power-local-llm/tts-webui-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / código MIT",
            "Principal diferença": "Interface web para vários modelos de voz"
          },
          {
            "App": "[Coqui TTS](/pt/power-local-llm/coqui-tts-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MPL 2.0",
            "Principal diferença": "Kit de voz que você programa"
          },
          {
            "App": "[Voicebox](/pt/power-local-llm/voicebox-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Estúdio de voz de desktop com clonagem"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Meu livro sai do meu computador?",
            "a": "A conversão é local. As versões opcionais no Hugging Face Space e no Colab rodam em servidores remotos."
          },
          {
            "q": "Qual motor usar para áudio comercial?",
            "a": "Um cuja licença do modelo permita, e leia a licença; esta análise não libera nenhum."
          },
          {
            "q": "Como remover tudo?",
            "a": "O README pede para rodar primeiro o desinstalador embutido; remover só o pacote pip deixa a pasta e os modelos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O ebook2audiobook é uma opção capaz para transformar seus livros sem DRM em audiolivros pessoais no seu hardware. Não publique nem venda o que sair das vozes padrão. Use `DO_NOT_TRACK=1` se não quiser relatórios de falha. A PromptQuorum não julgou a qualidade das vozes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — instalação, formatos, hardware e limites.",
          "[Versões](https://github.com/DrewThomasson/ebook2audiobook/releases) — versão 26.12.25.",
          "[Licença do XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — termos não comerciais.",
          "[Ficha do MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Arquivo de configuração](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — padrão e destino dos relatórios.",
          "[Código do relator](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — o que é ocultado."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do TTS WebUI](/pt/power-local-llm/tts-webui-review) — muitos modelos de voz em uma interface.",
          "[Análise do Coqui TTS](/pt/power-local-llm/coqui-tts-review) — o kit de voz por trás do XTTS.",
          "[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — um estúdio de voz local.",
          "[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — comparativo de ferramentas de voz locais.",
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
    "title": "ebook2audiobookレビュー：XTTS音声は非商用",
    "seoTitle": "ebook2audiobookレビュー：XTTS音声は非商用",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)は、手元の環境の音声合成で電子書籍を章立てのオーディオブックに変換する無料ツールです。ローカルのWebアプリまたはコマンドラインで使います。本レビューはREADMEとソースコードに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "ebook2audiobookは電子書籍を自分のPCでオーディオブックに変換します。コードはApache-2.0ですが、標準の音声モデルは非商用に限られます。",
    "twitterDescription": "ebook2audiobookは端末内でオーディオブック化。標準の声のライセンスに注意。",
    "audience": "DRMのない自分の電子書籍を聴きたい方と、音声を公開・販売できるかを知る必要がある方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ebook2audiobook レビュー",
    "targetKeywords": [
      "ebook2audiobook レビュー",
      "ebook2audiobook ライセンス",
      "電子書籍 オーディオブック化 ローカル",
      "xtts 非商用",
      "ebook2audiobook インストール",
      "ebook2audiobook docker",
      "ebook2audiobook 声のクローン"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobookは電子書籍を端末内でオーディオブックにし、コードはApache-2.0です。** **注意点は標準の声で、XTTSv2は[モデルと出力の非商用利用のみ](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)を認めています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ebook2audiobookで作ったオーディオブックは販売できますか？",
        "answer": "標準の声ではできません。XTTSv2とFairseqのMMSモデルは非商用ライセンスです。本文やクローンする声の権利も必要です。",
        "bullets": [
          "READMEはDRMのない正規に入手した電子書籍だけを使うよう求めています。",
          "他のエンジンにも各ライセンスがあり、公開前に確認が必要です。",
          "匿名化された障害報告は既定で有効で、`DO_NOT_TRACK=1`で止められます。"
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
        "label": "ebook2audiobookとは？",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できること",
        "anchor": "features"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "音声モデルのライセンスと障害報告",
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
            "text": "ebook2audiobookは、ローカルの音声合成エンジンで電子書籍をオーディオブックに変換するApache-2.0の無料ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "本のファイルを渡すと読み上げて音声ファイルにします。その音声の使い道は声のモデルのライセンス次第です。"
          }
        ],
        "items": [
          "26.12.25版は2026年12月24日公開、最新コミットは2026年12月25日です。",
          "作者は1696言語と多数の音声エンジンを挙げています。",
          "READMEによると最低RAM 2GB、VRAM 1GB。CPUのみでは最近のエンジンは非常に遅くなります。",
          "専用の公式サイトはなく、GitHubとPyPIで公開されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に読んだREADME、ソースコード、モデルのライセンスに基づきます。PromptQuorumは実行していないため、音質と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**ライセンス：**標準の声は非商用です。公開前に使うエンジンを確認してください。",
          "**権利：**変換してよい本だけを使い、声のクローンは本人の許可がある場合だけにしてください。",
          "**容量：**初回起動で数GBのプログラムとモデルが専用フォルダーに入ります。",
          "**公開設定：**`--share`は画面への公開リンクを作ります。必要がなければ使わないでください。"
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "ebook2audiobookとは？",
        "content": [
          "**ebook2audiobookは本をメタデータと章つきの音声に変換します。**EPUB、MOBI、PDF、TXT、HTMLなどを読み、スキャンページはOCRを使い、M4BやMP3などに出力します。",
          "GitHubのDrewThomassonのリポジトリで開発されています。READMEには間や声の切り替えを指定するSMLタグと、録音からの任意の声のクローンが説明されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[PyPI](https://pypi.org/project/ebook2audiobook/)から`pipx install ebook2audiobook`で導入するか、[リポジトリ](https://github.com/DrewThomasson/ebook2audiobook)を複製して起動スクリプトを実行します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "pipx／pip",
            "入手方法": "`pipx install ebook2audiobook`"
          },
          {
            "項目": "Linux・macOS",
            "入手方法": "複製後 `./ebook2audiobook.command`"
          },
          {
            "項目": "Windows",
            "入手方法": "複製後 `ebook2audiobook.cmd`"
          },
          {
            "項目": "Docker",
            "入手方法": "`athomasson2/ebook2audiobook`イメージ"
          },
          {
            "項目": "公式サイト",
            "入手方法": "専用サイトなし。リポジトリを参照"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Apache-2.0で無料です。Webアプリはlocalhost:7860で開きます。macOSではHomebrew、WindowsではScoopが導入されます。"
      },
      "features": {
        "id": "features",
        "title": "情報源で確認できること",
        "content": [
          "**以下はREADMEに記載された機能です。**"
        ],
        "items": [
          "**入力：**EPUB、MOBI、AZW3、PDF、DOCX、TXT、HTML、OCR対象の画像。EPUBとMOBIが最適です。",
          "**出力：**M4B、MP3、FLAC、OGG、WAVなど、モノラルとステレオ。",
          "**エンジン：**XTTSv2、Bark、Fairseq、VITS、Piper、Chatterboxなど。",
          "**その他：**任意の声のクローン、SMLタグ、コマンドラインのヘッドレスモード。"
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
            "項目": "RAM",
            "情報源の記載": "最低2GB、推奨8GB"
          },
          {
            "項目": "GPUメモリ",
            "情報源の記載": "最低1GB、推奨4GB"
          },
          {
            "項目": "CPUのみ",
            "情報源の記載": "最近のエンジンは非常に遅い"
          },
          {
            "項目": "pipコマンド",
            "情報源の記載": "Python 3.8以降"
          },
          {
            "項目": "WindowsのDocker",
            "情報源の記載": "仮想化の有効化"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "音声モデルのライセンスと障害報告",
        "content": [
          "**コマンドラインの標準は[XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py)で、[Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)は非商用利用のみを認めます。**[Webアプリの初期エンジン設定](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py)はFairseqで、その[MMSモデル](https://huggingface.co/facebook/mms-tts)はCC BY-NC 4.0です。言語によって切り替わる場合があります。",
          "**匿名化された障害・例外の報告は[既定で有効](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py)で、radsl.netに送られます。**[報告のコード](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py)は書名、出力先、声の名前を除き、システム情報を加えます。`DO_NOT_TRACK=1`で無効になります。READMEを検索した限り記載はありませんでした。同じ設定でpyannoteとGradioの計測は無効化されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはソースとライセンス文を読んだ結果で、PromptQuorumは通信を監視していません。法的助言ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向かない人",
        "items": [
          "**向いている：**所有するDRMのない本を個人で聴くためのオーディオブック作り。",
          "**要確認：**著者や出版社は、出力の商用利用を認めるエンジンを選ぶ必要があります。",
          "**不向き：**大きなダウンロードや端末操作のない完成アプリが欲しい方。"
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
            "アプリ": "[TTS WebUI](/ja/power-local-llm/tts-webui-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MITコード",
            "主な違い": "多数の音声モデルを扱うWeb画面"
          },
          {
            "アプリ": "[Coqui TTS](/ja/power-local-llm/coqui-tts-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MPL 2.0",
            "主な違い": "自分でスクリプトを書く音声ツールキット"
          },
          {
            "アプリ": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "声のクローンに対応するデスクトップ型"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "本が外部に送られますか？",
            "a": "変換はローカルで行います。任意のHugging Face SpaceやColab版は外部サーバーで動きます。"
          },
          {
            "q": "商用の音声にはどのエンジン？",
            "a": "モデルのライセンスが認めるものを選び、本文を確認してください。本レビューはどのエンジンも保証しません。"
          },
          {
            "q": "完全に削除するには？",
            "a": "READMEは先に内蔵アンインストーラーを実行するよう述べています。pipの削除だけではフォルダーとモデルが残ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "ebook2audiobookは、DRMのない自分の本を手元の環境で個人用のオーディオブックにするのに力のあるツールです。標準の声の出力は公開や販売をしないでください。障害報告が不要なら`DO_NOT_TRACK=1`を設定します。音声の品質はPromptQuorumが評価していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[ebook2audiobookのREADME](https://github.com/DrewThomasson/ebook2audiobook) — 導入、形式、要件、制限。",
          "[リリース](https://github.com/DrewThomasson/ebook2audiobook/releases) — 26.12.25版。",
          "[XTTS-v2ライセンス](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — 非商用の条件。",
          "[MMS TTSモデルカード](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0。",
          "[設定ファイル](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — 障害報告の既定値と送信先。",
          "[報告のコード](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — 伏せられる項目。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[TTS WebUIレビュー](/ja/power-local-llm/tts-webui-review) — 多数の音声モデルを一つの画面で。",
          "[Coqui TTSレビュー](/ja/power-local-llm/coqui-tts-review) — XTTSを支える音声ツールキット。",
          "[Voiceboxレビュー](/ja/power-local-llm/voicebox-review) — ローカルの声のスタジオ。",
          "[ローカル音声・オーディオツールの比較](/ja/power-local-llm/local-llm-voice-audio-compared) — ローカル音声ツールの比較。",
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
    "title": "ebook2audiobook 评测：XTTS 语音仅限非商用",
    "seoTitle": "ebook2audiobook 评测：XTTS 语音仅限非商用",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) 是一款免费工具，用自己硬件上的语音合成把电子书转成带章节的有声书，可作为本地网页应用或在命令行中使用。本评测依据 README 和源代码撰写，PromptQuorum 未安装也未测试过它。",
    "metaDescription": "ebook2audiobook 在本机把电子书转成有声书。代码采用 Apache-2.0，但默认语音模型只允许非商业使用，制作公开或出售的有声书前请先核对许可。",
    "twitterDescription": "ebook2audiobook 在本机制作有声书，但默认语音的许可需要留意。",
    "audience": "想收听自己无 DRM 电子书的读者，以及需要知道音频能否发布或出售的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ebook2audiobook 评测",
    "targetKeywords": [
      "ebook2audiobook 评测",
      "ebook2audiobook 许可",
      "电子书转有声书 本地",
      "xtts 非商用",
      "ebook2audiobook 安装",
      "ebook2audiobook docker",
      "ebook2audiobook 声音克隆"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobook 在本机把电子书变成有声书，代码采用 Apache-2.0。** **需要注意默认语音：XTTSv2 仅允许[对模型及其输出作非商业使用](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)。**",
    "quickAnswerTop": {
      "zh": {
        "question": "用 ebook2audiobook 做的有声书能卖吗？",
        "answer": "用默认语音不行。XTTSv2 和 Fairseq MMS 模型均为非商业许可；还需要拥有书籍文本及所克隆声音的权利。",
        "bullets": [
          "README 要求只使用无 DRM、合法获得的电子书。",
          "其他引擎各有许可，发布前请逐一阅读。",
          "匿名崩溃报告默认开启，设置 `DO_NOT_TRACK=1` 可关闭。"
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
        "label": "ebook2audiobook是什么？",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "features"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "语音模型许可与崩溃报告",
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
            "text": "ebook2audiobook 是 Apache-2.0 许可的免费工具，用本地语音合成引擎把电子书转为有声书。"
          },
          {
            "type": "plain-terms",
            "text": "给它一个书籍文件，它朗读成音频文件；这段音频能怎么用取决于语音模型的许可。"
          }
        ],
        "items": [
          "26.12.25 版发布于 2026年12月24日，项目最新提交日期为 2026年12月25日。",
          "作者称支持 1696 种语言和多种语音引擎。",
          "README 称最低 2 GB 内存和 1 GB 显存；只用 CPU 运行新引擎会很慢。",
          "没有独立官网，项目托管在 GitHub 和 PyPI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日读取的 README、源代码和模型许可。PromptQuorum 未运行过它，因此不评价音质和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**许可：**默认语音仅限非商用，发布音频前请核对所选引擎。",
          "**权利：**只转换你有权转换的书，克隆声音须得到本人同意。",
          "**磁盘：**首次启动会在专用文件夹中安装数 GB 的程序和模型。",
          "**分享：**`--share` 会生成指向界面的公开链接，没必要时请勿开启。"
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "ebook2audiobook是什么？",
        "content": [
          "**ebook2audiobook 把书籍转为带元数据和章节的音频。**支持读取 EPUB、MOBI、PDF、TXT、HTML 等格式，扫描页用 OCR，输出 M4B、MP3 等。",
          "项目在 GitHub 的 DrewThomasson 仓库开发。README 介绍了控制停顿和换声的 SML 标签，以及可选的用自己录音克隆声音。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**用 `pipx install ebook2audiobook` 从 [PyPI](https://pypi.org/project/ebook2audiobook/) 安装，或克隆[仓库](https://github.com/DrewThomasson/ebook2audiobook)后运行启动脚本。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "pipx 或 pip",
            "获取方式": "`pipx install ebook2audiobook`"
          },
          {
            "项目": "Linux 与 macOS",
            "获取方式": "克隆后运行 `./ebook2audiobook.command`"
          },
          {
            "项目": "Windows",
            "获取方式": "克隆后运行 `ebook2audiobook.cmd`"
          },
          {
            "项目": "Docker",
            "获取方式": "`athomasson2/ebook2audiobook` 镜像"
          },
          {
            "项目": "官网",
            "获取方式": "无独立官网，请看仓库"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Apache-2.0 许可，免费。网页应用位于 localhost:7860。启动脚本在 macOS 上会安装 Homebrew 程序，在 Windows 上会安装 Scoop。"
      },
      "features": {
        "id": "features",
        "title": "来源可确认的功能",
        "content": [
          "**以下功能见于 README。**"
        ],
        "items": [
          "**输入：**EPUB、MOBI、AZW3、PDF、DOCX、TXT、HTML 及用 OCR 识别的图片，EPUB 和 MOBI 效果最好。",
          "**输出：**M4B、MP3、FLAC、OGG、WAV 等，单声道或立体声。",
          "**引擎：**XTTSv2、Bark、Fairseq、VITS、Piper、Chatterbox 等。",
          "**附加：**可选声音克隆、SML 标签和无界面命令行模式。"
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
            "项目": "内存",
            "来源说明": "最低 2 GB，建议 8 GB"
          },
          {
            "项目": "显存",
            "来源说明": "最低 1 GB，建议 4 GB"
          },
          {
            "项目": "仅 CPU",
            "来源说明": "运行新引擎很慢"
          },
          {
            "项目": "pip 命令",
            "来源说明": "Python 3.8 及以上"
          },
          {
            "项目": "Windows Docker",
            "来源说明": "需启用虚拟化"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "语音模型许可与崩溃报告",
        "content": [
          "**命令行默认引擎是 [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py)，其 [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) 只允许非商业使用。**[网页应用的初始引擎设置](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py)是 Fairseq，其 [MMS 模型](https://huggingface.co/facebook/mms-tts)为 CC BY-NC 4.0，且可能按语言切换引擎。",
          "**匿名的崩溃和异常报告[默认开启](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py)，发送到 radsl.net。**[报告代码](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py)会删去书名、输出目录和声音名称，并附上系统信息。设置 `DO_NOT_TRACK=1` 可关闭；对 README 的文本搜索未发现说明。同一配置还关闭了 pyannote 和 Gradio 的统计。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上来自对源代码和许可文本的阅读，PromptQuorum 未监控网络流量。本文不构成法律意见。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人",
        "items": [
          "**适合：**用自己拥有的无 DRM 书籍制作仅供个人收听的有声书。",
          "**先核实：**作者和出版社需要选择许可允许商业输出的引擎。",
          "**不适合：**想要无需大量下载和终端操作的成品应用。"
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
            "应用": "[TTS WebUI](/zh/power-local-llm/tts-webui-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT 代码",
            "主要区别": "支持多种语音模型的网页界面"
          },
          {
            "应用": "[Coqui TTS](/zh/power-local-llm/coqui-tts-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MPL 2.0",
            "主要区别": "需要自己编写脚本的语音工具包"
          },
          {
            "应用": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "带声音克隆的桌面语音工作室"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "我的书会离开电脑吗？",
            "a": "转换在本机进行。可选的 Hugging Face Space 和 Colab 版本运行在远程服务器上。"
          },
          {
            "q": "商用音频用哪个引擎？",
            "a": "选择模型许可允许的引擎并阅读许可；本评测不为任何引擎背书。"
          },
          {
            "q": "如何彻底删除？",
            "a": "README 要求先运行内置卸载程序；只卸载 pip 包会留下文件夹和模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "要在自己的硬件上把无 DRM 的书做成个人有声书，ebook2audiobook 是功能充分的选择。请勿发布或出售默认语音的输出。不想发送崩溃报告就设置 `DO_NOT_TRACK=1`。PromptQuorum 未评价语音质量。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook) — 安装、格式、硬件与限制。",
          "[发行版](https://github.com/DrewThomasson/ebook2audiobook/releases) — 26.12.25 版。",
          "[XTTS-v2 许可](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — 非商业条款。",
          "[MMS TTS 模型卡](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0。",
          "[配置文件](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — 崩溃报告默认值与发送地址。",
          "[报告代码](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — 哪些内容会被隐去。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[TTS WebUI 评测](/zh/power-local-llm/tts-webui-review) — 一个界面管理多种语音模型。",
          "[Coqui TTS 评测](/zh/power-local-llm/coqui-tts-review) — XTTS 背后的语音工具包。",
          "[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 本地语音工作室。",
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 本地语音工具对比。",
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
    "title": "مراجعة ebook2audiobook: أصوات XTTS غير تجارية",
    "seoTitle": "مراجعة ebook2audiobook: أصوات XTTS للاستخدام غير التجاري",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) أداة مجانية تحوّل الكتب الإلكترونية إلى كتب صوتية بفصول عبر تحويل النص إلى كلام على عتادك. تعمل تطبيقَ ويب محليًا أو من سطر الأوامر. تستند هذه المراجعة إلى README والشفرة المصدرية، ولم تثبّتها PromptQuorum ولم تختبرها.",
    "metaDescription": "يحوّل ebook2audiobook الكتب الإلكترونية إلى كتب صوتية على جهازك. الشفرة Apache-2.0 لكن الأصوات الافتراضية للاستخدام غير التجاري فقط.",
    "twitterDescription": "ebook2audiobook: كتب صوتية محلية، مع قيد ترخيص في الأصوات الافتراضية.",
    "audience": "من يريد الاستماع إلى كتبه الخالية من DRM، ومن يحتاج إلى معرفة إن كان يجوز نشر الصوت أو بيعه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ebook2audiobook",
    "targetKeywords": [
      "مراجعة ebook2audiobook",
      "ترخيص ebook2audiobook",
      "تحويل كتاب إلكتروني إلى صوتي محليًا",
      "xtts غير تجاري",
      "تثبيت ebook2audiobook",
      "ebook2audiobook docker",
      "ebook2audiobook استنساخ الصوت"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يحوّل ebook2audiobook الكتب الإلكترونية إلى كتب صوتية على جهازك، وشفرته بترخيص Apache-2.0.** **المشكلة: الأصوات الافتراضية ليست كذلك؛ XTTSv2 يسمح [بالاستخدام غير التجاري للنموذج ومخرجاته فقط](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt).**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل أستطيع بيع كتب صوتية أنشأتها بـ ebook2audiobook؟",
        "answer": "ليس بالأصوات الافتراضية. XTTSv2 ونماذج Fairseq MMS بتراخيص غير تجارية، وتحتاج أيضًا إلى حقوق نص الكتاب وأي صوت مستنسخ.",
        "bullets": [
          "يطلب README استخدام كتب بلا DRM ومقتناة بشكل قانوني فقط.",
          "للمحركات الأخرى تراخيصها؛ اقرأ كلًا منها قبل النشر.",
          "تقارير الأعطال المجهّلة مفعّلة افتراضيًا ويوقفها `DO_NOT_TRACK=1`."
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
        "label": "ما هو ebook2audiobook؟",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "features"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "تراخيص الأصوات وتقارير الأعطال",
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
            "text": "ebook2audiobook أداة مجانية بترخيص Apache-2.0 تحوّل الكتب الإلكترونية إلى كتب صوتية بمحركات كلام محلية."
          },
          {
            "type": "plain-terms",
            "text": "تعطيها ملف كتاب فتقرؤه في ملف صوتي، ونموذج الصوت يحدد ما يجوز لك فعله به."
          }
        ],
        "items": [
          "صدر الإصدار 26.12.25 في 24 ديسمبر 2026، وآخر commit في المشروع بتاريخ 25 ديسمبر 2026.",
          "يذكر المؤلف 1696 لغة ومحركات كلام كثيرة.",
          "وفق README الحد الأدنى 2 GB من الذاكرة و1 GB من ذاكرة المعالج الرسومي؛ وعلى المعالج العادي وحده تكون المحركات الحديثة بطيئة جدًا.",
          "لا يوجد موقع مخصص؛ المشروع على GitHub وPyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "بالاستناد إلى README والشفرة المصدرية وتراخيص النماذج المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum الأداة، لذا لا تقيّم جودة الصوت ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**الترخيص:** الأصوات الافتراضية غير تجارية. تحقّق من المحرك المختار قبل النشر.",
          "**الحقوق:** حوّل فقط الكتب التي يحق لك تحويلها، ولا تستنسخ صوتًا إلا بإذن صاحبه.",
          "**المساحة:** يثبّت أول تشغيل برامج ونماذج بعدة غيغابايتات في مجلده.",
          "**المشاركة:** يُنشئ `--share` رابطًا عامًا للواجهة؛ تجنّبه دون حاجة."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "ما هو ebook2audiobook؟",
        "content": [
          "**يحوّل ebook2audiobook الكتب إلى صوت ببيانات وصفية وفصول.** يقرأ EPUB وMOBI وPDF وTXT وHTML وغيرها، ويستخدم OCR للصفحات الممسوحة ويكتب M4B وMP3 وغيرهما.",
          "يُطوَّر في مستودع DrewThomasson على GitHub. يصف README وسوم SML للوقفات وتبديل الصوت، واستنساخًا اختياريًا للصوت من تسجيلك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّته من [PyPI](https://pypi.org/project/ebook2audiobook/) بالأمر `pipx install ebook2audiobook` أو انسخ [المستودع](https://github.com/DrewThomasson/ebook2audiobook) وشغّل ملف الإطلاق.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "pipx أو pip",
            "طريقة الحصول": "`pipx install ebook2audiobook`"
          },
          {
            "الخيار": "Linux وmacOS",
            "طريقة الحصول": "انسخ ثم `./ebook2audiobook.command`"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "انسخ ثم `ebook2audiobook.cmd`"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "صور `athomasson2/ebook2audiobook`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "لا يوجد موقع مخصص؛ استخدم المستودع"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "مجاني بترخيص Apache-2.0. يفتح تطبيق الويب على localhost:7860. يثبّت ملف الإطلاق برامج Homebrew على macOS وScoop على Windows."
      },
      "features": {
        "id": "features",
        "title": "ما تؤكده المصادر",
        "content": [
          "**هذه الوظائف موثقة في README.**"
        ],
        "items": [
          "**الإدخال:** EPUB وMOBI وAZW3 وPDF وDOCX وTXT وHTML وصور بتقنية OCR، وأفضلها EPUB وMOBI.",
          "**الإخراج:** M4B وMP3 وFLAC وOGG وWAV وغيرها، أحادي أو مجسّم.",
          "**المحركات:** XTTSv2 وBark وFairseq وVITS وPiper وChatterbox وغيرها.",
          "**إضافات:** استنساخ صوت اختياري ووسوم SML ووضع بلا واجهة من سطر الأوامر."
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
            "البند": "الذاكرة",
            "ما تقوله المصادر": "2 GB حدًا أدنى و8 GB موصى بها"
          },
          {
            "البند": "ذاكرة GPU",
            "ما تقوله المصادر": "1 GB حدًا أدنى و4 GB موصى بها"
          },
          {
            "البند": "المعالج وحده",
            "ما تقوله المصادر": "بطيء جدًا مع المحركات الحديثة"
          },
          {
            "البند": "أمر pip",
            "ما تقوله المصادر": "Python 3.8 أو أحدث"
          },
          {
            "البند": "Docker على Windows",
            "ما تقوله المصادر": "تفعيل المحاكاة الافتراضية"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "تراخيص الأصوات وتقارير الأعطال",
        "content": [
          "**المحرك الافتراضي في سطر الأوامر هو [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py) برخصة [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) التي تسمح بالاستخدام غير التجاري فقط.** و[إعداد المحرك الأولي في تطبيق الويب](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) هو Fairseq ونماذج [MMS](https://huggingface.co/facebook/mms-tts) بترخيص CC BY-NC 4.0، وقد يتبدل المحرك حسب اللغة.",
          "**تقارير الأعطال والأخطاء المجهّلة [مفعّلة افتراضيًا](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) وتُرسل إلى radsl.net.** يزيل [كود الإبلاغ](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) أسماء الكتب ومجلدات الإخراج وأسماء الأصوات ويضيف تفاصيل النظام. يوقفها `DO_NOT_TRACK=1`؛ ولم يُظهر البحث النصي في README ذكرًا لها. ويعطّل الإعداد نفسه تحليلات pyannote وGradio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا من قراءة الشفرة ونصوص التراخيص؛ لم تراقب PromptQuorum حركة الشبكة. وليس مشورة قانونية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**يناسب:** لكتب صوتية للاستماع الشخصي من كتب تملكها بلا DRM.",
          "**تحقّق أولًا:** يحتاج المؤلفون والناشرون إلى محرك يسمح ترخيصه بالاستخدام التجاري للمخرجات.",
          "**لا يناسب:** من يريد تطبيقًا جاهزًا دون تنزيلات كبيرة أو طرفية."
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
            "التطبيق": "[TTS WebUI](/ar/power-local-llm/tts-webui-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / شفرة MIT",
            "الفرق الرئيسي": "واجهة ويب لنماذج كلام كثيرة"
          },
          {
            "التطبيق": "[Coqui TTS](/ar/power-local-llm/coqui-tts-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MPL 2.0",
            "الفرق الرئيسي": "حزمة كلام تبرمجها بنفسك"
          },
          {
            "التطبيق": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "استوديو أصوات مكتبي مع الاستنساخ"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يغادر كتابي جهازي؟",
            "a": "يجري التحويل محليًا. أما نسختا Hugging Face Space وColab الاختياريتان فتعملان على خوادم بعيدة."
          },
          {
            "q": "أي محرك للصوت التجاري؟",
            "a": "محرك يسمح ترخيص نموذجه بذلك، واقرأ الترخيص؛ لا تعتمد هذه المراجعة أي محرك."
          },
          {
            "q": "كيف أحذف كل شيء؟",
            "a": "يطلب README تشغيل أداة الإزالة المدمجة أولًا؛ فإزالة حزمة pip وحدها تُبقي المجلد والنماذج."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "ebook2audiobook خيار قادر على تحويل كتبك الخالية من DRM إلى كتب صوتية شخصية على عتادك. لا تنشر ولا تبع مخرجات الأصوات الافتراضية. اضبط `DO_NOT_TRACK=1` إن لم ترد تقارير الأعطال. لم تقيّم PromptQuorum جودة الأصوات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README](https://github.com/DrewThomasson/ebook2audiobook) — التثبيت والصيغ والعتاد والحدود.",
          "[الإصدارات](https://github.com/DrewThomasson/ebook2audiobook/releases) — الإصدار 26.12.25.",
          "[ترخيص XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — الشروط غير التجارية.",
          "[بطاقة MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[ملف الإعدادات](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — الإعداد الافتراضي ووجهة التقارير.",
          "[كود الإبلاغ](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — ما يُحجب."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة TTS WebUI](/ar/power-local-llm/tts-webui-review) — نماذج كلام كثيرة خلف واجهة واحدة.",
          "[مراجعة Coqui TTS](/ar/power-local-llm/coqui-tts-review) — حزمة الكلام خلف XTTS.",
          "[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو أصوات محلي.",
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — مقارنة أدوات الصوت المحلية.",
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
    "title": "ebook2audiobook 리뷰: XTTS 음성은 비상업용",
    "seoTitle": "ebook2audiobook 리뷰: XTTS 음성은 비상업용",
    "intro": "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)은 내 장비의 음성 합성으로 전자책을 장이 나뉜 오디오북으로 바꾸는 무료 도구입니다. 로컬 웹 앱이나 명령줄로 씁니다. 이 리뷰는 README와 소스 코드를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "ebook2audiobook은 전자책을 내 컴퓨터에서 오디오북으로 만듭니다. 코드는 Apache-2.0이지만 기본 음성 모델은 비상업적 용도만 허용합니다.",
    "twitterDescription": "ebook2audiobook은 로컬 오디오북 도구지만 기본 음성의 라이선스를 확인해야 합니다.",
    "audience": "DRM 없는 내 전자책을 듣고 싶은 분과, 음성을 공개하거나 팔 수 있는지 알아야 하는 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ebook2audiobook 리뷰",
    "targetKeywords": [
      "ebook2audiobook 리뷰",
      "ebook2audiobook 라이선스",
      "전자책 오디오북 변환 로컬",
      "xtts 비상업용",
      "ebook2audiobook 설치",
      "ebook2audiobook docker",
      "ebook2audiobook 음성 복제"
    ],
    "current_models_mentioned": [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ebook2audiobook은 전자책을 내 컴퓨터에서 오디오북으로 만들며 코드는 Apache-2.0입니다.** **주의할 점은 기본 음성으로, XTTSv2는 [모델과 출력의 비상업적 이용만](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) 허용합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "ebook2audiobook으로 만든 오디오북을 팔 수 있나요?",
        "answer": "기본 음성으로는 안 됩니다. XTTSv2와 Fairseq MMS 모델은 비상업용 라이선스이며, 책 본문과 복제 음성의 권리도 필요합니다.",
        "bullets": [
          "README는 DRM 없이 합법적으로 얻은 전자책만 쓰라고 합니다.",
          "다른 엔진도 각자 라이선스가 있으니 공개 전에 확인하세요.",
          "익명화된 오류 보고는 기본 켜짐이며 `DO_NOT_TRACK=1`로 끕니다."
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
        "label": "ebook2audiobook란?",
        "anchor": "what-is-ebook2audiobook"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인되는 기능",
        "anchor": "features"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "음성 모델 라이선스와 오류 보고",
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
            "text": "ebook2audiobook은 로컬 음성 합성 엔진으로 전자책을 오디오북으로 바꾸는 Apache-2.0 무료 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "책 파일을 넣으면 읽어서 음성 파일로 만들며, 그 음성의 사용 범위는 음성 모델 라이선스가 정합니다."
          }
        ],
        "items": [
          "26.12.25 버전은 2026년 12월 24일에 나왔고 최신 커밋은 2026년 12월 25일입니다.",
          "작성자는 1696개 언어와 여러 음성 엔진을 제시합니다.",
          "README 기준 최소 RAM 2GB, VRAM 1GB이며 CPU만 쓰면 최신 엔진은 매우 느립니다.",
          "전용 웹사이트는 없고 GitHub와 PyPI에서 배포됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 README, 소스 코드, 모델 라이선스를 바탕으로 합니다. PromptQuorum은 실행하지 않아 음질과 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**라이선스:** 기본 음성은 비상업용입니다. 음성을 공개하기 전에 선택한 엔진을 확인하세요.",
          "**권리:** 변환할 수 있는 책만 쓰고, 음성 복제는 당사자의 허락이 있을 때만 하세요.",
          "**용량:** 첫 실행 때 수 GB의 프로그램과 모델이 전용 폴더에 설치됩니다.",
          "**공유:** `--share`는 화면에 접속하는 공개 링크를 만듭니다. 필요 없으면 쓰지 마세요."
        ]
      },
      "overview": {
        "id": "what-is-ebook2audiobook",
        "title": "ebook2audiobook란?",
        "content": [
          "**ebook2audiobook은 책을 메타데이터와 장이 있는 음성으로 바꿉니다.** EPUB, MOBI, PDF, TXT, HTML 등을 읽고 스캔 페이지에는 OCR을 쓰며 M4B, MP3 등으로 저장합니다.",
          "GitHub의 DrewThomasson 저장소에서 개발합니다. README는 쉼과 음성 전환을 위한 SML 태그와 내 녹음으로 하는 선택적 음성 복제를 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[PyPI](https://pypi.org/project/ebook2audiobook/)에서 `pipx install ebook2audiobook`으로 설치하거나 [저장소](https://github.com/DrewThomasson/ebook2audiobook)를 복제해 실행 스크립트를 돌리세요.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "pipx 또는 pip",
            "받는 방법": "`pipx install ebook2audiobook`"
          },
          {
            "항목": "Linux·macOS",
            "받는 방법": "복제 후 `./ebook2audiobook.command`"
          },
          {
            "항목": "Windows",
            "받는 방법": "복제 후 `ebook2audiobook.cmd`"
          },
          {
            "항목": "Docker",
            "받는 방법": "`athomasson2/ebook2audiobook` 이미지"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "전용 사이트 없음, 저장소 참고"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        "note": "Apache-2.0으로 무료입니다. 웹 앱은 localhost:7860에서 열립니다. 실행 스크립트는 macOS에서 Homebrew, Windows에서 Scoop을 설치합니다."
      },
      "features": {
        "id": "features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**아래 기능은 README에 문서화되어 있습니다.**"
        ],
        "items": [
          "**입력:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML, OCR 이미지. EPUB와 MOBI가 가장 좋습니다.",
          "**출력:** M4B, MP3, FLAC, OGG, WAV 등, 모노 또는 스테레오.",
          "**엔진:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox 등.",
          "**기타:** 선택적 음성 복제, SML 태그, 명령줄 헤드리스 모드."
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
            "항목": "RAM",
            "자료의 설명": "최소 2GB, 권장 8GB"
          },
          {
            "항목": "GPU 메모리",
            "자료의 설명": "최소 1GB, 권장 4GB"
          },
          {
            "항목": "CPU만 사용",
            "자료의 설명": "최신 엔진은 매우 느림"
          },
          {
            "항목": "pip 명령",
            "자료의 설명": "Python 3.8 이상"
          },
          {
            "항목": "Windows Docker",
            "자료의 설명": "가상화 활성화"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "음성 모델 라이선스와 오류 보고",
        "content": [
          "**명령줄 기본 엔진은 [XTTSv2](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/app.py)이며 [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)는 비상업적 이용만 허용합니다.** [웹 앱의 초기 엔진 설정](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py)은 Fairseq이고 [MMS 모델](https://huggingface.co/facebook/mms-tts)은 CC BY-NC 4.0이며, 언어에 따라 엔진이 바뀔 수 있습니다.",
          "**익명화된 오류·예외 보고가 [기본으로 켜져](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) radsl.net으로 전송됩니다.** [보고 코드](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py)는 책 이름, 출력 폴더, 음성 이름을 지우고 시스템 정보를 덧붙입니다. `DO_NOT_TRACK=1`로 끌 수 있으며 README 텍스트 검색에서는 언급을 찾지 못했습니다. 같은 설정은 pyannote와 Gradio 통계도 끕니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "소스 코드와 라이선스 문서를 읽은 내용이며 PromptQuorum은 네트워크를 감시하지 않았습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자와 그렇지 않은 사용자",
        "items": [
          "**적합:** 내가 가진 DRM 없는 책으로 개인 감상용 오디오북을 만들 때.",
          "**먼저 확인:** 저자와 출판사는 출력의 상업적 이용을 허용하는 엔진이 필요합니다.",
          "**부적합:** 큰 다운로드나 터미널 없이 완성된 앱을 원하는 분."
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
            "앱": "[TTS WebUI](/ko/power-local-llm/tts-webui-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT 코드",
            "주요 차이": "여러 음성 모델용 웹 화면"
          },
          {
            "앱": "[Coqui TTS](/ko/power-local-llm/coqui-tts-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MPL 2.0",
            "주요 차이": "직접 스크립트를 짜는 음성 도구 모음"
          },
          {
            "앱": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "음성 복제를 지원하는 데스크톱 스튜디오"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "내 책이 컴퓨터 밖으로 나가나요?",
            "a": "변환은 로컬에서 합니다. 선택 사항인 Hugging Face Space와 Colab 버전은 원격 서버에서 실행됩니다."
          },
          {
            "q": "상업용 음성에는 어떤 엔진을 쓰나요?",
            "a": "모델 라이선스가 허용하는 것을 골라 직접 읽으세요. 이 리뷰는 어떤 엔진도 보증하지 않습니다."
          },
          {
            "q": "완전히 지우려면?",
            "a": "README는 내장 제거 프로그램을 먼저 실행하라고 합니다. pip 패키지만 지우면 폴더와 모델이 남습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "ebook2audiobook은 DRM 없는 내 책을 내 장비에서 개인용 오디오북으로 만드는 데 유능한 선택입니다. 기본 음성의 결과물은 공개하거나 팔지 마세요. 오류 보고를 원치 않으면 `DO_NOT_TRACK=1`을 설정하세요. PromptQuorum은 음성 품질을 평가하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook) — 설치, 형식, 하드웨어, 제한.",
          "[릴리스](https://github.com/DrewThomasson/ebook2audiobook/releases) — 26.12.25 버전.",
          "[XTTS-v2 라이선스](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — 비상업 조건.",
          "[MMS TTS 모델 카드](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[설정 파일](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — 오류 보고 기본값과 전송 대상.",
          "[보고 코드](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — 가려지는 항목."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[TTS WebUI 리뷰](/ko/power-local-llm/tts-webui-review) — 여러 음성 모델을 한 화면에서.",
          "[Coqui TTS 리뷰](/ko/power-local-llm/coqui-tts-review) — XTTS를 만든 음성 도구 모음.",
          "[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 로컬 음성 스튜디오.",
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 로컬 음성 도구 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
