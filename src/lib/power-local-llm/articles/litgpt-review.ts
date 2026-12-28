// LitGPT Review (Lightning AI)
// Slug: litgpt-review. Sources read 2026-12-25 (no hands-on testing): github.com/Lightning-AI/litgpt (README, pyproject at v0.5.13 and v0.5.14,
// tutorials/deploy.md, finetune_lora.md, releases), LitServe server.py and auth.py, litgpt/deploy/serve.py, pypi.org/project/litgpt, lightning.ai/legal/privacy.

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
    originalSource: "https://github.com/Lightning-AI/litgpt",
    nugget: {"angle": "free Python toolkit to run and fine-tune open LLMs on your own machine", "fact": "LitGPT is a free Python toolkit for running and fine-tuning open LLMs on your own machine, with a built-in server.", "sourceUrl": "https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md", "readDate": "2026-12-25"},
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT Review: Run and Fine-Tune Open LLMs in Python",
    seoTitle: "LitGPT Review: Run and Fine-Tune Open LLMs in Python",
    intro: "LitGPT is an Apache-2.0 toolkit from [Lightning AI](https://lightning.ai) for running, fine-tuning and pretraining open language models on your own hardware. It is a command line and Python library, not a chat app. This review is based on the repository, the package index and the source code, read on 25 December 2026; PromptQuorum has not installed or tested LitGPT.",
    metaDescription: "LitGPT is a free Python toolkit for running and fine-tuning open LLMs on your own machine, with a built-in server. Includes GPU memory figures.",
    twitterDescription: "LitGPT is a free Python toolkit for running and fine-tuning open LLMs on your own machine, with a built-in server. Includes GPU memory figures.",
    audience: "Developers who want to fine-tune or serve open models on their own GPU and need to know the requirements and server defaults first.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "litgpt review",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "litgpt install",
      "local llm fine-tuning toolkit",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT is a free Python toolkit for running and fine-tuning open LLMs on your own machine.** **Its built-in server asks for no API key by default, so set one before other devices can reach it.**",
    quickAnswerTop: {
      en: {
        question: "Is the LitGPT server protected by default?",
        answer: "No. The deploy tutorial says LitGPT does not require authentication by default. According to the LitServe source code, the server listens on all network interfaces unless a host is set, and LitGPT sets none.",
        bullets: [
          "Set the environment variable LIT_SERVER_API_KEY before starting the server.",
          "Clients then send the key in the X-API-Key header.",
          "The default port is 8000.",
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
        label: "What Is LitGPT?",
        anchor: "what-is-litgpt",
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
            text: "LitGPT is a command line toolkit that downloads open models and lets you chat with them, fine-tune them, pretrain them and serve them.",
          },
          {
            type: "plain-terms",
            text: "You type commands such as litgpt finetune or litgpt serve; there is no window to click in, and your GPU does the work.",
          },
        ],
        items: [
          "Version: the newest GitHub release is [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14), published November 10, 2026, which is also the last substantive update; no stale-project warning applies.",
          "Models: the README lists more than 20 model families, including Llama, Qwen, Phi and Gemma.",
          "Training: LoRA, QLoRA, Adapter and full fine-tuning, plus pretraining.",
          "Price: free, Apache-2.0 license. Cloud GPUs from Lightning AI are a separate paid service.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not run LitGPT. Speed, memory use and model quality are not assessed here.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install LitGPT",
        content: "**Two things the quick start does not put first: the server is open by default, and the package index is behind GitHub.**",
        items: [
          "Server: the [deploy tutorial](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md) states that no authentication is required by default. LitServe [turns on a key check](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py) when LIT_SERVER_API_KEY is set.",
          "Version gap: on December 25, 2026, [PyPI](https://pypi.org/project/litgpt/) offered 0.5.13, uploaded July 3, 2026, not the 0.5.14 release on GitHub.",
          "Install the extra: in 0.5.13 the requests package is only part of litgpt[extra], and release 0.5.14 made it a core dependency because the command line calls it.",
          "Downloads: weights come from Hugging Face, and the README says some models need an access token.",
          "Alternatives: [LLaMA-Factory](/power-local-llm/llama-factory-review) for a web UI, [Unsloth](/power-local-llm/unsloth-review) for a desktop route.",
        ],
        note: "Read on 25 December 2026. The network behaviour is taken from source code, not from a test.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "What Is LitGPT?",
        content: [
          "**LitGPT is a set of from-scratch implementations of open language models with one command line for the whole model lifecycle.** The README describes the code as having no abstraction layers, so each model can be read and changed directly.",
          "The commands cover download, chat, finetune, pretrain, evaluate and serve. A Python API loads a model in a few lines. The maker also states multi-GPU and TPU support, reduced-precision modes and 4-bit or 8-bit quantization.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**LitGPT installs with pip on your own machine; there is no desktop installer.**",
        ],
        columns: [
          "Option",
          "How to get it",
        ],
        rows: [
          {
            Option: "Install",
            "How to get it": "`pip install 'litgpt[extra]'`",
          },
          {
            Option: "Source code",
            "How to get it": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            Option: "Maker website",
            "How to get it": "[lightning.ai](https://lightning.ai)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            Option: "Price",
            "How to get it": "Free, Apache-2.0",
          },
        ],
        note: "A terminal and a Python environment are required. The privacy policy covers Lightning AI services, not the offline behaviour of the library.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Python 3.10 or newer is required; how much GPU memory you need depends on the model and the task.**",
        ],
        columns: [
          "Item",
          "What the sources say",
        ],
        rows: [
          {
            Item: "Python",
            "What the sources say": "3.10 or newer",
          },
          {
            Item: "Operating system",
            "What the sources say": "Project tests run on Linux, macOS and Windows",
          },
          {
            Item: "LoRA example",
            "What the sources say": "StableLM 3B on an RTX 3090 (24 GB)",
          },
          {
            Item: "Same example, 4-bit",
            "What the sources say": "6.35 GB training memory (project figure)",
          },
          {
            Item: "Disk",
            "What the sources say": "Depends on the model weights",
          },
        ],
        note: "The memory figures come from the [LoRA tutorial](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md) and describe its own example run, not every model.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Interface",
          "License",
          "Key difference",
        ],
        rows: [
          {
            App: "[LLaMA-Factory](/power-local-llm/llama-factory-review)",
            Interface: "Web UI and CLI",
            License: "Apache-2.0",
            "Key difference": "Point-and-click training",
          },
          {
            App: "[Unsloth](/power-local-llm/unsloth-review)",
            Interface: "Desktop, web and code",
            License: "Apache-2.0 / AGPL-3.0",
            "Key difference": "Offers installers",
          },
          {
            App: "[H2O LLM Studio](/power-local-llm/h2o-llm-studio-review)",
            Interface: "Web app",
            License: "Apache-2.0",
            "Key difference": "Guide asks for 128 GB system RAM",
          },
        ],
        note: "Choose LitGPT when you want to read and change the model code itself; check each project page for current details.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a Lightning AI account?",
            a: "The install and quick start steps in the README do not ask for one. Lightning AI sells cloud GPUs separately.",
          },
          {
            q: "Can I move a fine-tuned model to other tools?",
            a: "The project has a conversion command, litgpt convert_from_litgpt, that turns LitGPT weights into the Hugging Face Transformers format.",
          },
          {
            q: "Does LitGPT have a graphical interface?",
            a: "The sources describe a command line and a Python API only.",
          },
          {
            q: "How can I limit the server to my own computer?",
            a: "The litgpt serve command passes only the port to the server, so use a firewall rule or set the API key.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "LitGPT suits developers who want readable model code and one command line from download to serving. The weak points are the open server default and a PyPI release that trails GitHub. If you prefer clicking to typing, start with LLaMA-Factory instead.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[LitGPT repository and README](https://github.com/Lightning-AI/litgpt)",
          "[Deploy tutorial](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[LoRA tutorial](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[Release v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[LitGPT on PyPI](https://pypi.org/project/litgpt/)",
          "[LitServe server source](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LLaMA-Factory Review](/power-local-llm/llama-factory-review) — fine-tuning with a web UI.",
          "[Unsloth Review](/power-local-llm/unsloth-review) — memory-saving fine-tuning.",
          "[H2O LLM Studio Review](/power-local-llm/h2o-llm-studio-review) — no-code fine-tuning.",
          "[Local AI app directory](/directory) — all tools in one place.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "LitGPT Review: Run and Fine-Tune Open LLMs in Python",
      description: "LitGPT is a free Python toolkit for running and fine-tuning open LLMs on your own machine, with a built-in server. Includes GPU memory figures.",
      url: "https://www.promptquorum.com/power-local-llm/litgpt-review",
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
        audienceType: "Developers who want to fine-tune or serve open models on their own GPU and need to know the requirements and server defaults first.",
      },
      about: [
        {
          "@type": "Thing",
          name: "LitGPT",
        },
        {
          "@type": "Thing",
          name: "LLM fine-tuning",
        },
        {
          "@type": "Thing",
          name: "Local model serving",
        },
        {
          "@type": "Thing",
          name: "Lightning AI",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/litgpt-review",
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
          name: "LitGPT Review",
          item: "https://www.promptquorum.com/power-local-llm/litgpt-review",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT im Check: Offene LLMs in Python ausführen und tunen",
    seoTitle: "LitGPT im Check: Offene LLMs in Python ausführen und tunen",
    intro: "LitGPT ist ein Toolkit von [Lightning AI](https://lightning.ai) unter Apache-2.0, mit dem Sie offene Sprachmodelle auf eigener Hardware ausführen, feinabstimmen und vortrainieren. Es ist eine Kommandozeile und Python-Bibliothek, keine Chat-App. Grundlage sind Repository, Paketindex und Quellcode, gelesen am 25. Dezember 2026; PromptQuorum hat LitGPT nicht installiert oder getestet.",
    metaDescription: "LitGPT ist ein freies Python-Toolkit zum Ausführen und Feintunen offener LLMs auf dem eigenen Rechner, mit eingebautem Server. Mit GPU-Speicherwerten.",
    twitterDescription: "LitGPT ist ein freies Python-Toolkit zum Ausführen und Feintunen offener LLMs auf dem eigenen Rechner, mit eingebautem Server. Mit GPU-Speicherwerten.",
    audience: "Entwickler, die offene Modelle auf eigener GPU feinabstimmen oder bereitstellen wollen und vorher Anforderungen und Server-Voreinstellungen kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "litgpt review",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "litgpt installieren",
      "lokales llm fine-tuning",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT ist ein kostenloses Python-Toolkit, um offene LLMs auf dem eigenen Rechner auszuführen und feinabzustimmen.** **Der eingebaute Server verlangt standardmäßig keinen API-Schlüssel. Setzen Sie einen, bevor andere Geräte ihn erreichen.**",
    quickAnswerTop: {
      de: {
        question: "Ist der LitGPT-Server ab Werk geschützt?",
        answer: "Nein. Laut Deploy-Anleitung verlangt LitGPT standardmäßig keine Authentifizierung. Nach dem Quellcode von LitServe lauscht der Server auf allen Netzwerkschnittstellen, wenn kein Host gesetzt ist, und LitGPT setzt keinen.",
        bullets: [
          "Setzen Sie vor dem Start die Umgebungsvariable LIT_SERVER_API_KEY.",
          "Clients senden den Schlüssel dann im Header X-API-Key.",
          "Der Standardport ist 8000.",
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
        label: "Was ist LitGPT?",
        anchor: "what-is-litgpt",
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
            text: "LitGPT ist ein Kommandozeilen-Toolkit, das offene Modelle herunterlädt und mit dem Sie chatten, feinabstimmen, vortrainieren und bereitstellen.",
          },
          {
            type: "plain-terms",
            text: "Sie tippen Befehle wie litgpt finetune oder litgpt serve; ein Fenster zum Klicken gibt es nicht, die Arbeit macht Ihre GPU.",
          },
        ],
        items: [
          "Version: Das neueste GitHub-Release ist [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14) vom 10. November 2026, zugleich das letzte inhaltliche Update; eine Veraltet-Warnung gilt daher nicht.",
          "Modelle: Die README nennt mehr als 20 Modellfamilien, darunter Llama, Qwen, Phi und Gemma.",
          "Training: LoRA, QLoRA, Adapter und vollständiges Fine-Tuning sowie Vortraining.",
          "Preis: kostenlos, Apache-2.0-Lizenz. Cloud-GPUs von Lightning AI sind ein separater, kostenpflichtiger Dienst.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat LitGPT nicht ausgeführt. Geschwindigkeit, Speicherbedarf und Modellqualität werden hier nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von LitGPT",
        content: "**Zwei Dinge stellt der Schnellstart nicht nach vorn: Der Server ist standardmäßig offen, und der Paketindex hinkt GitHub hinterher.**",
        items: [
          "Server: Laut [Deploy-Anleitung](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md) ist standardmäßig keine Authentifizierung nötig. LitServe [schaltet eine Schlüsselprüfung ein](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py), wenn LIT_SERVER_API_KEY gesetzt ist.",
          "Versionsabstand: Am 25. Dezember 2026 bot [PyPI](https://pypi.org/project/litgpt/) die Version 0.5.13 vom 3. Juli 2026 an, nicht das GitHub-Release 0.5.14.",
          "Extra mitinstallieren: In 0.5.13 gehört das Paket requests nur zu litgpt[extra]; Release 0.5.14 macht es zur Pflichtabhängigkeit, weil die Kommandozeile es aufruft.",
          "Downloads: Die Gewichte kommen von Hugging Face; laut README brauchen manche Modelle ein Zugriffstoken.",
          "Alternativen: [LLaMA-Factory](/de/power-local-llm/llama-factory-review) für eine Weboberfläche, [Unsloth](/de/power-local-llm/unsloth-review) für einen Desktop-Weg.",
        ],
        note: "Gelesen am 25. Dezember 2026. Das Netzwerkverhalten stammt aus dem Quellcode, nicht aus einem Test.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "Was ist LitGPT?",
        content: [
          "**LitGPT bündelt von Grund auf geschriebene Implementierungen offener Sprachmodelle mit einer Kommandozeile für den ganzen Modell-Lebenszyklus.** Laut README gibt es keine Abstraktionsschichten, sodass sich jedes Modell direkt lesen und ändern lässt.",
          "Die Befehle decken Download, Chat, Fine-Tuning, Vortraining, Evaluierung und Bereitstellung ab. Eine Python-API lädt ein Modell in wenigen Zeilen. Der Anbieter nennt außerdem Multi-GPU- und TPU-Unterstützung, Modi mit reduzierter Präzision und 4- oder 8-Bit-Quantisierung.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**LitGPT wird mit pip auf dem eigenen Rechner installiert; einen Desktop-Installer gibt es nicht.**",
        ],
        columns: [
          "Option",
          "So geht es",
        ],
        rows: [
          {
            Option: "Installation",
            "So geht es": "`pip install 'litgpt[extra]'`",
          },
          {
            Option: "Quellcode",
            "So geht es": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            Option: "Website des Anbieters",
            "So geht es": "[lightning.ai](https://lightning.ai)",
          },
          {
            Option: "Datenschutz",
            "So geht es": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            Option: "Preis",
            "So geht es": "Kostenlos, Apache-2.0",
          },
        ],
        note: "Terminal und Python-Umgebung sind nötig. Die Datenschutzerklärung betrifft die Dienste von Lightning AI, nicht das Offline-Verhalten der Bibliothek.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Python 3.10 oder neuer ist Pflicht; der GPU-Speicherbedarf hängt von Modell und Aufgabe ab.**",
        ],
        columns: [
          "Punkt",
          "Laut Quellen",
        ],
        rows: [
          {
            Punkt: "Python",
            "Laut Quellen": "3.10 oder neuer",
          },
          {
            Punkt: "Betriebssystem",
            "Laut Quellen": "Projekttests laufen unter Linux, macOS und Windows",
          },
          {
            Punkt: "LoRA-Beispiel",
            "Laut Quellen": "StableLM 3B auf RTX 3090 (24 GB)",
          },
          {
            Punkt: "Gleiches Beispiel, 4 Bit",
            "Laut Quellen": "6,35 GB Trainingsspeicher (Projektangabe)",
          },
          {
            Punkt: "Speicherplatz",
            "Laut Quellen": "Hängt von den Gewichten ab",
          },
        ],
        note: "Die Speicherwerte stammen aus der [LoRA-Anleitung](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md) und gelten für deren Beispiellauf, nicht für jedes Modell.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen",
        columns: [
          "App",
          "Oberfläche",
          "Lizenz",
          "Unterschied",
        ],
        rows: [
          {
            App: "[LLaMA-Factory](/de/power-local-llm/llama-factory-review)",
            Oberfläche: "Web-UI und CLI",
            Lizenz: "Apache-2.0",
            Unterschied: "Training per Mausklick",
          },
          {
            App: "[Unsloth](/de/power-local-llm/unsloth-review)",
            Oberfläche: "Desktop, Web, Code",
            Lizenz: "Apache-2.0 / AGPL-3.0",
            Unterschied: "Bietet Installer",
          },
          {
            App: "[H2O LLM Studio](/de/power-local-llm/h2o-llm-studio-review)",
            Oberfläche: "Web-App",
            Lizenz: "Apache-2.0",
            Unterschied: "Laut Anleitung 128 GB RAM",
          },
        ],
        note: "LitGPT passt, wenn Sie den Modellcode selbst lesen und ändern wollen; prüfen Sie aktuelle Details auf den Projektseiten.",
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich ein Lightning-AI-Konto?",
            a: "Die Installations- und Schnellstartschritte der README verlangen keines. Cloud-GPUs verkauft Lightning AI separat.",
          },
          {
            q: "Kann ich ein feinabgestimmtes Modell in andere Tools übernehmen?",
            a: "Der Befehl litgpt convert_from_litgpt wandelt LitGPT-Gewichte in das Format von Hugging Face Transformers um.",
          },
          {
            q: "Hat LitGPT eine grafische Oberfläche?",
            a: "Die Quellen beschreiben nur Kommandozeile und Python-API.",
          },
          {
            q: "Wie beschränke ich den Server auf meinen Rechner?",
            a: "litgpt serve übergibt dem Server nur den Port; nutzen Sie daher eine Firewall-Regel oder setzen Sie den API-Schlüssel.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "LitGPT passt zu Entwicklern, die lesbaren Modellcode und eine Kommandozeile vom Download bis zur Bereitstellung wollen. Schwachpunkte sind der offene Server und ein PyPI-Stand hinter GitHub. Wer lieber klickt, beginnt mit LLaMA-Factory.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[LitGPT-Repository und README](https://github.com/Lightning-AI/litgpt)",
          "[Deploy-Anleitung](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[LoRA-Anleitung](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[Release v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[LitGPT auf PyPI](https://pypi.org/project/litgpt/)",
          "[Server-Quellcode von LitServe](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LLaMA-Factory Review](/de/power-local-llm/llama-factory-review) — Fine-Tuning mit Weboberfläche.",
          "[Unsloth Review](/de/power-local-llm/unsloth-review) — speichersparendes Fine-Tuning.",
          "[H2O LLM Studio Review](/de/power-local-llm/h2o-llm-studio-review) — Fine-Tuning ohne Code.",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT : exécuter et affiner des LLM ouverts en Python",
    seoTitle: "LitGPT : exécuter et affiner des LLM ouverts en Python",
    intro: "LitGPT est une boîte à outils de [Lightning AI](https://lightning.ai), sous licence Apache-2.0, pour exécuter, affiner et préentraîner des modèles de langage ouverts sur votre propre matériel. C'est une ligne de commande et une bibliothèque Python, pas une application de chat. Cet avis s'appuie sur le dépôt, l'index des paquets et le code source, lus le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé LitGPT.",
    metaDescription: "LitGPT est une boîte à outils Python gratuite pour exécuter et affiner des LLM ouverts sur votre machine, avec serveur intégré. Mémoire GPU incluse.",
    twitterDescription: "LitGPT est une boîte à outils Python gratuite pour exécuter et affiner des LLM ouverts sur votre machine, avec serveur intégré. Mémoire GPU incluse.",
    audience: "Développeurs qui veulent affiner ou servir des modèles ouverts sur leur GPU et connaître d'abord les prérequis et les réglages du serveur.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "avis litgpt",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "installer litgpt",
      "fine-tuning llm local",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT est une boîte à outils Python gratuite pour exécuter et affiner des LLM ouverts sur votre machine.** **Son serveur intégré ne demande aucune clé API par défaut : définissez-en une avant que d'autres appareils puissent l'atteindre.**",
    quickAnswerTop: {
      fr: {
        question: "Le serveur LitGPT est-il protégé par défaut ?",
        answer: "Non. Le tutoriel de déploiement indique que LitGPT n'exige pas d'authentification par défaut. D'après le code source de LitServe, le serveur écoute sur toutes les interfaces réseau si aucun hôte n'est fixé, et LitGPT n'en fixe pas.",
        bullets: [
          "Définissez la variable LIT_SERVER_API_KEY avant de lancer le serveur.",
          "Les clients envoient alors la clé dans l'en-tête X-API-Key.",
          "Le port par défaut est 8000.",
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
        label: "Qu'est-ce que LitGPT ?",
        anchor: "what-is-litgpt",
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
            text: "LitGPT est un outil en ligne de commande qui télécharge des modèles ouverts et permet de discuter avec eux, de les affiner, de les préentraîner et de les servir.",
          },
          {
            type: "plain-terms",
            text: "Vous tapez des commandes comme litgpt finetune ou litgpt serve ; il n'y a pas de fenêtre à cliquer et votre GPU fait le travail.",
          },
        ],
        items: [
          "Version : la dernière version publiée sur GitHub est la [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14) du 10 novembre 2026, aussi la dernière mise à jour de fond ; aucune alerte d'abandon ne s'applique.",
          "Modèles : le README cite plus de 20 familles, dont Llama, Qwen, Phi et Gemma.",
          "Entraînement : LoRA, QLoRA, Adapter, affinage complet et préentraînement.",
          "Prix : gratuit, licence Apache-2.0. Les GPU cloud de Lightning AI sont un service payant séparé.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas exécuté LitGPT. La vitesse, la mémoire utilisée et la qualité des modèles ne sont pas évaluées ici.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer LitGPT",
        content: "**Deux points que le démarrage rapide ne met pas en avant : le serveur est ouvert par défaut et l'index des paquets est en retard sur GitHub.**",
        items: [
          "Serveur : selon le [tutoriel de déploiement](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md), aucune authentification n'est requise par défaut. LitServe [active un contrôle de clé](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py) quand LIT_SERVER_API_KEY est définie.",
          "Écart de version : le 25 décembre 2026, [PyPI](https://pypi.org/project/litgpt/) proposait la 0.5.13 du 3 juillet 2026, et non la 0.5.14 publiée sur GitHub.",
          "Installez l'extra : en 0.5.13, le paquet requests fait seulement partie de litgpt[extra] ; la 0.5.14 en fait une dépendance de base parce que la ligne de commande l'appelle.",
          "Téléchargements : les poids viennent de Hugging Face et, selon le README, certains modèles exigent un jeton d'accès.",
          "Alternatives : [LLaMA-Factory](/fr/power-local-llm/llama-factory-review) pour une interface web, [Unsloth](/fr/power-local-llm/unsloth-review) pour une voie bureau.",
        ],
        note: "Lu le 25 décembre 2026. Le comportement réseau vient du code source, pas d'un test.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "Qu'est-ce que LitGPT ?",
        content: [
          "**LitGPT réunit des implémentations écrites de zéro de modèles ouverts et une seule ligne de commande pour tout leur cycle de vie.** Selon le README, le code n'a pas de couches d'abstraction : chaque modèle se lit et se modifie directement.",
          "Les commandes couvrent le téléchargement, le chat, l'affinage, le préentraînement, l'évaluation et la mise à disposition. Une API Python charge un modèle en quelques lignes. L'éditeur annonce aussi le multi-GPU, les TPU, la précision réduite et la quantification 4 ou 8 bits.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Obtenir LitGPT",
        content: [
          "**LitGPT s'installe avec pip sur votre machine ; il n'existe pas d'installeur de bureau.**",
        ],
        columns: [
          "Option",
          "Comment l'obtenir",
        ],
        rows: [
          {
            Option: "Installation",
            "Comment l'obtenir": "`pip install 'litgpt[extra]'`",
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            Option: "Site de l'éditeur",
            "Comment l'obtenir": "[lightning.ai](https://lightning.ai)",
          },
          {
            Option: "Confidentialité",
            "Comment l'obtenir": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit, Apache-2.0",
          },
        ],
        note: "Un terminal et un environnement Python sont nécessaires. La politique de confidentialité porte sur les services de Lightning AI, pas sur le fonctionnement hors ligne de la bibliothèque.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Python 3.10 ou plus récent est requis ; la mémoire GPU dépend du modèle et de la tâche.**",
        ],
        columns: [
          "Élément",
          "Selon les sources",
        ],
        rows: [
          {
            "Élément": "Python",
            "Selon les sources": "3.10 ou plus récent",
          },
          {
            "Élément": "Système",
            "Selon les sources": "Tests du projet sur Linux, macOS et Windows",
          },
          {
            "Élément": "Exemple LoRA",
            "Selon les sources": "StableLM 3B sur RTX 3090 (24 Go)",
          },
          {
            "Élément": "Même exemple, 4 bits",
            "Selon les sources": "6.35 Go en entraînement (chiffre du projet)",
          },
          {
            "Élément": "Disque",
            "Selon les sources": "Selon les poids du modèle",
          },
        ],
        note: "Ces chiffres viennent du [tutoriel LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md) et décrivent son propre exemple, pas tous les modèles.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Application",
          "Interface",
          "Licence",
          "Différence",
        ],
        rows: [
          {
            Application: "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)",
            Interface: "Web et CLI",
            Licence: "Apache-2.0",
            Différence: "Entraînement à la souris",
          },
          {
            Application: "[Unsloth](/fr/power-local-llm/unsloth-review)",
            Interface: "Bureau, web, code",
            Licence: "Apache-2.0 / AGPL-3.0",
            Différence: "Propose des installeurs",
          },
          {
            Application: "[H2O LLM Studio](/fr/power-local-llm/h2o-llm-studio-review)",
            Interface: "Application web",
            Licence: "Apache-2.0",
            Différence: "Guide : 128 Go de RAM",
          },
        ],
        note: "LitGPT convient si vous voulez lire et modifier le code des modèles ; vérifiez les détails actuels sur chaque projet.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un compte Lightning AI ?",
            a: "Les étapes d'installation et de démarrage du README n'en demandent pas. Les GPU cloud sont vendus à part.",
          },
          {
            q: "Puis-je réutiliser un modèle affiné ailleurs ?",
            a: "La commande litgpt convert_from_litgpt convertit les poids LitGPT au format Hugging Face Transformers.",
          },
          {
            q: "LitGPT a-t-il une interface graphique ?",
            a: "Les sources décrivent seulement une ligne de commande et une API Python.",
          },
          {
            q: "Comment limiter le serveur à mon ordinateur ?",
            a: "litgpt serve ne transmet que le port au serveur : utilisez une règle de pare-feu ou définissez la clé API.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "LitGPT convient aux développeurs qui veulent un code de modèle lisible et une seule ligne de commande, du téléchargement au service. Ses points faibles sont le serveur ouvert par défaut et un paquet PyPI en retard sur GitHub. Si vous préférez cliquer, commencez par LLaMA-Factory.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README de LitGPT](https://github.com/Lightning-AI/litgpt)",
          "[Tutoriel de déploiement](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[Tutoriel LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[Version v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[LitGPT sur PyPI](https://pypi.org/project/litgpt/)",
          "[Code source du serveur LitServe](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis LLaMA-Factory](/fr/power-local-llm/llama-factory-review) — affinage avec interface web.",
          "[Avis Unsloth](/fr/power-local-llm/unsloth-review) — affinage économe en mémoire.",
          "[Avis H2O LLM Studio](/fr/power-local-llm/h2o-llm-studio-review) — affinage sans code.",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT: ejecuta y ajusta LLM abiertos en Python",
    seoTitle: "LitGPT: ejecuta y ajusta LLM abiertos en Python",
    intro: "LitGPT es un conjunto de herramientas de [Lightning AI](https://lightning.ai), con licencia Apache-2.0, para ejecutar, ajustar y preentrenar modelos de lenguaje abiertos en tu propio hardware. Es una línea de comandos y una biblioteca de Python, no una app de chat. Esta reseña se basa en el repositorio, el índice de paquetes y el código fuente, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LitGPT.",
    metaDescription: "LitGPT es un kit de Python gratuito para ejecutar y ajustar LLM abiertos en tu equipo, con servidor integrado. Incluye memoria de GPU y alternativas.",
    twitterDescription: "LitGPT es un kit de Python gratuito para ejecutar y ajustar LLM abiertos en tu equipo, con servidor integrado. Incluye memoria de GPU y alternativas.",
    audience: "Desarrolladores que quieren ajustar o servir modelos abiertos en su GPU y necesitan conocer antes los requisitos y los valores por defecto del servidor.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "reseña litgpt",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "instalar litgpt",
      "fine-tuning de llm local",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT es un kit gratuito de Python para ejecutar y ajustar LLM abiertos en tu equipo.** **Su servidor integrado no pide clave de API por defecto: define una antes de que otros dispositivos puedan acceder.**",
    quickAnswerTop: {
      es: {
        question: "¿El servidor de LitGPT está protegido por defecto?",
        answer: "No. El tutorial de despliegue dice que LitGPT no exige autenticación por defecto. Según el código fuente de LitServe, el servidor escucha en todas las interfaces de red si no se fija un host, y LitGPT no lo fija.",
        bullets: [
          "Define la variable LIT_SERVER_API_KEY antes de iniciar el servidor.",
          "Los clientes envían entonces la clave en la cabecera X-API-Key.",
          "El puerto por defecto es el 8000.",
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
        label: "¿Qué es LitGPT?",
        anchor: "what-is-litgpt",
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
            text: "LitGPT es una herramienta de línea de comandos que descarga modelos abiertos y permite conversar con ellos, ajustarlos, preentrenarlos y servirlos.",
          },
          {
            type: "plain-terms",
            text: "Escribes comandos como litgpt finetune o litgpt serve; no hay ventana donde hacer clic y tu GPU hace el trabajo.",
          },
        ],
        items: [
          "Versión: la publicación más reciente en GitHub es la [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14), del 10 de noviembre de 2026, que también es la última actualización de fondo; no corresponde aviso de proyecto abandonado.",
          "Modelos: el README enumera más de 20 familias, entre ellas Llama, Qwen, Phi y Gemma.",
          "Entrenamiento: LoRA, QLoRA, Adapter, ajuste completo y preentrenamiento.",
          "Precio: gratis, licencia Apache-2.0. Las GPU en la nube de Lightning AI son un servicio de pago aparte.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha ejecutado LitGPT. Aquí no se evalúan la velocidad, la memoria ni la calidad de los modelos.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar LitGPT",
        content: "**Dos cosas que la guía rápida no pone primero: el servidor está abierto por defecto y el índice de paquetes va por detrás de GitHub.**",
        items: [
          "Servidor: el [tutorial de despliegue](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md) indica que no se requiere autenticación por defecto. LitServe [activa la comprobación de clave](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py) cuando existe LIT_SERVER_API_KEY.",
          "Diferencia de versión: el 25 de diciembre de 2026, [PyPI](https://pypi.org/project/litgpt/) ofrecía la 0.5.13, subida el 3 de julio de 2026, y no la 0.5.14 de GitHub.",
          "Instala el extra: en la 0.5.13 el paquete requests solo forma parte de litgpt[extra]; la 0.5.14 lo convierte en dependencia básica porque la línea de comandos lo usa.",
          "Descargas: los pesos vienen de Hugging Face y, según el README, algunos modelos requieren un token de acceso.",
          "Alternativas: [LLaMA-Factory](/es/power-local-llm/llama-factory-review) si quieres interfaz web, [Unsloth](/es/power-local-llm/unsloth-review) si prefieres escritorio.",
        ],
        note: "Consultado el 25 de diciembre de 2026. El comportamiento de red procede del código fuente, no de una prueba.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "¿Qué es LitGPT?",
        content: [
          "**LitGPT reúne implementaciones escritas desde cero de modelos abiertos con una sola línea de comandos para todo su ciclo de vida.** Según el README, el código no tiene capas de abstracción, así que cada modelo se puede leer y modificar directamente.",
          "Los comandos cubren descarga, chat, ajuste, preentrenamiento, evaluación y servicio. Una API de Python carga un modelo en pocas líneas. El proyecto también declara soporte multi-GPU y TPU, precisión reducida y cuantización de 4 u 8 bits.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**LitGPT se instala con pip en tu equipo; no hay instalador de escritorio.**",
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo",
        ],
        rows: [
          {
            Opción: "Instalación",
            "Cómo conseguirlo": "`pip install 'litgpt[extra]'`",
          },
          {
            Opción: "Código fuente",
            "Cómo conseguirlo": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            Opción: "Sitio del desarrollador",
            "Cómo conseguirlo": "[lightning.ai](https://lightning.ai)",
          },
          {
            Opción: "Privacidad",
            "Cómo conseguirlo": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            Opción: "Precio",
            "Cómo conseguirlo": "Gratis, Apache-2.0",
          },
        ],
        note: "Hacen falta una terminal y un entorno de Python. La política de privacidad cubre los servicios de Lightning AI, no el funcionamiento sin conexión de la biblioteca.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Se requiere Python 3.10 o posterior; la memoria de GPU depende del modelo y de la tarea.**",
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes",
        ],
        rows: [
          {
            Elemento: "Python",
            "Qué dicen las fuentes": "3.10 o posterior",
          },
          {
            Elemento: "Sistema",
            "Qué dicen las fuentes": "Pruebas del proyecto en Linux, macOS y Windows",
          },
          {
            Elemento: "Ejemplo LoRA",
            "Qué dicen las fuentes": "StableLM 3B en una RTX 3090 (24 GB)",
          },
          {
            Elemento: "Mismo ejemplo, 4 bits",
            "Qué dicen las fuentes": "6.35 GB al entrenar (cifra del proyecto)",
          },
          {
            Elemento: "Disco",
            "Qué dicen las fuentes": "Según los pesos del modelo",
          },
        ],
        note: "Las cifras de memoria salen del [tutorial de LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md) y describen su propio ejemplo, no todos los modelos.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Interfaz",
          "Licencia",
          "Diferencia",
        ],
        rows: [
          {
            App: "[LLaMA-Factory](/es/power-local-llm/llama-factory-review)",
            Interfaz: "Web y CLI",
            Licencia: "Apache-2.0",
            Diferencia: "Entrenamiento con clics",
          },
          {
            App: "[Unsloth](/es/power-local-llm/unsloth-review)",
            Interfaz: "Escritorio, web y código",
            Licencia: "Apache-2.0 / AGPL-3.0",
            Diferencia: "Ofrece instaladores",
          },
          {
            App: "[H2O LLM Studio](/es/power-local-llm/h2o-llm-studio-review)",
            Interfaz: "App web",
            Licencia: "Apache-2.0",
            Diferencia: "La guía pide 128 GB de RAM",
          },
        ],
        note: "Elige LitGPT si quieres leer y cambiar el código del modelo; comprueba los datos actuales en cada proyecto.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una cuenta de Lightning AI?",
            a: "Los pasos de instalación y guía rápida del README no la piden. Las GPU en la nube se venden aparte.",
          },
          {
            q: "¿Puedo llevar un modelo ajustado a otras herramientas?",
            a: "El comando litgpt convert_from_litgpt convierte los pesos de LitGPT al formato de Hugging Face Transformers.",
          },
          {
            q: "¿LitGPT tiene interfaz gráfica?",
            a: "Las fuentes solo describen la línea de comandos y la API de Python.",
          },
          {
            q: "¿Cómo limito el servidor a mi equipo?",
            a: "litgpt serve solo pasa el puerto al servidor, así que usa una regla de cortafuegos o define la clave de API.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "LitGPT encaja con desarrolladores que quieren un código de modelo legible y una sola línea de comandos desde la descarga hasta el servicio. Sus puntos débiles son el servidor abierto por defecto y un paquete de PyPI por detrás de GitHub. Si prefieres hacer clic, empieza por LLaMA-Factory.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README de LitGPT](https://github.com/Lightning-AI/litgpt)",
          "[Tutorial de despliegue](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[Tutorial de LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[Versión v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[LitGPT en PyPI](https://pypi.org/project/litgpt/)",
          "[Código del servidor LitServe](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de LLaMA-Factory](/es/power-local-llm/llama-factory-review) — ajuste con interfaz web.",
          "[Reseña de Unsloth](/es/power-local-llm/unsloth-review) — ajuste con poca memoria.",
          "[Reseña de H2O LLM Studio](/es/power-local-llm/h2o-llm-studio-review) — ajuste sin código.",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT: execute e ajuste LLMs abertos em Python",
    seoTitle: "LitGPT: execute e ajuste LLMs abertos em Python",
    intro: "LitGPT é um kit de ferramentas da [Lightning AI](https://lightning.ai), sob licença Apache-2.0, para rodar, ajustar e pré-treinar modelos de linguagem abertos no seu próprio hardware. É uma linha de comando e uma biblioteca Python, não um app de chat. Esta análise usa o repositório, o índice de pacotes e o código-fonte, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LitGPT.",
    metaDescription: "Análise do LitGPT: execute e ajuste LLMs abertos em Python por padrão. Veja também o que o pip instala, quanta memória de GPU usar e as alternativas.",
    twitterDescription: "LitGPT é um kit de ferramentas Python gratuito para executar e ajustar LLMs abertos na sua máquina, com servidor integrado. Traz memória de GPU e alternativas.",
    audience: "Desenvolvedores que querem ajustar ou servir modelos abertos na própria GPU e precisam conhecer antes os requisitos e os padrões do servidor.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "análise litgpt",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "instalar litgpt",
      "fine-tuning de llm local",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**O LitGPT é um kit Python gratuito para rodar e ajustar LLMs abertos no seu computador.** **O servidor embutido não pede chave de API por padrão: defina uma antes que outros aparelhos consigam acessá-lo.**",
    quickAnswerTop: {
      pt: {
        question: "O servidor do LitGPT é protegido por padrão?",
        answer: "Não. O tutorial de implantação diz que o LitGPT não exige autenticação por padrão. Pelo código-fonte do LitServe, o servidor escuta em todas as interfaces de rede quando nenhum host é definido, e o LitGPT não define.",
        bullets: [
          "Defina a variável LIT_SERVER_API_KEY antes de iniciar o servidor.",
          "Os clientes então enviam a chave no cabeçalho X-API-Key.",
          "A porta padrão é a 8000.",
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
        label: "O que é o LitGPT?",
        anchor: "what-is-litgpt",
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
            text: "O LitGPT é uma ferramenta de linha de comando que baixa modelos abertos e permite conversar com eles, ajustá-los, pré-treiná-los e servi-los.",
          },
          {
            type: "plain-terms",
            text: "Você digita comandos como litgpt finetune ou litgpt serve; não há janela para clicar, e a sua GPU faz o trabalho.",
          },
        ],
        items: [
          "Versão: o lançamento mais novo no GitHub é a [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14), de 10 de novembro de 2026, que também é a última atualização relevante; não se aplica aviso de projeto parado.",
          "Modelos: o README lista mais de 20 famílias, entre elas Llama, Qwen, Phi e Gemma.",
          "Treinamento: LoRA, QLoRA, Adapter, ajuste completo e pré-treinamento.",
          "Preço: grátis, licença Apache-2.0. As GPUs na nuvem da Lightning AI são um serviço pago à parte.",
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não executou o LitGPT. Velocidade, uso de memória e qualidade dos modelos não são avaliados aqui.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o LitGPT",
        content: "**Duas coisas que o guia rápido não mostra primeiro: o servidor fica aberto por padrão e o índice de pacotes está atrás do GitHub.**",
        items: [
          "Servidor: o [tutorial de implantação](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md) diz que nenhuma autenticação é exigida por padrão. O LitServe [ativa a verificação de chave](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py) quando LIT_SERVER_API_KEY está definida.",
          "Diferença de versão: em 25 de dezembro de 2026, o [PyPI](https://pypi.org/project/litgpt/) oferecia a 0.5.13, enviada em 3 de julho de 2026, e não a 0.5.14 do GitHub.",
          "Instale o extra: na 0.5.13 o pacote requests faz parte apenas de litgpt[extra]; a 0.5.14 o torna dependência básica porque a linha de comando o usa.",
          "Downloads: os pesos vêm do Hugging Face e, segundo o README, alguns modelos exigem um token de acesso.",
          "Alternativas: [LLaMA-Factory](/pt/power-local-llm/llama-factory-review) para uma interface web, [Unsloth](/pt/power-local-llm/unsloth-review) para um caminho de desktop.",
        ],
        note: "Lido em 25 de dezembro de 2026. O comportamento de rede vem do código-fonte, não de um teste.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "O que é o LitGPT?",
        content: [
          "**O LitGPT reúne implementações escritas do zero de modelos abertos com uma única linha de comando para todo o ciclo de vida deles.** Segundo o README, o código não tem camadas de abstração, então cada modelo pode ser lido e alterado diretamente.",
          "Os comandos cobrem download, chat, ajuste, pré-treinamento, avaliação e serviço. Uma API Python carrega um modelo em poucas linhas. O projeto também declara suporte a várias GPUs e TPUs, precisão reduzida e quantização de 4 ou 8 bits.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O LitGPT é instalado com pip no seu computador; não há instalador de desktop.**",
        ],
        columns: [
          "Opção",
          "Como obter",
        ],
        rows: [
          {
            Opção: "Instalação",
            "Como obter": "`pip install 'litgpt[extra]'`",
          },
          {
            Opção: "Código-fonte",
            "Como obter": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            Opção: "Site do desenvolvedor",
            "Como obter": "[lightning.ai](https://lightning.ai)",
          },
          {
            Opção: "Privacidade",
            "Como obter": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            Opção: "Preço",
            "Como obter": "Grátis, Apache-2.0",
          },
        ],
        note: "É preciso ter um terminal e um ambiente Python. A política de privacidade trata dos serviços da Lightning AI, não do funcionamento offline da biblioteca.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**É necessário Python 3.10 ou mais novo; a memória de GPU depende do modelo e da tarefa.**",
        ],
        columns: [
          "Item",
          "O que dizem as fontes",
        ],
        rows: [
          {
            Item: "Python",
            "O que dizem as fontes": "3.10 ou mais novo",
          },
          {
            Item: "Sistema",
            "O que dizem as fontes": "Testes do projeto em Linux, macOS e Windows",
          },
          {
            Item: "Exemplo LoRA",
            "O que dizem as fontes": "StableLM 3B em uma RTX 3090 (24 GB)",
          },
          {
            Item: "Mesmo exemplo, 4 bits",
            "O que dizem as fontes": "6.35 GB no treino (número do projeto)",
          },
          {
            Item: "Disco",
            "O que dizem as fontes": "Depende dos pesos do modelo",
          },
        ],
        note: "Os números de memória vêm do [tutorial de LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md) e descrevem o exemplo dele, não todos os modelos.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Interface",
          "Licença",
          "Diferença",
        ],
        rows: [
          {
            App: "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)",
            Interface: "Web e CLI",
            Licença: "Apache-2.0",
            Diferença: "Treino com cliques",
          },
          {
            App: "[Unsloth](/pt/power-local-llm/unsloth-review)",
            Interface: "Desktop, web e código",
            Licença: "Apache-2.0 / AGPL-3.0",
            Diferença: "Oferece instaladores",
          },
          {
            App: "[H2O LLM Studio](/pt/power-local-llm/h2o-llm-studio-review)",
            Interface: "App web",
            Licença: "Apache-2.0",
            Diferença: "Guia pede 128 GB de RAM",
          },
        ],
        note: "Escolha o LitGPT se quiser ler e mudar o código do modelo; confira os detalhes atuais em cada projeto.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de uma conta na Lightning AI?",
            a: "Os passos de instalação e guia rápido do README não pedem uma. As GPUs na nuvem são vendidas à parte.",
          },
          {
            q: "Posso levar um modelo ajustado para outras ferramentas?",
            a: "O comando litgpt convert_from_litgpt converte os pesos do LitGPT para o formato Hugging Face Transformers.",
          },
          {
            q: "O LitGPT tem interface gráfica?",
            a: "As fontes descrevem apenas a linha de comando e a API Python.",
          },
          {
            q: "Como limitar o servidor ao meu computador?",
            a: "O litgpt serve passa apenas a porta ao servidor, então use uma regra de firewall ou defina a chave de API.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O LitGPT serve a desenvolvedores que querem um código de modelo legível e uma só linha de comando do download ao serviço. Os pontos fracos são o servidor aberto por padrão e um pacote no PyPI atrás do GitHub. Se você prefere clicar, comece pelo LLaMA-Factory.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README do LitGPT](https://github.com/Lightning-AI/litgpt)",
          "[Tutorial de implantação](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[Tutorial de LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[Lançamento v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[LitGPT no PyPI](https://pypi.org/project/litgpt/)",
          "[Código do servidor LitServe](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do LLaMA-Factory](/pt/power-local-llm/llama-factory-review) — ajuste com interface web.",
          "[Análise do Unsloth](/pt/power-local-llm/unsloth-review) — ajuste com pouca memória.",
          "[Análise do H2O LLM Studio](/pt/power-local-llm/h2o-llm-studio-review) — ajuste sem código.",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT：オープンLLMをPythonで実行・微調整",
    seoTitle: "LitGPT：オープンLLMをPythonで実行・微調整",
    intro: "LitGPTは[Lightning AI](https://lightning.ai)がApache-2.0で公開するツールキットで、公開されている言語モデルを手元のハードウェアで実行、ファインチューニング、事前学習できます。チャットアプリではなく、コマンドラインとPythonライブラリです。本レビューは2026年12月25日に読んだリポジトリ、パッケージ索引、ソースコードに基づきます。PromptQuorumはLitGPTをインストールもテストもしていません。",
    metaDescription: "LitGPTは自分のPCでオープンなLLMを実行・微調整できる無料のPythonツールキットで、サーバーも内蔵しています。GPUメモリの目安や代替も紹介します。",
    twitterDescription: "LitGPTは自分のPCでオープンなLLMを実行・微調整できる無料のPythonツールキットで、サーバーも内蔵しています。GPUメモリの目安や代替も紹介します。",
    audience: "公開モデルを自分のGPUで調整・配信したい開発者で、事前に要件とサーバーの初期設定を知りたい方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "litgpt レビュー",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "litgpt インストール",
      "ローカルLLM ファインチューニング",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPTは、公開LLMを自分のマシンで実行・調整できる無料のPythonツールキットです。** **内蔵サーバーは初期状態でAPIキーを求めないため、他の端末から届くようにする前にキーを設定してください。**",
    quickAnswerTop: {
      ja: {
        question: "LitGPTのサーバーは初期状態で保護されていますか?",
        answer: "いいえ。デプロイ用チュートリアルには、LitGPTは初期状態で認証を必要としないと書かれています。LitServeのソースコードによると、ホストを指定しない場合はすべてのネットワークインターフェースで待ち受けますが、LitGPTはホストを指定していません。",
        bullets: [
          "起動前に環境変数LIT_SERVER_API_KEYを設定します。",
          "クライアントはX-API-Keyヘッダーでキーを送ります。",
          "初期ポートは8000です。",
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
        label: "LitGPTとは?",
        anchor: "what-is-litgpt",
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
            text: "LitGPTは、公開モデルをダウンロードして対話、ファインチューニング、事前学習、配信まで行うコマンドラインツールです。",
          },
          {
            type: "plain-terms",
            text: "litgpt finetuneやlitgpt serveといったコマンドを入力して使います。クリックする画面はなく、処理は手元のGPUが行います。",
          },
        ],
        items: [
          "バージョン:GitHubの最新リリースは2026年11月10日公開の[v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)で、これが直近の実質的な更新です。開発停滞の警告は該当しません。",
          "対応モデル:READMEにはLlama、Qwen、Phi、Gemmaなど20以上の系列が挙げられています。",
          "学習方法:LoRA、QLoRA、Adapter、全層ファインチューニング、事前学習。",
          "価格:無料、Apache-2.0ライセンス。Lightning AIのクラウドGPUは別の有料サービスです。",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはLitGPTを実行していません。速度、メモリ使用量、モデルの品質は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "LitGPTをインストールする前に",
        content: "**クイックスタートで前面に出ない点が2つあります。サーバーが初期状態で開いていること、パッケージ索引がGitHubより遅れていることです。**",
        items: [
          "サーバー:[デプロイ用チュートリアル](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)によると、初期状態では認証が不要です。LIT_SERVER_API_KEYを設定するとLitServeが[キー確認を有効](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)にします。",
          "版の差:2026年12月25日時点で[PyPI](https://pypi.org/project/litgpt/)にあるのは2026年7月3日登録の0.5.13で、GitHubの0.5.14ではありません。",
          "extra付きで入れる:0.5.13ではrequestsパッケージがlitgpt[extra]にしか含まれません。0.5.14はコマンドラインが使うため必須依存にしました。",
          "ダウンロード:重みはHugging Faceから取得します。READMEによると一部のモデルはアクセストークンが必要です。",
          "代替:Web画面なら[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)、デスクトップ利用なら[Unsloth](/ja/power-local-llm/unsloth-review)。",
        ],
        note: "2026年12月25日に確認。ネットワークの挙動はソースコードから読み取ったもので、実機テストではありません。",
      },
      overview: {
        id: "what-is-litgpt",
        title: "LitGPTとは?",
        content: [
          "**LitGPTは、公開言語モデルをゼロから書き直した実装と、モデルの一連の作業を扱うコマンドラインをまとめたものです。** READMEによると抽象化レイヤーがないため、各モデルのコードを直接読んで変更できます。",
          "コマンドはダウンロード、対話、ファインチューニング、事前学習、評価、配信に対応します。Python APIなら数行でモデルを読み込めます。複数GPUやTPU、低精度モード、4ビット・8ビット量子化にも対応するとされています。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**LitGPTはpipで手元のマシンにインストールします。デスクトップ用インストーラーはありません。**",
        ],
        columns: [
          "項目",
          "入手方法",
        ],
        rows: [
          {
            "項目": "インストール",
            "入手方法": "`pip install 'litgpt[extra]'`",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            "項目": "開発元サイト",
            "入手方法": "[lightning.ai](https://lightning.ai)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            "項目": "価格",
            "入手方法": "無料(Apache-2.0)",
          },
        ],
        note: "ターミナルとPython環境が必要です。プライバシーポリシーはLightning AIのサービスが対象で、ライブラリのオフライン動作を扱うものではありません。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**Python 3.10以降が必要です。必要なGPUメモリはモデルと作業内容で変わります。**",
        ],
        columns: [
          "項目",
          "情報源の記載",
        ],
        rows: [
          {
            "項目": "Python",
            "情報源の記載": "3.10以降",
          },
          {
            "項目": "OS",
            "情報源の記載": "プロジェクトのテストはLinux、macOS、Windows",
          },
          {
            "項目": "LoRAの例",
            "情報源の記載": "RTX 3090(24 GB)でStableLM 3B",
          },
          {
            "項目": "同じ例の4ビット",
            "情報源の記載": "学習時6.35 GB(プロジェクト公表値)",
          },
          {
            "項目": "ディスク",
            "情報源の記載": "モデルの重みによる",
          },
        ],
        note: "メモリの数値は[LoRAチュートリアル](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)の実行例のもので、すべてのモデルに当てはまるわけではありません。",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツール",
        columns: [
          "アプリ",
          "操作方法",
          "ライセンス",
          "違い",
        ],
        rows: [
          {
            "アプリ": "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)",
            "操作方法": "Web画面とCLI",
            "ライセンス": "Apache-2.0",
            "違い": "クリックで学習",
          },
          {
            "アプリ": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "操作方法": "デスクトップ、Web、コード",
            "ライセンス": "Apache-2.0 / AGPL-3.0",
            "違い": "インストーラーあり",
          },
          {
            "アプリ": "[H2O LLM Studio](/ja/power-local-llm/h2o-llm-studio-review)",
            "操作方法": "Webアプリ",
            "ライセンス": "Apache-2.0",
            "違い": "ガイドはRAM 128 GBを要求",
          },
        ],
        note: "モデルのコードを読んで変えたい場合はLitGPTが向きます。最新の情報は各プロジェクトで確認してください。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Lightning AIのアカウントは必要ですか?",
            a: "READMEのインストールとクイックスタートの手順では求められていません。クラウドGPUは別売りです。",
          },
          {
            q: "調整したモデルを他のツールで使えますか?",
            a: "litgpt convert_from_litgptコマンドで、重みをHugging Face Transformers形式に変換できます。",
          },
          {
            q: "グラフィカルな画面はありますか?",
            a: "情報源に記載があるのはコマンドラインとPython APIだけです。",
          },
          {
            q: "サーバーを自分のPCだけに限定するには?",
            a: "litgpt serveがサーバーに渡すのはポート番号だけなので、ファイアウォール設定かAPIキーを使ってください。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "LitGPTは、読みやすいモデルコードと、ダウンロードから配信まで一貫したコマンドラインを求める開発者向けです。弱点は初期状態で開いたサーバーと、GitHubに遅れるPyPI版です。クリック操作を好む場合はLLaMA-Factoryから始めるとよいでしょう。",
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[LitGPTのリポジトリとREADME](https://github.com/Lightning-AI/litgpt)",
          "[デプロイ用チュートリアル](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[LoRAチュートリアル](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[リリースv0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[PyPIのLitGPT](https://pypi.org/project/litgpt/)",
          "[LitServeのサーバーコード](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LLaMA-Factoryレビュー](/ja/power-local-llm/llama-factory-review) — Web画面でファインチューニング。",
          "[Unslothレビュー](/ja/power-local-llm/unsloth-review) — 省メモリの調整。",
          "[H2O LLM Studioレビュー](/ja/power-local-llm/h2o-llm-studio-review) — コードなしの調整。",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT：用 Python 运行和微调开源 LLM",
    seoTitle: "LitGPT：用 Python 运行和微调开源 LLM",
    intro: "LitGPT是[Lightning AI](https://lightning.ai)以Apache-2.0许可发布的工具包,用于在自己的硬件上运行、微调和预训练开放语言模型。它是命令行工具和Python库,不是聊天应用。本文依据2026年12月25日读取的代码仓库、软件包索引和源代码;PromptQuorum未安装或测试过LitGPT。",
    metaDescription: "LitGPT：用 Python 运行和微调开源 LLM。另外说明pip实际安装的版本、微调示例所需的GPU显存、安装前应注意的事项以及其他可选工具,供你在动手部署之前参考。",
    twitterDescription: "LitGPT 是免费的 Python 工具包，可在你的电脑上运行和微调开源 LLM，内置服务器。文中也介绍 GPU 显存数据和替代方案。",
    audience: "想在自己的GPU上微调或部署开放模型、并希望先了解要求和服务器默认设置的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "litgpt 评测",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "litgpt 安装",
      "本地大模型微调",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT是一个免费的Python工具包,用于在本机运行和微调开放大模型。** **内置服务器默认不要求API密钥,请在其他设备可以访问之前设置密钥。**",
    quickAnswerTop: {
      zh: {
        question: "LitGPT服务器默认受保护吗?",
        answer: "没有。部署教程写明LitGPT默认不要求身份验证。根据LitServe源代码,未指定主机时服务器监听所有网络接口,而LitGPT没有指定主机。",
        bullets: [
          "启动服务器前设置环境变量LIT_SERVER_API_KEY。",
          "客户端随后在X-API-Key请求头中发送密钥。",
          "默认端口为8000。",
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
        label: "什么是LitGPT?",
        anchor: "what-is-litgpt",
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
            text: "LitGPT是一个命令行工具包,可下载开放模型,并进行对话、微调、预训练和部署。",
          },
          {
            type: "plain-terms",
            text: "你输入litgpt finetune或litgpt serve之类的命令即可使用;没有可点击的窗口,计算由你的GPU完成。",
          },
        ],
        items: [
          "版本:GitHub最新发布为2026年11月10日的[v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14),这也是最近一次实质性更新,因此不适用停滞警告。",
          "模型:README列出20多个模型系列,包括Llama、Qwen、Phi和Gemma。",
          "训练:LoRA、QLoRA、Adapter、全量微调以及预训练。",
          "价格:免费,Apache-2.0许可。Lightning AI的云GPU是单独的付费服务。",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum没有运行过LitGPT,本文不评价速度、显存占用和模型质量。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装LitGPT之前",
        content: "**快速入门没有优先说明两点:服务器默认开放,软件包索引落后于GitHub。**",
        items: [
          "服务器:[部署教程](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)写明默认不需要身份验证。设置LIT_SERVER_API_KEY后,LitServe会[启用密钥校验](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)。",
          "版本差距:截至2026年12月25日,[PyPI](https://pypi.org/project/litgpt/)提供的是2026年7月3日上传的0.5.13,而不是GitHub上的0.5.14。",
          "请安装extra:0.5.13中requests包只包含在litgpt[extra]里;0.5.14因命令行需要而将它设为核心依赖。",
          "下载:模型权重来自Hugging Face,README指出部分模型需要访问令牌。",
          "替代方案:需要网页界面可看[LLaMA-Factory](/zh/power-local-llm/llama-factory-review),偏好桌面方式可看[Unsloth](/zh/power-local-llm/unsloth-review)。",
        ],
        note: "读取于2026年12月25日。网络行为依据源代码,并非实测。",
      },
      overview: {
        id: "what-is-litgpt",
        title: "什么是LitGPT?",
        content: [
          "**LitGPT收录了从零编写的开放语言模型实现,并用同一套命令行覆盖模型的整个生命周期。** 据README介绍,代码没有抽象层,每个模型都可以直接阅读和修改。",
          "命令涵盖下载、对话、微调、预训练、评估和部署。Python API几行代码即可加载模型。项目还声明支持多GPU与TPU、低精度模式以及4位或8位量化。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**LitGPT通过pip安装在本机,没有桌面安装程序。**",
        ],
        columns: [
          "项目",
          "获取方式",
        ],
        rows: [
          {
            "项目": "安装",
            "获取方式": "`pip install 'litgpt[extra]'`",
          },
          {
            "项目": "源代码",
            "获取方式": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            "项目": "开发方网站",
            "获取方式": "[lightning.ai](https://lightning.ai)",
          },
          {
            "项目": "隐私政策",
            "获取方式": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            "项目": "价格",
            "获取方式": "免费(Apache-2.0)",
          },
        ],
        note: "需要终端和Python环境。该隐私政策针对Lightning AI的服务,并不说明此库的离线行为。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**需要Python 3.10或更高版本;所需显存取决于模型和任务。**",
        ],
        columns: [
          "项目",
          "资料说明",
        ],
        rows: [
          {
            "项目": "Python",
            "资料说明": "3.10或更高",
          },
          {
            "项目": "操作系统",
            "资料说明": "项目测试覆盖Linux、macOS和Windows",
          },
          {
            "项目": "LoRA示例",
            "资料说明": "RTX 3090(24 GB)运行StableLM 3B",
          },
          {
            "项目": "同一示例4位",
            "资料说明": "训练显存6.35 GB(项目数据)",
          },
          {
            "项目": "磁盘",
            "资料说明": "取决于模型权重",
          },
        ],
        note: "显存数据来自[LoRA教程](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)中的示例运行,并不适用于所有模型。",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代工具",
        columns: [
          "应用",
          "界面",
          "许可",
          "区别",
        ],
        rows: [
          {
            "应用": "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)",
            "界面": "网页和命令行",
            "许可": "Apache-2.0",
            "区别": "点击即可训练",
          },
          {
            "应用": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "界面": "桌面、网页和代码",
            "许可": "Apache-2.0 / AGPL-3.0",
            "区别": "提供安装程序",
          },
          {
            "应用": "[H2O LLM Studio](/zh/power-local-llm/h2o-llm-studio-review)",
            "界面": "网页应用",
            "许可": "Apache-2.0",
            "区别": "指南要求128 GB内存",
          },
        ],
        note: "如果想阅读并修改模型代码,可选LitGPT;最新信息请查看各项目页面。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要Lightning AI账号吗?",
            a: "README的安装和快速入门步骤没有要求账号。云GPU另行销售。",
          },
          {
            q: "微调后的模型能用于其他工具吗?",
            a: "可用litgpt convert_from_litgpt命令把权重转换为Hugging Face Transformers格式。",
          },
          {
            q: "LitGPT有图形界面吗?",
            a: "资料只描述了命令行和Python API。",
          },
          {
            q: "怎样让服务器只供本机使用?",
            a: "litgpt serve只把端口传给服务器,因此请使用防火墙规则或设置API密钥。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "LitGPT适合希望模型代码清晰、并用一套命令行完成从下载到部署的开发者。不足是服务器默认开放,以及PyPI版本落后于GitHub。如果更喜欢点击操作,建议从LLaMA-Factory开始。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[LitGPT代码仓库与README](https://github.com/Lightning-AI/litgpt)",
          "[部署教程](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[LoRA教程](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[v0.5.14发布页](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[PyPI上的LitGPT](https://pypi.org/project/litgpt/)",
          "[LitServe服务器源代码](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[LLaMA-Factory评测](/zh/power-local-llm/llama-factory-review) — 带网页界面的微调。",
          "[Unsloth评测](/zh/power-local-llm/unsloth-review) — 节省显存的微调。",
          "[H2O LLM Studio评测](/zh/power-local-llm/h2o-llm-studio-review) — 无代码微调。",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT: شغّل النماذج المفتوحة وعدّلها بـ Python",
    seoTitle: "LitGPT: شغّل النماذج المفتوحة وعدّلها بـ Python",
    intro: "LitGPT مجموعة أدوات من [Lightning AI](https://lightning.ai) برخصة Apache-2.0 لتشغيل النماذج اللغوية المفتوحة وضبطها وتدريبها المسبق على عتادك. إنها سطر أوامر ومكتبة Python وليست تطبيق دردشة. تستند هذه المراجعة إلى المستودع وفهرس الحزم والشيفرة المصدرية كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة LitGPT ولم تختبرها.",
    metaDescription: "LitGPT حزمة Python مجانية لتشغيل النماذج اللغوية المفتوحة وضبطها على جهازك، مع خادم مدمج. يتناول أرقام ذاكرة GPU والبدائل.",
    twitterDescription: "LitGPT حزمة Python مجانية لتشغيل النماذج اللغوية المفتوحة وضبطها على جهازك، مع خادم مدمج. يتناول أرقام ذاكرة GPU والبدائل.",
    audience: "المطورون الذين يريدون ضبط النماذج المفتوحة أو تقديمها على وحدة GPU لديهم ويحتاجون إلى معرفة المتطلبات وإعدادات الخادم أولًا.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "مراجعة litgpt",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "تثبيت litgpt",
      "ضبط نماذج اللغة محليًا",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT مجموعة أدوات Python مجانية لتشغيل نماذج LLM المفتوحة وضبطها على جهازك.** **خادمها المدمج لا يطلب مفتاح API افتراضيًا، لذا عيّن مفتاحًا قبل أن تتمكن أجهزة أخرى من الوصول إليه.**",
    quickAnswerTop: {
      ar: {
        question: "هل خادم LitGPT محمي افتراضيًا؟",
        answer: "لا. يذكر دليل النشر أن LitGPT لا يشترط المصادقة افتراضيًا. ووفق الشيفرة المصدرية لـ LitServe يستمع الخادم على جميع واجهات الشبكة ما لم يُحدَّد مضيف، وLitGPT لا يحدده.",
        bullets: [
          "عيّن متغير البيئة LIT_SERVER_API_KEY قبل تشغيل الخادم.",
          "يرسل العملاء المفتاح عندئذ في ترويسة X-API-Key.",
          "المنفذ الافتراضي هو 8000.",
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
        label: "ما هو LitGPT؟",
        anchor: "what-is-litgpt",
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
            text: "LitGPT أداة سطر أوامر تنزّل النماذج المفتوحة وتتيح محادثتها وضبطها وتدريبها المسبق وتقديمها.",
          },
          {
            type: "plain-terms",
            text: "تكتب أوامر مثل litgpt finetune أو litgpt serve؛ لا توجد نافذة للنقر، ووحدة GPU لديك هي التي تعمل.",
          },
        ],
        items: [
          "الإصدار: أحدث إصدار على GitHub هو [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14) بتاريخ ١٠ نوفمبر ٢٠٢٦، وهو أيضًا آخر تحديث جوهري، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: يسرد ملف README أكثر من 20 عائلة، منها Llama وQwen وPhi وGemma.",
          "التدريب: LoRA وQLoRA وAdapter والضبط الكامل والتدريب المسبق.",
          "السعر: مجاني برخصة Apache-2.0. وحدات GPU السحابية من Lightning AI خدمة مدفوعة منفصلة.",
        ],
        callouts: [
          {
            type: "note",
            text: "لم تشغّل PromptQuorum أداة LitGPT، ولا تقيّم هنا السرعة ولا استهلاك الذاكرة ولا جودة النماذج.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت LitGPT",
        content: "**أمران لا يضعهما دليل البدء السريع في المقدمة: الخادم مفتوح افتراضيًا، وفهرس الحزم متأخر عن GitHub.**",
        items: [
          "الخادم: يذكر [دليل النشر](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md) أن المصادقة غير مطلوبة افتراضيًا. و[يفعّل LitServe التحقق من المفتاح](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py) عند تعيين LIT_SERVER_API_KEY.",
          "فارق الإصدار: في ٢٥ ديسمبر ٢٠٢٦ كان [PyPI](https://pypi.org/project/litgpt/) يقدّم الإصدار 0.5.13 المرفوع في ٣ يوليو ٢٠٢٦، لا الإصدار 0.5.14 على GitHub.",
          "ثبّت الإضافة: في 0.5.13 لا تأتي حزمة requests إلا ضمن litgpt[extra]، وقد جعلها الإصدار 0.5.14 اعتمادية أساسية لأن سطر الأوامر يستدعيها.",
          "التنزيل: تأتي الأوزان من Hugging Face، ويذكر README أن بعض النماذج تحتاج إلى رمز وصول.",
          "البدائل: [LLaMA-Factory](/ar/power-local-llm/llama-factory-review) لواجهة ويب، و[Unsloth](/ar/power-local-llm/unsloth-review) لمسار سطح المكتب.",
        ],
        note: "قُرئت في 25 ديسمبر 2026. سلوك الشبكة مستخلص من الشيفرة المصدرية لا من اختبار.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "ما هو LitGPT؟",
        content: [
          "**يجمع LitGPT تطبيقات مكتوبة من الصفر لنماذج لغوية مفتوحة مع سطر أوامر واحد لدورة حياة النموذج كلها.** ووفق README لا توجد طبقات تجريد، فيمكن قراءة كل نموذج وتعديله مباشرة.",
          "تغطي الأوامر التنزيل والمحادثة والضبط والتدريب المسبق والتقييم والتقديم. وتحمّل واجهة Python البرمجية النموذج في أسطر قليلة. ويعلن المشروع كذلك دعم عدة وحدات GPU ووحدات TPU والدقة المخفضة والتكميم بأربع أو ثماني بتات.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُثبَّت LitGPT عبر pip على جهازك، ولا يوجد مثبّت لسطح المكتب.**",
        ],
        columns: [
          "الخيار",
          "طريقة الحصول",
        ],
        rows: [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول": "`pip install 'litgpt[extra]'`",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            "الخيار": "موقع المطوّر",
            "طريقة الحصول": "[lightning.ai](https://lightning.ai)",
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، Apache-2.0",
          },
        ],
        note: "يلزم طرفية وبيئة Python. وتخص سياسة الخصوصية خدمات Lightning AI لا سلوك المكتبة دون اتصال.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يلزم Python 3.10 أو أحدث، أما ذاكرة GPU فتتوقف على النموذج والمهمة.**",
        ],
        columns: [
          "البند",
          "ما تقوله المصادر",
        ],
        rows: [
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.10 أو أحدث",
          },
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "اختبارات المشروع على Linux وmacOS وWindows",
          },
          {
            "البند": "مثال LoRA",
            "ما تقوله المصادر": "StableLM 3B على RTX 3090 (24 GB)",
          },
          {
            "البند": "المثال نفسه بأربع بتات",
            "ما تقوله المصادر": "6.35 GB عند التدريب (رقم المشروع)",
          },
          {
            "البند": "القرص",
            "ما تقوله المصادر": "يتوقف على أوزان النموذج",
          },
        ],
        note: "أرقام الذاكرة من [دليل LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md) وتصف مثاله الخاص لا كل النماذج.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "الواجهة",
          "الرخصة",
          "الفرق",
        ],
        rows: [
          {
            "التطبيق": "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)",
            "الواجهة": "ويب وسطر أوامر",
            "الرخصة": "Apache-2.0",
            "الفرق": "تدريب بالنقر",
          },
          {
            "التطبيق": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "الواجهة": "سطح مكتب وويب وشيفرة",
            "الرخصة": "Apache-2.0 / AGPL-3.0",
            "الفرق": "يوفّر مثبّتات",
          },
          {
            "التطبيق": "[H2O LLM Studio](/ar/power-local-llm/h2o-llm-studio-review)",
            "الواجهة": "تطبيق ويب",
            "الرخصة": "Apache-2.0",
            "الفرق": "الدليل يطلب 128 GB RAM",
          },
        ],
        note: "اختر LitGPT إذا أردت قراءة شيفرة النموذج وتغييرها، وتحقق من التفاصيل الحالية في صفحة كل مشروع.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى حساب Lightning AI؟",
            a: "خطوات التثبيت والبدء السريع في README لا تطلبه. وحدات GPU السحابية تباع منفصلة.",
          },
          {
            q: "هل يمكنني نقل نموذج مضبوط إلى أدوات أخرى؟",
            a: "الأمر litgpt convert_from_litgpt يحوّل أوزان LitGPT إلى صيغة Hugging Face Transformers.",
          },
          {
            q: "هل لدى LitGPT واجهة رسومية؟",
            a: "تصف المصادر سطر الأوامر وواجهة Python البرمجية فقط.",
          },
          {
            q: "كيف أقصر الخادم على حاسوبي؟",
            a: "يمرر litgpt serve المنفذ فقط إلى الخادم، لذا استخدم قاعدة جدار ناري أو عيّن مفتاح API.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب LitGPT المطورين الذين يريدون شيفرة نماذج مقروءة وسطر أوامر واحدًا من التنزيل حتى التقديم. ونقاط ضعفه هي الخادم المفتوح افتراضيًا وإصدار PyPI المتأخر عن GitHub. وإن كنت تفضل النقر فابدأ بـ LLaMA-Factory.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع LitGPT وملف README](https://github.com/Lightning-AI/litgpt)",
          "[دليل النشر](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[دليل LoRA](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[الإصدار v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[LitGPT على PyPI](https://pypi.org/project/litgpt/)",
          "[شيفرة خادم LitServe](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LLaMA-Factory](/ar/power-local-llm/llama-factory-review) — ضبط بواجهة ويب.",
          "[مراجعة Unsloth](/ar/power-local-llm/unsloth-review) — ضبط موفّر للذاكرة.",
          "[مراجعة H2O LLM Studio](/ar/power-local-llm/h2o-llm-studio-review) — ضبط دون شيفرة.",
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
    theme: "Productivity & Knowledge Tools",
    title: "LitGPT: Python으로 오픈 LLM 실행·파인튜닝",
    seoTitle: "LitGPT: Python으로 오픈 LLM 실행·파인튜닝",
    intro: "LitGPT는 [Lightning AI](https://lightning.ai)가 Apache-2.0 라이선스로 배포하는 도구 모음으로, 공개 언어 모델을 사용자의 하드웨어에서 실행하고 파인튜닝하며 사전 학습할 수 있습니다. 채팅 앱이 아니라 명령줄 도구이자 Python 라이브러리입니다. 이 리뷰는 2026년 12월 25일에 읽은 저장소, 패키지 색인, 소스 코드를 바탕으로 합니다. PromptQuorum은 LitGPT를 설치하거나 시험하지 않았습니다.",
    metaDescription: "LitGPT는 내 컴퓨터에서 오픈 LLM을 실행하고 파인튜닝하는 무료 Python 툴킷으로 서버를 내장합니다. GPU 메모리 수치와 대안도 다룹니다.",
    twitterDescription: "LitGPT는 내 컴퓨터에서 오픈 LLM을 실행하고 파인튜닝하는 무료 Python 툴킷으로 서버를 내장합니다. GPU 메모리 수치와 대안도 다룹니다.",
    audience: "공개 모델을 자신의 GPU에서 파인튜닝하거나 서비스하려는 개발자로, 먼저 요구 사항과 서버 기본 설정을 알아야 하는 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LitGPT review",
    targetKeywords: [
      "litgpt 리뷰",
      "litgpt serve",
      "litgpt finetune",
      "lightning ai litgpt",
      "litgpt lora",
      "litgpt 설치",
      "로컬 LLM 파인튜닝",
    ],
    current_models_mentioned: [
      "Llama 3.2",
      "Phi-2",
    ],
    current_hardware_mentioned: [
      "RTX 3090",
    ],
    leadAnswerBlock: "**LitGPT는 공개 LLM을 내 컴퓨터에서 실행하고 파인튜닝하는 무료 Python 도구 모음입니다.** **내장 서버는 기본적으로 API 키를 요구하지 않으므로, 다른 기기가 접근할 수 있게 되기 전에 키를 설정하십시오.**",
    quickAnswerTop: {
      ko: {
        question: "LitGPT 서버는 기본적으로 보호됩니까?",
        answer: "아닙니다. 배포 안내서는 LitGPT가 기본적으로 인증을 요구하지 않는다고 설명합니다. LitServe 소스 코드에 따르면 호스트를 지정하지 않으면 서버가 모든 네트워크 인터페이스에서 대기하는데, LitGPT는 호스트를 지정하지 않습니다.",
        bullets: [
          "서버를 시작하기 전에 환경 변수 LIT_SERVER_API_KEY를 설정합니다.",
          "클라이언트는 X-API-Key 헤더로 키를 보냅니다.",
          "기본 포트는 8000입니다.",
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
        label: "LitGPT란?",
        anchor: "what-is-litgpt",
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
            text: "LitGPT는 공개 모델을 내려받아 대화, 파인튜닝, 사전 학습, 서비스까지 할 수 있는 명령줄 도구입니다.",
          },
          {
            type: "plain-terms",
            text: "litgpt finetune이나 litgpt serve 같은 명령을 입력해 사용합니다. 클릭하는 창은 없고 작업은 GPU가 처리합니다.",
          },
        ],
        items: [
          "버전: GitHub의 최신 릴리스는 2026년 11월 10일에 나온 [v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)이며, 이것이 마지막 실질적 업데이트이므로 방치 경고는 해당하지 않습니다.",
          "모델: README에는 Llama, Qwen, Phi, Gemma를 포함한 20개 이상의 모델 계열이 나옵니다.",
          "학습: LoRA, QLoRA, Adapter, 전체 파인튜닝과 사전 학습.",
          "가격: 무료, Apache-2.0 라이선스. Lightning AI의 클라우드 GPU는 별도의 유료 서비스입니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 LitGPT를 실행하지 않았습니다. 속도, 메모리 사용량, 모델 품질은 여기서 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "LitGPT 설치 전에",
        content: "**빠른 시작 안내가 앞세우지 않는 두 가지가 있습니다. 서버가 기본적으로 열려 있고, 패키지 색인이 GitHub보다 뒤처져 있습니다.**",
        items: [
          "서버: [배포 안내서](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)에 따르면 기본적으로 인증이 필요 없습니다. LIT_SERVER_API_KEY를 설정하면 LitServe가 [키 확인을 켭니다](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py).",
          "버전 차이: 2026년 12월 25일 기준 [PyPI](https://pypi.org/project/litgpt/)에는 2026년 7월 3일에 올라온 0.5.13이 있으며 GitHub의 0.5.14가 아닙니다.",
          "extra를 함께 설치: 0.5.13에서는 requests 패키지가 litgpt[extra]에만 들어 있고, 0.5.14는 명령줄에서 호출하기 때문에 필수 의존성으로 바꿨습니다.",
          "다운로드: 가중치는 Hugging Face에서 받으며, README에 따르면 일부 모델은 액세스 토큰이 필요합니다.",
          "대안: 웹 UI가 필요하면 [LLaMA-Factory](/ko/power-local-llm/llama-factory-review), 데스크톱 방식은 [Unsloth](/ko/power-local-llm/unsloth-review).",
        ],
        note: "2026년 12월 25일에 확인했습니다. 네트워크 동작은 시험이 아니라 소스 코드에서 읽은 것입니다.",
      },
      overview: {
        id: "what-is-litgpt",
        title: "LitGPT란?",
        content: [
          "**LitGPT는 처음부터 새로 작성한 공개 언어 모델 구현과, 모델의 전체 수명 주기를 다루는 하나의 명령줄을 묶은 도구입니다.** README에 따르면 추상화 계층이 없어 각 모델 코드를 직접 읽고 바꿀 수 있습니다.",
          "명령은 다운로드, 대화, 파인튜닝, 사전 학습, 평가, 서비스를 지원합니다. Python API로는 몇 줄이면 모델을 불러옵니다. 여러 GPU와 TPU, 저정밀도 모드, 4비트·8비트 양자화도 지원한다고 밝히고 있습니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**LitGPT는 pip로 내 컴퓨터에 설치하며 데스크톱 설치 프로그램은 없습니다.**",
        ],
        columns: [
          "항목",
          "받는 방법",
        ],
        rows: [
          {
            "항목": "설치",
            "받는 방법": "`pip install 'litgpt[extra]'`",
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[Lightning-AI/litgpt](https://github.com/Lightning-AI/litgpt)",
          },
          {
            "항목": "개발사 웹사이트",
            "받는 방법": "[lightning.ai](https://lightning.ai)",
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[lightning.ai/legal/privacy](https://lightning.ai/legal/privacy)",
          },
          {
            "항목": "가격",
            "받는 방법": "무료(Apache-2.0)",
          },
        ],
        note: "터미널과 Python 환경이 필요합니다. 해당 처리방침은 Lightning AI 서비스에 관한 것이며 라이브러리의 오프라인 동작을 다루지 않습니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Python 3.10 이상이 필요하며, GPU 메모리는 모델과 작업에 따라 다릅니다.**",
        ],
        columns: [
          "항목",
          "자료의 설명",
        ],
        rows: [
          {
            "항목": "Python",
            "자료의 설명": "3.10 이상",
          },
          {
            "항목": "운영체제",
            "자료의 설명": "프로젝트 테스트는 Linux, macOS, Windows",
          },
          {
            "항목": "LoRA 예시",
            "자료의 설명": "RTX 3090(24 GB)에서 StableLM 3B",
          },
          {
            "항목": "같은 예시 4비트",
            "자료의 설명": "학습 메모리 6.35 GB(프로젝트 수치)",
          },
          {
            "항목": "디스크",
            "자료의 설명": "모델 가중치에 따라 다름",
          },
        ],
        note: "메모리 수치는 [LoRA 안내서](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)의 예시 실행에 대한 것이며 모든 모델에 해당하지 않습니다.",
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "앱",
          "인터페이스",
          "라이선스",
          "차이점",
        ],
        rows: [
          {
            "앱": "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)",
            "인터페이스": "웹 UI와 CLI",
            "라이선스": "Apache-2.0",
            "차이점": "클릭으로 학습",
          },
          {
            "앱": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "인터페이스": "데스크톱, 웹, 코드",
            "라이선스": "Apache-2.0 / AGPL-3.0",
            "차이점": "설치 프로그램 제공",
          },
          {
            "앱": "[H2O LLM Studio](/ko/power-local-llm/h2o-llm-studio-review)",
            "인터페이스": "웹 앱",
            "라이선스": "Apache-2.0",
            "차이점": "안내서상 RAM 128 GB 필요",
          },
        ],
        note: "모델 코드를 직접 읽고 고치려면 LitGPT가 맞습니다. 최신 정보는 각 프로젝트에서 확인하십시오.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Lightning AI 계정이 필요합니까?",
            a: "README의 설치와 빠른 시작 단계에서는 요구하지 않습니다. 클라우드 GPU는 별도로 판매됩니다.",
          },
          {
            q: "파인튜닝한 모델을 다른 도구에서 쓸 수 있습니까?",
            a: "litgpt convert_from_litgpt 명령으로 가중치를 Hugging Face Transformers 형식으로 변환합니다.",
          },
          {
            q: "그래픽 인터페이스가 있습니까?",
            a: "자료에는 명령줄과 Python API만 설명되어 있습니다.",
          },
          {
            q: "서버를 내 컴퓨터에서만 쓰게 하려면?",
            a: "litgpt serve는 서버에 포트만 전달하므로 방화벽 규칙을 쓰거나 API 키를 설정하십시오.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "LitGPT는 읽기 쉬운 모델 코드와, 다운로드부터 서비스까지 이어지는 하나의 명령줄을 원하는 개발자에게 맞습니다. 약점은 기본적으로 열려 있는 서버와 GitHub보다 뒤처진 PyPI 버전입니다. 클릭 방식이 편하다면 LLaMA-Factory부터 시작하십시오.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[LitGPT 저장소와 README](https://github.com/Lightning-AI/litgpt)",
          "[배포 안내서](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md)",
          "[LoRA 안내서](https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md)",
          "[릴리스 v0.5.14](https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14)",
          "[PyPI의 LitGPT](https://pypi.org/project/litgpt/)",
          "[LitServe 서버 소스](https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py)",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LLaMA-Factory 리뷰](/ko/power-local-llm/llama-factory-review) — 웹 UI 파인튜닝.",
          "[Unsloth 리뷰](/ko/power-local-llm/unsloth-review) — 메모리를 아끼는 파인튜닝.",
          "[H2O LLM Studio 리뷰](/ko/power-local-llm/h2o-llm-studio-review) — 코드 없는 파인튜닝.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 모든 도구를 한곳에서.",
        ],
      },
    },
  },
}
