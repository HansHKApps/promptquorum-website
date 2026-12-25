// NodeTool Review: open-source AI studio with node workflows, agent and editors (David Bührer, Berlin)
// Slug: nodetool-review. No hands-on testing. Sources read 2026-12-25: nodetool.ai (home, pricing, imprint, privacy of 20 Dec 2026, FAQ pages),
// github.com/nodetool-ai/nodetool (README, docs/installation.md, docs/models-and-providers.md, releases, commits). Free; no price figures
// are quoted, so no currency localisation needed. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://nodetool.ai/",
    nugget: {
      angle: "what runs locally",
      fact: "The install guide says agent and media nodes fail until a provider is connected, and local image and video generation needs a graphics card and model downloads.",
      sourceUrl: "https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "NodeTool Review: What Runs Locally, What Needs a Key",
    seoTitle: "NodeTool Review: What Runs Locally, What Needs a Key",
    intro: "NodeTool is an open-source studio for films, images and audio that combines an agent, a node-based workflow canvas and several editors. This review is based on the official website, documentation and repository, read on 25 December 2026; PromptQuorum has not installed or tested NodeTool.",
    metaDescription: "NodeTool is a free open-source AI studio for Mac, Windows and Linux. What runs on your own computer, what needs a provider account, and the limits.",
    twitterDescription: "NodeTool is free and open source, but not everything runs offline. What runs on your computer and what needs a provider account.",
    audience: "Creators and developers who want a desktop workflow studio and need to know which parts run on their own computer",
    readTime: "7 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NodeTool review",
    targetKeywords: [
      "nodetool review",
      "nodetool",
      "nodetool ai studio",
      "nodetool local models",
      "node based ai workflow local ai",
      "nodetool vs comfyui",
      "nodetool download",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool is a free desktop studio that can run models on your computer through engines such as Ollama, but a fresh install has no model until you connect one.** **Plan for a provider account, or for extra downloads and a graphics card, before expecting images or video.**",
    quickAnswerTop: {
      en: {
        question: "Does NodeTool work offline?",
        answer: "According to the maker, yes for projects that use local files and supported local models already installed. Hosted models, model downloads and other online services still need a connection.",
        bullets: [
          "Cloud models send your prompts and inputs to that provider.",
          "The hosted NodeTool Cloud is a separate alpha product and stores projects on the maker's servers.",
          "No testing by PromptQuorum.",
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
        label: "What Is NodeTool?",
        anchor: "what-is-nodetool",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "What It Does",
        anchor: "features",
      },
      {
        label: "Local or Cloud",
        anchor: "runs",
      },
      {
        label: "Who Should Use It",
        anchor: "who",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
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
            text: "NodeTool is a free, open-source studio where an agent and a node canvas build image, video, audio and text workflows with local or cloud models.",
          },
          {
            type: "plain-terms",
            text: "You install one app, connect either a local engine or an account at an AI company, and describe or wire up what you want made.",
          },
        ],
        items: [
          "Platforms: desktop app for macOS, Windows and Linux; licence AGPL-3.0.",
          "Local engines: Ollama, MLX on Apple Silicon, llama.cpp, vLLM and LM Studio.",
          "Version: 0.8.32 of 18 December 2026; the project last changed on 25 December 2026. No stale-project warning applies.",
          "Maker: David Bührer, Berlin, according to the site imprint.",
          "Accounts: provider keys, or a ChatGPT, Claude or Google subscription in the desktop app.",
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official site, docs and repository, read on 25 December 2026. PromptQuorum has not run NodeTool, so output quality and speed are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install NodeTool",
        content: "**The download is free; what you can generate depends on the models you connect.**",
        items: [
          "Not obvious from the download button: per the install guide, agent, chat, image, video and speech nodes fail with a missing-provider error until one provider is connected.",
          "Local image and video work needs a graphics card and model downloads of several GB each; Ollama covers chat and embeddings and is installed separately.",
          "Intel Macs and Macs on macOS 13 or older cannot run MLX or the HuggingFace pack.",
          "Be careful: hosted providers receive whatever you send them, and bill you at their own prices.",
          "Alternatives: [ComfyUI](/power-local-llm/comfyui-review) for image workflows, [Dify](/power-local-llm/dify-ai-workflow-builder-review) for LLM apps.",
          "What this page adds: the local and cloud split and the hardware limits in one place.",
        ],
        note: "Read on 25 December 2026; PromptQuorum has not installed or tested NodeTool.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "What Is NodeTool?",
        content: [
          "**NodeTool is a studio where each project can hold a storyboard, script, timeline, sketch, 3D scene, game and node graph.** An agent edits the same documents you do, and the project also offers an MCP server so coding agents can drive it.",
          "Its local engines make it one way to use local AI for media work, next to the cloud models it also connects to.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**NodeTool Studio is a free installer for macOS, Windows and Linux.**",
        ],
        columns: [
          "Option",
          "How to get it",
        ],
        rows: [
          {
            Option: "Mac",
            "How to get it": "DMG for Apple Silicon or Intel from [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); the docs say releases are signed and notarized",
          },
          {
            Option: "Windows",
            "How to get it": "Setup .exe (64-bit) from [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); the docs say it is code-signed",
          },
          {
            Option: "Linux",
            "How to get it": "AppImage from [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); the release also lists a Flatpak file",
          },
          {
            Option: "Website",
            "How to get it": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            Option: "Imprint",
            "How to get it": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "Nightly builds are published as pre-releases; pick the release without \"nightly\" in the name. NodeTool Cloud, the browser version, is in alpha and needs an account.",
      },
      features: {
        id: "features",
        title: "What It Does",
        content: [
          "**All items below are maker statements from the README and docs; none has been tested.**",
        ],
        items: [
          "**Node workflows:** connect typed nodes for text, image, video and audio, or bring a ComfyUI workflow.",
          "**Agent:** builds and repairs workflows and edits storyboards and timelines from plain requests.",
          "**Editors:** video timeline, sketch with layers and masks, 3D scene and game editor.",
          "**Extensions:** custom nodes in TypeScript or Python.",
          "**Automation:** command-line tool, self-hosting with Docker and an MCP server.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "Local or Cloud",
        content: [
          "**The desktop app keeps projects, files and API keys on your computer, per the privacy policy of 20 December 2026.** It checks GitHub for updates, sends prompts to any provider you connect, and sends usage statistics only if you switch them on.",
        ],
        columns: [
          "Part",
          "Where it runs",
        ],
        rows: [
          {
            Part: "Projects and files (desktop)",
            "Where it runs": "Your computer",
          },
          {
            Part: "Ollama, MLX, llama.cpp, vLLM, LM Studio models",
            "Where it runs": "Your computer; needs suitable hardware",
          },
          {
            Part: "Provider API keys or subscriptions",
            "Where it runs": "The provider's servers",
          },
          {
            Part: "NodeTool Cloud (alpha)",
            "Where it runs": "The maker's hosted servers",
          },
        ],
        note: "Google subscriptions connect through a NodeTool Chrome extension in your signed-in browser. Subscription use counts against your plan limits; PromptQuorum did not check whether each provider's terms allow this kind of use.",
      },
      whoShouldUse: {
        id: "who",
        title: "Who Should Use It",
        items: [
          "**Video and storyboard makers** who want to redo one shot without rebuilding the whole piece.",
          "**Developers** who want an open-source canvas they can script or self-host.",
          "**Less suited** to people who expect full offline image and video generation on a weak computer.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference",
        ],
        rows: [
          {
            App: "[ComfyUI](/power-local-llm/comfyui-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "Node interface focused on image generation with local models",
          },
          {
            App: "[Invoke AI](/power-local-llm/invokeai-review)",
            Platforms: "Windows, Linux, macOS",
            "Price / licence": "Free / Apache-2.0",
            "Key difference": "Interface built around image generation",
          },
          {
            App: "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            Platforms: "Web, self-hosted Linux",
            "Price / licence": "Freemium / modified Apache-2.0",
            "Key difference": "Builder for LLM apps and document search rather than media editing",
          },
        ],
        note: "Check current terms on each project's own page; none of these was tested against NodeTool.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is a graphics card required for NodeTool?",
            a: "Not for hosted models. The maker says a GPU matters only when you run open-weight models yourself, and smaller models may run slowly on the processor.",
          },
          {
            q: "Can a Claude plan create images?",
            a: "No. Per the maker, a Claude plan runs chat and the agent only; images need a ChatGPT or Google plan, video a Google plan, or else a provider key.",
          },
          {
            q: "Does NodeTool add a markup to provider prices?",
            a: "The maker says it does not: with your own key you pay the provider directly.",
          },
          {
            q: "Can I use NodeTool from a coding agent?",
            a: "Yes, the README describes an MCP server with a one-command setup for tools such as Claude Code and Codex.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NodeTool is an actively developed, AGPL-3.0 studio with signed Mac and Windows installers, a broad set of editors and a clear privacy split between desktop and cloud. The catch is that its most visible results lean on hosted models; fully local use depends on your hardware and several downloads. It suits people who want one open project file for media work and are ready to choose models; those who only want local image generation may find a narrower tool simpler.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — product pages, pricing and FAQ",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — features, subscriptions and MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — installers, providers and local setup",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — local engines and provider list",
          "[Privacy Policy](https://nodetool.ai/privacy) — data handling on desktop and cloud",
          "[Imprint](https://nodetool.ai/imprint) — provider name and address",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — versions, assets and dates",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[ComfyUI Review](/power-local-llm/comfyui-review) — node-based interface for local image generation.",
          "[Invoke AI Review](/power-local-llm/invokeai-review) — image generation app with a web interface.",
          "[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — LLM app and workflow builder.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "NodeTool Review: What Runs Locally, What Needs a Key",
      description: "NodeTool is a free open-source AI studio for Mac, Windows and Linux. What runs on your own computer, what needs a provider account, and the limits.",
      url: "https://www.promptquorum.com/power-local-llm/nodetool-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        name: "Hans Kuepper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Creators and developers who want a desktop workflow studio and need to know which parts run on their own computer",
      },
      about: [
        {
          "@type": "Thing",
          name: "NodeTool",
        },
        {
          "@type": "Thing",
          name: "Local AI",
        },
        {
          "@type": "Thing",
          name: "Node-based workflows",
        },
        {
          "@type": "Thing",
          name: "Video generation",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nodetool-review",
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
          name: "NodeTool Review",
          item: "https://www.promptquorum.com/power-local-llm/nodetool-review",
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
    theme: "Image & Video Generation",
    title: "NodeTool Review: Was läuft lokal, was braucht Konto?",
    seoTitle: "NodeTool Review: Was läuft lokal, was braucht Konto?",
    intro: "NodeTool ist ein Open-Source-Studio für Filme, Bilder und Audio, das einen Agenten, eine Node-Arbeitsfläche und mehrere Editoren verbindet. Diese Übersicht beruht auf offizieller Website, Dokumentation und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat NodeTool nicht installiert oder getestet.",
    metaDescription: "NodeTool ist ein freies Open-Source-KI-Studio für Mac, Windows und Linux. Was auf Ihrem Rechner läuft, was ein Anbieterkonto braucht und wo Grenzen liegen.",
    twitterDescription: "NodeTool ist frei und Open Source, aber nicht alles läuft offline. Was auf Ihrem Rechner läuft und was ein Anbieterkonto braucht.",
    audience: "Kreative und Entwickler, die ein Workflow-Studio für den Desktop suchen und wissen müssen, welche Teile auf dem eigenen Rechner laufen",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NodeTool Review",
    targetKeywords: [
      "nodetool erfahrungen",
      "nodetool",
      "nodetool ki studio",
      "nodetool lokale modelle",
      "node workflow lokale ki",
      "nodetool vs comfyui",
      "nodetool download",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool ist ein kostenloses Desktop-Studio, das Modelle über Engines wie Ollama auf Ihrem Rechner ausführen kann; nach der Neuinstallation ist aber noch kein Modell verbunden.** **Für Bilder oder Videos brauchen Sie ein Anbieterkonto oder zusätzliche Downloads und eine Grafikkarte.**",
    quickAnswerTop: {
      de: {
        question: "Funktioniert NodeTool offline?",
        answer: "Laut Hersteller ja, wenn das Projekt lokale Dateien und bereits installierte lokale Modelle nutzt. Gehostete Modelle, Modell-Downloads und andere Onlinedienste brauchen weiter eine Verbindung.",
        bullets: [
          "Cloud-Modelle erhalten Ihre Prompts und Eingaben.",
          "Die gehostete NodeTool Cloud ist ein eigenes Alpha-Produkt und speichert Projekte auf Servern des Anbieters.",
          "Kein Test durch PromptQuorum.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer",
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install",
      },
      {
        label: "Was ist NodeTool?",
        anchor: "what-is-nodetool",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Was es kann",
        anchor: "features",
      },
      {
        label: "Lokal oder Cloud",
        anchor: "runs",
      },
      {
        label: "Für wen geeignet",
        anchor: "who",
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufige Fragen",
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
            text: "NodeTool ist ein freies Open-Source-Studio, in dem ein Agent und eine Node-Arbeitsfläche Workflows für Bild, Video, Audio und Text mit lokalen oder Cloud-Modellen bauen.",
          },
          {
            type: "plain-terms",
            text: "Sie installieren eine App, verbinden eine lokale Engine oder ein Konto bei einem KI-Anbieter und beschreiben oder verdrahten, was entstehen soll.",
          },
        ],
        items: [
          "Plattformen: Desktop-App für macOS, Windows und Linux; Lizenz AGPL-3.0.",
          "Lokale Engines: Ollama, MLX auf Apple Silicon, llama.cpp, vLLM und LM Studio.",
          "Version: 0.8.32 vom 18. Dezember 2026; letzte Änderung am Projekt am 25. Dezember 2026. Keine Warnung wegen Inaktivität.",
          "Anbieter: David Bührer, Berlin, laut Impressum.",
          "Konten: eigene API-Schlüssel oder ein ChatGPT-, Claude- oder Google-Abo in der Desktop-App.",
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind offizielle Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat NodeTool nicht ausgeführt; Qualität und Tempo werden nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie NodeTool installieren",
        content: "**Der Download ist kostenlos; was Sie erzeugen können, hängt von den verbundenen Modellen ab.**",
        items: [
          "Am Download-Button nicht zu sehen: Laut Installationsanleitung schlagen Agent-, Chat-, Bild-, Video- und Sprachknoten fehl, bis ein Anbieter verbunden ist.",
          "Lokale Bild- und Videoarbeit braucht eine Grafikkarte und Modell-Downloads von je mehreren GB; Ollama deckt Chat und Embeddings ab und wird separat installiert.",
          "Intel-Macs und Macs mit macOS 13 oder älter können MLX und das HuggingFace-Paket nicht ausführen.",
          "Vorsicht: Gehostete Anbieter erhalten, was Sie senden, und rechnen zu eigenen Preisen ab.",
          "Alternativen: [ComfyUI](/de/power-local-llm/comfyui-review) für Bild-Workflows, [Dify](/de/power-local-llm/dify-ai-workflow-builder-review) für LLM-Apps.",
          "Was diese Seite ergänzt: die Trennung von lokal und Cloud sowie die Hardwaregrenzen an einer Stelle.",
        ],
        note: "Gelesen am 25. Dezember 2026; PromptQuorum hat NodeTool nicht installiert oder getestet.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "Was ist NodeTool?",
        content: [
          "**NodeTool ist ein Studio, in dem ein Projekt Storyboard, Skript, Timeline, Skizze, 3D-Szene, Spiel und Node-Graph enthalten kann.** Ein Agent bearbeitet dieselben Dokumente wie Sie, und ein MCP-Server erlaubt Coding-Agenten die Steuerung.",
          "Mit seinen lokalen Engines ist es ein Weg, lokale KI für Medienarbeit zu nutzen, neben den ebenfalls angebundenen Cloud-Modellen.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**NodeTool Studio ist ein kostenloser Installer für macOS, Windows und Linux.**",
        ],
        columns: [
          "Option",
          "So geht es",
        ],
        rows: [
          {
            Option: "Mac",
            "So geht es": "DMG für Apple Silicon oder Intel über [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); laut Doku signiert und notarisiert",
          },
          {
            Option: "Windows",
            "So geht es": "Setup-.exe (64 Bit) über [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); laut Doku code-signiert",
          },
          {
            Option: "Linux",
            "So geht es": "AppImage über [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); das Release führt zusätzlich eine Flatpak-Datei",
          },
          {
            Option: "Website",
            "So geht es": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            Option: "Quellcode",
            "So geht es": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            Option: "Datenschutzerklärung",
            "So geht es": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            Option: "Impressum",
            "So geht es": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "Nightly-Builds erscheinen als Vorabversionen; wählen Sie das Release ohne „nightly“ im Namen. Die Browser-Version NodeTool Cloud ist im Alpha-Stadium und braucht ein Konto.",
      },
      features: {
        id: "features",
        title: "Was es kann",
        content: [
          "**Alle Punkte sind Herstellerangaben aus README und Doku; nichts davon wurde getestet.**",
        ],
        items: [
          "**Node-Workflows:** typisierte Knoten für Text, Bild, Video und Audio verbinden oder einen ComfyUI-Workflow mitbringen.",
          "**Agent:** baut und repariert Workflows und bearbeitet Storyboards und Timelines auf Zuruf.",
          "**Editoren:** Video-Timeline, Skizze mit Ebenen und Masken, 3D-Szene und Spiele-Editor.",
          "**Erweiterungen:** eigene Knoten in TypeScript oder Python.",
          "**Automatisierung:** Kommandozeilen-Werkzeug, Self-Hosting mit Docker und MCP-Server.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "Lokal oder Cloud",
        content: [
          "**Laut Datenschutzerklärung vom 20. Dezember 2026 hält die Desktop-App Projekte, Dateien und API-Schlüssel auf Ihrem Rechner.** Sie prüft bei GitHub auf Updates, sendet Prompts an verbundene Anbieter und Nutzungsstatistiken nur, wenn Sie diese einschalten.",
        ],
        columns: [
          "Teil",
          "Wo es läuft",
        ],
        rows: [
          {
            Teil: "Projekte und Dateien (Desktop)",
            "Wo es läuft": "Ihr Rechner",
          },
          {
            Teil: "Modelle über Ollama, MLX, llama.cpp, vLLM, LM Studio",
            "Wo es läuft": "Ihr Rechner; passende Hardware nötig",
          },
          {
            Teil: "API-Schlüssel oder Abos von Anbietern",
            "Wo es läuft": "Server des Anbieters",
          },
          {
            Teil: "NodeTool Cloud (Alpha)",
            "Wo es läuft": "Gehostete Server von NodeTool",
          },
        ],
        note: "Google-Abos werden über eine NodeTool-Chrome-Erweiterung in Ihrem angemeldeten Browser verbunden. Die Nutzung zählt gegen die Abo-Limits; ob die Bedingungen der Anbieter diese Art der Nutzung erlauben, hat PromptQuorum nicht geprüft.",
      },
      whoShouldUse: {
        id: "who",
        title: "Für wen geeignet",
        items: [
          "**Video- und Storyboard-Ersteller,** die eine Einstellung neu machen wollen, ohne alles neu aufzubauen.",
          "**Entwickler,** die eine quelloffene Arbeitsfläche skripten oder selbst hosten möchten.",
          "**Weniger geeignet** für alle, die auf schwacher Hardware vollständig offline Bilder und Videos erzeugen wollen.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied",
        ],
        rows: [
          {
            App: "[ComfyUI](/de/power-local-llm/comfyui-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Node-Oberfläche mit Schwerpunkt Bildgenerierung mit lokalen Modellen",
          },
          {
            App: "[Invoke AI](/de/power-local-llm/invokeai-review)",
            Plattformen: "Windows, Linux, macOS",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Oberfläche rund um die Bildgenerierung",
          },
          {
            App: "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            Plattformen: "Web, selbst gehostet unter Linux",
            "Preis / Lizenz": "Freemium / angepasste Apache-2.0",
            "Wichtigster Unterschied": "Baukasten für LLM-Apps und Dokumentsuche statt Medienschnitt",
          },
        ],
        note: "Aktuelle Bedingungen auf den Projektseiten prüfen; keine dieser Apps wurde gegen NodeTool getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Braucht NodeTool eine Grafikkarte?",
            a: "Nicht für gehostete Modelle. Laut Hersteller zählt die GPU nur, wenn Sie offene Modelle selbst ausführen; kleinere Modelle laufen auf dem Prozessor gegebenenfalls langsam.",
          },
          {
            q: "Kann ein Claude-Abo Bilder erzeugen?",
            a: "Nein. Laut Hersteller deckt ein Claude-Abo nur Chat und Agent ab; für Bilder braucht es ein ChatGPT- oder Google-Abo, für Video ein Google-Abo, sonst einen API-Schlüssel.",
          },
          {
            q: "Schlägt NodeTool etwas auf die Anbieterpreise auf?",
            a: "Laut Hersteller nicht: Mit eigenem Schlüssel zahlen Sie direkt beim Anbieter.",
          },
          {
            q: "Lässt sich NodeTool aus einem Coding-Agenten nutzen?",
            a: "Ja, das README beschreibt einen MCP-Server mit Einrichtung per einzelnem Befehl, etwa für Claude Code und Codex.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "NodeTool ist ein aktiv entwickeltes Studio unter AGPL-3.0 mit signierten Installern für Mac und Windows, vielen Editoren und einer klaren Trennung zwischen Desktop und Cloud. Der Haken: Die auffälligsten Ergebnisse setzen auf gehostete Modelle; rein lokale Nutzung hängt von Ihrer Hardware und mehreren Downloads ab. Es passt zu Menschen, die ein offenes Projektformat für Medienarbeit wollen und ihre Modelle selbst wählen; wer nur lokal Bilder erzeugen will, ist mit einem engeren Werkzeug womöglich einfacher bedient.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — Produktseiten, Preise und FAQ",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — Funktionen, Abos und MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — Installer, Anbieter und lokale Einrichtung",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — lokale Engines und Anbieterliste",
          "[Privacy Policy](https://nodetool.ai/privacy) — Datenverarbeitung auf Desktop und Cloud",
          "[Imprint](https://nodetool.ai/imprint) — Name und Anschrift des Anbieters",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — Versionen, Dateien und Daten",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[ComfyUI Review](/de/power-local-llm/comfyui-review) — Node-Oberfläche für lokale Bildgenerierung.",
          "[Invoke AI Review](/de/power-local-llm/invokeai-review) — App zur Bildgenerierung mit Web-Oberfläche.",
          "[Dify Review](/de/power-local-llm/dify-ai-workflow-builder-review) — Baukasten für LLM-Apps und Workflows.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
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
    theme: "Image & Video Generation",
    title: "Avis NodeTool : ce qui tourne en local ou en cloud",
    seoTitle: "Avis NodeTool : ce qui tourne en local ou en cloud",
    intro: "NodeTool est un studio open source pour les films, les images et l’audio qui réunit un agent, un canevas de nœuds et plusieurs éditeurs. Cet avis repose sur le site officiel, la documentation et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé NodeTool.",
    metaDescription: "NodeTool est un studio IA gratuit et open source pour Mac, Windows et Linux. Ce qui tourne sur votre ordinateur, ce qui exige un compte et les limites.",
    twitterDescription: "NodeTool est gratuit et open source, mais tout ne tourne pas hors ligne. Ce qui s’exécute chez vous et ce qui exige un compte fournisseur.",
    audience: "Créateurs et développeurs qui veulent un studio de workflows sur ordinateur et doivent savoir ce qui s’exécute sur leur machine",
    readTime: "7 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis NodeTool",
    targetKeywords: [
      "nodetool avis",
      "nodetool",
      "nodetool studio ia",
      "nodetool modèles locaux",
      "workflow nœuds ia locale",
      "nodetool vs comfyui",
      "nodetool télécharger",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool est un studio de bureau gratuit capable d’exécuter des modèles sur votre ordinateur via des moteurs comme Ollama, mais une nouvelle installation n’a aucun modèle connecté.** **Pour des images ou des vidéos, prévoyez un compte fournisseur, ou des téléchargements supplémentaires et une carte graphique.**",
    quickAnswerTop: {
      fr: {
        question: "NodeTool fonctionne-t-il hors ligne ?",
        answer: "Selon l’éditeur, oui pour les projets qui utilisent des fichiers locaux et des modèles locaux déjà installés. Les modèles hébergés, les téléchargements et les autres services en ligne exigent toujours une connexion.",
        bullets: [
          "Les modèles cloud reçoivent vos prompts et vos entrées.",
          "NodeTool Cloud, hébergé, est un produit distinct en version alpha qui stocke les projets chez l’éditeur.",
          "Aucun test par PromptQuorum.",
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
        label: "Avant d’installer",
        anchor: "before-you-install",
      },
      {
        label: "Qu’est-ce que NodeTool ?",
        anchor: "what-is-nodetool",
      },
      {
        label: "Obtenir",
        anchor: "get-it",
      },
      {
        label: "Ce qu’il fait",
        anchor: "features",
      },
      {
        label: "Local ou cloud",
        anchor: "runs",
      },
      {
        label: "Pour qui",
        anchor: "who",
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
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
            text: "NodeTool est un studio gratuit et open source où un agent et un canevas de nœuds construisent des workflows image, vidéo, audio et texte avec des modèles locaux ou cloud.",
          },
          {
            type: "plain-terms",
            text: "Vous installez une application, connectez un moteur local ou un compte chez un fournisseur d’IA, puis décrivez ou câblez ce que vous voulez produire.",
          },
        ],
        items: [
          "Plateformes : application de bureau pour macOS, Windows et Linux ; licence AGPL-3.0.",
          "Moteurs locaux : Ollama, MLX sur Apple Silicon, llama.cpp, vLLM et LM Studio.",
          "Version : 0.8.32 du 18 décembre 2026 ; dernière modification du projet le 25 décembre 2026. Pas d’alerte d’inactivité.",
          "Éditeur : David Bührer, Berlin, selon les mentions légales du site.",
          "Comptes : vos clés API, ou un abonnement ChatGPT, Claude ou Google dans l’application de bureau.",
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site officiel, la documentation et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a pas exécuté NodeTool : qualité et vitesse ne sont pas évaluées.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer NodeTool",
        content: "**Le téléchargement est gratuit ; ce que vous pouvez générer dépend des modèles connectés.**",
        items: [
          "Non visible sur le bouton de téléchargement : selon le guide d’installation, les nœuds agent, chat, image, vidéo et voix échouent tant qu’aucun fournisseur n’est connecté.",
          "L’image et la vidéo en local exigent une carte graphique et des modèles de plusieurs Go chacun ; Ollama couvre le chat et les embeddings et s’installe à part.",
          "Les Mac Intel et les Mac sous macOS 13 ou antérieur ne peuvent pas exécuter MLX ni le pack HuggingFace.",
          "Prudence : les fournisseurs hébergés reçoivent ce que vous envoyez et facturent à leurs tarifs.",
          "Alternatives : [ComfyUI](/fr/power-local-llm/comfyui-review) pour les workflows d’image, [Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) pour les applications LLM.",
          "Ce que cette page ajoute : la répartition local/cloud et les limites matérielles au même endroit.",
        ],
        note: "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé NodeTool.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "Qu’est-ce que NodeTool ?",
        content: [
          "**NodeTool est un studio où un projet peut contenir storyboard, script, timeline, croquis, scène 3D, jeu et graphe de nœuds.** Un agent modifie les mêmes documents que vous, et un serveur MCP permet à des agents de code de le piloter.",
          "Avec ses moteurs locaux, c’est une façon d’utiliser l’IA locale pour la production de médias, en parallèle des modèles cloud qu’il sait aussi connecter.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        content: [
          "**NodeTool Studio est un installateur gratuit pour macOS, Windows et Linux.**",
        ],
        columns: [
          "Option",
          "Comment",
        ],
        rows: [
          {
            Option: "Mac",
            Comment: "DMG Apple Silicon ou Intel via [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest) ; signé et notarisé selon la documentation",
          },
          {
            Option: "Windows",
            Comment: "Setup .exe (64 bits) via [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest) ; signé selon la documentation",
          },
          {
            Option: "Linux",
            Comment: "AppImage via [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest) ; la version liste aussi un fichier Flatpak",
          },
          {
            Option: "Site web",
            Comment: "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            Option: "Code source",
            Comment: "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            Option: "Politique de confidentialité",
            Comment: "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            Option: "Mentions légales",
            Comment: "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "Les versions nocturnes sont publiées comme préversions ; choisissez la version sans « nightly » dans son nom. NodeTool Cloud, la version navigateur, est en alpha et demande un compte.",
      },
      features: {
        id: "features",
        title: "Ce qu’il fait",
        content: [
          "**Tous les points sont des déclarations de l’éditeur (README et documentation) ; aucun n’a été testé.**",
        ],
        items: [
          "**Workflows de nœuds :** reliez des nœuds typés pour texte, image, vidéo et audio, ou importez un workflow ComfyUI.",
          "**Agent :** crée et répare des workflows et modifie storyboards et timelines sur simple demande.",
          "**Éditeurs :** timeline vidéo, croquis avec calques et masques, scène 3D et éditeur de jeu.",
          "**Extensions :** nœuds personnalisés en TypeScript ou Python.",
          "**Automatisation :** ligne de commande, auto-hébergement avec Docker et serveur MCP.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "Local ou cloud",
        content: [
          "**D’après la politique de confidentialité du 20 décembre 2026, l’application de bureau garde projets, fichiers et clés API sur votre ordinateur.** Elle vérifie les mises à jour sur GitHub, envoie vos prompts aux fournisseurs connectés et des statistiques d’usage seulement si vous les activez.",
        ],
        columns: [
          "Élément",
          "Lieu d’exécution",
        ],
        rows: [
          {
            "Élément": "Projets et fichiers (bureau)",
            "Lieu d’exécution": "Votre ordinateur",
          },
          {
            "Élément": "Modèles Ollama, MLX, llama.cpp, vLLM, LM Studio",
            "Lieu d’exécution": "Votre ordinateur ; matériel adapté requis",
          },
          {
            "Élément": "Clés API ou abonnements fournisseurs",
            "Lieu d’exécution": "Serveurs du fournisseur",
          },
          {
            "Élément": "NodeTool Cloud (alpha)",
            "Lieu d’exécution": "Serveurs hébergés par l’éditeur",
          },
        ],
        note: "Les abonnements Google passent par une extension Chrome NodeTool dans votre navigateur connecté. L’usage compte dans les limites de l’abonnement ; PromptQuorum n’a pas vérifié si les conditions de chaque fournisseur autorisent ce type d’usage.",
      },
      whoShouldUse: {
        id: "who",
        title: "Pour qui",
        items: [
          "**Créateurs de vidéos et de storyboards** qui veulent refaire un plan sans tout reconstruire.",
          "**Développeurs** qui veulent un canevas open source à scripter ou à auto-héberger.",
          "**Moins adapté** à qui attend une génération d’images et de vidéos entièrement hors ligne sur une machine modeste.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale",
        ],
        rows: [
          {
            Application: "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Interface à nœuds centrée sur la génération d’images avec des modèles locaux",
          },
          {
            Application: "[Invoke AI](/fr/power-local-llm/invokeai-review)",
            Plateformes: "Windows, Linux, macOS",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Interface construite autour de la génération d’images",
          },
          {
            Application: "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            Plateformes: "Web, auto-hébergé sous Linux",
            "Prix / licence": "Freemium / Apache-2.0 modifiée",
            "Différence principale": "Constructeur d’applications LLM et de recherche documentaire plutôt que montage",
          },
        ],
        note: "Vérifiez les conditions actuelles sur la page de chaque projet ; aucun n’a été comparé à NodeTool par un test.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il une carte graphique pour NodeTool ?",
            a: "Pas pour les modèles hébergés. Selon l’éditeur, le GPU ne compte que si vous exécutez des modèles ouverts ; les petits modèles peuvent tourner lentement sur le processeur.",
          },
          {
            q: "Un abonnement Claude crée-t-il des images ?",
            a: "Non. Selon l’éditeur, un abonnement Claude ne sert qu’au chat et à l’agent ; les images demandent un abonnement ChatGPT ou Google, la vidéo un abonnement Google, sinon une clé API.",
          },
          {
            q: "NodeTool majore-t-il les prix des fournisseurs ?",
            a: "L’éditeur affirme que non : avec votre clé, vous payez directement le fournisseur.",
          },
          {
            q: "Peut-on utiliser NodeTool depuis un agent de code ?",
            a: "Oui, le README décrit un serveur MCP avec une installation en une commande, par exemple pour Claude Code et Codex.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NodeTool est un studio sous AGPL-3.0 activement développé, avec des installateurs signés pour Mac et Windows, de nombreux éditeurs et une séparation nette entre bureau et cloud. Le revers : ses résultats les plus mis en avant reposent sur des modèles hébergés ; un usage entièrement local dépend de votre matériel et de plusieurs téléchargements. Il convient à qui veut un projet ouvert pour produire des médias et choisir ses modèles ; pour générer seulement des images en local, un outil plus ciblé peut être plus simple.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — pages produit, tarifs et FAQ",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — fonctions, abonnements et MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — installateurs, fournisseurs et configuration locale",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — moteurs locaux et liste des fournisseurs",
          "[Privacy Policy](https://nodetool.ai/privacy) — traitement des données sur bureau et cloud",
          "[Imprint](https://nodetool.ai/imprint) — nom et adresse de l’éditeur",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — versions, fichiers et dates",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[ComfyUI Review](/fr/power-local-llm/comfyui-review) — interface à nœuds pour la génération d’images en local.",
          "[Invoke AI Review](/fr/power-local-llm/invokeai-review) — application de génération d’images avec interface web.",
          "[Dify Review](/fr/power-local-llm/dify-ai-workflow-builder-review) — constructeur d’applications et de workflows LLM.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.",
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
    theme: "Image & Video Generation",
    title: "NodeTool: reseña de qué corre en local y qué no corre",
    seoTitle: "NodeTool: reseña de qué corre en local y qué no corre",
    intro: "NodeTool es un estudio de código abierto para vídeo, imagen y audio que combina un agente, un lienzo de nodos y varios editores. Esta reseña se basa en el sitio oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado NodeTool.",
    metaDescription: "NodeTool es un estudio de IA gratuito y de código abierto para Mac, Windows y Linux. Qué funciona en tu equipo y qué necesita cuenta de proveedor.",
    twitterDescription: "NodeTool es gratis y de código abierto, pero no todo funciona sin conexión. Qué se ejecuta en tu equipo y qué pide cuenta de proveedor.",
    audience: "Creadores y desarrolladores que buscan un estudio de flujos de trabajo de escritorio y necesitan saber qué se ejecuta en su equipo",
    readTime: "7 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de NodeTool",
    targetKeywords: [
      "nodetool opiniones",
      "nodetool",
      "nodetool estudio ia",
      "nodetool modelos locales",
      "flujo de nodos ia local",
      "nodetool vs comfyui",
      "nodetool descargar",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool es un estudio de escritorio gratuito que puede ejecutar modelos en tu equipo con motores como Ollama, pero una instalación nueva no tiene ningún modelo conectado.** **Para imágenes o vídeo, cuenta con un proveedor o con descargas adicionales y una tarjeta gráfica.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona NodeTool sin conexión?",
        answer: "Según el fabricante, sí en proyectos que usan archivos locales y modelos locales ya instalados. Los modelos alojados, las descargas y otros servicios en línea siguen necesitando conexión.",
        bullets: [
          "Los modelos en la nube reciben tus prompts y entradas.",
          "NodeTool Cloud, alojado, es un producto aparte en fase alfa que guarda los proyectos en servidores del fabricante.",
          "Sin pruebas de PromptQuorum.",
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
        label: "¿Qué es NodeTool?",
        anchor: "what-is-nodetool",
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it",
      },
      {
        label: "Qué hace",
        anchor: "features",
      },
      {
        label: "Local o nube",
        anchor: "runs",
      },
      {
        label: "Para quién es",
        anchor: "who",
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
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
        label: "Lecturas relacionadas",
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
            text: "NodeTool es un estudio gratuito y de código abierto donde un agente y un lienzo de nodos crean flujos de imagen, vídeo, audio y texto con modelos locales o en la nube.",
          },
          {
            type: "plain-terms",
            text: "Instalas una app, conectas un motor local o una cuenta en una empresa de IA y describes o enlazas lo que quieres producir.",
          },
        ],
        items: [
          "Plataformas: app de escritorio para macOS, Windows y Linux; licencia AGPL-3.0.",
          "Motores locales: Ollama, MLX en Apple Silicon, llama.cpp, vLLM y LM Studio.",
          "Versión: 0.8.32 del 18 de diciembre de 2026; el proyecto cambió por última vez el 25 de diciembre de 2026. No aplica aviso de inactividad.",
          "Responsable: David Bührer, Berlín, según el aviso legal del sitio.",
          "Cuentas: claves de API propias o una suscripción de ChatGPT, Claude o Google en la app de escritorio.",
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado NodeTool: no se valoran calidad ni velocidad.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar NodeTool",
        content: "**La descarga es gratis; lo que puedes generar depende de los modelos que conectes.**",
        items: [
          "Lo que no se ve en el botón de descarga: según la guía de instalación, los nodos de agente, chat, imagen, vídeo y voz fallan hasta que se conecta un proveedor.",
          "La imagen y el vídeo en local requieren tarjeta gráfica y modelos de varios GB cada uno; Ollama cubre chat y embeddings y se instala aparte.",
          "Los Mac con Intel y los Mac con macOS 13 o anterior no pueden ejecutar MLX ni el paquete de HuggingFace.",
          "Cuidado: los proveedores alojados reciben lo que envías y cobran con sus propios precios.",
          "Alternativas: [ComfyUI](/es/power-local-llm/comfyui-review) para flujos de imagen, [Dify](/es/power-local-llm/dify-ai-workflow-builder-review) para apps con LLM.",
          "Lo que aporta esta página: el reparto entre local y nube y los límites de hardware en un solo sitio.",
        ],
        note: "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado NodeTool.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "¿Qué es NodeTool?",
        content: [
          "**NodeTool es un estudio donde un proyecto puede contener storyboard, guion, línea de tiempo, boceto, escena 3D, juego y grafo de nodos.** Un agente edita los mismos documentos que tú, y un servidor MCP permite que agentes de programación lo controlen.",
          "Con sus motores locales, es una forma de usar IA local para producir contenido, junto a los modelos en la nube que también conecta.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**NodeTool Studio es un instalador gratuito para macOS, Windows y Linux.**",
        ],
        columns: [
          "Opción",
          "Cómo",
        ],
        rows: [
          {
            "Opción": "Mac",
            "Cómo": "DMG para Apple Silicon o Intel en [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); firmado y notarizado según la documentación",
          },
          {
            "Opción": "Windows",
            "Cómo": "Setup .exe (64 bits) en [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); firmado según la documentación",
          },
          {
            "Opción": "Linux",
            "Cómo": "AppImage en [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); la versión lista además un archivo Flatpak",
          },
          {
            "Opción": "Sitio web",
            "Cómo": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            "Opción": "Código fuente",
            "Cómo": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            "Opción": "Política de privacidad",
            "Cómo": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            "Opción": "Aviso legal",
            "Cómo": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "Las compilaciones nocturnas se publican como versiones preliminares; elige la versión sin «nightly» en el nombre. NodeTool Cloud, la versión de navegador, está en alfa y requiere cuenta.",
      },
      features: {
        id: "features",
        title: "Qué hace",
        content: [
          "**Todos los puntos son declaraciones del fabricante (README y documentación); ninguno se ha probado.**",
        ],
        items: [
          "**Flujos de nodos:** conecta nodos tipados de texto, imagen, vídeo y audio, o trae un flujo de ComfyUI.",
          "**Agente:** crea y repara flujos y edita storyboards y líneas de tiempo con peticiones sencillas.",
          "**Editores:** línea de tiempo de vídeo, boceto con capas y máscaras, escena 3D y editor de juegos.",
          "**Extensiones:** nodos propios en TypeScript o Python.",
          "**Automatización:** herramienta de línea de comandos, autoalojamiento con Docker y servidor MCP.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "Local o nube",
        content: [
          "**Según la política de privacidad del 20 de diciembre de 2026, la app de escritorio guarda proyectos, archivos y claves de API en tu equipo.** Comprueba actualizaciones en GitHub, envía prompts a los proveedores conectados y estadísticas de uso solo si las activas.",
        ],
        columns: [
          "Parte",
          "Dónde se ejecuta",
        ],
        rows: [
          {
            Parte: "Proyectos y archivos (escritorio)",
            "Dónde se ejecuta": "Tu equipo",
          },
          {
            Parte: "Modelos de Ollama, MLX, llama.cpp, vLLM, LM Studio",
            "Dónde se ejecuta": "Tu equipo; requiere hardware adecuado",
          },
          {
            Parte: "Claves de API o suscripciones de proveedores",
            "Dónde se ejecuta": "Servidores del proveedor",
          },
          {
            Parte: "NodeTool Cloud (alfa)",
            "Dónde se ejecuta": "Servidores alojados por el fabricante",
          },
        ],
        note: "Las suscripciones de Google se conectan mediante una extensión de Chrome de NodeTool en tu navegador con sesión iniciada. El uso cuenta para los límites del plan; PromptQuorum no ha comprobado si las condiciones de cada proveedor permiten este tipo de uso.",
      },
      whoShouldUse: {
        id: "who",
        title: "Para quién es",
        items: [
          "**Creadores de vídeo y storyboard** que quieren rehacer un plano sin reconstruir todo.",
          "**Desarrolladores** que quieren un lienzo de código abierto para programar o autoalojar.",
          "**Menos adecuado** para quien espera generar imagen y vídeo totalmente sin conexión en un equipo modesto.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal",
        ],
        rows: [
          {
            App: "[ComfyUI](/es/power-local-llm/comfyui-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Interfaz de nodos centrada en generar imágenes con modelos locales",
          },
          {
            App: "[Invoke AI](/es/power-local-llm/invokeai-review)",
            Plataformas: "Windows, Linux, macOS",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Interfaz construida en torno a la generación de imágenes",
          },
          {
            App: "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            Plataformas: "Web, autoalojado en Linux",
            "Precio / licencia": "Freemium / Apache-2.0 modificada",
            "Diferencia principal": "Constructor de apps con LLM y búsqueda documental, no de edición de medios",
          },
        ],
        note: "Comprueba las condiciones actuales en la página de cada proyecto; ninguno se ha probado frente a NodeTool.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿NodeTool necesita tarjeta gráfica?",
            a: "No para modelos alojados. Según el fabricante, la GPU solo importa si ejecutas modelos abiertos; los modelos pequeños pueden ir lentos en el procesador.",
          },
          {
            q: "¿Puede un plan de Claude crear imágenes?",
            a: "No. Según el fabricante, un plan de Claude solo sirve para chat y agente; las imágenes requieren un plan de ChatGPT o Google y el vídeo uno de Google, o bien una clave de API.",
          },
          {
            q: "¿NodeTool añade un recargo a los precios del proveedor?",
            a: "El fabricante afirma que no: con tu propia clave pagas directamente al proveedor.",
          },
          {
            q: "¿Se puede usar NodeTool desde un agente de programación?",
            a: "Sí, el README describe un servidor MCP con instalación en un solo comando, por ejemplo para Claude Code y Codex.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "NodeTool es un estudio bajo AGPL-3.0 en desarrollo activo, con instaladores firmados para Mac y Windows, muchos editores y una separación clara entre escritorio y nube. El inconveniente: sus resultados más visibles se apoyan en modelos alojados; el uso totalmente local depende de tu hardware y de varias descargas. Encaja con quien quiere un proyecto abierto para crear medios y elegir sus modelos; si solo quieres generar imágenes en local, una herramienta más concreta puede ser más sencilla.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — páginas de producto, precios y preguntas frecuentes",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — funciones, suscripciones y MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — instaladores, proveedores y configuración local",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — motores locales y lista de proveedores",
          "[Privacy Policy](https://nodetool.ai/privacy) — tratamiento de datos en escritorio y nube",
          "[Imprint](https://nodetool.ai/imprint) — nombre y dirección del responsable",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — versiones, archivos y fechas",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[ComfyUI Review](/es/power-local-llm/comfyui-review) — interfaz de nodos para generar imágenes en local.",
          "[Invoke AI Review](/es/power-local-llm/invokeai-review) — app de generación de imágenes con interfaz web.",
          "[Dify Review](/es/power-local-llm/dify-ai-workflow-builder-review) — constructor de apps y flujos con LLM.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.",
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
    theme: "Image & Video Generation",
    title: "NodeTool: análise do que roda local e do que não",
    seoTitle: "NodeTool: análise do que roda local e do que não",
    intro: "O NodeTool é um estúdio de código aberto para vídeo, imagem e áudio que combina um agente, uma tela de nós e vários editores. Esta análise se baseia no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o NodeTool.",
    metaDescription: "NodeTool é um estúdio de IA gratuito e de código aberto para Mac, Windows e Linux. O que roda no seu computador e o que exige conta de provedor.",
    twitterDescription: "NodeTool é grátis e de código aberto, mas nem tudo roda offline. O que roda no seu computador e o que pede conta de provedor.",
    audience: "Criadores e desenvolvedores que querem um estúdio de fluxos no computador e precisam saber o que roda na própria máquina",
    readTime: "7 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do NodeTool",
    targetKeywords: [
      "nodetool análise",
      "nodetool",
      "nodetool estúdio de ia",
      "nodetool modelos locais",
      "fluxo de nós ia local",
      "nodetool vs comfyui",
      "nodetool download",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**O NodeTool é um estúdio gratuito para computador que pode rodar modelos na sua máquina com mecanismos como o Ollama, mas uma instalação nova não tem nenhum modelo conectado.** **Para imagens ou vídeo, conte com um provedor ou com downloads extras e uma placa de vídeo.**",
    quickAnswerTop: {
      pt: {
        question: "O NodeTool funciona offline?",
        answer: "Segundo o fabricante, sim em projetos que usam arquivos locais e modelos locais já instalados. Modelos hospedados, downloads e outros serviços online continuam exigindo conexão.",
        bullets: [
          "Modelos na nuvem recebem seus prompts e entradas.",
          "O NodeTool Cloud, hospedado, é um produto separado em alfa que guarda os projetos nos servidores do fabricante.",
          "Sem testes do PromptQuorum.",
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
        label: "O que é o NodeTool?",
        anchor: "what-is-nodetool",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "O que ele faz",
        anchor: "features",
      },
      {
        label: "Local ou nuvem",
        anchor: "runs",
      },
      {
        label: "Para quem é",
        anchor: "who",
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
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
        label: "Leitura relacionada",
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
            text: "O NodeTool é um estúdio gratuito e de código aberto em que um agente e uma tela de nós montam fluxos de imagem, vídeo, áudio e texto com modelos locais ou na nuvem.",
          },
          {
            type: "plain-terms",
            text: "Você instala um app, conecta um mecanismo local ou uma conta em uma empresa de IA e descreve ou liga o que quer produzir.",
          },
        ],
        items: [
          "Plataformas: app para macOS, Windows e Linux; licença AGPL-3.0.",
          "Mecanismos locais: Ollama, MLX no Apple Silicon, llama.cpp, vLLM e LM Studio.",
          "Versão: 0.8.32 de 18 de dezembro de 2026; a última mudança no projeto foi em 25 de dezembro de 2026. Sem aviso de inatividade.",
          "Responsável: David Bührer, Berlim, segundo o imprint do site.",
          "Contas: chaves de API próprias ou assinatura do ChatGPT, Claude ou Google no app de computador.",
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026. O PromptQuorum não executou o NodeTool; qualidade e velocidade não são avaliadas.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o NodeTool",
        content: "**O download é grátis; o que você consegue gerar depende dos modelos conectados.**",
        items: [
          "O que o botão de download não mostra: segundo o guia de instalação, os nós de agente, chat, imagem, vídeo e voz falham até que um provedor seja conectado.",
          "Imagem e vídeo locais exigem placa de vídeo e modelos de vários GB cada; o Ollama cobre chat e embeddings e é instalado à parte.",
          "Macs com Intel e Macs com macOS 13 ou anterior não rodam MLX nem o pacote HuggingFace.",
          "Cuidado: provedores hospedados recebem o que você envia e cobram pelos próprios preços.",
          "Alternativas: [ComfyUI](/pt/power-local-llm/comfyui-review) para fluxos de imagem, [Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) para apps com LLM.",
          "O que esta página acrescenta: a divisão entre local e nuvem e os limites de hardware em um só lugar.",
        ],
        note: "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o NodeTool.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "O que é o NodeTool?",
        content: [
          "**O NodeTool é um estúdio em que um projeto pode reunir storyboard, roteiro, linha do tempo, esboço, cena 3D, jogo e grafo de nós.** Um agente edita os mesmos documentos que você, e um servidor MCP permite que agentes de código o controlem.",
          "Com mecanismos locais, é um jeito de usar IA local na produção de mídia, ao lado dos modelos na nuvem que ele também conecta.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O NodeTool Studio é um instalador gratuito para macOS, Windows e Linux.**",
        ],
        columns: [
          "Opção",
          "Como",
        ],
        rows: [
          {
            "Opção": "Mac",
            Como: "DMG para Apple Silicon ou Intel em [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); assinado e notarizado segundo a documentação",
          },
          {
            "Opção": "Windows",
            Como: "Setup .exe (64 bits) em [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); assinado segundo a documentação",
          },
          {
            "Opção": "Linux",
            Como: "AppImage em [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest); a versão lista também um arquivo Flatpak",
          },
          {
            "Opção": "Site",
            Como: "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            "Opção": "Código-fonte",
            Como: "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            "Opção": "Política de privacidade",
            Como: "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            "Opção": "Imprint",
            Como: "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "Builds noturnos saem como pré-lançamentos; escolha a versão sem “nightly” no nome. O NodeTool Cloud, versão de navegador, está em alfa e exige conta.",
      },
      features: {
        id: "features",
        title: "O que ele faz",
        content: [
          "**Todos os itens são declarações do fabricante (README e documentação); nenhum foi testado.**",
        ],
        items: [
          "**Fluxos de nós:** ligue nós tipados de texto, imagem, vídeo e áudio, ou traga um fluxo do ComfyUI.",
          "**Agente:** monta e corrige fluxos e edita storyboards e linhas do tempo a partir de pedidos simples.",
          "**Editores:** linha do tempo de vídeo, esboço com camadas e máscaras, cena 3D e editor de jogos.",
          "**Extensões:** nós próprios em TypeScript ou Python.",
          "**Automação:** ferramenta de linha de comando, hospedagem própria com Docker e servidor MCP.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "Local ou nuvem",
        content: [
          "**Segundo a política de privacidade de 20 de dezembro de 2026, o app de computador mantém projetos, arquivos e chaves de API na sua máquina.** Ele verifica atualizações no GitHub, envia prompts aos provedores conectados e estatísticas de uso apenas se você ativar.",
        ],
        columns: [
          "Parte",
          "Onde roda",
        ],
        rows: [
          {
            Parte: "Projetos e arquivos (computador)",
            "Onde roda": "Sua máquina",
          },
          {
            Parte: "Modelos de Ollama, MLX, llama.cpp, vLLM, LM Studio",
            "Onde roda": "Sua máquina; exige hardware adequado",
          },
          {
            Parte: "Chaves de API ou assinaturas de provedores",
            "Onde roda": "Servidores do provedor",
          },
          {
            Parte: "NodeTool Cloud (alfa)",
            "Onde roda": "Servidores hospedados do fabricante",
          },
        ],
        note: "Assinaturas do Google são conectadas por uma extensão do NodeTool para Chrome no navegador já conectado à conta. O uso conta nos limites do plano; o PromptQuorum não verificou se os termos de cada provedor permitem esse tipo de uso.",
      },
      whoShouldUse: {
        id: "who",
        title: "Para quem é",
        items: [
          "**Criadores de vídeo e storyboard** que querem refazer uma tomada sem remontar tudo.",
          "**Desenvolvedores** que querem uma tela de código aberto para programar ou hospedar.",
          "**Menos indicado** para quem espera gerar imagem e vídeo totalmente offline em um computador fraco.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença",
        ],
        rows: [
          {
            App: "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Interface de nós focada em gerar imagens com modelos locais",
          },
          {
            App: "[Invoke AI](/pt/power-local-llm/invokeai-review)",
            Plataformas: "Windows, Linux, macOS",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Interface construída em torno da geração de imagens",
          },
          {
            App: "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            Plataformas: "Web, auto-hospedado no Linux",
            "Preço / licença": "Freemium / Apache-2.0 modificada",
            "Principal diferença": "Construtor de apps com LLM e busca em documentos, não de edição de mídia",
          },
        ],
        note: "Confira os termos atuais na página de cada projeto; nenhum foi testado contra o NodeTool.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O NodeTool precisa de placa de vídeo?",
            a: "Não para modelos hospedados. Segundo o fabricante, a GPU só importa quando você roda modelos abertos; modelos menores podem ficar lentos no processador.",
          },
          {
            q: "Um plano do Claude cria imagens?",
            a: "Não. Segundo o fabricante, um plano do Claude serve só para chat e agente; imagens exigem plano do ChatGPT ou Google e vídeo um plano do Google, ou então uma chave de API.",
          },
          {
            q: "O NodeTool acrescenta margem aos preços do provedor?",
            a: "O fabricante diz que não: com a sua chave, você paga direto ao provedor.",
          },
          {
            q: "Dá para usar o NodeTool a partir de um agente de código?",
            a: "Sim, o README descreve um servidor MCP com instalação em um único comando, por exemplo para Claude Code e Codex.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O NodeTool é um estúdio sob AGPL-3.0 em desenvolvimento ativo, com instaladores assinados para Mac e Windows, muitos editores e uma separação clara entre computador e nuvem. O porém: os resultados mais vistosos dependem de modelos hospedados; o uso totalmente local depende do seu hardware e de vários downloads. Serve a quem quer um projeto aberto para produzir mídia e escolher os modelos; para só gerar imagens localmente, uma ferramenta mais específica pode ser mais simples.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — páginas de produto, preços e perguntas frequentes",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — recursos, assinaturas e MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — instaladores, provedores e configuração local",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — mecanismos locais e lista de provedores",
          "[Privacy Policy](https://nodetool.ai/privacy) — tratamento de dados no computador e na nuvem",
          "[Imprint](https://nodetool.ai/imprint) — nome e endereço do responsável",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — versões, arquivos e datas",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[ComfyUI Review](/pt/power-local-llm/comfyui-review) — interface de nós para gerar imagens localmente.",
          "[Invoke AI Review](/pt/power-local-llm/invokeai-review) — app de geração de imagens com interface web.",
          "[Dify Review](/pt/power-local-llm/dify-ai-workflow-builder-review) — construtor de apps e fluxos com LLM.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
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
    theme: "Image & Video Generation",
    title: "NodeToolレビュー：ローカル実行の範囲を確認",
    seoTitle: "NodeToolレビュー：ローカル実行の範囲を確認",
    intro: "NodeToolは、エージェント、ノード型のワークフロー画面、複数のエディターを組み合わせた、映像・画像・音声向けのオープンソーススタジオです。本レビューは2026年12月25日に確認した公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはNodeToolをインストールもテストもしていません。",
    metaDescription: "NodeToolはMac・Windows・Linux向けの無料オープンソースAIスタジオです。自分のパソコンで動く範囲、外部アカウントが必要な範囲、制限を整理します。",
    twitterDescription: "NodeToolは無料のオープンソースですが、すべてがオフラインで動くわけではありません。自分のパソコンで動く範囲と必要なアカウントを整理します。",
    audience: "デスクトップでワークフロー型の制作環境を使いたい人で、どこまでが自分のパソコンで動くかを知りたい人",
    readTime: "7分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NodeTool レビュー",
    targetKeywords: [
      "nodetool 評判",
      "nodetool",
      "nodetool AIスタジオ",
      "nodetool ローカルモデル",
      "ノードワークフロー ローカルAI",
      "nodetool comfyui 違い",
      "nodetool ダウンロード",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeToolは、Ollamaなどのエンジンで自分のパソコン上のモデルを動かせる無料のデスクトップ向けスタジオですが、インストール直後はモデルが接続されていません。画像や動画を作るには、プロバイダーのアカウント、または追加のダウンロードとGPUを見込んでください。**",
    quickAnswerTop: {
      ja: {
        question: "NodeToolはオフラインで使えますか？",
        answer: "開発元によれば、ローカルのファイルと導入済みのローカルモデルを使うプロジェクトでは使えます。ホスト型モデル、モデルのダウンロード、その他のオンラインサービスには接続が必要です。",
        bullets: [
          "クラウドのモデルにはプロンプトや入力が送られます。",
          "ホスト型のNodeTool Cloudはアルファ版の別製品で、プロジェクトを開発元のサーバーに保存します。",
          "PromptQuorumによるテストはありません。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "早わかり",
        anchor: "quick-answer",
      },
      {
        label: "インストール前に",
        anchor: "before-you-install",
      },
      {
        label: "NodeToolとは",
        anchor: "what-is-nodetool",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "できること",
        anchor: "features",
      },
      {
        label: "ローカルとクラウド",
        anchor: "runs",
      },
      {
        label: "向いている人",
        anchor: "who",
      },
      {
        label: "代替ツールとの比較",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "まとめ",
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
            text: "NodeToolは、エージェントとノード画面で画像・動画・音声・テキストのワークフローをローカルまたはクラウドのモデルで組み立てる、無料のオープンソーススタジオです。",
          },
          {
            type: "plain-terms",
            text: "アプリを入れ、ローカルエンジンかAI企業のアカウントを接続して、作りたいものを言葉で指示するかノードでつなぎます。",
          },
        ],
        items: [
          "対応環境：macOS、Windows、Linuxのデスクトップアプリ。ライセンスはAGPL-3.0。",
          "ローカルエンジン：Ollama、Apple SiliconのMLX、llama.cpp、vLLM、LM Studio。",
          "バージョン：2026年12月18日の0.8.32。プロジェクトの最終変更は2026年12月25日。更新停止の警告は対象外です。",
          "開発元：サイトの運営者情報によれば、ベルリンのDavid Bührer氏。",
          "アカウント：自分のAPIキー、またはデスクトップアプリでのChatGPT、Claude、Googleのサブスクリプション。",
        ],
        callouts: [
          {
            type: "note",
            text: "2026年12月25日に確認した公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはNodeToolを実行していないため、品質と速度は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "NodeToolをインストールする前に",
        content: "**ダウンロードは無料ですが、何を生成できるかは接続するモデルで決まります。**",
        items: [
          "ダウンロードボタンからは分からない点：インストールガイドによると、プロバイダーを接続するまでエージェント、チャット、画像、動画、音声のノードはエラーになります。",
          "ローカルでの画像・動画生成にはGPUと、1つ数GBのモデルが必要です。Ollamaはチャットと埋め込み向けで、別途インストールします。",
          "Intel Macと、macOS 13以前のMacではMLXもHuggingFaceパックも動きません。",
          "注意：ホスト型プロバイダーは送った内容を受け取り、各社の料金で請求します。",
          "代替：画像ワークフローなら[ComfyUI](/ja/power-local-llm/comfyui-review)、LLMアプリなら[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)。",
          "このページの役割：ローカルとクラウドの切り分けとハードウェアの制限を一か所にまとめています。",
        ],
        note: "2026年12月25日に確認。PromptQuorumはNodeToolをインストールもテストもしていません。",
      },
      overview: {
        id: "what-is-nodetool",
        title: "NodeToolとは",
        content: [
          "**NodeToolは、1つのプロジェクトに絵コンテ、台本、タイムライン、スケッチ、3Dシーン、ゲーム、ノードグラフを持てるスタジオです。**エージェントは利用者と同じ書類を編集し、MCPサーバーでコーディングエージェントからも操作できます。",
          "ローカルエンジンを使えば、メディア制作でローカルAIを活用する方法の一つになります。クラウドのモデルも接続できます。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**NodeTool StudioはmacOS、Windows、Linux向けの無料インストーラーです。**",
        ],
        columns: [
          "項目",
          "内容",
        ],
        rows: [
          {
            "項目": "Mac",
            "内容": "[GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)からApple SiliconまたはIntel用のDMG。ドキュメントによれば署名・公証済み",
          },
          {
            "項目": "Windows",
            "内容": "[GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)から64ビット版のセットアップ.exe。ドキュメントによればコード署名済み",
          },
          {
            "項目": "Linux",
            "内容": "[GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)からAppImage。リリースにはFlatpakファイルもあります",
          },
          {
            "項目": "公式サイト",
            "内容": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            "項目": "運営者情報",
            "内容": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "ナイトリービルドはプレリリースとして公開されます。名前に「nightly」がない版を選んでください。ブラウザ版のNodeTool Cloudはアルファ版で、アカウントが必要です。",
      },
      features: {
        id: "features",
        title: "できること",
        content: [
          "**以下はREADMEとドキュメントに基づく開発元の説明で、いずれも未検証です。**",
        ],
        items: [
          "**ノードワークフロー**：テキスト、画像、動画、音声の型付きノードを接続。ComfyUIのワークフローも持ち込めます。",
          "**エージェント**：言葉の指示でワークフローの作成と修復、絵コンテやタイムラインの編集を行います。",
          "**エディター**：動画タイムライン、レイヤーとマスク対応のスケッチ、3Dシーン、ゲームエディター。",
          "**拡張**：TypeScriptまたはPythonの独自ノード。",
          "**自動化**：コマンドラインツール、Dockerでの自前運用、MCPサーバー。",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "ローカルとクラウド",
        content: [
          "**2026年12月20日付のプライバシーポリシーによると、デスクトップアプリはプロジェクト、ファイル、APIキーを利用者のパソコンに保存します。**GitHubで更新を確認し、接続したプロバイダーにプロンプトを送り、利用統計は有効にした場合のみ送信します。",
        ],
        columns: [
          "要素",
          "実行場所",
        ],
        rows: [
          {
            "要素": "プロジェクトとファイル（デスクトップ）",
            "実行場所": "自分のパソコン",
          },
          {
            "要素": "Ollama、MLX、llama.cpp、vLLM、LM Studioのモデル",
            "実行場所": "自分のパソコン（対応ハードウェアが必要）",
          },
          {
            "要素": "プロバイダーのAPIキーやサブスクリプション",
            "実行場所": "プロバイダーのサーバー",
          },
          {
            "要素": "NodeTool Cloud（アルファ版）",
            "実行場所": "開発元が運用するサーバー",
          },
        ],
        note: "Googleのサブスクリプションは、ログイン済みブラウザのNodeTool Chrome拡張機能を通じて接続します。利用分はプランの上限に含まれます。各社の規約がこの使い方を認めるかは、PromptQuorumは確認していません。",
      },
      whoShouldUse: {
        id: "who",
        title: "向いている人",
        items: [
          "**全体を作り直さず1カットだけやり直したい**映像・絵コンテ制作者。",
          "**スクリプト化や自前運用**ができるオープンソースの画面を求める開発者。",
          "**非力なパソコンで**画像や動画を完全オフライン生成したい人には不向きです。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツールとの比較",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い",
        ],
        rows: [
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "ローカルモデルの画像生成に重点を置くノード画面",
          },
          {
            "アプリ": "[Invoke AI](/ja/power-local-llm/invokeai-review)",
            "対応環境": "Windows、Linux、macOS",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "画像生成を中心にした画面",
          },
          {
            "アプリ": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "対応環境": "Web、Linuxで自前運用",
            "価格／ライセンス": "フリーミアム／改変版Apache-2.0",
            "主な違い": "メディア編集ではなくLLMアプリと文書検索の構築",
          },
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。NodeToolとの比較テストはしていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "NodeToolにGPUは必要ですか？",
            a: "ホスト型モデルには不要です。開発元によると、GPUが関係するのはオープンモデルを自分で動かす場合だけで、小さいモデルはCPUで遅く動くことがあります。",
          },
          {
            q: "Claudeのプランで画像を作れますか？",
            a: "作れません。開発元によると、Claudeのプランはチャットとエージェントのみで、画像にはChatGPTかGoogleのプラン、動画にはGoogleのプランが必要で、それ以外はAPIキーを使います。",
          },
          {
            q: "プロバイダーの料金に上乗せはありますか？",
            a: "開発元は上乗せしないとしています。自分のキーを使う場合はプロバイダーに直接支払います。",
          },
          {
            q: "コーディングエージェントから使えますか？",
            a: "はい。READMEには、Claude CodeやCodexなどに1つのコマンドで設定できるMCPサーバーが説明されています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "NodeToolは活発に開発されているAGPL-3.0のスタジオで、署名済みのMac・Windowsインストーラー、多彩なエディター、デスクトップとクラウドの明確な区分があります。注意点は、目立つ成果の多くがホスト型モデルに頼ることで、完全なローカル利用はハードウェアと複数のダウンロード次第です。開かれた形式で制作し、モデルを自分で選びたい人に向きます。ローカルで画像生成だけをしたいなら、用途を絞ったツールの方が簡単かもしれません。",
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — 製品ページ、料金、FAQ",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — 機能、サブスクリプション、MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — インストーラー、プロバイダー、ローカル設定",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — ローカルエンジンとプロバイダー一覧",
          "[Privacy Policy](https://nodetool.ai/privacy) — デスクトップとクラウドのデータ取り扱い",
          "[Imprint](https://nodetool.ai/imprint) — 運営者の名称と住所",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — バージョン、ファイル、日付",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ComfyUI Review](/ja/power-local-llm/comfyui-review) — ローカル画像生成向けのノード型画面。",
          "[Invoke AI Review](/ja/power-local-llm/invokeai-review) — Web画面を持つ画像生成アプリ。",
          "[Dify Review](/ja/power-local-llm/dify-ai-workflow-builder-review) — LLMアプリとワークフローの構築ツール。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。",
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
    theme: "Image & Video Generation",
    title: "NodeTool 评测：哪些功能可以在本地电脑运行",
    seoTitle: "NodeTool 评测：哪些功能可以在本地电脑运行",
    intro: "NodeTool 是一款面向影片、图像和音频的开源工作室，结合了智能体、节点式工作流画布和多个编辑器。本评测依据 2026 年 12 月 25 日读取的官方网站、文档和代码仓库；PromptQuorum 未安装或测试 NodeTool。",
    metaDescription: "NodeTool 是支持 Mac、Windows 和 Linux 的免费开源 AI 工作室。本文说明哪些功能在您的电脑上运行、哪些需要服务商账号，以及主要硬件限制和数据去向。",
    twitterDescription: "NodeTool 免费开源，但并非所有功能都能离线运行。哪些在您的电脑上完成、哪些需要服务商账号，看这里。",
    audience: "想在电脑上使用工作流创作环境、并需要知道哪些部分在本机运行的创作者和开发者",
    readTime: "阅读约7分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NodeTool 评测",
    targetKeywords: [
      "nodetool 评测",
      "nodetool",
      "nodetool AI工作室",
      "nodetool 本地模型",
      "节点工作流 本地AI",
      "nodetool 和 comfyui 区别",
      "nodetool 下载",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool 是一款免费的桌面工作室，可通过 Ollama 等引擎在您的电脑上运行模型，但全新安装时并未连接任何模型。要生成图片或视频，请预留服务商账号，或额外的下载和显卡。**",
    quickAnswerTop: {
      zh: {
        question: "NodeTool 能离线使用吗？",
        answer: "开发方称，使用本地文件和已安装本地模型的项目可以离线工作。托管模型、模型下载和其他在线服务仍需联网。",
        bullets: [
          "云端模型会收到您的提示词和输入。",
          "托管版 NodeTool Cloud 是单独的测试版产品，项目存放在开发方服务器上。",
          "PromptQuorum 未做测试。",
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
        label: "安装前须知",
        anchor: "before-you-install",
      },
      {
        label: "什么是 NodeTool",
        anchor: "what-is-nodetool",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "功能",
        anchor: "features",
      },
      {
        label: "本地还是云端",
        anchor: "runs",
      },
      {
        label: "适合谁",
        anchor: "who",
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
            text: "NodeTool 是一款免费开源工作室，由智能体和节点画布用本地或云端模型搭建图像、视频、音频和文本工作流。",
          },
          {
            type: "plain-terms",
            text: "安装一个应用，接入本地引擎或某家 AI 公司的账号，然后用语言描述或连接节点来制作内容。",
          },
        ],
        items: [
          "平台：macOS、Windows、Linux 桌面应用；许可证 AGPL-3.0。",
          "本地引擎：Ollama、Apple Silicon 上的 MLX、llama.cpp、vLLM 和 LM Studio。",
          "版本：2026 年 12 月 18 日的 0.8.32；项目最近一次改动为 2026 年 12 月 25 日。不适用停更警告。",
          "开发方：据网站法律声明，为柏林的 David Bührer。",
          "账号：自带 API 密钥，或在桌面应用中使用 ChatGPT、Claude、Google 订阅。",
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2026 年 12 月 25 日读取的官网、文档和代码仓库。PromptQuorum 未运行 NodeTool，因此不评价质量与速度。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 NodeTool 之前",
        content: "**下载免费；能生成什么取决于您接入的模型。**",
        items: [
          "下载按钮上看不出的一点：安装指南称，在接入服务商之前，智能体、聊天、图像、视频和语音节点会报错。",
          "本地生成图像和视频需要显卡以及每个数 GB 的模型；Ollama 负责聊天和向量嵌入，需单独安装。",
          "Intel 芯片的 Mac 以及 macOS 13 或更早版本无法运行 MLX 和 HuggingFace 组件包。",
          "注意：托管服务商会收到您发送的内容，并按各自价格收费。",
          "替代：图像工作流可看 [ComfyUI](/zh/power-local-llm/comfyui-review)，大模型应用可看 [Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)。",
          "本页补充：把本地与云端的划分和硬件限制集中在一处。",
        ],
        note: "读取日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 NodeTool。",
      },
      overview: {
        id: "what-is-nodetool",
        title: "什么是 NodeTool",
        content: [
          "**NodeTool 是一个工作室，一个项目可包含分镜、脚本、时间线、草图、3D 场景、游戏和节点图。**智能体编辑与您相同的文档，MCP 服务器还能让编程智能体操控它。",
          "借助本地引擎，它是把本地AI用于媒体创作的一种方式；同时也能接入云端模型。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**NodeTool Studio 是适用于 macOS、Windows 和 Linux 的免费安装包。**",
        ],
        columns: [
          "项目",
          "说明",
        ],
        rows: [
          {
            "项目": "Mac",
            "说明": "从 [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest) 下载 Apple Silicon 或 Intel 版 DMG；文档称已签名并公证",
          },
          {
            "项目": "Windows",
            "说明": "从 [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest) 下载 64 位安装程序 .exe；文档称已做代码签名",
          },
          {
            "项目": "Linux",
            "说明": "从 [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest) 下载 AppImage；发布页另列有 Flatpak 文件",
          },
          {
            "项目": "官方网站",
            "说明": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            "项目": "隐私政策",
            "说明": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            "项目": "法律声明",
            "说明": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "每夜构建以预发布形式提供，请选择名称中不含“nightly”的版本。浏览器版 NodeTool Cloud 处于 alpha 测试，需要账号。",
      },
      features: {
        id: "features",
        title: "功能",
        content: [
          "**以下均为开发方在 README 和文档中的说明，均未经测试。**",
        ],
        items: [
          "**节点工作流：**连接文本、图像、视频、音频的类型化节点，也可导入 ComfyUI 工作流。",
          "**智能体：**按自然语言要求创建和修复工作流，编辑分镜和时间线。",
          "**编辑器：**视频时间线、带图层和蒙版的草图、3D 场景与游戏编辑器。",
          "**扩展：**用 TypeScript 或 Python 编写自定义节点。",
          "**自动化：**命令行工具、用 Docker 自行部署以及 MCP 服务器。",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "本地还是云端",
        content: [
          "**据 2026 年 12 月 20 日的隐私政策，桌面应用将项目、文件和 API 密钥保存在您的电脑上。**它会向 GitHub 检查更新，把提示词发给您接入的服务商，使用统计只有在您开启后才发送。",
        ],
        columns: [
          "部分",
          "运行位置",
        ],
        rows: [
          {
            "部分": "项目和文件（桌面版）",
            "运行位置": "您的电脑",
          },
          {
            "部分": "Ollama、MLX、llama.cpp、vLLM、LM Studio 模型",
            "运行位置": "您的电脑；需要合适硬件",
          },
          {
            "部分": "服务商 API 密钥或订阅",
            "运行位置": "服务商的服务器",
          },
          {
            "部分": "NodeTool Cloud（alpha）",
            "运行位置": "开发方托管的服务器",
          },
        ],
        note: "Google 订阅通过 NodeTool 的 Chrome 扩展在已登录的浏览器中接入。使用量计入套餐额度；各服务商条款是否允许这种用法，PromptQuorum 未核实。",
      },
      whoShouldUse: {
        id: "who",
        title: "适合谁",
        items: [
          "**视频和分镜创作者：**想只重做一个镜头而不必整体重建。",
          "**开发者：**需要可脚本化或可自行部署的开源画布。",
          "**不太适合**希望在低配电脑上完全离线生成图像和视频的人。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代工具",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别",
        ],
        rows: [
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可": "免费 / GPL-3.0",
            "主要区别": "侧重用本地模型生成图像的节点界面",
          },
          {
            "应用": "[Invoke AI](/zh/power-local-llm/invokeai-review)",
            "平台": "Windows、Linux、macOS",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "围绕图像生成设计的界面",
          },
          {
            "应用": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "平台": "网页、Linux 自行部署",
            "价格 / 许可": "免费增值 / 修改版 Apache-2.0",
            "主要区别": "用于搭建大模型应用和文档检索，而非媒体编辑",
          },
        ],
        note: "请在各项目页面核对最新条款；未将它们与 NodeTool 做过对比测试。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "NodeTool 需要显卡吗？",
            a: "使用托管模型不需要。开发方称，只有自己运行开放权重模型时显卡才重要，小模型在处理器上可能较慢。",
          },
          {
            q: "Claude 订阅能生成图片吗？",
            a: "不能。开发方称，Claude 订阅只用于聊天和智能体；图像需要 ChatGPT 或 Google 订阅，视频需要 Google 订阅，否则需服务商密钥。",
          },
          {
            q: "NodeTool 会在服务商价格上加价吗？",
            a: "开发方称不加价：使用自己的密钥时直接向服务商付费。",
          },
          {
            q: "可以从编程智能体里使用吗？",
            a: "可以。README 介绍了 MCP 服务器，可用一条命令为 Claude Code、Codex 等完成配置。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "NodeTool 是一款持续活跃开发的 AGPL-3.0 工作室，有签名的 Mac 和 Windows 安装包、丰富的编辑器，桌面与云端划分清楚。需要注意的是，最显眼的成果多依赖托管模型；完全本地使用取决于您的硬件和多项下载。适合想用开放项目格式做媒体创作、愿意自己挑模型的人；只想本地生成图片，功能更专一的工具可能更简单。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — 产品页面、价格和常见问题",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — 功能、订阅与 MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — 安装包、服务商和本地配置",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — 本地引擎与服务商列表",
          "[Privacy Policy](https://nodetool.ai/privacy) — 桌面版与云端的数据处理",
          "[Imprint](https://nodetool.ai/imprint) — 开发方名称和地址",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — 版本、文件和日期",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[ComfyUI Review](/zh/power-local-llm/comfyui-review) — 用于本地图像生成的节点式界面。",
          "[Invoke AI Review](/zh/power-local-llm/invokeai-review) — 带网页界面的图像生成应用。",
          "[Dify Review](/zh/power-local-llm/dify-ai-workflow-builder-review) — 大模型应用与工作流搭建工具。",
          "[本地AI软件目录](/zh/directory) — 本地AI工具完整目录。",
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
    theme: "Image & Video Generation",
    title: "مراجعة NodeTool: ماذا يعمل محلياً وماذا يحتاج حساباً",
    seoTitle: "مراجعة NodeTool: ماذا يعمل محلياً وماذا يحتاج حساباً",
    intro: "NodeTool استوديو مفتوح المصدر للأفلام والصور والصوت يجمع وكيلاً ذكياً ولوحة سير عمل قائمة على العقد وعدة محررات. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum أداة NodeTool ولم يختبرها.",
    metaDescription: "NodeTool استوديو ذكاء اصطناعي مجاني مفتوح المصدر لأنظمة Mac وWindows وLinux. ما يعمل على حاسوبك، وما يحتاج حساب مزود، وأبرز القيود.",
    twitterDescription: "NodeTool مجاني ومفتوح المصدر، لكن ليس كل شيء يعمل دون اتصال. ما يُنفَّذ على حاسوبك وما يحتاج حساب مزود.",
    audience: "المبدعون والمطورون الذين يريدون استوديو سير عمل على الحاسوب ويحتاجون إلى معرفة ما يعمل على أجهزتهم",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة NodeTool",
    targetKeywords: [
      "مراجعة nodetool",
      "nodetool",
      "استوديو nodetool للذكاء الاصطناعي",
      "nodetool نماذج محلية",
      "سير عمل بالعقد ذكاء اصطناعي محلي",
      "nodetool مقابل comfyui",
      "تحميل nodetool",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool استوديو مكتبي مجاني يستطيع تشغيل النماذج على حاسوبك عبر محركات مثل Ollama، لكن التثبيت الجديد لا يكون فيه أي نموذج موصول.** **لإنشاء الصور أو الفيديو، توقّع حساباً لدى مزود، أو تنزيلات إضافية وبطاقة رسوميات.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل NodeTool دون اتصال؟",
        answer: "وفق المطوّر نعم، في المشاريع التي تستخدم ملفات محلية ونماذج محلية مثبتة مسبقاً. أما النماذج المستضافة وتنزيل النماذج والخدمات الأخرى عبر الإنترنت فتحتاج إلى اتصال.",
        bullets: [
          "النماذج السحابية تستقبل مطالباتك ومدخلاتك.",
          "NodeTool Cloud المستضاف منتج منفصل في مرحلة ألفا ويخزن المشاريع على خوادم المطوّر.",
          "لا اختبار من PromptQuorum.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install",
      },
      {
        label: "ما هو NodeTool؟",
        anchor: "what-is-nodetool",
      },
      {
        label: "الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "ماذا يفعل",
        anchor: "features",
      },
      {
        label: "محلي أم سحابي",
        anchor: "runs",
      },
      {
        label: "لمن يناسب",
        anchor: "who",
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
        label: "الحكم",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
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
            text: "NodeTool استوديو مجاني مفتوح المصدر يبني فيه وكيل ولوحة عقد مسارات عمل للصور والفيديو والصوت والنص بنماذج محلية أو سحابية.",
          },
          {
            type: "plain-terms",
            text: "تثبّت تطبيقاً وتصل محركاً محلياً أو حساباً لدى شركة ذكاء اصطناعي، ثم تصف ما تريد إنتاجه أو توصّله بالعقد.",
          },
        ],
        items: [
          "المنصات: تطبيق مكتبي لأنظمة macOS وWindows وLinux؛ الترخيص AGPL-3.0.",
          "المحركات المحلية: Ollama وMLX على Apple Silicon وllama.cpp وvLLM وLM Studio.",
          "الإصدار: 0.8.32 بتاريخ 18 ديسمبر 2026، وآخر تغيير في المشروع 25 ديسمبر 2026. لا ينطبق تحذير التوقف.",
          "الجهة المطوّرة: David Bührer في برلين وفق البيانات القانونية للموقع.",
          "الحسابات: مفاتيح API خاصة بك، أو اشتراك ChatGPT أو Claude أو Google في التطبيق المكتبي.",
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى الموقع الرسمي والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026. لم يشغّل PromptQuorum أداة NodeTool، فلا تقييم للجودة أو السرعة.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت NodeTool",
        content: "**التنزيل مجاني، وما تستطيع توليده يعتمد على النماذج التي تصلها.**",
        items: [
          "ما لا يظهر على زر التنزيل: وفق دليل التثبيت، تفشل عقد الوكيل والمحادثة والصور والفيديو والكلام حتى يُوصل مزود.",
          "الصور والفيديو محلياً تحتاج بطاقة رسوميات ونماذج بحجم عدة GB لكل منها؛ أما Ollama فيغطي المحادثة والتضمينات ويُثبَّت منفصلاً.",
          "أجهزة Mac بمعالج Intel وأجهزة macOS 13 أو أقدم لا تشغّل MLX ولا حزمة HuggingFace.",
          "انتبه: المزودون المستضافون يستقبلون ما ترسله ويحاسبونك بأسعارهم.",
          "البدائل: [ComfyUI](/ar/power-local-llm/comfyui-review) لمسارات الصور، و[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) لتطبيقات LLM.",
          "ما تضيفه هذه الصفحة: الفصل بين المحلي والسحابي وحدود العتاد في مكان واحد.",
        ],
        note: "قُرئ في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum أداة NodeTool ولم يختبرها.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "ما هو NodeTool؟",
        content: [
          "**NodeTool استوديو يمكن أن يضم مشروعه لوحة قصصية ونصاً وخطاً زمنياً ورسماً ومشهداً ثلاثي الأبعاد ولعبة ومخطط عقد.** يعدّل الوكيل المستندات نفسها التي تعدّلها، ويتيح خادم MCP لوكلاء البرمجة التحكم فيه.",
          "وبمحركاته المحلية يُعد طريقة لاستخدام الذكاء الاصطناعي المحلي في إنتاج الوسائط، إلى جانب النماذج السحابية التي يصلها أيضاً.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**NodeTool Studio مثبّت مجاني لأنظمة macOS وWindows وLinux.**",
        ],
        columns: [
          "الخيار",
          "الطريقة",
        ],
        rows: [
          {
            "الخيار": "Mac",
            "الطريقة": "ملف DMG لـ Apple Silicon أو Intel من [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)؛ موقّع وموثّق وفق التوثيق",
          },
          {
            "الخيار": "Windows",
            "الطريقة": "ملف تثبيت .exe (64 بت) من [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)؛ موقّع رقمياً وفق التوثيق",
          },
          {
            "الخيار": "Linux",
            "الطريقة": "ملف AppImage من [GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)؛ ويتضمن الإصدار أيضاً ملف Flatpak",
          },
          {
            "الخيار": "الموقع",
            "الطريقة": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "الطريقة": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "الطريقة": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            "الخيار": "البيانات القانونية",
            "الطريقة": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "تُنشر البنى الليلية كإصدارات تمهيدية؛ اختر الإصدار الذي لا يحمل «nightly» في اسمه. نسخة المتصفح NodeTool Cloud في مرحلة ألفا وتحتاج حساباً.",
      },
      features: {
        id: "features",
        title: "ماذا يفعل",
        content: [
          "**كل البنود تصريحات من المطوّر في README والتوثيق، ولم يُختبر أي منها.**",
        ],
        items: [
          "**مسارات العقد:** وصل عقد محددة الأنواع للنص والصور والفيديو والصوت، أو استيراد مسار من ComfyUI.",
          "**الوكيل:** يبني المسارات ويصلحها ويعدّل اللوحات القصصية والخطوط الزمنية بطلبات بسيطة.",
          "**المحررات:** خط زمني للفيديو، ورسم بطبقات وأقنعة، ومشهد ثلاثي الأبعاد، ومحرر ألعاب.",
          "**التوسعة:** عقد مخصصة بلغة TypeScript أو Python.",
          "**الأتمتة:** أداة سطر أوامر واستضافة ذاتية باستخدام Docker وخادم MCP.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "محلي أم سحابي",
        content: [
          "**وفق سياسة الخصوصية بتاريخ 20 ديسمبر 2026، يحتفظ التطبيق المكتبي بالمشاريع والملفات ومفاتيح API على حاسوبك.** ويتحقق من التحديثات لدى GitHub، ويرسل المطالبات إلى المزودين الموصولين، ولا يرسل إحصاءات الاستخدام إلا إذا فعّلتها.",
        ],
        columns: [
          "الجزء",
          "مكان التشغيل",
        ],
        rows: [
          {
            "الجزء": "المشاريع والملفات (المكتبي)",
            "مكان التشغيل": "حاسوبك",
          },
          {
            "الجزء": "نماذج Ollama وMLX وllama.cpp وvLLM وLM Studio",
            "مكان التشغيل": "حاسوبك؛ يلزم عتاد مناسب",
          },
          {
            "الجزء": "مفاتيح API أو اشتراكات المزودين",
            "مكان التشغيل": "خوادم المزود",
          },
          {
            "الجزء": "NodeTool Cloud (ألفا)",
            "مكان التشغيل": "خوادم يستضيفها المطوّر",
          },
        ],
        note: "تُوصل اشتراكات Google عبر إضافة NodeTool لمتصفح Chrome في المتصفح المسجَّل الدخول. يُحتسب الاستخدام من حدود خطتك؛ ولم يتحقق PromptQuorum من أن شروط كل مزود تسمح بهذا النوع من الاستخدام.",
      },
      whoShouldUse: {
        id: "who",
        title: "لمن يناسب",
        items: [
          "**صانعو الفيديو واللوحات القصصية** الذين يريدون إعادة لقطة واحدة دون إعادة بناء العمل.",
          "**المطورون** الذين يريدون لوحة مفتوحة المصدر قابلة للبرمجة أو للاستضافة الذاتية.",
          "**أقل ملاءمة** لمن يتوقع توليد صور وفيديو دون اتصال كلياً على حاسوب ضعيف.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي",
        ],
        rows: [
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "واجهة عقد تركز على توليد الصور بنماذج محلية",
          },
          {
            "التطبيق": "[Invoke AI](/ar/power-local-llm/invokeai-review)",
            "المنصات": "Windows وLinux وmacOS",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "واجهة مبنية حول توليد الصور",
          },
          {
            "التطبيق": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "المنصات": "الويب، واستضافة ذاتية على Linux",
            "السعر / الترخيص": "مجاني مع مزايا مدفوعة / Apache-2.0 معدّل",
            "الفرق الأساسي": "أداة لبناء تطبيقات LLM والبحث في المستندات لا لتحرير الوسائط",
          },
        ],
        note: "تحقق من الشروط الحالية في صفحة كل مشروع؛ لم يُختبر أي منها مقابل NodeTool.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يحتاج NodeTool إلى بطاقة رسوميات؟",
            a: "ليس مع النماذج المستضافة. يقول المطوّر إن GPU يهم فقط عند تشغيل النماذج المفتوحة بنفسك، وقد تعمل النماذج الصغيرة ببطء على المعالج.",
          },
          {
            q: "هل تنشئ خطة Claude صوراً؟",
            a: "لا. وفق المطوّر، تغطي خطة Claude المحادثة والوكيل فقط؛ الصور تحتاج خطة ChatGPT أو Google، والفيديو خطة Google، وإلا فمفتاح API.",
          },
          {
            q: "هل يضيف NodeTool هامشاً على أسعار المزود؟",
            a: "يقول المطوّر إنه لا يضيف: باستخدام مفتاحك تدفع للمزود مباشرة.",
          },
          {
            q: "هل يمكن استخدامه من وكيل برمجة؟",
            a: "نعم، يصف README خادم MCP يُعدّ بأمر واحد لأدوات مثل Claude Code وCodex.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "NodeTool استوديو بترخيص AGPL-3.0 قيد التطوير النشط، بمثبّتات موقّعة لأنظمة Mac وWindows، ومحررات عديدة، وفصل واضح بين المكتبي والسحابي. العيب أن أبرز نتائجه تعتمد على نماذج مستضافة، أما الاستخدام المحلي الكامل فيتوقف على عتادك وعدة تنزيلات. يناسب من يريد مشروعاً مفتوحاً لإنتاج الوسائط واختيار نماذجه بنفسه؛ ومن يريد توليد الصور محلياً فقط قد يجد أداة أكثر تخصصاً أبسط.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — صفحات المنتج والأسعار والأسئلة الشائعة",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — الميزات والاشتراكات وMCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — المثبّتات والمزودون والإعداد المحلي",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — المحركات المحلية وقائمة المزودين",
          "[Privacy Policy](https://nodetool.ai/privacy) — معالجة البيانات في المكتبي والسحابي",
          "[Imprint](https://nodetool.ai/imprint) — اسم الجهة المطوّرة وعنوانها",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — الإصدارات والملفات والتواريخ",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[ComfyUI Review](/ar/power-local-llm/comfyui-review) — واجهة عقد لتوليد الصور محلياً.",
          "[Invoke AI Review](/ar/power-local-llm/invokeai-review) — تطبيق لتوليد الصور بواجهة ويب.",
          "[Dify Review](/ar/power-local-llm/dify-ai-workflow-builder-review) — أداة لبناء تطبيقات LLM ومسارات العمل.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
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
    theme: "Image & Video Generation",
    title: "NodeTool 리뷰: 로컬에서 되는 것과 안 되는 것",
    seoTitle: "NodeTool 리뷰: 로컬에서 되는 것과 안 되는 것",
    intro: "NodeTool은 에이전트, 노드 기반 워크플로 캔버스, 여러 편집기를 결합한 영상·이미지·오디오용 오픈소스 스튜디오입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 NodeTool을 설치하거나 시험하지 않았습니다.",
    metaDescription: "NodeTool은 Mac, Windows, Linux용 무료 오픈소스 AI 스튜디오입니다. 내 컴퓨터에서 실행되는 부분, 외부 계정이 필요한 부분, 하드웨어 제한을 정리합니다.",
    twitterDescription: "NodeTool은 무료 오픈소스지만 모든 기능이 오프라인은 아닙니다. 내 컴퓨터에서 되는 것과 계정이 필요한 것을 정리합니다.",
    audience: "데스크톱에서 워크플로 제작 환경을 쓰려 하며 어느 부분이 내 컴퓨터에서 실행되는지 알아야 하는 창작자와 개발자",
    readTime: "7분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NodeTool 리뷰",
    targetKeywords: [
      "nodetool 리뷰",
      "nodetool",
      "nodetool AI 스튜디오",
      "nodetool 로컬 모델",
      "노드 워크플로 로컬 AI",
      "nodetool comfyui 비교",
      "nodetool 다운로드",
    ],
    current_models_mentioned: [
      "Ollama models",
      "MLX models",
      "GGUF models",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Mac",
      "GPU",
    ],
    leadAnswerBlock: "**NodeTool은 Ollama 같은 엔진으로 내 컴퓨터에서 모델을 실행할 수 있는 무료 데스크톱 스튜디오지만, 새로 설치하면 연결된 모델이 없습니다.** **이미지나 영상을 만들려면 제공업체 계정, 또는 추가 다운로드와 그래픽 카드를 준비해야 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "NodeTool은 오프라인에서 작동합니까?",
        answer: "개발사에 따르면 로컬 파일과 이미 설치한 로컬 모델을 쓰는 프로젝트는 가능합니다. 호스팅 모델, 모델 다운로드, 기타 온라인 서비스에는 여전히 연결이 필요합니다.",
        bullets: [
          "클라우드 모델에는 프롬프트와 입력이 전송됩니다.",
          "호스팅형 NodeTool Cloud는 별도의 알파 제품이며 프로젝트를 개발사 서버에 저장합니다.",
          "PromptQuorum의 시험은 없습니다.",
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
        label: "설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "NodeTool이란",
        anchor: "what-is-nodetool",
      },
      {
        label: "이용 방법",
        anchor: "get-it",
      },
      {
        label: "주요 기능",
        anchor: "features",
      },
      {
        label: "로컬과 클라우드",
        anchor: "runs",
      },
      {
        label: "추천 대상",
        anchor: "who",
      },
      {
        label: "대안 비교",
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
        label: "함께 읽기",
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
            text: "NodeTool은 에이전트와 노드 캔버스가 로컬 또는 클라우드 모델로 이미지·영상·오디오·텍스트 워크플로를 만드는 무료 오픈소스 스튜디오입니다.",
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 로컬 엔진이나 AI 회사 계정을 연결한 뒤, 만들고 싶은 것을 말로 설명하거나 노드로 연결합니다.",
          },
        ],
        items: [
          "플랫폼: macOS, Windows, Linux 데스크톱 앱. 라이선스는 AGPL-3.0.",
          "로컬 엔진: Ollama, Apple Silicon의 MLX, llama.cpp, vLLM, LM Studio.",
          "버전: 2026년 12월 18일의 0.8.32이며, 프로젝트 마지막 변경은 2026년 12월 25일입니다. 중단 경고 대상이 아닙니다.",
          "개발 주체: 사이트 법적 고지에 따르면 베를린의 David Bührer.",
          "계정: 직접 발급한 API 키, 또는 데스크톱 앱에서의 ChatGPT, Claude, Google 구독.",
        ],
        callouts: [
          {
            type: "note",
            text: "2026년 12월 25일에 확인한 공식 사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 NodeTool을 실행하지 않았으므로 품질과 속도는 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "NodeTool을 설치하기 전에",
        content: "**다운로드는 무료이며, 무엇을 생성할 수 있는지는 연결하는 모델에 달려 있습니다.**",
        items: [
          "다운로드 버튼만으로는 알 수 없는 점: 설치 안내에 따르면 제공업체를 연결하기 전에는 에이전트, 채팅, 이미지, 영상, 음성 노드가 오류를 냅니다.",
          "로컬 이미지·영상 생성에는 그래픽 카드와 각각 수 GB의 모델이 필요합니다. Ollama는 채팅과 임베딩을 담당하며 따로 설치합니다.",
          "Intel Mac과 macOS 13 이하의 Mac은 MLX와 HuggingFace 팩을 실행할 수 없습니다.",
          "주의: 호스팅 제공업체는 보낸 내용을 받으며 각자의 가격으로 청구합니다.",
          "대안: 이미지 워크플로는 [ComfyUI](/ko/power-local-llm/comfyui-review), LLM 앱은 [Dify](/ko/power-local-llm/dify-ai-workflow-builder-review).",
          "이 페이지가 더하는 것: 로컬과 클라우드의 구분과 하드웨어 제한을 한곳에 정리했습니다.",
        ],
        note: "2026년 12월 25일 확인. PromptQuorum은 NodeTool을 설치하거나 시험하지 않았습니다.",
      },
      overview: {
        id: "what-is-nodetool",
        title: "NodeTool이란",
        content: [
          "**NodeTool은 한 프로젝트에 스토리보드, 대본, 타임라인, 스케치, 3D 장면, 게임, 노드 그래프를 담을 수 있는 스튜디오입니다.** 에이전트는 사용자와 같은 문서를 편집하며, MCP 서버를 통해 코딩 에이전트도 조작할 수 있습니다.",
          "로컬 엔진을 쓰면 미디어 작업에 로컬 AI를 활용하는 방법 중 하나가 되며, 클라우드 모델도 연결할 수 있습니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "이용 방법",
        content: [
          "**NodeTool Studio는 macOS, Windows, Linux용 무료 설치 프로그램입니다.**",
        ],
        columns: [
          "항목",
          "내용",
        ],
        rows: [
          {
            "항목": "Mac",
            "내용": "[GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)에서 Apple Silicon 또는 Intel용 DMG. 문서에 따르면 서명·공증됨",
          },
          {
            "항목": "Windows",
            "내용": "[GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)에서 64비트 설치 .exe. 문서에 따르면 코드 서명됨",
          },
          {
            "항목": "Linux",
            "내용": "[GitHub Releases](https://github.com/nodetool-ai/nodetool/releases/latest)에서 AppImage. 릴리스에는 Flatpak 파일도 있음",
          },
          {
            "항목": "공식 사이트",
            "내용": "[nodetool.ai](https://nodetool.ai/)",
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/nodetool-ai/nodetool)",
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[nodetool.ai/privacy](https://nodetool.ai/privacy)",
          },
          {
            "항목": "법적 고지",
            "내용": "[nodetool.ai/imprint](https://nodetool.ai/imprint)",
          },
        ],
        note: "나이틀리 빌드는 프리릴리스로 게시되므로 이름에 “nightly”가 없는 버전을 고르세요. 브라우저판 NodeTool Cloud는 알파 단계이며 계정이 필요합니다.",
      },
      features: {
        id: "features",
        title: "주요 기능",
        content: [
          "**아래 항목은 모두 README와 문서에 있는 개발사 설명이며 시험하지 않았습니다.**",
        ],
        items: [
          "**노드 워크플로:** 텍스트, 이미지, 영상, 오디오의 타입 노드를 연결하거나 ComfyUI 워크플로를 가져옵니다.",
          "**에이전트:** 간단한 요청으로 워크플로를 만들고 고치며 스토리보드와 타임라인을 편집합니다.",
          "**편집기:** 영상 타임라인, 레이어와 마스크를 지원하는 스케치, 3D 장면, 게임 편집기.",
          "**확장:** TypeScript 또는 Python 사용자 노드.",
          "**자동화:** 명령줄 도구, Docker 자체 호스팅, MCP 서버.",
        ],
      },
      runs: {
        id: "runs",
        itemHeadings: true,
        title: "로컬과 클라우드",
        content: [
          "**2026년 12월 20일자 개인정보 처리방침에 따르면 데스크톱 앱은 프로젝트, 파일, API 키를 내 컴퓨터에 보관합니다.** GitHub에서 업데이트를 확인하고, 연결한 제공업체에 프롬프트를 보내며, 사용 통계는 켠 경우에만 전송합니다.",
        ],
        columns: [
          "구성 요소",
          "실행 위치",
        ],
        rows: [
          {
            "구성 요소": "프로젝트와 파일(데스크톱)",
            "실행 위치": "내 컴퓨터",
          },
          {
            "구성 요소": "Ollama, MLX, llama.cpp, vLLM, LM Studio 모델",
            "실행 위치": "내 컴퓨터(적합한 하드웨어 필요)",
          },
          {
            "구성 요소": "제공업체 API 키 또는 구독",
            "실행 위치": "제공업체 서버",
          },
          {
            "구성 요소": "NodeTool Cloud(알파)",
            "실행 위치": "개발사가 호스팅하는 서버",
          },
        ],
        note: "Google 구독은 로그인된 브라우저의 NodeTool Chrome 확장 프로그램으로 연결합니다. 사용량은 요금제 한도에 포함됩니다. 각 제공업체 약관이 이런 이용 방식을 허용하는지는 PromptQuorum이 확인하지 않았습니다.",
      },
      whoShouldUse: {
        id: "who",
        title: "추천 대상",
        items: [
          "**전체를 다시 만들지 않고 한 컷만 다시 작업하려는** 영상·스토리보드 제작자.",
          "**스크립트나 자체 호스팅이 가능한** 오픈소스 캔버스를 원하는 개발자.",
          "**저사양 컴퓨터에서** 이미지와 영상을 완전히 오프라인으로 생성하려는 사람에게는 덜 맞습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안 비교",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이",
        ],
        rows: [
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "로컬 모델 이미지 생성에 중점을 둔 노드 인터페이스",
          },
          {
            "앱": "[Invoke AI](/ko/power-local-llm/invokeai-review)",
            "플랫폼": "Windows, Linux, macOS",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "이미지 생성을 중심으로 한 인터페이스",
          },
          {
            "앱": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "플랫폼": "웹, Linux 자체 호스팅",
            "가격 / 라이선스": "부분 유료 / 수정 Apache-2.0",
            "주요 차이": "미디어 편집이 아닌 LLM 앱과 문서 검색 구축 도구",
          },
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하세요. NodeTool과 비교 시험하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "NodeTool에 그래픽 카드가 필요합니까?",
            a: "호스팅 모델에는 필요 없습니다. 개발사는 공개 가중치 모델을 직접 실행할 때만 GPU가 중요하며 작은 모델은 프로세서에서 느릴 수 있다고 설명합니다.",
          },
          {
            q: "Claude 요금제로 이미지를 만들 수 있습니까?",
            a: "아니요. 개발사에 따르면 Claude 요금제는 채팅과 에이전트만 실행하며, 이미지에는 ChatGPT 또는 Google 요금제, 영상에는 Google 요금제가 필요하며, 그 외에는 API 키를 사용합니다.",
          },
          {
            q: "NodeTool은 제공업체 가격에 마진을 붙입니까?",
            a: "개발사는 붙이지 않는다고 밝힙니다. 자신의 키를 쓰면 제공업체에 직접 지불합니다.",
          },
          {
            q: "코딩 에이전트에서 사용할 수 있습니까?",
            a: "네. README는 Claude Code, Codex 등에 명령 하나로 설정하는 MCP 서버를 설명합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "NodeTool은 활발히 개발 중인 AGPL-3.0 스튜디오로, 서명된 Mac·Windows 설치 파일과 다양한 편집기를 갖추고 데스크톱과 클라우드가 분명히 나뉩니다. 단점은 눈에 띄는 결과물의 상당수가 호스팅 모델에 의존하며, 완전한 로컬 사용은 하드웨어와 여러 다운로드에 달려 있다는 점입니다. 열린 프로젝트 형식으로 미디어를 만들고 모델을 직접 고르려는 사람에게 맞고, 로컬 이미지 생성만 원한다면 범위가 좁은 도구가 더 간단할 수 있습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[nodetool.ai](https://nodetool.ai/) — 제품 페이지, 가격, 자주 묻는 질문",
          "[README](https://github.com/nodetool-ai/nodetool#readme) — 기능, 구독, MCP",
          "[installation.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) — 설치 파일, 제공업체, 로컬 설정",
          "[models-and-providers.md](https://github.com/nodetool-ai/nodetool/blob/main/docs/models-and-providers.md) — 로컬 엔진과 제공업체 목록",
          "[Privacy Policy](https://nodetool.ai/privacy) — 데스크톱과 클라우드의 데이터 처리",
          "[Imprint](https://nodetool.ai/imprint) — 개발 주체의 이름과 주소",
          "[Releases](https://github.com/nodetool-ai/nodetool/releases) — 버전, 파일, 날짜",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[ComfyUI Review](/ko/power-local-llm/comfyui-review) — 로컬 이미지 생성을 위한 노드 인터페이스.",
          "[Invoke AI Review](/ko/power-local-llm/invokeai-review) — 웹 인터페이스를 갖춘 이미지 생성 앱.",
          "[Dify Review](/ko/power-local-llm/dify-ai-workflow-builder-review) — LLM 앱·워크플로 구축 도구.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
