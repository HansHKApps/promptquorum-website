// Cellpose Review — deep-learning cell and nucleus segmentation (Howard Hughes Medical Institute / Janelia)
// Slug: cellpose-review
// Sources (all read 2026-12-25, nothing installed or run): GitHub MouseLand/cellpose (README, LICENSE, docs, release v4.3, commits,
// issues 1468 and 1510, models.py, gui.py), cellpose.org, huggingface.co/mouseland/cellpose-sam, DINOv3 LICENSE.md.
// Fact file: docs/name-search-facts/cellpose.md. Free software, no prices, so no currency localisation.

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
    originalSource: "https://www.cellpose.org",
    nugget: {
      angle: "ready-trained model before any training",
      fact: "The README says Cellpose-SAM offers cell and nucleus segmentation that generalizes across image types and can be optimized for your own data.",
      sourceUrl: "https://github.com/MouseLand/cellpose#readme",
      readDate: "2027-01-01"
    },
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose Review: Segment Cells Without Training First",
    seoTitle: "Cellpose Review: Segment Cells Without Training First",
    intro: "[Cellpose](https://www.cellpose.org) is free software that finds and outlines cells and nuclei in microscopy images. Its authors are Marius Pachitariu and Carsen Stringer, and the copyright belongs to the Howard Hughes Medical Institute. This review rests on the official repository, documentation and website, read on 25 December 2026 and 1 January 2027.",
    metaDescription: "Cellpose review: free cell and nucleus segmentation with a ready-trained model, GUI and Python. Licence and training-data terms, RAM and setup.",
    twitterDescription: "Free cell segmentation with a ready-trained model. Setup, hardware, and what the code and training-data licences say.",
    audience: "Researchers, students and imaging facilities who want to segment cells on their own computer and need to know the licence position and requirements.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cellpose review",
    targetKeywords: [
      "cellpose review",
      "cellpose license",
      "cellpose commercial use",
      "cellpose install",
      "cellpose gui",
      "cellpose system requirements",
      "cellpose alternatives"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellpose finds cells and nuclei with its ready-trained Cellpose-SAM model, which its authors built to work across many image types before you train anything.** **For commercial work, read its training-data terms first: the code licence does not settle that question.**",
    quickAnswerTop: {
      en: {
        question: "Can I use Cellpose commercially?",
        answer: "The project has not fully answered this yet. The code is BSD-3-Clause, but the README states that all Cellpose models are trained on CC-BY-NC (non-commercial) data.",
        bullets: [
          "A maintainer wrote on 21 December 2026 that the institute's IP team is preparing a statement.",
          "Current version: 4.3, released 22 December 2026, the latest update to the project.",
          "Installing takes Python and a terminal."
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
        label: "What Is Cellpose?",
        anchor: "what-is-cellpose"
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
        label: "How to Set Up Cellpose",
        anchor: "setup"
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
        label: "License and Training Data",
        anchor: "license"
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
        label: "Who Should Use It",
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
            text: "Cellpose is a deep-learning tool that draws a mask around each cell or nucleus in an image."
          },
          {
            type: "plain-terms",
            text: "You drag an image into the window, run a ready-trained model and correct any outlines it gets wrong."
          }
        ],
        items: [
          "Task: 2D and 3D segmentation of cells and nuclei, plus fine-tuning on your own images.",
          "Default model: cpsam_v2, part of the Cellpose-SAM family.",
          "Platforms: Windows, macOS and Linux.",
          "Price: free.",
          "Built for microscopy and similar images, not for chatting with a language model."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official repository, documentation and websites, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Cellpose, so accuracy and speed are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Cellpose",
        content: "**Check the licence position, your computer and where your images will go.**",
        items: [
          "Licence: company users should read [License and Training Data](#license) before building on the models.",
          "Easy installers: the downloadable Windows and Mac programs the README mentions are for the old Cellpose 1.0, run on Intel processors and have no GPU support.",
          "First run: the model weights are downloaded, about 1.2 GB for the default model according to the [Hugging Face file list](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "Mac: the [installation docs](https://cellpose.readthedocs.io/en/latest/installation.html) say it is less well tested than Windows 10 and Ubuntu 18.04. An [open issue](https://github.com/MouseLand/cellpose/issues/1468) reports an error on the Mac GPU backend with an Intel iMac; this is a user report.",
          "Saving: the interface does not autosave after a model run, so press Ctrl+S. The image folder has to be writable.",
          "Alternative: if you would rather teach a classifier with a few brush strokes, see [ilastik](/power-local-llm/ilastik-review)."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "What Is Cellpose?",
        content: [
          "**Cellpose is a segmentation algorithm with a graphical interface, written in Python.** The generalist Cellpose-SAM model is meant to work across many image types without training, and can be fine-tuned on your own data.",
          "The authors describe the method in a [Cellpose-SAM preprint](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1); their results there are their own claims."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The documented route is a Python package installed from a terminal.**"
        ],
        columns: [
          "Step",
          "How"
        ],
        rows: [
          {
            Step: "Install with interface",
            How: "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            Step: "Install without interface",
            How: "`python -m pip install cellpose`"
          },
          {
            Step: "Start the interface",
            How: "`python -m cellpose`"
          },
          {
            Step: "Website",
            How: "[cellpose.org](https://www.cellpose.org)"
          },
          {
            Step: "Documentation",
            How: "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            Step: "Source code",
            How: "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            Step: "Privacy policy",
            How: "None found on cellpose.org"
          }
        ],
        note: "Version [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) lists a fix for gradient mixing between neighbouring cells and changes to 3D normalisation. The README recommends a separate conda environment with Python 3.12."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**A normal computer can run it; a supported GPU makes large jobs faster.**"
        ],
        columns: [
          "Item",
          "What the docs say"
        ],
        rows: [
          {
            Item: "Python",
            "What the docs say": "3.8 or later; 3.12 recommended"
          },
          {
            Item: "Memory",
            "What the docs say": "At least 8 GB; 16 to 32 GB for large or 3D images"
          },
          {
            Item: "NVIDIA GPU",
            "What the docs say": "Optional, through CUDA"
          },
          {
            Item: "Apple Silicon",
            "What the docs say": "Acceleration through MPS"
          },
          {
            Item: "AMD GPU",
            "What the docs say": "ROCm on Linux only, not on Windows"
          }
        ],
        note: "The project publishes [timing and memory charts](https://cellpose.readthedocs.io/en/latest/benchmark.html) for NVIDIA cards."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Cellpose",
        content: [
          "**The order follows the README; use a terminal.**"
        ],
        numberedItems: [
          "Create a separate environment, for example `conda create --name cellpose python=3.12`, then `conda activate cellpose`.",
          "Install with the interface: `python -m pip install \"cellpose[gui]\"`.",
          "NVIDIA users on Windows: check the driver and install a CUDA build of PyTorch.",
          "Start the interface with `python -m cellpose`; the first run downloads the model weights.",
          "Drag a .tif, .png or .jpg image into the window and run segmentation.",
          "For CellposeDINO models only, also install Meta's DINOv3 package."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**What the documentation describes.**"
        ],
        items: [
          "**Ready models.** Cellpose-SAM (cpsam_v2 and the earlier cpsam) and the newer CellposeDINO models.",
          "**DINO models need an extra package.** They require DINOv3 from Meta, which carries Meta's own [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md).",
          "**Correct and retrain.** Draw or delete masks, then fine-tune; the docs say to start training from the built-in cpsam model.",
          "**3D.** Slices are processed in three directions and combined into volume masks.",
          "**Automation.** Command line, notebooks and tools for very large data; masks can be saved as PNG or ImageJ regions."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Correct masks by hand.** Right-click and hover to draw an outline; Ctrl-click to remove one, per the [GUI docs](https://cellpose.readthedocs.io/en/latest/gui.html).",
          "**3D stacks.** Open the window with `python -m cellpose --Zstack`.",
          "**Batch runs.** The command line and Python API process folders of images without the window.",
          "**Your own data.** Correct some masks, then fine-tune starting from the cpsam model."
        ]
      },
      license: {
        id: "license",
        title: "License and Training Data",
        content: [
          "**The code is under the [BSD-3-Clause licence](https://github.com/MouseLand/cellpose/blob/main/LICENSE), and the Hugging Face model page carries the same tag.** The [README](https://github.com/MouseLand/cellpose#readme) adds that all Cellpose models are trained on data licensed CC-BY-NC, and that the Cellpose annotated dataset is CC-BY-NC too.",
          "An [open issue from 10 December 2026](https://github.com/MouseLand/cellpose/issues/1510) asks whether fine-tuned models may be used commercially. A maintainer replied on 21 December 2026 that the Howard Hughes Medical Institute's IP team is working on a statement to be added to the README. None was there on 1 January 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "This is a summary of what the project publishes, not legal advice. If your use is commercial, ask the rights holder or a lawyer."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With a local install, segmentation runs on your computer.** The version 4.3 source downloads model weights from huggingface.co, and the interface fetches a logo and a help picture from cellpose.org when they are missing.",
          "The [cellpose.org](https://www.cellpose.org) upload box and the [Hugging Face demo](https://huggingface.co/spaces/mouseland/cellpose) are different: your image is sent to a server. The demo asks for a free account for batch processing. The cellpose.org site also loads Google Analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "A search of the package source showed no telemetry library. That comes from reading the source, not from watching network traffic. Keep patient or confidential images out of the web demos."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Downloading the old executables.** The Windows and Mac files are for Cellpose 1.0 and have no GPU support.",
          "**Forgetting to activate the environment.** Run `conda activate cellpose` before starting it.",
          "**Treating a frozen window as a crash.** The interface cannot take input while it computes.",
          "**Very large cells in the image.** The README suggests resizing so cells are under 100 pixels across.",
          "**Not saving.** Press Ctrl+S; there is no autosave after a model run."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Life-science labs** that need cell or nucleus masks without building a model from scratch.",
          "**Python users** who want segmentation inside their own pipelines.",
          "**Not the best fit** if you need one run to sort several cell types (the [FAQ](https://cellpose.readthedocs.io/en/latest/faq.html) says this is not built in) or want to avoid Python."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[ilastik](/power-local-llm/ilastik-review)",
            Platforms: "Mac, Windows, Linux",
            License: "GPL-2.0-or-later",
            "Key difference": "Learns from brush strokes; ready-made packages"
          },
          {
            App: "[Labelme](/power-local-llm/labelme-review)",
            Platforms: "Mac, Windows, Linux",
            License: "GPL-3.0; paid app",
            "Key difference": "Desktop annotation for your own training data"
          },
          {
            App: "[CVAT](/power-local-llm/cvat-review)",
            Platforms: "Self-hosted server",
            License: "MIT core",
            "Key difference": "Team annotation of images and video"
          }
        ],
        note: "Check current licence terms and paid editions on each project's page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a GPU?",
            a: "No. It runs on the processor, but the documentation recommends a GPU if you process many images or train."
          },
          {
            q: "Why does the window freeze during a run?",
            a: "The project FAQ says the interface cannot take input while it computes, and large images can take a long time."
          },
          {
            q: "Can I run it without internet?",
            a: "After the models are stored locally, the documentation lets you point Cellpose to that folder."
          },
          {
            q: "How should I cite it?",
            a: "The README asks Cellpose-SAM users to cite the Pachitariu, Rariden and Stringer preprint from 2025."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Cellpose is an actively updated, free option for segmenting cells on your own hardware, with a graphical interface for corrections. Academic users comfortable with Python are the natural audience. Companies should wait for, or ask about, the promised licence statement, and Mac users should test on their own images early."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub repository](https://github.com/MouseLand/cellpose): README, licence, releases and source, read 25 December 2026.",
          "[Documentation](https://cellpose.readthedocs.io): installation, interface, models and FAQ.",
          "[cellpose.org](https://www.cellpose.org): web upload and links.",
          "[Model files on Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "[Issue 1510](https://github.com/MouseLand/cellpose/issues/1510) on commercial use and [issue 1468](https://github.com/MouseLand/cellpose/issues/1468) on the Mac GPU error."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[ilastik Review](/power-local-llm/ilastik-review): interactive image segmentation.",
          "[Labelme Review](/power-local-llm/labelme-review): desktop image annotation.",
          "[CVAT Review](/power-local-llm/cvat-review): self-hosted team annotation.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Cellpose Review: Segment Cells Without Training First",
      description: "Cellpose review: free cell and nucleus segmentation with a ready-trained model, GUI and Python. Licence and training-data terms, RAM and setup.",
      url: "https://www.promptquorum.com/power-local-llm/cellpose-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Researchers analysing microscopy images"
      },
      about: [
        {
          "@type": "Thing",
          name: "Cellpose"
        },
        {
          "@type": "Thing",
          name: "Cell segmentation"
        },
        {
          "@type": "Thing",
          name: "Bioimage analysis"
        },
        {
          "@type": "Thing",
          name: "Deep learning"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cellpose-review"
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
          name: "Cellpose Review",
          item: "https://www.promptquorum.com/power-local-llm/cellpose-review"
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose Rezension: Zellen segmentieren ohne Vortraining",
    seoTitle: "Cellpose Rezension: Zellen segmentieren ohne Vortraining",
    intro: "[Cellpose](https://www.cellpose.org) ist eine kostenlose Software, die Zellen und Zellkerne in Mikroskopiebildern findet und umrandet. Die Autoren sind Marius Pachitariu und Carsen Stringer, das Urheberrecht liegt beim Howard Hughes Medical Institute. Diese Rezension stützt sich auf das offizielle Repository, die Dokumentation und die Website, gelesen am 25. Dezember 2026 und 1. Januar 2027.",
    metaDescription: "Cellpose im Überblick: kostenlose Zell- und Kernsegmentierung mit fertigem Modell, Oberfläche und Python. Lizenz- und Trainingsdaten, RAM und Installation.",
    twitterDescription: "Kostenlose Zellsegmentierung mit fertig trainiertem Modell. Installation, Hardware und was Code- und Trainingsdatenlizenz sagen.",
    audience: "Forschende, Studierende und Bildgebungszentren, die Zellen auf dem eigenen Rechner segmentieren möchten und Lizenzlage und Anforderungen kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cellpose Review",
    targetKeywords: [
      "cellpose test",
      "cellpose lizenz",
      "cellpose kommerzielle nutzung",
      "cellpose installieren",
      "cellpose gui",
      "cellpose systemanforderungen",
      "cellpose alternative"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellpose findet Zellen und Zellkerne mit dem fertig trainierten Modell Cellpose-SAM, das laut den Autoren ohne eigenes Training für viele Bildtypen ausgelegt ist.** **Vor gewerblicher Nutzung sollten Sie die Bedingungen der Trainingsdaten lesen: Die Codelizenz klärt diese Frage nicht.**",
    quickAnswerTop: {
      de: {
        question: "Darf ich Cellpose kommerziell nutzen?",
        answer: "Das Projekt hat das noch nicht abschließend beantwortet. Der Code steht unter BSD-3-Clause, doch laut README wurden alle Cellpose-Modelle mit CC-BY-NC-Daten (nichtkommerziell) trainiert.",
        bullets: [
          "Ein Maintainer schrieb am 21. Dezember 2026, dass das IP-Team des Instituts eine Stellungnahme vorbereitet.",
          "Aktuelle Version: 4.3 vom 22. Dezember 2026, zugleich die letzte Aktualisierung des Projekts.",
          "Für die Installation brauchen Sie Python und ein Terminal."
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
        label: "Was ist Cellpose?",
        anchor: "what-is-cellpose"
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
        label: "Cellpose installieren",
        anchor: "setup"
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
        label: "Lizenz und Trainingsdaten",
        anchor: "license"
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
        label: "Für wen geeignet",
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
            text: "Cellpose ist ein Deep-Learning-Werkzeug, das um jede Zelle oder jeden Kern in einem Bild eine Maske legt."
          },
          {
            type: "plain-terms",
            text: "Sie ziehen ein Bild ins Fenster, starten ein fertig trainiertes Modell und korrigieren falsche Umrisse."
          }
        ],
        items: [
          "Aufgabe: 2D- und 3D-Segmentierung von Zellen und Kernen sowie Nachtraining mit eigenen Bildern.",
          "Standardmodell: cpsam_v2 aus der Familie Cellpose-SAM.",
          "Plattformen: Windows, macOS und Linux.",
          "Preis: kostenlos.",
          "Gedacht für Mikroskopie- und ähnliche Bilder, nicht zum Chatten mit einem Sprachmodell."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind das offizielle Repository, die Dokumentation und die Websites, gelesen am 25. Dezember 2026. PromptQuorum hat Cellpose weder installiert noch ausgeführt oder gemessen; Genauigkeit und Tempo werden nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Cellpose",
        content: "**Prüfen Sie die Lizenzlage, Ihren Rechner und wohin Ihre Bilder gehen.**",
        items: [
          "Lizenz: Wer im Unternehmen arbeitet, sollte vor dem Aufbau auf den Modellen [Lizenz und Trainingsdaten](#license) lesen.",
          "Fertige Programme: Die im README genannten Windows- und Mac-Downloads gehören zum alten Cellpose 1.0, laufen auf Intel-Prozessoren und nutzen keine GPU.",
          "Erster Start: Die Modellgewichte werden geladen, beim Standardmodell laut [Dateiliste auf Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main) etwa 1,2 GB.",
          "Mac: Laut [Installationsanleitung](https://cellpose.readthedocs.io/en/latest/installation.html) ist er weniger gut getestet als Windows 10 und Ubuntu 18.04. Ein [offenes Issue](https://github.com/MouseLand/cellpose/issues/1468) meldet einen Fehler im Mac-GPU-Backend auf einem Intel-iMac; das ist ein Nutzerbericht.",
          "Speichern: Nach einem Modelllauf speichert die Oberfläche nicht automatisch, drücken Sie also Strg+S. Der Bildordner muss beschreibbar sein.",
          "Alternative: Wenn Sie lieber mit ein paar Pinselstrichen einen Klassifikator anlernen, siehe [ilastik](/de/power-local-llm/ilastik-review)."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "Was ist Cellpose?",
        content: [
          "**Cellpose ist ein in Python geschriebener Segmentierungsalgorithmus mit grafischer Oberfläche.** Das allgemeine Modell Cellpose-SAM soll bei vielen Bildtypen ohne Training funktionieren und lässt sich mit eigenen Daten nachtrainieren.",
          "Die Autoren beschreiben die Methode in einem [Preprint zu Cellpose-SAM](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1); die Ergebnisse dort sind ihre eigenen Angaben."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Der dokumentierte Weg ist ein Python-Paket, das Sie im Terminal installieren.**"
        ],
        columns: [
          "Schritt",
          "So geht es"
        ],
        rows: [
          {
            Schritt: "Installation mit Oberfläche",
            "So geht es": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            Schritt: "Installation ohne Oberfläche",
            "So geht es": "`python -m pip install cellpose`"
          },
          {
            Schritt: "Oberfläche starten",
            "So geht es": "`python -m cellpose`"
          },
          {
            Schritt: "Website",
            "So geht es": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            Schritt: "Dokumentation",
            "So geht es": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            Schritt: "Quellcode",
            "So geht es": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            Schritt: "Datenschutzerklärung",
            "So geht es": "Auf cellpose.org nicht gefunden"
          }
        ],
        note: "Version [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) nennt eine Korrektur gegen vermischte Gradienten benachbarter Zellen und Änderungen an der 3D-Normalisierung. Das README empfiehlt eine eigene conda-Umgebung mit Python 3.12."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Ein normaler Rechner reicht; eine unterstützte GPU beschleunigt große Aufgaben.**"
        ],
        columns: [
          "Punkt",
          "Angabe der Dokumentation"
        ],
        rows: [
          {
            Punkt: "Python",
            "Angabe der Dokumentation": "3.8 oder neuer; 3.12 empfohlen"
          },
          {
            Punkt: "Arbeitsspeicher",
            "Angabe der Dokumentation": "Mindestens 8 GB; 16 bis 32 GB für große oder 3D-Bilder"
          },
          {
            Punkt: "NVIDIA-GPU",
            "Angabe der Dokumentation": "Optional, über CUDA"
          },
          {
            Punkt: "Apple Silicon",
            "Angabe der Dokumentation": "Beschleunigung über MPS"
          },
          {
            Punkt: "AMD-GPU",
            "Angabe der Dokumentation": "ROCm nur unter Linux, nicht unter Windows"
          }
        ],
        note: "Das Projekt veröffentlicht [Diagramme zu Laufzeit und Speicher](https://cellpose.readthedocs.io/en/latest/benchmark.html) für NVIDIA-Karten."
      },
      setup: {
        id: "setup",
        title: "Cellpose installieren",
        content: [
          "**Die Reihenfolge folgt der README; Sie arbeiten im Terminal.**"
        ],
        numberedItems: [
          "Legen Sie eine eigene Umgebung an, etwa `conda create --name cellpose python=3.12`, dann `conda activate cellpose`.",
          "Installieren Sie mit Oberfläche: `python -m pip install \"cellpose[gui]\"`.",
          "NVIDIA unter Windows: Treiber prüfen und einen CUDA-Build von PyTorch installieren.",
          "Starten Sie die Oberfläche mit `python -m cellpose`; beim ersten Lauf werden die Modellgewichte geladen.",
          "Ziehen Sie ein .tif-, .png- oder .jpg-Bild ins Fenster und starten Sie die Segmentierung.",
          "Nur für CellposeDINO-Modelle zusätzlich das Paket DINOv3 von Meta installieren."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Das beschreibt die Dokumentation.**"
        ],
        items: [
          "**Fertige Modelle.** Cellpose-SAM (cpsam_v2 und das ältere cpsam) sowie die neueren CellposeDINO-Modelle.",
          "**DINO-Modelle brauchen ein Zusatzpaket.** Sie setzen DINOv3 von Meta voraus, das unter Metas eigener [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md) steht.",
          "**Korrigieren und nachtrainieren.** Masken zeichnen oder löschen und dann feinjustieren; laut Dokumentation beginnt das Training beim eingebauten Modell cpsam.",
          "**3D.** Schnitte werden in drei Richtungen verarbeitet und zu Volumenmasken kombiniert.",
          "**Automatisierung.** Kommandozeile, Notebooks und Werkzeuge für sehr große Daten; Masken lassen sich als PNG oder ImageJ-Regionen speichern."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Masken von Hand korrigieren.** Mit Rechtsklick und Bewegen eine Kontur zeichnen, mit Strg-Klick entfernen, laut [GUI-Dokumentation](https://cellpose.readthedocs.io/en/latest/gui.html).",
          "**3D-Stapel.** Öffnen Sie das Fenster mit `python -m cellpose --Zstack`.",
          "**Stapelläufe.** Kommandozeile und Python-API verarbeiten Bildordner ohne Fenster.",
          "**Eigene Daten.** Einige Masken korrigieren und dann ausgehend vom cpsam-Modell nachtrainieren."
        ]
      },
      license: {
        id: "license",
        title: "Lizenz und Trainingsdaten",
        content: [
          "**Der Code steht unter der [BSD-3-Clause-Lizenz](https://github.com/MouseLand/cellpose/blob/main/LICENSE), und die Modellseite auf Hugging Face trägt dieselbe Kennzeichnung.** Das [README](https://github.com/MouseLand/cellpose#readme) ergänzt, dass alle Cellpose-Modelle mit Daten unter CC-BY-NC trainiert wurden und auch der annotierte Cellpose-Datensatz unter CC-BY-NC steht.",
          "Ein [offenes Issue vom 10. Dezember 2026](https://github.com/MouseLand/cellpose/issues/1510) fragt, ob nachtrainierte Modelle kommerziell genutzt werden dürfen. Ein Maintainer antwortete am 21. Dezember 2026, das IP-Team des Howard Hughes Medical Institute erarbeite eine Stellungnahme für das README. Am 1. Januar 2027 stand dort noch keine."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies fasst zusammen, was das Projekt veröffentlicht, und ist keine Rechtsberatung. Bei gewerblicher Nutzung fragen Sie den Rechteinhaber oder eine Anwältin oder einen Anwalt."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Bei lokaler Installation läuft die Segmentierung auf Ihrem Rechner.** Der Quellcode von Version 4.3 lädt Modellgewichte von huggingface.co, und die Oberfläche holt ein Logo und ein Hilfebild von cellpose.org, falls sie fehlen.",
          "Das Upload-Feld auf [cellpose.org](https://www.cellpose.org) und die [Demo auf Hugging Face](https://huggingface.co/spaces/mouseland/cellpose) sind etwas anderes: Ihr Bild geht an einen Server. Für die Stapelverarbeitung verlangt die Demo ein kostenloses Konto. Die Website cellpose.org lädt außerdem Google Analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "Eine Suche im Quellcode des Pakets ergab keine Telemetrie-Bibliothek. Das beruht auf dem Quellcode, nicht auf einer Messung des Netzwerkverkehrs. Patienten- oder vertrauliche Bilder gehören nicht in die Web-Demos."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Die alten Programmdateien laden.** Die Windows- und Mac-Dateien gehören zu Cellpose 1.0 und unterstützen keine GPU.",
          "**Die Umgebung nicht aktivieren.** Vor dem Start `conda activate cellpose` ausführen.",
          "**Ein eingefrorenes Fenster für einen Absturz halten.** Während der Berechnung nimmt die Oberfläche keine Eingaben an.",
          "**Sehr große Zellen im Bild.** Die README rät, so zu skalieren, dass Zellen unter 100 Pixel breit sind.",
          "**Nicht speichern.** Strg+S drücken; nach einem Modelllauf wird nicht automatisch gespeichert."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Labore der Lebenswissenschaften**, die Zell- oder Kernmasken brauchen, ohne ein Modell von Grund auf zu bauen.",
          "**Python-Nutzer**, die Segmentierung in eigene Abläufe einbauen wollen.",
          "**Weniger geeignet**, wenn ein Durchlauf mehrere Zelltypen trennen soll (laut [FAQ](https://cellpose.readthedocs.io/en/latest/faq.html) nicht eingebaut) oder Sie Python vermeiden möchten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[ilastik](/de/power-local-llm/ilastik-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "GPL-2.0-or-later",
            "Wichtigster Unterschied": "Lernt aus Pinselstrichen; fertige Pakete"
          },
          {
            App: "[Labelme](/de/power-local-llm/labelme-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "GPL-3.0; bezahlte App",
            "Wichtigster Unterschied": "Desktop-Annotation für eigene Trainingsdaten"
          },
          {
            App: "[CVAT](/de/power-local-llm/cvat-review)",
            Plattformen: "Selbst gehosteter Server",
            Lizenz: "MIT (Kern)",
            "Wichtigster Unterschied": "Team-Annotation von Bildern und Video"
          }
        ],
        note: "Aktuelle Lizenzbedingungen und Bezahlversionen prüfen Sie auf der Seite des jeweiligen Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Brauche ich eine GPU?",
            a: "Nein. Es läuft auf dem Prozessor; die Dokumentation empfiehlt eine GPU, wenn Sie viele Bilder verarbeiten oder trainieren."
          },
          {
            q: "Warum reagiert das Fenster während eines Laufs nicht?",
            a: "Laut FAQ des Projekts nimmt die Oberfläche während der Berechnung keine Eingaben an, und große Bilder können lange dauern."
          },
          {
            q: "Läuft es ohne Internet?",
            a: "Sind die Modelle lokal gespeichert, lässt sich Cellpose laut Dokumentation auf diesen Ordner verweisen."
          },
          {
            q: "Wie zitiere ich die Software?",
            a: "Das README bittet Nutzer von Cellpose-SAM, den Preprint von Pachitariu, Rariden und Stringer aus dem Jahr 2025 zu zitieren."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Cellpose ist eine aktiv gepflegte, kostenlose Möglichkeit, Zellen auf eigener Hardware zu segmentieren, mit grafischer Oberfläche für Korrekturen. Am besten passt es zu akademischen Nutzern, die mit Python zurechtkommen. Unternehmen sollten die angekündigte Lizenz-Stellungnahme abwarten oder erfragen, und Mac-Nutzer sollten früh mit eigenen Bildern testen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub-Repository](https://github.com/MouseLand/cellpose): README, Lizenz, Releases und Quellcode, gelesen am 25. Dezember 2026.",
          "[Dokumentation](https://cellpose.readthedocs.io): Installation, Oberfläche, Modelle und FAQ.",
          "[cellpose.org](https://www.cellpose.org): Web-Upload und Links.",
          "[Modelldateien auf Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "[Issue 1510](https://github.com/MouseLand/cellpose/issues/1510) zur kommerziellen Nutzung und [Issue 1468](https://github.com/MouseLand/cellpose/issues/1468) zum Mac-GPU-Fehler."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[ilastik Review](/de/power-local-llm/ilastik-review): interaktive Bildsegmentierung.",
          "[Labelme Review](/de/power-local-llm/labelme-review): Bildannotation am Desktop.",
          "[CVAT Review](/de/power-local-llm/cvat-review): selbst gehostete Team-Annotation.",
          "[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose, avis : segmenter des cellules sans entraînement",
    seoTitle: "Cellpose, avis : segmenter des cellules sans entraînement",
    intro: "[Cellpose](https://www.cellpose.org) est un logiciel gratuit qui repère et détoure les cellules et les noyaux dans des images de microscopie. Ses auteurs sont Marius Pachitariu et Carsen Stringer, et le droit d'auteur appartient au Howard Hughes Medical Institute. Cet avis s'appuie sur le dépôt officiel, la documentation et le site, lus le 25 décembre 2026 et le 1er janvier 2027.",
    metaDescription: "Avis sur Cellpose : segmentation gratuite de cellules et noyaux, modèle prêt, interface et Python. Licences du code et des données, RAM, installation.",
    twitterDescription: "Segmentation cellulaire gratuite avec un modèle prêt à l’emploi. Installation, matériel et ce que disent les licences du code et des données.",
    audience: "Chercheurs, étudiants et plateformes d'imagerie qui veulent segmenter des cellules sur leur ordinateur et doivent connaître la licence et les prérequis.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Cellpose",
    targetKeywords: [
      "avis cellpose",
      "licence cellpose",
      "cellpose usage commercial",
      "installer cellpose",
      "cellpose interface",
      "cellpose configuration requise",
      "alternative cellpose"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellpose repère cellules et noyaux avec son modèle préentraîné Cellpose-SAM, conçu selon ses auteurs pour de nombreux types d’images avant tout entraînement.** **Pour un usage commercial, lisez d'abord les conditions des données d'entraînement : la licence du code ne tranche pas cette question.**",
    quickAnswerTop: {
      fr: {
        question: "Puis-je utiliser Cellpose à des fins commerciales ?",
        answer: "Le projet n'a pas encore répondu complètement. Le code est sous BSD-3-Clause, mais le README indique que tous les modèles Cellpose sont entraînés sur des données CC-BY-NC (non commerciales).",
        bullets: [
          "Un mainteneur a écrit le 21 décembre 2026 que le service de propriété intellectuelle de l'institut prépare une déclaration.",
          "Version actuelle : 4.3, publiée le 22 décembre 2026, dernière mise à jour du projet.",
          "L'installation demande Python et un terminal."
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
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Cellpose ?",
        anchor: "what-is-cellpose"
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Cellpose",
        anchor: "setup"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Licence et données d'entraînement",
        anchor: "license"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui",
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
            text: "Cellpose est un outil d'apprentissage profond qui dessine un masque autour de chaque cellule ou noyau d'une image."
          },
          {
            type: "plain-terms",
            text: "Vous glissez une image dans la fenêtre, lancez un modèle déjà entraîné et corrigez les contours erronés."
          }
        ],
        items: [
          "Tâche : segmentation 2D et 3D de cellules et de noyaux, et affinage sur vos propres images.",
          "Modèle par défaut : cpsam_v2, de la famille Cellpose-SAM.",
          "Plateformes : Windows, macOS et Linux.",
          "Prix : gratuit.",
          "Conçu pour la microscopie et des images proches, pas pour discuter avec un modèle de langage."
        ],
        callouts: [
          {
            type: "note",
            text: "D'après le dépôt officiel, la documentation et les sites, lus le 25 décembre 2026. PromptQuorum n'a ni installé, ni exécuté, ni mesuré Cellpose : la précision et la vitesse ne sont pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Cellpose",
        content: "**Vérifiez la situation de la licence, votre ordinateur et la destination de vos images.**",
        items: [
          "Licence : en entreprise, lisez [Licence et données d'entraînement](#license) avant de bâtir sur les modèles.",
          "Programmes prêts à l'emploi : les téléchargements Windows et Mac cités par le README concernent l'ancien Cellpose 1.0, tournent sur processeurs Intel et n'utilisent pas le GPU.",
          "Premier lancement : les poids du modèle sont téléchargés, environ 1,2 GB pour le modèle par défaut selon la [liste des fichiers sur Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "Mac : la [documentation d'installation](https://cellpose.readthedocs.io/en/latest/installation.html) le dit moins testé que Windows 10 et Ubuntu 18.04. Un [ticket ouvert](https://github.com/MouseLand/cellpose/issues/1468) signale une erreur du moteur GPU du Mac sur un iMac Intel ; il s’agit d’un témoignage d’utilisateur.",
          "Enregistrement : l'interface ne sauvegarde pas automatiquement après un calcul, appuyez sur Ctrl+S. Le dossier d'images doit être accessible en écriture.",
          "Alternative : si vous préférez entraîner un classifieur avec quelques coups de pinceau, voyez [ilastik](/fr/power-local-llm/ilastik-review)."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "Qu'est-ce que Cellpose ?",
        content: [
          "**Cellpose est un algorithme de segmentation écrit en Python et doté d'une interface graphique.** Le modèle généraliste Cellpose-SAM vise à fonctionner sur de nombreux types d'images sans entraînement et peut être affiné sur vos données.",
          "Les auteurs décrivent la méthode dans une [prépublication sur Cellpose-SAM](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1) ; les résultats qu'elle contient sont leurs propres affirmations."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**La voie documentée est un paquet Python installé depuis un terminal.**"
        ],
        columns: [
          "Étape",
          "Comment"
        ],
        rows: [
          {
            "Étape": "Installer avec interface",
            Comment: "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            "Étape": "Installer sans interface",
            Comment: "`python -m pip install cellpose`"
          },
          {
            "Étape": "Lancer l'interface",
            Comment: "`python -m cellpose`"
          },
          {
            "Étape": "Site web",
            Comment: "[cellpose.org](https://www.cellpose.org)"
          },
          {
            "Étape": "Documentation",
            Comment: "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            "Étape": "Code source",
            Comment: "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            "Étape": "Politique de confidentialité",
            Comment: "Non trouvée sur cellpose.org"
          }
        ],
        note: "La version [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) mentionne une correction du mélange de gradients entre cellules voisines et des changements de normalisation 3D. Le README conseille un environnement conda séparé avec Python 3.12."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Un ordinateur ordinaire suffit ; un GPU pris en charge accélère les gros travaux.**"
        ],
        columns: [
          "Élément",
          "Selon la documentation"
        ],
        rows: [
          {
            "Élément": "Python",
            "Selon la documentation": "3.8 ou plus ; 3.12 recommandé"
          },
          {
            "Élément": "Mémoire",
            "Selon la documentation": "Au moins 8 GB ; 16 à 32 GB pour images grandes ou 3D"
          },
          {
            "Élément": "GPU NVIDIA",
            "Selon la documentation": "Facultatif, via CUDA"
          },
          {
            "Élément": "Apple Silicon",
            "Selon la documentation": "Accélération via MPS"
          },
          {
            "Élément": "GPU AMD",
            "Selon la documentation": "ROCm sous Linux seulement, pas sous Windows"
          }
        ],
        note: "Le projet publie des [graphiques de temps et de mémoire](https://cellpose.readthedocs.io/en/latest/benchmark.html) pour des cartes NVIDIA."
      },
      setup: {
        id: "setup",
        title: "Installer Cellpose",
        content: [
          "**L’ordre suit le README ; tout se fait dans un terminal.**"
        ],
        numberedItems: [
          "Créez un environnement dédié, par exemple `conda create --name cellpose python=3.12`, puis `conda activate cellpose`.",
          "Installez avec l’interface : `python -m pip install \"cellpose[gui]\"`.",
          "Avec NVIDIA sous Windows : vérifiez le pilote et installez une version CUDA de PyTorch.",
          "Lancez l’interface avec `python -m cellpose` ; le premier lancement télécharge les poids.",
          "Glissez une image .tif, .png ou .jpg dans la fenêtre et lancez la segmentation.",
          "Pour les seuls modèles CellposeDINO, installez aussi le paquet DINOv3 de Meta."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ce que décrit la documentation.**"
        ],
        items: [
          "**Modèles prêts.** Cellpose-SAM (cpsam_v2 et l'ancien cpsam) et les modèles CellposeDINO plus récents.",
          "**Les modèles DINO demandent un paquet en plus.** Il leur faut DINOv3 de Meta, soumis à la [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md) propre à Meta.",
          "**Corriger et réentraîner.** Dessinez ou supprimez des masques, puis affinez ; la documentation demande de partir du modèle intégré cpsam.",
          "**3D.** Les coupes sont traitées dans trois directions puis combinées en masques volumiques.",
          "**Automatisation.** Ligne de commande, notebooks et outils pour très grandes données ; les masques s'exportent en PNG ou en régions ImageJ."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Corriger les masques à la main.** Clic droit puis survol pour tracer un contour, Ctrl-clic pour en supprimer un, selon la [documentation de l’interface](https://cellpose.readthedocs.io/en/latest/gui.html).",
          "**Piles 3D.** Ouvrez la fenêtre avec `python -m cellpose --Zstack`.",
          "**Traitements en série.** La ligne de commande et l’API Python traitent des dossiers d’images sans fenêtre.",
          "**Vos données.** Corrigez quelques masques puis affinez à partir du modèle cpsam."
        ]
      },
      license: {
        id: "license",
        title: "Licence et données d'entraînement",
        content: [
          "**Le code est sous [licence BSD-3-Clause](https://github.com/MouseLand/cellpose/blob/main/LICENSE), et la page du modèle sur Hugging Face porte la même mention.** Le [README](https://github.com/MouseLand/cellpose#readme) ajoute que tous les modèles Cellpose sont entraînés sur des données sous CC-BY-NC, et que le jeu de données annoté Cellpose est aussi sous CC-BY-NC.",
          "Un [ticket ouvert du 10 décembre 2026](https://github.com/MouseLand/cellpose/issues/1510) demande si des modèles affinés peuvent servir à des fins commerciales. Un mainteneur a répondu le 21 décembre 2026 que le service de propriété intellectuelle du Howard Hughes Medical Institute prépare une déclaration à ajouter au README. Aucune n'y figurait le 1er janvier 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "Ceci résume ce que publie le projet et ne constitue pas un conseil juridique. Pour un usage commercial, interrogez le titulaire des droits ou un juriste."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Avec une installation locale, la segmentation se fait sur votre ordinateur.** Le code de la version 4.3 télécharge les poids depuis huggingface.co, et l'interface récupère un logo et une image d'aide sur cellpose.org s'ils manquent.",
          "La zone d'envoi de [cellpose.org](https://www.cellpose.org) et la [démo Hugging Face](https://huggingface.co/spaces/mouseland/cellpose) sont différentes : votre image part vers un serveur. La démo demande un compte gratuit pour le traitement par lots. Le site cellpose.org charge aussi Google Analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "Une recherche dans le code du paquet n'a montré aucune bibliothèque de télémétrie. Cela vient de la lecture du code, non d’une surveillance du réseau. N'envoyez pas d'images de patients ou confidentielles aux démos web."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Télécharger les anciens exécutables.** Les fichiers Windows et Mac sont ceux de Cellpose 1.0, sans GPU.",
          "**Oublier d’activer l’environnement.** Lancez `conda activate cellpose` avant de démarrer.",
          "**Prendre une fenêtre figée pour un plantage.** L’interface n’accepte aucune saisie pendant le calcul.",
          "**Des cellules très grandes.** Le README conseille de redimensionner pour qu’elles fassent moins de 100 pixels.",
          "**Ne pas enregistrer.** Appuyez sur Ctrl+S ; il n’y a pas d’enregistrement automatique après un calcul."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Laboratoires des sciences du vivant** qui ont besoin de masques de cellules ou de noyaux sans créer un modèle de zéro.",
          "**Utilisateurs de Python** qui veulent intégrer la segmentation à leurs chaînes de traitement.",
          "**Moins adapté** si un seul calcul doit trier plusieurs types cellulaires (la [FAQ](https://cellpose.readthedocs.io/en/latest/faq.html) dit que ce n'est pas intégré) ou si vous voulez éviter Python."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[ilastik](/fr/power-local-llm/ilastik-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "GPL-2.0-or-later",
            "Différence principale": "Apprend des coups de pinceau ; paquets prêts"
          },
          {
            Application: "[Labelme](/fr/power-local-llm/labelme-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "GPL-3.0 ; appli payante",
            "Différence principale": "Annotation de bureau pour vos données"
          },
          {
            Application: "[CVAT](/fr/power-local-llm/cvat-review)",
            Plateformes: "Serveur auto-hébergé",
            Licence: "MIT (cœur)",
            "Différence principale": "Annotation d'équipe d'images et vidéos"
          }
        ],
        note: "Vérifiez les conditions de licence et éditions payantes sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un GPU ?",
            a: "Non. Il fonctionne sur le processeur, mais la documentation recommande un GPU si vous traitez beaucoup d'images ou entraînez."
          },
          {
            q: "Pourquoi la fenêtre se fige-t-elle pendant un calcul ?",
            a: "La FAQ du projet indique que l'interface n'accepte aucune saisie pendant le calcul, et les grandes images peuvent être longues."
          },
          {
            q: "Peut-on l'utiliser sans Internet ?",
            a: "Une fois les modèles stockés localement, la documentation permet de pointer Cellpose vers ce dossier."
          },
          {
            q: "Comment le citer ?",
            a: "Le README demande aux utilisateurs de Cellpose-SAM de citer la prépublication de 2025 de Pachitariu, Rariden et Stringer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Cellpose est une solution gratuite et activement mise à jour pour segmenter des cellules sur votre propre matériel, avec une interface de correction. Elle convient surtout aux universitaires à l'aise avec Python. Les entreprises devraient attendre ou demander la déclaration de licence annoncée, et les utilisateurs de Mac tester tôt sur leurs propres images."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt GitHub](https://github.com/MouseLand/cellpose) : README, licence, versions et code source, lus le 25 décembre 2026.",
          "[Documentation](https://cellpose.readthedocs.io) : installation, interface, modèles et FAQ.",
          "[cellpose.org](https://www.cellpose.org) : envoi web et liens.",
          "[Fichiers des modèles sur Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "[Ticket 1510](https://github.com/MouseLand/cellpose/issues/1510) sur l'usage commercial et [ticket 1468](https://github.com/MouseLand/cellpose/issues/1468) sur l'erreur GPU du Mac."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis ilastik](/fr/power-local-llm/ilastik-review) : segmentation interactive d'images.",
          "[Avis Labelme](/fr/power-local-llm/labelme-review) : annotation d'images sur ordinateur.",
          "[Avis CVAT](/fr/power-local-llm/cvat-review) : annotation d'équipe auto-hébergée.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d'IA locale."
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose, reseña: segmenta células sin entrenar antes",
    seoTitle: "Cellpose, reseña: segmenta células sin entrenar antes",
    intro: "[Cellpose](https://www.cellpose.org) es un software gratuito que localiza y delimita células y núcleos en imágenes de microscopía. Sus autores son Marius Pachitariu y Carsen Stringer, y los derechos de autor pertenecen al Howard Hughes Medical Institute. Esta reseña se basa en el repositorio oficial, la documentación y la web, leídos el 25 de diciembre de 2026 y el 1 de enero de 2027.",
    metaDescription: "Reseña de Cellpose: segmentación gratuita de células y núcleos con modelo listo, interfaz y Python. Licencias del código y datos, RAM e instalación.",
    twitterDescription: "Segmentación celular gratuita con un modelo ya entrenado. Instalación, hardware y lo que dicen las licencias del código y de los datos.",
    audience: "Investigadores, estudiantes y servicios de imagen que quieren segmentar células en su equipo y necesitan conocer la licencia y los requisitos.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Cellpose",
    targetKeywords: [
      "reseña cellpose",
      "licencia cellpose",
      "cellpose uso comercial",
      "instalar cellpose",
      "cellpose interfaz",
      "requisitos de cellpose",
      "alternativa a cellpose"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellpose localiza células y núcleos con su modelo preentrenado Cellpose-SAM, pensado según sus autores para muchos tipos de imagen sin que entrenes nada antes.** **Para un uso comercial, lee antes las condiciones de los datos de entrenamiento: la licencia del código no resuelve esa cuestión.**",
    quickAnswerTop: {
      es: {
        question: "¿Puedo usar Cellpose con fines comerciales?",
        answer: "El proyecto aún no lo ha respondido del todo. El código es BSD-3-Clause, pero el README dice que todos los modelos de Cellpose se entrenaron con datos CC-BY-NC (no comerciales).",
        bullets: [
          "Un responsable escribió el 21 de diciembre de 2026 que el equipo de propiedad intelectual del instituto prepara una declaración.",
          "Versión actual: 4.3, publicada el 22 de diciembre de 2026, la última actualización del proyecto.",
          "Para instalarlo necesitas Python y un terminal."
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
        label: "¿Qué es Cellpose?",
        anchor: "what-is-cellpose"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo configurar Cellpose",
        anchor: "setup"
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
        label: "Licencia y datos de entrenamiento",
        anchor: "license"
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
        label: "Para quién es",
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
            text: "Cellpose es una herramienta de aprendizaje profundo que dibuja una máscara alrededor de cada célula o núcleo de una imagen."
          },
          {
            type: "plain-terms",
            text: "Arrastras una imagen a la ventana, ejecutas un modelo ya entrenado y corriges los contornos que fallen."
          }
        ],
        items: [
          "Tarea: segmentación 2D y 3D de células y núcleos, y ajuste con tus propias imágenes.",
          "Modelo por defecto: cpsam_v2, de la familia Cellpose-SAM.",
          "Plataformas: Windows, macOS y Linux.",
          "Precio: gratuito.",
          "Pensado para microscopía e imágenes similares, no para chatear con un modelo de lenguaje."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio oficial, la documentación y las webs, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Cellpose, así que no valora la precisión ni la velocidad."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Cellpose",
        content: "**Revisa la situación de la licencia, tu equipo y adónde van tus imágenes.**",
        items: [
          "Licencia: en una empresa, lee [Licencia y datos de entrenamiento](#license) antes de construir sobre los modelos.",
          "Programas listos: las descargas para Windows y Mac que cita el README son del antiguo Cellpose 1.0, funcionan en procesadores Intel y no usan la GPU.",
          "Primer arranque: se descargan los pesos del modelo, unos 1.2 GB el modelo por defecto según la [lista de archivos de Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "Mac: la [documentación de instalación](https://cellpose.readthedocs.io/en/latest/installation.html) dice que está menos probado que Windows 10 y Ubuntu 18.04. Una [incidencia abierta](https://github.com/MouseLand/cellpose/issues/1468) informa de un error en el motor GPU del Mac en un iMac Intel; es el informe de un usuario.",
          "Guardado: la interfaz no guarda sola tras ejecutar un modelo, pulsa Ctrl+S. La carpeta de imágenes debe permitir escritura.",
          "Alternativa: si prefieres enseñar un clasificador con unas pinceladas, mira [ilastik](/es/power-local-llm/ilastik-review)."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "¿Qué es Cellpose?",
        content: [
          "**Cellpose es un algoritmo de segmentación escrito en Python y con interfaz gráfica.** El modelo generalista Cellpose-SAM pretende funcionar con muchos tipos de imagen sin entrenamiento y puede ajustarse con tus datos.",
          "Los autores describen el método en un [preprint sobre Cellpose-SAM](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1); sus resultados son afirmaciones propias."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**La vía documentada es un paquete de Python que se instala desde un terminal.**"
        ],
        columns: [
          "Paso",
          "Cómo"
        ],
        rows: [
          {
            Paso: "Instalar con interfaz",
            "Cómo": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            Paso: "Instalar sin interfaz",
            "Cómo": "`python -m pip install cellpose`"
          },
          {
            Paso: "Abrir la interfaz",
            "Cómo": "`python -m cellpose`"
          },
          {
            Paso: "Sitio web",
            "Cómo": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            Paso: "Documentación",
            "Cómo": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            Paso: "Código fuente",
            "Cómo": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            Paso: "Política de privacidad",
            "Cómo": "No encontrada en cellpose.org"
          }
        ],
        note: "La versión [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) cita una corrección de la mezcla de gradientes entre células vecinas y cambios en la normalización 3D. El README recomienda un entorno conda aparte con Python 3.12."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Un equipo normal basta; una GPU compatible acelera los trabajos grandes.**"
        ],
        columns: [
          "Elemento",
          "Según la documentación"
        ],
        rows: [
          {
            Elemento: "Python",
            "Según la documentación": "3.8 o posterior; se recomienda 3.12"
          },
          {
            Elemento: "Memoria",
            "Según la documentación": "Mínimo 8 GB; 16 a 32 GB para imágenes grandes o 3D"
          },
          {
            Elemento: "GPU NVIDIA",
            "Según la documentación": "Opcional, mediante CUDA"
          },
          {
            Elemento: "Apple Silicon",
            "Según la documentación": "Aceleración mediante MPS"
          },
          {
            Elemento: "GPU AMD",
            "Según la documentación": "ROCm solo en Linux, no en Windows"
          }
        ],
        note: "El proyecto publica [gráficos de tiempo y memoria](https://cellpose.readthedocs.io/en/latest/benchmark.html) para tarjetas NVIDIA."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Cellpose",
        content: [
          "**El orden sigue el README; se usa la terminal.**"
        ],
        numberedItems: [
          "Crea un entorno aparte, por ejemplo `conda create --name cellpose python=3.12`, y luego `conda activate cellpose`.",
          "Instala con interfaz: `python -m pip install \"cellpose[gui]\"`.",
          "Con NVIDIA en Windows: revisa el controlador e instala una versión CUDA de PyTorch.",
          "Abre la interfaz con `python -m cellpose`; el primer arranque descarga los pesos.",
          "Arrastra una imagen .tif, .png o .jpg a la ventana y ejecuta la segmentación.",
          "Solo para los modelos CellposeDINO, instala además el paquete DINOv3 de Meta."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Lo que describe la documentación.**"
        ],
        items: [
          "**Modelos listos.** Cellpose-SAM (cpsam_v2 y el anterior cpsam) y los modelos CellposeDINO, más nuevos.",
          "**Los modelos DINO requieren un paquete extra.** Necesitan DINOv3 de Meta, sujeto a la [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md) propia de Meta.",
          "**Corregir y reentrenar.** Dibuja o borra máscaras y después ajusta; la documentación indica partir del modelo integrado cpsam.",
          "**3D.** Los cortes se procesan en tres direcciones y se combinan en máscaras de volumen.",
          "**Automatización.** Línea de comandos, notebooks y herramientas para datos muy grandes; las máscaras se guardan como PNG o regiones de ImageJ."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Corregir máscaras a mano.** Clic derecho y mover el puntero para dibujar un contorno, Ctrl-clic para borrarlo, según la [documentación de la interfaz](https://cellpose.readthedocs.io/en/latest/gui.html).",
          "**Pilas 3D.** Abre la ventana con `python -m cellpose --Zstack`.",
          "**Lotes.** La línea de comandos y la API de Python procesan carpetas sin ventana.",
          "**Tus datos.** Corrige algunas máscaras y ajusta a partir del modelo cpsam."
        ]
      },
      license: {
        id: "license",
        title: "Licencia y datos de entrenamiento",
        content: [
          "**El código está bajo la [licencia BSD-3-Clause](https://github.com/MouseLand/cellpose/blob/main/LICENSE), y la página del modelo en Hugging Face lleva la misma etiqueta.** El [README](https://github.com/MouseLand/cellpose#readme) añade que todos los modelos de Cellpose se entrenaron con datos con licencia CC-BY-NC y que el conjunto anotado de Cellpose también es CC-BY-NC.",
          "Una [incidencia abierta del 10 de diciembre de 2026](https://github.com/MouseLand/cellpose/issues/1510) pregunta si los modelos ajustados pueden usarse comercialmente. Un responsable contestó el 21 de diciembre de 2026 que el equipo de propiedad intelectual del Howard Hughes Medical Institute prepara una declaración para el README. El 1 de enero de 2027 aún no estaba."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto resume lo que publica el proyecto y no es asesoramiento jurídico. Si tu uso es comercial, consulta al titular de los derechos o a un abogado."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con una instalación local, la segmentación se ejecuta en tu equipo.** El código de la versión 4.3 descarga los pesos desde huggingface.co, y la interfaz obtiene un logotipo y una imagen de ayuda de cellpose.org si faltan.",
          "El cuadro de subida de [cellpose.org](https://www.cellpose.org) y la [demo de Hugging Face](https://huggingface.co/spaces/mouseland/cellpose) son otra cosa: tu imagen se envía a un servidor. La demo pide una cuenta gratuita para procesar por lotes. La web cellpose.org además carga Google Analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "Una búsqueda en el código del paquete no mostró ninguna biblioteca de telemetría. Esto sale de leer el código, no de vigilar la red. No subas imágenes de pacientes ni confidenciales a las demos web."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Descargar los ejecutables antiguos.** Los archivos para Windows y Mac son de Cellpose 1.0 y no usan GPU.",
          "**No activar el entorno.** Ejecuta `conda activate cellpose` antes de iniciarlo.",
          "**Creer que una ventana congelada se ha colgado.** La interfaz no admite entradas mientras calcula.",
          "**Células muy grandes.** El README sugiere redimensionar para que midan menos de 100 píxeles.",
          "**No guardar.** Pulsa Ctrl+S; no hay guardado automático tras un modelo."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Laboratorios de ciencias de la vida** que necesitan máscaras de células o núcleos sin crear un modelo desde cero.",
          "**Usuarios de Python** que quieren integrar la segmentación en sus propios flujos.",
          "**Menos adecuado** si una sola ejecución debe separar varios tipos celulares (las [preguntas frecuentes](https://cellpose.readthedocs.io/en/latest/faq.html) dicen que no está integrado) o si quieres evitar Python."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[ilastik](/es/power-local-llm/ilastik-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "GPL-2.0-or-later",
            "Diferencia principal": "Aprende de pinceladas; paquetes listos"
          },
          {
            "Aplicación": "[Labelme](/es/power-local-llm/labelme-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "GPL-3.0; app de pago",
            "Diferencia principal": "Anotación de escritorio para tus datos"
          },
          {
            "Aplicación": "[CVAT](/es/power-local-llm/cvat-review)",
            Plataformas: "Servidor autoalojado",
            Licencia: "MIT (núcleo)",
            "Diferencia principal": "Anotación en equipo de imagen y vídeo"
          }
        ],
        note: "Comprueba las condiciones de licencia y las ediciones de pago en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una GPU?",
            a: "No. Funciona con el procesador, pero la documentación recomienda una GPU si procesas muchas imágenes o entrenas."
          },
          {
            q: "¿Por qué se congela la ventana durante una ejecución?",
            a: "Las preguntas frecuentes del proyecto dicen que la interfaz no admite entradas mientras calcula, y las imágenes grandes pueden tardar."
          },
          {
            q: "¿Se puede usar sin internet?",
            a: "Con los modelos guardados en local, la documentación permite indicar esa carpeta a Cellpose."
          },
          {
            q: "¿Cómo se cita?",
            a: "El README pide a los usuarios de Cellpose-SAM citar el preprint de 2025 de Pachitariu, Rariden y Stringer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Cellpose es una opción gratuita y con actualizaciones activas para segmentar células en tu propio hardware, con interfaz gráfica para correcciones. Encaja sobre todo con usuarios académicos cómodos con Python. Las empresas deberían esperar o pedir la declaración de licencia anunciada, y quienes usan Mac deberían probar pronto con sus imágenes."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio en GitHub](https://github.com/MouseLand/cellpose): README, licencia, versiones y código, leídos el 25 de diciembre de 2026.",
          "[Documentación](https://cellpose.readthedocs.io): instalación, interfaz, modelos y preguntas frecuentes.",
          "[cellpose.org](https://www.cellpose.org): subida web y enlaces.",
          "[Archivos de los modelos en Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "[Incidencia 1510](https://github.com/MouseLand/cellpose/issues/1510) sobre uso comercial e [incidencia 1468](https://github.com/MouseLand/cellpose/issues/1468) sobre el error de GPU en Mac."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de ilastik](/es/power-local-llm/ilastik-review): segmentación interactiva de imágenes.",
          "[Reseña de Labelme](/es/power-local-llm/labelme-review): anotación de imágenes en escritorio.",
          "[Reseña de CVAT](/es/power-local-llm/cvat-review): anotación en equipo autoalojada.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose, análise: segmente células sem treinar antes",
    seoTitle: "Cellpose, análise: segmente células sem treinar antes",
    intro: "[Cellpose](https://www.cellpose.org) é um software gratuito que encontra e contorna células e núcleos em imagens de microscopia. Os autores são Marius Pachitariu e Carsen Stringer, e os direitos autorais pertencem ao Howard Hughes Medical Institute. Esta análise se baseia no repositório oficial, na documentação e no site, lidos em 25 de dezembro de 2026 e 1º de janeiro de 2027.",
    metaDescription: "Análise do Cellpose: segmentação grátis de células e núcleos com modelo pronto, interface e Python. Licenças do código e dos dados, RAM e instalação.",
    twitterDescription: "Segmentação celular grátis com modelo já treinado. Instalação, hardware e o que dizem as licenças do código e dos dados.",
    audience: "Pesquisadores, estudantes e núcleos de imagem que querem segmentar células no próprio computador e precisam conhecer a licença e os requisitos.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Cellpose",
    targetKeywords: [
      "cellpose análise",
      "licença cellpose",
      "cellpose uso comercial",
      "instalar cellpose",
      "cellpose interface",
      "requisitos do cellpose",
      "alternativa ao cellpose"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**O Cellpose encontra células e núcleos com o modelo pré-treinado Cellpose-SAM, feito segundo os autores para muitos tipos de imagem antes de qualquer treino seu.** **Para uso comercial, leia antes as condições dos dados de treino: a licença do código não resolve essa questão.**",
    quickAnswerTop: {
      pt: {
        question: "Posso usar o Cellpose comercialmente?",
        answer: "O projeto ainda não respondeu por completo. O código é BSD-3-Clause, mas o README afirma que todos os modelos do Cellpose são treinados com dados CC-BY-NC (não comerciais).",
        bullets: [
          "Um mantenedor escreveu em 21 de dezembro de 2026 que a equipe de propriedade intelectual do instituto prepara um comunicado.",
          "Versão atual: 4.3, lançada em 22 de dezembro de 2026, a atualização mais recente do projeto.",
          "A instalação exige Python e um terminal."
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
        label: "O que é o Cellpose?",
        anchor: "what-is-cellpose"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como configurar o Cellpose",
        anchor: "setup"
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
        label: "Licença e dados de treino",
        anchor: "license"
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
        label: "Para quem é",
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
        label: "Leituras relacionadas",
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
            text: "O Cellpose é uma ferramenta de aprendizado profundo que desenha uma máscara em volta de cada célula ou núcleo de uma imagem."
          },
          {
            type: "plain-terms",
            text: "Você arrasta uma imagem para a janela, roda um modelo já treinado e corrige os contornos errados."
          }
        ],
        items: [
          "Tarefa: segmentação 2D e 3D de células e núcleos, além de ajuste com suas próprias imagens.",
          "Modelo padrão: cpsam_v2, da família Cellpose-SAM.",
          "Plataformas: Windows, macOS e Linux.",
          "Preço: gratuito.",
          "Feito para microscopia e imagens parecidas, não para conversar com um modelo de linguagem."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório oficial, na documentação e nos sites, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Cellpose, portanto não avalia precisão nem velocidade."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Cellpose",
        content: "**Confira a situação da licença, o seu computador e para onde vão suas imagens.**",
        items: [
          "Licença: quem trabalha em empresa deve ler [Licença e dados de treino](#license) antes de construir sobre os modelos.",
          "Programas prontos: os downloads para Windows e Mac citados no README são do antigo Cellpose 1.0, rodam em processadores Intel e não usam GPU.",
          "Primeira execução: os pesos do modelo são baixados, cerca de 1.2 GB no modelo padrão, segundo a [lista de arquivos no Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "Mac: a [documentação de instalação](https://cellpose.readthedocs.io/en/latest/installation.html) diz que é menos testado que Windows 10 e Ubuntu 18.04. Uma [issue aberta](https://github.com/MouseLand/cellpose/issues/1468) relata um erro no backend de GPU do Mac em um iMac Intel; é um relato de usuário.",
          "Salvamento: a interface não salva sozinha depois de rodar um modelo, então pressione Ctrl+S. A pasta das imagens precisa permitir gravação.",
          "Alternativa: se preferir ensinar um classificador com algumas pinceladas, veja o [ilastik](/pt/power-local-llm/ilastik-review)."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "O que é o Cellpose?",
        content: [
          "**O Cellpose é um algoritmo de segmentação escrito em Python, com interface gráfica.** O modelo generalista Cellpose-SAM busca funcionar em muitos tipos de imagem sem treino e pode ser ajustado com os seus dados.",
          "Os autores descrevem o método em um [preprint sobre o Cellpose-SAM](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1); os resultados ali são afirmações deles."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O caminho documentado é um pacote Python instalado pelo terminal.**"
        ],
        columns: [
          "Etapa",
          "Como fazer"
        ],
        rows: [
          {
            Etapa: "Instalar com interface",
            "Como fazer": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            Etapa: "Instalar sem interface",
            "Como fazer": "`python -m pip install cellpose`"
          },
          {
            Etapa: "Abrir a interface",
            "Como fazer": "`python -m cellpose`"
          },
          {
            Etapa: "Site",
            "Como fazer": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            Etapa: "Documentação",
            "Como fazer": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            Etapa: "Código-fonte",
            "Como fazer": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            Etapa: "Política de privacidade",
            "Como fazer": "Não encontrada em cellpose.org"
          }
        ],
        note: "A versão [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) cita uma correção da mistura de gradientes entre células vizinhas e mudanças na normalização 3D. O README recomenda um ambiente conda separado com Python 3.12."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Um computador comum dá conta; uma GPU compatível acelera trabalhos grandes.**"
        ],
        columns: [
          "Item",
          "O que diz a documentação"
        ],
        rows: [
          {
            Item: "Python",
            "O que diz a documentação": "3.8 ou superior; 3.12 recomendado"
          },
          {
            Item: "Memória",
            "O que diz a documentação": "No mínimo 8 GB; 16 a 32 GB para imagens grandes ou 3D"
          },
          {
            Item: "GPU NVIDIA",
            "O que diz a documentação": "Opcional, via CUDA"
          },
          {
            Item: "Apple Silicon",
            "O que diz a documentação": "Aceleração via MPS"
          },
          {
            Item: "GPU AMD",
            "O que diz a documentação": "ROCm só no Linux, não no Windows"
          }
        ],
        note: "O projeto publica [gráficos de tempo e memória](https://cellpose.readthedocs.io/en/latest/benchmark.html) para placas NVIDIA."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Cellpose",
        content: [
          "**A ordem segue o README; usa-se o terminal.**"
        ],
        numberedItems: [
          "Crie um ambiente separado, por exemplo `conda create --name cellpose python=3.12`, e depois `conda activate cellpose`.",
          "Instale com interface: `python -m pip install \"cellpose[gui]\"`.",
          "Com NVIDIA no Windows: confira o driver e instale uma versão CUDA do PyTorch.",
          "Abra a interface com `python -m cellpose`; a primeira execução baixa os pesos.",
          "Arraste uma imagem .tif, .png ou .jpg para a janela e rode a segmentação.",
          "Só para os modelos CellposeDINO, instale também o pacote DINOv3 da Meta."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**O que a documentação descreve.**"
        ],
        items: [
          "**Modelos prontos.** Cellpose-SAM (cpsam_v2 e o anterior cpsam) e os modelos CellposeDINO, mais novos.",
          "**Os modelos DINO pedem um pacote extra.** Eles exigem o DINOv3 da Meta, sujeito à [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md) própria da Meta.",
          "**Corrigir e retreinar.** Desenhe ou apague máscaras e depois ajuste; a documentação manda partir do modelo embutido cpsam.",
          "**3D.** As fatias são processadas em três direções e combinadas em máscaras volumétricas.",
          "**Automação.** Linha de comando, notebooks e ferramentas para dados muito grandes; as máscaras podem ser salvas como PNG ou regiões do ImageJ."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Corrigir máscaras à mão.** Clique direito e mova o ponteiro para desenhar o contorno, Ctrl-clique para apagar, segundo a [documentação da interface](https://cellpose.readthedocs.io/en/latest/gui.html).",
          "**Pilhas 3D.** Abra a janela com `python -m cellpose --Zstack`.",
          "**Lotes.** A linha de comando e a API Python processam pastas sem janela.",
          "**Seus dados.** Corrija algumas máscaras e ajuste a partir do modelo cpsam."
        ]
      },
      license: {
        id: "license",
        title: "Licença e dados de treino",
        content: [
          "**O código está sob a [licença BSD-3-Clause](https://github.com/MouseLand/cellpose/blob/main/LICENSE), e a página do modelo no Hugging Face traz a mesma marcação.** O [README](https://github.com/MouseLand/cellpose#readme) acrescenta que todos os modelos do Cellpose são treinados com dados sob CC-BY-NC e que o conjunto anotado do Cellpose também é CC-BY-NC.",
          "Uma [issue aberta de 10 de dezembro de 2026](https://github.com/MouseLand/cellpose/issues/1510) pergunta se modelos ajustados podem ser usados comercialmente. Um mantenedor respondeu em 21 de dezembro de 2026 que a equipe de propriedade intelectual do Howard Hughes Medical Institute prepara um comunicado para o README. Em 1º de janeiro de 2027 ele ainda não estava lá."
        ],
        callouts: [
          {
            type: "note",
            text: "Isto resume o que o projeto publica e não é orientação jurídica. Se o seu uso for comercial, consulte o titular dos direitos ou um advogado."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com instalação local, a segmentação roda no seu computador.** O código da versão 4.3 baixa os pesos de huggingface.co, e a interface busca um logotipo e uma imagem de ajuda em cellpose.org quando faltam.",
          "A caixa de envio de [cellpose.org](https://www.cellpose.org) e a [demo no Hugging Face](https://huggingface.co/spaces/mouseland/cellpose) são diferentes: sua imagem vai para um servidor. A demo pede conta gratuita para processar em lote. O site cellpose.org também carrega o Google Analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "Uma busca no código do pacote não mostrou biblioteca de telemetria. Isso vem da leitura do código, não de monitoramento da rede. Não envie imagens de pacientes ou confidenciais às demos web."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Baixar os executáveis antigos.** Os arquivos para Windows e Mac são do Cellpose 1.0 e não usam GPU.",
          "**Não ativar o ambiente.** Rode `conda activate cellpose` antes de iniciar.",
          "**Achar que a janela travou de vez.** A interface não aceita comandos enquanto calcula.",
          "**Células muito grandes.** O README sugere redimensionar para que tenham menos de 100 pixels.",
          "**Não salvar.** Aperte Ctrl+S; não há salvamento automático após um modelo."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Laboratórios de ciências da vida** que precisam de máscaras de células ou núcleos sem criar um modelo do zero.",
          "**Usuários de Python** que querem a segmentação dentro dos próprios fluxos.",
          "**Menos indicado** se uma única execução precisa separar vários tipos celulares (o [FAQ](https://cellpose.readthedocs.io/en/latest/faq.html) diz que isso não é nativo) ou se você quer evitar Python."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[ilastik](/pt/power-local-llm/ilastik-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "GPL-2.0-or-later",
            "Principal diferença": "Aprende com pinceladas; pacotes prontos"
          },
          {
            Aplicativo: "[Labelme](/pt/power-local-llm/labelme-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "GPL-3.0; app pago",
            "Principal diferença": "Anotação no desktop para seus dados"
          },
          {
            Aplicativo: "[CVAT](/pt/power-local-llm/cvat-review)",
            Plataformas: "Servidor auto-hospedado",
            "Licença": "MIT (núcleo)",
            "Principal diferença": "Anotação em equipe de imagem e vídeo"
          }
        ],
        note: "Confira termos de licença e edições pagas na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de uma GPU?",
            a: "Não. Ele roda no processador, mas a documentação recomenda GPU se você processa muitas imagens ou treina."
          },
          {
            q: "Por que a janela trava durante a execução?",
            a: "O FAQ do projeto diz que a interface não aceita comandos enquanto calcula, e imagens grandes podem demorar."
          },
          {
            q: "Dá para usar sem internet?",
            a: "Com os modelos salvos localmente, a documentação permite apontar o Cellpose para essa pasta."
          },
          {
            q: "Como citar?",
            a: "O README pede que usuários do Cellpose-SAM citem o preprint de 2025 de Pachitariu, Rariden e Stringer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Cellpose é uma opção gratuita e com atualizações ativas para segmentar células no seu próprio hardware, com interface gráfica para correções. Combina melhor com usuários acadêmicos à vontade com Python. Empresas deveriam aguardar ou pedir o comunicado de licença prometido, e quem usa Mac deve testar cedo com as próprias imagens."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório no GitHub](https://github.com/MouseLand/cellpose): README, licença, versões e código, lidos em 25 de dezembro de 2026.",
          "[Documentação](https://cellpose.readthedocs.io): instalação, interface, modelos e FAQ.",
          "[cellpose.org](https://www.cellpose.org): envio pela web e links.",
          "[Arquivos dos modelos no Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "[Issue 1510](https://github.com/MouseLand/cellpose/issues/1510) sobre uso comercial e [issue 1468](https://github.com/MouseLand/cellpose/issues/1468) sobre o erro de GPU no Mac."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do ilastik](/pt/power-local-llm/ilastik-review): segmentação interativa de imagens.",
          "[Análise do Labelme](/pt/power-local-llm/labelme-review): anotação de imagens no desktop.",
          "[Análise do CVAT](/pt/power-local-llm/cvat-review): anotação em equipe auto-hospedada.",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellposeレビュー：事前学習なしで細胞を分割",
    seoTitle: "Cellposeレビュー：事前学習なしで細胞を分割",
    intro: "[Cellpose](https://www.cellpose.org)は、顕微鏡画像の細胞と核を検出して輪郭を描く無料ソフトウェアです。作者はMarius Pachitariu氏とCarsen Stringer氏で、著作権はHoward Hughes Medical Instituteにあります。本レビューは公式リポジトリ、ドキュメント、公式サイトを2026年12月25日と2027年1月1日に確認した内容に基づきます。",
    metaDescription: "Cellposeレビュー。学習済みモデルで細胞と核を分割する無料ソフト。GUIとPython対応。コードと学習データのライセンス、RAM、導入手順。",
    twitterDescription: "学習済みモデルで使える無料の細胞セグメンテーション。導入、必要な環境、コードと学習データのライセンスを解説。",
    audience: "手元のコンピュータで細胞をセグメンテーションしたく、ライセンス状況と必要環境を知りたい研究者、学生、イメージング施設の方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cellpose レビュー",
    targetKeywords: [
      "cellpose レビュー",
      "cellpose ライセンス",
      "cellpose 商用利用",
      "cellpose インストール",
      "cellpose GUI",
      "cellpose 動作環境",
      "cellpose 代替"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellposeは学習済みのCellpose-SAMモデルで細胞と核を検出します。作者によれば、自分で学習する前から多くの種類の画像に対応する設計です。** **業務で使う場合は、まず学習データの条件を確認してください。コードのライセンスだけではこの点は決まりません。**",
    quickAnswerTop: {
      ja: {
        question: "Cellposeは商用利用できますか？",
        answer: "プロジェクトはまだ明確に回答していません。コードはBSD-3-Clauseですが、READMEはすべてのCellposeモデルがCC-BY-NC（非営利）のデータで学習されたと記しています。",
        bullets: [
          "2026年12月21日、メンテナーは研究所の知財チームが声明を準備していると書いています。",
          "現行版は4.3（2026年12月22日公開）で、これがプロジェクトの最新の更新です。",
          "インストールにはPythonとターミナルが必要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Cellposeとは",
        anchor: "what-is-cellpose"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作環境",
        anchor: "requirements"
      },
      {
        label: "Cellposeの導入手順",
        anchor: "setup"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "ライセンスと学習データ",
        anchor: "license"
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
        label: "向いている人",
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
            text: "Cellposeは、画像内の細胞や核ごとにマスクを描く深層学習ツールです。"
          },
          {
            type: "plain-terms",
            text: "画像をウィンドウにドラッグし、学習済みモデルを実行して、誤った輪郭を直します。"
          }
        ],
        items: [
          "用途：細胞と核の2D・3Dセグメンテーションと、自分の画像での追加学習。",
          "既定モデル：Cellpose-SAM系のcpsam_v2。",
          "対応OS：Windows、macOS、Linux。",
          "価格：無料。",
          "顕微鏡画像などのためのツールで、言語モデルと会話するものではありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式リポジトリ、ドキュメント、公式サイトを2026年12月25日に確認した内容です。PromptQuorumはCellposeのインストール、実行、計測をしていないため、精度と速度は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Cellposeをインストールする前に",
        content: "**ライセンス状況、自分の環境、画像の送り先を確認してください。**",
        items: [
          "ライセンス：企業で使う場合は、モデルを土台にする前に[ライセンスと学習データ](#license)をお読みください。",
          "実行ファイル：READMEにあるWindows版とMac版のダウンロードは旧版のCellpose 1.0で、Intelプロセッサ向けでGPUに対応しません。",
          "初回起動：モデルの重みがダウンロードされます。[Hugging Faceのファイル一覧](https://huggingface.co/mouseland/cellpose-sam/tree/main)では、既定モデルは約1.2 GBです。",
          "Mac：[インストール手順](https://cellpose.readthedocs.io/en/latest/installation.html)は、Windows 10やUbuntu 18.04より検証が少ないとしています。[未解決のIssue](https://github.com/MouseLand/cellpose/issues/1468)には、Intel iMacでMacのGPUバックエンドがエラーになる報告があります。これは利用者の報告です。",
          "保存：モデル実行後は自動保存されないため、Ctrl+Sを押してください。画像フォルダには書き込み権限が必要です。",
          "代替案：ブラシで少し塗って分類器を教えたい場合は[ilastik](/ja/power-local-llm/ilastik-review)をご覧ください。"
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "Cellposeとは",
        content: [
          "**Cellposeは、Pythonで書かれたGUI付きのセグメンテーションアルゴリズムです。** 汎用モデルのCellpose-SAMは、学習なしでも多様な画像に対応することを目指し、自分のデータで追加学習もできます。",
          "作者は手法を[Cellpose-SAMのプレプリント](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1)で説明しています。そこに書かれた結果は作者自身の主張です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**公式の導入方法は、ターミナルからPythonパッケージをインストールする方法です。**"
        ],
        columns: [
          "手順",
          "方法"
        ],
        rows: [
          {
            "手順": "GUI付きでインストール",
            "方法": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            "手順": "GUIなしでインストール",
            "方法": "`python -m pip install cellpose`"
          },
          {
            "手順": "GUIを起動",
            "方法": "`python -m cellpose`"
          },
          {
            "手順": "公式サイト",
            "方法": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            "手順": "ドキュメント",
            "方法": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            "手順": "ソースコード",
            "方法": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            "手順": "プライバシーポリシー",
            "方法": "cellpose.orgでは見つかりません"
          }
        ],
        note: "バージョン[4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3)には、隣り合う細胞の勾配が混ざる問題の修正と3D正規化の変更が記載されています。READMEはPython 3.12の専用conda環境を勧めています。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作環境",
        content: [
          "**一般的なコンピュータで動き、対応GPUがあれば大きな処理が速くなります。**"
        ],
        columns: [
          "項目",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "項目": "Python",
            "ドキュメントの記載": "3.8以上、推奨は3.12"
          },
          {
            "項目": "メモリ",
            "ドキュメントの記載": "8 GB以上、大きな画像や3Dは16〜32 GB"
          },
          {
            "項目": "NVIDIA GPU",
            "ドキュメントの記載": "任意、CUDAを使用"
          },
          {
            "項目": "Apple Silicon",
            "ドキュメントの記載": "MPSで高速化"
          },
          {
            "項目": "AMD GPU",
            "ドキュメントの記載": "ROCmはLinuxのみ、Windows非対応"
          }
        ],
        note: "プロジェクトはNVIDIA製GPU向けの[処理時間とメモリの図](https://cellpose.readthedocs.io/en/latest/benchmark.html)を公開しています。"
      },
      setup: {
        id: "setup",
        title: "Cellposeの導入手順",
        content: [
          "**順番はREADMEに沿っています。ターミナルを使います。**"
        ],
        numberedItems: [
          "専用の環境を作ります。例：`conda create --name cellpose python=3.12`、続けて`conda activate cellpose`。",
          "GUI付きで導入します：`python -m pip install \"cellpose[gui]\"`。",
          "WindowsでNVIDIAを使う場合は、ドライバーを確認しCUDA版のPyTorchを入れます。",
          "`python -m cellpose`でGUIを起動します。初回はモデルの重みがダウンロードされます。",
          ".tif、.png、.jpgの画像を画面にドラッグして分割を実行します。",
          "CellposeDINOモデルを使う場合のみ、MetaのDINOv3パッケージも入れます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**ドキュメントが説明する機能です。**"
        ],
        items: [
          "**学習済みモデル。** Cellpose-SAM（cpsam_v2と旧cpsam）と、新しいCellposeDINOモデル。",
          "**DINO系は追加パッケージが必要。** MetaのDINOv3が必要で、Meta独自の[DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md)が適用されます。",
          "**修正して再学習。** マスクを描くか削除してから追加学習します。学習は組み込みのcpsamから始めるようドキュメントは案内しています。",
          "**3D。** 3方向の断面を処理し、立体のマスクにまとめます。",
          "**自動化。** コマンドライン、ノートブック、大規模データ向けツールがあり、マスクはPNGやImageJの領域として保存できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**マスクを手で修正。**右クリックしてなぞると輪郭を描け、Ctrl+クリックで削除できます（[GUIドキュメント](https://cellpose.readthedocs.io/en/latest/gui.html)）。",
          "**3Dスタック。**`python -m cellpose --Zstack`で開きます。",
          "**一括処理。**コマンドラインとPython APIで画像フォルダを画面なしで処理できます。",
          "**自分のデータ。**いくつかマスクを直してから、cpsamモデルを起点に追加学習します。"
        ]
      },
      license: {
        id: "license",
        title: "ライセンスと学習データ",
        content: [
          "**コードは[BSD-3-Clauseライセンス](https://github.com/MouseLand/cellpose/blob/main/LICENSE)で、Hugging Faceのモデルページにも同じ表示があります。** 一方、[README](https://github.com/MouseLand/cellpose#readme)は、すべてのCellposeモデルがCC-BY-NCのデータで学習され、Cellposeの注釈付きデータセットもCC-BY-NCだと記しています。",
          "[2026年12月10日の未解決Issue](https://github.com/MouseLand/cellpose/issues/1510)は、追加学習したモデルを商用利用できるかを尋ねています。メンテナーは12月21日、Howard Hughes Medical Instituteの知財チームがREADMEに載せる声明を準備していると回答しました。2027年1月1日の時点では掲載されていません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはプロジェクトの公開情報の要約で、法的助言ではありません。商用で使う場合は権利者か弁護士に確認してください。"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ローカルにインストールすれば、セグメンテーションは手元のコンピュータで行われます。** バージョン4.3のソースは、モデルの重みをhuggingface.coから取得し、GUIはロゴとヘルプ画像がない場合にcellpose.orgから取得します。",
          "[cellpose.org](https://www.cellpose.org)のアップロード欄と[Hugging Faceのデモ](https://huggingface.co/spaces/mouseland/cellpose)は異なり、画像はサーバーに送られます。デモのまとめて処理には無料アカウントが必要です。cellpose.orgのサイトはGoogle Analyticsも読み込みます。"
        ],
        callouts: [
          {
            type: "note",
            text: "パッケージのソース内を検索したところテレメトリ用ライブラリは見当たりませんでした。これはソースの確認であり、通信の監視ではありません。患者画像や機密画像はWebデモに送らないでください。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**古い実行ファイルを入れる。**Windows版とMac版の配布ファイルはCellpose 1.0で、GPUに対応しません。",
          "**環境を有効化し忘れる。**起動前に`conda activate cellpose`を実行します。",
          "**固まった画面を異常と思う。**計算中のGUIは操作を受け付けません。",
          "**細胞が大きすぎる画像。**READMEは、細胞が100ピクセル未満になるよう縮小するよう勧めています。",
          "**保存し忘れる。**Ctrl+Sで保存します。モデル実行後の自動保存はありません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**生命科学の研究室**で、モデルを一から作らずに細胞や核のマスクが必要な方。",
          "**Pythonユーザー**で、セグメンテーションを自分の処理に組み込みたい方。",
          "**不向きな場合**は、一度の実行で複数の細胞種を分けたい場合（[FAQ](https://cellpose.readthedocs.io/en/latest/faq.html)では未対応）や、Pythonを避けたい場合です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[ilastik](/ja/power-local-llm/ilastik-review)",
            "対応OS": "Mac、Windows、Linux",
            "ライセンス": "GPL-2.0-or-later",
            "主な違い": "ブラシの塗りから学習、配布パッケージあり"
          },
          {
            "アプリ": "[Labelme](/ja/power-local-llm/labelme-review)",
            "対応OS": "Mac、Windows、Linux",
            "ライセンス": "GPL-3.0、有料版あり",
            "主な違い": "学習データ作成用のデスクトップ注釈"
          },
          {
            "アプリ": "[CVAT](/ja/power-local-llm/cvat-review)",
            "対応OS": "自前サーバー",
            "ライセンス": "MIT（本体）",
            "主な違い": "画像・動画のチーム注釈"
          }
        ],
        note: "最新のライセンス条件と有料版は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "GPUは必要ですか？",
            a: "いいえ。CPUでも動きますが、大量の画像や学習ではGPUがドキュメントで推奨されています。"
          },
          {
            q: "実行中にウィンドウが固まるのはなぜですか？",
            a: "プロジェクトのFAQによると、計算中はGUIが操作を受け付けず、大きな画像は時間がかかります。"
          },
          {
            q: "インターネットなしで使えますか？",
            a: "モデルを手元に保存すれば、そのフォルダを指定できるとドキュメントにあります。"
          },
          {
            q: "どう引用しますか？",
            a: "READMEは、Cellpose-SAMの利用者にPachitariu、Rariden、Stringerの2025年のプレプリントの引用を求めています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Cellposeは、手元の環境で細胞を分割できる無料の選択肢で、更新が続いており、修正用のGUIもあります。Pythonに慣れた研究者に向いています。企業は予告されたライセンス声明を待つか問い合わせ、Macの利用者は早めに自分の画像で試してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHubリポジトリ](https://github.com/MouseLand/cellpose)：README、ライセンス、リリース、ソース（2026年12月25日確認）。",
          "[ドキュメント](https://cellpose.readthedocs.io)：インストール、GUI、モデル、FAQ。",
          "[cellpose.org](https://www.cellpose.org)：Webアップロードと各リンク。",
          "[Hugging Faceのモデルファイル](https://huggingface.co/mouseland/cellpose-sam/tree/main)。",
          "商用利用の[Issue 1510](https://github.com/MouseLand/cellpose/issues/1510)とMacのGPUエラーの[Issue 1468](https://github.com/MouseLand/cellpose/issues/1468)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ilastikレビュー](/ja/power-local-llm/ilastik-review)：対話型の画像セグメンテーション。",
          "[Labelmeレビュー](/ja/power-local-llm/labelme-review)：デスクトップの画像注釈。",
          "[CVATレビュー](/ja/power-local-llm/cvat-review)：自前サーバーでのチーム注釈。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose 评测：无需先训练即可分割细胞",
    seoTitle: "Cellpose 评测：无需先训练即可分割细胞",
    intro: "[Cellpose](https://www.cellpose.org) 是一款免费软件，用于在显微图像中识别并勾画细胞和细胞核。作者为 Marius Pachitariu 和 Carsen Stringer，版权归 Howard Hughes Medical Institute 所有。本评测依据 2026年12月25日和 2027年1月1日查阅的官方仓库、文档和网站",
    metaDescription: "Cellpose 评测：用现成模型分割细胞与细胞核的免费软件，支持图形界面和 Python。代码与训练数据许可、内存需求与安装步骤。",
    twitterDescription: "用现成模型做免费细胞分割。安装、硬件要求，以及代码与训练数据许可的说明。",
    audience: "想在本机做细胞分割、需要了解许可状况和硬件要求的研究人员、学生和成像平台。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cellpose 评测",
    targetKeywords: [
      "cellpose 评测",
      "cellpose 许可证",
      "cellpose 商用",
      "cellpose 安装",
      "cellpose 图形界面",
      "cellpose 系统要求",
      "cellpose 替代"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellpose 用现成的 Cellpose-SAM 模型识别细胞和细胞核，作者称其设计目标是在自行训练之前就适用于多种图像。** **用于商业工作前，请先查看训练数据的条款：代码许可证并不能解决这个问题。**",
    quickAnswerTop: {
      zh: {
        question: "Cellpose 可以商用吗？",
        answer: "项目尚未给出完整答复。代码采用 BSD-3-Clause 许可，但 README 写明所有 Cellpose 模型都用 CC-BY-NC（非商用）数据训练。",
        bullets: [
          "一位维护者于 2026年12月21日表示，研究所的知识产权团队正在准备声明。",
          "当前版本 4.3，2026年12月22日发布，也是项目最近一次更新。",
          "安装需要 Python 和终端。"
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
        label: "Cellpose 是什么",
        anchor: "what-is-cellpose"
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
        label: "如何安装 Cellpose",
        anchor: "setup"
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
        label: "许可证与训练数据",
        anchor: "license"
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
        label: "适合谁",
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
            text: "Cellpose 是一款深度学习工具，为图像中的每个细胞或细胞核画出掩膜。"
          },
          {
            type: "plain-terms",
            text: "把图像拖进窗口，运行训练好的模型，再修正画错的轮廓。"
          }
        ],
        items: [
          "用途：细胞和细胞核的 2D、3D 分割，以及用自己的图像微调。",
          "默认模型：cpsam_v2，属于 Cellpose-SAM 系列。",
          "平台：Windows、macOS、Linux。",
          "价格：免费。",
          "面向显微及类似图像，并非用来与语言模型聊天。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2026年12月25日查阅的官方仓库、文档和网站。PromptQuorum 未安装、运行或测量过 Cellpose，因此不评价精度和速度。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Cellpose 之前",
        content: "**请先确认许可状况、电脑配置以及图像会发往哪里。**",
        items: [
          "许可：企业用户在基于这些模型开发前，请阅读[许可证与训练数据](#license)。",
          "现成程序：README 提到的 Windows 和 Mac 下载版属于旧版 Cellpose 1.0，只面向 Intel 处理器，不支持 GPU。",
          "首次运行：会下载模型权重，按 [Hugging Face 文件列表](https://huggingface.co/mouseland/cellpose-sam/tree/main)，默认模型约 1.2 GB。",
          "Mac：[安装文档](https://cellpose.readthedocs.io/en/latest/installation.html)称其测试不如 Windows 10 和 Ubuntu 18.04 充分。一个[未关闭的 issue](https://github.com/MouseLand/cellpose/issues/1468) 报告在 Intel iMac 上 Mac GPU 后端出错；这是用户报告。",
          "保存：模型运行后界面不会自动保存，请按 Ctrl+S。图像所在文件夹需要有写入权限。",
          "替代方案：如果更想用几笔画笔标注来训练分类器，请看 [ilastik](/zh/power-local-llm/ilastik-review)。"
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "Cellpose 是什么",
        content: [
          "**Cellpose 是用 Python 编写、带图形界面的分割算法。** 通用模型 Cellpose-SAM 旨在无需训练即可处理多种图像，也可以用自己的数据微调。",
          "作者在 [Cellpose-SAM 预印本](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1)中介绍了方法，其中的结果是作者自己的说法。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**官方文档给出的方式是在终端中安装 Python 包。**"
        ],
        columns: [
          "步骤",
          "方法"
        ],
        rows: [
          {
            "步骤": "安装（含界面）",
            "方法": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            "步骤": "安装（不含界面）",
            "方法": "`python -m pip install cellpose`"
          },
          {
            "步骤": "启动界面",
            "方法": "`python -m cellpose`"
          },
          {
            "步骤": "网站",
            "方法": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            "步骤": "文档",
            "方法": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            "步骤": "源代码",
            "方法": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            "步骤": "隐私政策",
            "方法": "cellpose.org 上未找到"
          }
        ],
        note: "[4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) 版列出了相邻细胞梯度串扰的修复和 3D 归一化的改动。README 建议使用 Python 3.12 的独立 conda 环境。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**普通电脑即可运行，受支持的 GPU 能加快大型任务。**"
        ],
        columns: [
          "项目",
          "文档说明"
        ],
        rows: [
          {
            "项目": "Python",
            "文档说明": "3.8 及以上，推荐 3.12"
          },
          {
            "项目": "内存",
            "文档说明": "至少 8 GB；大图或 3D 需 16 至 32 GB"
          },
          {
            "项目": "NVIDIA GPU",
            "文档说明": "可选，使用 CUDA"
          },
          {
            "项目": "Apple Silicon",
            "文档说明": "通过 MPS 加速"
          },
          {
            "项目": "AMD GPU",
            "文档说明": "ROCm 仅限 Linux，不支持 Windows"
          }
        ],
        note: "项目公布了 NVIDIA 显卡的[耗时与内存图表](https://cellpose.readthedocs.io/en/latest/benchmark.html)。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Cellpose",
        content: [
          "**步骤依据 README，需要使用终端。**"
        ],
        numberedItems: [
          "创建独立环境，例如 `conda create --name cellpose python=3.12`，然后 `conda activate cellpose`。",
          "安装带界面的版本：`python -m pip install \"cellpose[gui]\"`。",
          "Windows 上使用 NVIDIA 显卡时，检查驱动并安装 CUDA 版 PyTorch。",
          "用 `python -m cellpose` 启动界面，首次运行会下载模型权重。",
          "把 .tif、.png 或 .jpg 图像拖进窗口并运行分割。",
          "只有使用 CellposeDINO 模型时，才需另装 Meta 的 DINOv3 包。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下是文档中描述的功能。**"
        ],
        items: [
          "**现成模型。** Cellpose-SAM（cpsam_v2 与早期的 cpsam）以及较新的 CellposeDINO 模型。",
          "**DINO 模型需要额外的包。** 需要 Meta 的 DINOv3，适用 Meta 自己的 [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md)。",
          "**修正并再训练。** 绘制或删除掩膜后微调；文档要求从内置的 cpsam 模型开始训练。",
          "**3D。** 在三个方向上处理切片，再合成体积掩膜。",
          "**自动化。** 提供命令行、笔记本和超大数据工具；掩膜可存为 PNG 或 ImageJ 区域。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**手动修正掩膜。**右键并移动鼠标描绘轮廓，Ctrl 单击删除（见[界面文档](https://cellpose.readthedocs.io/en/latest/gui.html)）。",
          "**3D 堆栈。**用 `python -m cellpose --Zstack` 打开窗口。",
          "**批量处理。**命令行和 Python API 可在无界面下处理整个图像文件夹。",
          "**自有数据。**修正部分掩膜后，以 cpsam 模型为起点微调。"
        ]
      },
      license: {
        id: "license",
        title: "许可证与训练数据",
        content: [
          "**代码采用 [BSD-3-Clause 许可证](https://github.com/MouseLand/cellpose/blob/main/LICENSE)，Hugging Face 模型页也标注相同许可。** [README](https://github.com/MouseLand/cellpose#readme) 另外说明，所有 Cellpose 模型都用 CC-BY-NC 许可的数据训练，Cellpose 标注数据集同样为 CC-BY-NC。",
          "一个 [2026年12月10日提出、尚未关闭的 issue](https://github.com/MouseLand/cellpose/issues/1510) 询问微调后的模型能否商用。维护者于 12月21日回复称，Howard Hughes Medical Institute 的知识产权团队正在起草声明，将加入 README。到 2027年1月1日尚未出现。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是对项目公开内容的概述，不构成法律意见。商业使用请向权利人或律师确认。"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**本地安装后，分割在你的电脑上完成。** 4.3 版源码从 huggingface.co 下载模型权重，界面在缺少徽标和帮助图片时从 cellpose.org 获取。",
          "[cellpose.org](https://www.cellpose.org) 的上传框和 [Hugging Face 演示](https://huggingface.co/spaces/mouseland/cellpose)则不同：图像会发送到服务器。演示的批量处理需要免费账户。cellpose.org 网站还会加载 Google Analytics。"
        ],
        callouts: [
          {
            type: "note",
            text: "在包的源码中未搜到遥测库。这是阅读源码的结果，并非监测网络流量。请勿把患者或机密图像传到网页演示。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**下载旧版可执行文件。**Windows 和 Mac 文件属于 Cellpose 1.0，不支持 GPU。",
          "**忘记激活环境。**启动前运行 `conda activate cellpose`。",
          "**把无响应的窗口当成崩溃。**计算期间界面不接受操作。",
          "**图像中细胞过大。**README 建议缩放到细胞直径小于 100 像素。",
          "**不保存。**按 Ctrl+S；模型运行后不会自动保存。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "需要细胞或细胞核掩膜、又不想从零训练模型的**生命科学实验室**。",
          "希望把分割接入自有流程的 **Python 用户**。",
          "**不太适合**：需要一次运行区分多种细胞类型（[FAQ](https://cellpose.readthedocs.io/en/latest/faq.html) 称未内置），或不想接触 Python。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[ilastik](/zh/power-local-llm/ilastik-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "GPL-2.0-or-later",
            "主要区别": "从画笔标注学习，有现成安装包"
          },
          {
            "应用": "[Labelme](/zh/power-local-llm/labelme-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "GPL-3.0，另有付费版",
            "主要区别": "桌面标注，制作训练数据"
          },
          {
            "应用": "[CVAT](/zh/power-local-llm/cvat-review)",
            "平台": "自托管服务器",
            "许可证": "MIT（核心）",
            "主要区别": "图像与视频的团队标注"
          }
        ],
        note: "最新许可条款和付费版本请查看各项目页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要 GPU 吗？",
            a: "不需要。处理器即可运行，但文档建议处理大量图像或训练时使用 GPU。"
          },
          {
            q: "运行时窗口为什么卡住？",
            a: "项目 FAQ 称计算期间界面无法接收操作，大图可能耗时很长。"
          },
          {
            q: "能离线使用吗？",
            a: "模型保存在本地后，文档说明可将 Cellpose 指向该文件夹。"
          },
          {
            q: "如何引用？",
            a: "README 要求 Cellpose-SAM 用户引用 Pachitariu、Rariden 和 Stringer 2025 年的预印本。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Cellpose 是一个持续更新的免费选择，可在自己的硬件上分割细胞，并有图形界面用于修正。最适合熟悉 Python 的学术用户。企业应等待或询问已预告的许可声明，Mac 用户应尽早用自己的图像试运行。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub 仓库](https://github.com/MouseLand/cellpose)：README、许可证、版本与源码，2026年12月25日查阅。",
          "[文档](https://cellpose.readthedocs.io)：安装、界面、模型与 FAQ。",
          "[cellpose.org](https://www.cellpose.org)：网页上传与链接。",
          "[Hugging Face 模型文件](https://huggingface.co/mouseland/cellpose-sam/tree/main)。",
          "关于商用的 [issue 1510](https://github.com/MouseLand/cellpose/issues/1510) 与关于 Mac GPU 错误的 [issue 1468](https://github.com/MouseLand/cellpose/issues/1468)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[ilastik 评测](/zh/power-local-llm/ilastik-review)：交互式图像分割。",
          "[Labelme 评测](/zh/power-local-llm/labelme-review)：桌面图像标注。",
          "[CVAT 评测](/zh/power-local-llm/cvat-review)：自托管团队标注。",
          "[本地 LLM 软件目录](/zh/directory)：完整的本地 AI 工具清单。"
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
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Cellpose: تقسيم الخلايا دون تدريب مسبق",
    seoTitle: "مراجعة Cellpose: تقسيم الخلايا دون تدريب مسبق",
    intro: "[Cellpose](https://www.cellpose.org) برنامج مجاني يعثر على الخلايا والأنوية في صور المجهر ويرسم حدودها. مؤلفاه Marius Pachitariu وCarsen Stringer، وحقوق النشر لمعهد Howard Hughes Medical Institute. تستند هذه المراجعة إلى المستودع الرسمي والوثائق والموقع كما قُرئت في 25 ديسمبر 2026 و1 يناير 2027.",
    metaDescription: "مراجعة Cellpose: تقسيم مجاني للخلايا والأنوية بنموذج جاهز مع واجهة رسومية وPython. رخصة الكود وبيانات التدريب ومتطلبات الذاكرة وخطوات التثبيت.",
    twitterDescription: "تقسيم مجاني للخلايا بنموذج مدرب مسبقًا. التثبيت والعتاد وما تقوله رخصتا الكود وبيانات التدريب.",
    audience: "الباحثون والطلاب ومراكز التصوير الذين يريدون تقسيم الخلايا على أجهزتهم ويحتاجون إلى معرفة وضع الترخيص والمتطلبات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Cellpose",
    targetKeywords: [
      "مراجعة cellpose",
      "رخصة cellpose",
      "استخدام cellpose التجاري",
      "تثبيت cellpose",
      "واجهة cellpose",
      "متطلبات cellpose",
      "بديل cellpose"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**يحدد Cellpose الخلايا والأنوية بنموذجه المدرب مسبقًا Cellpose-SAM، الذي صممه مؤلفوه ليعمل على أنواع كثيرة من الصور قبل أن تدرّب أي شيء.** **قبل الاستخدام التجاري اقرأ شروط بيانات التدريب، فرخصة الكود لا تحسم هذه المسألة.**",
    quickAnswerTop: {
      ar: {
        question: "هل يمكنني استخدام Cellpose تجاريًا؟",
        answer: "لم يجب المشروع بعد إجابة كاملة. الكود برخصة BSD-3-Clause، لكن ملف README يذكر أن جميع نماذج Cellpose مدربة على بيانات CC-BY-NC (غير تجارية).",
        bullets: [
          "كتب أحد القائمين على المشروع في 21 ديسمبر 2026 أن فريق الملكية الفكرية في المعهد يعد بيانًا.",
          "الإصدار الحالي 4.3 بتاريخ 22 ديسمبر 2026، وهو آخر تحديث للمشروع.",
          "يتطلب التثبيت Python وطرفية أوامر."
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
        label: "ما هو Cellpose؟",
        anchor: "what-is-cellpose"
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
        label: "طريقة إعداد Cellpose",
        anchor: "setup"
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
        label: "الترخيص وبيانات التدريب",
        anchor: "license"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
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
            text: "Cellpose أداة تعلم عميق ترسم قناعًا حول كل خلية أو نواة في الصورة."
          },
          {
            type: "plain-terms",
            text: "تسحب صورة إلى النافذة وتشغل نموذجًا مدربًا ثم تصحح الحدود الخاطئة."
          }
        ],
        items: [
          "المهمة: تقسيم الخلايا والأنوية في 2D و3D، مع ضبط دقيق على صورك.",
          "النموذج الافتراضي: cpsam_v2 من عائلة Cellpose-SAM.",
          "المنصات: Windows وmacOS وLinux.",
          "السعر: مجاني.",
          "مصمم لصور المجهر وما يشبهها، وليس للدردشة مع نموذج لغوي."
        ],
        callouts: [
          {
            type: "note",
            text: "يستند هذا إلى المستودع الرسمي والوثائق والمواقع كما قُرئت في 25 ديسمبر 2026. لم يثبت PromptQuorum برنامج Cellpose ولم يشغله ولم يقسه، ولذلك لا يقيّم الدقة أو السرعة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Cellpose",
        content: "**تحقق من وضع الترخيص ومن جهازك ومن الوجهة التي تذهب إليها صورك.**",
        items: [
          "الترخيص: على من يعمل في شركة قراءة [الترخيص وبيانات التدريب](#license) قبل البناء على النماذج.",
          "البرامج الجاهزة: تنزيلات Windows وMac المذكورة في README تخص الإصدار القديم Cellpose 1.0، وتعمل على معالجات Intel ولا تستخدم GPU.",
          "التشغيل الأول: تُنزَّل أوزان النموذج، نحو 1.2 GB للنموذج الافتراضي وفق [قائمة الملفات على Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "Mac: تقول [وثائق التثبيت](https://cellpose.readthedocs.io/en/latest/installation.html) إنه أقل اختبارًا من Windows 10 وUbuntu 18.04. وتوجد [مشكلة مفتوحة](https://github.com/MouseLand/cellpose/issues/1468) تبلغ عن خطأ في واجهة GPU على جهاز iMac بمعالج Intel؛ وهو بلاغ من مستخدم.",
          "الحفظ: لا تحفظ الواجهة تلقائيًا بعد تشغيل النموذج، فاضغط Ctrl+S. ويجب أن يكون مجلد الصور قابلًا للكتابة.",
          "بديل: إن كنت تفضل تعليم مصنف ببضع ضربات فرشاة، فانظر [ilastik](/ar/power-local-llm/ilastik-review)."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "ما هو Cellpose؟",
        content: [
          "**Cellpose خوارزمية تقسيم مكتوبة بلغة Python ومزودة بواجهة رسومية.** ويهدف النموذج العام Cellpose-SAM إلى العمل مع أنواع كثيرة من الصور دون تدريب، ويمكن ضبطه على بياناتك.",
          "يشرح المؤلفون الطريقة في [ورقة أولية عن Cellpose-SAM](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1)، والنتائج الواردة فيها هي ادعاءاتهم."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**الطريقة الموثقة هي تثبيت حزمة Python من الطرفية.**"
        ],
        columns: [
          "الخطوة",
          "الطريقة"
        ],
        rows: [
          {
            "الخطوة": "التثبيت مع الواجهة",
            "الطريقة": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            "الخطوة": "التثبيت دون واجهة",
            "الطريقة": "`python -m pip install cellpose`"
          },
          {
            "الخطوة": "تشغيل الواجهة",
            "الطريقة": "`python -m cellpose`"
          },
          {
            "الخطوة": "الموقع",
            "الطريقة": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            "الخطوة": "الوثائق",
            "الطريقة": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            "الخطوة": "الكود المصدري",
            "الطريقة": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            "الخطوة": "سياسة الخصوصية",
            "الطريقة": "لم نجدها على cellpose.org"
          }
        ],
        note: "يذكر الإصدار [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3) إصلاح اختلاط التدرجات بين الخلايا المتجاورة وتغييرات في تطبيع 3D. ويوصي README ببيئة conda منفصلة بإصدار Python 3.12."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يكفي جهاز عادي، وتسرّع GPU المدعومة المهام الكبيرة.**"
        ],
        columns: [
          "البند",
          "ما تقوله الوثائق"
        ],
        rows: [
          {
            "البند": "Python",
            "ما تقوله الوثائق": "3.8 أو أحدث، ويوصى بـ 3.12"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله الوثائق": "8 GB على الأقل، و16 إلى 32 GB للصور الكبيرة أو 3D"
          },
          {
            "البند": "GPU من NVIDIA",
            "ما تقوله الوثائق": "اختيارية عبر CUDA"
          },
          {
            "البند": "Apple Silicon",
            "ما تقوله الوثائق": "تسريع عبر MPS"
          },
          {
            "البند": "GPU من AMD",
            "ما تقوله الوثائق": "ROCm على Linux فقط دون Windows"
          }
        ],
        note: "ينشر المشروع [رسومًا للزمن والذاكرة](https://cellpose.readthedocs.io/en/latest/benchmark.html) لبطاقات NVIDIA."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Cellpose",
        content: [
          "**يتبع الترتيب ملف README، ويتم عبر الطرفية.**"
        ],
        numberedItems: [
          "أنشئ بيئة مستقلة، مثل `conda create --name cellpose python=3.12` ثم `conda activate cellpose`.",
          "ثبّت النسخة ذات الواجهة: `python -m pip install \"cellpose[gui]\"`.",
          "مع NVIDIA على Windows: تحقق من برنامج التشغيل وثبّت إصدار CUDA من PyTorch.",
          "شغّل الواجهة بالأمر `python -m cellpose`؛ ويُنزّل التشغيل الأول أوزان النموذج.",
          "اسحب صورة .tif أو .png أو .jpg إلى النافذة وشغّل التقسيم.",
          "لنماذج CellposeDINO فقط، ثبّت أيضًا حزمة DINOv3 من Meta."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذا ما تصفه الوثائق.**"
        ],
        items: [
          "**نماذج جاهزة.** Cellpose-SAM (النموذج cpsam_v2 والأقدم cpsam) ونماذج CellposeDINO الأحدث.",
          "**نماذج DINO تحتاج حزمة إضافية.** تتطلب DINOv3 من Meta، وتخضع لرخصة Meta الخاصة [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md).",
          "**التصحيح وإعادة التدريب.** ارسم الأقنعة أو احذفها ثم اضبط النموذج؛ وتقول الوثائق إن التدريب يبدأ من النموذج المدمج cpsam.",
          "**3D.** تُعالج المقاطع في ثلاثة اتجاهات وتُدمج في أقنعة حجمية.",
          "**الأتمتة.** سطر الأوامر ودفاتر العمل وأدوات للبيانات الضخمة، ويمكن حفظ الأقنعة بصيغة PNG أو مناطق ImageJ."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**تصحيح الأقنعة يدويًا.** انقر بالزر الأيمن وحرّك المؤشر لرسم الحدود، وCtrl مع النقر للحذف، بحسب [وثائق الواجهة](https://cellpose.readthedocs.io/en/latest/gui.html).",
          "**مكدسات 3D.** افتح النافذة بالأمر `python -m cellpose --Zstack`.",
          "**المعالجة على دفعات.** يعالج سطر الأوامر وواجهة Python مجلدات الصور دون نافذة.",
          "**بياناتك.** صحّح بعض الأقنعة ثم اضبط النموذج بدءًا من cpsam."
        ]
      },
      license: {
        id: "license",
        title: "الترخيص وبيانات التدريب",
        content: [
          "**الكود برخصة [BSD-3-Clause](https://github.com/MouseLand/cellpose/blob/main/LICENSE)، وصفحة النموذج على Hugging Face تحمل الوسم نفسه.** ويضيف [README](https://github.com/MouseLand/cellpose#readme) أن جميع نماذج Cellpose مدربة على بيانات مرخصة بـ CC-BY-NC، وأن مجموعة بيانات Cellpose الموسومة هي أيضًا CC-BY-NC.",
          "تسأل [مشكلة مفتوحة بتاريخ 10 ديسمبر 2026](https://github.com/MouseLand/cellpose/issues/1510) عن إمكان استخدام النماذج المضبوطة تجاريًا. وردّ أحد القائمين على المشروع في 21 ديسمبر 2026 بأن فريق الملكية الفكرية في Howard Hughes Medical Institute يعمل على بيان يُضاف إلى README. ولم يكن موجودًا في 1 يناير 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا ملخص لما ينشره المشروع وليس استشارة قانونية. إن كان استخدامك تجاريًا فاسأل صاحب الحقوق أو محاميًا."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**عند التثبيت المحلي يجري التقسيم على جهازك.** يُنزّل كود الإصدار 4.3 أوزان النماذج من huggingface.co، وتجلب الواجهة شعارًا وصورة مساعدة من cellpose.org إن لم تكن موجودة.",
          "أما مربع الرفع في [cellpose.org](https://www.cellpose.org) و[العرض التجريبي على Hugging Face](https://huggingface.co/spaces/mouseland/cellpose) فمختلفان: تُرسل صورتك إلى خادم. ويطلب العرض حسابًا مجانيًا للمعالجة الدفعية. كما يحمّل موقع cellpose.org خدمة Google Analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يُظهر البحث في كود الحزمة أي مكتبة للقياس عن بُعد؛ وهذا من قراءة الكود لا من مراقبة حركة الشبكة. لا ترسل صور المرضى أو الصور السرية إلى العروض على الويب."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تنزيل الملفات التنفيذية القديمة.** ملفا Windows وMac يخصان Cellpose 1.0 ولا يدعمان GPU.",
          "**نسيان تفعيل البيئة.** نفّذ `conda activate cellpose` قبل التشغيل.",
          "**اعتبار النافذة المتجمدة عطلًا.** لا تقبل الواجهة إدخالًا أثناء الحساب.",
          "**خلايا كبيرة جدًا.** يقترح README تغيير الحجم بحيث تقل الخلية عن 100 بكسل.",
          "**عدم الحفظ.** اضغط Ctrl+S؛ لا يوجد حفظ تلقائي بعد تشغيل النموذج."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مختبرات علوم الحياة** التي تحتاج أقنعة خلايا أو أنوية دون بناء نموذج من الصفر.",
          "**مستخدمو Python** الذين يريدون إدماج التقسيم في مسارات عملهم.",
          "**أقل ملاءمة** إن أردت فرز عدة أنواع من الخلايا في تشغيل واحد (تقول [الأسئلة الشائعة](https://cellpose.readthedocs.io/en/latest/faq.html) إن ذلك غير مدمج) أو أردت تجنب Python."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[ilastik](/ar/power-local-llm/ilastik-review)",
            "المنصات": "Mac وWindows وLinux",
            "الرخصة": "GPL-2.0-or-later",
            "الفرق الأساسي": "يتعلم من ضربات الفرشاة؛ حزم جاهزة"
          },
          {
            "التطبيق": "[Labelme](/ar/power-local-llm/labelme-review)",
            "المنصات": "Mac وWindows وLinux",
            "الرخصة": "GPL-3.0؛ تطبيق مدفوع",
            "الفرق الأساسي": "وسم على سطح المكتب لبياناتك"
          },
          {
            "التطبيق": "[CVAT](/ar/power-local-llm/cvat-review)",
            "المنصات": "خادم مستضاف ذاتيًا",
            "الرخصة": "MIT (النواة)",
            "الفرق الأساسي": "وسم جماعي للصور والفيديو"
          }
        ],
        note: "تحقق من شروط الترخيص والإصدارات المدفوعة في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى GPU؟",
            a: "لا. يعمل على المعالج، لكن الوثائق توصي بـ GPU عند معالجة صور كثيرة أو التدريب."
          },
          {
            q: "لماذا تتجمد النافذة أثناء التشغيل؟",
            a: "تقول الأسئلة الشائعة للمشروع إن الواجهة لا تقبل أوامر أثناء الحساب، وقد تستغرق الصور الكبيرة وقتًا طويلًا."
          },
          {
            q: "هل يعمل دون إنترنت؟",
            a: "بعد تخزين النماذج محليًا تتيح الوثائق توجيه Cellpose إلى ذلك المجلد."
          },
          {
            q: "كيف أستشهد به؟",
            a: "يطلب README من مستخدمي Cellpose-SAM الاستشهاد بالورقة الأولية لـ Pachitariu وRariden وStringer لعام 2025."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Cellpose خيار مجاني يُحدَّث بنشاط لتقسيم الخلايا على عتادك، مع واجهة رسومية للتصحيح. يناسب خصوصًا المستخدمين الأكاديميين المتمكنين من Python. وعلى الشركات انتظار بيان الترخيص المعلن أو الاستفسار عنه، وعلى مستخدمي Mac التجربة مبكرًا على صورهم."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع GitHub](https://github.com/MouseLand/cellpose): README والرخصة والإصدارات والكود، قُرئت في 25 ديسمبر 2026.",
          "[الوثائق](https://cellpose.readthedocs.io): التثبيت والواجهة والنماذج والأسئلة الشائعة.",
          "[cellpose.org](https://www.cellpose.org): الرفع عبر الويب والروابط.",
          "[ملفات النماذج على Hugging Face](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "[المشكلة 1510](https://github.com/MouseLand/cellpose/issues/1510) حول الاستخدام التجاري و[المشكلة 1468](https://github.com/MouseLand/cellpose/issues/1468) حول خطأ GPU على Mac."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة ilastik](/ar/power-local-llm/ilastik-review): تقسيم تفاعلي للصور.",
          "[مراجعة Labelme](/ar/power-local-llm/labelme-review): وسم الصور على سطح المكتب.",
          "[مراجعة CVAT](/ar/power-local-llm/cvat-review): وسم جماعي مستضاف ذاتيًا.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Productivity & Knowledge Tools",
    title: "Cellpose 리뷰: 사전 학습 없이 세포 분할",
    seoTitle: "Cellpose 리뷰: 사전 학습 없이 세포 분할",
    intro: "[Cellpose](https://www.cellpose.org)는 현미경 이미지에서 세포와 핵을 찾아 윤곽을 그리는 무료 소프트웨어입니다. 저자는 Marius Pachitariu와 Carsen Stringer이며 저작권은 Howard Hughes Medical Institute에 있습니다. 이 리뷰는 2026년 12월 25일과 2027년 1월 1일에 확인한 공식 저장소, 문서, 웹사이트를 근거로 합니다.",
    metaDescription: "Cellpose 리뷰: 학습된 모델로 세포와 핵을 분할하는 무료 프로그램. GUI와 Python 지원, 코드·학습 데이터 라이선스, RAM, 설치 방법.",
    twitterDescription: "학습된 모델로 쓰는 무료 세포 분할. 설치, 하드웨어, 코드와 학습 데이터 라이선스를 정리했습니다.",
    audience: "내 컴퓨터에서 세포를 분할하려 하며 라이선스 상황과 요구 사양을 알아야 하는 연구자, 학생, 이미징 센터.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Cellpose 리뷰",
    targetKeywords: [
      "cellpose 리뷰",
      "cellpose 라이선스",
      "cellpose 상업적 이용",
      "cellpose 설치",
      "cellpose GUI",
      "cellpose 시스템 요구사항",
      "cellpose 대안"
    ],
    current_models_mentioned: [
      "Cellpose-SAM",
      "CellposeDINO",
      "DINOv3"
    ],
    current_hardware_mentioned: [
      "RAM",
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Cellpose는 학습된 Cellpose-SAM 모델로 세포와 핵을 찾습니다. 저자들은 직접 학습하기 전에도 다양한 이미지에 쓸 수 있도록 설계했다고 설명합니다.** **업무에 쓰기 전에는 학습 데이터 조건부터 확인해야 합니다. 코드 라이선스만으로는 이 문제가 해결되지 않습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Cellpose를 상업적으로 사용할 수 있습니까?",
        answer: "프로젝트는 아직 완전한 답을 내놓지 않았습니다. 코드는 BSD-3-Clause이지만 README는 모든 Cellpose 모델이 CC-BY-NC(비상업용) 데이터로 학습되었다고 밝힙니다.",
        bullets: [
          "한 관리자는 2026년 12월 21일에 연구소의 지식재산 팀이 입장문을 준비 중이라고 썼습니다.",
          "현재 버전은 2026년 12월 22일에 나온 4.3이며, 프로젝트의 최신 업데이트입니다.",
          "설치에는 Python과 터미널이 필요합니다."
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
        label: "설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Cellpose란",
        anchor: "what-is-cellpose"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "Cellpose 설치 방법",
        anchor: "setup"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "라이선스와 학습 데이터",
        anchor: "license"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "누구에게 맞는가",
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
            text: "Cellpose는 이미지의 세포나 핵마다 마스크를 그리는 딥러닝 도구입니다."
          },
          {
            type: "plain-terms",
            text: "이미지를 창에 끌어다 놓고 학습된 모델을 실행한 뒤 틀린 윤곽을 고칩니다."
          }
        ],
        items: [
          "용도: 세포와 핵의 2D·3D 분할, 그리고 내 이미지로 하는 미세조정.",
          "기본 모델: Cellpose-SAM 계열의 cpsam_v2.",
          "플랫폼: Windows, macOS, Linux.",
          "가격: 무료.",
          "현미경 및 유사 이미지용이며 언어 모델과 대화하는 도구가 아닙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2026년 12월 25일에 확인한 공식 저장소, 문서, 웹사이트를 근거로 합니다. PromptQuorum은 Cellpose를 설치, 실행, 측정하지 않았으므로 정확도와 속도는 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Cellpose를 설치하기 전에",
        content: "**라이선스 상황, 컴퓨터 사양, 이미지가 어디로 가는지를 확인하십시오.**",
        items: [
          "라이선스: 기업에서 쓴다면 모델을 기반으로 개발하기 전에 [라이선스와 학습 데이터](#license)를 읽으십시오.",
          "실행 파일: README에 있는 Windows·Mac 다운로드는 구버전 Cellpose 1.0이며 Intel 프로세서용이고 GPU를 지원하지 않습니다.",
          "첫 실행: 모델 가중치를 내려받습니다. [Hugging Face 파일 목록](https://huggingface.co/mouseland/cellpose-sam/tree/main) 기준으로 기본 모델은 약 1.2 GB입니다.",
          "Mac: [설치 문서](https://cellpose.readthedocs.io/en/latest/installation.html)는 Windows 10과 Ubuntu 18.04보다 검증이 덜 되었다고 밝힙니다. [열려 있는 이슈](https://github.com/MouseLand/cellpose/issues/1468)에는 Intel iMac에서 Mac GPU 백엔드 오류가 보고되어 있으며, 이는 사용자 보고입니다.",
          "저장: 모델 실행 후 자동 저장되지 않으므로 Ctrl+S를 누르십시오. 이미지 폴더에 쓰기 권한이 있어야 합니다.",
          "대안: 붓 표시 몇 번으로 분류기를 가르치고 싶다면 [ilastik](/ko/power-local-llm/ilastik-review)을 보십시오."
        ]
      },
      overview: {
        id: "what-is-cellpose",
        title: "Cellpose란",
        content: [
          "**Cellpose는 Python으로 작성된 그래픽 인터페이스 포함 분할 알고리즘입니다.** 범용 모델 Cellpose-SAM은 학습 없이 다양한 이미지에 쓰는 것을 목표로 하며 내 데이터로 미세조정할 수 있습니다.",
          "저자들은 [Cellpose-SAM 사전공개 논문](https://www.biorxiv.org/content/10.1101/2025.04.28.651001v1)에서 방법을 설명하며, 그 결과는 저자 측 주장입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**문서에 안내된 방법은 터미널에서 Python 패키지를 설치하는 것입니다.**"
        ],
        columns: [
          "단계",
          "방법"
        ],
        rows: [
          {
            "단계": "인터페이스 포함 설치",
            "방법": "`python -m pip install \"cellpose[gui]\"`"
          },
          {
            "단계": "인터페이스 없이 설치",
            "방법": "`python -m pip install cellpose`"
          },
          {
            "단계": "인터페이스 실행",
            "방법": "`python -m cellpose`"
          },
          {
            "단계": "웹사이트",
            "방법": "[cellpose.org](https://www.cellpose.org)"
          },
          {
            "단계": "문서",
            "방법": "[cellpose.readthedocs.io](https://cellpose.readthedocs.io)"
          },
          {
            "단계": "소스 코드",
            "방법": "[GitHub](https://github.com/MouseLand/cellpose)"
          },
          {
            "단계": "개인정보 처리방침",
            "방법": "cellpose.org에서 찾지 못함"
          }
        ],
        note: "버전 [4.3](https://github.com/MouseLand/cellpose/releases/tag/v4.3)에는 인접 세포의 기울기 섞임 수정과 3D 정규화 변경이 기재되어 있습니다. README는 Python 3.12의 별도 conda 환경을 권장합니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**일반 컴퓨터로 실행할 수 있고, 지원되는 GPU가 있으면 큰 작업이 빨라집니다.**"
        ],
        columns: [
          "항목",
          "문서의 설명"
        ],
        rows: [
          {
            "항목": "Python",
            "문서의 설명": "3.8 이상, 3.12 권장"
          },
          {
            "항목": "메모리",
            "문서의 설명": "최소 8 GB, 큰 이미지나 3D는 16~32 GB"
          },
          {
            "항목": "NVIDIA GPU",
            "문서의 설명": "선택 사항, CUDA 사용"
          },
          {
            "항목": "Apple Silicon",
            "문서의 설명": "MPS로 가속"
          },
          {
            "항목": "AMD GPU",
            "문서의 설명": "ROCm은 Linux 전용, Windows 미지원"
          }
        ],
        note: "프로젝트는 NVIDIA 그래픽카드의 [시간·메모리 도표](https://cellpose.readthedocs.io/en/latest/benchmark.html)를 공개합니다."
      },
      setup: {
        id: "setup",
        title: "Cellpose 설치 방법",
        content: [
          "**순서는 README를 따르며 터미널을 사용합니다.**"
        ],
        numberedItems: [
          "별도 환경을 만듭니다. 예: `conda create --name cellpose python=3.12` 후 `conda activate cellpose`.",
          "GUI 포함 설치: `python -m pip install \"cellpose[gui]\"`.",
          "Windows에서 NVIDIA를 쓰면 드라이버를 확인하고 CUDA용 PyTorch를 설치합니다.",
          "`python -m cellpose`로 GUI를 실행합니다. 처음 실행할 때 모델 가중치를 내려받습니다.",
          ".tif, .png, .jpg 이미지를 창에 끌어다 놓고 분할을 실행합니다.",
          "CellposeDINO 모델을 쓸 때만 Meta의 DINOv3 패키지도 설치합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**문서에 설명된 기능입니다.**"
        ],
        items: [
          "**준비된 모델.** Cellpose-SAM(cpsam_v2와 이전 cpsam)과 최신 CellposeDINO 모델.",
          "**DINO 모델은 추가 패키지가 필요합니다.** Meta의 DINOv3가 필요하며 Meta 자체 [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md)가 적용됩니다.",
          "**수정과 재학습.** 마스크를 그리거나 지운 뒤 미세조정합니다. 문서는 내장 cpsam 모델에서 학습을 시작하라고 안내합니다.",
          "**3D.** 세 방향의 단면을 처리해 입체 마스크로 합칩니다.",
          "**자동화.** 명령줄, 노트북, 초대형 데이터용 도구가 있으며 마스크는 PNG나 ImageJ 영역으로 저장할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**마스크 직접 수정.** 오른쪽 클릭 후 마우스를 움직여 윤곽을 그리고 Ctrl+클릭으로 지웁니다([GUI 문서](https://cellpose.readthedocs.io/en/latest/gui.html)).",
          "**3D 스택.** `python -m cellpose --Zstack`으로 엽니다.",
          "**일괄 처리.** 명령줄과 Python API로 창 없이 이미지 폴더를 처리합니다.",
          "**내 데이터.** 마스크 일부를 고친 뒤 cpsam 모델에서 시작해 미세조정합니다."
        ]
      },
      license: {
        id: "license",
        title: "라이선스와 학습 데이터",
        content: [
          "**코드는 [BSD-3-Clause 라이선스](https://github.com/MouseLand/cellpose/blob/main/LICENSE)이며 Hugging Face 모델 페이지에도 같은 표시가 있습니다.** [README](https://github.com/MouseLand/cellpose#readme)는 여기에 더해 모든 Cellpose 모델이 CC-BY-NC 데이터로 학습되었고 Cellpose 주석 데이터셋도 CC-BY-NC라고 밝힙니다.",
          "[2026년 12월 10일에 올라온 열린 이슈](https://github.com/MouseLand/cellpose/issues/1510)는 미세조정한 모델을 상업적으로 쓸 수 있는지 묻습니다. 한 관리자는 12월 21일 Howard Hughes Medical Institute의 지식재산 팀이 README에 실을 입장문을 준비 중이라고 답했습니다. 2027년 1월 1일 현재 README에는 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 내용은 프로젝트가 공개한 정보의 요약이며 법률 자문이 아닙니다. 상업적으로 사용한다면 권리자나 변호사에게 확인하십시오."
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**로컬에 설치하면 분할은 내 컴퓨터에서 실행됩니다.** 4.3 버전 소스는 모델 가중치를 huggingface.co에서 내려받고, 인터페이스는 로고와 도움말 그림이 없으면 cellpose.org에서 가져옵니다.",
          "[cellpose.org](https://www.cellpose.org)의 업로드 상자와 [Hugging Face 데모](https://huggingface.co/spaces/mouseland/cellpose)는 다릅니다. 이미지가 서버로 전송됩니다. 데모의 일괄 처리에는 무료 계정이 필요합니다. cellpose.org 사이트는 Google Analytics도 불러옵니다."
        ],
        callouts: [
          {
            type: "note",
            text: "패키지 소스를 검색한 결과 원격 측정 라이브러리는 보이지 않았습니다. 이는 소스를 읽은 결과이며 네트워크를 감시한 것은 아닙니다. 환자 이미지나 기밀 이미지는 웹 데모에 올리지 마십시오."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**오래된 실행 파일 받기.** Windows·Mac 파일은 Cellpose 1.0용이며 GPU를 지원하지 않습니다.",
          "**환경 활성화 잊기.** 실행 전에 `conda activate cellpose`를 입력합니다.",
          "**멈춘 창을 오류로 생각하기.** 계산 중에는 GUI가 입력을 받지 않습니다.",
          "**세포가 너무 큰 이미지.** README는 세포가 100픽셀 미만이 되도록 크기를 줄이라고 권합니다.",
          "**저장하지 않기.** Ctrl+S를 누르십시오. 모델 실행 후 자동 저장은 없습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 맞는가",
        items: [
          "모델을 처음부터 만들지 않고 세포나 핵 마스크가 필요한 **생명과학 연구실**.",
          "분할을 자신의 처리 흐름에 넣으려는 **Python 사용자**.",
          "**덜 적합한 경우**: 한 번의 실행으로 여러 세포 유형을 나눠야 하거나([FAQ](https://cellpose.readthedocs.io/en/latest/faq.html)에 따르면 기본 지원 안 됨) Python을 피하고 싶을 때."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[ilastik](/ko/power-local-llm/ilastik-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "GPL-2.0-or-later",
            "주요 차이": "붓 표시로 학습, 배포 패키지 제공"
          },
          {
            "앱": "[Labelme](/ko/power-local-llm/labelme-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "GPL-3.0, 유료 앱",
            "주요 차이": "학습 데이터용 데스크톱 주석"
          },
          {
            "앱": "[CVAT](/ko/power-local-llm/cvat-review)",
            "플랫폼": "자체 호스팅 서버",
            "라이선스": "MIT(핵심)",
            "주요 차이": "이미지·영상 팀 주석"
          }
        ],
        note: "최신 라이선스 조건과 유료 에디션은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "GPU가 필요합니까?",
            a: "아닙니다. 프로세서로도 실행되지만, 이미지를 많이 처리하거나 학습할 때는 문서에서 GPU를 권장합니다."
          },
          {
            q: "실행 중에 창이 멈추는 이유는 무엇입니까?",
            a: "프로젝트 FAQ에 따르면 계산 중에는 인터페이스가 입력을 받지 않으며 큰 이미지는 오래 걸릴 수 있습니다."
          },
          {
            q: "인터넷 없이 쓸 수 있습니까?",
            a: "모델을 로컬에 저장하면 그 폴더를 지정할 수 있다고 문서에 나와 있습니다."
          },
          {
            q: "어떻게 인용합니까?",
            a: "README는 Cellpose-SAM 사용자에게 Pachitariu, Rariden, Stringer의 2025년 사전공개 논문 인용을 요청합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Cellpose는 내 하드웨어에서 세포를 분할할 수 있는, 활발히 업데이트되는 무료 선택지이며 수정용 그래픽 인터페이스도 있습니다. Python에 익숙한 학계 사용자에게 가장 잘 맞습니다. 기업은 예고된 라이선스 입장문을 기다리거나 문의하고, Mac 사용자는 자신의 이미지로 일찍 시험해 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub 저장소](https://github.com/MouseLand/cellpose): README, 라이선스, 릴리스, 소스. 2026년 12월 25일 확인.",
          "[문서](https://cellpose.readthedocs.io): 설치, 인터페이스, 모델, FAQ.",
          "[cellpose.org](https://www.cellpose.org): 웹 업로드와 링크.",
          "[Hugging Face의 모델 파일](https://huggingface.co/mouseland/cellpose-sam/tree/main).",
          "상업적 이용에 관한 [이슈 1510](https://github.com/MouseLand/cellpose/issues/1510)과 Mac GPU 오류에 관한 [이슈 1468](https://github.com/MouseLand/cellpose/issues/1468)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[ilastik 리뷰](/ko/power-local-llm/ilastik-review): 대화형 이미지 분할.",
          "[Labelme 리뷰](/ko/power-local-llm/labelme-review): 데스크톱 이미지 주석.",
          "[CVAT 리뷰](/ko/power-local-llm/cvat-review): 자체 호스팅 팀 주석.",
          "[로컬 LLM 소프트웨어 목록](/ko/directory): 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
