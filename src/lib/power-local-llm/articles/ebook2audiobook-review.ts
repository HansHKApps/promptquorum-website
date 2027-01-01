// ebook2audiobook Review: Apache-2.0 eBook-to-audiobook converter with a local web UI; default voice models are non-commercial
// Slug: ebook2audiobook-review
// Sources (read 2026-12-25, no hands-on testing): github.com/DrewThomasson/ebook2audiobook (README, app.py, lib/conf.py, lib/conf_models.py,
// lib/classes/bug_reporter.py, releases), pypi.org/project/ebook2audiobook, coqui/XTTS-v2 LICENSE.txt, facebook/mms-tts model card.
// No website of its own. Free: no prices, no currency rows. Hardware and language figures are the maker's, not measured here.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://github.com/DrewThomasson/ebook2audiobook",
    nugget: {
      angle: "1696 languages on your own hardware",
      fact: "Per the README, ebook2audiobook converts eBooks into audiobooks with voice cloning and supports 1696 languages.",
      sourceUrl: "https://github.com/DrewThomasson/ebook2audiobook#readme",
      readDate: "2027-01-01"
    },
    title: "ebook2audiobook Review: Local Audiobooks in 1696 Languages",
    seoTitle: "ebook2audiobook Review: Local Audiobooks in 1696 Languages",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) is a free tool that converts eBooks into audiobooks with chapters, using text-to-speech on your own hardware. It runs as a local web app or from the command line. This review rests on the project’s README, source code and the model licences, read on 1 January 2027.",
    metaDescription: "ebook2audiobook review: turn your eBooks into chaptered audiobooks on your own computer, with voice cloning. Setup, hardware needs and voice licences.",
    twitterDescription: "ebook2audiobook review: turn your eBooks into chaptered audiobooks on your own computer, with voice cloning. Setup, hardware needs and voice licences.",
    audience: "Readers who want to listen to their own DRM-free eBooks, and anyone who needs to know whether the audio may be published or sold.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ebook2audiobook review",
    targetKeywords: [
      "ebook2audiobook review",
      "ebook2audiobook license",
      "ebook to audiobook local",
      "xtts non-commercial",
      "ebook2audiobook install",
      "ebook2audiobook docker",
      "ebook2audiobook voice cloning"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobook turns your eBooks into chaptered audiobooks on your own computer and, per its [README](https://github.com/DrewThomasson/ebook2audiobook#readme), supports 1696 languages and voice cloning.** **The code is Apache-2.0; XTTSv2 and the Fairseq MMS voice models allow non-commercial use only.**",
    quickAnswerTop: {
      en: {
        question: "Can ebook2audiobook make audiobooks on my own computer?",
        answer: "Yes. It converts EPUB, MOBI, PDF and other formats into chaptered audiobooks on your hardware, and the README lists 1696 languages. Check the licence of the voice model before you publish the audio.",
        bullets: [
          "The latest release is 26.12.31, dated 31 December 2026.",
          "Use only books without DRM that you acquired legally, as the README says.",
          "Anonymised crash reports are on by default; `DO_NOT_TRACK=1` turns them off."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is ebook2audiobook?",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Install and Convert Your First Book",
        anchor: "setup"
      },
      {
        label: "Main Features",
        anchor: "features"
      },
      {
        label: "Local Voice Models and Offline Use",
        anchor: "local-models"
      },
      {
        label: "What You Can Do With It",
        anchor: "usage"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Voice Licences and Crash Reports",
        anchor: "data-and-licences"
      },
      {
        label: "Common Problems and Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who It Fits and Who Should Skip It",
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
            text: "ebook2audiobook is a free Apache-2.0 tool that converts eBooks into audiobooks with local text-to-speech engines."
          },
          {
            type: "plain-terms",
            text: "You give it a book file and it reads it aloud into an audio file; the voice model decides what you may do with that audio."
          }
        ],
        items: [
          "Version 26.12.31 was released on 31 December 2026, and the project’s latest commit carries the same date.",
          "The maker lists 1696 languages and many speech engines.",
          "Minimum 2 GB RAM and 1 GB VRAM per README; CPU-only runs are very slow with modern engines.",
          "There is no dedicated website; the project lives on GitHub and PyPI."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review rests on the README, source code and model licences."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Licence:** XTTSv2 and the web app’s starting Fairseq MMS models are non-commercial. Check the engine you select before publishing audio.",
          "**Rights:** use only books you may convert, and clone a voice only with that person's permission.",
          "**Disk:** the first start installs programs and models of several gigabytes into its own folder.",
          "**Sharing:** the `--share` option creates a public web link to your interface; leave it off unless you need it."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "What Is ebook2audiobook?",
        content: [
          "**ebook2audiobook converts books to audio with metadata and chapters.** It reads EPUB, MOBI, PDF, TXT, HTML and other formats, uses OCR for scanned pages and writes M4B, MP3 and more.",
          "It is developed in the DrewThomasson repository on GitHub. The README describes SML tags for pauses and voice changes and optional voice cloning from your own recording."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install it from [PyPI](https://pypi.org/project/ebook2audiobook/) with `pipx install ebook2audiobook`, or clone the [repository](https://github.com/DrewThomasson/ebook2audiobook) and run the launcher.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "pipx or pip",
            "How to get it": "`pipx install ebook2audiobook`"
          },
          {
            Option: "Linux and macOS",
            "How to get it": "Clone, then `./ebook2audiobook.command`"
          },
          {
            Option: "Windows",
            "How to get it": "Clone, then `ebook2audiobook.cmd`"
          },
          {
            Option: "Docker",
            "How to get it": "`athomasson2/ebook2audiobook` images"
          },
          {
            Option: "Website",
            "How to get it": "No dedicated website; use the repository"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        note: "Free under Apache-2.0. The web app opens at localhost:7860. On macOS the launcher installs Homebrew programs, on Windows it installs Scoop."
      },
      setup: {
        id: "setup",
        title: "How to Install and Convert Your First Book",
        content: [
          "**The steps follow the [README](https://github.com/DrewThomasson/ebook2audiobook#readme); the first start downloads several gigabytes of programs and models.** It needs at least 2 GB RAM and 1 GB VRAM, with 8 GB and 4 GB recommended."
        ],
        numberedItems: [
          "Install the command: `pipx install ebook2audiobook` (Python 3.8 or newer), or clone the repository.",
          "Run `ebook2audiobook` and wait for the first installation to finish.",
          "Open `http://localhost:7860` in your browser.",
          "Upload an EPUB or MOBI file, choose the language, the engine and, if you want, a voice recording to clone.",
          "Without the web app, run for example: `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "Main Features",
        content: [
          "**These functions are documented in the README.**"
        ],
        items: [
          "**Input:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML and images with OCR; EPUB and MOBI work best.",
          "**Output:** M4B, MP3, FLAC, OGG, WAV and other formats, mono or stereo.",
          "**Engines:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox and others.",
          "**Extras:** optional voice cloning, SML tags and a headless command-line mode."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Voice Models and Offline Use",
        items: [
          "**Engines:** XTTSv2, Bark, Fairseq, VITS, Piper, Kokoro, Chatterbox and many more run on your computer.",
          "**Your own model:** the command line accepts a custom model zip file.",
          "**Offline machine:** `tools/preload_models.py` downloads the models into one folder that you can copy over.",
          "**Older hardware:** the README suggests lighter engines such as YourTTS or Tacotron2 on CPU."
        ]
      },
      usage: {
        id: "usage",
        title: "What You Can Do With It",
        items: [
          "**Personal listening:** turn a book into an M4B file with chapters.",
          "**Voice switching:** SML tags add pauses and change the voice inside one book.",
          "**Translation:** a bundled script translates eBooks offline before conversion.",
          "**Quality check:** another script compares the audiobook with the text to find invented passages."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**The figures below are the project's own statements.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "RAM",
            "What the sources say": "2 GB minimum, 8 GB recommended"
          },
          {
            Item: "GPU memory",
            "What the sources say": "1 GB minimum, 4 GB recommended"
          },
          {
            Item: "CPU only",
            "What the sources say": "Very slow with modern engines"
          },
          {
            Item: "pip command",
            "What the sources say": "Python 3.8 or newer"
          },
          {
            Item: "Windows Docker",
            "What the sources say": "Virtualization enabled"
          }
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Voice Licences and Crash Reports",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) is under the Coqui Public Model License, which allows non-commercial use of the model and its output only.** The web app’s [starting engine setting](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) is Fairseq, whose [MMS models](https://huggingface.co/facebook/mms-tts) are CC BY-NC 4.0. The README says the default engine depends on the language you choose.",
          "**Anonymised crash and exception reports are [enabled by default](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) and sent to radsl.net.** The [reporter code](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) removes book names, output folders and voice names and adds system details. Setting `DO_NOT_TRACK=1` turns it off; a text search of the README found no mention. The same configuration switches off pyannote and Gradio analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "This comes from reading source code and licence texts; PromptQuorum has not monitored network traffic. It is not legal advice."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Problems and Mistakes",
        items: [
          "**Deleting with pip only.** The folder and its gigabytes of models stay. Run `ebook2audiobook --uninstall` first, and move your audiobooks out before that: it deletes the whole folder.",
          "**A long folder path.** Keep it at 98 characters or fewer on Linux and macOS, 179 on Windows.",
          "**Converting everything in an EPUB.** The format has no standard chapter structure, so remove unwanted text first.",
          "**GPU not detected.** The README points to its [GPU issues wiki page](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES).",
          "**Using `--share` without need.** It creates a public web link to your interface."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who It Fits and Who Should Skip It",
        items: [
          "**Fits:** people making audiobooks for their own listening from books they own without DRM.",
          "**Check first:** authors or publishers, who need an engine whose licence allows commercial output.",
          "**Skip:** if you want a finished app with no large downloads or terminal steps."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[TTS WebUI](/power-local-llm/tts-webui-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT code",
            "Key difference": "Web interface for many speech models, not book-focused"
          },
          {
            App: "[Coqui TTS](/power-local-llm/coqui-tts-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MPL 2.0",
            "Key difference": "Speech toolkit you script yourself"
          },
          {
            App: "[Voicebox](/power-local-llm/voicebox-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop voice studio with cloning"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I sell audiobooks made with ebook2audiobook?",
            a: "Not with XTTSv2 or the Fairseq MMS models: both are licensed for non-commercial use. Pick an engine whose licence allows it, and make sure you hold the rights to the book text and any cloned voice."
          },
          {
            q: "Does my book leave my computer?",
            a: "Conversion runs locally. The optional Hugging Face Space and Colab versions run on remote servers."
          },
          {
            q: "Which engine should I use for commercial audio?",
            a: "Pick one whose model licence allows it and read that licence; this review does not clear any engine."
          },
          {
            q: "How do I remove it completely?",
            a: "The README says to run the built-in uninstaller first; removing the pip package alone leaves the folder and models."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "ebook2audiobook is a capable option for turning your own DRM-free books into personal audiobooks on your hardware, in many languages. XTTSv2 and the Fairseq MMS voices are non-commercial only, so before you publish or sell audio, pick an engine whose licence allows it. Set `DO_NOT_TRACK=1` if you want no crash reports."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook) — install, formats, hardware and limits.",
          "[Releases](https://github.com/DrewThomasson/ebook2audiobook/releases) — version 26.12.31, read 1 January 2027.",
          "[XTTS-v2 licence](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — non-commercial terms.",
          "[MMS TTS model card](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Configuration file](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — crash report default and endpoint.",
          "[Crash reporter code](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — what is redacted."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[TTS WebUI Review](/power-local-llm/tts-webui-review) — many speech models behind one interface.",
          "[Coqui TTS Review](/power-local-llm/coqui-tts-review) — the speech toolkit behind XTTS.",
          "[Voicebox Review](/power-local-llm/voicebox-review) — a local voice studio.",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared) — how local voice tools compare.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "ebook2audiobook Review: Local Audiobooks in 1696 Languages",
      description: "ebook2audiobook review: turn your eBooks into chaptered audiobooks on your own computer, with voice cloning. Setup, hardware needs and voice licences.",
      url: "https://www.promptquorum.com/power-local-llm/ebook2audiobook-review",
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
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "ebook2audiobook"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ebook2audiobook-review"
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
          name: "ebook2audiobook Review",
          item: "https://www.promptquorum.com/power-local-llm/ebook2audiobook-review"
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
    title: "ebook2audiobook Review: Lokale Hörbücher, 1696 Sprachen",
    seoTitle: "ebook2audiobook Review: Lokale Hörbücher, 1696 Sprachen",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) ist ein kostenloses Werkzeug, das E-Books mit Kapiteln in Hörbücher umwandelt, mit Sprachsynthese auf eigener Hardware. Es läuft als lokale Web-App oder in der Kommandozeile. Diese Rezension stützt sich auf README, Quellcode und Modelllizenzen, gelesen am 1. Januar 2027.",
    metaDescription: "ebook2audiobook Review: E-Books auf dem eigenen Rechner zu Hörbüchern mit Kapiteln machen, mit Stimmklonen. Einrichtung, Hardware und Stimmlizenzen.",
    twitterDescription: "ebook2audiobook Review: E-Books auf dem eigenen Rechner zu Hörbüchern mit Kapiteln machen, mit Stimmklonen. Einrichtung, Hardware und Stimmlizenzen.",
    audience: "Alle, die eigene DRM-freie E-Books hören wollen, und alle, die wissen müssen, ob das Audio veröffentlicht oder verkauft werden darf.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ebook2audiobook Rezension",
    targetKeywords: [
      "ebook2audiobook rezension",
      "ebook2audiobook lizenz",
      "ebook in hörbuch umwandeln lokal",
      "xtts nicht kommerziell",
      "ebook2audiobook installieren",
      "ebook2audiobook docker",
      "ebook2audiobook stimme klonen"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobook macht auf dem eigenen Rechner aus E-Books Hörbücher mit Kapiteln und unterstützt laut [README](https://github.com/DrewThomasson/ebook2audiobook#readme) 1696 Sprachen und Stimmklonen.** **Der Code steht unter Apache-2.0; die Stimmmodelle XTTSv2 und Fairseq MMS erlauben nur nicht kommerzielle Nutzung.**",
    quickAnswerTop: {
      de: {
        question: "Kann ebook2audiobook Hörbücher auf meinem Rechner erzeugen?",
        answer: "Ja. Es wandelt EPUB, MOBI, PDF und weitere Formate auf Ihrer Hardware in Hörbücher mit Kapiteln um; die README nennt 1696 Sprachen. Prüfen Sie vor einer Veröffentlichung die Lizenz des Stimmmodells.",
        bullets: [
          "Die neueste Version ist 26.12.31 vom 31. Dezember 2026.",
          "Laut README nur DRM-freie, rechtmäßig erworbene E-Books verwenden.",
          "Anonymisierte Absturzberichte sind standardmäßig an; `DO_NOT_TRACK=1` schaltet sie ab."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist ebook2audiobook?",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Installieren und das erste Buch umwandeln",
        anchor: "setup"
      },
      {
        label: "Wichtigste Funktionen",
        anchor: "features"
      },
      {
        label: "Lokale Stimmmodelle und Offline-Betrieb",
        anchor: "local-models"
      },
      {
        label: "Wofür es sich nutzen lässt",
        anchor: "usage"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Stimmlizenzen und Absturzberichte",
        anchor: "data-and-licences"
      },
      {
        label: "Häufige Probleme und Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen es passt und für wen nicht",
        anchor: "who-should-use"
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
            text: "ebook2audiobook ist ein kostenloses Apache-2.0-Werkzeug, das E-Books mit lokalen Sprachsynthese-Engines in Hörbücher umwandelt."
          },
          {
            type: "plain-terms",
            text: "Sie geben eine Buchdatei hinein und erhalten sie vorgelesen als Audiodatei; das Stimmmodell entscheidet, was Sie damit dürfen."
          }
        ],
        items: [
          "Version 26.12.31 erschien am 31. Dezember 2026, der letzte Commit im Projekt trägt dasselbe Datum.",
          "Der Autor nennt 1696 Sprachen und zahlreiche Sprach-Engines.",
          "Laut README mindestens 2 GB RAM und 1 GB VRAM; nur auf der CPU sind moderne Engines sehr langsam.",
          "Eine eigene Website gibt es nicht; das Projekt liegt auf GitHub und PyPI."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf README, Quellcode und Modelllizenzen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Lizenz:** XTTSv2 und die Fairseq-MMS-Modelle, mit denen die Web-App startet, sind nicht kommerziell. Vor einer Veröffentlichung die gewählte Engine prüfen.",
          "**Rechte:** Nur Bücher umwandeln, die Sie umwandeln dürfen, und Stimmen nur mit Erlaubnis der Person klonen.",
          "**Speicher:** Der erste Start installiert Programme und Modelle im Umfang mehrerer Gigabyte in einen eigenen Ordner.",
          "**Freigabe:** Die Option `--share` erzeugt einen öffentlichen Weblink zur Oberfläche; nur bei Bedarf nutzen."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "Was ist ebook2audiobook?",
        content: [
          "**ebook2audiobook wandelt Bücher mit Metadaten und Kapiteln in Audio um.** Es liest EPUB, MOBI, PDF, TXT, HTML und weitere Formate, nutzt OCR für gescannte Seiten und schreibt M4B, MP3 und mehr.",
          "Entwickelt wird es im Repository von DrewThomasson auf GitHub. Die README beschreibt SML-Tags für Pausen und Stimmwechsel und optionales Klonen der Stimme aus eigener Aufnahme."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Installieren Sie es über [PyPI](https://pypi.org/project/ebook2audiobook/) mit `pipx install ebook2audiobook` oder klonen Sie das [Repository](https://github.com/DrewThomasson/ebook2audiobook) und starten das Skript.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "pipx oder pip",
            "So bekommen Sie es": "`pipx install ebook2audiobook`"
          },
          {
            Option: "Linux und macOS",
            "So bekommen Sie es": "Klonen, dann `./ebook2audiobook.command`"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "Klonen, dann `ebook2audiobook.cmd`"
          },
          {
            Option: "Docker",
            "So bekommen Sie es": "Images `athomasson2/ebook2audiobook`"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "Keine eigene Website; Repository nutzen"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        note: "Kostenlos unter Apache-2.0. Die Web-App läuft unter localhost:7860. Unter macOS installiert der Starter Homebrew-Programme, unter Windows Scoop."
      },
      setup: {
        id: "setup",
        title: "Installieren und das erste Buch umwandeln",
        content: [
          "**Die Schritte folgen der [README](https://github.com/DrewThomasson/ebook2audiobook#readme); der erste Start lädt mehrere Gigabyte an Programmen und Modellen.** Nötig sind mindestens 2 GB RAM und 1 GB VRAM, empfohlen 8 GB und 4 GB."
        ],
        numberedItems: [
          "Befehl installieren: `pipx install ebook2audiobook` (Python 3.8 oder neuer), oder das Repository klonen.",
          "`ebook2audiobook` starten und die Erstinstallation abwarten.",
          "Im Browser `http://localhost:7860` öffnen.",
          "EPUB- oder MOBI-Datei hochladen, Sprache, Engine und bei Bedarf eine Stimmaufnahme zum Klonen wählen.",
          "Ohne Web-App zum Beispiel: `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "Wichtigste Funktionen",
        content: [
          "**Diese Funktionen sind in der README dokumentiert.**"
        ],
        items: [
          "**Eingabe:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML und Bilder mit OCR; EPUB und MOBI funktionieren am besten.",
          "**Ausgabe:** M4B, MP3, FLAC, OGG, WAV und weitere, mono oder stereo.",
          "**Engines:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox und andere.",
          "**Extras:** optionales Stimmklonen, SML-Tags und ein Headless-Modus für die Kommandozeile."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Stimmmodelle und Offline-Betrieb",
        items: [
          "**Engines:** XTTSv2, Bark, Fairseq, VITS, Piper, Kokoro, Chatterbox und viele weitere laufen auf Ihrem Rechner.",
          "**Eigenes Modell:** Die Kommandozeile nimmt eine ZIP-Datei mit eigenem Modell an.",
          "**Rechner ohne Netz:** `tools/preload_models.py` lädt die Modelle in einen Ordner, den Sie hinüberkopieren.",
          "**Ältere Hardware:** Für die CPU empfiehlt die README leichtere Engines wie YourTTS oder Tacotron2."
        ]
      },
      usage: {
        id: "usage",
        title: "Wofür es sich nutzen lässt",
        items: [
          "**Selbst hören:** ein Buch als M4B-Datei mit Kapiteln erzeugen.",
          "**Stimmwechsel:** SML-Tags setzen Pausen und wechseln die Stimme innerhalb eines Buchs.",
          "**Übersetzen:** Ein mitgeliefertes Skript übersetzt E-Books offline vor der Umwandlung.",
          "**Kontrolle:** Ein weiteres Skript vergleicht Hörbuch und Text und findet erfundene Passagen."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        itemHeadings: true,
        content: [
          "**Die folgenden Werte sind Angaben des Projekts.**"
        ],
        columns: [
          "Punkt",
          "Angabe der Quellen"
        ],
        rows: [
          {
            Punkt: "RAM",
            "Angabe der Quellen": "Mindestens 2 GB, 8 GB empfohlen"
          },
          {
            Punkt: "GPU-Speicher",
            "Angabe der Quellen": "Mindestens 1 GB, 4 GB empfohlen"
          },
          {
            Punkt: "Nur CPU",
            "Angabe der Quellen": "Mit modernen Engines sehr langsam"
          },
          {
            Punkt: "pip-Befehl",
            "Angabe der Quellen": "Python 3.8 oder neuer"
          },
          {
            Punkt: "Docker unter Windows",
            "Angabe der Quellen": "Virtualisierung aktiviert"
          }
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Stimmlizenzen und Absturzberichte",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) steht unter der Coqui Public Model License, die nur nicht kommerzielle Nutzung von Modell und Ausgabe erlaubt.** Die [Starteinstellung](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) der Web-App ist Fairseq, dessen [MMS-Modelle](https://huggingface.co/facebook/mms-tts) unter CC BY-NC 4.0 stehen. Laut README hängt die Standard-Engine von der gewählten Sprache ab.",
          "**Anonymisierte Absturz- und Fehlerberichte sind [standardmäßig aktiviert](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) und gehen an radsl.net.** Der [Berichtscode](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) entfernt Buchnamen, Ausgabeordner und Stimmnamen und ergänzt Systemangaben. `DO_NOT_TRACK=1` schaltet das ab; eine Textsuche in der README ergab keinen Hinweis darauf. Dieselbe Konfiguration deaktiviert die Analysen von pyannote und Gradio."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies stammt aus Quellcode und Lizenztexten; PromptQuorum hat keinen Netzwerkverkehr überwacht. Es ist keine Rechtsberatung."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Probleme und Fehler",
        items: [
          "**Nur mit pip deinstallieren.** Ordner und Modelle von mehreren Gigabyte bleiben. Zuerst `ebook2audiobook --uninstall` ausführen und vorher die Hörbücher herausverschieben: Der ganze Ordner wird gelöscht.",
          "**Zu langer Ordnerpfad.** Höchstens 98 Zeichen unter Linux und macOS, 179 unter Windows.",
          "**Alles aus einer EPUB umwandeln.** Das Format hat keine einheitliche Kapitelstruktur; entfernen Sie vorher Unerwünschtes.",
          "**GPU wird nicht erkannt.** Die README verweist auf die [Wiki-Seite zu GPU-Problemen](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES).",
          "**`--share` ohne Bedarf nutzen.** Es erzeugt einen öffentlichen Weblink zur Oberfläche."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt und für wen nicht",
        items: [
          "**Passt:** für Hörbücher zum eigenen Gebrauch aus DRM-freien Büchern, die Ihnen gehören.",
          "**Vorher prüfen:** Autoren und Verlage brauchen eine Engine, deren Lizenz kommerzielle Ausgabe erlaubt.",
          "**Nicht passend:** wenn Sie eine fertige App ohne große Downloads oder Terminal wollen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[TTS WebUI](/de/power-local-llm/tts-webui-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT-Code",
            Hauptunterschied: "Weboberfläche für viele Sprachmodelle, nicht für Bücher"
          },
          {
            App: "[Coqui TTS](/de/power-local-llm/coqui-tts-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MPL 2.0",
            Hauptunterschied: "Sprach-Toolkit zum Selbstskripten"
          },
          {
            App: "[Voicebox](/de/power-local-llm/voicebox-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Desktop-Stimmstudio mit Klonen"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Darf ich Hörbücher aus ebook2audiobook verkaufen?",
            a: "Nicht mit XTTSv2 oder den Fairseq-MMS-Modellen: Beide sind nur für nicht kommerzielle Nutzung lizenziert. Wählen Sie eine Engine, deren Lizenz das erlaubt, und sichern Sie die Rechte am Buchtext und an geklonten Stimmen."
          },
          {
            q: "Verlässt mein Buch den Rechner?",
            a: "Die Umwandlung läuft lokal. Die optionalen Versionen als Hugging Face Space und Colab laufen auf fremden Servern."
          },
          {
            q: "Welche Engine für kommerzielles Audio?",
            a: "Eine, deren Modelllizenz das erlaubt, und diese Lizenz lesen; diese Rezension gibt keine Engine frei."
          },
          {
            q: "Wie entferne ich alles?",
            a: "Laut README zuerst den eingebauten Deinstallierer starten; das Entfernen nur des pip-Pakets lässt Ordner und Modelle zurück."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "ebook2audiobook ist eine brauchbare Wahl, um eigene DRM-freie Bücher auf der eigenen Hardware in vielen Sprachen zu persönlichen Hörbüchern zu machen. XTTSv2- und Fairseq-MMS-Stimmen sind nur nicht kommerziell nutzbar: Wählen Sie vor Veröffentlichung oder Verkauf eine Engine, deren Lizenz das erlaubt. Mit `DO_NOT_TRACK=1` werden keine Absturzberichte gesendet."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README von ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — Installation, Formate, Hardware und Grenzen.",
          "[Releases](https://github.com/DrewThomasson/ebook2audiobook/releases) — Version 26.12.31, gelesen am 1. Januar 2027.",
          "[XTTS-v2-Lizenz](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — nicht kommerzielle Bedingungen.",
          "[Modellkarte MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Konfigurationsdatei](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — Standard und Ziel der Absturzberichte.",
          "[Code des Berichtsmoduls](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — was unkenntlich gemacht wird."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[TTS WebUI-Rezension](/de/power-local-llm/tts-webui-review) — viele Sprachmodelle in einer Oberfläche.",
          "[Coqui TTS-Rezension](/de/power-local-llm/coqui-tts-review) — das Toolkit hinter XTTS.",
          "[Voicebox-Rezension](/de/power-local-llm/voicebox-review) — ein lokales Stimmstudio.",
          "[Lokale Sprach- und Audiowerkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — lokale Sprachwerkzeuge im Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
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
    title: "Avis ebook2audiobook : livres audio locaux, 1696 langues",
    seoTitle: "Avis ebook2audiobook : livres audio locaux, 1696 langues",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) est un outil gratuit qui transforme des ebooks en livres audio avec chapitres, grâce à la synthèse vocale sur votre matériel. Il s’utilise en application web locale ou en ligne de commande. Cet avis repose sur le README, le code source et les licences des modèles, consultés le 1er janvier 2027.",
    metaDescription: "Avis ebook2audiobook : transformez vos ebooks en livres audio avec chapitres sur votre ordinateur, avec clonage de voix. Installation, matériel, licences.",
    twitterDescription: "Avis ebook2audiobook : transformez vos ebooks en livres audio avec chapitres sur votre ordinateur, avec clonage de voix. Installation, matériel, licences.",
    audience: "Les lecteurs qui veulent écouter leurs ebooks sans DRM, et quiconque doit savoir si l’audio peut être publié ou vendu.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test ebook2audiobook",
    targetKeywords: [
      "ebook2audiobook avis",
      "ebook2audiobook licence",
      "ebook en livre audio local",
      "xtts non commercial",
      "ebook2audiobook installation",
      "ebook2audiobook docker",
      "ebook2audiobook clonage de voix"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobook transforme vos ebooks en livres audio avec chapitres sur votre ordinateur et gère, selon son [README](https://github.com/DrewThomasson/ebook2audiobook#readme), 1696 langues et le clonage de voix.** **Le code est sous Apache-2.0 ; les modèles vocaux XTTSv2 et Fairseq MMS n’autorisent qu’un usage non commercial.**",
    quickAnswerTop: {
      fr: {
        question: "ebook2audiobook peut-il créer des livres audio sur mon ordinateur ?",
        answer: "Oui. Il convertit EPUB, MOBI, PDF et d’autres formats en livres audio avec chapitres sur votre matériel, et le README annonce 1696 langues. Vérifiez la licence du modèle vocal avant de publier l’audio.",
        bullets: [
          "La dernière version est la 26.12.31, datée du 31 décembre 2026.",
          "Le README demande de n’utiliser que des ebooks sans DRM, acquis légalement.",
          "Les rapports de plantage anonymisés sont activés par défaut ; `DO_NOT_TRACK=1` les coupe."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que ebook2audiobook ?",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Installer et convertir un premier livre",
        anchor: "setup"
      },
      {
        label: "Fonctions principales",
        anchor: "features"
      },
      {
        label: "Modèles vocaux locaux et usage hors ligne",
        anchor: "local-models"
      },
      {
        label: "Ce que vous pouvez en faire",
        anchor: "usage"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Licences des voix et rapports de plantage",
        anchor: "data-and-licences"
      },
      {
        label: "Problèmes et erreurs fréquents",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui, et pour qui pas",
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
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ebook2audiobook est un outil gratuit sous Apache-2.0 qui transforme des ebooks en livres audio avec des moteurs de synthèse vocale locaux."
          },
          {
            type: "plain-terms",
            text: "Vous lui donnez un fichier de livre et il le lit dans un fichier audio ; le modèle de voix décide de ce que vous pouvez en faire."
          }
        ],
        items: [
          "La version 26.12.31 est sortie le 31 décembre 2026, date aussi du dernier commit du projet.",
          "L’auteur annonce 1696 langues et de nombreux moteurs vocaux.",
          "Selon le README, 2 Go de RAM et 1 Go de VRAM au minimum ; sur CPU seul, les moteurs récents sont très lents.",
          "Pas de site dédié : le projet vit sur GitHub et PyPI."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet avis repose sur le README, le code source et les licences des modèles."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Licence :** XTTSv2 et les modèles Fairseq MMS avec lesquels démarre l’application web sont non commerciaux. Vérifiez le moteur choisi avant de publier.",
          "**Droits :** ne convertissez que les livres que vous avez le droit de convertir, et ne clonez une voix qu’avec l’accord de la personne.",
          "**Disque :** le premier lancement installe des programmes et des modèles de plusieurs gigaoctets dans son dossier.",
          "**Partage :** l’option `--share` crée un lien web public vers l’interface ; à éviter sans besoin."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "Qu’est-ce que ebook2audiobook ?",
        content: [
          "**ebook2audiobook convertit des livres en audio avec métadonnées et chapitres.** Il lit EPUB, MOBI, PDF, TXT, HTML et d’autres formats, utilise l’OCR pour les pages scannées et écrit M4B, MP3 et plus.",
          "Il est développé dans le dépôt de DrewThomasson sur GitHub. Le README décrit des balises SML pour les pauses et les changements de voix, et le clonage facultatif à partir de votre enregistrement."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**Installez-le depuis [PyPI](https://pypi.org/project/ebook2audiobook/) avec `pipx install ebook2audiobook`, ou clonez le [dépôt](https://github.com/DrewThomasson/ebook2audiobook) et lancez le script.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "pipx ou pip",
            "Comment l’obtenir": "`pipx install ebook2audiobook`"
          },
          {
            Option: "Linux et macOS",
            "Comment l’obtenir": "Cloner puis `./ebook2audiobook.command`"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Cloner puis `ebook2audiobook.cmd`"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "Images `athomasson2/ebook2audiobook`"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "Aucun site dédié ; voir le dépôt"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)"
          }
        ],
        note: "Gratuit sous Apache-2.0. L’application web s’ouvre sur localhost:7860. Sur macOS le lanceur installe des programmes Homebrew, sur Windows Scoop."
      },
      setup: {
        id: "setup",
        title: "Installer et convertir un premier livre",
        content: [
          "**Les étapes suivent le [README](https://github.com/DrewThomasson/ebook2audiobook#readme) ; le premier lancement télécharge plusieurs gigaoctets de programmes et de modèles.** Il faut au moins 2 Go de RAM et 1 Go de VRAM, 8 Go et 4 Go étant recommandés."
        ],
        numberedItems: [
          "Installez la commande : `pipx install ebook2audiobook` (Python 3.8 ou plus récent), ou clonez le dépôt.",
          "Lancez `ebook2audiobook` et attendez la fin de la première installation.",
          "Ouvrez `http://localhost:7860` dans le navigateur.",
          "Chargez un fichier EPUB ou MOBI, choisissez la langue, le moteur et, au besoin, un enregistrement de voix à cloner.",
          "Sans l’application web, par exemple : `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "Fonctions principales",
        content: [
          "**Ces fonctions sont documentées dans le README.**"
        ],
        items: [
          "**Entrée :** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML et images avec OCR ; EPUB et MOBI donnent les meilleurs résultats.",
          "**Sortie :** M4B, MP3, FLAC, OGG, WAV et autres, en mono ou stéréo.",
          "**Moteurs :** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox et d’autres.",
          "**En plus :** clonage de voix facultatif, balises SML et mode sans interface en ligne de commande."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles vocaux locaux et usage hors ligne",
        items: [
          "**Moteurs :** XTTSv2, Bark, Fairseq, VITS, Piper, Kokoro, Chatterbox et bien d’autres tournent sur votre ordinateur.",
          "**Votre modèle :** la ligne de commande accepte un fichier zip de modèle personnalisé.",
          "**Machine hors ligne :** `tools/preload_models.py` télécharge les modèles dans un dossier à recopier.",
          "**Matériel ancien :** sur CPU, le README suggère des moteurs plus légers comme YourTTS ou Tacotron2."
        ]
      },
      usage: {
        id: "usage",
        title: "Ce que vous pouvez en faire",
        items: [
          "**Écoute personnelle :** transformez un livre en fichier M4B avec chapitres.",
          "**Changement de voix :** des balises SML ajoutent des pauses et changent de voix dans un même livre.",
          "**Traduction :** un script fourni traduit les ebooks hors ligne avant la conversion.",
          "**Contrôle :** un autre script compare le livre audio au texte pour repérer les passages inventés."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**Les valeurs ci-dessous sont celles annoncées par le projet.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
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
      privacy: {
        id: "data-and-licences",
        title: "Licences des voix et rapports de plantage",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) relève de la Coqui Public Model License, qui n’autorise qu’un usage non commercial du modèle et de ses sorties.** Le [réglage de départ](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) de l’application web est Fairseq, dont les [modèles MMS](https://huggingface.co/facebook/mms-tts) sont sous CC BY-NC 4.0. Selon le README, le moteur par défaut dépend de la langue choisie.",
          "**Les rapports de plantage et d’erreur anonymisés sont [activés par défaut](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) et envoyés à radsl.net.** Le [code du rapporteur](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) retire noms de livres, dossiers de sortie et noms de voix et ajoute des détails système. `DO_NOT_TRACK=1` le désactive ; une recherche dans le README n’a trouvé aucune mention. La même configuration coupe les statistiques de pyannote et de Gradio."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces éléments viennent de la lecture du code et des licences ; PromptQuorum n’a pas surveillé le trafic réseau. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Problèmes et erreurs fréquents",
        items: [
          "**Désinstaller avec pip seulement.** Le dossier et ses gigaoctets de modèles restent. Lancez d’abord `ebook2audiobook --uninstall`, après avoir déplacé vos livres audio : tout le dossier est supprimé.",
          "**Un chemin de dossier trop long.** 98 caractères au plus sous Linux et macOS, 179 sous Windows.",
          "**Convertir tout le contenu d’un EPUB.** Le format n’a pas de structure de chapitres standard ; retirez d’abord le texte indésirable.",
          "**GPU non détecté.** Le README renvoie vers sa [page wiki sur les problèmes de GPU](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES).",
          "**Utiliser `--share` sans besoin.** Il crée un lien web public vers l’interface."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui pas",
        items: [
          "**Convient :** pour des livres audio à usage personnel à partir de livres sans DRM qui vous appartiennent.",
          "**À vérifier :** auteurs et éditeurs doivent choisir un moteur dont la licence autorise un usage commercial.",
          "**Pas pour vous :** si vous voulez une application prête sans gros téléchargements ni terminal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[TTS WebUI](/fr/power-local-llm/tts-webui-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / code MIT",
            "Différence principale": "Interface web pour de nombreux modèles vocaux"
          },
          {
            Application: "[Coqui TTS](/fr/power-local-llm/coqui-tts-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MPL 2.0",
            "Différence principale": "Boîte à outils vocale à scripter"
          },
          {
            Application: "[Voicebox](/fr/power-local-llm/voicebox-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Studio de voix de bureau avec clonage"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Puis-je vendre des livres audio créés avec ebook2audiobook ?",
            a: "Pas avec XTTSv2 ni les modèles Fairseq MMS : les deux sont sous licence non commerciale. Choisissez un moteur dont la licence le permet, et assurez-vous d’avoir les droits sur le texte et sur toute voix clonée."
          },
          {
            q: "Mon livre quitte-t-il mon ordinateur ?",
            a: "La conversion est locale. Les versions facultatives Hugging Face Space et Colab tournent sur des serveurs distants."
          },
          {
            q: "Quel moteur pour un usage commercial ?",
            a: "Un moteur dont la licence du modèle l’autorise, licence à lire ; ce test n’en valide aucun."
          },
          {
            q: "Comment tout supprimer ?",
            a: "Le README demande de lancer d’abord le désinstalleur intégré ; retirer seulement le paquet pip laisse le dossier et les modèles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "ebook2audiobook est une option solide pour transformer vos livres sans DRM en livres audio personnels sur votre matériel, dans de nombreuses langues. Les voix XTTSv2 et Fairseq MMS sont réservées à un usage non commercial : avant de publier ou de vendre l’audio, choisissez un moteur dont la licence le permet. Définissez `DO_NOT_TRACK=1` si vous ne voulez pas de rapports de plantage."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README d’ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — installation, formats, matériel et limites.",
          "[Versions](https://github.com/DrewThomasson/ebook2audiobook/releases) — version 26.12.31, consulté le 1er janvier 2027.",
          "[Licence XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — conditions non commerciales.",
          "[Fiche MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Fichier de configuration](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — valeur par défaut et destination des rapports.",
          "[Code du rapporteur](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — ce qui est masqué."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de TTS WebUI](/fr/power-local-llm/tts-webui-review) — de nombreux modèles derrière une interface.",
          "[Test de Coqui TTS](/fr/power-local-llm/coqui-tts-review) — la boîte à outils derrière XTTS.",
          "[Test de Voicebox](/fr/power-local-llm/voicebox-review) — un studio de voix local.",
          "[Outils de voix et d’audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — comparaison des outils vocaux locaux.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    title: "Reseña ebook2audiobook: audiolibros locales, 1696 idiomas",
    seoTitle: "Reseña ebook2audiobook: audiolibros locales, 1696 idiomas",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) es una herramienta gratuita que convierte ebooks en audiolibros con capítulos mediante síntesis de voz en tu propio hardware. Funciona como app web local o desde la línea de comandos. Esta reseña se basa en el README, el código fuente y las licencias de los modelos, consultados el 1 de enero de 2027.",
    metaDescription: "Reseña de ebook2audiobook: convierte tus ebooks en audiolibros con capítulos en tu equipo, con clonación de voz. Instalación, hardware y licencias.",
    twitterDescription: "Reseña de ebook2audiobook: convierte tus ebooks en audiolibros con capítulos en tu equipo, con clonación de voz. Instalación, hardware y licencias.",
    audience: "Quienes quieren escuchar sus ebooks sin DRM y cualquiera que deba saber si el audio se puede publicar o vender.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de ebook2audiobook",
    targetKeywords: [
      "ebook2audiobook análisis",
      "ebook2audiobook licencia",
      "convertir ebook en audiolibro local",
      "xtts no comercial",
      "ebook2audiobook instalar",
      "ebook2audiobook docker",
      "ebook2audiobook clonar voz"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobook convierte tus ebooks en audiolibros con capítulos en tu propio equipo y, según su [README](https://github.com/DrewThomasson/ebook2audiobook#readme), admite 1696 idiomas y clonación de voz.** **El código es Apache-2.0; los modelos de voz XTTSv2 y Fairseq MMS solo permiten uso no comercial.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede ebook2audiobook crear audiolibros en mi equipo?",
        answer: "Sí. Convierte EPUB, MOBI, PDF y otros formatos en audiolibros con capítulos en tu hardware, y el README indica 1696 idiomas. Comprueba la licencia del modelo de voz antes de publicar el audio.",
        bullets: [
          "La última versión es la 26.12.31, del 31 de diciembre de 2026.",
          "El README pide usar solo ebooks sin DRM y adquiridos legalmente.",
          "Los informes de fallos anonimizados están activados por defecto; `DO_NOT_TRACK=1` los desactiva."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es ebook2audiobook?",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalarlo y convertir tu primer libro",
        anchor: "setup"
      },
      {
        label: "Funciones principales",
        anchor: "features"
      },
      {
        label: "Modelos de voz locales y uso sin conexión",
        anchor: "local-models"
      },
      {
        label: "Qué puedes hacer",
        anchor: "usage"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Licencias de voz e informes de fallos",
        anchor: "data-and-licences"
      },
      {
        label: "Problemas y errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es y para quién no",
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
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ebook2audiobook es una herramienta gratuita Apache-2.0 que convierte ebooks en audiolibros con motores de voz locales."
          },
          {
            type: "plain-terms",
            text: "Le das el archivo de un libro y lo lee en voz alta a un archivo de audio; el modelo de voz decide qué puedes hacer con él."
          }
        ],
        items: [
          "La versión 26.12.31 salió el 31 de diciembre de 2026, la misma fecha del último commit del proyecto.",
          "El autor indica 1696 idiomas y muchos motores de voz.",
          "Según el README, mínimo 2 GB de RAM y 1 GB de VRAM; solo con CPU los motores modernos van muy lentos.",
          "No hay web propia; el proyecto está en GitHub y PyPI."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas propias: esta reseña se basa en el README, el código fuente y las licencias de los modelos."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Licencia:** XTTSv2 y los modelos Fairseq MMS con los que arranca la app web son no comerciales. Revisa el motor elegido antes de publicar audio.",
          "**Derechos:** convierte solo libros que puedas convertir y clona una voz solo con permiso de esa persona.",
          "**Disco:** el primer arranque instala programas y modelos de varios gigabytes en su carpeta.",
          "**Compartir:** la opción `--share` crea un enlace web público a la interfaz; no la uses sin necesidad."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "¿Qué es ebook2audiobook?",
        content: [
          "**ebook2audiobook convierte libros en audio con metadatos y capítulos.** Lee EPUB, MOBI, PDF, TXT, HTML y otros formatos, usa OCR en páginas escaneadas y escribe M4B, MP3 y más.",
          "Se desarrolla en el repositorio de DrewThomasson en GitHub. El README describe etiquetas SML para pausas y cambios de voz y la clonación opcional a partir de tu grabación."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Instálalo desde [PyPI](https://pypi.org/project/ebook2audiobook/) con `pipx install ebook2audiobook`, o clona el [repositorio](https://github.com/DrewThomasson/ebook2audiobook) y ejecuta el lanzador.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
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
        note: "Gratis con Apache-2.0. La web se abre en localhost:7860. En macOS el lanzador instala programas con Homebrew y en Windows Scoop."
      },
      setup: {
        id: "setup",
        title: "Cómo instalarlo y convertir tu primer libro",
        content: [
          "**Los pasos siguen el [README](https://github.com/DrewThomasson/ebook2audiobook#readme); el primer arranque descarga varios gigabytes de programas y modelos.** Necesita al menos 2 GB de RAM y 1 GB de VRAM, y se recomiendan 8 GB y 4 GB."
        ],
        numberedItems: [
          "Instala el comando: `pipx install ebook2audiobook` (Python 3.8 o posterior), o clona el repositorio.",
          "Ejecuta `ebook2audiobook` y espera a que termine la primera instalación.",
          "Abre `http://localhost:7860` en el navegador.",
          "Sube un archivo EPUB o MOBI, elige idioma, motor y, si quieres, una grabación de voz para clonar.",
          "Sin la app web, por ejemplo: `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "Funciones principales",
        content: [
          "**Estas funciones están documentadas en el README.**"
        ],
        items: [
          "**Entrada:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML e imágenes con OCR; EPUB y MOBI dan los mejores resultados.",
          "**Salida:** M4B, MP3, FLAC, OGG, WAV y otros, en mono o estéreo.",
          "**Motores:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox y otros.",
          "**Extras:** clonación de voz opcional, etiquetas SML y modo sin interfaz desde la terminal."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos de voz locales y uso sin conexión",
        items: [
          "**Motores:** XTTSv2, Bark, Fairseq, VITS, Piper, Kokoro, Chatterbox y muchos más se ejecutan en tu equipo.",
          "**Tu propio modelo:** la línea de comandos acepta un zip con un modelo personalizado.",
          "**Equipo sin conexión:** `tools/preload_models.py` descarga los modelos en una carpeta que puedes copiar.",
          "**Hardware antiguo:** con CPU, el README sugiere motores más ligeros como YourTTS o Tacotron2."
        ]
      },
      usage: {
        id: "usage",
        title: "Qué puedes hacer",
        items: [
          "**Escucha personal:** convierte un libro en un archivo M4B con capítulos.",
          "**Cambio de voz:** las etiquetas SML añaden pausas y cambian la voz dentro de un mismo libro.",
          "**Traducción:** un script incluido traduce ebooks sin conexión antes de convertirlos.",
          "**Control:** otro script compara el audiolibro con el texto para detectar pasajes inventados."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**Las cifras siguientes son las que declara el proyecto.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "RAM",
            "Qué dicen las fuentes": "Mínimo 2 GB, recomendados 8 GB"
          },
          {
            Elemento: "Memoria de GPU",
            "Qué dicen las fuentes": "Mínimo 1 GB, recomendados 4 GB"
          },
          {
            Elemento: "Solo CPU",
            "Qué dicen las fuentes": "Muy lento con motores modernos"
          },
          {
            Elemento: "Comando pip",
            "Qué dicen las fuentes": "Python 3.8 o superior"
          },
          {
            Elemento: "Docker en Windows",
            "Qué dicen las fuentes": "Virtualización activada"
          }
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Licencias de voz e informes de fallos",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) está bajo la Coqui Public Model License, que solo permite el uso no comercial del modelo y de su salida.** El [ajuste inicial](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) de la app web es Fairseq, cuyos [modelos MMS](https://huggingface.co/facebook/mms-tts) son CC BY-NC 4.0. Según el README, el motor por defecto depende del idioma elegido.",
          "**Los informes anonimizados de fallos y excepciones vienen [activados por defecto](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) y se envían a radsl.net.** El [código del informador](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) elimina nombres de libros, carpetas de salida y nombres de voces y añade datos del sistema. `DO_NOT_TRACK=1` lo apaga; una búsqueda en el README no encontró mención. La misma configuración desactiva la analítica de pyannote y Gradio."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto sale de leer el código y las licencias; PromptQuorum no ha vigilado el tráfico de red. No es asesoramiento legal."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Problemas y errores habituales",
        items: [
          "**Desinstalar solo con pip.** La carpeta y sus gigabytes de modelos se quedan. Ejecuta antes `ebook2audiobook --uninstall` y saca primero tus audiolibros: borra la carpeta entera.",
          "**Una ruta de carpeta muy larga.** Máximo 98 caracteres en Linux y macOS, 179 en Windows.",
          "**Convertir todo un EPUB.** El formato no tiene una estructura de capítulos estándar; quita antes el texto que sobre.",
          "**La GPU no se detecta.** El README remite a su [página wiki sobre problemas de GPU](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES).",
          "**Usar `--share` sin necesidad.** Crea un enlace web público a tu interfaz."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es y para quién no",
        items: [
          "**Encaja:** para audiolibros de uso personal a partir de libros sin DRM que tengas.",
          "**Revísalo antes:** autores y editoriales necesitan un motor cuya licencia permita el resultado comercial.",
          "**No es para ti:** si quieres una app lista sin grandes descargas ni terminal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[TTS WebUI](/es/power-local-llm/tts-webui-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / código MIT",
            "Diferencia principal": "Interfaz web para muchos modelos de voz"
          },
          {
            App: "[Coqui TTS](/es/power-local-llm/coqui-tts-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MPL 2.0",
            "Diferencia principal": "Kit de voz que programas tú"
          },
          {
            App: "[Voicebox](/es/power-local-llm/voicebox-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Estudio de voz de escritorio con clonación"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo vender audiolibros creados con ebook2audiobook?",
            a: "No con XTTSv2 ni con los modelos Fairseq MMS: ambos tienen licencia no comercial. Elige un motor cuya licencia lo permita y asegúrate de tener los derechos del texto y de cualquier voz clonada."
          },
          {
            q: "¿Mi libro sale de mi equipo?",
            a: "La conversión es local. Las versiones opcionales en Hugging Face Space y Colab se ejecutan en servidores remotos."
          },
          {
            q: "¿Qué motor uso para audio comercial?",
            a: "Uno cuya licencia de modelo lo permita, y léela; este análisis no autoriza ninguno."
          },
          {
            q: "¿Cómo lo elimino todo?",
            a: "El README pide ejecutar primero el desinstalador incluido; quitar solo el paquete pip deja la carpeta y los modelos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "ebook2audiobook es una opción capaz para convertir tus libros sin DRM en audiolibros personales en tu hardware, en muchos idiomas. Las voces XTTSv2 y Fairseq MMS son solo de uso no comercial: antes de publicar o vender audio, elige un motor cuya licencia lo permita. Define `DO_NOT_TRACK=1` si no quieres informes de fallos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README de ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — instalación, formatos, hardware y límites.",
          "[Versiones](https://github.com/DrewThomasson/ebook2audiobook/releases) — versión 26.12.31, consultado el 1 de enero de 2027.",
          "[Licencia de XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — condiciones no comerciales.",
          "[Ficha de MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Archivo de configuración](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — valor por defecto y destino de los informes.",
          "[Código del informador](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — qué se oculta."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de TTS WebUI](/es/power-local-llm/tts-webui-review) — muchos modelos de voz en una interfaz.",
          "[Análisis de Coqui TTS](/es/power-local-llm/coqui-tts-review) — el kit de voz detrás de XTTS.",
          "[Análisis de Voicebox](/es/power-local-llm/voicebox-review) — un estudio de voz local.",
          "[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — comparativa de herramientas de voz locales.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    title: "Análise ebook2audiobook: audiolivros locais, 1696 idiomas",
    seoTitle: "Análise ebook2audiobook: audiolivros locais, 1696 idiomas",
    intro: "O [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) é uma ferramenta gratuita que transforma ebooks em audiolivros com capítulos usando síntese de voz no seu próprio hardware. Roda como app web local ou pela linha de comando. Esta análise se baseia no README, no código-fonte e nas licenças dos modelos, consultados em 1º de janeiro de 2027.",
    metaDescription: "Análise do ebook2audiobook: transforme seus ebooks em audiolivros com capítulos no seu computador, com clonagem de voz. Instalação, hardware e licenças.",
    twitterDescription: "Análise do ebook2audiobook: transforme seus ebooks em audiolivros com capítulos no seu computador, com clonagem de voz. Instalação, hardware e licenças.",
    audience: "Quem quer ouvir os próprios ebooks sem DRM e quem precisa saber se o áudio pode ser publicado ou vendido.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do ebook2audiobook",
    targetKeywords: [
      "ebook2audiobook análise",
      "ebook2audiobook licença",
      "converter ebook em audiolivro local",
      "xtts não comercial",
      "ebook2audiobook instalar",
      "ebook2audiobook docker",
      "ebook2audiobook clonar voz"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O ebook2audiobook transforma seus ebooks em audiolivros com capítulos no seu computador e, segundo o [README](https://github.com/DrewThomasson/ebook2audiobook#readme), atende 1696 idiomas e clonagem de voz.** **O código é Apache-2.0; os modelos de voz XTTSv2 e Fairseq MMS só permitem uso não comercial.**",
    quickAnswerTop: {
      pt: {
        question: "O ebook2audiobook cria audiolivros no meu computador?",
        answer: "Sim. Ele converte EPUB, MOBI, PDF e outros formatos em audiolivros com capítulos no seu hardware, e o README cita 1696 idiomas. Confira a licença do modelo de voz antes de publicar o áudio.",
        bullets: [
          "A versão mais recente é a 26.12.31, de 31 de dezembro de 2026.",
          "O README pede para usar apenas ebooks sem DRM e adquiridos legalmente.",
          "Relatórios de falhas anonimizados vêm ligados por padrão; `DO_NOT_TRACK=1` os desliga."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o ebook2audiobook?",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar e converter o primeiro livro",
        anchor: "setup"
      },
      {
        label: "Principais recursos",
        anchor: "features"
      },
      {
        label: "Modelos de voz locais e uso offline",
        anchor: "local-models"
      },
      {
        label: "O que dá para fazer",
        anchor: "usage"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Licenças de voz e relatórios de falha",
        anchor: "data-and-licences"
      },
      {
        label: "Problemas e erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem serve e para quem não serve",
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
            text: "O ebook2audiobook é uma ferramenta gratuita Apache-2.0 que converte ebooks em audiolivros com motores de voz locais."
          },
          {
            type: "plain-terms",
            text: "Você entrega o arquivo de um livro e ele o lê para um arquivo de áudio; o modelo de voz decide o que você pode fazer com ele."
          }
        ],
        items: [
          "A versão 26.12.31 saiu em 31 de dezembro de 2026, mesma data do último commit do projeto.",
          "O autor cita 1696 idiomas e muitos motores de voz.",
          "Segundo o README, no mínimo 2 GB de RAM e 1 GB de VRAM; só com CPU os motores modernos são muito lentos.",
          "Não há site próprio; o projeto está no GitHub e no PyPI."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático próprio: esta análise se baseia no README, no código-fonte e nas licenças dos modelos."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Licença:** o XTTSv2 e os modelos Fairseq MMS com que o app web começa são não comerciais. Confira o motor escolhido antes de publicar áudio.",
          "**Direitos:** converta só livros que você possa converter e clone uma voz apenas com permissão da pessoa.",
          "**Disco:** a primeira execução instala programas e modelos de vários gigabytes na própria pasta.",
          "**Compartilhamento:** a opção `--share` cria um link web público para a interface; evite sem necessidade."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "O que é o ebook2audiobook?",
        content: [
          "**O ebook2audiobook converte livros em áudio com metadados e capítulos.** Lê EPUB, MOBI, PDF, TXT, HTML e outros formatos, usa OCR em páginas digitalizadas e grava M4B, MP3 e mais.",
          "É desenvolvido no repositório de DrewThomasson no GitHub. O README descreve tags SML para pausas e trocas de voz e a clonagem opcional a partir da sua gravação."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Instale pelo [PyPI](https://pypi.org/project/ebook2audiobook/) com `pipx install ebook2audiobook`, ou clone o [repositório](https://github.com/DrewThomasson/ebook2audiobook) e rode o inicializador.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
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
        note: "Gratuito sob Apache-2.0. O app web abre em localhost:7860. No macOS o inicializador instala programas com Homebrew e no Windows o Scoop."
      },
      setup: {
        id: "setup",
        title: "Como instalar e converter o primeiro livro",
        content: [
          "**Os passos seguem o [README](https://github.com/DrewThomasson/ebook2audiobook#readme); o primeiro início baixa vários gigabytes de programas e modelos.** É preciso ao menos 2 GB de RAM e 1 GB de VRAM, com 8 GB e 4 GB recomendados."
        ],
        numberedItems: [
          "Instale o comando: `pipx install ebook2audiobook` (Python 3.8 ou mais novo), ou clone o repositório.",
          "Execute `ebook2audiobook` e espere a primeira instalação terminar.",
          "Abra `http://localhost:7860` no navegador.",
          "Envie um arquivo EPUB ou MOBI, escolha idioma, motor e, se quiser, uma gravação de voz para clonar.",
          "Sem o app web, por exemplo: `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "Principais recursos",
        content: [
          "**Estes recursos estão documentados no README.**"
        ],
        items: [
          "**Entrada:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML e imagens com OCR; EPUB e MOBI funcionam melhor.",
          "**Saída:** M4B, MP3, FLAC, OGG, WAV e outros, mono ou estéreo.",
          "**Motores:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox e outros.",
          "**Extras:** clonagem de voz opcional, tags SML e modo sem interface pelo terminal."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos de voz locais e uso offline",
        items: [
          "**Motores:** XTTSv2, Bark, Fairseq, VITS, Piper, Kokoro, Chatterbox e muitos outros rodam no seu computador.",
          "**Seu próprio modelo:** a linha de comando aceita um zip com um modelo personalizado.",
          "**Máquina offline:** `tools/preload_models.py` baixa os modelos numa pasta que você copia.",
          "**Hardware antigo:** na CPU, o README sugere motores mais leves como YourTTS ou Tacotron2."
        ]
      },
      usage: {
        id: "usage",
        title: "O que dá para fazer",
        items: [
          "**Ouvir você mesmo:** transforme um livro num arquivo M4B com capítulos.",
          "**Troca de voz:** tags SML inserem pausas e mudam a voz dentro do mesmo livro.",
          "**Tradução:** um script incluído traduz ebooks offline antes da conversão.",
          "**Conferência:** outro script compara o audiolivro com o texto para achar trechos inventados."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**Os valores abaixo são os informados pelo projeto.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "RAM",
            "O que dizem as fontes": "Mínimo 2 GB, recomendados 8 GB"
          },
          {
            Item: "Memória de GPU",
            "O que dizem as fontes": "Mínimo 1 GB, recomendados 4 GB"
          },
          {
            Item: "Só CPU",
            "O que dizem as fontes": "Muito lento com motores modernos"
          },
          {
            Item: "Comando pip",
            "O que dizem as fontes": "Python 3.8 ou superior"
          },
          {
            Item: "Docker no Windows",
            "O que dizem as fontes": "Virtualização ativada"
          }
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Licenças de voz e relatórios de falha",
        content: [
          "**O [XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) está sob a Coqui Public Model License, que só permite o uso não comercial do modelo e da saída.** A [configuração inicial](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) do app web é o Fairseq, cujos [modelos MMS](https://huggingface.co/facebook/mms-tts) são CC BY-NC 4.0. Segundo o README, o motor padrão depende do idioma escolhido.",
          "**Relatórios anonimizados de falhas e exceções vêm [ativados por padrão](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) e são enviados a radsl.net.** O [código do relator](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) remove nomes de livros, pastas de saída e nomes de vozes e acrescenta dados do sistema. `DO_NOT_TRACK=1` desliga; uma busca no README não encontrou menção. A mesma configuração desativa a análise do pyannote e do Gradio."
        ],
        callouts: [
          {
            type: "note",
            text: "Isso vem da leitura do código e das licenças; a PromptQuorum não monitorou o tráfego de rede. Não é orientação jurídica."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Problemas e erros comuns",
        items: [
          "**Desinstalar só com o pip.** A pasta e os gigabytes de modelos ficam. Rode antes `ebook2audiobook --uninstall` e retire os audiolivros: a pasta inteira é apagada.",
          "**Caminho de pasta longo demais.** No máximo 98 caracteres no Linux e macOS, 179 no Windows.",
          "**Converter o EPUB inteiro.** O formato não tem estrutura padrão de capítulos; remova antes o texto indesejado.",
          "**GPU não detectada.** O README aponta para a [página wiki sobre problemas de GPU](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES).",
          "**Usar `--share` sem necessidade.** Ele cria um link web público para a sua interface."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não serve",
        items: [
          "**Serve:** para audiolivros de uso pessoal a partir de livros sem DRM que você tem.",
          "**Confira antes:** autores e editoras precisam de um motor cuja licença permita resultado comercial.",
          "**Não é para você:** se quiser um app pronto sem grandes downloads nem terminal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[TTS WebUI](/pt/power-local-llm/tts-webui-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / código MIT",
            "Principal diferença": "Interface web para vários modelos de voz"
          },
          {
            App: "[Coqui TTS](/pt/power-local-llm/coqui-tts-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MPL 2.0",
            "Principal diferença": "Kit de voz que você programa"
          },
          {
            App: "[Voicebox](/pt/power-local-llm/voicebox-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Estúdio de voz de desktop com clonagem"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso vender audiolivros feitos com o ebook2audiobook?",
            a: "Não com o XTTSv2 nem com os modelos Fairseq MMS: os dois têm licença não comercial. Escolha um motor cuja licença permita e garanta os direitos sobre o texto e sobre qualquer voz clonada."
          },
          {
            q: "Meu livro sai do meu computador?",
            a: "A conversão é local. As versões opcionais no Hugging Face Space e no Colab rodam em servidores remotos."
          },
          {
            q: "Qual motor usar para áudio comercial?",
            a: "Um cuja licença do modelo permita, e leia a licença; esta análise não libera nenhum."
          },
          {
            q: "Como remover tudo?",
            a: "O README pede para rodar primeiro o desinstalador embutido; remover só o pacote pip deixa a pasta e os modelos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O ebook2audiobook é uma opção capaz para transformar seus livros sem DRM em audiolivros pessoais no seu hardware, em muitos idiomas. As vozes XTTSv2 e Fairseq MMS são só para uso não comercial: antes de publicar ou vender o áudio, escolha um motor cuja licença permita. Defina `DO_NOT_TRACK=1` se não quiser relatórios de falhas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README do ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) — instalação, formatos, hardware e limites.",
          "[Versões](https://github.com/DrewThomasson/ebook2audiobook/releases) — versão 26.12.31, consultado em 1º de janeiro de 2027.",
          "[Licença do XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — termos não comerciais.",
          "[Ficha do MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[Arquivo de configuração](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — padrão e destino dos relatórios.",
          "[Código do relator](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — o que é ocultado."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do TTS WebUI](/pt/power-local-llm/tts-webui-review) — muitos modelos de voz em uma interface.",
          "[Análise do Coqui TTS](/pt/power-local-llm/coqui-tts-review) — o kit de voz por trás do XTTS.",
          "[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — um estúdio de voz local.",
          "[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — comparativo de ferramentas de voz locais.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    title: "ebook2audiobookレビュー：1696言語の本を音声化",
    seoTitle: "ebook2audiobookレビュー：1696言語の本を音声化",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)は、手元の環境の音声合成で電子書籍を章立てのオーディオブックに変換する無料ツールです。ローカルのWebアプリまたはコマンドラインで使います。本レビューは2027年1月1日に確認したREADME、ソースコード、モデルのライセンスに基づきます。",
    metaDescription: "ebook2audiobookレビュー：電子書籍を自分のPCで章立てのオーディオブックに変換し、声のクローンにも対応。導入手順、必要なハードウェア、声のライセンスを解説します。",
    twitterDescription: "ebook2audiobookレビュー：電子書籍を自分のPCで章立てのオーディオブックに変換し、声のクローンにも対応。導入手順、必要なハードウェア、声のライセンスを解説します。",
    audience: "DRMのない自分の電子書籍を聴きたい方と、音声を公開・販売できるかを知る必要がある方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ebook2audiobook レビュー",
    targetKeywords: [
      "ebook2audiobook レビュー",
      "ebook2audiobook ライセンス",
      "電子書籍 オーディオブック化 ローカル",
      "xtts 非商用",
      "ebook2audiobook インストール",
      "ebook2audiobook docker",
      "ebook2audiobook 声のクローン"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobookは電子書籍を自分のPCで章立てのオーディオブックに変換し、[README](https://github.com/DrewThomasson/ebook2audiobook#readme)によると1696言語と声のクローンに対応します。** **コードはApache-2.0ですが、音声モデルのXTTSv2とFairseq MMSは非商用利用のみです。**",
    quickAnswerTop: {
      ja: {
        question: "ebook2audiobookは自分のPCでオーディオブックを作れますか？",
        answer: "はい。EPUB、MOBI、PDFなどを手元のハードウェアで章立てのオーディオブックに変換し、READMEは1696言語を挙げています。音声を公開する前に音声モデルのライセンスを確認してください。",
        bullets: [
          "最新版は2026年12月31日の26.12.31です。",
          "READMEはDRMのない正規に入手した電子書籍だけを使うよう求めています。",
          "匿名化された障害報告は既定で有効で、`DO_NOT_TRACK=1`で止められます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "ebook2audiobookとは？",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "導入して最初の1冊を変換する手順",
        anchor: "setup"
      },
      {
        label: "主な機能",
        anchor: "features"
      },
      {
        label: "ローカル音声モデルとオフライン利用",
        anchor: "local-models"
      },
      {
        label: "できること",
        anchor: "usage"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "音声モデルのライセンスと障害報告",
        anchor: "data-and-licences"
      },
      {
        label: "よくある問題と間違い",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人・向かない人",
        anchor: "who-should-use"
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
            text: "ebook2audiobookは、ローカルの音声合成エンジンで電子書籍をオーディオブックに変換するApache-2.0の無料ツールです。"
          },
          {
            type: "plain-terms",
            text: "本のファイルを渡すと読み上げて音声ファイルにします。その音声の使い道は声のモデルのライセンス次第です。"
          }
        ],
        items: [
          "26.12.31版は2026年12月31日に公開され、最新コミットも同じ日付です。",
          "作者は1696言語と多数の音声エンジンを挙げています。",
          "READMEによると最低RAM 2GB、VRAM 1GB。CPUのみでは最近のエンジンは非常に遅くなります。",
          "専用の公式サイトはなく、GitHubとPyPIで公開されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。本レビューはREADME、ソースコード、モデルのライセンスに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に",
        items: [
          "**ライセンス：**XTTSv2と、Webアプリの初期設定であるFairseq MMSモデルは非商用です。公開前に使うエンジンを確認してください。",
          "**権利：**変換してよい本だけを使い、声のクローンは本人の許可がある場合だけにしてください。",
          "**容量：**初回起動で数GBのプログラムとモデルが専用フォルダーに入ります。",
          "**公開設定：**`--share`は画面への公開リンクを作ります。必要がなければ使わないでください。"
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "ebook2audiobookとは？",
        content: [
          "**ebook2audiobookは本をメタデータと章つきの音声に変換します。**EPUB、MOBI、PDF、TXT、HTMLなどを読み、スキャンページはOCRを使い、M4BやMP3などに出力します。",
          "GitHubのDrewThomassonのリポジトリで開発されています。READMEには間や声の切り替えを指定するSMLタグと、録音からの任意の声のクローンが説明されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**[PyPI](https://pypi.org/project/ebook2audiobook/)から`pipx install ebook2audiobook`で導入するか、[リポジトリ](https://github.com/DrewThomasson/ebook2audiobook)を複製して起動スクリプトを実行します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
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
        note: "Apache-2.0で無料です。Webアプリはlocalhost:7860で開きます。macOSではHomebrew、WindowsではScoopが導入されます。"
      },
      setup: {
        id: "setup",
        title: "導入して最初の1冊を変換する手順",
        content: [
          "**手順は[README](https://github.com/DrewThomasson/ebook2audiobook#readme)に沿っています。初回起動で数GBのプログラムとモデルがダウンロードされます。** 最低でRAM 2GB、VRAM 1GB、推奨は8GBと4GBです。"
        ],
        numberedItems: [
          "コマンドを導入します：`pipx install ebook2audiobook`（Python 3.8以上）。リポジトリの複製でも構いません。",
          "`ebook2audiobook`を実行し、初回の導入完了を待ちます。",
          "ブラウザーで`http://localhost:7860`を開きます。",
          "EPUBかMOBIを読み込み、言語とエンジン、必要ならクローン用の録音を選びます。",
          "Webアプリを使わない場合の例：`ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`。"
        ]
      },
      features: {
        id: "features",
        title: "主な機能",
        content: [
          "**以下はREADMEに記載された機能です。**"
        ],
        items: [
          "**入力：**EPUB、MOBI、AZW3、PDF、DOCX、TXT、HTML、OCR対象の画像。EPUBとMOBIが最適です。",
          "**出力：**M4B、MP3、FLAC、OGG、WAVなど、モノラルとステレオ。",
          "**エンジン：**XTTSv2、Bark、Fairseq、VITS、Piper、Chatterboxなど。",
          "**その他：**任意の声のクローン、SMLタグ、コマンドラインのヘッドレスモード。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカル音声モデルとオフライン利用",
        items: [
          "**エンジン：** XTTSv2、Bark、Fairseq、VITS、Piper、Kokoro、Chatterboxなど多数が自分のPCで動きます。",
          "**独自モデル：** コマンドラインは独自モデルのzipを指定できます。",
          "**オフライン機：** `tools/preload_models.py`でモデルを1つのフォルダーに取得し、コピーできます。",
          "**古いPC：** CPUではYourTTSやTacotron2など軽いエンジンをREADMEが勧めています。"
        ]
      },
      usage: {
        id: "usage",
        title: "できること",
        items: [
          "**自分で聴く：** 本を章付きのM4Bファイルにします。",
          "**声の切り替え：** SMLタグで間を入れ、本の途中で声を変えます。",
          "**翻訳：** 付属スクリプトで変換前に電子書籍をオフライン翻訳できます。",
          "**確認：** 別のスクリプトで音声と本文を比べ、作り出された箇所を見つけます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        itemHeadings: true,
        content: [
          "**以下の数値はプロジェクトの説明です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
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
      privacy: {
        id: "data-and-licences",
        title: "音声モデルのライセンスと障害報告",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)はCoqui Public Model Licenseで、モデルと出力の非商用利用のみを認めています。** Webアプリの[初期エンジン設定](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py)はFairseqで、その[MMSモデル](https://huggingface.co/facebook/mms-tts)はCC BY-NC 4.0です。READMEによると既定のエンジンは選ぶ言語で変わります。",
          "**匿名化された障害・例外の報告は[既定で有効](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py)で、radsl.netに送られます。**[報告のコード](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py)は書名、出力先、声の名前を除き、システム情報を加えます。`DO_NOT_TRACK=1`で無効になります。READMEを検索した限り記載はありませんでした。同じ設定でpyannoteとGradioの計測は無効化されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはソースとライセンス文を読んだ結果で、PromptQuorumは通信を監視していません。法的助言ではありません。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある問題と間違い",
        items: [
          "**pipだけで削除する。** フォルダーと数GBのモデルが残ります。先に`ebook2audiobook --uninstall`を実行してください。フォルダー全体が消えるので、オーディオブックは事前に移動します。",
          "**フォルダーのパスが長すぎる。** LinuxとmacOSは98文字以内、Windowsは179文字以内です。",
          "**EPUBを丸ごと変換する。** 章の標準構造がないため、不要な文章は先に削除します。",
          "**GPUが認識されない。** READMEは[GPU問題のWikiページ](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES)を案内しています。",
          "**不要な`--share`。** 画面への公開リンクが作られます。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人・向かない人",
        items: [
          "**向いている：**所有するDRMのない本を個人で聴くためのオーディオブック作り。",
          "**要確認：**著者や出版社は、出力の商用利用を認めるエンジンを選ぶ必要があります。",
          "**不向き：**大きなダウンロードや端末操作のない完成アプリが欲しい方。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ebook2audiobookで作ったオーディオブックは販売できますか？",
            a: "XTTSv2とFairseqのMMSモデルではできません。どちらも非商用ライセンスです。商用を許すエンジンを選び、本文とクローンする声の権利を確保してください。"
          },
          {
            q: "本が外部に送られますか？",
            a: "変換はローカルで行います。任意のHugging Face SpaceやColab版は外部サーバーで動きます。"
          },
          {
            q: "商用の音声にはどのエンジン？",
            a: "モデルのライセンスが認めるものを選び、本文を確認してください。本レビューはどのエンジンも保証しません。"
          },
          {
            q: "完全に削除するには？",
            a: "READMEは先に内蔵アンインストーラーを実行するよう述べています。pipの削除だけではフォルダーとモデルが残ります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "ebook2audiobookは、DRMのない自分の本を手元のハードウェアで多くの言語の個人用オーディオブックにするのに使える選択肢です。XTTSv2とFairseq MMSの音声は非商用のみのため、公開や販売の前に、それを許すライセンスのエンジンを選んでください。障害報告を送りたくない場合は`DO_NOT_TRACK=1`を設定します。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[ebook2audiobookのREADME](https://github.com/DrewThomasson/ebook2audiobook) — 導入、形式、要件、制限。",
          "[リリース](https://github.com/DrewThomasson/ebook2audiobook/releases) — 26.12.31版（2027年1月1日確認）。",
          "[XTTS-v2ライセンス](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — 非商用の条件。",
          "[MMS TTSモデルカード](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0。",
          "[設定ファイル](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — 障害報告の既定値と送信先。",
          "[報告のコード](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — 伏せられる項目。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[TTS WebUIレビュー](/ja/power-local-llm/tts-webui-review) — 多数の音声モデルを一つの画面で。",
          "[Coqui TTSレビュー](/ja/power-local-llm/coqui-tts-review) — XTTSを支える音声ツールキット。",
          "[Voiceboxレビュー](/ja/power-local-llm/voicebox-review) — ローカルの声のスタジオ。",
          "[ローカル音声・オーディオツールの比較](/ja/power-local-llm/local-llm-voice-audio-compared) — ローカル音声ツールの比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ローカルAIツールの一覧。"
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
    title: "ebook2audiobook 评测：1696种语言本地有声书",
    seoTitle: "ebook2audiobook 评测：1696种语言本地有声书",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) 是一款免费工具，用本机的语音合成把电子书转成分章节的有声书，可作为本地网页应用或命令行使用。本评测依据 2027 年 1 月 1 日查阅的 README、源代码和模型许可证。",
    metaDescription: "ebook2audiobook 评测：在自己的电脑上把电子书转成分章节的有声书，并支持声音克隆。本文介绍安装步骤、硬件要求和各语音模型的许可限制。",
    twitterDescription: "ebook2audiobook 评测：在自己的电脑上把电子书转成分章节的有声书，并支持声音克隆。本文介绍安装步骤、硬件要求和各语音模型的许可限制。",
    audience: "想收听自己无 DRM 电子书的读者，以及需要知道音频能否发布或出售的人。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ebook2audiobook 评测",
    targetKeywords: [
      "ebook2audiobook 评测",
      "ebook2audiobook 许可",
      "电子书转有声书 本地",
      "xtts 非商用",
      "ebook2audiobook 安装",
      "ebook2audiobook docker",
      "ebook2audiobook 声音克隆"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobook 在你自己的电脑上把电子书转成分章节的有声书，据其 [README](https://github.com/DrewThomasson/ebook2audiobook#readme)，支持 1696 种语言和声音克隆。** **代码采用 Apache-2.0；XTTSv2 和 Fairseq MMS 语音模型仅限非商业使用。**",
    quickAnswerTop: {
      zh: {
        question: "ebook2audiobook 能在我自己的电脑上制作有声书吗？",
        answer: "可以。它在你的硬件上把 EPUB、MOBI、PDF 等格式转成分章节的有声书，README 称支持 1696 种语言。发布音频前请确认语音模型的许可。",
        bullets: [
          "最新版本是 2026 年 12 月 31 日的 26.12.31。",
          "README 要求只使用合法获得、无 DRM 的电子书。",
          "匿名崩溃报告默认开启；设置 `DO_NOT_TRACK=1` 可关闭。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "ebook2audiobook是什么？",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装并转换第一本书",
        anchor: "setup"
      },
      {
        label: "主要功能",
        anchor: "features"
      },
      {
        label: "本地语音模型与离线使用",
        anchor: "local-models"
      },
      {
        label: "可以用来做什么",
        anchor: "usage"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "语音模型许可与崩溃报告",
        anchor: "data-and-licences"
      },
      {
        label: "常见问题与错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合与不适合的人",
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
            text: "ebook2audiobook 是 Apache-2.0 许可的免费工具，用本地语音合成引擎把电子书转为有声书。"
          },
          {
            type: "plain-terms",
            text: "给它一个书籍文件，它朗读成音频文件；这段音频能怎么用取决于语音模型的许可。"
          }
        ],
        items: [
          "26.12.31 版于 2026 年 12 月 31 日发布，项目最近一次提交也是同一天。",
          "作者称支持 1696 种语言和多种语音引擎。",
          "据 README，最低 2 GB 内存和 1 GB 显存；仅用 CPU 时新引擎非常慢。",
          "没有独立官网，项目发布在 GitHub 和 PyPI 上。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：本评测依据 README、源代码和模型许可证。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**许可：** XTTSv2 以及网页应用初始使用的 Fairseq MMS 模型仅限非商业用途。发布音频前请确认所选引擎。",
          "**权利：**只转换你有权转换的书，克隆声音须得到本人同意。",
          "**磁盘：**首次启动会在专用文件夹中安装数 GB 的程序和模型。",
          "**分享：**`--share` 会生成指向界面的公开链接，没必要时请勿开启。"
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "ebook2audiobook是什么？",
        content: [
          "**ebook2audiobook 把书籍转为带元数据和章节的音频。**支持读取 EPUB、MOBI、PDF、TXT、HTML 等格式，扫描页用 OCR，输出 M4B、MP3 等。",
          "项目在 GitHub 的 DrewThomasson 仓库开发。README 介绍了控制停顿和换声的 SML 标签，以及可选的用自己录音克隆声音。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**用 `pipx install ebook2audiobook` 从 [PyPI](https://pypi.org/project/ebook2audiobook/) 安装，或克隆[仓库](https://github.com/DrewThomasson/ebook2audiobook)后运行启动脚本。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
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
        note: "Apache-2.0 许可，免费。网页应用位于 localhost:7860。启动脚本在 macOS 上会安装 Homebrew 程序，在 Windows 上会安装 Scoop。"
      },
      setup: {
        id: "setup",
        title: "安装并转换第一本书",
        content: [
          "**步骤依据 [README](https://github.com/DrewThomasson/ebook2audiobook#readme)；首次启动会下载数 GB 的程序和模型。** 最低需要 2 GB 内存和 1 GB 显存，推荐 8 GB 和 4 GB。"
        ],
        numberedItems: [
          "安装命令：`pipx install ebook2audiobook`（Python 3.8 或更高），也可以克隆仓库。",
          "运行 `ebook2audiobook`，等待首次安装完成。",
          "在浏览器打开 `http://localhost:7860`。",
          "上传 EPUB 或 MOBI 文件，选择语言和引擎，需要时提供一段用于克隆的录音。",
          "不用网页应用时，例如：`ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`。"
        ]
      },
      features: {
        id: "features",
        title: "主要功能",
        content: [
          "**以下功能见于 README。**"
        ],
        items: [
          "**输入：**EPUB、MOBI、AZW3、PDF、DOCX、TXT、HTML 及用 OCR 识别的图片，EPUB 和 MOBI 效果最好。",
          "**输出：**M4B、MP3、FLAC、OGG、WAV 等，单声道或立体声。",
          "**引擎：**XTTSv2、Bark、Fairseq、VITS、Piper、Chatterbox 等。",
          "**附加：**可选声音克隆、SML 标签和无界面命令行模式。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地语音模型与离线使用",
        items: [
          "**引擎：** XTTSv2、Bark、Fairseq、VITS、Piper、Kokoro、Chatterbox 等众多引擎在本机运行。",
          "**自有模型：** 命令行可指定自定义模型的 zip 文件。",
          "**离线电脑：** `tools/preload_models.py` 把模型下载到一个文件夹，便于复制过去。",
          "**旧硬件：** 仅用 CPU 时，README 建议使用 YourTTS、Tacotron2 等较轻的引擎。"
        ]
      },
      usage: {
        id: "usage",
        title: "可以用来做什么",
        items: [
          "**自己收听：** 把一本书做成带章节的 M4B 文件。",
          "**切换声音：** 用 SML 标签插入停顿，并在同一本书中换声音。",
          "**翻译：** 附带脚本可在转换前离线翻译电子书。",
          "**核对：** 另一个脚本把有声书与原文对比，找出凭空生成的段落。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        itemHeadings: true,
        content: [
          "**以下数值为项目自己的说明。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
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
      privacy: {
        id: "data-and-licences",
        title: "语音模型许可与崩溃报告",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) 采用 Coqui Public Model License，模型及其输出仅限非商业使用。** 网页应用的[初始引擎设置](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py)是 Fairseq，其 [MMS 模型](https://huggingface.co/facebook/mms-tts)为 CC BY-NC 4.0。README 称默认引擎取决于所选语言。",
          "**匿名的崩溃和异常报告[默认开启](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py)，发送到 radsl.net。**[报告代码](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py)会删去书名、输出目录和声音名称，并附上系统信息。设置 `DO_NOT_TRACK=1` 可关闭；对 README 的文本搜索未发现说明。同一配置还关闭了 pyannote 和 Gradio 的统计。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上来自对源代码和许可文本的阅读，PromptQuorum 未监控网络流量。本文不构成法律意见。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        items: [
          "**只用 pip 卸载。** 文件夹和数 GB 模型会保留。请先运行 `ebook2audiobook --uninstall`，并事先移走有声书，因为整个文件夹会被删除。",
          "**文件夹路径过长。** Linux 和 macOS 最多 98 个字符，Windows 最多 179 个。",
          "**整本 EPUB 原样转换。** 该格式没有统一的章节结构，请先删掉不需要的文字。",
          "**检测不到 GPU。** README 指向其 [GPU 问题 Wiki 页面](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES)。",
          "**无必要使用 `--share`。** 它会为界面生成公开链接。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合与不适合的人",
        items: [
          "**适合：**用自己拥有的无 DRM 书籍制作仅供个人收听的有声书。",
          "**先核实：**作者和出版社需要选择许可允许商业输出的引擎。",
          "**不适合：**想要无需大量下载和终端操作的成品应用。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "用 ebook2audiobook 做的有声书可以出售吗？",
            a: "用 XTTSv2 或 Fairseq MMS 模型不行，两者都是非商业许可。请选用许可允许的引擎，并确保拥有书籍文本和任何克隆声音的权利。"
          },
          {
            q: "我的书会离开电脑吗？",
            a: "转换在本机进行。可选的 Hugging Face Space 和 Colab 版本运行在远程服务器上。"
          },
          {
            q: "商用音频用哪个引擎？",
            a: "选择模型许可允许的引擎并阅读许可；本评测不为任何引擎背书。"
          },
          {
            q: "如何彻底删除？",
            a: "README 要求先运行内置卸载程序；只卸载 pip 包会留下文件夹和模型。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "想在自己的硬件上把无 DRM 的书做成多种语言的个人有声书，ebook2audiobook 是可用的选择。XTTSv2 和 Fairseq MMS 语音仅限非商业使用，因此发布或出售音频前，请选用许可允许的引擎。不想发送崩溃报告，请设置 `DO_NOT_TRACK=1`。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook) — 安装、格式、硬件与限制。",
          "[发布页](https://github.com/DrewThomasson/ebook2audiobook/releases) — 26.12.31 版（查阅日期：2027年1月1日）。",
          "[XTTS-v2 许可](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — 非商业条款。",
          "[MMS TTS 模型卡](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0。",
          "[配置文件](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — 崩溃报告默认值与发送地址。",
          "[报告代码](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — 哪些内容会被隐去。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[TTS WebUI 评测](/zh/power-local-llm/tts-webui-review) — 一个界面管理多种语音模型。",
          "[Coqui TTS 评测](/zh/power-local-llm/coqui-tts-review) — XTTS 背后的语音工具包。",
          "[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 本地语音工作室。",
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 本地语音工具对比。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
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
    title: "مراجعة ebook2audiobook: كتب صوتية محلية بـ1696 لغة",
    seoTitle: "مراجعة ebook2audiobook: كتب صوتية محلية بـ1696 لغة",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) أداة مجانية تحوّل الكتب الإلكترونية إلى كتب صوتية مقسّمة إلى فصول بتوليد الكلام على جهازك. تعمل كتطبيق ويب محلي أو من سطر الأوامر. تستند هذه المراجعة إلى ملف README والشيفرة وتراخيص النماذج، وقُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة ebook2audiobook: حوّل كتبك الإلكترونية إلى كتب صوتية بفصول على جهازك مع استنساخ الصوت. التثبيت والعتاد وتراخيص الأصوات.",
    twitterDescription: "مراجعة ebook2audiobook: حوّل كتبك الإلكترونية إلى كتب صوتية بفصول على جهازك مع استنساخ الصوت. التثبيت والعتاد وتراخيص الأصوات.",
    audience: "من يريد الاستماع إلى كتبه الخالية من DRM، ومن يحتاج إلى معرفة إن كان يجوز نشر الصوت أو بيعه.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة ebook2audiobook",
    targetKeywords: [
      "مراجعة ebook2audiobook",
      "ترخيص ebook2audiobook",
      "تحويل كتاب إلكتروني إلى صوتي محليًا",
      "xtts غير تجاري",
      "تثبيت ebook2audiobook",
      "ebook2audiobook docker",
      "ebook2audiobook استنساخ الصوت"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**يحوّل ebook2audiobook كتبك الإلكترونية إلى كتب صوتية مقسّمة إلى فصول على جهازك، ووفق [README](https://github.com/DrewThomasson/ebook2audiobook#readme) يدعم 1696 لغة واستنساخ الصوت.** **الشيفرة برخصة Apache-2.0، أما نموذجا XTTSv2 وFairseq MMS الصوتيان فللاستخدام غير التجاري فقط.**",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع ebook2audiobook إنشاء كتب صوتية على جهازي؟",
        answer: "نعم. يحوّل EPUB وMOBI وPDF وغيرها إلى كتب صوتية مقسّمة إلى فصول على عتادك، ويذكر README 1696 لغة. تحقق من رخصة النموذج الصوتي قبل نشر الصوت.",
        bullets: [
          "أحدث إصدار هو 26.12.31 بتاريخ 31 ديسمبر 2026.",
          "يطلب README استخدام كتب إلكترونية بلا DRM ومقتناة بصورة قانونية فقط.",
          "تقارير الأعطال المجهّلة مفعّلة افتراضيًا، ويوقفها `DO_NOT_TRACK=1`."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو ebook2audiobook؟",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة التثبيت وتحويل أول كتاب",
        anchor: "setup"
      },
      {
        label: "أهم الميزات",
        anchor: "features"
      },
      {
        label: "النماذج الصوتية المحلية والعمل دون اتصال",
        anchor: "local-models"
      },
      {
        label: "ما يمكنك فعله",
        anchor: "usage"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "تراخيص الأصوات وتقارير الأعطال",
        anchor: "data-and-licences"
      },
      {
        label: "مشكلات وأخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب ولمن لا يناسب",
        anchor: "who-should-use"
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
        label: "مقالات ذات صلة",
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
            text: "ebook2audiobook أداة مجانية بترخيص Apache-2.0 تحوّل الكتب الإلكترونية إلى كتب صوتية بمحركات كلام محلية."
          },
          {
            type: "plain-terms",
            text: "تعطيها ملف كتاب فتقرؤه في ملف صوتي، ونموذج الصوت يحدد ما يجوز لك فعله به."
          }
        ],
        items: [
          "صدر الإصدار 26.12.31 في 31 ديسمبر 2026، وهو أيضًا تاريخ آخر تغيير في المشروع.",
          "يذكر المطوّر 1696 لغة ومحركات صوت كثيرة.",
          "وفق README الحد الأدنى 2 جيجابايت RAM و1 جيجابايت VRAM، والمحركات الحديثة بطيئة جدًا على المعالج وحده.",
          "لا يوجد موقع مخصص، فالمشروع على GitHub وPyPI."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: تستند هذه المراجعة إلى README والشيفرة وتراخيص النماذج."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**الرخصة:** XTTSv2 ونماذج Fairseq MMS التي يبدأ بها تطبيق الويب غير تجارية. تحقق من المحرك المختار قبل نشر الصوت.",
          "**الحقوق:** حوّل فقط الكتب التي يحق لك تحويلها، ولا تستنسخ صوتًا إلا بإذن صاحبه.",
          "**المساحة:** يثبّت أول تشغيل برامج ونماذج بعدة غيغابايتات في مجلده.",
          "**المشاركة:** يُنشئ `--share` رابطًا عامًا للواجهة؛ تجنّبه دون حاجة."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "ما هو ebook2audiobook؟",
        content: [
          "**يحوّل ebook2audiobook الكتب إلى صوت ببيانات وصفية وفصول.** يقرأ EPUB وMOBI وPDF وTXT وHTML وغيرها، ويستخدم OCR للصفحات الممسوحة ويكتب M4B وMP3 وغيرهما.",
          "يُطوَّر في مستودع DrewThomasson على GitHub. يصف README وسوم SML للوقفات وتبديل الصوت، واستنساخًا اختياريًا للصوت من تسجيلك."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**ثبّته من [PyPI](https://pypi.org/project/ebook2audiobook/) بالأمر `pipx install ebook2audiobook` أو انسخ [المستودع](https://github.com/DrewThomasson/ebook2audiobook) وشغّل ملف الإطلاق.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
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
        note: "مجاني بترخيص Apache-2.0. يفتح تطبيق الويب على localhost:7860. يثبّت ملف الإطلاق برامج Homebrew على macOS وScoop على Windows."
      },
      setup: {
        id: "setup",
        title: "طريقة التثبيت وتحويل أول كتاب",
        content: [
          "**تتبع الخطوات ملف [README](https://github.com/DrewThomasson/ebook2audiobook#readme)، وينزّل التشغيل الأول عدة جيجابايتات من البرامج والنماذج.** يلزم على الأقل 2 جيجابايت RAM و1 جيجابايت VRAM، ويوصى بـ 8 و4."
        ],
        numberedItems: [
          "ثبّت الأمر: `pipx install ebook2audiobook` (Python 3.8 أو أحدث)، أو انسخ المستودع.",
          "شغّل `ebook2audiobook` وانتظر انتهاء التثبيت الأول.",
          "افتح `http://localhost:7860` في المتصفح.",
          "ارفع ملف EPUB أو MOBI واختر اللغة والمحرك، وتسجيلًا صوتيًا للاستنساخ إن شئت.",
          "دون تطبيق الويب، مثلًا: `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "أهم الميزات",
        content: [
          "**هذه الوظائف موثقة في README.**"
        ],
        items: [
          "**الإدخال:** EPUB وMOBI وAZW3 وPDF وDOCX وTXT وHTML وصور بتقنية OCR، وأفضلها EPUB وMOBI.",
          "**الإخراج:** M4B وMP3 وFLAC وOGG وWAV وغيرها، أحادي أو مجسّم.",
          "**المحركات:** XTTSv2 وBark وFairseq وVITS وPiper وChatterbox وغيرها.",
          "**إضافات:** استنساخ صوت اختياري ووسوم SML ووضع بلا واجهة من سطر الأوامر."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج الصوتية المحلية والعمل دون اتصال",
        items: [
          "**المحركات:** تعمل على جهازك XTTSv2 وBark وFairseq وVITS وPiper وKokoro وChatterbox وغيرها كثير.",
          "**نموذجك الخاص:** يقبل سطر الأوامر ملف zip لنموذج مخصص.",
          "**جهاز دون اتصال:** ينزّل `tools/preload_models.py` النماذج في مجلد واحد تنسخه إليه.",
          "**العتاد القديم:** يقترح README على المعالج محركات أخف مثل YourTTS أو Tacotron2."
        ]
      },
      usage: {
        id: "usage",
        title: "ما يمكنك فعله",
        items: [
          "**للاستماع الشخصي:** حوّل كتابًا إلى ملف M4B بفصول.",
          "**تبديل الصوت:** تضيف وسوم SML وقفات وتغيّر الصوت داخل الكتاب الواحد.",
          "**الترجمة:** يترجم نص برمجي مرفق الكتب دون اتصال قبل التحويل.",
          "**التدقيق:** يقارن نص برمجي آخر الكتاب الصوتي بالنص لكشف المقاطع المختلقة."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**الأرقام التالية هي ما يعلنه المشروع.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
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
      privacy: {
        id: "data-and-licences",
        title: "تراخيص الأصوات وتقارير الأعطال",
        content: [
          "**يخضع [XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) لرخصة Coqui Public Model License التي لا تسمح إلا بالاستخدام غير التجاري للنموذج ومخرجاته.** و[إعداد المحرك الابتدائي](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py) في تطبيق الويب هو Fairseq، ونماذج [MMS](https://huggingface.co/facebook/mms-tts) الخاصة به برخصة CC BY-NC 4.0. ووفق README يتوقف المحرك الافتراضي على اللغة المختارة.",
          "**تقارير الأعطال والأخطاء المجهّلة [مفعّلة افتراضيًا](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) وتُرسل إلى radsl.net.** يزيل [كود الإبلاغ](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) أسماء الكتب ومجلدات الإخراج وأسماء الأصوات ويضيف تفاصيل النظام. يوقفها `DO_NOT_TRACK=1`؛ ولم يُظهر البحث النصي في README ذكرًا لها. ويعطّل الإعداد نفسه تحليلات pyannote وGradio."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا من قراءة الشفرة ونصوص التراخيص؛ لم تراقب PromptQuorum حركة الشبكة. وليس مشورة قانونية."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "مشكلات وأخطاء شائعة",
        items: [
          "**الإزالة بـ pip وحده.** يبقى المجلد وجيجابايتات النماذج. نفّذ أولًا `ebook2audiobook --uninstall` بعد نقل كتبك الصوتية، فالمجلد كله يُحذف.",
          "**مسار مجلد طويل جدًا.** 98 حرفًا كحد أقصى على Linux وmacOS و179 على Windows.",
          "**تحويل ملف EPUB كما هو.** لا بنية فصول موحدة لهذه الصيغة، فاحذف النص غير المرغوب أولًا.",
          "**لا يُكتشف GPU.** يحيل README إلى [صفحة مشكلات GPU في الويكي](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES).",
          "**استخدام `--share` دون حاجة.** فهو ينشئ رابطًا عامًا إلى واجهتك."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**يناسب:** لكتب صوتية للاستماع الشخصي من كتب تملكها بلا DRM.",
          "**تحقّق أولًا:** يحتاج المؤلفون والناشرون إلى محرك يسمح ترخيصه بالاستخدام التجاري للمخرجات.",
          "**لا يناسب:** من يريد تطبيقًا جاهزًا دون تنزيلات كبيرة أو طرفية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكنني بيع الكتب الصوتية المصنوعة بـ ebook2audiobook؟",
            a: "ليس مع XTTSv2 ولا مع نماذج Fairseq MMS، فرخصتهما غير تجارية. اختر محركًا تسمح رخصته بذلك، وتأكد من امتلاكك حقوق نص الكتاب وأي صوت مستنسخ."
          },
          {
            q: "هل يغادر كتابي جهازي؟",
            a: "يجري التحويل محليًا. أما نسختا Hugging Face Space وColab الاختياريتان فتعملان على خوادم بعيدة."
          },
          {
            q: "أي محرك للصوت التجاري؟",
            a: "محرك يسمح ترخيص نموذجه بذلك، واقرأ الترخيص؛ لا تعتمد هذه المراجعة أي محرك."
          },
          {
            q: "كيف أحذف كل شيء؟",
            a: "يطلب README تشغيل أداة الإزالة المدمجة أولًا؛ فإزالة حزمة pip وحدها تُبقي المجلد والنماذج."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يُعد ebook2audiobook خيارًا مناسبًا لتحويل كتبك الخالية من DRM إلى كتب صوتية شخصية على عتادك وبلغات كثيرة. أصوات XTTSv2 وFairseq MMS للاستخدام غير التجاري فقط، لذا اختر قبل نشر الصوت أو بيعه محركًا تسمح رخصته بذلك. واضبط `DO_NOT_TRACK=1` إن كنت لا تريد تقارير الأعطال."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README](https://github.com/DrewThomasson/ebook2audiobook) — التثبيت والصيغ والعتاد والحدود.",
          "[الإصدارات](https://github.com/DrewThomasson/ebook2audiobook/releases) — الإصدار 26.12.31، قُرئ في 1 يناير 2027.",
          "[ترخيص XTTS-v2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — الشروط غير التجارية.",
          "[بطاقة MMS TTS](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[ملف الإعدادات](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — الإعداد الافتراضي ووجهة التقارير.",
          "[كود الإبلاغ](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — ما يُحجب."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[مراجعة TTS WebUI](/ar/power-local-llm/tts-webui-review) — نماذج كلام كثيرة خلف واجهة واحدة.",
          "[مراجعة Coqui TTS](/ar/power-local-llm/coqui-tts-review) — حزمة الكلام خلف XTTS.",
          "[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو أصوات محلي.",
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — مقارنة أدوات الصوت المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    title: "ebook2audiobook 리뷰: 1696개 언어 로컬 오디오북",
    seoTitle: "ebook2audiobook 리뷰: 1696개 언어 로컬 오디오북",
    intro: "[ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook)은 내 하드웨어의 음성 합성으로 전자책을 장으로 나뉜 오디오북으로 바꾸는 무료 도구입니다. 로컬 웹 앱이나 명령줄로 실행합니다. 이 리뷰는 2027년 1월 1일에 확인한 README, 소스 코드, 모델 라이선스를 바탕으로 합니다.",
    metaDescription: "ebook2audiobook 리뷰: 전자책을 내 컴퓨터에서 장으로 나뉜 오디오북으로 바꾸고 음성 복제도 지원합니다. 설치 단계, 하드웨어 요구 사항, 음성 모델 라이선스를 정리했습니다.",
    twitterDescription: "ebook2audiobook 리뷰: 전자책을 내 컴퓨터에서 장으로 나뉜 오디오북으로 바꾸고 음성 복제도 지원합니다. 설치 단계, 하드웨어 요구 사항, 음성 모델 라이선스를 정리했습니다.",
    audience: "DRM 없는 내 전자책을 듣고 싶은 분과, 음성을 공개하거나 팔 수 있는지 알아야 하는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ebook2audiobook 리뷰",
    targetKeywords: [
      "ebook2audiobook 리뷰",
      "ebook2audiobook 라이선스",
      "전자책 오디오북 변환 로컬",
      "xtts 비상업용",
      "ebook2audiobook 설치",
      "ebook2audiobook docker",
      "ebook2audiobook 음성 복제"
    ],
    current_models_mentioned: [
      "XTTS-v2",
      "Fairseq MMS",
      "Piper"
    ],
    current_hardware_mentioned: [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**ebook2audiobook은 전자책을 내 컴퓨터에서 장으로 나뉜 오디오북으로 바꾸며, [README](https://github.com/DrewThomasson/ebook2audiobook#readme)에 따르면 1696개 언어와 음성 복제를 지원합니다.** **코드는 Apache-2.0이고, XTTSv2와 Fairseq MMS 음성 모델은 비상업적 사용만 허용합니다.**",
    quickAnswerTop: {
      ko: {
        question: "ebook2audiobook으로 내 컴퓨터에서 오디오북을 만들 수 있나요?",
        answer: "네. EPUB, MOBI, PDF 등을 내 하드웨어에서 장으로 나뉜 오디오북으로 변환하며, README는 1696개 언어를 제시합니다. 음성을 공개하기 전에 음성 모델의 라이선스를 확인하십시오.",
        bullets: [
          "최신 버전은 2026년 12월 31일자 26.12.31입니다.",
          "README는 DRM이 없고 합법적으로 구한 전자책만 사용하라고 합니다.",
          "익명화된 충돌 보고는 기본으로 켜져 있으며 `DO_NOT_TRACK=1`로 끕니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "ebook2audiobook란?",
        anchor: "what-is-ebook2audiobook"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "설치하고 첫 책을 변환하는 방법",
        anchor: "setup"
      },
      {
        label: "주요 기능",
        anchor: "features"
      },
      {
        label: "로컬 음성 모델과 오프라인 사용",
        anchor: "local-models"
      },
      {
        label: "활용 방법",
        anchor: "usage"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "음성 모델 라이선스와 오류 보고",
        anchor: "data-and-licences"
      },
      {
        label: "흔한 문제와 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사용자와 그렇지 않은 사용자",
        anchor: "who-should-use"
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
            text: "ebook2audiobook은 로컬 음성 합성 엔진으로 전자책을 오디오북으로 바꾸는 Apache-2.0 무료 도구입니다."
          },
          {
            type: "plain-terms",
            text: "책 파일을 넣으면 읽어서 음성 파일로 만들며, 그 음성의 사용 범위는 음성 모델 라이선스가 정합니다."
          }
        ],
        items: [
          "26.12.31 버전은 2026년 12월 31일에 공개되었고, 프로젝트의 최신 커밋도 같은 날짜입니다.",
          "제작자는 1696개 언어와 여러 음성 엔진을 제시합니다.",
          "README 기준 최소 RAM 2GB, VRAM 1GB이며, CPU만으로는 최신 엔진이 매우 느립니다.",
          "전용 웹사이트는 없고 GitHub와 PyPI에서 배포됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 이 리뷰는 README, 소스 코드, 모델 라이선스를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**라이선스:** XTTSv2와 웹 앱의 초기 설정인 Fairseq MMS 모델은 비상업용입니다. 음성을 공개하기 전에 선택한 엔진을 확인하십시오.",
          "**권리:** 변환할 수 있는 책만 쓰고, 음성 복제는 당사자의 허락이 있을 때만 하세요.",
          "**용량:** 첫 실행 때 수 GB의 프로그램과 모델이 전용 폴더에 설치됩니다.",
          "**공유:** `--share`는 화면에 접속하는 공개 링크를 만듭니다. 필요 없으면 쓰지 마세요."
        ]
      },
      overview: {
        id: "what-is-ebook2audiobook",
        title: "ebook2audiobook란?",
        content: [
          "**ebook2audiobook은 책을 메타데이터와 장이 있는 음성으로 바꿉니다.** EPUB, MOBI, PDF, TXT, HTML 등을 읽고 스캔 페이지에는 OCR을 쓰며 M4B, MP3 등으로 저장합니다.",
          "GitHub의 DrewThomasson 저장소에서 개발합니다. README는 쉼과 음성 전환을 위한 SML 태그와 내 녹음으로 하는 선택적 음성 복제를 설명합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**[PyPI](https://pypi.org/project/ebook2audiobook/)에서 `pipx install ebook2audiobook`으로 설치하거나 [저장소](https://github.com/DrewThomasson/ebook2audiobook)를 복제해 실행 스크립트를 돌리세요.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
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
        note: "Apache-2.0으로 무료입니다. 웹 앱은 localhost:7860에서 열립니다. 실행 스크립트는 macOS에서 Homebrew, Windows에서 Scoop을 설치합니다."
      },
      setup: {
        id: "setup",
        title: "설치하고 첫 책을 변환하는 방법",
        content: [
          "**순서는 [README](https://github.com/DrewThomasson/ebook2audiobook#readme)를 따릅니다. 첫 실행 때 수 GB의 프로그램과 모델을 내려받습니다.** 최소 RAM 2GB와 VRAM 1GB가 필요하고, 8GB와 4GB를 권장합니다."
        ],
        numberedItems: [
          "명령을 설치합니다: `pipx install ebook2audiobook` (Python 3.8 이상). 저장소를 복제해도 됩니다.",
          "`ebook2audiobook`을 실행하고 첫 설치가 끝날 때까지 기다립니다.",
          "브라우저에서 `http://localhost:7860`을 엽니다.",
          "EPUB 또는 MOBI 파일을 올리고 언어와 엔진, 필요하면 복제할 음성 녹음을 선택합니다.",
          "웹 앱 없이 쓰는 예: `ebook2audiobook --headless --ebook book.epub --language eng --tts_engine fairseq`."
        ]
      },
      features: {
        id: "features",
        title: "주요 기능",
        content: [
          "**아래 기능은 README에 문서화되어 있습니다.**"
        ],
        items: [
          "**입력:** EPUB, MOBI, AZW3, PDF, DOCX, TXT, HTML, OCR 이미지. EPUB와 MOBI가 가장 좋습니다.",
          "**출력:** M4B, MP3, FLAC, OGG, WAV 등, 모노 또는 스테레오.",
          "**엔진:** XTTSv2, Bark, Fairseq, VITS, Piper, Chatterbox 등.",
          "**기타:** 선택적 음성 복제, SML 태그, 명령줄 헤드리스 모드."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 음성 모델과 오프라인 사용",
        items: [
          "**엔진:** XTTSv2, Bark, Fairseq, VITS, Piper, Kokoro, Chatterbox 등 다수가 내 컴퓨터에서 실행됩니다.",
          "**자체 모델:** 명령줄에서 사용자 모델 zip 파일을 지정할 수 있습니다.",
          "**오프라인 기기:** `tools/preload_models.py`로 모델을 한 폴더에 받아 복사합니다.",
          "**오래된 하드웨어:** CPU에서는 README가 YourTTS, Tacotron2 같은 가벼운 엔진을 권합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 방법",
        items: [
          "**직접 듣기:** 책을 장 구분이 있는 M4B 파일로 만듭니다.",
          "**음성 전환:** SML 태그로 쉼을 넣고 한 책 안에서 음성을 바꿉니다.",
          "**번역:** 포함된 스크립트로 변환 전에 전자책을 오프라인 번역합니다.",
          "**점검:** 다른 스크립트가 오디오북과 본문을 비교해 지어낸 구간을 찾습니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        itemHeadings: true,
        content: [
          "**아래 수치는 프로젝트의 설명입니다.**"
        ],
        columns: [
          "항목",
          "자료의 설명"
        ],
        rows: [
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
      privacy: {
        id: "data-and-licences",
        title: "음성 모델 라이선스와 오류 보고",
        content: [
          "**[XTTSv2](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)는 Coqui Public Model License를 따르며 모델과 출력물의 비상업적 사용만 허용합니다.** 웹 앱의 [초기 엔진 설정](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf_models.py)은 Fairseq이고, 그 [MMS 모델](https://huggingface.co/facebook/mms-tts)은 CC BY-NC 4.0입니다. README에 따르면 기본 엔진은 선택한 언어에 따라 달라집니다.",
          "**익명화된 오류·예외 보고가 [기본으로 켜져](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) radsl.net으로 전송됩니다.** [보고 코드](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py)는 책 이름, 출력 폴더, 음성 이름을 지우고 시스템 정보를 덧붙입니다. `DO_NOT_TRACK=1`로 끌 수 있으며 README 텍스트 검색에서는 언급을 찾지 못했습니다. 같은 설정은 pyannote와 Gradio 통계도 끕니다."
        ],
        callouts: [
          {
            type: "note",
            text: "소스 코드와 라이선스 문서를 읽은 내용이며 PromptQuorum은 네트워크를 감시하지 않았습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 문제와 실수",
        items: [
          "**pip로만 삭제하기.** 폴더와 수 GB의 모델이 남습니다. 먼저 `ebook2audiobook --uninstall`을 실행하십시오. 폴더 전체가 삭제되므로 오디오북은 미리 옮깁니다.",
          "**너무 긴 폴더 경로.** Linux와 macOS는 98자, Windows는 179자 이내여야 합니다.",
          "**EPUB 전체를 그대로 변환하기.** 표준 장 구조가 없으므로 원치 않는 글은 먼저 지웁니다.",
          "**GPU 인식 실패.** README는 [GPU 문제 위키 페이지](https://github.com/DrewThomasson/ebook2audiobook/wiki/GPU-ISSUES)를 안내합니다.",
          "**불필요한 `--share` 사용.** 인터페이스로 가는 공개 링크가 생깁니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자와 그렇지 않은 사용자",
        items: [
          "**적합:** 내가 가진 DRM 없는 책으로 개인 감상용 오디오북을 만들 때.",
          "**먼저 확인:** 저자와 출판사는 출력의 상업적 이용을 허용하는 엔진이 필요합니다.",
          "**부적합:** 큰 다운로드나 터미널 없이 완성된 앱을 원하는 분."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "ebook2audiobook으로 만든 오디오북을 판매할 수 있나요?",
            a: "XTTSv2나 Fairseq MMS 모델로는 안 됩니다. 둘 다 비상업 라이선스입니다. 라이선스가 허용하는 엔진을 고르고, 책 본문과 복제한 음성의 권리를 확보하십시오."
          },
          {
            q: "내 책이 컴퓨터 밖으로 나가나요?",
            a: "변환은 로컬에서 합니다. 선택 사항인 Hugging Face Space와 Colab 버전은 원격 서버에서 실행됩니다."
          },
          {
            q: "상업용 음성에는 어떤 엔진을 쓰나요?",
            a: "모델 라이선스가 허용하는 것을 골라 직접 읽으세요. 이 리뷰는 어떤 엔진도 보증하지 않습니다."
          },
          {
            q: "완전히 지우려면?",
            a: "README는 내장 제거 프로그램을 먼저 실행하라고 합니다. pip 패키지만 지우면 폴더와 모델이 남습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "ebook2audiobook은 DRM 없는 내 책을 내 하드웨어에서 여러 언어의 개인용 오디오북으로 만들기에 쓸 만한 선택입니다. XTTSv2와 Fairseq MMS 음성은 비상업적 사용만 가능하므로, 음성을 공개하거나 판매하기 전에 라이선스가 허용하는 엔진을 고르십시오. 충돌 보고를 원치 않으면 `DO_NOT_TRACK=1`을 설정하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook) — 설치, 형식, 하드웨어, 제한.",
          "[릴리스](https://github.com/DrewThomasson/ebook2audiobook/releases) — 26.12.31 버전(2027년 1월 1일 확인).",
          "[XTTS-v2 라이선스](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — 비상업 조건.",
          "[MMS TTS 모델 카드](https://huggingface.co/facebook/mms-tts) — CC BY-NC 4.0.",
          "[설정 파일](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/conf.py) — 오류 보고 기본값과 전송 대상.",
          "[보고 코드](https://github.com/DrewThomasson/ebook2audiobook/blob/HEAD/lib/classes/bug_reporter.py) — 가려지는 항목."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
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
