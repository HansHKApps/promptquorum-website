// OpenVINO Review (Intel)
// Slug: openvino-review. Sources read 2026-12-25 (no hands-on testing): github.com/openvinotoolkit/openvino (README, releases, commits),
// docs.openvino.ai (telemetry, system requirements, install), pypi.org/project/openvino, Intel privacy notice and terms of use.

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
    originalSource: "https://docs.openvino.ai",
    nugget: {
      angle: "telemetry is on until you opt out",
      fact: "The telemetry page says anonymous telemetry is collected by default and is stopped with opt_in_out --opt_out; Google Analytics is used.",
      sourceUrl: "https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html",
      readDate: "2026-12-25",
    },
    theme: "Overview & Reference",
    title: "OpenVINO Review: Telemetry Is On Until You Opt Out",
    seoTitle: "OpenVINO Review: Telemetry Is On Until You Opt Out",
    intro: "OpenVINO is an Apache-2.0 toolkit from Intel that converts, optimizes and runs AI models on your own CPU, GPU or NPU. It is a developer runtime, not a chat app. This review is based on the official documentation and repository, read on 25 December 2026; PromptQuorum has not installed or tested OpenVINO.",
    metaDescription: "OpenVINO review: anonymous telemetry is collected by default. How to opt out, which drivers GPU and NPU need, and the alternatives for local AI.",
    twitterDescription: "OpenVINO runs AI models on CPUs, Intel GPUs and NPUs. Its docs say telemetry is collected by default: here is the opt-out.",
    audience: "Developers who want to run local AI models on Intel hardware or CPUs and need the requirements and data settings before installing.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "openvino review",
      "openvino toolkit",
      "openvino telemetry",
      "openvino opt out",
      "openvino genai local llm",
      "openvino system requirements",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO is a free Intel toolkit that runs AI models locally on CPUs, Intel GPUs and Intel NPUs.** **Its documentation says anonymous telemetry is collected by default until you opt out.**",
    quickAnswerTop: {
      en: {
        question: "Does OpenVINO send telemetry?",
        answer: "Yes, by default, according to its telemetry page. The data is described as anonymous and is processed with Google Analytics. You can stop collection at any time with one command.",
        bullets: [
          "Opt out with opt_in_out --opt_out.",
          "The page lists failure reports, error reports and usage data.",
          "Retention is stated as a maximum of 14 months.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install",
        anchor: "before-you-install",
      },
      {
        label: "What Is OpenVINO?",
        anchor: "what-is-openvino",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Requirements",
        anchor: "requirements",
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "FAQ",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO is a toolkit that takes a trained model and runs it efficiently on your own processor, graphics chip or NPU.",
          },
          {
            type: "plain-terms",
            text: "Developers call it from Python or C++ inside their own programs; you do not get a chat window.",
          },
        ],
        items: [
          "Version: release [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1) dates from December 9, 2026 and the repository had substantive commits on December 25, 2026; no stale-project warning applies.",
          "Inputs: models from PyTorch, TensorFlow, ONNX, TensorFlow Lite, PaddlePaddle and JAX/Flax.",
          "Language models: the OpenVINO GenAI package is the route for LLMs and other generative models.",
          "Price: free, Apache-2.0 license.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not run OpenVINO and has not inspected its network traffic. Speed claims are not assessed here.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OpenVINO",
        content: "**Check two things first: the telemetry default and whether your chip is on the supported list.**",
        items: [
          "Telemetry: the [telemetry page](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html) says data is collected by default and lists conversion, download and quantization tools among the collectors.",
          "Drivers: GPU and NPU drivers are [not part of the OpenVINO package](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "GPU list: the supported GPUs listed there are Intel graphics, on Windows and Linux.",
          "On a Mac: macOS 12.6 or newer on Apple silicon is listed for the CPU only.",
          "Alternatives: [llama.cpp](/power-local-llm/llama-cpp-explained), [LMDeploy](/power-local-llm/lmdeploy-review) or [candle-vllm](/power-local-llm/candle-vllm-review).",
        ],
        note: "Read on 25 December 2026. Opt-out command: opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "What Is OpenVINO?",
        content: [
          "**OpenVINO is a software toolkit for optimizing and deploying deep learning inference, maintained by Intel in the open.** Its stated tasks include computer vision, speech recognition and language models.",
          "You either convert a model to the OpenVINO format or load supported ones directly, then compile it for a device. APIs exist for C++, Python, C and Node.js. Related projects cover model serving (OpenVINO Model Server) and compression (NNCF); they are separate installs.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**One pip command installs the Python package; other packages are documented in the install guide.**",
        ],
        columns: [
          "Option",
          "How to get it",
        ],
        rows: [
          {
            Option: "Python",
            "How to get it": "`pip install -U openvino`",
          },
          {
            Option: "Other packages",
            "How to get it": "[Install guide](https://docs.openvino.ai/2026/get-started/install-openvino.html): APT, YUM, Conda Forge, Homebrew, Docker, archive",
          },
          {
            Option: "Website",
            "How to get it": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            Option: "Source code",
            "How to get it": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            Option: "Privacy notice",
            "How to get it": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            Option: "Price",
            "How to get it": "Free, Apache-2.0",
          },
        ],
        note: "A terminal and a programming environment are required.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**OpenVINO needs a supported processor and operating system; accelerators need extra drivers.**",
        ],
        columns: [
          "Item",
          "What the sources say",
        ],
        rows: [
          {
            Item: "Python",
            "What the sources say": "3.11 to 3.15",
          },
          {
            Item: "CPU",
            "What the sources say": "Intel Core and Xeon, ARM, Apple silicon",
          },
          {
            Item: "GPU",
            "What the sources say": "Intel Arc, Iris, UHD, HD and Data Center GPUs",
          },
          {
            Item: "NPU",
            "What the sources say": "Intel NPU; Windows 11 22H2+ or Ubuntu",
          },
          {
            Item: "Operating system",
            "What the sources say": "Windows 10/11, Ubuntu, RHEL, openSUSE, macOS 12.6+",
          },
        ],
        note: "The full list is on the [system requirements page](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html). Memory needs depend on the model you load.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Hardware focus",
          "License",
          "Key difference",
        ],
        rows: [
          {
            App: "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Hardware focus": "CPU, Apple silicon, GPUs",
            License: "MIT",
            "Key difference": "Runs GGUF model files",
          },
          {
            App: "[LMDeploy](/power-local-llm/lmdeploy-review)",
            "Hardware focus": "Linux with CUDA",
            License: "Apache-2.0",
            "Key difference": "LLM serving toolkit",
          },
          {
            App: "[candle-vllm](/power-local-llm/candle-vllm-review)",
            "Hardware focus": "CUDA or Apple Metal",
            License: "MIT",
            "Key difference": "OpenAI-compatible server",
          },
        ],
        note: "Choose OpenVINO when your target is Intel hardware or you deploy more than language models.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need an Intel processor?",
            a: "The system requirements also list ARM CPUs and Apple silicon; GPU and NPU support in that list is Intel hardware.",
          },
          {
            q: "Can I turn telemetry back on?",
            a: "Yes, the documented command is opt_in_out --opt_in.",
          },
          {
            q: "Does the toolkit include a model server?",
            a: "Serving is handled by the separate OpenVINO Model Server project.",
          },
          {
            q: "Is OpenVINO only for language models?",
            a: "No. The README also names computer vision and automatic speech recognition.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenVINO fits developers who deploy local AI on Intel CPUs, GPUs or NPUs and want several model types in one runtime. Turn off telemetry first if you do not want usage data sent. If you want a ready chat app or CUDA serving, one of the alternatives is the better start.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[OpenVINO documentation](https://docs.openvino.ai)",
          "[Telemetry page](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[System requirements](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[Install guide](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[Repository and README](https://github.com/openvinotoolkit/openvino)",
          "[Release 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the engine behind many local tools.",
          "[LMDeploy Review](/power-local-llm/lmdeploy-review) — LLM serving on Linux.",
          "[candle-vllm Review](/power-local-llm/candle-vllm-review) — Rust inference server.",
          "[Local AI app directory](/directory) — all tools in one place.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "OpenVINO Review: Telemetry Is On Until You Opt Out",
      description: "OpenVINO review: anonymous telemetry is collected by default. How to opt out, which drivers GPU and NPU need, and the alternatives for local AI.",
      url: "https://www.promptquorum.com/power-local-llm/openvino-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers who want to run local AI models on Intel hardware or CPUs and need the requirements and data settings before installing.",
      },
      about: [
        {
          "@type": "Thing",
          name: "OpenVINO",
        },
        {
          "@type": "Thing",
          name: "AI inference optimization",
        },
        {
          "@type": "Thing",
          name: "Intel",
        },
        {
          "@type": "Thing",
          name: "Local model deployment",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openvino-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "OpenVINO Review",
          item: "https://www.promptquorum.com/power-local-llm/openvino-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINO Review: Telemetrie ist bis zum Opt-out an",
    seoTitle: "OpenVINO Review: Telemetrie ist bis zum Opt-out an",
    intro: "OpenVINO ist ein Toolkit von Intel unter Apache-2.0, das KI-Modelle konvertiert, optimiert und auf der eigenen CPU, GPU oder NPU ausführt. Es ist eine Laufzeit für Entwickler, keine Chat-App. Grundlage sind die offizielle Dokumentation und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat OpenVINO nicht installiert oder getestet.",
    metaDescription: "OpenVINO Review: Anonyme Telemetrie ist standardmäßig aktiv. So widersprechen Sie, welche Treiber GPU und NPU brauchen und welche Alternativen es gibt.",
    twitterDescription: "OpenVINO führt KI-Modelle auf CPUs, Intel-GPUs und NPUs aus. Laut Doku läuft Telemetrie standardmäßig: so schalten Sie sie ab.",
    audience: "Entwickler, die lokale KI-Modelle auf Intel-Hardware oder CPUs ausführen wollen und vorher Anforderungen und Dateneinstellungen kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "openvino review",
      "openvino toolkit",
      "openvino telemetrie",
      "openvino deaktivieren",
      "openvino genai lokales llm",
      "openvino systemanforderungen",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO ist ein kostenloses Intel-Toolkit, das KI-Modelle lokal auf CPUs, Intel-GPUs und Intel-NPUs ausführt.** **Laut Dokumentation wird anonyme Telemetrie standardmäßig erhoben, bis Sie widersprechen.**",
    quickAnswerTop: {
      de: {
        question: "Sendet OpenVINO Telemetrie?",
        answer: "Ja, standardmäßig, laut der Telemetrie-Seite. Die Daten werden als anonym beschrieben und mit Google Analytics verarbeitet. Die Erfassung lässt sich jederzeit mit einem Befehl stoppen.",
        bullets: [
          "Abschalten mit opt_in_out --opt_out.",
          "Die Seite nennt Absturzberichte, Fehlerberichte und Nutzungsdaten.",
          "Als Speicherdauer sind höchstens 14 Monate angegeben.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install",
      },
      {
        label: "Was ist OpenVINO?",
        anchor: "what-is-openvino",
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it",
      },
      {
        label: "Anforderungen",
        anchor: "requirements",
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "FAQ",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO ist ein Toolkit, das ein trainiertes Modell effizient auf Ihrem Prozessor, Grafikchip oder NPU ausführt.",
          },
          {
            type: "plain-terms",
            text: "Entwickler rufen es aus Python oder C++ in eigenen Programmen auf; ein Chatfenster bekommen Sie nicht.",
          },
        ],
        items: [
          "Version: Release [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1) stammt vom 9. Dezember 2026, und am 25. Dezember 2026 gab es inhaltliche Commits; eine Veraltet-Warnung gilt nicht.",
          "Eingaben: Modelle aus PyTorch, TensorFlow, ONNX, TensorFlow Lite, PaddlePaddle und JAX/Flax.",
          "Sprachmodelle: Für LLMs und andere generative Modelle ist das Paket OpenVINO GenAI vorgesehen.",
          "Preis: kostenlos, Apache-2.0-Lizenz.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat OpenVINO nicht ausgeführt und seinen Netzwerkverkehr nicht untersucht. Geschwindigkeitsangaben werden nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OpenVINO",
        content: "**Prüfen Sie zuerst zwei Dinge: die Telemetrie-Voreinstellung und ob Ihr Chip auf der Liste steht.**",
        items: [
          "Telemetrie: Laut [Telemetrie-Seite](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html) wird standardmäßig erfasst; genannt werden unter anderem Werkzeuge zum Konvertieren, Herunterladen und Quantisieren.",
          "Treiber: Treiber für GPU und NPU sind [nicht Teil des OpenVINO-Pakets](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "GPU-Liste: Als unterstützte GPUs stehen dort Intel-Grafikchips unter Windows und Linux.",
          "Auf dem Mac: macOS 12.6 oder neuer auf Apple Silicon ist nur für die CPU gelistet.",
          "Alternativen: [llama.cpp](/de/power-local-llm/llama-cpp-explained), [LMDeploy](/de/power-local-llm/lmdeploy-review) oder [candle-vllm](/de/power-local-llm/candle-vllm-review).",
        ],
        note: "Gelesen am 25. Dezember 2026. Befehl zum Abschalten: opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "Was ist OpenVINO?",
        content: [
          "**OpenVINO ist ein Software-Toolkit zum Optimieren und Bereitstellen von Deep-Learning-Inferenz, das Intel offen entwickelt.** Als Aufgaben nennt das Projekt unter anderem Computer Vision, Spracherkennung und Sprachmodelle.",
          "Sie konvertieren ein Modell ins OpenVINO-Format oder laden unterstützte Modelle direkt und kompilieren es für ein Gerät. APIs gibt es für C++, Python, C und Node.js. Verwandte Projekte für Serving (OpenVINO Model Server) und Kompression (NNCF) werden separat installiert.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Ein pip-Befehl installiert das Python-Paket; weitere Pakete beschreibt die Installationsanleitung.**",
        ],
        columns: [
          "Option",
          "So geht es",
        ],
        rows: [
          {
            Option: "Python",
            "So geht es": "`pip install -U openvino`",
          },
          {
            Option: "Weitere Pakete",
            "So geht es": "[Anleitung](https://docs.openvino.ai/2026/get-started/install-openvino.html): APT, YUM, Conda Forge, Homebrew, Docker, Archiv",
          },
          {
            Option: "Website",
            "So geht es": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            Option: "Quellcode",
            "So geht es": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            Option: "Datenschutz",
            "So geht es": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            Option: "Preis",
            "So geht es": "Kostenlos, Apache-2.0",
          },
        ],
        note: "Terminal und Programmierumgebung sind nötig.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**OpenVINO braucht einen unterstützten Prozessor und ein unterstütztes Betriebssystem; Beschleuniger brauchen zusätzliche Treiber.**",
        ],
        columns: [
          "Punkt",
          "Laut Quellen",
        ],
        rows: [
          {
            Punkt: "Python",
            "Laut Quellen": "3.11 bis 3.15",
          },
          {
            Punkt: "CPU",
            "Laut Quellen": "Intel Core und Xeon, ARM, Apple Silicon",
          },
          {
            Punkt: "GPU",
            "Laut Quellen": "Intel Arc, Iris, UHD, HD und Data-Center-GPUs",
          },
          {
            Punkt: "NPU",
            "Laut Quellen": "Intel NPU; Windows 11 22H2+ oder Ubuntu",
          },
          {
            Punkt: "Betriebssystem",
            "Laut Quellen": "Windows 10/11, Ubuntu, RHEL, openSUSE, macOS 12.6+",
          },
        ],
        note: "Die vollständige Liste steht auf der [Seite mit den Systemanforderungen](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html). Der Speicherbedarf hängt vom Modell ab.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen",
        columns: [
          "App",
          "Hardware-Fokus",
          "Lizenz",
          "Unterschied",
        ],
        rows: [
          {
            App: "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Hardware-Fokus": "CPU, Apple Silicon, GPUs",
            Lizenz: "MIT",
            Unterschied: "Führt GGUF-Dateien aus",
          },
          {
            App: "[LMDeploy](/de/power-local-llm/lmdeploy-review)",
            "Hardware-Fokus": "Linux mit CUDA",
            Lizenz: "Apache-2.0",
            Unterschied: "Toolkit für LLM-Serving",
          },
          {
            App: "[candle-vllm](/de/power-local-llm/candle-vllm-review)",
            "Hardware-Fokus": "CUDA oder Apple Metal",
            Lizenz: "MIT",
            Unterschied: "OpenAI-kompatibler Server",
          },
        ],
        note: "Wählen Sie OpenVINO, wenn Intel-Hardware das Ziel ist oder Sie mehr als Sprachmodelle bereitstellen.",
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich einen Intel-Prozessor?",
            a: "Die Systemanforderungen nennen auch ARM-CPUs und Apple Silicon; GPU- und NPU-Unterstützung betrifft dort Intel-Hardware.",
          },
          {
            q: "Kann ich die Telemetrie wieder einschalten?",
            a: "Ja, der dokumentierte Befehl lautet opt_in_out --opt_in.",
          },
          {
            q: "Gehört ein Model-Server dazu?",
            a: "Serving übernimmt das separate Projekt OpenVINO Model Server.",
          },
          {
            q: "Ist OpenVINO nur für Sprachmodelle?",
            a: "Nein. Die README nennt auch Computer Vision und automatische Spracherkennung.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OpenVINO passt zu Entwicklern, die lokale KI auf Intel-CPUs, -GPUs oder -NPUs bereitstellen und mehrere Modelltypen in einer Laufzeit wollen. Schalten Sie die Telemetrie zuerst ab, wenn keine Nutzungsdaten gesendet werden sollen. Für eine fertige Chat-App oder CUDA-Serving ist eine Alternative der bessere Start.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[OpenVINO-Dokumentation](https://docs.openvino.ai)",
          "[Telemetrie-Seite](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[Systemanforderungen](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[Installationsanleitung](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[Repository und README](https://github.com/openvinotoolkit/openvino)",
          "[Release 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die Engine hinter vielen lokalen Tools.",
          "[LMDeploy Review](/de/power-local-llm/lmdeploy-review) — LLM-Serving unter Linux.",
          "[candle-vllm Review](/de/power-local-llm/candle-vllm-review) — Inferenzserver in Rust.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Tools an einem Ort.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINO : la télémétrie est active par défaut",
    seoTitle: "Avis OpenVINO : la télémétrie est active par défaut",
    intro: "OpenVINO est une boîte à outils d'Intel, sous licence Apache-2.0, qui convertit, optimise et exécute des modèles d'IA sur votre propre CPU, GPU ou NPU. C'est un moteur pour développeurs, pas une application de chat. Cet avis s'appuie sur la documentation officielle et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé OpenVINO.",
    metaDescription: "Avis OpenVINO : la télémétrie anonyme est active par défaut. Comment la désactiver, les pilotes GPU et NPU nécessaires et quelles alternatives.",
    twitterDescription: "OpenVINO exécute des modèles d'IA sur CPU, GPU et NPU Intel. Sa documentation indique une télémétrie active par défaut.",
    audience: "Développeurs qui veulent exécuter des modèles d'IA locale sur du matériel Intel ou des CPU et connaître d'abord les prérequis et les réglages de données.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "avis openvino",
      "openvino toolkit",
      "openvino télémétrie",
      "désactiver télémétrie openvino",
      "openvino genai llm local",
      "openvino configuration requise",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO est une boîte à outils Intel gratuite qui exécute des modèles d'IA en local sur CPU, GPU Intel et NPU Intel.** **Sa documentation indique qu'une télémétrie anonyme est collectée par défaut tant que vous ne la refusez pas.**",
    quickAnswerTop: {
      fr: {
        question: "OpenVINO envoie-t-il de la télémétrie ?",
        answer: "Oui, par défaut, d'après sa page sur la télémétrie. Les données sont décrites comme anonymes et traitées avec Google Analytics. Une commande suffit pour arrêter la collecte à tout moment.",
        bullets: [
          "Désactivez avec opt_in_out --opt_out.",
          "La page cite les rapports de plantage, d'erreur et les données d'usage.",
          "La conservation annoncée est de 14 mois au maximum.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce qu'OpenVINO ?",
        anchor: "what-is-openvino",
      },
      {
        label: "Obtenir",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "FAQ",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "À lire aussi",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO est un outil qui exécute efficacement un modèle entraîné sur votre processeur, votre puce graphique ou un NPU.",
          },
          {
            type: "plain-terms",
            text: "Les développeurs l'appellent depuis Python ou C++ dans leurs programmes ; il n'y a pas de fenêtre de chat.",
          },
        ],
        items: [
          "Version : la [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1) date du 9 décembre 2026 et le dépôt a reçu des commits de fond le 25 décembre 2026 ; aucune alerte d'abandon.",
          "Entrées : modèles PyTorch, TensorFlow, ONNX, TensorFlow Lite, PaddlePaddle et JAX/Flax.",
          "Modèles de langage : le paquet OpenVINO GenAI est la voie prévue pour les LLM et autres modèles génératifs.",
          "Prix : gratuit, licence Apache-2.0.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas exécuté OpenVINO ni inspecté son trafic réseau. Les chiffres de vitesse ne sont pas évalués.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer OpenVINO",
        content: "**Vérifiez d'abord deux choses : le réglage de télémétrie par défaut et la présence de votre puce dans la liste.**",
        items: [
          "Télémétrie : la [page dédiée](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html) indique une collecte par défaut et cite notamment des outils de conversion, de téléchargement et de quantification.",
          "Pilotes : les pilotes GPU et NPU ne font [pas partie du paquet OpenVINO](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "Liste GPU : les GPU pris en charge y sont des puces graphiques Intel, sous Windows et Linux.",
          "Sur Mac : macOS 12.6 ou plus récent sur Apple Silicon est listé pour le CPU seulement.",
          "Alternatives : [llama.cpp](/fr/power-local-llm/llama-cpp-explained), [LMDeploy](/fr/power-local-llm/lmdeploy-review) ou [candle-vllm](/fr/power-local-llm/candle-vllm-review).",
        ],
        note: "Lu le 25 décembre 2026. Commande de désactivation : opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "Qu'est-ce qu'OpenVINO ?",
        content: [
          "**OpenVINO est une boîte à outils pour optimiser et déployer l'inférence de deep learning, développée ouvertement par Intel.** Le projet cite notamment la vision par ordinateur, la reconnaissance vocale et les modèles de langage.",
          "Vous convertissez un modèle au format OpenVINO ou chargez directement un format pris en charge, puis le compilez pour un appareil. Des API existent en C++, Python, C et Node.js. Le service de modèles (OpenVINO Model Server) et la compression (NNCF) sont des projets séparés.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Obtenir OpenVINO",
        content: [
          "**Une commande pip installe le paquet Python ; le guide d'installation détaille les autres paquets.**",
        ],
        columns: [
          "Option",
          "Comment l'obtenir",
        ],
        rows: [
          {
            Option: "Python",
            "Comment l'obtenir": "`pip install -U openvino`",
          },
          {
            Option: "Autres paquets",
            "Comment l'obtenir": "[Guide](https://docs.openvino.ai/2026/get-started/install-openvino.html) : APT, YUM, Conda Forge, Homebrew, Docker, archive",
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            Option: "Confidentialité",
            "Comment l'obtenir": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit, Apache-2.0",
          },
        ],
        note: "Un terminal et un environnement de développement sont nécessaires.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**OpenVINO demande un processeur et un système pris en charge ; les accélérateurs exigent des pilotes en plus.**",
        ],
        columns: [
          "Élément",
          "Selon les sources",
        ],
        rows: [
          {
            "Élément": "Python",
            "Selon les sources": "3.11 à 3.15",
          },
          {
            "Élément": "CPU",
            "Selon les sources": "Intel Core et Xeon, ARM, Apple Silicon",
          },
          {
            "Élément": "GPU",
            "Selon les sources": "Intel Arc, Iris, UHD, HD et Data Center",
          },
          {
            "Élément": "NPU",
            "Selon les sources": "NPU Intel ; Windows 11 22H2+ ou Ubuntu",
          },
          {
            "Élément": "Système",
            "Selon les sources": "Windows 10/11, Ubuntu, RHEL, openSUSE, macOS 12.6+",
          },
        ],
        note: "La liste complète figure sur la [page de configuration requise](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html). La mémoire dépend du modèle chargé.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Application",
          "Matériel visé",
          "Licence",
          "Différence",
        ],
        rows: [
          {
            Application: "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Matériel visé": "CPU, Apple Silicon, GPU",
            Licence: "MIT",
            Différence: "Exécute des fichiers GGUF",
          },
          {
            Application: "[LMDeploy](/fr/power-local-llm/lmdeploy-review)",
            "Matériel visé": "Linux avec CUDA",
            Licence: "Apache-2.0",
            Différence: "Service de LLM",
          },
          {
            Application: "[candle-vllm](/fr/power-local-llm/candle-vllm-review)",
            "Matériel visé": "CUDA ou Apple Metal",
            Licence: "MIT",
            Différence: "Serveur compatible OpenAI",
          },
        ],
        note: "Choisissez OpenVINO si vous visez du matériel Intel ou déployez autre chose que des modèles de langage.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un processeur Intel ?",
            a: "La configuration requise cite aussi les CPU ARM et Apple Silicon ; les GPU et NPU de la liste sont Intel.",
          },
          {
            q: "Puis-je réactiver la télémétrie ?",
            a: "Oui, la commande documentée est opt_in_out --opt_in.",
          },
          {
            q: "Un serveur de modèles est-il inclus ?",
            a: "Le service est assuré par le projet séparé OpenVINO Model Server.",
          },
          {
            q: "OpenVINO est-il réservé aux modèles de langage ?",
            a: "Non. Le README cite aussi la vision par ordinateur et la reconnaissance vocale.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenVINO convient aux développeurs qui déploient de l'IA locale sur CPU, GPU ou NPU Intel avec plusieurs types de modèles dans un seul moteur. Désactivez d'abord la télémétrie si vous ne voulez envoyer aucune donnée d'usage. Pour une application de chat prête à l'emploi ou un service CUDA, une alternative convient mieux.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Documentation OpenVINO](https://docs.openvino.ai)",
          "[Page télémétrie](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[Configuration requise](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[Guide d'installation](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[Dépôt et README](https://github.com/openvinotoolkit/openvino)",
          "[Version 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur de nombreux outils locaux.",
          "[Avis LMDeploy](/fr/power-local-llm/lmdeploy-review) — service de LLM sous Linux.",
          "[Avis candle-vllm](/fr/power-local-llm/candle-vllm-review) — serveur d'inférence en Rust.",
          "[Annuaire d'applications d'IA locale](/fr/directory) — tous les outils au même endroit.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINO: la telemetría viene activada por defecto",
    seoTitle: "Reseña de OpenVINO: telemetría activada por defecto",
    intro: "OpenVINO es un kit de Intel, con licencia Apache-2.0, que convierte, optimiza y ejecuta modelos de IA en tu propia CPU, GPU o NPU. Es un motor para desarrolladores, no una app de chat. Esta reseña se basa en la documentación oficial y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenVINO.",
    metaDescription: "Reseña de OpenVINO: la telemetría anónima está activa por defecto. Cómo desactivarla, qué controladores piden GPU y NPU y qué alternativas hay.",
    twitterDescription: "OpenVINO ejecuta modelos de IA en CPU, GPU y NPU de Intel. Su documentación indica telemetría activa por defecto.",
    audience: "Desarrolladores que quieren ejecutar modelos de IA local en hardware Intel o CPU y conocer antes los requisitos y los ajustes de datos.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "reseña openvino",
      "openvino toolkit",
      "openvino telemetría",
      "desactivar telemetría openvino",
      "openvino genai llm local",
      "requisitos openvino",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO es un kit gratuito de Intel que ejecuta modelos de IA en local en CPU, GPU Intel y NPU Intel.** **Su documentación dice que se recopila telemetría anónima por defecto mientras no la desactives.**",
    quickAnswerTop: {
      es: {
        question: "¿OpenVINO envía telemetría?",
        answer: "Sí, por defecto, según su página de telemetría. Los datos se describen como anónimos y se procesan con Google Analytics. Un comando detiene la recopilación en cualquier momento.",
        bullets: [
          "Desactívala con opt_in_out --opt_out.",
          "La página enumera informes de fallos, de errores y datos de uso.",
          "La conservación indicada es de 14 meses como máximo.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es OpenVINO?",
        anchor: "what-is-openvino",
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "FAQ",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Relacionado",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO es un kit que ejecuta de forma eficiente un modelo entrenado en tu procesador, tu chip gráfico o una NPU.",
          },
          {
            type: "plain-terms",
            text: "Los desarrolladores lo llaman desde Python o C++ en sus programas; no hay ventana de chat.",
          },
        ],
        items: [
          "Versión: la [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1) es del 9 de diciembre de 2026 y el repositorio tuvo cambios de fondo el 25 de diciembre de 2026; no corresponde aviso de abandono.",
          "Entradas: modelos de PyTorch, TensorFlow, ONNX, TensorFlow Lite, PaddlePaddle y JAX/Flax.",
          "Modelos de lenguaje: el paquete OpenVINO GenAI es la vía para LLM y otros modelos generativos.",
          "Precio: gratis, licencia Apache-2.0.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha ejecutado OpenVINO ni ha inspeccionado su tráfico de red. Las cifras de velocidad no se evalúan.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OpenVINO",
        content: "**Comprueba primero dos cosas: el ajuste de telemetría por defecto y si tu chip está en la lista.**",
        items: [
          "Telemetría: la [página de telemetría](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html) indica recopilación por defecto y cita, entre otras, herramientas de conversión, descarga y cuantización.",
          "Controladores: los de GPU y NPU [no forman parte del paquete OpenVINO](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "Lista de GPU: las GPU admitidas allí son gráficos Intel, en Windows y Linux.",
          "En Mac: macOS 12.6 o posterior en Apple Silicon figura solo para la CPU.",
          "Alternativas: [llama.cpp](/es/power-local-llm/llama-cpp-explained), [LMDeploy](/es/power-local-llm/lmdeploy-review) o [candle-vllm](/es/power-local-llm/candle-vllm-review).",
        ],
        note: "Consultado el 25 de diciembre de 2026. Comando para desactivar: opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "¿Qué es OpenVINO?",
        content: [
          "**OpenVINO es un kit de software para optimizar y desplegar inferencia de aprendizaje profundo, que Intel desarrolla en abierto.** El proyecto cita visión por computador, reconocimiento de voz y modelos de lenguaje, entre otras tareas.",
          "Conviertes un modelo al formato OpenVINO o cargas directamente uno admitido y lo compilas para un dispositivo. Hay APIs en C++, Python, C y Node.js. El servidor de modelos (OpenVINO Model Server) y la compresión (NNCF) son proyectos aparte.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Un comando pip instala el paquete de Python; la guía de instalación detalla los demás paquetes.**",
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo",
        ],
        rows: [
          {
            Opción: "Python",
            "Cómo conseguirlo": "`pip install -U openvino`",
          },
          {
            Opción: "Otros paquetes",
            "Cómo conseguirlo": "[Guía](https://docs.openvino.ai/2026/get-started/install-openvino.html): APT, YUM, Conda Forge, Homebrew, Docker, archivo",
          },
          {
            Opción: "Sitio web",
            "Cómo conseguirlo": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            Opción: "Código fuente",
            "Cómo conseguirlo": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            Opción: "Privacidad",
            "Cómo conseguirlo": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            Opción: "Precio",
            "Cómo conseguirlo": "Gratis, Apache-2.0",
          },
        ],
        note: "Hacen falta una terminal y un entorno de programación.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**OpenVINO necesita un procesador y un sistema admitidos; los aceleradores requieren controladores adicionales.**",
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes",
        ],
        rows: [
          {
            Elemento: "Python",
            "Qué dicen las fuentes": "3.11 a 3.15",
          },
          {
            Elemento: "CPU",
            "Qué dicen las fuentes": "Intel Core y Xeon, ARM, Apple Silicon",
          },
          {
            Elemento: "GPU",
            "Qué dicen las fuentes": "Intel Arc, Iris, UHD, HD y Data Center",
          },
          {
            Elemento: "NPU",
            "Qué dicen las fuentes": "NPU Intel; Windows 11 22H2+ o Ubuntu",
          },
          {
            Elemento: "Sistema",
            "Qué dicen las fuentes": "Windows 10/11, Ubuntu, RHEL, openSUSE, macOS 12.6+",
          },
        ],
        note: "La lista completa está en la [página de requisitos](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html). La memoria depende del modelo que cargues.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Hardware objetivo",
          "Licencia",
          "Diferencia",
        ],
        rows: [
          {
            App: "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Hardware objetivo": "CPU, Apple Silicon, GPU",
            Licencia: "MIT",
            Diferencia: "Ejecuta archivos GGUF",
          },
          {
            App: "[LMDeploy](/es/power-local-llm/lmdeploy-review)",
            "Hardware objetivo": "Linux con CUDA",
            Licencia: "Apache-2.0",
            Diferencia: "Servicio de LLM",
          },
          {
            App: "[candle-vllm](/es/power-local-llm/candle-vllm-review)",
            "Hardware objetivo": "CUDA o Apple Metal",
            Licencia: "MIT",
            Diferencia: "Servidor compatible con OpenAI",
          },
        ],
        note: "Elige OpenVINO si apuntas a hardware Intel o despliegas algo más que modelos de lenguaje.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito un procesador Intel?",
            a: "Los requisitos también citan CPU ARM y Apple Silicon; las GPU y NPU de la lista son de Intel.",
          },
          {
            q: "¿Puedo volver a activar la telemetría?",
            a: "Sí, el comando documentado es opt_in_out --opt_in.",
          },
          {
            q: "¿Incluye un servidor de modelos?",
            a: "El servicio lo cubre el proyecto aparte OpenVINO Model Server.",
          },
          {
            q: "¿OpenVINO es solo para modelos de lenguaje?",
            a: "No. El README también cita visión por computador y reconocimiento automático de voz.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OpenVINO encaja con desarrolladores que despliegan IA local en CPU, GPU o NPU de Intel y quieren varios tipos de modelo en un solo motor. Desactiva primero la telemetría si no quieres enviar datos de uso. Para una app de chat lista o servicio con CUDA, una alternativa es mejor punto de partida.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Documentación de OpenVINO](https://docs.openvino.ai)",
          "[Página de telemetría](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[Requisitos del sistema](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[Guía de instalación](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[Repositorio y README](https://github.com/openvinotoolkit/openvino)",
          "[Versión 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor de muchas herramientas locales.",
          "[Reseña de LMDeploy](/es/power-local-llm/lmdeploy-review) — servicio de LLM en Linux.",
          "[Reseña de candle-vllm](/es/power-local-llm/candle-vllm-review) — servidor de inferencia en Rust.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas en un sitio.",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINO: a telemetria vem ativada por padrão",
    seoTitle: "Análise do OpenVINO: telemetria ativada por padrão",
    intro: "O OpenVINO é um kit da Intel, sob licença Apache-2.0, que converte, otimiza e executa modelos de IA na sua própria CPU, GPU ou NPU. É um motor para desenvolvedores, não um app de chat. Esta análise usa a documentação oficial e o repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OpenVINO.",
    metaDescription: "Análise do OpenVINO: a telemetria anônima fica ativa por padrão. Saiba desativar, quais drivers a GPU e a NPU pedem e quais alternativas existem.",
    twitterDescription: "O OpenVINO executa modelos de IA em CPUs, GPUs e NPUs Intel. A documentação informa telemetria ativa por padrão.",
    audience: "Desenvolvedores que querem rodar modelos de IA local em hardware Intel ou CPUs e conhecer antes os requisitos e as configurações de dados.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "análise openvino",
      "openvino toolkit",
      "openvino telemetria",
      "desativar telemetria openvino",
      "openvino genai llm local",
      "requisitos openvino",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**O OpenVINO é um kit gratuito da Intel que executa modelos de IA localmente em CPUs, GPUs Intel e NPUs Intel.** **A documentação diz que telemetria anônima é coletada por padrão até você desativar.**",
    quickAnswerTop: {
      pt: {
        question: "O OpenVINO envia telemetria?",
        answer: "Sim, por padrão, segundo a página de telemetria. Os dados são descritos como anônimos e processados com o Google Analytics. Um comando interrompe a coleta a qualquer momento.",
        bullets: [
          "Desative com opt_in_out --opt_out.",
          "A página lista relatórios de falhas, de erros e dados de uso.",
          "A retenção informada é de no máximo 14 meses.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install",
      },
      {
        label: "O que é o OpenVINO?",
        anchor: "what-is-openvino",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "FAQ",
        anchor: "faq",
      },
      {
        label: "Veredito",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leia também",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O OpenVINO é um kit que executa com eficiência um modelo treinado no seu processador, chip gráfico ou NPU.",
          },
          {
            type: "plain-terms",
            text: "Os desenvolvedores o chamam a partir de Python ou C++ nos próprios programas; não há janela de chat.",
          },
        ],
        items: [
          "Versão: a [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1) é de 9 de dezembro de 2026 e o repositório teve commits relevantes em 25 de dezembro de 2026; não se aplica aviso de abandono.",
          "Entradas: modelos de PyTorch, TensorFlow, ONNX, TensorFlow Lite, PaddlePaddle e JAX/Flax.",
          "Modelos de linguagem: o pacote OpenVINO GenAI é o caminho para LLMs e outros modelos generativos.",
          "Preço: grátis, licença Apache-2.0.",
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não executou o OpenVINO nem inspecionou seu tráfego de rede. Números de velocidade não são avaliados.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OpenVINO",
        content: "**Confira primeiro duas coisas: a telemetria padrão e se o seu chip está na lista.**",
        items: [
          "Telemetria: a [página de telemetria](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html) informa coleta por padrão e cita, entre outras, ferramentas de conversão, download e quantização.",
          "Drivers: os de GPU e NPU [não fazem parte do pacote OpenVINO](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "Lista de GPUs: as GPUs suportadas ali são gráficos Intel, em Windows e Linux.",
          "No Mac: macOS 12.6 ou mais novo em Apple Silicon aparece apenas para a CPU.",
          "Alternativas: [llama.cpp](/pt/power-local-llm/llama-cpp-explained), [LMDeploy](/pt/power-local-llm/lmdeploy-review) ou [candle-vllm](/pt/power-local-llm/candle-vllm-review).",
        ],
        note: "Lido em 25 de dezembro de 2026. Comando para desativar: opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "O que é o OpenVINO?",
        content: [
          "**O OpenVINO é um kit de software para otimizar e implantar inferência de aprendizado profundo, desenvolvido abertamente pela Intel.** O projeto cita visão computacional, reconhecimento de fala e modelos de linguagem, entre outras tarefas.",
          "Você converte um modelo para o formato OpenVINO ou carrega direto um formato suportado e o compila para um dispositivo. Há APIs em C++, Python, C e Node.js. O servidor de modelos (OpenVINO Model Server) e a compressão (NNCF) são projetos separados.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Um comando pip instala o pacote Python; o guia de instalação detalha os outros pacotes.**",
        ],
        columns: [
          "Opção",
          "Como obter",
        ],
        rows: [
          {
            Opção: "Python",
            "Como obter": "`pip install -U openvino`",
          },
          {
            Opção: "Outros pacotes",
            "Como obter": "[Guia](https://docs.openvino.ai/2026/get-started/install-openvino.html): APT, YUM, Conda Forge, Homebrew, Docker, arquivo",
          },
          {
            Opção: "Site",
            "Como obter": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            Opção: "Código-fonte",
            "Como obter": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            Opção: "Privacidade",
            "Como obter": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            Opção: "Preço",
            "Como obter": "Grátis, Apache-2.0",
          },
        ],
        note: "É preciso ter um terminal e um ambiente de programação.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O OpenVINO precisa de processador e sistema suportados; aceleradores pedem drivers adicionais.**",
        ],
        columns: [
          "Item",
          "O que dizem as fontes",
        ],
        rows: [
          {
            Item: "Python",
            "O que dizem as fontes": "3.11 a 3.15",
          },
          {
            Item: "CPU",
            "O que dizem as fontes": "Intel Core e Xeon, ARM, Apple Silicon",
          },
          {
            Item: "GPU",
            "O que dizem as fontes": "Intel Arc, Iris, UHD, HD e Data Center",
          },
          {
            Item: "NPU",
            "O que dizem as fontes": "NPU Intel; Windows 11 22H2+ ou Ubuntu",
          },
          {
            Item: "Sistema",
            "O que dizem as fontes": "Windows 10/11, Ubuntu, RHEL, openSUSE, macOS 12.6+",
          },
        ],
        note: "A lista completa está na [página de requisitos](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html). A memória depende do modelo carregado.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Hardware alvo",
          "Licença",
          "Diferença",
        ],
        rows: [
          {
            App: "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Hardware alvo": "CPU, Apple Silicon, GPUs",
            Licença: "MIT",
            Diferença: "Executa arquivos GGUF",
          },
          {
            App: "[LMDeploy](/pt/power-local-llm/lmdeploy-review)",
            "Hardware alvo": "Linux com CUDA",
            Licença: "Apache-2.0",
            Diferença: "Servir LLMs",
          },
          {
            App: "[candle-vllm](/pt/power-local-llm/candle-vllm-review)",
            "Hardware alvo": "CUDA ou Apple Metal",
            Licença: "MIT",
            Diferença: "Servidor compatível com OpenAI",
          },
        ],
        note: "Escolha o OpenVINO se o alvo é hardware Intel ou se você implanta mais do que modelos de linguagem.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de um processador Intel?",
            a: "Os requisitos também citam CPUs ARM e Apple Silicon; as GPUs e NPUs da lista são da Intel.",
          },
          {
            q: "Posso reativar a telemetria?",
            a: "Sim, o comando documentado é opt_in_out --opt_in.",
          },
          {
            q: "Vem com um servidor de modelos?",
            a: "Isso fica a cargo do projeto separado OpenVINO Model Server.",
          },
          {
            q: "O OpenVINO é só para modelos de linguagem?",
            a: "Não. O README também cita visão computacional e reconhecimento automático de fala.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OpenVINO serve a desenvolvedores que implantam IA local em CPUs, GPUs ou NPUs Intel e querem vários tipos de modelo em um só motor. Desative primeiro a telemetria se não quiser enviar dados de uso. Para um app de chat pronto ou serviço com CUDA, uma alternativa é o melhor começo.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Documentação do OpenVINO](https://docs.openvino.ai)",
          "[Página de telemetria](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[Requisitos do sistema](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[Guia de instalação](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[Repositório e README](https://github.com/openvinotoolkit/openvino)",
          "[Versão 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o motor de muitas ferramentas locais.",
          "[Análise do LMDeploy](/pt/power-local-llm/lmdeploy-review) — servir LLMs no Linux.",
          "[Análise do candle-vllm](/pt/power-local-llm/candle-vllm-review) — servidor de inferência em Rust.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas em um só lugar.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINOレビュー:テレメトリは初期状態で有効",
    seoTitle: "OpenVINOレビュー:テレメトリは初期状態で有効",
    intro: "OpenVINOはIntelがApache-2.0で公開するツールキットで、AIモデルを変換・最適化し、手元のCPU、GPU、NPUで実行します。チャットアプリではなく開発者向けの実行基盤です。本レビューは2026年12月25日に読んだ公式ドキュメントとリポジトリに基づきます。PromptQuorumはOpenVINOをインストールもテストもしていません。",
    metaDescription: "OpenVINOレビュー。匿名テレメトリは初期状態で収集されます。停止方法、GPUとNPUに必要なドライバー、ローカルAI向けの代替ツールをまとめました。",
    twitterDescription: "OpenVINOはCPUやIntelのGPU・NPUでAIモデルを実行します。テレメトリは初期状態で有効と記載されています。",
    audience: "Intel製ハードウェアやCPUでローカルAIモデルを動かしたい開発者で、要件とデータ設定を事前に確認したい方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "openvino レビュー",
      "openvino toolkit",
      "openvino テレメトリ",
      "openvino オプトアウト",
      "openvino genai ローカルllm",
      "openvino 動作環境",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINOは、CPUやIntelのGPU・NPUでAIモデルをローカル実行するIntelの無料ツールキットです。** **ドキュメントによると、停止するまで匿名テレメトリが初期状態で収集されます。**",
    quickAnswerTop: {
      ja: {
        question: "OpenVINOはテレメトリを送信しますか?",
        answer: "はい。テレメトリの説明ページによると初期状態で有効です。データは匿名とされ、Google Analyticsで処理されます。収集はコマンド1つでいつでも停止できます。",
        bullets: [
          "停止はopt_in_out --opt_outで行います。",
          "収集対象として障害報告、エラー報告、利用データが挙げられています。",
          "保存期間は最長14か月とされています。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "要点回答",
        anchor: "quick-answer",
      },
      {
        label: "インストール前に",
        anchor: "before-you-install",
      },
      {
        label: "OpenVINOとは?",
        anchor: "what-is-openvino",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "動作要件",
        anchor: "requirements",
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "結論",
        anchor: "verdict",
      },
      {
        label: "出典",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINOは、学習済みモデルを手元のプロセッサーやGPU、NPUで効率よく実行するツールキットです。",
          },
          {
            type: "plain-terms",
            text: "開発者がPythonやC++のプログラムから呼び出して使います。チャット画面はありません。",
          },
        ],
        items: [
          "バージョン:[2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)は2026年12月9日公開で、リポジトリには2026年12月25日にも実質的なコミットがあります。停滞の警告は該当しません。",
          "対応形式:PyTorch、TensorFlow、ONNX、TensorFlow Lite、PaddlePaddle、JAX/Flaxのモデル。",
          "言語モデル:LLMなどの生成モデルにはOpenVINO GenAIパッケージを使います。",
          "価格:無料、Apache-2.0ライセンス。",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはOpenVINOを実行しておらず、通信内容も調べていません。速度の主張は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenVINOをインストールする前に",
        content: "**先に2点を確認してください。テレメトリの初期設定と、使うチップが対応一覧にあるかです。**",
        items: [
          "テレメトリ:[説明ページ](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)は初期状態で収集すると記し、変換、ダウンロード、量子化のツールなどを収集元に挙げています。",
          "ドライバー:GPUとNPUのドライバーは[OpenVINOのパッケージに含まれません](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)。",
          "GPU一覧:同ページの対応GPUはIntelのグラフィックスで、WindowsとLinuxが対象です。",
          "Mac:Apple Silicon上のmacOS 12.6以降はCPUのみの記載です。",
          "代替:[llama.cpp](/ja/power-local-llm/llama-cpp-explained)、[LMDeploy](/ja/power-local-llm/lmdeploy-review)、[candle-vllm](/ja/power-local-llm/candle-vllm-review)。",
        ],
        note: "2026年12月25日に確認。停止コマンドはopt_in_out --opt_outです。",
      },
      overview: {
        id: "what-is-openvino",
        title: "OpenVINOとは?",
        content: [
          "**OpenVINOは、深層学習の推論を最適化して配備するためのソフトウェアで、Intelがオープンに開発しています。** 用途として画像認識、音声認識、言語モデルなどが挙げられています。",
          "モデルをOpenVINO形式に変換するか対応形式を直接読み込み、デバイス向けにコンパイルします。APIはC++、Python、C、Node.jsに対応します。モデル配信(OpenVINO Model Server)や圧縮(NNCF)は別のプロジェクトです。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Pythonパッケージはpipコマンド1つでインストールできます。他のパッケージはインストールガイドにあります。**",
        ],
        columns: [
          "項目",
          "入手方法",
        ],
        rows: [
          {
            "項目": "Python",
            "入手方法": "`pip install -U openvino`",
          },
          {
            "項目": "その他",
            "入手方法": "[ガイド](https://docs.openvino.ai/2026/get-started/install-openvino.html):APT、YUM、Conda Forge、Homebrew、Docker、アーカイブ",
          },
          {
            "項目": "公式サイト",
            "入手方法": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            "項目": "プライバシー",
            "入手方法": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            "項目": "価格",
            "入手方法": "無料(Apache-2.0)",
          },
        ],
        note: "ターミナルと開発環境が必要です。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**対応するプロセッサーとOSが必要です。アクセラレーターには追加のドライバーが要ります。**",
        ],
        columns: [
          "項目",
          "情報源の記載",
        ],
        rows: [
          {
            "項目": "Python",
            "情報源の記載": "3.11から3.15",
          },
          {
            "項目": "CPU",
            "情報源の記載": "Intel Core・Xeon、ARM、Apple Silicon",
          },
          {
            "項目": "GPU",
            "情報源の記載": "Intel Arc、Iris、UHD、HD、データセンター向け",
          },
          {
            "項目": "NPU",
            "情報源の記載": "Intel NPU(Windows 11 22H2以降またはUbuntu)",
          },
          {
            "項目": "OS",
            "情報源の記載": "Windows 10/11、Ubuntu、RHEL、openSUSE、macOS 12.6以降",
          },
        ],
        note: "全一覧は[システム要件のページ](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)にあります。必要メモリは読み込むモデルによります。",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツール",
        columns: [
          "アプリ",
          "対象ハードウェア",
          "ライセンス",
          "違い",
        ],
        rows: [
          {
            "アプリ": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対象ハードウェア": "CPU、Apple Silicon、GPU",
            "ライセンス": "MIT",
            "違い": "GGUFファイルを実行",
          },
          {
            "アプリ": "[LMDeploy](/ja/power-local-llm/lmdeploy-review)",
            "対象ハードウェア": "CUDA対応のLinux",
            "ライセンス": "Apache-2.0",
            "違い": "LLM配信ツール",
          },
          {
            "アプリ": "[candle-vllm](/ja/power-local-llm/candle-vllm-review)",
            "対象ハードウェア": "CUDAまたはApple Metal",
            "ライセンス": "MIT",
            "違い": "OpenAI互換サーバー",
          },
        ],
        note: "Intelのハードウェアを対象にする場合や、言語モデル以外も配備する場合はOpenVINOが候補です。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Intelのプロセッサーは必須ですか?",
            a: "システム要件にはARMのCPUとApple Siliconも載っています。GPUとNPUの対応はIntel製です。",
          },
          {
            q: "テレメトリを再び有効にできますか?",
            a: "はい。記載されているコマンドはopt_in_out --opt_inです。",
          },
          {
            q: "モデルサーバーは含まれますか?",
            a: "配信は別プロジェクトのOpenVINO Model Serverが担当します。",
          },
          {
            q: "言語モデル専用ですか?",
            a: "いいえ。READMEは画像認識や自動音声認識も挙げています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "OpenVINOは、IntelのCPU、GPU、NPUでローカルAIを配備し、複数種類のモデルを1つの実行基盤で扱いたい開発者に向きます。利用データを送りたくない場合は、まずテレメトリを停止してください。すぐ使えるチャットアプリやCUDA配信が目的なら、代替ツールから始めるのがよいでしょう。",
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[OpenVINOドキュメント](https://docs.openvino.ai)",
          "[テレメトリのページ](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[システム要件](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[インストールガイド](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[リポジトリとREADME](https://github.com/openvinotoolkit/openvino)",
          "[リリース2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[llama.cpp解説](/ja/power-local-llm/llama-cpp-explained) — 多くのローカルツールの基盤。",
          "[LMDeployレビュー](/ja/power-local-llm/lmdeploy-review) — LinuxでのLLM配信。",
          "[candle-vllmレビュー](/ja/power-local-llm/candle-vllm-review) — Rust製の推論サーバー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ツールをまとめて確認。",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINO评测:遥测默认开启,需手动退出",
    seoTitle: "OpenVINO评测:遥测默认开启,需手动退出收集",
    intro: "OpenVINO是Intel以Apache-2.0许可发布的工具包,用于转换、优化AI模型,并在自己的CPU、GPU或NPU上运行。它是面向开发者的运行时,不是聊天应用。本文依据2026年12月25日读取的官方文档和代码仓库;PromptQuorum未安装或测试过OpenVINO。",
    metaDescription: "OpenVINO评测:匿名遥测默认开启。说明如何关闭收集、GPU和NPU需要另装哪些驱动、支持的系统与处理器范围,以及可用于本地AI的其他工具,供安装前参考。",
    twitterDescription: "OpenVINO可在CPU和Intel GPU、NPU上运行AI模型。其文档说明遥测默认开启。",
    audience: "想在Intel硬件或CPU上运行本地AI模型、并希望安装前了解要求和数据设置的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "openvino 评测",
      "openvino toolkit",
      "openvino 遥测",
      "openvino 关闭遥测",
      "openvino genai 本地大模型",
      "openvino 系统要求",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO是Intel的免费工具包,可在CPU、Intel GPU和Intel NPU上本地运行AI模型。** **其文档说明,在你退出之前,匿名遥测默认会被收集。**",
    quickAnswerTop: {
      zh: {
        question: "OpenVINO会发送遥测数据吗?",
        answer: "会,根据其遥测说明页,默认开启。数据被描述为匿名,并通过Google Analytics处理。可随时用一条命令停止收集。",
        bullets: [
          "用opt_in_out --opt_out关闭。",
          "页面列出故障报告、错误报告和使用数据。",
          "注明最长保留14个月。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装之前",
        anchor: "before-you-install",
      },
      {
        label: "什么是OpenVINO?",
        anchor: "what-is-openvino",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "系统要求",
        anchor: "requirements",
      },
      {
        label: "替代工具",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "来源",
        anchor: "sources",
      },
      {
        label: "延伸阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO是一个工具包,可在你的处理器、显卡或NPU上高效运行训练好的模型。",
          },
          {
            type: "plain-terms",
            text: "开发者在自己的Python或C++程序里调用它,并没有聊天窗口。",
          },
        ],
        items: [
          "版本:[2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)发布于2026年12月9日,仓库在2026年12月25日仍有实质性提交,因此不适用停滞警告。",
          "输入:支持PyTorch、TensorFlow、ONNX、TensorFlow Lite、PaddlePaddle和JAX/Flax模型。",
          "语言模型:大模型及其他生成式模型使用OpenVINO GenAI软件包。",
          "价格:免费,Apache-2.0许可。",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum没有运行过OpenVINO,也未检查其网络流量;本文不评价速度说法。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装OpenVINO之前",
        content: "**请先确认两点:遥测的默认设置,以及你的芯片是否在支持列表中。**",
        items: [
          "遥测:[说明页](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)称默认收集,并把模型转换、下载和量化工具等列为收集来源。",
          "驱动:GPU和NPU驱动[不包含在OpenVINO软件包中](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)。",
          "GPU列表:该页支持的GPU为Intel显卡,适用于Windows和Linux。",
          "Mac:Apple芯片上的macOS 12.6及以上仅列在CPU支持中。",
          "替代方案:[llama.cpp](/zh/power-local-llm/llama-cpp-explained)、[LMDeploy](/zh/power-local-llm/lmdeploy-review)或[candle-vllm](/zh/power-local-llm/candle-vllm-review)。",
        ],
        note: "读取于2026年12月25日。关闭命令:opt_in_out --opt_out。",
      },
      overview: {
        id: "what-is-openvino",
        title: "什么是OpenVINO?",
        content: [
          "**OpenVINO是用于优化和部署深度学习推理的软件工具包,由Intel公开开发。** 项目列出的任务包括计算机视觉、语音识别和语言模型等。",
          "你可以把模型转换为OpenVINO格式,或直接加载受支持的格式,再针对设备编译。提供C++、Python、C和Node.js API。模型服务(OpenVINO Model Server)和压缩(NNCF)是单独的项目。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**一条pip命令即可安装Python软件包;其他安装包见安装指南。**",
        ],
        columns: [
          "项目",
          "获取方式",
        ],
        rows: [
          {
            "项目": "Python",
            "获取方式": "`pip install -U openvino`",
          },
          {
            "项目": "其他安装包",
            "获取方式": "[安装指南](https://docs.openvino.ai/2026/get-started/install-openvino.html):APT、YUM、Conda Forge、Homebrew、Docker、压缩包",
          },
          {
            "项目": "官网",
            "获取方式": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            "项目": "源代码",
            "获取方式": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            "项目": "隐私声明",
            "获取方式": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            "项目": "价格",
            "获取方式": "免费(Apache-2.0)",
          },
        ],
        note: "需要终端和编程环境。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**需要受支持的处理器和操作系统;加速器还需额外驱动。**",
        ],
        columns: [
          "项目",
          "资料说明",
        ],
        rows: [
          {
            "项目": "Python",
            "资料说明": "3.11至3.15",
          },
          {
            "项目": "CPU",
            "资料说明": "Intel Core与Xeon、ARM、Apple芯片",
          },
          {
            "项目": "GPU",
            "资料说明": "Intel Arc、Iris、UHD、HD及数据中心GPU",
          },
          {
            "项目": "NPU",
            "资料说明": "Intel NPU;Windows 11 22H2+或Ubuntu",
          },
          {
            "项目": "操作系统",
            "资料说明": "Windows 10/11、Ubuntu、RHEL、openSUSE、macOS 12.6+",
          },
        ],
        note: "完整列表见[系统要求页面](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)。内存需求取决于所加载的模型。",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代工具",
        columns: [
          "应用",
          "面向硬件",
          "许可",
          "区别",
        ],
        rows: [
          {
            "应用": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "面向硬件": "CPU、Apple芯片、GPU",
            "许可": "MIT",
            "区别": "运行GGUF模型文件",
          },
          {
            "应用": "[LMDeploy](/zh/power-local-llm/lmdeploy-review)",
            "面向硬件": "带CUDA的Linux",
            "许可": "Apache-2.0",
            "区别": "大模型服务工具",
          },
          {
            "应用": "[candle-vllm](/zh/power-local-llm/candle-vllm-review)",
            "面向硬件": "CUDA或Apple Metal",
            "许可": "MIT",
            "区别": "兼容OpenAI的服务器",
          },
        ],
        note: "如果目标是Intel硬件,或要部署的不只是语言模型,可选OpenVINO。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "必须使用Intel处理器吗?",
            a: "系统要求中也列出ARM CPU和Apple芯片;列表中的GPU和NPU支持为Intel硬件。",
          },
          {
            q: "能重新开启遥测吗?",
            a: "可以,文档给出的命令是opt_in_out --opt_in。",
          },
          {
            q: "是否自带模型服务器?",
            a: "模型服务由单独的OpenVINO Model Server项目提供。",
          },
          {
            q: "OpenVINO只用于语言模型吗?",
            a: "不是。README还列出计算机视觉和自动语音识别。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "OpenVINO适合在Intel的CPU、GPU或NPU上部署本地AI、并希望一个运行时处理多种模型的开发者。如果不想发送使用数据,请先关闭遥测。若需要现成的聊天应用或CUDA服务,从替代工具入手更合适。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[OpenVINO文档](https://docs.openvino.ai)",
          "[遥测说明页](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[系统要求](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[安装指南](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[代码仓库与README](https://github.com/openvinotoolkit/openvino)",
          "[2026.5.1发布页](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[llama.cpp解读](/zh/power-local-llm/llama-cpp-explained) — 许多本地工具背后的引擎。",
          "[LMDeploy评测](/zh/power-local-llm/lmdeploy-review) — Linux上的大模型服务。",
          "[candle-vllm评测](/zh/power-local-llm/candle-vllm-review) — Rust推理服务器。",
          "[本地AI应用目录](/zh/directory) — 一处查看全部工具。",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "مراجعة OpenVINO: جمع البيانات مفعّل افتراضيًا",
    seoTitle: "مراجعة OpenVINO: القياس عن بُعد مفعّل بشكل افتراضي",
    intro: "OpenVINO مجموعة أدوات من Intel برخصة Apache-2.0 تحوّل نماذج الذكاء الاصطناعي وتحسّنها وتشغّلها على CPU أو GPU أو NPU لديك. إنها بيئة تشغيل للمطورين وليست تطبيق دردشة. تستند هذه المراجعة إلى الوثائق الرسمية والمستودع كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة OpenVINO ولم تختبرها.",
    metaDescription: "مراجعة OpenVINO: القياس عن بُعد المجهول مفعّل افتراضيًا. طريقة إيقافه، والتعريفات اللازمة لوحدتي GPU وNPU، والبدائل المتاحة للذكاء الاصطناعي المحلي.",
    twitterDescription: "يشغّل OpenVINO النماذج على CPU ووحدات GPU وNPU من Intel. تذكر وثائقه أن القياس عن بُعد مفعّل افتراضيًا.",
    audience: "المطورون الذين يريدون تشغيل نماذج الذكاء الاصطناعي المحلي على عتاد Intel أو المعالجات ويحتاجون إلى المتطلبات وإعدادات البيانات قبل التثبيت.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "مراجعة openvino",
      "openvino toolkit",
      "openvino telemetry",
      "إيقاف القياس عن بعد openvino",
      "openvino genai llm محلي",
      "متطلبات openvino",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO مجموعة أدوات مجانية من Intel تشغّل نماذج الذكاء الاصطناعي محليًا على CPU ووحدات GPU وNPU من Intel.** **تذكر وثائقها أن بيانات قياس مجهولة تُجمع افتراضيًا إلى أن توقفها.**",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل OpenVINO بيانات قياس عن بُعد؟",
        answer: "نعم، افتراضيًا، وفق صفحة القياس عن بُعد. توصف البيانات بأنها مجهولة وتعالج عبر Google Analytics. ويمكن إيقاف الجمع في أي وقت بأمر واحد.",
        bullets: [
          "أوقفه بالأمر opt_in_out --opt_out.",
          "تذكر الصفحة تقارير الأعطال والأخطاء وبيانات الاستخدام.",
          "مدة الاحتفاظ المعلنة 14 شهرًا على الأكثر.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install",
      },
      {
        label: "ما هو OpenVINO؟",
        anchor: "what-is-openvino",
      },
      {
        label: "الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO مجموعة أدوات تشغّل نموذجًا مدرَّبًا بكفاءة على معالجك أو شريحة الرسوميات أو وحدة NPU.",
          },
          {
            type: "plain-terms",
            text: "يستدعيه المطورون من Python أو C++ داخل برامجهم، ولا توجد نافذة دردشة.",
          },
        ],
        items: [
          "الإصدار: [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1) بتاريخ ٩ ديسمبر ٢٠٢٦، وشهد المستودع تغييرات جوهرية في ٢٥ ديسمبر ٢٠٢٦، فلا ينطبق تحذير التوقف.",
          "المدخلات: نماذج PyTorch وTensorFlow وONNX وTensorFlow Lite وPaddlePaddle وJAX/Flax.",
          "النماذج اللغوية: حزمة OpenVINO GenAI هي المسار لنماذج LLM والنماذج التوليدية.",
          "السعر: مجاني برخصة Apache-2.0.",
        ],
        callouts: [
          {
            type: "note",
            text: "لم تشغّل PromptQuorum أداة OpenVINO ولم تفحص حركتها على الشبكة، ولا تقيّم هنا ادعاءات السرعة.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OpenVINO",
        content: "**تحقق أولًا من أمرين: الإعداد الافتراضي للقياس عن بُعد، ووجود شريحتك في قائمة الدعم.**",
        items: [
          "القياس عن بُعد: تذكر [صفحته](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html) أن الجمع مفعّل افتراضيًا، وتعدّ أدوات التحويل والتنزيل والتكميم من بين مصادره.",
          "التعريفات: تعريفات GPU وNPU [ليست ضمن حزمة OpenVINO](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "قائمة GPU: وحدات الرسوميات المدعومة فيها من Intel على Windows وLinux.",
          "على Mac: يرد macOS 12.6 أو أحدث على Apple Silicon للمعالج فقط.",
          "البدائل: [llama.cpp](/ar/power-local-llm/llama-cpp-explained) أو [LMDeploy](/ar/power-local-llm/lmdeploy-review) أو [candle-vllm](/ar/power-local-llm/candle-vllm-review).",
        ],
        note: "قُرئت في 25 ديسمبر 2026. أمر الإيقاف: opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "ما هو OpenVINO؟",
        content: [
          "**OpenVINO مجموعة برمجيات لتحسين استدلال التعلم العميق ونشره، تطوّرها Intel بشكل مفتوح.** ويذكر المشروع من مهامها الرؤية الحاسوبية والتعرف على الكلام والنماذج اللغوية.",
          "تحوّل نموذجًا إلى صيغة OpenVINO أو تحمّل صيغة مدعومة مباشرة ثم تترجمه لجهاز. وتتوفر واجهات برمجية بلغات C++ وPython وC وNode.js. أما خادم النماذج (OpenVINO Model Server) والضغط (NNCF) فمشروعان منفصلان.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يثبّت أمر pip واحد حزمة Python، وتفصّل بقية الحزم في دليل التثبيت.**",
        ],
        columns: [
          "الخيار",
          "طريقة الحصول",
        ],
        rows: [
          {
            "الخيار": "Python",
            "طريقة الحصول": "`pip install -U openvino`",
          },
          {
            "الخيار": "حزم أخرى",
            "طريقة الحصول": "[دليل التثبيت](https://docs.openvino.ai/2026/get-started/install-openvino.html): APT وYUM وConda Forge وHomebrew وDocker والأرشيف",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، Apache-2.0",
          },
        ],
        note: "يلزم طرفية وبيئة برمجة.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يحتاج OpenVINO إلى معالج ونظام تشغيل مدعومين، وتحتاج المسرّعات إلى تعريفات إضافية.**",
        ],
        columns: [
          "البند",
          "ما تقوله المصادر",
        ],
        rows: [
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.11 إلى 3.15",
          },
          {
            "البند": "CPU",
            "ما تقوله المصادر": "Intel Core وXeon وARM وApple Silicon",
          },
          {
            "البند": "GPU",
            "ما تقوله المصادر": "Intel Arc وIris وUHD وHD ومراكز البيانات",
          },
          {
            "البند": "NPU",
            "ما تقوله المصادر": "Intel NPU؛ Windows 11 22H2+ أو Ubuntu",
          },
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows 10/11 وUbuntu وRHEL وopenSUSE وmacOS 12.6+",
          },
        ],
        note: "القائمة الكاملة في [صفحة متطلبات النظام](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html). وتتوقف الذاكرة على النموذج المحمّل.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "العتاد المستهدف",
          "الرخصة",
          "الفرق",
        ],
        rows: [
          {
            "التطبيق": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "العتاد المستهدف": "CPU وApple Silicon وGPU",
            "الرخصة": "MIT",
            "الفرق": "يشغّل ملفات GGUF",
          },
          {
            "التطبيق": "[LMDeploy](/ar/power-local-llm/lmdeploy-review)",
            "العتاد المستهدف": "Linux مع CUDA",
            "الرخصة": "Apache-2.0",
            "الفرق": "تقديم نماذج LLM",
          },
          {
            "التطبيق": "[candle-vllm](/ar/power-local-llm/candle-vllm-review)",
            "العتاد المستهدف": "CUDA أو Apple Metal",
            "الرخصة": "MIT",
            "الفرق": "خادم متوافق مع OpenAI",
          },
        ],
        note: "اختر OpenVINO إذا كان هدفك عتاد Intel أو كنت تنشر أكثر من النماذج اللغوية.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى معالج Intel؟",
            a: "تذكر متطلبات النظام أيضًا معالجات ARM وApple Silicon، أما دعم GPU وNPU في القائمة فلعتاد Intel.",
          },
          {
            q: "هل يمكنني إعادة تفعيل القياس عن بُعد؟",
            a: "نعم، الأمر الموثّق هو opt_in_out --opt_in.",
          },
          {
            q: "هل يتضمن خادم نماذج؟",
            a: "يتولى التقديم مشروع OpenVINO Model Server المنفصل.",
          },
          {
            q: "هل OpenVINO للنماذج اللغوية فقط؟",
            a: "لا. يذكر README أيضًا الرؤية الحاسوبية والتعرف التلقائي على الكلام.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب OpenVINO المطورين الذين ينشرون الذكاء الاصطناعي المحلي على CPU أو GPU أو NPU من Intel ويريدون أنواعًا عدة من النماذج في بيئة واحدة. أوقف القياس عن بُعد أولًا إن كنت لا تريد إرسال بيانات استخدام. وإن أردت تطبيق دردشة جاهزًا أو تقديمًا عبر CUDA فأحد البدائل أنسب للبدء.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[وثائق OpenVINO](https://docs.openvino.ai)",
          "[صفحة القياس عن بُعد](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[متطلبات النظام](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[دليل التثبيت](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[المستودع وملف README](https://github.com/openvinotoolkit/openvino)",
          "[الإصدار 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — المحرك خلف أدوات محلية كثيرة.",
          "[مراجعة LMDeploy](/ar/power-local-llm/lmdeploy-review) — تقديم نماذج LLM على Linux.",
          "[مراجعة candle-vllm](/ar/power-local-llm/candle-vllm-review) — خادم استدلال بلغة Rust.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — كل الأدوات في مكان واحد.",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenVINO 리뷰: 원격 측정은 기본으로 켜져 있습니다",
    seoTitle: "OpenVINO 리뷰: 원격 측정은 기본으로 켜져 있음",
    intro: "OpenVINO는 Intel이 Apache-2.0 라이선스로 배포하는 도구 모음으로, AI 모델을 변환하고 최적화해 사용자의 CPU, GPU, NPU에서 실행합니다. 채팅 앱이 아니라 개발자용 런타임입니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 문서와 저장소를 바탕으로 합니다. PromptQuorum은 OpenVINO를 설치하거나 시험하지 않았습니다.",
    metaDescription: "OpenVINO 리뷰입니다. 익명 원격 측정은 기본으로 수집됩니다. 끄는 방법, GPU와 NPU에 필요한 드라이버, 로컬 AI용 대안 도구를 정리했습니다.",
    twitterDescription: "OpenVINO는 CPU와 Intel GPU·NPU에서 AI 모델을 실행합니다. 문서에 따르면 원격 측정은 기본으로 켜져 있습니다.",
    audience: "Intel 하드웨어나 CPU에서 로컬 AI 모델을 실행하려는 개발자로, 설치 전에 요구 사항과 데이터 설정을 확인해야 하는 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenVINO review",
    targetKeywords: [
      "openvino 리뷰",
      "openvino toolkit",
      "openvino 원격 측정",
      "openvino 옵트아웃",
      "openvino genai 로컬 llm",
      "openvino 시스템 요구 사항",
      "intel openvino npu",
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      "Intel Arc",
      "Intel NPU",
      "Apple silicon",
    ],
    leadAnswerBlock: "**OpenVINO는 CPU, Intel GPU, Intel NPU에서 AI 모델을 로컬로 실행하는 Intel의 무료 도구 모음입니다.** **문서에 따르면 사용자가 거부하기 전까지 익명 원격 측정이 기본으로 수집됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "OpenVINO는 원격 측정 데이터를 보냅니까?",
        answer: "네, 원격 측정 설명 페이지에 따르면 기본으로 켜져 있습니다. 데이터는 익명이라고 설명되며 Google Analytics로 처리됩니다. 명령 하나로 언제든 수집을 멈출 수 있습니다.",
        bullets: [
          "opt_in_out --opt_out으로 끕니다.",
          "페이지에는 실패 보고, 오류 보고, 사용 데이터가 나옵니다.",
          "보관 기간은 최대 14개월로 명시되어 있습니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "설치 전에",
        anchor: "before-you-install",
      },
      {
        label: "OpenVINO란?",
        anchor: "what-is-openvino",
      },
      {
        label: "설치 방법",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "결론",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenVINO는 학습된 모델을 프로세서, 그래픽 칩, NPU에서 효율적으로 실행하는 도구 모음입니다.",
          },
          {
            type: "plain-terms",
            text: "개발자가 Python이나 C++ 프로그램에서 호출해 사용하며, 채팅 창은 없습니다.",
          },
        ],
        items: [
          "버전: [2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)은 2026년 12월 9일에 나왔고, 저장소에는 2026년 12월 25일에도 실질적인 커밋이 있어 방치 경고는 해당하지 않습니다.",
          "입력: PyTorch, TensorFlow, ONNX, TensorFlow Lite, PaddlePaddle, JAX/Flax 모델.",
          "언어 모델: LLM 등 생성 모델에는 OpenVINO GenAI 패키지를 사용합니다.",
          "가격: 무료, Apache-2.0 라이선스.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 OpenVINO를 실행하지 않았고 네트워크 트래픽도 살펴보지 않았습니다. 속도 주장은 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenVINO 설치 전에",
        content: "**먼저 두 가지를 확인하십시오. 원격 측정 기본 설정과, 사용하는 칩이 지원 목록에 있는지입니다.**",
        items: [
          "원격 측정: [설명 페이지](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)는 기본으로 수집한다고 밝히며, 변환·다운로드·양자화 도구 등을 수집 주체로 나열합니다.",
          "드라이버: GPU와 NPU 드라이버는 [OpenVINO 패키지에 포함되지 않습니다](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html).",
          "GPU 목록: 해당 페이지의 지원 GPU는 Intel 그래픽이며 Windows와 Linux가 대상입니다.",
          "Mac: Apple Silicon의 macOS 12.6 이상은 CPU 지원에만 나옵니다.",
          "대안: [llama.cpp](/ko/power-local-llm/llama-cpp-explained), [LMDeploy](/ko/power-local-llm/lmdeploy-review), [candle-vllm](/ko/power-local-llm/candle-vllm-review).",
        ],
        note: "2026년 12월 25일에 확인했습니다. 끄는 명령: opt_in_out --opt_out.",
      },
      overview: {
        id: "what-is-openvino",
        title: "OpenVINO란?",
        content: [
          "**OpenVINO는 딥러닝 추론을 최적화하고 배포하는 소프트웨어 도구 모음으로, Intel이 공개적으로 개발합니다.** 프로젝트는 컴퓨터 비전, 음성 인식, 언어 모델 등을 용도로 제시합니다.",
          "모델을 OpenVINO 형식으로 변환하거나 지원 형식을 바로 불러온 뒤 장치에 맞게 컴파일합니다. C++, Python, C, Node.js API가 있습니다. 모델 서빙(OpenVINO Model Server)과 압축(NNCF)은 별도 프로젝트입니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**pip 명령 하나로 Python 패키지를 설치하며, 다른 패키지는 설치 안내서에 있습니다.**",
        ],
        columns: [
          "항목",
          "받는 방법",
        ],
        rows: [
          {
            "항목": "Python",
            "받는 방법": "`pip install -U openvino`",
          },
          {
            "항목": "기타 패키지",
            "받는 방법": "[설치 안내서](https://docs.openvino.ai/2026/get-started/install-openvino.html): APT, YUM, Conda Forge, Homebrew, Docker, 압축 파일",
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[docs.openvino.ai](https://docs.openvino.ai)",
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino)",
          },
          {
            "항목": "개인정보",
            "받는 방법": "[Intel Privacy Notice](https://www.intel.com/content/www/us/en/privacy/intel-privacy-notice.html)",
          },
          {
            "항목": "가격",
            "받는 방법": "무료(Apache-2.0)",
          },
        ],
        note: "터미널과 프로그래밍 환경이 필요합니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**지원되는 프로세서와 운영체제가 필요하며, 가속기에는 추가 드라이버가 필요합니다.**",
        ],
        columns: [
          "항목",
          "자료의 설명",
        ],
        rows: [
          {
            "항목": "Python",
            "자료의 설명": "3.11~3.15",
          },
          {
            "항목": "CPU",
            "자료의 설명": "Intel Core·Xeon, ARM, Apple Silicon",
          },
          {
            "항목": "GPU",
            "자료의 설명": "Intel Arc, Iris, UHD, HD, 데이터센터 GPU",
          },
          {
            "항목": "NPU",
            "자료의 설명": "Intel NPU, Windows 11 22H2+ 또는 Ubuntu",
          },
          {
            "항목": "운영체제",
            "자료의 설명": "Windows 10/11, Ubuntu, RHEL, openSUSE, macOS 12.6+",
          },
        ],
        note: "전체 목록은 [시스템 요구 사항 페이지](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)에 있습니다. 필요한 메모리는 불러오는 모델에 따라 다릅니다.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "앱",
          "대상 하드웨어",
          "라이선스",
          "차이점",
        ],
        rows: [
          {
            "앱": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "대상 하드웨어": "CPU, Apple Silicon, GPU",
            "라이선스": "MIT",
            "차이점": "GGUF 파일 실행",
          },
          {
            "앱": "[LMDeploy](/ko/power-local-llm/lmdeploy-review)",
            "대상 하드웨어": "CUDA Linux",
            "라이선스": "Apache-2.0",
            "차이점": "LLM 서빙 도구",
          },
          {
            "앱": "[candle-vllm](/ko/power-local-llm/candle-vllm-review)",
            "대상 하드웨어": "CUDA 또는 Apple Metal",
            "라이선스": "MIT",
            "차이점": "OpenAI 호환 서버",
          },
        ],
        note: "대상이 Intel 하드웨어이거나 언어 모델 외의 모델도 배포한다면 OpenVINO를 선택하십시오.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Intel 프로세서가 꼭 필요합니까?",
            a: "시스템 요구 사항에는 ARM CPU와 Apple Silicon도 있습니다. 목록의 GPU와 NPU 지원은 Intel 하드웨어입니다.",
          },
          {
            q: "원격 측정을 다시 켤 수 있습니까?",
            a: "네, 문서에 나온 명령은 opt_in_out --opt_in입니다.",
          },
          {
            q: "모델 서버가 포함됩니까?",
            a: "서빙은 별도의 OpenVINO Model Server 프로젝트가 담당합니다.",
          },
          {
            q: "언어 모델 전용입니까?",
            a: "아닙니다. README는 컴퓨터 비전과 자동 음성 인식도 언급합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "OpenVINO는 Intel CPU, GPU, NPU에서 로컬 AI를 배포하며 여러 종류의 모델을 하나의 런타임으로 다루려는 개발자에게 맞습니다. 사용 데이터를 보내고 싶지 않다면 먼저 원격 측정을 끄십시오. 바로 쓰는 채팅 앱이나 CUDA 서빙이 목적이라면 대안 도구로 시작하는 편이 낫습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[OpenVINO 문서](https://docs.openvino.ai)",
          "[원격 측정 페이지](https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html)",
          "[시스템 요구 사항](https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html)",
          "[설치 안내서](https://docs.openvino.ai/2026/get-started/install-openvino.html)",
          "[저장소와 README](https://github.com/openvinotoolkit/openvino)",
          "[릴리스 2026.5.1](https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[llama.cpp 해설](/ko/power-local-llm/llama-cpp-explained) — 여러 로컬 도구의 기반 엔진.",
          "[LMDeploy 리뷰](/ko/power-local-llm/lmdeploy-review) — Linux에서의 LLM 서빙.",
          "[candle-vllm 리뷰](/ko/power-local-llm/candle-vllm-review) — Rust 추론 서버.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 모든 도구를 한곳에서.",
        ],
      },
    },
  },
}
