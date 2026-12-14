import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const st_en = starsFor('en')
const st_de = starsFor('de')
const st_fr = starsFor('fr')
const st_ja = starsFor('ja')
const st_zh = starsFor('zh')
const st_es = starsFor('es')
const st_pt = starsFor('pt')
const st_ar = starsFor('ar')
const st_ko = starsFor('ko')

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: 'Mac owners who want a free, native app for chatting with a local LLM over their own files, folders, and websites',
    primaryTerm: 'Sidekick',
    title: 'Sidekick Review: A Free, Native macOS Local AI Chat App',
    seoTitle: 'Sidekick Review: Local AI Assistant for Mac (macOS)',
    intro: `Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) is a free, open-source, native macOS application that chats with a local LLM and can pull in information from your own files, folders, and websites, with no other software required. It is built on [llama.cpp](https://github.com/ggml-org/llama.cpp) for local inference and is designed specifically for Apple Silicon Macs, with over ${st_en('sidekick', 'bare')} GitHub stars. This review covers what Sidekick actually does, how to install it, and who it fits.`,
    metaDescription: 'Sidekick is a free, open-source local AI assistant for Mac that chats over your files and folders. Install command, macOS requirements and limits.',
    readTime: '10 min read',
    heroImage: '/images/sidekick-review-hero-en.webp',
    targetKeywords: [
      'Sidekick review',
      'Sidekick macOS AI app',
      'Sidekick vs Enchanted',
      'local LLM chat with files Mac',
      'native macOS local AI app',
      'sidekick mac',
      'local AI assistant macOS',
    ],
    leadAnswerBlock: '**Sidekick is a free, open-source, native macOS app that lets you chat with a local LLM that can respond using information from your own files, folders, and websites, without installing any other software.** Created by developer John Bean (johnbean393) and released under the MIT license, Sidekick runs local models on Apple Silicon Macs through a built-in [llama.cpp](https://github.com/ggml-org/llama.cpp) engine, and can also connect to cloud providers such as OpenAI, Anthropic, Google AI Studio, DeepSeek, and Groq through their APIs.',
    quickAnswerTop: {
      en: {
        question: 'What is Sidekick and how much does it cost?',
        answer: 'Sidekick is a free, open-source, native macOS app (MIT license) that runs a local LLM through a built-in llama.cpp engine and can answer questions using your own files, folders, and websites via retrieval-augmented generation. It requires an Apple Silicon Mac and has no paid tier — you can optionally add your own API key for cloud providers like OpenAI or Anthropic.',
        bullets: [
          'Free and open source (MIT license), no account or subscription required',
          'Native macOS app for Apple Silicon (M-series) Macs only — no Intel Mac, Windows, or Linux build',
          'Built-in local inference via llama.cpp, with support for modern GGUF models',
          'Retrieval-augmented generation ("Experts") over your own files, folders, and websites, indexed on your Mac',
          'Optional cloud provider connections: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, and other OpenAI-compatible APIs',
          'Needs an Apple Silicon Mac with macOS 15 or later and at least 8 GB of RAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'TL;DR',
        anchor: 'tldr',
      },
      {
        label: 'What Is Sidekick?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'What Does Sidekick Actually Do?',
        anchor: 'what-sidekick-does',
      },
      {
        label: 'Usage Examples',
        anchor: 'usage-examples',
      },
      {
        label: 'Download Sidekick',
        anchor: 'download-links',
      },
      {
        label: 'Platform, Pricing, and Licensing',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'Who Should Use Sidekick?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'What Sidekick Is Not Good For',
        anchor: 'not-good-for',
      },
      {
        label: 'Common Mistakes When Evaluating Sidekick',
        anchor: 'common-mistakes',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR — Sidekick in 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick is a free, open-source (MIT), native macOS app for Apple Silicon Macs that chats with a local LLM through a built-in llama.cpp engine and can answer questions using your own files, folders, and websites, with over ${st_en('sidekick', 'bare')} GitHub stars.`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick is a Mac app you download, install, and run without a terminal or Python setup. It downloads an AI model to your own computer and lets you point it at specific folders, files, or web pages so it can answer questions about them — no cloud account or subscription needed, though you can optionally add a cloud API key later.',
          },
        ],
        items: [
          'Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) is a free, open-source, native macOS app — not a cross-platform Electron app',
          'Created by developer John Bean (GitHub handle johnbean393)',
          'MIT licensed, confirmed via the repository\'s LICENSE file',
          'Requires an Apple Silicon (M-series) Mac — this review found no Intel Mac, Windows, or Linux build',
          'Runs local models through a built-in llama.cpp engine, with retrieval-augmented generation over your own files, folders, and websites via customizable "Experts"',
          'Can optionally connect to cloud providers — OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq — through OpenAI-compatible API connections',
          `Over ${st_en('sidekick', 'bare')} GitHub stars as of this review, per GitHub API`,
          'Latest release: 1.0.0-rc.18, a pre-release published April 2, 2026. The last code change in the repository is dated May 24, 2026; the September 30, 2026 update only corrected the README',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is the deep-dive companion to Sidekick\'s entry in the [Local LLM Software Directory](/directory) — see that page for how Sidekick compares at a glance to dozens of other local AI tools. It is based on Sidekick\'s own GitHub repository, README, and setup guide, not hands-on benchmarking by PromptQuorum.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'What Is Sidekick?',
        content: '**Sidekick is a native macOS chat application that runs a local LLM on your own Mac and can pull relevant information from your own files, folders, and websites into its answers, without needing any other software installed.** Its own [GitHub description](https://github.com/johnbean393/Sidekick) states it lets users "chat with a local LLM that can respond with information from files, folders and websites on your Mac."',
        items: [
          'Product type: a native macOS desktop application, not a browser app, CLI tool, or IDE extension',
          'Creator: developer John Bean, GitHub handle johnbean393',
          'Repository: [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'License: MIT, confirmed via the repository\'s own LICENSE file',
          'Platform: Apple Silicon (M-series) Macs only, per the project\'s own setup guide — this review found no Intel Mac, Windows, or Linux build',
          `Scale: over ${st_en('sidekick', 'bare')} GitHub stars as of this review, per GitHub API`,
        ],
        note: 'Disambiguation: this review covers [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick), the native macOS local-LLM chat app. "Sidekick" is a common project name; other, unrelated GitHub repositories also use it for different tools. Verify you land on johnbean393/Sidekick specifically before installing.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'What Does Sidekick Actually Do?',
        content: '**Sidekick runs a local LLM on your Mac and layers retrieval-augmented generation, tool use, and a few other features on top of it, all built into one native app.**',
        items: [
          '**Local-first chat** — runs GGUF models through a built-in llama.cpp engine, so chat with a downloaded model works without an internet connection',
          '**"Experts" (retrieval-augmented generation)** — point Sidekick at files, folders, websites or Apple Mail messages; it searches them and passes matching passages to the model, with clickable references under the answer. With a remote model selected, those passages go to that provider',
          '**Remote models** — any OpenAI-compatible endpoint, with your own API key: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, Mistral, OpenRouter and others. The documentation also lists local Ollama and LM Studio servers as endpoints',
          '**Function calling** — Sidekick\'s own documentation describes sequential tool execution, letting the model call functions to perform calculations or actions as part of a response',
          '**Deep Research** — a multi-step research agent that Sidekick\'s own project description says can synthesize information across 50–80 webpages for a single query',
          '**Memory** — retains information about the user between separate conversations, per the project\'s own feature list',
          '**Canvas editor** — a built-in editor for creating and selectively editing websites and code, rather than only receiving code in chat form',
          '**Image generation** — a built-in CoreML model detects image prompts; per the README this needs macOS 15.2 or later and Apple Intelligence',
          '**Web search** — DuckDuckGo by default, or Tavily with your own key. The documentation notes that your prompt may be exposed to third parties when web search is on',
          '**Extra tools** — the documentation also lists Detector, Diagrammer, Inline Writing Assistant and Slide Studio',
        ],
        note: 'This review does not independently verify Sidekick\'s specific performance claims (research synthesis quality, function-calling reliability) through hands-on benchmarking — these are the project\'s own documented features. Check [Sidekick\'s GitHub repository](https://github.com/johnbean393/Sidekick) directly for the current feature list before relying on a specific claim.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Usage Examples: Three Ways to Use Sidekick',
        content: 'These are concrete workflows built from Sidekick\'s documented features above — not hypothetical use cases.',
        subsections: [
          {
            title: 'Chat with a local model without a connection',
            content: 'Install Sidekick, download a model (the setup screen can pick a default for your Mac), and start chatting. With a local model and web search switched off, prompts are processed by the built-in engine on your Mac, so you can work without a connection.',
          },
          {
            title: 'Create an "Expert" over a folder of documents',
            content: 'Create an Expert over a folder, for example a set of PDFs or notes, and ask questions about its contents. Sidekick retrieves matching passages and shows references you can click to open the source. With a local model selected, the passages are processed on your Mac.',
          },
          {
            title: 'Add a cloud API key for harder tasks',
            content: 'In Sidekick\'s settings, add your own OpenAI, Anthropic, Google AI Studio, DeepSeek, or Groq API key. This makes a cloud model available in the same app alongside your local one, so you can switch to a larger cloud model for a more demanding task without leaving Sidekick.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Download Sidekick',
        content: '**Sidekick installs free via Homebrew or a direct download, and its source code is on GitHub.**',
        columns: [
          'Platform',
          'Download',
        ],
        rows: [
          {
            Platform: 'macOS (Apple Silicon) — Homebrew',
            Download: '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            Platform: 'macOS (Apple Silicon) — direct download',
            Download: '[Disk image (Sidekick.1.0.0-rc.18.dmg, pre-release)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [setup guide](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            Platform: 'GitHub repository (source code, MIT)',
            Download: '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            Platform: 'Official website and documentation',
            Download: '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'Sidekick needs an Apple Silicon Mac with at least 8 GB of RAM and macOS 15.0 or later, per the project\'s setup guide. The Homebrew cask named in the README sits in a third-party tap ([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb)). Every release on GitHub is marked as a pre-release. How large a model you can run depends on your Mac\'s memory.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Platform, Pricing, and Licensing',
        columns: [
          'Aspect',
          'What Sidekick states',
        ],
        rows: [
          {
            Aspect: 'Platform',
            'What Sidekick states': 'A native macOS app for Apple Silicon (M-series) Macs only, per the project\'s own setup guide — no Intel Mac, Windows, or Linux build.',
          },
          {
            Aspect: 'Cost',
            'What Sidekick states': 'Free and open source. Cloud provider connections are optional — you pay that provider directly if you add an API key; Sidekick itself has no paid tier.',
          },
          {
            Aspect: 'Licensing',
            'What Sidekick states': 'MIT license, confirmed via the repository\'s own LICENSE file.',
          },
          {
            Aspect: 'Requirements',
            'What Sidekick states': 'Apple Silicon Mac, 8 GB RAM or more, macOS 15.0 or later; image generation needs macOS 15.2 and Apple Intelligence.',
          },
          {
            Aspect: 'Version and updates',
            'What Sidekick states': '1.0.0-rc.18 (pre-release, April 2, 2026). Last code change May 24, 2026; README correction September 30, 2026.',
          },
        ],
        note: 'Verify current requirements and licensing directly on [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) before relying on this table for a compliance or purchasing decision.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'Who Should Use Sidekick?',
        content: 'Sidekick fits Mac owners on Apple Silicon who want a native, no-terminal way to chat with a local model over their own files without installing any other software.',
        subsections: [
          {
            title: 'Use Sidekick if you',
            list: [
              'Own an Apple Silicon Mac and want a native app rather than a cross-platform Electron app',
              'Want to chat with a local model over your own files, folders, or websites without first uploading them to a cloud service',
              'Prefer a one-step Homebrew or direct-download install over a terminal-based or Python-based setup',
              'Want the option to add a cloud provider API key later without switching apps',
              'Are interested in built-in extras like a canvas editor, function calling, or a multi-step research agent alongside basic chat',
            ],
          },
          {
            title: 'Look elsewhere if you',
            list: [
              'Use an Intel Mac, Windows, or Linux machine — Sidekick has no build for any of those',
              'Need a mobile app — this review found no iOS or Android version of Sidekick',
              'Want a tool backed by a company with dedicated support staff, rather than an independent developer\'s project',
              'Need enterprise features like team accounts, centralized admin controls, or an SLA',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'What Sidekick Is Not Good For',
        content: '**Sidekick is not a fit if you are not on Apple Silicon, or if you need a mobile app or enterprise-grade support.**',
        items: [
          'Not for Intel Macs, Windows, or Linux — this review found no build for any platform other than Apple Silicon macOS',
          'Not a mobile app — there is no iOS or Android version documented in the repository',
          'Not backed by a company this review could verify — treat Sidekick as an independently maintained, community-supported project rather than a venture-backed product with a guaranteed long-term roadmap',
          'Not a fixed-cost tool if you add cloud providers — connecting OpenAI, Anthropic, or another API key means your costs scale with that provider\'s own pricing, separate from Sidekick itself',
          'Not built for enterprise deployment — this review found no team-account, centralized-admin, or SLA offering',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes When Evaluating Sidekick',
        content: 'Most confusion about Sidekick comes from conflating it with unrelated same-named projects, or assuming it supports hardware it does not.',
        subsections: [
          {
            title: 'Mistake 1: Confusing Sidekick with an unrelated project of the same name',
            content: '"Sidekick" is a common open-source project name. Verify you are looking at [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) specifically — not one of several other, unrelated "sidekick" repositories — before installing.',
          },
          {
            title: 'Mistake 2: Assuming all features require a cloud connection',
            content: 'Core chat and "Experts" work with the built-in local engine. Web search, Deep Research and remote models need a connection and send data to the services involved.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Competitors and Alternatives',
        content: '**Within native, local-first Mac chat apps, Sidekick is most directly comparable to Enchanted and BoltAI, plus Msty for a cross-platform alternative and Khoj for a document-focused competitor with a similar retrieval-augmented approach.**',
        columns: [
          'Tool',
          'Best known for',
          'Link',
        ],
        itemHeadings: true,
        rows: [
          {
            Tool: 'Enchanted',
            'Best known for': 'Open-source native macOS and iOS chat client for local models via Ollama',
            Link: '[Enchanted Review](/power-local-llm/enchanted-review)',
          },
          {
            Tool: 'BoltAI',
            'Best known for': 'Native macOS AI chat app with system-wide shortcuts and multiple provider support',
            Link: '[BoltAI Review](/power-local-llm/boltai-review)',
          },
          {
            Tool: 'Msty',
            'Best known for': 'Cross-platform (macOS/Windows/Linux) local and cloud chat client with built-in RAG',
            Link: '[Msty Review](/power-local-llm/msty-review)',
          },
          {
            Tool: 'Khoj',
            'Best known for': 'Self-hosted, document-focused AI assistant with retrieval over personal files',
            Link: '[Khoj Review](/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'This is not an exhaustive list of local chat apps — see the [Local LLM Software Directory](/directory) for the full, regularly updated catalog, including Sidekick\'s own directory entry.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Sidekick free?',
            a: 'Yes, Sidekick itself is free and open source under the MIT license. Connecting an optional cloud provider (OpenAI, Anthropic, etc.) costs whatever that provider charges you directly; Sidekick does not add a fee on top.',
          },
          {
            q: 'How do I install Sidekick?',
            a: 'Per the project\'s own documentation, run `brew install --cask arcadi4/tap/sidekick-ai` via Homebrew, or use the direct download linked from Sidekick\'s GitHub repository. Both require an Apple Silicon Mac.',
          },
          {
            q: 'Does Sidekick work on Intel Macs, Windows, or Linux?',
            a: 'No. This review found no Intel Mac, Windows, or Linux build — Sidekick is built specifically for Apple Silicon (M-series) Macs.',
          },
          {
            q: 'Does Sidekick work offline?',
            a: 'Yes for chat and file retrieval with a downloaded local model. Web search, Deep Research, remote models and downloading models need an internet connection.',
          },
          {
            q: 'What local models does Sidekick support?',
            a: 'Sidekick runs GGUF models through its built-in llama.cpp engine, including modern model families such as Qwen, per the project\'s own documentation. Check the GitHub repository for the current list of tested models.',
          },
          {
            q: 'How is Sidekick different from ChatGPT?',
            a: 'ChatGPT is a hosted service; Sidekick is a Mac app that can run a model on your own computer. Answer quality depends on the model your Mac can run, and you can add a remote model with your own API key.',
          },
          {
            q: 'Is Sidekick available in Chinese?',
            a: 'The source code contains a Simplified Chinese (zh-Hans) localization for much of the interface. Which languages the model answers in depends on the model you choose.',
          },
          {
            q: 'Has PromptQuorum independently tested Sidekick\'s feature claims?',
            a: 'This review is based on Sidekick\'s own GitHub repository, README, and setup guide, rather than hands-on benchmarking by PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick on GitHub',
            description: `The canonical source code repository, MIT licensed, with over ${st_en('sidekick', 'bare')} stars.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'Sidekick README',
            description: 'The project\'s own description of its features, requirements, and installation instructions.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'Sidekick releases on GitHub',
            description: 'Release history; 1.0.0-rc.18 ships as a .dmg file.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Sidekick getting started guide',
            description: 'Hardware and macOS requirements and installation steps.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Sidekick web search documentation',
            description: 'Search providers and the note on third-party exposure.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Enchanted Review](/power-local-llm/enchanted-review) — an open-source native macOS and iOS chat client for local models via Ollama, for direct comparison against Sidekick.',
          '[BoltAI Review](/power-local-llm/boltai-review) — a native macOS AI chat app with system-wide shortcuts, for readers weighing native Mac chat apps.',
          '[Khoj Review](/power-local-llm/khoj-ai-second-brain-review) — a self-hosted, document-focused AI assistant with a similar retrieval-augmented approach to Sidekick\'s "Experts."',
          '[Local LLM Software Directory 2026](/directory) — the full catalog of local AI tools this article belongs to.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: 'Mac-Besitzer, die eine kostenlose, native App möchten, um mit einem lokalen LLM über ihre eigenen Dateien, Ordner und Websites zu chatten',
    primaryTerm: 'Sidekick',
    title: 'Sidekick Review: Eine kostenlose, native macOS-App für lokale KI-Chats',
    seoTitle: 'Sidekick Review: Lokale KI-App für den Mac (macOS)',
    intro: `Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) ist eine kostenlose, quelloffene, native macOS-Anwendung, die mit einem lokalen LLM chattet und Informationen aus eigenen Dateien, Ordnern und Websites einbeziehen kann, ohne dass weitere Software nötig ist. Sie basiert auf [llama.cpp](https://github.com/ggml-org/llama.cpp) für die lokale Inferenz und ist speziell für Macs mit Apple Silicon entwickelt, mit über ${st_de('sidekick', 'bare')} GitHub-Stars. Diese Review beschreibt, was Sidekick tatsächlich leistet, wie man es installiert und für wen es geeignet ist.`,
    metaDescription: 'Was ist Sidekick? Eine kostenlose, quelloffene lokale KI-App für den Mac, die mit Dateien und Ordnern chattet. Installation, macOS-Anforderungen, Grenzen.',
    readTime: '10 Min. Lesezeit',
    heroImage: '/images/sidekick-review-hero-de.webp',
    targetKeywords: [
      'Sidekick Review',
      'Sidekick macOS KI-App',
      'Sidekick vs Enchanted',
      'lokaler LLM-Chat mit Dateien Mac',
      'native macOS lokale KI-App',
      'was ist sidekick',
      'sidekick macos',
    ],
    leadAnswerBlock: '**Sidekick ist eine kostenlose, quelloffene, native macOS-App, mit der Sie mit einem lokalen LLM chatten können, das mithilfe von Informationen aus eigenen Dateien, Ordnern und Websites antworten kann, ohne weitere Software zu installieren.** Entwickelt von John Bean (johnbean393) und unter der MIT-Lizenz veröffentlicht, führt Sidekick lokale Modelle auf Macs mit Apple Silicon über eine integrierte [llama.cpp](https://github.com/ggml-org/llama.cpp)-Engine aus und kann sich zusätzlich über deren APIs mit Cloud-Anbietern wie OpenAI, Anthropic, Google AI Studio, DeepSeek und Groq verbinden.',
    quickAnswerTop: {
      de: {
        question: 'Was ist Sidekick und was kostet es?',
        answer: 'Sidekick ist eine kostenlose, quelloffene, native macOS-App (MIT-Lizenz), die ein lokales LLM über eine integrierte llama.cpp-Engine betreibt und Fragen mithilfe eigener Dateien, Ordner und Websites per Retrieval-Augmented Generation beantworten kann. Sie benötigt einen Mac mit Apple Silicon und hat keine kostenpflichtige Stufe — optional können Sie einen eigenen API-Schlüssel für Cloud-Anbieter wie OpenAI oder Anthropic hinzufügen.',
        bullets: [
          'Kostenlos und quelloffen (MIT-Lizenz), kein Konto und kein Abonnement erforderlich',
          'Native macOS-App nur für Apple-Silicon-Macs (M-Serie) — keine Intel-Mac-, Windows- oder Linux-Version',
          'Integrierte lokale Inferenz über llama.cpp, mit Unterstützung für moderne GGUF-Modelle',
          'Retrieval-Augmented Generation ("Experts") über eigene Dateien, Ordner und Websites, auf Ihrem Mac indexiert',
          'Optionale Cloud-Anbieter-Verbindungen: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq und weitere OpenAI-kompatible APIs',
          'Benötigt einen Mac mit Apple Silicon, macOS 15 oder neuer und mindestens 8 GB RAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'tldr',
      },
      {
        label: 'Was ist Sidekick?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'Was macht Sidekick tatsächlich?',
        anchor: 'what-sidekick-does',
      },
      {
        label: 'Anwendungsbeispiele',
        anchor: 'usage-examples',
      },
      {
        label: 'Sidekick herunterladen',
        anchor: 'download-links',
      },
      {
        label: 'Plattform, Preise und Lizenzierung',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'Für wen eignet sich Sidekick?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Wofür Sidekick nicht geeignet ist',
        anchor: 'not-good-for',
      },
      {
        label: 'Häufige Fehler bei der Bewertung von Sidekick',
        anchor: 'common-mistakes',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung — Sidekick in 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick ist eine kostenlose, quelloffene (MIT) native macOS-App für Macs mit Apple Silicon, die über eine integrierte llama.cpp-Engine mit einem lokalen LLM chattet und Fragen mithilfe eigener Dateien, Ordner und Websites beantworten kann, mit über ${st_de('sidekick', 'bare')} GitHub-Stars.`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick ist eine Mac-App, die Sie herunterladen, installieren und ohne Terminal oder Python-Setup ausführen. Sie lädt ein KI-Modell auf Ihren eigenen Computer herunter und lässt Sie auf bestimmte Ordner, Dateien oder Webseiten verweisen, damit sie Fragen dazu beantworten kann — kein Cloud-Konto oder Abonnement nötig, auch wenn Sie später optional einen Cloud-API-Schlüssel hinzufügen können.',
          },
        ],
        items: [
          'Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) ist eine kostenlose, quelloffene, native macOS-App — keine plattformübergreifende Electron-App',
          'Entwickelt von John Bean (GitHub-Kennung johnbean393)',
          'MIT-lizenziert, bestätigt über die LICENSE-Datei des Repositorys',
          'Erfordert einen Mac mit Apple Silicon (M-Serie) — diese Review fand keine Intel-Mac-, Windows- oder Linux-Version',
          'Betreibt lokale Modelle über eine integrierte llama.cpp-Engine, mit Retrieval-Augmented Generation über eigene Dateien, Ordner und Websites via anpassbarer "Experts"',
          'Kann optional über OpenAI-kompatible API-Verbindungen mit Cloud-Anbietern — OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq — verbunden werden',
          `Über ${st_de('sidekick', 'bare')} GitHub-Stars zum Zeitpunkt dieser Review, laut GitHub-API`,
          'Neueste Version: 1.0.0-rc.18, eine Vorabversion vom 2. April 2026. Die letzte Code-Änderung im Repository stammt vom 24. Mai 2026; das Update vom 30. September 2026 korrigierte nur die README',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Review ist der ausführliche Begleitartikel zu Sidekicks Eintrag im [Local LLM Software Directory](/de/directory) — dort finden Sie einen schnellen Vergleich von Sidekick mit Dutzenden anderer lokaler KI-Tools. Sie basiert auf Sidekicks eigenem GitHub-Repository, README und Setup-Anleitung, nicht auf praktischen Benchmarks von PromptQuorum.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'Was ist Sidekick?',
        content: '**Sidekick ist eine native macOS-Chat-Anwendung, die ein lokales LLM auf dem eigenen Mac betreibt und relevante Informationen aus eigenen Dateien, Ordnern und Websites in ihre Antworten einbeziehen kann, ohne dass weitere Software installiert werden muss.** Die eigene [GitHub-Beschreibung](https://github.com/johnbean393/Sidekick) besagt, dass Nutzer damit "mit einem lokalen LLM chatten können, das mit Informationen aus Dateien, Ordnern und Websites auf dem eigenen Mac antwortet".',
        items: [
          'Produkttyp: eine native macOS-Desktop-Anwendung, keine Browser-App, kein CLI-Tool und keine IDE-Erweiterung',
          'Entwickler: John Bean, GitHub-Kennung johnbean393',
          'Repository: [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'Lizenz: MIT, bestätigt über die eigene LICENSE-Datei des Repositorys',
          'Plattform: nur Macs mit Apple Silicon (M-Serie), laut der eigenen Setup-Anleitung des Projekts — diese Review fand keine Intel-Mac-, Windows- oder Linux-Version',
          `Umfang: über ${st_de('sidekick', 'bare')} GitHub-Stars zum Zeitpunkt dieser Review, laut GitHub-API`,
        ],
        note: 'Abgrenzung: Diese Review behandelt [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick), die native macOS-App für lokale LLM-Chats. "Sidekick" ist ein gängiger Projektname; auch andere, unabhängige GitHub-Repositorys verwenden ihn für andere Tools. Vergewissern Sie sich vor der Installation, dass Sie sich konkret bei johnbean393/Sidekick befinden.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'Was macht Sidekick tatsächlich?',
        content: '**Sidekick betreibt ein lokales LLM auf Ihrem Mac und legt darüber Retrieval-Augmented Generation, Tool-Nutzung und weitere Funktionen — alles in einer nativen App integriert.**',
        items: [
          '**Lokal-first-Chat** — führt GGUF-Modelle über eine integrierte llama.cpp-Engine aus, sodass der Chat mit einem heruntergeladenen Modell ohne Internetverbindung funktioniert',
          '**„Experts“ (Retrieval-Augmented Generation)** — verweisen Sie Sidekick auf Dateien, Ordner, Websites oder Apple-Mail-Nachrichten; die App durchsucht sie und gibt passende Passagen an das Modell weiter, mit anklickbaren Quellenangaben unter der Antwort. Ist ein externes Modell gewählt, gehen diese Passagen an dessen Anbieter',
          '**Externe Modelle** — jeder OpenAI-kompatible Endpunkt mit eigenem API-Schlüssel: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, Mistral, OpenRouter und weitere. Die Dokumentation nennt auch lokale Ollama- und LM-Studio-Server als Endpunkte',
          '**Funktionsaufrufe** — Sidekicks eigene Dokumentation beschreibt eine sequenzielle Tool-Ausführung, bei der das Modell Funktionen aufrufen kann, um Berechnungen oder Aktionen als Teil einer Antwort durchzuführen',
          '**Deep Research** — ein mehrstufiger Recherche-Agent, der laut Sidekicks eigener Projektbeschreibung Informationen aus 50–80 Webseiten für eine einzelne Anfrage zusammenführen kann',
          '**Speicher** — merkt sich Informationen über den Nutzer zwischen einzelnen Unterhaltungen, laut der eigenen Funktionsliste des Projekts',
          '**Canvas-Editor** — ein integrierter Editor zum Erstellen und gezielten Bearbeiten von Websites und Code, statt Code nur im Chat zu erhalten',
          '**Bildgenerierung** — ein integriertes CoreML-Modell erkennt Bildanfragen; laut README sind dafür macOS 15.2 oder neuer und Apple Intelligence nötig',
          '**Websuche** — standardmäßig DuckDuckGo oder Tavily mit eigenem Schlüssel. Laut Dokumentation kann Ihre Eingabe bei aktivierter Websuche Dritten zugänglich werden',
          '**Zusatzwerkzeuge** — die Dokumentation führt außerdem Detector, Diagrammer, Inline Writing Assistant und Slide Studio auf',
        ],
        note: 'Diese Review überprüft Sidekicks konkrete Leistungsbehauptungen (Qualität der Rechercheergebnisse, Zuverlässigkeit der Funktionsaufrufe) nicht eigenständig durch praktische Benchmarks — dies sind die eigenen dokumentierten Funktionen des Projekts. Prüfen Sie [Sidekicks GitHub-Repository](https://github.com/johnbean393/Sidekick) direkt auf die aktuelle Funktionsliste, bevor Sie sich auf eine bestimmte Aussage verlassen.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Anwendungsbeispiele: Drei Wege, Sidekick zu nutzen',
        content: 'Dies sind konkrete Arbeitsabläufe, die auf den oben dokumentierten Funktionen von Sidekick basieren — keine hypothetischen Anwendungsfälle.',
        subsections: [
          {
            title: 'Ohne Verbindung mit einem lokalen Modell chatten',
            content: 'Installieren Sie Sidekick, laden Sie ein Modell herunter (der Einrichtungsbildschirm kann ein Standardmodell für Ihren Mac wählen) und beginnen Sie zu chatten. Mit einem lokalen Modell und ausgeschalteter Websuche verarbeitet die integrierte Engine die Eingaben auf Ihrem Mac, sodass Sie ohne Verbindung arbeiten können.',
          },
          {
            title: 'Einen "Expert" über einen Ordner mit Dokumenten erstellen',
            content: 'Legen Sie einen Expert über einen Ordner an, etwa mit PDFs oder Notizen, und stellen Sie Fragen zum Inhalt. Sidekick holt passende Passagen und zeigt Quellenangaben, die sich per Klick öffnen lassen. Mit einem lokalen Modell werden die Passagen auf Ihrem Mac verarbeitet.',
          },
          {
            title: 'Für anspruchsvollere Aufgaben einen Cloud-API-Schlüssel hinzufügen',
            content: 'Fügen Sie in den Einstellungen von Sidekick einen eigenen API-Schlüssel für OpenAI, Anthropic, Google AI Studio, DeepSeek oder Groq hinzu. Damit steht in derselben App neben Ihrem lokalen Modell auch ein Cloud-Modell zur Verfügung, sodass Sie für anspruchsvollere Aufgaben zu einem größeren Cloud-Modell wechseln können, ohne Sidekick zu verlassen.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Sidekick herunterladen',
        content: '**Sidekick lässt sich kostenlos über Homebrew oder einen Direkt-Download installieren, der Quellcode liegt auf GitHub.**',
        columns: [
          'Plattform',
          'Download',
        ],
        rows: [
          {
            Plattform: 'macOS (Apple Silicon) — Homebrew',
            Download: '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            Plattform: 'macOS (Apple Silicon) — Direkt-Download',
            Download: '[Disk-Image (Sidekick.1.0.0-rc.18.dmg, Vorabversion)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [Einrichtungsanleitung](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            Plattform: 'GitHub-Repository (Quellcode, MIT)',
            Download: '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            Plattform: 'Offizielle Website und Dokumentation',
            Download: '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'Sidekick benötigt laut Einrichtungsanleitung des Projekts einen Mac mit Apple Silicon, mindestens 8 GB RAM und macOS 15.0 oder neuer. Der in der README genannte Homebrew-Cask liegt in einem Tap eines Drittanbieters ([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb)). Alle Releases auf GitHub sind als Vorabversion markiert. Wie groß ein Modell sein darf, hängt vom Arbeitsspeicher Ihres Macs ab.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plattform, Preise und Lizenzierung',
        columns: [
          'Aspekt',
          'Was Sidekick angibt',
        ],
        rows: [
          {
            Aspekt: 'Plattform',
            'Was Sidekick angibt': 'Eine native macOS-App nur für Macs mit Apple Silicon (M-Serie), laut der eigenen Setup-Anleitung des Projekts — keine Intel-Mac-, Windows- oder Linux-Version.',
          },
          {
            Aspekt: 'Kosten',
            'Was Sidekick angibt': 'Kostenlos und quelloffen. Cloud-Anbieter-Verbindungen sind optional — Sie zahlen bei Hinzufügen eines API-Schlüssels direkt an den jeweiligen Anbieter; Sidekick selbst erhebt keine zusätzliche Gebühr.',
          },
          {
            Aspekt: 'Lizenzierung',
            'Was Sidekick angibt': 'MIT-Lizenz, bestätigt über die eigene LICENSE-Datei des Repositorys.',
          },
          {
            Aspekt: 'Anforderungen',
            'Was Sidekick angibt': 'Mac mit Apple Silicon, mindestens 8 GB RAM, macOS 15.0 oder neuer; Bildgenerierung braucht macOS 15.2 und Apple Intelligence.',
          },
          {
            Aspekt: 'Version und Updates',
            'Was Sidekick angibt': '1.0.0-rc.18 (Vorabversion, 2. April 2026). Letzte Code-Änderung 24. Mai 2026; README-Korrektur 30. September 2026.',
          },
        ],
        note: 'Prüfen Sie die aktuellen Anforderungen und den Lizenzstatus direkt auf [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick), bevor Sie sich für eine Compliance- oder Kaufentscheidung auf diese Tabelle verlassen.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'Für wen eignet sich Sidekick?',
        content: 'Sidekick eignet sich für Mac-Besitzer mit Apple Silicon, die eine native, terminalfreie Möglichkeit suchen, mit einem lokalen Modell über eigene Dateien zu chatten, ohne weitere Software zu installieren.',
        subsections: [
          {
            title: 'Nutzen Sie Sidekick, wenn Sie',
            list: [
              'einen Mac mit Apple Silicon besitzen und eine native App statt einer plattformübergreifenden Electron-App möchten',
              'mit einem lokalen Modell über eigene Dateien, Ordner oder Websites chatten möchten, ohne diese zuerst in einen Cloud-Dienst hochzuladen',
              'eine einstufige Homebrew- oder Direkt-Download-Installation einer terminal- oder Python-basierten Einrichtung vorziehen',
              'die Option möchten, später einen Cloud-Anbieter-API-Schlüssel hinzuzufügen, ohne die App zu wechseln',
              'sich für integrierte Extras wie einen Canvas-Editor, Funktionsaufrufe oder einen mehrstufigen Recherche-Agenten neben dem einfachen Chat interessieren',
            ],
          },
          {
            title: 'Schauen Sie sich anderweitig um, wenn Sie',
            list: [
              'einen Intel-Mac, Windows oder Linux nutzen — Sidekick hat für keines davon eine Version',
              'eine mobile App benötigen — diese Review fand keine iOS- oder Android-Version von Sidekick',
              'ein Tool mit einem Unternehmen und dediziertem Support-Personal im Hintergrund möchten, statt des Projekts eines unabhängigen Entwicklers',
              'Enterprise-Funktionen wie Team-Konten, zentrale Admin-Kontrollen oder ein SLA benötigen',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Wofür Sidekick nicht geeignet ist',
        content: '**Sidekick ist nicht geeignet, wenn Sie keinen Apple-Silicon-Mac besitzen oder eine mobile App oder Enterprise-Support benötigen.**',
        items: [
          'Nicht für Intel-Macs, Windows oder Linux — diese Review fand für keine andere Plattform als macOS mit Apple Silicon eine Version',
          'Keine mobile App — im Repository ist keine iOS- oder Android-Version dokumentiert',
          'Kein Unternehmen im Hintergrund, das diese Review bestätigen konnte — betrachten Sie Sidekick als unabhängig betreutes, community-gestütztes Projekt statt als venture-finanziertes Produkt mit garantierter langfristiger Roadmap',
          'Keine Fixkosten, wenn Sie Cloud-Anbieter hinzufügen — die Verbindung von OpenAI, Anthropic oder einem anderen API-Schlüssel bedeutet, dass Ihre Kosten mit der eigenen Preisgestaltung dieses Anbieters skalieren, unabhängig von Sidekick selbst',
          'Nicht für Enterprise-Einsätze konzipiert — diese Review fand kein Angebot für Team-Konten, zentrale Administration oder ein SLA',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Bewertung von Sidekick',
        content: 'Die meisten Missverständnisse über Sidekick entstehen durch die Verwechslung mit gleichnamigen, unabhängigen Projekten oder durch falsche Annahmen zur unterstützten Hardware.',
        subsections: [
          {
            title: 'Fehler 1: Sidekick mit einem gleichnamigen, unabhängigen Projekt verwechseln',
            content: '"Sidekick" ist ein gängiger Open-Source-Projektname. Vergewissern Sie sich vor der Installation, dass Sie sich konkret bei [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) befinden — nicht bei einem der mehreren anderen, unabhängigen "sidekick"-Repositorys.',
          },
          {
            title: 'Fehler 2: Annehmen, alle Funktionen benötigten eine Cloud-Verbindung',
            content: 'Chat und „Experts“ funktionieren mit der integrierten lokalen Engine. Websuche, Deep Research und externe Modelle brauchen eine Verbindung und senden Daten an die beteiligten Dienste.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Wettbewerber und Alternativen',
        content: '**Unter nativen, lokal-first Mac-Chat-Apps ist Sidekick am direktesten mit Enchanted und BoltAI vergleichbar, dazu Msty als plattformübergreifende Alternative und Khoj als dokumentenorientierter Wettbewerber mit einem ähnlichen Retrieval-Augmented-Ansatz.**',
        columns: [
          'Tool',
          'Bekannt für',
          'Link',
        ],
        itemHeadings: true,
        rows: [
          {
            Tool: 'Enchanted',
            'Bekannt für': 'Quelloffener nativer macOS- und iOS-Chat-Client für lokale Modelle über Ollama',
            Link: '[Enchanted Review](/de/power-local-llm/enchanted-review)',
          },
          {
            Tool: 'BoltAI',
            'Bekannt für': 'Native macOS-KI-Chat-App mit systemweiten Shortcuts und Unterstützung mehrerer Anbieter',
            Link: '[BoltAI Review](/de/power-local-llm/boltai-review)',
          },
          {
            Tool: 'Msty',
            'Bekannt für': 'Plattformübergreifender (macOS/Windows/Linux) lokaler und Cloud-Chat-Client mit integriertem RAG',
            Link: '[Msty Review](/de/power-local-llm/msty-review)',
          },
          {
            Tool: 'Khoj',
            'Bekannt für': 'Selbst gehosteter, dokumentenorientierter KI-Assistent mit Retrieval über persönliche Dateien',
            Link: '[Khoj Review](/de/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'Dies ist keine vollständige Liste lokaler Chat-Apps — siehe das [Local LLM Software Directory](/de/directory) für den vollständigen, regelmäßig aktualisierten Katalog, einschließlich Sidekicks eigenem Verzeichniseintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Sidekick kostenlos?',
            a: 'Ja, Sidekick selbst ist kostenlos und quelloffen unter der MIT-Lizenz. Die Verbindung mit einem optionalen Cloud-Anbieter (OpenAI, Anthropic usw.) kostet, was dieser Anbieter direkt berechnet; Sidekick erhebt keine zusätzliche Gebühr.',
          },
          {
            q: 'Wie installiere ich Sidekick?',
            a: 'Führen Sie laut der eigenen Dokumentation des Projekts `brew install --cask arcadi4/tap/sidekick-ai` über Homebrew aus, oder nutzen Sie den Direkt-Download aus Sidekicks GitHub-Repository. Beides erfordert einen Mac mit Apple Silicon.',
          },
          {
            q: 'Funktioniert Sidekick auf Intel-Macs, Windows oder Linux?',
            a: 'Nein. Diese Review fand keine Intel-Mac-, Windows- oder Linux-Version — Sidekick ist speziell für Macs mit Apple Silicon (M-Serie) gebaut.',
          },
          {
            q: 'Funktioniert Sidekick offline?',
            a: 'Ja, für Chat und Dateisuche mit einem heruntergeladenen lokalen Modell. Websuche, Deep Research, externe Modelle und Modell-Downloads brauchen eine Internetverbindung.',
          },
          {
            q: 'Welche lokalen Modelle unterstützt Sidekick?',
            a: 'Sidekick betreibt GGUF-Modelle über seine integrierte llama.cpp-Engine, einschließlich moderner Modellfamilien wie Qwen, laut der eigenen Dokumentation des Projekts. Prüfen Sie das GitHub-Repository auf die aktuelle Liste getesteter Modelle.',
          },
          {
            q: 'Was unterscheidet Sidekick von ChatGPT?',
            a: 'ChatGPT ist ein gehosteter Dienst; Sidekick ist eine Mac-App, die ein Modell auf Ihrem eigenen Rechner ausführen kann. Die Antwortqualität hängt vom Modell ab, das Ihr Mac schafft, und Sie können ein externes Modell mit eigenem API-Schlüssel ergänzen.',
          },
          {
            q: 'Gibt es Sidekick auf Chinesisch?',
            a: 'Der Quellcode enthält eine Lokalisierung in vereinfachtem Chinesisch (zh-Hans) für große Teile der Oberfläche. In welchen Sprachen das Modell antwortet, hängt vom gewählten Modell ab.',
          },
          {
            q: 'Hat PromptQuorum Sidekicks Funktionsbehauptungen unabhängig getestet?',
            a: 'Diese Review basiert auf Sidekicks eigenem GitHub-Repository, README und Setup-Anleitung, nicht auf praktischen Benchmarks von PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick auf GitHub',
            description: `Das kanonische Quellcode-Repository, MIT-lizenziert, mit über ${st_de('sidekick', 'bare')} Stars.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'Sidekick README',
            description: 'Die eigene Beschreibung des Projekts zu Funktionen, Anforderungen und Installationsanweisungen.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'Sidekick-Releases auf GitHub',
            description: 'Versionsverlauf; 1.0.0-rc.18 wird als .dmg-Datei ausgeliefert.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Sidekick-Einrichtungsanleitung',
            description: 'Hardware- und macOS-Anforderungen sowie Installationsschritte.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Sidekick-Dokumentation zur Websuche',
            description: 'Suchanbieter und der Hinweis zur Weitergabe an Dritte.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Enchanted Review](/de/power-local-llm/enchanted-review) — ein quelloffener nativer macOS- und iOS-Chat-Client für lokale Modelle über Ollama, zum direkten Vergleich mit Sidekick.',
          '[BoltAI Review](/de/power-local-llm/boltai-review) — eine native macOS-KI-Chat-App mit systemweiten Shortcuts, für Leser, die native Mac-Chat-Apps vergleichen.',
          '[Khoj Review](/de/power-local-llm/khoj-ai-second-brain-review) — ein selbst gehosteter, dokumentenorientierter KI-Assistent mit einem Retrieval-Augmented-Ansatz ähnlich Sidekicks "Experts".',
          '[Local LLM Software Directory 2026](/de/directory) — der vollständige Katalog lokaler KI-Tools, zu dem dieser Artikel gehört.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: 'Propriétaires de Mac qui veulent une application gratuite et native pour discuter avec un LLM local à partir de leurs propres fichiers, dossiers et sites web',
    primaryTerm: 'Sidekick',
    title: 'Sidekick Review: une app de chat IA locale native et gratuite pour macOS',
    seoTitle: 'Sidekick : avis sur cette IA locale pour Mac (macOS)',
    intro: `Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) est une application macOS native, gratuite et open source, qui dialogue avec un LLM local et peut puiser des informations dans vos propres fichiers, dossiers et sites web, sans autre logiciel requis. Elle repose sur [llama.cpp](https://github.com/ggml-org/llama.cpp) pour l'inférence locale et est conçue spécifiquement pour les Mac Apple Silicon, avec plus de ${st_fr('sidekick', 'bare')} étoiles GitHub. Cette review couvre ce que Sidekick fait réellement, comment l'installer, et à qui elle convient.`,
    metaDescription: 'Sidekick est une application d\'IA locale pour Mac, gratuite et open source, qui dialogue avec vos fichiers. Installation, macOS requis et limites.',
    readTime: '10 min de lecture',
    heroImage: '/images/sidekick-review-hero-fr.webp',
    targetKeywords: [
      'Sidekick review',
      'Sidekick app macOS IA',
      'Sidekick vs Enchanted',
      'chat LLM local avec fichiers Mac',
      'app IA locale native macOS',
      'sidekick mac',
      'IA locale macOS',
    ],
    leadAnswerBlock: '**Sidekick est une application macOS native, gratuite et open source, qui permet de dialoguer avec un LLM local capable de répondre en s\'appuyant sur vos propres fichiers, dossiers et sites web, sans installer aucun autre logiciel.** Créée par le développeur John Bean (johnbean393) et publiée sous licence MIT, Sidekick exécute des modèles locaux sur les Mac Apple Silicon grâce à un moteur [llama.cpp](https://github.com/ggml-org/llama.cpp) intégré, et peut aussi se connecter à des fournisseurs cloud comme OpenAI, Anthropic, Google AI Studio, DeepSeek et Groq via leurs API.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que Sidekick et combien coûte-t-il ?',
        answer: 'Sidekick est une application macOS native, gratuite et open source (licence MIT), qui exécute un LLM local via un moteur llama.cpp intégré et peut répondre aux questions en s\'appuyant sur vos propres fichiers, dossiers et sites web via la génération augmentée par récupération. Elle nécessite un Mac Apple Silicon et n\'a aucun palier payant — vous pouvez éventuellement ajouter votre propre clé API pour des fournisseurs cloud comme OpenAI ou Anthropic.',
        bullets: [
          'Gratuit et open source (licence MIT), aucun compte ni abonnement requis',
          'App macOS native pour Mac Apple Silicon (série M) uniquement — aucune version Intel Mac, Windows ou Linux',
          'Inférence locale intégrée via llama.cpp, avec prise en charge des modèles GGUF modernes',
          'Génération augmentée par récupération (« Experts ») sur vos propres fichiers, dossiers et sites web, indexés sur votre Mac',
          'Connexions cloud optionnelles : OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq et autres API compatibles OpenAI',
          'Nécessite un Mac Apple Silicon sous macOS 15 ou ultérieur avec au moins 8 Go de RAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: 'tldr',
      },
      {
        label: 'Qu\'est-ce que Sidekick ?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'Que fait réellement Sidekick ?',
        anchor: 'what-sidekick-does',
      },
      {
        label: 'Exemples d\'utilisation',
        anchor: 'usage-examples',
      },
      {
        label: 'Télécharger Sidekick',
        anchor: 'download-links',
      },
      {
        label: 'Plateforme, tarification et licence',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'À qui s\'adresse Sidekick ?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Pour quoi Sidekick n\'est pas adapté',
        anchor: 'not-good-for',
      },
      {
        label: 'Erreurs courantes lors de l\'évaluation de Sidekick',
        anchor: 'common-mistakes',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés — Sidekick en 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick est une application macOS native, gratuite et open source (MIT), pour Mac Apple Silicon, qui dialogue avec un LLM local via un moteur llama.cpp intégré et peut répondre aux questions en s'appuyant sur vos propres fichiers, dossiers et sites web, avec plus de ${st_fr('sidekick', 'bare')} étoiles GitHub.`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick est une app Mac que vous téléchargez, installez et exécutez sans terminal ni configuration Python. Elle télécharge un modèle d\'IA sur votre propre ordinateur et vous permet de le pointer vers des dossiers, fichiers ou pages web spécifiques afin qu\'il puisse répondre à des questions les concernant — aucun compte cloud ni abonnement nécessaire, même si vous pouvez ajouter plus tard une clé API cloud en option.',
          },
        ],
        items: [
          'Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) est une application macOS native, gratuite et open source — pas une app Electron multiplateforme',
          'Créée par le développeur John Bean (identifiant GitHub johnbean393)',
          'Sous licence MIT, confirmée via le fichier LICENSE du dépôt',
          'Nécessite un Mac Apple Silicon (série M) — cette review n\'a trouvé aucune version Intel Mac, Windows ou Linux',
          'Exécute des modèles locaux via un moteur llama.cpp intégré, avec génération augmentée par récupération sur vos propres fichiers, dossiers et sites web via des « Experts » personnalisables',
          'Peut éventuellement se connecter à des fournisseurs cloud — OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq — via des connexions API compatibles OpenAI',
          `Plus de ${st_fr('sidekick', 'bare')} étoiles GitHub au moment de cette review, selon l'API GitHub`,
          'Dernière version : 1.0.0-rc.18, une préversion publiée le 2 avril 2026. La dernière modification du code dans le dépôt date du 24 mai 2026 ; la mise à jour du 30 septembre 2026 n\'a corrigé que le README',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette review est le complément approfondi de l\'entrée de Sidekick dans le [Local LLM Software Directory](/fr/directory) — consultez cette page pour comparer Sidekick en un coup d\'œil à des dizaines d\'autres outils d\'IA locale. Elle s\'appuie sur le dépôt GitHub, le README et le guide d\'installation de Sidekick, pas sur un benchmark pratique réalisé par PromptQuorum.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'Qu\'est-ce que Sidekick ?',
        content: '**Sidekick est une application de chat macOS native qui exécute un LLM local sur votre propre Mac et peut intégrer des informations pertinentes provenant de vos propres fichiers, dossiers et sites web dans ses réponses, sans nécessiter aucun autre logiciel installé.** Sa propre [description GitHub](https://github.com/johnbean393/Sidekick) indique qu\'elle permet aux utilisateurs de « chat with a local LLM that can respond with information from files, folders and websites on your Mac ».',
        items: [
          'Type de produit : une application de bureau macOS native, ni app navigateur, ni outil en ligne de commande, ni extension IDE',
          'Créateur : le développeur John Bean, identifiant GitHub johnbean393',
          'Dépôt : [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'Licence : MIT, confirmée via le fichier LICENSE du dépôt lui-même',
          'Plateforme : Mac Apple Silicon (série M) uniquement, selon le guide d\'installation du projet — cette review n\'a trouvé aucune version Intel Mac, Windows ou Linux',
          `Ampleur : plus de ${st_fr('sidekick', 'bare')} étoiles GitHub au moment de cette review, selon l'API GitHub`,
        ],
        note: 'Désambiguïsation : cette review couvre [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick), l\'application de chat LLM local native pour macOS. « Sidekick » est un nom de projet courant ; d\'autres dépôts GitHub, sans rapport, utilisent aussi ce nom pour des outils différents. Vérifiez que vous êtes bien sur johnbean393/Sidekick avant d\'installer quoi que ce soit.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'Que fait réellement Sidekick ?',
        content: '**Sidekick exécute un LLM local sur votre Mac et y ajoute la génération augmentée par récupération, l\'appel d\'outils et quelques autres fonctions, le tout intégré dans une seule application native.**',
        items: [
          '**Chat local d\'abord** — exécute des modèles GGUF avec un moteur llama.cpp intégré : le chat avec un modèle téléchargé fonctionne sans connexion Internet',
          '**« Experts » (génération augmentée par recherche)** — désignez à Sidekick des fichiers, dossiers, sites web ou messages Apple Mail ; il les parcourt et transmet les passages pertinents au modèle, avec des références cliquables sous la réponse. Avec un modèle distant, ces passages sont envoyés à son fournisseur',
          '**Modèles distants** — tout point de terminaison compatible OpenAI, avec votre propre clé API : OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, Mistral, OpenRouter et d\'autres. La documentation cite aussi des serveurs Ollama et LM Studio locaux',
          '**Appel de fonctions** — la propre documentation de Sidekick décrit une exécution séquentielle d\'outils, permettant au modèle d\'appeler des fonctions pour effectuer des calculs ou des actions dans le cadre d\'une réponse',
          '**Deep Research** — un agent de recherche multi-étapes que la propre description du projet dit capable de synthétiser des informations à partir de 50 à 80 pages web pour une seule requête',
          '**Mémoire** — conserve des informations sur l\'utilisateur entre des conversations distinctes, selon la propre liste de fonctionnalités du projet',
          '**Éditeur Canvas** — un éditeur intégré pour créer et modifier sélectivement des sites web et du code, plutôt que de ne recevoir du code que sous forme de chat',
          '**Génération d\'images** — un modèle CoreML intégré détecte les demandes d\'images ; selon le README, il faut macOS 15.2 ou ultérieur et Apple Intelligence',
          '**Recherche web** — DuckDuckGo par défaut, ou Tavily avec votre clé. La documentation précise que votre requête peut être exposée à des tiers quand la recherche web est active',
          '**Outils supplémentaires** — la documentation liste aussi Detector, Diagrammer, Inline Writing Assistant et Slide Studio',
        ],
        note: 'Cette review ne vérifie pas de manière indépendante les revendications de performance spécifiques de Sidekick (qualité de la synthèse de recherche, fiabilité de l\'appel de fonctions) via un benchmark pratique — il s\'agit de fonctionnalités documentées par le projet lui-même. Consultez directement le [dépôt GitHub de Sidekick](https://github.com/johnbean393/Sidekick) pour la liste actuelle des fonctionnalités avant de vous fier à une revendication précise.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemples d\'utilisation : trois façons d\'utiliser Sidekick',
        content: 'Il s\'agit de workflows concrets construits à partir des fonctionnalités documentées de Sidekick ci-dessus — pas de cas d\'usage hypothétiques.',
        subsections: [
          {
            title: 'Discuter avec un modèle local sans connexion',
            content: 'Installez Sidekick, téléchargez un modèle (l\'écran de configuration peut en choisir un adapté à votre Mac) et commencez à discuter. Avec un modèle local et la recherche web désactivée, le moteur intégré traite vos requêtes sur le Mac : vous pouvez travailler hors connexion.',
          },
          {
            title: 'Créer un « Expert » sur un dossier de documents',
            content: 'Créez un Expert à partir d\'un dossier, par exemple des PDF ou des notes, et posez des questions sur son contenu. Sidekick extrait les passages pertinents et affiche des références cliquables vers la source. Avec un modèle local, les passages sont traités sur votre Mac.',
          },
          {
            title: 'Ajouter une clé API cloud pour les tâches plus complexes',
            content: 'Dans les paramètres de Sidekick, ajoutez votre propre clé API OpenAI, Anthropic, Google AI Studio, DeepSeek ou Groq. Cela rend un modèle cloud disponible dans la même application, aux côtés de votre modèle local, pour basculer vers un modèle cloud plus puissant sur une tâche plus exigeante sans quitter Sidekick.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Télécharger Sidekick',
        content: '**Sidekick s\'installe gratuitement via Homebrew ou un téléchargement direct, et son code source est sur GitHub.**',
        columns: [
          'Plateforme',
          'Téléchargement',
        ],
        rows: [
          {
            Plateforme: 'macOS (Apple Silicon) — Homebrew',
            'Téléchargement': '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            Plateforme: 'macOS (Apple Silicon) — téléchargement direct',
            'Téléchargement': '[Image disque (Sidekick.1.0.0-rc.18.dmg, préversion)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [guide de configuration](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            Plateforme: 'Dépôt GitHub (code source, MIT)',
            'Téléchargement': '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            Plateforme: 'Site officiel et documentation',
            'Téléchargement': '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'Selon le guide du projet, Sidekick exige un Mac Apple Silicon, au moins 8 Go de RAM et macOS 15.0 ou ultérieur. Le cask Homebrew cité dans le README se trouve dans un tap tiers ([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb)). Toutes les versions sur GitHub sont marquées comme préversions. La taille de modèle possible dépend de la mémoire de votre Mac.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plateforme, tarification et licence',
        columns: [
          'Aspect',
          'Ce que Sidekick indique',
        ],
        rows: [
          {
            Aspect: 'Plateforme',
            'Ce que Sidekick indique': 'Une application macOS native pour Mac Apple Silicon (série M) uniquement, selon le guide d\'installation du projet — aucune version Intel Mac, Windows ou Linux.',
          },
          {
            Aspect: 'Coût',
            'Ce que Sidekick indique': 'Gratuit et open source. Les connexions aux fournisseurs cloud sont optionnelles — vous payez ce fournisseur directement si vous ajoutez une clé API ; Sidekick lui-même n\'a aucun palier payant.',
          },
          {
            Aspect: 'Licence',
            'Ce que Sidekick indique': 'Licence MIT, confirmée via le fichier LICENSE du dépôt lui-même.',
          },
          {
            Aspect: 'Configuration requise',
            'Ce que Sidekick indique': 'Mac Apple Silicon, 8 Go de RAM ou plus, macOS 15.0 ou ultérieur ; la génération d\'images demande macOS 15.2 et Apple Intelligence.',
          },
          {
            Aspect: 'Version et mises à jour',
            'Ce que Sidekick indique': '1.0.0-rc.18 (préversion, 2 avril 2026). Dernière modification du code le 24 mai 2026 ; correction du README le 30 septembre 2026.',
          },
        ],
        note: 'Vérifiez la configuration requise et le statut de licence actuels directement sur [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) avant de vous appuyer sur ce tableau pour une décision de conformité ou d\'achat.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'À qui s\'adresse Sidekick ?',
        content: 'Sidekick convient aux propriétaires de Mac sur Apple Silicon qui veulent un moyen natif, sans terminal, de discuter avec un modèle local à partir de leurs propres fichiers sans installer aucun autre logiciel.',
        subsections: [
          {
            title: 'Utilisez Sidekick si vous',
            list: [
              'possédez un Mac Apple Silicon et voulez une app native plutôt qu\'une app Electron multiplateforme',
              'Voulez discuter avec un modèle local sur vos fichiers, dossiers ou sites web sans les téléverser d\'abord vers un service cloud',
              'préférez une installation en une étape via Homebrew ou téléchargement direct plutôt qu\'une configuration basée sur un terminal ou Python',
              'voulez la possibilité d\'ajouter plus tard une clé API de fournisseur cloud sans changer d\'application',
              'vous intéressez à des extras intégrés comme un éditeur canvas, l\'appel de fonctions ou un agent de recherche multi-étapes en plus du chat de base',
            ],
          },
          {
            title: 'Cherchez ailleurs si vous',
            list: [
              'utilisez un Intel Mac, Windows ou Linux — Sidekick n\'a aucune version pour ces plateformes',
              'avez besoin d\'une app mobile — cette review n\'a trouvé aucune version iOS ou Android de Sidekick',
              'voulez un outil soutenu par une entreprise avec du personnel de support dédié, plutôt que le projet d\'un développeur indépendant',
              'avez besoin de fonctionnalités d\'entreprise comme des comptes d\'équipe, des contrôles d\'administration centralisés, ou un SLA',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Pour quoi Sidekick n\'est pas adapté',
        content: '**Sidekick n\'est pas adapté si vous n\'êtes pas sur Apple Silicon, ou si vous avez besoin d\'une app mobile ou d\'un support de niveau entreprise.**',
        items: [
          'Pas pour les Intel Mac, Windows ou Linux — cette review n\'a trouvé aucune version pour une autre plateforme que macOS sur Apple Silicon',
          'Pas une app mobile — aucune version iOS ou Android n\'est documentée dans le dépôt',
          'Pas soutenue par une entreprise que cette review a pu vérifier — considérez Sidekick comme un projet géré de façon indépendante, soutenu par la communauté, plutôt qu\'un produit financé par du capital-risque avec une feuille de route garantie à long terme',
          'Pas un outil à coût fixe si vous ajoutez des fournisseurs cloud — connecter OpenAI, Anthropic ou une autre clé API signifie que vos coûts évoluent selon la propre tarification de ce fournisseur, indépendamment de Sidekick lui-même',
          'Pas conçu pour un déploiement en entreprise — cette review n\'a trouvé aucune offre de compte d\'équipe, d\'administration centralisée ou de SLA',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes lors de l\'évaluation de Sidekick',
        content: 'La plupart des confusions autour de Sidekick viennent d\'une confusion avec des projets homonymes sans rapport, ou de l\'hypothèse qu\'il prend en charge du matériel qu\'il ne prend pas en charge.',
        subsections: [
          {
            title: 'Erreur 1 : confondre Sidekick avec un projet homonyme sans rapport',
            content: '« Sidekick » est un nom de projet open source courant. Vérifiez que vous consultez bien [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) — pas l\'un des nombreux autres dépôts « sidekick » sans rapport — avant d\'installer quoi que ce soit.',
          },
          {
            title: 'Erreur 2 : supposer que toutes les fonctionnalités nécessitent une connexion cloud',
            content: 'Le chat et les « Experts » fonctionnent avec le moteur local intégré. La recherche web, Deep Research et les modèles distants exigent une connexion et envoient des données aux services concernés.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Concurrents et alternatives',
        content: '**Parmi les apps de chat Mac natives et locales, Sidekick se compare le plus directement à Enchanted et BoltAI, ainsi qu\'à Msty comme alternative multiplateforme et Khoj comme concurrent axé sur les documents avec une approche similaire de génération augmentée par récupération.**',
        columns: [
          'Outil',
          'Réputé pour',
          'Lien',
        ],
        itemHeadings: true,
        rows: [
          {
            Outil: 'Enchanted',
            'Réputé pour': 'Client de chat open source natif macOS et iOS pour modèles locaux via Ollama',
            Lien: '[Enchanted Review](/fr/power-local-llm/enchanted-review)',
          },
          {
            Outil: 'BoltAI',
            'Réputé pour': 'App de chat IA macOS native avec raccourcis système et prise en charge de plusieurs fournisseurs',
            Lien: '[BoltAI Review](/fr/power-local-llm/boltai-review)',
          },
          {
            Outil: 'Msty',
            'Réputé pour': 'Client de chat local et cloud multiplateforme (macOS/Windows/Linux) avec RAG intégré',
            Lien: '[Msty Review](/fr/power-local-llm/msty-review)',
          },
          {
            Outil: 'Khoj',
            'Réputé pour': 'Assistant IA auto-hébergé, axé sur les documents, avec récupération sur fichiers personnels',
            Lien: '[Khoj Review](/fr/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'Ceci n\'est pas une liste exhaustive des apps de chat locales — consultez le [Local LLM Software Directory](/fr/directory) pour le catalogue complet et régulièrement mis à jour, incluant la propre entrée de Sidekick dans l\'annuaire.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Sidekick est-il gratuit ?',
            a: 'Oui, Sidekick lui-même est gratuit et open source sous licence MIT. La connexion à un fournisseur cloud optionnel (OpenAI, Anthropic, etc.) coûte ce que ce fournisseur vous facture directement ; Sidekick n\'ajoute aucun frais supplémentaire.',
          },
          {
            q: 'Comment installer Sidekick ?',
            a: 'Selon la propre documentation du projet, exécutez `brew install --cask arcadi4/tap/sidekick-ai` via Homebrew, ou utilisez le téléchargement direct proposé sur le dépôt GitHub de Sidekick. Les deux méthodes nécessitent un Mac Apple Silicon.',
          },
          {
            q: 'Sidekick fonctionne-t-il sur Intel Mac, Windows ou Linux ?',
            a: 'Non. Cette review n\'a trouvé aucune version Intel Mac, Windows ou Linux — Sidekick est conçu spécifiquement pour les Mac Apple Silicon (série M).',
          },
          {
            q: 'Sidekick fonctionne-t-il hors ligne ?',
            a: 'Oui pour le chat et la recherche dans vos fichiers avec un modèle local téléchargé. La recherche web, Deep Research, les modèles distants et le téléchargement de modèles nécessitent Internet.',
          },
          {
            q: 'Quels modèles locaux Sidekick prend-il en charge ?',
            a: 'Sidekick exécute des modèles GGUF via son moteur llama.cpp intégré, y compris des familles de modèles modernes comme Qwen, selon la propre documentation du projet. Consultez le dépôt GitHub pour la liste actuelle des modèles testés.',
          },
          {
            q: 'Quelle différence entre Sidekick et ChatGPT ?',
            a: 'ChatGPT est un service hébergé ; Sidekick est une application Mac capable d\'exécuter un modèle sur votre ordinateur. La qualité dépend du modèle que votre Mac peut faire tourner, et vous pouvez ajouter un modèle distant avec votre clé API.',
          },
          {
            q: 'Sidekick existe-t-il en chinois ?',
            a: 'Le code source contient une localisation en chinois simplifié (zh-Hans) pour une grande partie de l\'interface. Les langues des réponses dépendent du modèle choisi.',
          },
          {
            q: 'PromptQuorum a-t-il testé de manière indépendante les revendications de fonctionnalités de Sidekick ?',
            a: 'Cette review s\'appuie sur le dépôt GitHub, le README et le guide d\'installation de Sidekick, plutôt que sur un benchmark pratique réalisé par PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick sur GitHub',
            description: `Le dépôt de code source canonique et sous licence MIT, avec plus de ${st_fr('sidekick', 'bare')} étoiles.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'README de Sidekick',
            description: 'La propre description du projet quant à ses fonctionnalités, sa configuration requise et ses instructions d\'installation.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'Versions de Sidekick sur GitHub',
            description: 'Historique des versions ; la 1.0.0-rc.18 est fournie en fichier .dmg.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Guide de démarrage de Sidekick',
            description: 'Configuration matérielle, macOS requis et étapes d\'installation.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Documentation de la recherche web de Sidekick',
            description: 'Moteurs disponibles et avertissement sur l\'exposition à des tiers.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Enchanted Review](/fr/power-local-llm/enchanted-review) — un client de chat open source natif macOS et iOS pour modèles locaux via Ollama, pour une comparaison directe avec Sidekick.',
          '[BoltAI Review](/fr/power-local-llm/boltai-review) — une app de chat IA macOS native avec raccourcis système, pour les lecteurs comparant les apps de chat Mac natives.',
          '[Khoj Review](/fr/power-local-llm/khoj-ai-second-brain-review) — un assistant IA auto-hébergé, axé sur les documents, avec une approche de génération augmentée par récupération similaire aux « Experts » de Sidekick.',
          '[Local LLM Software Directory 2026](/fr/directory) — le catalogue complet des outils d\'IA locale auquel appartient cet article.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: '自分のファイル・フォルダ・ウェブサイトを使ってローカルLLMとチャットできる、無料でネイティブなMacアプリを求めるMacユーザー',
    primaryTerm: 'Sidekick',
    title: 'Sidekickレビュー:無料のネイティブmacOSローカルAIチャットアプリ',
    seoTitle: 'Sidekickレビュー:Mac向けローカルAIアプリ',
    intro: `Sidekick([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick))は、無料・オープンソースのネイティブmacOSアプリで、ローカルLLMとチャットしながら自分のファイル・フォルダ・ウェブサイトから情報を取り込めます。他のソフトウェアは一切不要です。ローカル推論には[llama.cpp](https://github.com/ggml-org/llama.cpp)を採用し、Apple Silicon Mac専用に設計されており、GitHubスター数は${st_ja('sidekick', 'bare')}を超えています。このレビューでは、Sidekickが実際に何をするか、インストール方法、そしてどのような人に向いているかを解説します。`,
    metaDescription: 'Sidekickは無料・オープンソースのMac向けローカルAIアプリ。ファイルやフォルダを使ってチャットできます。インストール方法、macOS要件、制限を解説します。',
    readTime: '10分で読める',
    heroImage: '/images/sidekick-review-hero-ja.webp',
    targetKeywords: [
      'Sidekick レビュー',
      'Sidekick macOS AIアプリ',
      'Sidekick Enchanted 比較',
      'ローカルLLM ファイル チャット Mac',
      'ネイティブmacOS ローカルAIアプリ',
      'sidekick mac',
      'Mac ローカルAI',
    ],
    leadAnswerBlock: '**Sidekickは、無料・オープンソースのネイティブmacOSアプリで、自分のファイル・フォルダ・ウェブサイトの情報を使って応答できるローカルLLMとチャットできます。他のソフトウェアのインストールは一切不要です。** 開発者John Bean氏(GitHubハンドル johnbean393)が作成し、MITライセンスで公開されているSidekickは、内蔵の[llama.cpp](https://github.com/ggml-org/llama.cpp)エンジンを通じてApple Silicon Mac上でローカルモデルを実行するほか、OpenAI、Anthropic、Google AI Studio、DeepSeek、GroqなどのクラウドプロバイダーにAPI経由で接続することもできます。',
    quickAnswerTop: {
      ja: {
        question: 'Sidekickとは何で、料金はいくらですか?',
        answer: 'Sidekickは、無料・オープンソース(MITライセンス)のネイティブmacOSアプリで、内蔵のllama.cppエンジンでローカルLLMを動かし、検索拡張生成(RAG)によって自分のファイル・フォルダ・ウェブサイトを使って質問に答えられます。Apple Silicon Macが必要で、有料プランはありません。OpenAIやAnthropicなどクラウドプロバイダーの自分のAPIキーを任意で追加できます。',
        bullets: [
          '無料・オープンソース(MITライセンス)、アカウントやサブスクリプション不要',
          'Apple Silicon(M系)Mac専用のネイティブmacOSアプリ — Intel Mac、Windows、Linux版はなし',
          'llama.cppによる内蔵ローカル推論、最新のGGUFモデルに対応',
          '自分のファイル・フォルダ・ウェブサイトを対象とした検索拡張生成(「Experts」)、インデックスはMac上で作成',
          'クラウドプロバイダー接続は任意:OpenAI、Anthropic、Google AI Studio、DeepSeek、Groq、その他OpenAI互換API',
          'macOS 15以降と8GB以上のRAMを備えたApple Silicon Macが必要です',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: 'tldr',
      },
      {
        label: 'Sidekickとは何か?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'Sidekickは実際に何をするか?',
        anchor: 'what-sidekick-does',
      },
      {
        label: '使用例',
        anchor: 'usage-examples',
      },
      {
        label: 'Sidekickのダウンロード',
        anchor: 'download-links',
      },
      {
        label: 'プラットフォーム・料金・ライセンス',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'Sidekickはどんな人向けか?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Sidekickが向いていないケース',
        anchor: 'not-good-for',
      },
      {
        label: 'Sidekick評価時によくある誤解',
        anchor: 'common-mistakes',
      },
      {
        label: '競合・代替ツール',
        anchor: 'competitors',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント — 2026年のSidekick',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekickは、無料・オープンソース(MIT)のネイティブmacOSアプリで、Apple Silicon Mac向けに内蔵llama.cppエンジンでローカルLLMとチャットでき、自分のファイル・フォルダ・ウェブサイトを使って質問に答えられ、GitHubスター数は${st_ja('sidekick', 'bare')}を超えています。`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekickはダウンロードしてインストールすればすぐ使えるMacアプリで、ターミナルやPythonのセットアップは不要です。AIモデルを自分のパソコンにダウンロードし、特定のフォルダ・ファイル・ウェブページを指定すればその内容について質問に答えてくれます。クラウドアカウントやサブスクリプションは不要ですが、後からクラウドAPIキーを任意で追加できます。',
          },
        ],
        items: [
          'Sidekick([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick))は無料・オープンソースのネイティブmacOSアプリで、クロスプラットフォームのElectronアプリではない',
          '開発者John Bean氏(GitHubハンドル johnbean393)が作成',
          'リポジトリのLICENSEファイルで確認済みのMITライセンス',
          'Apple Silicon(M系)Macが必須 — このレビューではIntel Mac、Windows、Linux版は見つからなかった',
          '内蔵のllama.cppエンジンでローカルモデルを実行し、カスタマイズ可能な「Experts」を通じて自分のファイル・フォルダ・ウェブサイトに対する検索拡張生成が可能',
          'OpenAI互換のAPI接続を通じて、OpenAI、Anthropic、Google AI Studio、DeepSeek、Groqなどのクラウドプロバイダーに任意で接続可能',
          `GitHub APIによると、このレビュー時点でGitHubスター数は${st_ja('sidekick', 'bare')}超`,
          '最新リリースは1.0.0-rc.18(2026年4月2日公開のプレリリース)。リポジトリの最後のコード変更は2026年5月24日で、2026年9月30日の更新はREADMEの修正のみです',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは[ローカルLLMソフトウェアディレクトリ](/ja/directory)にあるSidekickの項目を掘り下げたものです。他の数十のローカルAIツールとの比較概要はそちらを参照してください。本記事はSidekick自身のGitHubリポジトリ、README、セットアップガイドに基づいており、PromptQuorumによる実機ベンチマークではありません。',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'Sidekickとは何か?',
        content: '**Sidekickは、自分のMac上でローカルLLMを実行し、自分のファイル・フォルダ・ウェブサイトから関連情報を回答に取り込めるネイティブmacOSチャットアプリです。他のソフトウェアのインストールは一切不要です。** 自身の[GitHub上の説明](https://github.com/johnbean393/Sidekick)では、「Mac上のファイル・フォルダ・ウェブサイトの情報を使って応答できるローカルLLMとチャットできる」とされています。',
        items: [
          '製品タイプ:ブラウザアプリ、CLIツール、IDE拡張ではなく、ネイティブmacOSデスクトップアプリケーション',
          '開発者:John Bean氏、GitHubハンドル johnbean393',
          'リポジトリ:[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'ライセンス:リポジトリ自身のLICENSEファイルで確認済みのMIT',
          'プラットフォーム:プロジェクト自身のセットアップガイドによるとApple Silicon(M系)Mac専用 — このレビューではIntel Mac、Windows、Linux版は見つからなかった',
          `規模:GitHub APIによると、このレビュー時点でGitHubスター数${st_ja('sidekick', 'bare')}超`,
        ],
        note: '名称の注意点:このレビューは[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)、すなわちネイティブmacOSのローカルLLMチャットアプリを対象としています。「Sidekick」はよくあるプロジェクト名で、他の無関係なGitHubリポジトリも別のツールにこの名前を使っています。インストール前に、johnbean393/Sidekickであることを必ず確認してください。',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'Sidekickは実際に何をするか?',
        content: '**Sidekickは自分のMac上でローカルLLMを実行し、その上に検索拡張生成、ツール利用、その他いくつかの機能を重ね、すべてを1つのネイティブアプリに組み込んでいます。**',
        items: [
          '**ローカルファーストのチャット** — 内蔵のllama.cppエンジンでGGUFモデルを実行するため、ダウンロード済みモデルとのチャットはインターネット接続なしで使えます',
          '**「Experts」(検索拡張生成)** — ファイル、フォルダ、ウェブサイト、Apple Mailのメールを指定すると、検索して関連箇所をモデルに渡し、回答の下にクリックできる参照を表示します。リモートモデルを選んだ場合、その箇所は提供元に送られます',
          '**リモートモデル** — 自分のAPIキーで任意のOpenAI互換エンドポイントを利用できます:OpenAI、Anthropic、Google AI Studio、DeepSeek、Groq、Mistral、OpenRouterなど。ドキュメントはローカルのOllamaやLM Studioサーバーも挙げています',
          '**関数呼び出し** — Sidekick自身のドキュメントでは、モデルが計算や動作を実行するために関数を呼び出す、逐次的なツール実行が説明されている',
          '**Deep Research** — Sidekick自身のプロジェクト説明によると、1つのクエリのために50〜80のウェブページにわたる情報を統合できる、複数ステップのリサーチエージェント',
          '**メモリー** — プロジェクト自身の機能一覧によると、別々の会話の間でもユーザーに関する情報を保持する',
          '**Canvasエディタ** — チャット形式でコードを受け取るだけでなく、ウェブサイトやコードを作成・選択的に編集できる内蔵エディタ',
          '**画像生成** — 内蔵CoreMLモデルが画像の依頼を検出します。READMEによるとmacOS 15.2以降とApple Intelligenceが必要です',
          '**ウェブ検索** — 標準はDuckDuckGo、自分のキーがあればTavily。ウェブ検索を有効にすると入力内容が第三者に渡る可能性があるとドキュメントに記載されています',
          '**追加ツール** — ドキュメントにはDetector、Diagrammer、Inline Writing Assistant、Slide Studioも掲載されています',
        ],
        note: 'このレビューは、Sidekickの具体的な性能に関する主張(リサーチ統合の質、関数呼び出しの信頼性など)を実機ベンチマークで独自に検証していません。これらはプロジェクト自身が公表している機能です。特定の主張を信頼する前に、[SidekickのGitHubリポジトリ](https://github.com/johnbean393/Sidekick)で最新の機能一覧を直接確認してください。',
      },
      usageExamples: {
        id: 'usage-examples',
        title: '使用例:Sidekickの3つの活用方法',
        content: 'これらは、上記のSidekickの公表機能に基づく具体的なワークフローであり、仮定の使用例ではありません。',
        subsections: [
          {
            title: '接続なしでローカルモデルとチャットする',
            content: 'Sidekickをインストールしてモデルをダウンロードし(設定画面がMacに合う標準モデルを選べます)、チャットを始めます。ローカルモデルを使いウェブ検索をオフにすれば、入力は内蔵エンジンがMac上で処理するので、接続なしで作業できます。',
          },
          {
            title: 'ドキュメントフォルダに対する「Expert」を作成する',
            content: 'PDFやメモのフォルダからExpertを作り、内容について質問します。Sidekickは関連箇所を取り出し、クリックして原文を開ける参照を表示します。ローカルモデルなら、その箇所はMac上で処理されます。',
          },
          {
            title: '難しいタスク向けにクラウドAPIキーを追加する',
            content: 'Sidekickの設定で、自分のOpenAI、Anthropic、Google AI Studio、DeepSeek、またはGroqのAPIキーを追加します。これにより、ローカルモデルと同じアプリ内でクラウドモデルも使えるようになり、Sidekickを離れることなく、より負荷の高いタスク向けに大規模なクラウドモデルに切り替えられます。',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Sidekickのダウンロード',
        content: '**Sidekickは、Homebrewまたは直接ダウンロードで無料でインストールでき、ソースコードはGitHubで公開されています。**',
        columns: [
          'プラットフォーム',
          'ダウンロード',
        ],
        rows: [
          {
            'プラットフォーム': 'macOS(Apple Silicon) — Homebrew',
            'ダウンロード': '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            'プラットフォーム': 'macOS(Apple Silicon) — 直接ダウンロード',
            'ダウンロード': '[ディスクイメージ(Sidekick.1.0.0-rc.18.dmg、プレリリース)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [セットアップガイド](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            'プラットフォーム': 'GitHubリポジトリ(ソースコード、MIT)',
            'ダウンロード': '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            'プラットフォーム': '公式サイトとドキュメント',
            'ダウンロード': '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'プロジェクトのセットアップガイドによると、SidekickにはApple Silicon Mac、8GB以上のRAM、macOS 15.0以降が必要です。READMEが示すHomebrewのcaskはサードパーティのtap([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb))にあります。GitHubのリリースはすべてプレリリース扱いです。実行できるモデルの大きさはMacのメモリ次第です。',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'プラットフォーム・料金・ライセンス',
        columns: [
          '項目',
          'Sidekickの記載内容',
        ],
        rows: [
          {
            '項目': 'プラットフォーム',
            'Sidekickの記載内容': 'プロジェクト自身のセットアップガイドによると、Apple Silicon(M系)Mac専用のネイティブmacOSアプリ — Intel Mac、Windows、Linux版はなし。',
          },
          {
            '項目': '料金',
            'Sidekickの記載内容': '無料・オープンソース。クラウドプロバイダー接続は任意で、APIキーを追加した場合はそのプロバイダーに直接料金を支払う。Sidekick自体に有料プランはない。',
          },
          {
            '項目': 'ライセンス',
            'Sidekickの記載内容': 'リポジトリ自身のLICENSEファイルで確認済みのMITライセンス。',
          },
          {
            '項目': '要件',
            'Sidekickの記載内容': 'Apple Silicon Mac、RAM 8GB以上、macOS 15.0以降。画像生成にはmacOS 15.2とApple Intelligenceが必要です。',
          },
          {
            '項目': 'バージョンと更新',
            'Sidekickの記載内容': '1.0.0-rc.18(プレリリース、2026年4月2日)。最後のコード変更は2026年5月24日、README修正は2026年9月30日です。',
          },
        ],
        note: 'コンプライアンスや購入の判断でこの表を利用する前に、[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)で最新の要件とライセンスを直接確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'Sidekickはどんな人向けか?',
        content: 'Sidekickは、Apple Silicon搭載Macを使い、他のソフトウェアをインストールせずに自分のファイルに対してローカルモデルとネイティブにチャットしたい、ターミナル不要なMacユーザーに向いています。',
        subsections: [
          {
            title: 'こんな人はSidekickを使うべき',
            list: [
              'Apple Silicon Macを所有し、クロスプラットフォームのElectronアプリではなくネイティブアプリを求めている',
              'ファイル、フォルダ、ウェブサイトをクラウドサービスに先にアップロードせず、ローカルモデルとチャットしたい人',
              'ターミナルやPythonベースのセットアップよりも、Homebrewまたは直接ダウンロードによるワンステップのインストールを好む',
              'アプリを切り替えずに、後からクラウドプロバイダーのAPIキーを追加する選択肢が欲しい',
              '基本的なチャットに加えて、Canvasエディタ、関数呼び出し、複数ステップのリサーチエージェントなどの内蔵機能に関心がある',
            ],
          },
          {
            title: 'こんな人は他を検討すべき',
            list: [
              'Intel Mac、Windows、またはLinuxマシンを使っている — Sidekickにはいずれのビルドもない',
              'モバイルアプリが必要 — このレビューではSidekickのiOS版・Android版は見つからなかった',
              '独立系開発者のプロジェクトではなく、専任サポート体制を持つ企業が支えるツールを求めている',
              'チームアカウント、一元管理、SLAなどのエンタープライズ機能が必要',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Sidekickが向いていないケース',
        content: '**Apple Silicon以外を使っている場合や、モバイルアプリ・エンタープライズ級サポートが必要な場合、Sidekickは向いていません。**',
        items: [
          'Intel Mac、Windows、Linux向けではない — このレビューではApple Silicon macOS以外のプラットフォーム向けビルドは見つからなかった',
          'モバイルアプリではない — リポジトリにiOS版・Android版のドキュメントはない',
          'このレビューで確認できる企業による支援はない — ベンチャー資金を得た製品としてではなく、独立して保守されているコミュニティ支援プロジェクトとして扱うべき',
          'クラウドプロバイダーを追加すると固定コストのツールではなくなる — OpenAI、Anthropicなど他のAPIキーを接続すると、コストはSidekick自体とは別に、そのプロバイダー自身の料金体系に応じて変動する',
          'エンタープライズ展開向けには作られていない — チームアカウント、一元管理、SLA提供はこのレビューでは見つからなかった',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Sidekick評価時によくある誤解',
        content: 'Sidekickに関する混乱の多くは、同名の無関係なプロジェクトと混同すること、または対応していないハードウェアで動くと思い込むことから生じています。',
        subsections: [
          {
            title: '誤解1:Sidekickを同名の無関係なプロジェクトと混同する',
            content: '「Sidekick」はよくあるオープンソースのプロジェクト名です。インストール前に、他のいくつかの無関係な「sidekick」リポジトリではなく、[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)を見ていることを必ず確認してください。',
          },
          {
            title: '誤解2:すべての機能にクラウド接続が必要だと思い込む',
            content: 'チャットと「Experts」は内蔵のローカルエンジンで動作します。ウェブ検索、Deep Research、リモートモデルには接続が必要で、関係するサービスにデータが送られます。',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: '競合・代替ツール',
        content: '**ネイティブでローカルファーストなMacチャットアプリの中では、SidekickはEnchantedやBoltAIと最も直接的に比較でき、クロスプラットフォームの代替としてMsty、類似の検索拡張アプローチを持つドキュメント特化の競合としてKhojが挙げられます。**',
        columns: [
          'ツール',
          '主な特徴',
          'リンク',
        ],
        itemHeadings: true,
        rows: [
          {
            'ツール': 'Enchanted',
            '主な特徴': 'Ollama経由のローカルモデル向けオープンソース・ネイティブmacOS/iOSチャットクライアント',
            'リンク': '[Enchantedレビュー](/ja/power-local-llm/enchanted-review)',
          },
          {
            'ツール': 'BoltAI',
            '主な特徴': 'システム全体のショートカットと複数プロバイダー対応を備えたネイティブmacOS AIチャットアプリ',
            'リンク': '[BoltAIレビュー](/ja/power-local-llm/boltai-review)',
          },
          {
            'ツール': 'Msty',
            '主な特徴': '内蔵RAGを備えたクロスプラットフォーム(macOS/Windows/Linux)のローカル・クラウド両対応チャットクライアント',
            'リンク': '[Mstyレビュー](/ja/power-local-llm/msty-review)',
          },
          {
            'ツール': 'Khoj',
            '主な特徴': '個人ファイルに対する検索を備えた、セルフホスト型のドキュメント特化AIアシスタント',
            'リンク': '[Khojレビュー](/ja/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'これはローカルチャットアプリの網羅的なリストではありません。Sidekick自身のディレクトリ項目を含む、定期的に更新される完全なカタログは[ローカルLLMソフトウェアディレクトリ](/ja/directory)を参照してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Sidekickは無料ですか?',
            a: 'はい、Sidekick自体はMITライセンスの無料・オープンソースです。任意のクラウドプロバイダー(OpenAI、Anthropicなど)を接続すると、そのプロバイダーが直接請求する料金がかかりますが、Sidekickが追加で料金を上乗せすることはありません。',
          },
          {
            q: 'Sidekickのインストール方法は?',
            a: 'プロジェクト自身のドキュメントによると、Homebrewで`brew install --cask arcadi4/tap/sidekick-ai`を実行するか、SidekickのGitHubリポジトリからリンクされた直接ダウンロードを使用します。いずれもApple Silicon Macが必要です。',
          },
          {
            q: 'SidekickはIntel Mac、Windows、Linuxで動きますか?',
            a: 'いいえ。このレビューではIntel Mac、Windows、Linux版は見つかりませんでした。SidekickはApple Silicon(M系)Mac専用に構築されています。',
          },
          {
            q: 'Sidekickはオフラインで使えますか?',
            a: 'ダウンロード済みのローカルモデルを使うチャットとファイル検索は可能です。ウェブ検索、Deep Research、リモートモデル、モデルのダウンロードにはインターネット接続が必要です。',
          },
          {
            q: 'Sidekickはどのローカルモデルに対応していますか?',
            a: 'Sidekickは内蔵のllama.cppエンジンを通じてGGUFモデルを実行し、プロジェクト自身のドキュメントによるとQwenファミリーなど最新のモデルにも対応しています。テスト済みモデルの最新一覧はGitHubリポジトリを確認してください。',
          },
          {
            q: 'SidekickとChatGPTの違いは何ですか?',
            a: 'ChatGPTはホスト型サービスで、Sidekickは自分のコンピュータでモデルを実行できるMacアプリです。回答の質はMacで動かせるモデルに左右され、自分のAPIキーでリモートモデルを追加することもできます。',
          },
          {
            q: 'Sidekickは中国語に対応していますか?',
            a: 'ソースコードには画面の大部分について簡体字中国語(zh-Hans)の翻訳が含まれています。回答の言語は選んだモデルによります。',
          },
          {
            q: 'PromptQuorumはSidekickの機能に関する主張を独自に検証しましたか?',
            a: 'このレビューはSidekick自身のGitHubリポジトリ、README、セットアップガイドに基づいており、PromptQuorumによる実機ベンチマークではありません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick(GitHub)',
            description: `${st_ja('sidekick', 'bare')}を超えるスターを持つ、正式な、MITライセンスのソースコードリポジトリ。`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'Sidekick README',
            description: 'プロジェクト自身による機能・要件・インストール手順の説明。',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'SidekickのGitHubリリース',
            description: 'リリース履歴。1.0.0-rc.18は.dmgファイルで配布されています。',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Sidekickの導入ガイド',
            description: 'ハードウェアとmacOSの要件、インストール手順。',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Sidekickのウェブ検索ドキュメント',
            description: '検索プロバイダーと第三者への露出に関する注記。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Enchantedレビュー](/ja/power-local-llm/enchanted-review) — Ollama経由のローカルモデル向けオープンソース・ネイティブmacOS/iOSチャットクライアント。Sidekickとの直接比較に。',
          '[BoltAIレビュー](/ja/power-local-llm/boltai-review) — システム全体のショートカットを備えたネイティブmacOS AIチャットアプリ。ネイティブMacチャットアプリを比較検討する読者向け。',
          '[Khojレビュー](/ja/power-local-llm/khoj-ai-second-brain-review) — Sidekickの「Experts」と似た検索拡張アプローチを持つ、セルフホスト型のドキュメント特化AIアシスタント。',
          '[ローカルLLMソフトウェアディレクトリ2026](/ja/directory) — この記事が属するローカルAIツールの完全カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: '希望使用一款免费的原生应用程序,通过自己的文件、文件夹和网站与本地LLM对话的Mac用户',
    primaryTerm: 'Sidekick',
    title: 'Sidekick评测:一款免费的原生macOS本地AI聊天应用',
    seoTitle: 'Sidekick是什么?Mac本地AI应用评测与安装',
    intro: `Sidekick([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick))是一款免费、开源、原生的macOS应用程序,可与本地LLM对话,并能从您自己的文件、文件夹和网站中提取信息,无需安装其他任何软件。它基于[llama.cpp](https://github.com/ggml-org/llama.cpp)构建以实现本地推理,专为Apple Silicon Mac设计,GitHub星标数超过${st_zh('sidekick', 'bare')}。本评测介绍Sidekick实际能做什么、如何安装,以及适合哪些人使用。`,
    metaDescription: 'Sidekick是什么?一款免费开源的Mac本地AI应用,可基于你的文件和文件夹对话,界面支持简体中文。本文介绍安装方法、macOS要求与局限。',
    readTime: '阅读约10分钟',
    heroImage: '/images/sidekick-review-hero-zh.webp',
    targetKeywords: [
      'Sidekick 评测',
      'Sidekick macOS AI应用',
      'Sidekick vs Enchanted',
      'Mac本地LLM文件对话',
      '原生macOS本地AI应用',
      'sidekick是什么',
      'sidekick 中文',
    ],
    leadAnswerBlock: '**Sidekick是一款免费、开源、原生的macOS应用,让您可以与本地LLM对话,该模型能够使用您自己的文件、文件夹和网站中的信息作答,无需安装任何其他软件。** 由开发者John Bean(johnbean393)创建,采用MIT许可证发布,Sidekick通过内置的[llama.cpp](https://github.com/ggml-org/llama.cpp)引擎在Apple Silicon Mac上运行本地模型,同时也可以通过API连接OpenAI、Anthropic、Google AI Studio、DeepSeek和Groq等云端服务商。',
    quickAnswerTop: {
      zh: {
        question: 'Sidekick是什么,它的价格是多少?',
        answer: 'Sidekick是一款免费、开源的原生macOS应用(MIT许可证),通过内置的llama.cpp引擎运行本地LLM,并可通过检索增强生成技术使用您自己的文件、文件夹和网站中的信息回答问题。它需要一台Apple Silicon Mac,没有付费套餐——您可以选择性地添加自己的API密钥以使用OpenAI或Anthropic等云端服务商。',
        bullets: [
          '免费且开源(MIT许可证),无需账号或订阅',
          '仅支持Apple Silicon(M系列)Mac的原生macOS应用——没有Intel Mac、Windows或Linux版本',
          '通过内置的llama.cpp引擎实现本地推理,支持现代GGUF模型',
          '针对您自己的文件、文件夹和网站的检索增强生成功能("Experts"),索引在你的Mac上建立',
          '可选连接云端服务商:OpenAI、Anthropic、Google AI Studio、DeepSeek、Groq及其他兼容OpenAI的API',
          '需要Apple Silicon Mac、macOS 15或更高版本以及至少8 GB内存',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: 'tldr',
      },
      {
        label: 'Sidekick是什么?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'Sidekick实际能做什么?',
        anchor: 'what-sidekick-does',
      },
      {
        label: '使用示例',
        anchor: 'usage-examples',
      },
      {
        label: '下载Sidekick',
        anchor: 'download-links',
      },
      {
        label: '平台、价格与许可',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'Sidekick适合哪些人?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Sidekick不适合哪些场景',
        anchor: 'not-good-for',
      },
      {
        label: '评估Sidekick时的常见误区',
        anchor: 'common-mistakes',
      },
      {
        label: '竞品与替代方案',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点 — 2026年的Sidekick',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick是一款免费、开源(MIT)的原生macOS应用,专为Apple Silicon Mac设计,通过内置的llama.cpp引擎与本地LLM对话,并能使用您自己的文件、文件夹和网站中的信息回答问题,GitHub星标数超过${st_zh('sidekick', 'bare')}。`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick是一款下载、安装后即可运行的Mac应用,无需终端或Python环境配置。它会将AI模型下载到您自己的电脑上,让您指定特定的文件夹、文件或网页,使其能够回答相关问题——不需要云端账号或订阅,不过您也可以之后选择性地添加云端API密钥。',
          },
        ],
        items: [
          'Sidekick([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick))是一款免费、开源的原生macOS应用——不是跨平台的Electron应用',
          '由开发者John Bean(GitHub账号johnbean393)创建',
          '采用MIT许可证,已通过仓库自身的LICENSE文件确认',
          '需要一台Apple Silicon(M系列)Mac——本评测未发现Intel Mac、Windows或Linux版本',
          '通过内置的llama.cpp引擎运行本地模型,并可通过可自定义的"Experts"功能针对您自己的文件、文件夹和网站进行检索增强生成',
          '可选择通过兼容OpenAI的API连接方式接入云端服务商——OpenAI、Anthropic、Google AI Studio、DeepSeek、Groq',
          `截至本评测时,根据GitHub API,GitHub星标数超过${st_zh('sidekick', 'bare')}`,
          '最新版本为1.0.0-rc.18,是2026年4月2日发布的预发布版。仓库最后一次代码改动在2026年5月24日;2026年9月30日的更新仅修正了README',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测是[本地LLM软件目录](/zh/directory)中Sidekick条目的深度补充——该页面提供了Sidekick与数十款其他本地AI工具的快速对比。本评测基于Sidekick自身的GitHub仓库、README和安装指南,并非PromptQuorum的实测基准测试。',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'Sidekick是什么?',
        content: '**Sidekick是一款原生macOS聊天应用,可在您自己的Mac上运行本地LLM,并能将您自己的文件、文件夹和网站中的相关信息提取到回答中,无需安装任何其他软件。** 其[GitHub简介](https://github.com/johnbean393/Sidekick)称,它让用户能够"与本地LLM对话,该模型可以使用Mac上文件、文件夹和网站中的信息作答"。',
        items: [
          '产品类型:一款原生macOS桌面应用,不是浏览器应用、CLI工具或IDE扩展',
          '创建者:开发者John Bean,GitHub账号johnbean393',
          '仓库地址:[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          '许可证:MIT,已通过仓库自身的LICENSE文件确认',
          '平台:根据项目自身的安装指南,仅支持Apple Silicon(M系列)Mac——本评测未发现Intel Mac、Windows或Linux版本',
          `规模:截至本评测时,根据GitHub API,GitHub星标数超过${st_zh('sidekick', 'bare')}`,
        ],
        note: '名称澄清:本评测介绍的是[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick),即原生macOS本地LLM聊天应用。"Sidekick"是一个常见的项目名称,其他一些无关的GitHub仓库也使用这个名字来命名不同的工具。安装前请务必确认您访问的是johnbean393/Sidekick这个特定仓库。',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'Sidekick实际能做什么?',
        content: '**Sidekick在您的Mac上运行本地LLM,并在此基础上叠加了检索增强生成、工具调用等多项功能,全部内置于一款原生应用中。**',
        items: [
          '**本地优先对话** — 通过内置llama.cpp引擎运行GGUF模型,已下载的模型可在没有网络连接时对话',
          '**"Experts"(检索增强生成)** — 指定文件、文件夹、网站或Apple Mail邮件,Sidekick检索后把相关段落交给模型,并在回答下方给出可点击的引用。若选择远程模型,这些段落会发送给该服务商',
          '**远程模型** — 用自己的API密钥连接任何兼容OpenAI的端点:OpenAI、Anthropic、Google AI Studio、DeepSeek、Groq、Mistral、OpenRouter等。文档还列出本地Ollama和LM Studio服务器',
          '**函数调用** — 根据Sidekick自身文档,支持顺序工具执行,让模型可以在回答过程中调用函数来执行计算或操作',
          '**深度研究** — 一个多步骤研究代理,根据Sidekick自身的项目介绍,单次查询可综合多达50–80个网页的信息',
          '**记忆功能** — 根据项目自身的功能列表,可在不同对话之间保留有关用户的信息',
          '**画布编辑器** — 一个内置编辑器,用于创建和有选择性地编辑网站与代码,而不仅仅是在聊天中接收代码',
          '**图像生成** — 内置CoreML模型识别图像请求;README称需要macOS 15.2或更高版本以及Apple Intelligence',
          '**联网搜索** — 默认使用DuckDuckGo,也可用自己的密钥接入Tavily。文档提示,启用联网搜索时你的提问可能暴露给第三方',
          '**附加工具** — 文档还列出Detector、Diagrammer、Inline Writing Assistant和Slide Studio',
        ],
        note: '本评测未通过实测基准测试独立验证Sidekick的具体性能说法(研究综合质量、函数调用可靠性)——这些均为项目方自行发布的功能说明。在依赖具体说法之前,请直接查看[Sidekick的GitHub仓库](https://github.com/johnbean393/Sidekick)获取当前的功能列表。',
      },
      usageExamples: {
        id: 'usage-examples',
        title: '使用示例:三种使用Sidekick的方式',
        content: '以下是基于上述Sidekick已记录功能构建的具体工作流程——并非假设性的用例。',
        subsections: [
          {
            title: '无网络时与本地模型对话',
            content: '安装Sidekick,下载模型(设置界面可为你的Mac选择默认模型),即可开始对话。使用本地模型并关闭联网搜索时,提问由内置引擎在Mac上处理,因此无需联网。',
          },
          {
            title: '为一个文档文件夹创建"Expert"',
            content: '用一个文件夹(例如PDF或笔记)创建Expert,然后就其内容提问。Sidekick取出相关段落并显示可点击打开原文的引用。使用本地模型时,这些段落在你的Mac上处理。',
          },
          {
            title: '为更复杂的任务添加云端API密钥',
            content: '在Sidekick的设置中,添加您自己的OpenAI、Anthropic、Google AI Studio、DeepSeek或Groq API密钥。这样就能在同一款应用中同时使用云端模型和本地模型,让您无需离开Sidekick即可切换到更大的云端模型来处理更复杂的任务。',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: '下载Sidekick',
        content: '**Sidekick可通过Homebrew或直接下载免费安装,其源代码托管在GitHub上。**',
        columns: [
          '平台',
          '下载方式',
        ],
        rows: [
          {
            '平台': 'macOS(Apple Silicon)— Homebrew',
            '下载方式': '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            '平台': 'macOS(Apple Silicon)— 直接下载',
            '下载方式': '[磁盘映像(Sidekick.1.0.0-rc.18.dmg,预发布版)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [设置指南](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            '平台': 'GitHub仓库(源代码,MIT)',
            '下载方式': '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            '平台': '官方网站与文档',
            '下载方式': '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: '根据项目的设置指南,Sidekick需要Apple Silicon Mac、至少8 GB内存和macOS 15.0或更高版本。README给出的Homebrew cask位于第三方tap([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb))。GitHub上的所有版本都标记为预发布版。可运行的模型大小取决于Mac的内存。',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: '平台、价格与许可',
        columns: [
          '方面',
          'Sidekick的官方说明',
        ],
        rows: [
          {
            '方面': '平台',
            'Sidekick的官方说明': '根据项目自身的安装指南,仅为Apple Silicon(M系列)Mac提供的原生macOS应用——没有Intel Mac、Windows或Linux版本。',
          },
          {
            '方面': '费用',
            'Sidekick的官方说明': '免费且开源。云端服务商连接是可选的——如果您添加API密钥,费用直接向该服务商支付;Sidekick本身没有付费套餐。',
          },
          {
            '方面': '许可',
            'Sidekick的官方说明': 'MIT许可证,已通过仓库自身的LICENSE文件确认。',
          },
          {
            '方面': '系统要求',
            'Sidekick的官方说明': 'Apple Silicon Mac,内存8 GB以上,macOS 15.0或更高版本;图像生成需要macOS 15.2和Apple Intelligence。',
          },
          {
            '方面': '版本与更新',
            'Sidekick的官方说明': '1.0.0-rc.18(预发布版,2026年4月2日)。最后一次代码改动为2026年5月24日;README修正为2026年9月30日。',
          },
        ],
        note: '在依据本表做出合规或购买决策之前,请直接在[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)上核实当前的系统要求和许可信息。',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'Sidekick适合哪些人?',
        content: 'Sidekick适合使用Apple Silicon的Mac用户,他们希望以原生、无需终端的方式与本地模型对话并使用自己的文件,而不需要安装其他任何软件。',
        subsections: [
          {
            title: '适合您,如果您',
            list: [
              '拥有一台Apple Silicon Mac,并希望使用原生应用而不是跨平台的Electron应用',
              '希望用本地模型处理自己的文件、文件夹或网站,而不必先上传到云服务',
              '相比基于终端或Python的配置,更偏好一步式的Homebrew或直接下载安装',
              '希望之后可以选择添加云端服务商API密钥,而无需切换应用',
              '对内置的额外功能感兴趣,例如画布编辑器、函数调用或多步骤研究代理,而不只是基础聊天',
            ],
          },
          {
            title: '如果您符合以下情况,请考虑其他工具',
            list: [
              '使用Intel Mac、Windows或Linux设备——Sidekick没有任何一种系统的版本',
              '需要移动应用——本评测未发现Sidekick的iOS或Android版本',
              '希望由拥有专职支持团队的公司提供支持的工具,而不是独立开发者的项目',
              '需要团队账号、集中管理控制或SLA等企业级功能',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Sidekick不适合哪些场景',
        content: '**如果您不使用Apple Silicon,或需要移动应用与企业级支持,Sidekick并不适合。**',
        items: [
          '不支持Intel Mac、Windows或Linux——本评测未发现除Apple Silicon macOS以外任何平台的版本',
          '不是移动应用——仓库中没有记录iOS或Android版本',
          '本评测无法核实其背后有公司支持——请将Sidekick视为一个独立维护、由社区支持的项目,而不是有长期路线图保障的、有风险投资背景的产品',
          '如果您添加云端服务商,费用并非固定——连接OpenAI、Anthropic或其他API密钥意味着您的费用会随该服务商自身的定价变化,与Sidekick本身无关',
          '并非为企业部署设计——本评测未发现团队账号、集中管理或SLA服务',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '评估Sidekick时的常见误区',
        content: '关于Sidekick的大多数误解,都源于将其与同名的无关项目混淆,或错误地假设它支持某些它并不支持的硬件。',
        subsections: [
          {
            title: '误区一:将Sidekick与同名的无关项目混淆',
            content: '"Sidekick"是一个常见的开源项目名称。安装前请务必确认您查看的是[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)这一特定仓库,而不是其他若干个无关的"sidekick"仓库之一。',
          },
          {
            title: '误区二:假设所有功能都需要云端连接',
            content: '对话和"Experts"由内置本地引擎完成。联网搜索、Deep Research和远程模型需要网络,并会向相关服务发送数据。',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: '竞品与替代方案',
        content: '**在原生、本地优先的Mac聊天应用中,Sidekick与Enchanted和BoltAI最具可比性,此外Msty是一款跨平台的替代选择,Khoj则是采用类似检索增强方式的文档处理类竞品。**',
        columns: [
          '工具',
          '主要特点',
          '链接',
        ],
        itemHeadings: true,
        rows: [
          {
            '工具': 'Enchanted',
            '主要特点': '开源的原生macOS和iOS聊天客户端,通过Ollama使用本地模型',
            '链接': '[Enchanted评测](/zh/power-local-llm/enchanted-review)',
          },
          {
            '工具': 'BoltAI',
            '主要特点': '原生macOS AI聊天应用,支持系统级快捷键和多服务商接入',
            '链接': '[BoltAI评测](/zh/power-local-llm/boltai-review)',
          },
          {
            '工具': 'Msty',
            '主要特点': '跨平台(macOS/Windows/Linux)本地与云端聊天客户端,内置RAG功能',
            '链接': '[Msty评测](/zh/power-local-llm/msty-review)',
          },
          {
            '工具': 'Khoj',
            '主要特点': '自托管、文档处理型AI助手,可检索个人文件',
            '链接': '[Khoj评测](/zh/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: '这并非本地聊天应用的完整列表——请参阅[本地LLM软件目录](/zh/directory)获取完整的、定期更新的目录,其中也包含Sidekick自己的目录条目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Sidekick是免费的吗?',
            a: '是的,Sidekick本身采用MIT许可证,免费且开源。连接可选的云端服务商(OpenAI、Anthropic等)需要支付该服务商直接向您收取的费用;Sidekick不会额外加收费用。',
          },
          {
            q: '如何安装Sidekick?',
            a: '根据项目自身文档,可以通过Homebrew运行`brew install --cask arcadi4/tap/sidekick-ai`,或使用Sidekick GitHub仓库中提供的直接下载链接。两种方式均需要一台Apple Silicon Mac。',
          },
          {
            q: 'Sidekick可以在Intel Mac、Windows或Linux上运行吗?',
            a: '不可以。本评测未发现Intel Mac、Windows或Linux版本——Sidekick专为Apple Silicon(M系列)Mac构建。',
          },
          {
            q: 'Sidekick可以离线使用吗?',
            a: '使用已下载的本地模型时,对话和文件检索可以离线。联网搜索、Deep Research、远程模型和下载模型需要网络。',
          },
          {
            q: 'Sidekick支持哪些本地模型?',
            a: '根据项目自身文档,Sidekick通过内置的llama.cpp引擎运行GGUF模型,包括Qwen系列等现代模型家族。请查看GitHub仓库获取当前的已测试模型列表。',
          },
          {
            q: 'Sidekick和ChatGPT有什么区别?',
            a: 'ChatGPT是托管服务;Sidekick是可在自己电脑上运行模型的Mac应用。回答质量取决于你的Mac能运行的模型,也可以用自己的API密钥添加远程模型。',
          },
          {
            q: 'Sidekick支持中文吗?',
            a: '源代码包含覆盖大部分界面的简体中文(zh-Hans)本地化。模型能用哪些语言回答,取决于你选择的模型。',
          },
          {
            q: 'PromptQuorum是否独立测试过Sidekick的功能说法?',
            a: '本评测基于Sidekick自身的GitHub仓库、README和安装指南,而非PromptQuorum的实测基准测试。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick的GitHub仓库',
            description: `权威、正式的源代码仓库,采用MIT许可证,星标数超过${st_zh('sidekick', 'bare')}。`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'Sidekick README',
            description: '项目自身对其功能、系统要求和安装说明的描述。',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'GitHub上的Sidekick版本',
            description: '版本历史;1.0.0-rc.18以.dmg文件发布。',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Sidekick入门指南',
            description: '硬件与macOS要求以及安装步骤。',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Sidekick联网搜索文档',
            description: '搜索服务商及第三方暴露提示。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Enchanted评测](/zh/power-local-llm/enchanted-review) — 一款开源的原生macOS和iOS聊天客户端,通过Ollama使用本地模型,可与Sidekick直接对比。',
          '[BoltAI评测](/zh/power-local-llm/boltai-review) — 一款带有系统级快捷键的原生macOS AI聊天应用,适合正在比较原生Mac聊天应用的读者。',
          '[Khoj评测](/zh/power-local-llm/khoj-ai-second-brain-review) — 一款自托管、文档处理型AI助手,其检索增强方式与Sidekick的"Experts"功能类似。',
          '[本地LLM软件目录2026](/zh/directory) — 本文所属的完整本地AI工具目录。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: 'Propietarios de Mac que quieren una app nativa y gratuita para chatear con un LLM local usando sus propios archivos, carpetas y sitios web',
    primaryTerm: 'Sidekick',
    title: 'Sidekick Review: una app nativa y gratuita de chat con IA local para macOS',
    seoTitle: 'Sidekick: qué es y review de la IA local para Mac',
    intro: `Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) es una aplicación nativa para macOS, gratuita y de código abierto, que chatea con un LLM local y puede incorporar información de tus propios archivos, carpetas y sitios web, sin necesitar ningún otro software. Está construida sobre [llama.cpp](https://github.com/ggml-org/llama.cpp) para la inferencia local y está diseñada específicamente para Macs con Apple Silicon, con más de ${st_es('sidekick', 'bare')} estrellas en GitHub. Esta review cubre qué hace realmente Sidekick, cómo instalarlo y para quién es adecuada.`,
    metaDescription: 'Qué es Sidekick: una app de IA local para Mac, gratuita y de código abierto, que chatea con tus archivos. Instalación, requisitos de macOS y límites.',
    readTime: '10 min de lectura',
    heroImage: '/images/sidekick-review-hero-es.webp',
    targetKeywords: [
      'Sidekick review',
      'Sidekick app de IA para macOS',
      'Sidekick vs Enchanted',
      'chat con LLM local y archivos Mac',
      'app nativa de IA local para macOS',
      'que es sidekick',
      'sidekick mac',
    ],
    leadAnswerBlock: '**Sidekick es una app nativa para macOS, gratuita y de código abierto, que te permite chatear con un LLM local capaz de responder usando información de tus propios archivos, carpetas y sitios web, sin instalar ningún otro software.** Creada por el desarrollador John Bean (johnbean393) y publicada bajo licencia MIT, Sidekick ejecuta modelos locales en Macs con Apple Silicon a través de un motor [llama.cpp](https://github.com/ggml-org/llama.cpp) integrado, y también puede conectarse a proveedores en la nube como OpenAI, Anthropic, Google AI Studio, DeepSeek y Groq a través de sus APIs.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es Sidekick y cuánto cuesta?',
        answer: 'Sidekick es una app nativa para macOS, gratuita y de código abierto (licencia MIT), que ejecuta un LLM local mediante un motor llama.cpp integrado y puede responder preguntas usando tus propios archivos, carpetas y sitios web mediante generación aumentada por recuperación. Requiere un Mac con Apple Silicon y no tiene ningún nivel de pago — opcionalmente puedes añadir tu propia clave de API para proveedores en la nube como OpenAI o Anthropic.',
        bullets: [
          'Gratuita y de código abierto (licencia MIT), sin necesidad de cuenta ni suscripción',
          'App nativa para macOS solo en Macs con Apple Silicon (serie M) — sin versión para Intel Mac, Windows ni Linux',
          'Inferencia local integrada vía llama.cpp, con soporte para modelos GGUF modernos',
          'Generación aumentada por recuperación ("Experts") sobre tus propios archivos, carpetas y sitios web, indexados en tu Mac',
          'Conexiones opcionales a proveedores en la nube: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq y otras APIs compatibles con OpenAI',
          'Requiere un Mac con Apple Silicon, macOS 15 o posterior y al menos 8 GB de RAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'tldr',
      },
      {
        label: '¿Qué es Sidekick?',
        anchor: 'what-is-sidekick',
      },
      {
        label: '¿Qué hace realmente Sidekick?',
        anchor: 'what-sidekick-does',
      },
      {
        label: 'Ejemplos de uso',
        anchor: 'usage-examples',
      },
      {
        label: 'Descargar Sidekick',
        anchor: 'download-links',
      },
      {
        label: 'Plataforma, precios y licencia',
        anchor: 'platform-and-licensing',
      },
      {
        label: '¿Para quién es Sidekick?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Para qué no es buena Sidekick',
        anchor: 'not-good-for',
      },
      {
        label: 'Errores comunes al evaluar Sidekick',
        anchor: 'common-mistakes',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave — Sidekick en 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick es una app nativa para macOS, gratuita y de código abierto (MIT), para Macs con Apple Silicon, que chatea con un LLM local a través de un motor llama.cpp integrado y puede responder preguntas usando tus propios archivos, carpetas y sitios web, con más de ${st_es('sidekick', 'bare')} estrellas en GitHub.`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick es una app de Mac que descargas, instalas y ejecutas sin necesitar terminal ni configurar Python. Descarga un modelo de IA a tu propio equipo y te permite apuntarlo a carpetas, archivos o páginas web concretas para que pueda responder preguntas sobre ellos — sin cuenta en la nube ni suscripción, aunque más adelante puedes añadir opcionalmente una clave de API en la nube.',
          },
        ],
        items: [
          'Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) es una app nativa para macOS, gratuita y de código abierto — no una app multiplataforma basada en Electron',
          'Creada por el desarrollador John Bean (usuario de GitHub johnbean393)',
          'Con licencia MIT, confirmada vía el archivo LICENSE del repositorio',
          'Requiere un Mac con Apple Silicon (serie M) — esta review no encontró versión para Intel Mac, Windows ni Linux',
          'Ejecuta modelos locales a través de un motor llama.cpp integrado, con generación aumentada por recuperación sobre tus propios archivos, carpetas y sitios web mediante "Experts" personalizables',
          'Puede conectarse opcionalmente a proveedores en la nube — OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq — mediante conexiones de API compatibles con OpenAI',
          `Más de ${st_es('sidekick', 'bare')} estrellas en GitHub al momento de esta review, según la API de GitHub`,
          'Última versión: 1.0.0-rc.18, una versión preliminar publicada el 2 de abril de 2026. El último cambio de código del repositorio es del 24 de mayo de 2026; la actualización del 30 de septiembre de 2026 solo corrigió el README',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta review es el complemento en profundidad de la entrada de Sidekick en el [Directorio de software de LLM local](/es/directory) — consulta esa página para ver cómo se compara Sidekick de un vistazo con docenas de otras herramientas de IA local. Se basa en el propio repositorio de GitHub, README y guía de instalación de Sidekick, no en benchmarks prácticos realizados por PromptQuorum.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: '¿Qué es Sidekick?',
        content: '**Sidekick es una aplicación de chat nativa para macOS que ejecuta un LLM local en tu propio Mac y puede incorporar información relevante de tus propios archivos, carpetas y sitios web a sus respuestas, sin necesitar ningún otro software instalado.** Su propia [descripción en GitHub](https://github.com/johnbean393/Sidekick) afirma que permite a los usuarios "chat with a local LLM that can respond with information from files, folders and websites on your Mac" (chatear con un LLM local que puede responder con información de archivos, carpetas y sitios web de tu Mac).',
        items: [
          'Tipo de producto: una aplicación de escritorio nativa para macOS, no una app de navegador, herramienta CLI ni extensión de IDE',
          'Creador: el desarrollador John Bean, usuario de GitHub johnbean393',
          'Repositorio: [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'Licencia: MIT, confirmada vía el propio archivo LICENSE del repositorio',
          'Plataforma: solo Macs con Apple Silicon (serie M), según la propia guía de instalación del proyecto — esta review no encontró versión para Intel Mac, Windows ni Linux',
          `Escala: más de ${st_es('sidekick', 'bare')} estrellas en GitHub al momento de esta review, según la API de GitHub`,
        ],
        note: 'Desambiguación: esta review cubre [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick), la app de chat con LLM local nativa para macOS. "Sidekick" es un nombre de proyecto habitual; otros repositorios de GitHub no relacionados también lo usan para herramientas distintas. Verifica que estás en johnbean393/Sidekick específicamente antes de instalar.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: '¿Qué hace realmente Sidekick?',
        content: '**Sidekick ejecuta un LLM local en tu Mac y añade generación aumentada por recuperación, uso de herramientas y algunas funciones más, todo integrado en una única app nativa.**',
        items: [
          '**Chat local por defecto** — ejecuta modelos GGUF con un motor llama.cpp integrado, así que el chat con un modelo descargado funciona sin conexión a Internet',
          '**«Experts» (generación aumentada por recuperación)** — indica a Sidekick archivos, carpetas, sitios web o correos de Apple Mail; los rastrea y pasa al modelo los fragmentos relevantes, con referencias clicables bajo la respuesta. Si eliges un modelo remoto, esos fragmentos se envían a su proveedor',
          '**Modelos remotos** — cualquier endpoint compatible con OpenAI, con tu propia clave de API: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, Mistral, OpenRouter y otros. La documentación también cita servidores locales de Ollama y LM Studio',
          '**Llamadas a funciones** — la propia documentación de Sidekick describe la ejecución secuencial de herramientas, permitiendo que el modelo llame a funciones para realizar cálculos o acciones como parte de una respuesta',
          '**Deep Research** — un agente de investigación multipaso que, según la propia descripción del proyecto, puede sintetizar información de entre 50 y 80 páginas web para una sola consulta',
          '**Memoria** — retiene información sobre el usuario entre conversaciones distintas, según la propia lista de funciones del proyecto',
          '**Editor Canvas** — un editor integrado para crear y editar de forma selectiva sitios web y código, en lugar de recibir código solo en formato de chat',
          '**Generación de imágenes** — un modelo CoreML integrado detecta las peticiones de imagen; según el README requiere macOS 15.2 o posterior y Apple Intelligence',
          '**Búsqueda web** — DuckDuckGo por defecto, o Tavily con tu clave. La documentación advierte que tu consulta puede quedar expuesta a terceros con la búsqueda web activada',
          '**Herramientas adicionales** — la documentación también enumera Detector, Diagrammer, Inline Writing Assistant y Slide Studio',
        ],
        note: 'Esta review no verifica de forma independiente las afirmaciones específicas de rendimiento de Sidekick (calidad de la síntesis de investigación, fiabilidad de las llamadas a funciones) mediante benchmarking práctico — son funciones documentadas por el propio proyecto. Consulta directamente el [repositorio de GitHub de Sidekick](https://github.com/johnbean393/Sidekick) para la lista de funciones actual antes de confiar en una afirmación concreta.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Ejemplos de uso: tres formas de usar Sidekick',
        content: 'Estos son flujos de trabajo concretos construidos a partir de las funciones documentadas de Sidekick anteriores, no casos de uso hipotéticos.',
        subsections: [
          {
            title: 'Chatear con un modelo local sin conexión',
            content: 'Instala Sidekick, descarga un modelo (la pantalla de configuración puede elegir uno para tu Mac) y empieza a chatear. Con un modelo local y la búsqueda web desactivada, el motor integrado procesa las consultas en tu Mac, por lo que puedes trabajar sin conexión.',
          },
          {
            title: 'Crear un "Expert" sobre una carpeta de documentos',
            content: 'Crea un Expert sobre una carpeta, por ejemplo con PDF o notas, y pregunta por su contenido. Sidekick recupera los fragmentos relevantes y muestra referencias en las que puedes hacer clic. Con un modelo local, los fragmentos se procesan en tu Mac.',
          },
          {
            title: 'Añadir una clave de API en la nube para tareas más exigentes',
            content: 'En los ajustes de Sidekick, añade tu propia clave de API de OpenAI, Anthropic, Google AI Studio, DeepSeek o Groq. Esto hace disponible un modelo en la nube en la misma app junto a tu modelo local, de modo que puedes cambiar a un modelo en la nube más grande para una tarea más exigente sin salir de Sidekick.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Descargar Sidekick',
        content: '**Sidekick se instala gratis vía Homebrew o una descarga directa, y su código fuente está en GitHub.**',
        columns: [
          'Plataforma',
          'Descarga',
        ],
        rows: [
          {
            Plataforma: 'macOS (Apple Silicon) — Homebrew',
            Descarga: '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            Plataforma: 'macOS (Apple Silicon) — descarga directa',
            Descarga: '[Imagen de disco (Sidekick.1.0.0-rc.18.dmg, versión preliminar)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [guía de instalación](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            Plataforma: 'Repositorio de GitHub (código fuente, MIT)',
            Descarga: '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            Plataforma: 'Sitio oficial y documentación',
            Descarga: '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'Según la guía del proyecto, Sidekick necesita un Mac con Apple Silicon, al menos 8 GB de RAM y macOS 15.0 o posterior. El cask de Homebrew que cita el README está en un tap de terceros ([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb)). Todas las versiones de GitHub están marcadas como preliminares. El tamaño de modelo posible depende de la memoria de tu Mac.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plataforma, precios y licencia',
        columns: [
          'Aspecto',
          'Lo que indica Sidekick',
        ],
        rows: [
          {
            Aspecto: 'Plataforma',
            'Lo que indica Sidekick': 'Una app nativa para macOS solo en Macs con Apple Silicon (serie M), según la propia guía de instalación del proyecto — sin versión para Intel Mac, Windows ni Linux.',
          },
          {
            Aspecto: 'Costo',
            'Lo que indica Sidekick': 'Gratuita y de código abierto. Las conexiones a proveedores en la nube son opcionales — pagas directamente a ese proveedor si añades una clave de API; Sidekick en sí no tiene ningún nivel de pago.',
          },
          {
            Aspecto: 'Licencia',
            'Lo que indica Sidekick': 'Licencia MIT, confirmada vía el propio archivo LICENSE del repositorio.',
          },
          {
            Aspecto: 'Requisitos',
            'Lo que indica Sidekick': 'Mac con Apple Silicon, 8 GB de RAM o más, macOS 15.0 o posterior; la generación de imágenes requiere macOS 15.2 y Apple Intelligence.',
          },
          {
            Aspecto: 'Versión y actualizaciones',
            'Lo que indica Sidekick': '1.0.0-rc.18 (preliminar, 2 de abril de 2026). Último cambio de código el 24 de mayo de 2026; corrección del README el 30 de septiembre de 2026.',
          },
        ],
        note: 'Verifica los requisitos y la licencia vigentes directamente en [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) antes de basarte en esta tabla para una decisión de cumplimiento o de compra.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: '¿Para quién es Sidekick?',
        content: 'Sidekick es adecuada para propietarios de Mac con Apple Silicon que quieren una forma nativa, sin terminal, de chatear con un modelo local sobre sus propios archivos sin instalar ningún otro software.',
        subsections: [
          {
            title: 'Usa Sidekick si',
            list: [
              'tienes un Mac con Apple Silicon y quieres una app nativa en lugar de una app multiplataforma basada en Electron',
              'Quieres chatear con un modelo local sobre tus archivos, carpetas o sitios web sin subirlos antes a un servicio en la nube',
              'prefieres una instalación en un solo paso vía Homebrew o descarga directa, en lugar de una configuración basada en terminal o en Python',
              'quieres la opción de añadir más adelante una clave de API de un proveedor en la nube sin cambiar de app',
              'te interesan extras integrados como un editor canvas, llamadas a funciones o un agente de investigación multipaso junto al chat básico',
            ],
          },
          {
            title: 'Busca en otro lugar si',
            list: [
              'usas un Intel Mac, Windows o Linux — Sidekick no tiene versión para ninguno de ellos',
              'necesitas una app móvil — esta review no encontró versión para iOS ni Android de Sidekick',
              'quieres una herramienta respaldada por una empresa con personal de soporte dedicado, en lugar del proyecto de un desarrollador independiente',
              'necesitas funciones empresariales como cuentas de equipo, controles de administración centralizados o un SLA',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Para qué no es buena Sidekick',
        content: '**Sidekick no es adecuada si no tienes Apple Silicon, o si necesitas una app móvil o soporte de nivel empresarial.**',
        items: [
          'No es para Intel Mac, Windows ni Linux — esta review no encontró versión para ninguna plataforma distinta de macOS en Apple Silicon',
          'No es una app móvil — no hay versión para iOS ni Android documentada en el repositorio',
          'No está respaldada por una empresa que esta review pudiera verificar — trata a Sidekick como un proyecto mantenido de forma independiente y con apoyo de la comunidad, en lugar de un producto respaldado por inversión con una hoja de ruta garantizada a largo plazo',
          'No es una herramienta de costo fijo si añades proveedores en la nube — conectar OpenAI, Anthropic u otra clave de API significa que tus costos escalan según los precios de ese proveedor, por separado de Sidekick',
          'No está pensada para despliegue empresarial — esta review no encontró oferta de cuentas de equipo, administración centralizada ni SLA',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al evaluar Sidekick',
        content: 'La mayor parte de la confusión en torno a Sidekick proviene de confundirlo con proyectos homónimos no relacionados, o de asumir que admite hardware que no admite.',
        subsections: [
          {
            title: 'Error 1: confundir Sidekick con un proyecto no relacionado del mismo nombre',
            content: '"Sidekick" es un nombre de proyecto de código abierto habitual. Verifica que estás viendo específicamente [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) — no uno de varios otros repositorios "sidekick" no relacionados — antes de instalar.',
          },
          {
            title: 'Error 2: asumir que todas las funciones requieren conexión a la nube',
            content: 'El chat y los «Experts» funcionan con el motor local integrado. La búsqueda web, Deep Research y los modelos remotos necesitan conexión y envían datos a los servicios implicados.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Competidores y alternativas',
        content: '**Dentro de las apps de chat nativas y locales para Mac, Sidekick es más directamente comparable a Enchanted y BoltAI, además de Msty como alternativa multiplataforma y Khoj como competidor centrado en documentos con un enfoque de recuperación similar.**',
        columns: [
          'Herramienta',
          'Conocida por',
          'Enlace',
        ],
        itemHeadings: true,
        rows: [
          {
            Herramienta: 'Enchanted',
            'Conocida por': 'Cliente de chat nativo y de código abierto para macOS e iOS, para modelos locales vía Ollama',
            Enlace: '[Enchanted Review](/es/power-local-llm/enchanted-review)',
          },
          {
            Herramienta: 'BoltAI',
            'Conocida por': 'App de chat con IA nativa para macOS con atajos en todo el sistema y soporte para múltiples proveedores',
            Enlace: '[BoltAI Review](/es/power-local-llm/boltai-review)',
          },
          {
            Herramienta: 'Msty',
            'Conocida por': 'Cliente de chat local y en la nube multiplataforma (macOS/Windows/Linux) con RAG integrado',
            Enlace: '[Msty Review](/es/power-local-llm/msty-review)',
          },
          {
            Herramienta: 'Khoj',
            'Conocida por': 'Asistente de IA autoalojado centrado en documentos, con recuperación sobre archivos personales',
            Enlace: '[Khoj Review](/es/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'Esta no es una lista exhaustiva de apps de chat locales — consulta el [Directorio de software de LLM local](/es/directory) para el catálogo completo, actualizado regularmente, que incluye la propia entrada de Sidekick en el directorio.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Sidekick es gratuita?',
            a: 'Sí, Sidekick en sí es gratuita y de código abierto bajo licencia MIT. Conectar un proveedor en la nube opcional (OpenAI, Anthropic, etc.) cuesta lo que ese proveedor te cobre directamente; Sidekick no añade ninguna tarifa adicional.',
          },
          {
            q: '¿Cómo instalo Sidekick?',
            a: 'Según la propia documentación del proyecto, ejecuta `brew install --cask arcadi4/tap/sidekick-ai` vía Homebrew, o usa la descarga directa enlazada desde el repositorio de GitHub de Sidekick. Ambas opciones requieren un Mac con Apple Silicon.',
          },
          {
            q: '¿Sidekick funciona en Intel Mac, Windows o Linux?',
            a: 'No. Esta review no encontró versión para Intel Mac, Windows ni Linux — Sidekick está construida específicamente para Macs con Apple Silicon (serie M).',
          },
          {
            q: '¿Sidekick funciona sin conexión?',
            a: 'Sí para el chat y la consulta de archivos con un modelo local descargado. La búsqueda web, Deep Research, los modelos remotos y la descarga de modelos necesitan Internet.',
          },
          {
            q: '¿Qué modelos locales admite Sidekick?',
            a: 'Sidekick ejecuta modelos GGUF a través de su motor llama.cpp integrado, incluyendo familias de modelos modernas como Qwen, según la propia documentación del proyecto. Consulta el repositorio de GitHub para la lista actual de modelos probados.',
          },
          {
            q: '¿En qué se diferencia Sidekick de ChatGPT?',
            a: 'ChatGPT es un servicio alojado; Sidekick es una app de Mac que puede ejecutar un modelo en tu propio equipo. La calidad depende del modelo que tu Mac pueda mover, y puedes añadir un modelo remoto con tu clave de API.',
          },
          {
            q: '¿Sidekick está en chino?',
            a: 'El código fuente incluye una localización en chino simplificado (zh-Hans) para gran parte de la interfaz. Los idiomas de las respuestas dependen del modelo que elijas.',
          },
          {
            q: '¿PromptQuorum ha probado de forma independiente las afirmaciones de funciones de Sidekick?',
            a: 'Esta review se basa en el propio repositorio de GitHub, README y guía de instalación de Sidekick, en lugar de en benchmarking práctico realizado por PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick en GitHub',
            description: `El repositorio de código fuente canónico, con licencia MIT, con más de ${st_es('sidekick', 'bare')} estrellas.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'README de Sidekick',
            description: 'La propia descripción del proyecto sobre sus funciones, requisitos e instrucciones de instalación.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'Versiones de Sidekick en GitHub',
            description: 'Historial de versiones; la 1.0.0-rc.18 se distribuye como archivo .dmg.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Guía de inicio de Sidekick',
            description: 'Requisitos de hardware y macOS y pasos de instalación.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Documentación de búsqueda web de Sidekick',
            description: 'Proveedores de búsqueda y aviso sobre exposición a terceros.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Enchanted Review](/es/power-local-llm/enchanted-review) — un cliente de chat nativo y de código abierto para macOS e iOS, para modelos locales vía Ollama, para una comparación directa con Sidekick.',
          '[BoltAI Review](/es/power-local-llm/boltai-review) — una app de chat con IA nativa para macOS con atajos en todo el sistema, para lectores que evalúan apps de chat nativas para Mac.',
          '[Khoj Review](/es/power-local-llm/khoj-ai-second-brain-review) — un asistente de IA autoalojado y centrado en documentos, con un enfoque de recuperación similar al de los "Experts" de Sidekick.',
          '[Local LLM Software Directory 2026](/es/directory) — el catálogo completo de herramientas de IA local al que pertenece este artículo.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: 'Usuários de Mac que querem um app nativo e gratuito para conversar com um LLM local usando seus próprios arquivos, pastas e sites',
    primaryTerm: 'Sidekick',
    title: 'Sidekick Review: um app de IA local gratuito e nativo para macOS',
    seoTitle: 'Sidekick: o que é e review da IA local para o Mac',
    intro: `O Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) é um aplicativo nativo para macOS, gratuito e de código aberto, que conversa com um LLM local e pode buscar informações nos seus próprios arquivos, pastas e sites, sem exigir nenhum outro software. Ele é construído sobre o [llama.cpp](https://github.com/ggml-org/llama.cpp) para inferência local e é projetado especificamente para Macs com Apple Silicon, com mais de ${st_pt('sidekick', 'bare')} estrelas no GitHub. Esta review explica o que o Sidekick realmente faz, como instalá-lo e para quem ele é indicado.`,
    metaDescription: 'O que é o Sidekick: um app de IA local para Mac, gratuito e de código aberto, que conversa com seus arquivos. Instalação, requisitos do macOS e limites.',
    readTime: '10 min de leitura',
    heroImage: '/images/sidekick-review-hero-pt.webp',
    targetKeywords: [
      'Sidekick review',
      'Sidekick app de IA macOS',
      'Sidekick vs Enchanted',
      'chat com LLM local usando arquivos Mac',
      'app de IA local nativo para macOS',
      'sidekick o que é',
      'sidekick mac',
    ],
    leadAnswerBlock: '**O Sidekick é um app nativo para macOS, gratuito e de código aberto, que permite conversar com um LLM local capaz de responder usando informações dos seus próprios arquivos, pastas e sites, sem instalar nenhum outro software.** Criado pelo desenvolvedor John Bean (johnbean393) e distribuído sob a licença MIT, o Sidekick executa modelos locais em Macs com Apple Silicon por meio de um mecanismo [llama.cpp](https://github.com/ggml-org/llama.cpp) integrado, e também pode se conectar a provedores de nuvem como OpenAI, Anthropic, Google AI Studio, DeepSeek e Groq por meio de suas APIs.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o Sidekick e quanto ele custa?',
        answer: 'O Sidekick é um app nativo para macOS, gratuito e de código aberto (licença MIT), que roda um LLM local por meio de um mecanismo llama.cpp integrado e pode responder perguntas usando seus próprios arquivos, pastas e sites via geração aumentada por recuperação (RAG). Ele exige um Mac com Apple Silicon e não tem nenhum plano pago — você pode, opcionalmente, adicionar sua própria chave de API para provedores de nuvem como OpenAI ou Anthropic.',
        bullets: [
          'Gratuito e de código aberto (licença MIT), sem necessidade de conta ou assinatura',
          'App nativo para macOS, apenas para Macs com Apple Silicon (série M) — sem build para Intel Mac, Windows ou Linux',
          'Inferência local integrada via llama.cpp, com suporte a modelos GGUF modernos',
          'Geração aumentada por recuperação ("Experts") sobre seus próprios arquivos, pastas e sites, indexados no seu Mac',
          'Conexões opcionais com provedores de nuvem: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq e outras APIs compatíveis com OpenAI',
          'Exige um Mac com Apple Silicon, macOS 15 ou posterior e pelo menos 8 GB de RAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'tldr',
      },
      {
        label: 'O que é o Sidekick?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'O que o Sidekick realmente faz?',
        anchor: 'what-sidekick-does',
      },
      {
        label: 'Exemplos de uso',
        anchor: 'usage-examples',
      },
      {
        label: 'Baixar o Sidekick',
        anchor: 'download-links',
      },
      {
        label: 'Plataforma, preços e licenciamento',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'Para quem o Sidekick é indicado?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Para que o Sidekick não é indicado',
        anchor: 'not-good-for',
      },
      {
        label: 'Erros comuns ao avaliar o Sidekick',
        anchor: 'common-mistakes',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais — Sidekick em 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `O Sidekick é um app nativo para macOS, gratuito e de código aberto (MIT), para Macs com Apple Silicon, que conversa com um LLM local por meio de um mecanismo llama.cpp integrado e pode responder perguntas usando seus próprios arquivos, pastas e sites, com mais de ${st_pt('sidekick', 'bare')} estrelas no GitHub.`,
          },
          {
            type: 'plain-terms',
            text: 'O Sidekick é um app de Mac que você baixa, instala e executa sem precisar de terminal ou configuração em Python. Ele baixa um modelo de IA para o seu próprio computador e permite apontá-lo para pastas, arquivos ou páginas da web específicas, para que ele possa responder perguntas sobre elas — sem conta na nuvem ou assinatura necessária, embora você possa opcionalmente adicionar uma chave de API de nuvem depois.',
          },
        ],
        items: [
          'O Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) é um app nativo para macOS, gratuito e de código aberto — não um app Electron multiplataforma',
          'Criado pelo desenvolvedor John Bean (usuário johnbean393 no GitHub)',
          'Licenciado sob MIT, confirmado via o próprio arquivo LICENSE do repositório',
          'Exige um Mac com Apple Silicon (série M) — esta review não encontrou build para Intel Mac, Windows ou Linux',
          'Roda modelos locais por meio de um mecanismo llama.cpp integrado, com geração aumentada por recuperação sobre seus próprios arquivos, pastas e sites via "Experts" personalizáveis',
          'Pode opcionalmente se conectar a provedores de nuvem — OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq — por meio de conexões de API compatíveis com OpenAI',
          `Mais de ${st_pt('sidekick', 'bare')} estrelas no GitHub no momento desta review, segundo a API do GitHub`,
          'Versão mais recente: 1.0.0-rc.18, um pré-lançamento publicado em 2 de abril de 2026. A última mudança de código no repositório é de 24 de maio de 2026; a atualização de 30 de setembro de 2026 apenas corrigiu o README',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta review é o complemento aprofundado da entrada do Sidekick no [Diretório de software de LLM local](/pt/directory) — veja essa página para comparar o Sidekick rapidamente com dezenas de outras ferramentas de IA local. Ela se baseia no próprio repositório GitHub, README e guia de instalação do Sidekick, não em benchmarks práticos feitos pela PromptQuorum.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'O que é o Sidekick?',
        content: '**O Sidekick é um aplicativo de chat nativo para macOS que roda um LLM local no seu próprio Mac e pode trazer informações relevantes dos seus próprios arquivos, pastas e sites para dentro das respostas, sem exigir nenhum outro software instalado.** Sua própria [descrição no GitHub](https://github.com/johnbean393/Sidekick) afirma que ele permite aos usuários "chat with a local LLM that can respond with information from files, folders and websites on your Mac" (conversar com um LLM local que pode responder com informações de arquivos, pastas e sites no seu Mac).',
        items: [
          'Tipo de produto: um aplicativo de desktop nativo para macOS, não um app de navegador, ferramenta de linha de comando ou extensão de IDE',
          'Criador: o desenvolvedor John Bean, usuário johnbean393 no GitHub',
          'Repositório: [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'Licença: MIT, confirmada via o próprio arquivo LICENSE do repositório',
          'Plataforma: apenas Macs com Apple Silicon (série M), segundo o próprio guia de instalação do projeto — esta review não encontrou build para Intel Mac, Windows ou Linux',
          `Escala: mais de ${st_pt('sidekick', 'bare')} estrelas no GitHub no momento desta review, segundo a API do GitHub`,
        ],
        note: 'Desambiguação: esta review cobre [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick), o app nativo de chat com LLM local para macOS. "Sidekick" é um nome comum de projeto; outros repositórios não relacionados no GitHub também o usam para ferramentas diferentes. Verifique que você está no repositório johnbean393/Sidekick especificamente antes de instalar.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'O que o Sidekick realmente faz?',
        content: '**O Sidekick roda um LLM local no seu Mac e adiciona geração aumentada por recuperação, uso de ferramentas e alguns outros recursos por cima, tudo embutido em um único app nativo.**',
        items: [
          '**Chat local em primeiro lugar** — executa modelos GGUF com um motor llama.cpp integrado, então o chat com um modelo baixado funciona sem conexão com a internet',
          '**"Experts" (geração aumentada por recuperação)** — indique arquivos, pastas, sites ou e-mails do Apple Mail; o Sidekick pesquisa o material e passa os trechos relevantes ao modelo, com referências clicáveis abaixo da resposta. Com um modelo remoto, esses trechos são enviados ao provedor',
          '**Modelos remotos** — qualquer endpoint compatível com OpenAI, com sua própria chave de API: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, Mistral, OpenRouter e outros. A documentação também cita servidores locais do Ollama e do LM Studio',
          '**Chamada de funções** — a própria documentação do Sidekick descreve execução sequencial de ferramentas, permitindo que o modelo chame funções para realizar cálculos ou ações como parte de uma resposta',
          '**Deep Research** — um agente de pesquisa em múltiplas etapas que, segundo a própria descrição do projeto, consegue sintetizar informações de 50 a 80 páginas da web para uma única consulta',
          '**Memória** — retém informações sobre o usuário entre conversas separadas, segundo a própria lista de recursos do projeto',
          '**Editor Canvas** — um editor integrado para criar e editar seletivamente sites e código, em vez de apenas receber código no formato de chat',
          '**Geração de imagens** — um modelo CoreML integrado detecta pedidos de imagem; segundo o README, exige macOS 15.2 ou posterior e Apple Intelligence',
          '**Busca na web** — DuckDuckGo por padrão, ou Tavily com sua chave. A documentação avisa que seu pedido pode ficar exposto a terceiros com a busca ativada',
          '**Ferramentas extras** — a documentação também lista Detector, Diagrammer, Inline Writing Assistant e Slide Studio',
        ],
        note: 'Esta review não verifica de forma independente as alegações de desempenho específicas do Sidekick (qualidade da síntese de pesquisa, confiabilidade da chamada de funções) por meio de benchmark prático — esses são os próprios recursos documentados pelo projeto. Consulte diretamente o [repositório GitHub do Sidekick](https://github.com/johnbean393/Sidekick) para a lista de recursos atual antes de confiar em uma alegação específica.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemplos de uso: três formas de usar o Sidekick',
        content: 'Estes são fluxos de trabalho concretos construídos a partir dos recursos documentados do Sidekick acima — não casos de uso hipotéticos.',
        subsections: [
          {
            title: 'Conversar com um modelo local sem conexão',
            content: 'Instale o Sidekick, baixe um modelo (a tela de configuração pode escolher um para o seu Mac) e comece a conversar. Com um modelo local e a busca na web desligada, o motor integrado processa os pedidos no seu Mac, então dá para trabalhar sem conexão.',
          },
          {
            title: 'Criar um "Expert" sobre uma pasta de documentos',
            content: 'Crie um Expert sobre uma pasta, por exemplo com PDFs ou anotações, e pergunte sobre o conteúdo. O Sidekick recupera os trechos relevantes e mostra referências que você pode clicar para abrir a fonte. Com um modelo local, os trechos são processados no seu Mac.',
          },
          {
            title: 'Adicionar uma chave de API de nuvem para tarefas mais difíceis',
            content: 'Nas configurações do Sidekick, adicione sua própria chave de API da OpenAI, Anthropic, Google AI Studio, DeepSeek ou Groq. Isso disponibiliza um modelo de nuvem no mesmo app, junto com o modelo local, para que você possa trocar para um modelo de nuvem maior em uma tarefa mais exigente sem sair do Sidekick.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Baixar o Sidekick',
        content: '**O Sidekick se instala gratuitamente via Homebrew ou download direto, e seu código-fonte está no GitHub.**',
        columns: [
          'Plataforma',
          'Download',
        ],
        rows: [
          {
            Plataforma: 'macOS (Apple Silicon) — Homebrew',
            Download: '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            Plataforma: 'macOS (Apple Silicon) — download direto',
            Download: '[Imagem de disco (Sidekick.1.0.0-rc.18.dmg, pré-lançamento)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [guia de configuração](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            Plataforma: 'Repositório GitHub (código-fonte, MIT)',
            Download: '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            Plataforma: 'Site oficial e documentação',
            Download: '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'Segundo o guia do projeto, o Sidekick precisa de um Mac com Apple Silicon, pelo menos 8 GB de RAM e macOS 15.0 ou posterior. O cask do Homebrew citado no README fica em um tap de terceiros ([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb)). Todas as versões no GitHub estão marcadas como pré-lançamento. O tamanho de modelo possível depende da memória do seu Mac.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plataforma, preços e licenciamento',
        columns: [
          'Aspecto',
          'O que o Sidekick afirma',
        ],
        rows: [
          {
            Aspecto: 'Plataforma',
            'O que o Sidekick afirma': 'Um app nativo para macOS, apenas para Macs com Apple Silicon (série M), segundo o próprio guia de instalação do projeto — sem build para Intel Mac, Windows ou Linux.',
          },
          {
            Aspecto: 'Custo',
            'O que o Sidekick afirma': 'Gratuito e de código aberto. As conexões com provedores de nuvem são opcionais — você paga diretamente a esse provedor caso adicione uma chave de API; o próprio Sidekick não tem plano pago.',
          },
          {
            Aspecto: 'Licenciamento',
            'O que o Sidekick afirma': 'Licença MIT, confirmada via o próprio arquivo LICENSE do repositório.',
          },
          {
            Aspecto: 'Requisitos',
            'O que o Sidekick afirma': 'Mac com Apple Silicon, 8 GB de RAM ou mais, macOS 15.0 ou posterior; a geração de imagens exige macOS 15.2 e Apple Intelligence.',
          },
          {
            Aspecto: 'Versão e atualizações',
            'O que o Sidekick afirma': '1.0.0-rc.18 (pré-lançamento, 2 de abril de 2026). Última mudança de código em 24 de maio de 2026; correção do README em 30 de setembro de 2026.',
          },
        ],
        note: 'Verifique os requisitos e o licenciamento atuais diretamente em [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) antes de se basear nesta tabela para uma decisão de conformidade ou de compra.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'Para quem o Sidekick é indicado?',
        content: 'O Sidekick é indicado para usuários de Mac com Apple Silicon que querem uma forma nativa, sem terminal, de conversar com um modelo local usando seus próprios arquivos, sem instalar nenhum outro software.',
        subsections: [
          {
            title: 'Use o Sidekick se você',
            list: [
              'tem um Mac com Apple Silicon e quer um app nativo em vez de um app Electron multiplataforma',
              'Quer conversar com um modelo local sobre seus arquivos, pastas ou sites sem antes enviá-los a um serviço em nuvem',
              'prefere uma instalação em uma etapa via Homebrew ou download direto, em vez de uma configuração baseada em terminal ou Python',
              'quer a opção de adicionar depois uma chave de API de provedor de nuvem sem trocar de app',
              'tem interesse em extras integrados como um editor canvas, chamada de funções ou um agente de pesquisa em múltiplas etapas, além do chat básico',
            ],
          },
          {
            title: 'Procure outra opção se você',
            list: [
              'usa um Intel Mac, Windows ou Linux — o Sidekick não tem build para nenhum deles',
              'precisa de um app mobile — esta review não encontrou versão para iOS ou Android do Sidekick',
              'quer uma ferramenta apoiada por uma empresa com equipe de suporte dedicada, em vez de um projeto de um desenvolvedor independente',
              'precisa de recursos empresariais como contas de equipe, controles administrativos centralizados ou um SLA',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Para que o Sidekick não é indicado',
        content: '**O Sidekick não é indicado se você não usa Apple Silicon, ou se precisa de um app mobile ou suporte de nível empresarial.**',
        items: [
          'Não é para Intel Mac, Windows ou Linux — esta review não encontrou build para nenhuma plataforma além do macOS com Apple Silicon',
          'Não é um app mobile — não há versão para iOS ou Android documentada no repositório',
          'Não tem uma empresa por trás que esta review pudesse verificar — trate o Sidekick como um projeto mantido de forma independente e apoiado pela comunidade, não como um produto financiado com roteiro de longo prazo garantido',
          'Não tem custo fixo se você adicionar provedores de nuvem — conectar uma chave de API da OpenAI, Anthropic ou outra faz seus custos escalarem conforme a própria tabela de preços desse provedor, separadamente do Sidekick',
          'Não foi construído para implantação empresarial — esta review não encontrou oferta de conta de equipe, administração centralizada ou SLA',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao avaliar o Sidekick',
        content: 'A maior parte da confusão em torno do Sidekick vem de confundi-lo com projetos não relacionados de mesmo nome, ou de assumir que ele suporta um hardware que na verdade não suporta.',
        subsections: [
          {
            title: 'Erro 1: confundir o Sidekick com um projeto não relacionado de mesmo nome',
            content: '"Sidekick" é um nome comum de projeto de código aberto. Verifique que você está olhando especificamente para [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) — e não um dos vários outros repositórios "sidekick" não relacionados — antes de instalar.',
          },
          {
            title: 'Erro 2: assumir que todos os recursos exigem uma conexão com a nuvem',
            content: 'O chat e os "Experts" funcionam com o motor local integrado. Busca na web, Deep Research e modelos remotos precisam de conexão e enviam dados aos serviços envolvidos.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Concorrentes e alternativas',
        content: '**Entre os apps de chat nativos e local-first para Mac, o Sidekick é mais diretamente comparável ao Enchanted e ao BoltAI, além do Msty como alternativa multiplataforma e do Khoj como concorrente focado em documentos com uma abordagem de recuperação semelhante.**',
        columns: [
          'Ferramenta',
          'Mais conhecida por',
          'Link',
        ],
        itemHeadings: true,
        rows: [
          {
            Ferramenta: 'Enchanted',
            'Mais conhecida por': 'Cliente de chat nativo de código aberto para macOS e iOS, para modelos locais via Ollama',
            Link: '[Enchanted Review](/pt/power-local-llm/enchanted-review)',
          },
          {
            Ferramenta: 'BoltAI',
            'Mais conhecida por': 'App de chat de IA nativo para macOS com atalhos em todo o sistema e suporte a múltiplos provedores',
            Link: '[BoltAI Review](/pt/power-local-llm/boltai-review)',
          },
          {
            Ferramenta: 'Msty',
            'Mais conhecida por': 'Cliente de chat local e em nuvem multiplataforma (macOS/Windows/Linux) com RAG integrado',
            Link: '[Msty Review](/pt/power-local-llm/msty-review)',
          },
          {
            Ferramenta: 'Khoj',
            'Mais conhecida por': 'Assistente de IA autohospedado e focado em documentos, com recuperação sobre arquivos pessoais',
            Link: '[Khoj Review](/pt/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'Esta não é uma lista exaustiva de apps de chat local — veja o [Diretório de software de LLM local](/pt/directory) para o catálogo completo, atualizado regularmente, incluindo a própria entrada do Sidekick no diretório.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Sidekick é gratuito?',
            a: 'Sim, o próprio Sidekick é gratuito e de código aberto sob a licença MIT. Conectar um provedor de nuvem opcional (OpenAI, Anthropic, etc.) custa o que esse provedor cobrar diretamente de você; o Sidekick não adiciona nenhuma taxa por cima.',
          },
          {
            q: 'Como instalo o Sidekick?',
            a: 'Segundo a própria documentação do projeto, execute `brew install --cask arcadi4/tap/sidekick-ai` via Homebrew, ou use o download direto vinculado ao repositório GitHub do Sidekick. Ambos exigem um Mac com Apple Silicon.',
          },
          {
            q: 'O Sidekick funciona em Intel Mac, Windows ou Linux?',
            a: 'Não. Esta review não encontrou build para Intel Mac, Windows ou Linux — o Sidekick é construído especificamente para Macs com Apple Silicon (série M).',
          },
          {
            q: 'O Sidekick funciona offline?',
            a: 'Sim, para chat e consulta a arquivos com um modelo local baixado. Busca na web, Deep Research, modelos remotos e o download de modelos precisam de internet.',
          },
          {
            q: 'Quais modelos locais o Sidekick suporta?',
            a: 'O Sidekick roda modelos GGUF por meio do seu mecanismo llama.cpp integrado, incluindo famílias de modelos modernas como a Qwen, segundo a própria documentação do projeto. Consulte o repositório GitHub para a lista atual de modelos testados.',
          },
          {
            q: 'Qual é a diferença entre o Sidekick e o ChatGPT?',
            a: 'O ChatGPT é um serviço hospedado; o Sidekick é um app de Mac que pode executar um modelo no seu próprio computador. A qualidade depende do modelo que seu Mac aguenta, e você pode adicionar um modelo remoto com sua chave de API.',
          },
          {
            q: 'O Sidekick está disponível em chinês?',
            a: 'O código-fonte traz uma localização em chinês simplificado (zh-Hans) para boa parte da interface. Os idiomas das respostas dependem do modelo escolhido.',
          },
          {
            q: 'A PromptQuorum testou de forma independente as alegações de recursos do Sidekick?',
            a: 'Esta review se baseia no próprio repositório GitHub, README e guia de instalação do Sidekick, em vez de em um benchmark prático feito pela PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick no GitHub',
            description: `O repositório de código-fonte canônico, licenciado sob MIT, com mais de ${st_pt('sidekick', 'bare')} estrelas.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'README do Sidekick',
            description: 'A própria descrição do projeto sobre seus recursos, requisitos e instruções de instalação.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'Versões do Sidekick no GitHub',
            description: 'Histórico de versões; a 1.0.0-rc.18 é distribuída como arquivo .dmg.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Guia de primeiros passos do Sidekick',
            description: 'Requisitos de hardware e macOS e passos de instalação.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Documentação de busca na web do Sidekick',
            description: 'Provedores de busca e aviso sobre exposição a terceiros.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Enchanted Review](/pt/power-local-llm/enchanted-review) — um cliente de chat nativo de código aberto para macOS e iOS, para modelos locais via Ollama, para comparação direta com o Sidekick.',
          '[BoltAI Review](/pt/power-local-llm/boltai-review) — um app de chat de IA nativo para macOS com atalhos em todo o sistema, para leitores que avaliam apps de chat nativos para Mac.',
          '[Khoj Review](/pt/power-local-llm/khoj-ai-second-brain-review) — um assistente de IA autohospedado e focado em documentos, com uma abordagem de recuperação semelhante aos "Experts" do Sidekick.',
          '[Local LLM Software Directory 2026](/pt/directory) — o catálogo completo de ferramentas de IA local ao qual este artigo pertence.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: 'مستخدمو Mac الذين يريدون تطبيقًا مجانيًا وأصليًا للمحادثة مع نموذج لغوي محلي اعتمادًا على ملفاتهم ومجلداتهم ومواقعهم الخاصة',
    primaryTerm: 'Sidekick',
    title: 'مراجعة Sidekick: تطبيق مجاني وأصلي للذكاء الاصطناعي المحلي على macOS',
    seoTitle: 'مراجعة Sidekick: تطبيق ذكاء اصطناعي محلي لـ Mac',
    intro: `Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) هو تطبيق macOS أصلي، مجاني ومفتوح المصدر، يتحاور مع نموذج لغوي محلي ويمكنه سحب معلومات من ملفاتك ومجلداتك ومواقعك الخاصة، دون الحاجة إلى أي برنامج آخر. بُني على [llama.cpp](https://github.com/ggml-org/llama.cpp) للاستدلال المحلي وصُمم خصيصًا لأجهزة Mac ذات شريحة Apple Silicon، وقد تجاوز ${st_ar('sidekick', 'bare')} نجمة على GitHub. تتناول هذه المراجعة ما يفعله Sidekick فعليًا، وكيفية تثبيته، ولمن يناسب.`,
    metaDescription: 'Sidekick تطبيق ذكاء اصطناعي محلي لأجهزة Mac، مجاني ومفتوح المصدر، يحاور ملفاتك ومجلداتك. طريقة التثبيت ومتطلبات macOS والقيود.',
    readTime: '10 دقائق للقراءة',
    heroImage: '/images/sidekick-review-hero-ar.webp',
    targetKeywords: [
      'مراجعة Sidekick',
      'تطبيق Sidekick للذكاء الاصطناعي على macOS',
      'Sidekick مقابل Enchanted',
      'محادثة نموذج لغوي محلي مع الملفات على Mac',
      'تطبيق ذكاء اصطناعي محلي أصلي لـ macOS',
      'sidekick mac',
      'ذكاء اصطناعي محلي على Mac',
    ],
    leadAnswerBlock: '**Sidekick تطبيق macOS أصلي، مجاني ومفتوح المصدر، يتيح لك التحاور مع نموذج لغوي محلي يمكنه الرد باستخدام معلومات من ملفاتك ومجلداتك ومواقعك الخاصة، دون تثبيت أي برنامج آخر.** طوّره المطور John Bean (johnbean393) وصدر بموجب ترخيص MIT، ويشغّل Sidekick النماذج المحلية على أجهزة Mac ذات شريحة Apple Silicon من خلال محرك [llama.cpp](https://github.com/ggml-org/llama.cpp) مدمج، ويمكنه أيضًا الاتصال بمزودي خدمات سحابية مثل OpenAI وAnthropic وGoogle AI Studio وDeepSeek وGroq عبر واجهات برمجة تطبيقاتهم.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو Sidekick وكم يكلف؟',
        answer: 'Sidekick تطبيق macOS أصلي، مجاني ومفتوح المصدر (ترخيص MIT)، يشغّل نموذجًا لغويًا محليًا عبر محرك llama.cpp مدمج ويمكنه الإجابة عن الأسئلة باستخدام ملفاتك ومجلداتك ومواقعك الخاصة عبر التوليد المعزَّز بالاسترجاع (retrieval-augmented generation). يتطلب جهاز Mac بشريحة Apple Silicon، ولا توجد به باقة مدفوعة — يمكنك اختياريًا إضافة مفتاح واجهة برمجة تطبيقات خاص بك لمزودي خدمات سحابية مثل OpenAI أو Anthropic.',
        bullets: [
          'مجاني ومفتوح المصدر (ترخيص MIT)، دون الحاجة إلى حساب أو اشتراك',
          'تطبيق macOS أصلي لأجهزة Apple Silicon (سلسلة M) فقط — لا يوجد إصدار لأجهزة Mac بمعالج Intel، ولا لـ Windows، ولا لـ Linux',
          'استدلال محلي مدمج عبر llama.cpp، مع دعم نماذج GGUF الحديثة',
          'توليد معزَّز بالاسترجاع ("الخبراء" — Experts) اعتمادًا على ملفاتك ومجلداتك ومواقعك الخاصة، مع فهرسة على جهازك',
          'اتصالات اختيارية بمزودي خدمات سحابية: OpenAI وAnthropic وGoogle AI Studio وDeepSeek وGroq وواجهات برمجة تطبيقات أخرى متوافقة مع OpenAI',
          'يتطلب جهاز Mac بشريحة Apple Silicon ونظام macOS 15 أو أحدث وذاكرة 8 GB على الأقل',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'tldr',
      },
      {
        label: 'ما هو Sidekick؟',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'ماذا يفعل Sidekick فعليًا؟',
        anchor: 'what-sidekick-does',
      },
      {
        label: 'أمثلة على الاستخدام',
        anchor: 'usage-examples',
      },
      {
        label: 'تنزيل Sidekick',
        anchor: 'download-links',
      },
      {
        label: 'المنصة والتسعير والترخيص',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'لمن يناسب Sidekick؟',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'ما لا يصلح له Sidekick',
        anchor: 'not-good-for',
      },
      {
        label: 'الأخطاء الشائعة عند تقييم Sidekick',
        anchor: 'common-mistakes',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'competitors',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية — Sidekick في 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick تطبيق macOS أصلي، مجاني ومفتوح المصدر (MIT)، لأجهزة Apple Silicon، يتحاور مع نموذج لغوي محلي عبر محرك llama.cpp مدمج ويمكنه الإجابة عن الأسئلة باستخدام ملفاتك ومجلداتك ومواقعك الخاصة، وقد تجاوز ${st_ar('sidekick', 'bare')} نجمة على GitHub.`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick تطبيق Mac تُنزّله وتثبّته وتشغّله دون طرفية (terminal) أو إعداد Python. يُنزّل نموذج ذكاء اصطناعي إلى جهازك الخاص ويتيح لك توجيهه نحو مجلدات أو ملفات أو صفحات ويب محددة ليتمكن من الإجابة عن أسئلة حولها — دون حساب سحابي أو اشتراك، رغم أنه يمكنك اختياريًا إضافة مفتاح واجهة برمجة تطبيقات سحابية لاحقًا.',
          },
        ],
        items: [
          'Sidekick ([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)) تطبيق macOS أصلي، مجاني ومفتوح المصدر — وليس تطبيق Electron متعدد المنصات',
          'أنشأه المطور John Bean (اسم مستخدمه على GitHub هو johnbean393)',
          'مرخّص بموجب MIT، مؤكد عبر ملف LICENSE الخاص بالمستودع',
          'يتطلب جهاز Mac بشريحة Apple Silicon (سلسلة M) — لم تجد هذه المراجعة أي إصدار لأجهزة Mac بمعالج Intel، ولا لـ Windows، ولا لـ Linux',
          'يشغّل النماذج المحلية عبر محرك llama.cpp مدمج، مع توليد معزَّز بالاسترجاع اعتمادًا على ملفاتك ومجلداتك ومواقعك الخاصة من خلال ميزة "الخبراء" (Experts) القابلة للتخصيص',
          'يمكنه اختياريًا الاتصال بمزودي خدمات سحابية — OpenAI وAnthropic وGoogle AI Studio وDeepSeek وGroq — عبر اتصالات واجهة برمجة تطبيقات متوافقة مع OpenAI',
          `أكثر من ${st_ar('sidekick', 'bare')} نجمة على GitHub وقت إعداد هذه المراجعة، بحسب واجهة برمجة تطبيقات GitHub`,
          'أحدث إصدار: 1.0.0-rc.18، وهو إصدار تمهيدي نُشر في 2 أبريل 2026. آخر تغيير في الشيفرة بالمستودع بتاريخ 24 مايو 2026، أما تحديث 30 سبتمبر 2026 فقد صحّح ملف README فقط',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه المراجعة هي المرافق المعمّق لمدخل Sidekick في [دليل برامج LLM المحلية](/ar/directory) — راجع تلك الصفحة لمقارنة سريعة بين Sidekick وعشرات أدوات الذكاء الاصطناعي المحلية الأخرى. تستند إلى مستودع Sidekick الخاص على GitHub وملف README ودليل الإعداد، وليس إلى اختبارات أداء عملية أجرتها PromptQuorum.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'ما هو Sidekick؟',
        content: '**Sidekick تطبيق محادثة macOS أصلي يشغّل نموذجًا لغويًا محليًا على جهاز Mac الخاص بك ويمكنه سحب معلومات ذات صلة من ملفاتك ومجلداتك ومواقعك الخاصة ضمن إجاباته، دون الحاجة إلى تثبيت أي برنامج آخر.** ينص [وصف GitHub](https://github.com/johnbean393/Sidekick) الخاص به على أنه يتيح للمستخدمين "chat with a local LLM that can respond with information from files, folders and websites on your Mac".',
        items: [
          'نوع المنتج: تطبيق سطح مكتب أصلي لنظام macOS — وليس تطبيق متصفح، ولا أداة سطر أوامر، ولا امتداد بيئة تطوير متكاملة',
          'المُنشئ: المطور John Bean، اسم مستخدمه على GitHub هو johnbean393',
          'المستودع: [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          'الترخيص: MIT، مؤكد عبر ملف LICENSE الخاص بالمستودع نفسه',
          'المنصة: أجهزة Mac ذات شريحة Apple Silicon (سلسلة M) فقط، بحسب دليل إعداد المشروع نفسه — لم تجد هذه المراجعة أي إصدار لأجهزة Mac بمعالج Intel، ولا لـ Windows، ولا لـ Linux',
          `الحجم: أكثر من ${st_ar('sidekick', 'bare')} نجمة على GitHub وقت إعداد هذه المراجعة، بحسب واجهة برمجة تطبيقات GitHub`,
        ],
        note: 'توضيح: تتناول هذه المراجعة [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)، تطبيق المحادثة الأصلي مع النموذج اللغوي المحلي على macOS. "Sidekick" اسم مشروع شائع؛ إذ تستخدمه مستودعات GitHub أخرى غير مرتبطة لأدوات مختلفة. تأكد من أنك تصل إلى johnbean393/Sidekick تحديدًا قبل التثبيت.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'ماذا يفعل Sidekick فعليًا؟',
        content: '**يشغّل Sidekick نموذجًا لغويًا محليًا على جهاز Mac الخاص بك ويضيف عليه طبقات من التوليد المعزَّز بالاسترجاع واستخدام الأدوات وبضع ميزات أخرى، كلها مدمجة في تطبيق أصلي واحد.**',
        items: [
          '**دردشة محلية أولًا** — يشغّل نماذج GGUF عبر محرك llama.cpp مدمج، لذا تعمل الدردشة مع نموذج منزّل دون اتصال بالإنترنت',
          '**"Experts" (التوليد المعزز بالاسترجاع)** — حدد لـ Sidekick ملفات أو مجلدات أو مواقع أو رسائل Apple Mail، فيبحث فيها ويمرر المقاطع المناسبة إلى النموذج مع مراجع قابلة للنقر أسفل الإجابة. عند اختيار نموذج بعيد تُرسل هذه المقاطع إلى مزوّده',
          '**النماذج البعيدة** — أي نقطة وصول متوافقة مع OpenAI بمفتاح API خاص بك: OpenAI وAnthropic وGoogle AI Studio وDeepSeek وGroq وMistral وOpenRouter وغيرها. وتذكر الوثائق أيضًا خوادم Ollama وLM Studio المحلية',
          '**استدعاء الوظائف (Function calling)** — يصف توثيق Sidekick الخاص به تنفيذًا تسلسليًا للأدوات، يتيح للنموذج استدعاء وظائف لإجراء حسابات أو أفعال كجزء من الإجابة',
          '**البحث المعمّق (Deep Research)** — وكيل بحث متعدد الخطوات يذكر وصف المشروع نفسه أنه قادر على تجميع معلومات من 50 إلى 80 صفحة ويب لاستعلام واحد',
          '**الذاكرة** — يحتفظ بمعلومات عن المستخدم بين محادثات منفصلة، بحسب قائمة ميزات المشروع نفسه',
          '**محرر Canvas** — محرر مدمج لإنشاء وتعديل انتقائي للمواقع والكود، بدلًا من تلقي الكود في صورة محادثة فقط',
          '**توليد الصور** — نموذج CoreML مدمج يتعرف على طلبات الصور، ويتطلب وفق ملف README نظام macOS 15.2 أو أحدث وApple Intelligence',
          '**البحث في الويب** — DuckDuckGo افتراضيًا، أو Tavily بمفتاحك. تنبّه الوثائق إلى أن طلبك قد ينكشف لأطراف ثالثة عند تفعيل البحث',
          '**أدوات إضافية** — تذكر الوثائق أيضًا Detector وDiagrammer وInline Writing Assistant وSlide Studio',
        ],
        note: 'لا تتحقق هذه المراجعة بشكل مستقل من ادعاءات الأداء المحددة لـ Sidekick (جودة تجميع البحث، موثوقية استدعاء الوظائف) عبر اختبارات أداء عملية — فهذه ميزات موثّقة من المشروع نفسه. راجع [مستودع Sidekick على GitHub](https://github.com/johnbean393/Sidekick) مباشرة للاطلاع على قائمة الميزات الحالية قبل الاعتماد على ادعاء محدد.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'أمثلة على الاستخدام: ثلاث طرق لاستخدام Sidekick',
        content: 'هذه سير عمل ملموسة مبنية على ميزات Sidekick الموثّقة أعلاه — وليست حالات استخدام افتراضية.',
        subsections: [
          {
            title: 'المحادثة مع نموذج محلي دون اتصال بالإنترنت',
            content: 'ثبّت Sidekick ونزّل نموذجًا (يمكن لشاشة الإعداد اختيار نموذج مناسب لجهازك) وابدأ الدردشة. مع نموذج محلي وإيقاف البحث في الويب يعالج المحرك المدمج طلباتك على جهاز Mac، فيمكنك العمل دون اتصال.',
          },
          {
            title: 'إنشاء "خبير" (Expert) اعتمادًا على مجلد مستندات',
            content: 'أنشئ Expert لمجلد، مثل مجموعة ملفات PDF أو ملاحظات، واسأل عن محتواه. يسترجع Sidekick المقاطع المناسبة ويعرض مراجع تنقر عليها لفتح المصدر. مع نموذج محلي تُعالج المقاطع على جهازك.',
          },
          {
            title: 'إضافة مفتاح واجهة برمجة تطبيقات سحابية للمهام الأصعب',
            content: 'في إعدادات Sidekick، أضف مفتاح واجهة برمجة تطبيقات خاصًا بك لـ OpenAI أو Anthropic أو Google AI Studio أو DeepSeek أو Groq. يتيح ذلك توفر نموذج سحابي في التطبيق نفسه جنبًا إلى جنب مع نموذجك المحلي، بحيث يمكنك التحول إلى نموذج سحابي أكبر لمهمة أكثر تطلبًا دون مغادرة Sidekick.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'تنزيل Sidekick',
        content: '**يُثبَّت Sidekick مجانًا عبر Homebrew أو تنزيل مباشر، وكوده المصدري متاح على GitHub.**',
        columns: [
          'المنصة',
          'التنزيل',
        ],
        rows: [
          {
            'المنصة': 'macOS (Apple Silicon) — Homebrew',
            'التنزيل': '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            'المنصة': 'macOS (Apple Silicon) — تنزيل مباشر',
            'التنزيل': '[صورة قرص (Sidekick.1.0.0-rc.18.dmg، إصدار تمهيدي)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [دليل الإعداد](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            'المنصة': 'مستودع GitHub (الكود المصدري، MIT)',
            'التنزيل': '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            'المنصة': 'الموقع الرسمي والوثائق',
            'التنزيل': '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: 'وفق دليل إعداد المشروع، يحتاج Sidekick إلى جهاز Mac بشريحة Apple Silicon وذاكرة 8 GB على الأقل ونظام macOS 15.0 أو أحدث. توجد حزمة Homebrew المذكورة في ملف README ضمن مستودع tap تابع لطرف ثالث ([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb)). جميع الإصدارات على GitHub مصنفة تمهيدية. ويعتمد حجم النموذج الممكن على ذاكرة جهازك.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'المنصة والتسعير والترخيص',
        columns: [
          'الجانب',
          'ما يذكره Sidekick',
        ],
        rows: [
          {
            'الجانب': 'المنصة',
            'ما يذكره Sidekick': 'تطبيق macOS أصلي لأجهزة Apple Silicon (سلسلة M) فقط، بحسب دليل إعداد المشروع نفسه — لا يوجد إصدار لأجهزة Mac بمعالج Intel، ولا لـ Windows، ولا لـ Linux.',
          },
          {
            'الجانب': 'التكلفة',
            'ما يذكره Sidekick': 'مجاني ومفتوح المصدر. اتصالات مزودي الخدمات السحابية اختيارية — تدفع لذلك المزود مباشرة إذا أضفت مفتاح واجهة برمجة تطبيقات؛ ولا توجد باقة مدفوعة لـ Sidekick نفسه.',
          },
          {
            'الجانب': 'الترخيص',
            'ما يذكره Sidekick': 'ترخيص MIT، مؤكد عبر ملف LICENSE الخاص بالمستودع نفسه.',
          },
          {
            'الجانب': 'المتطلبات',
            'ما يذكره Sidekick': 'جهاز Mac بشريحة Apple Silicon وذاكرة 8 GB أو أكثر ونظام macOS 15.0 أو أحدث؛ توليد الصور يتطلب macOS 15.2 وApple Intelligence.',
          },
          {
            'الجانب': 'الإصدار والتحديثات',
            'ما يذكره Sidekick': '1.0.0-rc.18 (تمهيدي، 2 أبريل 2026). آخر تغيير في الشيفرة 24 مايو 2026، وتصحيح README في 30 سبتمبر 2026.',
          },
        ],
        note: 'تحقق من المتطلبات والترخيص الحاليين مباشرة على [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) قبل الاعتماد على هذا الجدول في قرار امتثال أو شراء.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'لمن يناسب Sidekick؟',
        content: 'يناسب Sidekick مستخدمي Mac ذوي شريحة Apple Silicon الذين يريدون طريقة أصلية دون طرفية (terminal) للمحادثة مع نموذج محلي اعتمادًا على ملفاتهم الخاصة دون تثبيت أي برنامج آخر.',
        subsections: [
          {
            title: 'استخدم Sidekick إذا كنت',
            list: [
              'تملك جهاز Mac بشريحة Apple Silicon وتريد تطبيقًا أصليًا بدلًا من تطبيق Electron متعدد المنصات',
              'تريد الدردشة مع نموذج محلي حول ملفاتك أو مجلداتك أو مواقعك دون رفعها أولًا إلى خدمة سحابية',
              'تفضّل تثبيتًا بخطوة واحدة عبر Homebrew أو تنزيلًا مباشرًا على إعداد قائم على الطرفية أو Python',
              'تريد إمكانية إضافة مفتاح واجهة برمجة تطبيقات سحابية لاحقًا دون تبديل التطبيقات',
              'مهتم بإضافات مدمجة مثل محرر Canvas، أو استدعاء الوظائف، أو وكيل بحث متعدد الخطوات إلى جانب المحادثة الأساسية',
            ],
          },
          {
            title: 'ابحث عن بديل آخر إذا كنت',
            list: [
              'تستخدم جهاز Mac بمعالج Intel أو Windows أو Linux — لا يوجد إصدار من Sidekick لأي منها',
              'تحتاج إلى تطبيق للجوال — لم تجد هذه المراجعة إصدارًا لـ iOS أو Android من Sidekick',
              'تريد أداة تدعمها شركة بفريق دعم مخصص، بدلًا من مشروع مطور مستقل',
              'تحتاج إلى ميزات مؤسسية مثل حسابات الفرق، أو ضوابط إدارية مركزية، أو اتفاقية مستوى خدمة (SLA)',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'ما لا يصلح له Sidekick',
        content: '**لا يناسب Sidekick إذا لم تكن تستخدم جهاز Apple Silicon، أو إذا كنت تحتاج إلى تطبيق للجوال أو دعم بمستوى مؤسسي.**',
        items: [
          'لا يناسب أجهزة Mac بمعالج Intel، ولا Windows، ولا Linux — لم تجد هذه المراجعة إصدارًا لأي منصة غير macOS على Apple Silicon',
          'ليس تطبيقًا للجوال — لا يوجد إصدار موثَّق لـ iOS أو Android في المستودع',
          'غير مدعوم من شركة يمكن لهذه المراجعة التحقق منها — تعامل مع Sidekick على أنه مشروع مستقل يصونه المجتمع، وليس منتجًا مدعومًا برأس مال استثماري بخارطة طريق طويلة الأمد مضمونة',
          'ليس أداة بتكلفة ثابتة إذا أضفت مزودي خدمات سحابية — الاتصال بمفتاح واجهة برمجة تطبيقات OpenAI أو Anthropic أو غيرهما يعني أن تكاليفك تتغير بحسب تسعير ذلك المزود، بمعزل عن Sidekick نفسه',
          'لم يُبنَ للنشر المؤسسي — لم تجد هذه المراجعة عرضًا لحسابات الفرق أو الإدارة المركزية أو اتفاقية مستوى خدمة',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة عند تقييم Sidekick',
        content: 'ينشأ معظم اللبس حول Sidekick من الخلط بينه وبين مشاريع غير مرتبطة تحمل الاسم نفسه، أو افتراض أنه يدعم أجهزة لا يدعمها.',
        subsections: [
          {
            title: 'الخطأ 1: الخلط بين Sidekick ومشروع غير مرتبط يحمل الاسم نفسه',
            content: '"Sidekick" اسم مشروع مفتوح المصدر شائع. تأكد من أنك تنظر تحديدًا إلى [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick) — وليس أحد مستودعات "sidekick" الأخرى غير المرتبطة — قبل التثبيت.',
          },
          {
            title: 'الخطأ 2: افتراض أن كل الميزات تتطلب اتصالًا سحابيًا',
            content: 'تعمل الدردشة و"Experts" بالمحرك المحلي المدمج. أما البحث في الويب وDeep Research والنماذج البعيدة فتحتاج إلى اتصال وترسل بيانات إلى الخدمات المعنية.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'المنافسون والبدائل',
        content: '**ضمن تطبيقات المحادثة الأصلية والمحلية أولًا على Mac، يُقارَن Sidekick بشكل مباشر بـ Enchanted وBoltAI، إضافة إلى Msty كبديل متعدد المنصات وKhoj كمنافس يركّز على المستندات بنهج مشابه للتوليد المعزَّز بالاسترجاع.**',
        columns: [
          'الأداة',
          'الأكثر شهرة بـ',
          'الرابط',
        ],
        itemHeadings: true,
        rows: [
          {
            'الأداة': 'Enchanted',
            'الأكثر شهرة بـ': 'عميل محادثة مفتوح المصدر وأصلي لنظامي macOS وiOS للنماذج المحلية عبر Ollama',
            'الرابط': '[مراجعة Enchanted](/ar/power-local-llm/enchanted-review)',
          },
          {
            'الأداة': 'BoltAI',
            'الأكثر شهرة بـ': 'تطبيق محادثة ذكاء اصطناعي أصلي على macOS باختصارات على مستوى النظام ودعم عدة مزودين',
            'الرابط': '[مراجعة BoltAI](/ar/power-local-llm/boltai-review)',
          },
          {
            'الأداة': 'Msty',
            'الأكثر شهرة بـ': 'عميل محادثة محلي وسحابي متعدد المنصات (macOS/Windows/Linux) بتوليد معزَّز بالاسترجاع مدمج',
            'الرابط': '[مراجعة Msty](/ar/power-local-llm/msty-review)',
          },
          {
            'الأداة': 'Khoj',
            'الأكثر شهرة بـ': 'مساعد ذكاء اصطناعي ذاتي الاستضافة يركّز على المستندات باسترجاع اعتمادًا على الملفات الشخصية',
            'الرابط': '[مراجعة Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: 'هذه ليست قائمة شاملة لتطبيقات المحادثة المحلية — راجع [دليل برامج LLM المحلية](/ar/directory) للكتالوج الكامل المُحدَّث بانتظام، بما في ذلك مدخل Sidekick نفسه في الدليل.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Sidekick مجاني؟',
            a: 'نعم، Sidekick نفسه مجاني ومفتوح المصدر بموجب ترخيص MIT. الاتصال اختياريًا بمزود خدمة سحابية (OpenAI وAnthropic وغيرهما) يكلّف ما يفرضه ذلك المزود مباشرة عليك؛ ولا يضيف Sidekick أي رسوم فوق ذلك.',
          },
          {
            q: 'كيف أثبّت Sidekick؟',
            a: 'بحسب توثيق المشروع نفسه، شغّل `brew install --cask arcadi4/tap/sidekick-ai` عبر Homebrew، أو استخدم التنزيل المباشر المرتبط من مستودع Sidekick على GitHub. يتطلب كلاهما جهاز Mac بشريحة Apple Silicon.',
          },
          {
            q: 'هل يعمل Sidekick على أجهزة Mac بمعالج Intel، أو Windows، أو Linux؟',
            a: 'لا. لم تجد هذه المراجعة إصدارًا لأجهزة Mac بمعالج Intel، ولا لـ Windows، ولا لـ Linux — بُني Sidekick خصيصًا لأجهزة Mac ذات شريحة Apple Silicon (سلسلة M).',
          },
          {
            q: 'هل يعمل Sidekick دون اتصال؟',
            a: 'نعم للدردشة والبحث في الملفات مع نموذج محلي منزّل. أما البحث في الويب وDeep Research والنماذج البعيدة وتنزيل النماذج فتحتاج إلى الإنترنت.',
          },
          {
            q: 'ما النماذج المحلية التي يدعمها Sidekick؟',
            a: 'يشغّل Sidekick نماذج GGUF عبر محرك llama.cpp المدمج، بما في ذلك عائلات نماذج حديثة مثل Qwen، بحسب توثيق المشروع نفسه. تحقق من مستودع GitHub للاطلاع على قائمة النماذج المُختبَرة الحالية.',
          },
          {
            q: 'ما الفرق بين Sidekick وChatGPT؟',
            a: 'ChatGPT خدمة مستضافة، أما Sidekick فتطبيق Mac يمكنه تشغيل نموذج على جهازك. تعتمد جودة الإجابات على النموذج الذي يستطيع جهازك تشغيله، ويمكنك إضافة نموذج بعيد بمفتاح API خاص بك.',
          },
          {
            q: 'هل يتوفر Sidekick بالصينية؟',
            a: 'تتضمن الشيفرة المصدرية ترجمة إلى الصينية المبسطة (zh-Hans) لجزء كبير من الواجهة. أما لغات الإجابة فتعتمد على النموذج الذي تختاره.',
          },
          {
            q: 'هل اختبرت PromptQuorum ادعاءات ميزات Sidekick بشكل مستقل؟',
            a: 'تستند هذه المراجعة إلى مستودع Sidekick الخاص على GitHub وملف README ودليل الإعداد، وليس إلى اختبارات أداء عملية أجرتها PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'Sidekick على GitHub',
            description: `مستودع الكود المصدري الرسمي، مرخّص بموجب MIT، بأكثر من ${st_ar('sidekick', 'bare')} نجمة.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'ملف README الخاص بـ Sidekick',
            description: 'وصف المشروع نفسه لميزاته ومتطلباته وتعليمات تثبيته.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'إصدارات Sidekick على GitHub',
            description: 'سجل الإصدارات؛ يُوزَّع 1.0.0-rc.18 كملف .dmg.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'دليل بدء استخدام Sidekick',
            description: 'متطلبات العتاد وmacOS وخطوات التثبيت.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'وثائق البحث في الويب في Sidekick',
            description: 'مزودو البحث وملاحظة الانكشاف لأطراف ثالثة.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Enchanted](/ar/power-local-llm/enchanted-review) — عميل محادثة مفتوح المصدر وأصلي لنظامي macOS وiOS للنماذج المحلية عبر Ollama، للمقارنة المباشرة مع Sidekick.',
          '[مراجعة BoltAI](/ar/power-local-llm/boltai-review) — تطبيق محادثة ذكاء اصطناعي أصلي على macOS باختصارات على مستوى النظام، لمن يزن خيارات تطبيقات المحادثة الأصلية على Mac.',
          '[مراجعة Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) — مساعد ذكاء اصطناعي ذاتي الاستضافة يركّز على المستندات بنهج معزَّز بالاسترجاع مشابه لميزة "الخبراء" في Sidekick.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلية الذي ينتمي إليه هذا المقال.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-14',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Beginner',
    audience: '자신의 파일, 폴더, 웹사이트를 활용해 로컬 LLM과 채팅할 수 있는 무료 네이티브 앱을 원하는 Mac 사용자',
    primaryTerm: 'Sidekick',
    title: 'Sidekick 리뷰: 무료 네이티브 macOS 로컬 AI 채팅 앱',
    seoTitle: 'Sidekick 리뷰: Mac용 로컬 AI 앱 살펴보기',
    intro: `Sidekick([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick))는 무료 오픈소스 네이티브 macOS 애플리케이션으로, 로컬 LLM과 채팅하면서 다른 소프트웨어 설치 없이 사용자 자신의 파일, 폴더, 웹사이트에서 정보를 가져올 수 있습니다. 로컬 추론을 위해 [llama.cpp](https://github.com/ggml-org/llama.cpp)를 기반으로 구축되었으며, Apple Silicon Mac 전용으로 설계되었고 GitHub 스타 ${st_ko('sidekick', 'bare')}개 이상을 보유하고 있습니다. 이 리뷰는 Sidekick이 실제로 무엇을 하는지, 설치 방법, 그리고 누구에게 적합한지를 다룹니다.`,
    metaDescription: 'Sidekick은 파일과 폴더를 바탕으로 대화하는 무료 오픈소스 Mac용 로컬 AI 앱입니다. 설치 방법, macOS 요구 사항과 한계를 정리했습니다.',
    readTime: '10분 읽기',
    heroImage: '/images/sidekick-review-hero-ko.webp',
    targetKeywords: [
      'Sidekick 리뷰',
      'Sidekick macOS AI 앱',
      'Sidekick 대 Enchanted',
      '파일 기반 로컬 LLM 채팅 Mac',
      '네이티브 macOS 로컬 AI 앱',
      'sidekick mac',
      'Mac 로컬 AI',
    ],
    leadAnswerBlock: '**Sidekick은 무료 오픈소스 네이티브 macOS 앱으로, 사용자 자신의 파일, 폴더, 웹사이트에서 가져온 정보를 바탕으로 응답할 수 있는 로컬 LLM과 다른 소프트웨어 설치 없이 채팅할 수 있게 해줍니다.** 개발자 John Bean(johnbean393)이 제작하고 MIT 라이선스로 배포되는 Sidekick은 내장된 [llama.cpp](https://github.com/ggml-org/llama.cpp) 엔진을 통해 Apple Silicon Mac에서 로컬 모델을 실행하며, API를 통해 OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq와 같은 클라우드 제공업체에도 연결할 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Sidekick이란 무엇이며 가격은 얼마입니까?',
        answer: 'Sidekick은 무료 오픈소스 네이티브 macOS 앱(MIT 라이선스)으로, 내장된 llama.cpp 엔진을 통해 로컬 LLM을 실행하며, 검색 증강 생성(retrieval-augmented generation)을 통해 사용자 자신의 파일, 폴더, 웹사이트를 활용해 질문에 답할 수 있습니다. Apple Silicon Mac이 필요하며 유료 등급은 없습니다 — 선택적으로 OpenAI나 Anthropic 같은 클라우드 제공업체용 API 키를 직접 추가할 수 있습니다.',
        bullets: [
          '무료 오픈소스(MIT 라이선스), 계정이나 구독 불필요',
          'Apple Silicon(M 시리즈) Mac 전용 네이티브 macOS 앱 — Intel Mac, Windows, Linux 빌드는 없음',
          'llama.cpp를 통한 내장 로컬 추론, 최신 GGUF 모델 지원',
          '사용자 자신의 파일, 폴더, 웹사이트에 대한 검색 증강 생성("Experts"), 색인은 Mac에서 생성',
          '선택적 클라우드 제공업체 연결: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq 및 기타 OpenAI 호환 API',
          'macOS 15 이상과 8GB 이상의 RAM을 갖춘 Apple Silicon Mac 필요',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: 'tldr',
      },
      {
        label: 'Sidekick이란 무엇인가?',
        anchor: 'what-is-sidekick',
      },
      {
        label: 'Sidekick은 실제로 무엇을 하는가?',
        anchor: 'what-sidekick-does',
      },
      {
        label: '사용 예시',
        anchor: 'usage-examples',
      },
      {
        label: 'Sidekick 다운로드',
        anchor: 'download-links',
      },
      {
        label: '플랫폼, 가격, 라이선스',
        anchor: 'platform-and-licensing',
      },
      {
        label: 'Sidekick은 누구에게 적합한가?',
        anchor: 'who-should-use-sidekick',
      },
      {
        label: 'Sidekick이 적합하지 않은 경우',
        anchor: 'not-good-for',
      },
      {
        label: 'Sidekick 평가 시 흔한 실수',
        anchor: 'common-mistakes',
      },
      {
        label: '경쟁 도구 및 대안',
        anchor: 'competitors',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용 — 2026년의 Sidekick',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Sidekick은 무료 오픈소스(MIT) 네이티브 macOS 앱으로, Apple Silicon Mac에서 내장된 llama.cpp 엔진을 통해 로컬 LLM과 채팅하며 사용자 자신의 파일, 폴더, 웹사이트를 활용해 질문에 답할 수 있고, GitHub 스타 ${st_ko('sidekick', 'bare')}개 이상을 보유하고 있습니다.`,
          },
          {
            type: 'plain-terms',
            text: 'Sidekick은 터미널이나 Python 설정 없이 다운로드, 설치, 실행할 수 있는 Mac 앱입니다. AI 모델을 사용자 자신의 컴퓨터에 다운로드하고, 특정 폴더나 파일, 웹페이지를 지정하면 그 내용에 대해 질문에 답할 수 있습니다 — 클라우드 계정이나 구독이 필요 없으며, 나중에 원한다면 클라우드 API 키를 선택적으로 추가할 수 있습니다.',
          },
        ],
        items: [
          'Sidekick([github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick))은 무료 오픈소스 네이티브 macOS 앱입니다 — 크로스플랫폼 Electron 앱이 아닙니다',
          '개발자 John Bean(GitHub 계정명 johnbean393)이 제작',
          '저장소의 LICENSE 파일로 확인된 MIT 라이선스',
          'Apple Silicon(M 시리즈) Mac이 필요합니다 — 이 리뷰에서는 Intel Mac, Windows, Linux 빌드를 찾지 못했습니다',
          '내장된 llama.cpp 엔진을 통해 로컬 모델을 실행하며, 사용자 지정 가능한 "Experts"를 통해 사용자 자신의 파일, 폴더, 웹사이트에 대한 검색 증강 생성을 수행합니다',
          '선택적으로 클라우드 제공업체(OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq)에 OpenAI 호환 API 연결로 연동할 수 있습니다',
          `이 리뷰 작성 시점 기준 GitHub API에 따르면 GitHub 스타 ${st_ko('sidekick', 'bare')}개 이상`,
          '최신 릴리스는 2026년 4월 2일에 공개된 사전 릴리스 1.0.0-rc.18입니다. 저장소의 마지막 코드 변경일은 2026년 5월 24일이며, 2026년 9월 30일 업데이트는 README 수정뿐입니다',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)에 있는 Sidekick 항목의 심층 보완 자료입니다. 다른 수십 개의 로컬 AI 도구와 Sidekick을 한눈에 비교하려면 해당 페이지를 참고하십시오. 이 리뷰는 Sidekick 자체의 GitHub 저장소, README, 설치 가이드에 기반한 것이며 PromptQuorum이 직접 진행한 벤치마크가 아닙니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-sidekick',
        title: 'Sidekick이란 무엇인가?',
        content: '**Sidekick은 사용자 자신의 Mac에서 로컬 LLM을 실행하며, 다른 소프트웨어를 설치하지 않고도 사용자 자신의 파일, 폴더, 웹사이트에서 관련 정보를 가져와 답변에 반영할 수 있는 네이티브 macOS 채팅 애플리케이션입니다.** 자체 [GitHub 설명](https://github.com/johnbean393/Sidekick)에서는 "Mac의 파일, 폴더, 웹사이트에서 가져온 정보로 응답할 수 있는 로컬 LLM과 채팅"할 수 있게 해준다고 소개합니다.',
        items: [
          '제품 유형: 네이티브 macOS 데스크톱 애플리케이션 — 브라우저 앱, CLI 도구, IDE 확장 프로그램이 아닙니다',
          '개발자: John Bean, GitHub 계정명 johnbean393',
          '저장소: [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          '라이선스: 저장소 자체 LICENSE 파일로 확인된 MIT',
          '플랫폼: 프로젝트 자체 설치 가이드에 따르면 Apple Silicon(M 시리즈) Mac 전용 — 이 리뷰에서는 Intel Mac, Windows, Linux 빌드를 찾지 못했습니다',
          `규모: 이 리뷰 작성 시점 기준 GitHub API에 따르면 GitHub 스타 ${st_ko('sidekick', 'bare')}개 이상`,
        ],
        note: '구분 안내: 이 리뷰는 네이티브 macOS 로컬 LLM 채팅 앱인 [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)을 다룹니다. "Sidekick"은 흔히 쓰이는 프로젝트 이름이며, 다른 무관한 GitHub 저장소들도 이 이름을 다른 도구에 사용하고 있습니다. 설치 전에 반드시 johnbean393/Sidekick을 보고 있는지 확인하십시오.',
      },
      whatItDoes: {
        id: 'what-sidekick-does',
        title: 'Sidekick은 실제로 무엇을 하는가?',
        content: '**Sidekick은 Mac에서 로컬 LLM을 실행하고, 그 위에 검색 증강 생성, 도구 사용, 그리고 몇 가지 추가 기능을 하나의 네이티브 앱 안에 통합해 제공합니다.**',
        items: [
          '**로컬 우선 채팅** — 내장 llama.cpp 엔진으로 GGUF 모델을 실행하므로, 내려받은 모델과의 채팅은 인터넷 연결 없이 작동합니다',
          '**"Experts"(검색 증강 생성)** — 파일, 폴더, 웹사이트, Apple Mail 메일을 지정하면 검색해 관련 구절을 모델에 전달하고, 답변 아래에 클릭 가능한 참조를 표시합니다. 원격 모델을 선택하면 해당 구절이 제공업체로 전송됩니다',
          '**원격 모델** — 본인의 API 키로 OpenAI 호환 엔드포인트를 사용합니다: OpenAI, Anthropic, Google AI Studio, DeepSeek, Groq, Mistral, OpenRouter 등. 문서에는 로컬 Ollama와 LM Studio 서버도 나와 있습니다',
          '**함수 호출** — Sidekick 자체 문서에 따르면 순차적 도구 실행을 지원하여, 모델이 응답의 일부로 계산이나 작업을 수행하는 함수를 호출할 수 있습니다',
          '**Deep Research** — 다단계 리서치 에이전트로, Sidekick 자체 프로젝트 설명에 따르면 한 번의 질의로 50~80개 웹페이지에 걸친 정보를 종합할 수 있습니다',
          '**메모리** — 프로젝트 자체 기능 목록에 따르면 별도의 대화 사이에도 사용자에 관한 정보를 유지합니다',
          '**캔버스 편집기** — 코드를 채팅 형태로만 받는 것이 아니라, 웹사이트와 코드를 생성하고 선택적으로 편집할 수 있는 내장 편집기입니다',
          '**이미지 생성** — 내장 CoreML 모델이 이미지 요청을 감지합니다. README에 따르면 macOS 15.2 이상과 Apple Intelligence가 필요합니다',
          '**웹 검색** — 기본은 DuckDuckGo이며, 본인 키로 Tavily를 쓸 수 있습니다. 문서는 웹 검색을 켜면 입력 내용이 제3자에게 노출될 수 있다고 안내합니다',
          '**추가 도구** — 문서에는 Detector, Diagrammer, Inline Writing Assistant, Slide Studio도 나와 있습니다',
        ],
        note: '이 리뷰는 Sidekick의 구체적인 성능 주장(리서치 종합 품질, 함수 호출 신뢰성)을 실제 벤치마크로 독립적으로 검증하지 않습니다 — 이는 프로젝트 자체가 문서화한 기능입니다. 특정 주장을 신뢰하기 전에 [Sidekick의 GitHub 저장소](https://github.com/johnbean393/Sidekick)에서 최신 기능 목록을 직접 확인하십시오.',
      },
      usageExamples: {
        id: 'usage-examples',
        title: '사용 예시: Sidekick을 사용하는 세 가지 방법',
        content: '이는 위에서 설명한 Sidekick의 문서화된 기능을 기반으로 구축된 구체적인 워크플로이며, 가상의 사용 사례가 아닙니다.',
        subsections: [
          {
            title: '연결 없이 로컬 모델과 채팅하기',
            content: 'Sidekick을 설치하고 모델을 내려받은 뒤(설정 화면에서 Mac에 맞는 기본 모델을 고를 수 있음) 채팅을 시작합니다. 로컬 모델을 쓰고 웹 검색을 끄면 내장 엔진이 Mac에서 입력을 처리하므로 연결 없이 작업할 수 있습니다.',
          },
          {
            title: '문서 폴더를 대상으로 "Expert" 만들기',
            content: 'PDF나 메모가 든 폴더로 Expert를 만들고 내용을 질문합니다. Sidekick은 관련 구절을 가져와 원문을 열 수 있는 참조를 보여줍니다. 로컬 모델을 쓰면 해당 구절은 Mac에서 처리됩니다.',
          },
          {
            title: '더 어려운 작업을 위해 클라우드 API 키 추가하기',
            content: 'Sidekick의 설정에서 사용자 자신의 OpenAI, Anthropic, Google AI Studio, DeepSeek, 또는 Groq API 키를 추가합니다. 이렇게 하면 같은 앱 안에서 로컬 모델과 함께 클라우드 모델을 사용할 수 있게 되어, Sidekick을 벗어나지 않고도 더 까다로운 작업에는 더 큰 클라우드 모델로 전환할 수 있습니다.',
          },
        ],
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Sidekick 다운로드',
        content: '**Sidekick은 Homebrew 또는 직접 다운로드를 통해 무료로 설치할 수 있으며, 소스 코드는 GitHub에 공개되어 있습니다.**',
        columns: [
          '플랫폼',
          '다운로드',
        ],
        rows: [
          {
            '플랫폼': 'macOS(Apple Silicon) — Homebrew',
            '다운로드': '`brew install --cask arcadi4/tap/sidekick-ai`',
          },
          {
            '플랫폼': 'macOS(Apple Silicon) — 직접 다운로드',
            '다운로드': '[디스크 이미지(Sidekick.1.0.0-rc.18.dmg, 사전 릴리스)](https://github.com/johnbean393/Sidekick/releases/tag/1.0.0-rc.18) / [설정 안내서](https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/)',
          },
          {
            '플랫폼': 'GitHub 저장소(소스 코드, MIT)',
            '다운로드': '[github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)',
          },
          {
            '플랫폼': '공식 웹사이트 및 문서',
            '다운로드': '[johnbean393.github.io/Sidekick](https://johnbean393.github.io/Sidekick/)',
          },
        ],
        note: '프로젝트 설정 안내서에 따르면 Sidekick에는 Apple Silicon Mac, 8GB 이상의 RAM, macOS 15.0 이상이 필요합니다. README에 나온 Homebrew cask는 제3자 tap([arcadi4/homebrew-tap](https://github.com/arcadi4/homebrew-tap/blob/main/Casks/sidekick-ai.rb))에 있습니다. GitHub의 모든 릴리스는 사전 릴리스로 표시되어 있습니다. 실행 가능한 모델 크기는 Mac의 메모리에 달려 있습니다.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: '플랫폼, 가격, 라이선스',
        columns: [
          '항목',
          'Sidekick의 설명',
        ],
        rows: [
          {
            '항목': '플랫폼',
            'Sidekick의 설명': '프로젝트 자체 설치 가이드에 따르면 Apple Silicon(M 시리즈) Mac 전용 네이티브 macOS 앱입니다 — Intel Mac, Windows, Linux 빌드는 없습니다.',
          },
          {
            '항목': '비용',
            'Sidekick의 설명': '무료 오픈소스입니다. 클라우드 제공업체 연결은 선택 사항이며, API 키를 추가하면 해당 제공업체에 직접 비용을 지불합니다. Sidekick 자체에는 유료 등급이 없습니다.',
          },
          {
            '항목': '라이선스',
            'Sidekick의 설명': '저장소 자체 LICENSE 파일로 확인된 MIT 라이선스입니다.',
          },
          {
            '항목': '요구 사항',
            'Sidekick의 설명': 'Apple Silicon Mac, RAM 8GB 이상, macOS 15.0 이상. 이미지 생성에는 macOS 15.2와 Apple Intelligence가 필요합니다.',
          },
          {
            '항목': '버전 및 업데이트',
            'Sidekick의 설명': '1.0.0-rc.18(사전 릴리스, 2026년 4월 2일). 마지막 코드 변경 2026년 5월 24일, README 수정 2026년 9월 30일.',
          },
        ],
        note: '이 표를 컴플라이언스나 구매 결정에 활용하기 전에 [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)에서 현재 요구 사항 및 라이선스 상태를 직접 확인하십시오.',
      },
      whoShouldUse: {
        id: 'who-should-use-sidekick',
        title: 'Sidekick은 누구에게 적합한가?',
        content: 'Sidekick은 다른 소프트웨어를 설치하지 않고 자신의 파일을 활용해 로컬 모델과 채팅할 수 있는, 터미널이 필요 없는 네이티브 방식을 원하는 Apple Silicon Mac 사용자에게 적합합니다.',
        subsections: [
          {
            title: '다음과 같은 경우 Sidekick을 사용하십시오',
            list: [
              'Apple Silicon Mac을 보유하고 있고 크로스플랫폼 Electron 앱이 아닌 네이티브 앱을 원하는 경우',
              '파일, 폴더, 웹사이트를 먼저 클라우드 서비스에 올리지 않고 로컬 모델과 대화하고 싶은 경우',
              '터미널 기반이나 Python 기반 설정보다 원스텝 Homebrew 또는 직접 다운로드 설치를 선호하는 경우',
              '앱을 바꾸지 않고도 나중에 클라우드 제공업체 API 키를 추가할 수 있는 선택권을 원하는 경우',
              '기본 채팅 기능 외에 캔버스 편집기, 함수 호출, 다단계 리서치 에이전트 같은 내장 기능에 관심이 있는 경우',
            ],
          },
          {
            title: '다음과 같은 경우 다른 대안을 찾으십시오',
            list: [
              'Intel Mac, Windows, Linux 기기를 사용하는 경우 — Sidekick은 이들 중 어느 것에 대해서도 빌드를 제공하지 않습니다',
              '모바일 앱이 필요한 경우 — 이 리뷰에서는 Sidekick의 iOS 또는 Android 버전을 찾지 못했습니다',
              '독립 개발자의 프로젝트가 아니라 전담 지원 인력을 갖춘 기업이 뒷받침하는 도구를 원하는 경우',
              '팀 계정, 중앙 집중식 관리자 제어, SLA와 같은 엔터프라이즈 기능이 필요한 경우',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Sidekick이 적합하지 않은 경우',
        content: '**Apple Silicon을 사용하지 않거나, 모바일 앱 또는 엔터프라이즈급 지원이 필요한 경우 Sidekick은 적합하지 않습니다.**',
        items: [
          'Intel Mac, Windows, Linux에는 적합하지 않습니다 — 이 리뷰에서는 Apple Silicon macOS 외의 플랫폼에 대한 빌드를 찾지 못했습니다',
          '모바일 앱이 아닙니다 — 저장소에는 iOS나 Android 버전이 문서화되어 있지 않습니다',
          '이 리뷰에서 확인할 수 있는 기업의 지원을 받지 않습니다 — Sidekick을 장기 로드맵이 보장된 벤처 투자 제품이 아니라 독립적으로 유지관리되는 커뮤니티 지원 프로젝트로 취급하십시오',
          '클라우드 제공업체를 추가하면 고정 비용 도구가 아니게 됩니다 — OpenAI, Anthropic 또는 다른 API 키를 연결하면 Sidekick 자체와는 별개로 해당 제공업체의 자체 요금 체계에 따라 비용이 늘어납니다',
          '엔터프라이즈 배포를 위해 구축되지 않았습니다 — 이 리뷰에서는 팀 계정, 중앙 집중식 관리, SLA 제공을 찾지 못했습니다',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Sidekick 평가 시 흔한 실수',
        content: 'Sidekick에 대한 대부분의 혼동은 동명의 무관한 프로젝트와 혼동하거나, 지원하지 않는 하드웨어를 지원한다고 가정하는 데서 비롯됩니다.',
        subsections: [
          {
            title: '실수 1: Sidekick을 동명의 무관한 프로젝트와 혼동하기',
            content: '"Sidekick"은 흔히 쓰이는 오픈소스 프로젝트 이름입니다. 설치 전에 다른 여러 무관한 "sidekick" 저장소가 아니라 정확히 [github.com/johnbean393/Sidekick](https://github.com/johnbean393/Sidekick)을 보고 있는지 확인하십시오.',
          },
          {
            title: '실수 2: 모든 기능이 클라우드 연결을 필요로 한다고 가정하기',
            content: '채팅과 "Experts"는 내장 로컬 엔진으로 작동합니다. 웹 검색, Deep Research, 원격 모델은 연결이 필요하며 해당 서비스로 데이터를 보냅니다.',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: '경쟁 도구 및 대안',
        content: '**네이티브 로컬 우선 Mac 채팅 앱 중에서 Sidekick과 가장 직접적으로 비교되는 것은 Enchanted와 BoltAI이며, 크로스플랫폼 대안으로는 Msty, 유사한 검색 증강 방식을 사용하는 문서 중심 경쟁 도구로는 Khoj가 있습니다.**',
        columns: [
          '도구',
          '주요 특징',
          '링크',
        ],
        itemHeadings: true,
        rows: [
          {
            '도구': 'Enchanted',
            '주요 특징': 'Ollama를 통해 로컬 모델을 사용하는 오픈소스 네이티브 macOS 및 iOS 채팅 클라이언트',
            '링크': '[Enchanted 리뷰](/ko/power-local-llm/enchanted-review)',
          },
          {
            '도구': 'BoltAI',
            '주요 특징': '시스템 전역 단축키와 다양한 제공업체 지원을 갖춘 네이티브 macOS AI 채팅 앱',
            '링크': '[BoltAI 리뷰](/ko/power-local-llm/boltai-review)',
          },
          {
            '도구': 'Msty',
            '주요 특징': '내장 RAG를 갖춘 크로스플랫폼(macOS/Windows/Linux) 로컬 및 클라우드 채팅 클라이언트',
            '링크': '[Msty 리뷰](/ko/power-local-llm/msty-review)',
          },
          {
            '도구': 'Khoj',
            '주요 특징': '개인 파일에 대한 검색을 지원하는 자체 호스팅 문서 중심 AI 어시스턴트',
            '링크': '[Khoj 리뷰](/ko/power-local-llm/khoj-ai-second-brain-review)',
          },
        ],
        note: '이는 로컬 채팅 앱의 총망라 목록이 아닙니다 — Sidekick 자체의 디렉터리 항목을 포함해 정기적으로 업데이트되는 전체 카탈로그는 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)를 참고하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Sidekick은 무료입니까?',
            a: '예, Sidekick 자체는 MIT 라이선스로 무료이며 오픈소스입니다. 선택적 클라우드 제공업체(OpenAI, Anthropic 등)를 연결하면 해당 제공업체가 직접 청구하는 비용이 발생하며, Sidekick은 그 위에 추가 요금을 부과하지 않습니다.',
          },
          {
            q: 'Sidekick은 어떻게 설치합니까?',
            a: '프로젝트 자체 문서에 따르면 Homebrew로 `brew install --cask arcadi4/tap/sidekick-ai`을 실행하거나, Sidekick의 GitHub 저장소에 연결된 직접 다운로드를 사용하면 됩니다. 둘 다 Apple Silicon Mac이 필요합니다.',
          },
          {
            q: 'Sidekick은 Intel Mac, Windows, Linux에서 작동합니까?',
            a: '아니요. 이 리뷰에서는 Intel Mac, Windows, Linux 빌드를 찾지 못했습니다 — Sidekick은 Apple Silicon(M 시리즈) Mac 전용으로 구축되었습니다.',
          },
          {
            q: 'Sidekick은 오프라인에서 작동합니까?',
            a: '내려받은 로컬 모델을 쓰는 채팅과 파일 검색은 가능합니다. 웹 검색, Deep Research, 원격 모델, 모델 다운로드에는 인터넷이 필요합니다.',
          },
          {
            q: 'Sidekick은 어떤 로컬 모델을 지원합니까?',
            a: '프로젝트 자체 문서에 따르면 Sidekick은 내장된 llama.cpp 엔진을 통해 Qwen 계열과 같은 최신 모델 계열을 포함한 GGUF 모델을 실행합니다. 현재 테스트된 모델 목록은 GitHub 저장소를 확인하십시오.',
          },
          {
            q: 'Sidekick은 ChatGPT와 무엇이 다릅니까?',
            a: 'ChatGPT는 호스팅 서비스이고, Sidekick은 내 컴퓨터에서 모델을 실행할 수 있는 Mac 앱입니다. 답변 품질은 Mac이 실행할 수 있는 모델에 달려 있으며, 본인의 API 키로 원격 모델을 추가할 수 있습니다.',
          },
          {
            q: 'Sidekick은 중국어를 지원합니까?',
            a: '소스 코드에는 인터페이스 상당 부분의 중국어 간체(zh-Hans) 번역이 들어 있습니다. 답변 언어는 선택한 모델에 따라 다릅니다.',
          },
          {
            q: 'PromptQuorum이 Sidekick의 기능 주장을 독립적으로 테스트했습니까?',
            a: '이 리뷰는 PromptQuorum이 직접 진행한 벤치마크가 아니라 Sidekick 자체의 GitHub 저장소, README, 설치 가이드에 기반합니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: 'https://github.com/johnbean393/Sidekick',
            title: 'GitHub의 Sidekick',
            description: `MIT 라이선스로 스타 ${st_ko('sidekick', 'bare')}개 이상을 보유한 공식 소스 코드 저장소입니다.`,
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/blob/main/README.md',
            title: 'Sidekick README',
            description: '기능, 요구 사항, 설치 지침에 대한 프로젝트 자체의 설명입니다.',
          },
          {
            url: 'https://github.com/johnbean393/Sidekick/releases',
            title: 'GitHub의 Sidekick 릴리스',
            description: '릴리스 이력. 1.0.0-rc.18은 .dmg 파일로 배포됩니다.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/gettingStarted/',
            title: 'Sidekick 시작 안내서',
            description: '하드웨어 및 macOS 요구 사항과 설치 단계.',
          },
          {
            url: 'https://johnbean393.github.io/Sidekick/Markdown/Features/webSearch/',
            title: 'Sidekick 웹 검색 문서',
            description: '검색 제공업체와 제3자 노출 안내.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Enchanted 리뷰](/ko/power-local-llm/enchanted-review) — Sidekick과 직접 비교하기 위한, Ollama를 통해 로컬 모델을 사용하는 오픈소스 네이티브 macOS 및 iOS 채팅 클라이언트.',
          '[BoltAI 리뷰](/ko/power-local-llm/boltai-review) — 네이티브 Mac 채팅 앱을 검토하는 독자를 위한, 시스템 전역 단축키를 갖춘 네이티브 macOS AI 채팅 앱.',
          '[Khoj 리뷰](/ko/power-local-llm/khoj-ai-second-brain-review) — Sidekick의 "Experts"와 유사한 검색 증강 방식을 사용하는, 자체 호스팅 문서 중심 AI 어시스턴트.',
          '[로컬 LLM 소프트웨어 디렉터리 2026](/ko/directory) — 이 문서가 속한 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
