// Auto-generated from src/lib/local-llms/content.ts
// Slug: local-llms-with-vscode-cursor
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'annual',
    theme: 'Tools & Interfaces',
    title: 'Local LLMs With VS Code and Cursor (Now Grok Build): Setup Guide',
    dateModified: '2026-12-11',
    seoTitle: 'Local LLMs in VS Code and Cursor: 2026 Setup Guide',
    intro: 'For a local setup in VS Code, use [Cline](https://docs.cline.bot/running-models-locally/overview) (Apache 2.0) with Ollama or LM Studio for chat and agent tasks, and [llama.vscode](https://github.com/ggml-org/llama.vscode) for Tab completion. Continue.dev is discontinued: its repository is read-only and the final release was v2.0.0 on June 19, 2026. Cursor was [renamed Grok Build](https://grok.com/news/cursor-is-now-grok-build) on November 30, 2026; its Tab completion and request routing stay on Grok Build servers. This guide covers setup, model sizes and hardware.',
    metaDescription: 'Run a local LLM in VS Code with Cline and llama.vscode: setup, model sizes, hardware, and what Grok Build (formerly Cursor) can and cannot do locally.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**In VS Code, Cline with Ollama handles local chat and agent tasks, and llama.vscode adds local Tab completion. Grok Build (formerly Cursor) documents no local-model setup.**',
    audience: 'Developers familiar with Ollama or LM Studio optimizing local LLM workflows',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local code completion',
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Grok Build (formerly Cursor)',
        anchor: '#cursor-editor',
      },
      {
        label: 'Models for Code',
        anchor: '#best-models',
      },
      {
        label: 'Hardware and Memory',
        anchor: '#performance',
      },
      {
        label: 'Tab Completion With llama.vscode',
        anchor: '#advanced',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Common Questions',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'In VS Code you can run a local model with Cline (chat and agent) and llama.vscode (Tab completion); Grok Build, formerly Cursor, is not a local option.',
          },
          {
            type: 'plain-terms',
            text: 'Instead of sending your code to a cloud AI service, you run the model on your own computer. Cline is a free extension that reads and edits files with your approval. llama.vscode suggests code as you type.',
          },
        ],
        items: [
          'Cline connects to Ollama (port 11434) or LM Studio (port 1234); it is an agent, not Tab completion.',
          'llama.vscode provides local Tab completion through llama.cpp.',
          'Cursor is now Grok Build. Your own API keys work with chat models only, and Tab completion keeps using its built-in models ([documentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'Continue.dev is read-only and receives no fixes or security updates.',
          'Choose the model size by your memory: larger models need more VRAM or RAM.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'How to Set Up Cline With Ollama in VS Code?',
        content: 'Cline is an open-source coding agent. Its [local models documentation](https://docs.cline.bot/running-models-locally/overview) covers Ollama and LM Studio. **Cline [joined Replit](https://cline.bot/announcement) on December 16, 2026:** new account sign-ups are closed, existing Cline credits and ClinePass can be used until January 15, 2027, and the source stays available under Apache 2.0.',
        codeBlock: '# 1. Install Ollama from ollama.com, then download a coding model\nollama pull qwen2.5-coder:7b\n\n# 2. Install the Cline extension from the VS Code marketplace\n\n# 3. Open Cline settings and choose the Ollama provider\n#    Base URL: http://localhost:11434\n#    Model: qwen2.5-coder:7b\n\n# 4. Settings → Features: turn on "Use Compact Prompt"',
        codeLanguage: 'bash',
      },
      cursor: {
        id: 'cursor-editor',
        title: 'Can Grok Build (Formerly Cursor) Use a Local Model?',
        content: [
          '**Grok Build is the editor formerly called Cursor; it was [renamed on November 30, 2026](https://grok.com/news/cursor-is-now-grok-build).** It documents no local-model setup.',
          'According to the [API key documentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys), your own keys work only with chat models, Tab completion keeps using built-in models, and all requests are routed through Grok Build servers for prompt building.',
          'Because those servers make the request, `http://localhost:11434` on your computer is not reachable from them. A [user guide](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e) describes exposing the model through a public tunnel. Even then, your code passes through Grok Build servers and there is no local Tab completion, so do not use this route for code that must stay on your machine.',
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Which Models Can You Use for Code?',
        columns: [
          'Model',
          'Download size',
          'Typical use',
        ],
        rows: [
          {
            Model: 'Qwen2.5-Coder 1.5B',
            'Download size': '986 MB',
            'Typical use': 'Tab completion, very low memory',
          },
          {
            Model: 'Qwen2.5-Coder 3B',
            'Download size': '1.9 GB',
            'Typical use': 'Tab completion, under 16 GB VRAM',
          },
          {
            Model: 'Qwen2.5-Coder 7B',
            'Download size': '4.7 GB',
            'Typical use': 'Common starting point',
          },
          {
            Model: 'Qwen2.5-Coder 14B',
            'Download size': '9.0 GB',
            'Typical use': 'More quality, more memory',
          },
          {
            Model: 'Code Llama 13B',
            'Download size': '7.4 GB',
            'Typical use': 'Older general code model',
          },
          {
            Model: 'DeepSeek-Coder 6.7B',
            'Download size': '3.8 GB',
            'Typical use': 'Older code model',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: 'What Hardware and Memory Do You Need?',
        content: [
          '**Pick the model by available memory.** The VRAM tiers below are the FIM (fill-in-the-middle) presets in the [llama.vscode README](https://github.com/ggml-org/llama.vscode); the RAM tiers are from the [Cline documentation](https://docs.cline.bot/running-models-locally/overview). Response time depends on your hardware, model and context length, so try your own setup before relying on it.',
        ],
        columns: [
          'Memory',
          'Suggested starting point',
        ],
        rows: [
          {
            Memory: 'Under 8 GB VRAM',
            'Suggested starting point': 'Qwen2.5-Coder 1.5B',
          },
          {
            Memory: 'Under 16 GB VRAM',
            'Suggested starting point': 'Qwen2.5-Coder 3B',
          },
          {
            Memory: 'Over 16 GB VRAM',
            'Suggested starting point': 'Qwen2.5-Coder 7B',
          },
          {
            Memory: 'Over 64 GB VRAM',
            'Suggested starting point': 'Qwen 30B FIM preset',
          },
          {
            Memory: '16–32 GB RAM (Cline)',
            'Suggested starting point': 'Small or quantized models',
          },
          {
            Memory: '32–64 GB RAM (Cline)',
            'Suggested starting point': 'Mid-size coding models',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'How to Add Local Tab Completion With llama.vscode?',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode) is a VS Code extension from ggml-org that suggests code from a local llama.cpp server. Accept a suggestion with `Tab`. Its menu can also add cloud models, so select a local environment if code must stay on your machine.',
        codeBlock: '# Install the llama-vscode extension, then llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# Start the line that matches your VRAM\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes With Local Code Completions',
        items: [
          '**Expecting Tab completion from Cline.** Cline is an agent. Use llama.vscode for inline suggestions.',
          '**Using a model too large for your memory.** Leave free memory for the editor and the context; step down a size if responses stall.',
          '**Assuming an editor is local because it accepts your own key.** Check where requests are routed before sending private code.',
          '**Skipping review.** Read every change an agent proposes before you approve it.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Common Questions About Local Coding in VS Code',
        faqs: [
          {
            q: 'Which model is a good start for local coding with Ollama?',
            a: 'Qwen2.5-Coder 7B is a common starting point; its [Ollama download](https://ollama.com/library/qwen2.5-coder) is 4.7 GB. With less memory, try the 3B (1.9 GB) or 1.5B size.',
          },
          {
            q: 'Does Cursor (now Grok Build) support local LLMs natively?',
            a: 'No local-model setup is documented. Your own keys work with chat models only, Tab completion uses built-in models, and requests are routed through Grok Build servers ([documentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: 'Does Cline offer Tab completion?',
            a: 'Cline works as an agent that edits files and runs commands with your approval, not as inline autocomplete. For local Tab completion, use llama.vscode.',
          },
          {
            q: 'How do I set up Cline with a local model?',
            a: 'Install Ollama, pull a coding model, install the Cline extension in VS Code, choose the Ollama provider with base URL http://localhost:11434, select the model and turn on Compact Prompt.',
          },
          {
            q: 'Can I still use Continue.dev?',
            a: 'It still runs, but it is discontinued: the final release was v2.0.0 on June 19, 2026, and the repository is read-only, so there are no fixes or security updates.',
          },
          {
            q: 'What changed when Cline joined Replit?',
            a: 'New Cline account sign-ups closed on December 16, 2026, existing credits and ClinePass can be used until January 15, 2027, and the code stays available under Apache 2.0.',
          },
          {
            q: 'Does local code completion work offline?',
            a: 'A downloaded model can answer without an internet connection. Check the cloud and telemetry settings of each extension you install.',
          },
          {
            q: 'Is there a newer Qwen model than the ones compared here?',
            a: 'Yes. According to the [official Qwen4 repository](https://github.com/QwenLM/Qwen4), Qwen released the open weights of Qwen4-35B-A3B on 4 December 2026. This page\'s comparison was written before that release, and PromptQuorum has not tested Qwen4-35B-A3B.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm) -- Comparison of coding assistants with local LLM support.',
          '[Local LLM Developer Stack](/local-llms/local-llm-developer-stack) -- The complete stack including API server setup and production monitoring beyond IDE integration.',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) -- Setup Ollama for code completions.',
          '[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) -- Detailed coding model benchmark.',
          '[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio) -- Which tool to use.',
          '[Local LLM OpenAI-Compatible API](/local-llms/local-llm-openai-compatible-api) -- Code completion APIs.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cline: running models locally](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline: joining Replit](https://cline.bot/announcement)',
          '[Grok: Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build: API keys documentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[llama.vscode repository (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[Why localhost fails as a base URL in Cursor (user guide)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Ollama library: qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Continue repository (read-only)](https://github.com/continuedev/continue)',
          '[The New Stack: Cursor acquires Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
          'IDE integration is only half the problem. Writing effective prompts for code generation requires a different mindset than chatting. Learn prompt engineering for developers: [best prompt engineering IDEs](https://www.promptquorum.com/prompt-engineering/best-prompt-engineering-ides) compares tools and techniques.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Local LLMs With VS Code and Cursor (Now Grok Build): Setup Guide',
      description: 'Run a local LLM in VS Code with Cline and llama.vscode: setup, model sizes, hardware, and what Grok Build (formerly Cursor) can and cannot do locally.',
      url: 'https://www.promptquorum.com/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      dateModified: '2026-12-11',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'local code completion',
        },
        {
          '@type': 'Thing',
          name: 'Cline',
        },
        {
          '@type': 'Thing',
          name: 'VS Code',
        },
        {
          '@type': 'Thing',
          name: 'Grok Build',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
          'h2',
        ],
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Which model is a good start for local coding with Ollama?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7B is a common starting point; its Ollama download is 4.7 GB. With less memory, try the 3B (1.9 GB) or 1.5B size.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Cursor (now Grok Build) support local LLMs natively?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No local-model setup is documented. Your own keys work with chat models only, Tab completion uses built-in models, and requests are routed through Grok Build servers (documentation).',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Cline offer Tab completion?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cline works as an agent that edits files and runs commands with your approval, not as inline autocomplete. For local Tab completion, use llama.vscode.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I set up Cline with a local model?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Install Ollama, pull a coding model, install the Cline extension in VS Code, choose the Ollama provider with base URL http://localhost:11434, select the model and turn on Compact Prompt.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I still use Continue.dev?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It still runs, but it is discontinued: the final release was v2.0.0 on June 19, 2026, and the repository is read-only, so there are no fixes or security updates.',
          },
        },
        {
          '@type': 'Question',
          name: 'What changed when Cline joined Replit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'New Cline account sign-ups closed on December 16, 2026, existing credits and ClinePass can be used until January 15, 2027, and the code stays available under Apache 2.0.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does local code completion work offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A downloaded model can answer without an internet connection. Check the cloud and telemetry settings of each extension you install.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a newer Qwen model than the ones compared here?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. According to the official Qwen4 repository, Qwen released the open weights of Qwen4-35B-A3B on 4 December 2026. This page\'s comparison was written before that release, and PromptQuorum has not tested Qwen4-35B-A3B.',
          },
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Lokale LLMs mit VS Code und Cursor (jetzt Grok Build): Einrichtung',
    seoTitle: 'Lokale LLMs in VS Code & Cursor: Einrichtung 2026',
    intro: 'Für ein lokales Setup in VS Code nutzen Sie [Cline](https://docs.cline.bot/running-models-locally/overview) (Apache 2.0) mit Ollama oder LM Studio für Chat- und Agenten-Aufgaben und [llama.vscode](https://github.com/ggml-org/llama.vscode) für die Tab-Vervollständigung. Continue.dev ist eingestellt: Das Repository ist schreibgeschützt, die letzte Version war v2.0.0 vom 19. Juni 2026. Cursor wurde am 30. November 2026 [in Grok Build umbenannt](https://grok.com/news/cursor-is-now-grok-build); Tab-Vervollständigung und Anfrage-Routing bleiben auf den Servern von Grok Build. Dieser Leitfaden behandelt Einrichtung, Modellgrößen und Hardware.',
    metaDescription: 'Lokales LLM in VS Code mit Cline und llama.vscode: Einrichtung, Modellgrößen, Hardware und was Grok Build (ehemals Cursor) lokal kann und was nicht.',
    publishDate: '2026-04-04',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale Code-Vervollständigung',
    toc: [
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Hardware und Speicher',
        anchor: '#performance',
      },
      {
        label: 'Tab-Vervollständigung mit llama.vscode',
        anchor: '#advanced',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Lektüre',
        anchor: '#related-reading',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'In VS Code führen Sie ein lokales Modell mit Cline (Chat und Agent) und llama.vscode (Tab-Vervollständigung) aus; Grok Build, ehemals Cursor, ist keine lokale Option.',
          },
          {
            type: 'plain-terms',
            text: 'Statt Ihren Code an einen Cloud-KI-Dienst zu senden, lassen Sie das Modell auf Ihrem eigenen Rechner laufen. Cline ist eine kostenlose Erweiterung, die Dateien nach Ihrer Freigabe liest und bearbeitet. llama.vscode schlägt beim Tippen Code vor.',
          },
        ],
        items: [
          'Cline verbindet sich mit Ollama (Port 11434) oder LM Studio (Port 1234); es ist ein Agent, keine Tab-Vervollständigung.',
          'llama.vscode bietet lokale Tab-Vervollständigung über llama.cpp.',
          'Cursor heißt jetzt Grok Build. Eigene API-Schlüssel funktionieren nur mit Chat-Modellen, die Tab-Vervollständigung nutzt weiterhin die eingebauten Modelle ([Dokumentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'Continue.dev ist schreibgeschützt und erhält keine Fehlerbehebungen oder Sicherheitsupdates.',
          'Wählen Sie die Modellgröße nach Ihrem Speicher: Größere Modelle brauchen mehr VRAM oder RAM.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'Wie richtet man Cline mit Ollama in VS Code ein?',
        content: 'Cline ist ein quelloffener Coding-Agent. Die [Dokumentation zu lokalen Modellen](https://docs.cline.bot/running-models-locally/overview) beschreibt Ollama und LM Studio. **Cline ist seit dem 16. Dezember 2026 [Teil von Replit](https://cline.bot/announcement):** Neue Kontoregistrierungen sind geschlossen, vorhandene Cline-Guthaben und ClinePass sind bis zum 15. Januar 2027 nutzbar, der Quellcode bleibt unter Apache 2.0 verfügbar.',
        codeBlock: '# 1. Ollama von ollama.com installieren, dann ein Code-Modell laden\nollama pull qwen2.5-coder:7b\n\n# 2. Die Cline-Erweiterung aus dem VS Code Marketplace installieren\n\n# 3. Cline-Einstellungen öffnen und den Anbieter Ollama wählen\n#    Basis-URL: http://localhost:11434\n#    Modell: qwen2.5-coder:7b\n\n# 4. Settings → Features: "Use Compact Prompt" aktivieren',
        codeLanguage: 'bash',
      },
      cursor: {
        title: 'Kann Grok Build (ehemals Cursor) ein lokales Modell nutzen?',
        content: [
          '**Grok Build ist der Editor, der früher Cursor hieß; er wurde [am 30. November 2026 umbenannt](https://grok.com/news/cursor-is-now-grok-build).** Ein Setup für lokale Modelle ist nicht dokumentiert.',
          'Laut der [Dokumentation zu API-Schlüsseln](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys) funktionieren eigene Schlüssel nur mit Chat-Modellen, die Tab-Vervollständigung nutzt weiterhin die eingebauten Modelle, und alle Anfragen laufen zur Prompt-Erstellung über die Server von Grok Build.',
          'Da diese Server die Anfrage stellen, ist `http://localhost:11434` auf Ihrem Rechner für sie nicht erreichbar. Eine [Anleitung eines Nutzers](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e) beschreibt, das Modell über einen öffentlichen Tunnel freizugeben. Auch dann läuft Ihr Code über die Server von Grok Build, und es gibt keine lokale Tab-Vervollständigung. Nutzen Sie diesen Weg daher nicht für Code, der auf Ihrem Rechner bleiben muss.',
        ],
      },
      bestModels: {
        title: 'Welche Modelle eignen sich für Code?',
        columns: [
          'Modell',
          'Downloadgröße',
          'Typische Nutzung',
        ],
        rows: [
          {
            Modell: 'Qwen2.5-Coder 1.5B',
            'Downloadgröße': '986 MB',
            'Typische Nutzung': 'Tab-Vervollständigung, sehr wenig Speicher',
          },
          {
            Modell: 'Qwen2.5-Coder 3B',
            'Downloadgröße': '1,9 GB',
            'Typische Nutzung': 'Tab-Vervollständigung, unter 16 GB VRAM',
          },
          {
            Modell: 'Qwen2.5-Coder 7B',
            'Downloadgröße': '4,7 GB',
            'Typische Nutzung': 'Üblicher Einstieg',
          },
          {
            Modell: 'Qwen2.5-Coder 14B',
            'Downloadgröße': '9,0 GB',
            'Typische Nutzung': 'Mehr Qualität, mehr Speicher',
          },
          {
            Modell: 'Code Llama 13B',
            'Downloadgröße': '7,4 GB',
            'Typische Nutzung': 'Älteres allgemeines Code-Modell',
          },
          {
            Modell: 'DeepSeek-Coder 6.7B',
            'Downloadgröße': '3,8 GB',
            'Typische Nutzung': 'Älteres Code-Modell',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: 'Welche Hardware und wie viel Speicher brauchen Sie?',
        content: [
          '**Wählen Sie das Modell nach dem verfügbaren Speicher.** Die VRAM-Stufen sind die FIM-Voreinstellungen (Fill-in-the-Middle) aus der [README von llama.vscode](https://github.com/ggml-org/llama.vscode), die RAM-Stufen stammen aus der [Cline-Dokumentation](https://docs.cline.bot/running-models-locally/overview). Die Antwortzeit hängt von Hardware, Modell und Kontextlänge ab; probieren Sie Ihr Setup aus, bevor Sie sich darauf verlassen.',
        ],
        columns: [
          'Speicher',
          'Empfohlener Einstieg',
        ],
        rows: [
          {
            Speicher: 'Unter 8 GB VRAM',
            'Empfohlener Einstieg': 'Qwen2.5-Coder 1.5B',
          },
          {
            Speicher: 'Unter 16 GB VRAM',
            'Empfohlener Einstieg': 'Qwen2.5-Coder 3B',
          },
          {
            Speicher: 'Über 16 GB VRAM',
            'Empfohlener Einstieg': 'Qwen2.5-Coder 7B',
          },
          {
            Speicher: 'Über 64 GB VRAM',
            'Empfohlener Einstieg': 'Qwen-30B-FIM-Voreinstellung',
          },
          {
            Speicher: '16–32 GB RAM (Cline)',
            'Empfohlener Einstieg': 'Kleine oder quantisierte Modelle',
          },
          {
            Speicher: '32–64 GB RAM (Cline)',
            'Empfohlener Einstieg': 'Mittelgroße Code-Modelle',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'Wie ergänzt man lokale Tab-Vervollständigung mit llama.vscode?',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode) ist eine VS-Code-Erweiterung von ggml-org, die Code aus einem lokalen llama.cpp-Server vorschlägt. Vorschläge übernehmen Sie mit `Tab`. Im Menü lassen sich auch Cloud-Modelle hinzufügen; wählen Sie eine lokale Umgebung, wenn der Code auf Ihrem Rechner bleiben muss.',
        codeBlock: '# Die Erweiterung llama-vscode installieren, dann llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# Die Zeile passend zu Ihrem VRAM starten\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Was sind häufige Fehler bei der Einrichtung lokaler Code-Vervollständigungen?',
        items: [
          '**Tab-Vervollständigung von Cline erwarten.** Cline ist ein Agent. Für Vorschläge beim Tippen nutzen Sie llama.vscode.',
          '**Ein zu großes Modell für den Speicher wählen.** Lassen Sie Speicher für Editor und Kontext frei; wechseln Sie eine Größe tiefer, wenn Antworten stocken.',
          '**Einen Editor für lokal halten, weil er den eigenen Schlüssel akzeptiert.** Prüfen Sie, wohin Anfragen laufen, bevor Sie privaten Code senden.',
          '**Die Prüfung auslassen.** Lesen Sie jede Änderung eines Agenten, bevor Sie sie freigeben.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufige Fragen zum lokalen Programmieren in VS Code',
        faqs: [
          {
            q: 'Welches Modell eignet sich als Einstieg für lokales Programmieren mit Ollama?',
            a: 'Qwen2.5-Coder 7B ist ein üblicher Einstieg; der [Ollama-Download](https://ollama.com/library/qwen2.5-coder) ist 4,7 GB groß. Bei weniger Speicher probieren Sie die Größe 3B (1,9 GB) oder 1.5B.',
          },
          {
            q: 'Unterstützt Cursor (jetzt Grok Build) lokale LLMs nativ?',
            a: 'Ein Setup für lokale Modelle ist nicht dokumentiert. Eigene Schlüssel funktionieren nur mit Chat-Modellen, die Tab-Vervollständigung nutzt eingebaute Modelle, und Anfragen laufen über die Server von Grok Build ([Dokumentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: 'Bietet Cline Tab-Vervollständigung?',
            a: 'Cline arbeitet als Agent, der mit Ihrer Freigabe Dateien bearbeitet und Befehle ausführt, nicht als Inline-Vervollständigung. Für lokale Tab-Vervollständigung nutzen Sie llama.vscode.',
          },
          {
            q: 'Wie richte ich Cline mit einem lokalen Modell ein?',
            a: 'Ollama installieren, ein Code-Modell laden, die Cline-Erweiterung in VS Code installieren, den Anbieter Ollama mit der Basis-URL http://localhost:11434 wählen, das Modell auswählen und Compact Prompt aktivieren.',
          },
          {
            q: 'Kann ich Continue.dev noch nutzen?',
            a: 'Es läuft noch, ist aber eingestellt: Die letzte Version war v2.0.0 vom 19. Juni 2026, das Repository ist schreibgeschützt, es gibt also keine Fehlerbehebungen oder Sicherheitsupdates.',
          },
          {
            q: 'Was änderte sich mit dem Wechsel von Cline zu Replit?',
            a: 'Neue Cline-Konten sind seit dem 16. Dezember 2026 nicht mehr möglich, vorhandene Guthaben und ClinePass sind bis zum 15. Januar 2027 nutzbar, der Code bleibt unter Apache 2.0 verfügbar.',
          },
          {
            q: 'Funktioniert lokale Code-Vervollständigung offline?',
            a: 'Ein heruntergeladenes Modell kann ohne Internetverbindung antworten. Prüfen Sie die Cloud- und Telemetrie-Einstellungen jeder installierten Erweiterung.',
          },
          {
            q: 'Gibt es ein neueres Qwen-Modell als die hier verglichenen?',
            a: 'Ja. Laut dem [offiziellen Qwen4-Repository](https://github.com/QwenLM/Qwen4) hat Qwen am 4. Dezember 2026 die offenen Gewichte von Qwen4-35B-A3B veröffentlicht. Der Vergleich auf dieser Seite entstand vor dieser Veröffentlichung; PromptQuorum hat Qwen4-35B-A3B nicht getestet.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Beste KI-Coding-Assistenten für lokale LLM](/de/local-llms/best-ai-coding-assistant-local-llm) -- Vergleich von Coding-Assistenten mit Unterstützung für lokale LLMs.',
          '[Lokaler LLM-Entwickler-Stack](/de/local-llms/local-llm-developer-stack) -- Vollständiger Stack mit API-Server und Produktions-Monitoring über die IDE-Integration hinaus.',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) -- Ollama für Code-Vervollständigungen einrichten.',
          '[Beste lokale LLMs für Programmierung](/de/local-llms/best-local-llms-for-coding) -- Detaillierter Programmierungs-Modell-Benchmark.',
          '[How to Install LM Studio](/de/local-llms/how-to-install-lm-studio) -- Welches Werkzeug verwenden.',
          '[Lokale LLM OpenAI-kompatible API](/de/local-llms/local-llm-openai-compatible-api) -- Code-Vervollständigungs-APIs.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Cline: Modelle lokal ausführen](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline: Wechsel zu Replit](https://cline.bot/announcement)',
          '[Grok: Cursor ist jetzt Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build: Dokumentation zu API-Schlüsseln](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[llama.vscode-Repository (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[Warum localhost als Basis-URL in Cursor scheitert (Nutzeranleitung)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Ollama-Bibliothek: qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Continue-Repository (schreibgeschützt)](https://github.com/continuedev/continue)',
          '[The New Stack: Cursor übernimmt Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Lokale LLMs mit VS Code und Cursor (jetzt Grok Build): Einrichtung',
      description: 'Lokales LLM in VS Code mit Cline und llama.vscode: Einrichtung, Modellgrößen, Hardware und was Grok Build (ehemals Cursor) lokal kann und was nicht.',
      url: 'https://www.promptquorum.com/de/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'de',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'So richten Sie ein lokales Code-Modell in VS Code ein',
      description: 'Lokales LLM in VS Code mit Cline und llama.vscode: Einrichtung, Modellgrößen, Hardware und was Grok Build (ehemals Cursor) lokal kann und was nicht.',
      url: 'https://www.promptquorum.com/de/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Ollama installieren und Modell laden',
          text: 'Ollama installieren und ausführen: ollama pull qwen2.5-coder:7b',
        },
        {
          '@type': 'HowToStep',
          name: 'Cline einrichten',
          text: 'Die Cline-Erweiterung installieren, den Anbieter Ollama mit der Basis-URL http://localhost:11434 wählen und Compact Prompt aktivieren.',
        },
        {
          '@type': 'HowToStep',
          name: 'Tab-Vervollständigung ergänzen',
          text: 'llama.vscode installieren und einen llama.cpp-Server mit der Voreinstellung passend zum VRAM starten.',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Welches Modell eignet sich als Einstieg für lokales Programmieren mit Ollama?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7B ist ein üblicher Einstieg; der Ollama-Download ist 4,7 GB groß. Bei weniger Speicher probieren Sie die Größe 3B (1,9 GB) oder 1.5B.',
          },
        },
        {
          '@type': 'Question',
          name: 'Unterstützt Cursor (jetzt Grok Build) lokale LLMs nativ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein Setup für lokale Modelle ist nicht dokumentiert. Eigene Schlüssel funktionieren nur mit Chat-Modellen, die Tab-Vervollständigung nutzt eingebaute Modelle, und Anfragen laufen über die Server von Grok Build (Dokumentation).',
          },
        },
        {
          '@type': 'Question',
          name: 'Bietet Cline Tab-Vervollständigung?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cline arbeitet als Agent, der mit Ihrer Freigabe Dateien bearbeitet und Befehle ausführt, nicht als Inline-Vervollständigung. Für lokale Tab-Vervollständigung nutzen Sie llama.vscode.',
          },
        },
        {
          '@type': 'Question',
          name: 'Wie richte ich Cline mit einem lokalen Modell ein?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ollama installieren, ein Code-Modell laden, die Cline-Erweiterung in VS Code installieren, den Anbieter Ollama mit der Basis-URL http://localhost:11434 wählen, das Modell auswählen und Compact Prompt aktivieren.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich Continue.dev noch nutzen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Es läuft noch, ist aber eingestellt: Die letzte Version war v2.0.0 vom 19. Juni 2026, das Repository ist schreibgeschützt, es gibt also keine Fehlerbehebungen oder Sicherheitsupdates.',
          },
        },
        {
          '@type': 'Question',
          name: 'Was änderte sich mit dem Wechsel von Cline zu Replit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Neue Cline-Konten sind seit dem 16. Dezember 2026 nicht mehr möglich, vorhandene Guthaben und ClinePass sind bis zum 15. Januar 2027 nutzbar, der Code bleibt unter Apache 2.0 verfügbar.',
          },
        },
        {
          '@type': 'Question',
          name: 'Funktioniert lokale Code-Vervollständigung offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein heruntergeladenes Modell kann ohne Internetverbindung antworten. Prüfen Sie die Cloud- und Telemetrie-Einstellungen jeder installierten Erweiterung.',
          },
        },
        {
          '@type': 'Question',
          name: 'Gibt es ein neueres Qwen-Modell als die hier verglichenen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja. Laut dem offiziellen Qwen4-Repository hat Qwen am 4. Dezember 2026 die offenen Gewichte von Qwen4-35B-A3B veröffentlicht. Der Vergleich auf dieser Seite entstand vor dieser Veröffentlichung; PromptQuorum hat Qwen4-35B-A3B nicht getestet.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Lokale LLMs mit VS Code und Cursor (jetzt Grok Build): Einrichtung',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Cline verbindet sich mit Ollama (Port 11434) oder LM Studio (Port 1234); es ist ein Agent, keine Tab-Vervollständigung.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'llama.vscode bietet lokale Tab-Vervollständigung über llama.cpp.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Cursor heißt jetzt Grok Build. Eigene API-Schlüssel funktionieren nur mit Chat-Modellen, die Tab-Vervollständigung nutzt weiterhin die eingebauten Modelle (Dokumentation).',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Continue.dev ist schreibgeschützt und erhält keine Fehlerbehebungen oder Sicherheitsupdates.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Wählen Sie die Modellgröße nach Ihrem Speicher: Größere Modelle brauchen mehr VRAM oder RAM.',
        },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'LLM locaux avec VS Code et Cursor (devenu Grok Build) : configuration',
    seoTitle: 'LLM Locaux dans VS Code & Cursor : Configuration 2026',
    intro: 'Pour une configuration locale dans VS Code, utilisez [Cline](https://docs.cline.bot/running-models-locally/overview) (Apache 2.0) avec Ollama ou LM Studio pour le chat et les tâches d\'agent, et [llama.vscode](https://github.com/ggml-org/llama.vscode) pour la complétion par Tab. Continue.dev est abandonné : son dépôt est en lecture seule et la dernière version était la v2.0.0 du 19 juin 2026. Cursor a été [renommé Grok Build](https://grok.com/news/cursor-is-now-grok-build) le 30 novembre 2026 ; sa complétion Tab et le routage des requêtes restent sur les serveurs de Grok Build. Ce guide couvre la configuration, la taille des modèles et le matériel.',
    metaDescription: 'LLM local dans VS Code avec Cline et llama.vscode : configuration, tailles de modèles, matériel et limites de Grok Build (ex-Cursor) en local.',
    publishDate: '2026-04-04',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'complétions de code locales',
    toc: [
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Matériel et mémoire',
        anchor: '#performance',
      },
      {
        label: 'Complétion Tab avec llama.vscode',
        anchor: '#advanced',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Questions fréquentes',
        anchor: '#faq',
      },
      {
        label: 'Lectures associées',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Dans VS Code, vous pouvez exécuter un modèle local avec Cline (chat et agent) et llama.vscode (complétion Tab) ; Grok Build, ex-Cursor, n\'est pas une option locale.',
          },
          {
            type: 'plain-terms',
            text: 'Au lieu d\'envoyer votre code à un service d\'IA dans le cloud, vous exécutez le modèle sur votre ordinateur. Cline est une extension gratuite qui lit et modifie des fichiers avec votre accord. llama.vscode propose du code pendant la saisie.',
          },
        ],
        items: [
          'Cline se connecte à Ollama (port 11434) ou à LM Studio (port 1234) ; c\'est un agent, pas une complétion Tab.',
          'llama.vscode fournit une complétion Tab locale via llama.cpp.',
          'Cursor s\'appelle désormais Grok Build. Vos clés API ne fonctionnent qu\'avec les modèles de chat, et la complétion Tab continue d\'utiliser ses modèles intégrés ([documentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'Continue.dev est en lecture seule et ne reçoit ni correctifs ni mises à jour de sécurité.',
          'Choisissez la taille du modèle selon votre mémoire : les modèles plus grands demandent plus de VRAM ou de RAM.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'Comment configurer Cline avec Ollama dans VS Code ?',
        content: 'Cline est un agent de programmation open source. Sa [documentation sur les modèles locaux](https://docs.cline.bot/running-models-locally/overview) couvre Ollama et LM Studio. **Cline [a rejoint Replit](https://cline.bot/announcement) le 16 décembre 2026 :** les nouvelles inscriptions sont fermées, les crédits Cline et ClinePass existants restent utilisables jusqu\'au 15 janvier 2027, et le code reste disponible sous Apache 2.0.',
        codeBlock: '# 1. Installez Ollama depuis ollama.com, puis téléchargez un modèle de code\nollama pull qwen2.5-coder:7b\n\n# 2. Installez l\'extension Cline depuis la marketplace VS Code\n\n# 3. Ouvrez les réglages de Cline et choisissez le fournisseur Ollama\n#    URL de base: http://localhost:11434\n#    Modèle: qwen2.5-coder:7b\n\n# 4. Settings → Features : activez "Use Compact Prompt"',
        codeLanguage: 'bash',
      },
      cursor: {
        title: 'Grok Build (ex-Cursor) peut-il utiliser un modèle local ?',
        content: [
          '**Grok Build est l\'éditeur anciennement appelé Cursor ; il a été [renommé le 30 novembre 2026](https://grok.com/news/cursor-is-now-grok-build).** Aucune configuration pour modèle local n\'est documentée.',
          'Selon la [documentation sur les clés API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys), vos clés ne fonctionnent qu\'avec les modèles de chat, la complétion Tab continue d\'utiliser les modèles intégrés, et toutes les requêtes passent par les serveurs de Grok Build pour la construction du prompt.',
          'Comme ce sont ces serveurs qui envoient la requête, l\'adresse `http://localhost:11434` de votre ordinateur leur est inaccessible. Un [guide d\'utilisateur](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e) décrit l\'exposition du modèle via un tunnel public. Même alors, votre code passe par les serveurs de Grok Build et il n\'y a pas de complétion Tab locale : n\'utilisez pas cette voie pour du code qui doit rester sur votre machine.',
        ],
      },
      bestModels: {
        title: 'Quels modèles utiliser pour le code ?',
        columns: [
          'Modèle',
          'Taille à télécharger',
          'Usage typique',
        ],
        rows: [
          {
            'Modèle': 'Qwen2.5-Coder 1.5B',
            'Taille à télécharger': '986 MB',
            'Usage typique': 'Complétion Tab, très peu de mémoire',
          },
          {
            'Modèle': 'Qwen2.5-Coder 3B',
            'Taille à télécharger': '1,9 GB',
            'Usage typique': 'Complétion Tab, moins de 16 Go de VRAM',
          },
          {
            'Modèle': 'Qwen2.5-Coder 7B',
            'Taille à télécharger': '4,7 GB',
            'Usage typique': 'Point de départ courant',
          },
          {
            'Modèle': 'Qwen2.5-Coder 14B',
            'Taille à télécharger': '9,0 GB',
            'Usage typique': 'Plus de qualité, plus de mémoire',
          },
          {
            'Modèle': 'Code Llama 13B',
            'Taille à télécharger': '7,4 GB',
            'Usage typique': 'Ancien modèle de code généraliste',
          },
          {
            'Modèle': 'DeepSeek-Coder 6.7B',
            'Taille à télécharger': '3,8 GB',
            'Usage typique': 'Ancien modèle de code',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: 'Quel matériel et quelle mémoire faut-il ?',
        content: [
          '**Choisissez le modèle selon la mémoire disponible.** Les paliers de VRAM ci-dessous sont les préréglages FIM (fill-in-the-middle) du [README de llama.vscode](https://github.com/ggml-org/llama.vscode) ; les paliers de RAM viennent de la [documentation de Cline](https://docs.cline.bot/running-models-locally/overview). Le temps de réponse dépend du matériel, du modèle et de la longueur du contexte : essayez votre configuration avant de compter dessus.',
        ],
        columns: [
          'Mémoire',
          'Point de départ suggéré',
        ],
        rows: [
          {
            'Mémoire': 'Moins de 8 Go de VRAM',
            'Point de départ suggéré': 'Qwen2.5-Coder 1.5B',
          },
          {
            'Mémoire': 'Moins de 16 Go de VRAM',
            'Point de départ suggéré': 'Qwen2.5-Coder 3B',
          },
          {
            'Mémoire': 'Plus de 16 Go de VRAM',
            'Point de départ suggéré': 'Qwen2.5-Coder 7B',
          },
          {
            'Mémoire': 'Plus de 64 Go de VRAM',
            'Point de départ suggéré': 'Préréglage FIM Qwen 30B',
          },
          {
            'Mémoire': '16–32 Go de RAM (Cline)',
            'Point de départ suggéré': 'Petits modèles ou modèles quantifiés',
          },
          {
            'Mémoire': '32–64 Go de RAM (Cline)',
            'Point de départ suggéré': 'Modèles de code de taille moyenne',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'Comment ajouter la complétion Tab locale avec llama.vscode ?',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode) est une extension VS Code de ggml-org qui propose du code à partir d\'un serveur llama.cpp local. Acceptez une suggestion avec `Tab`. Son menu permet aussi d\'ajouter des modèles cloud : choisissez un environnement local si le code doit rester sur votre machine.',
        codeBlock: '# Installez l\'extension llama-vscode, puis llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# Lancez la ligne correspondant à votre VRAM\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Quelles sont les erreurs courantes lors de la configuration des complétions de code local ?',
        items: [
          '**Attendre une complétion Tab de Cline.** Cline est un agent. Pour les suggestions en ligne, utilisez llama.vscode.',
          '**Prendre un modèle trop grand pour la mémoire.** Gardez de la mémoire libre pour l\'éditeur et le contexte ; descendez d\'une taille si les réponses bloquent.',
          '**Croire qu\'un éditeur est local parce qu\'il accepte votre clé.** Vérifiez le trajet des requêtes avant d\'envoyer du code privé.',
          '**Sauter la relecture.** Lisez chaque modification proposée par un agent avant de l\'approuver.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes sur le code en local dans VS Code',
        faqs: [
          {
            q: 'Quel modèle pour débuter en local avec Ollama ?',
            a: 'Qwen2.5-Coder 7B est un point de départ courant ; son [téléchargement Ollama](https://ollama.com/library/qwen2.5-coder) pèse 4,7 Go. Avec moins de mémoire, essayez la taille 3B (1,9 Go) ou 1.5B.',
          },
          {
            q: 'Cursor (devenu Grok Build) prend-il en charge les LLM locaux nativement ?',
            a: 'Aucune configuration pour modèle local n\'est documentée. Vos clés ne fonctionnent qu\'avec les modèles de chat, la complétion Tab utilise les modèles intégrés et les requêtes passent par les serveurs de Grok Build ([documentation](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: 'Cline propose-t-il la complétion Tab ?',
            a: 'Cline fonctionne comme un agent qui modifie des fichiers et exécute des commandes avec votre accord, pas comme une autocomplétion en ligne. Pour la complétion Tab locale, utilisez llama.vscode.',
          },
          {
            q: 'Comment configurer Cline avec un modèle local ?',
            a: 'Installez Ollama, téléchargez un modèle de code, installez l\'extension Cline dans VS Code, choisissez le fournisseur Ollama avec l\'URL de base http://localhost:11434, sélectionnez le modèle et activez Compact Prompt.',
          },
          {
            q: 'Puis-je encore utiliser Continue.dev ?',
            a: 'Il fonctionne encore, mais il est abandonné : la dernière version était la v2.0.0 du 19 juin 2026 et le dépôt est en lecture seule, donc sans correctifs ni mises à jour de sécurité.',
          },
          {
            q: 'Qu\'a changé l\'arrivée de Cline chez Replit ?',
            a: 'Les nouvelles inscriptions Cline sont fermées depuis le 16 décembre 2026, les crédits et ClinePass existants restent utilisables jusqu\'au 15 janvier 2027, et le code reste disponible sous Apache 2.0.',
          },
          {
            q: 'La complétion de code locale fonctionne-t-elle hors ligne ?',
            a: 'Un modèle téléchargé peut répondre sans connexion Internet. Vérifiez les réglages cloud et de télémétrie de chaque extension installée.',
          },
          {
            q: 'Existe-t-il un modèle Qwen plus récent que ceux comparés ici ?',
            a: 'Oui. Selon le [dépôt officiel Qwen4](https://github.com/QwenLM/Qwen4), Qwen a publié les poids ouverts de Qwen4-35B-A3B le 4 décembre 2026. La comparaison de cette page a été rédigée avant cette publication, et PromptQuorum n\'a pas testé Qwen4-35B-A3B.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Meilleur assistant IA de code pour LLM local](/fr/local-llms/best-ai-coding-assistant-local-llm) -- Comparatif des assistants de code compatibles avec les LLM locaux.',
          '[Stack LLM Développeur Local](/fr/local-llms/local-llm-developer-stack) -- Stack complet avec serveur API et monitoring de production au-delà de l\'intégration IDE.',
          '[Installer Ollama](/fr/local-llms/how-to-install-ollama) -- Configurer Ollama pour les complétions de code.',
          '[Meilleurs LLM locaux pour le codage](/fr/local-llms/best-local-llms-for-coding) -- Benchmark détaillé du modèle de codage.',
          '[How to Install LM Studio](/fr/local-llms/how-to-install-lm-studio) -- Quel outil utiliser.',
          '[API compatible OpenAI LLM local](/fr/local-llms/local-llm-openai-compatible-api) -- APIs de complétions de code.',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Cline : exécuter des modèles en local](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline : arrivée chez Replit](https://cline.bot/announcement)',
          '[Grok : Cursor devient Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build : documentation des clés API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[Dépôt llama.vscode (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[Pourquoi localhost échoue comme URL de base dans Cursor (guide utilisateur)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Bibliothèque Ollama : qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Dépôt Continue (lecture seule)](https://github.com/continuedev/continue)',
          '[The New Stack : Cursor rachète Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM locaux avec VS Code et Cursor (devenu Grok Build) : configuration',
      description: 'LLM local dans VS Code avec Cline et llama.vscode : configuration, tailles de modèles, matériel et limites de Grok Build (ex-Cursor) en local.',
      url: 'https://www.promptquorum.com/fr/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'fr',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Configurer un modèle de code local dans VS Code',
      description: 'LLM local dans VS Code avec Cline et llama.vscode : configuration, tailles de modèles, matériel et limites de Grok Build (ex-Cursor) en local.',
      url: 'https://www.promptquorum.com/fr/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Installer Ollama et télécharger un modèle',
          text: 'Installez Ollama et lancez : ollama pull qwen2.5-coder:7b',
        },
        {
          '@type': 'HowToStep',
          name: 'Configurer Cline',
          text: 'Installez l\'extension Cline, choisissez le fournisseur Ollama avec l\'URL de base http://localhost:11434 et activez Compact Prompt.',
        },
        {
          '@type': 'HowToStep',
          name: 'Ajouter la complétion Tab',
          text: 'Installez llama.vscode et lancez un serveur llama.cpp avec le préréglage adapté à votre VRAM.',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Quel modèle pour débuter en local avec Ollama ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7B est un point de départ courant ; son téléchargement Ollama pèse 4,7 Go. Avec moins de mémoire, essayez la taille 3B (1,9 Go) ou 1.5B.',
          },
        },
        {
          '@type': 'Question',
          name: 'Cursor (devenu Grok Build) prend-il en charge les LLM locaux nativement ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Aucune configuration pour modèle local n\'est documentée. Vos clés ne fonctionnent qu\'avec les modèles de chat, la complétion Tab utilise les modèles intégrés et les requêtes passent par les serveurs de Grok Build (documentation).',
          },
        },
        {
          '@type': 'Question',
          name: 'Cline propose-t-il la complétion Tab ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cline fonctionne comme un agent qui modifie des fichiers et exécute des commandes avec votre accord, pas comme une autocomplétion en ligne. Pour la complétion Tab locale, utilisez llama.vscode.',
          },
        },
        {
          '@type': 'Question',
          name: 'Comment configurer Cline avec un modèle local ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Installez Ollama, téléchargez un modèle de code, installez l\'extension Cline dans VS Code, choisissez le fournisseur Ollama avec l\'URL de base http://localhost:11434, sélectionnez le modèle et activez Compact Prompt.',
          },
        },
        {
          '@type': 'Question',
          name: 'Puis-je encore utiliser Continue.dev ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Il fonctionne encore, mais il est abandonné : la dernière version était la v2.0.0 du 19 juin 2026 et le dépôt est en lecture seule, donc sans correctifs ni mises à jour de sécurité.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qu\'a changé l\'arrivée de Cline chez Replit ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Les nouvelles inscriptions Cline sont fermées depuis le 16 décembre 2026, les crédits et ClinePass existants restent utilisables jusqu\'au 15 janvier 2027, et le code reste disponible sous Apache 2.0.',
          },
        },
        {
          '@type': 'Question',
          name: 'La complétion de code locale fonctionne-t-elle hors ligne ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Un modèle téléchargé peut répondre sans connexion Internet. Vérifiez les réglages cloud et de télémétrie de chaque extension installée.',
          },
        },
        {
          '@type': 'Question',
          name: 'Existe-t-il un modèle Qwen plus récent que ceux comparés ici ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Oui. Selon le dépôt officiel Qwen4, Qwen a publié les poids ouverts de Qwen4-35B-A3B le 4 décembre 2026. La comparaison de cette page a été rédigée avant cette publication, et PromptQuorum n\'a pas testé Qwen4-35B-A3B.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'LLM locaux avec VS Code et Cursor (devenu Grok Build) : configuration',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Cline se connecte à Ollama (port 11434) ou à LM Studio (port 1234) ; c\'est un agent, pas une complétion Tab.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'llama.vscode fournit une complétion Tab locale via llama.cpp.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Cursor s\'appelle désormais Grok Build. Vos clés API ne fonctionnent qu\'avec les modèles de chat, et la complétion Tab continue d\'utiliser ses modèles intégrés (documentation).',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Continue.dev est en lecture seule et ne reçoit ni correctifs ni mises à jour de sécurité.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Choisissez la taille du modèle selon votre mémoire : les modèles plus grands demandent plus de VRAM ou de RAM.',
        },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'VS CodeとCursor（現Grok Build）でローカルLLMを使う：設定ガイド',
    seoTitle: 'VS CodeとCursorでローカルLLMコード補完ガイド：セットアップ 2026',
    intro: 'VS Codeでローカル環境を作るには、チャットとエージェント作業に[Cline](https://docs.cline.bot/running-models-locally/overview)（Apache 2.0）とOllamaまたはLM Studioを、Tab補完に[llama.vscode](https://github.com/ggml-org/llama.vscode)を使います。Continue.devは開発を終了しました。リポジトリは読み取り専用で、最終版は2026年6月19日のv2.0.0です。Cursorは2026年11月30日に[Grok Buildへ改称](https://grok.com/news/cursor-is-now-grok-build)され、Tab補完とリクエストの経路はGrok Buildのサーバー上のままです。このガイドでは設定、モデルサイズ、ハードウェアを説明します。',
    metaDescription: 'Clineとllama.vscodeでVS CodeにローカルLLMを導入。設定手順、モデルサイズ、必要なハードウェア、Grok Build（旧Cursor）でローカル利用できる範囲を解説します。',
    publishDate: '2026-04-04',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ローカルコード補完',
    toc: [
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'ハードウェアとメモリ',
        anchor: '#performance',
      },
      {
        label: 'llama.vscodeでTab補完',
        anchor: '#advanced',
      },
      {
        label: 'よくある失敗',
        anchor: '#common-mistakes',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
      {
        label: '情報源',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VS Codeでは、Cline（チャットとエージェント）とllama.vscode（Tab補完）でローカルモデルを動かせます。旧CursorのGrok Buildはローカル向けの選択肢ではありません。',
          },
          {
            type: 'plain-terms',
            text: 'コードをクラウドのAIサービスに送る代わりに、モデルを自分のパソコンで動かします。Clineは承認を得てファイルを読み書きする無料の拡張機能です。llama.vscodeは入力中にコードを提案します。',
          },
        ],
        items: [
          'ClineはOllama（ポート11434）またはLM Studio（ポート1234）に接続します。エージェントであり、Tab補完ではありません。',
          'llama.vscodeはllama.cppを通じてローカルのTab補完を提供します。',
          'CursorはGrok Buildになりました。自分のAPIキーはチャットモデルでのみ使え、Tab補完は内蔵モデルを使い続けます（[ドキュメント](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)）。',
          'Continue.devは読み取り専用で、不具合修正もセキュリティ更新もありません。',
          'モデルサイズはメモリに合わせて選びます。大きいモデルほど多くのVRAMやRAMが必要です。',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'VS CodeでClineとOllamaを設定するには？',
        content: 'Clineはオープンソースのコーディングエージェントです。[ローカルモデルのドキュメント](https://docs.cline.bot/running-models-locally/overview)でOllamaとLM Studioが説明されています。**Clineは2026年12月16日に[Replitに加わりました](https://cline.bot/announcement)。** 新規アカウント登録は終了し、既存のClineクレジットとClinePassは2027年1月15日まで利用でき、ソースコードはApache 2.0で公開が続きます。',
        codeBlock: '# 1. ollama.comからOllamaをインストールし、コード用モデルをダウンロード\nollama pull qwen2.5-coder:7b\n\n# 2. VS CodeマーケットプレイスからCline拡張機能をインストール\n\n# 3. Clineの設定を開き、プロバイダーにOllamaを選択\n#    ベースURL: http://localhost:11434\n#    モデル: qwen2.5-coder:7b\n\n# 4. Settings → Features：「Use Compact Prompt」を有効化',
        codeLanguage: 'bash',
      },
      cursor: {
        title: 'Grok Build（旧Cursor）はローカルモデルを使えますか？',
        content: [
          '**Grok Buildは旧称Cursorのエディターで、[2026年11月30日に改称](https://grok.com/news/cursor-is-now-grok-build)されました。** ローカルモデルの設定方法は記載されていません。',
          '[APIキーのドキュメント](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)によると、自分のキーはチャットモデルでのみ使え、Tab補完は内蔵モデルを使い続け、すべてのリクエストはプロンプト構築のためにGrok Buildのサーバーを経由します。',
          'リクエストを送るのはこれらのサーバーなので、お使いのパソコンの`http://localhost:11434`には届きません。[ユーザーによる解説](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)では、公開トンネルでモデルを外部に公開する方法が紹介されています。その場合でもコードはGrok Buildのサーバーを通り、ローカルのTab補完はありません。手元に残す必要があるコードには使わないでください。',
        ],
      },
      bestModels: {
        title: 'コード向けにどのモデルを使えますか？',
        columns: [
          'モデル',
          'ダウンロードサイズ',
          '主な用途',
        ],
        rows: [
          {
            'モデル': 'Qwen2.5-Coder 1.5B',
            'ダウンロードサイズ': '986 MB',
            '主な用途': 'Tab補完、メモリが非常に少ない場合',
          },
          {
            'モデル': 'Qwen2.5-Coder 3B',
            'ダウンロードサイズ': '1.9 GB',
            '主な用途': 'Tab補完、VRAM 16 GB未満',
          },
          {
            'モデル': 'Qwen2.5-Coder 7B',
            'ダウンロードサイズ': '4.7 GB',
            '主な用途': '一般的な出発点',
          },
          {
            'モデル': 'Qwen2.5-Coder 14B',
            'ダウンロードサイズ': '9.0 GB',
            '主な用途': '品質重視、メモリ多め',
          },
          {
            'モデル': 'Code Llama 13B',
            'ダウンロードサイズ': '7.4 GB',
            '主な用途': '古めの汎用コードモデル',
          },
          {
            'モデル': 'DeepSeek-Coder 6.7B',
            'ダウンロードサイズ': '3.8 GB',
            '主な用途': '古めのコードモデル',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: '必要なハードウェアとメモリは？',
        content: [
          '**使えるメモリに合わせてモデルを選びます。** 下のVRAM区分は[llama.vscodeのREADME](https://github.com/ggml-org/llama.vscode)にあるFIM（穴埋め補完）プリセット、RAM区分は[Clineのドキュメント](https://docs.cline.bot/running-models-locally/overview)によるものです。応答時間はハードウェア、モデル、コンテキスト長で変わるため、頼る前にご自身の環境で試してください。',
        ],
        columns: [
          'メモリ',
          'おすすめの出発点',
        ],
        rows: [
          {
            'メモリ': 'VRAM 8 GB未満',
            'おすすめの出発点': 'Qwen2.5-Coder 1.5B',
          },
          {
            'メモリ': 'VRAM 16 GB未満',
            'おすすめの出発点': 'Qwen2.5-Coder 3B',
          },
          {
            'メモリ': 'VRAM 16 GB超',
            'おすすめの出発点': 'Qwen2.5-Coder 7B',
          },
          {
            'メモリ': 'VRAM 64 GB超',
            'おすすめの出発点': 'Qwen 30BのFIMプリセット',
          },
          {
            'メモリ': 'RAM 16～32 GB（Cline）',
            'おすすめの出発点': '小型または量子化モデル',
          },
          {
            'メモリ': 'RAM 32～64 GB（Cline）',
            'おすすめの出発点': '中規模のコードモデル',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'llama.vscodeでローカルのTab補完を追加するには？',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode)はggml-orgのVS Code拡張機能で、ローカルのllama.cppサーバーからコードを提案します。提案は`Tab`で確定します。メニューからクラウドモデルも追加できるため、コードを手元に残す必要がある場合はローカルの環境を選んでください。',
        codeBlock: '# llama-vscode拡張機能を入れてから、llama.cppを入れます\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# VRAMに合う行を実行します\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ローカルコード補完セットアップで何が一般的な間違いですか？',
        items: [
          '**ClineにTab補完を期待する。** Clineはエージェントです。入力中の提案にはllama.vscodeを使います。',
          '**メモリに対して大きすぎるモデルを使う。** エディターとコンテキストの分を空け、応答が滞る場合はサイズを下げます。',
          '**自分のキーを受け付けるからローカルだと思い込む。** 非公開コードを送る前にリクエストの経路を確認してください。',
          '**確認を省く。** エージェントの変更案は承認前にすべて読んでください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'VS Codeでのローカル開発に関するよくある質問',
        faqs: [
          {
            q: 'Ollamaでローカル開発を始めるには、どのモデルがよいですか？',
            a: 'Qwen2.5-Coder 7Bが一般的な出発点です。[Ollamaのダウンロード](https://ollama.com/library/qwen2.5-coder)は4.7 GBです。メモリが少ない場合は3B（1.9 GB）や1.5Bを試してください。',
          },
          {
            q: 'Cursor（現Grok Build）はローカルLLMに標準対応していますか？',
            a: 'ローカルモデルの設定方法は記載されていません。自分のキーはチャットモデルのみで、Tab補完は内蔵モデルを使い、リクエストはGrok Buildのサーバーを経由します（[ドキュメント](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)）。',
          },
          {
            q: 'ClineにTab補完はありますか？',
            a: 'Clineは承認を得てファイルを編集しコマンドを実行するエージェントで、インライン補完ではありません。ローカルのTab補完にはllama.vscodeを使います。',
          },
          {
            q: 'Clineをローカルモデルで設定するには？',
            a: 'Ollamaをインストールしてコード用モデルを取得し、VS CodeにCline拡張機能を入れ、プロバイダーにOllama（ベースURL http://localhost:11434）を選び、モデルを指定してCompact Promptを有効にします。',
          },
          {
            q: 'Continue.devはまだ使えますか？',
            a: '動作はしますが開発は終了しています。最終版は2026年6月19日のv2.0.0で、リポジトリは読み取り専用のため、修正やセキュリティ更新はありません。',
          },
          {
            q: 'ClineがReplitに加わって何が変わりましたか？',
            a: '2026年12月16日にClineの新規アカウント登録が終了しました。既存のクレジットとClinePassは2027年1月15日まで利用でき、コードはApache 2.0で公開が続きます。',
          },
          {
            q: 'ローカルのコード補完はオフラインで動きますか？',
            a: 'ダウンロード済みのモデルはインターネット接続なしで応答できます。インストールした各拡張機能のクラウド設定とテレメトリ設定を確認してください。',
          },
          {
            q: 'ここで比較したものより新しいQwenモデルはありますか？',
            a: 'はい。[公式のQwen4リポジトリ](https://github.com/QwenLM/Qwen4)によると、Qwenは2026年12月4日にQwen4-35B-A3Bのオープンウェイトを公開しました。このページの比較はその公開前に書かれたもので、PromptQuorumはQwen4-35B-A3Bをテストしていません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連情報',
        items: [
          '[ローカルLLM向け最高のAIコーディングアシスタント](/ja/local-llms/best-ai-coding-assistant-local-llm) -- ローカルLLMに対応するコーディングアシスタントの比較。',
          '[ローカルLLM開発スタック](/ja/local-llms/local-llm-developer-stack) -- IDE統合を超えたAPIサーバーと本番モニタリングを含む完全スタック。',
          '[Ollama をインストール](/ja/local-llms/how-to-install-ollama) -- コード補完用 Ollama セットアップ。',
          '[コーディング用の最高のローカル LLM](/ja/local-llms/best-local-llms-for-coding) -- 詳細なコーディングモデルベンチマーク。',
          '[How to Install LM Studio](/ja/local-llms/how-to-install-lm-studio) -- どのツールを使用するか。',
          '[ローカル LLM OpenAI 互換 API](/ja/local-llms/local-llm-openai-compatible-api) -- コード補完 API。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[Cline：モデルをローカルで実行する](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline：Replitへの参加](https://cline.bot/announcement)',
          '[Grok：CursorはGrok Buildになりました](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build：APIキーのドキュメント](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[llama.vscodeリポジトリ（ggml-org）](https://github.com/ggml-org/llama.vscode)',
          '[CursorでベースURLにlocalhostを指定できない理由（ユーザー解説）](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Ollamaライブラリ：qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Continueリポジトリ（読み取り専用）](https://github.com/continuedev/continue)',
          '[The New Stack：CursorがContinueを買収](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'VS CodeとCursor（現Grok Build）でローカルLLMを使う：設定ガイド',
      description: 'Clineとllama.vscodeでVS CodeにローカルLLMを導入。設定手順、モデルサイズ、必要なハードウェア、Grok Build（旧Cursor）でローカル利用できる範囲を解説します。',
      url: 'https://www.promptquorum.com/ja/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'ja',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'VS Codeでローカルのコードモデルを設定する方法',
      description: 'Clineとllama.vscodeでVS CodeにローカルLLMを導入。設定手順、モデルサイズ、必要なハードウェア、Grok Build（旧Cursor）でローカル利用できる範囲を解説します。',
      url: 'https://www.promptquorum.com/ja/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Ollamaを入れてモデルを取得',
          text: 'Ollamaをインストールし、ollama pull qwen2.5-coder:7b を実行します。',
        },
        {
          '@type': 'HowToStep',
          name: 'Clineを設定',
          text: 'Cline拡張機能を入れ、プロバイダーにOllama（ベースURL http://localhost:11434）を選び、Compact Promptを有効にします。',
        },
        {
          '@type': 'HowToStep',
          name: 'Tab補完を追加',
          text: 'llama.vscodeを入れ、VRAMに合うプリセットでllama.cppサーバーを起動します。',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Ollamaでローカル開発を始めるには、どのモデルがよいですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7Bが一般的な出発点です。Ollamaのダウンロードは4.7 GBです。メモリが少ない場合は3B（1.9 GB）や1.5Bを試してください。',
          },
        },
        {
          '@type': 'Question',
          name: 'Cursor（現Grok Build）はローカルLLMに標準対応していますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ローカルモデルの設定方法は記載されていません。自分のキーはチャットモデルのみで、Tab補完は内蔵モデルを使い、リクエストはGrok Buildのサーバーを経由します（ドキュメント）。',
          },
        },
        {
          '@type': 'Question',
          name: 'ClineにTab補完はありますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Clineは承認を得てファイルを編集しコマンドを実行するエージェントで、インライン補完ではありません。ローカルのTab補完にはllama.vscodeを使います。',
          },
        },
        {
          '@type': 'Question',
          name: 'Clineをローカルモデルで設定するには？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ollamaをインストールしてコード用モデルを取得し、VS CodeにCline拡張機能を入れ、プロバイダーにOllama（ベースURL http://localhost:11434）を選び、モデルを指定してCompact Promptを有効にします。',
          },
        },
        {
          '@type': 'Question',
          name: 'Continue.devはまだ使えますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '動作はしますが開発は終了しています。最終版は2026年6月19日のv2.0.0で、リポジトリは読み取り専用のため、修正やセキュリティ更新はありません。',
          },
        },
        {
          '@type': 'Question',
          name: 'ClineがReplitに加わって何が変わりましたか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2026年12月16日にClineの新規アカウント登録が終了しました。既存のクレジットとClinePassは2027年1月15日まで利用でき、コードはApache 2.0で公開が続きます。',
          },
        },
        {
          '@type': 'Question',
          name: 'ローカルのコード補完はオフラインで動きますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ダウンロード済みのモデルはインターネット接続なしで応答できます。インストールした各拡張機能のクラウド設定とテレメトリ設定を確認してください。',
          },
        },
        {
          '@type': 'Question',
          name: 'ここで比較したものより新しいQwenモデルはありますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'はい。公式のQwen4リポジトリによると、Qwenは2026年12月4日にQwen4-35B-A3Bのオープンウェイトを公開しました。このページの比較はその公開前に書かれたもので、PromptQuorumはQwen4-35B-A3Bをテストしていません。',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'VS CodeとCursor（現Grok Build）でローカルLLMを使う：設定ガイド',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'ClineはOllama（ポート11434）またはLM Studio（ポート1234）に接続します。エージェントであり、Tab補完ではありません。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'llama.vscodeはllama.cppを通じてローカルのTab補完を提供します。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'CursorはGrok Buildになりました。自分のAPIキーはチャットモデルでのみ使え、Tab補完は内蔵モデルを使い続けます（ドキュメント）。',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Continue.devは読み取り専用で、不具合修正もセキュリティ更新もありません。',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'モデルサイズはメモリに合わせて選びます。大きいモデルほど多くのVRAMやRAMが必要です。',
        },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: '在VS Code和Cursor（现Grok Build）中使用本地大模型：设置指南',
    seoTitle: 'VS Code和Cursor中使用本地大模型实现代码补全的完整教程 2026',
    intro: '要在VS Code中搭建本地环境，可用[Cline](https://docs.cline.bot/running-models-locally/overview)（Apache 2.0）配合Ollama或LM Studio处理聊天和智能体任务，用[llama.vscode](https://github.com/ggml-org/llama.vscode)实现Tab补全。Continue.dev已停止开发：仓库只读，最后版本是2026年6月19日的v2.0.0。Cursor已于2026年11月30日[更名为Grok Build](https://grok.com/news/cursor-is-now-grok-build)，其Tab补全和请求路由仍在Grok Build服务器上。本指南介绍设置、模型大小和硬件。',
    metaDescription: '用Cline和llama.vscode在VS Code中运行本地大模型：设置步骤、模型大小、硬件要求，以及Grok Build（原Cursor）在本地能做什么、不能做什么。',
    publishDate: '2026-04-04',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '本地代码补全',
    toc: [
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: '硬件与内存',
        anchor: '#performance',
      },
      {
        label: '用llama.vscode做Tab补全',
        anchor: '#advanced',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
      {
        label: '资料来源',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '在VS Code中，你可以用Cline（聊天和智能体）和llama.vscode（Tab补全）运行本地模型；原Cursor的Grok Build不是本地方案。',
          },
          {
            type: 'plain-terms',
            text: '不把代码发给云端AI服务，而是在自己的电脑上运行模型。Cline是免费扩展，经你批准后读取和修改文件。llama.vscode在你输入时给出代码建议。',
          },
        ],
        items: [
          'Cline连接Ollama（端口11434）或LM Studio（端口1234）；它是智能体，不是Tab补全。',
          'llama.vscode通过llama.cpp提供本地Tab补全。',
          'Cursor现在叫Grok Build。自带API密钥只能用于聊天模型，Tab补全仍使用其内置模型（[文档](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)）。',
          'Continue.dev仓库只读，不再有错误修复和安全更新。',
          '按内存选择模型大小：模型越大，需要的显存或内存越多。',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: '如何在VS Code中为Cline配置Ollama？',
        content: 'Cline是开源编程智能体，其[本地模型文档](https://docs.cline.bot/running-models-locally/overview)涵盖Ollama和LM Studio。**Cline于2026年12月16日[加入Replit](https://cline.bot/announcement)：**新账户注册已关闭，现有Cline额度和ClinePass可使用到2027年1月15日，源代码继续以Apache 2.0提供。',
        codeBlock: '# 1. 从ollama.com安装Ollama，然后下载代码模型\nollama pull qwen2.5-coder:7b\n\n# 2. 从VS Code扩展市场安装Cline扩展\n\n# 3. 打开Cline设置，选择Ollama提供方\n#    基础URL: http://localhost:11434\n#    模型: qwen2.5-coder:7b\n\n# 4. Settings → Features：开启"Use Compact Prompt"',
        codeLanguage: 'bash',
      },
      cursor: {
        title: 'Grok Build（原Cursor）能使用本地模型吗？',
        content: [
          '**Grok Build就是原来的Cursor编辑器，于[2026年11月30日更名](https://grok.com/news/cursor-is-now-grok-build)。** 官方没有提供本地模型的设置说明。',
          '根据[API密钥文档](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)，自带密钥只能用于聊天模型，Tab补全仍使用内置模型，所有请求都会经过Grok Build服务器以构建提示词。',
          '由于请求由这些服务器发出，它们无法访问你电脑上的`http://localhost:11434`。一篇[用户教程](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)介绍了通过公网隧道暴露模型的做法。即便如此，代码仍会经过Grok Build服务器，也没有本地Tab补全，因此必须留在本机的代码不要走这条路。',
        ],
      },
      bestModels: {
        title: '哪些模型可以用来写代码？',
        columns: [
          '模型',
          '下载大小',
          '典型用途',
        ],
        rows: [
          {
            '模型': 'Qwen2.5-Coder 1.5B',
            '下载大小': '986 MB',
            '典型用途': 'Tab补全，内存很少',
          },
          {
            '模型': 'Qwen2.5-Coder 3B',
            '下载大小': '1.9 GB',
            '典型用途': 'Tab补全，显存低于16 GB',
          },
          {
            '模型': 'Qwen2.5-Coder 7B',
            '下载大小': '4.7 GB',
            '典型用途': '常见起点',
          },
          {
            '模型': 'Qwen2.5-Coder 14B',
            '下载大小': '9.0 GB',
            '典型用途': '质量更高，占用更多内存',
          },
          {
            '模型': 'Code Llama 13B',
            '下载大小': '7.4 GB',
            '典型用途': '较早的通用代码模型',
          },
          {
            '模型': 'DeepSeek-Coder 6.7B',
            '下载大小': '3.8 GB',
            '典型用途': '较早的代码模型',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: '需要什么硬件和内存？',
        content: [
          '**按可用内存选择模型。** 下面的显存档位是[llama.vscode README](https://github.com/ggml-org/llama.vscode)中的FIM（中间填充）预设，内存档位来自[Cline文档](https://docs.cline.bot/running-models-locally/overview)。响应时间取决于硬件、模型和上下文长度，依赖之前请先在自己的环境中试用。',
        ],
        columns: [
          '内存',
          '建议起点',
        ],
        rows: [
          {
            '内存': '显存低于8 GB',
            '建议起点': 'Qwen2.5-Coder 1.5B',
          },
          {
            '内存': '显存低于16 GB',
            '建议起点': 'Qwen2.5-Coder 3B',
          },
          {
            '内存': '显存超过16 GB',
            '建议起点': 'Qwen2.5-Coder 7B',
          },
          {
            '内存': '显存超过64 GB',
            '建议起点': 'Qwen 30B FIM预设',
          },
          {
            '内存': '内存16–32 GB（Cline）',
            '建议起点': '小型或量化模型',
          },
          {
            '内存': '内存32–64 GB（Cline）',
            '建议起点': '中等规模代码模型',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: '如何用llama.vscode添加本地Tab补全？',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode)是ggml-org的VS Code扩展，从本地llama.cpp服务器给出代码建议，按`Tab`接受。它的菜单也能添加云端模型，因此如果代码必须留在本机，请选择本地环境。',
        codeBlock: '# 先安装llama-vscode扩展，再安装llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# 运行与你显存相符的那一行\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '设置本地代码补全时有哪些常见错误？',
        items: [
          '**指望Cline提供Tab补全。** Cline是智能体，行内建议请用llama.vscode。',
          '**使用超出内存的大模型。** 为编辑器和上下文留出内存；响应卡顿就换小一号。',
          '**以为能填自带密钥的编辑器就是本地的。** 发送私有代码前先确认请求经过哪里。',
          '**跳过审查。** 批准之前请阅读智能体提出的每一处修改。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '关于在VS Code中本地编程的常见问题',
        faqs: [
          {
            q: '用Ollama做本地编程，从哪个模型开始比较好？',
            a: 'Qwen2.5-Coder 7B是常见起点，[Ollama下载](https://ollama.com/library/qwen2.5-coder)大小为4.7 GB。内存较少时可试3B（1.9 GB）或1.5B。',
          },
          {
            q: 'Cursor（现Grok Build）原生支持本地大模型吗？',
            a: '没有提供本地模型的设置说明。自带密钥只能用于聊天模型，Tab补全使用内置模型，请求经过Grok Build服务器（[文档](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)）。',
          },
          {
            q: 'Cline有Tab补全吗？',
            a: 'Cline是经你批准后编辑文件、执行命令的智能体，不是行内自动补全。本地Tab补全请用llama.vscode。',
          },
          {
            q: '如何让Cline使用本地模型？',
            a: '安装Ollama并拉取代码模型，在VS Code中安装Cline扩展，选择Ollama提供方（基础URL http://localhost:11434），选定模型并开启Compact Prompt。',
          },
          {
            q: '还能用Continue.dev吗？',
            a: '仍可运行，但已停止开发：最后版本是2026年6月19日的v2.0.0，仓库只读，不再有修复和安全更新。',
          },
          {
            q: 'Cline加入Replit后有什么变化？',
            a: '2026年12月16日起Cline新账户注册关闭，现有额度和ClinePass可用到2027年1月15日，代码继续以Apache 2.0提供。',
          },
          {
            q: '本地代码补全能离线使用吗？',
            a: '已下载的模型无需联网即可响应。请检查所装每个扩展的云端和遥测设置。',
          },
          {
            q: '有比这里比较的模型更新的Qwen模型吗？',
            a: '有。根据[Qwen4官方仓库](https://github.com/QwenLM/Qwen4)，Qwen于2026年12月4日发布了Qwen4-35B-A3B的开放权重。本页的比较写于该发布之前，PromptQuorum未测试过Qwen4-35B-A3B。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地LLM最佳AI编码助手](/zh/local-llms/best-ai-coding-assistant-local-llm) -- 支持本地大模型的编程助手对比。',
          '[本地LLM开发栈](/zh/local-llms/local-llm-developer-stack) -- 超越IDE集成的完整栈，包含API服务器搭建和生产监控。',
          '[安装Ollama](/zh/local-llms/how-to-install-ollama) -- 代码补全Ollama设置。',
          '[编码的最佳本地LLM](/zh/local-llms/best-local-llms-for-coding) -- 详细编码模型基准。',
          '[How to Install LM Studio](/zh/local-llms/how-to-install-lm-studio) -- 使用哪个工具。',
          '[本地LLM OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api) -- 代码补全API。',
        ],
      },
      sources: {
        id: 'sources',
        title: '源代码',
        items: [
          '[Cline：在本地运行模型](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline：加入Replit](https://cline.bot/announcement)',
          '[Grok：Cursor更名为Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build：API密钥文档](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[llama.vscode仓库（ggml-org）](https://github.com/ggml-org/llama.vscode)',
          '[为什么localhost不能作为Cursor的基础URL（用户教程）](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Ollama模型库：qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Continue仓库（只读）](https://github.com/continuedev/continue)',
          '[The New Stack：Cursor收购Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '在VS Code和Cursor（现Grok Build）中使用本地大模型：设置指南',
      description: '用Cline和llama.vscode在VS Code中运行本地大模型：设置步骤、模型大小、硬件要求，以及Grok Build（原Cursor）在本地能做什么、不能做什么。',
      url: 'https://www.promptquorum.com/zh/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'zh',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: '如何在VS Code中设置本地代码模型',
      description: '用Cline和llama.vscode在VS Code中运行本地大模型：设置步骤、模型大小、硬件要求，以及Grok Build（原Cursor）在本地能做什么、不能做什么。',
      url: 'https://www.promptquorum.com/zh/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: '安装Ollama并拉取模型',
          text: '安装Ollama并运行：ollama pull qwen2.5-coder:7b',
        },
        {
          '@type': 'HowToStep',
          name: '配置Cline',
          text: '安装Cline扩展，选择Ollama提供方（基础URL http://localhost:11434），开启Compact Prompt。',
        },
        {
          '@type': 'HowToStep',
          name: '添加Tab补全',
          text: '安装llama.vscode，用与你显存相符的预设启动llama.cpp服务器。',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '用Ollama做本地编程，从哪个模型开始比较好？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7B是常见起点，Ollama下载大小为4.7 GB。内存较少时可试3B（1.9 GB）或1.5B。',
          },
        },
        {
          '@type': 'Question',
          name: 'Cursor（现Grok Build）原生支持本地大模型吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '没有提供本地模型的设置说明。自带密钥只能用于聊天模型，Tab补全使用内置模型，请求经过Grok Build服务器（文档）。',
          },
        },
        {
          '@type': 'Question',
          name: 'Cline有Tab补全吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cline是经你批准后编辑文件、执行命令的智能体，不是行内自动补全。本地Tab补全请用llama.vscode。',
          },
        },
        {
          '@type': 'Question',
          name: '如何让Cline使用本地模型？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '安装Ollama并拉取代码模型，在VS Code中安装Cline扩展，选择Ollama提供方（基础URL http://localhost:11434），选定模型并开启Compact Prompt。',
          },
        },
        {
          '@type': 'Question',
          name: '还能用Continue.dev吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '仍可运行，但已停止开发：最后版本是2026年6月19日的v2.0.0，仓库只读，不再有修复和安全更新。',
          },
        },
        {
          '@type': 'Question',
          name: 'Cline加入Replit后有什么变化？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2026年12月16日起Cline新账户注册关闭，现有额度和ClinePass可用到2027年1月15日，代码继续以Apache 2.0提供。',
          },
        },
        {
          '@type': 'Question',
          name: '本地代码补全能离线使用吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '已下载的模型无需联网即可响应。请检查所装每个扩展的云端和遥测设置。',
          },
        },
        {
          '@type': 'Question',
          name: '有比这里比较的模型更新的Qwen模型吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '有。根据Qwen4官方仓库，Qwen于2026年12月4日发布了Qwen4-35B-A3B的开放权重。本页的比较写于该发布之前，PromptQuorum未测试过Qwen4-35B-A3B。',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '在VS Code和Cursor（现Grok Build）中使用本地大模型：设置指南',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Cline连接Ollama（端口11434）或LM Studio（端口1234）；它是智能体，不是Tab补全。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'llama.vscode通过llama.cpp提供本地Tab补全。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Cursor现在叫Grok Build。自带API密钥只能用于聊天模型，Tab补全仍使用其内置模型（文档）。',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Continue.dev仓库只读，不再有错误修复和安全更新。',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: '按内存选择模型大小：模型越大，需要的显存或内存越多。',
        },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'LLM locales con VS Code y Cursor (ahora Grok Build): guía de configuración',
    seoTitle: 'LLMs Locales en VS Code y Cursor: Guía de Configuración 2026',
    intro: 'Para un entorno local en VS Code, usa [Cline](https://docs.cline.bot/running-models-locally/overview) (Apache 2.0) con Ollama o LM Studio para chat y tareas de agente, y [llama.vscode](https://github.com/ggml-org/llama.vscode) para el autocompletado con Tab. Continue.dev está descontinuado: su repositorio es de solo lectura y la última versión fue la v2.0.0 del 19 de junio de 2026. Cursor pasó a llamarse [Grok Build](https://grok.com/news/cursor-is-now-grok-build) el 30 de noviembre de 2026; su autocompletado Tab y el enrutamiento de peticiones siguen en los servidores de Grok Build. Esta guía cubre la configuración, el tamaño de los modelos y el hardware.',
    metaDescription: 'LLM local en VS Code con Cline y llama.vscode: configuración, tamaños de modelo, hardware y qué puede hacer Grok Build (antes Cursor) en local.',
    publishDate: '2026-04-04',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'completación de código local',
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Grok Build (antes Cursor)',
        anchor: '#cursor-editor',
      },
      {
        label: 'Modelos para código',
        anchor: '#best-models',
      },
      {
        label: 'Hardware y memoria',
        anchor: '#performance',
      },
      {
        label: 'Autocompletado Tab con llama.vscode',
        anchor: '#advanced',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'En VS Code puedes ejecutar un modelo local con Cline (chat y agente) y llama.vscode (autocompletado Tab); Grok Build, antes Cursor, no es una opción local.',
          },
          {
            type: 'plain-terms',
            text: 'En lugar de enviar tu código a un servicio de IA en la nube, ejecutas el modelo en tu propio equipo. Cline es una extensión gratuita que lee y edita archivos con tu aprobación. llama.vscode sugiere código mientras escribes.',
          },
        ],
        items: [
          'Cline se conecta a Ollama (puerto 11434) o LM Studio (puerto 1234); es un agente, no un autocompletado Tab.',
          'llama.vscode ofrece autocompletado Tab local mediante llama.cpp.',
          'Cursor ahora es Grok Build. Tus claves API solo funcionan con modelos de chat y el autocompletado Tab sigue usando sus modelos integrados ([documentación](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'Continue.dev es de solo lectura y no recibe correcciones ni actualizaciones de seguridad.',
          'Elige el tamaño del modelo según tu memoria: los modelos grandes necesitan más VRAM o RAM.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: '¿Cómo configurar Cline con Ollama en VS Code?',
        content: 'Cline es un agente de programación de código abierto. Su [documentación de modelos locales](https://docs.cline.bot/running-models-locally/overview) cubre Ollama y LM Studio. **Cline [se unió a Replit](https://cline.bot/announcement) el 16 de diciembre de 2026:** las altas de cuentas nuevas están cerradas, los créditos de Cline y ClinePass existentes pueden usarse hasta el 15 de enero de 2027 y el código sigue disponible bajo Apache 2.0.',
        codeBlock: '# 1. Instala Ollama desde ollama.com y descarga un modelo de código\nollama pull qwen2.5-coder:7b\n\n# 2. Instala la extensión Cline desde el marketplace de VS Code\n\n# 3. Abre los ajustes de Cline y elige el proveedor Ollama\n#    URL base: http://localhost:11434\n#    Modelo: qwen2.5-coder:7b\n\n# 4. Settings → Features: activa "Use Compact Prompt"',
        codeLanguage: 'bash',
      },
      cursor: {
        id: 'cursor-editor',
        title: '¿Puede Grok Build (antes Cursor) usar un modelo local?',
        content: [
          '**Grok Build es el editor antes llamado Cursor; [cambió de nombre el 30 de noviembre de 2026](https://grok.com/news/cursor-is-now-grok-build).** No documenta ninguna configuración con modelos locales.',
          'Según la [documentación de claves API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys), tus claves solo funcionan con modelos de chat, el autocompletado Tab sigue usando los modelos integrados y todas las peticiones pasan por los servidores de Grok Build para construir el prompt.',
          'Como la petición la hacen esos servidores, `http://localhost:11434` de tu equipo no es accesible para ellos. Una [guía de un usuario](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e) describe cómo exponer el modelo mediante un túnel público. Aun así, tu código pasa por los servidores de Grok Build y no hay autocompletado Tab local, así que no uses esta vía para código que deba quedarse en tu equipo.',
        ],
      },
      bestModels: {
        id: 'best-models',
        title: '¿Qué modelos puedes usar para código?',
        columns: [
          'Modelo',
          'Tamaño de descarga',
          'Uso típico',
        ],
        rows: [
          {
            Modelo: 'Qwen2.5-Coder 1.5B',
            'Tamaño de descarga': '986 MB',
            'Uso típico': 'Autocompletado Tab, muy poca memoria',
          },
          {
            Modelo: 'Qwen2.5-Coder 3B',
            'Tamaño de descarga': '1,9 GB',
            'Uso típico': 'Autocompletado Tab, menos de 16 GB de VRAM',
          },
          {
            Modelo: 'Qwen2.5-Coder 7B',
            'Tamaño de descarga': '4,7 GB',
            'Uso típico': 'Punto de partida habitual',
          },
          {
            Modelo: 'Qwen2.5-Coder 14B',
            'Tamaño de descarga': '9,0 GB',
            'Uso típico': 'Más calidad, más memoria',
          },
          {
            Modelo: 'Code Llama 13B',
            'Tamaño de descarga': '7,4 GB',
            'Uso típico': 'Modelo de código general antiguo',
          },
          {
            Modelo: 'DeepSeek-Coder 6.7B',
            'Tamaño de descarga': '3,8 GB',
            'Uso típico': 'Modelo de código antiguo',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: '¿Qué hardware y memoria necesitas?',
        content: [
          '**Elige el modelo según la memoria disponible.** Los niveles de VRAM son los ajustes FIM (fill-in-the-middle) del [README de llama.vscode](https://github.com/ggml-org/llama.vscode); los de RAM proceden de la [documentación de Cline](https://docs.cline.bot/running-models-locally/overview). El tiempo de respuesta depende del hardware, el modelo y la longitud del contexto, así que prueba tu configuración antes de depender de ella.',
        ],
        columns: [
          'Memoria',
          'Punto de partida sugerido',
        ],
        rows: [
          {
            Memoria: 'Menos de 8 GB de VRAM',
            'Punto de partida sugerido': 'Qwen2.5-Coder 1.5B',
          },
          {
            Memoria: 'Menos de 16 GB de VRAM',
            'Punto de partida sugerido': 'Qwen2.5-Coder 3B',
          },
          {
            Memoria: 'Más de 16 GB de VRAM',
            'Punto de partida sugerido': 'Qwen2.5-Coder 7B',
          },
          {
            Memoria: 'Más de 64 GB de VRAM',
            'Punto de partida sugerido': 'Ajuste FIM Qwen 30B',
          },
          {
            Memoria: '16–32 GB de RAM (Cline)',
            'Punto de partida sugerido': 'Modelos pequeños o cuantizados',
          },
          {
            Memoria: '32–64 GB de RAM (Cline)',
            'Punto de partida sugerido': 'Modelos de código medianos',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: '¿Cómo añadir autocompletado Tab local con llama.vscode?',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode) es una extensión de VS Code de ggml-org que sugiere código desde un servidor llama.cpp local. Acepta una sugerencia con `Tab`. Su menú también permite añadir modelos en la nube, así que elige un entorno local si el código debe quedarse en tu equipo.',
        codeBlock: '# Instala la extensión llama-vscode y después llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# Ejecuta la línea que corresponda a tu VRAM\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '¿Cuáles son los errores comunes al configurar completaciones de código locales?',
        items: [
          '**Esperar autocompletado Tab de Cline.** Cline es un agente. Para sugerencias en línea usa llama.vscode.',
          '**Usar un modelo demasiado grande para tu memoria.** Deja memoria libre para el editor y el contexto; baja de tamaño si las respuestas se atascan.',
          '**Suponer que un editor es local porque acepta tu clave.** Comprueba por dónde pasan las peticiones antes de enviar código privado.',
          '**Saltarse la revisión.** Lee cada cambio que proponga un agente antes de aprobarlo.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes sobre programar en local con VS Code',
        faqs: [
          {
            q: '¿Qué modelo es un buen comienzo para programar en local con Ollama?',
            a: 'Qwen2.5-Coder 7B es un punto de partida habitual; su [descarga en Ollama](https://ollama.com/library/qwen2.5-coder) ocupa 4,7 GB. Con menos memoria, prueba el tamaño 3B (1,9 GB) o 1.5B.',
          },
          {
            q: '¿Cursor (ahora Grok Build) admite LLM locales de forma nativa?',
            a: 'No documenta ninguna configuración con modelos locales. Tus claves solo funcionan con modelos de chat, el autocompletado Tab usa modelos integrados y las peticiones pasan por los servidores de Grok Build ([documentación](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: '¿Ofrece Cline autocompletado Tab?',
            a: 'Cline funciona como un agente que edita archivos y ejecuta comandos con tu aprobación, no como autocompletado en línea. Para el autocompletado Tab local usa llama.vscode.',
          },
          {
            q: '¿Cómo configuro Cline con un modelo local?',
            a: 'Instala Ollama, descarga un modelo de código, instala la extensión Cline en VS Code, elige el proveedor Ollama con la URL base http://localhost:11434, selecciona el modelo y activa Compact Prompt.',
          },
          {
            q: '¿Puedo seguir usando Continue.dev?',
            a: 'Sigue funcionando, pero está descontinuado: la última versión fue la v2.0.0 del 19 de junio de 2026 y el repositorio es de solo lectura, sin correcciones ni actualizaciones de seguridad.',
          },
          {
            q: '¿Qué cambió cuando Cline se unió a Replit?',
            a: 'Las altas de cuentas nuevas de Cline se cerraron el 16 de diciembre de 2026, los créditos y ClinePass existentes pueden usarse hasta el 15 de enero de 2027 y el código sigue disponible bajo Apache 2.0.',
          },
          {
            q: '¿Funciona el autocompletado de código local sin conexión?',
            a: 'Un modelo descargado puede responder sin conexión a internet. Revisa los ajustes de nube y telemetría de cada extensión que instales.',
          },
          {
            q: '¿Hay un modelo Qwen más reciente que los comparados aquí?',
            a: 'Sí. Según el [repositorio oficial de Qwen4](https://github.com/QwenLM/Qwen4), Qwen publicó los pesos abiertos de Qwen4-35B-A3B el 4 de diciembre de 2026. La comparación de esta página se escribió antes de ese lanzamiento y PromptQuorum no ha probado Qwen4-35B-A3B.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejor asistente de código IA para LLM local](/es/local-llms/best-ai-coding-assistant-local-llm) -- Comparativa de asistentes de código con soporte para LLM locales.',
          '[Stack de desarrollador con LLM local](/es/local-llms/local-llm-developer-stack) -- El stack completo que incluye configuración del servidor API y monitoreo en producción más allá de la integración con el IDE.',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) -- Configura Ollama para completaciones de código.',
          '[Mejores LLMs locales para programación](/es/local-llms/best-local-llms-for-coding) -- Benchmark detallado de modelos de código.',
          '[How to Install LM Studio](/es/local-llms/how-to-install-lm-studio) -- Qué herramienta usar.',
          '[API compatible con OpenAI para LLM local](/es/local-llms/local-llm-openai-compatible-api) -- APIs para completaciones de código.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Cline: ejecutar modelos en local](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline: incorporación a Replit](https://cline.bot/announcement)',
          '[Grok: Cursor ahora es Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build: documentación de claves API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[Repositorio de llama.vscode (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[Por qué localhost falla como URL base en Cursor (guía de usuario)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Biblioteca de Ollama: qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Repositorio de Continue (solo lectura)](https://github.com/continuedev/continue)',
          '[The New Stack: Cursor adquiere Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM locales con VS Code y Cursor (ahora Grok Build): guía de configuración',
      description: 'LLM local en VS Code con Cline y llama.vscode: configuración, tamaños de modelo, hardware y qué puede hacer Grok Build (antes Cursor) en local.',
      url: 'https://www.promptquorum.com/es/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'es',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Cómo configurar un modelo de código local en VS Code',
      description: 'LLM local en VS Code con Cline y llama.vscode: configuración, tamaños de modelo, hardware y qué puede hacer Grok Build (antes Cursor) en local.',
      url: 'https://www.promptquorum.com/es/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Instalar Ollama y descargar un modelo',
          text: 'Instala Ollama y ejecuta: ollama pull qwen2.5-coder:7b',
        },
        {
          '@type': 'HowToStep',
          name: 'Configurar Cline',
          text: 'Instala la extensión Cline, elige el proveedor Ollama con la URL base http://localhost:11434 y activa Compact Prompt.',
        },
        {
          '@type': 'HowToStep',
          name: 'Añadir autocompletado Tab',
          text: 'Instala llama.vscode e inicia un servidor llama.cpp con el ajuste que corresponda a tu VRAM.',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qué modelo es un buen comienzo para programar en local con Ollama?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7B es un punto de partida habitual; su descarga en Ollama ocupa 4,7 GB. Con menos memoria, prueba el tamaño 3B (1,9 GB) o 1.5B.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cursor (ahora Grok Build) admite LLM locales de forma nativa?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No documenta ninguna configuración con modelos locales. Tus claves solo funcionan con modelos de chat, el autocompletado Tab usa modelos integrados y las peticiones pasan por los servidores de Grok Build (documentación).',
          },
        },
        {
          '@type': 'Question',
          name: '¿Ofrece Cline autocompletado Tab?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cline funciona como un agente que edita archivos y ejecuta comandos con tu aprobación, no como autocompletado en línea. Para el autocompletado Tab local usa llama.vscode.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo configuro Cline con un modelo local?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Instala Ollama, descarga un modelo de código, instala la extensión Cline en VS Code, elige el proveedor Ollama con la URL base http://localhost:11434, selecciona el modelo y activa Compact Prompt.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo seguir usando Continue.dev?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sigue funcionando, pero está descontinuado: la última versión fue la v2.0.0 del 19 de junio de 2026 y el repositorio es de solo lectura, sin correcciones ni actualizaciones de seguridad.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué cambió cuando Cline se unió a Replit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Las altas de cuentas nuevas de Cline se cerraron el 16 de diciembre de 2026, los créditos y ClinePass existentes pueden usarse hasta el 15 de enero de 2027 y el código sigue disponible bajo Apache 2.0.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Funciona el autocompletado de código local sin conexión?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Un modelo descargado puede responder sin conexión a internet. Revisa los ajustes de nube y telemetría de cada extensión que instales.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Hay un modelo Qwen más reciente que los comparados aquí?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. Según el repositorio oficial de Qwen4, Qwen publicó los pesos abiertos de Qwen4-35B-A3B el 4 de diciembre de 2026. La comparación de esta página se escribió antes de ese lanzamiento y PromptQuorum no ha probado Qwen4-35B-A3B.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'LLM locales con VS Code y Cursor (ahora Grok Build): guía de configuración',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Cline se conecta a Ollama (puerto 11434) o LM Studio (puerto 1234); es un agente, no un autocompletado Tab.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'llama.vscode ofrece autocompletado Tab local mediante llama.cpp.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Cursor ahora es Grok Build. Tus claves API solo funcionan con modelos de chat y el autocompletado Tab sigue usando sus modelos integrados (documentación).',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Continue.dev es de solo lectura y no recibe correcciones ni actualizaciones de seguridad.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Elige el tamaño del modelo según tu memoria: los modelos grandes necesitan más VRAM o RAM.',
        },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'النماذج المحلية مع VS Code وCursor (الآن Grok Build): دليل الإعداد',
    seoTitle: '⁨LLM⁩ محلي في ⁨VS Code⁩ و⁨Cursor⁩: إعداد ⁨Ollama 2026⁩',
    intro: 'لإعداد محلي في VS Code استخدم [Cline](https://docs.cline.bot/running-models-locally/overview) (رخصة Apache 2.0) مع Ollama أو LM Studio للدردشة ومهام الوكيل، و[llama.vscode](https://github.com/ggml-org/llama.vscode) لإكمال الشيفرة بمفتاح Tab. توقف تطوير Continue.dev: مستودعه للقراءة فقط وآخر إصدار هو v2.0.0 في 19 يونيو 2026. وأصبح اسم Cursor هو [Grok Build](https://grok.com/news/cursor-is-now-grok-build) منذ 30 نوفمبر 2026، ويبقى إكمال Tab ومسار الطلبات على خوادم Grok Build. يغطي هذا الدليل الإعداد وأحجام النماذج والعتاد.',
    metaDescription: 'شغّل نموذجًا محليًا في VS Code عبر Cline وllama.vscode: الإعداد وأحجام النماذج والعتاد وما يستطيعه Grok Build (سابقًا Cursor) محليًا.',
    publishDate: '2026-04-04',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'إكمال الشيفرة المحلي',
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Grok Build (سابقًا Cursor)',
        anchor: '#cursor-editor',
      },
      {
        label: 'نماذج للبرمجة',
        anchor: '#best-models',
      },
      {
        label: 'العتاد والذاكرة',
        anchor: '#performance',
      },
      {
        label: 'إكمال Tab عبر llama.vscode',
        anchor: '#advanced',
      },
      {
        label: 'أخطاء شائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'أسئلة شائعة',
        anchor: '#faq',
      },
      {
        label: 'مقالات ذات صلة',
        anchor: '#related-reading',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'في VS Code يمكنك تشغيل نموذج محلي عبر Cline (دردشة ووكيل) وllama.vscode (إكمال Tab)، أما Grok Build، سابقًا Cursor، فليس خيارًا محليًا.',
          },
          {
            type: 'plain-terms',
            text: 'بدل إرسال شيفرتك إلى خدمة ذكاء اصطناعي سحابية، تشغّل النموذج على حاسوبك. Cline إضافة مجانية تقرأ الملفات وتعدّلها بعد موافقتك، وllama.vscode يقترح الشيفرة أثناء الكتابة.',
          },
        ],
        items: [
          'يتصل Cline بـ Ollama (المنفذ 11434) أو LM Studio (المنفذ 1234)؛ وهو وكيل وليس إكمال Tab.',
          'يوفر llama.vscode إكمال Tab محليًا عبر llama.cpp.',
          'صار اسم Cursor هو Grok Build. مفاتيح API الخاصة بك تعمل مع نماذج الدردشة فقط، ويستمر إكمال Tab باستخدام نماذجه المدمجة ([التوثيق](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'مستودع Continue.dev للقراءة فقط ولا يتلقى إصلاحات أو تحديثات أمنية.',
          'اختر حجم النموذج حسب ذاكرتك: النماذج الأكبر تحتاج إلى VRAM أو RAM أكثر.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'كيف تعدّ Cline مع Ollama في VS Code؟',
        content: 'Cline وكيل برمجة مفتوح المصدر، وتغطي [وثائق النماذج المحلية](https://docs.cline.bot/running-models-locally/overview) الخاصة به Ollama وLM Studio. **[انضم Cline إلى Replit](https://cline.bot/announcement) في 16 ديسمبر 2026:** أُغلق التسجيل للحسابات الجديدة، ويمكن استخدام رصيد Cline وClinePass الحالي حتى 15 يناير 2027، ويبقى الكود المصدري متاحًا برخصة Apache 2.0.',
        codeBlock: '# 1. ثبّت Ollama من ollama.com ثم نزّل نموذجًا للبرمجة\nollama pull qwen2.5-coder:7b\n\n# 2. ثبّت إضافة Cline من متجر VS Code\n\n# 3. افتح إعدادات Cline واختر مزوّد Ollama\n#    عنوان URL الأساسي: http://localhost:11434\n#    النموذج: qwen2.5-coder:7b\n\n# 4. Settings → Features: فعّل "Use Compact Prompt"',
        codeLanguage: 'bash',
      },
      cursor: {
        id: 'cursor-editor',
        title: 'هل يستطيع Grok Build (سابقًا Cursor) استخدام نموذج محلي؟',
        content: [
          '**Grok Build هو المحرر الذي كان يُسمى Cursor، وقد [تغيّر اسمه في 30 نوفمبر 2026](https://grok.com/news/cursor-is-now-grok-build).** ولا يوثّق أي إعداد للنماذج المحلية.',
          'وفق [توثيق مفاتيح API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys) تعمل مفاتيحك مع نماذج الدردشة فقط، ويستمر إكمال Tab باستخدام النماذج المدمجة، وتمر كل الطلبات عبر خوادم Grok Build لبناء البرومبت.',
          'ولأن تلك الخوادم هي التي ترسل الطلب، فلا يمكنها الوصول إلى `http://localhost:11434` على حاسوبك. ويصف [دليل كتبه أحد المستخدمين](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e) إتاحة النموذج عبر نفق عام. حتى عندئذ تمر شيفرتك عبر خوادم Grok Build ولا يوجد إكمال Tab محلي، فلا تستخدم هذا الطريق لشيفرة يجب أن تبقى على جهازك.',
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'ما النماذج التي يمكنك استخدامها للبرمجة؟',
        columns: [
          'النموذج',
          'حجم التنزيل',
          'الاستخدام المعتاد',
        ],
        rows: [
          {
            'النموذج': 'Qwen2.5-Coder 1.5B',
            'حجم التنزيل': '986 MB',
            'الاستخدام المعتاد': 'إكمال Tab بذاكرة قليلة جدًا',
          },
          {
            'النموذج': 'Qwen2.5-Coder 3B',
            'حجم التنزيل': '1.9 GB',
            'الاستخدام المعتاد': 'إكمال Tab مع أقل من 16 GB من VRAM',
          },
          {
            'النموذج': 'Qwen2.5-Coder 7B',
            'حجم التنزيل': '4.7 GB',
            'الاستخدام المعتاد': 'نقطة بداية شائعة',
          },
          {
            'النموذج': 'Qwen2.5-Coder 14B',
            'حجم التنزيل': '9.0 GB',
            'الاستخدام المعتاد': 'جودة أعلى وذاكرة أكثر',
          },
          {
            'النموذج': 'Code Llama 13B',
            'حجم التنزيل': '7.4 GB',
            'الاستخدام المعتاد': 'نموذج برمجة عام أقدم',
          },
          {
            'النموذج': 'DeepSeek-Coder 6.7B',
            'حجم التنزيل': '3.8 GB',
            'الاستخدام المعتاد': 'نموذج برمجة أقدم',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: 'ما العتاد والذاكرة المطلوبان؟',
        content: [
          '**اختر النموذج حسب الذاكرة المتاحة.** فئات VRAM أدناه هي إعدادات FIM (ملء الفراغ في الوسط) في [ملف README الخاص بـ llama.vscode](https://github.com/ggml-org/llama.vscode)، وفئات RAM من [توثيق Cline](https://docs.cline.bot/running-models-locally/overview). يعتمد زمن الاستجابة على العتاد والنموذج وطول السياق، فجرّب إعدادك قبل الاعتماد عليه.',
        ],
        columns: [
          'الذاكرة',
          'نقطة البداية المقترحة',
        ],
        rows: [
          {
            'الذاكرة': 'أقل من 8 GB من VRAM',
            'نقطة البداية المقترحة': 'Qwen2.5-Coder 1.5B',
          },
          {
            'الذاكرة': 'أقل من 16 GB من VRAM',
            'نقطة البداية المقترحة': 'Qwen2.5-Coder 3B',
          },
          {
            'الذاكرة': 'أكثر من 16 GB من VRAM',
            'نقطة البداية المقترحة': 'Qwen2.5-Coder 7B',
          },
          {
            'الذاكرة': 'أكثر من 64 GB من VRAM',
            'نقطة البداية المقترحة': 'إعداد FIM لنموذج Qwen 30B',
          },
          {
            'الذاكرة': '16–32 GB من RAM (Cline)',
            'نقطة البداية المقترحة': 'نماذج صغيرة أو مكمّمة',
          },
          {
            'الذاكرة': '32–64 GB من RAM (Cline)',
            'نقطة البداية المقترحة': 'نماذج برمجة متوسطة',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'كيف تضيف إكمال Tab المحلي عبر llama.vscode؟',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode) إضافة لـ VS Code من ggml-org تقترح الشيفرة من خادم llama.cpp محلي. اقبل الاقتراح بمفتاح `Tab`. وتتيح قائمتها أيضًا إضافة نماذج سحابية، فاختر بيئة محلية إن وجب بقاء الشيفرة على جهازك.',
        codeBlock: '# ثبّت إضافة llama-vscode ثم llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# شغّل السطر المناسب لذاكرة VRAM لديك\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ما الأخطاء الشائعة عند إعداد إكمالات الشيفرة المحلية؟',
        items: [
          '**توقع إكمال Tab من Cline.** Cline وكيل؛ للاقتراحات أثناء الكتابة استخدم llama.vscode.',
          '**استخدام نموذج أكبر من ذاكرتك.** اترك ذاكرة للمحرر والسياق، وانزل حجمًا إذا تعثرت الاستجابات.',
          '**افتراض أن المحرر محلي لأنه يقبل مفتاحك.** تحقق من مسار الطلبات قبل إرسال شيفرة خاصة.',
          '**تخطي المراجعة.** اقرأ كل تغيير يقترحه الوكيل قبل الموافقة عليه.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة حول البرمجة محليًا في VS Code',
        faqs: [
          {
            q: 'ما النموذج المناسب للبدء في البرمجة محليًا مع Ollama؟',
            a: 'Qwen2.5-Coder 7B نقطة بداية شائعة، وحجم [تنزيله من Ollama](https://ollama.com/library/qwen2.5-coder) هو 4.7 GB. ومع ذاكرة أقل جرّب حجم 3B (1.9 GB) أو 1.5B.',
          },
          {
            q: 'هل يدعم Cursor (الآن Grok Build) النماذج المحلية أصلًا؟',
            a: 'لا يوجد إعداد موثق للنماذج المحلية. مفاتيحك تعمل مع نماذج الدردشة فقط، وإكمال Tab يستخدم النماذج المدمجة، وتمر الطلبات عبر خوادم Grok Build ([التوثيق](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: 'هل يوفر Cline إكمال Tab؟',
            a: 'يعمل Cline كوكيل يعدّل الملفات وينفّذ الأوامر بعد موافقتك، وليس كإكمال تلقائي أثناء الكتابة. لإكمال Tab المحلي استخدم llama.vscode.',
          },
          {
            q: 'كيف أعدّ Cline مع نموذج محلي؟',
            a: 'ثبّت Ollama ونزّل نموذج برمجة، ثم ثبّت إضافة Cline في VS Code واختر مزوّد Ollama بعنوان http://localhost:11434 وحدد النموذج وفعّل Compact Prompt.',
          },
          {
            q: 'هل ما زال بإمكاني استخدام Continue.dev؟',
            a: 'ما زال يعمل لكن تطويره توقف: آخر إصدار v2.0.0 في 19 يونيو 2026 والمستودع للقراءة فقط، فلا إصلاحات ولا تحديثات أمنية.',
          },
          {
            q: 'ما الذي تغيّر بانضمام Cline إلى Replit؟',
            a: 'أُغلق التسجيل لحسابات Cline الجديدة في 16 ديسمبر 2026، ويمكن استخدام الرصيد وClinePass الحالي حتى 15 يناير 2027، ويبقى الكود متاحًا برخصة Apache 2.0.',
          },
          {
            q: 'هل يعمل إكمال الشيفرة المحلي دون اتصال؟',
            a: 'النموذج المنزَّل يستطيع الرد دون اتصال بالإنترنت. راجع إعدادات السحابة والقياس عن بُعد في كل إضافة تثبّتها.',
          },
          {
            q: 'هل يوجد نموذج Qwen أحدث من النماذج المقارنة هنا؟',
            a: 'نعم. وفق [مستودع Qwen4 الرسمي](https://github.com/QwenLM/Qwen4) نشرت Qwen الأوزان المفتوحة لنموذج Qwen4-35B-A3B في 4 ديسمبر 2026. كُتبت المقارنة في هذه الصفحة قبل ذلك الإصدار، ولم تختبر PromptQuorum نموذج Qwen4-35B-A3B.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل مساعد شيفرة بالذكاء الاصطناعي لـLLM محلي](/ar/local-llms/best-ai-coding-assistant-local-llm) -- مقارنة مساعدات البرمجة الداعمة للنماذج المحلية.',
          '[مكدّس المطوّر بـLLM محلي](/ar/local-llms/local-llm-developer-stack) -- المكدّس الكامل الذي يشمل إعداد خادم API والمراقبة في الإنتاج بما يتجاوز التكامل مع الـIDE.',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) -- أعِدّ Ollama لإكمالات الشيفرة.',
          '[أفضل نماذج LLM المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) -- معيار مفصّل لنماذج الشيفرة.',
          '[كيفية تثبيت LM Studio](/ar/local-llms/how-to-install-lm-studio) -- أي أداة تستخدم.',
          '[واجهة API متوافقة مع OpenAI لـLLM محلي](/ar/local-llms/local-llm-openai-compatible-api) -- واجهات API لإكمالات الشيفرة.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Cline: تشغيل النماذج محليًا](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline: الانضمام إلى Replit](https://cline.bot/announcement)',
          '[Grok: أصبح Cursor هو Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build: توثيق مفاتيح API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[مستودع llama.vscode (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[لماذا يفشل localhost كعنوان أساسي في Cursor (دليل مستخدم)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[مكتبة Ollama: qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[مستودع Continue (للقراءة فقط)](https://github.com/continuedev/continue)',
          '[The New Stack: استحواذ Cursor على Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'النماذج المحلية مع VS Code وCursor (الآن Grok Build): دليل الإعداد',
      description: 'شغّل نموذجًا محليًا في VS Code عبر Cline وllama.vscode: الإعداد وأحجام النماذج والعتاد وما يستطيعه Grok Build (سابقًا Cursor) محليًا.',
      url: 'https://www.promptquorum.com/ar/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'ar',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'كيفية إعداد نموذج برمجة محلي في VS Code',
      description: 'شغّل نموذجًا محليًا في VS Code عبر Cline وllama.vscode: الإعداد وأحجام النماذج والعتاد وما يستطيعه Grok Build (سابقًا Cursor) محليًا.',
      url: 'https://www.promptquorum.com/ar/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: 'ثبّت Ollama ونزّل نموذجًا',
          text: 'ثبّت Ollama ثم شغّل: ollama pull qwen2.5-coder:7b',
        },
        {
          '@type': 'HowToStep',
          name: 'أعدّ Cline',
          text: 'ثبّت إضافة Cline واختر مزوّد Ollama بعنوان http://localhost:11434 وفعّل Compact Prompt.',
        },
        {
          '@type': 'HowToStep',
          name: 'أضف إكمال Tab',
          text: 'ثبّت llama.vscode وشغّل خادم llama.cpp بالإعداد المناسب لذاكرة VRAM.',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'ما النموذج المناسب للبدء في البرمجة محليًا مع Ollama؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Qwen2.5-Coder 7B نقطة بداية شائعة، وحجم تنزيله من Ollama هو 4.7 GB. ومع ذاكرة أقل جرّب حجم 3B (1.9 GB) أو 1.5B.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يدعم Cursor (الآن Grok Build) النماذج المحلية أصلًا؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا يوجد إعداد موثق للنماذج المحلية. مفاتيحك تعمل مع نماذج الدردشة فقط، وإكمال Tab يستخدم النماذج المدمجة، وتمر الطلبات عبر خوادم Grok Build (التوثيق).',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يوفر Cline إكمال Tab؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'يعمل Cline كوكيل يعدّل الملفات وينفّذ الأوامر بعد موافقتك، وليس كإكمال تلقائي أثناء الكتابة. لإكمال Tab المحلي استخدم llama.vscode.',
          },
        },
        {
          '@type': 'Question',
          name: 'كيف أعدّ Cline مع نموذج محلي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ثبّت Ollama ونزّل نموذج برمجة، ثم ثبّت إضافة Cline في VS Code واختر مزوّد Ollama بعنوان http://localhost:11434 وحدد النموذج وفعّل Compact Prompt.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل ما زال بإمكاني استخدام Continue.dev؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ما زال يعمل لكن تطويره توقف: آخر إصدار v2.0.0 في 19 يونيو 2026 والمستودع للقراءة فقط، فلا إصلاحات ولا تحديثات أمنية.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما الذي تغيّر بانضمام Cline إلى Replit؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'أُغلق التسجيل لحسابات Cline الجديدة في 16 ديسمبر 2026، ويمكن استخدام الرصيد وClinePass الحالي حتى 15 يناير 2027، ويبقى الكود متاحًا برخصة Apache 2.0.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يعمل إكمال الشيفرة المحلي دون اتصال؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'النموذج المنزَّل يستطيع الرد دون اتصال بالإنترنت. راجع إعدادات السحابة والقياس عن بُعد في كل إضافة تثبّتها.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يوجد نموذج Qwen أحدث من النماذج المقارنة هنا؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'نعم. وفق مستودع Qwen4 الرسمي نشرت Qwen الأوزان المفتوحة لنموذج Qwen4-35B-A3B في 4 ديسمبر 2026. كُتبت المقارنة في هذه الصفحة قبل ذلك الإصدار، ولم تختبر PromptQuorum نموذج Qwen4-35B-A3B.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'النماذج المحلية مع VS Code وCursor (الآن Grok Build): دليل الإعداد',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'يتصل Cline بـ Ollama (المنفذ 11434) أو LM Studio (المنفذ 1234)؛ وهو وكيل وليس إكمال Tab.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'يوفر llama.vscode إكمال Tab محليًا عبر llama.cpp.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'صار اسم Cursor هو Grok Build. مفاتيح API الخاصة بك تعمل مع نماذج الدردشة فقط، ويستمر إكمال Tab باستخدام نماذجه المدمجة (التوثيق).',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'مستودع Continue.dev للقراءة فقط ولا يتلقى إصلاحات أو تحديثات أمنية.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'اختر حجم النموذج حسب ذاكرتك: النماذج الأكبر تحتاج إلى VRAM أو RAM أكثر.',
        },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'LLMs locais com VS Code e Cursor (agora Grok Build): guia de configuração',
    seoTitle: 'LLMs Locais no VS Code e Cursor: Guia de Configuração 2026',
    intro: 'Para um ambiente local no VS Code, use o [Cline](https://docs.cline.bot/running-models-locally/overview) (Apache 2.0) com Ollama ou LM Studio para chat e tarefas de agente e o [llama.vscode](https://github.com/ggml-org/llama.vscode) para o autocompletar com Tab. O Continue.dev foi descontinuado: o repositório é somente leitura e a última versão foi a v2.0.0, de 19 de junho de 2026. O Cursor [passou a se chamar Grok Build](https://grok.com/news/cursor-is-now-grok-build) em 30 de novembro de 2026; o autocompletar Tab e o roteamento das requisições continuam nos servidores do Grok Build. Este guia cobre configuração, tamanho dos modelos e hardware.',
    metaDescription: 'LLM local no VS Code com Cline e llama.vscode: configuração, tamanhos de modelo, hardware e o que o Grok Build (antes Cursor) faz localmente.',
    publishDate: '2026-04-04',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'completamento de código local',
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Grok Build (antes Cursor)',
        anchor: '#cursor-editor',
      },
      {
        label: 'Modelos para código',
        anchor: '#best-models',
      },
      {
        label: 'Hardware e memória',
        anchor: '#performance',
      },
      {
        label: 'Autocompletar Tab com llama.vscode',
        anchor: '#advanced',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'No VS Code você pode rodar um modelo local com o Cline (chat e agente) e o llama.vscode (autocompletar Tab); o Grok Build, antes Cursor, não é uma opção local.',
          },
          {
            type: 'plain-terms',
            text: 'Em vez de enviar seu código a um serviço de IA na nuvem, você roda o modelo no seu próprio computador. O Cline é uma extensão gratuita que lê e edita arquivos com a sua aprovação. O llama.vscode sugere código enquanto você digita.',
          },
        ],
        items: [
          'O Cline se conecta ao Ollama (porta 11434) ou ao LM Studio (porta 1234); é um agente, não um autocompletar Tab.',
          'O llama.vscode oferece autocompletar Tab local por meio do llama.cpp.',
          'O Cursor agora é Grok Build. Suas chaves de API funcionam apenas com modelos de chat, e o autocompletar Tab continua usando os modelos internos ([documentação](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'O Continue.dev é somente leitura e não recebe correções nem atualizações de segurança.',
          'Escolha o tamanho do modelo conforme a memória: modelos maiores exigem mais VRAM ou RAM.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'Como configurar o Cline com Ollama no VS Code?',
        content: 'O Cline é um agente de programação de código aberto. A [documentação de modelos locais](https://docs.cline.bot/running-models-locally/overview) cobre Ollama e LM Studio. **O Cline [passou a fazer parte do Replit](https://cline.bot/announcement) em 16 de dezembro de 2026:** novos cadastros estão encerrados, os créditos do Cline e o ClinePass existentes podem ser usados até 15 de janeiro de 2027 e o código continua disponível sob Apache 2.0.',
        codeBlock: '# 1. Instale o Ollama em ollama.com e baixe um modelo de código\nollama pull qwen2.5-coder:7b\n\n# 2. Instale a extensão Cline pelo marketplace do VS Code\n\n# 3. Abra as configurações do Cline e escolha o provedor Ollama\n#    URL base: http://localhost:11434\n#    Modelo: qwen2.5-coder:7b\n\n# 4. Settings → Features: ative "Use Compact Prompt"',
        codeLanguage: 'bash',
      },
      cursor: {
        id: 'cursor-editor',
        title: 'O Grok Build (antes Cursor) consegue usar um modelo local?',
        content: [
          '**Grok Build é o editor antes chamado Cursor; ele [mudou de nome em 30 de novembro de 2026](https://grok.com/news/cursor-is-now-grok-build).** Não há configuração documentada para modelos locais.',
          'Segundo a [documentação de chaves de API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys), suas chaves funcionam apenas com modelos de chat, o autocompletar Tab continua usando os modelos internos e todas as requisições passam pelos servidores do Grok Build para montar o prompt.',
          'Como quem faz a requisição são esses servidores, o `http://localhost:11434` do seu computador não é acessível para eles. Um [guia de um usuário](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e) descreve como expor o modelo por um túnel público. Mesmo assim, seu código passa pelos servidores do Grok Build e não há autocompletar Tab local; não use esse caminho para código que precisa ficar na sua máquina.',
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Quais modelos usar para código?',
        columns: [
          'Modelo',
          'Tamanho do download',
          'Uso típico',
        ],
        rows: [
          {
            Modelo: 'Qwen2.5-Coder 1.5B',
            'Tamanho do download': '986 MB',
            'Uso típico': 'Autocompletar Tab, pouquíssima memória',
          },
          {
            Modelo: 'Qwen2.5-Coder 3B',
            'Tamanho do download': '1,9 GB',
            'Uso típico': 'Autocompletar Tab, menos de 16 GB de VRAM',
          },
          {
            Modelo: 'Qwen2.5-Coder 7B',
            'Tamanho do download': '4,7 GB',
            'Uso típico': 'Ponto de partida comum',
          },
          {
            Modelo: 'Qwen2.5-Coder 14B',
            'Tamanho do download': '9,0 GB',
            'Uso típico': 'Mais qualidade, mais memória',
          },
          {
            Modelo: 'Code Llama 13B',
            'Tamanho do download': '7,4 GB',
            'Uso típico': 'Modelo de código geral mais antigo',
          },
          {
            Modelo: 'DeepSeek-Coder 6.7B',
            'Tamanho do download': '3,8 GB',
            'Uso típico': 'Modelo de código mais antigo',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: 'Qual hardware e quanta memória são necessários?',
        content: [
          '**Escolha o modelo pela memória disponível.** As faixas de VRAM são os predefinidos FIM (fill-in-the-middle) do [README do llama.vscode](https://github.com/ggml-org/llama.vscode); as faixas de RAM vêm da [documentação do Cline](https://docs.cline.bot/running-models-locally/overview). O tempo de resposta depende do hardware, do modelo e do tamanho do contexto, então teste sua configuração antes de depender dela.',
        ],
        columns: [
          'Memória',
          'Ponto de partida sugerido',
        ],
        rows: [
          {
            'Memória': 'Menos de 8 GB de VRAM',
            'Ponto de partida sugerido': 'Qwen2.5-Coder 1.5B',
          },
          {
            'Memória': 'Menos de 16 GB de VRAM',
            'Ponto de partida sugerido': 'Qwen2.5-Coder 3B',
          },
          {
            'Memória': 'Mais de 16 GB de VRAM',
            'Ponto de partida sugerido': 'Qwen2.5-Coder 7B',
          },
          {
            'Memória': 'Mais de 64 GB de VRAM',
            'Ponto de partida sugerido': 'Predefinido FIM Qwen 30B',
          },
          {
            'Memória': '16–32 GB de RAM (Cline)',
            'Ponto de partida sugerido': 'Modelos pequenos ou quantizados',
          },
          {
            'Memória': '32–64 GB de RAM (Cline)',
            'Ponto de partida sugerido': 'Modelos de código médios',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'Como adicionar autocompletar Tab local com llama.vscode?',
        content: 'O [llama.vscode](https://github.com/ggml-org/llama.vscode) é uma extensão do VS Code da ggml-org que sugere código a partir de um servidor llama.cpp local. Aceite uma sugestão com `Tab`. O menu também permite adicionar modelos na nuvem, então escolha um ambiente local se o código precisar ficar na sua máquina.',
        codeBlock: '# Instale a extensão llama-vscode e depois o llama.cpp\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# Execute a linha que corresponde à sua VRAM\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Quais são os erros comuns ao configurar completamentos de código locais?',
        items: [
          '**Esperar autocompletar Tab do Cline.** O Cline é um agente. Para sugestões em linha, use o llama.vscode.',
          '**Usar um modelo grande demais para a memória.** Deixe memória livre para o editor e o contexto; reduza o tamanho se as respostas travarem.',
          '**Supor que um editor é local porque aceita sua chave.** Verifique por onde passam as requisições antes de enviar código privado.',
          '**Pular a revisão.** Leia cada alteração proposta por um agente antes de aprovar.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes sobre programação local no VS Code',
        faqs: [
          {
            q: 'Qual modelo é um bom começo para programar localmente com Ollama?',
            a: 'O Qwen2.5-Coder 7B é um ponto de partida comum; o [download no Ollama](https://ollama.com/library/qwen2.5-coder) tem 4,7 GB. Com menos memória, experimente o tamanho 3B (1,9 GB) ou 1.5B.',
          },
          {
            q: 'O Cursor (agora Grok Build) suporta LLMs locais nativamente?',
            a: 'Não há configuração documentada para modelos locais. Suas chaves funcionam apenas com modelos de chat, o autocompletar Tab usa modelos internos e as requisições passam pelos servidores do Grok Build ([documentação](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: 'O Cline oferece autocompletar Tab?',
            a: 'O Cline funciona como um agente que edita arquivos e executa comandos com a sua aprovação, não como autocompletar em linha. Para autocompletar Tab local, use o llama.vscode.',
          },
          {
            q: 'Como configuro o Cline com um modelo local?',
            a: 'Instale o Ollama, baixe um modelo de código, instale a extensão Cline no VS Code, escolha o provedor Ollama com a URL base http://localhost:11434, selecione o modelo e ative o Compact Prompt.',
          },
          {
            q: 'Ainda posso usar o Continue.dev?',
            a: 'Ele ainda funciona, mas foi descontinuado: a última versão foi a v2.0.0, de 19 de junho de 2026, e o repositório é somente leitura, sem correções nem atualizações de segurança.',
          },
          {
            q: 'O que mudou quando o Cline passou para o Replit?',
            a: 'Os novos cadastros do Cline foram encerrados em 16 de dezembro de 2026, créditos e ClinePass existentes podem ser usados até 15 de janeiro de 2027 e o código continua disponível sob Apache 2.0.',
          },
          {
            q: 'O autocompletar de código local funciona offline?',
            a: 'Um modelo já baixado pode responder sem conexão com a internet. Verifique as configurações de nuvem e telemetria de cada extensão instalada.',
          },
          {
            q: 'Existe um modelo Qwen mais novo do que os comparados aqui?',
            a: 'Sim. Segundo o [repositório oficial do Qwen4](https://github.com/QwenLM/Qwen4), a Qwen publicou os pesos abertos do Qwen4-35B-A3B em 4 de dezembro de 2026. A comparação desta página foi escrita antes desse lançamento, e a PromptQuorum não testou o Qwen4-35B-A3B.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhor assistente de código com IA para LLM local](/pt/local-llms/best-ai-coding-assistant-local-llm) -- Comparação de assistentes de código com suporte a LLMs locais.',
          '[Stack de desenvolvedor com LLM local](/pt/local-llms/local-llm-developer-stack) -- O stack completo que inclui configuração do servidor de API e monitoramento em produção, além da integração com o IDE.',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) -- Configure o Ollama para completamentos de código.',
          '[Melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding) -- Benchmark detalhado de modelos de código.',
          '[Como instalar o LM Studio](/pt/local-llms/how-to-install-lm-studio) -- Qual ferramenta usar.',
          '[API compatível com OpenAI para LLM local](/pt/local-llms/local-llm-openai-compatible-api) -- APIs para completamentos de código.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Cline: executar modelos localmente](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline: entrada no Replit](https://cline.bot/announcement)',
          '[Grok: Cursor agora é Grok Build](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build: documentação de chaves de API](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[Repositório do llama.vscode (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[Por que localhost falha como URL base no Cursor (guia de usuário)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Biblioteca do Ollama: qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Repositório do Continue (somente leitura)](https://github.com/continuedev/continue)',
          '[The New Stack: Cursor adquire o Continue](https://thenewstack.io/cursor-acquires-continue-coding/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLMs locais com VS Code e Cursor (agora Grok Build): guia de configuração',
      description: 'LLM local no VS Code com Cline e llama.vscode: configuração, tamanhos de modelo, hardware e o que o Grok Build (antes Cursor) faz localmente.',
      url: 'https://www.promptquorum.com/pt/local-llms/local-llms-with-vscode-cursor',
      datePublished: '2026-04-04',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      inLanguage: 'pt-BR',
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Como configurar um modelo de código local no VS Code',
      description: 'LLM local no VS Code com Cline e llama.vscode: configuração, tamanhos de modelo, hardware e o que o Grok Build (antes Cursor) faz localmente.',
      url: 'https://www.promptquorum.com/pt/local-llms/local-llms-with-vscode-cursor',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Instalar o Ollama e baixar um modelo',
          text: 'Instale o Ollama e execute: ollama pull qwen2.5-coder:7b',
        },
        {
          '@type': 'HowToStep',
          name: 'Configurar o Cline',
          text: 'Instale a extensão Cline, escolha o provedor Ollama com a URL base http://localhost:11434 e ative o Compact Prompt.',
        },
        {
          '@type': 'HowToStep',
          name: 'Adicionar autocompletar Tab',
          text: 'Instale o llama.vscode e inicie um servidor llama.cpp com o predefinido adequado à sua VRAM.',
        },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Qual modelo é um bom começo para programar localmente com Ollama?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'O Qwen2.5-Coder 7B é um ponto de partida comum; o download no Ollama tem 4,7 GB. Com menos memória, experimente o tamanho 3B (1,9 GB) ou 1.5B.',
          },
        },
        {
          '@type': 'Question',
          name: 'O Cursor (agora Grok Build) suporta LLMs locais nativamente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não há configuração documentada para modelos locais. Suas chaves funcionam apenas com modelos de chat, o autocompletar Tab usa modelos internos e as requisições passam pelos servidores do Grok Build (documentação).',
          },
        },
        {
          '@type': 'Question',
          name: 'O Cline oferece autocompletar Tab?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'O Cline funciona como um agente que edita arquivos e executa comandos com a sua aprovação, não como autocompletar em linha. Para autocompletar Tab local, use o llama.vscode.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como configuro o Cline com um modelo local?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Instale o Ollama, baixe um modelo de código, instale a extensão Cline no VS Code, escolha o provedor Ollama com a URL base http://localhost:11434, selecione o modelo e ative o Compact Prompt.',
          },
        },
        {
          '@type': 'Question',
          name: 'Ainda posso usar o Continue.dev?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ele ainda funciona, mas foi descontinuado: a última versão foi a v2.0.0, de 19 de junho de 2026, e o repositório é somente leitura, sem correções nem atualizações de segurança.',
          },
        },
        {
          '@type': 'Question',
          name: 'O que mudou quando o Cline passou para o Replit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Os novos cadastros do Cline foram encerrados em 16 de dezembro de 2026, créditos e ClinePass existentes podem ser usados até 15 de janeiro de 2027 e o código continua disponível sob Apache 2.0.',
          },
        },
        {
          '@type': 'Question',
          name: 'O autocompletar de código local funciona offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Um modelo já baixado pode responder sem conexão com a internet. Verifique as configurações de nuvem e telemetria de cada extensão instalada.',
          },
        },
        {
          '@type': 'Question',
          name: 'Existe um modelo Qwen mais novo do que os comparados aqui?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sim. Segundo o repositório oficial do Qwen4, a Qwen publicou os pesos abertos do Qwen4-35B-A3B em 4 de dezembro de 2026. A comparação desta página foi escrita antes desse lançamento, e a PromptQuorum não testou o Qwen4-35B-A3B.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'LLMs locais com VS Code e Cursor (agora Grok Build): guia de configuração',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'O Cline se conecta ao Ollama (porta 11434) ou ao LM Studio (porta 1234); é um agente, não um autocompletar Tab.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'O llama.vscode oferece autocompletar Tab local por meio do llama.cpp.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'O Cursor agora é Grok Build. Suas chaves de API funcionam apenas com modelos de chat, e o autocompletar Tab continua usando os modelos internos (documentação).',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'O Continue.dev é somente leitura e não recebe correções nem atualizações de segurança.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Escolha o tamanho do modelo conforme a memória: modelos maiores exigem mais VRAM ou RAM.',
        },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'annual',
    theme: 'Tools & Interfaces',
    title: 'VS Code와 Cursor(현 Grok Build)에서 로컬 LLM 쓰기: 설정 가이드',
    seoTitle: 'VS Code와 Cursor에서 로컬 LLM 사용하기: 2026 설정 가이드',
    intro: 'VS Code에서 로컬 환경을 만들려면 채팅과 에이전트 작업에는 [Cline](https://docs.cline.bot/running-models-locally/overview)(Apache 2.0)을 Ollama 또는 LM Studio와 함께, Tab 자동 완성에는 [llama.vscode](https://github.com/ggml-org/llama.vscode)를 사용하십시오. Continue.dev는 개발이 중단되었습니다. 저장소는 읽기 전용이며 마지막 버전은 2026년 6월 19일의 v2.0.0입니다. Cursor는 2026년 11월 30일 [Grok Build로 이름이 바뀌었고](https://grok.com/news/cursor-is-now-grok-build), Tab 완성과 요청 경로는 Grok Build 서버에 있습니다. 이 가이드는 설정, 모델 크기, 하드웨어를 다룹니다.',
    metaDescription: 'Cline과 llama.vscode로 VS Code에서 로컬 LLM 실행: 설정 방법, 모델 크기, 하드웨어, Grok Build(구 Cursor)가 로컬에서 할 수 있는 것과 없는 것.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**VS Code에서는 Cline과 Ollama가 로컬 채팅과 에이전트 작업을 맡고, llama.vscode가 로컬 Tab 완성을 더합니다. Grok Build(구 Cursor)는 로컬 모델 설정 방법을 안내하지 않습니다.**',
    audience: 'Ollama 또는 LM Studio에 익숙하며 로컬 LLM 워크플로를 최적화하려는 개발자',
    readTime: '10분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 코드 자동 완성',
    toc: [
      {
        label: '핵심 요약',
        anchor: '#key-takeaways',
      },
      {
        label: 'VS Code + Cline',
        anchor: '#vscode-continue',
      },
      {
        label: 'Grok Build(구 Cursor)',
        anchor: '#cursor-editor',
      },
      {
        label: '코드용 모델',
        anchor: '#best-models',
      },
      {
        label: '하드웨어와 메모리',
        anchor: '#performance',
      },
      {
        label: 'llama.vscode로 Tab 완성',
        anchor: '#advanced',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VS Code에서는 Cline(채팅·에이전트)과 llama.vscode(Tab 완성)로 로컬 모델을 실행할 수 있으며, 구 Cursor인 Grok Build는 로컬 선택지가 아닙니다.',
          },
          {
            type: 'plain-terms',
            text: '코드를 클라우드 AI 서비스로 보내는 대신 모델을 내 컴퓨터에서 실행합니다. Cline은 승인을 받아 파일을 읽고 수정하는 무료 확장이고, llama.vscode는 입력 중에 코드를 제안합니다.',
          },
        ],
        items: [
          'Cline은 Ollama(포트 11434) 또는 LM Studio(포트 1234)에 연결합니다. 에이전트이며 Tab 완성이 아닙니다.',
          'llama.vscode는 llama.cpp를 통해 로컬 Tab 완성을 제공합니다.',
          'Cursor는 이제 Grok Build입니다. 개인 API 키는 채팅 모델에서만 동작하고 Tab 완성은 내장 모델을 계속 사용합니다([문서](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          'Continue.dev는 읽기 전용이며 버그 수정이나 보안 업데이트가 없습니다.',
          '메모리에 맞춰 모델 크기를 고르십시오. 큰 모델일수록 VRAM이나 RAM이 더 필요합니다.',
        ],
      },
      vscodeContinue: {
        id: 'vscode-continue',
        title: 'VS Code에서 Cline과 Ollama를 어떻게 설정합니까?',
        content: 'Cline은 오픈 소스 코딩 에이전트이며 [로컬 모델 문서](https://docs.cline.bot/running-models-locally/overview)에서 Ollama와 LM Studio를 설명합니다. **Cline은 2026년 12월 16일 [Replit에 합류했습니다](https://cline.bot/announcement).** 신규 계정 가입은 중단되었고, 기존 Cline 크레딧과 ClinePass는 2027년 1월 15일까지 사용할 수 있으며, 소스 코드는 Apache 2.0으로 계속 제공됩니다.',
        codeBlock: '# 1. ollama.com에서 Ollama를 설치하고 코드 모델을 내려받기\nollama pull qwen2.5-coder:7b\n\n# 2. VS Code 마켓플레이스에서 Cline 확장 설치\n\n# 3. Cline 설정을 열고 Ollama 제공자 선택\n#    기본 URL: http://localhost:11434\n#    모델: qwen2.5-coder:7b\n\n# 4. Settings → Features: "Use Compact Prompt" 켜기',
        codeLanguage: 'bash',
      },
      cursor: {
        id: 'cursor-editor',
        title: 'Grok Build(구 Cursor)는 로컬 모델을 쓸 수 있습니까?',
        content: [
          '**Grok Build는 이전에 Cursor라 불리던 편집기이며 [2026년 11월 30일에 이름이 바뀌었습니다](https://grok.com/news/cursor-is-now-grok-build).** 로컬 모델 설정 방법은 안내되어 있지 않습니다.',
          '[API 키 문서](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)에 따르면 개인 키는 채팅 모델에서만 동작하고, Tab 완성은 내장 모델을 계속 사용하며, 모든 요청은 프롬프트 구성을 위해 Grok Build 서버를 거칩니다.',
          '요청을 보내는 주체가 그 서버이므로 내 컴퓨터의 `http://localhost:11434`에는 접근할 수 없습니다. 한 [사용자 가이드](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)는 공개 터널로 모델을 노출하는 방법을 설명합니다. 그렇게 해도 코드는 Grok Build 서버를 거치고 로컬 Tab 완성은 없으므로, 내 컴퓨터에만 있어야 하는 코드에는 이 방법을 쓰지 마십시오.',
        ],
      },
      bestModels: {
        id: 'best-models',
        title: '코드에는 어떤 모델을 쓸 수 있습니까?',
        columns: [
          '모델',
          '다운로드 크기',
          '일반적 용도',
        ],
        rows: [
          {
            '모델': 'Qwen2.5-Coder 1.5B',
            '다운로드 크기': '986 MB',
            '일반적 용도': 'Tab 완성, 메모리가 아주 적을 때',
          },
          {
            '모델': 'Qwen2.5-Coder 3B',
            '다운로드 크기': '1.9 GB',
            '일반적 용도': 'Tab 완성, VRAM 16 GB 미만',
          },
          {
            '모델': 'Qwen2.5-Coder 7B',
            '다운로드 크기': '4.7 GB',
            '일반적 용도': '일반적인 출발점',
          },
          {
            '모델': 'Qwen2.5-Coder 14B',
            '다운로드 크기': '9.0 GB',
            '일반적 용도': '더 높은 품질, 더 많은 메모리',
          },
          {
            '모델': 'Code Llama 13B',
            '다운로드 크기': '7.4 GB',
            '일반적 용도': '오래된 범용 코드 모델',
          },
          {
            '모델': 'DeepSeek-Coder 6.7B',
            '다운로드 크기': '3.8 GB',
            '일반적 용도': '오래된 코드 모델',
          },
        ],
      },
      performance: {
        id: 'performance',
        title: '어떤 하드웨어와 메모리가 필요합니까?',
        content: [
          '**사용 가능한 메모리에 맞춰 모델을 고르십시오.** 아래 VRAM 구간은 [llama.vscode README](https://github.com/ggml-org/llama.vscode)의 FIM(중간 채우기) 프리셋이며, RAM 구간은 [Cline 문서](https://docs.cline.bot/running-models-locally/overview)에서 가져왔습니다. 응답 시간은 하드웨어, 모델, 컨텍스트 길이에 따라 다르므로 의존하기 전에 직접 환경에서 확인하십시오.',
        ],
        columns: [
          '메모리',
          '권장 출발점',
        ],
        rows: [
          {
            '메모리': 'VRAM 8 GB 미만',
            '권장 출발점': 'Qwen2.5-Coder 1.5B',
          },
          {
            '메모리': 'VRAM 16 GB 미만',
            '권장 출발점': 'Qwen2.5-Coder 3B',
          },
          {
            '메모리': 'VRAM 16 GB 초과',
            '권장 출발점': 'Qwen2.5-Coder 7B',
          },
          {
            '메모리': 'VRAM 64 GB 초과',
            '권장 출발점': 'Qwen 30B FIM 프리셋',
          },
          {
            '메모리': 'RAM 16–32 GB (Cline)',
            '권장 출발점': '소형 또는 양자화 모델',
          },
          {
            '메모리': 'RAM 32–64 GB (Cline)',
            '권장 출발점': '중간 크기 코드 모델',
          },
        ],
      },
      advanced: {
        id: 'advanced',
        title: 'llama.vscode로 로컬 Tab 완성을 어떻게 추가합니까?',
        content: '[llama.vscode](https://github.com/ggml-org/llama.vscode)는 로컬 llama.cpp 서버에서 코드를 제안하는 ggml-org의 VS Code 확장입니다. `Tab`으로 제안을 수락합니다. 메뉴에서 클라우드 모델도 추가할 수 있으므로 코드가 내 컴퓨터에 남아야 한다면 로컬 환경을 선택하십시오.',
        codeBlock: '# llama-vscode 확장을 설치한 다음 llama.cpp 설치\nbrew install llama.cpp      # macOS\nwinget install llama.cpp    # Windows\n\n# VRAM에 맞는 줄을 실행\nllama serve --fim-qwen-1.5b-default   # VRAM < 8 GB\nllama serve --fim-qwen-3b-default     # VRAM < 16 GB\nllama serve --fim-qwen-7b-default     # VRAM > 16 GB',
        codeLanguage: 'bash',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '로컬 코드 자동 완성의 자주 발생하는 실수',
        items: [
          '**Cline에서 Tab 완성을 기대하기.** Cline은 에이전트입니다. 입력 중 제안은 llama.vscode를 사용하십시오.',
          '**메모리에 비해 너무 큰 모델 쓰기.** 편집기와 컨텍스트용 메모리를 남기고, 응답이 멈추면 한 단계 작은 모델로 바꾸십시오.',
          '**개인 키를 받는다고 로컬 편집기라고 여기기.** 비공개 코드를 보내기 전에 요청 경로를 확인하십시오.',
          '**검토 건너뛰기.** 에이전트가 제안한 변경은 승인 전에 모두 읽으십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'VS Code 로컬 코딩에 관한 자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama로 로컬 코딩을 시작하기에 좋은 모델은 무엇입니까?',
            a: 'Qwen2.5-Coder 7B가 일반적인 출발점이며 [Ollama 다운로드](https://ollama.com/library/qwen2.5-coder) 크기는 4.7 GB입니다. 메모리가 적으면 3B(1.9 GB)나 1.5B를 사용해 보십시오.',
          },
          {
            q: 'Cursor(현 Grok Build)는 로컬 LLM을 기본 지원합니까?',
            a: '로컬 모델 설정 방법은 안내되어 있지 않습니다. 개인 키는 채팅 모델에서만 동작하고 Tab 완성은 내장 모델을 쓰며 요청은 Grok Build 서버를 거칩니다([문서](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)).',
          },
          {
            q: 'Cline은 Tab 완성을 제공합니까?',
            a: 'Cline은 승인을 받아 파일을 수정하고 명령을 실행하는 에이전트이며 인라인 자동 완성이 아닙니다. 로컬 Tab 완성에는 llama.vscode를 사용하십시오.',
          },
          {
            q: 'Cline을 로컬 모델로 어떻게 설정합니까?',
            a: 'Ollama를 설치해 코드 모델을 내려받고, VS Code에 Cline 확장을 설치한 뒤 기본 URL http://localhost:11434의 Ollama 제공자를 선택하고 모델을 지정한 다음 Compact Prompt를 켭니다.',
          },
          {
            q: 'Continue.dev를 계속 쓸 수 있습니까?',
            a: '실행은 되지만 개발이 중단되었습니다. 마지막 버전은 2026년 6월 19일의 v2.0.0이고 저장소가 읽기 전용이라 수정이나 보안 업데이트가 없습니다.',
          },
          {
            q: 'Cline이 Replit에 합류하면서 무엇이 달라졌습니까?',
            a: '2026년 12월 16일부터 Cline 신규 계정 가입이 중단되었고, 기존 크레딧과 ClinePass는 2027년 1월 15일까지 사용할 수 있으며, 코드는 Apache 2.0으로 계속 제공됩니다.',
          },
          {
            q: '로컬 코드 완성은 오프라인에서도 동작합니까?',
            a: '내려받은 모델은 인터넷 연결 없이 응답할 수 있습니다. 설치한 각 확장의 클라우드 및 원격 측정 설정을 확인하십시오.',
          },
          {
            q: '여기서 비교한 것보다 새로운 Qwen 모델이 있습니까?',
            a: '있습니다. [공식 Qwen4 저장소](https://github.com/QwenLM/Qwen4)에 따르면 Qwen은 2026년 12월 4일에 Qwen4-35B-A3B의 오픈 웨이트를 공개했습니다. 이 페이지의 비교는 그 공개 전에 작성되었으며, PromptQuorum은 Qwen4-35B-A3B를 테스트하지 않았습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[로컬 LLM용 최고의 AI 코딩 어시스턴트](/ko/local-llms/best-ai-coding-assistant-local-llm) -- 로컬 LLM을 지원하는 코딩 도우미 비교.',
          '[로컬 LLM 개발자 스택](/ko/local-llms/local-llm-developer-stack) -- IDE 통합을 넘어 API 서버 설정 및 프로덕션 모니터링을 포함한 완전한 스택.',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) -- 코드 자동 완성을 위한 Ollama 설정.',
          '[코딩용 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding) -- 상세한 코딩 모델 벤치마크.',
          '[Ollama vs LM Studio](/ko/local-llms/ollama-vs-lm-studio) -- 어떤 도구를 사용해야 하는지.',
          '[로컬 LLM OpenAI 호환 API](/ko/local-llms/local-llm-openai-compatible-api) -- 코드 자동 완성 API.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Cline: 모델을 로컬에서 실행하기](https://docs.cline.bot/running-models-locally/overview)',
          '[Cline: Replit 합류](https://cline.bot/announcement)',
          '[Grok: Cursor가 Grok Build가 됨](https://grok.com/news/cursor-is-now-grok-build)',
          '[Grok Build: API 키 문서](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)',
          '[llama.vscode 저장소 (ggml-org)](https://github.com/ggml-org/llama.vscode)',
          '[Cursor에서 localhost를 기본 URL로 쓸 수 없는 이유 (사용자 가이드)](https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e)',
          '[Ollama 라이브러리: qwen2.5-coder](https://ollama.com/library/qwen2.5-coder)',
          '[Continue 저장소 (읽기 전용)](https://github.com/continuedev/continue)',
          '[The New Stack: Cursor의 Continue 인수](https://thenewstack.io/cursor-acquires-continue-coding/)',
          'IDE 통합은 절반에 불과합니다. 코드 생성을 위한 효과적인 프롬프트 작성은 일반 대화와 다른 마인드셋이 필요합니다. 개발자를 위한 프롬프트 엔지니어링을 알아보십시오: [best prompt engineering IDEs](https://www.promptquorum.com/prompt-engineering/best-prompt-engineering-ides)에서 도구와 기법을 비교합니다.',
        ],
      },
    },
  },
}
