// SLEAP Review: open-source multi-animal pose tracking (Talmo Lab, Salk Institute)
// Slug: sleap-review
// Sources (all read 2026-12-25, no hands-on testing): sleap.ai, docs.sleap.ai installation and help pages, GitHub repository (README, LICENSE,
// sleap/gui/web.py, sleap/prefs.py, sleap/gui/app.py on the develop branch), release v1.6.6, open issue #2920, DeepLabCut repository metadata.
// Added at the owner's request, not the maker's (no founder badge). Last upstream update 2026-11-10 (commit on develop) => no stale warning.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/sleap-review-hero-en.webp",
    originalSource: "https://sleap.ai",
    nugget: {
      angle: "free multi-animal pose tracking on your own computer",
      fact: "SLEAP is an open-source framework for multi-animal pose tracking with a GUI and human-in-the-loop labeling workflow.",
      sourceUrl: "https://github.com/talmolab/sleap",
      readDate: "2027-01-01"
    },
    title: "SLEAP Review: Free Multi-Animal Pose Tracking on Your Own Computer",
    seoTitle: "SLEAP Review: Free Multi-Animal Pose Tracking",
    intro: "SLEAP is open-source software that learns to follow the body parts of one or many animals in recorded video, developed by the [Talmo Lab at the Salk Institute](https://github.com/talmolab/sleap). You label a few frames, train a model on your own computer and correct what it got wrong. This review is based on the official website, documentation and source code.",
    metaDescription: "SLEAP Review: free pose tracking for one or many animals on your own computer. Install steps, hardware options, common mistakes and the usage-data setting.",
    twitterDescription: "SLEAP Review: free multi-animal pose tracking you train on your own computer. Install steps and what to check first.",
    audience: "Researchers and labs that analyse animal behaviour on video and want to know what installing SLEAP involves",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP review",
    targetKeywords: [
      "SLEAP review",
      "SLEAP pose tracking",
      "SLEAP install",
      "SLEAP usage data",
      "SLEAP Salk",
      "multi-animal pose estimation"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP is free, open-source software for tracking the poses of one or many animals in video, with a labeling and training interface for Windows, macOS and Linux.** According to its source code, the interface shares usage data by default; start it with `--no-usage-data` or untick \"Share usage data\" in the Help menu to stop that.",
    quickAnswerTop: {
      en: {
        question: "What should I check before installing SLEAP?",
        answer: "Decide whether you accept the usage ping, and whether a terminal-based Python install works for you. There is no double-click installer in the official instructions.",
        bullets: [
          "Free, open-source tracking of one or many animals, on your own computer.",
          "Installed with the uv package manager or pip.",
          "Python 3.11 to 3.13; 3.14 is not supported yet.",
          "A GPU is optional for installing; a CPU build exists.",
          "Licence: BSD 3-Clause Clear, which grants no patent rights."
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
        label: "Before You Install SLEAP",
        anchor: "before-you-install"
      },
      {
        label: "What Is SLEAP?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Install SLEAP",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Usage Data and Privacy",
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
            text: "SLEAP is a free program that you train to mark where each animal and body part is in every frame of a video."
          },
          {
            type: "plain-terms",
            text: "You label a few frames by hand, train a model on your machine, let it label the rest, and correct what it got wrong."
          }
        ],
        items: [
          "Maintenance: the latest release is [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6) of 20 October 2026 and the latest commit on GitHub is from 29 December 2026.",
          "Workflow: labeling, training, tracking and proofreading in one graphical interface.",
          "Backends: sleap-nn (PyTorch) for training and sleap-io for data files.",
          "Older projects: version 1.4.1 and earlier have separate legacy documentation."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the SLEAP website, documentation and source code. PromptQuorum has not installed, run or benchmarked SLEAP."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install SLEAP",
        content: "**Four things the project homepage does not put first.**",
        items: [
          "Usage data: it is on by default in the [source code](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py); details are in the privacy section below.",
          "Known problem, as a user report: [issue 2920](https://github.com/talmolab/sleap/issues/2920) says the PyAV video backend could return a later frame than requested in long H.264 AVI files, without a warning. It was closed on 28 December 2026 after a [fix in sleap-io](https://github.com/talmolab/sleap-io/pull/661); no sleap-io release contained the fix on 1 January 2027, so check frame alignment if your recordings look like that.",
          "Be careful: the [Clear BSD licence](https://github.com/talmolab/sleap/blob/develop/LICENSE) says it grants no express or implied patent licence. Ask your technology-transfer or legal office before commercial use.",
          "Alternatives: [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) for another open-source pose-estimation toolbox, [Labelme](/power-local-llm/labelme-review) when you only need to draw annotations on images."
        ],
        note: "Issue status read on 1 January 2027."
      },
      overview: {
        id: "what-is",
        title: "What Is SLEAP?",
        content: [
          "**SLEAP (Social LEAP Estimates Animal Poses) is a deep-learning framework for tracking the pose of any type or number of animals in video.** It is described in a [2022 Nature Methods paper](https://www.nature.com/articles/s41592-022-01426-1), and the project calls it the successor to the single-animal tool LEAP.",
          "It was created in the Murthy and Shaevitz labs at Princeton University and is now developed and maintained in the Talmo Lab at the Salk Institute for Biological Studies, according to the README."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**SLEAP is a free download as a Python package; the official instructions use a terminal.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "All systems",
            "How to get it": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            Option: "Start the GUI",
            "How to get it": "`sleap` or `sleap-label`"
          },
          {
            Option: "View or annotate only",
            "How to get it": "`uvx sleap labels.slp`, no install"
          },
          {
            Option: "Website",
            "How to get it": "[sleap.ai](https://sleap.ai)"
          },
          {
            Option: "Install guide",
            "How to get it": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            Option: "Price",
            "How to get it": "Free, BSD 3-Clause Clear"
          }
        ],
        note: "Training and inference need the full install with the nn extra, as the install guide states."
      },
      setup: {
        id: "setup",
        title: "Install SLEAP",
        content: [
          "**One package manager and one command, according to the install guide.**"
        ],
        numberedItems: [
          "Install the uv package manager, then reopen the terminal.",
          "Run `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`.",
          "Start the interface with `sleap`.",
          "Check packages and GPU detection with `sleap doctor`."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Train on your own video.** Label a few frames, train a model, let it predict the rest and correct the mistakes.",
          "**Look at a project without installing.** Run `uvx sleap labels.slp`.",
          "**Analyse results.** The analysis notebook shows how to work with the pose data in Python."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**The install guide lets uv pick a PyTorch build that matches your hardware.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Windows, macOS, Linux"
          },
          {
            Item: "Python",
            "What the sources say": "3.11, 3.12 or 3.13"
          },
          {
            Item: "NVIDIA GPU",
            "What the sources say": "CUDA 11.8, 12.8 or 13.0 builds"
          },
          {
            Item: "AMD or Intel GPU",
            "What the sources say": "ROCm or XPU builds"
          },
          {
            Item: "No GPU",
            "What the sources say": "CPU build available"
          },
          {
            Item: "Remote use",
            "What the sources say": "Colab and remote-run guides exist"
          }
        ],
        note: "The pages read give no minimum RAM, VRAM or disk size."
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The points below come from the project website, README and release notes.**"
        ],
        items: [
          "**Labeling GUI.** A human-in-the-loop workflow: label, train, predict, correct, and proofread tracks.",
          "**One or many animals.** Single- and multi-animal pose estimation with top-down and bottom-up training strategies.",
          "**Speed, per the project.** Training of 15 to 60 minutes on one GPU for a typical dataset, and batch inference of up to 600+ frames per second.",
          "**Developer access.** A Python API, command-line tools and the separate sleap-io library for .slp files.",
          "**Version 1.6.6.** A maintenance release for the GUI, including fixes so that \"Entire video\" and \"Skip user labeled frames\" behave as labeled."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Installing with Python 3.14.** It is not supported yet; pin 3.13 or 3.12.",
          "**Videos that do not seek reliably.** The help page suggests re-encoding: `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**Linux cannot load the Qt \"xcb\" plugin:** install `libxcb-cursor0`.",
          "**Videos fail with \"Could not open codec h264\":** start once with `sleap --video-backend ffmpeg`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Usage Data and Privacy",
        content: [
          "**The SLEAP GUI sends a small usage report when it starts, unless the setting is off.** According to [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py) it posts the SLEAP version, the Python version, the name of the conda environment folder and the operating-system platform string to analytics.sleap.ai. Video files and labels are not part of that payload.",
          "The [help page](https://docs.sleap.ai/latest/help/#usage) calls the data anonymous and says you \"may allow\" its collection; in the source code the preference is already set to on. To stop it, untick Help, Improve SLEAP, Share usage data, or launch with `sleap-label --no-usage-data`. The help page says the Python API and command-line tools do not share usage data."
        ],
        callouts: [
          {
            type: "note",
            text: "This reads the code on the develop branch on 25 December 2026; it does not show what the receiving server stores."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        content: [
          "**Choose by what you have to mark: moving animals or objects in still images.**"
        ],
        columns: [
          "Tool",
          "Licence",
          "Best when",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            Licence: "LGPL-3.0",
            "Best when": "You want another pose toolbox",
            "Key difference": "Separate open-source pose-estimation project"
          },
          {
            Tool: "[Labelme](/power-local-llm/labelme-review)",
            Licence: "GPL-3.0 source, paid app",
            "Best when": "You annotate still images",
            "Key difference": "Draws shapes on images; not a video pose tracker"
          }
        ],
        note: "Check each project page for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a GPU to use SLEAP?",
            a: "No GPU is needed to install it, since a CPU build exists, and viewing or annotating works through uvx. The project quotes its training times for a single GPU, so expect CPU training to take longer; it gives no CPU figure."
          },
          {
            q: "Can I open projects from an old SLEAP version?",
            a: "Version 1.5 moved from TensorFlow to PyTorch and publishes a migration guide; users of 1.4.1 or earlier are pointed to the legacy documentation. Back up a project before opening it in a newer version."
          },
          {
            q: "Does my video leave my computer?",
            a: "The usage payload in the source code contains no video or label data. If you choose to train on Colab or another remote machine, your data goes there."
          },
          {
            q: "How do I report a bug?",
            a: "Use GitHub issues for bugs and GitHub Discussions for questions; the README links both."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SLEAP is a maintained, research-backed tool for labs that want multi-animal pose tracking on their own hardware and can work with a terminal install. Before rolling it out, set the usage-data choice, check the licence with your institution if commercial use is possible, and verify frame alignment on long AVI recordings."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[SLEAP website](https://sleap.ai), read 25 December 2026.",
          "[Install guide](https://docs.sleap.ai/latest/installation/) and [help page on usage data](https://docs.sleap.ai/latest/help/#usage), read 25 December 2026.",
          "[GitHub repository](https://github.com/talmolab/sleap): README, licence, source files and [release v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[Issue #2920 (closed 28 December 2026)](https://github.com/talmolab/sleap/issues/2920), a user report."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Labelme Review](/power-local-llm/labelme-review): image annotation with offline AI models.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/sleap-review-hero-de.webp",
    title: "SLEAP Rezension: Kostenloses Pose-Tracking für mehrere Tiere am eigenen PC",
    seoTitle: "SLEAP Rezension: Pose-Tracking für mehrere Tiere",
    intro: "SLEAP ist eine Open-Source-Software, die lernt, Körperteile eines oder mehrerer Tiere in Videoaufnahmen zu verfolgen, entwickelt im [Talmo Lab am Salk Institute](https://github.com/talmolab/sleap). Sie beschriften wenige Bilder, trainieren auf eigenem Rechner ein Modell und korrigieren dessen Fehler. Diese Rezension stützt sich auf Website, Dokumentation und Quellcode.",
    metaDescription: "SLEAP Rezension: kostenloses Pose-Tracking für ein oder mehrere Tiere am eigenen Rechner. Installation, Hardware, häufige Fehler und die Nutzungsdaten.",
    twitterDescription: "SLEAP Rezension: kostenloses Pose-Tracking für mehrere Tiere, trainiert am eigenen Rechner. Installation und wichtige Punkte.",
    audience: "Forschende und Labore, die Tierverhalten auf Video auswerten und wissen wollen, was die Installation von SLEAP bedeutet",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP Überblick",
    targetKeywords: [
      "SLEAP Pose Tracking",
      "SLEAP installieren",
      "SLEAP Nutzungsdaten",
      "Tierverhalten Videoanalyse",
      "Multi-Animal Pose Estimation",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP ist eine kostenlose Open-Source-Software, die Posen eines oder mehrerer Tiere im Video verfolgt, mit Oberfläche zum Beschriften und Trainieren für Windows, macOS und Linux.** Laut Quellcode teilt die Oberfläche standardmäßig Nutzungsdaten; zum Abschalten starten Sie mit `--no-usage-data` oder entfernen Sie im Help-Menü den Haken bei „Share usage data“.",
    quickAnswerTop: {
      de: {
        question: "Was sollte ich vor der Installation von SLEAP prüfen?",
        answer: "Klären Sie, ob Sie die Nutzungsmeldung akzeptieren und ob eine Python-Installation im Terminal für Sie infrage kommt. Die offizielle Anleitung nennt keinen Installer zum Doppelklicken.",
        bullets: [
          "Kostenloses Open-Source-Tracking eines oder vieler Tiere auf dem eigenen Rechner.",
          "Installation mit dem Paketmanager uv oder mit pip.",
          "Python 3.11 bis 3.13; 3.14 wird noch nicht unterstützt.",
          "Zur Installation ist keine GPU nötig, es gibt eine CPU-Variante.",
          "Lizenz: BSD 3-Clause Clear, ohne Patentrechte."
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
        label: "Vor der Installation von SLEAP",
        anchor: "before-you-install"
      },
      {
        label: "Was ist SLEAP?",
        anchor: "what-is"
      },
      {
        label: "Download und Installation",
        anchor: "get-it"
      },
      {
        label: "SLEAP installieren",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Nutzungsdaten und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "SLEAP ist ein kostenloses Programm, dem Sie beibringen, in jedem Videobild die Position jedes Tieres und Körperteils zu markieren."
          },
          {
            type: "plain-terms",
            text: "Sie beschriften einige Bilder von Hand, trainieren ein Modell auf Ihrem Rechner, lassen es den Rest beschriften und korrigieren die Fehler."
          }
        ],
        items: [
          "Wartung: Das neueste Release ist [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6) vom 20. Oktober 2026, der neueste Commit auf GitHub stammt vom 29. Dezember 2026.",
          "Ablauf: Beschriften, Training, Tracking und Nachprüfen in einer Oberfläche.",
          "Unterbau: sleap-nn (PyTorch) für das Training und sleap-io für die Datendateien.",
          "Ältere Projekte: Für Version 1.4.1 und früher gibt es eine eigene Alt-Dokumentation."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Dokumentation und Quellcode von SLEAP. PromptQuorum hat SLEAP weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von SLEAP",
        content: "**Vier Punkte, die auf der Startseite des Projekts nicht vorne stehen.**",
        items: [
          "Nutzungsdaten: Im [Quellcode](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py) sind sie ab Werk aktiviert; Einzelheiten stehen unten im Abschnitt zum Datenschutz.",
          "Bekanntes Problem, laut Nutzerbericht: Laut [Issue 2920](https://github.com/talmolab/sleap/issues/2920) konnte das PyAV-Videobackend bei langen H.264-AVI-Dateien ohne Warnung ein späteres Bild als angefordert liefern. Es wurde am 28. Dezember 2026 nach einem [Fix in sleap-io](https://github.com/talmolab/sleap-io/pull/661) geschlossen; am 1. Januar 2027 enthielt noch kein sleap-io-Release den Fix, prüfen Sie bei solchen Aufnahmen die Bildzuordnung.",
          "Vorsicht: Die [Clear-BSD-Lizenz](https://github.com/talmolab/sleap/blob/develop/LICENSE) erklärt, dass sie weder ausdrücklich noch stillschweigend Patentrechte gewährt. Klären Sie eine kommerzielle Nutzung vorher mit Ihrer Rechts- oder Technologietransferstelle.",
          "Alternativen: [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) als weiterer Open-Source-Werkzeugkasten für Posenschätzung, [Labelme](/de/power-local-llm/labelme-review), wenn Sie nur Bilder annotieren."
        ],
        note: "Issue-Status gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is",
        title: "Was ist SLEAP?",
        content: [
          "**SLEAP (Social LEAP Estimates Animal Poses) ist ein Deep-Learning-Framework, das die Körperhaltung beliebiger Tiere in beliebiger Anzahl in Videos verfolgt.** Beschrieben ist es in einem [Artikel in Nature Methods von 2022](https://www.nature.com/articles/s41592-022-01426-1); das Projekt nennt es den Nachfolger des Einzeltier-Werkzeugs LEAP.",
          "Laut README entstand es in den Laboren von Murthy und Shaevitz an der Princeton University und wird heute im Talmo Lab am Salk Institute for Biological Studies entwickelt und gepflegt."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Installation",
        content: [
          "**SLEAP gibt es kostenlos als Python-Paket; die offizielle Anleitung arbeitet im Terminal.**"
        ],
        columns: [
          "Variante",
          "So geht es"
        ],
        rows: [
          {
            Variante: "Alle Systeme",
            "So geht es": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            Variante: "Oberfläche starten",
            "So geht es": "`sleap` oder `sleap-label`"
          },
          {
            Variante: "Nur ansehen/annotieren",
            "So geht es": "`uvx sleap labels.slp`, ohne Installation"
          },
          {
            Variante: "Website",
            "So geht es": "[sleap.ai](https://sleap.ai)"
          },
          {
            Variante: "Installationshilfe",
            "So geht es": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            Variante: "Quellcode",
            "So geht es": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            Variante: "Preis",
            "So geht es": "Kostenlos, BSD 3-Clause Clear"
          }
        ],
        note: "Training und Vorhersage setzen laut Anleitung die vollständige Installation mit dem Zusatz nn voraus."
      },
      setup: {
        id: "setup",
        title: "SLEAP installieren",
        content: [
          "**Laut Installationsanleitung ein Paketmanager und ein Befehl.**"
        ],
        numberedItems: [
          "Installieren Sie den Paketmanager uv und öffnen Sie das Terminal neu.",
          "Führen Sie `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto` aus.",
          "Starten Sie die Oberfläche mit `sleap`.",
          "Prüfen Sie Pakete und GPU-Erkennung mit `sleap doctor`."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Auf eigenem Video trainieren.** Wenige Bilder beschriften, Modell trainieren, den Rest vorhersagen lassen und Fehler korrigieren.",
          "**Projekt ohne Installation ansehen.** Führen Sie `uvx sleap labels.slp` aus.",
          "**Ergebnisse auswerten.** Das Analyse-Notebook zeigt die Arbeit mit den Posendaten in Python."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        itemHeadings: true,
        content: [
          "**Laut Anleitung wählt uv den passenden PyTorch-Build für Ihre Hardware.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Laut Quellen": "Windows, macOS, Linux"
          },
          {
            Punkt: "Python",
            "Laut Quellen": "3.11, 3.12 oder 3.13"
          },
          {
            Punkt: "NVIDIA-GPU",
            "Laut Quellen": "Builds für CUDA 11.8, 12.8, 13.0"
          },
          {
            Punkt: "AMD- oder Intel-GPU",
            "Laut Quellen": "ROCm- oder XPU-Builds"
          },
          {
            Punkt: "Ohne GPU",
            "Laut Quellen": "CPU-Build vorhanden"
          },
          {
            Punkt: "Fernbetrieb",
            "Laut Quellen": "Anleitungen für Colab und Remote"
          }
        ],
        note: "Die gelesenen Seiten nennen keine Mindestwerte für RAM, VRAM oder Speicherplatz."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die folgenden Punkte stammen aus Projektwebsite, README und Release-Notizen.**"
        ],
        items: [
          "**Beschriftungsoberfläche.** Ablauf mit Mensch in der Schleife: beschriften, trainieren, vorhersagen, korrigieren und Spuren prüfen.",
          "**Ein oder mehrere Tiere.** Posenschätzung für Einzeltiere und Gruppen mit Top-down- und Bottom-up-Training.",
          "**Tempo laut Projekt.** Training in 15 bis 60 Minuten auf einer GPU für einen typischen Datensatz und Batch-Inferenz mit bis zu über 600 Bildern pro Sekunde.",
          "**Für Entwickler.** Python-API, Kommandozeilenwerkzeuge und die eigene Bibliothek sleap-io für .slp-Dateien.",
          "**Version 1.6.6.** Wartungsversion für die Oberfläche, unter anderem sollen „Entire video“ und „Skip user labeled frames“ nun wie beschriftet arbeiten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Installation mit Python 3.14.** Noch nicht unterstützt; legen Sie 3.13 oder 3.12 fest.",
          "**Videos ohne verlässliches Springen.** Die Hilfeseite rät zum Neukodieren: `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**Linux lädt das Qt-Plugin „xcb“ nicht:** `libxcb-cursor0` installieren.",
          "**Videos scheitern mit „Could not open codec h264“:** einmal mit `sleap --video-backend ffmpeg` starten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Nutzungsdaten und Datenschutz",
        content: [
          "**Die SLEAP-Oberfläche sendet beim Start eine kleine Nutzungsmeldung, sofern die Einstellung nicht aus ist.** Laut [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py) gehen SLEAP-Version, Python-Version, Name des conda-Umgebungsordners und die Plattformkennung des Betriebssystems an analytics.sleap.ai. Videos und Beschriftungen gehören nicht zu diesem Datenpaket.",
          "Die [Hilfeseite](https://docs.sleap.ai/latest/help/#usage) nennt die Daten anonym und sagt, Sie könnten die Erfassung erlauben („may allow“); im Quellcode steht die Einstellung jedoch bereits auf an. Abschalten: im Menü Help, Improve SLEAP den Haken bei Share usage data entfernen oder mit `sleap-label --no-usage-data` starten. Laut Hilfeseite übermitteln Python-API und Kommandozeile keine Nutzungsdaten."
        ],
        callouts: [
          {
            type: "note",
            text: "Gelesen wurde der Code im develop-Zweig am 25. Dezember 2026; was der empfangende Server speichert, zeigt er nicht."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen im Vergleich",
        itemHeadings: true,
        content: [
          "**Entscheidend ist, was Sie markieren wollen: bewegte Tiere oder Objekte in Einzelbildern.**"
        ],
        columns: [
          "Werkzeug",
          "Lizenz",
          "Passt, wenn",
          "Unterschied"
        ],
        rows: [
          {
            Werkzeug: "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            Lizenz: "LGPL-3.0",
            "Passt, wenn": "Sie eine Alternative suchen",
            Unterschied: "Eigenes Open-Source-Projekt für Posen"
          },
          {
            Werkzeug: "[Labelme](/de/power-local-llm/labelme-review)",
            Lizenz: "GPL-3.0, App kostenpflichtig",
            "Passt, wenn": "Sie Einzelbilder annotieren",
            Unterschied: "Zeichnet Formen, kein Video-Pose-Tracker"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen auf den jeweiligen Projektseiten."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich für SLEAP eine GPU?",
            a: "Zum Installieren ist keine GPU nötig, es gibt einen CPU-Build, und Ansehen oder Annotieren geht über uvx. Die Trainingszeiten des Projekts gelten für eine GPU, auf der CPU dauert es länger; eine CPU-Angabe macht das Projekt nicht."
          },
          {
            q: "Lassen sich Projekte älterer SLEAP-Versionen öffnen?",
            a: "Version 1.5 wechselte von TensorFlow zu PyTorch und bietet eine Migrationsanleitung; Nutzer von 1.4.1 oder älter werden an die Alt-Dokumentation verwiesen. Sichern Sie ein Projekt vor dem Öffnen in einer neueren Version."
          },
          {
            q: "Verlässt mein Video den Rechner?",
            a: "Das Nutzungspaket im Quellcode enthält weder Video- noch Beschriftungsdaten. Wenn Sie auf Colab oder einem anderen entfernten Rechner trainieren, liegen Ihre Daten dort."
          },
          {
            q: "Wie melde ich einen Fehler?",
            a: "Fehler gehören in die GitHub-Issues, Fragen in die GitHub-Discussions; das README verlinkt beides."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "SLEAP ist ein gepflegtes, forschungsnahes Werkzeug für Labore, die Pose-Tracking mehrerer Tiere auf eigener Hardware wollen und mit einer Terminal-Installation zurechtkommen. Legen Sie vor dem Einsatz die Nutzungsdaten fest, klären Sie bei möglicher kommerzieller Nutzung die Lizenz mit Ihrer Einrichtung und prüfen Sie bei langen AVI-Aufnahmen die Bildzuordnung."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[SLEAP-Website](https://sleap.ai), gelesen am 25. Dezember 2026.",
          "[Installationsanleitung](https://docs.sleap.ai/latest/installation/) und [Hilfeseite zu Nutzungsdaten](https://docs.sleap.ai/latest/help/#usage), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/talmolab/sleap): README, Lizenz, Quelldateien und [Release v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[Issue #2920 (geschlossen am 28. Dezember 2026)](https://github.com/talmolab/sleap/issues/2920), eine Nutzermeldung."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Labelme im Überblick](/de/power-local-llm/labelme-review): Bildannotation mit Offline-KI-Modellen.",
          "[Verzeichnis für lokale LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    heroImage: "/images/sleap-review-hero-es.webp",
    title: "Reseña de SLEAP: seguimiento de poses de varios animales gratis y en local",
    seoTitle: "Reseña de SLEAP: poses de varios animales gratis",
    intro: "SLEAP es un software de código abierto que aprende a seguir las partes del cuerpo de uno o varios animales en vídeo, desarrollado por el [Talmo Lab del Salk Institute](https://github.com/talmolab/sleap). Etiquetas unos pocos fotogramas, entrenas un modelo en tu ordenador y corriges sus errores. Esta reseña se basa en la web, la documentación y el código fuente.",
    metaDescription: "Reseña de SLEAP: seguimiento de poses gratuito para uno o varios animales en tu ordenador. Instalación, hardware, errores habituales y datos de uso.",
    twitterDescription: "Reseña de SLEAP: seguimiento gratuito de poses de varios animales, entrenado en tu ordenador. Instalación y qué revisar.",
    audience: "Investigadores y laboratorios que analizan el comportamiento animal en vídeo y quieren saber qué implica instalar SLEAP",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP análisis",
    targetKeywords: [
      "SLEAP seguimiento de poses",
      "instalar SLEAP",
      "SLEAP datos de uso",
      "análisis de comportamiento animal en vídeo",
      "estimación de pose multianimal",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP es un software gratuito y de código abierto que sigue las poses de uno o varios animales en vídeo, con interfaz de etiquetado y entrenamiento para Windows, macOS y Linux.** Según su código fuente, la interfaz comparte datos de uso por defecto; arráncala con `--no-usage-data` o desmarca «Share usage data» en el menú Help para evitarlo.",
    quickAnswerTop: {
      es: {
        question: "¿Qué debo revisar antes de instalar SLEAP?",
        answer: "Decide si aceptas el aviso de uso y si te sirve una instalación de Python desde la terminal. Las instrucciones oficiales no ofrecen un instalador de doble clic.",
        bullets: [
          "Seguimiento gratuito y de código abierto de uno o varios animales, en tu equipo.",
          "Se instala con el gestor de paquetes uv o con pip.",
          "Python 3.11 a 3.13; la 3.14 aún no está soportada.",
          "No hace falta GPU para instalarlo: hay versión para CPU.",
          "Licencia BSD 3-Clause Clear, que no concede derechos de patente."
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
        label: "Antes de instalar SLEAP",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es SLEAP?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalar SLEAP",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Datos de uso y privacidad",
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
            text: "SLEAP es un programa gratuito que entrenas para marcar la posición de cada animal y de cada parte del cuerpo en todos los fotogramas de un vídeo."
          },
          {
            type: "plain-terms",
            text: "Etiquetas a mano unos pocos fotogramas, entrenas un modelo en tu equipo, dejas que etiquete el resto y corriges los errores."
          }
        ],
        items: [
          "Mantenimiento: la última versión es [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6) del 20 de octubre de 2026 y el último commit en GitHub es del 29 de diciembre de 2026.",
          "Flujo de trabajo: etiquetado, entrenamiento, seguimiento y revisión en una sola interfaz.",
          "Motores: sleap-nn (PyTorch) para entrenar y sleap-io para los archivos de datos.",
          "Proyectos antiguos: la versión 1.4.1 y anteriores tienen documentación aparte."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web, la documentación y el código fuente de SLEAP. PromptQuorum no ha instalado, ejecutado ni medido SLEAP."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar SLEAP",
        content: "**Cuatro cosas que la portada del proyecto no pone en primer plano.**",
        items: [
          "Datos de uso: en el [código fuente](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py) están activados por defecto; los detalles aparecen más abajo, en privacidad.",
          "Problema conocido, según un informe de usuario: la [incidencia 2920](https://github.com/talmolab/sleap/issues/2920) indica que el backend de vídeo PyAV podía devolver un fotograma posterior al pedido en archivos AVI H.264 largos, sin aviso. Se cerró el 28 de diciembre de 2026 tras una [corrección en sleap-io](https://github.com/talmolab/sleap-io/pull/661); el 1 de enero de 2027 ninguna versión publicada de sleap-io la incluía, así que comprueba la alineación de fotogramas en grabaciones así.",
          "Precaución: la [licencia Clear BSD](https://github.com/talmolab/sleap/blob/develop/LICENSE) indica que no concede ninguna licencia de patentes, ni expresa ni implícita. Consulta a tu oficina jurídica o de transferencia antes de un uso comercial.",
          "Alternativas: [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) como otra caja de herramientas libre de estimación de pose, y [Labelme](/es/power-local-llm/labelme-review) si solo necesitas anotar imágenes."
        ],
        note: "Estado de la incidencia leído el 1 de enero de 2027."
      },
      overview: {
        id: "what-is",
        title: "¿Qué es SLEAP?",
        content: [
          "**SLEAP (Social LEAP Estimates Animal Poses) es un framework de aprendizaje profundo para seguir en vídeo la pose de cualquier tipo y número de animales.** Se describe en un [artículo de Nature Methods de 2022](https://www.nature.com/articles/s41592-022-01426-1) y el proyecto lo presenta como sucesor de LEAP, pensado para un solo animal.",
          "Según el README, nació en los laboratorios Murthy y Shaevitz de la Universidad de Princeton y hoy lo desarrolla y mantiene el Talmo Lab del Salk Institute for Biological Studies."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**SLEAP es gratuito y se distribuye como paquete de Python; las instrucciones oficiales usan la terminal.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Todos los sistemas",
            "Cómo obtenerlo": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            "Opción": "Abrir la interfaz",
            "Cómo obtenerlo": "`sleap` o `sleap-label`"
          },
          {
            "Opción": "Solo ver o anotar",
            "Cómo obtenerlo": "`uvx sleap labels.slp`, sin instalar"
          },
          {
            "Opción": "Web",
            "Cómo obtenerlo": "[sleap.ai](https://sleap.ai)"
          },
          {
            "Opción": "Guía de instalación",
            "Cómo obtenerlo": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis, BSD 3-Clause Clear"
          }
        ],
        note: "Según la guía, para entrenar y predecir se necesita la instalación completa con el extra nn."
      },
      setup: {
        id: "setup",
        title: "Instalar SLEAP",
        content: [
          "**Un gestor de paquetes y un comando, según la guía de instalación.**"
        ],
        numberedItems: [
          "Instala el gestor uv y vuelve a abrir la terminal.",
          "Ejecuta `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`.",
          "Arranca la interfaz con `sleap`.",
          "Comprueba paquetes y detección de GPU con `sleap doctor`."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Entrenar con tu vídeo.** Etiqueta unos fotogramas, entrena un modelo, deja que prediga el resto y corrige.",
          "**Ver un proyecto sin instalar.** Ejecuta `uvx sleap labels.slp`.",
          "**Analizar resultados.** El cuaderno de análisis muestra cómo trabajar con las poses en Python."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**La guía deja que uv elija la versión de PyTorch adecuada para tu hardware.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "Windows, macOS, Linux"
          },
          {
            Elemento: "Python",
            "Lo que dicen las fuentes": "3.11, 3.12 o 3.13"
          },
          {
            Elemento: "GPU NVIDIA",
            "Lo que dicen las fuentes": "Versiones CUDA 11.8, 12.8 o 13.0"
          },
          {
            Elemento: "GPU AMD o Intel",
            "Lo que dicen las fuentes": "Versiones ROCm o XPU"
          },
          {
            Elemento: "Sin GPU",
            "Lo que dicen las fuentes": "Hay versión para CPU"
          },
          {
            Elemento: "Uso remoto",
            "Lo que dicen las fuentes": "Hay guías para Colab y remoto"
          }
        ],
        note: "Las páginas consultadas no indican mínimos de RAM, VRAM ni disco."
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Los puntos siguientes proceden de la web del proyecto, el README y las notas de versión.**"
        ],
        items: [
          "**Interfaz de etiquetado.** Flujo con intervención humana: etiquetar, entrenar, predecir, corregir y revisar trayectorias.",
          "**Uno o varios animales.** Estimación de pose individual y múltiple con estrategias top-down y bottom-up.",
          "**Velocidad, según el proyecto.** Entrenamiento de 15 a 60 minutos en una GPU para un conjunto típico e inferencia por lotes de hasta más de 600 fotogramas por segundo.",
          "**Para programadores.** API de Python, herramientas de línea de comandos y la biblioteca sleap-io para archivos .slp.",
          "**Versión 1.6.6.** Actualización de mantenimiento de la interfaz, con correcciones para que \"Entire video\" y \"Skip user labeled frames\" hagan lo que indican."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Instalar con Python 3.14.** Aún no es compatible; fija 3.13 o 3.12.",
          "**Vídeos que no saltan de forma fiable.** La ayuda sugiere recodificar: `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**Linux no carga el plugin Qt «xcb»:** instala `libxcb-cursor0`.",
          "**Fallo «Could not open codec h264»:** arranca una vez con `sleap --video-backend ffmpeg`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datos de uso y privacidad",
        content: [
          "**La interfaz de SLEAP envía un pequeño informe de uso al arrancar, salvo que el ajuste esté desactivado.** Según [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py), manda a analytics.sleap.ai la versión de SLEAP, la de Python, el nombre de la carpeta del entorno conda y la cadena de plataforma del sistema operativo. Los vídeos y las etiquetas no forman parte de ese envío.",
          "La [página de ayuda](https://docs.sleap.ai/latest/help/#usage) dice que los datos son anónimos y que puedes permitir su recogida (\"may allow\"); en el código fuente, en cambio, la preferencia ya viene activada. Para pararlo, desmarca Help, Improve SLEAP, Share usage data, o arranca con `sleap-label --no-usage-data`. Según esa página, la API de Python y la línea de comandos no comparten datos de uso."
        ],
        callouts: [
          {
            type: "note",
            text: "Lectura del código de la rama develop el 25 de diciembre de 2026; no muestra qué guarda el servidor receptor."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        content: [
          "**Elige según lo que necesites marcar: animales en movimiento u objetos en imágenes fijas.**"
        ],
        columns: [
          "Herramienta",
          "Licencia",
          "Indicada si",
          "Diferencia"
        ],
        rows: [
          {
            Herramienta: "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            Licencia: "LGPL-3.0",
            "Indicada si": "Quieres otra opción de pose",
            Diferencia: "Proyecto libre aparte de estimación de pose"
          },
          {
            Herramienta: "[Labelme](/es/power-local-llm/labelme-review)",
            Licencia: "Código GPL-3.0, app de pago",
            "Indicada si": "Anotas imágenes fijas",
            Diferencia: "Dibuja formas; no sigue poses en vídeo"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una GPU para usar SLEAP?",
            a: "No hace falta GPU para instalarlo, existe una versión para CPU, y ver o anotar funciona con uvx. Los tiempos de entrenamiento del proyecto son para una GPU; en CPU tardará más, y el proyecto no da cifra."
          },
          {
            q: "¿Puedo abrir proyectos de una versión antigua de SLEAP?",
            a: "La versión 1.5 pasó de TensorFlow a PyTorch y publica una guía de migración; a los usuarios de 1.4.1 o anteriores se les remite a la documentación antigua. Haz una copia del proyecto antes de abrirlo en una versión nueva."
          },
          {
            q: "¿Mi vídeo sale de mi ordenador?",
            a: "El envío de uso que figura en el código no contiene vídeo ni etiquetas. Si decides entrenar en Colab u otra máquina remota, tus datos estarán allí."
          },
          {
            q: "¿Cómo informo de un fallo?",
            a: "Usa las incidencias de GitHub para los errores y GitHub Discussions para las preguntas; el README enlaza ambas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "SLEAP es una herramienta mantenida y surgida de la investigación, para laboratorios que quieran seguir varios animales en su propio hardware y manejen una instalación por terminal. Antes de implantarlo, decide sobre los datos de uso, revisa la licencia con tu institución si puede haber uso comercial y verifica la alineación de fotogramas en AVI largos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de SLEAP](https://sleap.ai), consultada el 25 de diciembre de 2026.",
          "[Guía de instalación](https://docs.sleap.ai/latest/installation/) y [ayuda sobre datos de uso](https://docs.sleap.ai/latest/help/#usage), consultadas el 25 de diciembre de 2026.",
          "[Repositorio en GitHub](https://github.com/talmolab/sleap): README, licencia, código y [versión v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[Incidencia #2920 (cerrada el 28 de diciembre de 2026)](https://github.com/talmolab/sleap/issues/2920), informe de un usuario."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Labelme](/es/power-local-llm/labelme-review): anotación de imágenes con modelos de IA sin conexión.",
          "[Directorio de software para LLM locales](/es/directory): el catálogo completo de herramientas de IA local."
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
    heroImage: "/images/sleap-review-hero-fr.webp",
    title: "Avis SLEAP : suivi de posture de plusieurs animaux, gratuit et en local",
    seoTitle: "Avis SLEAP : suivi de posture animale gratuit",
    intro: "SLEAP est un logiciel open source qui apprend à suivre les parties du corps d’un ou plusieurs animaux dans une vidéo, développé par le [Talmo Lab du Salk Institute](https://github.com/talmolab/sleap). Vous annotez quelques images, entraînez un modèle sur votre ordinateur et corrigez ses erreurs. Cet avis s’appuie sur le site, la documentation et le code source.",
    metaDescription: "Avis SLEAP : suivi de posture gratuit pour un ou plusieurs animaux sur votre ordinateur. Installation, matériel, erreurs courantes et données d’usage.",
    twitterDescription: "Avis SLEAP : suivi de posture gratuit de plusieurs animaux, entraîné sur votre ordinateur. Installation et points à vérifier.",
    audience: "Chercheurs et laboratoires qui analysent le comportement animal en vidéo et veulent savoir ce qu’implique l’installation de SLEAP",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP analyse",
    targetKeywords: [
      "SLEAP suivi de posture",
      "installer SLEAP",
      "SLEAP données d’usage",
      "analyse vidéo du comportement animal",
      "estimation de pose multi-animaux",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP est un logiciel gratuit et open source qui suit la posture d’un ou plusieurs animaux en vidéo, avec une interface d’annotation et d’entraînement pour Windows, macOS et Linux.** Selon son code source, l’interface partage des données d’usage par défaut ; lancez-le avec `--no-usage-data` ou décochez « Share usage data » dans le menu Help pour l’empêcher.",
    quickAnswerTop: {
      fr: {
        question: "Que vérifier avant d’installer SLEAP ?",
        answer: "Décidez si vous acceptez le signalement d’usage et si une installation Python en terminal vous convient. Les instructions officielles ne proposent pas d’installateur à double-cliquer.",
        bullets: [
          "Suivi gratuit et open source d’un ou plusieurs animaux, sur votre ordinateur.",
          "Installation avec le gestionnaire de paquets uv ou avec pip.",
          "Python 3.11 à 3.13 ; la 3.14 n’est pas encore prise en charge.",
          "Aucun GPU requis pour l’installation : une version CPU existe.",
          "Licence BSD 3-Clause Clear, sans droits de brevet."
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
        label: "Avant d’installer SLEAP",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que SLEAP ?",
        anchor: "what-is"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer SLEAP",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Données d’usage et confidentialité",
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
            text: "SLEAP est un programme gratuit que vous entraînez à repérer chaque animal et chaque partie du corps sur chaque image d’une vidéo."
          },
          {
            type: "plain-terms",
            text: "Vous annotez quelques images à la main, entraînez un modèle sur votre machine, le laissez annoter le reste puis corrigez ses erreurs."
          }
        ],
        items: [
          "Maintenance : la dernière version est [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6) du 20 octobre 2026 et le dernier commit sur GitHub date du 29 décembre 2026.",
          "Déroulé : annotation, entraînement, suivi et relecture dans une seule interface.",
          "Moteurs : sleap-nn (PyTorch) pour l’entraînement et sleap-io pour les fichiers de données.",
          "Anciens projets : la version 1.4.1 et les précédentes ont une documentation séparée."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le site, la documentation et le code source de SLEAP. PromptQuorum n’a ni installé, ni exécuté, ni mesuré SLEAP."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer SLEAP",
        content: "**Quatre points que la page d’accueil du projet ne met pas en avant.**",
        items: [
          "Données d’usage : dans le [code source](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py), elles sont activées par défaut ; le détail figure plus bas, à la section confidentialité.",
          "Problème connu, signalé par un utilisateur : selon le [ticket 2920](https://github.com/talmolab/sleap/issues/2920), le backend vidéo PyAV pouvait renvoyer une image plus tardive que demandée dans de longs fichiers AVI H.264, sans avertissement. Il a été fermé le 28 décembre 2026 après un [correctif dans sleap-io](https://github.com/talmolab/sleap-io/pull/661) ; au 1er janvier 2027, aucune version publiée de sleap-io ne le contenait ; vérifiez l’alignement des images pour ce type d’enregistrement.",
          "Prudence : la [licence Clear BSD](https://github.com/talmolab/sleap/blob/develop/LICENSE) précise qu’elle n’accorde aucune licence de brevet, expresse ou implicite. Consultez votre service juridique ou de valorisation avant un usage commercial.",
          "Alternatives : [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut), autre boîte à outils open source d’estimation de pose, et [Labelme](/fr/power-local-llm/labelme-review) si vous n’annotez que des images."
        ],
        note: "Statut du ticket lu le 1er janvier 2027."
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que SLEAP ?",
        content: [
          "**SLEAP (Social LEAP Estimates Animal Poses) est un framework d’apprentissage profond qui suit en vidéo la posture d’animaux de tout type et en tout nombre.** Il est décrit dans un [article de Nature Methods de 2022](https://www.nature.com/articles/s41592-022-01426-1) et présenté comme le successeur de LEAP, conçu pour un seul animal.",
          "Selon le README, il est né dans les laboratoires Murthy et Shaevitz de l’université de Princeton et est aujourd’hui développé et maintenu au Talmo Lab du Salk Institute for Biological Studies."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**SLEAP est gratuit, sous forme de paquet Python ; les instructions officielles passent par le terminal.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Tous les systèmes",
            "Comment l’obtenir": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            Option: "Lancer l’interface",
            "Comment l’obtenir": "`sleap` ou `sleap-label`"
          },
          {
            Option: "Voir ou annoter seul",
            "Comment l’obtenir": "`uvx sleap labels.slp`, sans installation"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[sleap.ai](https://sleap.ai)"
          },
          {
            Option: "Guide d’installation",
            "Comment l’obtenir": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit, BSD 3-Clause Clear"
          }
        ],
        note: "D’après le guide, l’entraînement et l’inférence exigent l’installation complète avec l’extra nn."
      },
      setup: {
        id: "setup",
        title: "Installer SLEAP",
        content: [
          "**Un gestionnaire de paquets et une commande, selon le guide d’installation.**"
        ],
        numberedItems: [
          "Installez le gestionnaire uv puis rouvrez le terminal.",
          "Exécutez `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`.",
          "Lancez l’interface avec `sleap`.",
          "Vérifiez les paquets et la détection du GPU avec `sleap doctor`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Entraîner sur votre vidéo.** Annotez quelques images, entraînez un modèle, laissez-le prédire le reste et corrigez.",
          "**Consulter un projet sans installer.** Exécutez `uvx sleap labels.slp`.",
          "**Analyser les résultats.** Le notebook d’analyse montre comment traiter les données de posture en Python."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**Le guide laisse uv choisir la version de PyTorch adaptée à votre matériel.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que disent les sources": "Windows, macOS, Linux"
          },
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.11, 3.12 ou 3.13"
          },
          {
            "Élément": "GPU NVIDIA",
            "Ce que disent les sources": "Versions CUDA 11.8, 12.8 ou 13.0"
          },
          {
            "Élément": "GPU AMD ou Intel",
            "Ce que disent les sources": "Versions ROCm ou XPU"
          },
          {
            "Élément": "Sans GPU",
            "Ce que disent les sources": "Version CPU disponible"
          },
          {
            "Élément": "Usage à distance",
            "Ce que disent les sources": "Guides Colab et exécution distante"
          }
        ],
        note: "Les pages consultées n’indiquent pas de minimum de RAM, de VRAM ou de disque."
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les points suivants viennent du site du projet, du README et des notes de version.**"
        ],
        items: [
          "**Interface d’annotation.** Un cycle avec l’humain dans la boucle : annoter, entraîner, prédire, corriger et relire les trajectoires.",
          "**Un ou plusieurs animaux.** Estimation de pose simple ou multiple avec des stratégies top-down et bottom-up.",
          "**Vitesse, selon le projet.** Entraînement de 15 à 60 minutes sur un GPU pour un jeu de données typique et inférence par lots jusqu’à plus de 600 images par seconde.",
          "**Pour les développeurs.** API Python, outils en ligne de commande et bibliothèque sleap-io pour les fichiers .slp.",
          "**Version 1.6.6.** Version de maintenance de l’interface, avec des correctifs pour que « Entire video » et « Skip user labeled frames » fassent ce qu’ils annoncent."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Installer avec Python 3.14.** Pas encore pris en charge ; imposez 3.13 ou 3.12.",
          "**Vidéos au positionnement peu fiable.** La page d’aide conseille de réencoder : `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**Linux ne charge pas le plugin Qt « xcb » :** installez `libxcb-cursor0`.",
          "**Erreur « Could not open codec h264 » :** lancez une fois avec `sleap --video-backend ffmpeg`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Données d’usage et confidentialité",
        content: [
          "**L’interface de SLEAP envoie un petit rapport d’usage au démarrage, sauf si le réglage est désactivé.** D’après [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py), elle transmet à analytics.sleap.ai la version de SLEAP, celle de Python, le nom du dossier de l’environnement conda et la chaîne de plateforme du système. Les vidéos et les annotations ne font pas partie de cet envoi.",
          "La [page d’aide](https://docs.sleap.ai/latest/help/#usage) qualifie les données d’anonymes et dit que vous pouvez en autoriser la collecte (« may allow ») ; dans le code source, la préférence est pourtant déjà activée. Pour l’arrêter, décochez Help, Improve SLEAP, Share usage data, ou lancez `sleap-label --no-usage-data`. Selon cette page, l’API Python et la ligne de commande ne partagent aucune donnée d’usage."
        ],
        callouts: [
          {
            type: "note",
            text: "Lecture du code de la branche develop le 25 décembre 2026 ; il ne montre pas ce que le serveur destinataire conserve."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        content: [
          "**Choisissez selon ce que vous devez repérer : des animaux en mouvement ou des objets sur des images fixes.**"
        ],
        columns: [
          "Outil",
          "Licence",
          "Adapté si",
          "Différence"
        ],
        rows: [
          {
            Outil: "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            Licence: "LGPL-3.0",
            "Adapté si": "Vous voulez une autre option",
            "Différence": "Projet open source distinct de pose"
          },
          {
            Outil: "[Labelme](/fr/power-local-llm/labelme-review)",
            Licence: "Code GPL-3.0, appli payante",
            "Adapté si": "Vous annotez des images",
            "Différence": "Trace des formes, sans suivi vidéo"
          }
        ],
        note: "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un GPU pour SLEAP ?",
            a: "Aucun GPU n’est requis pour l’installer, une version CPU existe, et la consultation ou l’annotation passe par uvx. Les durées d’entraînement du projet valent pour un GPU ; sur CPU, comptez plus long, le projet ne donne pas de chiffre."
          },
          {
            q: "Puis-je ouvrir un projet d’une ancienne version de SLEAP ?",
            a: "La version 1.5 est passée de TensorFlow à PyTorch et publie un guide de migration ; les utilisateurs de la 1.4.1 ou antérieure sont renvoyés vers l’ancienne documentation. Sauvegardez un projet avant de l’ouvrir dans une version plus récente."
          },
          {
            q: "Ma vidéo quitte-t-elle mon ordinateur ?",
            a: "L’envoi d’usage présent dans le code ne contient ni vidéo ni annotations. Si vous entraînez sur Colab ou une autre machine distante, vos données s’y trouvent."
          },
          {
            q: "Comment signaler un bug ?",
            a: "Utilisez les tickets GitHub pour les bugs et GitHub Discussions pour les questions ; le README renvoie vers les deux."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SLEAP est un outil entretenu et issu de la recherche, pour les laboratoires qui veulent suivre plusieurs animaux sur leur propre matériel et acceptent une installation en terminal. Avant de le déployer, réglez le partage des données d’usage, vérifiez la licence avec votre établissement en cas d’usage commercial possible et contrôlez l’alignement des images des longs AVI."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de SLEAP](https://sleap.ai), consulté le 25 décembre 2026.",
          "[Guide d’installation](https://docs.sleap.ai/latest/installation/) et [aide sur les données d’usage](https://docs.sleap.ai/latest/help/#usage), consultés le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/talmolab/sleap) : README, licence, code et [version v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[Ticket #2920 (fermé le 28 décembre 2026)](https://github.com/talmolab/sleap/issues/2920), signalement d’un utilisateur."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Analyse de Labelme](/fr/power-local-llm/labelme-review) : annotation d’images avec des modèles d’IA hors ligne.",
          "[Annuaire des logiciels de LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    heroImage: "/images/sleap-review-hero-ja.webp",
    title: "SLEAPレビュー：複数の動物の姿勢を自分のPCで追跡する無料ツール",
    seoTitle: "SLEAPレビュー：複数動物の姿勢を無料で追跡",
    intro: "SLEAPは、動画内の1匹または複数の動物の体の部位を追跡することを学習するオープンソースソフトで、[Salk研究所のTalmo Lab](https://github.com/talmolab/sleap)が開発しています。少数のフレームにラベルを付け、自分のPCでモデルを学習させ、誤りを直します。本レビューは公式サイト、ドキュメント、ソースコードに基づきます。",
    metaDescription: "SLEAPレビュー：1匹から複数の動物の姿勢を自分のPCで追跡する無料ツール。導入手順、対応ハードウェア、よくあるミス、利用データの設定を解説します。",
    twitterDescription: "SLEAPレビュー：自分のPCで学習させる無料の複数動物姿勢追跡。導入手順と事前の確認点。",
    audience: "動物の行動を映像で解析し、SLEAPの導入に何が必要かを知りたい研究者・研究室",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP レビュー",
    targetKeywords: [
      "SLEAP 姿勢推定",
      "SLEAP インストール",
      "SLEAP 利用データ",
      "動物行動 映像解析",
      "複数動物 ポーズ推定",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAPは、動画内の1匹または複数の動物の姿勢を追跡する無料のオープンソースソフトで、Windows、macOS、Linux向けのラベル付けと学習の画面を備えます。**ソースコードによると、画面は初期状態で利用データを共有します。止めるには`--no-usage-data`で起動するか、Helpメニューの「Share usage data」を外してください。",
    quickAnswerTop: {
      ja: {
        question: "SLEAPを入れる前に何を確認すべきですか？",
        answer: "利用状況の送信を許容するか、ターミナルでのPythonインストールが可能かを決めてください。公式の手順にダブルクリック型のインストーラーはありません。",
        bullets: [
          "1匹または複数の動物を自分のPCで追跡できる、無料のオープンソースです。",
          "パッケージマネージャーuvまたはpipで導入します。",
          "Pythonは3.11〜3.13。3.14は未対応です。",
          "インストールにGPUは必須ではなく、CPU版があります。",
          "ライセンスはBSD 3-Clause Clearで、特許権は付与されません。"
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
        label: "SLEAPをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "SLEAPとは？",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "SLEAPのインストール",
        anchor: "setup"
      },
      {
        label: "利用例",
        anchor: "usage"
      },
      {
        label: "必要環境",
        anchor: "requirements"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "利用データとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合・代替ツール",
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
            text: "SLEAPは、映像の各フレームで個体と体の部位の位置を印付けするよう学習させる無料ソフトです。"
          },
          {
            type: "plain-terms",
            text: "数フレームを手作業でラベル付けし、手元でモデルを学習させ、残りを自動ラベル付けして誤りを直します。"
          }
        ],
        items: [
          "メンテナンス：最新リリースは2026年10月20日の[v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6)、GitHubの最新コミットは2026年12月29日です。",
          "作業の流れ：ラベル付け、学習、追跡、確認を1つのGUIで行います。",
          "基盤：学習はsleap-nn（PyTorch）、データファイルはsleap-ioが担います。",
          "旧プロジェクト：1.4.1以前には別の旧版ドキュメントがあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "SLEAPの公式サイト、ドキュメント、ソースコードに基づきます。PromptQuorumはSLEAPをインストール・実行・計測していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SLEAPをインストールする前に",
        content: "**公式サイトの冒頭では目立たない4つの点です。**",
        items: [
          "利用データ：[ソースコード](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)では初期値がオンです。詳細は下のプライバシーの節をご覧ください。",
          "既知の問題（利用者の報告）：[issue 2920](https://github.com/talmolab/sleap/issues/2920)は、長いH.264 AVIでPyAVバックエンドが指定より後のフレームを警告なしに返すことがあるとしています。[sleap-ioの修正](https://github.com/talmolab/sleap-io/pull/661)を受けて2026年12月28日に閉じられましたが、2027年1月1日時点でこの修正を含むsleap-ioのリリースはないため、該当する録画はフレームの対応を確認してください。",
          "注意：[Clear BSDライセンス](https://github.com/talmolab/sleap/blob/develop/LICENSE)は、明示・黙示を問わず特許ライセンスを付与しないと定めています。商用利用の前に法務や技術移転部門に確認してください。",
          "代替候補：別のオープンソース姿勢推定ツールキット[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)、画像の注釈だけなら[Labelme](/ja/power-local-llm/labelme-review)。"
        ],
        note: "issueの状態は2027年1月1日に確認。"
      },
      overview: {
        id: "what-is",
        title: "SLEAPとは？",
        content: [
          "**SLEAP（Social LEAP Estimates Animal Poses）は、種類や数を問わず動物の姿勢を映像で追跡する深層学習フレームワークです。** [2022年のNature Methods論文](https://www.nature.com/articles/s41592-022-01426-1)で説明され、単一個体用ツールLEAPの後継とされています。",
          "READMEによると、プリンストン大学のMurthy研究室とShaevitz研究室で生まれ、現在はSalk生物学研究所のTalmo Labが開発・保守しています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**SLEAPは無料のPythonパッケージで、公式手順はターミナルを使います。**"
        ],
        columns: [
          "方法",
          "入手手順"
        ],
        rows: [
          {
            "方法": "全OS共通",
            "入手手順": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            "方法": "GUIの起動",
            "入手手順": "`sleap` または `sleap-label`"
          },
          {
            "方法": "閲覧・注釈のみ",
            "入手手順": "`uvx sleap labels.slp`（インストール不要）"
          },
          {
            "方法": "公式サイト",
            "入手手順": "[sleap.ai](https://sleap.ai)"
          },
          {
            "方法": "導入ガイド",
            "入手手順": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            "方法": "ソースコード",
            "入手手順": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            "方法": "価格",
            "入手手順": "無料（BSD 3-Clause Clear）"
          }
        ],
        note: "導入ガイドによると、学習と推論にはnnを含む完全なインストールが必要です。"
      },
      setup: {
        id: "setup",
        title: "SLEAPのインストール",
        content: [
          "**インストールガイドによると、パッケージマネージャーとコマンド1つです。**"
        ],
        numberedItems: [
          "パッケージマネージャーuvを入れ、ターミナルを開き直します。",
          "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`を実行します。",
          "`sleap`で画面を起動します。",
          "`sleap doctor`でパッケージとGPUの認識を確認します。"
        ]
      },
      usage: {
        id: "usage",
        title: "利用例",
        items: [
          "**自分の動画で学習。**少数のフレームにラベルを付け、学習させ、残りを予測させて修正します。",
          "**インストールせずに確認。**`uvx sleap labels.slp`を実行します。",
          "**結果の解析。**解析ノートブックがPythonでの姿勢データの扱い方を示します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要環境",
        itemHeadings: true,
        content: [
          "**導入ガイドでは、uvがハードウェアに合うPyTorchを選びます。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "OS",
            "情報源の記載": "Windows、macOS、Linux"
          },
          {
            "項目": "Python",
            "情報源の記載": "3.11、3.12、3.13"
          },
          {
            "項目": "NVIDIA GPU",
            "情報源の記載": "CUDA 11.8・12.8・13.0版"
          },
          {
            "項目": "AMD・Intel GPU",
            "情報源の記載": "ROCm版またはXPU版"
          },
          {
            "項目": "GPUなし",
            "情報源の記載": "CPU版あり"
          },
          {
            "項目": "リモート利用",
            "情報源の記載": "Colabとリモート実行の手引きあり"
          }
        ],
        note: "確認したページには、RAM、VRAM、ディスク容量の最低値は記載されていません。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はプロジェクトのサイト、README、リリースノートによる内容です。**"
        ],
        items: [
          "**ラベル付けGUI。** 人が関与する流れで、ラベル付け、学習、予測、修正、軌跡の確認を行います。",
          "**単数・複数の個体。** トップダウンとボトムアップの学習方式で姿勢を推定します。",
          "**速度（プロジェクトの公表値）。**典型的なデータセットでGPU1基なら学習15〜60分、バッチ推論は毎秒600フレーム超。",
          "**開発者向け。** Python API、コマンドラインツール、.slpファイル用のsleap-ioライブラリがあります。",
          "**バージョン1.6.6。** GUIの保守リリースで、「Entire video」と「Skip user labeled frames」が表示どおりに動くよう修正されています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**Python 3.14で導入する。**未対応です。3.13か3.12を指定します。",
          "**シークが不安定な動画。**ヘルプは再エンコードを勧めています：`ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`。",
          "**LinuxでQtの「xcb」プラグインが読めない：**`libxcb-cursor0`を入れます。",
          "**「Could not open codec h264」で失敗：**一度`sleap --video-backend ffmpeg`で起動します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "利用データとプライバシー",
        content: [
          "**SLEAPのGUIは、設定がオフでない限り、起動時に小さな利用レポートを送信します。** [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py)によると、SLEAPとPythonのバージョン、conda環境フォルダー名、OSのプラットフォーム文字列がanalytics.sleap.aiへ送られます。この送信内容に映像やラベルは含まれません。",
          "[ヘルプページ](https://docs.sleap.ai/latest/help/#usage)はデータを匿名とし、収集を許可できる（may allow）と説明していますが、ソースコードの設定は最初からオンです。止めるにはHelp、Improve SLEAPのShare usage dataのチェックを外すか、`sleap-label --no-usage-data`で起動します。同ページによると、Python APIとコマンドラインは利用データを送信しません。"
        ],
        callouts: [
          {
            type: "note",
            text: "2026年12月25日にdevelopブランチのコードを確認したもので、受信側サーバーが何を保存するかは分かりません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合・代替ツール",
        itemHeadings: true,
        content: [
          "**動く動物を追うのか、静止画の物体を印付けするのかで選びます。**"
        ],
        columns: [
          "ツール",
          "ライセンス",
          "向く場面",
          "違い"
        ],
        rows: [
          {
            "ツール": "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            "ライセンス": "LGPL-3.0",
            "向く場面": "別の選択肢を探すとき",
            "違い": "独立した姿勢推定のOSSプロジェクト"
          },
          {
            "ツール": "[Labelme](/ja/power-local-llm/labelme-review)",
            "ライセンス": "コードはGPL-3.0、アプリ有料",
            "向く場面": "静止画に注釈するとき",
            "違い": "図形を描く道具で映像追跡ではない"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "SLEAPにGPUは必要ですか？",
            a: "インストールにGPUは不要でCPU版があり、閲覧や注釈はuvxで行えます。公表されている学習時間はGPUのもので、CPUではより長くかかります。CPUの数値は示されていません。"
          },
          {
            q: "旧バージョンのプロジェクトは開けますか？",
            a: "1.5でTensorFlowからPyTorchに移行し、移行ガイドが公開されています。1.4.1以前の利用者は旧版ドキュメントへ案内されます。新しい版で開く前にバックアップしてください。"
          },
          {
            q: "映像は外部に送られますか？",
            a: "ソースコード上の利用データに映像やラベルは含まれません。Colabなどの外部マシンで学習する場合、データはそちらに置かれます。"
          },
          {
            q: "不具合はどこに報告しますか？",
            a: "不具合はGitHubのIssues、質問はGitHub Discussionsです。READMEに両方のリンクがあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "SLEAPは、自分のハードウェアで複数の動物の姿勢を追跡したく、ターミナルでの導入に抵抗のない研究室に向く、保守の続く研究発のツールです。導入前に利用データの設定を決め、商用利用の可能性があれば所属機関とライセンスを確認し、長いAVI録画ではフレームの対応を検証してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[SLEAP公式サイト](https://sleap.ai)（2026年12月25日確認）",
          "[導入ガイド](https://docs.sleap.ai/latest/installation/)と[利用データのヘルプ](https://docs.sleap.ai/latest/help/#usage)（2026年12月25日確認）",
          "[GitHubリポジトリ](https://github.com/talmolab/sleap)：README、ライセンス、ソース、[v1.6.6リリース](https://github.com/talmolab/sleap/releases/tag/v1.6.6)",
          "[Issue #2920（2026年12月28日クローズ）](https://github.com/talmolab/sleap/issues/2920)（利用者の報告）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Labelmeレビュー](/ja/power-local-llm/labelme-review)：オフラインAIモデルでの画像注釈。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    heroImage: "/images/sleap-review-hero-pt.webp",
    title: "Análise do SLEAP: rastreamento de poses de vários animais grátis e local",
    seoTitle: "Análise do SLEAP: poses de vários animais grátis",
    intro: "O SLEAP é um software de código aberto que aprende a acompanhar as partes do corpo de um ou vários animais em vídeo, desenvolvido pelo [Talmo Lab do Salk Institute](https://github.com/talmolab/sleap). Você rotula alguns quadros, treina um modelo no seu computador e corrige os erros. Esta análise se baseia no site, na documentação e no código-fonte.",
    metaDescription: "Análise do SLEAP: rastreamento de poses grátis para um ou vários animais no seu computador. Instalação, hardware, erros comuns e dados de uso.",
    twitterDescription: "Análise do SLEAP: rastreamento grátis de poses de vários animais, treinado no seu computador. Instalação e o que conferir.",
    audience: "Pesquisadores e laboratórios que analisam comportamento animal em vídeo e querem saber o que a instalação do SLEAP envolve",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP análise",
    targetKeywords: [
      "SLEAP rastreamento de pose",
      "instalar SLEAP",
      "SLEAP dados de uso",
      "análise de comportamento animal em vídeo",
      "estimativa de pose de vários animais",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**O SLEAP é um software gratuito e de código aberto que acompanha as poses de um ou vários animais em vídeo, com interface de rotulagem e treino para Windows, macOS e Linux.** Segundo o código-fonte, a interface compartilha dados de uso por padrão; inicie com `--no-usage-data` ou desmarque \"Share usage data\" no menu Help para impedir.",
    quickAnswerTop: {
      pt: {
        question: "O que verificar antes de instalar o SLEAP?",
        answer: "Decida se você aceita o aviso de uso e se uma instalação de Python pelo terminal funciona para você. As instruções oficiais não trazem instalador de clique duplo.",
        bullets: [
          "Rastreamento gratuito e de código aberto de um ou vários animais, no seu computador.",
          "Instalação com o gerenciador de pacotes uv ou com pip.",
          "Python 3.11 a 3.13; a 3.14 ainda não é suportada.",
          "Não é preciso GPU para instalar: existe versão para CPU.",
          "Licença BSD 3-Clause Clear, sem direitos de patente."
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
        label: "Antes de instalar o SLEAP",
        anchor: "before-you-install"
      },
      {
        label: "O que é o SLEAP?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Instalar o SLEAP",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Dados de uso e privacidade",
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
            text: "O SLEAP é um programa gratuito que você treina para marcar a posição de cada animal e parte do corpo em todos os quadros de um vídeo."
          },
          {
            type: "plain-terms",
            text: "Você rotula alguns quadros à mão, treina um modelo na sua máquina, deixa que ele rotule o resto e corrige os erros."
          }
        ],
        items: [
          "Manutenção: o release mais recente é o [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6) de 20 de outubro de 2026, e o último commit no GitHub é de 29 de dezembro de 2026.",
          "Fluxo: rotulagem, treinamento, rastreamento e revisão em uma única interface.",
          "Motores: sleap-nn (PyTorch) para treinar e sleap-io para os arquivos de dados.",
          "Projetos antigos: a versão 1.4.1 e anteriores têm documentação separada."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site, na documentação e no código-fonte do SLEAP. A PromptQuorum não instalou, executou nem mediu o SLEAP."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o SLEAP",
        content: "**Quatro pontos que a página inicial do projeto não coloca em destaque.**",
        items: [
          "Dados de uso: no [código-fonte](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py), ficam ativados por padrão; os detalhes estão abaixo, em privacidade.",
          "Problema conhecido, relatado por usuário: a [issue 2920](https://github.com/talmolab/sleap/issues/2920) diz que o backend de vídeo PyAV podia devolver um quadro posterior ao pedido em arquivos AVI H.264 longos, sem aviso. Ela foi fechada em 28 de dezembro de 2026 após uma [correção no sleap-io](https://github.com/talmolab/sleap-io/pull/661); em 1º de janeiro de 2027 nenhum release do sleap-io a incluía, então confira o alinhamento dos quadros nesse tipo de gravação.",
          "Atenção: a [licença Clear BSD](https://github.com/talmolab/sleap/blob/develop/LICENSE) informa que não concede licença de patente, expressa ou implícita. Consulte o setor jurídico ou de transferência de tecnologia antes de uso comercial.",
          "Alternativas: [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut), outro conjunto de ferramentas aberto de estimativa de pose, e [Labelme](/pt/power-local-llm/labelme-review) quando você só precisa anotar imagens."
        ],
        note: "Status da issue lido em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is",
        title: "O que é o SLEAP?",
        content: [
          "**O SLEAP (Social LEAP Estimates Animal Poses) é um framework de aprendizado profundo para acompanhar em vídeo a pose de qualquer tipo e número de animais.** Está descrito em um [artigo da Nature Methods de 2022](https://www.nature.com/articles/s41592-022-01426-1) e o projeto o apresenta como sucessor do LEAP, voltado a um único animal.",
          "Segundo o README, foi criado nos laboratórios Murthy e Shaevitz da Universidade de Princeton e hoje é desenvolvido e mantido no Talmo Lab do Salk Institute for Biological Studies."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O SLEAP é gratuito, como pacote Python; as instruções oficiais usam o terminal.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Todos os sistemas",
            "Como obter": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            "Opção": "Abrir a interface",
            "Como obter": "`sleap` ou `sleap-label`"
          },
          {
            "Opção": "Só ver ou anotar",
            "Como obter": "`uvx sleap labels.slp`, sem instalar"
          },
          {
            "Opção": "Site",
            "Como obter": "[sleap.ai](https://sleap.ai)"
          },
          {
            "Opção": "Guia de instalação",
            "Como obter": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis, BSD 3-Clause Clear"
          }
        ],
        note: "Segundo o guia, treinar e fazer inferência exigem a instalação completa com o extra nn."
      },
      setup: {
        id: "setup",
        title: "Instalar o SLEAP",
        content: [
          "**Um gerenciador de pacotes e um comando, segundo o guia de instalação.**"
        ],
        numberedItems: [
          "Instale o gerenciador uv e reabra o terminal.",
          "Execute `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`.",
          "Abra a interface com `sleap`.",
          "Confira pacotes e detecção de GPU com `sleap doctor`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Treinar com seu vídeo.** Rotule alguns quadros, treine um modelo, deixe-o prever o resto e corrija.",
          "**Ver um projeto sem instalar.** Execute `uvx sleap labels.slp`.",
          "**Analisar resultados.** O notebook de análise mostra como trabalhar com as poses em Python."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**O guia deixa o uv escolher a versão do PyTorch adequada ao seu hardware.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Windows, macOS, Linux"
          },
          {
            Item: "Python",
            "O que dizem as fontes": "3.11, 3.12 ou 3.13"
          },
          {
            Item: "GPU NVIDIA",
            "O que dizem as fontes": "Versões CUDA 11.8, 12.8 ou 13.0"
          },
          {
            Item: "GPU AMD ou Intel",
            "O que dizem as fontes": "Versões ROCm ou XPU"
          },
          {
            Item: "Sem GPU",
            "O que dizem as fontes": "Há versão para CPU"
          },
          {
            Item: "Uso remoto",
            "O que dizem as fontes": "Há guias para Colab e remoto"
          }
        ],
        note: "As páginas lidas não informam mínimos de RAM, VRAM ou disco."
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Os pontos abaixo vêm do site do projeto, do README e das notas de versão.**"
        ],
        items: [
          "**Interface de rotulagem.** Fluxo com pessoa no circuito: rotular, treinar, prever, corrigir e revisar trajetórias.",
          "**Um ou vários animais.** Estimativa de pose individual e múltipla com estratégias top-down e bottom-up.",
          "**Velocidade, segundo o projeto.** Treino de 15 a 60 minutos em uma GPU para um conjunto típico e inferência em lote de até mais de 600 quadros por segundo.",
          "**Para desenvolvedores.** API Python, ferramentas de linha de comando e a biblioteca sleap-io para arquivos .slp.",
          "**Versão 1.6.6.** Versão de manutenção da interface, com correções para que \"Entire video\" e \"Skip user labeled frames\" façam o que prometem."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Instalar com Python 3.14.** Ainda não há suporte; fixe 3.13 ou 3.12.",
          "**Vídeos sem busca confiável.** A ajuda sugere recodificar: `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**Linux não carrega o plugin Qt \"xcb\":** instale `libxcb-cursor0`.",
          "**Erro \"Could not open codec h264\":** inicie uma vez com `sleap --video-backend ffmpeg`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Dados de uso e privacidade",
        content: [
          "**A interface do SLEAP envia um pequeno relatório de uso ao iniciar, a menos que a opção esteja desligada.** Segundo o [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py), ela manda para analytics.sleap.ai a versão do SLEAP, a do Python, o nome da pasta do ambiente conda e a identificação da plataforma do sistema. Vídeos e rótulos não fazem parte desse envio.",
          "A [página de ajuda](https://docs.sleap.ai/latest/help/#usage) diz que os dados são anônimos e que você pode permitir a coleta (\"may allow\"); no código-fonte, porém, a preferência já vem ligada. Para parar, desmarque Help, Improve SLEAP, Share usage data, ou inicie com `sleap-label --no-usage-data`. Segundo a página, a API Python e a linha de comando não compartilham dados de uso."
        ],
        callouts: [
          {
            type: "note",
            text: "Leitura do código do ramo develop em 25 de dezembro de 2026; ele não mostra o que o servidor receptor armazena."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        content: [
          "**Escolha pelo que você precisa marcar: animais em movimento ou objetos em imagens paradas.**"
        ],
        columns: [
          "Ferramenta",
          "Licença",
          "Indicada se",
          "Diferença"
        ],
        rows: [
          {
            Ferramenta: "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            "Licença": "LGPL-3.0",
            "Indicada se": "Quer outra opção de pose",
            "Diferença": "Projeto aberto separado de pose"
          },
          {
            Ferramenta: "[Labelme](/pt/power-local-llm/labelme-review)",
            "Licença": "Código GPL-3.0, app pago",
            "Indicada se": "Anota imagens paradas",
            "Diferença": "Desenha formas; não rastreia vídeo"
          }
        ],
        note: "Confira as condições atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de GPU para usar o SLEAP?",
            a: "Não é preciso GPU para instalar, há uma versão para CPU, e ver ou anotar funciona pelo uvx. Os tempos de treino do projeto são para uma GPU; na CPU demora mais, e o projeto não informa um número."
          },
          {
            q: "Posso abrir projetos de uma versão antiga do SLEAP?",
            a: "A versão 1.5 trocou TensorFlow por PyTorch e publica um guia de migração; quem usa a 1.4.1 ou anterior é direcionado à documentação antiga. Faça uma cópia do projeto antes de abri-lo em uma versão nova."
          },
          {
            q: "Meu vídeo sai do computador?",
            a: "O envio de uso presente no código não contém vídeo nem rótulos. Se você treinar no Colab ou em outra máquina remota, seus dados ficarão lá."
          },
          {
            q: "Como relato um erro?",
            a: "Use as issues do GitHub para erros e o GitHub Discussions para dúvidas; o README traz os dois links."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O SLEAP é uma ferramenta mantida e vinda da pesquisa, para laboratórios que querem rastrear vários animais no próprio hardware e lidam com instalação pelo terminal. Antes de adotar, defina os dados de uso, confira a licença com sua instituição se houver chance de uso comercial e verifique o alinhamento de quadros em AVI longos."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do SLEAP](https://sleap.ai), consultado em 25 de dezembro de 2026.",
          "[Guia de instalação](https://docs.sleap.ai/latest/installation/) e [ajuda sobre dados de uso](https://docs.sleap.ai/latest/help/#usage), consultados em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/talmolab/sleap): README, licença, código e [versão v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[Issue #2920 (fechada em 28 de dezembro de 2026)](https://github.com/talmolab/sleap/issues/2920), relato de um usuário."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Labelme](/pt/power-local-llm/labelme-review): anotação de imagens com modelos de IA offline.",
          "[Diretório de software para LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    heroImage: "/images/sleap-review-hero-ar.webp",
    title: "مراجعة SLEAP: تتبع أوضاع عدة حيوانات مجانًا على حاسوبك",
    seoTitle: "مراجعة SLEAP: تتبع أوضاع الحيوانات مجانًا",
    intro: "SLEAP برنامج مفتوح المصدر يتعلم تتبع أجزاء جسم حيوان واحد أو عدة حيوانات في الفيديو، ويطوره [مختبر Talmo في معهد Salk](https://github.com/talmolab/sleap). تعلّم بضعة إطارات، وتدرّب نموذجًا على حاسوبك، ثم تصحح أخطاءه. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والشيفرة المصدرية.",
    metaDescription: "مراجعة SLEAP: تتبع مجاني لأوضاع حيوان أو عدة حيوانات على حاسوبك. خطوات التثبيت وخيارات العتاد والأخطاء الشائعة وإعداد بيانات الاستخدام.",
    twitterDescription: "مراجعة SLEAP: تتبع مجاني لأوضاع عدة حيوانات يُدرَّب على حاسوبك. التثبيت وما ينبغي فحصه.",
    audience: "الباحثون والمختبرات الذين يحلّلون سلوك الحيوان عبر الفيديو ويريدون معرفة ما يتطلبه تثبيت SLEAP",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP مراجعة",
    targetKeywords: [
      "SLEAP تتبع الوضعيات",
      "تثبيت SLEAP",
      "SLEAP بيانات الاستخدام",
      "تحليل سلوك الحيوان بالفيديو",
      "تقدير وضعية عدة حيوانات",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP برنامج مجاني مفتوح المصدر يتتبع أوضاع حيوان أو عدة حيوانات في الفيديو، بواجهة للتعليم والتدريب على Windows وmacOS وLinux.** وفق الشيفرة المصدرية تشارك الواجهة بيانات الاستخدام افتراضيًا؛ لإيقاف ذلك شغّله بـ `--no-usage-data` أو ألغِ تحديد \"Share usage data\" من قائمة Help.",
    quickAnswerTop: {
      ar: {
        question: "ما الذي ينبغي فحصه قبل تثبيت SLEAP؟",
        answer: "قرّر هل تقبل إرسال تقرير الاستخدام، وهل يناسبك تثبيت Python عبر الطرفية. التعليمات الرسمية لا تتضمن مثبّتاً بنقرة مزدوجة.",
        bullets: [
          "تتبع مجاني مفتوح المصدر لحيوان واحد أو عدة حيوانات على جهازك.",
          "يُثبَّت بمدير الحزم uv أو بواسطة pip.",
          "Python من 3.11 إلى 3.13؛ الإصدار 3.14 غير مدعوم بعد.",
          "لا يلزم GPU للتثبيت، إذ توجد نسخة للمعالج.",
          "الرخصة BSD 3-Clause Clear ولا تمنح حقوق براءات."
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
        label: "قبل تثبيت SLEAP",
        anchor: "before-you-install"
      },
      {
        label: "ما هو SLEAP؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "تثبيت SLEAP",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "بيانات الاستخدام والخصوصية",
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
            text: "SLEAP برنامج مجاني تدرّبه على تحديد موضع كل حيوان وكل جزء من جسمه في كل إطار من الفيديو."
          },
          {
            type: "plain-terms",
            text: "تضع العلامات يدوياً على بعض الإطارات، وتدرّب نموذجاً على جهازك، وتتركه يعلّم الباقي ثم تصحّح أخطاءه."
          }
        ],
        items: [
          "الصيانة: أحدث إصدار هو [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6) بتاريخ 20 أكتوبر 2026، وأحدث commit على GitHub بتاريخ 29 ديسمبر 2026.",
          "سير العمل: وضع العلامات والتدريب والتتبّع والمراجعة في واجهة واحدة.",
          "المحركات: sleap-nn (على PyTorch) للتدريب وsleap-io لملفات البيانات.",
          "المشاريع القديمة: للإصدار 1.4.1 وما قبله توثيق منفصل."
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى موقع SLEAP وتوثيقه وشيفرته. لم تقم PromptQuorum بتثبيت SLEAP أو تشغيله أو قياس أدائه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت SLEAP",
        content: "**أربعة أمور لا تتصدّر صفحة المشروع الرئيسية.**",
        items: [
          "بيانات الاستخدام: مفعّلة افتراضياً في [الشيفرة المصدرية](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)؛ التفاصيل في قسم الخصوصية أدناه.",
          "مشكلة معروفة بحسب بلاغ مستخدم: تذكر [المشكلة 2920](https://github.com/talmolab/sleap/issues/2920) أن خلفية الفيديو PyAV كانت قد تعيد إطارًا متأخرًا عن المطلوب في ملفات AVI الطويلة بترميز H.264 دون تحذير. أُغلقت في 28 ديسمبر 2026 بعد [إصلاح في sleap-io](https://github.com/talmolab/sleap-io/pull/661)؛ ولم يكن أي إصدار من sleap-io يتضمن الإصلاح في 1 يناير 2027، فتحقق من تطابق الإطارات في مثل هذه التسجيلات.",
          "احذر: تنص [رخصة Clear BSD](https://github.com/talmolab/sleap/blob/develop/LICENSE) على أنها لا تمنح أي ترخيص براءات صريح أو ضمني. استشر الجهة القانونية أو مكتب نقل التقنية قبل الاستخدام التجاري.",
          "البدائل: [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) وهي مجموعة أدوات مفتوحة أخرى لتقدير الوضعيات، و[Labelme](/ar/power-local-llm/labelme-review) إن كنت تحتاج فقط إلى تعليم الصور."
        ],
        note: "حالة المشكلة مقروءة في 1 يناير 2027."
      },
      overview: {
        id: "what-is",
        title: "ما هو SLEAP؟",
        content: [
          "**SLEAP (Social LEAP Estimates Animal Poses) إطار تعلّم عميق لتتبّع وضعية الحيوانات في الفيديو أياً كان نوعها أو عددها.** ووُصف في [ورقة في Nature Methods عام 2022](https://www.nature.com/articles/s41592-022-01426-1)، ويقدّمه المشروع خليفةً لأداة LEAP الخاصة بحيوان واحد.",
          "بحسب ملف README، نشأ في مختبري Murthy وShaevitz بجامعة Princeton، ويطوّره ويصونه اليوم مختبر Talmo في معهد Salk للدراسات البيولوجية."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**SLEAP مجاني على شكل حزمة Python، وتعتمد التعليمات الرسمية على الطرفية.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "كل الأنظمة",
            "طريقة الحصول": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            "الخيار": "تشغيل الواجهة",
            "طريقة الحصول": "`sleap` أو `sleap-label`"
          },
          {
            "الخيار": "العرض أو التعليم فقط",
            "طريقة الحصول": "`uvx sleap labels.slp` دون تثبيت"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[sleap.ai](https://sleap.ai)"
          },
          {
            "الخيار": "دليل التثبيت",
            "طريقة الحصول": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، BSD 3-Clause Clear"
          }
        ],
        note: "وفق الدليل، يتطلب التدريب والاستدلال التثبيت الكامل مع الإضافة nn."
      },
      setup: {
        id: "setup",
        title: "تثبيت SLEAP",
        content: [
          "**مدير حزم وأمر واحد وفق دليل التثبيت.**"
        ],
        numberedItems: [
          "ثبّت مدير الحزم uv ثم أعد فتح الطرفية.",
          "نفّذ `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`.",
          "شغّل الواجهة بالأمر `sleap`.",
          "تحقق من الحزم واكتشاف البطاقة بالأمر `sleap doctor`."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**التدريب على فيديوك.** علّم بضعة إطارات ودرّب نموذجًا واتركه يتنبأ بالباقي ثم صحح.",
          "**عرض مشروع دون تثبيت.** نفّذ `uvx sleap labels.slp`.",
          "**تحليل النتائج.** يوضح دفتر التحليل التعامل مع بيانات الأوضاع في Python."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**يترك الدليل لأداة uv اختيار نسخة PyTorch المناسبة لعتادك.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows وmacOS وLinux"
          },
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.11 أو 3.12 أو 3.13"
          },
          {
            "البند": "بطاقة NVIDIA",
            "ما تقوله المصادر": "نسخ CUDA 11.8 و12.8 و13.0"
          },
          {
            "البند": "بطاقة AMD أو Intel",
            "ما تقوله المصادر": "نسخ ROCm أو XPU"
          },
          {
            "البند": "دون GPU",
            "ما تقوله المصادر": "توجد نسخة للمعالج"
          },
          {
            "البند": "الاستخدام عن بُعد",
            "ما تقوله المصادر": "أدلة لـ Colab والتشغيل البعيد"
          }
        ],
        note: "لا تذكر الصفحات التي قرأناها حداً أدنى للذاكرة أو ذاكرة البطاقة أو القرص."
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**النقاط التالية مأخوذة من موقع المشروع وملف README وملاحظات الإصدارات.**"
        ],
        items: [
          "**واجهة وضع العلامات.** دورة بمشاركة الإنسان: تعليم وتدريب وتنبؤ وتصحيح ومراجعة المسارات.",
          "**حيوان واحد أو عدة حيوانات.** تقدير الوضعية باستراتيجيتي top-down وbottom-up.",
          "**السرعة وفق المشروع.** تدريب من 15 إلى 60 دقيقة على بطاقة رسومية واحدة لمجموعة بيانات نموذجية، واستدلال دفعي يصل إلى أكثر من 600 إطار في الثانية.",
          "**للمطورين.** واجهة Python برمجية وأدوات سطر أوامر ومكتبة sleap-io لملفات ‎.slp.",
          "**الإصدار 1.6.6.** إصدار صيانة للواجهة يتضمن إصلاحات كي يعمل \"Entire video\" و\"Skip user labeled frames\" كما يوحي اسمهما."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**التثبيت مع Python 3.14.** غير مدعوم بعد؛ حدّد 3.13 أو 3.12.",
          "**فيديو لا يقفز بين الإطارات بدقة.** تقترح صفحة المساعدة إعادة الترميز: `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**تعذّر تحميل إضافة Qt \"xcb\" على Linux:** ثبّت `libxcb-cursor0`.",
          "**فشل مع \"Could not open codec h264\":** شغّل مرة بـ `sleap --video-backend ffmpeg`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "بيانات الاستخدام والخصوصية",
        content: [
          "**ترسل واجهة SLEAP تقرير استخدام صغيراً عند بدء التشغيل ما لم يكن الإعداد متوقفاً.** ووفق [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py) ترسل إلى analytics.sleap.ai إصدار SLEAP وإصدار Python واسم مجلد بيئة conda وسلسلة منصة نظام التشغيل. ولا تدخل الفيديوهات أو العلامات ضمن هذا الإرسال.",
          "تصف [صفحة المساعدة](https://docs.sleap.ai/latest/help/#usage) البيانات بأنها مجهولة الهوية وتقول إن بإمكانك السماح بجمعها (\"may allow\")؛ لكن الإعداد في الشيفرة مفعّل مسبقاً. لإيقافه ألغِ تحديد Share usage data من Help ثم Improve SLEAP، أو شغّل `sleap-label --no-usage-data`. وتذكر الصفحة أن واجهة Python البرمجية وسطر الأوامر لا يشاركان بيانات الاستخدام."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه قراءة لشيفرة فرع develop في 25 ديسمبر 2026، ولا تبين ما يخزنه الخادم المستقبل."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        content: [
          "**اختر بحسب ما تريد تعليمه: حيوانات متحركة أم أجسام في صور ثابتة.**"
        ],
        columns: [
          "الأداة",
          "الرخصة",
          "مناسبة إذا",
          "الفرق"
        ],
        rows: [
          {
            "الأداة": "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            "الرخصة": "LGPL-3.0",
            "مناسبة إذا": "أردت خياراً آخر للوضعيات",
            "الفرق": "مشروع مفتوح مستقل لتقدير الوضعية"
          },
          {
            "الأداة": "[Labelme](/ar/power-local-llm/labelme-review)",
            "الرخصة": "الشيفرة GPL-3.0 والتطبيق مدفوع",
            "مناسبة إذا": "تعلّم صوراً ثابتة",
            "الفرق": "يرسم أشكالاً ولا يتتبّع الفيديو"
          }
        ],
        note: "تحقق من الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى GPU لاستخدام SLEAP؟",
            a: "لا يلزم GPU للتثبيت فهناك نسخة للمعالج، ويمكن العرض أو التعليم عبر uvx. أزمنة التدريب المعلنة تخص بطاقة رسومية، وعلى المعالج ستطول، ولا يذكر المشروع رقمًا."
          },
          {
            q: "هل أستطيع فتح مشاريع من إصدار قديم؟",
            a: "انتقل الإصدار 1.5 من TensorFlow إلى PyTorch ونشر دليل ترحيل؛ ويُحال مستخدمو 1.4.1 وما قبله إلى التوثيق القديم. انسخ المشروع احتياطياً قبل فتحه بإصدار أحدث."
          },
          {
            q: "هل يغادر الفيديو حاسوبي؟",
            a: "لا يتضمن تقرير الاستخدام في الشيفرة فيديو أو علامات. وإذا اخترت التدريب على Colab أو جهاز بعيد آخر فستكون بياناتك هناك."
          },
          {
            q: "كيف أبلّغ عن خطأ؟",
            a: "استخدم GitHub Issues للأخطاء وGitHub Discussions للأسئلة؛ ويربط ملف README بكليهما."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "SLEAP أداة مستمرة الصيانة نشأت في البحث العلمي، تناسب المختبرات التي تريد تتبع عدة حيوانات على عتادها وتقبل التثبيت عبر الطرفية. قبل اعتماده حدّد خيار بيانات الاستخدام، وراجع الترخيص مع مؤسستك إن كان الاستخدام التجاري ممكنًا، وتحقق من تطابق الإطارات في تسجيلات AVI الطويلة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع SLEAP](https://sleap.ai)، اطّلعنا عليه في 25 ديسمبر 2026.",
          "[دليل التثبيت](https://docs.sleap.ai/latest/installation/) و[صفحة المساعدة حول بيانات الاستخدام](https://docs.sleap.ai/latest/help/#usage)، في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/talmolab/sleap): ملف README والرخصة والشيفرة و[الإصدار v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[المسألة رقم 2920 (أُغلقت في 28 ديسمبر 2026)](https://github.com/talmolab/sleap/issues/2920)، بلاغ من مستخدم."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Labelme](/ar/power-local-llm/labelme-review): تعليم الصور بنماذج ذكاء اصطناعي دون اتصال.",
          "[دليل برمجيات LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/sleap-review-hero-zh.webp",
    title: "SLEAP评测：在自己电脑上免费追踪多只动物的姿态",
    seoTitle: "SLEAP评测：免费追踪多只动物姿态",
    intro: "SLEAP 是一款开源软件，可学习在视频中追踪一只或多只动物的身体部位，由 [Salk 研究所的 Talmo Lab](https://github.com/talmolab/sleap) 开发。你标注少量帧，在自己的电脑上训练模型，再纠正错误。本评测基于官网、文档和源代码。",
    metaDescription: "SLEAP评测：在自己电脑上免费追踪一只或多只动物姿态。介绍安装步骤、硬件选项、常见错误、两款替代工具，以及默认开启的使用数据共享设置的关闭方法。",
    twitterDescription: "SLEAP评测：在自己电脑上训练的免费多动物姿态追踪。安装步骤与使用前须知。",
    audience: "用视频分析动物行为、想了解安装 SLEAP 需要做什么的研究人员和实验室",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP 测评",
    targetKeywords: [
      "SLEAP 姿态追踪",
      "SLEAP 安装",
      "SLEAP 使用数据",
      "动物行为视频分析",
      "多动物姿态估计",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP 是一款免费开源软件，可在视频中追踪一只或多只动物的姿态，并提供适用于 Windows、macOS 和 Linux 的标注与训练界面。**根据源代码，界面默认共享使用数据；如需停止，请用 `--no-usage-data` 启动，或在 Help 菜单中取消勾选“Share usage data”。",
    quickAnswerTop: {
      zh: {
        question: "安装 SLEAP 前应该检查什么？",
        answer: "先决定是否接受使用数据上报，以及能否在终端里安装 Python 软件。官方说明中没有双击即装的安装包。",
        bullets: [
          "免费开源，可在自己的电脑上追踪一只或多只动物。",
          "用包管理器 uv 或 pip 安装。",
          "需要 Python 3.11 至 3.13，暂不支持 3.14。",
          "安装不强制要求 GPU，提供 CPU 版本。",
          "许可证为 BSD 3-Clause Clear，不授予专利权利。"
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
        label: "安装 SLEAP 之前",
        anchor: "before-you-install"
      },
      {
        label: "SLEAP 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装 SLEAP",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "使用数据与隐私",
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
        label: "延伸阅读",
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
            text: "SLEAP 是一款免费程序，你训练它在视频每一帧中标出每只动物及其身体部位的位置。"
          },
          {
            type: "plain-terms",
            text: "手动标注少量帧，在自己的机器上训练模型，让它标注其余部分，再纠正错误。"
          }
        ],
        items: [
          "维护情况：最新版本是 2026 年 10 月 20 日的 [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6)，GitHub 上的最新提交为 2026 年 12 月 29 日。",
          "工作流程：在一个界面内完成标注、训练、追踪和校对。",
          "后端：sleap-nn（PyTorch）负责训练，sleap-io 处理数据文件。",
          "旧项目：1.4.1 及更早版本有单独的旧版文档。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 SLEAP 网站、文档和源代码。PromptQuorum 未安装、运行或实测 SLEAP。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 SLEAP 之前",
        content: "**项目首页没有放在前面的四件事。**",
        items: [
          "使用数据：[源代码](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)中默认开启，详见下文隐私部分。",
          "已知问题（用户报告）：[issue 2920](https://github.com/talmolab/sleap/issues/2920) 称 PyAV 视频后端在较长的 H.264 AVI 文件中可能在无提示的情况下返回比请求更靠后的帧。该问题在 [sleap-io 修复](https://github.com/talmolab/sleap-io/pull/661) 后于 2026 年 12 月 28 日关闭；截至 2027 年 1 月 1 日，尚无包含该修复的 sleap-io 版本发布，此类录像请检查帧对齐。",
          "注意：[Clear BSD 许可证](https://github.com/talmolab/sleap/blob/develop/LICENSE)写明不授予任何明示或默示的专利许可。商业使用前请咨询法务或技术转移部门。",
          "替代方案：另一个开源姿态估计工具箱 [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)；如果只需标注图片，可用 [Labelme](/zh/power-local-llm/labelme-review)。"
        ],
        note: "issue 状态读取于 2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is",
        title: "SLEAP 是什么？",
        content: [
          "**SLEAP（Social LEAP Estimates Animal Poses）是一个深度学习框架，可在视频中追踪任意种类、任意数量动物的姿态。** 相关方法发表于 [2022 年 Nature Methods 论文](https://www.nature.com/articles/s41592-022-01426-1)，项目称其为单动物工具 LEAP 的继任者。",
          "据 README，它诞生于普林斯顿大学的 Murthy 与 Shaevitz 实验室，现由 Salk 生物研究所的 Talmo Lab 开发和维护。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**SLEAP 以 Python 软件包形式免费提供，官方步骤在终端中完成。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "所有系统",
            "获取方法": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            "方式": "启动界面",
            "获取方法": "`sleap` 或 `sleap-label`"
          },
          {
            "方式": "仅查看或标注",
            "获取方法": "`uvx sleap labels.slp`，无需安装"
          },
          {
            "方式": "官网",
            "获取方法": "[sleap.ai](https://sleap.ai)"
          },
          {
            "方式": "安装指南",
            "获取方法": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            "方式": "源代码",
            "获取方法": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            "方式": "价格",
            "获取方法": "免费（BSD 3-Clause Clear）"
          }
        ],
        note: "安装指南称，训练和推理需要带 nn 附加组件的完整安装。"
      },
      setup: {
        id: "setup",
        title: "安装 SLEAP",
        content: [
          "**安装指南显示：一个包管理器、一条命令。**"
        ],
        numberedItems: [
          "安装包管理器 uv 后重新打开终端。",
          "运行 `uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`。",
          "用 `sleap` 启动界面。",
          "用 `sleap doctor` 检查软件包和 GPU 识别。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**用自己的视频训练。**标注少量帧，训练模型，让其预测其余部分并纠正。",
          "**无需安装查看项目。**运行 `uvx sleap labels.slp`。",
          "**分析结果。**分析笔记本演示如何用 Python 处理姿态数据。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        itemHeadings: true,
        content: [
          "**按照安装指南，uv 会根据你的硬件选择 PyTorch 版本。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "操作系统",
            "来源说明": "Windows、macOS、Linux"
          },
          {
            "项目": "Python",
            "来源说明": "3.11、3.12 或 3.13"
          },
          {
            "项目": "NVIDIA 显卡",
            "来源说明": "CUDA 11.8、12.8 或 13.0 版本"
          },
          {
            "项目": "AMD 或 Intel 显卡",
            "来源说明": "ROCm 或 XPU 版本"
          },
          {
            "项目": "无 GPU",
            "来源说明": "提供 CPU 版本"
          },
          {
            "项目": "远程使用",
            "来源说明": "有 Colab 和远程运行指南"
          }
        ],
        note: "所查页面未给出内存、显存或磁盘的最低要求。"
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下内容来自项目官网、README 和版本说明。**"
        ],
        items: [
          "**标注界面。** 人工参与的循环流程：标注、训练、预测、纠正并校对轨迹。",
          "**单只或多只动物。** 支持自顶向下和自底向上两种训练策略。",
          "**速度（项目数据）。**典型数据集在单块 GPU 上训练 15 至 60 分钟，批量推理每秒超过 600 帧。",
          "**面向开发者。** 提供 Python API、命令行工具，以及处理 .slp 文件的 sleap-io 库。",
          "**1.6.6 版。** 图形界面维护版本，包括让“Entire video”和“Skip user labeled frames”按名称所示工作的修复。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用 Python 3.14 安装。**尚不支持，请指定 3.13 或 3.12。",
          "**视频无法可靠定位。**帮助页建议重新编码：`ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`。",
          "**Linux 无法加载 Qt “xcb” 插件：**安装 `libxcb-cursor0`。",
          "**报错 “Could not open codec h264”：**用 `sleap --video-backend ffmpeg` 启动一次。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "使用数据与隐私",
        content: [
          "**只要该选项未关闭，SLEAP 图形界面启动时就会发送一份简短的使用报告。** 据 [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py)，它会向 analytics.sleap.ai 发送 SLEAP 版本、Python 版本、conda 环境文件夹名称和操作系统平台字符串。发送内容中不包含视频和标注。",
          "[帮助页面](https://docs.sleap.ai/latest/help/#usage)称这些数据是匿名的，并表示你“可以允许”收集；但在源代码中该偏好设置一开始就是开启的。要停止，请在 Help、Improve SLEAP 中取消勾选 Share usage data，或用 `sleap-label --no-usage-data` 启动。该页面称 Python API 和命令行工具不会发送使用数据。"
        ],
        callouts: [
          {
            type: "note",
            text: "此处为 2026 年 12 月 25 日对 develop 分支代码的阅读，无法说明接收服务器保存什么。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        content: [
          "**按需要标记的对象来选：运动中的动物，还是静态图片里的物体。**"
        ],
        columns: [
          "工具",
          "许可证",
          "适用情形",
          "区别"
        ],
        rows: [
          {
            "工具": "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            "许可证": "LGPL-3.0",
            "适用情形": "想要另一种姿态方案",
            "区别": "独立的开源姿态估计项目"
          },
          {
            "工具": "[Labelme](/zh/power-local-llm/labelme-review)",
            "许可证": "源码 GPL-3.0，应用收费",
            "适用情形": "标注静态图片",
            "区别": "绘制图形，不做视频姿态追踪"
          }
        ],
        note: "请在各项目页面核对当前条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "使用 SLEAP 需要 GPU 吗？",
            a: "安装不需要 GPU，有 CPU 版本，查看或标注可通过 uvx 完成。项目给出的训练时间针对单块 GPU，CPU 训练会更久，项目未给出 CPU 数据。"
          },
          {
            q: "旧版 SLEAP 的项目能打开吗？",
            a: "1.5 版从 TensorFlow 转到 PyTorch 并提供迁移指南；1.4.1 及更早版本用户被引导到旧版文档。用新版本打开前请先备份项目。"
          },
          {
            q: "我的视频会离开电脑吗？",
            a: "源代码中的使用数据不含视频或标注。如果你选择在 Colab 或其他远程机器上训练，数据就会位于那里。"
          },
          {
            q: "如何报告问题？",
            a: "程序错误提交到 GitHub Issues，问题讨论使用 GitHub Discussions，README 中有链接。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "SLEAP 是持续维护、源自科研的工具，适合想在自己硬件上追踪多只动物、且能接受终端安装的实验室。部署前请决定是否共享使用数据；如可能商用，请与所在机构确认许可；长 AVI 录像请核对帧对齐。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[SLEAP 网站](https://sleap.ai)，查阅日期：2026年12月25日。",
          "[安装指南](https://docs.sleap.ai/latest/installation/)和[使用数据帮助页](https://docs.sleap.ai/latest/help/#usage)，查阅日期：2026年12月25日。",
          "[GitHub 仓库](https://github.com/talmolab/sleap)：README、许可证、源文件和 [v1.6.6 版本](https://github.com/talmolab/sleap/releases/tag/v1.6.6)。",
          "[Issue #2920（2026 年 12 月 28 日关闭）](https://github.com/talmolab/sleap/issues/2920)，用户报告。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Labelme 测评](/zh/power-local-llm/labelme-review)：用离线 AI 模型标注图片。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    heroImage: "/images/sleap-review-hero-ko.webp",
    title: "SLEAP 리뷰: 여러 동물의 자세를 내 컴퓨터에서 추적하는 무료 도구",
    seoTitle: "SLEAP 리뷰: 여러 동물 자세 추적, 무료",
    intro: "SLEAP은 영상 속 한 마리 또는 여러 마리 동물의 신체 부위를 추적하도록 학습하는 오픈소스 소프트웨어로, [Salk 연구소의 Talmo Lab](https://github.com/talmolab/sleap)이 개발합니다. 몇 개의 프레임에 라벨을 달고 내 컴퓨터에서 모델을 학습시킨 뒤 틀린 부분을 고칩니다. 이 리뷰는 공식 사이트, 문서, 소스 코드를 바탕으로 합니다.",
    metaDescription: "SLEAP 리뷰: 한 마리나 여러 동물의 자세를 내 컴퓨터에서 무료로 추적합니다. 설치 단계, 하드웨어, 흔한 실수, 사용 데이터 설정을 정리했습니다.",
    twitterDescription: "SLEAP 리뷰: 내 컴퓨터에서 학습시키는 무료 다개체 자세 추적. 설치 방법과 사전 확인 사항.",
    audience: "영상으로 동물 행동을 분석하며 SLEAP 설치에 무엇이 필요한지 알고 싶은 연구자와 연구실",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "SLEAP 리뷰",
    targetKeywords: [
      "SLEAP 자세 추적",
      "SLEAP 설치",
      "SLEAP 사용 데이터",
      "동물 행동 영상 분석",
      "다개체 포즈 추정",
      "SLEAP Salk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel",
      "Apple Mac"
    ],
    leadAnswerBlock: "**SLEAP은 영상 속 한 마리 또는 여러 마리 동물의 자세를 추적하는 무료 오픈소스 소프트웨어로, Windows, macOS, Linux용 라벨링·학습 화면을 제공합니다.** 소스 코드에 따르면 화면은 기본으로 사용 데이터를 공유합니다. 끄려면 `--no-usage-data`로 실행하거나 Help 메뉴의 \"Share usage data\" 선택을 해제하세요.",
    quickAnswerTop: {
      ko: {
        question: "SLEAP을 설치하기 전에 무엇을 확인해야 합니까?",
        answer: "사용 현황 전송을 허용할지, 터미널에서 Python 설치가 가능한지 결정하십시오. 공식 안내에는 더블클릭 설치 파일이 없습니다.",
        bullets: [
          "내 컴퓨터에서 한 마리 또는 여러 마리를 추적하는 무료 오픈소스입니다.",
          "패키지 관리자 uv 또는 pip로 설치합니다.",
          "Python 3.11~3.13이 필요하며 3.14는 아직 지원하지 않습니다.",
          "설치에 GPU가 필수는 아니며 CPU 버전이 있습니다.",
          "라이선스는 BSD 3-Clause Clear이며 특허권을 부여하지 않습니다."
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
        label: "SLEAP을 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "SLEAP이란?",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "SLEAP 설치",
        anchor: "setup"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "사용 데이터와 개인정보",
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
            text: "SLEAP은 영상의 모든 프레임에서 각 동물과 신체 부위의 위치를 표시하도록 학습시키는 무료 프로그램입니다."
          },
          {
            type: "plain-terms",
            text: "몇 개의 프레임에 직접 라벨을 달고, 내 컴퓨터에서 모델을 학습시킨 뒤 나머지를 자동 라벨링하고 오류를 고칩니다."
          }
        ],
        items: [
          "유지 관리: 최신 릴리스는 2026년 10월 20일의 [v1.6.6](https://github.com/talmolab/sleap/releases/tag/v1.6.6)이고, GitHub의 최신 커밋은 2026년 12월 29일입니다.",
          "작업 흐름: 라벨링, 학습, 추적, 검수를 하나의 인터페이스에서 처리합니다.",
          "백엔드: 학습은 sleap-nn(PyTorch), 데이터 파일은 sleap-io가 담당합니다.",
          "이전 프로젝트: 1.4.1 이하 버전에는 별도의 구버전 문서가 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "SLEAP 웹사이트, 문서, 소스 코드를 바탕으로 했습니다. PromptQuorum은 SLEAP을 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SLEAP을 설치하기 전에",
        content: "**프로젝트 첫 화면이 앞세우지 않는 네 가지입니다.**",
        items: [
          "사용 데이터: [소스 코드](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)에서는 기본값이 켜짐입니다. 자세한 내용은 아래 개인정보 항목을 보십시오.",
          "알려진 문제(사용자 보고): [이슈 2920](https://github.com/talmolab/sleap/issues/2920)는 긴 H.264 AVI 파일에서 PyAV 비디오 백엔드가 경고 없이 요청보다 뒤의 프레임을 반환할 수 있다고 했습니다. [sleap-io 수정](https://github.com/talmolab/sleap-io/pull/661) 후 2026년 12월 28일에 닫혔으나 2027년 1월 1일 현재 이 수정이 포함된 sleap-io 릴리스는 없으므로, 해당하는 녹화는 프레임 정렬을 확인하세요.",
          "주의: [Clear BSD 라이선스](https://github.com/talmolab/sleap/blob/develop/LICENSE)는 명시적이든 묵시적이든 특허 라이선스를 부여하지 않는다고 규정합니다. 상업적 이용 전에 법무 또는 기술이전 부서에 확인하십시오.",
          "대안: 또 다른 오픈소스 자세 추정 도구인 [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut), 이미지 주석만 필요하면 [Labelme](/ko/power-local-llm/labelme-review)."
        ],
        note: "이슈 상태는 2027년 1월 1일에 확인했습니다."
      },
      overview: {
        id: "what-is",
        title: "SLEAP이란?",
        content: [
          "**SLEAP(Social LEAP Estimates Animal Poses)은 종류와 수에 상관없이 동물의 자세를 영상에서 추적하는 딥러닝 프레임워크입니다.** [2022년 Nature Methods 논문](https://www.nature.com/articles/s41592-022-01426-1)에 설명되어 있으며, 프로젝트는 이를 단일 동물용 LEAP의 후속작이라고 소개합니다.",
          "README에 따르면 프린스턴 대학교의 Murthy 및 Shaevitz 연구실에서 만들어졌고, 현재는 Salk 생물학 연구소의 Talmo Lab이 개발하고 유지합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**SLEAP은 무료 Python 패키지이며 공식 안내는 터미널을 사용합니다.**"
        ],
        columns: [
          "방법",
          "설치 방법"
        ],
        rows: [
          {
            "방법": "모든 운영체제",
            "설치 방법": "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto`"
          },
          {
            "방법": "인터페이스 실행",
            "설치 방법": "`sleap` 또는 `sleap-label`"
          },
          {
            "방법": "보기/주석만",
            "설치 방법": "`uvx sleap labels.slp`, 설치 불필요"
          },
          {
            "방법": "웹사이트",
            "설치 방법": "[sleap.ai](https://sleap.ai)"
          },
          {
            "방법": "설치 가이드",
            "설치 방법": "[docs.sleap.ai](https://docs.sleap.ai/latest/installation/)"
          },
          {
            "방법": "소스 코드",
            "설치 방법": "[GitHub](https://github.com/talmolab/sleap)"
          },
          {
            "방법": "가격",
            "설치 방법": "무료, BSD 3-Clause Clear"
          }
        ],
        note: "설치 가이드에 따르면 학습과 추론에는 nn 추가 구성을 포함한 전체 설치가 필요합니다."
      },
      setup: {
        id: "setup",
        title: "SLEAP 설치",
        content: [
          "**설치 가이드에 따르면 패키지 관리자와 명령 하나면 됩니다.**"
        ],
        numberedItems: [
          "패키지 관리자 uv를 설치하고 터미널을 다시 엽니다.",
          "`uv tool install --python 3.13 \"sleap[nn]\" --torch-backend auto` 명령을 실행합니다.",
          "`sleap`으로 화면을 실행합니다.",
          "`sleap doctor`로 패키지와 GPU 인식을 확인합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "**내 영상으로 학습.** 몇 프레임에 라벨을 달고 학습시킨 뒤 나머지를 예측하게 하고 고칩니다.",
          "**설치 없이 보기.** `uvx sleap labels.slp`를 실행합니다.",
          "**결과 분석.** 분석 노트북이 Python에서 자세 데이터를 다루는 법을 보여 줍니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        itemHeadings: true,
        content: [
          "**설치 가이드에서는 uv가 하드웨어에 맞는 PyTorch 빌드를 고릅니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처의 설명": "Windows, macOS, Linux"
          },
          {
            "항목": "Python",
            "출처의 설명": "3.11, 3.12, 3.13"
          },
          {
            "항목": "NVIDIA GPU",
            "출처의 설명": "CUDA 11.8, 12.8, 13.0 빌드"
          },
          {
            "항목": "AMD 또는 Intel GPU",
            "출처의 설명": "ROCm 또는 XPU 빌드"
          },
          {
            "항목": "GPU 없음",
            "출처의 설명": "CPU 빌드 제공"
          },
          {
            "항목": "원격 사용",
            "출처의 설명": "Colab 및 원격 실행 안내 있음"
          }
        ],
        note: "확인한 페이지에는 RAM, VRAM, 디스크의 최소 사양이 없습니다."
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 내용은 프로젝트 웹사이트, README, 릴리스 노트에 근거합니다.**"
        ],
        items: [
          "**라벨링 인터페이스.** 사람이 참여하는 흐름으로 라벨링, 학습, 예측, 수정, 궤적 검수를 합니다.",
          "**한 마리 또는 여러 마리.** 하향식과 상향식 학습 전략으로 자세를 추정합니다.",
          "**속도(프로젝트 발표).** 일반적인 데이터셋은 GPU 1개에서 학습 15~60분, 배치 추론은 초당 600프레임 이상.",
          "**개발자용.** Python API, 명령줄 도구, .slp 파일용 sleap-io 라이브러리가 있습니다.",
          "**버전 1.6.6.** 인터페이스 유지 보수 릴리스로 \"Entire video\"와 \"Skip user labeled frames\"가 이름대로 동작하도록 고친 내용이 포함됩니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Python 3.14로 설치.** 아직 지원하지 않으니 3.13이나 3.12를 지정하세요.",
          "**탐색이 불안정한 영상.** 도움말은 재인코딩을 권합니다: `ffmpeg -y -i \"input.mp4\" -c:v libx264 -pix_fmt yuv420p -preset superfast -crf 23 \"output.mp4\"`.",
          "**Linux에서 Qt \"xcb\" 플러그인 로드 실패:** `libxcb-cursor0`를 설치합니다.",
          "**\"Could not open codec h264\" 오류:** `sleap --video-backend ffmpeg`로 한 번 실행합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "사용 데이터와 개인정보",
        content: [
          "**SLEAP 인터페이스는 설정이 꺼져 있지 않으면 시작할 때 짧은 사용 보고를 전송합니다.** [web.py](https://github.com/talmolab/sleap/blob/develop/sleap/gui/web.py)에 따르면 SLEAP 버전, Python 버전, conda 환경 폴더 이름, 운영체제 플랫폼 문자열을 analytics.sleap.ai로 보냅니다. 영상과 라벨은 이 전송 내용에 포함되지 않습니다.",
          "[도움말 페이지](https://docs.sleap.ai/latest/help/#usage)는 데이터가 익명이며 수집을 허용할 수 있다(\"may allow\")고 설명하지만, 소스 코드의 설정은 처음부터 켜져 있습니다. 중지하려면 Help, Improve SLEAP에서 Share usage data 선택을 해제하거나 `sleap-label --no-usage-data`로 실행하십시오. 같은 페이지에 따르면 Python API와 명령줄 도구는 사용 데이터를 보내지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2026년 12월 25일 develop 브랜치의 코드를 읽은 것이며, 수신 서버가 무엇을 저장하는지는 알 수 없습니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        content: [
          "**움직이는 동물을 추적할지, 정지 이미지의 대상을 표시할지에 따라 고르십시오.**"
        ],
        columns: [
          "도구",
          "라이선스",
          "적합한 경우",
          "차이점"
        ],
        rows: [
          {
            "도구": "[DeepLabCut](https://github.com/DeepLabCut/DeepLabCut)",
            "라이선스": "LGPL-3.0",
            "적합한 경우": "다른 자세 도구가 필요할 때",
            "차이점": "별도의 오픈소스 자세 추정 프로젝트"
          },
          {
            "도구": "[Labelme](/ko/power-local-llm/labelme-review)",
            "라이선스": "소스 GPL-3.0, 앱은 유료",
            "적합한 경우": "정지 이미지를 주석할 때",
            "차이점": "도형을 그리며 영상 추적은 아님"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "SLEAP에 GPU가 필요합니까?",
            a: "설치에는 GPU가 필요 없고 CPU 빌드가 있으며, 보기나 주석은 uvx로 할 수 있습니다. 프로젝트의 학습 시간은 GPU 기준이라 CPU에서는 더 걸리며, CPU 수치는 제시되지 않았습니다."
          },
          {
            q: "예전 SLEAP 버전의 프로젝트를 열 수 있습니까?",
            a: "1.5 버전은 TensorFlow에서 PyTorch로 바뀌었고 마이그레이션 안내를 제공합니다. 1.4.1 이하 사용자는 구버전 문서로 안내됩니다. 새 버전에서 열기 전에 백업하십시오."
          },
          {
            q: "영상이 내 컴퓨터를 벗어납니까?",
            a: "소스 코드의 사용 데이터에는 영상이나 라벨이 없습니다. Colab이나 다른 원격 장비에서 학습하면 데이터는 그곳에 놓입니다."
          },
          {
            q: "버그는 어떻게 신고합니까?",
            a: "버그는 GitHub Issues, 질문은 GitHub Discussions를 이용하십시오. README에 두 링크가 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "SLEAP은 자체 하드웨어에서 여러 동물의 자세를 추적하려 하고 터미널 설치가 가능한 연구실에 맞는, 꾸준히 관리되는 연구 기반 도구입니다. 도입 전에 사용 데이터 설정을 정하고, 상업적 이용 가능성이 있으면 소속 기관과 라이선스를 확인하며, 긴 AVI 녹화는 프레임 정렬을 점검하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[SLEAP 웹사이트](https://sleap.ai), 2026년 12월 25일 확인.",
          "[설치 가이드](https://docs.sleap.ai/latest/installation/)와 [사용 데이터 도움말](https://docs.sleap.ai/latest/help/#usage), 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/talmolab/sleap): README, 라이선스, 소스 파일, [v1.6.6 릴리스](https://github.com/talmolab/sleap/releases/tag/v1.6.6).",
          "[이슈 #2920(2026년 12월 28일 종료)](https://github.com/talmolab/sleap/issues/2920), 사용자 보고."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Labelme 리뷰](/ko/power-local-llm/labelme-review): 오프라인 AI 모델을 이용한 이미지 주석.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
