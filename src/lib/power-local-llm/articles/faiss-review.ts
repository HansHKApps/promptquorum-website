// FAISS review
// Slug: faiss-review
// Sources read 2026-12-25 (no hands-on testing): https://faiss.ai, https://github.com/facebookresearch/faiss/blob/main/INSTALL.md, https://github.com/facebookresearch/faiss, https://github.com/facebookresearch/faiss/blob/main/LICENSE, https://github.com/facebookresearch/faiss/releases/tag/v1.16.1
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    originalSource: "https://faiss.ai",
    nugget: {
      angle: "search that scales to billions of vectors",
      fact: "The README says FAISS searches sets of any size, possibly not fitting in RAM, and that methods using compressed representations can scale to billions of vectors in main memory on a single server.",
      sourceUrl: "https://github.com/facebookresearch/faiss",
      readDate: "2027-01-01"
    },
    theme: "Productivity & Knowledge Tools",
    title: "FAISS Review: pip Install and Billion-Scale Vector Search",
    seoTitle: "FAISS Review: pip Install and Billion-Scale Vector Search",
    intro: "[FAISS](https://faiss.ai) is an open-source library for similarity search and clustering of dense vectors, developed primarily at Meta. This review is based on the project website, the repository, its install guide and the release notes.",
    metaDescription: "FAISS review: vector search that can scale to billions of vectors with compressed indexes. pip packages for CPU and GPU, setup, hardware and limits.",
    twitterDescription: "FAISS review: vector search that can scale to billions of vectors with compressed indexes. pip packages for CPU and GPU, setup, hardware and limits.",
    audience: "Developers who build search or retrieval into their own code and need a vector index without running a server.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS review",
    targetKeywords: [
      "FAISS review",
      "FAISS install",
      "faiss-cpu pip",
      "faiss-gpu",
      "FAISS platforms",
      "FAISS license",
      "FAISS alternatives"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FAISS searches vector sets of any size, including ones that may not fit in RAM, and its compressed indexes can scale to billions of vectors on a single server, according to the [README](https://github.com/facebookresearch/faiss).** **It is a C++ library with Python wrappers that you add to your own program, not a database server; install it with pip.**",
    quickAnswerTop: {
      en: {
        question: "Should I install FAISS with conda or pip?",
        answer: "Use pip. The [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) says PyPI is the supported way and conda is being deprecated, although the [project website](https://faiss.ai) still recommends conda. Its compressed indexes can scale to billions of vectors on one server, per the README.",
        bullets: [
          "pip packages: faiss-cpu, faiss-gpu and faiss-gpu-cuvs.",
          "faiss-cpu covers Linux, macOS and Windows with Python 3.10 or newer.",
          "GPU pip packages are for Linux x86-64 only."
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
        label: "Before You Install FAISS",
        anchor: "before-you-install"
      },
      {
        label: "What Is FAISS?",
        anchor: "what-is-faiss"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up FAISS",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features"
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
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits and What We Could Not Verify",
        anchor: "limits"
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
            text: "FAISS is Meta’s open-source library for fast similarity search over vectors."
          },
          {
            type: "plain-terms",
            text: "An embedding model turns text or images into lists of numbers; FAISS finds the lists that are closest to your query."
          }
        ],
        items: [
          "Type: library (C++ with Python wrappers), not a server.",
          "Hardware: CPU indexes, plus GPU indexes on CUDA or AMD ROCm.",
          "Distances: L2, inner product, and cosine via normalised vectors.",
          "Version: 1.16.1 of 4 December 2026; last code update 30 December 2026.",
          "License: MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review relies on the project website, repository, install guide and release notes."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install FAISS",
        content: "**Pick the package for your platform, and plan where your texts and metadata live.**",
        items: [
          "What a quick start does not show: The website and the [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) disagree on conda versus pip; the install guide is in the repository and names PyPI.",
          "Known limit: The [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) lists no AMD ROCm package on PyPI, and says the ROCm conda package is not yet available.",
          "Be careful: FAISS returns vector identifiers and distances. The README does not describe storage for your documents or metadata, so your code keeps those.",
          "Alternatives: [Chroma](/power-local-llm/chroma-review) or [Qdrant](/power-local-llm/qdrant-review) if you want a database with metadata filtering rather than a library."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-faiss",
        title: "What Is FAISS?",
        content: [
          "**FAISS stores vectors in an index and returns the ones most similar to a query vector.** Some index types keep the vectors as they are; others compress them to fit more into memory, trading away some precision.",
          "The index is held in RAM and can be stored on disk, according to the [project website](https://faiss.ai). Release 1.16.1 added balanced e-means, per the [release notes](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**FAISS is free; install the CPU package with pip, or a GPU package on Linux.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Install",
            Details: "`pip install faiss-cpu` (GPU packages: see the [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md))"
          },
          {
            Item: "Website",
            Details: "[faiss.ai](https://faiss.ai)"
          },
          {
            Item: "Source code",
            Details: "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            Item: "Version",
            Details: "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1), 4 December 2026"
          },
          {
            Item: "Last update",
            Details: "30 December 2026 (code commit)"
          },
          {
            Item: "Privacy policy",
            Details: "No privacy policy found on the project site"
          }
        ],
        note: "faiss-gpu needs CUDA 12.6 or newer; faiss-gpu-cuvs needs CUDA 13 and Python 3.11 or newer."
      },
      setup: {
        id: "setup",
        title: "How to Set Up FAISS",
        content: [
          "**Based on the [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) and the [getting-started page](https://github.com/facebookresearch/faiss/wiki/Getting-started).**"
        ],
        numberedItems: [
          "Check your Python version: 3.10 or later.",
          "On a CPU, run `pip install faiss-cpu`.",
          "For an NVIDIA GPU on Linux x86-64, run `pip install faiss-gpu` (CUDA 12.6 or later) or `pip install faiss-gpu-cuvs` (CUDA 13, Python 3.11 or later) instead.",
          "Create vectors as `float32` matrices with your embedding model.",
          "Build an index such as `IndexFlatL2` with your vector dimension, call `add`, then `search`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**From the [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**faiss-cpu:** Linux x86-64 and aarch64, macOS arm64 and x86-64, Windows x86-64 and arm64.",
          "**GPU packages:** Linux x86-64 only.",
          "**Apple Silicon GPU:** a Metal backend is built by default when you compile FAISS from source on macOS.",
          "**Memory:** flat indexes keep the full vectors in RAM; compressed indexes need less and search less precisely."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**FAISS contains no embedding or language model.** It searches the vectors you give it, so you can create them with a local embedding model and keep texts and vectors on your machine."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        items: [
          "**Index types.** Flat search, HNSW, NSG and compressed codes among others.",
          "**GPU.** GPU indexes can stand in for CPU indexes.",
          "**Filtering by ID.** A subset of vectors can be skipped by a condition on their identifiers.",
          "**Bindings.** C++ and Python."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Semantic search over your notes:** embed each passage, add the vectors to an index and search with the embedded question.",
          "**Cosine similarity:** normalise the vectors and search by inner product.",
          "**GPU speed-up:** a GPU index such as `GpuIndexFlatL2` can stand in for the CPU index."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**From the [getting-started page](https://github.com/facebookresearch/faiss/wiki/Getting-started) and the [install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**Wrong data type.** FAISS expects `float32`; convert other arrays first.",
          "**Skipping training.** Most index types need a `train` step before `add`; `IndexFlatL2` does not.",
          "**Installing PyTorch through conda next to FAISS.** PyTorch no longer publishes on its Anaconda channel; install it with pip."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**FAISS runs inside your own process on your machine.** Where your data goes depends on the program around it, including the embedding model you use.",
          "We found no privacy policy on faiss.ai."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers** embedding vector search in their own application.",
          "**Researchers** comparing index types.",
          "**Retrieval setups** that keep documents in their own storage."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits",
        items: [
          "**Ready-made app.** There is no chat or document window.",
          "**Database features.** The README describes no server, user management or document store.",
          "**GPU on Windows or macOS.** The pip GPU packages are Linux x86-64 only."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Chroma](/power-local-llm/chroma-review)",
            Platforms: "Self-hosted (server or library)",
            License: "Apache-2.0",
            "Key difference": "A database with metadata filtering, not only an index library"
          },
          {
            App: "[Qdrant](/power-local-llm/qdrant-review)",
            Platforms: "Self-hosted (server or library)",
            License: "Apache-2.0",
            "Key difference": "A server with metadata filtering, hybrid search and a managed cloud option"
          },
          {
            App: "[Milvus](/power-local-llm/milvus-review)",
            Platforms: "macOS / Windows / Linux",
            License: "Apache-2.0",
            "Key difference": "A database built to run clustered, also with a managed cloud option"
          },
          {
            App: "[Weaviate](/power-local-llm/weaviate-review)",
            Platforms: "Self-hosted (server or library)",
            License: "BSD-3-Clause + Weaviate License",
            "Key difference": "A database server with hybrid search; gated features carry a separate licence"
          }
        ],
        note: "A library and a database solve different jobs."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is FAISS a vector database?",
            a: "No. It is a library for searching and clustering vectors inside your program."
          },
          {
            q: "Does FAISS work without a graphics card?",
            a: "Yes. faiss-cpu installs with pip and the CPU indexes need no GPU."
          },
          {
            q: "Which licence does FAISS use?",
            a: "MIT, see the [licence file](https://github.com/facebookresearch/faiss/blob/main/LICENSE)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "FAISS suits developers who want vector search as a building block and will handle documents and metadata themselves. If you want those handled for you, choose a vector database."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Project website](https://faiss.ai)",
          "[Install guide](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[Repository and README](https://github.com/facebookresearch/faiss)",
          "[Licence file](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[Release 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Chroma](/power-local-llm/chroma-review) — embeddable vector database",
          "[Qdrant](/power-local-llm/qdrant-review) — vector database server"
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
    title: "FAISS Rezension: pip-Installation und Vektorsuche",
    seoTitle: "FAISS Rezension: pip-Installation und Vektorsuche",
    intro: "[FAISS](https://faiss.ai) ist eine Open-Source-Bibliothek für Ähnlichkeitssuche und Clustering dichter Vektoren, hauptsächlich bei Meta entwickelt. Grundlage dieser Rezension sind die Projektwebsite, das Repository, die Installationsanleitung und die Release Notes.",
    metaDescription: "FAISS Rezension: Vektorsuche, die mit komprimierten Indizes auf Milliarden Vektoren skalieren kann. pip-Pakete für CPU und GPU, Einrichtung, Hardware.",
    twitterDescription: "FAISS Rezension: Vektorsuche, die mit komprimierten Indizes auf Milliarden Vektoren skalieren kann. pip-Pakete für CPU und GPU, Einrichtung, Hardware.",
    audience: "Für Entwickler, die Suche oder Retrieval in eigenen Code einbauen und einen Vektorindex ohne Server brauchen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS Rezension",
    targetKeywords: [
      "FAISS Rezension",
      "FAISS installieren",
      "faiss-cpu pip",
      "faiss-gpu",
      "FAISS Plattformen",
      "FAISS Lizenz",
      "FAISS Alternativen"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut [README](https://github.com/facebookresearch/faiss) durchsucht FAISS Vektormengen beliebiger Größe, auch solche, die womöglich nicht in den Arbeitsspeicher passen, und seine komprimierten Indizes skalieren auf Milliarden Vektoren auf einem einzelnen Server.** **Es ist eine C++-Bibliothek mit Python-Anbindung, die Sie in Ihr Programm einbauen, kein Datenbankserver; installiert wird sie mit pip.**",
    quickAnswerTop: {
      de: {
        question: "Installiere ich FAISS mit Conda oder pip?",
        answer: "Mit pip. Laut [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) ist PyPI der unterstützte Weg und Conda wird abgekündigt, obwohl die [Projektwebsite](https://faiss.ai) noch Conda empfiehlt. Seine komprimierten Indizes skalieren laut README auf Milliarden Vektoren auf einem Server.",
        bullets: [
          "pip-Pakete: faiss-cpu, faiss-gpu und faiss-gpu-cuvs.",
          "faiss-cpu deckt Linux, macOS und Windows mit Python ab 3.10 ab.",
          "GPU-Pakete per pip gibt es nur für Linux x86-64."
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
        label: "Vor der Installation von FAISS",
        anchor: "before-you-install"
      },
      {
        label: "Was ist FAISS?",
        anchor: "what-is-faiss"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "So richten Sie FAISS ein",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Von den Quellen belegte Funktionen",
        anchor: "key-features"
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
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen und was wir nicht prüfen konnten",
        anchor: "limits"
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
            text: "FAISS ist Metas Open-Source-Bibliothek für schnelle Ähnlichkeitssuche über Vektoren."
          },
          {
            type: "plain-terms",
            text: "Ein Embedding-Modell macht aus Texten oder Bildern Zahlenlisten; FAISS findet die Listen, die Ihrer Anfrage am nächsten sind."
          }
        ],
        items: [
          "Art: Bibliothek (C++ mit Python-Anbindung), kein Server.",
          "Hardware: CPU-Indizes sowie GPU-Indizes für CUDA oder AMD ROCm.",
          "Abstände: L2, Skalarprodukt und Kosinus über normalisierte Vektoren.",
          "Version: 1.16.1 vom 4. Dezember 2026; letztes Code-Update am 30. Dezember 2026.",
          "Lizenz: MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf Projektwebsite, Repository, Installationsanleitung und Versionshinweise."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von FAISS",
        content: "**Wählen Sie das Paket passend zur Plattform und planen Sie, wo Texte und Metadaten liegen.**",
        items: [
          "Was der Schnellstart nicht zeigt: Website und [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) widersprechen sich bei Conda und pip; die Anleitung im Repository nennt PyPI.",
          "Bekannte Grenze: Die [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) führt kein AMD-ROCm-Paket auf PyPI auf und nennt das ROCm-Conda-Paket noch nicht verfügbar.",
          "Zu beachten: FAISS liefert Vektor-IDs und Abstände. Eine Ablage für Dokumente oder Metadaten beschreibt das README nicht; das übernimmt Ihr Code.",
          "Alternativen: [Chroma](/de/power-local-llm/chroma-review) oder [Qdrant](/de/power-local-llm/qdrant-review), wenn Sie eine Datenbank mit Metadatenfilter statt einer Bibliothek wollen."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-faiss",
        title: "Was ist FAISS?",
        content: [
          "**FAISS legt Vektoren in einem Index ab und gibt die zurück, die einem Anfragevektor am ähnlichsten sind.** Manche Indextypen speichern die Vektoren unverändert, andere komprimieren sie, damit mehr in den Speicher passt, auf Kosten der Genauigkeit.",
          "Der Index liegt im Arbeitsspeicher und lässt sich laut [Projektwebsite](https://faiss.ai) auf der Festplatte speichern. Version 1.16.1 brachte laut [Release Notes](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1) Balanced e-means."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**FAISS ist kostenlos; installieren Sie das CPU-Paket per pip oder unter Linux ein GPU-Paket.**"
        ],
        columns: [
          "Punkt",
          "Details"
        ],
        rows: [
          {
            Punkt: "Installation",
            Details: "`pip install faiss-cpu` (GPU-Pakete: siehe [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md))"
          },
          {
            Punkt: "Website",
            Details: "[faiss.ai](https://faiss.ai)"
          },
          {
            Punkt: "Quellcode",
            Details: "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            Punkt: "Version",
            Details: "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1), 4. Dezember 2026"
          },
          {
            Punkt: "Letzte Aktualisierung",
            Details: "30. Dezember 2026 (Code-Commit)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Details: "Auf der Projektseite wurde keine Datenschutzerklärung gefunden"
          }
        ],
        note: "faiss-gpu braucht CUDA ab 12.6; faiss-gpu-cuvs braucht CUDA 13 und Python ab 3.11."
      },
      setup: {
        id: "setup",
        title: "So richten Sie FAISS ein",
        content: [
          "**Nach [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) und [Einstiegsseite](https://github.com/facebookresearch/faiss/wiki/Getting-started).**"
        ],
        numberedItems: [
          "Prüfen Sie Ihre Python-Version: 3.10 oder neuer.",
          "Auf der CPU: `pip install faiss-cpu` ausführen.",
          "Für eine NVIDIA-GPU unter Linux x86-64 stattdessen `pip install faiss-gpu` (CUDA 12.6 oder neuer) oder `pip install faiss-gpu-cuvs` (CUDA 13, Python 3.11 oder neuer).",
          "Erzeugen Sie Vektoren als `float32`-Matrizen mit Ihrem Embedding-Modell.",
          "Legen Sie einen Index wie `IndexFlatL2` mit Ihrer Dimension an, rufen Sie `add` und dann `search` auf."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Laut [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**faiss-cpu:** Linux x86-64 und aarch64, macOS arm64 und x86-64, Windows x86-64 und arm64.",
          "**GPU-Pakete:** nur Linux x86-64.",
          "**GPU von Apple Silicon:** Beim Kompilieren aus dem Quellcode unter macOS wird standardmäßig ein Metal-Backend gebaut.",
          "**Speicher:** Flache Indizes halten die vollen Vektoren im RAM; komprimierte brauchen weniger und suchen ungenauer."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**FAISS enthält weder ein Embedding- noch ein Sprachmodell.** Es durchsucht die Vektoren, die Sie liefern; erzeugen Sie sie mit einem lokalen Embedding-Modell, bleiben Texte und Vektoren auf Ihrem Rechner."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        items: [
          "**Indextypen.** Unter anderem flache Suche, HNSW, NSG und komprimierte Codes.",
          "**GPU.** GPU-Indizes können CPU-Indizes ersetzen.",
          "**Filtern nach ID.** Ein Teil der Vektoren lässt sich über eine Bedingung auf die IDs ausschließen.",
          "**Anbindungen.** C++ und Python."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Semantische Suche in Notizen:** Jeden Abschnitt einbetten, die Vektoren in einen Index legen und mit der eingebetteten Frage suchen.",
          "**Kosinus-Ähnlichkeit:** Vektoren normalisieren und nach Skalarprodukt suchen.",
          "**GPU nutzen:** Ein GPU-Index wie `GpuIndexFlatL2` kann den CPU-Index ersetzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Aus [Einstiegsseite](https://github.com/facebookresearch/faiss/wiki/Getting-started) und [Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**Falscher Datentyp.** FAISS erwartet `float32`; andere Arrays vorher umwandeln.",
          "**Training übersprungen.** Die meisten Indextypen brauchen vor `add` einen `train`-Schritt; `IndexFlatL2` nicht.",
          "**PyTorch neben FAISS per Conda installieren.** PyTorch veröffentlicht nicht mehr in seinem Anaconda-Kanal; installieren Sie es mit pip."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**FAISS läuft in Ihrem eigenen Prozess auf Ihrem Rechner.** Wohin Daten fließen, hängt vom Programm darum ab, auch vom verwendeten Embedding-Modell.",
          "Auf faiss.ai fanden wir keine Datenschutzerklärung."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Entwickler**, die Vektorsuche in eigene Anwendungen einbauen.",
          "**Forschende**, die Indextypen vergleichen.",
          "**Retrieval-Aufbauten**, die Dokumente selbst speichern."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Grenzen",
        items: [
          "**Fertige App.** Es gibt kein Chat- oder Dokumentenfenster.",
          "**Datenbankfunktionen.** Das README beschreibt weder Server noch Benutzerverwaltung oder Dokumentenspeicher.",
          "**GPU unter Windows oder macOS.** Die GPU-Pakete per pip gibt es nur für Linux x86-64."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[Chroma](/de/power-local-llm/chroma-review)",
            Plattformen: "Selbst gehostet (Server oder Bibliothek)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Datenbank mit Metadatenfilter statt reiner Indexbibliothek"
          },
          {
            Tool: "[Qdrant](/de/power-local-llm/qdrant-review)",
            Plattformen: "Selbst gehostet (Server oder Bibliothek)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Server mit Metadatenfilter, Hybridsuche und optionaler Managed Cloud"
          },
          {
            Tool: "[Milvus](/de/power-local-llm/milvus-review)",
            Plattformen: "macOS / Windows / Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Für den Clusterbetrieb gebaute Datenbank, auch als Managed Cloud"
          },
          {
            Tool: "[Weaviate](/de/power-local-llm/weaviate-review)",
            Plattformen: "Selbst gehostet (Server oder Bibliothek)",
            Lizenz: "BSD-3-Clause + Weaviate License",
            "Wichtigster Unterschied": "Datenbankserver mit Hybridsuche; abgegrenzte Funktionen haben eine eigene Lizenz"
          }
        ],
        note: "Bibliothek und Datenbank lösen verschiedene Aufgaben."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist FAISS eine Vektordatenbank?",
            a: "Nein. Es ist eine Bibliothek, die in Ihrem Programm Vektoren durchsucht und gruppiert."
          },
          {
            q: "Läuft FAISS ohne Grafikkarte?",
            a: "Ja. faiss-cpu wird per pip installiert, die CPU-Indizes brauchen keine GPU."
          },
          {
            q: "Welche Lizenz hat FAISS?",
            a: "MIT, siehe [Lizenzdatei](https://github.com/facebookresearch/faiss/blob/main/LICENSE)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "FAISS passt zu Entwicklern, die Vektorsuche als Baustein wollen und Dokumente und Metadaten selbst verwalten. Soll das mitgeliefert werden, ist eine Vektordatenbank die bessere Wahl."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Projektwebsite](https://faiss.ai)",
          "[Installationsanleitung](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[Repository und README](https://github.com/facebookresearch/faiss)",
          "[Lizenzdatei](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[Release 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Chroma](/de/power-local-llm/chroma-review) — einbettbare Vektordatenbank",
          "[Qdrant](/de/power-local-llm/qdrant-review) — Vektordatenbank-Server"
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
    title: "Reseña de FAISS: instalación pip y búsqueda vectorial",
    seoTitle: "Reseña de FAISS: instalación pip y búsqueda vectorial",
    intro: "[FAISS](https://faiss.ai) es una biblioteca de código abierto para búsqueda por similitud y agrupamiento de vectores densos, desarrollada principalmente en Meta. Este análisis se basa en la web del proyecto, el repositorio, la guía de instalación y las notas de versión.",
    metaDescription: "Reseña de FAISS: búsqueda vectorial que puede escalar a miles de millones de vectores con índices comprimidos. Paquetes pip para CPU y GPU y límites.",
    twitterDescription: "Reseña de FAISS: búsqueda vectorial que puede escalar a miles de millones de vectores con índices comprimidos. Paquetes pip para CPU y GPU y límites.",
    audience: "Desarrolladores que integran búsqueda o recuperación en su código y necesitan un índice vectorial sin servidor.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS análisis",
    targetKeywords: [
      "FAISS análisis",
      "instalar FAISS",
      "faiss-cpu pip",
      "faiss-gpu",
      "plataformas de FAISS",
      "licencia de FAISS",
      "alternativas a FAISS"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según el [README](https://github.com/facebookresearch/faiss), FAISS busca en conjuntos de vectores de cualquier tamaño, incluso si no caben en la RAM, y sus índices comprimidos pueden escalar a miles de millones de vectores en un solo servidor.** **Es una biblioteca C++ con interfaz en Python que integras en tu programa, no un servidor de base de datos; se instala con pip.**",
    quickAnswerTop: {
      es: {
        question: "¿Instalo FAISS con conda o con pip?",
        answer: "Con pip. La [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) dice que PyPI es la vía admitida y que conda se está abandonando, aunque la [web del proyecto](https://faiss.ai) aún recomienda conda. Según el README, sus índices comprimidos escalan a miles de millones de vectores en un servidor.",
        bullets: [
          "Paquetes pip: faiss-cpu, faiss-gpu y faiss-gpu-cuvs.",
          "faiss-cpu cubre Linux, macOS y Windows con Python 3.10 o posterior.",
          "Los paquetes pip para GPU son solo para Linux x86-64."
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
        label: "Antes de instalar FAISS",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es FAISS?",
        anchor: "what-is-faiss"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar FAISS",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites y lo que no pudimos verificar",
        anchor: "limits"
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
            text: "FAISS es la biblioteca de código abierto de Meta para búsqueda rápida por similitud entre vectores."
          },
          {
            type: "plain-terms",
            text: "Un modelo de embeddings convierte textos o imágenes en listas de números; FAISS halla las más parecidas a tu consulta."
          }
        ],
        items: [
          "Tipo: biblioteca (C++ con Python), no un servidor.",
          "Hardware: índices de CPU y de GPU con CUDA o AMD ROCm.",
          "Distancias: L2, producto interno y coseno con vectores normalizados.",
          "Versión: 1.16.1 del 4 de diciembre de 2026; último cambio de código el 30 de diciembre de 2026.",
          "Licencia: MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: esta reseña se basa en la web del proyecto, el repositorio, la guía de instalación y las notas de versión."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar FAISS",
        content: "**Elige el paquete según tu plataforma y decide dónde guardarás textos y metadatos.**",
        items: [
          "Lo que no muestra el inicio rápido: La web y la [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) discrepan entre conda y pip; la guía del repositorio señala PyPI.",
          "Límite conocido: La [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) no lista paquete AMD ROCm en PyPI y dice que el de conda para ROCm aún no está disponible.",
          "Atención: FAISS devuelve identificadores de vectores y distancias. El README no describe almacén de documentos ni metadatos: eso lo guarda tu código.",
          "Alternativas: [Chroma](/es/power-local-llm/chroma-review) o [Qdrant](/es/power-local-llm/qdrant-review) si quieres una base de datos con filtro de metadatos en vez de una biblioteca."
        ],
        note: "Leído el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-faiss",
        title: "¿Qué es FAISS?",
        content: [
          "**FAISS guarda vectores en un índice y devuelve los más parecidos a un vector de consulta.** Algunos índices conservan los vectores tal cual; otros los comprimen para que quepan más en memoria, a cambio de precisión.",
          "El índice vive en la RAM y puede guardarse en disco, según la [web del proyecto](https://faiss.ai). La versión 1.16.1 añadió balanced e-means, según las [notas](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**FAISS es gratuito; instala el paquete de CPU con pip o un paquete de GPU en Linux.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Instalación",
            Detalles: "`pip install faiss-cpu` (paquetes GPU: ver la [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md))"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[faiss.ai](https://faiss.ai)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            Elemento: "Versión",
            Detalles: "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1), 4 de diciembre de 2026"
          },
          {
            Elemento: "Última actualización",
            Detalles: "30 de diciembre de 2026 (commit de código)"
          },
          {
            Elemento: "Política de privacidad",
            Detalles: "No se encontró política de privacidad en el sitio del proyecto"
          }
        ],
        note: "faiss-gpu necesita CUDA 12.6 o posterior; faiss-gpu-cuvs necesita CUDA 13 y Python 3.11 o posterior."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar FAISS",
        content: [
          "**Según la [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) y la [página de primeros pasos](https://github.com/facebookresearch/faiss/wiki/Getting-started).**"
        ],
        numberedItems: [
          "Comprueba tu versión de Python: 3.10 o posterior.",
          "En CPU, ejecuta `pip install faiss-cpu`.",
          "Para una GPU NVIDIA en Linux x86-64, usa en su lugar `pip install faiss-gpu` (CUDA 12.6 o posterior) o `pip install faiss-gpu-cuvs` (CUDA 13, Python 3.11 o posterior).",
          "Crea los vectores como matrices `float32` con tu modelo de embeddings.",
          "Crea un índice como `IndexFlatL2` con la dimensión de tus vectores, llama a `add` y luego a `search`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Según la [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**faiss-cpu:** Linux x86-64 y aarch64, macOS arm64 y x86-64, Windows x86-64 y arm64.",
          "**Paquetes GPU:** solo Linux x86-64.",
          "**GPU de Apple Silicon:** al compilar FAISS desde el código en macOS se construye por defecto un backend Metal.",
          "**Memoria:** los índices planos guardan los vectores completos en RAM; los comprimidos necesitan menos y buscan con menor precisión."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**FAISS no incluye ningún modelo de embeddings ni de lenguaje.** Busca en los vectores que le das; si los creas con un modelo de embeddings local, textos y vectores se quedan en tu equipo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Tipos de índice.** Búsqueda plana, HNSW, NSG y códigos comprimidos, entre otros.",
          "**GPU.** Los índices de GPU pueden sustituir a los de CPU.",
          "**Filtro por ID.** Se puede omitir un subconjunto de vectores con una condición sobre sus identificadores.",
          "**Interfaces.** C++ y Python."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Búsqueda semántica en tus notas:** calcula el embedding de cada pasaje, añádelo a un índice y busca con la pregunta convertida en vector.",
          "**Similitud coseno:** normaliza los vectores y busca por producto escalar.",
          "**Usar la GPU:** un índice de GPU como `GpuIndexFlatL2` puede sustituir al de CPU."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**De la [página de primeros pasos](https://github.com/facebookresearch/faiss/wiki/Getting-started) y la [guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**Tipo de dato equivocado.** FAISS espera `float32`; convierte antes otros arreglos.",
          "**Saltarse el entrenamiento.** La mayoría de índices necesitan `train` antes de `add`; `IndexFlatL2` no.",
          "**Instalar PyTorch con conda junto a FAISS.** PyTorch ya no publica en su canal de Anaconda; instálalo con pip."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**FAISS se ejecuta dentro de tu propio proceso, en tu equipo.** Adónde van los datos depende del programa que lo rodea, incluido el modelo de embeddings.",
          "No encontramos ninguna política de privacidad en faiss.ai."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores** que integran búsqueda vectorial en su aplicación.",
          "**Investigadores** que comparan tipos de índice.",
          "**Sistemas de recuperación** que guardan los documentos por su cuenta."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Límites",
        items: [
          "**App lista para usar.** No hay ventana de chat ni de documentos.",
          "**Funciones de base de datos.** El README no describe servidor, usuarios ni almacén de documentos.",
          "**GPU en Windows o macOS.** Los paquetes pip de GPU son solo para Linux x86-64."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            Herramienta: "[Chroma](/es/power-local-llm/chroma-review)",
            Plataformas: "Autoalojado (servidor o biblioteca)",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Base de datos con filtro de metadatos, no solo una biblioteca de índices"
          },
          {
            Herramienta: "[Qdrant](/es/power-local-llm/qdrant-review)",
            Plataformas: "Autoalojado (servidor o biblioteca)",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Servidor con filtro de metadatos, búsqueda híbrida y nube gestionada opcional"
          },
          {
            Herramienta: "[Milvus](/es/power-local-llm/milvus-review)",
            Plataformas: "macOS / Windows / Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Base de datos pensada para clúster, también en nube gestionada"
          },
          {
            Herramienta: "[Weaviate](/es/power-local-llm/weaviate-review)",
            Plataformas: "Autoalojado (servidor o biblioteca)",
            Licencia: "BSD-3-Clause + Weaviate License",
            "Diferencia clave": "Servidor con búsqueda híbrida; funciones restringidas con licencia aparte"
          }
        ],
        note: "Una biblioteca y una base de datos resuelven tareas distintas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es FAISS una base de datos vectorial?",
            a: "No. Es una biblioteca para buscar y agrupar vectores dentro de tu programa."
          },
          {
            q: "¿Funciona FAISS sin tarjeta gráfica?",
            a: "Sí. faiss-cpu se instala con pip y los índices de CPU no necesitan GPU."
          },
          {
            q: "¿Qué licencia tiene FAISS?",
            a: "MIT, ver el [archivo de licencia](https://github.com/facebookresearch/faiss/blob/main/LICENSE)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "FAISS encaja con desarrolladores que quieren la búsqueda vectorial como pieza y gestionarán documentos y metadatos. Si quieres eso resuelto, elige una base de datos vectorial."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web del proyecto](https://faiss.ai)",
          "[Guía de instalación](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[Repositorio y README](https://github.com/facebookresearch/faiss)",
          "[Archivo de licencia](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[Versión 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Chroma](/es/power-local-llm/chroma-review) — base de datos vectorial integrable",
          "[Qdrant](/es/power-local-llm/qdrant-review) — servidor de base de datos vectorial"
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
    title: "Avis FAISS : installation pip et recherche vectorielle",
    seoTitle: "Avis FAISS : installation pip et recherche vectorielle",
    intro: "[FAISS](https://faiss.ai) est une bibliothèque open source de recherche par similarité et de regroupement de vecteurs denses, développée principalement chez Meta. Cet avis s’appuie sur le site du projet, le dépôt, le guide d’installation et les notes de version.",
    metaDescription: "Avis FAISS : une recherche vectorielle qui peut atteindre des milliards de vecteurs avec des index compressés. Paquets pip CPU et GPU, installation.",
    twitterDescription: "Avis FAISS : une recherche vectorielle qui peut atteindre des milliards de vecteurs avec des index compressés. Paquets pip CPU et GPU, installation.",
    audience: "Développeurs qui intègrent recherche ou RAG dans leur code et veulent un index vectoriel sans serveur.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS avis",
    targetKeywords: [
      "FAISS avis",
      "installer FAISS",
      "faiss-cpu pip",
      "faiss-gpu",
      "plateformes FAISS",
      "licence FAISS",
      "alternatives à FAISS"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon le [README](https://github.com/facebookresearch/faiss), FAISS interroge des ensembles de vecteurs de toute taille, y compris s’ils ne tiennent pas en RAM, et ses index compressés atteignent des milliards de vecteurs sur un seul serveur.** **C’est une bibliothèque C++ avec une interface Python que vous intégrez à votre programme, pas un serveur de base de données ; elle s’installe avec pip.**",
    quickAnswerTop: {
      fr: {
        question: "Faut-il installer FAISS avec conda ou pip ?",
        answer: "Avec pip. Le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) indique que PyPI est la voie prise en charge et que conda est abandonné, même si le [site du projet](https://faiss.ai) recommande encore conda. Selon le README, ses index compressés atteignent des milliards de vecteurs sur un seul serveur.",
        bullets: [
          "Paquets pip : faiss-cpu, faiss-gpu et faiss-gpu-cuvs.",
          "faiss-cpu couvre Linux, macOS et Windows avec Python 3.10 ou plus.",
          "Les paquets pip GPU sont réservés à Linux x86-64."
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
        label: "Avant d’installer FAISS",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que FAISS ?",
        anchor: "what-is-faiss"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Comment installer FAISS",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Limites et points non vérifiés",
        anchor: "limits"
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
            text: "FAISS est la bibliothèque open source de Meta pour la recherche rapide par similarité entre vecteurs."
          },
          {
            type: "plain-terms",
            text: "Un modèle d’embeddings transforme textes ou images en listes de nombres ; FAISS trouve les plus proches de votre requête."
          }
        ],
        items: [
          "Type : bibliothèque (C++ avec Python), pas un serveur.",
          "Matériel : index CPU et index GPU avec CUDA ou AMD ROCm.",
          "Distances : L2, produit scalaire et cosinus via des vecteurs normalisés.",
          "Version : 1.16.1 du 4 décembre 2026 ; dernière mise à jour du code le 30 décembre 2026.",
          "Licence : MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet article s’appuie sur le site du projet, le dépôt, le guide d’installation et les notes de version."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer FAISS",
        content: "**Choisissez le paquet selon la plateforme et prévoyez où vivront textes et métadonnées.**",
        items: [
          "Ce que le démarrage rapide ne montre pas : Le site et le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) divergent sur conda et pip ; le guide du dépôt désigne PyPI.",
          "Limite connue : Le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) ne liste aucun paquet AMD ROCm sur PyPI et indique que le paquet conda ROCm n’est pas encore disponible.",
          "À surveiller : FAISS renvoie des identifiants de vecteurs et des distances. Le README ne décrit aucun stockage de documents ou de métadonnées : votre code s’en charge.",
          "Alternatives : [Chroma](/fr/power-local-llm/chroma-review) ou [Qdrant](/fr/power-local-llm/qdrant-review) si vous voulez une base avec filtrage des métadonnées plutôt qu’une bibliothèque."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is-faiss",
        title: "Qu’est-ce que FAISS ?",
        content: [
          "**FAISS range des vecteurs dans un index et renvoie les plus proches d’un vecteur de requête.** Certains index gardent les vecteurs tels quels ; d’autres les compressent pour en loger davantage en mémoire, au prix d’un peu de précision.",
          "L’index réside en RAM et peut être enregistré sur disque, selon le [site du projet](https://faiss.ai). La version 1.16.1 a ajouté balanced e-means, d’après les [notes](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**FAISS est gratuit ; installez le paquet CPU avec pip, ou un paquet GPU sous Linux.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "Installation",
            "Détails": "`pip install faiss-cpu` (paquets GPU : voir le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md))"
          },
          {
            "Élément": "Site web",
            "Détails": "[faiss.ai](https://faiss.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            "Élément": "Version",
            "Détails": "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1), 4 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "30 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Aucune politique de confidentialité trouvée sur le site du projet"
          }
        ],
        note: "faiss-gpu exige CUDA 12.6 ou plus ; faiss-gpu-cuvs exige CUDA 13 et Python 3.11 ou plus."
      },
      setup: {
        id: "setup",
        title: "Comment installer FAISS",
        content: [
          "**D’après le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) et la [page de prise en main](https://github.com/facebookresearch/faiss/wiki/Getting-started).**"
        ],
        numberedItems: [
          "Vérifiez la version de Python : 3.10 ou plus récente.",
          "Sur CPU, lancez `pip install faiss-cpu`.",
          "Pour un GPU NVIDIA sous Linux x86-64, préférez `pip install faiss-gpu` (CUDA 12.6 ou plus) ou `pip install faiss-gpu-cuvs` (CUDA 13, Python 3.11 ou plus).",
          "Produisez des matrices de vecteurs `float32` avec votre modèle d’embedding.",
          "Créez un index tel que `IndexFlatL2` à la bonne dimension, appelez `add` puis `search`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**D’après le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**faiss-cpu :** Linux x86-64 et aarch64, macOS arm64 et x86-64, Windows x86-64 et arm64.",
          "**Paquets GPU :** Linux x86-64 uniquement.",
          "**GPU Apple Silicon :** un backend Metal est construit par défaut quand on compile FAISS sous macOS.",
          "**Mémoire :** les index plats gardent les vecteurs entiers en RAM ; les index compressés en demandent moins et cherchent avec moins de précision."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**FAISS ne contient ni modèle d’embedding ni modèle de langage.** Il cherche dans les vecteurs que vous fournissez : avec un modèle d’embedding local, textes et vecteurs restent sur votre machine."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Types d’index.** Recherche exhaustive, HNSW, NSG et codes compressés, entre autres.",
          "**GPU.** Les index GPU peuvent remplacer les index CPU.",
          "**Filtre par ID.** Une partie des vecteurs peut être écartée par une condition sur les identifiants.",
          "**Interfaces.** C++ et Python."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Recherche sémantique dans vos notes :** calculez l’embedding de chaque passage, ajoutez-les à un index et interrogez-le avec la question vectorisée.",
          "**Similarité cosinus :** normalisez les vecteurs et cherchez par produit scalaire.",
          "**Passer au GPU :** un index GPU tel que `GpuIndexFlatL2` remplace l’index CPU."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**D’après la [page de prise en main](https://github.com/facebookresearch/faiss/wiki/Getting-started) et le [guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**Mauvais type de données.** FAISS attend du `float32` ; convertissez les autres tableaux.",
          "**Oublier l’entraînement.** La plupart des index exigent `train` avant `add` ; pas `IndexFlatL2`.",
          "**Installer PyTorch avec conda à côté de FAISS.** PyTorch ne publie plus sur son canal Anaconda ; installez-le avec pip."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**FAISS s’exécute dans votre propre processus, sur votre machine.** Le trajet des données dépend du programme qui l’entoure, y compris le modèle d’embeddings.",
          "Nous n’avons trouvé aucune politique de confidentialité sur faiss.ai."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les développeurs** qui intègrent la recherche vectorielle à leur application.",
          "**Les chercheurs** qui comparent des types d’index.",
          "**Les chaînes de recherche** qui stockent elles-mêmes les documents."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites",
        items: [
          "**Application prête à l’emploi.** Il n’y a ni fenêtre de chat ni de documents.",
          "**Fonctions de base de données.** Le README ne décrit ni serveur, ni utilisateurs, ni stockage de documents.",
          "**GPU sous Windows ou macOS.** Les paquets pip GPU sont réservés à Linux x86-64."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Chroma](/fr/power-local-llm/chroma-review)",
            Plateformes: "Auto-hébergé (serveur ou bibliothèque)",
            Licence: "Apache-2.0",
            "Différence principale": "Une base avec filtrage des métadonnées, pas seulement une bibliothèque d’index"
          },
          {
            Outil: "[Qdrant](/fr/power-local-llm/qdrant-review)",
            Plateformes: "Auto-hébergé (serveur ou bibliothèque)",
            Licence: "Apache-2.0",
            "Différence principale": "Un serveur avec filtrage, recherche hybride et offre cloud gérée"
          },
          {
            Outil: "[Milvus](/fr/power-local-llm/milvus-review)",
            Plateformes: "macOS / Windows / Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Une base conçue pour le cluster, aussi en cloud géré"
          },
          {
            Outil: "[Weaviate](/fr/power-local-llm/weaviate-review)",
            Plateformes: "Auto-hébergé (serveur ou bibliothèque)",
            Licence: "BSD-3-Clause + Weaviate License",
            "Différence principale": "Un serveur avec recherche hybride ; des fonctions réservées ont une licence distincte"
          }
        ],
        note: "Une bibliothèque et une base de données répondent à des besoins différents."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "FAISS est-il une base vectorielle ?",
            a: "Non. C’est une bibliothèque qui recherche et regroupe des vecteurs dans votre programme."
          },
          {
            q: "FAISS fonctionne-t-il sans carte graphique ?",
            a: "Oui. faiss-cpu s’installe avec pip et les index CPU ne demandent pas de GPU."
          },
          {
            q: "Quelle est la licence de FAISS ?",
            a: "MIT, voir le [fichier de licence](https://github.com/facebookresearch/faiss/blob/main/LICENSE)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "FAISS convient aux développeurs qui veulent la recherche vectorielle comme brique et gèrent eux-mêmes documents et métadonnées. Sinon, préférez une base vectorielle."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site du projet](https://faiss.ai)",
          "[Guide d’installation](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[Dépôt et README](https://github.com/facebookresearch/faiss)",
          "[Fichier de licence](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[Version 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Chroma](/fr/power-local-llm/chroma-review) — base vectorielle intégrable",
          "[Qdrant](/fr/power-local-llm/qdrant-review) — serveur de base vectorielle"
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
    title: "FAISSレビュー：pip導入と大規模ベクトル検索",
    seoTitle: "FAISSレビュー：pip導入と大規模ベクトル検索",
    intro: "[FAISS](https://faiss.ai)は、密ベクトルの類似検索とクラスタリングを行うオープンソースのライブラリで、主にMetaで開発されています。このレビューは公式サイト、リポジトリ、インストールガイド、リリースノートに基づいています。",
    metaDescription: "FAISSレビュー：圧縮インデックスで数十億件規模まで扱えるベクトル検索ライブラリ。CPU・GPU向けpipパッケージ、導入手順、必要な環境と制約を解説します。",
    twitterDescription: "FAISSレビュー：圧縮インデックスで数十億件規模まで扱えるベクトル検索ライブラリ。CPU・GPU向けpipパッケージ、導入手順、必要な環境と制約を解説します。",
    audience: "検索やRAGを自分のコードに組み込み、サーバーなしのベクトル索引が必要な開発者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS レビュー",
    targetKeywords: [
      "FAISS レビュー",
      "FAISS インストール",
      "faiss-cpu pip",
      "faiss-gpu",
      "FAISS 対応OS",
      "FAISS ライセンス",
      "FAISS 代替"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[README](https://github.com/facebookresearch/faiss)によると、FAISSはRAMに収まらないかもしれない規模を含め任意の大きさのベクトル集合を検索でき、圧縮インデックスは1台のサーバーで数十億件まで拡張できます。** **データベースサーバーではなく、自分のプログラムに組み込むPython対応のC++ライブラリで、pipで導入します。**",
    quickAnswerTop: {
      ja: {
        question: "FAISSはcondaとpipのどちらで入れますか？",
        answer: "pipです。[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)はPyPIをサポート対象とし、condaは非推奨になる予定と記しています。[公式サイト](https://faiss.ai)は現在もcondaを推奨しています。 READMEによると、圧縮インデックスは1台で数十億件まで扱えます。",
        bullets: [
          "pipパッケージはfaiss-cpu、faiss-gpu、faiss-gpu-cuvsです。",
          "faiss-cpuはPython 3.10以上でLinux、macOS、Windowsに対応します。",
          "GPU版のpipパッケージはLinux x86-64専用です。"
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
        label: "FAISSをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "FAISSとは",
        anchor: "what-is-faiss"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "FAISSのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "情報源で確認できる機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "制限事項と確認できなかった点",
        anchor: "limits"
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
            text: "FAISSは、ベクトルの高速な類似検索のためのMetaのオープンソースライブラリです。"
          },
          {
            type: "plain-terms",
            text: "埋め込みモデルが文章や画像を数値の列に変え、FAISSが検索内容に最も近い列を見つけます。"
          }
        ],
        items: [
          "種類：ライブラリ（C++とPython）。サーバーではありません。",
          "ハードウェア：CPU索引と、CUDAまたはAMD ROCmのGPU索引。",
          "距離：L2、内積、正規化ベクトルによるコサイン類似度。",
          "バージョン：1.16.1（2026年12月4日）。コードの最終更新は2026年12月30日。",
          "ライセンス：MIT。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストはしていません。本稿はプロジェクトサイト、リポジトリ、インストールガイド、リリースノートに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "FAISSをインストールする前に",
        content: "**環境に合うパッケージを選び、文章とメタデータの保存先を決めておきます。**",
        items: [
          "クイックスタートでは分からない点： condaかpipかで公式サイトと[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)の記述が異なります。リポジトリのガイドはPyPIを挙げています。",
          "既知の制限： [インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)にはPyPIのAMD ROCmパッケージがなく、ROCm向けcondaパッケージは未提供とされています。",
          "注意点： FAISSが返すのはベクトルのIDと距離です。文書やメタデータの保存はREADMEに記載がなく、自分のコードで管理します。",
          "代替ツール： メタデータ絞り込みのあるデータベースが欲しい場合は[Chroma](/ja/power-local-llm/chroma-review)や[Qdrant](/ja/power-local-llm/qdrant-review)。"
        ],
        note: "2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-faiss",
        title: "FAISSとは",
        content: [
          "**FAISSはベクトルを索引に保存し、問い合わせに最も似たものを返します。** ベクトルをそのまま保持する索引もあれば、精度を少し下げて圧縮し、多くをメモリに載せる索引もあります。",
          "[公式サイト](https://faiss.ai)によると、索引はRAMに置かれ、ディスクに保存できます。[リリースノート](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)によると1.16.1でbalanced e-meansが追加されました。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**FAISSは無料です。CPU版はpipで導入し、LinuxではGPU版も選べます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "インストール",
            "内容": "`pip install faiss-cpu`（GPU版は[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)を参照）"
          },
          {
            "項目": "公式サイト",
            "内容": "[faiss.ai](https://faiss.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            "項目": "バージョン",
            "内容": "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)、2026年12月4日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月30日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "プロジェクトのサイトにプライバシーポリシーは見つかりませんでした"
          }
        ],
        note: "faiss-gpuはCUDA 12.6以上、faiss-gpu-cuvsはCUDA 13とPython 3.11以上が必要です。"
      },
      setup: {
        id: "setup",
        title: "FAISSのセットアップ手順",
        content: [
          "**[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)と[入門ページ](https://github.com/facebookresearch/faiss/wiki/Getting-started)に基づきます。**"
        ],
        numberedItems: [
          "Pythonが3.10以上か確認します。",
          "CPUの場合は`pip install faiss-cpu`を実行します。",
          "Linux x86-64のNVIDIA GPUでは代わりに`pip install faiss-gpu`（CUDA 12.6以上）か`pip install faiss-gpu-cuvs`（CUDA 13、Python 3.11以上）を使います。",
          "埋め込みモデルでベクトルを`float32`の行列として作ります。",
          "次元数を指定して`IndexFlatL2`などのインデックスを作り、`add`してから`search`します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        content: [
          "**[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)によります。**"
        ],
        items: [
          "**faiss-cpu：** Linux x86-64・aarch64、macOS arm64・x86-64、Windows x86-64・arm64。",
          "**GPUパッケージ：** Linux x86-64のみ。",
          "**Apple SiliconのGPU：** macOSでソースからビルドすると、Metalバックエンドが標準で作られます。",
          "**メモリ：** フラットインデックスはベクトル全体をRAMに保持します。圧縮インデックスは消費が少ない分、検索精度が下がります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        content: [
          "**FAISSに埋め込みモデルや言語モデルは含まれません。** 渡されたベクトルを検索するので、ローカルの埋め込みモデルで作ればテキストもベクトルも手元に置けます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**索引の種類。** 全件探索、HNSW、NSG、圧縮コードなど。",
          "**GPU。** CPU索引の代わりにGPU索引を使えます。",
          "**IDによる絞り込み。** IDの条件で一部のベクトルを検索対象から外せます。",
          "**対応言語。** C++とPython。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**ノートの意味検索：** 各段落を埋め込み、インデックスに追加して、埋め込んだ質問で検索します。",
          "**コサイン類似度：** ベクトルを正規化して内積で検索します。",
          "**GPUで高速化：** `GpuIndexFlatL2`などのGPUインデックスをCPU版の代わりに使えます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**[入門ページ](https://github.com/facebookresearch/faiss/wiki/Getting-started)と[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)に基づきます。**"
        ],
        items: [
          "**データ型の誤り。** FAISSは`float32`を前提とします。ほかの配列は先に変換します。",
          "**学習の省略。** 多くのインデックスは`add`の前に`train`が必要です（`IndexFlatL2`は不要）。",
          "**FAISSと一緒にPyTorchをcondaで入れる。** PyTorchはAnacondaチャンネルでの配布を終えたため、pipで導入します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**FAISSは自分のマシンの自分のプロセス内で動きます。** データの行き先は、埋め込みモデルを含む周囲のプログラム次第です。",
          "faiss.aiにプライバシーポリシーは見つかりませんでした。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**ベクトル検索をアプリに組み込む開発者。**",
          "**索引方式を比較する研究者。**",
          "**文書を自前で保存する検索システム。**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "制約",
        items: [
          "**完成品アプリ。** チャットや文書の画面はありません。",
          "**データベース機能。** READMEにサーバー、ユーザー管理、文書保存の記載はありません。",
          "**WindowsやmacOSのGPU。** GPU版pipパッケージはLinux x86-64専用です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Chroma](/ja/power-local-llm/chroma-review)",
            "対応環境": "セルフホスト（サーバーまたはライブラリ）",
            "ライセンス": "Apache-2.0",
            "主な違い": "索引ライブラリだけでなく、メタデータ絞り込みを持つデータベース"
          },
          {
            "ツール": "[Qdrant](/ja/power-local-llm/qdrant-review)",
            "対応環境": "セルフホスト（サーバーまたはライブラリ）",
            "ライセンス": "Apache-2.0",
            "主な違い": "絞り込み、ハイブリッド検索、任意のマネージドクラウドを持つサーバー"
          },
          {
            "ツール": "[Milvus](/ja/power-local-llm/milvus-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "クラスタ運用向けのデータベース。マネージドクラウドもあり"
          },
          {
            "ツール": "[Weaviate](/ja/power-local-llm/weaviate-review)",
            "対応環境": "セルフホスト（サーバーまたはライブラリ）",
            "ライセンス": "BSD-3-Clause + Weaviate License",
            "主な違い": "ハイブリッド検索を持つサーバー。一部機能は別ライセンス"
          }
        ],
        note: "ライブラリとデータベースは役割が異なります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "FAISSはベクトルデータベースですか？",
            a: "いいえ。プログラム内でベクトルを検索・分類するライブラリです。"
          },
          {
            q: "グラフィックカードなしで動きますか？",
            a: "はい。faiss-cpuはpipで導入でき、CPU索引にGPUは不要です。"
          },
          {
            q: "ライセンスは何ですか？",
            a: "MITです。[ライセンスファイル](https://github.com/facebookresearch/faiss/blob/main/LICENSE)を参照してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "FAISSは、ベクトル検索を部品として使い、文書とメタデータは自分で管理する開発者に向きます。そこまで任せたい場合はベクトルデータベースを選んでください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[公式サイト](https://faiss.ai)",
          "[インストールガイド](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[リポジトリとREADME](https://github.com/facebookresearch/faiss)",
          "[ライセンスファイル](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[リリース1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Chroma](/ja/power-local-llm/chroma-review) — 組み込み可能なベクトルDB",
          "[Qdrant](/ja/power-local-llm/qdrant-review) — ベクトルDBサーバー"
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
    title: "Análise do FAISS: instalação com pip e busca vetorial",
    seoTitle: "Análise do FAISS: instalação com pip e busca vetorial",
    intro: "O [FAISS](https://faiss.ai) é uma biblioteca de código aberto para busca por similaridade e agrupamento de vetores densos, desenvolvida principalmente na Meta. Esta análise se baseia no site do projeto, no repositório, no guia de instalação e nas notas de versão.",
    metaDescription: "Análise do FAISS: busca vetorial que pode chegar a bilhões de vetores com índices compactados. Pacotes pip para CPU e GPU, instalação e limites.",
    twitterDescription: "Análise do FAISS: busca vetorial que pode chegar a bilhões de vetores com índices compactados. Pacotes pip para CPU e GPU, instalação e limites.",
    audience: "Desenvolvedores que colocam busca ou recuperação no próprio código e precisam de um índice vetorial sem servidor.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS análise",
    targetKeywords: [
      "FAISS análise",
      "instalar FAISS",
      "faiss-cpu pip",
      "faiss-gpu",
      "plataformas do FAISS",
      "licença do FAISS",
      "alternativas ao FAISS"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o [README](https://github.com/facebookresearch/faiss), o FAISS busca em conjuntos de vetores de qualquer tamanho, inclusive os que podem não caber na RAM, e seus índices compactados chegam a bilhões de vetores em um único servidor.** **É uma biblioteca C++ com interface em Python que você incorpora ao seu programa, não um servidor de banco de dados; a instalação é pelo pip.**",
    quickAnswerTop: {
      pt: {
        question: "Devo instalar o FAISS com conda ou pip?",
        answer: "Com pip. O [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) diz que o PyPI é o caminho suportado e que o conda está sendo descontinuado, embora o [site do projeto](https://faiss.ai) ainda recomende o conda. Segundo o README, seus índices compactados chegam a bilhões de vetores em um servidor.",
        bullets: [
          "Pacotes pip: faiss-cpu, faiss-gpu e faiss-gpu-cuvs.",
          "O faiss-cpu cobre Linux, macOS e Windows com Python 3.10 ou mais recente.",
          "Os pacotes pip para GPU são só para Linux x86-64."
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
        label: "Antes de instalar o FAISS",
        anchor: "before-you-install"
      },
      {
        label: "O que é o FAISS?",
        anchor: "what-is-faiss"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o FAISS",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features"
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
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Limites e o que não pudemos verificar",
        anchor: "limits"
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
            text: "O FAISS é a biblioteca de código aberto da Meta para busca rápida por similaridade entre vetores."
          },
          {
            type: "plain-terms",
            text: "Um modelo de embeddings transforma textos ou imagens em listas de números; o FAISS acha as mais próximas da sua consulta."
          }
        ],
        items: [
          "Tipo: biblioteca (C++ com Python), não um servidor.",
          "Hardware: índices de CPU e de GPU com CUDA ou AMD ROCm.",
          "Distâncias: L2, produto interno e cosseno com vetores normalizados.",
          "Versão: 1.16.1 de 4 de dezembro de 2026; última mudança de código em 30 de dezembro de 2026.",
          "Licença: MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática: esta análise se baseia no site do projeto, no repositório, no guia de instalação e nas notas de versão."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o FAISS",
        content: "**Escolha o pacote conforme a plataforma e planeje onde ficarão textos e metadados.**",
        items: [
          "O que o início rápido não mostra: O site e o [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) divergem sobre conda e pip; o guia do repositório indica o PyPI.",
          "Limite conhecido: O [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) não lista pacote AMD ROCm no PyPI e diz que o pacote conda para ROCm ainda não está disponível.",
          "Atenção: O FAISS devolve IDs de vetores e distâncias. O README não descreve armazenamento de documentos ou metadados: seu código cuida disso.",
          "Alternativas: [Chroma](/pt/power-local-llm/chroma-review) ou [Qdrant](/pt/power-local-llm/qdrant-review) se você quer um banco com filtro de metadados em vez de uma biblioteca."
        ],
        note: "Lido em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-faiss",
        title: "O que é o FAISS?",
        content: [
          "**O FAISS guarda vetores em um índice e devolve os mais parecidos com um vetor de consulta.** Alguns índices mantêm os vetores como estão; outros os comprimem para caber mais na memória, perdendo um pouco de precisão.",
          "O índice fica na RAM e pode ser salvo em disco, segundo o [site do projeto](https://faiss.ai). A versão 1.16.1 acrescentou balanced e-means, conforme as [notas](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O FAISS é gratuito; instale o pacote de CPU com pip ou um pacote de GPU no Linux.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Instalação",
            Detalhes: "`pip install faiss-cpu` (pacotes GPU: veja o [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md))"
          },
          {
            Item: "Site",
            Detalhes: "[faiss.ai](https://faiss.ai)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            Item: "Versão",
            Detalhes: "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1), 4 de dezembro de 2026"
          },
          {
            Item: "Última atualização",
            Detalhes: "30 de dezembro de 2026 (commit de código)"
          },
          {
            Item: "Política de privacidade",
            Detalhes: "Nenhuma política de privacidade encontrada no site do projeto"
          }
        ],
        note: "O faiss-gpu exige CUDA 12.6 ou mais recente; o faiss-gpu-cuvs exige CUDA 13 e Python 3.11 ou mais recente."
      },
      setup: {
        id: "setup",
        title: "Como instalar o FAISS",
        content: [
          "**Conforme o [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) e a [página de primeiros passos](https://github.com/facebookresearch/faiss/wiki/Getting-started).**"
        ],
        numberedItems: [
          "Confira a versão do Python: 3.10 ou mais nova.",
          "Na CPU, execute `pip install faiss-cpu`.",
          "Para uma GPU NVIDIA em Linux x86-64, use no lugar `pip install faiss-gpu` (CUDA 12.6 ou mais novo) ou `pip install faiss-gpu-cuvs` (CUDA 13, Python 3.11 ou mais novo).",
          "Gere os vetores como matrizes `float32` com o seu modelo de embeddings.",
          "Crie um índice como `IndexFlatL2` com a dimensão dos vetores, chame `add` e depois `search`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Conforme o [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**faiss-cpu:** Linux x86-64 e aarch64, macOS arm64 e x86-64, Windows x86-64 e arm64.",
          "**Pacotes GPU:** apenas Linux x86-64.",
          "**GPU do Apple Silicon:** ao compilar o FAISS no macOS, um backend Metal é construído por padrão.",
          "**Memória:** índices planos mantêm os vetores completos na RAM; os compactados usam menos e buscam com menos precisão."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O FAISS não traz modelo de embeddings nem de linguagem.** Ele busca nos vetores que você fornece; gerando-os com um modelo local, textos e vetores ficam na sua máquina."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        items: [
          "**Tipos de índice.** Busca plana, HNSW, NSG e códigos comprimidos, entre outros.",
          "**GPU.** Índices de GPU podem substituir os de CPU.",
          "**Filtro por ID.** Parte dos vetores pode ser ignorada por uma condição sobre os IDs.",
          "**Interfaces.** C++ e Python."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Busca semântica nas suas notas:** gere o embedding de cada trecho, adicione a um índice e pesquise com a pergunta vetorizada.",
          "**Similaridade de cosseno:** normalize os vetores e busque por produto interno.",
          "**Usar a GPU:** um índice de GPU como `GpuIndexFlatL2` pode substituir o de CPU."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Da [página de primeiros passos](https://github.com/facebookresearch/faiss/wiki/Getting-started) e do [guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**Tipo de dado errado.** O FAISS espera `float32`; converta outros arrays antes.",
          "**Pular o treinamento.** A maioria dos índices precisa de `train` antes de `add`; o `IndexFlatL2` não.",
          "**Instalar o PyTorch via conda junto do FAISS.** O PyTorch não publica mais no canal Anaconda; instale-o com pip."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O FAISS roda dentro do seu próprio processo, na sua máquina.** O destino dos dados depende do programa em volta, incluindo o modelo de embeddings.",
          "Não encontramos política de privacidade em faiss.ai."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores** que colocam busca vetorial no próprio aplicativo.",
          "**Pesquisadores** que comparam tipos de índice.",
          "**Sistemas de recuperação** que guardam os documentos por conta própria."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites",
        items: [
          "**Aplicativo pronto.** Não há janela de chat nem de documentos.",
          "**Recursos de banco de dados.** O README não descreve servidor, usuários nem armazenamento de documentos.",
          "**GPU no Windows ou macOS.** Os pacotes pip de GPU são só para Linux x86-64."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Chroma](/pt/power-local-llm/chroma-review)",
            Plataformas: "Auto-hospedado (servidor ou biblioteca)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Banco com filtro de metadados, não só uma biblioteca de índices"
          },
          {
            Ferramenta: "[Qdrant](/pt/power-local-llm/qdrant-review)",
            Plataformas: "Auto-hospedado (servidor ou biblioteca)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Servidor com filtro de metadados, busca híbrida e nuvem gerenciada opcional"
          },
          {
            Ferramenta: "[Milvus](/pt/power-local-llm/milvus-review)",
            Plataformas: "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Banco feito para cluster, também em nuvem gerenciada"
          },
          {
            Ferramenta: "[Weaviate](/pt/power-local-llm/weaviate-review)",
            Plataformas: "Auto-hospedado (servidor ou biblioteca)",
            "Licença": "BSD-3-Clause + Weaviate License",
            "Principal diferença": "Servidor com busca híbrida; recursos restritos têm licença própria"
          }
        ],
        note: "Biblioteca e banco de dados resolvem tarefas diferentes."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O FAISS é um banco de dados vetorial?",
            a: "Não. É uma biblioteca para buscar e agrupar vetores dentro do seu programa."
          },
          {
            q: "O FAISS funciona sem placa de vídeo?",
            a: "Sim. O faiss-cpu é instalado com pip e os índices de CPU dispensam GPU."
          },
          {
            q: "Qual é a licença do FAISS?",
            a: "MIT, veja o [arquivo de licença](https://github.com/facebookresearch/faiss/blob/main/LICENSE)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O FAISS serve a desenvolvedores que querem a busca vetorial como peça e vão cuidar de documentos e metadados. Se quiser isso pronto, escolha um banco vetorial."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do projeto](https://faiss.ai)",
          "[Guia de instalação](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[Repositório e README](https://github.com/facebookresearch/faiss)",
          "[Arquivo de licença](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[Versão 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Chroma](/pt/power-local-llm/chroma-review) — banco vetorial incorporável",
          "[Qdrant](/pt/power-local-llm/qdrant-review) — servidor de banco vetorial"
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
    title: "مراجعة FAISS: التثبيت عبر pip والبحث المتجهي",
    seoTitle: "مراجعة FAISS: التثبيت عبر pip والبحث المتجهي",
    intro: "[FAISS](https://faiss.ai) مكتبة مفتوحة المصدر للبحث بالتشابه وتجميع المتجهات الكثيفة، تُطوَّر أساساً في Meta. تستند هذه المراجعة إلى موقع المشروع والمستودع ودليل التثبيت وملاحظات الإصدار.",
    metaDescription: "مراجعة FAISS: بحث متجهي يمكن أن يتوسّع إلى مليارات المتجهات بفهارس مضغوطة. حزم pip للمعالج المركزي ومعالج الرسومات، وخطوات الإعداد والعتاد والقيود.",
    twitterDescription: "مراجعة FAISS: بحث متجهي يمكن أن يتوسّع إلى مليارات المتجهات بفهارس مضغوطة. حزم pip للمعالج المركزي ومعالج الرسومات، وخطوات الإعداد والعتاد والقيود.",
    audience: "للمطورين الذين يضيفون البحث أو الاسترجاع إلى شيفرتهم ويحتاجون فهرس متجهات دون خادم.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS مراجعة",
    targetKeywords: [
      "FAISS مراجعة",
      "تثبيت FAISS",
      "faiss-cpu pip",
      "faiss-gpu",
      "منصات FAISS",
      "ترخيص FAISS",
      "بدائل FAISS"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب [README](https://github.com/facebookresearch/faiss) يبحث FAISS في مجموعات متجهات بأي حجم، بما فيها ما قد لا تتسع له الذاكرة، وتتوسّع فهارسه المضغوطة إلى مليارات المتجهات على خادم واحد.** **إنه مكتبة C++ بواجهة Python تضيفها إلى برنامجك، وليست خادم قاعدة بيانات؛ وتُثبَّت عبر pip.**",
    quickAnswerTop: {
      ar: {
        question: "هل أثبّت FAISS عبر conda أم pip؟",
        answer: "عبر pip. ينص [دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) على أن PyPI هو الطريق المدعوم وأن conda يجري الاستغناء عنه، رغم أن [موقع المشروع](https://faiss.ai) ما زال يوصي بـ conda. ووفق README تتوسّع فهارسه المضغوطة إلى مليارات المتجهات على خادم واحد.",
        bullets: [
          "حزم pip: ‏faiss-cpu و faiss-gpu و faiss-gpu-cuvs.",
          "تغطي faiss-cpu أنظمة لينكس وmacOS وويندوز مع Python 3.10 أو أحدث.",
          "حزم pip لوحدة GPU متاحة للينكس x86-64 فقط."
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
        label: "قبل تثبيت FAISS",
        anchor: "before-you-install"
      },
      {
        label: "ما هو FAISS؟",
        anchor: "what-is-faiss"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد FAISS",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات التي تؤكدها المصادر",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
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
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "الحدود وما تعذر علينا التحقق منه",
        anchor: "limits"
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
            text: "FAISS مكتبة Meta مفتوحة المصدر للبحث السريع بالتشابه بين المتجهات."
          },
          {
            type: "plain-terms",
            text: "يحوّل نموذج التضمين النصوص أو الصور إلى قوائم أرقام، وتعثر FAISS على الأقرب منها إلى استعلامك."
          }
        ],
        items: [
          "النوع: مكتبة (C++ مع Python) وليست خادماً.",
          "العتاد: فهارس للمعالج وفهارس GPU عبر CUDA أو AMD ROCm.",
          "المقاييس: L2 والجداء الداخلي وتشابه جيب التمام عبر متجهات مطبّعة.",
          "الإصدار: 1.16.1 بتاريخ 4 ديسمبر 2026، وآخر تحديث للشيفرة في 30 ديسمبر 2026.",
          "الرخصة: MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عملياً: تستند هذه المراجعة إلى موقع المشروع ومستودعه ودليل التثبيت وملاحظات الإصدار."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت FAISS",
        content: "**اختر الحزمة المناسبة لمنصتك، وحدد أين ستحفظ النصوص والبيانات الوصفية.**",
        items: [
          "ما لا يظهره دليل البدء السريع: يختلف الموقع و[دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) بشأن conda وpip، ويذكر الدليل الموجود في المستودع PyPI.",
          "قيد معروف: لا يذكر [دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) حزمة AMD ROCm على PyPI، ويقول إن حزمة conda الخاصة بـ ROCm غير متاحة بعد.",
          "انتبه: تعيد FAISS معرّفات المتجهات والمسافات. لا يصف README تخزيناً للمستندات أو البيانات الوصفية، فتتولى شيفرتك ذلك.",
          "البدائل: [Chroma](/ar/power-local-llm/chroma-review) أو [Qdrant](/ar/power-local-llm/qdrant-review) إن أردت قاعدة بيانات مع تصفية البيانات الوصفية بدل مكتبة."
        ],
        note: "قُرئ في 1 يناير 2027."
      },
      overview: {
        id: "what-is-faiss",
        title: "ما هو FAISS؟",
        content: [
          "**تحفظ FAISS المتجهات في فهرس وتعيد الأقرب إلى متجه الاستعلام.** بعض الفهارس تبقي المتجهات كما هي، وبعضها يضغطها لتتسع الذاكرة لعدد أكبر على حساب شيء من الدقة.",
          "يقيم الفهرس في الذاكرة ويمكن حفظه على القرص بحسب [موقع المشروع](https://faiss.ai). وأضاف الإصدار 1.16.1 خوارزمية balanced e-means وفق [ملاحظات الإصدار](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**FAISS مجانية، ثبّت حزمة المعالج عبر pip أو حزمة GPU على لينكس.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "التثبيت",
            "التفاصيل": "`pip install faiss-cpu` (حزم GPU: انظر [دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md))"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[faiss.ai](https://faiss.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)، 4 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "30 ديسمبر 2026 (تعديل على الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نعثر على سياسة خصوصية في موقع المشروع"
          }
        ],
        note: "تتطلب faiss-gpu إصدار CUDA 12.6 أو أحدث، وتتطلب faiss-gpu-cuvs إصدار CUDA 13 وPython 3.11 أو أحدث."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد FAISS",
        content: [
          "**استناداً إلى [دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) و[صفحة البدء](https://github.com/facebookresearch/faiss/wiki/Getting-started).**"
        ],
        numberedItems: [
          "تحقّق من أن إصدار Python ‏3.10 أو أحدث.",
          "على المعالج المركزي شغّل `pip install faiss-cpu`.",
          "لمعالج NVIDIA على Linux x86-64 استخدم بدلاً منه `pip install faiss-gpu` (CUDA 12.6 أو أحدث) أو `pip install faiss-gpu-cuvs` (CUDA 13 وPython 3.11 أو أحدث).",
          "أنشئ المتجهات كمصفوفات `float32` بنموذج التضمين لديك.",
          "أنشئ فهرساً مثل `IndexFlatL2` ببُعد متجهاتك، ثم نفّذ `add` فـ`search`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**من [دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**faiss-cpu:** ‏Linux x86-64 وaarch64، وmacOS arm64 وx86-64، وWindows x86-64 وarm64.",
          "**حزم معالج الرسومات:** Linux x86-64 فقط.",
          "**معالج رسومات Apple Silicon:** يُبنى دعم Metal افتراضياً عند ترجمة FAISS من المصدر على macOS.",
          "**الذاكرة:** الفهارس المسطحة تحفظ المتجهات كاملة في الذاكرة؛ والمضغوطة تحتاج أقل وتبحث بدقة أدنى."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**لا يتضمن FAISS نموذج تضمين ولا نموذجاً لغوياً.** فهو يبحث في المتجهات التي تزوّده بها؛ وإذا أنشأتها بنموذج تضمين محلي بقيت النصوص والمتجهات على جهازك."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        items: [
          "**أنواع الفهارس.** منها البحث الشامل وHNSW وNSG والرموز المضغوطة.",
          "**GPU.** يمكن أن تحل فهارس GPU محل فهارس المعالج.",
          "**التصفية بالمعرّف.** يمكن استبعاد جزء من المتجهات بشرط على معرّفاتها.",
          "**الواجهات.** C++ وPython."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**بحث دلالي في ملاحظاتك:** احسب تضمين كل فقرة وأضفه إلى فهرس، ثم ابحث بمتجه السؤال.",
          "**تشابه جيب التمام:** طبّع المتجهات وابحث بالضرب الداخلي.",
          "**تسريع بمعالج الرسومات:** يمكن لفهرس مثل `GpuIndexFlatL2` أن يحل محل فهرس المعالج المركزي."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**من [صفحة البدء](https://github.com/facebookresearch/faiss/wiki/Getting-started) و[دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md).**"
        ],
        items: [
          "**نوع بيانات خاطئ.** يتوقع FAISS ‏`float32`؛ حوّل المصفوفات الأخرى أولاً.",
          "**تخطي التدريب.** تحتاج معظم أنواع الفهارس إلى `train` قبل `add`؛ أما `IndexFlatL2` فلا.",
          "**تثبيت PyTorch عبر conda بجانب FAISS.** لم يعد PyTorch ينشر على قناته في Anaconda؛ ثبّته عبر pip."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**تعمل FAISS داخل عمليتك الخاصة على جهازك.** ويتوقف مسار البيانات على البرنامج المحيط بها، ومنه نموذج التضمين المستخدم.",
          "لم نجد سياسة خصوصية على faiss.ai."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطورون** الذين يدمجون البحث المتجهي في تطبيقاتهم.",
          "**الباحثون** الذين يقارنون أنواع الفهارس.",
          "**أنظمة الاسترجاع** التي تحفظ مستنداتها بنفسها."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "القيود",
        items: [
          "**تطبيق جاهز.** لا توجد نافذة محادثة أو مستندات.",
          "**خصائص قواعد البيانات.** لا يصف README خادماً ولا إدارة مستخدمين ولا مخزن مستندات.",
          "**GPU على ويندوز أو macOS.** حزم pip لوحدة GPU للينكس x86-64 فقط."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "الأداة": "[Chroma](/ar/power-local-llm/chroma-review)",
            "المنصات": "استضافة ذاتية (خادم أو مكتبة)",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "قاعدة بيانات مع تصفية البيانات الوصفية لا مجرد مكتبة فهارس"
          },
          {
            "الأداة": "[Qdrant](/ar/power-local-llm/qdrant-review)",
            "المنصات": "استضافة ذاتية (خادم أو مكتبة)",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "خادم بتصفية وبحث هجين وخيار سحابي مُدار"
          },
          {
            "الأداة": "[Milvus](/ar/power-local-llm/milvus-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "قاعدة بيانات مصممة للعمل العنقودي، مع خيار سحابي مُدار"
          },
          {
            "الأداة": "[Weaviate](/ar/power-local-llm/weaviate-review)",
            "المنصات": "استضافة ذاتية (خادم أو مكتبة)",
            "الرخصة": "BSD-3-Clause + Weaviate License",
            "الفرق الأساسي": "خادم ببحث هجين، وللميزات المقيدة رخصة منفصلة"
          }
        ],
        note: "المكتبة وقاعدة البيانات تؤديان مهمتين مختلفتين."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل FAISS قاعدة بيانات متجهية؟",
            a: "لا. إنها مكتبة للبحث في المتجهات وتجميعها داخل برنامجك."
          },
          {
            q: "هل تعمل دون بطاقة رسومية؟",
            a: "نعم. تُثبت faiss-cpu عبر pip ولا تحتاج فهارس المعالج إلى GPU."
          },
          {
            q: "ما رخصة FAISS؟",
            a: "MIT، انظر [ملف الترخيص](https://github.com/facebookresearch/faiss/blob/main/LICENSE)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تناسب FAISS المطورين الذين يريدون البحث المتجهي لبنةً ويتولون المستندات والبيانات الوصفية بأنفسهم. وإن أردت ذلك جاهزاً فاختر قاعدة بيانات متجهية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع المشروع](https://faiss.ai)",
          "[دليل التثبيت](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[المستودع وREADME](https://github.com/facebookresearch/faiss)",
          "[ملف الترخيص](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[الإصدار 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Chroma](/ar/power-local-llm/chroma-review) — قاعدة متجهية قابلة للتضمين",
          "[Qdrant](/ar/power-local-llm/qdrant-review) — خادم قاعدة متجهية"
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
    title: "FAISS 评测：pip 安装与超大规模向量检索",
    seoTitle: "FAISS 评测：pip 安装与超大规模向量检索",
    intro: "[FAISS](https://faiss.ai) 是用于稠密向量相似度搜索和聚类的开源库，主要由 Meta 开发。本评测基于项目网站、代码仓库、安装指南和版本说明。",
    metaDescription: "FAISS 评测：借助压缩索引可扩展到数十亿向量的开源向量检索库。介绍 CPU 与 GPU 的 pip 安装包、安装步骤、硬件要求与使用限制。",
    twitterDescription: "FAISS 评测：借助压缩索引可扩展到数十亿向量的开源向量检索库。介绍 CPU 与 GPU 的 pip 安装包、安装步骤、硬件要求与使用限制。",
    audience: "适合要在自己的代码中加入搜索或检索、需要无服务器向量索引的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS 评测",
    targetKeywords: [
      "FAISS 评测",
      "FAISS 安装",
      "faiss-cpu pip",
      "faiss-gpu",
      "FAISS 支持平台",
      "FAISS 许可证",
      "FAISS 替代"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据 [README](https://github.com/facebookresearch/faiss)，FAISS 可以检索任意规模的向量集合，包括可能无法装入内存的集合，其压缩索引可在单台服务器上扩展到数十亿向量。** **它是带 Python 接口的 C++ 库，嵌入到你自己的程序中使用，而不是数据库服务器；用 pip 安装。**",
    quickAnswerTop: {
      zh: {
        question: "安装 FAISS 应该用 conda 还是 pip？",
        answer: "用 pip。[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)称 PyPI 是受支持的方式，conda 正在被弃用，不过[项目网站](https://faiss.ai)仍推荐 conda。README 称其压缩索引可在单台服务器上扩展到数十亿向量。",
        bullets: [
          "pip 包：faiss-cpu、faiss-gpu 和 faiss-gpu-cuvs。",
          "faiss-cpu 支持 Linux、macOS 和 Windows，需要 Python 3.10 及以上。",
          "GPU 版 pip 包仅支持 Linux x86-64。"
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
        label: "安装 FAISS 之前",
        anchor: "before-you-install"
      },
      {
        label: "FAISS 是什么？",
        anchor: "what-is-faiss"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 FAISS",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "来源确认的功能",
        anchor: "key-features"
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
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "局限与未能核实的内容",
        anchor: "limits"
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
            text: "FAISS 是 Meta 的开源库，用于快速的向量相似度搜索。"
          },
          {
            type: "plain-terms",
            text: "嵌入模型把文字或图片变成一串数字，FAISS 找出与查询最接近的那些。"
          }
        ],
        items: [
          "类型：库（C++ 带 Python 接口），不是服务器。",
          "硬件：CPU 索引，以及基于 CUDA 或 AMD ROCm 的 GPU 索引。",
          "距离：L2、内积，以及归一化向量上的余弦相似度。",
          "版本：1.16.1（2026年12月4日）；代码最后更新于2026年12月30日。",
          "许可证：MIT。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实际测试：本文依据项目网站、代码仓库、安装指南和版本说明。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 FAISS 之前",
        content: "**按平台选择软件包，并想好文本和元数据存在哪里。**",
        items: [
          "快速上手没有说明的： 网站与[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)在 conda 和 pip 上说法不同；仓库中的指南指向 PyPI。",
          "已知限制： [安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)没有列出 PyPI 上的 AMD ROCm 包，并称 ROCm 的 conda 包尚未提供。",
          "注意： FAISS 返回向量 ID 和距离。README 没有描述文档或元数据的存储，需要由你的代码保存。",
          "替代方案： 如果想要带元数据过滤的数据库而不是库，可看 [Chroma](/zh/power-local-llm/chroma-review) 或 [Qdrant](/zh/power-local-llm/qdrant-review)。"
        ],
        note: "2027 年 1 月 1 日查阅。"
      },
      overview: {
        id: "what-is-faiss",
        title: "FAISS 是什么？",
        content: [
          "**FAISS 把向量存入索引，返回与查询向量最相似的项。** 有些索引原样保存向量，有些则压缩向量以便在内存中放下更多，代价是损失一些精度。",
          "据[项目网站](https://faiss.ai)，索引位于内存中，也可以保存到磁盘。据[版本说明](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)，1.16.1 增加了 balanced e-means。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**FAISS 免费：用 pip 安装 CPU 包，Linux 上也可安装 GPU 包。**"
        ],
        columns: [
          "项目",
          "详情"
        ],
        rows: [
          {
            "项目": "安装",
            "详情": "`pip install faiss-cpu`（GPU 包见[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)）"
          },
          {
            "项目": "官方网站",
            "详情": "[faiss.ai](https://faiss.ai)"
          },
          {
            "项目": "源代码",
            "详情": "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            "项目": "版本",
            "详情": "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)，2026年12月4日"
          },
          {
            "项目": "最后更新",
            "详情": "2026年12月30日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "详情": "项目网站上未找到隐私政策"
          }
        ],
        note: "faiss-gpu 需要 CUDA 12.6 及以上；faiss-gpu-cuvs 需要 CUDA 13 和 Python 3.11 及以上。"
      },
      setup: {
        id: "setup",
        title: "如何安装 FAISS",
        content: [
          "**依据[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)和[入门页面](https://github.com/facebookresearch/faiss/wiki/Getting-started)。**"
        ],
        numberedItems: [
          "确认 Python 版本为 3.10 或更高。",
          "CPU 环境运行 `pip install faiss-cpu`。",
          "Linux x86-64 上的 NVIDIA GPU 改用 `pip install faiss-gpu`（CUDA 12.6 及以上）或 `pip install faiss-gpu-cuvs`（CUDA 13、Python 3.11 及以上）。",
          "用嵌入模型生成 `float32` 向量矩阵。",
          "按向量维度创建 `IndexFlatL2` 等索引，先 `add` 再 `search`。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**依据[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)。**"
        ],
        items: [
          "**faiss-cpu：**Linux x86-64 与 aarch64、macOS arm64 与 x86-64、Windows x86-64 与 arm64。",
          "**GPU 安装包：**仅 Linux x86-64。",
          "**Apple 芯片 GPU：**在 macOS 上从源码编译时默认构建 Metal 后端。",
          "**内存：**扁平索引在内存中保存完整向量；压缩索引占用更少，但检索精度较低。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**FAISS 不包含嵌入模型或语言模型。**它检索你提供的向量；用本地嵌入模型生成向量，文本和向量都可留在本机。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**索引类型。** 包括暴力搜索、HNSW、NSG 和压缩编码等。",
          "**GPU。** GPU 索引可以替代 CPU 索引。",
          "**按 ID 过滤。** 可按 ID 条件排除一部分向量。",
          "**接口。** C++ 和 Python。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**对笔记做语义检索：**为每段生成嵌入，加入索引，再用问题的向量检索。",
          "**余弦相似度：**归一化向量后按内积检索。",
          "**GPU 加速：**可用 `GpuIndexFlatL2` 等 GPU 索引替换 CPU 索引。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自[入门页面](https://github.com/facebookresearch/faiss/wiki/Getting-started)和[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)。**"
        ],
        items: [
          "**数据类型错误。**FAISS 需要 `float32`；其他数组请先转换。",
          "**跳过训练。**多数索引在 `add` 前需要 `train`；`IndexFlatL2` 不需要。",
          "**用 conda 在 FAISS 旁安装 PyTorch。**PyTorch 已不再在其 Anaconda 频道发布，请用 pip 安装。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**FAISS 在你自己机器上的进程内运行。** 数据流向取决于周围的程序，包括所用的嵌入模型。",
          "faiss.ai 上未找到隐私政策。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**在应用中嵌入向量搜索的开发者。**",
          "**比较索引类型的研究人员。**",
          "**自行保存文档的检索系统。**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "使用限制",
        items: [
          "**现成应用。** 没有聊天或文档界面。",
          "**数据库功能。** README 没有描述服务器、用户管理或文档存储。",
          "**Windows 或 macOS 上的 GPU。** GPU 版 pip 包仅限 Linux x86-64。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Chroma](/zh/power-local-llm/chroma-review)",
            "平台": "自托管（服务器或库）",
            "许可证": "Apache-2.0",
            "主要区别": "带元数据过滤的数据库，而不只是索引库"
          },
          {
            "工具": "[Qdrant](/zh/power-local-llm/qdrant-review)",
            "平台": "自托管（服务器或库）",
            "许可证": "Apache-2.0",
            "主要区别": "带过滤、混合搜索和可选托管云的服务器"
          },
          {
            "工具": "[Milvus](/zh/power-local-llm/milvus-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "为集群运行设计的数据库，也有托管云"
          },
          {
            "工具": "[Weaviate](/zh/power-local-llm/weaviate-review)",
            "平台": "自托管（服务器或库）",
            "许可证": "BSD-3-Clause + Weaviate License",
            "主要区别": "带混合搜索的数据库服务器；受限功能另有许可证"
          }
        ],
        note: "库与数据库解决的是不同的问题。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "FAISS 是向量数据库吗？",
            a: "不是。它是在你的程序里搜索和聚类向量的库。"
          },
          {
            q: "没有显卡能用吗？",
            a: "可以。faiss-cpu 用 pip 安装，CPU 索引不需要 GPU。"
          },
          {
            q: "FAISS 用什么许可证？",
            a: "MIT，见[许可证文件](https://github.com/facebookresearch/faiss/blob/main/LICENSE)。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "FAISS 适合把向量搜索当作组件、自己管理文档和元数据的开发者。如果希望这些由现成产品处理，请选择向量数据库。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[项目网站](https://faiss.ai)",
          "[安装指南](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[代码仓库与 README](https://github.com/facebookresearch/faiss)",
          "[许可证文件](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[版本 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Chroma](/zh/power-local-llm/chroma-review) — 可嵌入的向量数据库",
          "[Qdrant](/zh/power-local-llm/qdrant-review) — 向量数据库服务器"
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
    title: "FAISS 리뷰: pip 설치와 대규모 벡터 검색 안내",
    seoTitle: "FAISS 리뷰: pip 설치와 대규모 벡터 검색 안내",
    intro: "[FAISS](https://faiss.ai)는 밀집 벡터의 유사도 검색과 클러스터링을 위한 오픈소스 라이브러리로 주로 Meta에서 개발합니다. 이 리뷰는 프로젝트 웹사이트, 저장소, 설치 가이드, 릴리스 노트를 바탕으로 합니다.",
    metaDescription: "FAISS 리뷰: 압축 인덱스로 수십억 개 벡터까지 확장할 수 있는 벡터 검색 라이브러리. CPU·GPU용 pip 패키지, 설치 방법, 필요 사양과 제약.",
    twitterDescription: "FAISS 리뷰: 압축 인덱스로 수십억 개 벡터까지 확장할 수 있는 벡터 검색 라이브러리. CPU·GPU용 pip 패키지, 설치 방법, 필요 사양과 제약.",
    audience: "검색이나 RAG를 자체 코드에 넣고 서버 없는 벡터 색인이 필요한 개발자에게 맞습니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "FAISS 리뷰",
    targetKeywords: [
      "FAISS 리뷰",
      "FAISS 설치",
      "faiss-cpu pip",
      "faiss-gpu",
      "FAISS 지원 플랫폼",
      "FAISS 라이선스",
      "FAISS 대안"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[README](https://github.com/facebookresearch/faiss)에 따르면 FAISS는 RAM에 다 담기지 않을 수 있는 규모를 포함해 어떤 크기의 벡터 집합도 검색하며, 압축 인덱스는 단일 서버에서 수십억 개까지 확장됩니다.** **데이터베이스 서버가 아니라 내 프로그램에 넣어 쓰는 Python 인터페이스의 C++ 라이브러리이며 pip로 설치합니다.**",
    quickAnswerTop: {
      ko: {
        question: "FAISS는 conda와 pip 중 무엇으로 설치합니까?",
        answer: "pip입니다. [설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)는 PyPI가 지원 방식이며 conda는 지원 중단 중이라고 밝힙니다. [프로젝트 웹사이트](https://faiss.ai)는 여전히 conda를 권장합니다. README에 따르면 압축 인덱스는 서버 한 대에서 수십억 개까지 확장됩니다.",
        bullets: [
          "pip 패키지: faiss-cpu, faiss-gpu, faiss-gpu-cuvs.",
          "faiss-cpu는 Python 3.10 이상에서 Linux, macOS, Windows를 지원합니다.",
          "GPU용 pip 패키지는 Linux x86-64 전용입니다."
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
        label: "FAISS 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "FAISS란 무엇인가요?",
        anchor: "what-is-faiss"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "FAISS 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사양",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "출처로 확인된 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 적합한가",
        anchor: "who-should-use"
      },
      {
        label: "한계와 확인하지 못한 사항",
        anchor: "limits"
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
            text: "FAISS는 빠른 벡터 유사도 검색을 위한 Meta의 오픈소스 라이브러리입니다."
          },
          {
            type: "plain-terms",
            text: "임베딩 모델이 글이나 이미지를 숫자 목록으로 바꾸면 FAISS가 질의에 가장 가까운 목록을 찾습니다."
          }
        ],
        items: [
          "종류: 라이브러리(C++와 Python)이며 서버가 아닙니다.",
          "하드웨어: CPU 색인, CUDA 또는 AMD ROCm GPU 색인.",
          "거리: L2, 내적, 정규화 벡터를 이용한 코사인 유사도.",
          "버전: 1.16.1(2026년 12월 4일), 마지막 코드 갱신은 2026년 12월 30일입니다.",
          "라이선스: MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. 이 리뷰는 프로젝트 웹사이트, 저장소, 설치 가이드, 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "FAISS 설치 전 확인 사항",
        content: "**플랫폼에 맞는 패키지를 고르고 텍스트와 메타데이터를 어디에 둘지 정하십시오.**",
        items: [
          "빠른 시작에 나오지 않는 점: conda와 pip에 대해 웹사이트와 [설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)의 설명이 다릅니다. 저장소의 가이드는 PyPI를 안내합니다.",
          "알려진 제한: [설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)에는 PyPI의 AMD ROCm 패키지가 없으며 ROCm conda 패키지는 아직 제공되지 않는다고 합니다.",
          "주의할 점: FAISS는 벡터 ID와 거리를 반환합니다. README에는 문서나 메타데이터 저장 설명이 없으므로 코드에서 관리해야 합니다.",
          "대안: 라이브러리 대신 메타데이터 필터가 있는 데이터베이스를 원하면 [Chroma](/ko/power-local-llm/chroma-review)나 [Qdrant](/ko/power-local-llm/qdrant-review)."
        ],
        note: "2027년 1월 1일 확인."
      },
      overview: {
        id: "what-is-faiss",
        title: "FAISS란 무엇인가요?",
        content: [
          "**FAISS는 벡터를 색인에 저장하고 질의 벡터와 가장 비슷한 것을 반환합니다.** 벡터를 그대로 보관하는 색인도 있고, 정밀도를 조금 낮추는 대신 압축해 더 많이 메모리에 담는 색인도 있습니다.",
          "[프로젝트 웹사이트](https://faiss.ai)에 따르면 색인은 RAM에 있으며 디스크에 저장할 수 있습니다. [릴리스 노트](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)에 따르면 1.16.1에 balanced e-means가 추가되었습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**FAISS는 무료입니다. CPU 패키지는 pip으로 설치하며 Linux에서는 GPU 패키지도 가능합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "설치",
            "내용": "`pip install faiss-cpu`(GPU 패키지는 [설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) 참고)"
          },
          {
            "항목": "웹사이트",
            "내용": "[faiss.ai](https://faiss.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[facebookresearch/faiss](https://github.com/facebookresearch/faiss)"
          },
          {
            "항목": "버전",
            "내용": "[1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1), 2026년 12월 4일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 30일(코드 커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "프로젝트 사이트에서 개인정보 처리방침을 찾지 못했습니다"
          }
        ],
        note: "faiss-gpu는 CUDA 12.6 이상, faiss-gpu-cuvs는 CUDA 13과 Python 3.11 이상이 필요합니다."
      },
      setup: {
        id: "setup",
        title: "FAISS 설치 방법",
        content: [
          "**[설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)와 [시작 안내 페이지](https://github.com/facebookresearch/faiss/wiki/Getting-started)를 기준으로 합니다.**"
        ],
        numberedItems: [
          "Python 버전이 3.10 이상인지 확인합니다.",
          "CPU에서는 `pip install faiss-cpu`를 실행합니다.",
          "Linux x86-64의 NVIDIA GPU라면 대신 `pip install faiss-gpu`(CUDA 12.6 이상) 또는 `pip install faiss-gpu-cuvs`(CUDA 13, Python 3.11 이상)를 설치합니다.",
          "임베딩 모델로 벡터를 `float32` 행렬로 만듭니다.",
          "벡터 차원에 맞춰 `IndexFlatL2` 같은 인덱스를 만들고 `add` 후 `search`를 호출합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사양",
        content: [
          "**[설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md) 기준입니다.**"
        ],
        items: [
          "**faiss-cpu:** Linux x86-64·aarch64, macOS arm64·x86-64, Windows x86-64·arm64.",
          "**GPU 패키지:** Linux x86-64만.",
          "**Apple Silicon GPU:** macOS에서 소스로 빌드하면 Metal 백엔드가 기본으로 빌드됩니다.",
          "**메모리:** 플랫 인덱스는 전체 벡터를 RAM에 두고, 압축 인덱스는 메모리를 덜 쓰는 대신 검색 정확도가 낮습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**FAISS에는 임베딩 모델이나 언어 모델이 없습니다.** 넘겨준 벡터를 검색하므로 로컬 임베딩 모델로 만들면 텍스트와 벡터를 내 컴퓨터에 둘 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**색인 종류.** 전수 검색, HNSW, NSG, 압축 코드 등.",
          "**GPU.** CPU 색인 대신 GPU 색인을 쓸 수 있습니다.",
          "**ID 필터.** ID 조건으로 일부 벡터를 검색에서 제외할 수 있습니다.",
          "**인터페이스.** C++와 Python."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**노트 의미 검색:** 문단마다 임베딩을 만들어 인덱스에 넣고 질문 벡터로 검색합니다.",
          "**코사인 유사도:** 벡터를 정규화해 내적으로 검색합니다.",
          "**GPU 가속:** `GpuIndexFlatL2` 같은 GPU 인덱스를 CPU 인덱스 대신 쓸 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**[시작 안내 페이지](https://github.com/facebookresearch/faiss/wiki/Getting-started)와 [설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)에서 가져왔습니다.**"
        ],
        items: [
          "**잘못된 데이터 타입.** FAISS는 `float32`를 요구합니다. 다른 배열은 먼저 변환하세요.",
          "**학습 생략.** 대부분의 인덱스는 `add` 전에 `train`이 필요합니다. `IndexFlatL2`는 예외입니다.",
          "**FAISS 옆에 PyTorch를 conda로 설치.** PyTorch는 더 이상 Anaconda 채널에 배포하지 않으므로 pip로 설치하세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**FAISS는 사용자 컴퓨터의 자체 프로세스 안에서 동작합니다.** 데이터가 어디로 가는지는 임베딩 모델을 포함한 주변 프로그램에 달려 있습니다.",
          "faiss.ai에서 개인정보 처리방침을 찾지 못했습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 적합한가",
        items: [
          "**앱에 벡터 검색을 넣는 개발자.**",
          "**색인 방식을 비교하는 연구자.**",
          "**문서를 직접 저장하는 검색 시스템.**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "제약",
        items: [
          "**완성형 앱.** 채팅이나 문서 화면이 없습니다.",
          "**데이터베이스 기능.** README에는 서버, 사용자 관리, 문서 저장 설명이 없습니다.",
          "**Windows·macOS의 GPU.** GPU pip 패키지는 Linux x86-64 전용입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[Chroma](/ko/power-local-llm/chroma-review)",
            "플랫폼": "자체 호스팅(서버 또는 라이브러리)",
            "라이선스": "Apache-2.0",
            "주요 차이": "색인 라이브러리를 넘어 메타데이터 필터를 갖춘 데이터베이스"
          },
          {
            "도구": "[Qdrant](/ko/power-local-llm/qdrant-review)",
            "플랫폼": "자체 호스팅(서버 또는 라이브러리)",
            "라이선스": "Apache-2.0",
            "주요 차이": "필터, 하이브리드 검색, 선택형 관리형 클라우드를 갖춘 서버"
          },
          {
            "도구": "[Milvus](/ko/power-local-llm/milvus-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "클러스터 운영용으로 만든 데이터베이스, 관리형 클라우드도 제공"
          },
          {
            "도구": "[Weaviate](/ko/power-local-llm/weaviate-review)",
            "플랫폼": "자체 호스팅(서버 또는 라이브러리)",
            "라이선스": "BSD-3-Clause + Weaviate License",
            "주요 차이": "하이브리드 검색 서버, 일부 기능은 별도 라이선스"
          }
        ],
        note: "라이브러리와 데이터베이스는 역할이 다릅니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "FAISS는 벡터 데이터베이스입니까?",
            a: "아닙니다. 프로그램 안에서 벡터를 검색하고 묶는 라이브러리입니다."
          },
          {
            q: "그래픽카드 없이 동작합니까?",
            a: "네. faiss-cpu는 pip으로 설치하며 CPU 색인은 GPU가 필요 없습니다."
          },
          {
            q: "FAISS의 라이선스는 무엇입니까?",
            a: "MIT입니다. [라이선스 파일](https://github.com/facebookresearch/faiss/blob/main/LICENSE)을 참고하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "FAISS는 벡터 검색을 부품으로 쓰고 문서와 메타데이터를 직접 관리하려는 개발자에게 맞습니다. 그 부분까지 맡기려면 벡터 데이터베이스를 선택하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[프로젝트 웹사이트](https://faiss.ai)",
          "[설치 가이드](https://github.com/facebookresearch/faiss/blob/main/INSTALL.md)",
          "[저장소와 README](https://github.com/facebookresearch/faiss)",
          "[라이선스 파일](https://github.com/facebookresearch/faiss/blob/main/LICENSE)",
          "[릴리스 1.16.1](https://github.com/facebookresearch/faiss/releases/tag/v1.16.1)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Chroma](/ko/power-local-llm/chroma-review) — 임베드형 벡터 DB",
          "[Qdrant](/ko/power-local-llm/qdrant-review) — 벡터 DB 서버"
        ]
      }
    }
  }
}
